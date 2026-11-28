import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { authAPI } from '../services/api'
import { Hotel, User, Mail, Lock, Phone, AlertCircle } from 'lucide-react'

export default function RegisterPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', email: '', password: '', fullName: '', phone: '', role: 'CUSTOMER' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await authAPI.register(form)
      login({ userId: data.userId, username: data.username, email: data.email, fullName: data.fullName, role: data.role }, data.token)
      if (data.role === 'OWNER') navigate('/owner/dashboard')
      else navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-50 flex items-center justify-center px-4 py-8">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-2xl mb-4">
            <Hotel className="h-8 w-8 text-primary-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Create Account</h1>
          <p className="text-gray-500 mt-1">Join StayEase today</p>
        </div>

        {error && (
          <div className="flex items-center space-x-2 bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 mb-4">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">I am a</label>
            <div className="grid grid-cols-2 gap-3">
              {['CUSTOMER', 'OWNER'].map((role) => (
                <button key={role} type="button"
                  onClick={() => setForm({ ...form, role })}
                  className={`py-2 px-4 rounded-lg border-2 font-semibold text-sm transition-all ${
                    form.role === role ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}>
                  {role === 'CUSTOMER' ? '🧳 Guest' : '🏨 Hotel Owner'}
                </button>
              ))}
            </div>
          </div>

          {[
            { key: 'fullName', label: 'Full Name', type: 'text', placeholder: 'John Doe', Icon: User },
            { key: 'username', label: 'Username', type: 'text', placeholder: 'johndoe', Icon: User },
            { key: 'email', label: 'Email', type: 'email', placeholder: 'john@example.com', Icon: Mail },
            { key: 'phone', label: 'Phone', type: 'tel', placeholder: '+91 9876543210', Icon: Phone },
            { key: 'password', label: 'Password', type: 'password', placeholder: 'Min 6 characters', Icon: Lock },
          ].map(({ key, label, type, placeholder, Icon }) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
              <div className="relative">
                <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input type={type} className="input-field pl-10" placeholder={placeholder}
                  value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  required={key !== 'phone'} />
              </div>
            </div>
          ))}

          <button type="submit" disabled={loading}
            className="w-full btn-primary py-3 text-base disabled:opacity-50 mt-2">
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-600 font-semibold">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
