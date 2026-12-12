# Workspace Proyek: Tama — Smart Sembako Tracker

## Informasi Anggota
- **Nama:** Adiyatma Pratama
- **NIM:** 12010224140059
- **Fokus Ide Bisnis:** Manajemen Rumah Tangga & Kos (Smart Grocery, Inventaris Kulkas, Pengingat Servis Rutin)
- **10 Ide Riset Awal (21–30):** [Lihat di research/phase-1-50-ide/ide-21-30-tama.md](../../research/phase-1-50-ide/ide-21-30-tama.md)
- **Dokumen Masalah & Seleksi Ide:** [Lihat di research/phase-2-seleksi/seleksi-tama.md](../../research/phase-2-seleksi/seleksi-tama.md)

---

## 🌐 Produk: Sembako Tracker

> **Live:** **https://sembako-tracker.vercel.app**

**Sembako Tracker** adalah layanan pelacakan & perbandingan **riwayat harga sembako** lintas warung kelontong, pasar tradisional, minimarket, dan supermarket — dibangun dari riset pasar 2026, spesifikasi MVP, dan standar UX berbasis bukti.

- 🏠 **Landing page** (`index.html`) — hero animasi "Aurora Pasar", ticker harga, statistik, fitur, cara kerja, grafik riwayat harga, FAQ.
- 📱 **Demo aplikasi** (`app.html`) — pencarian dengan sinonim lokal ("migor", "brambang"), halaman SKU dengan grafik interaktif 7/30/90/365 hari, daftar toko + badge kesegaran, alert harga, keranjang dengan perbandingan antar toko, simulasi pemindaian struk.

> ⚠️ Semua harga & toko di demo adalah **data ilustrasi** (berbasis riset Desember 2026) — bukan data live.

---

## 📁 Struktur Folder

| Berkas | Deskripsi |
|---|---|
| `index.html` · `app.html` | Landing page & demo aplikasi (static, tanpa build step) |
| `styles.css` · `app.js` · `effects.js` | Design system "Aurora Pasar", logika demo, efek interaktif |
| `vercel.json` · `favicon.svg` | Konfigurasi Vercel (clean URLs + header keamanan) & ikon |
| `tests/` | Uji otomatis jsdom (`test-demo.js`, `test-index.js`) + regression guard |
| `ANALYSIS.md` | Analisis mendalam laporan riset pasar 2026 + uji fakta |
| `ADDENDUM.md` | Riset lanjutan: kompetitor, finansial, teknis, hukum, pendanaan |
| `UX_RESEARCH.md` | Metodologi & standar UX berbasis bukti + rencana validasi |
| `MVP_SPEC.md` | Spesifikasi MVP lengkap (19 bagian) |
| `PITCH_DECK.html` · `PITCH_DECK.md` | Pitch deck 15 slide + naskah pembicara |
| `MEMORY.md` · `facts.json` | Kartu memori & data terstruktur |
| `sembako_full_text.txt` · `source_original.pdf` | Teks lengkap & laporan riset asli |
| `en/` | Arsip versi Inggris seluruh dokumen riset |

---

## 🚀 Menjalankan Lokal

Situs ini **static murni** — tidak perlu build:

```bash
# dari folder projects/tama
npx serve .          # atau: python -m http.server 8000
# buka http://localhost:3000 (atau :8000)
```

## 🧪 Pengujian

```bash
npm install jsdom
node tests/test-demo.js    # uji app.html + app.js (12 asersi)
node tests/test-index.js   # uji index.html (7 asersi)
```

Status terakhir: **semua uji lulus (0 error runtime)**.

## ☁️ Deploy (Vercel)

1. Import repositori ini di [vercel.com/new](https://vercel.com/new).
2. Set **Root Directory** ke `projects/tama` — framework preset: **Other** (static), tanpa build command.
3. Deploy — `index.html` menjadi beranda, `/app` untuk demo.

---

## 📌 Catatan

- Proyek ini **terisolasi di `projects/tama/`** — tidak mengubah folder anggota lain maupun `research/`.
- Tidak ada secrets/credentials yang di-commit (sesuai aturan `AGENTS.md`).
