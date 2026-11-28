import axios from 'axios'

const API_BASE_URL = '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  // Admin
  getAllUsers: () => api.get('/auth/admin/users'),
  deleteUser: (id) => api.delete(`/auth/admin/users/${id}`),
  toggleUserStatus: (id) => api.put(`/auth/admin/users/${id}/toggle-status`),
}

// Properties
export const propertyAPI = {
  getAll: () => api.get('/properties/public'),
  search: (city) => api.get(`/properties/public/search?city=${city}`),
  getById: (id) => api.get(`/properties/public/${id}`),
  create: (data) => api.post('/properties', data),
  update: (id, data) => api.put(`/properties/${id}`, data),
  delete: (id) => api.delete(`/properties/${id}`),
  getMyProperties: () => api.get('/properties/my-properties'),
  // Admin
  getAllAdmin: () => api.get('/properties/admin/all'),
  updateStatus: (id, status) => api.put(`/properties/admin/${id}/status?status=${status}`),
}

// Rooms
export const roomAPI = {
  getRoomsByProperty: (propertyId) => api.get(`/rooms/public/property/${propertyId}`),
  getAvailable: (propertyId) => api.get(`/rooms/public/property/${propertyId}/available`),
  getById: (id) => api.get(`/rooms/public/${id}`),
  create: (data) => api.post('/rooms', data),
  update: (id, data) => api.put(`/rooms/${id}`, data),
  delete: (id) => api.delete(`/rooms/${id}`),
  setAvailability: (id, available) => api.put(`/rooms/${id}/availability?available=${available}`),
}

// Reservations
export const reservationAPI = {
  create: (data, pricePerNight) => api.post(`/reservations?pricePerNight=${pricePerNight}`, data),
  getMyReservations: () => api.get('/reservations/my-reservations'),
  getByProperty: (propertyId) => api.get(`/reservations/property/${propertyId}`),
  getById: (id) => api.get(`/reservations/${id}`),
  confirm: (id) => api.put(`/reservations/${id}/confirm`),
  cancel: (id) => api.put(`/reservations/${id}/cancel`),
  checkAvailability: (roomId, checkIn, checkOut) =>
    api.get(`/reservations/check-availability?roomId=${roomId}&checkIn=${checkIn}&checkOut=${checkOut}`),
  getAllAdmin: () => api.get('/reservations/admin/all'),
}

// Payments
export const paymentAPI = {
  process: (data) => api.post('/payments/process', data),
  getMyPayments: () => api.get('/payments/my-payments'),
  getByReservation: (reservationId) => api.get(`/payments/reservation/${reservationId}`),
  getAllAdmin: () => api.get('/payments/admin/all'),
}

// Notifications
export const notificationAPI = {
  getAll: () => api.get('/notifications/my-notifications'),
  getUnread: () => api.get('/notifications/unread'),
  getUnreadCount: () => api.get('/notifications/unread-count'),
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
  markAllRead: () => api.put('/notifications/mark-all-read'),
}

export default api
