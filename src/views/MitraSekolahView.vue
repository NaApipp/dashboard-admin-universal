<template>
  <AdminLayout pageTitle="Mitra Sekolah">
    <div class="space-y-6">
      <div class="bg-surface rounded-xl border border-border p-4 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 class="font-headline text-title-lg text-text-primary">Daftar Mitra Sekolah Terdaftar</h3>
          <p class="text-body-sm text-text-secondary">Kelola data sekolah dan status langganan modul SIMS.</p>
        </div>
        <router-link to="/tambah-mitra-fitur" class="px-4 py-2 bg-primary text-on-primary rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 shrink-0">
          <span>Tambah Mitra Baru</span>
        </router-link>
      </div>

      <!-- Stats Summary -->
      <div v-if="stats" class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div class="bg-surface rounded-xl border border-border p-4 shadow-sm">
          <p class="text-xs text-text-secondary">Total Sekolah</p>
          <p class="text-xl font-bold font-mono text-text-primary">{{ stats.totalSchools || stats.total || 0 }}</p>
        </div>
        <div class="bg-surface rounded-xl border border-border p-4 shadow-sm">
          <p class="text-xs text-text-secondary">Aktif</p>
          <p class="text-xl font-bold font-mono text-success">{{ stats.activeCount || stats.active || 0 }}</p>
        </div>
        <div class="bg-surface rounded-xl border border-border p-4 shadow-sm">
          <p class="text-xs text-text-secondary">Modul Terpasang Rata-rata</p>
          <p class="text-xl font-bold font-mono text-primary">{{ stats.avgModules || 0 }}</p>
        </div>
      </div>

      <!-- Error Banner -->
      <div v-if="errorMessage" class="p-4 rounded-xl bg-error-soft border border-error/20 text-on-error-soft text-sm flex items-center justify-between gap-3">
        <span>{{ errorMessage }}</span>
        <button @click="errorMessage = ''" class="font-bold shrink-0">&times;</button>
      </div>

      <div class="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
        <div v-if="loading" class="p-8 text-center text-text-secondary text-sm">Memuat data mitra sekolah...</div>
        <div v-else-if="mitraList.length === 0" class="p-8 text-center text-text-secondary text-sm">Tidak ada data mitra sekolah.</div>
        <template v-else>
          <!-- Mobile Card List -->
          <div class="md:hidden divide-y divide-border">
            <div v-for="mitra in mitraList" :key="mitra.id || mitra._id" class="p-4 space-y-3">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <p class="font-bold text-text-primary truncate">{{ mitra.name }}</p>
                  <p class="text-xs text-text-secondary truncate">{{ mitra.address || mitra.kota || '-' }}</p>
                </div>
                <span class="px-2.5 py-1 rounded-full text-xs font-medium bg-success-soft text-on-success-soft shrink-0">
                  {{ formatStatus(mitra.status) }}
                </span>
              </div>
              <div class="flex items-center gap-2 text-xs">
                <span class="font-mono text-text-primary">{{ mitra.npsn }}</span>
                <span class="px-2 py-0.5 rounded bg-surface-subtle text-text-secondary">{{ mitra.level || mitra.jenjang || '-' }}</span>
              </div>
              <div class="text-xs leading-relaxed bg-surface-subtle p-2.5 rounded-lg border border-border">
                <template v-for="contact in [getPicContact(mitra)]" :key="contact.email || contact.whatsapp || contact.name">
                  <p v-if="contact.name" class="font-medium text-text-primary">{{ contact.name }}</p>
                  <p v-if="contact.email" class="text-text-secondary break-all">{{ contact.email }}</p>
                  <p v-if="contact.whatsapp" class="font-mono text-text-secondary">{{ contact.whatsapp }}</p>
                  <span v-if="!contact.name && !contact.email && !contact.whatsapp" class="text-text-secondary">-</span>
                </template>
              </div>
              <button @click="openDetail(mitra)" class="w-full px-3 py-2 bg-surface-subtle text-text-primary rounded-lg text-xs font-medium hover:bg-border transition-colors">
                Kelola Detail
              </button>
            </div>
          </div>

          <!-- Desktop Table -->
          <div class="hidden md:block overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-surface-subtle border-b border-border text-xs font-semibold text-text-secondary uppercase">
                  <th class="p-4">Nama Sekolah</th>
                  <th class="p-4">NPSN &amp; Jenjang</th>
                  <th class="p-4">Kontak PIC</th>
                  <th class="p-4">Status</th>
                  <th class="p-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border text-sm">
                <tr v-for="mitra in mitraList" :key="mitra.id || mitra._id" class="hover:bg-background/50 transition-colors">
                  <td class="p-4">
                    <p class="font-bold text-text-primary">{{ mitra.name }}</p>
                    <p class="text-xs text-text-secondary">{{ mitra.address || mitra.kota || '-' }}</p>
                  </td>
                  <td class="p-4">
                    <p class="font-mono text-xs text-text-primary">{{ mitra.npsn }}</p>
                    <span class="px-2 py-0.5 rounded bg-surface-subtle text-xs text-text-secondary">{{ mitra.level || mitra.jenjang || '-' }}</span>
                  </td>
                  <td class="p-4 text-xs leading-relaxed">
                    <template v-for="contact in [getPicContact(mitra)]" :key="contact.email || contact.whatsapp || contact.name">
                      <p v-if="contact.name" class="font-medium text-text-primary">{{ contact.name }}</p>
                      <p v-if="contact.email" class="text-text-secondary">{{ contact.email }}</p>
                      <p v-if="contact.whatsapp" class="font-mono text-text-secondary">{{ contact.whatsapp }}</p>
                      <span v-if="!contact.name && !contact.email && !contact.whatsapp" class="text-text-secondary">-</span>
                    </template>
                  </td>
                  <td class="p-4">
                    <span class="px-2.5 py-1 rounded-full text-xs font-medium bg-success-soft text-on-success-soft">
                      {{ formatStatus(mitra.status) }}
                    </span>
                  </td>
                  <td class="p-4 text-right whitespace-nowrap">
                    <button @click="openDetail(mitra)" class="px-3 py-1.5 bg-surface-subtle text-text-primary rounded-lg text-xs font-medium hover:bg-border transition-colors">
                      Kelola Detail
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>
      </div>

      <!-- Detail & Modules Modal -->
      <div v-if="selectedMitra" class="fixed inset-0 z-50 bg-secondary/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" @click.self="selectedMitra = null">
        <div class="bg-surface rounded-xl border border-border p-5 sm:p-6 max-w-lg w-full space-y-4 shadow-xl my-auto max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between pb-2 border-b border-border">
            <h3 class="font-headline text-title-md text-text-primary">Kelola Mitra: {{ selectedMitra.name }}</h3>
            <button @click="selectedMitra = null" class="text-text-secondary hover:text-text-primary text-lg font-bold">&times;</button>
          </div>

          <div class="space-y-4 text-sm">
            <div class="bg-surface-subtle p-3 rounded-lg border border-border space-y-1 text-xs">
              <p><strong>NPSN:</strong> {{ selectedMitra.npsn }}</p>
              <p><strong>Jenjang:</strong> {{ selectedMitra.level || '-' }}</p>
              <p>
                <strong>PIC:</strong>
                {{ getPicContact(selectedMitra).name || '-' }}
                <span v-if="getPicContact(selectedMitra).whatsapp">({{ getPicContact(selectedMitra).whatsapp }})</span>
                <span v-if="getPicContact(selectedMitra).email">· {{ getPicContact(selectedMitra).email }}</span>
              </p>
            </div>

            <div>
              <label class="block font-label text-text-primary mb-2">Atur Modul Aktif</label>
              <div class="max-h-48 overflow-y-auto space-y-2 border border-border p-3 rounded-lg bg-surface-subtle">
                <label v-for="mod in allModules" :key="mod.id || mod._id" class="flex items-center gap-2">
                  <input type="checkbox" :value="mod.id || mod._id" v-model="editingModuleIds" class="rounded text-primary" />
                  <span class="text-xs">{{ mod.name }} (Rp {{ Number(mod.price || 0).toLocaleString('id-ID') }})</span>
                </label>
              </div>
            </div>
          </div>

          <div class="flex justify-end gap-3 pt-2 border-t border-border">
            <button @click="selectedMitra = null" class="px-4 py-2 bg-surface-subtle text-text-primary rounded-xl text-sm font-label hover:bg-border">Batal</button>
            <button @click="saveModules" :disabled="isUpdating" class="px-4 py-2 bg-primary text-white rounded-xl text-sm font-label hover:bg-primary/90 disabled:opacity-50">
              {{ isUpdating ? 'Menyimpan...' : 'Simpan Perubahan Modul' }}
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

