import { useState } from 'react'
import { Search, RotateCcw, SlidersHorizontal } from 'lucide-react'
import type { InternshipFilter } from '../../types'
import Button from '../ui/Button'

interface FilterPanelProps {
  filters: InternshipFilter
  onFilterChange: (filters: InternshipFilter) => void
  onReset: () => void
}

export default function FilterPanel({ filters, onFilterChange, onReset }: FilterPanelProps) {
  const [skillInput, setSkillInput] = useState('')

  const handleRemoteToggle = (val: boolean | undefined) => {
    onFilterChange({ ...filters, is_remote: val })
  }

  const handleAddSkill = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      e.preventDefault()
      const currentSkills = filters.skills || []
      if (!currentSkills.includes(skillInput.trim())) {
        onFilterChange({ ...filters, skills: [...currentSkills, skillInput.trim()] })
      }
      setSkillInput('')
    }
  }

  const handleRemoveSkill = (skill: string) => {
    const currentSkills = filters.skills || []
    onFilterChange({ ...filters, skills: currentSkills.filter((s) => s !== skill) })
  }

  return (
    <div className="bg-white border border-border rounded-2xl p-5 space-y-6 shadow-sm">
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <div className="flex items-center gap-2 font-bold text-[#18181B] text-sm">
          <SlidersHorizontal className="w-4 h-4 text-[#D946EF]" />
          Filter Internships
        </div>
        <button
          onClick={onReset}
          className="text-xs text-[#71717A] hover:text-[#D946EF] flex items-center gap-1 transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      {/* Keyword Search */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-[#18181B]">Search Keyword</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#71717A]" />
          <input
            type="text"
            placeholder="Title, company, role..."
            value={filters.q || ''}
            onChange={(e) => onFilterChange({ ...filters, q: e.target.value })}
            className="w-full pl-8 pr-3 py-2 text-xs border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
          />
        </div>
      </div>

      {/* Remote Status */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-[#18181B]">Work Mode</label>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => handleRemoteToggle(undefined)}
            className={`py-1.5 text-xs font-medium rounded-lg border transition-all ${
              filters.is_remote === undefined
                ? 'bg-[#FDF2F8] text-[#D946EF] border-[#f0abfc]'
                : 'border-border text-[#71717A] hover:bg-gray-50'
            }`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => handleRemoteToggle(true)}
            className={`py-1.5 text-xs font-medium rounded-lg border transition-all ${
              filters.is_remote === true
                ? 'bg-[#FDF2F8] text-[#D946EF] border-[#f0abfc]'
                : 'border-border text-[#71717A] hover:bg-gray-50'
            }`}
          >
            Remote
          </button>
          <button
            type="button"
            onClick={() => handleRemoteToggle(false)}
            className={`py-1.5 text-xs font-medium rounded-lg border transition-all ${
              filters.is_remote === false
                ? 'bg-[#FDF2F8] text-[#D946EF] border-[#f0abfc]'
                : 'border-border text-[#71717A] hover:bg-gray-50'
            }`}
          >
            On-site
          </button>
        </div>
      </div>

      {/* Location */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-[#18181B]">Location</label>
        <input
          type="text"
          placeholder="e.g. Bangalore, Mumbai, Remote"
          value={filters.location || ''}
          onChange={(e) => onFilterChange({ ...filters, location: e.target.value })}
          className="w-full px-3 py-2 text-xs border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
        />
      </div>

      {/* Skills Filter */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-[#18181B]">Required Skills</label>
        <input
          type="text"
          placeholder="Type skill & press Enter"
          value={skillInput}
          onChange={(e) => setSkillInput(e.target.value)}
          onKeyDown={handleAddSkill}
          className="w-full px-3 py-2 text-xs border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
        />
        {filters.skills && filters.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {filters.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#FDF2F8] text-[#C026D3] border border-[#f0abfc]"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(skill)}
                  className="hover:text-red-500 font-bold ml-0.5"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Minimum Stipend */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <label className="font-semibold text-[#18181B]">Min Stipend (₹/mo)</label>
          <span className="text-[#D946EF] font-bold">
            {filters.min_salary ? `₹${(filters.min_salary / 1000).toFixed(0)}K` : 'Any'}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100000"
          step="5000"
          value={filters.min_salary || 0}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              min_salary: Number(e.target.value) || undefined,
            })
          }
          className="w-full accent-[#D946EF]"
        />
        <div className="flex justify-between text-[10px] text-[#71717A]">
          <span>₹0</span>
          <span>₹50K</span>
          <span>₹100K+</span>
        </div>
      </div>
    </div>
  )
}
