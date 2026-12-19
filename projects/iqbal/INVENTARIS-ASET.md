# Inventaris Aset RapiKan

**Tanggal pemindaian:** 20 Desember 2026
**Lingkup:** folder kerja, repositori kelompok, drive `D:`, dan folder `Downloads`.
**Prinsip:** tidak ada file yang dihapus atau diubah di lokasi aslinya. Audit ini hanya membaca, menghitung checksum, dan menyalin sebagian aset aman ke `projects/iqbal/`.

---

## 1. Ringkasan cepat

| Temuan | Jumlah / keterangan |
|---|---|
| APK berbeda yang ditemukan | Minimal 4 varian unik + 7 build uji di Downloads |
| Salinan APK identik | Beberapa; APK debug 30 Nov ada di ≥4 lokasi |
| Pohon sumber Android | 2 salinan (`D:\rapikan-android` dan `... - Copy`) + 1 zip |
| Backend | 2 generasi: Node lokal (30 Nov) dan Cloudflare Worker (hingga 20 Des) |
| Iterasi HTML aplikasi | 9 file di Downloads + 1 di folder proyek |
| Iterasi landing page | 5 file di Downloads + 3 di backend |
| APK disalin oleh audit ini | **1** (APK rilis kanonik) |
| File dihapus | **0** |

---

## 2. Lokasi utama dan statusnya

### A. Folder kerja `C:\Users\HP\Documents\Default Project`

| Path | Isi | Status | Rekomendasi |
|---|---|---|---|
| `backend/server.js` | Server Node HTTP, API pesanan/unduhan/admin | Prototipe lama (30 Nov) | **Jangan unggah** sampai autentikasi diperbaiki |
| `backend/payment/sumopod.js` | Integrasi SumoPod | Mengandung API key fallback | **Jangan unggah**; rotasi kunci |
| `backend/public/landing.html` | Landing Rp25.000 | Lama | **Arsip**; digantikan landing terbaru |
| `backend/public/index.html` | Halaman beli sederhana | Lama | **Arsip** |
| `backend/public/admin.html` | Admin simulasi | Lama | **Arsip** |
| `backend/public/admin_real.html` | Admin UI dengan data mock + sebagian API | Prototipe | **Arsip / jangan deploy** |
| `backend/public/mock-payment.html` | Simulasi pembayaran | Mock | **Arsip**, jangan disebut pembayaran nyata |
| `backend/data.json` | Pesanan uji, email, token, release record | **Data pribadi + rahasia** | **Jangan unggah** |
| `backend/uploads/` | 4 foto bukti pembayaran | **Data pribadi** | **Jangan unggah** |
| `backend/releases/rapikan.apk` | APK debug 30 Nov | Debug | **Arsip**; sudah ada rilis yang lebih baik |
| `backend/test_flow.js`, `test_payment.js`, `test_upload.js` | Skrip uji ad-hoc | Prototipe | Boleh diarsipkan, bukan framework tes |
| `rapikan-slide.html` | Deck presentasi lama | Arsip 23 Nov | **Arsip**, label presentasi lama |
| `Rapikan_-_Riset_Produk_dan_Slide.pdf` | PDF deck/riset | Arsip 23 Nov | **Arsip**, jangan dianggap kondisi terbaru |
| `perbandingan-kandidat.html` | Perbandingan 5 kandidat ide kelompok | Bukan produk RapiKan | **Arsip terpisah** |
| `disma/`, `backup-kinclong-2026-12-14/`, `mini-paper-green-digital-marketing/`, `motion-transfer/`, `rodentologi/` | Proyek lain | Tidak terkait RapiKan | **Jangan dicampur** ke folder RapiKan |

### B. Repositori `KelompokTigaAI` → `projects/iqbal` (target)