const mitraList = ref([])
const stats = ref(null)
const loading = ref(false)
const errorMessage = ref('')

const selectedMitra = ref(null)
const allModules = ref([])
const editingModuleIds = ref([])
const isUpdating = ref(false)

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

const parseJsonObject = (raw) => {
  if (!raw) return null
  if (typeof raw === 'object') return raw
  if (typeof raw !== 'string') return null

  const trimmed = raw.trim()
  if (!trimmed.startsWith('{')) return null
  try {
    return JSON.parse(trimmed)
  } catch {
    return null
  }
}

const getPicContact = (mitra) => {
  if (!mitra) return { name: '', email: '', whatsapp: '' }

  const candidateFields = [
    mitra.picContact,
    mitra.contact,
    mitra.pic,
    mitra.kontak,
    mitra.picEmail
  ]

  let parsed = {}
  for (const field of candidateFields) {
    const obj = parseJsonObject(field)
    if (obj) {
      parsed = { ...parsed, ...obj }
      break
    }
  }

  const name =
    parsed.name ||
    parsed.picName ||
    (typeof mitra.picName === 'string' && !parseJsonObject(mitra.picName) ? mitra.picName : '') ||
    (typeof mitra.pic === 'string' && !parseJsonObject(mitra.pic) ? mitra.pic : '')

  const email =
    parsed.email ||
    parsed.picEmail ||
    (typeof mitra.picEmail === 'string' && !parseJsonObject(mitra.picEmail) ? mitra.picEmail : '')

  const whatsapp =
    parsed.whatsapp ||
    parsed.phone ||
    parsed.picPhone ||
    mitra.picPhone ||
    mitra.whatsapp ||
    ''

  return { name, email, whatsapp }
}

