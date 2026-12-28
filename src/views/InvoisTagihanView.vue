<template>
  <AdminLayout pageTitle="Invois & Tagihan">
    <div class="space-y-6">
      <div class="bg-surface rounded-xl border border-border p-4 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 class="font-headline text-title-lg text-text-primary">Manajemen Invois &amp; Tagihan Mitra</h3>
          <p class="text-body-sm text-text-secondary">Pantau status pembayaran bulanan dan tahunan seluruh sekolah mitra.</p>
        </div>
        <button @click="openModal" class="px-4 py-2 bg-primary text-on-primary rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors shrink-0">
          Buat Invois Baru
        </button>
      </div>

      <!-- Stats Summary -->
      <div v-if="stats" class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div class="bg-surface rounded-xl border border-border p-4 shadow-sm">
          <p class="text-xs text-text-secondary">Total Invois</p>
          <p class="text-xl font-bold font-mono text-text-primary">{{ stats.totalInvoices ?? stats.total ?? stats.count ?? 0 }}</p>
        </div>
        <div class="bg-surface rounded-xl border border-border p-4 shadow-sm">
          <p class="text-xs text-text-secondary">Lunas</p>
          <p class="text-xl font-bold font-mono text-success">{{ stats.paidCount ?? stats.paid ?? stats.lunas ?? 0 }}</p>
        </div>
        <div class="bg-surface rounded-xl border border-border p-4 shadow-sm">
          <p class="text-xs text-text-secondary">Belum Lunas / Pending</p>
          <p class="text-xl font-bold font-mono text-warning">{{ stats.unpaidCount ?? stats.unpaid ?? stats.pending ?? 0 }}</p>
        </div>
      </div>

      <!-- Error Banner -->
      <div v-if="errorMessage" class="p-4 rounded-xl bg-error-soft border border-error/20 text-on-error-soft text-sm flex items-center justify-between gap-3">
        <span>{{ errorMessage }}</span>
        <button @click="errorMessage = ''" class="font-bold shrink-0">&times;</button>
      </div>

      <div class="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
        <div v-if="loading" class="p-8 text-center text-text-secondary text-sm">Memuat data invois...</div>
        <div v-else-if="invoisList.length === 0" class="p-8 text-center text-text-secondary text-sm">Tidak ada data invois.</div>
        <template v-else>
          <!-- Mobile Card List -->
          <div class="md:hidden divide-y divide-border">
            <div v-for="inv in invoisList" :key="inv.id || inv._id" class="p-4 space-y-3">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <p class="font-mono font-bold text-primary text-sm truncate">{{ inv.invoiceNumber || inv.number || inv.nomor || inv.id || '-' }}</p>
                  <p class="font-medium text-text-primary text-sm truncate">{{ inv.schoolName || inv.sekolah || inv.school?.name || '-' }}</p>
                </div>
                <span
                  :class="isPaidInvoice(inv) ? 'bg-success-soft text-on-success-soft' : 'bg-warning-soft text-on-warning-soft'"
                  class="px-2.5 py-1 rounded-full text-xs font-medium shrink-0"
                >
                  {{ formatStatusLabel(inv) }}
                </span>
              </div>
              <div class="flex items-center justify-between text-xs bg-surface-subtle p-2.5 rounded-lg border border-border">
                <span class="font-mono font-semibold text-text-primary">Rp {{ formatNumber(inv.total || inv.amount || inv.nominal || 0) }}</span>
                <span class="text-text-secondary font-mono">Jatuh tempo: {{ formatDate(inv.dueDate || inv.jatuhTempo) }}</span>
              </div>
              <div class="flex flex-col sm:flex-row gap-2">
                <button
                  v-if="!isPaidInvoice(inv)"
                  @click="markAsPaid(inv)"
                  :disabled="payingId === (inv.id || inv._id)"
                  class="flex-1 px-3 py-2 bg-success-soft text-on-success-soft rounded-lg text-xs font-medium hover:bg-success hover:text-on-success transition-colors disabled:opacity-50"
                >
                  {{ payingId === (inv.id || inv._id) ? 'Memproses...' : 'Tandai Lunas' }}
                </button>
                <button
                  @click="printInvois(inv)"
                  class="flex-1 px-3 py-2 bg-surface-subtle text-text-primary rounded-lg text-xs font-medium hover:bg-border transition-colors"
                >
                  Unduh PDF
                </button>
              </div>
            </div>
          </div>

          <!-- Desktop Table -->
          <div class="hidden md:block overflow-x-auto">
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
                <tr v-for="inv in invoisList" :key="inv.id || inv._id" class="hover:bg-background/50 transition-colors">
                  <td class="p-4 font-mono font-bold text-primary whitespace-nowrap">{{ inv.invoiceNumber || inv.number || inv.nomor || inv.id || '-' }}</td>
                  <td class="p-4 font-medium text-text-primary">{{ inv.schoolName || inv.sekolah || inv.school?.name || '-' }}</td>
                  <td class="p-4 font-mono text-text-primary whitespace-nowrap">Rp {{ formatNumber(inv.total || inv.amount || inv.nominal || 0) }}</td>
                  <td class="p-4 text-text-secondary font-mono text-xs whitespace-nowrap">{{ formatDate(inv.dueDate || inv.jatuhTempo) }}</td>
                  <td class="p-4 whitespace-nowrap">
                    <span
                      :class="isPaidInvoice(inv) ? 'bg-success-soft text-on-success-soft' : 'bg-warning-soft text-on-warning-soft'"
                      class="px-2.5 py-1 rounded-full text-xs font-medium"
                    >
                      {{ formatStatusLabel(inv) }}
                    </span>
                  </td>
                  <td class="p-4 text-right space-x-2 whitespace-nowrap">
                    <button
                      v-if="!isPaidInvoice(inv)"
                      @click="markAsPaid(inv)"
                      :disabled="payingId === (inv.id || inv._id)"
                      class="px-3 py-1.5 bg-success-soft text-on-success-soft rounded-lg text-xs font-medium hover:bg-success hover:text-on-success transition-colors disabled:opacity-50"
                    >
                      {{ payingId === (inv.id || inv._id) ? 'Memproses...' : 'Tandai Lunas' }}
                    </button>
                    <button
                      @click="printInvois(inv)"
                      class="px-3 py-1.5 bg-surface-subtle text-text-primary rounded-lg text-xs font-medium hover:bg-border transition-colors"
                    >
                      Unduh PDF
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>
      </div>

      <!-- Modal Buat Invois Baru -->
      <div v-if="showModal" class="fixed inset-0 z-50 bg-secondary/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" @click.self="showModal = false">
        <div class="bg-surface rounded-xl border border-border p-5 sm:p-6 max-w-lg w-full space-y-4 shadow-xl my-auto max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between pb-2 border-b border-border">
            <h3 class="font-headline text-title-md text-text-primary">Buat Invois Baru</h3>
            <button @click="showModal = false" class="text-text-secondary hover:text-text-primary text-lg font-bold">&times;</button>
          </div>

          <div class="space-y-4 text-sm">
            <div>
              <label class="block font-label text-text-primary mb-1">Pilih Sekolah Mitra</label>
              <select v-model="form.schoolId" class="w-full px-3 py-2 rounded-lg border border-border bg-background">
                <option value="" disabled>-- Pilih Sekolah --</option>
                <option v-for="sch in schoolsList" :key="sch.id || sch._id" :value="sch.id || sch._id">
                  {{ sch.name }} ({{ sch.npsn }})
                </option>
              </select>
            </div>

            <div>
              <label class="block font-label text-text-primary mb-1">Siklus Tagihan</label>
              <select v-model="form.billingCycle" @change="fetchPreview" class="w-full px-3 py-2 rounded-lg border border-border bg-background">
                <option value="yearly">Tahunan</option>
                <option value="monthly">Bulanan</option>
              </select>
            </div>

            <div>
              <label class="block font-label text-text-primary mb-2">Pilih Modul</label>
              <div class="max-h-40 overflow-y-auto space-y-2 border border-border p-3 rounded-lg bg-surface-subtle">
                <label v-for="mod in modulesList" :key="mod.id || mod._id" class="flex items-center gap-2">
                  <input type="checkbox" :value="mod.id || mod._id" v-model="form.moduleIds" @change="fetchPreview" class="rounded text-primary" />
                  <span class="text-xs">{{ mod.name }} (Rp {{ formatNumber(mod.price || 0) }})</span>
                </label>
              </div>
            </div>

            <!-- Preview box -->
            <div v-if="previewResult" class="p-3 bg-surface-subtle rounded-lg border border-border space-y-1 text-xs font-mono">
              <p class="font-bold text-text-primary">Pratinjau Total:</p>
              <p>Subtotal: Rp {{ formatNumber(previewResult.subtotal || 0) }}</p>
              <p>Pajak/PPN: Rp {{ formatNumber(previewResult.tax || previewResult.ppn || 0) }}</p>
              <p class="text-primary font-bold">Total: Rp {{ formatNumber(previewResult.total || 0) }}</p>
            </div>
          </div>

          <div class="flex justify-end gap-3 pt-2 border-t border-border">
            <button @click="showModal = false" class="px-4 py-2 bg-surface-subtle text-text-primary rounded-lg text-sm font-medium hover:bg-border">Batal</button>
            <button @click="createInvoice" :disabled="isSubmitting" class="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 disabled:opacity-50">
              {{ isSubmitting ? 'Menyimpan...' : 'Simpan Invois' }}
            </button>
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
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import AdminLayout from '../components/AdminLayout.vue'
import AppModal from '../components/AppModal.vue'
import api from '../services/api'

