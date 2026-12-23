<template>
  <AdminLayout pageTitle="Tambah Mitra Sekolah, Custom Fitur & Invois">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12">
      <!-- Left Column: Form Inputs -->
      <div class="lg:col-span-7 space-y-6">
        <!-- Card 1: Data Mitra Sekolah Baru -->
        <div class="bg-surface rounded-xl border border-border p-6 shadow-sm space-y-4">
          <div class="flex items-center justify-between pb-2 border-b border-border">
            <div>
              <h3 class="font-headline text-title-md text-text-primary">1. Data Mitra Sekolah Baru</h3>
              <p class="text-body-sm text-text-secondary">Informasi institusi dan kontak penanggung jawab (Admin Sekolah / Kepala Sekolah).</p>
            </div>
            <span class="px-2.5 py-1 rounded-full text-xs font-medium bg-primary-soft text-on-primary-soft">Wajib Diisi</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1">Nama Sekolah / Institusi</label>
              <input v-model="form.namaSekolah" type="text" placeholder="SMA Bina Bangsa" class="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1">NPSN</label>
              <input v-model="form.npsn" type="text" placeholder="20108876" class="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm font-mono" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1">Jenjang Pendidikan</label>
              <select v-model="form.jenjang" class="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm">
                <option value="SMA / SMK / MA">SMA / SMK / MA</option>
                <option value="SMP / MTs">SMP / MTs</option>
                <option value="SD / MI">SD / MI</option>
              </select>
            </div>
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1">Siklus Tagihan</label>
              <select v-model="form.siklus" class="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm">
                <option value="Tahunan (12 Bulan • Hemat 15%)">Tahunan (12 Bulan • Hemat 15%)</option>
                <option value="Bulanan">Bulanan</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1">Nama PIC / Admin TU</label>
              <input v-model="form.pic" type="text" placeholder="Dra. Ratna Sari" class="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1">Email & WhatsApp PIC</label>
              <input v-model="form.kontak" type="text" placeholder="tu@smabinabangsa.sch.id • 0812-3..." class="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm" />
            </div>
          </div>
        </div>

        <!-- Card 2: Custom Fitur untuk Mitra Sekolah -->
        <div class="bg-surface rounded-xl border border-border p-6 shadow-sm space-y-4">
          <div class="flex items-center justify-between pb-2 border-b border-border">
            <div>
              <h3 class="font-headline text-title-md text-text-primary">2. Custom Fitur untuk Mitra Sekolah</h3>
              <p class="text-body-sm text-text-secondary">Pilih modul yang akan diaktifkan khusus pada workspace sekolah ini.</p>
            </div>
            <span class="px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-accent-soft text-on-accent-soft">5 Modul Aktif</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label v-for="(fitur, idx) in fiturList" :key="idx" class="flex items-start gap-3 p-3.5 rounded-xl border border-border bg-surface-subtle cursor-pointer hover:border-primary transition-colors">
              <input type="checkbox" v-model="fitur.active" class="mt-1 rounded text-primary focus:ring-primary" />
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between">
                  <p class="font-label text-sm text-text-primary font-bold">{{ fitur.name }}</p>
                  <span class="font-mono text-xs font-semibold text-primary">{{ fitur.price }}</span>
                </div>
                <p class="text-xs text-text-secondary mt-0.5">{{ fitur.desc }}</p>
              </div>
            </label>
          </div>
        </div>
      </div>

      <!-- Right Column: Live Invoice Preview -->
      <div class="lg:col-span-5 space-y-6">
        <div class="bg-surface rounded-xl border border-border p-6 shadow-sm space-y-6 sticky top-20">
          <div class="flex items-center justify-between border-b border-border pb-3">
            <div>
              <p class="text-xs uppercase font-semibold text-text-muted tracking-wider">Pratinjau Invois</p>
              <h4 class="font-mono text-base font-bold text-text-primary">INV/SIMS/2026/12/0143</h4>
            </div>
            <span class="px-2.5 py-1 rounded-full text-xs font-medium bg-warning-soft text-on-warning-soft">Draf Tagihan</span>
          </div>

          <div class="text-xs space-y-1 bg-surface-subtle p-3 rounded-lg border border-border">
            <div class="flex justify-between">
              <span class="text-text-secondary">Ditagihkan Kepada:</span>
              <span class="text-text-secondary text-right">Jatuh Tempo:</span>
            </div>
            <div class="flex justify-between font-bold text-text-primary">
              <span>{{ form.namaSekolah || 'SMA Bina Bangsa' }}</span>
              <span class="font-mono">06 Jan 2027</span>
            </div>
            <p class="text-text-muted">{{ form.pic || 'Dra. Ratna Sari' }} • {{ form.siklus }}</p>
          </div>

          <div class="space-y-2">
            <p class="text-xs font-semibold text-text-secondary uppercase">Rincian Layanan &amp; Fitur Custom</p>
            <div class="divide-y divide-border text-xs">
              <div v-for="(f, i) in activeFitur" :key="i" class="py-2 flex justify-between">
                <span class="text-text-primary font-medium">{{ f.name }}</span>
                <span class="font-mono text-text-secondary">{{ f.price }}</span>
              </div>
            </div>
          </div>

          <div class="pt-4 border-t border-border space-y-2 text-xs">
            <div class="flex justify-between text-text-secondary">
              <span>Subtotal Layanan</span>
              <span class="font-mono">Rp 9.170.000</span>
            </div>
            <div class="flex justify-between text-text-secondary">
              <span>PPN (11%)</span>
              <span class="font-mono">Rp 1.008.700</span>
            </div>
            <div class="flex justify-between text-base font-bold text-primary pt-2 border-t border-border">
              <span>Total Tagihan</span>
              <span class="font-mono">Rp 10.178.700</span>
            </div>
          </div>

          <div class="space-y-3 pt-2">
            <button @click="submitMitra" class="w-full py-3 bg-primary text-white rounded-xl text-sm font-label hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 shadow-md">
              <Send :size="16" />
              <span>Simpan Mitra &amp; Terbitkan Invois</span>
            </button>
            <button @click="downloadPdf" class="w-full py-2.5 bg-surface-subtle text-text-primary rounded-xl text-sm font-label hover:bg-border transition-colors flex items-center justify-center gap-2 border border-border">
              <Download :size="16" />
              <span>Cetak / Unduh Invois</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { reactive, computed } from 'vue'
