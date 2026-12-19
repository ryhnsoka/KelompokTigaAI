# RapiKan — Aplikasi Administrasi Pribadi

**Proyek:** RapiKan (RAPiKAN)
**Pemilik proyek:** Muhammad Zaky Iqbal Habibi — NIM 12010224140064
**Kelas:** Bisnis Digital 2024, Kelompok 3
**Audit & dokumentasi ini:** 20 Desember 2026

> Dokumen ini menggambarkan kondisi yang dapat dibuktikan dari file di komputer pengembang. Pembelian belum dibuka (Sumopod Live masih menunggu persetujuan KYC), Worker Production pernah di-deploy, dan aplikasi belum diuji pada perangkat fisik dalam audit ini.

---

## 1. RapiKan dalam satu paragraf

RapiKan adalah aplikasi Android untuk merapikan administrasi pribadi: menyimpan sandi, mencatat dokumen penting beserta fotonya, mengingatkan tagihan dan tenggat, mencatat pinjaman barang, serta menyimpan riwayat servis kendaraan. Data pengguna disimpan **di perangkat sendiri** (LocalStorage + IndexedDB), bukan di server. Aplikasi dibungkus WebView Android native untuk notifikasi, pemilih file, dan penyimpanan foto profil.

Halaman penjualan dan backend pendukungnya masih dalam tahap pengembangan. Worker Production pernah di-deploy, tetapi source code lokal yang diaudit di sini tidak identik dengan versi production. Versi terbaru yang ditemukan menampilkan harga **Rp15.000 sekali bayar**, tetapi **pembelian belum dibuka** karena Sumopod Live masih menunggu persetujuan KYC.

---

## 2. Status saat ini (ringkas)

| Komponen | Status | Bukti |
|---|---|---|
| Aplikasi Android (APK) | **Ada, v1.0** | APK rilis 11 Des 2026, 2.212.216 byte |
| Sumber Android | **Ada** | `kode/android/` (salinan aman dari `D:\rapikan-android`) |
| Penyimpanan lokal | **Ada** | LocalStorage `rapikan_v3`, IndexedDB `rapikan-img` |
| Enkripsi catatan rahasia | **Ada di kode, belum diuji runtime** | AES-GCM 256 + PBKDF2 |
| Notifikasi pengingat | **Ada di kode, belum diuji di perangkat** | `AlarmManager`, `AlarmReceiver`, `BootReceiver` |
| Backend penjualan | **Worker Production pernah di-deploy; source lokal dikembangkan** | Cloudflare Worker + D1 + storage privat (target B2) + SumoPod |
| Pembayaran | **Sandbox; Live menunggu KYC** | `PAYMENT_MODE=sandbox`, `purchase_open=false` |
| Situs penjualan | **Ada, pembelian ditutup** | Landing terbaru menyatakan “Pembelian belum dibuka” |
| Play Store | **Belum tersedia** | Distribusi lewat file APK |
| Versi iOS | **Belum tersedia** | “Coming Soon” di landing |

### 2.1 Status Worker Production (diperiksa 19 Desember 2026)

| Item | Status |
|---|---|
| Worker Production | **Berhasil di-deploy** |
| Admin authentication | **Berhasil; pengujian login lulus** |
| D1 Production | **Terhubung** |
| APK release | **v1.0 tersedia** |
| `DOWNLOAD_TOKEN_PEPPER` | **Sudah terpasang** (nilainya tidak dicatat) |
| Jumlah pesanan | **0** |
| Payment mode | **Sandbox** |
| Penjualan | **Belum dibuka** |
| Sumopod Live | **Menunggu hasil KYC** |

> **Tanggal:** status di atas adalah hasil pemeriksaan production pada **19 Desember 2026**. Source code Android terakhir bertanggal **11 Desember 2026**, sedangkan source backend lokal yang ditemukan bertanggal hingga **20 Desember 2026**. Status production 19 Des tidak membuktikan bahwa perubahan source terbaru sudah terpasang di production. APK v1.0 tersedia di production, tetapi kesamaan checksum dengan APK lokal belum diverifikasi.

---

## 3. Artefak utama

| Artefak | Lokasi | Versi | Ukuran | SHA-256 |
|---|---|---|---|---|
| APK rilis kanonik | `rilis/RapiKan-1.0-release-2026-12-11.apk` | 1.0 (versionCode 1) | 2.212.216 byte | `2d11205832aad9fb5f40d01513a31f9c5024e9db3128dea411cb5dcb9b8b5cc0` |
| APK debug lama | `../../../backend/releases/rapikan.apk` | 1.0 (versionCode 1) | 2.844.818 byte | `f806788d72780702611eed11aa119a436ae3825a2082ee457f376758db9af07f` |
| Sumber Android terbaru | `kode/android/` | versionCode 1 | ±1,0 MB (43 file) | Per file, lihat `INVENTARIS-ASET.md` |
| Backend terbaru | `C:\Users\HP\Downloads\rapikan-final-integrated\rapikan-backend` (tidak disalin) | 0.1.0 | — | Lihat catatan di bawah |

APK rilis kanonik adalah build **release** yang ditandatangani sertifikat `CN=RapiKan, OU=Mobile, O=RapiKan, L=Indonesia, ST=Indonesia, C=ID` dan **bukan** sertifikat debug. APK debug lama di `backend/releases/` ditandatangani sertifikat `Android Debug` dan memiliki `android:debuggable="true"`.

