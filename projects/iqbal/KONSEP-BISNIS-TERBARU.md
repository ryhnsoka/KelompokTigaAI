# Konsep Bisnis RapiKan (Versi Terbaru)

**Disusun:** 20 Desember 2026
**Status:** konsep + produk Android yang sudah ada; penjualan **belum dibuka**.
**Sumber utama:** landing page terbaru (20 Des), konfigurasi backend terbaru, APK 11 Des, dan dokumen konsep lama sebagai pembanding.

---

## 1. Ringkasan produk

RapiKan adalah aplikasi administrasi pribadi berbahasa Indonesia untuk Android. Pengguna menyimpan semua urusan pribadi dalam folder berwarna:

- Tugas & Catatan
- Kotak Sandi
- Loker Dokumen
- Tagihan & Pengingat
- Pinjaman
- Servis & Perawatan

Data disimpan di perangkat sendiri. Tidak ada akun cloud, tidak ada sinkronisasi, dan APK tidak meminta izin INTERNET. Ini adalah pembeda utama sekaligus batasannya: data aman dari server pihak lain, tetapi hilang jika HP hilang/rusak tanpa cadangan.

---

## 2. Masalah yang disasar

1. Sandi akun sekunder sering lupa dan tersebar.
2. Dokumen penting (KTP, KK, ijazah, STNK) tercecer di galeri.
3. Tenggat pajak, STNK, tagihan, dan langganan mudah terlewat.
4. Barang pinjaman dan riwayat servis kendaraan tidak tercatat.

Konsep lama juga menambahkan masalah garansi, patungan langganan, dan wardrobe digital. **Itu belum menjadi fitur khusus di aplikasi.**

---

## 3. Pengguna yang disasar

Dari konsep lama (belum divalidasi dengan data pengguna nyata):

- **Utama:** usia 20–35, pekerja kantoran/mahasiswa tingkat akhir, pengguna smartphone aktif.
- **Beachhead:** pemilik motor/mobil, karena masalah STNK, pajak, dan servis terasa mahal.

Tidak ada bukti riset pengguna atau angka konversi di file lokal. Angka target lama (retensi ≥40%, konversi ≥5%) adalah **target aspirasional**, bukan hasil.

---

## 4. Model bisnis TERBARU

### 4.1 Harga yang berlaku pada materi terbaru

**Rp15.000 sekali bayar** untuk aplikasi Android, tanpa langganan bulanan/tahunan, tanpa paket FREE/PLUS. Ini yang ditampilkan landing page terbaru (20 Des).

Konfigurasi backend memiliki mekanisme harga:

- `NORMAL_PRICE_IDR` default **15.000**
- `LAUNCH_PRICE_IDR` default **10.000** selama 14 hari peluncuran
- `PAYMENT_MODE` saat ini **sandbox**

Landing page terbaru menyatakan Rp15.000 sebagai harga final dan menyebut tidak ada paket peluncuran. Artinya, mekanisme harga peluncuran di kode perlu diselaraskan atau memang tidak dipakai. **Pembelian belum dibuka** karena Sumopod Live masih menunggu persetujuan KYC, jadi belum ada harga transaksi nyata.

### 4.2 Riwayat model harga (penting untuk audit)

| Tanggal / materi | Model | Harga |
|---|---|---|
| 19 Nov — `konsep-bisnis-rapikan.md` | Freemium + RapiKan+ | Rp15–25 ribu **per bulan** |
| 23 Nov — `rapikan-slide.html` / PDF | Freemium + premium + fee patungan | Rp29.000 **/bulan** atau Rp299.000 **/tahun** |
| 30 Nov — `backend/` + landing lama | Beli APK sekali | **Rp25.000** sekali bayar |
| 20 Des — landing & backend terbaru | Beli APK sekali | **Rp15.000** sekali bayar (pembelian ditutup) |

Ketiga model lama masih tersimpan di disk. **Jangan mencampurnya** saat presentasi: model yang terbaru adalah pembelian sekali bayar, bukan langganan.

### 4.3 Alur penjualan yang dirancang

1. Pengguna memilih paket dan mengisi nama + email.
2. Backend membuat pesanan dan QRIS SumoPod (sandbox saat ini; Live menunggu KYC).
3. Pembayaran diverifikasi lewat webhook bertanda tangan.
4. Pengguna mendapat link unduhan APK, maksimal 5 kali dalam 7 hari.
5. Admin dapat memantau pesanan dan rilis lewat dashboard.

