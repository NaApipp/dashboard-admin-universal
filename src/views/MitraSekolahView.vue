<template>
  <AdminLayout pageTitle="Mitra Sekolah">
    <div class="space-y-6">
      <div class="bg-surface rounded-xl border border-border p-6 shadow-sm flex items-center justify-between">
        <div>
          <h3 class="font-headline text-title-lg text-text-primary">Daftar Mitra Sekolah Terdaftar</h3>
          <p class="text-body-sm text-text-secondary">Kelola data sekolah dan status langganan modul SIMS.</p>
        </div>
        <router-link to="/tambah-mitra-fitur" class="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2">
          <span>Tambah Mitra Baru</span>
        </router-link>
      </div>

      <div class="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border text-xs font-semibold text-text-secondary uppercase">
              <th class="p-4">Nama Sekolah</th>
              <th class="p-4">Paket / Modul</th>
              <th class="p-4">Jumlah Siswa</th>
              <th class="p-4">Status Langganan</th>
              <th class="p-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border text-sm">
            <tr v-for="mitra in mitraList" :key="mitra.id" class="hover:bg-background/50 transition-colors">
              <td class="p-4">
                <p class="font-bold text-text-primary">{{ mitra.nama }}</p>
                <p class="text-xs text-text-secondary">{{ mitra.kota }}</p>
              </td>
              <td class="p-4 font-medium text-text-primary">{{ mitra.paket }}</td>
              <td class="p-4 font-mono text-text-secondary">{{ mitra.jumlahSiswa }} Siswa</td>
              <td class="p-4">
                <span class="px-2.5 py-1 rounded-full text-xs font-medium bg-success-soft text-on-success-soft">
                  {{ mitra.status }}
                </span>
              </td>
              <td class="p-4 text-right">
                <button @click="editMitra(mitra)" class="px-3 py-1.5 bg-surface-subtle text-text-primary rounded-lg text-xs font-medium hover:bg-border transition-colors">
                  Kelola Detail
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

const mitraList = ref([
  { id: 1, nama: 'SMAN 1 Jakarta', kota: 'Jakarta Pusat', paket: 'SIMS Premium Full Custom', jumlahSiswa: '1,200', status: 'Aktif' },
  { id: 2, nama: 'SMK Telkom Bandung', kota: 'Bandung', paket: 'SIMS Standar Akademik', jumlahSiswa: '2,500', status: 'Aktif' },
  { id: 3, nama: 'SMA Labschool Kebayoran', kota: 'Jakarta Selatan', paket: 'SIMS Enterprise', jumlahSiswa: '950', status: 'Aktif' },
  { id: 4, nama: 'MAN Insan Cendekia', kota: 'Serpong', paket: 'SIMS Premium Full Custom', jumlahSiswa: '800', status: 'Aktif' },
])

const editMitra = (mitra) => {
  alert(`Mengelola data mitra sekolah: ${mitra.nama}`)
}
</script>
