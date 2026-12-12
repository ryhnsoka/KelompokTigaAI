# RAPiKAN — Full-Stack Website (Kelompok Tiga AI)

> **Satu aplikasi untuk semua urusan administrasi pribadimu.** Bayar sekali Rp25.000, milik selamanya — tanpa langganan, tanpa iklan.

Website **full-stack** RAPiKAN — *winning product* pilihan Kelompok Tiga AI (mata kuliah Bisnis Digital, dibangun
dengan *vibe coding*). Dibangun dengan **Next.js 14 (App Router) + Prisma/PostgreSQL**, **siap deploy ke Vercel**,
dan tetap bisa berjalan tanpa database (*mode memori*). **Produk yang dikirim adalah website responsif
mobile-friendly — bukan APK / aplikasi Android.**

Arsip riset kelas (`research/`, `projects/`) tetap dipertahankan sebagai dokumentasi.

---

## 🗺️ Peta Website

| Halaman | URL | Fungsi |
|:--|:--|:--|
| 🏠 **Beranda** | `/` | Landing page penjualan: 6 modul, privasi, harga sekali bayar, FAQ, SEO (JSON-LD). |
| 💳 **Pembelian** | `/beli` | Alur beli berbasis database: buat pesanan → bayar (QRIS/transfer) → kirim bukti → cek status → terima kode lisensi. |
| 🔐 **Admin** | `/admin` | Dashboard verifikasi pembelian (login token) → terbitkan kode lisensi `RK-XXXX-XXXX`. |
| ✨ **Akses** | `/akses?kode=...` | Validasi kode lisensi via API → buka aplikasi web responsif (`/app/index.html`). |
| 📱 **Aplikasi Web** | `/app/index.html` | Aplikasi RAPiKAN (coba gratis): 6 modul, kalender, kunci PIN, enkripsi AES-GCM, ekspor CSV/ICS/PDF, cadangan JSON. Data di `localStorage` perangkat. |

> 📌 **STATUS LENGKAP (sudah / belum / instruksi AI):** lihat [`projects/rapikan/docs/STATUS.md`](projects/rapikan/docs/STATUS.md). Baca dulu sebelum mengubah proyek agar tidak mengulang pekerjaan.

## 🏗️ Arsitektur & API (`projects/rapikan/`)

```text
projects/rapikan/
├── src/
│   ├── app/
│   │   ├── page.jsx              # Landing (/)
│   │   ├── beli/page.jsx         # Pembelian (/beli) — client component, panggil API
│   │   ├── admin/page.jsx        # Dashboard admin (/admin) — login token
│   │   ├── akses/page.jsx        # Akses web app (/akses) — validasi kode lisensi
│   │   ├── layout.jsx            # Root layout (font, manifest, metadata)
│   │   ├── globals.css           # Seluruh style (neo-brutalism Y2K)
│   │   └── api/
│   │       ├── health/route.js            # GET  — status app + mode penyimpanan
│   │       ├── config/route.js            # GET  — harga, rekening, WhatsApp
│   │       ├── purchases/route.js         # POST — buat pesanan
│   │       ├── purchases/[id]/route.js    # GET  — cek status pesanan
│   │       ├── purchases/[id]/proof/route.js # POST — kirim bukti (gambar/catatan)
│   │       ├── admin/purchases/route.js   # GET  — daftar pesanan (token admin)
│   │       ├── admin/verify/route.js      # POST — verifikasi/tolak (token admin)
│   │       └── licenses/check/route.js    # POST — cek kode lisensi
│   └── lib/
│       ├── prisma.js             # Singleton PrismaClient (null tanpa DATABASE_URL)
│       ├── store.js              # Abstraksi penyimpanan: Prisma ↔ fallback memori
│       ├── config.js             # Konfigurasi pembelian dari env (placeholder default)
│       └── api.js                # Helper respons & auth token admin
├── prisma/schema.prisma          # Skema: model Purchase (pesanan, bukti, lisensi)
├── public/                       # Aset statis: aplikasi RapiKan (public/app/), manifest, sw, icons
│   └── app/index.html            #   Aplikasi web responsif (PWA) — produk utama
├── scripts/smoke-test.mjs        # Uji otomatis alur API + akses web (npm run smoke)
└── docs/STATUS.md                # 📌 Catatan status: sudah/belum + panduan AI (baca dulu!)
```

Status pesanan: `menunggu_pembayaran` → `menunggu_verifikasi` → `terverifikasi` (kode lisensi diterbitkan) / `ditolak`.

## 🗄️ Database (Opsional — Tetap Bisa Jalan Tanpanya)

Aplikasi memakai **Prisma + PostgreSQL**. Tanpa `DATABASE_URL`, pesanan tersimpan di **memori** (hilang saat
restart) — cukup untuk demo. Untuk data permanen:

1. Buat database Postgres gratis: **Vercel Postgres / Neon / Supabase**.
2. Salin `.env.example` → `.env.local`, isi `DATABASE_URL=postgresql://...`.
3. Terapkan skema: `npm run db:push` (atau `npx prisma db push`).
4. Selesai — `/api/health` akan menampilkan `database: "postgres (prisma)"` dan badge "Database aktif" muncul di `/beli` dan `/admin`.