const invoisList = ref([])
const stats = ref(null)
const schoolsList = ref([])
const modulesList = ref([])
const loading = ref(false)
const errorMessage = ref('')
const showModal = ref(false)
const isSubmitting = ref(false)
const payingId = ref(null)
const previewResult = ref(null)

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

const form = reactive({
  schoolId: '',
  billingCycle: 'yearly',
  moduleIds: []
})

const isPaidInvoice = (inv) => {
  const rawStatus = String(
    inv?.status ?? inv?.paymentStatus ?? inv?.payment_status ?? ''
  ).toLowerCase()

  return (
    inv?.isPaid === true ||
    inv?.paid === true ||
    ['paid', 'lunas', 'settled', 'completed'].includes(rawStatus)
  )
}

const formatStatusLabel = (inv) => {
  if (isPaidInvoice(inv)) return 'Lunas'
  const rawStatus = String(inv?.status || '').toLowerCase()
  if (rawStatus === 'unpaid') return 'Belum Lunas'
  return inv?.status || 'Pending'
}

const formatNumber = (val) => {
  return Number(val || 0).toLocaleString('id-ID')
}

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  const d = new Date(dateStr)
  return isNaN(d.getTime()) ? dateStr : d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

const fetchData = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const [invRes, statsRes] = await Promise.all([
      api.getInvoices(),
      api.getInvoicesStats()
    ])
    invoisList.value = invRes.data.data || invRes.data || []
    stats.value = statsRes.data.data || statsRes.data || null
  } catch (err) {
    errorMessage.value = err.response?.data?.message || err.message || 'Gagal memuat data invois'
  } finally {
    loading.value = false
  }
}

