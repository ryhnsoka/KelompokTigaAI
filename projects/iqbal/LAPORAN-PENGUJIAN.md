# Laporan Pengujian & Verifikasi RapiKan

**Tanggal:** 20 Desember 2026
**Lingkungan:** Windows 10/11, Node.js v26.13.1, JDK 17, Android SDK tersedia untuk verifikasi APK.
**Prinsip:** hanya hasil yang benar-benar dijalankan yang dicatat sebagai “lulus”. Yang tidak dapat diuji ditulis sebagai “belum dapat diverifikasi”.

---

## 1. Ringkasan hasil

| Pengujian | Hasil |
|---|---|
| Verifikasi tanda tangan & metadata APK rilis 11 Des | **LULUS** |
| Verifikasi APK debug 30 Nov | **GAGAL sebagai rilis** (debug-signed, `debuggable=true`) — memang bukan APK rilis |
| Verifikasi APK rilis lama 29 Nov (120 KB) | **LULUS secara tanda tangan**, tetapi ukuran/kelengkapan perlu diragukan |
| Tes backend Node lama — alur pesanan & unduhan | **Lulus dengan `data.json` asli**, tetapi skrip tidak punya assertion |
| Tes backend Node lama — unggah APK | **Lulus** |
| Tes backend Node lama — pembayaran | **Tidak dijalankan** (memanggil SumoPod eksternal) |
| Tes backend Cloudflare terbaru | **310 tes: 310 lulus, 0 gagal** (eksekusi ulang 20 Des) |
| Uji APK di perangkat/emulator | **Belum dapat dilakukan** (tidak ada adb/emulator) |
| Uji penyimpanan aktual di HP | **Belum dapat dilakukan** (tidak ada data perangkat) |
| Uji UI di browser | **Belum dapat dilakukan** (browser MCP tidak terhubung) |

---

## 2. Verifikasi APK

Alat: `scripts/verify-apk.mjs` dari backend terbaru (memakai `aapt2`/`aapt` dan `apksigner` dari Android SDK, serta SHA-256 Node). File APK tidak diubah.

### 2.1 APK rilis kanonik (disalin ke `rilis/`)

| Properti | Nilai |
|---|---|
| Path asal | `D:\rapikan-android\app\build\outputs\apk\release\app-release.apk` |
| Ukuran | 2.212.216 byte |
| SHA-256 | `2d11205832aad9fb5f40d01513a31f9c5024e9db3128dea411cb5dcb9b8b5cc0` |
| Package | `com.rapikan.app` |
| versionName / versionCode | 1.0 / 1 |
| minSdk / targetSdk | 24 / 34 |
| Debuggable | **false** |
| Signer | `CN=RapiKan, OU=Mobile, O=RapiKan, L=Indonesia, ST=Indonesia, C=ID` |
| Skema tanda tangan | v2 aktif; v1 dan v3 tidak terdeteksi |

**Kesimpulan:** APK ini adalah build release yang ditandatangani sertifikat RapiKan (bukan sertifikat debug). Ini kandidat APK yang layak dibagikan. Namun APK ini **belum dipasang dan dijalankan** pada perangkat dalam audit ini.

### 2.2 APK debug 30 Nov (yang saat ini ada di `backend/releases/`)

| Properti | Nilai |
|---|---|
| Ukuran | 2.844.818 byte |
| SHA-256 | `f806788d72780702611eed11aa119a436ae3825a2082ee457f376758db9af07f` |
| Package / versi | `com.rapikan.app` / 1.0 (versionCode 1) |
| Debuggable | **true** |
| Signer | `C=US, O=Android, CN=Android Debug` |

Salinan identik ditemukan di `D:\RapiKan-debug.apk`, `D:\rapikan-android - Copy\app\build\outputs\apk\debug\app-debug.apk`, dan `backend/releases/rapikan.apk`.

**Temuan:** backend penjualan lama menyajikan APK **debug**, bukan APK rilis. Debug build dapat di-debug dan tidak cocok untuk distribusi ke pembeli.

### 2.3 APK rilis lama 29 Nov (120 KB)

