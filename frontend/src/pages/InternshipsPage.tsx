import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Search, ChevronLeft, ChevronRight, Briefcase, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'
import { InternshipCard } from '../components/internship/InternshipCard'
import FilterPanel from '../components/internship/FilterPanel'
import { internshipService } from '../services/api'
import type { Internship, InternshipFilter } from '../types'

export default function InternshipsPage() {
  const [searchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') || ''
  const navigate = useNavigate()

  const [internships, setInternships] = useState<Internship[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set())
  const [activeChip, setActiveChip] = useState<string>('all')

  const [filters, setFilters] = useState<InternshipFilter>({
    q: initialQuery,
  })

  useEffect(() => {
    loadInternships()
    loadSaved()
  }, [filters, page])

  const loadInternships = async () => {
    setIsLoading(true)
    try {
      const data = await internshipService.getInternships(filters, page, 12)
      setInternships(data.items)
      setTotal(data.total)
      setTotalPages(data.pages || 1)
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const loadSaved = async () => {
    try {
      const saved = await internshipService.getSaved()
      setSavedIds(new Set(saved.map((s) => s.id)))
    } catch (e) {}
  }

  const handleSave = async (id: string) => {
    try {
      await internshipService.saveInternship(id)
      setSavedIds((prev) => new Set([...prev, id]))
      toast.success('Internship saved to your bookmarks!')
    } catch (e) {
      toast.error('Failed to save internship')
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
      toast.success('Removed from saved bookmarks')
    } catch (e) {
      toast.error('Failed to remove bookmark')
    }
  }

  const handleChipClick = (key: string) => {
    setActiveChip(key)
    setPage(1)
    if (key === 'all') {
      setFilters({})
    } else if (key === 'remote') {
      setFilters({ is_remote: true })
    } else if (key === 'ai') {
      setFilters({ q: 'AI' })
    } else if (key === 'react') {
      setFilters({ q: 'React' })
    } else if (key === 'backend') {
      setFilters({ q: 'Backend' })
    } else if (key === 'high_stipend') {
      setFilters({ min_salary: 40000 })
    }
  }

  const quickChips = [
    { key: 'all', label: 'All Listings' },
    { key: 'remote', label: '🌐 Remote Only' },
    { key: 'ai', label: '✨ AI & Machine Learning' },
    { key: 'react', label: '⚛️ Frontend / React' },
    { key: 'backend', label: '⚡ Backend & Cloud' },
    { key: 'high_stipend', label: '💰 Stipend ≥ ₹40,000' },
  ]

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">
          Explore Tech Internships
        </h1>
        <p className="text-xs sm:text-sm text-[#71717A] mt-1">
          Search, filter, and discover active opportunities across top tech companies and startups.
        </p>
      </div>

      {/* Quick Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {quickChips.map((chip) => {
          const isActive = activeChip === chip.key
          return (
            <button
              key={chip.key}
              onClick={() => handleChipClick(chip.key)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-[#D946EF] text-white shadow-sm shadow-fuchsia-200'
                  : 'bg-white border border-border text-[#71717A] hover:border-[#D946EF] hover:text-[#18181B]'
              }`}
            >
              {chip.label}
            </button>
          )
        })}
      </div>

      {/* 2 Column Layout: Filters on left, Cards on right */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <FilterPanel
            filters={filters}
            onFilterChange={(newFilters) => {
              setFilters(newFilters)
              setPage(1)
            }}
            onReset={() => {
              setFilters({})
              setPage(1)
            }}
          />
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between text-xs text-[#71717A]">
            <span>
              Showing <strong className="text-[#18181B]">{internships.length}</strong> of{' '}
              <strong className="text-[#18181B]">{total}</strong> internships
            </span>
          </div>

          {isLoading ? (
            <div className="p-12 text-center text-xs text-[#71717A] bg-white rounded-2xl border border-border">
              Fetching internships...
            </div>
          ) : internships.length === 0 ? (
            <div className="bg-white border border-border rounded-2xl p-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#FDF2F8] text-[#D946EF] mx-auto flex items-center justify-center">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-sm text-[#18181B]">No internships found</h3>
              <p className="text-xs text-[#71717A]">
                Try adjusting your search keywords or resetting filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {internships.map((internship) => (
                <InternshipCard
                  key={internship.id}
                  internship={internship}
                  isSaved={savedIds.has(internship.id)}
                  onSave={() => handleSave(internship.id)}
                  onUnsave={() => handleUnsave(internship.id)}
                  onClick={() => navigate(`/internships/${internship.id}`)}
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-6">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="p-2 rounded-lg border border-border bg-white text-xs disabled:opacity-40 hover:bg-gray-50 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-semibold text-[#18181B]">
                Page {page} of {totalPages}
              </span>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="p-2 rounded-lg border border-border bg-white text-xs disabled:opacity-40 hover:bg-gray-50 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
