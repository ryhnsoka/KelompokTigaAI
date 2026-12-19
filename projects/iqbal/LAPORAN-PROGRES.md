# Laporan Progres RapiKan

**Tanggal audit:** 20 Desember 2026
**Dasar bukti:** file lokal di `C:\Users\HP\Documents\Default Project`, `D:\rapikan-android`, `D:\rapikan-keys`, dan `C:\Users\HP\Downloads`.
**Catatan:** laporan ini membedakan **sudah selesai**, **sedang dikerjakan**, dan **belum tersedia**. Status “selesai” berarti fitur ada di kode/APK, bukan berarti sudah diuji di perangkat.

---

## 1. Ringkasan

RapiKan sudah berkembang dari prototipe web satu file (19 Nov) menjadi aplikasi Android WebView yang lengkap (30 Nov), lalu sumber Android yang lebih baru (11 Des) dan backend penjualan Cloudflare Worker (hingga 20 Des). Aplikasi Android berjalan offline dengan penyimpanan lokal. Worker Production pernah di-deploy, tetapi source code lokal yang diaudit tidak identik dengan versi production; pembelian belum dibuka karena Sumopod Live masih menunggu persetujuan KYC.

Tiga hal yang paling penting untuk diketahui dosen:

1. **Aplikasi yang bisa dipasang ada:** APK rilis 11 Des, versionName 1.0, release-signed.
2. **Pembayaran belum live:** masih sandbox; Sumopod Live menunggu persetujuan KYC. Worker Production pernah di-deploy, tetapi source lokal tidak identik dan belum ada transaksi nyata.
3. **Banyak versi lama tersimpan di disk.** Versi terbaru harus dipilih berdasarkan tanggal dan checksum, bukan nomor versi (semua APK masih “1.0”).

---

## 2. Garis waktu pengerjaan (berdasarkan tanggal file)

| Tanggal | Artefak | Status |
|---|---|---|
| 19 Nov 2026 | `konsep-bisnis-rapikan.md`, `rapikan-folderly-style.html`, HTML prototipe awal | Prototipe |
| 19–29 Nov 2026 | Iterasi HTML aplikasi di `Downloads` (9 versi, 21–153 KB) | Prototipe |
| 23 Nov 2026 | `rapikan-slide.html` + `Rapikan_-_Riset_Produk_dan_Slide.pdf` | Presentasi lama |
| 26–30 Nov 2026 | Iterasi landing page penjualan (5 versi) | Prototipe |
| 29 Nov 2026 | `RapiKan-release.apk` (120 KB) | Rilis lama |
| 30 Nov 2026 | APK debug 2,84 MB, backend Node lokal, data uji | Build lama |
| 4 Des 2026 | Dokumen rancangan biaya cloud | Perencanaan |
| 8 Des 2026 | `rapikan-final-integrated.zip` dan folder integrasi backend | Pengembangan |
| 9–11 Des 2026 | Build uji APK v2–v6; sumber Android 11 Des; APK rilis 2,21 MB | Build terbaru |
| 13–20 Des 2026 | Backend Cloudflare Worker, D1, storage privat (target B2), SumoPod, tes, halaman legal | Pengembangan; Worker Production pernah di-deploy |

---

## 3. Status per komponen

### 3.1 Aplikasi Android

| Fitur | Status | Bukti / catatan |
|---|---|---|
| WebView shell Android | **Selesai** | `MainActivity.java` memuat `file:///android_asset/index.html` |
| Folder & item serbaguna | **Selesai** | 6 folder bawaan + folder kustom |
| Kotak Sandi / catatan rahasia | **Selesai di kode** | AES-GCM 256, PBKDF2; lihat temuan di laporan pengujian |
| Loker Dokumen + foto | **Selesai di kode** | Foto di IndexedDB `rapikan-img` |
| Tagihan & pengingat | **Selesai di kode** | AlarmManager + notifikasi + BootReceiver |
| Pinjaman | **Selesai di kode** | Folder bawaan “Pinjaman” |
| Servis & perawatan | **Selesai di kode** | Folder bawaan “Servis & Perawatan” |
| Kalender & tempel jadwal | **Selesai di kode** | Ada di `assets/index.html` |
| PIN aplikasi | **Selesai di kode** | Hash kustom, bukan KDF |
| Kartu ID / profil / avatar | **Selesai di kode** | Termasuk foto profil native |
| Cadangan/pulihkan JSON | **Selesai di kode** | Diekspor lewat file picker native |
| Ekspor ICS / CSV / PDF | **Selesai di kode** | Belum diuji runtime |
| Notifikasi pengingat | **Selesai di kode** | Belum diuji di perangkat |
| Widget iPod / tampilan Y2K | **Selesai di kode** | Murni tampilan |
| Sinkronisasi cloud | **Belum tersedia** | Tidak ada izin INTERNET di APK |

### 3.2 Backend & penjualan