| Properti | Nilai |
|---|---|
| Path | `D:\RapiKan-release.apk` |
| Ukuran | 120.099 byte |
| SHA-256 | `d978adc95842fe3fa9d60beadb38b31a992c092d1a392e3576f19e8afb5e8c91` |
| Debuggable | false |
| Signer | Sertifikat RapiKan (sama dengan rilis 11 Des) |
| Isi | 22 entri, 1 dex (5.384 byte), `assets/index.html` 148.194 byte |

**Catatan:** secara tanda tangan valid, tetapi ukurannya jauh lebih kecil daripada build rilis lain (2,21 MB) dan dex-nya hanya 5 KB. Kelengkapan fungsionalnya **belum diverifikasi**; jangan dijadikan rilis utama tanpa dipasang dan diuji.

### 2.4 Sumber APK berbeda

| APK | Ukuran | SHA-256 (awal) | Status |
|---|---|---|---|
| APK debug 30 Nov (banyak salinan) | 2.844.818 | `f806788d…` | debug |
| APK rilis 29 Nov | 120.099 | `d978adc9…` | release lama |
| APK debug 11 Des | 2.830.665 | `fde68a76…` | debug |
| APK rilis 11 Des | 2.212.216 | `2d112058…` | release terbaru |

Masih ada 7 APK build uji di `Downloads` (v2–v6), beberapa berukuran 47–56 MB. Semuanya bernomor versi 1.0 dan belum di-hash satu per satu.

---

## 3. Audit penyimpanan aplikasi (LocalStorage & IndexedDB)

### 3.1 Implementasi yang ditemukan

| Mekanisme | Nama | Isi |
|---|---|---|
| LocalStorage | `rapikan_v3` | Seluruh model data: profil, folder, item, pengaturan, hash sandi, PIN, DEK terenkripsi, status pengingat |
| LocalStorage (migrasi) | `rapikan_v2`, `rapikan_v1` | Data versi lama yang dibaca saat migrasi |
| IndexedDB | database `rapikan-img`, versi 1 | Object store `imgs`, keyPath `id`, index `fid`; menyimpan foto dokumen sebagai data URL |
| SharedPreferences | `rapikan_alarms` | Metadata alarm/pengingat native (id, judul, waktu, notification id) |
| Penyimpanan internal | `profile_photo.jpg` | Foto profil yang dipilih lewat pemilih foto Android |
| sessionStorage | — | Hanya dibersihkan pada aksi “Bersihkan Cache”; tidak ada model data persisten yang ditemukan |

Bukti tambahan:

- APK **tidak** meminta izin `android.permission.INTERNET`.
- Tidak ada `fetch(` atau `XMLHttpRequest` di `assets/index.html`; hanya tautan Google Fonts yang tidak dapat dimuat tanpa izin internet (font jatuh ke font sistem).
- `allowBackup=false` dan `fullBackupContent=false`.
- WebView mengaktifkan DOM storage dan database, tetapi menonaktifkan akses file lintas origin.

### 3.2 Pemeriksaan data aktual

**Tidak dapat dilakukan.** Tidak ada perangkat Android/emulator yang terhubung, tidak ada adb, dan browser otomatis yang tersedia berstatus tidak terhubung (`connected: false`, `paired-offline`). Karena itu kami tidak dapat membuka data LocalStorage/IndexedDB milik instalasi yang sedang berjalan. Kami juga tidak mengarang isi data pengguna.

Yang bisa dipastikan hanya struktur kode di atas, bukan isi data nyata.

### 3.3 Catatan keamanan penyimpanan

- Kata sandi akun dan PIN memakai fungsi hash kustom 32-bit (`hash()`), **bukan** PBKDF2/bcrypt/Argon2. Ini lemah terhadap tebakan offline.
- Catatan rahasia memakai AES-GCM 256 + PBKDF2. APK 30 Nov memakai 600.000 iterasi saat membungkus DEK tetapi 100.000 saat membukanya; secara kriptografis kunci yang dihasilkan berbeda, sehingga data rahasia berpotensi tidak bisa dibuka. Sumber 11 Des sudah memperbaikinya dengan fallback eksplisit. **Belum diuji runtime.**
- File cadangan JSON berisi data pribadi dan foto; harus diperlakukan seperti dokumen rahasia.

---

## 4. Pengujian backend

### 4.1 Backend Node lama (`backend/` di workspace)

