# RAPiKAN (Full-Stack Web App)

Folder ini berisi source code lengkap website full-stack **RAPiKAN** (*winning product* Kelompok Tiga AI) berbasis **Next.js 14 (App Router) + Prisma/PostgreSQL**.

> **Status pekerjaan terbaru (sudah / belum / panduan lanjut):** baca [`docs/STATUS.md`](./docs/STATUS.md).

## Menjalankan Secara Lokal

Jalankan perintah berikut dari dalam folder `projects/rapikan/`:

```bash
cd projects/rapikan
npm install          # otomatis menjalankan prisma generate
npm run dev          # buka http://localhost:3000
```

Pengujian build produksi dan smoke test:

```bash
npm run build        # prisma generate && next build
npm start            # jalankan server produksi di :3000
npm run smoke        # di terminal lain, uji seluruh alur API + /akses + /app
```

## Deploy ke Vercel

1. Import repositori `KelompokTigaAI` di Vercel.
2. Pada **Project Settings -> General -> Root Directory**, isi: `projects/rapikan`.
3. Vercel otomatis mendeteksi Next.js 14. Tambahkan Environment Variables opsional sesuai [`.env.example`](./.env.example) (`DATABASE_URL`, `ADMIN_TOKEN`, `WHATSAPP_ADMIN`, `REKENING_*`, `HARGA_IDR`).

## Struktur Folder

```text
projects/rapikan/
├── src/                  # Halaman App Router (/, /beli, /admin, /akses) + API routes + lib
├── prisma/schema.prisma  # Skema database PostgreSQL (model Purchase)
├── public/               # Aset statis PWA (public/app/index.html, manifest, sw, icons)
├── scripts/              # smoke-test.mjs dan make_icons.ps1
├── docs/STATUS.md        # Catatan serah terima proyek
├── package.json          # Dependensi Next.js 14 + Prisma
├── next.config.mjs       # Konfigurasi Next.js
├── jsconfig.json         # Alias path @/* -> src/*
└── .env.example          # Contoh variabel lingkungan
```

Dokumentasi lengkap produk, peta API, dan model bisnis ada di [`../../README.md`](../../README.md).
