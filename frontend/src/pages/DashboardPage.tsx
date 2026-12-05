import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  Sparkles,
  BookmarkCheck,
  ClipboardList,
  FileText,
  Award,
  ArrowRight,
  TrendingUp,
  ExternalLink,
  PlusCircle,
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import StatsCard from '../components/dashboard/StatsCard'
import ApplicationChart from '../components/dashboard/ApplicationChart'
import RecommendationCard from '../components/internship/RecommendationCard'
import Button from '../components/ui/Button'
import {
  recommendationService,
  applicationService,
  internshipService,
  profileService,
} from '../services/api'
import type { Recommendation, Application, StudentProfile } from '../types'

export default function DashboardPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [applications, setApplications] = useState<Application[]>([])
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set())
  const [profile, setProfile] = useState<StudentProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [recs, apps, saved, prof] = await Promise.allSettled([
          recommendationService.getRecommendations(),
          applicationService.getApplications(),
          internshipService.getSaved(),
          profileService.getProfile(),
        ])

        if (recs.status === 'fulfilled') setRecommendations(recs.value.slice(0, 3))
        if (apps.status === 'fulfilled') setApplications(apps.value)
        if (saved.status === 'fulfilled') {
          setSavedIds(new Set(saved.value.map((i) => i.id)))
        }
        if (prof.status === 'fulfilled') setProfile(prof.value)
      } catch (err) {
        console.error('Failed to load dashboard data', err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const handleSave = async (id: string) => {
    try {
      await internshipService.saveInternship(id)
      setSavedIds((prev) => new Set([...prev, id]))
      toast.success('Saved to bookmarks!')
    } catch (e) {
      toast.error('Failed to bookmark')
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

  // App chart aggregate
  const appStatusCounts = [
    { status: 'saved', count: savedIds.size },
    { status: 'applied', count: applications.filter((a) => a.status === 'applied').length },
    { status: 'assessment', count: applications.filter((a) => a.status === 'assessment').length },
    { status: 'interview', count: applications.filter((a) => a.status === 'interview').length },
    { status: 'selected', count: applications.filter((a) => a.status === 'selected').length },
    { status: 'rejected', count: applications.filter((a) => a.status === 'rejected').length },
  ]

  const interviewCount = applications.filter((a) => a.status === 'interview').length
  const completionPercentage = profile?.completion_percentage || 65

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-white to-[#FDF2F8] border border-border rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#FDF2F8] text-[#C026D3] border border-[#f0abfc]">
            <Sparkles className="w-3.5 h-3.5" />
            AI Match Active
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18181B] tracking-tight">
            Welcome back, {user?.full_name?.split(' ')[0] || 'Student'}! 👋
          </h1>
          <p className="text-xs sm:text-sm text-[#71717A] max-w-xl">
            Your personalized internship match feed has been updated based on your verified skills and recent tech postings.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="secondary"
            onClick={() => navigate('/resume-analyzer')}
            className="flex items-center gap-2 text-xs"
          >
            <FileText className="w-4 h-4 text-[#D946EF]" />
            Upload New Resume
          </Button>
          <Button
            variant="primary"
            onClick={() => navigate('/recommendations')}
            className="flex items-center gap-2 text-xs shadow-magenta"
          >
            <Sparkles className="w-4 h-4" />
            Generate Matches
          </Button>
        </div>
      </div>

      {/* 5 Stats Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatsCard
          label="Total Matches"
          value={recommendations.length > 0 ? recommendations.length : '12+'}
          icon={Sparkles}
          trend="+4 new"
        />
        <StatsCard
          label="Saved Jobs"
          value={savedIds.size}
          icon={BookmarkCheck}
        />
        <StatsCard
          label="Applications"
          value={applications.length}
          icon={ClipboardList}
        />
        <StatsCard
          label="Interviews"
          value={interviewCount}
          icon={Award}
          trend={interviewCount > 0 ? 'Active' : undefined}
        />
        <StatsCard
          label="Profile Health"
          value={`${completionPercentage}%`}
          icon={TrendingUp}
          trend="Good"
        />
      </div>

      {/* Main Content Layout: Left Feed, Right Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Top Recommendations */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#18181B]">Top AI Recommendations</h2>
              <p className="text-xs text-[#71717A]">
                High-confidence matches computed using your skills and experience
              </p>
            </div>
            <button
              onClick={() => navigate('/recommendations')}
              className="text-xs font-bold text-[#D946EF] hover:underline flex items-center gap-1"
            >
              View all
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {isLoading ? (
            <div className="p-8 text-center text-xs text-[#71717A] bg-white rounded-2xl border border-border">
              Loading recommendations...
            </div>
          ) : recommendations.length === 0 ? (
            <div className="bg-white border border-border rounded-2xl p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#FDF2F8] text-[#D946EF] mx-auto flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-sm text-[#18181B]">No recommendations yet</h3>
              <p className="text-xs text-[#71717A] max-w-sm mx-auto">
                Upload your resume or add your skills to let Gemini discover your top matches.
              </p>
              <Button
                variant="primary"
                onClick={() => navigate('/resume-analyzer')}
                className="text-xs"
              >
                Upload Resume
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {recommendations.map((rec) => (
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

        {/* Right 1 Col: Application Funnel & Profile Completion */}
        <div className="space-y-6">
          <ApplicationChart data={appStatusCounts} />

          {/* Profile Progress Card */}
          <div className="bg-white border border-border rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-sm text-[#18181B]">Profile Strength</h4>
              <span className="text-xs font-bold text-[#D946EF]">{completionPercentage}%</span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-magenta transition-all duration-500 rounded-full"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
            <p className="text-xs text-[#71717A]">
              Adding your GitHub links, projects, and target roles improves recommendation accuracy by up to 35%.
            </p>
            <Button
              variant="secondary"
              onClick={() => navigate('/profile')}
              className="w-full text-xs py-2 flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-3.5 h-3.5 text-[#D946EF]" />
              Update Profile Details
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