| Komponen | Status | Bukti / catatan |
|---|---|---|
| Backend Node lokal (lama) | **Selesai sebagai prototipe** | `backend/server.js`, penyimpanan `data.json` |
| Landing page penjualan | **Ada** | Versi terbaru di `rapikan-final-integrated` |
| Checkout & kode pesanan | **Dikembangkan** | `PAYMENT_MODE=sandbox`, pembelian ditutup |
| Pembayaran QRIS SumoPod | **Dikembangkan, belum live** | Webhook Svix; Sumopod Live menunggu KYC |
| Unduhan APK berkuota | **Dikembangkan** | 5 unduhan / 7 hari, APK di storage privat (target B2; R2 sebelumnya terkendala metode pembayaran) |
| Dashboard admin | **Dikembangkan; login production lulus (19 Des)** | Cloudflare Access; email admin kosong di konfigurasi lokal |
| Deployment Worker Production | **Pernah berhasil di-deploy** (klarifikasi pemilik, 20 Des) | Source lokal tidak identik dengan production; URL production tidak tercatat di file lokal |
| Play Store | **Belum** | Distribusi via APK |

> Catatan: `README.md` di folder backend lokal masih menulis “belum ada deployment”. Itu merujuk pada keterbatasan source/sesi lokal, bukan membatalkan deployment Worker Production yang sudah pernah dilakukan.

#### 3.2.1 Status Worker Production (diperiksa 19 Des 2026)

| Item | Status |
|---|---|
| Worker Production | Berhasil di-deploy |
| Admin authentication | Berhasil; pengujian login lulus |
| D1 Production | Terhubung |
| APK release | v1.0 tersedia |
| `DOWNLOAD_TOKEN_PEPPER` | Sudah terpasang (nilai tidak dicatat) |
| Jumlah pesanan | 0 |
| Payment mode | Sandbox |
| Penjualan | Belum dibuka |
| Sumopod Live | Menunggu hasil KYC |

> Tanggal pemeriksaan production: **19 Des 2026**. Source Android: **11 Des 2026**. Source backend lokal: hingga **20 Des 2026**. Perubahan source setelah 19 Des belum tentu terpasang di production.

### 3.3 Modul yang masih berupa konsep

Konsep bisnis 19 Nov menyebut 10 modul. Yang benar-benar ada di aplikasi adalah folder serbaguna (6 folder bawaan), bukan 10 modul khusus. Fitur berikut **belum tersedia sebagai modul khusus**:

- Lemari Garansi otomatis
- Patungan langganan
- Wardrobe digital dengan AI
- Kotak Tautan lintas platform
- OCR / pindai struk otomatis
- Integrasi pembayaran pajak STNK

Beberapa kebutuhan itu bisa dicatat manual di folder “Tagihan & Pengingat” atau “Servis & Perawatan”, tetapi bukan fitur otomatis.

---

## 4. Yang berubah dari versi lama ke terbaru

Snapshot yang disalin ke `kode/android/` adalah versi **11 Desember 2026 16:00** (file sumber terbaru; `versionCode 1` / `versionName 1.0`). Snapshot ini mencakup perubahan terbaru yang ditemukan, termasuk perbaikan pembukaan catatan rahasia dan field persetujuan syarat.

| Aspek | Versi lama (30 Nov / APK debug) | Versi terbaru (11 Des / sumber) |
|---|---|---|
| Ukuran `assets/index.html` | 151.502 byte | 159.955 byte |
| Membuka catatan rahasia | Iterasi bungkus 600.000, buka 100.000 → tidak cocok | 600.000 dengan fallback 100.000 untuk data lama |
| Syarat & ketentuan | Belum ada field persetujuan | `termsAccepted`, `termsAcceptedAt` |
| APK | Debug-signed, 2,84 MB | Release-signed, 2,21 MB |
| Nomor versi | versionCode 1, versionName 1.0 | **Masih sama** (1 / 1.0) |

Karena nomor versi tidak berubah, **jangan membedakan APK dari nomor versinya**. Gunakan SHA-256.

---

## 5. Sedang dikerjakan

1. **Penjualan APK** — backend, checkout, pembayaran QRIS, unduhan berkuota, dan dashboard admin sudah ditulis. Worker Production pernah di-deploy, tetapi pembayaran masih sandbox dan Sumopod Live menunggu KYC.
2. **Penyelarasan dokumentasi** — konsep bisnis lama masih menyebut langganan dan 10 modul; dokumen terbaru sudah menyesuaikan.
3. **Sanitasi file sebelum publikasi** — backend lama dan baru masih menyimpan kredensial/rahasia di file lokal.

---

## 6. Belum tersedia / belum dikerjakan

- URL publik/konfigurasi Worker Production yang dapat diverifikasi dari file lokal (deployment-nya sendiri pernah dilakukan).
- Transaksi pembayaran nyata.
- Publikasi Play Store.
- Aplikasi iOS.
- Sinkronisasi cloud untuk data pengguna.
- Pengujian pada perangkat fisik / emulator.
- Automated test untuk aplikasi Android (tidak ada folder `src/test` atau `androidTest`).
- Versi rilis dengan nomor versi yang berbeda dari build lama.

---

## 7. Langkah berikutnya yang disarankan

1. Naikkan `versionCode`/`versionName` setiap build agar tidak tertukar.
2. Jalankan APK rilis di perangkat fisik; uji buat catatan rahasia → tutup aplikasi → buka lagi.
3. Putuskan satu model harga final (Rp15.000 sekali bayar) dan hapus mekanisme harga peluncuran yang tidak dipakai, atau sebaliknya.
4. Sanitasi backend sebelum diunggah: hapus `.dev.vars`, email pribadi di konfigurasi, dan kredensial lama.
5. Rotasi API key SumoPod lama yang tertanam di `backend/payment/sumopod.js`.
6. Selaraskan angka tes di README backend: tertulis 282, hasil eksekusi terbaru 310 dan semuanya lulus.
