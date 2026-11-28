import React, { useState, useEffect } from 'react'
import { notificationAPI } from '../../services/api'
import { Bell, CheckCheck } from 'lucide-react'

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)

  const typeColors = {
    BOOKING_CONFIRMED: 'green',
    BOOKING_CANCELLED: 'red',
    PAYMENT_SUCCESS: 'blue',
    PAYMENT_FAILED: 'red',
  }

  useEffect(() => {
    notificationAPI.getAll().then(r => setNotifications(r.data)).finally(() => setLoading(false))
  }, [])

  const markRead = async (id) => {
    await notificationAPI.markAsRead(id)
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, readFlag: true } : n))
  }

  const markAllRead = async () => {
    await notificationAPI.markAllRead()
    setNotifications(prev => prev.map(n => ({ ...n, readFlag: true })))
  }

  if (loading) return <div className="flex items-center justify-center min-h-96"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>

  const unread = notifications.filter(n => !n.readFlag).length

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          {unread > 0 && <p className="text-sm text-gray-500">{unread} unread</p>}
        </div>
        {unread > 0 && (
          <button onClick={markAllRead} className="btn-secondary text-sm flex items-center space-x-1">
            <CheckCheck className="h-4 w-4" /><span>Mark all read</span>
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="text-center py-16">
          <Bell className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No notifications yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => {
            const c = typeColors[n.type] || 'gray'
            return (
              <div key={n.id} className={`card p-4 flex items-start gap-4 ${!n.readFlag ? 'bg-blue-50 border-blue-100' : ''}`}>
                <div className={`w-10 h-10 rounded-full bg-${c}-100 flex items-center justify-center flex-shrink-0`}>
                  <Bell className={`h-5 w-5 text-${c}-600`} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 text-sm">{n.title || n.type}</p>
                  <p className="text-gray-600 text-sm mt-0.5">{n.message}</p>
                  <p className="text-xs text-gray-400 mt-1">{new Date(n.createdAt).toLocaleString()}</p>
                </div>
                {!n.readFlag && (
                  <button onClick={() => markRead(n.id)} className="text-xs text-primary-600 hover:text-primary-700 flex-shrink-0">
                    Mark read
                  </button>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
