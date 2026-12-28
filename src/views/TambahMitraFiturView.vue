<template>
  <AdminLayout pageTitle="Tambah Mitra Sekolah, Custom Fitur & Invois">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 sm:pb-12">
      <!-- Left Column: Form Inputs -->
      <div class="lg:col-span-7 space-y-6">
        <!-- Error Banner -->
        <div v-if="errorMessage" class="p-4 rounded-xl bg-error-soft border border-error/20 text-on-error-soft text-sm flex items-center justify-between gap-3">
          <span>{{ errorMessage }}</span>
          <button @click="errorMessage = ''" class="font-bold shrink-0">&times;</button>
        </div>

        <!-- Card 1: Data Mitra Sekolah Baru -->
        <div class="bg-surface rounded-xl border border-border p-4 sm:p-6 shadow-sm space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-border">
            <div>
              <h3 class="font-headline text-title-md text-text-primary">1. Data Mitra Sekolah Baru</h3>
              <p class="text-body-sm text-text-secondary">Informasi institusi dan kontak penanggung jawab (Admin Sekolah / Kepala Sekolah).</p>
            </div>
            <span class="px-2.5 py-1 rounded-full text-xs font-medium bg-primary-soft text-on-primary-soft w-fit shrink-0">Wajib Diisi</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1">Nama Sekolah / Institusi</label>
              <input v-model="form.name" type="text" placeholder="SMA Bina Bangsa" class="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1">NPSN</label>
              <input v-model="form.npsn" type="text" placeholder="20108876" class="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1">Jenjang Pendidikan</label>
              <select v-model="form.level" class="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                <option value="SMA">SMA</option>
                <option value="SMK">SMK</option>
                <option value="MA">MA</option>
                <option value="SMP">SMP</option>
                <option value="MTs">MTs</option>
                <option value="SD">SD</option>
                <option value="MI">MI</option>
              </select>
            </div>
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1">Siklus Tagihan</label>
              <select v-model="form.billingCycle" class="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                <option value="yearly">Tahunan</option>
                <option value="monthly">Bulanan</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1">Nama PIC / Admin TU</label>
              <input v-model="form.picName" type="text" placeholder="Dra. Ratna Sari" class="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1">Email PIC</label>
              <input v-model="form.picEmail" type="email" placeholder="tu@smabinabangsa.sch.id" class="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1">WhatsApp PIC</label>
              <input v-model="form.picPhone" type="text" placeholder="08123456789" class="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
            <div>
              <label class="block font-label text-label-md text-text-primary mb-1">Alamat</label>
              <input v-model="form.address" type="text" placeholder="Jl. Pendidikan No. 1" class="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
          </div>
        </div>

        <!-- Card 2: Custom Fitur untuk Mitra Sekolah -->
        <div class="bg-surface rounded-xl border border-border p-4 sm:p-6 shadow-sm space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-border">
            <div>
              <h3 class="font-headline text-title-md text-text-primary">2. Custom Fitur untuk Mitra Sekolah</h3>
              <p class="text-body-sm text-text-secondary">Pilih modul yang akan diaktifkan khusus pada workspace sekolah ini.</p>
            </div>
            <span class="px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-accent-soft text-on-accent-soft w-fit shrink-0">{{ activeModulesCount }} Modul Aktif</span>
          </div>

          <div v-if="loadingModules" class="text-xs text-text-secondary py-4 text-center">Memuat daftar modul...</div>
          <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label v-for="modul in moduleList" :key="modul.id || modul._id" class="flex items-start gap-3 p-3.5 rounded-xl border border-border bg-surface-subtle cursor-pointer hover:border-primary transition-colors">
              <input type="checkbox" :value="modul.id || modul._id" v-model="selectedModuleIds" @change="onModuleOrCycleChange" class="mt-1 rounded text-primary focus:ring-primary" />
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between">
                  <p class="font-label text-sm text-text-primary font-bold">{{ modul.name || modul.title }}</p>
                  <span class="font-mono text-xs font-semibold text-primary">Rp {{ formatNumber(modul.price || 0) }}</span>
                </div>
                <p class="text-xs text-text-secondary mt-0.5">{{ modul.description || modul.desc }}</p>
              </div>
            </label>
          </div>
        </div>
      </div>

      <!-- Right Column: Live Invoice Preview -->
      <div class="lg:col-span-5 space-y-6">
        <div class="bg-surface rounded-xl border border-border p-4 sm:p-6 shadow-sm space-y-6 lg:sticky lg:top-20">
          <div class="flex items-center justify-between border-b border-border pb-3">
            <div>
              <p class="text-xs uppercase font-semibold text-text-muted tracking-wider">Pratinjau Invois</p>
              <h4 class="font-mono text-base font-bold text-text-primary">{{ previewData?.invoiceNumber || 'INV/DRAFT' }}</h4>
            </div>
            <span class="px-2.5 py-1 rounded-full text-xs font-medium bg-warning-soft text-on-warning-soft">Draf Tagihan</span>
          </div>

          <div class="text-xs space-y-1 bg-surface-subtle p-3 rounded-lg border border-border">
            <div class="flex justify-between">
              <span class="text-text-secondary">Ditagihkan Kepada:</span>
              <span class="text-text-secondary text-right">Jatuh Tempo:</span>
            </div>
            <div class="flex justify-between font-bold text-text-primary">
              <span>{{ form.name || 'Nama Sekolah' }}</span>
              <span class="font-mono">{{ formatDate(previewData?.dueDate) || '-' }}</span>
            </div>
            <p class="text-text-muted">{{ form.picName || '-' }} • {{ form.billingCycle }}</p>
          </div>

          <div class="space-y-2">
            <p class="text-xs font-semibold text-text-secondary uppercase">Rincian Layanan &amp; Fitur Custom</p>
            <div class="divide-y divide-border text-xs">
              <div v-for="(item, i) in (previewData?.items || [])" :key="i" class="py-2 flex justify-between">
                <span class="text-text-primary font-medium">{{ item.name || item.description }}</span>
                <span class="font-mono text-text-secondary">Rp {{ formatNumber(item.amount || item.price || 0) }}</span>
              </div>
            </div>
          </div>

          <div class="space-y-3 pt-2">
            <button @click="submitMitra" :disabled="isSubmitting" class="w-full py-3 bg-primary text-white rounded-xl text-sm font-label hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 shadow-md disabled:opacity-50">
              <Send :size="16" />
              <span>{{ isSubmitting ? 'Menyimpan...' : 'Simpan Mitra & Terbitkan Invois' }}</span>
            </button>
            <button @click="downloadPdf" class="w-full py-2.5 bg-surface-subtle text-text-primary rounded-xl text-sm font-label hover:bg-border transition-colors flex items-center justify-center gap-2 border border-border">
              <Download :size="16" />
              <span>Cetak / Unduh Invois</span>
            </button>
          </div>
        </div>
      </div>
    </div>
    <!-- Global AppModal -->
    <AppModal 
      :is-open="modalConfig.isOpen"
      :type="modalConfig.type"
      :title="modalConfig.title"
      :message="modalConfig.message"
      :is-confirm="modalConfig.isConfirm"
      @confirm="modalConfig.onConfirm"
      @cancel="modalConfig.onCancel"
    />
  </AdminLayout>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import AdminLayout from '../components/AdminLayout.vue'
