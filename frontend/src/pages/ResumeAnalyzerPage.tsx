import { useState, useEffect } from 'react'
import {
  FileText,
  Sparkles,
  AlertCircle,
  RefreshCw,
  History,
  CheckCircle2,
  Trash2,
  Scale,
  Award,
  Layers,
  ChevronRight,
} from 'lucide-react'
import toast from 'react-hot-toast'
import ResumeUpload from '../components/resume/ResumeUpload'
import ResumeScore from '../components/resume/ResumeScore'
import ResumeAnalysisPanel from '../components/resume/ResumeAnalysisPanel'
import Button from '../components/ui/Button'
import { resumeService } from '../services/api'
import type { Resume, ResumeAnalysis } from '../types'

export default function ResumeAnalyzerPage() {
  const [resumes, setResumes] = useState<Resume[]>([])
  const [activeResume, setActiveResume] = useState<Resume | null>(null)
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'detail' | 'compare'>('detail')

  useEffect(() => {
    loadResumes()
  }, [])

  const loadResumes = async () => {
    try {
      const list = await resumeService.getResumes()
      setResumes(list)
      if (list.length > 0) {
        selectResume(list[0])
      }
    } catch (err) {
      console.error(err)
    }
  }

  const selectResume = async (resume: Resume) => {
    setActiveResume(resume)
    setError(null)

    // If analysis is already cached on the resume object, display instantly
    if (resume.analysis && (resume.analysis.score || resume.analysis.strengths)) {
      setAnalysis(resume.analysis)
      return
    }

    setIsAnalyzing(true)
    try {
      const data = await resumeService.analyzeResume(resume.id, false)
      setAnalysis(data)
      // Cache into local list state
      setResumes((prev) =>
        prev.map((r) => (r.id === resume.id ? { ...r, analysis: data } : r))
      )
    } catch (err) {
      console.error(err)
      setError('Unable to fetch detailed analysis for this resume.')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleReanalyze = async () => {
    if (!activeResume) return
    setIsAnalyzing(true)
    setError(null)
    try {
      const freshData = await resumeService.analyzeResume(activeResume.id, true)
      setAnalysis(freshData)
      setResumes((prev) =>
        prev.map((r) => (r.id === activeResume.id ? { ...r, analysis: freshData } : r))
      )
      toast.success('Resume re-analyzed with latest Gemini insights!')
    } catch (err) {
      console.error(err)
      toast.error('Failed to re-analyze resume.')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleUploadSingle = async (file: File) => {
    setIsUploading(true)
    setError(null)
    try {
      const newResume = await resumeService.uploadResume(file)
      setResumes((prev) => [newResume, ...prev])
      await selectResume(newResume)
      toast.success(`Uploaded & analyzed "${file.name}"!`)
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Resume upload failed.')
      toast.error('Failed to upload resume.')
    } finally {
      setIsUploading(false)
    }
  }

  const handleUploadMultiple = async (files: File[]) => {
    setIsUploading(true)
    setError(null)
    try {
      const createdResumes = await resumeService.uploadMultipleResumes(files)
      setResumes((prev) => [...createdResumes, ...prev])
      if (createdResumes.length > 0) {
        await selectResume(createdResumes[0])
      }
      toast.success(`Successfully uploaded & analyzed ${createdResumes.length} resumes!`)
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Batch resume upload failed.')
      toast.error('Failed to upload resumes.')
    } finally {
      setIsUploading(false)
    }
  }

  const handleLoadSample = async () => {
    setError(null)
    try {
      const sampleResume = await resumeService.createSampleResume()
      setResumes((prev) => [sampleResume, ...prev])
      await selectResume(sampleResume)
      toast.success('Loaded sample technical resume!')
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Failed to load sample resume.')
      toast.error('Failed to load sample.')
    }
  }

  const handleDeleteResume = async (resumeId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    try {
      await resumeService.deleteResume(resumeId)
      const remaining = resumes.filter((r) => r.id !== resumeId)
      setResumes(remaining)
      if (activeResume?.id === resumeId) {
        if (remaining.length > 0) {
          selectResume(remaining[0])
        } else {
          setActiveResume(null)
          setAnalysis(null)
        }
      }
      toast.success('Resume removed from history')
    } catch (err) {
      toast.error('Failed to delete resume')
    }
  }

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FDF2F8] text-[#C026D3] border border-[#f0abfc] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            PyMuPDF & Google Gemini AI • Multi-Resume Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">AI Resume Analyzer</h1>
          <p className="text-xs sm:text-sm text-[#71717A] mt-1">
            Upload, analyze, and compare multiple resume versions with instant ATS scoring and actionable feedback.
          </p>
        </div>

        {resumes.length > 1 && (
          <div className="flex items-center gap-1 p-1 bg-white border border-border rounded-xl shadow-xs">
            <button
              onClick={() => setViewMode('detail')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'detail'
                  ? 'bg-[#D946EF] text-white shadow-xs'
                  : 'text-[#71717A] hover:text-[#18181B]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Detailed View
            </button>
            <button
              onClick={() => setViewMode('compare')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'compare'
                  ? 'bg-[#D946EF] text-white shadow-xs'
                  : 'text-[#71717A] hover:text-[#18181B]'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              Compare Resumes ({resumes.length})
            </button>
          </div>
        )}
      </div>

      {/* Upload Zone */}
      <ResumeUpload
        onUpload={handleUploadSingle}
        onUploadMultiple={handleUploadMultiple}
        onLoadSample={handleLoadSample}
        isLoading={isUploading}
      />

      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-xs border border-red-200">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Compare Mode View */}
      {viewMode === 'compare' && resumes.length > 1 && (
        <div className="bg-white border border-border rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <div className="flex items-center gap-2">
              <Scale className="w-5 h-5 text-[#D946EF]" />
              <h3 className="font-bold text-sm text-[#18181B]">Multi-Resume ATS Comparison Matrix</h3>
            </div>
            <span className="text-xs text-[#71717A] font-medium">
              Comparing {resumes.length} uploaded versions
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resumes.map((r, idx) => {
              const rScore = r.analysis?.score || 75
              const isCurrent = activeResume?.id === r.id
              return (
                <div
                  key={r.id}
                  className={`border rounded-2xl p-5 space-y-4 transition-all ${
                    isCurrent
                      ? 'border-[#D946EF] bg-[#FDF2F8]/30 shadow-card-hover'
                      : 'border-border bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5 max-w-[80%]">
                      <div className="w-9 h-9 rounded-xl bg-[#FDF2F8] text-[#D946EF] flex items-center justify-center flex-shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <h4 className="font-bold text-xs text-[#18181B] truncate">{r.filename}</h4>
                        <p className="text-[10px] text-[#71717A]">
                          {new Date(r.uploaded_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-black px-2.5 py-1 rounded-full ${
                        rScore >= 80
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                          : 'bg-fuchsia-50 text-[#C026D3] border border-fuchsia-200'
                      }`}
                    >
                      {rScore}% ATS
                    </span>
                  </div>

                  {r.analysis?.strengths && (
                    <div className="space-y-1.5 text-xs">
                      <p className="text-[11px] font-bold text-[#71717A] uppercase tracking-wider">
                        Top Strength:
                      </p>
                      <p className="text-[#18181B] text-[11px] line-clamp-2 bg-[#FAFAFC] p-2 rounded-lg border border-border">
                        {r.analysis.strengths[0]}
                      </p>
                    </div>
                  )}

                  <div className="pt-2 border-t border-border flex items-center justify-between">
                    <button
                      onClick={() => {
                        selectResume(r)
                        setViewMode('detail')
                      }}
                      className="text-xs font-semibold text-[#D946EF] hover:underline flex items-center gap-1"
                    >
                      Inspect Full Analysis
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => handleDeleteResume(r.id, e)}
                      className="text-gray-400 hover:text-red-500 p-1"
                      title="Delete Resume"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Results View (Detail Mode) */}
      {viewMode === 'detail' && activeResume && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FDF2F8] text-[#D946EF] flex items-center justify-center flex-shrink-0 shadow-sm">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#18181B] flex items-center gap-2">
                  {activeResume.filename}
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Active Resume
                  </span>
                </h3>
                <p className="text-xs text-[#71717A]">
                  Uploaded on {new Date(activeResume.uploaded_at).toLocaleDateString()} • {(activeResume.file_size ? (activeResume.file_size / 1024).toFixed(0) + ' KB' : 'PDF')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                onClick={handleReanalyze}
                disabled={isAnalyzing}
                className="text-xs py-1.5 flex items-center gap-1.5"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin text-[#D946EF]' : ''}`} />
                {isAnalyzing ? 'Re-analyzing...' : 'Re-analyze with Gemini'}
              </Button>
              <button
                onClick={(e) => handleDeleteResume(activeResume.id, e)}
                className="p-2 border border-border rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                title="Delete this resume"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Analysis Panels Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <ResumeScore score={analysis?.score || 78} />
            </div>

            <div className="lg:col-span-2">
              {analysis ? (
                <ResumeAnalysisPanel analysis={analysis} />
              ) : (
                <div className="bg-white border border-border rounded-2xl p-8 text-center text-xs text-[#71717A]">
                  Generating AI insights from your resume...
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Uploaded Resumes History & Switcher */}
      {resumes.length > 0 && (
        <div className="bg-white border border-border rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-[#18181B]">
              <History className="w-4 h-4 text-[#D946EF]" />
              Uploaded Resumes ({resumes.length})
            </div>
            <span className="text-xs text-[#71717A]">
              Click any resume below to instantly view its AI analysis
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {resumes.map((r) => {
              const isSelected = activeResume?.id === r.id
              const rScore = r.analysis?.score
              return (
                <div
                  key={r.id}
                  onClick={() => {
                    selectResume(r)
                    setViewMode('detail')
                  }}
                  className={`group p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#FDF2F8] border-[#D946EF] shadow-sm'
                      : 'bg-[#FAFAFC] border-border hover:border-gray-300'
                  }`}
                >
                  <div className="truncate max-w-[75%]">
                    <p className="font-semibold text-xs text-[#18181B] truncate flex items-center gap-1.5">
                      {r.filename}
                      {isSelected && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D946EF] flex-shrink-0" />
                      )}
                    </p>
                    <p className="text-[10px] text-[#71717A] mt-1">
                      {new Date(r.uploaded_at).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {rScore !== undefined && (
                      <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-white border border-border text-[#C026D3]">
                        {rScore}%
                      </span>
                    )}
                    <button
                      onClick={(e) => handleDeleteResume(r.id, e)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-opacity"
                      title="Delete resume"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
