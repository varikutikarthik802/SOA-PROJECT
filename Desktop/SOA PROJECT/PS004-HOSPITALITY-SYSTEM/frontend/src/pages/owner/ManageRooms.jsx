import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { roomAPI, propertyAPI } from '../../services/api'
import { ArrowLeft, Plus, Trash2 } from 'lucide-react'

export default function ManageRooms() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [property, setProperty] = useState(null)
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [formData, setFormData] = useState({
    roomNumber: '',
    roomType: 'DELUXE',
    pricePerNight: 2500,
    capacity: 2,
    description: '',
    amenities: 'WiFi, AC, TV, Room Service',
    imageUrl: ''
  })

  useEffect(() => {
    loadData()
  }, [id])

  async function loadData() {
    try {
      const [pRes, rRes] = await Promise.all([
        propertyAPI.getById(id),
        roomAPI.getRoomsByProperty(id)
      ])
      setProperty(pRes.data)
      setRooms(rRes.data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function handleAddRoom(e) {
    e.preventDefault()
    try {
      await roomAPI.create({
        ...formData,
        propertyId: Number(id),
        pricePerNight: Number(formData.pricePerNight),
        capacity: Number(formData.capacity)
      })
      setShowAddModal(false)
      loadData()
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add room')
    }
  }

  async function handleDeleteRoom(roomId) {
    if (!window.confirm('Delete this room?')) return
    try {
      await roomAPI.delete(roomId)
      setRooms(rooms.filter(r => r.id !== roomId))
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete room')
    }
  }

  async function handleToggleAvailability(roomId, currentVal) {
    try {
      await roomAPI.setAvailability(roomId, !currentVal)
      setRooms(rooms.map(r => r.id === roomId ? { ...r, available: !currentVal } : r))
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to change room status')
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
      <button onClick={() => navigate('/owner/properties')} className="flex items-center text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Properties
      </button>

      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{property?.name} – Room Inventory</h1>
          <p className="text-gray-500">Add, edit pricing, and control room availability</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="btn-primary flex items-center gap-2">
          <Plus className="h-4 w-4" /> Add Room
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map(r => (
          <div key={r.id} className="card p-5 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-gray-900">Room {r.roomNumber}</h3>
                <span className="text-xs bg-primary-100 text-primary-800 px-2 py-0.5 rounded font-semibold">
                  {r.roomType}
                </span>
              </div>
              <p className="text-xl font-bold text-gray-900 mb-1">₹{Number(r.pricePerNight).toLocaleString()} <span className="text-xs font-normal text-gray-500">/ night</span></p>
              <p className="text-sm text-gray-500 mb-2">Capacity: {r.capacity} Persons</p>
              <p className="text-xs text-gray-600 mb-4">{r.amenities}</p>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-4">
              <button
                onClick={() => handleToggleAvailability(r.id, r.available)}
                className={`text-xs px-3 py-1.5 rounded-md font-semibold ${
                  r.available ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-100 text-red-700 hover:bg-red-200'
                }`}
              >
                {r.available ? 'Available' : 'Unavailable'}
              </button>

              <button onClick={() => handleDeleteRoom(r.id)} className="text-red-500 hover:text-red-700 p-1">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-xl">
            <h2 className="text-xl font-bold mb-4">Add Room to {property?.name}</h2>
            <form onSubmit={handleAddRoom} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Room Number</label>
                  <input required type="text" value={formData.roomNumber} onChange={e => setFormData({ ...formData, roomNumber: e.target.value })} className="input-field" placeholder="101" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Room Type</label>
                  <select value={formData.roomType} onChange={e => setFormData({ ...formData, roomType: e.target.value })} className="input-field">
                    <option value="SINGLE">Single</option>
                    <option value="DOUBLE">Double</option>
                    <option value="DELUXE">Deluxe</option>
                    <option value="SUITE">Suite</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Price / Night (₹)</label>
                  <input required type="number" value={formData.pricePerNight} onChange={e => setFormData({ ...formData, pricePerNight: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Capacity</label>
                  <input required type="number" value={formData.capacity} onChange={e => setFormData({ ...formData, capacity: e.target.value })} className="input-field" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Amenities</label>
                <input type="text" value={formData.amenities} onChange={e => setFormData({ ...formData, amenities: e.target.value })} className="input-field" placeholder="WiFi, AC, TV, Breakfast" />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button type="button" onClick={() => setShowAddModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Add Room</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
