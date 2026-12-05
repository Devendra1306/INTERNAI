import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Sparkles, Menu, X, ArrowRight, User } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import Button from '../ui/Button'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { isAuthenticated, user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md border-b border-border shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-magenta flex items-center justify-center text-white shadow-magenta transition-transform duration-200 group-hover:scale-105">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-[#18181B]">
              InternMatch <span className="text-[#D946EF]">AI</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#71717A]">
            <a href="#features" className="hover:text-[#D946EF] transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-[#D946EF] transition-colors">
              How It Works
            </a>
            <Link to="/internships" className="hover:text-[#D946EF] transition-colors">
              Explore Internships
            </Link>
            <a href="#faq" className="hover:text-[#D946EF] transition-colors">
              FAQ
            </a>
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <Button
                variant="primary"
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2"
              >
                <User className="w-4 h-4" />
                Dashboard ({user?.full_name?.split(' ')[0] || 'Account'})
              </Button>
            ) : (
              <>
                <Button variant="secondary" onClick={() => navigate('/login')}>
                  Sign In
                </Button>
                <Button
                  variant="primary"
                  onClick={() => navigate('/register')}
                  className="flex items-center gap-1.5"
                >
                  Get Started Free
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-[#71717A] hover:bg-[#FDF2F8] hover:text-[#D946EF] transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-border px-4 pt-3 pb-6 space-y-3 animate-fade-in shadow-xl">
          <a
            href="#features"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 text-sm font-medium text-[#71717A] hover:text-[#D946EF]"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 text-sm font-medium text-[#71717A] hover:text-[#D946EF]"
          >
            How It Works
          </a>
          <Link
            to="/internships"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 text-sm font-medium text-[#71717A] hover:text-[#D946EF]"
          >
            Explore Internships
          </Link>
          <a
            href="#faq"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 text-sm font-medium text-[#71717A] hover:text-[#D946EF]"
          >
            FAQ
          </a>

          <div className="pt-3 border-t border-border flex flex-col gap-2">
            {isAuthenticated ? (
              <Button
                variant="primary"
                onClick={() => {
                  setMobileOpen(false)
                  navigate('/dashboard')
                }}
              >
                Go to Dashboard
              </Button>
            ) : (
              <>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setMobileOpen(false)
                    navigate('/login')
                  }}
                >
                  Sign In
                </Button>
                <Button
                  variant="primary"
                  onClick={() => {
                    setMobileOpen(false)
                    navigate('/register')
                  }}
                >
                  Get Started Free
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
