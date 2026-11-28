import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { propertyAPI } from '../../services/api'
import { Building, ArrowLeft } from 'lucide-react'

export default function AddProperty() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    state: '',
    country: 'India',
    zipCode: '',
    description: '',
    imageUrl: '',
    phone: '',
    email: '',
    totalRooms: 10
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await propertyAPI.create({
        ...formData,
        totalRooms: Number(formData.totalRooms)
      })
      navigate('/owner/properties')
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating property')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" /> Back
      </button>

      <div className="card p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Register New Property</h1>
        <p className="text-gray-500 mb-6">Submit your property details for platform approval</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Property Name</label>
              <input required type="text" name="name" value={formData.name} onChange={handleChange} className="input-field" placeholder="Grand Luxury Hotel" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input required type="text" name="city" value={formData.city} onChange={handleChange} className="input-field" placeholder="Mumbai" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <input required type="text" name="address" value={formData.address} onChange={handleChange} className="input-field" placeholder="123 Marine Drive" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
              <input type="text" name="state" value={formData.state} onChange={handleChange} className="input-field" placeholder="Maharashtra" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
              <input type="text" name="country" value={formData.country} onChange={handleChange} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Zip Code</label>
              <input type="text" name="zipCode" value={formData.zipCode} onChange={handleChange} className="input-field" placeholder="400001" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contact Phone</label>
              <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="input-field" placeholder="+91 9876543210" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="input-field" placeholder="hotel@stayease.com" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
            <input type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} className="input-field" placeholder="https://images.unsplash.com/..." />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea rows="4" name="description" value={formData.description} onChange={handleChange} className="input-field" placeholder="Tell guests about your property features, services, and location benefits..." />
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full py-3">
            {loading ? 'Submitting...' : 'Register Property'}
          </button>
        </form>
      </div>
    </div>
  )
}
