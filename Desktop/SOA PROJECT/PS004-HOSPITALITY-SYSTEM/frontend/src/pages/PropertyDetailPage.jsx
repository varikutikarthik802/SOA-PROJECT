import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { propertyAPI, roomAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { MapPin, Phone, Mail, BedDouble, Users, ArrowLeft } from 'lucide-react'

export default function PropertyDetailPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [property, setProperty] = useState(null)
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [propRes, roomRes] = await Promise.all([
          propertyAPI.getById(id),
          roomAPI.getRoomsByProperty(id)
        ])
        setProperty(propRes.data)
        setRooms(roomRes.data)
      } catch {
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  if (loading) return <div className="flex items-center justify-center min-h-96"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>
  if (!property) return <div className="text-center py-20"><p className="text-gray-500">Property not found</p></div>

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Hotels
      </button>

      {/* Property Header */}
      <div className="card mb-8 overflow-hidden">
        <img
          src={property.imageUrl || `https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=400&fit=crop`}
          alt={property.name}
          className="w-full h-72 object-cover"
        />
        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.name}</h1>
          <div className="flex flex-wrap gap-4 text-gray-500 text-sm mb-4">
            <span className="flex items-center"><MapPin className="h-4 w-4 mr-1" />{property.address}, {property.city}</span>
            {property.phone && <span className="flex items-center"><Phone className="h-4 w-4 mr-1" />{property.phone}</span>}
            {property.email && <span className="flex items-center"><Mail className="h-4 w-4 mr-1" />{property.email}</span>}
          </div>
          {property.description && <p className="text-gray-600">{property.description}</p>}
        </div>
      </div>

      {/* Rooms */}
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Rooms</h2>
      {rooms.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
          <BedDouble className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No rooms listed yet</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {rooms.map((room) => (
            <div key={room.id} className="card">
              <img
                src={room.imageUrl || `https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=200&fit=crop&sig=${room.id}`}
                alt={`Room ${room.roomNumber}`}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-gray-900">Room {room.roomNumber}</h3>
                    <span className="inline-block bg-primary-50 text-primary-700 text-xs font-semibold px-2 py-0.5 rounded mt-1">{room.roomType}</span>
                  </div>
                  <div className={`text-xs font-semibold px-2 py-1 rounded-full ${room.available ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                    {room.available ? 'Available' : 'Booked'}
                  </div>
                </div>
                {room.capacity && (
                  <div className="flex items-center text-gray-500 text-sm mb-2">
                    <Users className="h-3.5 w-3.5 mr-1" /> Max {room.capacity} guests
                  </div>
                )}
                {room.description && <p className="text-gray-500 text-sm mb-3 line-clamp-2">{room.description}</p>}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div>
                    <span className="text-xl font-bold text-primary-600">₹{Number(room.pricePerNight).toLocaleString()}</span>
                    <span className="text-gray-400 text-xs">/night</span>
                  </div>
                  {user?.role === 'CUSTOMER' && room.available && (
                    <Link to={`/book/${room.id}?propertyId=${id}&price=${room.pricePerNight}&roomNumber=${room.roomNumber}&roomType=${room.roomType}`}
                      className="btn-primary text-sm py-1.5 px-4">
                      Book
                    </Link>
                  )}
                  {!user && room.available && (
                    <Link to="/login" className="btn-primary text-sm py-1.5 px-4">Login to Book</Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
