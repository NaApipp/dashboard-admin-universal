<template>
  <AdminLayout pageTitle="Ringkasan Dasbor Sistem">
    <div class="space-y-6">
      <!-- Error Banner -->
      <div v-if="errorMessage" class="p-4 rounded-xl bg-error-soft border border-error/20 text-on-error-soft text-sm flex items-center justify-between gap-3">
        <span>{{ errorMessage }}</span>
        <button @click="errorMessage = ''" class="font-bold shrink-0">&times;</button>
      </div>

      <!-- Stats Grid (3 columns) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div class="bg-surface p-5 sm:p-6 rounded-xl border border-border shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <span class="text-text-secondary text-sm font-medium">Total Mitra Sekolah</span>
            <div class="p-2 rounded-lg bg-primary-soft text-primary">
              <Building2 :size="20" />
            </div>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="text-3xl font-bold font-headline text-text-primary">{{ sidebarCounts?.schools ?? '-' }}</span>
            <span class="text-xs text-success font-medium">Aktif</span>
          </div>
        </div>

        <div class="bg-surface p-5 sm:p-6 rounded-xl border border-border shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <span class="text-text-secondary text-sm font-medium">Konsultasi Masuk</span>
            <div class="p-2 rounded-lg bg-accent-soft text-on-accent-soft">
              <Inbox :size="20" />
            </div>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="text-3xl font-bold font-headline text-text-primary">{{ sidebarCounts?.consultations ?? '-' }}</span>
            <span class="text-xs text-warning font-medium">Menunggu</span>
          </div>
        </div>

        <div class="bg-surface p-5 sm:p-6 rounded-xl border border-border shadow-sm sm:col-span-2 lg:col-span-1">
          <div class="flex items-center justify-between mb-4">
            <span class="text-text-secondary text-sm font-medium">Invois Belum Lunas</span>
            <div class="p-2 rounded-lg bg-warning-soft text-on-warning-soft">
              <Receipt :size="20" />
            </div>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="text-3xl font-bold font-headline text-text-primary">{{ sidebarCounts?.invoices ?? '-' }}</span>
            <span class="text-xs text-error font-medium">Tagihan Pending</span>
          </div>
        </div>
      </div>

      <!-- Recent Activity & Quick Actions -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div class="lg:col-span-2 bg-surface rounded-xl border border-border p-4 sm:p-6 shadow-sm">
          <h3 class="font-headline text-title-lg text-text-primary mb-4">Aktivitas Sistem Terbaru (Sekolah Mitra)</h3>
          <div class="space-y-4">
            <div v-for="(sch, idx) in recentSchools" :key="idx" class="flex items-start gap-3 sm:gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
              <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-surface-subtle flex items-center justify-center text-primary shrink-0">
                <Building2 :size="18" />
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-text-primary truncate">{{ sch.name || sch.namaSekolah || sch.schoolName || '-' }}</p>
                <p class="text-xs text-text-secondary truncate">{{ sch.address || sch.npsn || '-' }} • Jenjang: {{ sch.level || sch.jenjang || '-' }}</p>
              </div>
              <span class="text-xs text-text-muted font-mono shrink-0">{{ formatDate(sch.createdAt || sch.date) }}</span>
            </div>
            <div v-if="recentSchools.length === 0" class="text-xs text-text-secondary text-center py-4">Tidak ada data sekolah terbaru.</div>
          </div>
        </div>

        <div class="bg-surface rounded-xl border border-border p-4 sm:p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 class="font-headline text-title-lg text-text-primary mb-4">Pintasan Cepat</h3>
            <div class="space-y-3">
              <router-link to="/tambah-mitra-fitur" class="w-full py-2.5 px-4 bg-primary-soft text-primary font-medium rounded-lg text-sm flex items-center justify-between hover:bg-primary hover:text-white transition-colors">
                <span>Tambah Mitra Sekolah</span>
                <PlusCircle :size="16" />
              </router-link>
              <router-link to="/invois-tagihan" class="w-full py-2.5 px-4 bg-surface-subtle text-text-primary font-medium rounded-lg text-sm flex items-center justify-between hover:bg-border transition-colors">
                <span>Buat Invois Tagihan</span>
                <Receipt :size="16" />
              </router-link>
              <router-link to="/konsultasi" class="w-full py-2.5 px-4 bg-surface-subtle text-text-primary font-medium rounded-lg text-sm flex items-center justify-between hover:bg-border transition-colors">
                <span>Konsultasi Masuk</span>
                <Inbox :size="16" />
              </router-link>
            </div>
          </div>
          <div class="mt-6 p-4 rounded-lg bg-surface-subtle border border-border">
            <p class="text-xs font-bold text-text-primary mb-1">Informasi Sistem</p>
            <p class="text-xs text-text-secondary">SIMS Engine v3.4.2 — Terhubung ke API Cloud Gateway utama.</p>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AdminLayout from '../components/AdminLayout.vue'
import api from '../services/api'
import { Building2, Inbox, Receipt, PlusCircle } from '@lucide/vue'

const sidebarCounts = ref(null)
const recentSchools = ref([])
const errorMessage = ref('')

const formatDate = (dateStr) => {
  if (!dateStr) return 'Baru saja'
  const d = new Date(dateStr)
  return isNaN(d.getTime()) ? dateStr : d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

const fetchDashboardData = async () => {
  errorMessage.value = ''
  try {
    const results = await Promise.allSettled([
      api.getSidebarCounts?.() || api.client?.get?.('/api/sidebar/counts'),
      api.getSchools()
    ])

    if (results[0].status === 'fulfilled') {
      const res = results[0].value
      sidebarCounts.value = res.data?.data || res.data || null
    }

    if (results[1].status === 'fulfilled') {
      const res = results[1].value
      const schools = res.data?.data || res.data || []
      recentSchools.value = schools.slice(0, 5)
    }
  } catch (err) {
    errorMessage.value = 'Sebagian data dasbor gagal dimuat.'
  }
}

onMounted(() => {
  fetchDashboardData()
})
</script>


