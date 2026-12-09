# STATUS PROYEK RAPiKAN — Serah Terima untuk Manusia & AI

> **Baca file ini dulu sebelum mengubah apa pun.** Dokumen ini adalah *single source of truth* tentang
> apa yang sudah dikerjakan, apa yang belum, dan urutan kerja yang tidak boleh diulang.
> Diperbarui: 9 Desember 2026 · Repo: `https://github.com/ryhnsoka/KelompokTigaAI.git` · Branch: `main`.

---

## 1. Ringkasan Singkat

RAPiKAN (winning product Kelompok Tiga AI) **sudah berupa website full-stack Next.js 14 + Prisma/PostgreSQL yang
siap deploy ke Vercel**. Model bisnisnya **one-time purchase Rp25.000** (bukan langganan). Backend tetap bisa
jalan tanpa database memakai **mode memori** untuk demo. Arsip kelas (`projects/`, `research/`) sengaja dipertahankan.

**JANGAN mengulang** migrasi statis → Next.js, penulisan ulang landing page, atau pembuatan ulang API pesanan.
Semua itu sudah selesai di commit `d031ae0` dan `803c00e` (lihat bawah).

## 2. Riwayat Commit Penting

| Commit | Isi |
|:--|:--|
| `d031ae0` | Website statis versi rapi: landing + pembelian + aplikasi PWA + PWA manifest/service worker. |
| `803c00e` | **Migrasi ke full-stack Next.js 14 + Prisma**: halaman `/`, `/beli`, `/admin`, API pesanan/bukti/lisensi/config/health, mode memori fallback, dokumentasi Vercel. |
| Commit ini | Menambahkan halaman `/unduh` + APK di `public/download/`, API dinamis, smoke test otomatis, dan dokumen status ini. |

## 3. YANG SUDAH DILAKUKAN ✅

### Arsitektur & halaman
- [x] Next.js 14 App Router, React 18, Prisma 5 — `package.json`, `next.config.mjs`, `jsconfig.json`.
- [x] `/` landing page (6 modul, privasi, harga sekali bayar, FAQ, JSON-LD) — `src/app/page.jsx`.
- [x] `/beli` pembelian: buat pesanan → bayar (QRIS/transfer) → kirim bukti → cek status → kode lisensi — `src/app/beli/page.jsx`.
- [x] `/admin` dashboard verifikasi dengan token — `src/app/admin/page.jsx`.
- [x] `/unduh` validasi kode lisensi → unduh APK — `src/app/unduh/page.jsx` (**baru**).
- [x] Aplikasi RapiKan PWA (2.400 baris) dipindah ke `public/app/index.html`; manifest, service worker, ikon di `public/`.
- [x] APK Android tersedia di `public/download/RapiKan-debug.apk` (**baru**).

### API (semua di `src/app/api/`)
- [x] `GET /api/health` — status app + mode penyimpanan (**dinamis**, **baru**).
- [x] `GET /api/config` — harga/rekening/WhatsApp dari env (**dinamis**, **baru**).
- [x] `POST /api/purchases` — buat pesanan; `GET/POST /api/purchases/[id]` — cek status & kirim bukti.
- [x] `GET /api/admin/purchases`, `POST /api/admin/verify` — verifikasi admin via header `x-admin-token`.
- [x] `POST /api/licenses/check` — cek kode lisensi `RK-XXXX-XXXX`.

### Database & penyimpanan
- [x] `prisma/schema.prisma` → model `Purchase` (status: `menunggu_pembayaran` → `menunggu_verifikasi` → `terverifikasi` / `ditolak`).
- [x] `src/lib/store.js` — abstraksi **Prisma ↔ memori**; semua route wajib memakainya, bukan Prisma langsung.
- [x] `.env.example` berisi semua variabel: `DATABASE_URL`, `ADMIN_TOKEN`, `WHATSAPP_ADMIN`, `REKENING_*`, `HARGA_IDR`.

### Verifikasi & dokumentasi
- [x] `npm run build` **lolos** (Prisma generate + Next build, 12+ route) — terakhir diverifikasi 9 Des 2026.
- [x] `npm run smoke` — smoke test otomatis seluruh alur API + unduhan APK (**baru**), tanpa dependency tambahan.
  Hasil verifikasi terakhir: **11/11 lulus** dalam mode memori (health, config, buat pesanan, cek status,
  kirim bukti, tolak akses admin tanpa token, daftar admin, verifikasi, format lisensi, cek lisensi, unduh APK).
- [x] Bug respons admin tanpa token diperbaiki: kini `401 {ok:false}` (sebelumnya `ok:true`).
- [x] `README.md` — peta website, arsitektur, database, deploy Vercel, struktur repo, tim.
- [x] `AGENTS.md` — panduan AI agent (folder isolation, aturan store.js, secrets, build wajib).
- [x] `docs/STATUS.md` — dokumen ini.

## 4. YANG BELUM / PERLU TINDAKAN MANUSIA ⚠️

