import { useState, useEffect } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Search, Bell, Sparkles, Menu, Shield } from 'lucide-react'
import Sidebar from './Sidebar'
import { useAuth } from '../../contexts/AuthContext'
import { notificationService } from '../../services/api'
import { getInitials } from '../../lib/utils'

export default function AppLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    // Fetch notifications count
    notificationService
      .getNotifications()
      .then((items) => {
        const unread = items.filter((n) => !n.is_read).length
        setUnreadCount(unread)
      })
      .catch(() => {})
  }, [location.pathname])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/internships?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  return (
    <div className="flex h-screen bg-[#FAFAFC] overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-shrink-0">
        <Sidebar
          isCollapsed={isCollapsed}
          setIsCollapsed={setIsCollapsed}
          unreadCount={unreadCount}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl z-10">
            <Sidebar
              isCollapsed={false}
              setIsCollapsed={() => setMobileMenuOpen(false)}
              unreadCount={unreadCount}
            />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-border flex items-center justify-between px-4 sm:px-6 z-20 flex-shrink-0">
          <div className="flex items-center gap-3 flex-1 max-w-lg">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 -ml-2 rounded-lg text-[#71717A] md:hidden hover:bg-[#FDF2F8] hover:text-[#D946EF]"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Global Search */}
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717A]" />
              <input
                type="text"
                placeholder="Search internships, skills, companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 text-sm bg-[#FAFAFC] border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D946EF] focus:bg-white transition-all"
              />
            </form>
          </div>

          {/* Right Header Icons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/notifications')}
              className="relative p-2 rounded-xl text-[#71717A] hover:bg-[#FDF2F8] hover:text-[#D946EF] transition-colors"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#D946EF]" />
              )}
            </button>

            <button
              onClick={() => navigate('/assistant')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FDF2F8] text-[#C026D3] border border-[#f0abfc] hover:bg-[#fae8ff] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              AI Assistant
            </button>

            <button
              onClick={() => navigate('/admin')}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100 transition-colors"
            >
              <Shield className="w-3.5 h-3.5" />
              Admin
            </button>

            <button
              onClick={() => navigate('/profile')}
              className="flex items-center gap-2 pl-2 border-l border-border"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-magenta text-white font-bold text-xs flex items-center justify-center shadow-sm">
                {getInitials(user?.full_name || 'Student')}
              </div>
            </button>
          </div>
        </header>

        {/* Scrollable Page Body */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