Snapshot sumber Android yang disalin adalah versi **11 Desember 2026 16:00** dengan `versionCode 1` / `versionName 1.0`. Tidak ada file sumber yang lebih baru dari tanggal itu, dan `assets/index.html` di sumber identik dengan aset di APK rilis 11 Des (SHA-256 `e610bc54…`).

> Backend terbaru tidak disalin ke folder ini karena berisi file rahasia (`.dev.vars`) dan satu file konfigurasi yang memuat email pribadi. Source lokal itu adalah snapshot pengembangan, **bukan salinan lengkap** dari Worker Production. Lihat `INVENTARIS-ASET.md` bagian “Jangan diunggah”.

---

## 4. Struktur folder

```
projects/iqbal/
├── README.md                     ← dokumen ini
├── LAPORAN-PROGRES.md            ← status fitur & riwayat pengerjaan
├── KONSEP-BISNIS-TERBARU.md      ← model bisnis & harga terkini
├── LAPORAN-PENGUJIAN.md          ← hasil uji nyata + yang belum bisa diuji
├── INVENTARIS-ASET.md           ← semua salinan/versi file dan rekomendasinya
├── AGENTS.md                     ← panduan lama untuk agen (tetap dipertahankan)
├── konsep-bisnis-rapikan.md      ← konsep lama 19 Nov (arsip, jangan dianggap terbaru)
├── rapikan-folderly-style.html  ← prototipe web awal 19 Nov
├── arsip/
│   ├── README-lama-2026-11-19.md
│   └── CATATAN-ARSIP.md
├── kode/
│   └── android/                 ← sumber Android terbaru (tanpa keystore)
├── rilis/
│   ├── RapiKan-1.0-release-2026-12-11.apk
│   └── METADATA-RILIS.md
└── aset/
    └── logo/                    ← aset logo & ikon
```

`kode/android/` sengaja **tidak** memuat `keystore.properties`, `local.properties`, folder `build/`, `.gradle/`, dan `.idea/`. Keystore dan kata sandinya tetap berada di `D:\rapikan-keys` dan **tidak boleh** dibagikan.

---

## 5. Mulai cepat

### Memasang APK
1. Kirim `rilis/RapiKan-1.0-release-2026-12-11.apk` ke HP Android (minimal Android 7.0 / API 24).
2. Izinkan pemasangan dari sumber tidak dikenal untuk aplikasi pengirim file.
3. Pasang, buka, lalu buat akun lokal.

APK ini **belum diuji** pada perangkat dalam audit ini.

### Menjalankan prototipe web awal
Buka `rapikan-folderly-style.html` di Chrome/Edge. Prototipe ini menyimpan data di LocalStorage browser dan **tidak** memiliki enkripsi catatan rahasia seperti versi Android.

### Membangun ulang aplikasi Android
Butuh JDK 17, Android SDK 34, dan Gradle. Dari `kode/android/`:

```powershell
# Tambahkan local.properties berisi sdk.dir=<path Android SDK> (tidak disertakan)
.\gradlew.bat assembleRelease
```

Untuk build release, Anda harus menyediakan konfigurasi keystore sendiri. Jangan menyalin keystore asli ke repositori.

---

## 6. Dokumen dalam folder ini

- **`LAPORAN-PROGRES.md`** — apa yang sudah selesai, sedang dikerjakan, dan belum tersedia.
- **`KONSEP-BISNIS-TERBARU.md`** — model bisnis, harga, dan status komersialisasi terkini.
- **`LAPORAN-PENGUJIAN.md`** — hasil pengujian nyata, temuan statis, dan hal yang belum bisa diverifikasi.
- **`INVENTARIS-ASET.md`** — daftar semua file, salinan, versi lama, dan rekomendasi unggah.

---

## 7. Keamanan & privasi (ringkas)

- APK tidak meminta izin `INTERNET`, sehingga aplikasi tidak dapat mengirim data ke jaringan.
- Data utama ada di LocalStorage `rapikan_v3`; foto dokumen ada di IndexedDB `rapikan-img`; pengingat asli disimpan di SharedPreferences `rapikan_alarms`; foto profil di penyimpanan internal (`profile_photo.jpg`).
- Kata sandi akun dan PIN memakai hash kustom 32-bit, **bukan** KDF kriptografis. Jangan menganggapnya setara password manager profesional.
- Catatan rahasia memakai AES-GCM 256 dengan PBKDF2. APK 30 Nov memiliki ketidakcocokan jumlah iterasi (600.000 vs 100.000) yang sudah diperbaiki di sumber 11 Des.
- Jangan pernah mengunggah `data.json`, `uploads/`, `.dev.vars`, `keystore.properties`, `*.jks`, atau `storepass.txt`.

---

## 8. Batasan yang diketahui

- Tidak ada akses perangkat/emulator, jadi APK belum diuji pasang-jalan.
- Tidak ada akses ke data aplikasi yang sedang berjalan, jadi isi LocalStorage/IndexedDB aktual tidak dapat diperiksa.
- Pembelian belum dibuka (menunggu KYC Sumopod Live); tidak ada transaksi nyata yang terbukti.
- Worker Production pernah di-deploy, tetapi source lokal tidak identik dan URL production tidak tercatat di file yang diaudit.
- Versi Android masih `versionCode 1` meskipun ada beberapa build berbeda; identifikasi APK harus memakai checksum, bukan nomor versi.
