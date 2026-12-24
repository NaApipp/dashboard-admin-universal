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
            placeholder="Cari sekolah atau pengirim..." 
            class="px-4 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      <!-- Error Banner -->
      <div v-if="errorMessage" class="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center justify-between">
        <span>{{ errorMessage }}</span>
        <button @click="errorMessage = ''" class="font-bold">&times;</button>
      </div>

      <div class="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
        <div v-if="loading" class="p-8 text-center text-text-secondary text-sm">Memuat data konsultasi...</div>
        <div v-else-if="filteredList.length === 0" class="p-8 text-center text-text-secondary text-sm">Tidak ada data konsultasi.</div>
        <table v-else class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border text-xs font-semibold text-text-secondary uppercase">
              <th class="p-4">Sekolah / Jenjang</th>
              <th class="p-4">Pengirim & Kontak</th>
              <th class="p-4">Catatan / Pesan</th>
              <th class="p-4">Tanggal</th>
              <th class="p-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border text-sm">
            <tr v-for="item in filteredList" :key="item.id || item._id" class="hover:bg-background/50 transition-colors">
              <td class="p-4">
                <p class="font-bold text-text-primary">{{ item.schoolName || '-' }}</p>
                <p class="text-xs text-text-secondary">{{ item.educationLevel || '-' }}</p>
              </td>
              <td class="p-4">
                <p class="font-medium text-text-primary">{{ item.fullName || '-' }}</p>
                <p class="text-xs text-text-secondary">{{ item.contact || '-' }}</p>
              </td>
              <td class="p-4">
                <p class="text-xs text-text-secondary max-w-xs">{{ item.notes || '-' }}</p>
              </td>
              <td class="p-4 text-text-secondary text-xs font-mono">{{ formatDate(item.createdAt || item.date) }}</td>
              <td class="p-4 text-right">
                <button @click="openDetail(item)" class="px-3 py-1.5 bg-primary-soft text-primary rounded-lg text-xs font-medium hover:bg-primary hover:text-white transition-colors">
                  Tinjau Pesan
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Detail Modal -->
      <div v-if="selectedItem" class="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
        <div class="bg-surface rounded-xl border border-border p-6 max-w-md w-full space-y-4 shadow-xl">
          <div class="flex items-center justify-between pb-2 border-b border-border">
            <h3 class="font-headline text-title-md text-text-primary">Detail Konsultasi</h3>
            <button @click="selectedItem = null" class="text-text-secondary hover:text-text-primary text-lg font-bold">&times;</button>
          </div>

          <div class="space-y-3 text-sm">
            <div class="bg-surface-subtle p-3 rounded-lg border border-border space-y-1">
              <p><strong>Sekolah:</strong> {{ selectedItem.schoolName }}</p>
              <p><strong>Jenjang:</strong> {{ selectedItem.educationLevel }}</p>
              <p><strong>Pengirim:</strong> {{ selectedItem.fullName }}</p>
              <p><strong>Kontak:</strong> {{ selectedItem.contact }}</p>
            </div>
            <div>
              <p class="font-semibold text-xs text-text-secondary uppercase mb-1">Catatan / Pesan:</p>
              <p class="p-3 bg-surface-subtle rounded-lg border border-border text-text-primary text-xs leading-relaxed">{{ selectedItem.notes }}</p>
            </div>
          </div>

          <div class="flex items-center justify-between pt-2 border-t border-border gap-2">
            <button @click="selectedItem = null" class="px-4 py-2 bg-surface-subtle text-text-primary rounded-lg text-xs font-medium hover:bg-border">Tutup</button>
            <div class="flex gap-2">
              <a v-if="isEmail(selectedItem.contact)" :href="`mailto:${selectedItem.contact}`" class="px-4 py-2 bg-primary text-white rounded-lg text-xs font-medium hover:bg-primary/90 flex items-center gap-1.5">
                Balas Email
              </a>
              <a v-if="isPhone(selectedItem.contact)" :href="`https://wa.me/${cleanPhone(selectedItem.contact)}`" target="_blank" class="px-4 py-2 bg-success text-white rounded-lg text-xs font-medium hover:bg-success/90 flex items-center gap-1.5">
                Kirim WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import AdminLayout from '../components/AdminLayout.vue'
import api from '../services/api'

const searchQuery = ref('')
const konsultasiList = ref([])
const loading = ref(false)
const errorMessage = ref('')
const selectedItem = ref(null)

const loadMessages = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const res = await api.getMessageList()
    konsultasiList.value = res.data.data || res.data || []
  } catch (err) {
    errorMessage.value = err.response?.data?.message || err.message || 'Gagal memuat pesan'
    konsultasiList.value = []
  } finally {
    loading.value = false
  }
}

const filteredList = computed(() => {
  const q = searchQuery.value.toLowerCase()
  return konsultasiList.value.filter(i => 
    (i.schoolName && i.schoolName.toLowerCase().includes(q)) ||
    (i.fullName && i.fullName.toLowerCase().includes(q)) ||
    (i.notes && i.notes.toLowerCase().includes(q)) ||
    (i.contact && i.contact.toLowerCase().includes(q))
  )
})

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  const d = new Date(dateStr)
  return isNaN(d.getTime()) ? dateStr : d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

const openDetail = (item) => {
  selectedItem.value = item
}

const isEmail = (contact) => {
  return contact && contact.includes('@')
}

const isPhone = (contact) => {
  return contact && (contact.includes('08') || contact.includes('+62') || /\d{6,}/.test(contact))
}

const cleanPhone = (contact) => {
  const digits = contact.replace(/\D/g, '')
  if (digits.startsWith('0')) {
    return '62' + digits.substring(1)
  }
  return digits
}

onMounted(() => {
  loadMessages()
})
</script>


