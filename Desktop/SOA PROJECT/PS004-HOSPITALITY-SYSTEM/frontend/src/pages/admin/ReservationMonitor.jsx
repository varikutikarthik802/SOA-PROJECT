import React, { useState, useEffect } from 'react'
import { reservationAPI } from '../../services/api'

export default function ReservationMonitor() {
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const res = await reservationAPI.getAllAdmin()
        setReservations(res.data || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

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
        <h1 className="text-2xl font-bold text-gray-900">Reservation Monitoring</h1>
        <p className="text-gray-500">Live feed of all customer bookings from reservation_db</p>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600 uppercase font-medium text-xs">
            <tr>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Property / Room</th>
              <th className="px-6 py-4">Dates</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {reservations.map(r => (
              <tr key={r.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold">#{r.id}</td>
                <td className="px-6 py-4">
                  <p className="font-medium text-gray-900">{r.guestName || `User #${r.customerId}`}</p>
                  <p className="text-xs text-gray-500">{r.guestEmail}</p>
                </td>
                <td className="px-6 py-4 text-gray-600">Property #{r.propertyId} / Room #{r.roomId}</td>
                <td className="px-6 py-4">{r.checkIn} to {r.checkOut}</td>
                <td className="px-6 py-4 font-bold text-gray-900">₹{Number(r.totalAmount).toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                    r.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' :
                    r.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-700'
                  }`}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
