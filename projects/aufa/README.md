# BagiRata — Patungan Adil, Tanpa Drama

> Tugas Proyek Vibe Coding — Bisnis Digital 2024, Kelompok 3
> **Aufa Nur Falah** · NIM 12010224130027

BagiRata adalah web app untuk membagi tagihan makan bersama secara adil. Satu orang memotret struk, teman-teman cukup membuka link untuk mengklaim menu mereka, lalu pembagian — termasuk PB1, service charge, dan diskon — dihitung proporsional dan presisi.

Aplikasi berupa **static SPA + satu Vercel Function** untuk verifikasi lisensi. Tidak butuh database dan tidak butuh login.

| | |
|---|---|
| **Situs produksi** | <https://bagiratadong.vercel.app> |
| **Project Vercel** | `bagirata/bagiratadong` (team `bagirata`) |
| **Nama situs / brand** | `bagiratadong` (domain Vercel), brand produk: **BagiRata** |
| **Model bisnis** | Satu kali bayar **Rp49.000** (lifetime, tanpa langganan) |
| **Stack** | HTML + CSS + JavaScript vanilla, 1 Vercel Function (Node.js) |

---

## Model Bisnis: Satu Kali Bayar (Lifetime)

BagiRata **tidak memakai langganan, micro-pass, iklan, atau paket B2B**. Model finalnya satu pembayaran:

| Item | Keterangan |
|---|---|
| Harga | **Rp49.000 sekali bayar** |
| Akses | Selamanya, termasuk pembaruan versi berikutnya |
| Pembayaran | Transfer/QRIS manual, diverifikasi admin |
| Aktivasi | Kode lisensi HMAC-SHA256 yang divalidasi `/api/license` |
| Mode demo | Fitur inti bisa dicoba; QRIS, ekspor CSV, dan penghapusan banner demo memerlukan lisensi |

Harga dan detail pembayaran diatur di [`public/assets/config.js`](public/assets/config.js). Jangan menaruh secret di file itu — secret hanya lewat environment variable `LICENSE_SECRET`.

---

## Fitur

- **Bagi rata otomatis** — sisa rupiah dibagikan dengan metode sisa terbesar agar total selalu pas.
- **Bagi per item** — setiap peserta hanya membayar item yang diklaim; menu bersama otomatis dibagi.
- **Pajak & service charge proporsional** — service dihitung dari subtotal, pajak dari subtotal + service, diskon mengurangi total.
- **OCR struk** — foto struk dibaca di browser dengan Tesseract.js (butuh internet untuk memuat mesin OCR). Hasil selalu bisa dikoreksi manual.
- **Link & QR klaim** — data sesi dibawa di URL (`#s=...`), jadi teman bisa klaim tanpa akun dan tanpa server.
- **Klaim balik** — teman mengirim link klaim (`#c=...`) yang bisa diterapkan ke sesi pemilik.
- **Pembayaran** — QRIS dirender lokal, info rekening/e-wallet, dan rekap WhatsApp 1-klik.
- **Ekspor CSV, cetak, reset** — ekspor dan QRIS khusus lisensi lifetime.
- **Data lokal** — sesi disimpan di `localStorage`; tidak ada pelacakan.

---

## Struktur Folder

```text
projects/aufa/
├── public/                          # HANYA folder ini yang disajikan ke pengunjung
│   ├── index.html                   # Landing page + aplikasi (satu halaman)
│   ├── bagirata.html                # Redirect untuk link lama
│   ├── assets/
│   │   ├── app.css                  # Desain responsif + gaya cetak
│   │   ├── app.js                   # UI, share/klaim, OCR, lisensi, ekspor
│   │   ├── logic.js                 # Logika murni: hitung, parse struk, encode/decode
│   │   ├── config.js                # Harga, kontak admin, rekening, endpoint lisensi
│   │   ├── qrcode.min.js            # Generator QR (MIT, di-vendor lokal)
│   │   └── favicon.svg
│   ├── laporan-seleksi-bagirata.html # Laporan seleksi MVP (versi web, live)
│   └── laporan-seleksi-bagirata.pdf  # Laporan seleksi MVP (PDF)
├── api/
│   └── license.js                   # Vercel Function: verifikasi kode lisensi
├── scripts/
│   ├── serve.cjs                    # Server lokal (public/ + /api/license)
│   └── generate-license.cjs         # Generator kode lisensi (admin)
├── tests/
│   └── logic.test.cjs               # 16 tes logika (node:test regex)
├── docs/
│   ├── DEPLOY.md                    # Panduan deploy, env, rotasi secret, lisensi
│   └── ARSITEKTUR.md                # Alur data, format URL, model lisensi
├── vercel.json                      # outputDirectory, header keamanan, clean URLs
├── package.json                     # Skrip dev/test/license/deploy
├── .env.example                     # Template LICENSE_SECRET
├── .gitignore
├── AGENTS.md                        # Panduan singkat untuk agen AI
└── README.md                        # File ini
```

**Aturan penting:** semua yang boleh diakses publik ada di `public/`. Jangan menaruh secret, script admin, atau file kerja di folder itu.

---

## Menjalankan Lokal

Prasyarat: **Node.js ≥ 18.17**. Tidak ada dependensi npm yang perlu di-install (tanpa `node_modules`).

```bash
cd projects/aufa
npm run dev
# Buka http://localhost:4173
```

`npm run dev` menjalankan `scripts/serve.cjs`: menyajikan isi `public/` sekaligus endpoint `/api/license` seperti di Vercel.