import AppModal from '../components/AppModal.vue'
import { Send, Download } from '@lucide/vue'
import api from '../services/api'

const form = reactive({
  name: '',
  npsn: '',
  level: 'SMA',
  billingCycle: 'yearly',
  picName: '',
  picEmail: '',
  picPhone: '',
  address: ''
})

const moduleList = ref([])
const selectedModuleIds = ref([])
const loadingModules = ref(false)
const previewData = ref(null)
const isSubmitting = ref(false)
const errorMessage = ref('')

const modalConfig = reactive({
  isOpen: false,
  type: 'info',
  title: '',
  message: '',
  isConfirm: false,
  onConfirm: () => {},
  onCancel: () => {}
})

const showAlert = (title, message, type = 'info') => {
  modalConfig.isOpen = true
  modalConfig.type = type
  modalConfig.title = title
  modalConfig.message = message
  modalConfig.isConfirm = false
  modalConfig.onConfirm = () => { modalConfig.isOpen = false }
  modalConfig.onCancel = () => { modalConfig.isOpen = false }
}

const showConfirm = (title, message, onYes) => {
  modalConfig.isOpen = true
  modalConfig.type = 'confirm'
  modalConfig.title = title
  modalConfig.message = message
  modalConfig.isConfirm = true
  modalConfig.onConfirm = () => {
    modalConfig.isOpen = false
    onYes()
  }
  modalConfig.onCancel = () => { modalConfig.isOpen = false }
}

