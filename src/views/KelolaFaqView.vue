<template>
  <AdminLayout pageTitle="Kelola FAQ Landing Page">
    <div class="space-y-6">
      <div class="bg-surface rounded-xl border border-border p-4 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 class="font-headline text-title-lg text-text-primary">Daftar Pertanyaan Umum (FAQ)</h3>
          <p class="text-body-sm text-text-secondary">Kelola pertanyaan yang tampil di halaman depan landing page SIMS.</p>
        </div>
        <button @click="addFaq" class="px-4 py-2 bg-primary text-on-primary rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors shrink-0">
          Tambah FAQ Baru
        </button>
      </div>

      <div class="space-y-4">
        <div v-for="(faq, index) in faqList" :key="index" class="bg-surface rounded-xl border border-border p-4 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div class="space-y-1">
            <h4 class="font-headline text-title-md text-text-primary">{{ faq.pertanyaan }}</h4>
            <p class="text-body-sm text-text-secondary">{{ faq.jawaban }}</p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button @click="editFaq(faq)" class="px-3 py-1.5 bg-surface-subtle text-text-primary rounded-lg text-xs font-medium hover:bg-border transition-colors">Edit</button>
            <button @click="deleteFaq(index)" class="px-3 py-1.5 bg-error-soft text-on-error-soft rounded-lg text-xs font-medium hover:bg-error hover:text-on-error transition-colors">Hapus</button>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref } from 'vue'
import AdminLayout from '../components/AdminLayout.vue'

const faqList = ref([
  { pertanyaan: 'Bagaimana cara mendaftarkan sekolah ke SIMS?', jawaban: 'Sekolah dapat mengisi formulir pendaftaran mitra atau menghubungi tim konsultasi kami langsung.' },
  { pertanyaan: 'Apakah sistem SIMS mendukung custom fitur rapor?', jawaban: 'Ya, paket Premium dan Enterprise mendukung kustomisasi penuh sesuai kebutuhan sekolah.' },
  { pertanyaan: 'Berapa lama proses implementasi server SIMS?', jawaban: 'Proses setup awal dan migrasi data biasanya memakan waktu 3 hingga 5 hari kerja.' },
])

const addFaq = () => {
  const q = prompt('Masukkan pertanyaan FAQ baru:')
  const a = prompt('Masukkan jawaban FAQ:')
  if (q && a) {
    faqList.value.push({ pertanyaan: q, jawaban: a })
  }
}

const editFaq = (faq) => {
  const newAns = prompt('Ubah jawaban:', faq.jawaban)
  if (newAns) faq.jawaban = newAns
}

const deleteFaq = (index) => {
  faqList.value.splice(index, 1)
}
</script>
