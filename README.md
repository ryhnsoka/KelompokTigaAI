# RAPiKAN — Kelompok Tiga AI

> **Satu aplikasi untuk semua urusan administrasi pribadimu.** Bayar sekali Rp25.000, milik selamanya — tanpa langganan, tanpa iklan.

Repositori ini berisi **website lengkap RAPiKAN** (landing page, aplikasi web, halaman pembelian) hasil
pengembangan *winning product* pilihan Kelompok Tiga AI untuk mata kuliah **Bisnis Digital**, dibangun dengan
*vibe coding* menggunakan *harness agent* (AI coding assistant). Arsip riset dan prototipe anggota tim lain tetap
dipertahankan di folder arsip.

---

## 🗺️ Peta Website (3 Halaman)

| Halaman | File | Fungsi |
|:--|:--|:--|
| 🏠 **Beranda / Landing** | [`index.html`](index.html) | Halaman penjualan: fitur 6 modul, cara pakai, privasi, **harga sekali bayar**, FAQ, SEO (JSON-LD). |
| 📱 **Aplikasi Web** | [`app/index.html`](app/index.html) | Aplikasi RAPiKAN itu sendiri — coba gratis di browser: 6 modul, kalender, kunci PIN, enkripsi AES-GCM, ekspor CSV/ICS/PDF, cadangan JSON. Data tersimpan di `localStorage` perangkat Anda. |
| 💳 **Pembelian** | [`pembelian.html`](pembelian.html) | Alur beli sekali bayar: QRIS/transfer → kirim bukti via WhatsApp → verifikasi admin → akses unduhan APK. |

Semua halaman berbagi satu bahasa visual (**neo-brutalism Y2K**: garis hitam + bayangan keras + palet pastel)
sehingga terasa sebagai satu website utuh.

## 💼 Model Bisnis: One-Time Purchase

RAPiKAN memakai model **sekali bayar (one-time purchase)** — bukan langganan:

- **Harga:** Rp25.000, dibayar satu kali di awal.
- **Isi:** semua 6 modul terbuka penuh sejak hari pertama — tidak ada paket FREE/PLUS.
- **Pembaruan:** versi baru tidak perlu dibayar ulang selama produk masih dipelihara.
- **Verifikasi pembayaran:** manual oleh admin (bukti transfer via WhatsApp / GitHub Issue).
- **Data pengguna:** tidak ada server data — seluruh catatan tersimpan di perangkat pembeli.

> ⚙️ **Untuk admin/tim:** nomor rekening & WhatsApp di [`pembelian.html`](pembelian.html) masih **placeholder
> prototype**. Ganti objek `KONFIG` di akhir file itu (dilengkapi komentar) sebelum digunakan sungguhan.

## 🚀 Menjalankan Website Secara Lokal

Tanpa build, tanpa dependensi — murni HTML/CSS/JS statis:

```bash
# Opsi 1: buka langsung — klik dua kali index.html di browser

# Opsi 2: lewat server lokal (disarankan agar service worker aktif)
python -m http.server 8080
# lalu buka http://localhost:8080
```

## 🌐 Deploy ke GitHub Pages

Repositori ini **siap GitHub Pages** karena `index.html` berada di root:

1. Buka **Settings → Pages** di repositori GitHub.
2. Pilih **Source: Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
3. Website akan hidup di `https://ryhnsoka.github.io/KelompokTigaAI/`.

---

## 📁 Struktur Repositori

```text
KelompokTigaAI/
├── index.html              # 🏠 Landing page RAPiKAN (penjualan + SEO)
├── pembelian.html          # 💳 Alur pembelian sekali bayar (QRIS/transfer → WA → verifikasi)
├── app/
│   └── index.html          # 📱 Aplikasi RAPiKAN (6 modul + kalender + PIN + enkripsi)
├── manifest.json           # Konfigurasi PWA (start_url → app/index.html)
├── sw.js                   # Service worker (cache-first; cache v2)
├── icons/                  # Ikon PWA 192/512 + SVG
├── README.md               # Dokumen ini
├── AGENTS.md               # Panduan untuk AI coding agent
├── .gitignore              # Proteksi node_modules, cache, .env
│
├── projects/               # 📦 ARSIP — workspace prototipe per anggota (tidak diubah)
│   ├── penentuan-winning-product/  # Analisis pemilihan winning product (RapiKan terpilih)
│   ├── iqbal/              # Prototipe awal RapiKan (v1 + landing lama + admin panel + APK)
│   ├── aufa/ malvin/ royhan/ tama/ # Prototipe & riset anggota lain
│
└── research/               # 📦 ARSIP — riset bisnis (50 ide → seleksi → kompetitor)
```

> Arsip `projects/` dan `research/` **sengaja dipertahankan** sebagai dokumentasi perjalanan riset kelas;
> website RAPiKAN aktif hanya menggunakan file di root.

## 👥 Anggota Kelompok

| No | Nama | NIM | Peran di Winning Product | Arsip Ide |
|:--:|:---|:---:|:---|:---|
| 1 | **Muhammad Royhan AFN** | 12010224130039 | — | Habit & Health Tracking |
| 2 | **Malvin Manuel Wibowo** | 12010224120008 | — | Fokus (Perencana Tugas) |
| 3 | **Muhammad Zaky Iqbal Habibi** | 12010224140064 | **RapiKan** — produk terpilih | RapiKan (Administrasi Pribadi) |
| 4 | **Adiyatma Pratama** | 12010224140059 | — | Smart Grocery & Household |
| 5 | **Aufa Nur Falah** | 12010224130027 | — | BagiRata (AI Split-Bill) |

Dasar pemilihan produk: [`projects/penentuan-winning-product/README.md`](projects/penentuan-winning-product/README.md)
(RapiKan skor 4.43/5.00 — peringkat #1).

## 🔀 Alur Kerja Git (Untuk Anggota Tim)

1. **Clone:** `git clone https://github.com/ryhnsoka/KelompokTigaAI.git`
2. **Branch:** kerja di branch sendiri (`work/<nama>`) — jangan commit langsung ke `main` tanpa review.
3. **Commit:** gunakan format `feat(nama): deskripsi singkat`.
4. **PR:** buka Pull Request ke `main`, review oleh admin, lalu merge.

Dilarang keras meng-commit `.env`, API key, token, atau kredensial apa pun.

---

<div align="center">
<sub>Dibangun dengan vibe coding oleh Kelompok Tiga AI · Bisnis Digital 2024 · RapiKan © sekali bayar, tanpa langganan</sub>
</div>