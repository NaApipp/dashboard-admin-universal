<template>
  <AdminLayout pageTitle="Tambah Mitra & Custom Fitur">
    <div class="max-w-4xl mx-auto space-y-6">
      <div class="bg-surface rounded-xl border border-border p-6 shadow-sm">
        <h3 class="font-headline text-title-lg text-text-primary mb-1">Pendaftaran Mitra & Kustomisasi Modul</h3>
        <p class="text-body-sm text-text-secondary mb-6">Formulir pendaftaran sekolah mitra baru beserta aktivasi modul kustom.</p>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1.5">Nama Sekolah</label>
              <input v-model="form.namaSekolah" type="text" required placeholder="Cth: SMAN 8 Jakarta" class="w-full px-4 py-2 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1.5">Kota / Kabupaten</label>
              <input v-model="form.kota" type="text" required placeholder="Cth: Jakarta Selatan" class="w-full px-4 py-2 rounded-lg border border-border bg-background text-sm" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1.5">Email Administrator Sekolah</label>
              <input v-model="form.email" type="email" required placeholder="admin@sekolah.sch.id" class="w-full px-4 py-2 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1.5">Jumlah Perkiraan Siswa</label>
              <input v-model="form.jumlahSiswa" type="number" required placeholder="1000" class="w-full px-4 py-2 rounded-lg border border-border bg-background text-sm" />
            </div>
          </div>

          <div>
            <label class="block font-label text-label-md text-text-primary mb-1.5">Pilih Paket Langganan Utama</label>
            <select v-model="form.paket" class="w-full px-4 py-2 rounded-lg border border-border bg-background text-sm">
              <option value="SIMS Standar Akademik">SIMS Standar Akademik</option>
              <option value="SIMS Premium Full Custom">SIMS Premium Full Custom</option>
              <option value="SIMS Enterprise">SIMS Enterprise</option>
            </select>
          </div>

          <div>
            <label class="block font-label text-label-md text-text-primary mb-2">Custom Fitur Tambahan (Opsional)</label>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <label class="flex items-center gap-3 p-3 rounded-lg border border-border bg-surface-subtle cursor-pointer">
                <input type="checkbox" value="Rapor Digital Dapodik" v-model="form.customFitur" class="rounded text-primary" />
                <span class="text-sm font-medium">Integrasi Rapor Digital Dapodik</span>
              </label>
              <label class="flex items-center gap-3 p-3 rounded-lg border border-border bg-surface-subtle cursor-pointer">
                <input type="checkbox" value="Payment Gateway SPP" v-model="form.customFitur" class="rounded text-primary" />
                <span class="text-sm font-medium">Payment Gateway Otomatis SPP</span>
              </label>
            </div>
          </div>

          <div class="pt-4 border-t border-border flex justify-end gap-3">
            <button type="submit" class="px-6 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
              Simpan & Daftarkan Mitra
            </button>
          </div>
        </form>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { reactive } from 'vue'
import AdminLayout from '../components/AdminLayout.vue'

const form = reactive({
  namaSekolah: '',
  kota: '',
  email: '',
  jumlahSiswa: '',
  paket: 'SIMS Premium Full Custom',
  customFitur: []
})

const handleSubmit = () => {
  alert(`Mitra sekolah ${form.namaSekolah} berhasil didaftarkan dengan paket ${form.paket}!`)
  form.namaSekolah = ''
  form.kota = ''
  form.email = ''
  form.jumlahSiswa = ''
  form.customFitur = []
}
</script>
