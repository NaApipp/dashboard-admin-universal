<template>
  <AdminLayout pageTitle="Konsultasi Masuk">
    <div class="space-y-6">
      <div class="bg-surface rounded-xl border border-border p-6 shadow-sm flex items-center justify-between">
        <div>
          <h3 class="font-headline text-title-lg text-text-primary">Daftar Pertanyaan & Konsultasi</h3>
          <p class="text-body-sm text-text-secondary">Kelola pesan dan permintaan konsultasi dari calon mitra sekolah.</p>
        </div>
        <div class="flex items-center gap-3">
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Cari sekolah atau topik..." 
            class="px-4 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      <div class="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border text-xs font-semibold text-text-secondary uppercase">
              <th class="p-4">Sekolah / Pengirim</th>
              <th class="p-4">Topik Konsultasi</th>
              <th class="p-4">Tanggal</th>
              <th class="p-4">Status</th>
              <th class="p-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border text-sm">
            <tr v-for="item in filteredList" :key="item.id" class="hover:bg-background/50 transition-colors">
              <td class="p-4">
                <p class="font-bold text-text-primary">{{ item.sekolah }}</p>
                <p class="text-xs text-text-secondary">{{ item.email }}</p>
              </td>
              <td class="p-4">
                <p class="font-medium text-text-primary">{{ item.topik }}</p>
                <p class="text-xs text-text-secondary truncate max-w-xs">{{ item.pesan }}</p>
              </td>
              <td class="p-4 text-text-secondary text-xs font-mono">{{ item.tanggal }}</td>
              <td class="p-4">
                <span :class="item.status === 'Baru' ? 'bg-warning-soft text-on-warning-soft' : 'bg-success-soft text-on-success-soft'" class="px-2.5 py-1 rounded-full text-xs font-medium">
                  {{ item.status }}
                </span>
              </td>
              <td class="p-4 text-right">
                <button @click="openDetail(item)" class="px-3 py-1.5 bg-primary-soft text-primary rounded-lg text-xs font-medium hover:bg-primary hover:text-white transition-colors">
                  Tinjau Pesan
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
import { ref, computed } from 'vue'
import AdminLayout from '../components/AdminLayout.vue'

const searchQuery = ref('')
const konsultasiList = ref([
  { id: 1, sekolah: 'SMAN 1 Bandung', email: 'info@sman1bdg.sch.id', topik: 'Custom Fitur Rapor Digital', pesan: 'Kami ingin mendiskusikan integrasi sistem rapor digital dengan dapodik.', tanggal: '23 Des 2026', status: 'Baru' },
  { id: 2, sekolah: 'SMK Global Mandiri', email: 'admin@globalmandiri.sch.id', topik: 'Penerapan SIMS Full Ekosistem', pesan: 'Berapa estimasi waktu implementasi untuk 1500 siswa?', tanggal: '22 Des 2026', status: 'Baru' },
  { id: 3, sekolah: 'SMAIT Al-Hikmah', email: 'kontak@alhikmah.sch.id', topik: 'Invois & Pembayaran SPP', pesan: 'Bagaimana mekanisme rekonsiliasi otomatis pembayaran SPP siswa?', tanggal: '21 Des 2026', status: 'Selesai' },
])

const filteredList = computed(() => {
  return konsultasiList.value.filter(i => 
    i.sekolah.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    i.topik.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const openDetail = (item) => {
  alert(`Detail Konsultasi:\n\nSekolah: ${item.sekolah}\nPesan: ${item.pesan}`)
  item.status = 'Selesai'
}
</script>
