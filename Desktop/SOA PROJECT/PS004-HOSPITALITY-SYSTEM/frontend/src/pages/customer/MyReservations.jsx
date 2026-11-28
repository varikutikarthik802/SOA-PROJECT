import React, { useState, useEffect } from 'react'
import { reservationAPI } from '../../services/api'
import { CalendarDays, AlertCircle } from 'lucide-react'

export default function MyReservations() {
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)
  const [cancelling, setCancelling] = useState(null)

  const statusColors = { PENDING: 'yellow', CONFIRMED: 'green', CANCELLED: 'red', COMPLETED: 'blue' }

  useEffect(() => {
    reservationAPI.getMyReservations().then(r => setReservations(r.data)).finally(() => setLoading(false))
  }, [])

  const handleCancel = async (id) => {
    if (!confirm('Are you sure you want to cancel this reservation?')) return
    setCancelling(id)
    try {
      await reservationAPI.cancel(id)
      setReservations(prev => prev.map(r => r.id === id ? { ...r, status: 'CANCELLED' } : r))
    } catch (err) {
      alert(err.response?.data?.message || 'Could not cancel reservation')
    } finally {
      setCancelling(null)
    }
  }

  if (loading) return <div className="flex items-center justify-center min-h-96"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Reservations</h1>

      {reservations.length === 0 ? (
        <div className="text-center py-16">
          <CalendarDays className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">You have no reservations yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reservations.map((r) => {
            const sc = statusColors[r.status] || 'gray'
            return (
              <div key={r.id} className="card p-5">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-gray-900 text-lg">Reservation #{r.id}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold bg-${sc}-50 text-${sc}-700`}>{r.status}</span>
                    </div>
                    <p className="text-sm text-gray-600">📅 {r.checkIn} → {r.checkOut}</p>
                    <p className="text-sm text-gray-500 mt-1">Guest: {r.guestName || 'N/A'}</p>
                    {r.specialRequests && <p className="text-xs text-gray-400 mt-1">Note: {r.specialRequests}</p>}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="text-2xl font-bold text-primary-600">₹{Number(r.totalAmount).toLocaleString()}</span>
                    {(r.status === 'PENDING' || r.status === 'CONFIRMED') && (
                      <button
                        onClick={() => handleCancel(r.id)}
                        disabled={cancelling === r.id}
                        className="text-sm text-red-600 hover:text-red-700 font-medium disabled:opacity-50">
                        {cancelling === r.id ? 'Cancelling…' : 'Cancel'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