const formatStatus = (status) => {
  if (!status) return 'Aktif'
  const normalized = String(status).toLowerCase()
  if (normalized === 'paid' || normalized === 'active') return 'Aktif'
  return status
}

const fetchData = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const [schoolsRes, statsRes] = await Promise.all([
      api.getSchools(),
      api.getSchoolsStats?.() || api.client?.get?.('/api/schools/stats') || { data: null }
    ])
    mitraList.value = schoolsRes.data.data || schoolsRes.data || []
    stats.value = statsRes.data?.data || statsRes.data || null
  } catch (err) {
    errorMessage.value = err.response?.data?.message || err.message || 'Gagal memuat data mitra sekolah'
  } finally {
    loading.value = false
  }
}

const openDetail = async (mitra) => {
  selectedMitra.value = mitra
  editingModuleIds.value = (mitra.modules || mitra.moduleIds || []).map(m => m.id || m._id || m)
  try {
    const modRes = await api.getModules()
    allModules.value = modRes.data.data || modRes.data || []
  } catch (err) {
    allModules.value = []
  }
}

const saveModules = async () => {
  showConfirm('Konfirmasi', `Simpan perubahan modul untuk ${selectedMitra.value.name}?`, async () => {
    isUpdating.value = true
    try {
      const id = selectedMitra.value.id || selectedMitra.value._id
      await api.updateSchoolModules(id, editingModuleIds.value)
      showAlert('Sukses', 'Modul sekolah berhasil diperbarui!', 'success')
      selectedMitra.value = null
      await fetchData()
    } catch (err) {
      showAlert('Error', err.response?.data?.message || err.message || 'Gagal memperbarui modul', 'error')
    } finally {
      isUpdating.value = false
    }
  })
}

onMounted(() => {
  fetchData()
})
</script>
