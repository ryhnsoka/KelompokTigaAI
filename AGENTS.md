# AGENTS.md — KelompokTigaAI (Website Full-Stack RapiKan)

Panduan agen AI untuk repositori **RAPiKAN** — winning product Kelompok 3 (Bisnis Digital 2024).
Stack: **Next.js 14 (App Router) + Prisma/PostgreSQL**, siap deploy ke **Vercel**.

> 📌 **WAJIB: baca [`docs/STATUS.md`](docs/STATUS.md) lebih dulu.** Di sana ada daftar apa yang SUDAH dan
> BELUM dikerjakan. **Jangan ulang** migrasi Next.js/Prisma, landing page, atau API yang sudah ada.

---

## 1. Peta Proyek

- **Website full-stack (aktif):**
  - `src/app/page.jsx` → landing (`/`), `src/app/beli/page.jsx` → pembelian (`/beli`), `src/app/admin/page.jsx` → dashboard admin (`/admin`), `src/app/akses/page.jsx` → akses web app (`/akses`).
  - `src/app/api/**/route.js` → API pesanan/bukti/admin/lisensi/config/health.
  - `src/lib/` → `prisma.js` (singleton), `store.js` (Prisma ↔ fallback memori), `config.js` (env pembelian), `api.js` (helper respons & token admin).
  - `prisma/schema.prisma` → model `Purchase` (status: menunggu_pembayaran → menunggu_verifikasi → terverifikasi | ditolak; kode lisensi `RK-XXXX-XXXX`).
  - `public/` → aset statis: aplikasi web responsif (`public/app/index.html`), `manifest.json`, `sw.js`, `icons/`. **Tidak ada APK.**
  - `scripts/smoke-test.mjs` → uji otomatis seluruh alur API + akses web (`npm run smoke`).
  - `docs/STATUS.md` → catatan status sudah/belum + instruksi lanjutan (baca dulu!).
- **Arsip (JANGAN DIUBAH):** `projects/` (prototipe anggota + analisis winning product) dan `research/` (riset kelas).

## 2. Aturan Kerja untuk Agen AI

1. **Folder isolation:** jangan mengubah isi `projects/` dan `research/`.
2. **Model bisnis:** RapiKan adalah **one-time purchase (Rp25.000)**. Jangan menambah langganan, paket FREE/PLUS, iklan, atau paywall baru. Produk berupa **website responsif mobile-friendly** — jangan membuat build APK/Android atau menyebut "unduh APK".
3. **Dua mode penyimpanan:** tanpa `DATABASE_URL`, `store.js` memakai Map memori (data hilang saat restart). Semua perubahan harus tetap bekerja di kedua mode — jangan panggil Prisma langsung dari route, selalu lewat `store.js`.
4. **Secrets:** jangan pernah commit `.env`, token, nomor rekening/WA sungguhan. Kredensial hanya lewat environment variables (lihat `.env.example`). `ADMIN_TOKEN` fallback demo adalah `admin-demo`.
5. **Bahasa & gaya:** copywriting Indonesia ramah awam; gaya neo-brutalism Y2K (CSS di `src/app/globals.css`, variabel di `:root`).
6. **Aplikasi RapiKan (`public/app/index.html`):** file besar (~2.400 baris) dan sudah teruji — perubahan minimal. Path asetnya relatif (`../manifest.json`, `../icons/`, `../sw.js`) — jangan diubah.
7. **Route API:** baca header → tambahkan `export const dynamic = 'force-dynamic'`. Validasi input di server; respons seragam via `ok()/bad()/fail()` dari `lib/api.js`.
8. **Git:** boleh `git add`/`commit` lokal; **jangan `git push`** tanpa persetujuan pemilik repo (Royhan). Anggota: branch `work/<nama>` → PR ke `main`.

## 3. Menjalankan & Menguji

```bash
npm install        # postinstall: prisma generate
npm run dev        # http://localhost:3000
npm run build      # prisma generate && next build — WAJIB lolos sebelum push
npm run db:push    # terapkan skema bila DATABASE_URL diset
npm start          # jalankan build produksi di :3000
npm run smoke      # di terminal lain — uji API + akses web otomatis (BASE_URL/ADMIN_TOKEN opsional)
```

Uji manual minimal: `/` terbuka → `/beli` buat pesanan → kirim bukti → `/admin` (token) verifikasi → status menampilkan kode lisensi → `/api/health` menunjukkan mode penyimpanan.

## 4. Deploy

- **Vercel:** import repo → auto-deteksi Next.js. Env opsional: `DATABASE_URL`, `ADMIN_TOKEN`, `WHATSAPP_ADMIN`, `REKENING_*`, `HARGA_IDR`. Detail di README.
- **Database:** Vercel Postgres / Neon / Supabase (PostgreSQL). Jalankan `npx prisma db push` sekali ke URL produksi.

## 5. Info Repo

- Remote: `https://github.com/ryhnsoka/KelompokTigaAI.git` · Branch utama: `main` · Branch anggota: `work/<nama>`.
- Peta halaman & API: lihat README → "Peta Website" dan "Arsitektur & API".