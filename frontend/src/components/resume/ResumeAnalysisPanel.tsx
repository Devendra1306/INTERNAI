import { useState } from 'react'
import { CheckCircle2, AlertTriangle, Lightbulb, Tag, FileText } from 'lucide-react'
import type { ResumeAnalysis } from '../../types'

interface ResumeAnalysisPanelProps {
  analysis: ResumeAnalysis
}

export default function ResumeAnalysisPanel({ analysis }: ResumeAnalysisPanelProps) {
  const [activeTab, setActiveTab] = useState<'strengths' | 'weaknesses' | 'improvements' | 'keywords'>('strengths')

  const tabs = [
    { id: 'strengths', label: 'Strengths', icon: CheckCircle2, count: analysis.strengths?.length },
    { id: 'weaknesses', label: 'Areas to Improve', icon: AlertTriangle, count: analysis.weaknesses?.length },
    { id: 'improvements', label: 'Actionable Advice', icon: Lightbulb, count: analysis.improvements?.length },
    { id: 'keywords', label: 'Recommended Keywords', icon: Tag, count: analysis.keywords?.length },
  ] as const

  return (
    <div className="bg-white border border-border rounded-2xl p-6 shadow-sm space-y-6">
      {/* Tab Navigation */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-3">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-[#FDF2F8] text-[#D946EF] border border-[#f0abfc]'
                  : 'text-[#71717A] hover:bg-gray-50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
              {tab.count !== undefined && (
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isActive ? 'bg-[#D946EF] text-white' : 'bg-gray-100 text-[#71717A]'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      <div className="space-y-4">
        {activeTab === 'strengths' && (
          <div className="space-y-2.5">
            {analysis.strengths && analysis.strengths.length > 0 ? (
              analysis.strengths.map((str, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 bg-green-50/70 border border-green-200/60 rounded-xl text-xs text-green-900"
                >
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{str}</span>
                </div>
              ))
            ) : (
              <p className="text-xs text-[#71717A]">No strengths data found.</p>
            )}
          </div>
        )}

        {activeTab === 'weaknesses' && (
          <div className="space-y-2.5">
            {analysis.weaknesses && analysis.weaknesses.length > 0 ? (
              analysis.weaknesses.map((weak, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 bg-amber-50/70 border border-amber-200/60 rounded-xl text-xs text-amber-900"
                >
                  <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{weak}</span>
                </div>
              ))
            ) : (
              <p className="text-xs text-[#71717A]">No weaknesses detected.</p>
            )}
          </div>
        )}

        {activeTab === 'improvements' && (
          <div className="space-y-3">
            {analysis.summary_improvement && (
              <div className="p-4 bg-[#FDF2F8] border border-[#f0abfc] rounded-xl text-xs space-y-1.5">
                <p className="font-bold text-[#C026D3] flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" />
                  Optimized Professional Summary:
                </p>
                <p className="text-[#18181B] leading-relaxed italic">
                  "{analysis.summary_improvement}"
                </p>
              </div>
            )}

            {analysis.improvements && analysis.improvements.length > 0 && (
              <div className="space-y-2">
                {analysis.improvements.map((imp, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 bg-purple-50/60 border border-purple-200/60 rounded-xl text-xs text-purple-900"
                  >
                    <Lightbulb className="w-4 h-4 text-[#D946EF] flex-shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{imp}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'keywords' && (
          <div className="space-y-3">
            <p className="text-xs text-[#71717A]">
              Include these high-demand industry keywords to pass screening and improve compatibility:
            </p>
            <div className="flex flex-wrap gap-2">
              {analysis.keywords && analysis.keywords.length > 0 ? (
                analysis.keywords.map((kw, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FAFAFC] border border-border text-[#18181B] hover:border-[#D946EF] transition-colors"
                  >
                    +{kw}
                  </span>
                ))
              ) : (
                <p className="text-xs text-[#71717A]">No keywords recommended.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
