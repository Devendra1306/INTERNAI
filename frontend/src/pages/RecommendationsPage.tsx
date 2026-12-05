import { useState, useEffect } from 'react'
import { Sparkles, RefreshCw, Filter, SlidersHorizontal } from 'lucide-react'
import toast from 'react-hot-toast'
import RecommendationCard from '../components/internship/RecommendationCard'
import Button from '../components/ui/Button'
import { recommendationService, internshipService } from '../services/api'
import type { Recommendation } from '../types'

export default function RecommendationsPage() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set())
  const [isLoading, setIsLoading] = useState(true)
  const [isGenerating, setIsGenerating] = useState(false)
  const [minScore, setMinScore] = useState<number>(0)
  const [remoteOnly, setRemoteOnly] = useState(false)

  useEffect(() => {
    loadRecommendations()
  }, [])

  const loadRecommendations = async () => {
    setIsLoading(true)
    try {
      const [recs, saved] = await Promise.all([
        recommendationService.getRecommendations(),
        internshipService.getSaved(),
      ])
      setRecommendations(recs)
      setSavedIds(new Set(saved.map((s) => s.id)))
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleGenerate = async () => {
    setIsGenerating(true)
    try {
      const newRecs = await recommendationService.generateRecommendations()
      setRecommendations(newRecs)
      toast.success('Generated fresh AI internship recommendations!')
    } catch (err) {
      console.error(err)
      toast.error('Failed to regenerate recommendations')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSave = async (id: string) => {
    try {
      await internshipService.saveInternship(id)
      setSavedIds((prev) => new Set([...prev, id]))
      toast.success('Saved to bookmarks!')
    } catch (e) {
      toast.error('Failed to bookmark internship')
    }
  }

  const handleUnsave = async (id: string) => {
    try {
      await internshipService.unsaveInternship(id)
      setSavedIds((prev) => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
      toast.success('Removed from bookmarks')
    } catch (e) {
      toast.error('Failed to remove bookmark')
    }
  }

  const filteredRecs = recommendations.filter((r) => {
    if (r.score < minScore) return false
    if (remoteOnly && !r.internship.is_remote) return false
    return true
  })

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FDF2F8] text-[#C026D3] border border-[#f0abfc] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Weighted Hybrid AI Match Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">
            Recommended Internships
          </h1>
          <p className="text-xs sm:text-sm text-[#71717A] mt-1">
            Calculated via 40% Skills + 25% Eligibility + 15% Projects + 10% Interests + 10% Preferences.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={handleGenerate}
          disabled={isGenerating}
          className="flex items-center gap-2 text-xs shadow-magenta"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
          {isGenerating ? 'Re-calculating Matches...' : 'Refresh AI Matches'}
        </Button>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white border border-border rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#18181B]">Min Match:</span>
            <select
              value={minScore}
              onChange={(e) => setMinScore(Number(e.target.value))}
              className="px-2.5 py-1.5 border border-border rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-[#D946EF]"
            >
              <option value={0}>All Scores</option>
              <option value={50}>50% and above</option>
              <option value={70}>70% and above</option>
              <option value={85}>85% and above</option>
            </select>
          </div>

          <label className="flex items-center gap-2 cursor-pointer font-semibold text-[#18181B]">
            <input
              type="checkbox"
              checked={remoteOnly}
              onChange={(e) => setRemoteOnly(e.target.checked)}
              className="accent-[#D946EF] rounded"
            />
            Remote Only
          </label>
        </div>

        <span className="text-xs text-[#71717A] font-medium">
          Showing {filteredRecs.length} matches
        </span>
      </div>

      {/* Recommendations Feed */}
      {isLoading ? (
        <div className="p-12 text-center text-xs text-[#71717A] bg-white rounded-2xl border border-border">
          Finding optimal internship matches for your profile...
        </div>
      ) : filteredRecs.length === 0 ? (
        <div className="bg-white border border-border rounded-2xl p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-xl bg-[#FDF2F8] text-[#D946EF] mx-auto flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-sm text-[#18181B]">No matches fit current filters</h3>
          <p className="text-xs text-[#71717A]">
            Try relaxing your match score threshold or click Refresh AI Matches.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRecs.map((rec) => (
            <RecommendationCard
              key={rec.internship.id}
              recommendation={rec}
              isSaved={savedIds.has(rec.internship.id)}
              onSave={() => handleSave(rec.internship.id)}
              onUnsave={() => handleUnsave(rec.internship.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