| Path | Isi | Status | Rekomendasi |
|---|---|---|---|
| `README.md` | Dokumen baru (audit ini) | Terbaru | **Unggah** |
| `LAPORAN-PROGRES.md` | Progres | Terbaru | **Unggah** |
| `KONSEP-BISNIS-TERBARU.md` | Bisnis | Terbaru | **Unggah** |
| `LAPORAN-PENGUJIAN.md` | Pengujian | Terbaru | **Unggah** |
| `INVENTARIS-ASET.md` | Inventaris | Terbaru | **Unggah** |
| `kode/android/` | Sumber Android 11 Des (tanpa keystore) | Terbaru | **Unggah** (sudah aman) |
| `rilis/RapiKan-1.0-release-2026-12-11.apk` | APK rilis kanonik | Terbaru | **Unggah** (atau lewat GitHub Releases) |
| `aset/logo/` | 11 aset logo/ikon | Final | **Unggah** |
| `rapikan-folderly-style.html` | Prototipe web 19 Nov | Lama | **Arsip berlabel prototipe** |
| `konsep-bisnis-rapikan.md` | Konsep 19 Nov (langganan, 10 modul) | Lama | **Arsip berlabel lama** |
| `AGENTS.md` | Panduan agen | Lama tetapi relevan | Pertahankan |
| `arsip/README-lama-2026-11-19.md` | Salinan README lama | Arsip | **Arsip** |
| `arsip/CATATAN-ARSIP.md` | Label arsip | Terbaru | **Unggah** |

### C. Drive `D:` — sumber Android

| Path | Isi | Status | Rekomendasi |
|---|---|---|---|
| `D:\rapikan-android` | Sumber Android terbaru (11 Des), build output, `.gradle`, `.idea` | **Kanonik** | Simpan; `kode/android/` adalah salinan amannya |
| `D:\rapikan-android\app\src\main\assets\index.html` | 159.955 byte, SHA `E610BC54…` | Terbaru | Sudah disalin |
| `D:\rapikan-android\app\build\outputs\apk\release\app-release.apk` | 2.212.216 byte, rilis | **Kanonik APK** | Sudah disalin ke `rilis/` |
| `D:\rapikan-android\app\build\outputs\apk\debug\app-debug.apk` | 2.830.665 byte, debug 11 Des | Build uji | Arsip |
| `D:\rapikan-android - Copy` | Salinan sumber lama (30 Nov) | Duplikat lama | **Arsip berlabel** |
| `D:\rapikan-android - Copy\app\build\outputs\apk\debug\app-debug.apk` | 2.844.818 byte, SHA `F806788D…` | Debug lama | Duplikat; arsip |
| `D:\rapikan-android - Copy\app\build\outputs\apk\release\app-release.apk` | 120.099 byte, SHA `D978ADC9…` | Rilis lama | Arsip; perlu uji kelengkapan |
| `D:\RapiKan-debug.apk` | Salinan identik APK debug 30 Nov | Duplikat | Arsip |
| `D:\RapiKan-release.apk` | Salinan identik rilis 120 KB | Duplikat | Arsip |
| `D:\rapikan-android - Copy.zip` | Arsip sumber lama (8,1 MB) | Duplikat terkompresi | Arsip |

### D. Drive `D:` — kunci, logo, dan dokumen pendukung

| Path | Isi | Status | Rekomendasi |
|---|---|---|---|
| `D:\rapikan-keys\rapikan-release.jks` | Keystore rilis | **RAHASIA** | **Jangan unggah / jangan bagikan** |
| `D:\rapikan-keys\storepass.txt` | Kata sandi keystore | **RAHASIA** | **Jangan dibaca/diunggah** |
| `D:\rapikan-keys - Copy` | Duplikat keystore + password | **RAHASIA** | Jangan diunggah; simpan aman |
| `D:\rapikan-logo-assets` | 11 aset logo (PNG/SVG) | Final | Sudah disalin ke `aset/logo/` |
| `D:\rapikan-logo-assets - Copy` | Duplikat identik | Duplikat | Arsip |
| `D:\Muhammad Zaky Iqbal Habibi_Bisnis Digital_2024` | Folder tugas | Tidak ditemukan file bernama RapiKan (pencarian nama file) | Tidak diproses lebih lanjut |

### E. `C:\Users\HP\Downloads`

