# API Integration Guide - SIMS (MongoDB Atlas & REST API)

Dokumen ini ditujukan kepada rekan backend developer untuk mengintegrasikan REST API dengan frontend Vue.js SIMS yang terhubung ke MongoDB Atlas.

## 1. Arsitektur Komunikasi
- **Frontend**: Vue.js + Vite (Vercel)
- **Backend**: REST API (Node.js/Express/Laravel/etc.)
- **Database**: MongoDB Atlas

Alur: `Vue.js Frontend -> REST API Backend -> MongoDB Atlas`

---

## 2. Autentikasi
Menggunakan Bearer Token (JWT). Token disimpan di `sessionStorage` pada client setelah login berhasil dan dikirim melalui header `Authorization: Bearer <token>`.

### Endpoint Autentikasi:
- `POST /vendor_auth/login`
  - Request Body: `{ "email": "...", "password": "..." }`
  - Response: `{ "status": "success", "token": "...", "user": { ... } }`
- `POST /vendor_auth/logout`
- `GET /vendor_auth/profile`

---

## 3. Usulan Struktur Collection MongoDB Atlas (Multi-Tenant)
Setiap data operasional sekolah wajib memiliki field `schoolId` untuk isolasi data multi-tenant.

1. **users**: Pengguna sistem (superadmin, admin_sekolah, guru, siswa)
2. **schools**: Data sekolah terdaftar & paket langganan
3. **students**: Data siswa per sekolah (`schoolId`, `classId`)
4. **teachers**: Data guru per sekolah (`schoolId`)
5. **staff**: Data staf TU
6. **classes**: Data rombel/kelas
7. **subjects**: Mata pelajaran
8. **academic_years**: Tahun ajaran aktif
9. **homeroom_assignments**: Penugasan wali kelas
10. **schedules**: Jadwal pelajaran
11. **attendance**: Rekap absensi siswa & guru
12. **grades**: Nilai akademik siswa
13. **teaching_journals**: Jurnal mengajar guru
14. **announcements**: Pengumuman sekolah / global
15. **subscriptions**: Paket & tagihan langganan sekolah
16. **packages**: Fitur & paket layanan
17. **consultations**: Tiket konsultasi / bantuan
18. **audit_logs**: Catatan aktivitas sistem

---

## 4. Standar Response & Error Handling
- **Success (200/201)**: `{ "status": "success", "data": {...}, "message": "..." }`
- **Unauthorized (401)**: Token tidak valid / kadaluarsa (Frontend akan redirect ke `/login`).
- **Forbidden (403)**: Tidak memiliki hak akses modul.
- **Not Found (404)**: Data tidak ditemukan.
- **Unprocessable Entity (422)**: Validasi gagal `{ "errors": { "field": ["pesan error"] } }`.
- **Server Error (500)**: Kesalahan server internal.

---

## 5. Konfigurasi CORS
Backend harus mengizinkan CORS dari domain Vercel production (`*.vercel.dev` / domain kustom) serta menyertakan dukungan credentials jika diperlukan.
