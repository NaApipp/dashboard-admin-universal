<template>
  <AdminLayout page-title="Manajemen Admin">
    <div class="space-y-6">
      <div class="bg-surface rounded-xl border border-border p-4 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 class="font-headline text-title-lg text-text-primary">Daftar Akun Admin</h2>
          <p class="text-body-sm text-text-secondary">
            Kelola akun pengelola sistem SIMS berdasarkan peran akses.
          </p>
        </div>
        <button
          @click="openCreateModal"
          class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary/90 transition-colors shrink-0"
        >
          <UserPlus :size="16" />
          <span>Tambah Admin</span>
        </button>
      </div>

      <div
        v-if="feedback.message && !showModal"
        :class="[
          'px-4 py-3 rounded-xl text-xs font-medium flex items-center justify-between gap-3 border',
          feedback.type === 'error'
            ? 'bg-error-soft text-on-error-soft border-error/20'
            : 'bg-success-soft text-on-success-soft border-success/20'
        ]"
      >
        <span>{{ feedback.message }}</span>
        <button @click="feedback.message = ''" class="text-xs underline shrink-0">Tutup</button>
      </div>

      <div class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col sm:flex-row gap-3">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari nama, username, atau email..."
          class="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
        />
        <select
          v-model="filterRole"
          class="px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
        >
          <option value="">Semua Role</option>
          <option v-for="r in ROLE_OPTIONS" :key="r.value" :value="r.value">
            {{ r.label }}
          </option>
        </select>
      </div>

      <div class="bg-surface border border-border rounded-xl overflow-hidden shadow-sm">
        <div v-if="isLoading" class="px-4 py-8 text-center text-text-secondary text-sm">
          Memuat data admin...
        </div>
        <div v-else-if="filteredAdmins.length === 0" class="px-4 py-8 text-center text-text-secondary text-sm">
          Belum ada data admin yang sesuai.
        </div>
        <template v-else>
          <!-- Mobile Card List -->
          <div class="md:hidden divide-y divide-border">
            <div
              v-for="admin in filteredAdmins"
              :key="getAdminId(admin) || admin.username || admin.email"
              class="p-4 space-y-3"
            >
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <p class="font-bold text-text-primary truncate">
                    {{ getAdminName(admin) }}
                    <span
                      v-if="isSelf(admin)"
                      class="ml-1.5 px-1.5 py-0.5 text-[10px] rounded bg-primary-soft text-on-primary-soft font-semibold"
                    >
                      Anda
                    </span>
                  </p>
                  <p class="font-mono text-xs text-text-secondary truncate">@{{ admin.username || '-' }}</p>
                </div>
                <span
                  :class="[
                    'px-2.5 py-1 rounded-full text-xs font-semibold shrink-0',
                    roleBadgeClass(admin.role)
                  ]"
                >
                  {{ admin.role || '-' }}
                </span>
              </div>
              <div class="text-xs space-y-1 bg-surface-subtle p-2.5 rounded-lg border border-border">
                <p class="text-text-secondary break-all">{{ admin.email || '-' }}</p>
                <p class="font-mono text-text-secondary">{{ getAdminPhone(admin) }}</p>
              </div>
              <div class="flex items-center gap-2">
                <button
                  @click="openEditModal(admin)"
                  class="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg border border-border bg-surface-subtle text-text-primary text-xs font-medium hover:bg-border transition-colors"
                >
                  <Pencil :size="13" />
                  <span>Edit</span>
                </button>
                <button
                  :disabled="isSelf(admin)"
                  @click="handleDelete(admin)"
                  class="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg border border-error/30 bg-error-soft text-on-error-soft text-xs font-medium hover:bg-error hover:text-on-error transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Trash2 :size="13" />
                  <span>Hapus</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Desktop Table -->
          <div class="hidden md:block overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="border-b border-border bg-surface-subtle text-xs text-text-secondary uppercase tracking-wider">
                  <th class="px-4 py-3 font-semibold">Nama</th>
                  <th class="px-4 py-3 font-semibold">Username</th>
                  <th class="px-4 py-3 font-semibold">Email</th>
                  <th class="px-4 py-3 font-semibold">No. Telepon</th>
                  <th class="px-4 py-3 font-semibold">Role</th>
                  <th class="px-4 py-3 font-semibold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border text-sm">
                <tr
                  v-for="admin in filteredAdmins"
                  :key="getAdminId(admin) || admin.username || admin.email"
                  class="hover:bg-background/50 transition-colors"
                >
                  <td class="px-4 py-3 font-medium text-text-primary">
                    {{ getAdminName(admin) }}
                    <span
                      v-if="isSelf(admin)"
                      class="ml-1.5 px-1.5 py-0.5 text-[10px] rounded bg-primary-soft text-on-primary-soft font-semibold"
                    >
                      Anda
                    </span>
                  </td>
                  <td class="px-4 py-3 font-mono text-xs text-text-secondary">
                    @{{ admin.username || '-' }}
                  </td>
                  <td class="px-4 py-3 text-text-secondary">
                    {{ admin.email || '-' }}
                  </td>
                  <td class="px-4 py-3 font-mono text-xs text-text-secondary">
                    {{ getAdminPhone(admin) }}
                  </td>
                  <td class="px-4 py-3">
                    <span
                      :class="[
                        'px-2.5 py-1 rounded-full text-xs font-semibold',
                        roleBadgeClass(admin.role)
                      ]"
                    >
                      {{ admin.role || '-' }}
                    </span>
                  </td>
                  <td class="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                    <button
                      @click="openEditModal(admin)"
                      class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border text-xs font-medium hover:bg-surface-subtle transition-colors"
                    >
                      <Pencil :size="13" />
                      <span>Edit</span>
                    </button>
                    <button
                      :disabled="isSelf(admin)"
                      @click="handleDelete(admin)"
                      class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-error/30 text-error text-xs font-medium hover:bg-error-soft transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Trash2 :size="13" />
                      <span>Hapus</span>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>
      </div>
    </div>

    <div
      v-if="showModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-secondary/60 backdrop-blur-sm p-4 overflow-y-auto"
      @click.self="closeModal"
    >
      <div class="bg-surface border border-border rounded-xl w-full max-w-md shadow-xl my-auto max-h-[90vh] overflow-y-auto">
        <div class="px-5 py-4 border-b border-border flex items-center justify-between">
          <h3 class="font-bold text-text-primary">
            {{ isEditing ? 'Edit Akun Admin' : 'Tambah Admin Baru' }}
          </h3>
          <button @click="closeModal" class="text-text-secondary hover:text-text-primary">
            <X :size="18" />
          </button>
        </div>

        <form @submit.prevent="handleSubmit" class="p-5 space-y-4">
          <!-- Error API di dalam modal -->
          <div
            v-if="modalError"
            class="p-3 rounded-lg bg-error-soft border border-error/20 text-on-error-soft text-xs space-y-1"
          >
            <p class="font-semibold">{{ modalError }}</p>
            <ul v-if="fieldErrorsList.length" class="list-disc list-inside space-y-0.5">
              <li v-for="(err, idx) in fieldErrorsList" :key="idx">
                {{ err.field ? `${err.field}: ` : '' }}{{ err.message }}
              </li>
            </ul>
          </div>

          <div>
            <label class="block text-xs font-semibold text-text-secondary mb-1">Nama Lengkap</label>
            <input
              v-model="form.fullName"
              type="text"
              required
              placeholder="Contoh: Budi Santoso"
              class="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <p v-if="fieldErrors.fullName" class="mt-1 text-xs text-red-600">{{ fieldErrors.fullName }}</p>
          </div>

          <div>
            <label class="block text-xs font-semibold text-text-secondary mb-1">Username</label>
            <input
              v-model="form.username"
              type="text"
              required
              placeholder="Contoh: budi_staff"
              class="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <p v-if="fieldErrors.username" class="mt-1 text-xs text-red-600">{{ fieldErrors.username }}</p>
          </div>

          <div>
            <label class="block text-xs font-semibold text-text-secondary mb-1">Email</label>
            <input
              v-model="form.email"
              type="email"
              required
              placeholder="budi@sims.id"
              class="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <p v-if="fieldErrors.email" class="mt-1 text-xs text-red-600">{{ fieldErrors.email }}</p>
          </div>

          <div>
            <label class="block text-xs font-semibold text-text-secondary mb-1">Nomor Telepon</label>
            <input
              v-model="form.phoneNumber"
              type="tel"
              required
              placeholder="Contoh: 081234567890"
              class="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <p v-if="fieldErrors.phoneNumber" class="mt-1 text-xs text-red-600">{{ fieldErrors.phoneNumber }}</p>
          </div>

          <div>
            <label class="block text-xs font-semibold text-text-secondary mb-1">Role Akses</label>
            <select
              v-model="form.role"
              required
              class="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <option v-for="r in ROLE_OPTIONS" :key="r.value" :value="r.value">
                {{ r.label }}
              </option>
            </select>
            <p v-if="fieldErrors.role" class="mt-1 text-xs text-red-600">{{ fieldErrors.role }}</p>
          </div>

          <div>
            <label class="block text-xs font-semibold text-text-secondary mb-1">
              Password
              <span v-if="isEditing" class="font-normal text-text-muted">
                (kosongkan jika tidak ingin diubah)
              </span>
            </label>
            <input
              v-model="form.password"
              type="password"
              :required="!isEditing"
              placeholder="Minimal 6 karakter"
              class="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <p v-if="fieldErrors.password" class="mt-1 text-xs text-red-600">{{ fieldErrors.password }}</p>
          </div>

          <div class="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              @click="closeModal"
              class="px-4 py-2 rounded-md border border-border text-sm font-medium hover:bg-background"
            >
              Batal
            </button>
            <button
              type="submit"
              :disabled="isSubmitting"
              class="px-4 py-2 rounded-md bg-primary text-on-primary text-sm font-semibold hover:opacity-90 disabled:opacity-50"
            >
              {{ isSubmitting ? 'Menyimpan...' : isEditing ? 'Simpan Perubahan' : 'Buat Admin' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import AdminLayout from '../components/AdminLayout.vue'
import { useAuthStore } from '../stores/authStore'
import api from '../services/api'
import { UserPlus, Pencil, Trash2, X } from '@lucide/vue'

const ROLE_OPTIONS = [
  { value: 'super_admin', label: 'Super Admin (super_admin)' },
  { value: 'super_service', label: 'Super Service (super_service)' },
  { value: 'admin', label: 'Admin (admin)' },
  { value: 'staff', label: 'Staff (staff)' }
]

const authStore = useAuthStore()
const admins = ref([])
const isLoading = ref(false)
const isSubmitting = ref(false)
const searchQuery = ref('')
const filterRole = ref('')
const showModal = ref(false)
const isEditing = ref(false)
const editingId = ref(null)
const feedback = ref({ type: '', message: '' })
const modalError = ref('')
const fieldErrors = ref({})

const form = ref({
  fullName: '',
  username: '',
  email: '',
  phoneNumber: '',
  role: 'staff',
  password: ''
})

const fieldErrorsList = computed(() =>
  Object.entries(fieldErrors.value).map(([field, message]) => ({ field, message }))
)

function getAdminId(admin) {
  return admin?._id ?? admin?.id ?? null
}

function getAdminName(admin) {
  return admin?.fullName || admin?.fullname || admin?.name || admin?.nama || '-'
}

function getAdminPhone(admin) {
  return admin?.phoneNumber || admin?.phone_number || admin?.phone || admin?.no_hp || '-'
}

const filteredAdmins = computed(() => {
  return admins.value.filter((item) => {
    const q = searchQuery.value.trim().toLowerCase()
    const name = String(getAdminName(item)).toLowerCase()
    const username = String(item.username || '').toLowerCase()
    const email = String(item.email || '').toLowerCase()
    const phone = String(getAdminPhone(item)).toLowerCase()
    const role = String(item.role || '').toLowerCase()

    const matchQuery =
      !q ||
      name.includes(q) ||
      username.includes(q) ||
      email.includes(q) ||
      phone.includes(q)
    const matchRole = !filterRole.value || role === filterRole.value
    return matchQuery && matchRole
  })
})

function isSelf(admin) {
  const currentId = getAdminId(authStore.profile)
  const currentUsername = String(authStore.adminUsername || '').toLowerCase()
  const adminId = getAdminId(admin)
  const adminUsername = String(admin?.username || '').toLowerCase()

  return (
    (currentId && adminId && String(currentId) === String(adminId)) ||
    (currentUsername && adminUsername && currentUsername === adminUsername)
  )
}

function roleBadgeClass(role) {
  switch (String(role || '').toLowerCase()) {
    case 'super_admin':
      return 'bg-secondary text-on-secondary'
    case 'super_service':
      return 'bg-primary-soft text-on-primary-soft'
    case 'admin':
      return 'bg-accent-soft text-on-accent-soft'
    case 'staff':
    default:
      return 'bg-surface-subtle text-on-surface-subtle'
  }
}

function extractAdminList(responseData) {
  const root = responseData?.data ?? responseData
  const candidates = [
    root,
    root?.message,
    root?.items,
    root?.rows,
    root?.admins,
    root?.users,
    root?.vendor_admins
  ]
  return candidates.find((candidate) => Array.isArray(candidate)) || []
}

function resetModalErrors() {
  modalError.value = ''
  fieldErrors.value = {}
}

function applyApiValidationErrors(error) {
  const data = error?.response?.data || {}
  const errs = Array.isArray(data.errors) ? data.errors : []
  const mapped = {}

  for (const item of errs) {
    if (item?.field) {
      mapped[item.field] = item.message || 'Input tidak valid.'
    }
  }

  fieldErrors.value = mapped
  modalError.value =
    data.message_tittle ||
    data.message_title ||
    data.message ||
    (errs.length ? 'Validasi gagal, cek isian form.' : 'Gagal menyimpan data admin.')
}

async function fetchAdmins() {
  isLoading.value = true
  try {
    const res = await api.getVendorAdmins()
    admins.value = extractAdminList(res.data)
  } catch (error) {
    feedback.value = {
      type: 'error',
      message: error.response?.data?.message || 'Gagal memuat daftar admin.'
    }
  } finally {
    isLoading.value = false
  }
}

function openCreateModal() {
  resetModalErrors()
  isEditing.value = false
  editingId.value = null
  form.value = {
    fullName: '',
    username: '',
    email: '',
    phoneNumber: '',
    role: 'staff',
    password: ''
  }
  showModal.value = true
}

function openEditModal(admin) {
  resetModalErrors()
  isEditing.value = true
  editingId.value = getAdminId(admin)
  const currentName = getAdminName(admin)
  const currentPhone = getAdminPhone(admin)
  form.value = {
    fullName: currentName === '-' ? '' : currentName,
    username: admin.username || '',
    email: admin.email || '',
    phoneNumber: currentPhone === '-' ? '' : currentPhone,
    role: admin.role || 'staff',
    password: ''
  }
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  resetModalErrors()
}

async function handleSubmit() {
  isSubmitting.value = true
  resetModalErrors()
  feedback.value = { type: '', message: '' }

  try {
    const payload = {
      fullName: form.value.fullName.trim(),
      username: form.value.username.trim(),
      email: form.value.email.trim(),
      phoneNumber: form.value.phoneNumber.trim(),
      role: form.value.role
    }
    if (form.value.password) {
      payload.password = form.value.password
    }

    if (isEditing.value && editingId.value) {
      await api.updateVendorAdmin(editingId.value, payload)
      feedback.value = { type: 'success', message: 'Akun admin berhasil diperbarui.' }
    } else {
      await api.createVendorAdmin(payload)
      feedback.value = { type: 'success', message: 'Akun admin baru berhasil ditambahkan.' }
    }

    closeModal()
    await fetchAdmins()
  } catch (error) {
    applyApiValidationErrors(error)
  } finally {
    isSubmitting.value = false
  }
}

async function handleDelete(admin) {
  const adminId = getAdminId(admin)
  if (!adminId || isSelf(admin)) return

  const ok = window.confirm(`Hapus akun admin "${admin.username || admin.email}"?`)
  if (!ok) return

  try {
    await api.deleteVendorAdmin(adminId)
    feedback.value = { type: 'success', message: 'Akun admin berhasil dihapus.' }
    await fetchAdmins()
  } catch (error) {
    feedback.value = {
      type: 'error',
      message: error.response?.data?.message || 'Gagal menghapus akun admin.'
    }
  }
}

onMounted(() => {
  fetchAdmins()
})
</script>