Dijalankan di **salinan sementara**, bukan folder asli, agar `data.json` asli tidak berubah.

| Skrip | Hasil nyata |
|---|---|
| `test_flow.js` dengan `data.json` asli | `/api/status` 200; buat pesanan 201; verifikasi 200; unduh APK **200** |
| `test_flow.js` di folder data kosong | unduh **404** (tidak ada release aktif), tetapi skrip tetap mencetak `FLOW OK` karena tidak ada assertion |
| `test_upload.js` | unggah APK 201; verifikasi 200; unduh **200** |
| `test_payment.js` | **Tidak dijalankan** karena memanggil API SumoPod sandbox eksternal |

Catatan: `test_flow.js` dan `test_payment.js` bukan framework tes dan tidak memeriksa status secara ketat. “FLOW OK” bukan bukti lengkap.

### 4.2 Backend Cloudflare terbaru

Dijalankan dua kali di salinan sementara dengan `npm test` (Node test runner, dependensi dari `node_modules` asli).

**Eksekusi ulang pada snapshot terbaru (20 Des):**

```
tests 310
pass  310
fail    0
```

**Catatan transparansi:** pada eksekusi pertama terhadap snapshot yang lebih lama, hasilnya 310 tes dengan 1 kegagalan di `test/security-headers.test.js` (“CSP landing memakai hash script inline, bukan unsafe-inline”). Setelah folder sumber disalin ulang, tes yang sama **lulus**. Jumlah tes tetap 310; kegagalan itu tidak muncul lagi pada source terbaru.

README backend mengklaim “282 tes, 282 lulus”. Hasil eksekusi terbaru adalah **310 tes, 310 lulus, 0 gagal**, sehingga jumlah di README sudah tidak sesuai.

### 4.3 Status production 19 Desember 2026

Status berikut berasal dari pemeriksaan production yang dicatat pemilik proyek pada 19 Des 2026. **Bukan** hasil pengujian ulang dalam audit lokal ini.

| Item | Status |
|---|---|
| Worker Production | Berhasil di-deploy |
| Admin authentication | Berhasil; pengujian login lulus |
| D1 Production | Terhubung |
| APK release | v1.0 tersedia |
| `DOWNLOAD_TOKEN_PEPPER` | Terpasang (nilai tidak dicatat) |
| Jumlah pesanan | 0 |
| Payment mode | Sandbox |
| Penjualan | Belum dibuka |
| Sumopod Live | Menunggu hasil KYC |

Tanggal pemeriksaan: **19 Des 2026**. Tanggal source: Android **11 Des 2026**, backend lokal hingga **20 Des 2026**. Karena source lebih baru dari pemeriksaan, belum ada bukti bahwa perubahan setelah 19 Des sudah terpasang. APK v1.0 tersedia di production, tetapi checksum APK production belum dibandingkan dengan APK lokal.

---

## 5. Temuan keamanan (tanpa menampilkan rahasia)

| # | Temuan | Dampak | Rekomendasi |
|---|---|---|---|
| 1 | API key SumoPod tertanam sebagai fallback di `backend/payment/sumopod.js` | Kunci bisa bocor bila file dibagikan | Rotasi kunci, hapus fallback, gunakan environment |
| 2 | `backend/server.js` memakai kata sandi admin default dan token admin statis; beberapa rute admin tidak memeriksa token | Akses admin tidak terlindungi | Perbaiki autentikasi sebelum deploy |
| 3 | `backend/data.json` berisi email pembeli, token unduhan, dan referensi bukti pembayaran | Data pribadi | Jangan unggah; gunakan data contoh |
| 4 | `backend/uploads/` berisi foto bukti pembayaran | Data pribadi | Jangan unggah |
| 5 | `.dev.vars`, `.dev.vars.e2e`, `keystore.properties`, `*.jks`, `storepass.txt` | Kredensial | Jangan unggah; simpan di tempat aman |
| 6 | Hash sandi/PIN 32-bit kustom di aplikasi | Lemah | Ganti dengan KDF standar |
| 7 | APK debug disajikan sebagai produk | Risiko keamanan | Gunakan APK release |
| 8 | `rapikan-admin-hash.txt` di Downloads | Berpotensi rahasia | Jangan dibagikan; jangan dibaca ke publik |

