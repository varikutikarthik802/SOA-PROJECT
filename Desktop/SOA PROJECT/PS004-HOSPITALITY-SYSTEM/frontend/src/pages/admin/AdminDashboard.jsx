import React, { useState, useEffect } from 'react'
import { authAPI, propertyAPI, reservationAPI, paymentAPI } from '../../services/api'
import { Users, Building, Calendar, DollarSign, ShieldAlert } from 'lucide-react'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    usersCount: 0,
    propertiesCount: 0,
    reservationsCount: 0,
    paymentsTotal: 0
  })
  const [pendingProperties, setPendingProperties] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const [users, props, res, payments] = await Promise.all([
          authAPI.getAllUsers(),
          propertyAPI.getAllAdmin(),
          reservationAPI.getAllAdmin(),
          paymentAPI.getAllAdmin()
        ])

        const totalPay = (payments.data || [])
          .filter(p => p.status === 'SUCCESS')
          .reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0)

        setStats({
          usersCount: (users.data || []).length,
          propertiesCount: (props.data || []).length,
          reservationsCount: (res.data || []).length,
          paymentsTotal: totalPay
        })

        setPendingProperties((props.data || []).filter(p => p.status === 'PENDING'))
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  async function handleApproveProperty(id) {
    try {
      await propertyAPI.updateStatus(id, 'APPROVED')
      setPendingProperties(pendingProperties.filter(p => p.id !== id))
    } catch (err) {
      alert('Error updating status')
    }
  }

  async function handleRejectProperty(id) {
    try {
      await propertyAPI.updateStatus(id, 'REJECTED')
      setPendingProperties(pendingProperties.filter(p => p.id !== id))
    } catch (err) {
      alert('Error updating status')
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
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">System Administration</h1>
        <p className="text-gray-500 mt-1">Full platform visibility across all microservices and databases</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card p-6 flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Users className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Registered Users</p>
            <p className="text-2xl font-bold text-gray-900">{stats.usersCount}</p>
          </div>
        </div>

        <div className="card p-6 flex items-center gap-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
            <Building className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Properties</p>
            <p className="text-2xl font-bold text-gray-900">{stats.propertiesCount}</p>
          </div>
        </div>

        <div className="card p-6 flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <Calendar className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Bookings</p>
            <p className="text-2xl font-bold text-gray-900">{stats.reservationsCount}</p>
          </div>
        </div>

        <div className="card p-6 flex items-center gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-xl">
            <DollarSign className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Processed Payments</p>
            <p className="text-2xl font-bold text-gray-900">₹{stats.paymentsTotal.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-amber-600" /> Pending Property Approvals
        </h2>
        {pendingProperties.length === 0 ? (
          <p className="text-gray-500 py-4 text-center">No properties waiting for review.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {pendingProperties.map(p => (
              <div key={p.id} className="py-4 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-gray-900">{p.name}</h4>
                  <p className="text-sm text-gray-500">{p.city}, {p.address}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleApproveProperty(p.id)} className="btn-primary text-xs py-1.5 px-3">
                    Approve
                  </button>
                  <button onClick={() => handleRejectProperty(p.id)} className="btn-secondary text-xs py-1.5 px-3 text-red-600">
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
