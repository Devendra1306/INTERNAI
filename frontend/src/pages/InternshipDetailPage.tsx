import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Bookmark, BookmarkCheck, ExternalLink, Sparkles, MapPin, DollarSign, Calendar, Building, CheckCircle2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { internshipService, recommendationService, applicationService } from '../services/api'
import type { Internship, Recommendation } from '../types'
import Button from '../components/ui/Button'
import MatchScore from '../components/ui/MatchScore'
import { formatSalary } from '../lib/utils'

export default function InternshipDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [internship, setInternship] = useState<Internship | null>(null)
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null)
  const [isSaved, setIsSaved] = useState(false)
  const [isApplied, setIsApplied] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    const fetchDetails = async () => {
      try {
        const [data, rec, savedList, appsList] = await Promise.allSettled([
          internshipService.getInternship(id),
          recommendationService.getRecommendation(id),
          internshipService.getSaved(),
          applicationService.getApplications(),
        ])
        if (data.status === 'fulfilled') setInternship(data.value)
        if (rec.status === 'fulfilled') setRecommendation(rec.value)
        if (savedList.status === 'fulfilled') {
          setIsSaved(savedList.value.some((s) => s.id === id))
        }
        if (appsList.status === 'fulfilled') {
          setIsApplied(appsList.value.some((a) => a.internship_id === id))
        }
      } catch (err) {
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchDetails()
  }, [id])

  const handleToggleSave = async () => {
    if (!id) return
    try {
      if (isSaved) {
        await internshipService.unsaveInternship(id)
        setIsSaved(false)
        toast.success('Removed from bookmarks')
      } else {
        await internshipService.saveInternship(id)
        setIsSaved(true)
        toast.success('Saved to bookmarks!')
      }
    } catch (e) {
      toast.error('Failed to update bookmark')
    }
  }

  const handleTrackApplication = async () => {
    if (!id || !internship) return
    try {
      await applicationService.createApplication({
        internship_id: id,
        status: 'applied',
        apply_url: internship.apply_url,
      })
      setIsApplied(true)
      toast.success('Added to your Applications Tracker (Kanban)!')
    } catch (err: any) {
      toast.error(err?.response?.data?.detail || 'Already tracked in applications')
    }
  }

  if (isLoading) {
    return (
      <div className="p-8 max-w-4xl mx-auto text-center text-xs text-[#71717A]">
        Loading internship details...
      </div>
    )
  }

  if (!internship) {
    return (
      <div className="p-8 max-w-4xl mx-auto text-center space-y-3">
        <h2 className="font-bold text-base text-[#18181B]">Internship not found</h2>
        <Button variant="secondary" onClick={() => navigate('/internships')}>
          Back to Internships
        </Button>
      </div>
    )
  }

  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-xs font-semibold text-[#71717A] hover:text-[#D946EF] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Listings
      </button>

      {/* Main Details Card */}
      <div className="bg-white border border-border rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-border">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-magenta flex items-center justify-center text-white font-bold text-lg shadow-magenta flex-shrink-0">
              {internship.company.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#18181B]">{internship.title}</h1>
              <p className="text-sm font-semibold text-[#D946EF] mt-1">{internship.company}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#71717A] mt-2">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {internship.location} {internship.is_remote && '(Remote)'}
                </span>
                <span className="flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5" />
                  {formatSalary(internship.salary_min, internship.salary_max, internship.currency, internship.salary_period)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {recommendation && (
              <div className="text-center sm:text-right">
                <MatchScore score={Math.round(recommendation.score)} size="lg" />
                <span className="block text-[10px] text-[#71717A] font-semibold mt-1">
                  Compatibility
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Gemini Explanation Box if available */}
        {recommendation?.explanation && (
          <div className="p-4 bg-[#FDF2F8] border border-[#f0abfc] rounded-2xl text-xs space-y-1.5">
            <div className="font-bold text-[#C026D3] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              AI Match Explanation:
            </div>
            <p className="text-[#18181B] leading-relaxed">{recommendation.explanation}</p>
          </div>
        )}

        {/* Required Skills */}
        <div className="space-y-2">
          <h3 className="font-bold text-xs uppercase tracking-wider text-[#71717A]">
            Required Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {internship.skills.map((s) => (
              <span
                key={s}
                className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FDF2F8] text-[#C026D3] border border-[#f0abfc]"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Description Body */}
        <div className="space-y-3 pt-4 border-t border-border">
          <h3 className="font-bold text-sm text-[#18181B]">Job Description & Overview</h3>
          <div className="text-xs sm:text-sm text-[#71717A] leading-relaxed whitespace-pre-wrap">
            {internship.description}
          </div>
        </div>

        {/* Apply CTA */}
        <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              onClick={handleToggleSave}
              className="text-xs flex items-center gap-1.5"
            >
              {isSaved ? <BookmarkCheck className="w-3.5 h-3.5 text-[#D946EF]" /> : <Bookmark className="w-3.5 h-3.5" />}
              {isSaved ? 'Saved to Bookmarks' : 'Save for Later'}
            </Button>

            <Button
              variant="secondary"
              onClick={handleTrackApplication}
              disabled={isApplied}
              className="text-xs flex items-center gap-1.5"
            >
              <CheckCircle2 className={`w-3.5 h-3.5 ${isApplied ? 'text-emerald-600' : 'text-[#71717A]'}`} />
              {isApplied ? 'Tracked in Applications' : 'Track Application'}
            </Button>
          </div>

          {internship.apply_url && (
            <a
              href={internship.apply_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleTrackApplication}
              className="btn-primary text-xs sm:text-sm flex items-center gap-2 py-2.5 px-6 shadow-magenta"
            >
              Apply on Company Portal
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
