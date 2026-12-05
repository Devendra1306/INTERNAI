import { useState, useEffect } from 'react'
import { Map, Sparkles, CheckCircle2, Clock, BookOpen, Target, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { roadmapService } from '../services/api'
import type { RoadmapItem } from '../types'
import Button from '../components/ui/Button'

export default function RoadmapPage() {
  const [targetRole, setTargetRole] = useState('AI / Machine Learning Intern')
  const [missingSkills, setMissingSkills] = useState<string[]>([])
  const [items, setItems] = useState<RoadmapItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isGenerating, setIsGenerating] = useState(false)

  useEffect(() => {
    loadRoadmap()
  }, [])

  const loadRoadmap = async () => {
    setIsLoading(true)
    try {
      const data = await roadmapService.getRoadmap()
      if (data) {
        setTargetRole(data.target_role || 'Full Stack Developer Intern')
        setMissingSkills(data.missing_skills || [])
        setItems(data.items || [])
      }
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!targetRole.trim()) return
    setIsGenerating(true)
    try {
      const data = await roadmapService.generateRoadmap(targetRole.trim())
      setTargetRole(data.target_role)
      setMissingSkills(data.missing_skills || [])
      setItems(data.items || [])
      toast.success(`Generated curriculum for ${data.target_role}!`)
    } catch (err) {
      console.error(err)
      toast.error('Failed to generate roadmap')
    } finally {
      setIsGenerating(false)
    }
  }

  const toggleItemStatus = async (itemId: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'completed' ? 'in_progress' : currentStatus === 'in_progress' ? 'completed' : 'in_progress'
    try {
      await roadmapService.updateRoadmapItem(itemId, { status: nextStatus })
      setItems((prev) => prev.map((item) => (item.id === itemId ? { ...item, status: nextStatus as any } : item)))
      toast.success(nextStatus === 'completed' ? 'Marked step completed! 🎉' : 'Status updated to In Progress')
    } catch (err) {
      console.error(err)
      toast.error('Failed to update step status')
    }
  }

  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto space-y-8">
      {/* Top Banner */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FDF2F8] text-[#C026D3] border border-[#f0abfc] mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          Gemini Skill-Gap Engine
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">
          AI Learning Roadmap
        </h1>
        <p className="text-xs sm:text-sm text-[#71717A] mt-1">
          Bridge the gap between your current skillset and what top companies demand for target roles.
        </p>
      </div>

      {/* Target Role Form */}
      <form
        onSubmit={handleGenerate}
        className="bg-white border border-border rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-center gap-3"
      >
        <div className="relative flex-1 w-full">
          <Target className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717A]" />
          <input
            type="text"
            required
            placeholder="Target Internship Role (e.g. AI / ML Intern, Frontend Engineer, DevOps)"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
          />
        </div>
        <Button
          type="submit"
          variant="primary"
          disabled={isGenerating}
          className="w-full sm:w-auto text-xs py-2.5 px-6 shadow-magenta flex items-center justify-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {isGenerating ? 'Generating Roadmap...' : 'Generate AI Roadmap'}
        </Button>
      </form>

      {/* Missing Skills Identified */}
      {missingSkills.length > 0 && (
        <div className="bg-[#FDF2F8]/70 border border-[#f0abfc] rounded-2xl p-5 space-y-2">
          <h3 className="font-bold text-xs text-[#C026D3] uppercase tracking-wider">
            Critical Skill Gaps Identified for {targetRole}:
          </h3>
          <div className="flex flex-wrap gap-2">
            {missingSkills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-full text-xs font-semibold bg-white text-[#C026D3] border border-[#f0abfc] shadow-sm"
              >
                + {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Roadmap Vertical Progression Timeline */}
      <div className="space-y-4">
        <h3 className="font-bold text-base text-[#18181B]">Structured Progression Steps</h3>

        {isLoading ? (
          <div className="p-12 text-center text-xs text-[#71717A] bg-white rounded-2xl border border-border">
            Loading your personalized curriculum...
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white border border-border rounded-2xl p-12 text-center space-y-3">
            <Map className="w-8 h-8 text-[#D946EF] mx-auto" />
            <h4 className="font-bold text-sm text-[#18181B]">No roadmap generated yet</h4>
            <p className="text-xs text-[#71717A]">
              Enter your target internship role above and let Gemini formulate your step-by-step roadmap.
            </p>
          </div>
        ) : (
          <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#E5E7EB]">
            {items.map((item, idx) => {
              const isCompleted = item.status === 'completed'
              const isInProgress = item.status === 'in_progress'

              return (
                <div key={item.id || idx} className="relative group">
                  {/* Step Marker Dot */}
                  <div
                    onClick={() => toggleItemStatus(item.id, item.status)}
                    className={`absolute -left-6 sm:-left-8 top-3 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer transition-all ${
                      isCompleted
                        ? 'bg-green-600 text-white shadow-md'
                        : isInProgress
                        ? 'bg-[#D946EF] text-white shadow-magenta'
                        : 'bg-white border-2 border-gray-300 text-gray-400'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <span className="text-[10px] font-bold">{idx + 1}</span>
                    )}
                  </div>

                  {/* Card Content */}
                  <div
                    className={`bg-white border rounded-2xl p-5 shadow-sm transition-all ${
                      isCompleted
                        ? 'border-green-200 bg-green-50/20'
                        : isInProgress
                        ? 'border-[#D946EF] shadow-card-hover'
                        : 'border-border'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-border">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-[#18181B]">{item.skill}</h4>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            item.priority === 'high'
                              ? 'bg-red-50 text-red-600'
                              : 'bg-blue-50 text-blue-600'
                          }`}
                        >
                          {item.priority} Priority
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-[#71717A]">
                        <Clock className="w-3.5 h-3.5" />
                        <span>~{item.duration_weeks || 2} weeks</span>
                        <button
                          onClick={() => toggleItemStatus(item.id, item.status)}
                          className={`ml-2 px-2.5 py-1 rounded-lg text-[10px] font-semibold transition-colors ${
                            isCompleted
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-700 hover:bg-[#FDF2F8] hover:text-[#D946EF]'
                          }`}
                        >
                          {isCompleted ? '✓ Completed' : isInProgress ? 'In Progress' : 'Mark Started'}
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-[#71717A] mt-3 leading-relaxed">{item.description}</p>

                    {item.project_suggestion && (
                      <div className="mt-3 p-3 bg-[#FAFAFC] border border-border rounded-xl text-xs space-y-1">
                        <span className="font-bold text-[#18181B] text-[11px] block">
                          💡 Portfolio Project Suggestion:
                        </span>
                        <p className="text-[#71717A]">{item.project_suggestion}</p>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
