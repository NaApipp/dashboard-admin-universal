<template>
  <div class="min-h-screen bg-background text-text-primary font-body antialiased flex flex-col justify-center p-3 sm:p-4 lg:p-6">
    <div v-if="showToast" class="fixed top-4 right-4 left-4 sm:left-auto sm:top-6 sm:right-6 z-50 flex items-center gap-3 bg-secondary text-on-secondary px-4 py-3 rounded-lg shadow-lg border border-border/20 sm:max-w-md">
      <div class="w-8 h-8 rounded-full bg-success-soft text-on-success-soft flex items-center justify-center shrink-0">
        <CheckCircle2 :size="16" />
      </div>
      <div class="flex-1 min-w-0">
        <p class="font-label text-label-md text-on-secondary">Autentikasi Berhasil</p>
        <p class="font-body text-body-sm text-border-strong">Mengarahkan ke Dasbor Admin Sistem...</p>
      </div>
    </div>

    <main class="w-full max-w-5xl mx-auto bg-surface rounded-2xl border border-border shadow-xl overflow-hidden">
      <header class="bg-surface-subtle border-b border-border px-4 py-3 flex items-center justify-between gap-2">
        <div class="flex items-center gap-3 min-w-0">
          <div class="flex items-center gap-2 shrink-0">
            <span class="w-3 h-3 rounded-full bg-macos-close inline-block"></span>
            <span class="w-3 h-3 rounded-full bg-macos-minimize inline-block"></span>
            <span class="w-3 h-3 rounded-full bg-macos-maximize inline-block"></span>
          </div>
          <div class="h-4 w-px bg-border-strong hidden sm:block"></div>
          <div class="flex items-center gap-2 min-w-0">
            <span class="font-label text-label-md text-text-primary">SIMS Admin Sistem</span>
            <span class="font-body text-body-sm text-on-surface-subtle hidden sm:inline truncate">— Akses Panel Kendali &amp; Landing Page</span>
          </div>
        </div>

        <router-link
          v-if="false"
          to="/dashboard"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface text-text-primary border border-border hover:bg-surface-subtle font-label text-label-sm transition-colors shrink-0"
        >
          <ArrowLeft :size="14" />
          <span>Ke Dasbor Langsung</span>
        </router-link>
      </header>

      <div class="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[600px]">
        <aside class="lg:col-span-5 bg-secondary text-on-secondary p-5 sm:p-6 lg:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border/15">
          <div class="flex flex-col gap-6">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl text-on-accent flex items-center justify-center shadow-sm shrink-0 overflow-hidden p-1">
                <img src="/sims-app-icon.png" alt="SIMS Icon" class="w-full h-full object-contain">
              </div>
              <div>
                <p class="font-headline text-title-md text-on-secondary leading-tight">SIMS System Console</p>
                <p class="font-body text-body-sm text-border-strong">Administrasi Sistem &amp; Landing Page</p>
              </div>
            </div>

            <div class="flex flex-col gap-2 pt-2">
              <h1 class="font-headline text-xl sm:text-2xl lg:text-3xl text-on-secondary leading-snug">
                Kelola permintaan konsultasi, sekolah terdaftar, dan konten landing page dari satu tempat.
              </h1>
            </div>

            <div class="flex flex-col gap-3 pt-4 border-t border-surface/10">
              <p class="font-label text-label-sm uppercase tracking-wider text-accent">Cakupan Kontrol</p>

              <div class="flex items-start gap-3">
                <div class="w-7 h-7 rounded-lg bg-surface/10 text-accent flex items-center justify-center shrink-0 mt-0.5">
                  <Inbox :size="16" />
                </div>
                <p class="font-body text-body-sm text-border-strong">Tindak lanjut permintaan konsultasi dan jadwal demo dari formulir landing page.</p>
              </div>

              <div class="flex items-start gap-3">
                <div class="w-7 h-7 rounded-lg bg-surface/10 text-accent flex items-center justify-center shrink-0 mt-0.5">
                  <Building2 :size="16" />
                </div>
                <p class="font-body text-body-sm text-border-strong">Pengelolaan sekolah aktif, masa uji coba, paket layanan, dan akun Superadmin.</p>
              </div>

              <div class="flex items-start gap-3">
                <div class="w-7 h-7 rounded-lg bg-surface/10 text-accent flex items-center justify-center shrink-0 mt-0.5">
                  <SlidersHorizontal :size="16" />
                </div>
                <p class="font-body text-body-sm text-border-strong">Pembaruan konten, FAQ landing page, serta pemantauan kesehatan server real-time.</p>
              </div>
            </div>
          </div>

          <div class="pt-6 mt-6 border-t border-surface/10 flex items-center justify-between font-body text-body-sm text-border-strong">
            <span class="font-mono text-xs">System v4.2.0</span>
            <span class="inline-flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-success inline-block"></span>
              Server Normal
            </span>
          </div>
        </aside>

        <section class="lg:col-span-7 bg-surface p-5 sm:p-6 lg:p-8 flex flex-col justify-center">
          <div class="max-w-md w-full mx-auto flex flex-col gap-6">
            <div class="flex flex-col gap-1">
              <h2 class="font-headline text-xl lg:text-2xl text-text-primary">Masuk sebagai Admin Sistem</h2>
              <p class="font-body text-body-sm text-text-secondary">
                Gunakan kredensial administrator internal SIMS untuk mengakses dasbor kendali sistem.
              </p>
            </div>

            <form @submit.prevent="handleLogin" class="flex flex-col gap-4">
              <div class="flex flex-col gap-1">
                <label for="admin-email" class="font-label text-label-md text-text-primary">
                  Username atau Email <span class="text-error" aria-hidden="true">*</span>
                </label>
                <div class="relative">
                  <Mail :size="16" class="text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-email"
                    v-model="email"
                    type="text"
                    required
                    placeholder="Username atau nama@sims.id"
                    class="w-full pl-10 pr-4 py-2.5 rounded-md bg-background text-text-primary border border-border font-body text-body-md placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none"
                  />
                </div>
                <span v-if="emailError" class="font-body text-label-sm text-error">{{ emailError }}</span>
              </div>

              <div class="flex flex-col gap-1">
                <div class="flex items-center justify-between gap-2">
                  <label for="admin-password" class="font-label text-label-md text-text-primary">
                    Kata Sandi <span class="text-error" aria-hidden="true">*</span>
                  </label>
                  <button
                    type="button"
                    @click="showForgotPasswordModal = true"
                    class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                  >
                    Lupa kata sandi?
                  </button>
                </div>
                <div class="relative">
                  <Lock :size="16" class="text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-password"
                    v-model="password"
                    :type="showPassword ? 'text' : 'password'"
                    required
                    placeholder="Masukkan kata sandi"
                    class="w-full pl-10 pr-10 py-2.5 rounded-md bg-background text-text-primary border border-border font-body text-body-md placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none"
                  />
                  <button type="button" @click="showPassword = !showPassword" aria-label="Tampilkan atau sembunyikan kata sandi" class="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary cursor-pointer">
                    <Eye :size="16" />
                  </button>
                </div>
                <span v-if="passwordError" class="font-body text-label-sm text-error">{{ passwordError }}</span>
              </div>

              <div v-if="loginError" class="p-3 rounded-lg bg-error-soft border border-error/20 text-on-error-soft text-body-sm flex flex-col gap-1.5">
                <span>{{ loginError }}</span>
                <button
                  type="button"
                  @click="showForgotPasswordModal = true"
                  class="text-left font-label text-label-sm underline hover:opacity-80 w-fit cursor-pointer"
                >
                  Lihat info bantuan admin
                </button>
              </div>

              <div class="flex items-center justify-between gap-2 pt-1">
                <label class="inline-flex items-center gap-2 cursor-pointer select-none">
                  <input type="checkbox" v-model="rememberMe" class="rounded border-border text-primary focus:ring-primary">
                  <span class="font-body text-body-sm text-text-secondary">Pertahankan sesi di perangkat ini</span>
                </label>
              </div>

              <button
                type="submit"
                :disabled="isLoading"
                class="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary text-on-primary shadow-sm hover:opacity-95 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all cursor-pointer disabled:opacity-50"
              >
                <span v-if="isLoading" class="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></span>
                <LogIn v-else :size="16" />
                <span class="font-label text-label-lg">{{ isLoading ? 'Memproses...' : 'Masuk ke Dasbor Admin Sistem' }}</span>
              </button>
            </form>

            <div v-if="false" class="pt-4 border-t border-border flex items-center justify-between gap-2 text-body-sm text-text-secondary">
              <span>Bukan administrator sistem?</span>
              <router-link to="/login" class="font-label text-label-sm text-primary hover:underline">
                Masuk sebagai Pengguna Sekolah
              </router-link>
            </div>
          </div>
        </section>
      </div>
    </main>

    <!-- Popup Lupa Kata Sandi -->
    <div
      v-if="showForgotPasswordModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      @click.self="showForgotPasswordModal = false"
    >
      <div class="bg-surface border border-border rounded-xl w-full max-w-sm shadow-xl p-6 space-y-4">
        <div class="space-y-1.5">
          <h3 class="font-headline text-base font-bold text-text-primary">Lupa Kata Sandi?</h3>
          <p class="font-body text-body-sm text-text-secondary leading-relaxed">
            Untuk reset kata sandi akun administrator, silakan hubungi
            <span class="font-semibold text-text-primary">Super Admin</span> atau tim admin sistem SIMS.
          </p>
        </div>
        <div class="flex justify-end pt-1">
          <button
            type="button"
            @click="showForgotPasswordModal = false"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm hover:opacity-90 transition-opacity cursor-pointer"
          >
            Mengerti
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import {
  Terminal, Inbox, Building2, SlidersHorizontal,
  Mail, Lock, Eye, LogIn, CheckCircle2, ArrowLeft
} from '@lucide/vue'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const rememberMe = ref(true)
const showPassword = ref(false)
const showForgotPasswordModal = ref(false)

const emailError = ref('')
const passwordError = ref('')
const loginError = ref('')
const showToast = ref(false)
const isLoading = ref(false)

const handleLogin = async () => {
  let valid = true
  emailError.value = ''
  passwordError.value = ''
  loginError.value = ''

  if (!email.value.trim()) {
    emailError.value = 'Username atau Email wajib diisi.'
    valid = false
  }

  if (!password.value.trim()) {
    passwordError.value = 'Kata sandi wajib diisi.'
    valid = false
  }

  if (!valid) return

  isLoading.value = true
  const result = await authStore.login({
    username: email.value,
    password: password.value
  })
  isLoading.value = false

  if (result.success) {
    showToast.value = true
    setTimeout(() => {
      router.replace('/dashboard')
    }, 800)
  } else {
    loginError.value = 'Username atau kata sandi salah. Jika lupa kata sandi, silakan hubungi admin.'
  }
}
</script>