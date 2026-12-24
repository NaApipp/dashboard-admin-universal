# Vercel Deployment Guide - SIMS Dashboard

Panduan lengkap untuk melakukan deployment frontend Vue.js SIMS ke Vercel.

## 1. Persiapan Repository GitHub
Pastikan repository GitHub Anda sudah disinkronkan:
- Repository URL: `https://github.com/NaApipp/dashboard-sistem-sekolah.git`
- Branch Utama: `main`

## 2. Menghubungkan ke Vercel
1. Masuk ke dashboard [Vercel](https://vercel.com).
2. Klik **Add New...** -> **Project**.
3. Import repository GitHub `dashboard-sistem-sekolah`.

## 3. Konfigurasi Build & Development
Atur konfigurasi proyek sebagai berikut:
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

## 4. Konfigurasi Environment Variables
Tambahkan environment variable berikut di bagian **Environment Variables** Vercel:
- `VITE_API_BASE_URL`: `https://api-sims-v2.vercel.app/api` (atau alamat backend API produksi Anda)

*Catatan:* Jangan pernah memasukkan credential rahasia, database URI, atau API secret ke dalam variabel ber-prefix `VITE_` karena akan terekspos pada client-side.

## 5. Deployment
Klik **Deploy** dan tunggu proses build selesai. Konfigurasi `vercel.json` sudah disertakan untuk menangani SPA (Single Page Application) routing agar tidak terjadi error 404 saat halaman direfresh.