import AdminLayout from '../components/AdminLayout.vue'
import { Send, Download } from '@lucide/vue'

const form = reactive({
  namaSekolah: 'SMA Bina Bangsa',
  npsn: '20108876',
  jenjang: 'SMA / SMK / MA',
  siklus: 'Tahunan (12 Bulan • Hemat 15%)',
  pic: 'Dra. Ratna Sari',
  kontak: 'tu@smabinabangsa.sch.id • 0812-3...'
})

const fiturList = reactive([
  { name: 'Data Induk & Dasbor Inti', price: 'Rp 350rb/bln', desc: 'Siswa, guru, kelas & tahun ajaran.', active: true },
  { name: 'Jadwal Pelajaran', price: 'Rp 150rb/bln', desc: 'Deteksi bentrok & portal jadwal.', active: true },
  { name: 'Absensi Digital', price: 'Rp 150rb/bln', desc: 'Presensi harian & per jam ajar.', active: true },
  { name: 'Penilaian & Rapor', price: 'Rp 200rb/bln', desc: 'Input nilai, leger & cetak rapor.', active: true },
  { name: 'Portal Siswa Mobile', price: 'Rp 200rb/bln', desc: 'Akses jadwal, nilai & info via HP.', active: false },
  { name: 'Migrasi Dapodik', price: 'Rp 500rb (1x)', desc: 'Impor awal data siswa & guru.', active: true },
])

const activeFitur = computed(() => fiturList.filter(f => f.active))

const submitMitra = () => {
  alert(`Mitra sekolah ${form.namaSekolah} berhasil disimpan dan invois diterbitkan!`)
}

const downloadPdf = () => {
  alert('Mengunduh dokumen invois PDF...')
}
</script>
