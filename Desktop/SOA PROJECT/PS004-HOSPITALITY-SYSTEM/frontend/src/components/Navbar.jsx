import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Hotel, Menu, X, Bell, User, LogOut, LayoutDashboard } from 'lucide-react'

export default function Navbar() {
  const { user, logout, isAdmin, isOwner } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const getDashboardLink = () => {
    if (isAdmin()) return '/admin/dashboard'
    if (isOwner()) return '/owner/dashboard'
    return '/dashboard'
  }

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Hotel className="h-8 w-8 text-primary-600" />
            <span className="text-xl font-bold text-gray-900">StayEase</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/hotels" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Explore Hotels</Link>
            {!user && <>
              <Link to="/login" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Login</Link>
              <Link to="/register" className="btn-primary text-sm">Register</Link>
            </>}
            {user && <>
              {/* User Menu */}
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-primary-600"
                >
                  <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                    {user.username?.[0]?.toUpperCase()}
                  </div>
                  <span className="font-medium text-sm">{user.username}</span>
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-900">{user.fullName}</p>
                      <p className="text-xs text-gray-500">{user.role}</p>
                    </div>
                    <Link to={getDashboardLink()} className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      onClick={() => setDropdownOpen(false)}>
                      <LayoutDashboard className="h-4 w-4" /> <span>Dashboard</span>
                    </Link>
                    {!isAdmin() && (
                      <Link to="/notifications" className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        onClick={() => setDropdownOpen(false)}>
                        <Bell className="h-4 w-4" /> <span>Notifications</span>
                      </Link>
                    )}
                    <button onClick={handleLogout} className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                      <LogOut className="h-4 w-4" /> <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            </>}
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-3 space-y-2">
          <Link to="/hotels" className="block py-2 text-gray-700 font-medium" onClick={() => setMenuOpen(false)}>Explore Hotels</Link>
          {!user && <>
            <Link to="/login" className="block py-2 text-gray-700" onClick={() => setMenuOpen(false)}>Login</Link>
            <Link to="/register" className="block py-2 text-primary-600 font-semibold" onClick={() => setMenuOpen(false)}>Register</Link>
          </>}
          {user && <>
            <Link to={getDashboardLink()} className="block py-2 text-gray-700" onClick={() => setMenuOpen(false)}>Dashboard</Link>
            <button onClick={handleLogout} className="block py-2 text-red-600 w-full text-left">Logout</button>
          </>}
        </div>
      )}
    </nav>
  )
}
