# Workspace Proyek: Royhan - Prototipe Web Reda

## Informasi Anggota & Produk
- **Nama:** Muhammad Royhan AFN
- **NIM:** 12010224130039
- **Mata Kuliah:** Bisnis Digital (2024), Kelompok 3
- **Bidang:** Kesehatan, Kebugaran, dan Kesejahteraan Mental
- **Nama Prototipe:** **Reda** (*Micro-Journaling* & Pelacak Emosi/Pemicu Malam ala Daylio)

---

## Alur Dokumentasi & Prototipe (Fase 1 sampai Implementasi)

Seluruh berkas di bawah ini saling terhubung satu garis lurus dari daftar masalah awal hingga prototipe web:

| Tahap | Berkas | Ringkasan |
| :---: | :--- | :--- |
| **Fase 1** | [`ide-royhan-kesehatan.md`](../../research/phase-1-50-ide/ide-royhan-kesehatan.md) | Daftar 10 masalah kesehatan fisik, kebugaran, dan kesejahteraan mental harian usia 18-30 tahun. |
| **Fase 2** | [`seleksi-royhan.md`](../../research/phase-2-seleksi/seleksi-royhan.md) | Telaah 28 artikel jurnal DOI Crossref & SKI 2023 Kemenkes RI, matriks pembobotan 5 prioritas, serta keputusan akhir memilih **Masalah #4 (Reda)**. |
| **Fase 3** | [`riset-kompetitor-royhan.html`](../../research/phase-3-competitor-analysis/riset-kompetitor-royhan.html) | Analisis 10 kompetitor (7 global seperti Daylio, How We Feel, Finch, Stoic., Rosebud & 3 lokal seperti Riliv, Bicarakan.id, KALM), matriks fitur, peta posisi, dan cetak biru MVP. |
| **Prototipe** | [`index.html`](./index.html) | Aplikasi web mandiri **Reda** (HTML, CSS, dan JavaScript murni tanpa dependensi server). |
| **Video Demo** | [`assets/demo-reda.mp4`](./assets/demo-reda.mp4) | Video panduan penggunaan interaktif (1080p, ~35 detik) menampilkan alur check-in, riwayat + undo, pola N-of-1, napas 4-7-8, ringkasan A4, dan pergantian tema. |

---

## Fitur Inti Prototipe Reda

1. **Check-in Satu Layar Ringkas ala Daylio (<60 detik):** Pilih 1 dari 5 ikon suasana hati, jam bersiap tidur, serta *chip* pemicu lokal Indonesia (kopi sore, telat makan/pedas, maag, sakit kepala, tugas menumpuk, macet, kurang tidur, gulir medsos lewat 23.00, hingga olahraga ringan).
2. **Pengurai Pikiran Malam (Suara / Teks):** Dukungan dikte suara bahasa Indonesia (`Web Speech API`) dengan cadangan ketik singkat yang memisahkan beban ke *"Bisa diurus besok pagi"* (otomatis muncul sebagai kartu langkah kecil besok) dan *"Di luar kendali malam ini"*, ditambah 1 baris syukur singkat.
3. **Kalender Warna Mood & Riwayat Filter:** Kalender bulanan ala Daylio yang bisa diklik per tanggal, dilengkapi filter berdasarkan suasana hati maupun pemicu serta tombol ubah dan hapus catatan.
4. **Analisis Pola Pemicu Pribadi (N-of-1) & Efek H+1:** Grafik tren 14 catatan terakhir, pemeringkatan otomatis pemicu yang paling sering hadir di malam gelisah/cemas, kebiasaan penenang, serta dampak tidur larut terhadap kondisi keesokan hari.
5. **Ringkasan 1 Halaman untuk Psikolog & Privasi Local-First:** Data contoh 14 hari langsung tersedia untuk demo (dapat direset 1 klik), cetak/simpan PDF 1 halaman siap konsultasi, ekspor/impor cadangan `.json`, panduan napas 4-7-8, tema otomatis mengikuti sistem perangkat (Terang/Gelap), serta pagar etis non-klinis dan akses cepat Layanan SEJIWA `119 ext. 8`.

---

## Cara Menjalankan & Menguji Lokal

Prototipe **Reda** berjalan 100% di sisi peramban tanpa perlu instalasi paket atau basis data agar tetap terisolasi dari aplikasi utama di `projects/rapikan/`:

1. **Cara tercepat:** Buka langsung berkas `projects/royhan/index.html` di Google Chrome, Microsoft Edge, atau Firefox.
2. **Atau lewat server lokal ringan:**
   ```bash
   python -m http.server 8080 --directory projects/royhan
   ```
   Lalu buka `http://localhost:8080`.
3. **Alur uji cepat:**
   - Cek tab **Kalender & Riwayat**, **Pola Pemicu**, dan **Ringkasan Psikolog & Privasi** yang sudah terisi data contoh 14 hari.
   - Uji tombol **Mulai Bersih** atau tambahkan check-in baru di tab **Check-in Malam**, lalu coba **Napas 4-7-8**, **Cetak / Simpan PDF 1 Halaman**, dan **Ekspor Cadangan (.json)**.
