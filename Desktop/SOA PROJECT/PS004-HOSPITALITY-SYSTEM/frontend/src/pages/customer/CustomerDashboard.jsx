import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { reservationAPI, notificationAPI } from '../../services/api'
import { CalendarDays, Bell, Hotel, Clock } from 'lucide-react'

export default function CustomerDashboard() {
  const { user } = useAuth()
  const [reservations, setReservations] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [resRes, notifRes] = await Promise.all([
          reservationAPI.getMyReservations(),
          notificationAPI.getUnreadCount()
        ])
        setReservations(resRes.data)
        setUnreadCount(notifRes.data.count || 0)
      } catch {}
      setLoading(false)
    }
    load()
  }, [])

  const statusColor = { PENDING: 'yellow', CONFIRMED: 'green', CANCELLED: 'red', COMPLETED: 'blue' }
  const stats = [
    { label: 'Total Bookings', value: reservations.length, icon: CalendarDays, color: 'blue' },
    { label: 'Active Bookings', value: reservations.filter(r => r.status === 'CONFIRMED').length, icon: Hotel, color: 'green' },
    { label: 'Pending', value: reservations.filter(r => r.status === 'PENDING').length, icon: Clock, color: 'yellow' },
    { label: 'Notifications', value: unreadCount, icon: Bell, color: 'purple' },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.fullName || user?.username}! 👋</h1>
        <p className="text-gray-500 mt-1">Manage your bookings and explore new destinations</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card p-5">
            <div className={`w-10 h-10 rounded-xl bg-${color}-50 flex items-center justify-center mb-3`}>
              <Icon className={`h-5 w-5 text-${color}-600`} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{loading ? '…' : value}</p>
            <p className="text-sm text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      {/* Quick links */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <Link to="/hotels" className="card p-6 hover:shadow-md transition-shadow flex items-center space-x-4">
          <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center">
            <Hotel className="h-6 w-6 text-primary-600" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Explore Hotels</h3>
            <p className="text-sm text-gray-500">Find your next stay</p>
          </div>
        </Link>
        <Link to="/my-reservations" className="card p-6 hover:shadow-md transition-shadow flex items-center space-x-4">
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
            <CalendarDays className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">My Reservations</h3>
            <p className="text-sm text-gray-500">View all bookings</p>
          </div>
        </Link>
        <Link to="/notifications" className="card p-6 hover:shadow-md transition-shadow flex items-center space-x-4">
          <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
            <Bell className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Notifications</h3>
            <p className="text-sm text-gray-500">{unreadCount} unread</p>
          </div>
        </Link>
      </div>

      {/* Recent Bookings */}
      <div className="card">
        <div className="p-5 border-b border-gray-100 flex justify-between items-center">
          <h2 className="font-bold text-gray-900 text-lg">Recent Bookings</h2>
          <Link to="/my-reservations" className="text-sm text-primary-600 hover:text-primary-700">View all</Link>
        </div>
        {reservations.length === 0 ? (
          <div className="p-12 text-center">
            <CalendarDays className="h-10 w-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No bookings yet.</p>
            <Link to="/hotels" className="text-primary-600 font-medium text-sm mt-2 inline-block">Browse hotels →</Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {reservations.slice(0, 5).map((r) => {
              const sc = statusColor[r.status] || 'gray'
              return (
                <div key={r.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Reservation #{r.id}</p>
                    <p className="text-sm text-gray-500">{r.checkIn} → {r.checkOut}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold bg-${sc}-50 text-${sc}-700`}>{r.status}</span>
                    <p className="text-sm font-bold text-gray-900 mt-1">₹{Number(r.totalAmount).toLocaleString()}</p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