Status: **dirancang dan dikodekan, belum live**. Tidak ada transaksi nyata yang dapat dibuktikan.

---

## 5. Saluran distribusi

- **Sekarang:** file APK langsung (belum di Play Store).
- **Direncanakan:** situs penjualan sendiri dengan checkout QRIS.
- **Belum ada:** Play Store, App Store, atau mitra distribusi.

Distribusi APK langsung berarti pengguna harus mengizinkan “pasang dari sumber tidak dikenal”. Landing page sudah menjelaskan langkah ini.

---

## 6. Keunggulan yang diklaim

Klaim dari konsep lama, belum diuji pasar:

- Semua kebutuhan administratif dasar dalam satu aplikasi berbahasa Indonesia.
- Data lokal, tanpa server, tanpa langganan.
- Antarmuka sederhana dan berorientasi orang awam.

Kelemahan yang harus diakui:

- Tidak ada sinkronisasi; pindah HP bergantung pada cadangan manual.
- Tidak ada OCR/otomatisasi; sebagian besar pencatatan manual.
- Aplikasi pesaing besar memiliki tim keamanan dan ekosistem yang lebih matang.

---

## 7. Biaya & operasional

Dokumen perencanaan biaya cloud ada di `Downloads` (`Rancangan_Biaya_Layanan_Cloud_RapiKan_*.docx/pdf`), tetapi angka di dalamnya belum diverifikasi dalam audit ini.

Arsitektur terbaru yang direncanakan:

- Cloudflare Workers (komputasi)
- Cloudflare D1 (database)
- Backblaze B2 sebagai target penyimpanan APK privat; Cloudflare R2 sebelumnya terkendala metode pembayaran (klarifikasi pemilik proyek)
- SumoPod (QRIS; Live menunggu KYC)
- Svix (verifikasi webhook)

Worker Production pernah di-deploy, tetapi source code lokal yang diaudit bukan salinan persis dari versi production.

Konfigurasi lokal terbaru memakai `STORAGE_DRIVER=b2` (bucket `rapikan-apk`), sementara kode masih mendukung driver R2 lama (`APK_BUCKET`). Jadi R2 dan B2 adalah dua hal berbeda: R2 adalah opsi lama yang terkendala metode pembayaran, B2 adalah target storage yang disiapkan.

Model sekali bayar berarti pendapatan tidak berulang, sementara biaya hosting, pembayaran, dan dukungan bisa berlanjut. Ini perlu diperhitungkan dalam harga final.

---

## 8. Status komersialisasi (fakta)

| Pertanyaan | Jawaban berbukti |
|---|---|
| Apakah produknya ada? | Ya, APK Android v1.0 |
| Apakah bisa dibeli sekarang? | **Tidak** — pembelian ditutup, mode sandbox, Sumopod Live menunggu KYC |
| Apakah sudah ada penjualan? | Tidak ada bukti transaksi nyata |
| Apakah sudah deploy? | Worker Production pernah di-deploy; source lokal tidak identik dan URL production tidak tercatat |
| Apakah sudah di Play Store? | Belum |
| Apakah harga sudah final? | Rp15.000 ditampilkan; mekanisme launch price masih ada di kode |

**Status Worker Production yang diperiksa 19 Des 2026:** Worker berhasil di-deploy; D1 Production terhubung; login admin lulus; APK release v1.0 tersedia; `DOWNLOAD_TOKEN_PEPPER` terpasang (nilai tidak dicatat); jumlah pesanan 0; payment mode Sandbox; penjualan belum dibuka; Sumopod Live menunggu hasil KYC.

Source Android terakhir 11 Des 2026 dan source backend lokal hingga 20 Des 2026, sehingga status production 19 Des belum tentu mencerminkan source terbaru.

---

## 9. Rekomendasi

1. Tetapkan **satu** model harga dan satu dokumen bisnis kanonik; arsipkan sisanya dengan label tanggal.
2. Buka penjualan hanya setelah APK rilis diuji di perangkat, versi production diverifikasi, dan KYC Sumopod disetujui.
3. Jelaskan dengan jujur bahwa data lokal berarti pengguna bertanggung jawab atas cadangan.
4. Jangan memakai angka proyeksi pendapatan lama sebagai hasil.
