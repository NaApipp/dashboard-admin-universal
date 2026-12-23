<template>
  <div class="min-h-screen flex bg-background">
    <!-- Sidebar Navigasi Admin Sistem -->
    <aside id="admin-sidebar" aria-label="Navigasi Dasbor Admin Sistem" class="w-64 min-h-screen bg-secondary text-on-secondary flex flex-col justify-between border-r border-border/15 shrink-0">
      <div class="flex flex-col">
        <!-- macOS Window Controls & Brand -->
        <div class="px-gutter-md pt-gutter-md pb-gutter-sm border-b border-surface/10 flex flex-col gap-gutter-md">
          <div class="flex items-center gap-1.5" aria-hidden="true">
            <span class="w-2.5 h-2.5 rounded-full bg-macos-close"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-macos-minimize"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-macos-maximize"></span>
          </div>

          <div class="flex items-center gap-gutter-sm">
            <div class="w-9 h-9 rounded-md bg-accent text-on-accent flex items-center justify-center shrink-0 shadow-sm">
              <Terminal :size="20" />
            </div>
            <div class="min-w-0 flex flex-col">
              <span class="font-headline text-title-md text-on-secondary tracking-tight">SIMS Admin</span>
              <span class="font-body text-label-sm text-accent truncate">Pusat Kendali Sistem</span>
            </div>
          </div>
        </div>

        <!-- Grouped Menu -->
        <nav class="px-gutter-sm py-gutter-md flex flex-col gap-gutter-md">
          <!-- Kelompok 1: Utama -->
          <div class="flex flex-col gap-1">
            <span class="px-gutter-sm font-label text-label-sm text-text-muted uppercase tracking-wider">Operasional</span>
            
            <router-link to="/dashboard" class="w-full flex items-center justify-between px-gutter-sm py-2 rounded-md transition-colors duration-state-change text-left" :class="currentRoute === '/dashboard' ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'">
              <span class="flex items-center gap-gutter-sm">
                <LayoutDashboard :size="16" class="shrink-0" />
                <span class="font-label text-label-md">Ringkasan</span>
              </span>
            </router-link>

            <router-link to="/konsultasi" class="w-full flex items-center justify-between px-gutter-sm py-2 rounded-md transition-colors duration-state-change text-left" :class="currentRoute === '/konsultasi' ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'">
              <span class="flex items-center gap-gutter-sm">
                <Inbox :size="16" class="shrink-0" />
                <span class="font-label text-label-md">Konsultasi Masuk</span>
              </span>
              <span class="px-2 py-0.5 rounded-full bg-accent/20 text-accent font-mono text-mono-sm tabular-nums text-xs">5</span>
            </router-link>

            <router-link to="/mitra-sekolah" class="w-full flex items-center justify-between px-gutter-sm py-2 rounded-md transition-colors duration-state-change text-left" :class="currentRoute === '/mitra-sekolah' ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'">
              <span class="flex items-center gap-gutter-sm">
                <Building2 :size="16" class="shrink-0" />
                <span class="font-label text-label-md">Mitra Sekolah</span>
              </span>
              <span class="px-2 py-0.5 rounded-full bg-surface/10 text-border-strong font-mono text-mono-sm tabular-nums text-xs">142</span>
            </router-link>

            <router-link to="/tambah-mitra-fitur" class="w-full flex items-center justify-between px-gutter-sm py-2 rounded-md transition-colors duration-state-change text-left" :class="currentRoute === '/tambah-mitra-fitur' ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'">
              <span class="flex items-center gap-gutter-sm">
                <PlusCircle :size="16" class="shrink-0" />
                <span class="font-label text-label-md">Tambah Mitra &amp; Fitur</span>
              </span>
            </router-link>

            <router-link to="/invois-tagihan" class="w-full flex items-center justify-between px-gutter-sm py-2 rounded-md transition-colors duration-state-change text-left" :class="currentRoute === '/invois-tagihan' ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'">
              <span class="flex items-center gap-gutter-sm">
                <Receipt :size="16" class="shrink-0" />
                <span class="font-label text-label-md">Invois &amp; Tagihan</span>
              </span>
              <span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-mono text-mono-sm tabular-nums text-xs">3</span>
            </router-link>
          </div>

          <!-- Landing Page (Hidden per request) -->
          <div class="flex flex-col gap-1" style="display: none;">
            <span class="px-gutter-sm font-label text-label-sm text-text-muted uppercase tracking-wider">Landing Page</span>
            <router-link to="/kelola-faq" class="sidebar-link">
              <HelpCircle :size="16" />
              <span>Kelola FAQ</span>
            </router-link>
            <router-link to="/konten-mitra" class="sidebar-link">
              <Globe :size="16" />
              <span>Konten & Mitra</span>
            </router-link>
          </div>

          <!-- Infrastruktur (Hidden per request) -->
          <div class="flex flex-col gap-1" style="display: none;">
            <span class="px-gutter-sm font-label text-label-sm text-text-muted uppercase tracking-wider">Infrastruktur</span>
            <router-link to="/kesehatan-server" class="sidebar-link">
              <Activity :size="16" />
              <span>Kesehatan Server</span>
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
