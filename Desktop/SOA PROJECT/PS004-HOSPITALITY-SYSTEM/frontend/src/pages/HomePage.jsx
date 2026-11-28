import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Search, Star, MapPin, Users, ChevronRight, Hotel, Shield, Zap } from 'lucide-react'

const FEATURED_HOTELS = [
  { id: 1, name: 'The Grand Palace Hotel', city: 'Mumbai', rating: 4.8, price: 4500, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=250&fit=crop' },
  { id: 4, name: 'The Imperial Connaught Suites', city: 'Delhi', rating: 4.9, price: 5200, image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&h=250&fit=crop' },
  { id: 10, name: 'Lake Pichola Royal Palace', city: 'Udaipur', rating: 4.9, price: 9500, image: 'https://images.unsplash.com/photo-1596436889106-be35e843f974?w=400&h=250&fit=crop' },
]

const POPULAR_CITIES = [
  'Guntur', 'Vijayawada', 'Visakhapatnam', 'Tirupati', 'Tenali', 'Mangalagiri',
  'Hyderabad', 'Bengaluru', 'Chennai', 'Mumbai', 'Delhi', 'Goa',
  'Jaipur', 'Udaipur', 'Kolkata', 'Pune', 'Kochi', 'Shimla'
]

export default function HomePage() {
  const [searchCity, setSearchCity] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    navigate(`/hotels?city=${searchCity}`)
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white py-24 px-4">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Discover Your Perfect Stay
          </h1>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Explore hundreds of hotels across India. Book with confidence, pay securely, and enjoy unforgettable experiences.
          </p>

          {/* Search */}
          <form onSubmit={handleSearch} className="bg-white rounded-2xl p-2 flex flex-col md:flex-row gap-2 max-w-2xl mx-auto shadow-2xl">
            <div className="flex-1 flex items-center space-x-2 px-4">
              <MapPin className="h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by city (Mumbai, Goa, Delhi…)"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                className="flex-1 py-2 outline-none text-gray-800 placeholder-gray-400"
              />
            </div>
            <button type="submit" className="btn-primary flex items-center space-x-2 rounded-xl px-6">
              <Search className="h-4 w-4" />
              <span>Search</span>
            </button>
          </form>

          {/* Popular Cities */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {POPULAR_CITIES.map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => navigate(`/hotels?city=${city}`)}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm transition-colors"
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { icon: Hotel, title: 'Premium Properties', desc: 'Handpicked hotels and resorts across India' },
            { icon: Shield, title: 'Secure Booking', desc: 'JWT-secured reservations with BCrypt encryption' },
            { icon: Zap, title: 'Instant Confirmation', desc: 'Real-time availability and booking confirmation' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="text-center p-6">
              <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icon className="h-7 w-7 text-primary-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-500">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Hotels</h2>
              <p className="text-gray-500 mt-1">Top-rated properties across India</p>
            </div>
            <Link to="/hotels" className="flex items-center text-primary-600 font-semibold hover:text-primary-700">
              View all <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {FEATURED_HOTELS.map((hotel) => (
              <Link key={hotel.id} to="/hotels" className="card hover:shadow-md transition-shadow group">
                <div className="relative overflow-hidden">
                  <img src={hotel.image} alt={hotel.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute top-3 right-3 bg-white rounded-full px-2 py-1 flex items-center space-x-1 shadow">
                    <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                    <span className="text-xs font-semibold text-gray-700">{hotel.rating}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 text-lg">{hotel.name}</h3>
                  <div className="flex items-center text-gray-500 text-sm mt-1">
                    <MapPin className="h-3.5 w-3.5 mr-1" /> {hotel.city}
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div>
                      <span className="text-2xl font-bold text-primary-600">₹{hotel.price.toLocaleString()}</span>
                      <span className="text-gray-400 text-sm">/night</span>
                    </div>
                    <span className="text-sm text-primary-600 font-semibold">Book now →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-primary-700 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Own a Hotel? Join StayEase</h2>
        <p className="text-blue-100 mb-8 max-w-xl mx-auto">List your property, manage bookings, track revenue – all from one dashboard.</p>
        <Link to="/register" className="bg-white text-primary-700 font-bold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors inline-block">
          Register as Property Owner
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 px-4 text-center">
        <p className="text-sm">PS004 – Multi-Property Hospitality Reservation & Management System | Team PS04-S55-12 | KL University | 24SDCS03R</p>
      </footer>
    </div>
  )
}
