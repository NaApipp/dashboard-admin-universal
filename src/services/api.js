import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api-sims-v2.vercel.app/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
})

apiClient.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('sims_admin_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      sessionStorage.removeItem('sims_admin_auth')
      sessionStorage.removeItem('sims_admin_token')
      sessionStorage.removeItem('sims_admin_profile')
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

export default {
  login(credentials) {
    return apiClient.post('/vendor_auth/login', credentials)
  },
  logout() {
    return apiClient.post('/vendor_auth/logout')
  },
  getProfile() {
    return apiClient.get('/vendor_auth/profile')
  },
  getDashboardStats() {
    return apiClient.get('/admin/dashboard/stats')
  },
  getKonsultasiList(params) {
    return apiClient.get('/admin/konsultasi', { params })
  },
  updateKonsultasiStatus(id, status) {
    return apiClient.patch(`/admin/konsultasi/${id}/status`, { status })
  },
  getMitraList(params) {
    return apiClient.get('/admin/mitra', { params })
  },
  createMitra(data) {
    return apiClient.post('/admin/mitra', data)
  },
  getInvoisList(params) {
    return apiClient.get('/admin/invois', { params })
  },
  createInvois(data) {
    return apiClient.post('/admin/invois', data)
  },
  getFaqList() {
    return apiClient.get('/admin/faq')
  },
  saveFaq(data) {
    return apiClient.post('/admin/faq', data)
  },
  getServerHealth() {
    return apiClient.get('/admin/server/health')
  }
}
