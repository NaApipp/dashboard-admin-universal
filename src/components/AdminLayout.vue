<template>
  <div class="min-h-screen flex bg-background font-body text-text-primary antialiased">
    <!-- Sidebar Navigasi Admin Sistem (Fixed) -->
    <aside id="admin-sidebar" class="w-64 fixed inset-y-0 left-0 z-40 bg-secondary text-on-secondary flex flex-col justify-between border-r border-border/15 shrink-0">
      <div class="flex flex-col h-full overflow-y-auto">
        <!-- macOS Window Controls & Brand -->
        <div class="px-4 pt-4 pb-3 border-b border-surface/10 flex flex-col gap-3 shrink-0">
          <div class="flex items-center gap-1.5" aria-hidden="true">
            <span class="w-2.5 h-2.5 rounded-full bg-macos-close"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-macos-minimize"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-macos-maximize"></span>
          </div>

          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-md bg-accent text-on-accent flex items-center justify-center shrink-0 shadow-sm">
              <Terminal :size="20" />
            </div>
            <div class="min-w-0 flex flex-col">
              <span class="font-headline text-title-md text-on-secondary tracking-tight">SIMS Admin</span>
              <span class="font-body text-xs text-accent truncate">Pusat Kendali Sistem</span>
            </div>
          </div>
        </div>

        <!-- Grouped Menu -->
        <nav class="px-3 py-4 flex flex-col gap-4 flex-1">
          <!-- Kelompok 1: Operasional -->
          <div class="flex flex-col gap-1">
            <span class="px-2 font-label text-xs text-text-muted uppercase tracking-wider mb-1">Operasional</span>

            <router-link to="/dashboard" class="w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors text-left text-sm font-medium" :class="currentRoute === '/dashboard' ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'">
              <span class="flex items-center gap-3">
                <LayoutDashboard :size="16" class="shrink-0" />
                <span>Ringkasan</span>
              </span>
            </router-link>

            <router-link to="/konsultasi" class="w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors text-left text-sm font-medium" :class="currentRoute === '/konsultasi' ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'">
              <span class="flex items-center gap-3">
                <Inbox :size="16" class="shrink-0" />
                <span>Konsultasi Masuk</span>
              </span>
              <span class="px-2 py-0.5 rounded-full bg-accent/20 text-accent font-mono text-xs tabular-nums">{{ sidebarCounts?.consultations || 0 }}</span>
            </router-link>

            <router-link to="/mitra-sekolah" class="w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors text-left text-sm font-medium" :class="currentRoute === '/mitra-sekolah' ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'">
              <span class="flex items-center gap-3">
                <Building2 :size="16" class="shrink-0" />
                <span>Mitra Sekolah</span>
              </span>
              <span class="px-2 py-0.5 rounded-full bg-surface/10 text-border-strong font-mono text-xs tabular-nums">{{ sidebarCounts?.schools || 0 }}</span>
            </router-link>

            <router-link to="/tambah-mitra-fitur" class="w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors text-left text-sm font-medium" :class="currentRoute === '/tambah-mitra-fitur' ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'">
              <span class="flex items-center gap-3">
                <PlusCircle :size="16" class="shrink-0" />
                <span>Tambah Mitra &amp; Fitur</span>
              </span>
            </router-link>

            <router-link to="/invois-tagihan" class="w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors text-left text-sm font-medium" :class="currentRoute === '/invois-tagihan' ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'">
              <span class="flex items-center gap-3">
                <Receipt :size="16" class="shrink-0" />
                <span>Invois &amp; Tagihan</span>
              </span>
              <span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-mono text-xs tabular-nums">{{ sidebarCounts?.invoices || 0 }}</span>
            </router-link>
          </div>

          <!-- Kelompok 2: Sistem (Khusus Super Admin) -->
          <div v-if="authStore.isSuperAdmin" class="flex flex-col gap-1 pt-2 border-t border-surface/10">
            <span class="px-2 font-label text-xs text-text-muted uppercase tracking-wider mb-1">Sistem</span>

            <router-link
              to="/manajemen-admin"
              class="w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors text-left text-sm font-medium"
              :class="currentRoute === '/manajemen-admin' ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
            >
              <span class="flex items-center gap-3">
                <ShieldCheck :size="16" class="shrink-0" />
                <span>Manajemen Admin</span>
              </span>
            </router-link>
          </div>
        </nav>
      </div>

      <!-- Sidebar Footer: Profile & Logout -->
      <div class="p-3 border-t border-surface/10 flex flex-col gap-2.5 bg-secondary shrink-0">
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-full bg-accent text-on-accent flex items-center justify-center font-bold text-xs shrink-0">
            {{ adminInitials }}
          </div>
          <div class="min-w-0 flex-1">
            <p class="font-label text-xs text-on-secondary truncate font-semibold">{{ adminName }}</p>
            <p class="font-body text-[11px] text-border-strong truncate">{{ adminMeta }}</p>
          </div>
        </div>
        <button @click="handleLogout" class="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md bg-surface/10 text-border-strong hover:text-on-secondary hover:bg-surface/15 text-xs font-semibold transition-colors">
          <LogOut :size="14" />
          <span>Keluar Sesi</span>
        </button>
      </div>
    </aside>

    <!-- Main Workspace (ml-64 to compensate for fixed sidebar) -->
    <div class="flex-1 ml-64 min-w-0 flex flex-col">
      <!-- Sticky Topbar -->
      <header class="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-border px-6 py-3.5 flex items-center justify-between gap-4">
        <div class="flex flex-col">
          <h1 class="font-headline text-base lg:text-lg font-bold text-text-primary">{{ pageTitle }}</h1>
          <p class="font-body text-xs text-text-secondary">Pusat Kendali &amp; Administrasi Sistem SIMS</p>
        </div>
        <div class="flex items-center gap-3">
          <div class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-success-soft text-on-success-soft text-xs font-medium">
            <span class="w-2 h-2 rounded-full bg-success animate-pulse"></span>
            <span>API Server Normal</span>
          </div>
        </div>
      </header>

      <!-- Content Area with comfortable padding and font readability -->
      <main class="flex-1 p-6 lg:p-8 overflow-y-auto bg-background text-sm leading-relaxed">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import api from '../services/api'
