import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  User,
  FileText,
  Sparkles,
  Search,
  BookmarkCheck,
  ClipboardList,
  Map,
  Bot,
  Bell,
  Settings,
  Shield,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { getInitials } from '../../lib/utils'

interface SidebarProps {
  isCollapsed: boolean
  setIsCollapsed: (v: boolean) => void
  unreadCount?: number
}

export default function Sidebar({ isCollapsed, setIsCollapsed, unreadCount = 0 }: SidebarProps) {
  const location = useLocation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'My Profile', path: '/profile', icon: User },
    { label: 'Resume Analyzer', path: '/resume-analyzer', icon: FileText },
    { label: 'AI Recommendations', path: '/recommendations', icon: Sparkles },
    { label: 'Explore Internships', path: '/internships', icon: Search },
    { label: 'Saved Internships', path: '/saved', icon: BookmarkCheck },
    { label: 'Applications', path: '/applications', icon: ClipboardList },
    { label: 'Skill Roadmap', path: '/roadmap', icon: Map },
    { label: 'AI Career Assistant', path: '/assistant', icon: Bot },
    { label: 'Notifications', path: '/notifications', icon: Bell, badge: unreadCount },
    { label: 'Settings', path: '/settings', icon: Settings },
  ]

  navItems.push({ label: 'Admin & Scraper', path: '/admin', icon: Shield })

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside
      className={`relative flex flex-col bg-white border-r border-border transition-all duration-300 ease-in-out select-none ${
        isCollapsed ? 'w-20' : 'w-64'
      } h-screen sticky top-0 z-40`}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-border">
        <Link to="/dashboard" className="flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-gradient-magenta flex-shrink-0 flex items-center justify-center text-white shadow-magenta">
            <Sparkles className="w-5 h-5" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight text-[#18181B] leading-none">
                InternMatch <span className="text-[#D946EF]">AI</span>
              </span>
              <span className="text-[10px] text-[#71717A] tracking-wider uppercase mt-1 font-semibold">
                Student Portal
              </span>
            </div>
          )}
        </Link>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-lg text-[#71717A] hover:bg-[#FDF2F8] hover:text-[#D946EF] transition-colors"
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path

          return (
            <Link
              key={item.path}
              to={item.path}
              title={isCollapsed ? item.label : undefined}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 text-sm font-medium group relative ${
                isActive
                  ? 'bg-[#FDF2F8] text-[#D946EF] font-semibold shadow-sm'
                  : 'text-[#71717A] hover:bg-[#FAFAFC] hover:text-[#18181B]'
              }`}
            >
              <Icon
                className={`w-5 h-5 flex-shrink-0 transition-colors ${
                  isActive ? 'text-[#D946EF]' : 'text-[#71717A] group-hover:text-[#D946EF]'
                }`}
              />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
              {item.badge && item.badge > 0 ? (
                <span
                  className={`ml-auto flex items-center justify-center text-[10px] font-bold rounded-full bg-[#D946EF] text-white ${
                    isCollapsed ? 'absolute top-2 right-2 w-4 h-4' : 'px-2 py-0.5'
                  }`}
                >
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              ) : null}
            </Link>
          )
        })}
      </nav>

      {/* User Footer Profile */}
      <div className="p-3 border-t border-border bg-[#FAFAFC]">
        <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : 'px-2 py-1'}`}>
          <div className="w-9 h-9 rounded-full bg-gradient-magenta text-white font-bold text-xs flex items-center justify-center flex-shrink-0 shadow-sm">
            {getInitials(user?.full_name || 'Student')}
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#18181B] truncate">{user?.full_name}</p>
              <p className="text-xs text-[#71717A] truncate">{user?.email}</p>
            </div>
          )}
          {!isCollapsed && (
            <button
              onClick={handleLogout}
              title="Sign Out"
              className="p-1.5 rounded-lg text-[#71717A] hover:bg-red-50 hover:text-red-500 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  )
}
