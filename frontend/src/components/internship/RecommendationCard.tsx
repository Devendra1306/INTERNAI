import { useState } from 'react'
import { Sparkles, Bookmark, BookmarkCheck, ExternalLink, ChevronDown, ChevronUp, CheckCircle, AlertCircle } from 'lucide-react'
import type { Recommendation } from '../../types'
import MatchScore from '../ui/MatchScore'
import Button from '../ui/Button'
import { formatSalary } from '../../lib/utils'

interface RecommendationCardProps {
  recommendation: Recommendation
  isSaved: boolean
  onSave: () => void
  onUnsave: () => void
  onApply?: () => void
}

export default function RecommendationCard({
  recommendation,
  isSaved,
  onSave,
  onUnsave,
  onApply,
}: RecommendationCardProps) {
  const [showExplanation, setShowExplanation] = useState(false)
  const { internship, score, explanation, matched_skills, missing_skills } = recommendation

  const initials = internship.company.slice(0, 2).toUpperCase()

  return (
    <div className="bg-white rounded-2xl border border-border p-6 shadow-sm hover:shadow-card-hover transition-all duration-200">
      {/* Top Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-magenta flex items-center justify-center text-white font-bold text-sm shadow-magenta flex-shrink-0">
            {initials}
          </div>
          <div>
            <h3 className="font-bold text-base text-[#18181B] leading-snug line-clamp-1">
              {internship.title}
            </h3>
            <p className="text-xs font-medium text-[#71717A] mt-0.5">
              {internship.company} • {internship.location} {internship.is_remote && '(Remote)'}
            </p>
          </div>
        </div>

        {/* Compatibility Match Score */}
        <div className="flex-shrink-0 text-right">
          <MatchScore score={Math.round(score)} size="md" />
          <span className="block text-[10px] text-[#71717A] font-semibold mt-1">
            Match Score
          </span>
        </div>
      </div>

      {/* Stipend & Metadata */}
      <div className="flex flex-wrap items-center gap-2 mb-4 text-xs font-medium text-[#71717A]">
        <span className="px-2.5 py-1 rounded-md bg-[#FAFAFC] border border-border">
          💰 {formatSalary(internship.salary_min, internship.salary_max, internship.currency, internship.salary_period)}
        </span>
        {internship.employment_type && (
          <span className="px-2.5 py-1 rounded-md bg-[#FAFAFC] border border-border capitalize">
            {internship.employment_type}
          </span>
        )}
      </div>

      {/* Matched & Missing Skills */}
      <div className="space-y-2 mb-4">
        {matched_skills && matched_skills.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-green-700 flex items-center gap-1 mr-1">
              <CheckCircle className="w-3 h-3" /> Matched:
            </span>
            {matched_skills.map((s) => (
              <span
                key={s}
                className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-green-50 text-green-700 border border-green-200"
              >
                {s}
              </span>
            ))}
          </div>
        )}

        {missing_skills && missing_skills.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-amber-700 flex items-center gap-1 mr-1">
              <AlertCircle className="w-3 h-3" /> Missing:
            </span>
            {missing_skills.slice(0, 4).map((s) => (
              <span
                key={s}
                className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-amber-700 border border-amber-200"
              >
                {s}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* AI Explanation Accordion */}
      {explanation && (
        <div className="mb-4 bg-[#FDF2F8]/60 border border-[#f0abfc]/50 rounded-xl p-3.5 text-xs text-[#18181B]">
          <button
            onClick={() => setShowExplanation(!showExplanation)}
            className="flex items-center justify-between w-full font-semibold text-[#C026D3] text-left"
          >
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Why this matches you (Gemini AI)
            </span>
            {showExplanation ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
          {showExplanation && (
            <p className="mt-2 text-[#71717A] leading-relaxed pt-2 border-t border-[#f0abfc]/30">
              {explanation}
            </p>
          )}
        </div>
      )}

      {/* Bottom Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-border mt-2">
        <button
          onClick={isSaved ? onUnsave : onSave}
          className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
            isSaved
              ? 'bg-[#FDF2F8] text-[#D946EF] border-[#f0abfc]'
              : 'border-border text-[#71717A] hover:bg-[#FAFAFC]'
          }`}
        >
          {isSaved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
          {isSaved ? 'Saved' : 'Save'}
        </button>

        <div className="flex items-center gap-2">
          {internship.apply_url && (
            <a
              href={internship.apply_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onApply}
              className="btn-primary text-xs flex items-center gap-1.5 py-1.5"
            >
              Apply Now
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
