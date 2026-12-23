<template>
  <AdminLayout pageTitle="Ringkasan Dasbor Sistem">
    <div class="space-y-6">
      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="bg-surface p-6 rounded-xl border border-border shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <span class="text-text-secondary text-sm font-medium">Total Mitra Sekolah</span>
            <div class="p-2 rounded-lg bg-primary-soft text-primary">
              <Building2 :size="20" />
            </div>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="text-3xl font-bold font-headline text-text-primary">142</span>
            <span class="text-xs text-success font-medium">+12 bulan ini</span>
          </div>
        </div>

        <div class="bg-surface p-6 rounded-xl border border-border shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <span class="text-text-secondary text-sm font-medium">Konsultasi Masuk</span>
            <div class="p-2 rounded-lg bg-accent-soft text-on-accent-soft">
              <Inbox :size="20" />
            </div>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="text-3xl font-bold font-headline text-text-primary">5</span>
            <span class="text-xs text-warning font-medium">Menunggu Respon</span>
          </div>
        </div>

        <div class="bg-surface p-6 rounded-xl border border-border shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <span class="text-text-secondary text-sm font-medium">Invois Belum Lunas</span>
            <div class="p-2 rounded-lg bg-warning-soft text-on-warning-soft">
              <Receipt :size="20" />
            </div>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="text-3xl font-bold font-headline text-text-primary">3</span>
            <span class="text-xs text-error font-medium">Rp 45.000.000</span>
          </div>
        </div>

        <div class="bg-surface p-6 rounded-xl border border-border shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <span class="text-text-secondary text-sm font-medium">Kesehatan Server</span>
            <div class="p-2 rounded-lg bg-success-soft text-on-success-soft">
              <Activity :size="20" />
            </div>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="text-3xl font-bold font-headline text-success">99.9%</span>
            <span class="text-xs text-success font-medium">Optimal</span>
          </div>
        </div>
      </div>

      <!-- Recent Activity & Quick Actions -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2 bg-surface rounded-xl border border-border p-6 shadow-sm">
          <h3 class="font-headline text-title-lg text-text-primary mb-4">Aktivitas Sistem Terbaru</h3>
          <div class="space-y-4">
            <div v-for="(act, idx) in activities" :key="idx" class="flex items-start gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
              <div class="w-10 h-10 rounded-full bg-surface-subtle flex items-center justify-center text-primary shrink-0">
                <component :is="act.icon" :size="18" />
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-text-primary">{{ act.title }}</p>
                <p class="text-xs text-text-secondary">{{ act.description }}</p>
              </div>
              <span class="text-xs text-text-muted font-mono">{{ act.time }}</span>
            </div>
          </div>
        </div>

        <div class="bg-surface rounded-xl border border-border p-6 shadow-sm flex flex-col justify-between">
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
              <router-link to="/kelola-faq" class="w-full py-2.5 px-4 bg-surface-subtle text-text-primary font-medium rounded-lg text-sm flex items-center justify-between hover:bg-border transition-colors">
                <span>Tambah FAQ Baru</span>
                <HelpCircle :size="16" />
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
import { ref } from 'vue'
import AdminLayout from '../components/AdminLayout.vue'
import { Building2, Inbox, Receipt, Activity, PlusCircle, HelpCircle, CheckCircle2, AlertCircle } from '@lucide/vue'

const activities = ref([
  { title: 'Mitra Baru Ditambahkan', description: 'SMAN 1 Jakarta bergabung ke ekosistem SIMS.', time: '10 menit lalu', icon: Building2 },
  { title: 'Invois #INV-2026-089 Lunas', description: 'Pembayaran diterima dari SMK Telkom Bandung.', time: '1 jam lalu', icon: CheckCircle2 },
  { title: 'Konsultasi Masuk', description: 'Pertanyaan baru mengenai custom fitur dari SMAN 5 Surabaya.', time: '3 jam lalu', icon: Inbox },
  { title: 'Pemeriksaan Kesehatan Server', description: 'Semua node berjalan stabil tanpa gangguan.', time: '5 jam lalu', icon: Activity },
])
</script>