const activeModulesCount = computed(() => selectedModuleIds.value.length)

const formatNumber = (val) => {
  return Number(val || 0).toLocaleString('id-ID')
}

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return isNaN(d.getTime()) ? dateStr : d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

const fetchModules = async () => {
  loadingModules.value = true
  errorMessage.value = ''
  try {
    const res = await api.getModules()
    moduleList.value = res.data.data || res.data || []
    if (moduleList.value.length > 0 && selectedModuleIds.value.length === 0) {
      selectedModuleIds.value = moduleList.value.map(m => m.id || m._id)
    }
    await fetchPreview()
  } catch (err) {
    errorMessage.value = err.response?.data?.message || err.message || 'Gagal memuat modul'
    moduleList.value = []
  } finally {
    loadingModules.value = false
  }
}

const fetchPreview = async () => {
  try {
    const res = await api.previewInvoice({
      moduleIds: selectedModuleIds.value,
      billingCycle: form.billingCycle
    })
    previewData.value = res.data.data || res.data || null
  } catch (err) {
    previewData.value = null
  }
}

const onModuleOrCycleChange = () => {
  fetchPreview()
}

watch(() => form.billingCycle, () => {
  onModuleOrCycleChange()
})

const submitMitra = async () => {
  if (!/^\d{8}$/.test(form.npsn)) {
    errorMessage.value = 'NPSN harus berupa 8 digit angka.'
    return
  }
  showConfirm('Konfirmasi', `Simpan mitra sekolah ${form.name || 'Baru'}?`, async () => {
    isSubmitting.value = true
    errorMessage.value = ''
    try {
      const payload = {
        name: form.name,
        npsn: String(form.npsn),
        level: form.level,
        address: form.address,
        billingCycle: form.billingCycle,
        pic: {
          name: form.picName,
          email: form.picEmail,
          whatsapp: form.picPhone
        },
        moduleIds: selectedModuleIds.value
      }
      await api.createSchool(payload)
      showAlert('Sukses', 'Mitra sekolah berhasil disimpan!', 'success')
      // Kosongkan form
      form.name = ''
      form.npsn = ''
      form.level = 'SMA'
      form.billingCycle = 'yearly'
      form.picName = ''
      form.picEmail = ''
      form.picPhone = ''
      form.address = ''
      selectedModuleIds.value = []
      previewData.value = null
    } catch (err) {
      const resData = err.response?.data
      if (resData?.errors && Array.isArray(resData.errors)) {
        errorMessage.value = resData.errors.map(e => `${e.field || ''}: ${e.message}`).join(' | ')
      } else {
        errorMessage.value = resData?.message || err.message || 'Gagal menyimpan mitra sekolah'
      }
    } finally {
      isSubmitting.value = false
    }
  })
}

const downloadPdf = () => {
  showAlert('Informasi', 'Mengunduh dokumen invois PDF...', 'info')
}

onMounted(() => {
  fetchModules()
})
</script>

