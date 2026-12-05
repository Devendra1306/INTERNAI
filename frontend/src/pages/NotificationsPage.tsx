import { useState, useEffect } from 'react'
import { Bell, CheckCheck, Sparkles, AlertCircle, Info } from 'lucide-react'
import { notificationService } from '../services/api'
import type { Notification } from '../types'
import Button from '../components/ui/Button'

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadNotifications()
  }, [])

  const loadNotifications = async () => {
    setIsLoading(true)
    try {
      const items = await notificationService.getNotifications()
      setNotifications(items)
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleMarkAllRead = async () => {
    try {
      await notificationService.markAllRead()
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })))
    } catch (err) {
      console.error(err)
    }
  }

  const handleMarkRead = async (id: string) => {
    try {
      await notificationService.markRead(id)
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, is_read: true } : n)))
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">Notifications</h1>
          <p className="text-xs sm:text-sm text-[#71717A] mt-1">
            Real-time updates on high-match internships, resume reviews, and deadlines.
          </p>
        </div>

        {notifications.some((n) => !n.is_read) && (
          <Button
            variant="secondary"
            onClick={handleMarkAllRead}
            className="text-xs flex items-center gap-1.5 py-1.5"
          >
            <CheckCheck className="w-3.5 h-3.5 text-[#D946EF]" />
            Mark all as read
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="p-12 text-center text-xs text-[#71717A] bg-white rounded-2xl border border-border">
          Loading notifications...
        </div>
      ) : notifications.length === 0 ? (
        <div className="bg-white border border-border rounded-2xl p-12 text-center space-y-3">
          <Bell className="w-8 h-8 text-[#71717A] mx-auto" />
          <h4 className="font-bold text-sm text-[#18181B]">No notifications right now</h4>
          <p className="text-xs text-[#71717A]">
            You're all caught up! When new high-match internships are ingested, you'll be notified here.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-border rounded-2xl divide-y divide-border shadow-sm overflow-hidden">
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => handleMarkRead(n.id)}
              className={`p-4 flex items-start gap-4 transition-colors cursor-pointer ${
                !n.is_read ? 'bg-[#FDF2F8]/40 hover:bg-[#FDF2F8]/70' : 'hover:bg-[#FAFAFC]'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-sm ${
                  !n.is_read
                    ? 'bg-gradient-magenta text-white shadow-magenta'
                    : 'bg-gray-100 text-[#71717A]'
                }`}
              >
                <Sparkles className="w-4 h-4" />
              </div>

              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className={`text-xs sm:text-sm ${!n.is_read ? 'font-bold text-[#18181B]' : 'font-semibold text-gray-700'}`}>
                    {n.title}
                  </h4>
                  <span className="text-[10px] text-[#71717A]">
                    {new Date(n.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-xs text-[#71717A] leading-relaxed">{n.message}</p>
              </div>

              {!n.is_read && (
                <span className="w-2 h-2 rounded-full bg-[#D946EF] mt-2 flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
