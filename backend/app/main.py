from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.database.session import connect_to_mongo, close_mongo_connection
from app.api.routes import (
    auth,
    profile,
    resumes,
    internships,
    recommendations,
    applications,
    saved,
    roadmap,
    assistant,
    notifications,
    admin,
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    await connect_to_mongo()
    yield
    await close_mongo_connection()


app = FastAPI(
    title="InternMatch AI API",
    description="Production AI Internship Recommendation Platform API",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        settings.frontend_url,
        "http://localhost:5173",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
        "*",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(profile.router)
app.include_router(resumes.router)
app.include_router(internships.router)
app.include_router(recommendations.router)
app.include_router(applications.router)
app.include_router(saved.router)
app.include_router(roadmap.router)
app.include_router(assistant.router)
app.include_router(notifications.router)
app.include_router(admin.router)


@app.get("/")
async def root():
    return {
        "status": "ok",
        "app": "InternMatch AI API",
        "version": "1.0.0",
        "docs": "/docs",
    }


@app.get("/health")
async def health():
    return {"status": "healthy"}