const openModal = async () => {
  showModal.value = true
  form.schoolId = ''
  form.billingCycle = 'yearly'
  form.moduleIds = []
  previewResult.value = null
  try {
    const [schRes, modRes] = await Promise.all([
      api.getSchools(),
      api.getModules()
    ])
    schoolsList.value = schRes.data.data || schRes.data || []
    modulesList.value = modRes.data.data || modRes.data || []
    if (modulesList.value.length > 0) {
      form.moduleIds = modulesList.value.map(m => m.id || m._id)
    }
    await fetchPreview()
  } catch (err) {
    errorMessage.value = err.response?.data?.message || err.message || 'Gagal memuat referensi form'
  }
}

const fetchPreview = async () => {
  if (form.moduleIds.length === 0) {
    previewResult.value = null
    return
  }
  try {
    const res = await api.previewInvoice({
      billingCycle: form.billingCycle,
      moduleIds: form.moduleIds
    })
    previewResult.value = res.data.data || res.data || null
  } catch (err) {
    previewResult.value = null
  }
}

const createInvoice = async () => {
  if (!form.schoolId) {
    showAlert('Perhatian', 'Pilih sekolah terlebih dahulu', 'error')
    return
  }
  showConfirm('Konfirmasi', 'Simpan dan terbitkan invois ini?', async () => {
    isSubmitting.value = true
    errorMessage.value = ''
    try {
      await api.createInvoice({
        schoolId: form.schoolId,
        billingCycle: form.billingCycle,
        moduleIds: form.moduleIds
      })
      showAlert('Sukses', 'Invois berhasil diterbitkan!', 'success')
      showModal.value = false
      await fetchData()
    } catch (err) {
      errorMessage.value = err.response?.data?.message || err.message || 'Gagal menerbitkan invois'
    } finally {
      isSubmitting.value = false
    }
  })
}

const markAsPaid = async (inv) => {
  if (isPaidInvoice(inv)) return

  const schoolName = inv.schoolName || inv.sekolah || inv.school?.name || 'Sekolah'
  const totalAmount = inv.total || inv.amount || inv.nominal || 0
  const confirmMsg = `Sekolah: ${schoolName}\nNominal: Rp ${formatNumber(totalAmount)}\n\nTindakan ini **TIDAK DAPAT** dibatalkan. Lanjutkan?`

  showConfirm('Konfirmasi Pelunasan', confirmMsg, async () => {
    const id = inv.id || inv._id
    payingId.value = id
    errorMessage.value = ''

    try {
      const paymentPayload = {
        amount: Number(totalAmount),
        paidAt: new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Jakarta' }),
        method: 'bank_transfer',
        note: 'Pelunasan manual oleh admin sistem'
      }
      await api.addInvoicePayment(id, paymentPayload)
      showAlert('Sukses', 'Invois berhasil ditandai lunas!', 'success')
      await fetchData()
    } catch (err) {
      const resData = err.response?.data
      errorMessage.value = resData?.message || err.message || 'Gagal menandai invois sebagai lunas'
    } finally {
      payingId.value = null
    }
  })
}

const printInvois = async (inv) => {
  const id = inv.id || inv._id
  try {
    const res = await api.downloadInvoicePdf(id)
    const blob = new Blob([res.data], { type: 'application/pdf' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `${inv.invoiceNumber || inv.number || 'invois'}.pdf`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
  } catch (err) {
    showAlert('Error', 'Gagal mengunduh PDF invois', 'error')
  }
}

onMounted(() => {
  fetchData()
})
</script>