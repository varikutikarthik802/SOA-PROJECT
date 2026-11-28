import React, { useState, useEffect } from 'react'
import { propertyAPI, reservationAPI } from '../../services/api'
import { Calendar, CheckCircle, XCircle } from 'lucide-react'

export default function OwnerReservations() {
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadReservations()
  }, [])

  async function loadReservations() {
    try {
      const pRes = await propertyAPI.getMyProperties()
      let allRes = []
      for (const p of pRes.data || []) {
        try {
          const rRes = await reservationAPI.getByProperty(p.id)
          const tagged = (rRes.data || []).map(r => ({ ...r, propertyName: p.name }))
          allRes = [...allRes, ...tagged]
        } catch (e) {
          console.error(e)
        }
      }
      setReservations(allRes)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function handleConfirm(id) {
    try {
      await reservationAPI.confirm(id)
      setReservations(reservations.map(r => r.id === id ? { ...r, status: 'CONFIRMED' } : r))
    } catch (err) {
      alert(err.response?.data?.message || 'Could not confirm reservation')
    }
  }

  async function handleCancel(id) {
    if (!window.confirm('Cancel this reservation?')) return
    try {
      await reservationAPI.cancel(id)
      setReservations(reservations.map(r => r.id === id ? { ...r, status: 'CANCELLED' } : r))
    } catch (err) {
      alert(err.response?.data?.message || 'Could not cancel reservation')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Guest Bookings</h1>
        <p className="text-gray-500">View and update reservations across all your properties</p>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600 uppercase font-medium text-xs">
            <tr>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">Property</th>
              <th className="px-6 py-4">Guest</th>
              <th className="px-6 py-4">Dates</th>
              <th className="px-6 py-4">Total</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {reservations.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-8 text-gray-500">No reservations placed yet.</td>
              </tr>
            ) : (
              reservations.map(r => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold">#{r.id}</td>
                  <td className="px-6 py-4">{r.propertyName || `Property #${r.propertyId}`}</td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{r.guestName || 'Guest'}</p>
                    <p className="text-xs text-gray-500">{r.guestEmail}</p>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{r.checkIn} → {r.checkOut}</td>
                  <td className="px-6 py-4 font-bold text-gray-900">₹{Number(r.totalAmount).toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                      r.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' :
                      r.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-700'
                    }`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    {r.status === 'PENDING' && (
                      <button onClick={() => handleConfirm(r.id)} className="text-green-600 hover:text-green-700 p-1" title="Confirm Booking">
                        <CheckCircle className="h-5 w-5 inline" />
                      </button>
                    )}
                    {r.status !== 'CANCELLED' && (
                      <button onClick={() => handleCancel(r.id)} className="text-red-500 hover:text-red-700 p-1" title="Cancel Booking">
                        <XCircle className="h-5 w-5 inline" />
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