Tidak ada nilai kunci, kata sandi, atau token yang ditulis di laporan ini.

### 5.1 Audit keamanan paket yang direkomendasikan untuk diunggah

**Lingkup:** 68 file di `projects/iqbal/` (dokumen, `kode/android/`, APK rilis, logo, arsip), file tersembunyi, serta konfigurasi dan riwayat Git repositori induk `KelompokTigaAI`.

**Metode:** pemindaian pola untuk private key, API key, token, webhook secret, password/hash, email, dan nama file berisiko; pemeriksaan isi APK (entri teks dan `classes.dex`); pemeriksaan SVG untuk script/URL eksternal; pemeriksaan `.git/config` dan riwayat commit. Nilai yang cocok tidak dicetak.

| Pemeriksaan | Hasil |
|---|---|
| API key / token / webhook secret / private key | **Tidak ditemukan** |
| Password, hash password, keystore, `.env`, `.dev.vars` | **Tidak ditemukan** |
| Database production / file upload pelanggan | **Tidak ditemukan** |
| Nama file berisiko (`.jks`, `.p12`, `storepass`, `data.json`, dll.) | **Tidak ditemukan** |
| File tersembunyi | Hanya `.gitignore` (root paket dan `kode/android/`) |
| APK: pola rahasia di `classes.dex` | **Bersih** |
| APK: izin jaringan | Tidak ada `INTERNET` |
| SVG logo: script / URL eksternal | **Tidak ditemukan** |
| Git lokal: URL berkredensial / token / password / credential helper | **Tidak ditemukan** |
| Riwayat Git: nama file sensitif atau pola rahasia | **Tidak ditemukan** |

**Catatan minor:**

- `rapikan-folderly-style.html` memuat satu alamat email contoh pada placeholder UI. Itu bukan kredensial dan bukan data pelanggan.
- `gradle-wrapper.jar` (artefak Gradle standar) memicu satu pola mirip email saat dibaca sebagai binari. Ini bukan konfigurasi pengguna.
- `README.md` memuat nama dan NIM pemilik proyek. Itu identitas akademik yang disengaja untuk penilaian dosen, bukan data pelanggan.

**Kesimpulan:** paket ini **aman direkomendasikan untuk diunggah** dari sisi rahasia/kredensial, dengan catatan bahwa pemindaian pola bukan bukti mutlak. File di luar paket (`backend/`, `Downloads/`, `D:\rapikan-keys`) tetap **tidak boleh** diunggah.

---

## 6. Yang belum dapat diverifikasi

1. APK terpasang dan berjalan di HP/emulator.
2. Notifikasi pengingat benar-benar muncul, termasuk setelah reboot.
3. Catatan rahasia bisa dibuka setelah aplikasi ditutup (terutama APK 30 Nov).
4. Cadangan dan pemulihan JSON, ekspor ICS/CSV/PDF.
5. Isi LocalStorage/IndexedDB pada instalasi nyata.
6. Pembayaran SumoPod sandbox asli dan webhook dari penyedia; Sumopod Live masih menunggu persetujuan KYC sehingga pembelian belum dibuka.
7. Apakah Worker Production yang pernah di-deploy identik dengan source lokal ini; URL production dan akses admin via Cloudflare Access tidak tercatat di file yang diaudit.
8. Apakah APK rilis 11 Des lengkap dan kompatibel dengan Android 14/15/16.
9. Isi dokumen PDF (pitch deck, riset, biaya cloud) sudah dibaca sebagian, belum seluruhnya.
10. Kesamaan isi `rapikan-slide.html` dengan `Rapikan_-_Riset_Produk_dan_Slide.pdf`.

---

## 7. Kesimpulan

- Bukti terkuat yang ada: **APK rilis 11 Des yang valid dan release-signed**, serta **sumber Android 11 Des**.
- Bukti terlemah: klaim kesiapan pembayaran dan kesamaan source lokal dengan Worker Production. Suite backend terbaru lulus 310/310, tetapi pembayaran Live masih menunggu KYC dan deployment production tidak dapat diverifikasi dari file lokal.
- Sebelum mempresentasikan RapiKan sebagai “selesai”, wajib ada uji perangkat dan keputusan model harga yang tunggal.