| # | Item | Status | Tindakan |
|:--:|:--|:--|:--|
| 1 | **Database produksi** | Belum disediakan | Buat Postgres (Vercel Storage / Neon / Supabase), isi `DATABASE_URL` di Vercel, lalu jalankan `npx prisma db push` sekali. Tanpa ini data pesanan hilang saat restart. |
| 2 | **Environment produksi** | Masih placeholder | Ganti `ADMIN_TOKEN` (jangan `admin-demo`), `WHATSAPP_ADMIN`, `REKENING_*`, `HARGA_IDR` di Vercel Project Settings → Environment Variables. |
| 3 | **QRIS asli** | Placeholder | `src/app/beli/page.jsx` memakai kotak pola sebagai placeholder QRIS. Tambahkan QRIS sungguhan ke `public/` dan ganti markup-nya. |
| 4 | **Deploy Vercel** | Belum di-trigger | Import repo di vercel.com/new → auto-detect Next.js. Setiap push ke `main` akan deploy otomatis. Tidak ada `vercel.json` karena tidak diperlukan. |
| 5 | **Notifikasi otomatis** | Belum ada | Admin harus mengecek `/admin` manual; pembeli mengecek status manual. Email/WhatsApp otomatis belum diimplementasikan. |
| 6 | **Perlindungan file APK** | Parsial | `/unduh` memvalidasi lisensi, tetapi file statik `/download/RapiKan-debug.apk` tetap bisa diakses jika URL diketahui. Untuk produksi: tanda tangani URL / proxy unduhan lewat API + token. |
| 7 | **Validasi lisensi di APK** | Belum ada | Kode lisensi diterbitkan & diverifikasi di website, tetapi APK belum memeriksa kode saat aktivasi. Perlu kerja di kode aplikasi Android/PWA jika diinginkan. |
| 8 | **Privasi data pembeli** | Perlu tinjauan | `GET /api/purchases/[id]` mengembalikan `contact` pembeli (ID acak, tapi tetap PII). Pertimbangkan menghilangkannya dari `publicView()` atau menambah auth. |
| 9 | **Rate limiting / anti-spam** | Belum ada | Endpoint `POST /api/purchases` dan `/proof` belum dibatasi. Tambahkan di Vercel (WAF/rate limit) atau middleware sebelum trafik nyata. |
| 10 | **Test otomatis CI** | Sebagian | Hanya `npm run smoke` (butuh server berjalan). Belum ada GitHub Actions / unit test. |
| 11 | **Cadangan database** | Belum ada | Atur backupperiodik dari penyedia Postgres. |
| 12 | **GitHub Pages** | Nonaktif | Versi statis lama sudah digantikan. Website aktif = Vercel (Next.js), bukan Pages. |

## 5. CARA VERIFIKASI CEPAT (jangan ulangi dari nol)

```bash
npm install                 # postinstall: prisma generate
npm run build               # WAJIB lolos sebelum push
npm start                   # http://localhost:3000
npm run smoke               # di terminal lain: uji seluruh alur API + APK
```

Tanpa database, smoke test tetap lolos dalam **mode memori**. Untuk menguji mode Postgres:
isi `DATABASE_URL` di `.env.local`, jalankan `npm run db:push`, ulangi build + smoke.

Alur manual minimal: `/` → `/beli` (buat pesanan, bayar, kirim bukti) → `/admin` (token, verifikasi) →
salin kode lisensi → `/unduh?kode=...` → tombol unduh APK → `/api/health` menunjukkan mode penyimpanan.

## 6. ATURAN UNTUK AI AGENT YANG MELANJUTKAN

1. **Jangan mengulang** migrasi Next.js/Prisma, menulis ulang landing, membuat ulang endpoint yang sudah ada,
   atau membuat ulang `docs/STATUS.md`. Lanjut dari daftar **YANG BELUM** di atas.
2. **Jangan menyentuh** `projects/` dan `research/` (arsip kelas).
3. Semua akses data **harus lewat `src/lib/store.js`** agar mode memori & Postgres tetap konsisten.
4. Route baru yang membaca env/header wajib `export const dynamic = 'force-dynamic'`.
5. Gunakan helper `ok()/bad()/fail()/isAdmin()` dari `src/lib/api.js`; ikuti gaya neo-brutalism Y2K di `globals.css`.
6. **Jangan commit** `.env`, token asli, rekening/WA asli. Jangan `git push` tanpa persetujuan pemilik repo (Royhan).
7. Setiap perubahan: `npm run build` + `npm run smoke` harus lolos, lalu perbarui bagian "YANG SUDAH/BELUM" di file ini.
8. Model bisnis tetap **sekali bayar Rp25.000** — jangan perkenalkan langganan/paket FREE/PLUS/iklan.

## 7. Ringkasan Satu Kalimat

> Website full-stack RapiKan **sudah jadi dan ter-build**; yang tersisa bukan lagi coding ulang, melainkan
> **provisioning database + environment produksi + deploy Vercel** (butuh akses/keputusan pemilik repo).

