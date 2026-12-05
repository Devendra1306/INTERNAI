import { useState, useEffect } from 'react'
import { Plus, MoreVertical, Calendar, ExternalLink, Trash2, Edit3, ClipboardList } from 'lucide-react'
import toast from 'react-hot-toast'
import { applicationService, internshipService } from '../services/api'
import type { Application, Internship } from '../types'
import Button from '../components/ui/Button'

const COLUMNS = [
  { id: 'saved', label: 'Saved', color: 'bg-gray-100 text-gray-700' },
  { id: 'applied', label: 'Applied', color: 'bg-blue-100 text-blue-700' },
  { id: 'assessment', label: 'Assessment', color: 'bg-amber-100 text-amber-700' },
  { id: 'interview', label: 'Interview', color: 'bg-purple-100 text-[#D946EF]' },
  { id: 'selected', label: 'Selected / Offer', color: 'bg-green-100 text-green-700' },
  { id: 'rejected', label: 'Rejected', color: 'bg-red-100 text-red-700' },
]

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([])
  const [internships, setInternships] = useState<Record<string, Internship>>({})
  const [isLoading, setIsLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)

  // New application form state
  const [newTitle, setNewTitle] = useState('')
  const [newCompany, setNewCompany] = useState('')
  const [newStatus, setNewStatus] = useState('applied')
  const [newNotes, setNewNotes] = useState('')

  useEffect(() => {
    loadApplications()
  }, [])

  const loadApplications = async () => {
    setIsLoading(true)
    try {
      const apps = await applicationService.getApplications()
      setApplications(apps)
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleStatusChange = async (appId: string, status: string) => {
    try {
      const updated = await applicationService.updateApplication(appId, { status })
      setApplications((prev) => prev.map((a) => (a.id === appId ? { ...a, status: status as any } : a)))
      const colLabel = COLUMNS.find((c) => c.id === status)?.label || status
      toast.success(`Application moved to ${colLabel}!`)
    } catch (err) {
      console.error(err)
      toast.error('Failed to update stage')
    }
  }

  const handleDelete = async (appId: string) => {
    try {
      await applicationService.deleteApplication(appId)
      setApplications((prev) => prev.filter((a) => a.id !== appId))
      toast.success('Application removed from tracker')
    } catch (err) {
      console.error(err)
      toast.error('Failed to remove application')
    }
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const created = await applicationService.createApplication({
        internship_id: 'custom-' + Date.now(),
        status: newStatus,
        notes: `${newCompany} - ${newTitle}: ${newNotes}`,
      })
      setApplications((prev) => [created, ...prev])
      setShowAddModal(false)
      setNewTitle('')
      setNewCompany('')
      setNewNotes('')
      toast.success(`Tracked application for ${newCompany}!`)
    } catch (err) {
      console.error(err)
      toast.error('Failed to track application')
    }
  }

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FDF2F8] text-[#C026D3] border border-[#f0abfc] mb-2">
            <ClipboardList className="w-3.5 h-3.5" />
            Application Funnel
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">Application Tracker</h1>
          <p className="text-xs sm:text-sm text-[#71717A] mt-1">
            Track and advance your internship applications across each evaluation stage.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 text-xs shadow-magenta"
        >
          <Plus className="w-4 h-4" />
          Add Application
        </Button>
      </div>

      {/* Add Application Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-border space-y-4">
            <h3 className="font-extrabold text-lg text-[#18181B]">Track New Application</h3>
            <form onSubmit={handleCreate} className="space-y-3">
              <input
                type="text"
                required
                placeholder="Job Title (e.g. Frontend Intern)"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
              />
              <input
                type="text"
                required
                placeholder="Company Name (e.g. Swiggy, Microsoft)"
                value={newCompany}
                onChange={(e) => setNewCompany(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
              />
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D946EF] bg-white"
              >
                {COLUMNS.map((col) => (
                  <option key={col.id} value={col.id}>
                    {col.label}
                  </option>
                ))}
              </select>
              <textarea
                rows={2}
                placeholder="Application notes, referral contact, or test link..."
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
              />
              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="secondary" onClick={() => setShowAddModal(false)} className="text-xs">
                  Cancel
                </Button>
                <Button type="submit" variant="primary" className="text-xs">
                  Save Application
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Kanban Board Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 overflow-x-auto pb-4">
        {COLUMNS.map((col) => {
          const colApps = applications.filter((a) => a.status === col.id)
          return (
            <div
              key={col.id}
              className="bg-[#FAFAFC] border border-border rounded-2xl p-3 space-y-3 min-w-[200px]"
            >
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-[#18181B]">{col.label}</span>
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${col.color}`}
                >
                  {colApps.length}
                </span>
              </div>

              <div className="space-y-2.5">
                {colApps.map((app) => (
                  <div
                    key={app.id}
                    className="bg-white border border-border rounded-xl p-3 shadow-sm hover:shadow-card transition-all space-y-2"
                  >
                    <div className="flex items-start justify-between">
                      <p className="font-bold text-xs text-[#18181B] line-clamp-1">
                        {app.notes ? app.notes.split(':')[0] : 'Internship Application'}
                      </p>
                      <button
                        onClick={() => handleDelete(app.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {app.notes && (
                      <p className="text-[11px] text-[#71717A] line-clamp-2">
                        {app.notes.includes(':') ? app.notes.split(':')[1] : app.notes}
                      </p>
                    )}

                    <div className="pt-2 border-t border-border flex items-center justify-between text-[10px]">
                      <select
                        value={app.status}
                        onChange={(e) => handleStatusChange(app.id, e.target.value)}
                        className="bg-transparent font-semibold text-[#D946EF] focus:outline-none cursor-pointer"
                      >
                        {COLUMNS.map((c) => (
                          <option key={c.id} value={c.id}>
                            Move to {c.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
