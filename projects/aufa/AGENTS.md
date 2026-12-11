# AGENTS.md — BagiRata (`projects/aufa`)

Panduan untuk agen AI yang bekerja di folder ini. Baca file ini dulu sebelum mengubah apa pun.

## 0. Fakta Singkat

| Item | Nilai |
|---|---|
| Produk | **BagiRata** — web app patungan/bagi tagihan makan |
| Nama situs terpasang | **bagiratadong** |
| URL produksi | <https://bagiratadong.vercel.app> |
| Model bisnis | **Satu kali bayar Rp49.000 (lifetime)** — tanpa langganan/paket/iklan |
| Stack | HTML + CSS + JS vanilla, **tanpa build step**, 1 Vercel Function |
| Root deploy | `projects/aufa`, Output Directory `public` |
| Repo | <https://github.com/ryhnsoka/KelompokTigaAI> |

## 1. Batasan Kerja

1. **Scope:** hanya ubah file di dalam `projects/aufa/`. Jangan menyentuh `research/`, `src/`, `public/` milik RapiKan di root, atau folder `projects/` lain.
2. **Model bisnis tidak boleh diubah:** satu pembayaran lifetime. Jangan menambah langganan, micro-pass, paket Pro/B2B, iklan, atau paywall baru.
3. **Tanpa framework/build:** jangan menambahkan Vite/React/Next/Tailwind atau `node_modules` ke folder ini. Situs harus tetap bisa dibuka sebagai file statis.
4. **Tanpa backend baru:** satu-satunya endpoint server adalah `api/license.js`. Jangan menambah database, auth, atau API baru tanpa diminta eksplisit.
5. **Secrets:** jangan pernah menulis `LICENSE_SECRET`, nomor rekening asli, atau nomor WA asli ke repo. Semua lewat environment variable.
6. **Git:** jangan `git push` ke `main` tanpa persetujuan pemilik repo. Branch anggota: `work/<nama>`.

## 2. Peta Folder

```text
projects/aufa/
├── public/        # SATU-SATUNYA folder yang disajikan ke pengunjung
│   ├── index.html
│   ├── bagirata.html
│   ├── assets/{app.css, app.js, logic.js, config.js, qrcode.min.js, favicon.svg}
│   └── laporan-seleksi-bagirata.{html,pdf}
├── api/license.js          # Vercel Function
├── scripts/                # serve.cjs (dev lokal), generate-license.cjs (admin)
├── tests/logic.test.cjs    # 16 tes
├── docs/                   # DEPLOY.md, ARSITEKTUR.md
├── vercel.json             # outputDirectory: public + header keamanan
└── README.md
```

Jika menambah file baru, letakkan sesuai peran:
- tampil ke pengguna → `public/`
- endpoint server → `api/`
- alat bantu developer/admin → `scripts/`
- tes → `tests/`
- dokumentasi → `docs/`

## 3. Tanggung Jawab Tiap File

| File | Tanggung jawab | Catatan |
|---|---|---|
| `public/index.html` | Markup landing + aplikasi | Jangan hapus/ubah `id` yang dipakai `app.js` |
| `public/assets/app.js` | UI, render, state, share/klaim, OCR, lisensi, ekspor | Gaya ES5-ish (`var`, `function`) |
| `public/assets/logic.js` | Fungsi murni: hitung, parse struk, encode/decode, merge | **Wajib disertai tes** bila diubah |
| `public/assets/config.js` | Harga, `waAdmin`, rekening, endpoint, `siteUrl` | Data publik saja |
| `public/assets/app.css` | Desain responsif + gaya cetak | — |
| `api/license.js` | Verifikasi HMAC kode lisensi | Jangan log isi kode |
| `scripts/serve.cjs` | Server lokal: `public/` + `/api/license` | Ikuti perilaku Vercel |
| `scripts/generate-license.cjs` | Membuat kode lisensi untuk pembeli | Khusus admin |
| `tests/logic.test.cjs` | Tes `logic.js` | Jalankan sebelum commit |

## 4. Perintah

```bash
cd projects/aufa
npm run dev      # http://localhost:4173 (public/ + /api/license)
npm test         # 16 tes logika, tanpa browser
npm run license -- "Nama" "INV-001"   # butuh LICENSE_SECRET
npm run deploy   # vercel deploy --prod --yes --scope bagirata
```

## 5. Alur Data (ringkas)

- State sesi 100% di `localStorage`; tidak ada database.
- Berbagi sesi: `#s=<base64url(state)>`; klaim balik: `#c=<claims>`.
- Hash URL tidak pernah dikirim ke server.
- Detail lengkap: [`docs/ARSITEKTUR.md`](docs/ARSITEKTUR.md).

## 6. Saat Menambah Fitur

1. Logika perhitungan baru → taruh di `logic.js`, tambah tes, jalankan `npm test`.
2. UI baru → `index.html` + `app.js` + `app.css`, ikuti struktur komponen yang sudah ada.
3. Fitur berbayar hanya jika diminta eksplisit; default tetap tersedia di mode demo.
4. Perbarui `README.md` (bagian fitur) dan `docs/ARSITEKTUR.md` bila alur berubah.
5. Deploy dan verifikasi: halaman `/` terbuka, `/api/license` menjawab.

## 7. Definition of Done

- [ ] `npm test` lulus.
- [ ] Situs tetap tanpa build step dan tanpa dependensi baru.
- [ ] Tidak ada secret/credential di repo.
- [ ] `README.md`/`docs` diperbarui bila perilaku berubah.
- [ ] Deploy sukses dan URL produksi merespons `200`.
