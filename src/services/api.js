import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://api-sims-v2.vercel.app'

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
    return apiClient.post('/api/vendor_auth/login', credentials)
  },
  logout() {
    return apiClient.post('/api/vendor_auth/logout')
  },
  getProfile() {
    return apiClient.get('/api/vendor_auth/me')
  },
  changePassword(data) {
    return apiClient.post('/api/vendor_auth/change_password', data)
  },
  // Health
  getSidebarCounts() {
    return apiClient.get('/api/sidebar/counts')
  },

  // Schools (MITRA_SERVICE.md / Swagger)
  getSchoolsStats() {
    return apiClient.get('/api/schools/stats')
  },
  getSchools(params) {
    return apiClient.get('/api/schools', { params })
  },
  getSchoolById(id) {
    return apiClient.get(`/api/schools/${id}`)
  },
  createSchool(data) {
    return apiClient.post('/api/schools', data)
  },
  updateSchoolModules(id, moduleIds) {
    return apiClient.put(`/api/schools/${id}/modules`, { moduleIds })
  },

  // Module (MITRA_SERVICE.md / Swagger)
  getModules() {
    return apiClient.get('/api/module')
  },

  // Message (FE_SETUP.md / Swagger)
  getMessageList(params) {
    return apiClient.get('/api/message', { params })
  },
  createMessage(data) {
    return apiClient.post('/api/message', data)
  },

  // Vendor Admin (FE_SETUP.md / Swagger)
  getVendorAdmins(params) {
    return apiClient.get('/api/vendor_admin', { params })
  },
  createVendorAdmin(data) {
    return apiClient.post('/api/vendor_admin', data)
  },
  getVendorAdminById(id) {
    return apiClient.get(`/api/vendor_admin/${id}`)
  },
  updateVendorAdmin(id, data) {
    return apiClient.patch(`/api/vendor_admin/${id}`, data)
  },
  deleteVendorAdmin(id) {
    return apiClient.delete(`/api/vendor_admin/${id}`)
  },
  getInvoicesStats() {
    return apiClient.get('/api/invoices/stats')
  },
  getInvoices(params) {
    return apiClient.get('/api/invoices', { params })
  },
  previewInvoice(data) {
    return apiClient.post('/api/invoices/preview', data)
  },
  createInvoice(data) {
    return apiClient.post('/api/invoices', data)
  },
  downloadInvoicePdf(id) {
    return apiClient.get(`/api/invoices/${id}/pdf`, { responseType: 'blob' })
  },
  addInvoicePayment(id, data) {
    return apiClient.post(`/api/invoices/${id}/payments`, data)
  },
  sendInvoiceReminder(id) {
    return apiClient.post(`/api/invoices/${id}/reminders`)
  },
}
