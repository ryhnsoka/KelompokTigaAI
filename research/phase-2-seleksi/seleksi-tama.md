# Masalah & Solusi — Rumah Tangga & Kos

> Disusun dari 10 masalah riset Tama, dilengkapi analisis prioritas dan solusinya.

---

## 1. Masalah

1. Kebingungan memutuskan menu masak harian (keputusan berulang yang melelahkan) dengan bahan sisa di kulkas yang terbatas.
2. Sering membuang bahan makanan (sayur/buah) karena lupa kapan dibeli dan tiba-tiba sudah busuk di dalam kulkas.
3. Catatan belanja keluarga/kos tidak terpusat, sehingga terjadi pembelian barang ganda (suami dan istri membeli barang yang sama) atau ada yang terlewat.
4. Kesulitan melacak riwayat harga sembako atau barang kebutuhan sehari-hari untuk membandingkan swalayan/warung mana yang paling murah.
5. Pembagian tugas bersih-bersih tempat tinggal (antar teman sekos atau pasangan) tidak adil dan memicu konflik karena tidak terdokumentasi.
6. Kesulitan menakar porsi belanja mingguan yang akurat agar tidak *overbudget* dan bahan makanan tidak habis sebelum waktunya.
7. Susah mencari substitusi atau bahan pengganti saat resep asli membutuhkan bahan yang mahal atau tidak tersedia di warung terdekat.
8. Alat elektronik (AC, mesin cuci, kulkas) cepat rusak karena lupa jadwal servis rutin atau pembersihan berkala.
9. Tidak memiliki inventaris obat-obatan keluarga, sehingga panik saat sakit dan baru sadar obatnya sudah kedaluwarsa.
10. Pakaian sering luntur atau rusak karena tidak paham instruksi perawatan spesifik dari label bahan pakaian tersebut.

---

## 2. Analisis

Empat variabel penilaian — karena ide rumah tangga paling sering gagal bukan karena masalahnya tidak nyata, tapi karena frekuensinya rendah dan yang menanggung tidak mau bayar.

| Kode | Arti | Skala |
| :--- | :--- | :--- |
| **S** | Severity — seberapa sakit kalau tidak diselesaikan | 1–5 |
| **F** | Frekuensi — seberapa sering dirasakan | 1–5 |
| **W** | Willingness to pay — siapa yang bayar dan seberapa rela | 1–5 |
| **K** | Kompetisi — 5 = sepi pesaing & susah ditiru | 1–5 |

Skor akhir = rata-rata. **Di bawah 3,0 = fitur, bukan produk.**

| No | Masalah | S | F | W | K | Skor | Pesaing yang sudah ada |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | Bingung menu harian dari bahan sisa | 3 | 5 | 2 | 2 | 3,00 | Cookpad, Yummy, Resep Koki — gratis & besar |
| 2 | Food waste karena lupa tanggal beli | 4 | 4 | 3 | 4 | **3,75** | Nyaris tidak ada di Indonesia |
| 3 | Catatan belanja tidak terpusat | 3 | 5 | 2 | 1 | 2,75 | Google Keep, Notes, WhatsApp — gratis |
| 4 | Riwayat harga sembako | 4 | 4 | 4 | 5 | **4,25** | Tidak ada yang serius; data tersebar di grup WA |
| 5 | Bagi tugas bersih-bersih tidak adil | 3 | 3 | 2 | 4 | 3,00 | OurHome, Sweepy — tidak lokal, adopsi rendah |
| 6 | Takar porsi belanja mingguan | 3 | 4 | 3 | 4 | 3,50 | Tidak ada; orang pakai feeling |
| 7 | Cari substitusi bahan resep | 3 | 3 | 2 | 2 | 2,50 | ChatGPT sudah menjawab gratis |
| 8 | Lupa jadwal servis alat elektronik | 4 | 2 | 4 | 4 | 3,50 | Tidak ada; andalkan ingatan/stiker |
| 9 | Inventaris obat + kedaluwarsa | 4 | 2 | 3 | 5 | 3,50 | Tidak ada di Indonesia |
| 10 | Perawatan pakaian dari label | 2 | 3 | 1 | 3 | 2,25 | Google Lens sudah bisa baca label |

### Temuan penting

- **Paling real secara pasar: #4 riwayat harga sembako (4,25).** Harga sembako naik-turun dan setiap rumah tangga peduli, tapi belum ada produk lokal yang serius — skornya tinggi justru karena kompetisinya kosong.
- **Paling realistis dibangun: #2 + #6 food waste & porsi belanja (3,75 / 3,50).** Tidak butuh data eksternal, cukup input pengguna, dan hasilnya langsung terasa.
- **Perangkap: #1, #7, #10.** Kelihatan menarik, tapi sudah dimakan pemain gratis/AI — Cookpad, ChatGPT, dan Google Lens.
- **Pain termahal tapi jarang: #8 dan #9.** Nilainya besar (servis AC Rp300–800 rb, risiko kesehatan), tapi hanya terasa 2–4 kali setahun sehingga retensi sulit kalau berdiri sendiri.
- **Perekat sosial: #3 dan #5.** Fitur yang dipakai bersama (pasangan/teman kos) punya retensi lebih tinggi karena ada biaya sosial untuk berhenti.

