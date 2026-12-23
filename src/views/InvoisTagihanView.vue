<template>
  <AdminLayout pageTitle="Invois & Tagihan">
    <div class="space-y-6">
      <div class="bg-surface rounded-xl border border-border p-6 shadow-sm flex items-center justify-between">
        <div>
          <h3 class="font-headline text-title-lg text-text-primary">Manajemen Invois & Tagihan Mitra</h3>
          <p class="text-body-sm text-text-secondary">Pantau status pembayaran bulanan dan tahunan seluruh sekolah mitra.</p>
        </div>
        <button @click="showModal = true" class="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
          Buat Invois Baru
        </button>
      </div>

      <div class="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border text-xs font-semibold text-text-secondary uppercase">
              <th class="p-4">No. Invois</th>
              <th class="p-4">Mitra Sekolah</th>
              <th class="p-4">Nominal Tagihan</th>
              <th class="p-4">Jatuh Tempo</th>
              <th class="p-4">Status Pembayaran</th>
              <th class="p-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border text-sm">
            <tr v-for="inv in invoisList" :key="inv.id" class="hover:bg-background/50 transition-colors">
              <td class="p-4 font-mono font-bold text-primary">{{ inv.nomor }}</td>
              <td class="p-4 font-medium text-text-primary">{{ inv.sekolah }}</td>
              <td class="p-4 font-mono text-text-primary">{{ inv.nominal }}</td>
              <td class="p-4 text-text-secondary font-mono text-xs">{{ inv.jatuhTempo }}</td>
              <td class="p-4">
                <span :class="inv.status === 'Lunas' ? 'bg-success-soft text-on-success-soft' : 'bg-warning-soft text-on-warning-soft'" class="px-2.5 py-1 rounded-full text-xs font-medium">
                  {{ inv.status }}
                </span>
              </td>
              <td class="p-4 text-right">
                <button @click="printInvois(inv)" class="px-3 py-1.5 bg-surface-subtle text-text-primary rounded-lg text-xs font-medium hover:bg-border transition-colors">
                  Unduh PDF
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref } from 'vue'
import AdminLayout from '../components/AdminLayout.vue'

const showModal = ref(false)
const invoisList = ref([
  { id: 1, nomor: 'INV-2026-089', sekolah: 'SMAN 1 Jakarta', nominal: 'Rp 15.000.000', jatuhTempo: '30 Des 2026', status: 'Belum Lunas' },
  { id: 2, nomor: 'INV-2026-088', sekolah: 'SMK Telkom Bandung', nominal: 'Rp 20.000.000', jatuhTempo: '25 Des 2026', status: 'Lunas' },
  { id: 3, nomor: 'INV-2026-087', sekolah: 'SMA Labschool Kebayoran', nominal: 'Rp 10.000.000', jatuhTempo: '20 Des 2026', status: 'Belum Lunas' },
])

const printInvois = (inv) => {
  alert(`Mengunduh invois ${inv.nomor} untuk ${inv.sekolah}...`)
}
</script>
