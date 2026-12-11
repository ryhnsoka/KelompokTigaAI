# Arsitektur & Alur Data — BagiRata

Ringkasan teknis supaya manusia maupun agen AI bisa cepat memahami cara kerja aplikasi tanpa membaca seluruh `app.js`.

## 1. Prinsip Dasar

- **Tanpa backend & tanpa database.** Semua state sesi hidup di `localStorage` browser pemilik sesi.
- **Berbagi lewat URL.** Data sesi dikodekan ke dalam hash URL, bukan disimpan di server.
- **Satu fungsi server.** `api/license.js` hanya memverifikasi tanda tangan kode lisensi; tidak menyimpan apa pun.
- **Static hosting.** `public/` disajikan apa adanya oleh Vercel.

## 2. Peta File & Tanggung Jawab

| File | Isi | Boleh diubah? |
|---|---|---|
| `public/index.html` | Landing page + seluruh markup aplikasi (satu halaman) | Ya, hati-hati pada id/atribut yang dipakai `app.js` |
| `public/assets/app.js` | UI, render, penyimpanan state, share/klaim, OCR, aktivasi lisensi, ekspor | Ya |
| `public/assets/logic.js` | Fungsi murni tanpa DOM: perhitungan, parse struk, encode/decode, merge | Ya — **setiap perubahan wajib disertai tes** |
| `public/assets/app.css` | Desain responsif + gaya cetak | Ya |
| `public/assets/config.js` | Harga, admin WA, rekening, endpoint lisensi, URL situs | Ya (data publik saja) |
| `public/assets/qrcode.min.js` | Library QR pihak ketiga (MIT), di-vendor | Jangan |
| `api/license.js` | Vercel Function verifikasi lisensi | Ya |
| `scripts/serve.cjs` | Server lokal: `public/` + `/api/license` | Ya |
| `scripts/generate-license.cjs` | Generator kode lisensi (khusus admin) | Ya |
| `tests/logic.test.cjs` | Tes `logic.js` via `node --test` | Ya |

`logic.js` memakai pola UMD sederhana: di browser menempel ke `window`, di Node diekspor lewat `module.exports` — itulah sebabnya ia bisa diuji tanpa browser.

## 3. Alur Utama

```text
Pemilik sesi                          Teman
-----------                          -----
input item / OCR struk
  │
  ├─ hitung pembagian (logic.js)
  │
  ├─ bagikan link  #s=<state> ───────► buka link → klaim item
  │                                       │
  │                                       └─ kirim link  #c=<claims>
  │                                              │
  └─ tempel link #c → merge klaim ◄───────────────┘
        │
        └─ ringkasan + QRIS/WhatsApp
```

1. **Buat sesi** — item, harga, service, PB1, diskon, peserta.
2. **Hitung** — `logic.js` membagi per item, menambah service & pajak proporsional, membulatkan dengan metode sisa terbesar, dan memperingatkan item yang belum diklaim.
3. **Bagikan** — `location.hash = '#s=' + b64url(state)`; halaman yang sama mendeteksi `#s=` dan menampilkan mode klaim.
4. **Klaim balik** — teman menghasilkan `#c=<claims>`; pemilik membuka link itu dan klaim digabungkan.
5. **Rekap** — teks WhatsApp 1-klik; QRIS dan ekspor CSV hanya aktif dengan lisensi.

## 4. Format Payload URL

| Prefix | Isi | Fungsi |
|---|---|---|
| `#s=` | Snapshot state sesi (item, peserta, pajak, diskon) | Berbagi sesi ke teman |
| `#c=` | Daftar klaim (peserta → item) | Mengembalikan klaim ke pemilik |

Encoding memakai JSON → base64url. Karena berada di hash, payload tidak pernah dikirim ke server dan tidak muncul di log akses.

## 5. Model Lisensi

- Kode berbentuk `BR1.<base64url(payload)>.<hmac>`; payload berisi versi, nama, nomor pesanan, dan waktu terbit.
- `api/license.js` menghitung HMAC-SHA256 dengan `LICENSE_SECRET` lalu membandingkan secara konstan-waktu.
- Respons: `200 {valid:true,...}` untuk kode sah, `401` untuk tidak sah, `503` bila secret belum diatur.
- Setelah aktivasi, hasil disimpan di `localStorage` (per browser/per perangkat).
- Yang dikunci untuk mode demo: QRIS, ekspor CSV, dan banner demo. Perhitungan serta berbagi tetap gratis.

## 6. Penyimpanan di Browser

| Key | Isi |
|---|---|
| state sesi | item, peserta, klaim, pengaturan pajak/diskon |
| lisensi | nama, nomor pesanan, waktu terbit |

Tidak ada cookie, tidak ada pelacakan, tidak ada sinkronisasi antar perangkat.

## 7. OCR

Tesseract.js dimuat dari CDN saat pengguna memilih foto. Hasil pembacaan diisi ke form sebagai saran, bukan kebenaran final — pengguna selalu bisa mengoreksi. `logic.js` menyediakan parser untuk format struk Indonesia (pemisah ribuan titik dan desimal koma).

## 8. Konvensi Pengembangan

- Gaya kode: ES5-ish di `app.js` (fungsi & `var`) demi kompatibilitas; `logic.js` tetap murni dan mudah diuji.
- Setiap perubahan pada `logic.js` harus disertai tes baru di `tests/logic.test.cjs` lalu jalankan `npm test`.
- Jangan menambah dependensi runtime baru tanpa alasan kuat — situs sengaja tanpa build step.
- Jangan menaruh file kerja, secret, atau script admin di `public/`.
