import React, { useState, useEffect } from 'react'
import { propertyAPI } from '../../services/api'

export default function PropertyManagement() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProperties()
  }, [])

  async function loadProperties() {
    try {
      const res = await propertyAPI.getAllAdmin()
      setProperties(res.data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function handleStatus(id, status) {
    try {
      await propertyAPI.updateStatus(id, status)
      setProperties(properties.map(p => p.id === id ? { ...p, status } : p))
    } catch (err) {
      alert('Failed to update status')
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
        <h1 className="text-2xl font-bold text-gray-900">Property Moderation</h1>
        <p className="text-gray-500">Approve, reject, or suspend hotel properties</p>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600 uppercase font-medium text-xs">
            <tr>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">Hotel Name</th>
              <th className="px-6 py-4">Location</th>
              <th className="px-6 py-4">Owner ID</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {properties.map(p => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold">#{p.id}</td>
                <td className="px-6 py-4 font-medium text-gray-900">{p.name}</td>
                <td className="px-6 py-4 text-gray-600">{p.city}, {p.address}</td>
                <td className="px-6 py-4">Owner #{p.ownerId}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                    p.status === 'APPROVED' ? 'bg-green-100 text-green-700' :
                    p.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-700'
                  }`}>
                    {p.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  {p.status !== 'APPROVED' && (
                    <button onClick={() => handleStatus(p.id, 'APPROVED')} className="text-xs text-green-600 hover:underline">
                      Approve
                    </button>
                  )}
                  {p.status !== 'SUSPENDED' && (
                    <button onClick={() => handleStatus(p.id, 'SUSPENDED')} className="text-xs text-amber-600 hover:underline">
                      Suspend
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
