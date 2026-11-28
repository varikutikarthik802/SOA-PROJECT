
import React, { useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { reservationAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'
import {
  ArrowLeft,
  AlertCircle,
  Plus,
  Trash2,
  Users
} from 'lucide-react'

export default function BookingPage() {
  const { roomId } = useParams()
  const [searchParams] = useSearchParams()

  const propertyId = searchParams.get('propertyId')
  const price = parseFloat(searchParams.get('price') || '0')
  const roomNumber = searchParams.get('roomNumber')
  const roomType = searchParams.get('roomType')

  const navigate = useNavigate()
  const { user } = useAuth()

  const today = new Date().toISOString().split('T')[0]

  const createGuest = (name = '', email = '') => ({
    fullName: name,
    age: '',
    email,
    phone: ''
  })

  const [form, setForm] = useState({
    checkIn: today,
    checkOut: '',
    specialRequests: ''
  })

  const [guests, setGuests] = useState([
    createGuest(user?.fullName || '', user?.email || '')
  ])

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const nights = form.checkOut && form.checkIn
    ? Math.max(
        0,
        (new Date(form.checkOut) - new Date(form.checkIn)) / 86400000
      )
    : 0

  const total = nights * price

  const updateGuest = (index, field, value) => {
    setGuests(previous =>
      previous.map((guest, i) =>
        i === index ? { ...guest, [field]: value } : guest
      )
    )
  }

  const addGuest = () => {
    setGuests(previous => [...previous, createGuest()])
  }

  const removeGuest = (index) => {
    if (guests.length === 1) return
    setGuests(previous => previous.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!propertyId || !roomId) {
      setError('Room or property information is missing.')
      return
    }

    if (nights <= 0) {
      setError('Check-out must be after check-in.')
      return
    }

    if (guests.length === 0) {
      setError('Please add at least one guest.')
      return
    }

    const invalidGuest = guests.some(guest =>
      !guest.fullName.trim() ||
      !guest.email.trim() ||
      !guest.age ||
      Number(guest.age) < 1
    )

    if (invalidGuest) {
      setError('Please enter the name, age and email for every guest.')
      return
    }

    setLoading(true)

    try {
      const guestList = guests.map(guest => ({
        fullName: guest.fullName.trim(),
        age: Number(guest.age),
        email: guest.email.trim(),
        phone: guest.phone.trim()
      }))

      const bookingData = {
        roomId: parseInt(roomId, 10),
        propertyId: parseInt(propertyId, 10),
        checkIn: form.checkIn,
        checkOut: form.checkOut,

        // Guest list required by the backend
        guestCount: guestList.length,
        guests: guestList,

        // Keep primary guest fields for compatibility
        guestName: guestList[0].fullName,
        guestEmail: guestList[0].email,
        guestPhone: guestList[0].phone,

        specialRequests: form.specialRequests
      }

      const { data } = await reservationAPI.create(bookingData, price)

      navigate(`/payment/${data.id}?amount=${total}`)
    } catch (err) {
      const responseData = err.response?.data

      setError(
        responseData?.message ||
        responseData?.error ||
        'Could not create booking. Please check the details and try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">

      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-500 hover:text-gray-700 mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Complete Your Booking
      </h1>

      {/* Booking Summary */}
      <div className="card p-5 mb-6 bg-primary-50 border border-primary-100">
        <h2 className="font-bold text-primary-900 mb-2">
          Room {roomNumber} – {roomType}
        </h2>

        <p className="text-primary-700 text-sm">
          ₹{price.toLocaleString()}/night · {nights} night{nights !== 1 ? 's' : ''}
        </p>

        <p className="text-primary-700 text-sm mt-1">
          {guests.length} guest{guests.length !== 1 ? 's' : ''}
        </p>

        {nights > 0 && (
          <p className="text-primary-900 font-bold text-lg mt-2">
            Total: ₹{total.toLocaleString()}
          </p>
        )}
      </div>

      {error && (
        <div className="flex items-center space-x-2 bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 mb-4">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="card p-6 space-y-5">

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Check-in Date
            </label>

            <input
              type="date"
              className="input-field"
              required
              min={today}
              value={form.checkIn}
              onChange={e =>
                setForm({ ...form, checkIn: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Check-out Date
            </label>

            <input
              type="date"
              className="input-field"
              required
              min={form.checkIn || today}
              value={form.checkOut}
              onChange={e =>
                setForm({ ...form, checkOut: e.target.value })
              }
            />
          </div>
        </div>

        {/* Guest Details */}
        <div className="border-t pt-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900 flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Guest Details
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Add details for everyone staying in this room.
              </p>
            </div>

            <span className="text-sm font-semibold bg-primary-50 text-primary-700 px-3 py-1 rounded-full">
              {guests.length} Guest{guests.length !== 1 ? 's' : ''}
            </span>
          </div>

          <div className="space-y-5">
            {guests.map((guest, index) => (
              <div
                key={index}
                className="border rounded-lg p-4 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-800">
                    Guest {index + 1}
                    {index === 0 ? ' (Primary Guest)' : ''}
                  </h3>

                  {guests.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeGuest(index)}
                      className="flex items-center text-sm text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Remove
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>

                  <input
                    type="text"
                    className="input-field"
                    placeholder="Enter guest name"
                    required
                    value={guest.fullName}
                    onChange={e =>
                      updateGuest(index, 'fullName', e.target.value)
                    }
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Age
                    </label>

                    <input
                      type="number"
                      className="input-field"
                      placeholder="Enter age"
                      min="1"
                      max="120"
                      required
                      value={guest.age}
                      onChange={e =>
                        updateGuest(index, 'age', e.target.value)
                      }
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone
                    </label>

                    <input
                      type="tel"
                      className="input-field"
                      placeholder="Phone number"
                      value={guest.phone}
                      onChange={e =>
                        updateGuest(index, 'phone', e.target.value)
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>

                  <input
                    type="email"
                    className="input-field"
                    placeholder="Enter email address"
                    required
                    value={guest.email}
                    onChange={e =>
                      updateGuest(index, 'email', e.target.value)
                    }
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addGuest}
            className="mt-4 flex items-center justify-center w-full border border-dashed border-primary-400 text-primary-700 hover:bg-primary-50 rounded-lg py-3 font-medium"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Another Guest
          </button>
        </div>

        {/* Special Requests */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Special Requests
          </label>

          <textarea
            rows={3}
            className="input-field"
            placeholder="Late check-in, extra pillows, etc."
            value={form.specialRequests}
            onChange={e =>
              setForm({ ...form, specialRequests: e.target.value })
            }
          />
        </div>

        {/* Payment */}
        <button
          type="submit"
          disabled={loading || nights <= 0}
          className="w-full btn-primary py-3 text-base disabled:opacity-50"
        >
          {loading
            ? 'Processing...'
            : `Proceed to Payment – ₹${total.toLocaleString()}`}
        </button>

      </form>
    </div>
  )
}
