import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'

function normalizeRole(role) {
  return String(role || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_')
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref(sessionStorage.getItem('sims_admin_token') || null)
  const profile = ref(JSON.parse(sessionStorage.getItem('sims_admin_profile') || 'null'))
  const isLoading = ref(false)
  const errorMessage = ref('')

  const isAuthenticated = computed(() => !!token.value)
  const adminName = computed(() =>
    profile.value?.fullName ||
    profile.value?.fullname ||
    profile.value?.name ||
    profile.value?.nama ||
    profile.value?.username ||
    'Administrator SIMS'
  )
  const adminUsername = computed(() => profile.value?.username || '')
  const adminEmail = computed(() => profile.value?.email || 'admin@sims.id')
  const adminRole = computed(() => profile.value?.role || 'super_admin')
  const normalizedRole = computed(() => normalizeRole(adminRole.value))
  const isSuperAdmin = computed(() => normalizedRole.value === 'super_admin')

  function hasRole(allowedRoles = []) {
    if (!allowedRoles.length) return true
    const normalizedAllowed = allowedRoles.map(normalizeRole)
    return normalizedAllowed.includes(normalizedRole.value)
  }

  async function login(credentials) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      const response = await api.login(credentials)

      const authToken = response.data?.token || response.data?.access_token || response.data?.data?.token
      const adminData = response.data?.user || response.data?.admin || response.data?.profile || response.data?.data

      if (!authToken) {
        throw new Error('Token autentikasi tidak valid dari server.')
      }

      token.value = authToken
      profile.value = adminData || {
        name: credentials.username || 'Administrator SIMS',
        email: 'admin@sims.id',
        role: 'super_admin'
      }

      sessionStorage.setItem('sims_admin_token', authToken)
      sessionStorage.setItem('sims_admin_auth', 'true')
      sessionStorage.setItem('sims_admin_profile', JSON.stringify(profile.value))

      return { success: true }
    } catch (error) {
      const errMessage = error.response?.data?.message || error.message || 'Username atau password salah.'
      errorMessage.value = errMessage
      return { success: false, message: errMessage }
    } finally {
      isLoading.value = false
    }
  }

  async function fetchProfile() {
    if (!token.value) return
    try {
      const response = await api.getProfile()
      if (response.data) {
        const userProfile = response.data?.user || response.data?.profile || response.data
        profile.value = userProfile
        sessionStorage.setItem('sims_admin_profile', JSON.stringify(userProfile))
      }
    } catch (error) {
      if (error.response && error.response.status === 401) {
        logout()
      }
    }
  }

  async function logout() {
    try {
      await api.logout()
    } catch (e) {
    }
    token.value = null
    profile.value = null
    sessionStorage.removeItem('sims_admin_token')
    sessionStorage.removeItem('sims_admin_auth')
    sessionStorage.removeItem('sims_admin_profile')
  }

  return {
    token,
    profile,
    isLoading,
    errorMessage,
    isAuthenticated,
    adminName,
    adminUsername,
    adminEmail,
    adminRole,
    normalizedRole,
    isSuperAdmin,
    hasRole,
    login,
    fetchProfile,
    logout
  }
})