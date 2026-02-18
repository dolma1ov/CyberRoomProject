import api from './axios'

export const authAPI = {
  register: (data) => api.post('/register', data),
  login: (data) => api.post('/login', data),
  logout: () => api.post('/logout'),
  me: () => api.get('/me'),
}

export const computersAPI = {
  getAll: () => api.get('/computers'),
  getById: (id) => api.get(`/computers/${id}`),
  getAvailableSlots: (id, date) => api.get(`/computers/${id}/available-slots`, { params: { date } }),
}

export const bookingsAPI = {
  getAll: () => api.get('/bookings'),
  create: (data) => api.post('/bookings', data),
  getById: (id) => api.get(`/bookings/${id}`),
  cancel: (id) => api.post(`/bookings/${id}/cancel`),
}

export const statisticsAPI = {
  daily: (date) => api.get('/statistics/daily', { params: { date } }),
  weekly: () => api.get('/statistics/weekly'),
  monthly: () => api.get('/statistics/monthly'),
  computers: () => api.get('/statistics/computers'),
}