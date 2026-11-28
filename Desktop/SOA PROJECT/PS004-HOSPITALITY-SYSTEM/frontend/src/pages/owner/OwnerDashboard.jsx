import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { propertyAPI, reservationAPI } from '../../services/api'
import { Building, BedDouble, Calendar, DollarSign, Plus, ArrowRight } from 'lucide-react'

export default function OwnerDashboard() {
  const [properties, setProperties] = useState([])
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const propRes = await propertyAPI.getMyProperties()
        setProperties(propRes.data || [])
        
        let allRes = []
        for (const p of propRes.data || []) {
          try {
            const res = await reservationAPI.getByProperty(p.id)
            allRes = [...allRes, ...(res.data || [])]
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
    loadData()
  }, [])

  const totalRevenue = reservations
    .filter(r => r.status === 'CONFIRMED' || r.status === 'COMPLETED')
    .reduce((acc, curr) => acc + (Number(curr.totalAmount) || 0), 0)

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Property Owner Portal</h1>
          <p className="text-gray-500 mt-1">Manage listings, view guest bookings, and track performance</p>
        </div>
        <Link to="/owner/properties/add" className="btn-primary flex items-center justify-center gap-2">
          <Plus className="h-5 w-5" />
          <span>Add New Property</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card p-6 flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Building className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">My Properties</p>
            <p className="text-2xl font-bold text-gray-900">{properties.length}</p>
          </div>
        </div>

        <div className="card p-6 flex items-center gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-xl">
            <Calendar className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Active Bookings</p>
            <p className="text-2xl font-bold text-gray-900">
              {reservations.filter(r => r.status === 'CONFIRMED').length}
            </p>
          </div>
        </div>

        <div className="card p-6 flex items-center gap-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
            <DollarSign className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Revenue</p>
            <p className="text-2xl font-bold text-gray-900">₹{totalRevenue.toLocaleString()}</p>
          </div>
        </div>

        <div className="card p-6 flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <BedDouble className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Pending Requests</p>
            <p className="text-2xl font-bold text-gray-900">
              {reservations.filter(r => r.status === 'PENDING').length}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Properties overview */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">My Properties</h2>
            <Link to="/owner/properties" className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center gap-1">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {properties.length === 0 ? (
            <p className="text-gray-500 py-6 text-center">No properties registered yet.</p>
          ) : (
            <div className="space-y-4">
              {properties.slice(0, 4).map(p => (
                <div key={p.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50">
                  <div>
                    <h4 className="font-semibold text-gray-900">{p.name}</h4>
                    <p className="text-sm text-gray-500">{p.city}, {p.address}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                      p.status === 'APPROVED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {p.status}
                    </span>
                    <Link to={`/owner/properties/${p.id}/rooms`} className="text-sm text-primary-600 hover:underline">
                      Manage Rooms
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Reservations */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Recent Guest Bookings</h2>
            <Link to="/owner/reservations" className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center gap-1">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {reservations.length === 0 ? (
            <p className="text-gray-500 py-6 text-center">No guest bookings found.</p>
          ) : (
            <div className="space-y-4">
              {reservations.slice(0, 4).map(r => (
                <div key={r.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50">
                  <div>
                    <h4 className="font-semibold text-gray-900">Reservation #{r.id}</h4>
                    <p className="text-sm text-gray-500">{r.guestName || 'Guest'} ({r.checkIn} to {r.checkOut})</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">₹{Number(r.totalAmount || 0).toLocaleString()}</p>
                    <span className="text-xs font-medium text-gray-500">{r.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
