<template>
  <div class="min-h-screen flex bg-background">
    <!-- Sidebar -->
    <aside class="w-64 min-h-screen bg-secondary text-on-secondary flex flex-col justify-between border-r border-border/15 shrink-0">
      <div class="flex flex-col">
        <div class="px-4 pt-4 pb-3 border-b border-surface/10 flex flex-col gap-4">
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
              <span class="font-body text-label-sm text-accent truncate">Pusat Kendali Sistem</span>
            </div>
          </div>
        </div>

        <nav class="px-3 py-4 flex flex-col gap-4">
          <div class="flex flex-col gap-1">
            <span class="px-2 font-label text-label-sm text-text-muted uppercase tracking-wider">Operasional</span>
            <router-link to="/dashboard" class="sidebar-link" :class="{ active: currentRoute === '/dashboard' }">
              <LayoutDashboard :size="16" />
              <span>Ringkasan</span>
            </router-link>
            <router-link to="/konsultasi" class="sidebar-link" :class="{ active: currentRoute === '/konsultasi' }">
              <Inbox :size="16" />
              <span>Konsultasi Masuk</span>
              <span class="ml-auto px-2 py-0.5 rounded-full bg-accent/20 text-accent font-mono text-xs">5</span>
            </router-link>
            <router-link to="/mitra-sekolah" class="sidebar-link" :class="{ active: currentRoute === '/mitra-sekolah' }">
              <Building2 :size="16" />
              <span>Mitra Sekolah</span>
              <span class="ml-auto px-2 py-0.5 rounded-full bg-surface/10 text-border-strong font-mono text-xs">142</span>
            </router-link>
            <router-link to="/tambah-mitra-fitur" class="sidebar-link" :class="{ active: currentRoute === '/tambah-mitra-fitur' }">
              <PlusCircle :size="16" />
              <span>Tambah Mitra & Fitur</span>
            </router-link>
            <router-link to="/invois-tagihan" class="sidebar-link" :class="{ active: currentRoute === '/invois-tagihan' }">
              <Receipt :size="16" />
              <span>Invois & Tagihan</span>
              <span class="ml-auto px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-mono text-xs">3</span>
            </router-link>
          </div>

          <div class="flex flex-col gap-1" style="display: none;">
            <span class="px-2 font-label text-label-sm text-text-muted uppercase tracking-wider">Landing Page</span>
            <router-link to="/kelola-faq" class="sidebar-link" :class="{ active: currentRoute === '/kelola-faq' }">
              <HelpCircle :size="16" />
              <span>Kelola FAQ</span>
              <span class="ml-auto px-2 py-0.5 rounded-full bg-surface/10 text-border-strong font-mono text-xs">5</span>
            </router-link>
            <router-link to="/konten-mitra" class="sidebar-link" :class="{ active: currentRoute === '/konten-mitra' }">
              <Globe :size="16" />
              <span>Konten & Mitra</span>
            </router-link>
          </div>

          <div class="flex flex-col gap-1" style="display: none;">
            <span class="px-2 font-label text-label-sm text-text-muted uppercase tracking-wider">Infrastruktur</span>
            <router-link to="/kesehatan-server" class="sidebar-link" :class="{ active: currentRoute === '/kesehatan-server' }">
              <Activity :size="16" />
              <span>Kesehatan Server</span>
              <span class="ml-auto px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-mono text-xs">OK</span>
            </router-link>
          </div>
        </nav>
      </div>

      <div class="p-3 border-t border-surface/10 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
            {{ adminName.charAt(0) }}
          </div>
          <div class="text-xs min-w-0">
            <p class="font-bold text-on-secondary truncate">{{ adminName }}</p>
            <p class="text-text-muted truncate">{{ adminEmail }}</p>
          </div>
        </div>
        <button @click="handleLogout" class="p-2 text-text-muted hover:text-error transition-colors shrink-0" title="Keluar">
          <LogOut :size="16" />
        </button>
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col min-w-0">
      <header class="h-16 bg-surface border-b border-border px-6 flex items-center justify-between shrink-0">
        <div class="flex items-center gap-3">
          <h2 class="font-headline text-title-lg text-text-primary">{{ pageTitle }}</h2>
        </div>
        <div class="flex items-center gap-4">
          <div class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-success-soft text-on-success-soft text-xs font-medium">
            <span class="w-2 h-2 rounded-full bg-success animate-pulse"></span>
            <span>API Server Normal</span>
          </div>
        </div>
      </header>

      <main class="flex-1 p-6 overflow-y-auto">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import { 
  Terminal, LayoutDashboard, Inbox, Building2, PlusCircle, 
  Receipt, HelpCircle, Globe, Activity, LogOut 
} from '@lucide/vue'

defineProps({
  pageTitle: { type: String, default: 'Dasbor' }
})

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const currentRoute = computed(() => route.path)
const adminName = computed(() => authStore.adminName)
const adminEmail = computed(() => authStore.adminEmail)

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.sidebar-link {
  @apply w-full flex items-center gap-3 px-3 py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors text-left text-sm font-medium;
}
.sidebar-link.active {
  @apply bg-primary text-on-primary;
}
</style>
