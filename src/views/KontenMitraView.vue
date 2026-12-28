<template>
  <AdminLayout pageTitle="Konten & Mitra Landing Page">
    <div class="space-y-6">
      <div class="bg-surface rounded-xl border border-border p-4 sm:p-6 shadow-sm">
        <h3 class="font-headline text-title-lg text-text-primary mb-1">Pengaturan Konten Publik Landing Page</h3>
        <p class="text-body-sm text-text-secondary mb-6">Kelola banner utama, testimoni sekolah, dan logo mitra yang tampil di website utama.</p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div class="p-4 sm:p-5 rounded-xl border border-border bg-surface-subtle space-y-3">
            <h4 class="font-headline text-title-md text-text-primary">Banner Utama Hero</h4>
            <p class="text-xs text-text-secondary">Ubah judul utama dan sub-teks headline yang dilihat pengunjung publik.</p>
            <input type="text" value="Solusi Terpadu Manajemen Sekolah Modern" class="w-full px-3 py-2 rounded-lg border border-border bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            <button class="px-4 py-2 bg-primary text-on-primary text-xs font-medium rounded-lg hover:bg-primary/90 transition-colors">Simpan Perubahan Banner</button>
          </div>

          <div class="p-4 sm:p-5 rounded-xl border border-border bg-surface-subtle space-y-3">
            <h4 class="font-headline text-title-md text-text-primary">Logo Mitra Sekolah Unggulan</h4>
            <p class="text-xs text-text-secondary">Kelola galeri logo sekolah mitra yang tampil di bagian carousel bawah.</p>
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-3 py-1 bg-surface rounded border border-border text-xs font-mono">sman1jkt.png</span>
              <span class="px-3 py-1 bg-surface rounded border border-border text-xs font-mono">smktelkom.png</span>
            </div>
            <button class="px-4 py-2 bg-primary text-on-primary text-xs font-medium rounded-lg hover:bg-primary/90 transition-colors">Unggah Logo Baru</button>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import AdminLayout from '../components/AdminLayout.vue'
</script>