import {
  Terminal, LayoutDashboard, Inbox, Building2, PlusCircle,
  Receipt, ShieldCheck, LogOut
} from '@lucide/vue'

defineProps({
  pageTitle: { type: String, default: 'Ringkasan Admin Sistem' }
})

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const sidebarCounts = ref(null)
const storedProfile = ref(null)

const readStoredProfile = () => {
  try {
    const raw =
      localStorage.getItem('sims_admin_profile') ||
      sessionStorage.getItem('sims_admin_profile')
    storedProfile.value = raw ? JSON.parse(raw) : null
  } catch {
    storedProfile.value = null
  }
}

const currentRoute = computed(() => route.path)

const profileSource = computed(() => ({
  ...(storedProfile.value || {}),
  ...(authStore.user || {})
}))

const adminName = computed(() => {
  const p = profileSource.value
  return (
    authStore.adminName ||
    p.fullName ||
    p.fullname ||
    p.name ||
    p.username ||
    'Administrator SIMS'
  )
})

const adminUsername = computed(() => {
  return profileSource.value.username || authStore.username || ''
})

const adminRole = computed(() => {
  return authStore.adminRole || profileSource.value.role || 'Admin Sistem'
})

const adminMeta = computed(() => {
  const parts = []
  if (adminUsername.value) parts.push(`@${adminUsername.value}`)
  if (adminRole.value) parts.push(adminRole.value)
  return parts.join(' · ') || 'Admin Sistem'
})

const adminInitials = computed(() => {
  const name = String(adminName.value || 'AS').trim()
  const parts = name.split(/\s+/).filter(Boolean)
  if (parts.length > 1) {
    return (parts[0][0] + parts[1][0]).toUpperCase()
  }
  return name.substring(0, 2).toUpperCase()
})

const fetchSidebarCounts = async () => {
  try {
    const res = await api.getSidebarCounts?.() || await api.client?.get?.('/api/sidebar/counts') || { data: { consultations: 0, schools: 0, invoices: 0 } }
    sidebarCounts.value = res.data.data || res.data || null
  } catch (e) {
    sidebarCounts.value = { consultations: 0, schools: 0, invoices: 0 }
  }
}

watch(() => route.fullPath, () => {
  readStoredProfile()
})

onMounted(() => {
  readStoredProfile()
  fetchSidebarCounts()
  window.addEventListener('storage', readStoredProfile)
})

onUnmounted(() => {
  window.removeEventListener('storage', readStoredProfile)
})

const handleLogout = async () => {
  await authStore.logout()
  for (const key of ['sims_admin_auth', 'sims_admin_profile', 'sims_admin_token']) {
    localStorage.removeItem(key)
    sessionStorage.removeItem(key)
  }
  storedProfile.value = null
  router.push('/login')
}
</script>