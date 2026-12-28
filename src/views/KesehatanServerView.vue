<template>
  <AdminLayout pageTitle="Kesehatan Server & Infrastruktur">
    <div class="space-y-6">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div class="bg-surface p-5 sm:p-6 rounded-xl border border-border shadow-sm">
          <p class="text-xs font-semibold text-text-secondary uppercase mb-2">Status Node Utama</p>
          <div class="flex items-center gap-3">
            <span class="w-3 h-3 rounded-full bg-success animate-pulse shrink-0"></span>
            <span class="font-headline text-title-lg text-text-primary">Operational (99.9%)</span>
          </div>
        </div>
        <div class="bg-surface p-5 sm:p-6 rounded-xl border border-border shadow-sm">
          <p class="text-xs font-semibold text-text-secondary uppercase mb-2">Penggunaan CPU Gateway</p>
          <div class="flex items-baseline gap-2">
            <span class="font-headline text-title-lg text-text-primary font-mono">18.4%</span>
            <span class="text-xs text-success">Normal</span>
          </div>
        </div>
        <div class="bg-surface p-5 sm:p-6 rounded-xl border border-border shadow-sm sm:col-span-2 lg:col-span-1">
          <p class="text-xs font-semibold text-text-secondary uppercase mb-2">Memori RAM Terpakai</p>
          <div class="flex items-baseline gap-2">
            <span class="font-headline text-title-lg text-text-primary font-mono">4.2 GB / 16 GB</span>
            <span class="text-xs text-success">Stabil</span>
          </div>
        </div>
      </div>

      <div class="bg-surface rounded-xl border border-border p-4 sm:p-6 shadow-sm">
        <h3 class="font-headline text-title-lg text-text-primary mb-4">Log Sistem Terkini</h3>
        <div class="bg-secondary text-on-secondary p-4 rounded-xl font-mono text-xs space-y-2 overflow-x-auto">
          <p class="text-accent">[10:42:15] INFO: Gateway cluster sync completed successfully.</p>
          <p class="text-success">[10:35:00] SUCCESS: Database backup snapshot created (ID: snap-9082).</p>
          <p class="text-text-muted">[10:15:22] DEBUG: SSL Certificate valid for next 245 days.</p>
          <p class="text-accent">[09:50:11] INFO: API rate limiter active - 0 blocked requests.</p>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import AdminLayout from '../components/AdminLayout.vue'
</script>