### Pola besar: 3 klaster

| Klaster | Masalah | Inti | Nilai pengguna |
| :--- | :--- | :--- | :--- |
| **Dapur** | 1, 2, 6, 7 | Uang & waktu di dapur | Hemat Rp300–800 rb/bulan dari food waste |
| **Belanja** | 3, 4 | Koordinasi & harga | Hemat 5–10% belanja bulanan |
| **Rumah** | 5, 8, 9, 10 | Perawatan & keadilan tugas | Hindari biaya besar & konflik |

Menjual ketiganya sekaligus = aplikasi all-in-one yang tidak fokus. Yang benar: **satu klaster dulu, dua lainnya jadi alasan bertahan.**

---

## 3. Solusi

| No | Solusi | Bentuk konkret | Prioritas |
| :--- | :--- | :--- | :--- |
| 1 | **Menu dari isi kulkas** | Foto isi kulkas, aplikasi menampilkan resep yang bahan utamanya sudah tersedia; bahan paling cepat rusak jadi prioritas menu | MVP |
| 2 | **Pelacak kedaluwarsa** | Scan struk belanja, item & tanggal masuk otomatis, pengingat H-3 dan H-1, saran "masak ini dulu" | **MVP inti** |
| 3 | **Daftar belanja bersama** | Satu daftar real-time untuk pasangan/teman kos dengan status "sudah dibeli oleh ..." | MVP |
| 4 | **Buku harga komunitas** | Harga terkumpul dari struk pengguna (opt-in), grafik 30/90 hari per warung, notifikasi selisih harga | Fase 2 |
| 5 | **Roster tugas + bukti** | Rotasi tugas otomatis, foto sebelum-sesudah, skor keadilan per anggota | Fase 3 |
| 6 | **Kalkulator porsi belanja** | Estimasi kg/liter per orang per minggu, otomatis jadi daftar belanja dengan batas budget | MVP |
| 7 | **Basis substitusi lokal** | Daftar pengganti bahan (bawang merah ke bawang bombay) beserta dampak rasa dan tekstur | Fase 2 |
| 8 | **Buku servis alat** | Jadwal perawatan per alat (AC 3 bulan, kuras tangki 6 bulan), riwayat servis, kontak teknisi | Fase 2 |
| 9 | **Lemari obat digital** | Catat obat + kedaluwarsa, profil per anggota keluarga, pengingat minum | Fase 2 |
| 10 | **Asisten label pakaian** | Scan label, instruksi perawatan diterjemahkan ke bahasa Indonesia sederhana | Fase 3 |

### Alur MVP yang disarankan

1. **Scan struk belanja** → item dan tanggal masuk otomatis
2. **Beranda "3 bahan ini harus dipakai minggu ini"** → resep yang memakainya
3. **Daftar belanja mingguan otomatis** → dari resep + budget yang sudah ditentukan

Alasan urutan: solusi 2 memberi alasan membuka aplikasi **setiap hari**, solusi 3 memberi alasan **mengajak orang lain** (viral loop tanpa iklan), dan solusi 4 menjadi *hook* marketing setelah basis pengguna cukup.

---

## 4. Catatan prioritas

- **MVP paling realistis:** solusi 2, 6, dan 3 dalam satu alur "scan struk, jangan buang bahan, belanja bersama" — frekuensi harian dan tidak butuh data pihak ketiga.
- **Pembeda terkuat:** solusi 4, tetapi baru layak setelah ada basis pengguna untuk mengumpulkan data harga.
- **Pelengkap, bukan produk utama:** solusi 1, 7, dan 10 — sudah banyak alternatif gratis (aplikasi resep, AI chat, Google Lens).

## 5. Risiko utama

| Risiko | Dampak | Mitigasi |
| :--- | :--- | :--- |
| Retensi rendah (app rumah tangga mudah di-uninstall) | Fatal | Mulai dari solusi 2 yang dipakai harian, bukan 8/9 yang tahunan |
| OCR struk gagal (struk thermal pudar) | Fatal untuk MVP | Mode input manual 10 detik + scan sebagai bonus |
| Data harga butuh massa pengguna | Fase 2 gagal | Jangan jadikan fitur utama sebelum 10 rb pengguna |
| Pesaing gratis (Cookpad, ChatGPT) | Sedang | Jangan jual "resep" — jual "bahan Anda tidak terbuang" |
| Overlap dengan konsep RapiKan (Iqbal) | Sedang | RapiKan = administrasi; ini = konsumsi harian. Bisa jadi modul terpisah |