| Kelompok | Contoh file | Jumlah | Status | Rekomendasi |
|---|---|---|---|---|
| Iterasi HTML aplikasi | `rapikan.html`, `rapikan (1)–(6).html`, `RapiKan-index.html`, `rapikan_retro_y2k_web_app.html` | 9 | Lama/prototipe | **Arsip**; jangan dianggap terbaru |
| Iterasi landing | `landing-rapikan.html`, `index-landing-rapikan*.html` | 5 | Lama | **Arsip** |
| APK build uji | `RapiKan-testing-debug*.apk`, `RapiKan-debug.apk` | 7 | Debug/uji | **Arsip**; hanya satu APK rilis yang disarankan |
| Backend terintegrasi | `rapikan-final-integrated/` dan `.zip` | 2 | **Source lokal terbaru (hingga 20 Des); tidak identik dengan Worker Production** | Simpan; sanitasi sebelum unggah |
| Ekspor kode backend lama | `RapiKan-Backend-Code-1.md`, `-2.md` | 2 | Lama | **Arsip** |
| Dokumen biaya cloud | `Rancangan_Biaya_Layanan_Cloud_RapiKan_*.docx/pdf` | 3 | Perencanaan | **Arsip**; angka belum diverifikasi |
| PDF riset/deck | `Riset_Produk_*.pdf`, `RapiKan Konten 1*.pdf`, `RapiKan - Paket Prompt*.pdf` | 4 | Materi lama/konten | **Arsip** |
| Aset logo | `RapiKan_Final_Logo_Assets.zip`, `RapiKan-ikon-app.png`, `RapiKan-karakter.png` | 3 | Final | Arsip; logo folder proyek sudah cukup |
| Ekspor data aplikasi | `rapikan*.csv`, `rapikan*.ics` | 5 | Data uji | **Jangan unggah** (bisa berisi data pribadi) |
| `rapikan-admin-hash.txt` | Hash admin | 1 | **RAHASIA** | **Jangan dibaca/diunggah** |
| `rapikan-ruang-rapat-n8n.json` | Workflow n8n | 1 | Tidak jelas | **Arsip terpisah**, jangan dicampur |
| `rapikan-final-integrated.zip` | Arsip backend terintegrasi (116 KB) | Terbaru | Cadangan terkompresi |

### F. Aset visual, konfigurasi, dan tangkapan layar

