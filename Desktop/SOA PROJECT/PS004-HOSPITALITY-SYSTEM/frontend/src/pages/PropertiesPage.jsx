import React, { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { propertyAPI } from '../services/api'
import { MapPin, Star, Search, Filter } from 'lucide-react'

const POPULAR_CITIES = [
  'Guntur', 'Vijayawada', 'Tenali', 'Mangalagiri', 'Visakhapatnam', 'Tirupati',
  'Rajahmundry', 'Kakinada', 'Nellore', 'Kurnool', 'Warangal', 'Hyderabad',
  'Bengaluru', 'Chennai', 'Mumbai', 'Delhi', 'Goa', 'Kolkata',
  'Jaipur', 'Udaipur', 'Pune', 'Kochi', 'Mysuru', 'Coimbatore', 'Varanasi', 'Shimla'
]

export default function PropertiesPage() {
  const [searchParams] = useSearchParams()
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchCity, setSearchCity] = useState(searchParams.get('city') || '')
  const [inputCity, setInputCity] = useState(searchParams.get('city') || '')

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchCity(inputCity)
    }, 250)
    return () => clearTimeout(timer)
  }, [inputCity])

  useEffect(() => {
    fetchProperties()
  }, [searchCity])

  const fetchProperties = async () => {
    setLoading(true)
    try {
      let res
      if (searchCity.trim()) {
        res = await propertyAPI.search(searchCity.trim())
      } else {
        res = await propertyAPI.getAll()
      }
      setProperties(res.data)
    } catch {
      setProperties([])
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    setSearchCity(inputCity)
  }

  if (loading) return (
    <div className="flex items-center justify-center min-h-96">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Explore Hotels</h1>
        <p className="text-gray-500 mt-1">{properties.length} properties available</p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-3 mb-4">
        <div className="flex-1 relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input type="text" placeholder="Search by city…" value={inputCity}
            onChange={(e) => setInputCity(e.target.value)}
            className="input-field pl-10" />
        </div>
        <button type="submit" className="btn-primary flex items-center space-x-2">
          <Search className="h-4 w-4" /> <span>Search</span>
        </button>
        {searchCity && (
          <button type="button" onClick={() => { setSearchCity(''); setInputCity('') }}
            className="btn-secondary">Clear</button>
        )}
      </form>

      <div className="flex flex-wrap gap-2 mb-8">
        <button
          type="button"
          onClick={() => { setSearchCity(''); setInputCity('') }}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
            !searchCity ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All Cities
        </button>
        {POPULAR_CITIES.map((city) => (
          <button
            key={city}
            type="button"
            onClick={() => { setInputCity(city); setSearchCity(city) }}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              searchCity.toLowerCase() === city.toLowerCase()
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {city}
          </button>
        ))}
      </div>

      {properties.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🏨</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No hotels found</h3>
          <p className="text-gray-500">Try a different city or browse all hotels</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <Link key={property.id} to={`/hotels/${property.id}`} className="card hover:shadow-lg transition-shadow group">
              <div className="relative overflow-hidden">
                <img
                  src={property.imageUrl || `https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=250&fit=crop&sig=${property.id}`}
                  alt={property.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-white rounded-full px-2 py-1 flex items-center space-x-1 shadow text-xs font-semibold text-emerald-600">
                  APPROVED
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-lg mb-1">{property.name}</h3>
                <div className="flex items-center text-gray-500 text-sm mb-2">
                  <MapPin className="h-3.5 w-3.5 mr-1" /> {property.city}, {property.state || property.country || 'India'}
                </div>
                {property.description && (
                  <p className="text-gray-500 text-sm line-clamp-2 mb-3">{property.description}</p>
                )}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-sm font-medium text-primary-600">View rooms →</span>
                  {property.totalRooms && (
                    <span className="text-xs text-gray-400">{property.totalRooms} rooms</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
