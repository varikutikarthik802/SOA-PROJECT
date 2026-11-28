import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'

// Pages
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import PropertiesPage from './pages/PropertiesPage'
import PropertyDetailPage from './pages/PropertyDetailPage'
import BookingPage from './pages/BookingPage'
import PaymentPage from './pages/PaymentPage'

// Customer
import CustomerDashboard from './pages/customer/CustomerDashboard'
import MyReservations from './pages/customer/MyReservations'
import NotificationsPage from './pages/customer/NotificationsPage'

// Owner
import OwnerDashboard from './pages/owner/OwnerDashboard'
import ManageProperties from './pages/owner/ManageProperties'
import AddProperty from './pages/owner/AddProperty'
import ManageRooms from './pages/owner/ManageRooms'
import OwnerReservations from './pages/owner/OwnerReservations'

// Admin
import AdminDashboard from './pages/admin/AdminDashboard'
import UserManagement from './pages/admin/UserManagement'
import PropertyManagement from './pages/admin/PropertyManagement'
import ReservationMonitor from './pages/admin/ReservationMonitor'
import PaymentMonitor from './pages/admin/PaymentMonitor'

// Layout
import Navbar from './components/Navbar'

function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>
  if (!user) return <Navigate to="/login" replace />
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />
  return children
}

function AppRoutes() {
  const { user } = useAuth()

  return (
    <>
      <Navbar />
      <Routes>
        {/* Public */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={user ? <Navigate to={getDashboard(user.role)} /> : <LoginPage />} />
        <Route path="/register" element={user ? <Navigate to={getDashboard(user.role)} /> : <RegisterPage />} />
        <Route path="/hotels" element={<PropertiesPage />} />
        <Route path="/hotels/:id" element={<PropertyDetailPage />} />

        {/* Customer */}
        <Route path="/book/:roomId" element={<ProtectedRoute allowedRoles={['CUSTOMER']}><BookingPage /></ProtectedRoute>} />
        <Route path="/payment/:reservationId" element={<ProtectedRoute allowedRoles={['CUSTOMER']}><PaymentPage /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['CUSTOMER']}><CustomerDashboard /></ProtectedRoute>} />
        <Route path="/my-reservations" element={<ProtectedRoute allowedRoles={['CUSTOMER']}><MyReservations /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute allowedRoles={['CUSTOMER', 'OWNER']}><NotificationsPage /></ProtectedRoute>} />

        {/* Owner */}
        <Route path="/owner/dashboard" element={<ProtectedRoute allowedRoles={['OWNER']}><OwnerDashboard /></ProtectedRoute>} />
        <Route path="/owner/properties" element={<ProtectedRoute allowedRoles={['OWNER']}><ManageProperties /></ProtectedRoute>} />
        <Route path="/owner/properties/add" element={<ProtectedRoute allowedRoles={['OWNER']}><AddProperty /></ProtectedRoute>} />
        <Route path="/owner/properties/:id/rooms" element={<ProtectedRoute allowedRoles={['OWNER']}><ManageRooms /></ProtectedRoute>} />
        <Route path="/owner/reservations" element={<ProtectedRoute allowedRoles={['OWNER']}><OwnerReservations /></ProtectedRoute>} />

        {/* Admin */}
        <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['ADMIN']}><UserManagement /></ProtectedRoute>} />
        <Route path="/admin/properties" element={<ProtectedRoute allowedRoles={['ADMIN']}><PropertyManagement /></ProtectedRoute>} />
        <Route path="/admin/reservations" element={<ProtectedRoute allowedRoles={['ADMIN']}><ReservationMonitor /></ProtectedRoute>} />
        <Route path="/admin/payments" element={<ProtectedRoute allowedRoles={['ADMIN']}><PaymentMonitor /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

function getDashboard(role) {
  if (role === 'ADMIN') return '/admin/dashboard'
  if (role === 'OWNER') return '/owner/dashboard'
  return '/dashboard'
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}
