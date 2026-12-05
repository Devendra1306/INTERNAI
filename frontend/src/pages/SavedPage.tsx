import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookmarkCheck, Briefcase } from 'lucide-react'
import toast from 'react-hot-toast'
import { InternshipCard } from '../components/internship/InternshipCard'
import { internshipService } from '../services/api'
import type { Internship } from '../types'
import Button from '../components/ui/Button'

export default function SavedPage() {
  const [savedInternships, setSavedInternships] = useState<Internship[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    loadSaved()
  }, [])

  const loadSaved = async () => {
    setIsLoading(true)
    try {
      const items = await internshipService.getSaved()
      setSavedInternships(items)
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleUnsave = async (id: string) => {
    try {
      await internshipService.unsaveInternship(id)
      setSavedInternships((prev) => prev.filter((i) => i.id !== id))
      toast.success('Removed from saved bookmarks')
    } catch (e) {
      toast.error('Failed to remove bookmark')
    }
  }

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FDF2F8] text-[#C026D3] border border-[#f0abfc] mb-2">
          <BookmarkCheck className="w-3.5 h-3.5" />
          Bookmarks
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">Saved Internships</h1>
        <p className="text-xs sm:text-sm text-[#71717A] mt-1">
          Review and submit applications to the opportunities you've bookmarked.
        </p>
      </div>

      {isLoading ? (
        <div className="p-12 text-center text-xs text-[#71717A] bg-white rounded-2xl border border-border">
          Loading saved internships...
        </div>
      ) : savedInternships.length === 0 ? (
        <div className="bg-white border border-border rounded-2xl p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-xl bg-[#FDF2F8] text-[#D946EF] mx-auto flex items-center justify-center">
            <Briefcase className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-sm text-[#18181B]">No saved internships yet</h3>
          <p className="text-xs text-[#71717A]">
            Explore opportunities and bookmark roles you wish to apply to.
          </p>
          <Button variant="primary" onClick={() => navigate('/internships')} className="text-xs">
            Browse Internships
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedInternships.map((internship) => (
            <InternshipCard
              key={internship.id}
              internship={internship}
              isSaved={true}
              onSave={() => {}}
              onUnsave={() => handleUnsave(internship.id)}
              onClick={() => navigate(`/internships/${internship.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