## 🚀 Menjalankan Secara Lokal

```bash
cd projects/rapikan
npm install          # otomatis menjalankan prisma generate
npm run dev          # http://localhost:3000
```

- Tanpa database: langsung jalan (mode memori).
- Kredensial pembelian diatur lewat env (lihat `projects/rapikan/.env.example`): `WHATSAPP_ADMIN`, `REKENING_*`, `HARGA_IDR`, `ADMIN_TOKEN`.
- Uji alur penuh: `npm run build && npm start`, lalu di terminal lain `npm run smoke`.

## ▲ Deploy ke Vercel

1. Push repo ini ke GitHub, lalu buka [vercel.com/new](https://vercel.com/new) -> import repo `KelompokTigaAI`.
2. Di **Project Settings -> Root Directory**, pilih `projects/rapikan`.
3. Vercel **otomatis mendeteksi Next.js** di dalam `projects/rapikan` tanpa konfigurasi build tambahan.
4. (Opsional tapi disarankan) Tambahkan Environment Variables di Project Settings:
   - `DATABASE_URL` — koneksi Postgres (bisa lewat tab Storage → Vercel Postgres)
   - `ADMIN_TOKEN` — token dashboard admin (jangan pakai `admin-demo` di produksi!)
   - `WHATSAPP_ADMIN`, `REKENING_*` — kredensial pembayaran sungguhan
5. Jika memakai database: jalankan `npx prisma db push` sekali dari `projects/rapikan` ke DATABASE_URL produksi.
6. Deploy — selesai. Setiap push ke `main` otomatis deploy ulang.

> Versi statis lama untuk GitHub Pages sudah digantikan oleh versi full-stack ini (satu sumber kebenaran).

## 📁 Struktur Repositori

Root repositori sengaja disederhanakan menjadi **2 folder utama** (`projects/` dan `research/`) agar navigasi rapi dan tidak tertukar:

```text
KelompokTigaAI/
├── README.md                    # Peta utama repositori
├── AGENTS.md                    # Panduan kerja AI agent
├── .gitignore                   # Aturan pengabaian file build/secrets
│
├── projects/                    # Indeks lengkap: projects/README.md
│   ├── rapikan/                 # Produk terpilih kelompok (Next.js 14 + Prisma)
│   ├── penentuan-winning-product/ # Matriks seleksi produk terpilih
│   ├── royhan/                  # Prototipe individu: Reda
│   ├── malvin/                  # Prototipe individu: Fokus
│   ├── iqbal/                   # Arsip awal konsep & aset RapiKan
│   ├── tama/                    # Prototipe individu: Smart Grocery & Household
│   └── aufa/                    # Prototipe individu: BagiRata
│
└── research/                    # Indeks lengkap: research/README.md
    ├── phase-1-50-ide/          # Eksplorasi 50 ide masalah (10 ide/anggota)
    ├── phase-2-seleksi/         # Seleksi & analisis kelayakan masalah
    └── phase-3-competitor-analysis/ # Analisis kompetitor & celah pasar
```

## 💼 Model Bisnis: One-Time Purchase

- **Harga:** Rp25.000, dibayar satu kali di awal — tidak ada langganan/paket FREE vs PLUS.
- **Semua 6 modul** terbuka penuh; pembaruan versi tidak perlu bayar ulang selama dipelihara.
- **Pesanan & lisensi dikelola database**: buat pesanan → kirim bukti → admin verifikasi → kode lisensi `RK-XXXX-XXXX` diterbitkan.
- **Data pengguna aplikasi** tetap tersimpan di perangkat pembeli (privacy by design).

## 👥 Anggota Kelompok

| No | Nama | NIM | Peran | Arsip Ide |
|:--:|:---|:---:|:---|:---|
| 1 | **Muhammad Royhan AFN** | 12010224130039 | — | Habit & Health Tracking |
| 2 | **Malvin Manuel Wibowo** | 12010224120008 | — | Fokus (Perencana Tugas) |
| 3 | **Muhammad Zaky Iqbal Habibi** | 12010224140064 | **RapiKan** — produk terpilih | RapiKan (Administrasi Pribadi) |
| 4 | **Adiyatma Pratama** | 12010224140059 | — | Smart Grocery & Household |
| 5 | **Aufa Nur Falah** | 12010224130027 | — | BagiRata (AI Split-Bill) |

Dasar pemilihan produk: [`projects/penentuan-winning-product/README.md`](projects/penentuan-winning-product/README.md) (RapiKan skor 4.43/5.00 — peringkat #1).

## 🔀 Alur Kerja Git

1. **Clone:** `git clone https://github.com/ryhnsoka/KelompokTigaAI.git` -> `cd KelompokTigaAI/projects/rapikan && npm install`
2. **Branch:** kerja di `work/<nama>` — jangan commit langsung ke `main` tanpa review.
3. **Commit:** format `feat(nama): deskripsi singkat` → buka Pull Request ke `main`.
4. Dilarang keras meng-commit `.env`, API key, token, atau kredensial apa pun.

---

<div align="center">
<sub>Dibangun dengan vibe coding oleh Kelompok Tiga AI · Bisnis Digital 2024 · Next.js + Prisma · Deploy-ready Vercel</sub>
</div>