### Mengaktifkan lisensi lokal

1. Salin `.env.example` menjadi `.env.local`, lalu isi secret:

   ```env
   LICENSE_SECRET=ganti-dengan-secret-panjang-minimal-16-karakter
   ```

2. Jalankan ulang `npm run dev`.
3. Buat kode lisensi:

   ```bash
   npm run license -- "Nama Pembeli" "INV-001"
   ```

4. Buka **Aktivasi lisensi** di aplikasi, tempel kode, klik **Aktifkan**.

Tanpa `LICENSE_SECRET`, endpoint mengembalikan status `503` dengan `configured: false` dan aplikasi menampilkan pesan bahwa server lisensi belum dikonfigurasi.

---

## Menjalankan Tes

```bash
cd projects/aufa
npm test
# atau: node --test tests
```

Tes mencakup pembagian rata, proporsional per item, service/pajak/diskon, pembulatan, item tanpa pemesan, parser struk (format titik & koma), roundtrip encode/decode state, serta merge klaim. Semua berjalan tanpa browser.

---

## Konfigurasi

Edit [`public/assets/config.js`](public/assets/config.js):

```js
window.BAGIRATA_CONFIG = {
  price: 49000,
  priceLabel: 'Rp49.000',
  waAdmin: '62xxxxxxxxxx',      // kosong = tombol checkout nonaktif
  payment: {
    bank: 'BCA',
    account: '1234567890',
    holder: 'Nama Pemilik'
  },
  licenseEndpoint: '/api/license',
  siteUrl: 'https://bagiratadong.vercel.app'
};
```

- `waAdmin` memakai format internasional tanpa `+`/spasi.
- Detail rekening hanya tampil di modal pembelian; jangan isi data sensitif yang tidak boleh publik.
- `LICENSE_SECRET` **tidak** boleh dimasukkan ke file ini atau di-commit.

---

## Deploy ke Vercel

Panduan lengkap: [`docs/DEPLOY.md`](docs/DEPLOY.md).

### Cara cepat (CLI, sudah terpasang)

```bash
cd projects/aufa
vercel link --yes --project bagiratadong --scope bagirata   # sekali saja
vercel env add LICENSE_SECRET --environment production      # sekali saja
npm run deploy                                              # deploy production
```

### Lewat dashboard

1. Import repositori `ryhnsoka/KelompokTigaAI` di Vercel.
2. **Root Directory:** `projects/aufa`.
3. **Framework Preset:** `Other`.
4. **Build Command:** kosongkan. **Output Directory:** `public`.
5. Tambahkan environment variable `LICENSE_SECRET` (secret acak, minimal 16 karakter).
6. Deploy.

Fungsi `api/license.js` otomatis menjadi serverless function; `public/` disajikan sebagai situs statis.

### Membuat kode lisensi untuk pembeli

```bash
LICENSE_SECRET="secret-yang-sama-dengan-vercel" node scripts/generate-license.cjs "Nama Pembeli" "INV-001"
```

Secret harus **sama persis** antara generator dan environment Vercel, karena verifikasi memakai HMAC. Ganti secret = semua kode lama tidak berlaku.

---

## Keamanan & Privasi

- Tidak ada database. Data sesi tersimpan di browser pengguna.
- Link klaim membawa data sesi di URL. Siapa pun yang memiliki link dapat melihat rincian tagihan — bagikan hanya ke orang yang terlibat.
- Kode lisensi ditandatangani HMAC-SHA256; tanpa `LICENSE_SECRET` kode tidak bisa dipalsukan.
- Jangan commit `.env`, `.env.local`, atau secret apa pun. `.gitignore` sudah mengecualikannya.
- Ekspor CSV dan QRIS adalah fitur lisensi; fitur inti tetap dapat dipakai dalam mode demo.

---

## Keterbatasan yang Diketahui

- **OCR bersifat best-effort.** Akurasi bergantung pada kualitas foto, pencahayaan, dan jenis struk. Mesin OCR diambil dari CDN sehingga memerlukan internet. Selalu periksa harga sebelum menagih.
- **Pembayaran manual.** Tidak ada payment gateway otomatis; verifikasi dan pengiriman kode lisensi dilakukan admin.
- **Data tidak tersinkron antar perangkat.** Sesi hidup di `localStorage`; gunakan link klaim untuk berbagi.
- **Lisensi tersimpan per browser.** Jika berganti perangkat/browser, aktivasi ulang dengan kode yang sama.

---

## Dokumen & Tautan

- Situs live: <https://bagiratadong.vercel.app>
- Laporan seleksi MVP (web): [`public/laporan-seleksi-bagirata.html`](public/laporan-seleksi-bagirata.html) — live di <https://bagiratadong.vercel.app/laporan-seleksi-bagirata>
- Laporan PDF: [`public/laporan-seleksi-bagirata.pdf`](public/laporan-seleksi-bagirata.pdf)
- Panduan deploy: [`docs/DEPLOY.md`](docs/DEPLOY.md)
- Arsitektur & alur data: [`docs/ARSITEKTUR.md`](docs/ARSITEKTUR.md)
- Repositori: <https://github.com/ryhnsoka/KelompokTigaAI>
- Riset kelas (arsip): [`../../research/`](../../research/)

> Catatan: dokumen riset di `research/` masih memakai asumsi model freemium dari tahap awal. Model bisnis **final** yang diimplementasikan adalah lifetime payment seperti dijelaskan di README ini dan di laporan.
