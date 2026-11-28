import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { propertyAPI } from '../../services/api'
import { Plus, Building, MapPin, Trash2, Edit, BedDouble } from 'lucide-react'

export default function ManageProperties() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProperties()
  }, [])

  async function loadProperties() {
    try {
      const res = await propertyAPI.getMyProperties()
      setProperties(res.data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this property?')) return
    try {
      await propertyAPI.delete(id)
      setProperties(properties.filter(p => p.id !== id))
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete property')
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
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Properties</h1>
          <p className="text-gray-500">Manage all your registered properties</p>
        </div>
        <Link to="/owner/properties/add" className="btn-primary flex items-center gap-2">
          <Plus className="h-4 w-4" /> Add Property
        </Link>
      </div>

      {properties.length === 0 ? (
        <div className="card p-12 text-center">
          <Building className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-gray-700">No properties added yet</h3>
          <p className="text-gray-500 mb-6">Start by adding your first hotel, resort, or guest house.</p>
          <Link to="/owner/properties/add" className="btn-primary">Add Property</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map(p => (
            <div key={p.id} className="card overflow-hidden flex flex-col justify-between">
              <div>
                <img 
                  src={p.imageUrl || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=300&fit=crop'} 
                  alt={p.name} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-gray-900">{p.name}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                      p.status === 'APPROVED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {p.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mb-3">
                    <MapPin className="h-4 w-4" /> {p.city}, {p.address}
                  </p>
                  <p className="text-sm text-gray-600 line-clamp-2">{p.description}</p>
                </div>
              </div>
              <div className="p-5 border-t border-gray-100 flex items-center justify-between bg-gray-50">
                <Link to={`/owner/properties/${p.id}/rooms`} className="btn-secondary text-sm flex items-center gap-1">
                  <BedDouble className="h-4 w-4" /> Manage Rooms
                </Link>
                <button onClick={() => handleDelete(p.id)} className="text-red-600 hover:text-red-700 p-2">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