| Kelompok | Lokasi | Temuan | Rekomendasi |
|---|---|---|---|
| Logo & ikon | `D:\rapikan-logo-assets`, `Downloads/*Logo*` | 11 file PNG/SVG, sudah disalin ke `aset/logo/` | **Unggah** satu set |
| Mockup tampilan | `backend/public/landing.html`, `rapikan-final-integrated/.../public/index.html` | Mockup berupa HTML/CSS, bukan screenshot aplikasi asli | Jangan disebut screenshot asli |
| Tangkapan layar aplikasi | Tidak ditemukan file terpisah | Tidak ada bukti screenshot aplikasi yang bersih | Buat baru dari perangkat bila diperlukan |
| Foto bukti pembayaran | `backend/uploads/` | 4 file JPEG WhatsApp | **Jangan unggah** (data pribadi) |
| Screenshot riset ide | `KelompokTigaAI\research\phase-1-50-ide\assets\` | 4 PNG terkait riset ide kelompok | Biarkan di arsip riset |
| Konfigurasi Android | `kode/android/app/build.gradle`, `AndroidManifest.xml` | minSdk 24, target 34, tanpa INTERNET | Sudah disalin |
| Konfigurasi backend | `wrangler.jsonc` + `.dev.vars` | Bindings D1 dan storage (target B2); `.dev.vars` rahasia | Salin `wrangler.jsonc` saja setelah sanitasi |

---

## 3. Daftar APK dan checksum

| APK | Ukuran | SHA-256 | Tipe |
|---|---|---|---|
| `backend/releases/rapikan.apk` = `D:\RapiKan-debug.apk` = `rapikan-android - Copy\...\app-debug.apk` | 2.844.818 | `f806788d72780702611eed11aa119a436ae3825a2082ee457f376758db9af07f` | Debug, 30 Nov |
| `D:\RapiKan-release.apk` = `rapikan-android - Copy\...\app-release.apk` | 120.099 | `d978adc95842fe3fa9d60beadb38b31a992c092d1a392e3576f19e8afb5e8c91` | Release lama, 29 Nov |
| `rapikan-android\app\build\outputs\apk\debug\app-debug.apk` | 2.830.665 | `fde68a76d44fa62802a47dbd29c2999a534fc1b462cc4cdadf845dcc77243934` | Debug, 11 Des |
| `rapikan-android\app\build\outputs\apk\release\app-release.apk` | 2.212.216 | `2d11205832aad9fb5f40d01513a31f9c5024e9db3128dea411cb5dcb9b8b5cc0` | **Release kanonik, 11 Des** |

Tujuh APK di Downloads (v2–v6 dan testing debug) belum di-hash satu per satu; ukurannya 2,8–56 MB. Beberapa build uji besar kemungkinan membawa artefak tambahan dan tidak layak dipakai sebagai rilis final.

---

## 4. Rekomendasi unggah ke GitHub

### 4.1 Unggah (aman)

1. `README.md`
2. `LAPORAN-PROGRES.md`
3. `KONSEP-BISNIS-TERBARU.md`
4. `LAPORAN-PENGUJIAN.md`
5. `INVENTARIS-ASET.md`
6. `kode/android/` (sudah tanpa keystore/local.properties)
7. `rilis/RapiKan-1.0-release-2026-12-11.apk` (opsional; lebih baik lewat GitHub Releases)
8. `aset/logo/`
9. `arsip/README-lama-2026-11-19.md` dan `arsip/CATATAN-ARSIP.md`
10. `rapikan-folderly-style.html` dengan label prototipe

Opsional setelah sanitasi: sumber backend terbaru dari `Downloads/rapikan-final-integrated/rapikan-backend` **tanpa** `.dev.vars`, `.wrangler`, `node_modules`, dan konfigurasi berisi email pribadi.

### 4.2 Pertahankan tetapi beri label arsip/prototipe

- `konsep-bisnis-rapikan.md`
- `rapikan-slide.html` dan PDF-nya
- 9 iterasi HTML aplikasi dan 5 iterasi landing di Downloads
- APK debug 30 Nov, APK rilis 120 KB, dan build uji v2–v6
- `D:\rapikan-android - Copy`, zip-nya, dan `D:\rapikan-logo-assets - Copy`
- `backend/public/admin.html`, `admin_real.html`, `mock-payment.html`, `index.html` (UI lama/mock)
- Dokumen biaya cloud dan PDF riset

### 4.3 Jangan unggah

- `backend/data.json`, `backend/uploads/`
- `backend/payment/sumopod.js` (API key)
- `.dev.vars`, `.dev.vars.e2e`
- `keystore.properties`, `*.jks`, `storepass.txt`, `rapikan-admin-hash.txt`
- `node_modules/`, `build/`, `.gradle/`, `.idea/`, `.wrangler/`
- Ekspor CSV/ICS berisi data pribadi
- APK debug dan salinan APK berulang

---

## 5. Ringkasan duplikasi

- **APK debug 30 Nov:** 4+ salinan identik.
- **APK rilis 120 KB:** 2 salinan identik.
- **Sumber Android:** 2 pohon + 1 zip; `- Copy` adalah snapshot lama.
- **Logo:** 2 folder identik + 1 zip.
- **Keystore:** 2 salinan identik (jangan disentuh).
- **Landing page:** 3 versi di backend + 5 di Downloads.
- **HTML aplikasi:** 1 di folder proyek + 9 di Downloads.

Audit ini **tidak** menambah salinan APK berulang: hanya satu APK rilis kanonik yang disalin ke `rilis/`.

---

## 6. Temuan penting

1. Semua APK memakai `versionName 1.0` dan `versionCode 1`; checksum adalah satu-satunya pembeda yang andal.
2. APK yang disajikan backend lama adalah **debug build**, bukan rilis.
3. APK rilis 11 Des (2,21 MB) adalah artefak terbaik yang ditemukan.
4. Sumber Android 11 Des lebih baru daripada APK 30 Nov; beberapa bug sudah diperbaiki di sumber.
5. Backend terbaru bukan lagi server Node lokal, melainkan Cloudflare Worker + D1 + storage privat + SumoPod. Target storage yang disiapkan adalah B2; R2 sebelumnya terkendala metode pembayaran (klarifikasi pemilik).
6. Harga berubah beberapa kali: langganan Rp29 ribu/bulan → Rp25 ribu sekali → Rp15 ribu sekali.
7. Worker Production pernah di-deploy dan D1 Production terhubung (pemeriksaan 19 Des 2026). Login admin lulus, APK release v1.0 tersedia, `DOWNLOAD_TOKEN_PEPPER` terpasang, jumlah pesanan 0, payment mode Sandbox, penjualan belum dibuka, Sumopod Live menunggu KYC. Source lokal tidak identik dan URL production tidak tercatat.
