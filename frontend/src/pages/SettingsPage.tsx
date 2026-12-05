import { useState } from 'react'
import { User, Bell, Shield, Moon, Sun, CheckCircle2, LogOut } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/ui/Button'

export default function SettingsPage() {
  const { user, logout } = useAuth()
  const [name, setName] = useState(user?.full_name || '')
  const [email] = useState(user?.email || '')
  const [notifyMatches, setNotifyMatches] = useState(true)
  const [notifyDeadlines, setNotifyDeadlines] = useState(true)
  const [saved, setSaved] = useState(false)

  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">Account Settings</h1>
        <p className="text-xs sm:text-sm text-[#71717A] mt-1">
          Manage your account profile, notification delivery preferences, and security.
        </p>
      </div>

      <div className="space-y-6">
        {/* Profile Card */}
        <div className="bg-white border border-border rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-border">
            <User className="w-5 h-5 text-[#D946EF]" />
            <h2 className="font-bold text-sm text-[#18181B]">Account Credentials</h2>
          </div>

          <form onSubmit={handleSavePreferences} className="space-y-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#18181B]">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#18181B]">Email Address</label>
              <input
                type="email"
                disabled
                value={email}
                className="w-full px-3 py-2 text-xs sm:text-sm border border-border rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              {saved && (
                <span className="text-xs font-semibold text-green-600 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Preferences saved!
                </span>
              )}
              <Button type="submit" variant="primary" className="text-xs ml-auto shadow-magenta">
                Save Changes
              </Button>
            </div>
          </form>
        </div>

        {/* Notifications Preference */}
        <div className="bg-white border border-border rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-border">
            <Bell className="w-5 h-5 text-[#D946EF]" />
            <h2 className="font-bold text-sm text-[#18181B]">Notification Preferences</h2>
          </div>

          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3 border border-border rounded-xl cursor-pointer hover:bg-gray-50">
              <div>
                <p className="font-bold text-[#18181B]">High-Match Internship Alerts</p>
                <p className="text-[#71717A] text-[11px]">
                  Receive alerts when a new opportunity matches 85%+ of your profile.
                </p>
              </div>
              <input
                type="checkbox"
                checked={notifyMatches}
                onChange={(e) => setNotifyMatches(e.target.checked)}
                className="accent-[#D946EF] w-4 h-4"
              />
            </label>

            <label className="flex items-center justify-between p-3 border border-border rounded-xl cursor-pointer hover:bg-gray-50">
              <div>
                <p className="font-bold text-[#18181B]">Interview & Application Reminders</p>
                <p className="text-[#71717A] text-[11px]">
                  Get alerted about upcoming interview stages and pending applications.
                </p>
              </div>
              <input
                type="checkbox"
                checked={notifyDeadlines}
                onChange={(e) => setNotifyDeadlines(e.target.checked)}
                className="accent-[#D946EF] w-4 h-4"
              />
            </label>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-white border border-red-200 rounded-2xl p-6 shadow-sm space-y-3">
          <h2 className="font-bold text-sm text-red-600">Session & Security</h2>
          <p className="text-xs text-[#71717A]">
            End your current session or manage authenticated devices.
          </p>
          <Button
            variant="destructive"
            onClick={logout}
            className="text-xs flex items-center gap-1.5"
          >
            <LogOut className="w-4 h-4" />
            Sign Out of Account
          </Button>
        </div>
      </div>
    </div>
  )
}
