import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Sparkles, Mail, Lock, User, GraduationCap, School, ArrowRight, AlertCircle } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/ui/Button'

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    college: '',
    degree: '',
    graduation_year: new Date().getFullYear() + 1,
  })
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      await register({
        full_name: formData.full_name,
        email: formData.email,
        password: formData.password,
        college: formData.college || undefined,
        degree: formData.degree || undefined,
        graduation_year: Number(formData.graduation_year) || undefined,
      })
      navigate('/dashboard')
    } catch (err: any) {
      const detail = err?.response?.data?.detail
      const message = Array.isArray(detail)
        ? detail.map((d: any) => d.msg || JSON.stringify(d)).join(', ')
        : (typeof detail === 'string' ? detail : null)

      const fallback = (!err?.response || err?.message === 'Network Error')
        ? 'Cannot connect to backend server. Please make sure the backend is running on http://localhost:8000.'
        : 'Failed to create student account.'

      setError(message || fallback)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">
      {/* Left Branding Showcase Panel */}
      <div className="hidden md:flex flex-col justify-between w-1/2 bg-gradient-to-br from-[#FDF2F8] to-[#FAF5FF] p-12 border-r border-border">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-magenta flex items-center justify-center text-white shadow-magenta">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-2xl tracking-tight text-[#18181B]">
            InternMatch <span className="text-[#D946EF]">AI</span>
          </span>
        </div>

        <div className="space-y-4 max-w-md">
          <h2 className="text-3xl font-extrabold text-[#18181B] leading-tight">
            Join thousands of students finding internships faster with AI.
          </h2>
          <p className="text-xs sm:text-sm text-[#71717A] leading-relaxed">
            Upload your resume, uncover hidden skill gaps, and get matched to high-paying engineering, AI, and design internships tailored to your profile.
          </p>
        </div>

        <div className="text-xs text-[#71717A]">
          "Your skills. Your future. Your perfect internship."
        </div>
      </div>

      {/* Right Registration Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-6">
          <div>
            <div className="flex items-center gap-2 md:hidden mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-magenta flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-xl text-[#18181B]">InternMatch AI</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">Create Student Account</h2>
            <p className="text-xs sm:text-sm text-[#71717A] mt-1">
              Start discovering AI-matched opportunities tailored to you.
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-xs border border-red-200">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#18181B]">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717A]" />
                <input
                  type="text"
                  required
                  placeholder="Devendra Sagar"
                  value={formData.full_name}
                  onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                  className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#18181B]">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717A]" />
                <input
                  type="email"
                  required
                  placeholder="student@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#18181B]">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717A]" />
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="At least 6 characters"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#18181B]">College / University</label>
                <div className="relative">
                  <School className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#71717A]" />
                  <input
                    type="text"
                    placeholder="IIT, NIT, etc."
                    value={formData.college}
                    onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                    className="w-full pl-8 pr-3 py-2 text-xs border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#18181B]">Graduation Year</label>
                <div className="relative">
                  <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#71717A]" />
                  <input
                    type="number"
                    min={2020}
                    max={2032}
                    value={formData.graduation_year}
                    onChange={(e) => setFormData({ ...formData, graduation_year: Number(e.target.value) })}
                    className="w-full pl-8 pr-3 py-2 text-xs border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
                  />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              disabled={isLoading}
              className="w-full py-3 text-sm font-bold shadow-magenta flex items-center justify-center gap-2 mt-2"
            >
              {isLoading ? 'Creating Account...' : 'Complete Registration'}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="text-center text-xs text-[#71717A]">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-[#D946EF] hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
