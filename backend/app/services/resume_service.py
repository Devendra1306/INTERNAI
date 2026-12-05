import logging
from datetime import datetime
from typing import Optional
import fitz  # PyMuPDF
from app.services import gemini_service

logger = logging.getLogger(__name__)

PDF_MAGIC = b"%PDF"


def extract_text_from_pdf(file_bytes: bytes) -> str:
    try:
        doc = fitz.open(stream=file_bytes, filetype="pdf")
        text = ""
        for page in doc:
            text += page.get_text()
        doc.close()
        return text
    except Exception as e:
        logger.error(f"extract_text_from_pdf error: {e}")
        return ""


def validate_pdf(file_bytes: bytes) -> bool:
    if not file_bytes[:4] == PDF_MAGIC:
        return False
    try:
        doc = fitz.open(stream=file_bytes, filetype="pdf")
        valid = doc.page_count > 0
        doc.close()
        return valid
    except Exception:
        return False


async def process_and_save_resume(db, user_id: str, file_bytes: bytes, filename: str) -> dict:
    try:
        text = extract_text_from_pdf(file_bytes)
        parsed = await gemini_service.parse_resume(text)

        resume_doc = {
            "user_id": user_id,
            "filename": filename,
            "raw_text": text,
            "parsed_data": parsed,
            "file_size": len(file_bytes),
            "uploaded_at": datetime.utcnow(),
            "status": "parsed",
        }
        result = await db.resumes.insert_one(resume_doc)
        resume_id = str(result.inserted_id)
        resume_doc["_id"] = resume_id
        resume_doc["id"] = resume_id

        # Pre-compute and cache initial resume analysis
        try:
            analysis = await gemini_service.analyze_resume(parsed)
            await db.resume_analyses.update_one(
                {"resume_id": resume_id},
                {"$set": {"resume_id": resume_id, "user_id": user_id, "analysis": analysis, "analyzed_at": datetime.utcnow()}},
                upsert=True
            )
            resume_doc["analysis"] = analysis
        except Exception as ae:
            logger.error(f"precompute analysis error: {ae}")

        # Sync skills to profile
        if parsed.get("skills"):
            new_skills = [
                {"id": f"sk_{i}", "name": s, "category": "technical", "proficiency": "intermediate"}
                for i, s in enumerate(parsed["skills"][:15])
            ]
            for col in [db.profiles, db.student_profiles]:
                existing_prof = await col.find_one({"user_id": user_id})
                if existing_prof:
                    existing_names = {s.get("name", "").lower() for s in existing_prof.get("skills", [])}
                    to_add = [s for s in new_skills if s["name"].lower() not in existing_names]
                    if to_add:
                        await col.update_one(
                            {"user_id": user_id},
                            {"$push": {"skills": {"$each": to_add}}}
                        )
                else:
                    await col.insert_one({
                        "user_id": user_id,
                        "skills": new_skills,
                        "projects": parsed.get("projects", []),
                        "completion_percentage": 75,
                        "updated_at": datetime.utcnow()
                    })

        return resume_doc
    except Exception as e:
        logger.error(f"process_and_save_resume error: {e}")
        raise
