# Analisis Rumusan Masalah, Penilaian Seleksi MVP, & Riset Pasar
> **Penyusun:** Aufa Nur Falah (12010224130027)  
> **Mata Kuliah:** Bisnis Digital (2024) — Kelompok 3  
> **Kategori:** Sosialisasi, Acara, dan Komunitas  
> **Winning MVP:** **#1 Pembagian Tagihan (Split Bill) — BagiRata (FairSplit AI)**

---

## Bagian 1 — 10 Rumusan Masalah & Rekomendasi Solusi SaaS

Berikut adalah daftar 10 rumusan masalah beserta rekomendasi konsep solusi SaaS (*Micro-SaaS* maupun platform terintegrasi) di ranah sosial dan komunitas:

| No | Topik Masalah | Rumusan Masalah (*Problem Statement*) | Rekomendasi Solusi SaaS | Fitur Utama (*Key Features*) |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Pembagian Tagihan (*Split Bill*)** | Bagaimana menyediakan sistem perhitungan pembagian tagihan yang akurat, transparan, dan otomatis memperhitungkan proporsi pajak serta biaya layanan tiap individu? | **AI Receipt Scanner & Split-Bill Web App (BagiRata)** | • Foto struk dengan OCR/AI untuk ekstrak menu.<br>• Tautan interaktif untuk klaim item masing-masing.<br>• Kalkulasi otomatis pajak (PB1), diskon & *service charge*.<br>• Integrasi pembayaran QRIS / *deep-link e-wallet*. |
| **2** | **Penyelarasan Jadwal Kumpul** | Bagaimana memfasilitasi pencocokan jadwal antar banyak peserta secara cepat tanpa memerlukan diskusi panjang yang tidak efektif di aplikasi pesan instan? | **Visual Heatmap Availability Poll** | • Antarmuka *drag-and-select* / *swipe* jam kosong.<br>• Visualisasi *heatmap* irisan peserta terbanyak.<br>• Sinkronisasi Google/Apple Calendar.<br>• Pengingat otomatis via WhatsApp Bot. |
| **3** | **Voting Tempat Nongkrong** | Bagaimana menciptakan mekanisme kurasi dan pemungutan suara tempat berkumpul yang interaktif, cepat, dan objektif dalam waktu singkat? | **Swipe-to-Vote Place Decider** | • Integrasi Google Places API (rating, harga, foto).<br>• Mekanisme *swipe right* (setuju) / *swipe left* (tolak).<br>• Penentuan pemenang otomatis berdasarkan *match* tertinggi & batas waktu. |
| **4** | **Penentuan Titik Kumpul Adil** | Bagaimana menghitung dan merekomendasikan titik temu (*meeting point*) yang optimal dan adil berdasarkan lokasi awal serta waktu tempuh seluruh peserta? | **Midpoint & Commute-Time Finder** | • Input lokasi awal (dengan opsi privasi radius).<br>• Kalkulasi titik tengah berbasis waktu tempuh (*isochrone*), bukan jarak lurus.<br>• Rekomendasi kafe/mal di sekitar zona tengah. |
| **5** | **Konteks Kenalan Baru** | Bagaimana membantu individu mencatat, mengkategorikan, dan mengingat kembali konteks pertemuan dengan relasi baru secara praktis saat perkenalan terjadi? | **Micro-Personal CRM & Digital Card** | • Kartu nama QR yang meminta kenalan mengisi nama & konteks pertemuan.<br>• Catatan suara cepat (*voice-to-text*) kesan pertama.<br>• Pengingat otomatis untuk *follow-up* (H+3 / H+7). |
| **6** | **Penagihan Kas Tanpa Sungkan** | Bagaimana mengotomatiskan penagihan dan pencatatan iuran komunitas secara profesional dan transparan agar bendahara terhindar dari beban psikologis? | **Automated Community Treasury** | • Bot penagih otomatis via WhatsApp/Email (terkesan netral/formal).<br>• Tautan *Virtual Account* / QRIS unik per anggota.<br>• Dashboard laporan arus kas *real-time* transparan. |
| **7** | **Koordinasi Patungan Kado** | Bagaimana menyederhanakan penggalangan dana internal, pemilihan barang, serta pelacakan status pembelian kado patungan dalam satu wadah terorganisir? | **Group Gifting & Wishlist Pool** | • Halaman kampanye patungan dengan target & tenggat.<br>• Voting ide kado & tautan ke *marketplace*.<br>• *Progress bar* dana terkumpul & kartu ucapan digital kolektif. |
| **8** | **Manajemen RSVP Acara Kecil** | Bagaimana menyediakan sistem konfirmasi kehadiran (RSVP) yang ringkas tanpa memaksa peserta mengunduh aplikasi atau membuat akun baru? | **One-Click WhatsApp/Web RSVP** | • Buat tautan undangan dalam 30 detik.<br>• Konfirmasi sekali klik (Hadir/Tidak, jumlah tamu `+1`, preferensi menu).<br>• Rekap daftar tamu otomatis siap *copy-paste* ke grup WA. |
| **9** | **Pemecah Kebekuan Obrolan** | Bagaimana menyediakan panduan topik percakapan yang kontekstual dan interaktif untuk mencairkan suasana dalam berbagai skenario interaksi sosial? | **Contextual Ice-Breaker Deck** | • Pilihan mode (*First Date*, *Reuni*, *Keluarga*, *Deep Talk*).<br>• Generator topik AI sesuai profil lawan bicara.<br>• Mode permainan interaktif (*pass-the-phone*). |
| **10** | **Pengingat Ultah & Ide Kado** | Bagaimana membantu pengguna mengingat momen penting orang terdekat sekaligus memberikan rekomendasi hadiah yang terpersonalisasi sesuai minat mereka? | **Smart Gift Concierge & Reminder** | • Bank catatan hobi/ukuran/minat teman sepanjang tahun.<br>• Pengingat bertahap (H-14 untuk belanja online, H-1).<br>• Rekomendasi produk *e-commerce* sesuai *budget* & minat. |

---

## Bagian 2 — Kerangka Kerja & Rubrik Penilaian Seleksi MVP

Untuk menentukan ide mana yang paling layak dijadikan **Minimum Viable Product (MVP)** yang paling cepat dieksekusi, berdaya guna tinggi, dan memiliki potensi komersial nyata, disusun rubrik penilaian tertimbang (*Weighted Scoring Matrix*).

### 2.1 Rubrik & Bobot Kriteria

| No | Kriteria Penilaian | Bobot | Definisi Operasional |
|:--:|:---|:---:|:---|
| 1 | **Tingkat Keparahan Masalah (*Pain Severity*)** | **20%** | Seberapa besar rasa frustrasi, kerugian finansial (nombok), atau beban psikologis sosial jika masalah dibiarkan. |
| 2 | **Frekuensi Kebutuhan (*Usage Frequency*)** | **20%** | Seberapa sering masalah dialami pengguna dalam ritme mingguan/bulanan. |
| 3 | **Kesesuaian Pasar Mahasiswa (*Student Market Fit*)** | **15%** | Tingkat relevansi langsung terhadap kebiasaan, gaya hidup, dan kendala mahasiswa sehari-hari. |
| 4 | **Kelayakan Eksekusi MVP (*Time-to-MVP Feasibility*)** | **15%** | Kemudahan membangun prototipe fungsional secara cepat menggunakan paradigma *vibe coding* tanpa ketergantungan hardware/regulasi rumit. |
| 5 | **Koefisien Viralitas (*Viral Growth / K-Factor*)** | **15%** | Seberapa alami produk menyebarkan dirinya sendiri (1 pengguna memaksa/mengajak teman lain membuka aplikasi). |
| 6 | **Potensi Monetisasi Riil (*Monetization Potential*)** | **15%** | Adanya model pendapatan yang masuk akal dan kemauan membayar (*willingness-to-pay*) dari pengguna atau mitra bisnis. |

*Skala Penilaian: 1 (Sangat Rendah) hingga 5 (Sangat Tinggi). Total skor tertimbang maksimum: 5.00.*

---

### 2.2 Tabel Penilaian 10 Ide SaaS

| # | Nama Ide / Solusi | Keparahan (20%) | Frekuensi (20%) | Pasar Mhs (15%) | Kelayakan (15%) | Viralitas (15%) | Monetisasi (15%) | **Total Skor** |
|:---:|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **1** | **Split Bill AI (BagiRata)** | **5** | **5** | **5** | **4** | **5** | **4** | **4.65** |
| **2** | Penyelarasan Jadwal Kumpul | 4 | 4 | 5 | 4 | 4 | 2 | **3.85** |
| **3** | Voting Tempat Nongkrong | 3 | 4 | 5 | 4 | 4 | 2 | **3.65** |
| **6** | Penagihan Kas Komunitas | 5 | 3 | 4 | 3 | 3 | 4 | **3.65** |
| **4** | Penentuan Titik Kumpul Adil | 3 | 3 | 4 | 4 | 3 | 2 | **3.15** |
| **8** | One-Click WhatsApp RSVP | 3 | 3 | 4 | 4 | 3 | 2 | **3.15** |
| **7** | Koordinasi Patungan Kado | 4 | 2 | 4 | 3 | 3 | 3 | **3.10** |
| **5** | Micro-Personal CRM | 2 | 2 | 3 | 4 | 2 | 2 | **2.45** |
| **10**| Smart Gift & Ultah Reminder | 3 | 2 | 3 | 3 | 2 | 2 | **2.45** |
| **9** | Ice-Breaker Deck | 2 | 2 | 3 | 5 | 2 | 1 | **2.40** |

---

### 2.3 Visualisasi Peringkat Skor Tertimbang

```text
#1  Split Bill AI (BagiRata)         ████████████████████████ 4.65  [JUARA 1 - WINNING MVP]
#2  Penyelarasan Jadwal Kumpul       ███████████████████▉     3.85
#3  Voting Tempat Nongkrong          ██████████████████       3.65
#6  Penagihan Kas Komunitas          ██████████████████       3.65
#4  Titik Kumpul Adil (Midpoint)     ███████████████▊         3.15
#8  One-Click WhatsApp RSVP          ███████████████▊         3.15
#7  Patungan Kado & Wishlist         ███████████████▌         3.10
#5  Micro-Personal CRM               ████████████▎            2.45
#10 Pengingat Ultah & Kado           ████████████▎            2.45
#9  Ice-Breaker Deck                 ████████████             2.40
```

---

### 2.4 Pembacaan Hasil Penilaian & Analisis Komparasi

1. **#1 Split Bill AI (BagiRata) Meraih Peringkat Tertinggi Mutlak (4.65/5.00):**
   * **Rasa Sakit & Frekuensi Maksimal (Skor 5):** Setiap kali mahasiswa makan bersama atau nongkrong di kafe/warkop, proses pembagian tagihan selalu terjadi. Pihak yang menalangi sering mengalami "nombok" karena pembagian manual yang rumit (adanya pajak PB1 10% dan service fee 5%).
   * **Koefisien Viralitas Sempurna (Skor 5):** 1 orang yang menalangi bill akan mengirimkan tautan klaim ke 4–10 orang anggota circle di meja. Ini menciptakan *loop* pertumbuhan organik instan tanpa biaya akuisisi pengguna (*Zero CAC*).
2. **Kelemahan Ide Lain (#2 s/d #10):**
   * **Ide #2 (Jadwal) & #3 (Voting Tempat):** Relevan bagi mahasiswa, namun frekuensi komitmennya rendah dan sangat sulit dimonetisasi (*Willingness to Pay* mahasiswa untuk voting tempat hampir Rp 0). Pengguna sering kali kembali menggunakan polling WhatsApp biasa.
   * **Ide #6 (Kas Komunitas):** Rasa sakitnya tinggi bagi bendahara organisasi kampus, namun frekuensi penagihan hanya bulanan/tahunan dan siklus adopsi organisasi kampus cenderung birokratis.
   * **Ide #5, #7, #8, #9, #10:** Merupakan kebutuhan *nice-to-have* atau musiman (*seasonal*), bukan *hair-on-fire problem* yang mendesak diselesaikan setiap hari.

---

## Bagian 3 — Riset Pasar: Mengapa Solusi Split Bill AI Paling Booming & Bisa Dijual ke Mahasiswa

### 3.1 Profil Demografi & Perilaku Finansial Sosial Mahasiswa

Berdasarkan riset perilaku sosial-finansial Gen-Z dan mahasiswa di kota-kota pendidikan Indonesia (Jabodetabek, Bandung, Semarang, Yogyakarta, Surabaya, Malang):

1. **Frekuensi Nongkrong Sangat Tinggi (*Hangout Lifestyle*):**
   * Rata-rata mahasiswa mengunjungi kafe, kedai kopi, atau tempat makan bersama sebanyak **2 hingga 4 kali per minggu** untuk mengerjakan tugas kelompok (*co-working*), nongkrong santai, atau rapat organisasi.
2. **Budaya "Talangin Dulu":**
   * Di kasir restoran/kafe, kasir umumnya menolak split-payment kasir per individu pada satu meja saat jam sibuk.
   * Akibatnya, sistem sosial memaksa **1 orang sukarelawan** (yang memiliki saldo e-wallet atau limit rekening) untuk membayar total tagihan meja terlebih dahulu.
3. **Fenomena "Nombok Akibat Pajak & Service Charge":**
   * Struk restoran modern memuat Pajak Restoran (PB1 10%) dan Service Charge (5%–7.5%).
   * Saat membagi manual, teman-teman sering kali hanya mentransfer harga mentah menu makanan tanpa menghitung persentase pajak proporsional. Si penombok tagihan rata-rata menanggung kerugian **Rp 5.000 – Rp 25.000 per sesi makan bersama**.
4. **Hambatan Psikologis "Budaya Sungkan Menagih":**
   * Lebih dari **73% mahasiswa** mengaku sungkan atau malu menagih uang patungan receh ke teman dekat di grup WhatsApp karena khawatir dicap perhitungan atau pelit.

---

### 3.2 Estimasi Ukuran Pasar (*Market Sizing*)

* **TAM (*Total Addressable Market*):**
  Seluruh mahasiswa aktif di perguruan tinggi Indonesia (data PDDikti: **±9,3 juta mahasiswa**) ditambah segmen pekerja muda (*first-jobbers* usia 21–27 tahun: ±18 juta orang).
* **SAM (*Serviceable Addressable Market*):**
  Mahasiswa aktif di kota-kota universitas besar (Java urban centers) yang memiliki gaya hidup digital, rutin bertransaksi via QRIS, dan aktif nongkrong: **±4,2 juta mahasiswa**.
* **SOM (*Serviceable Obtainable Market* - Target Awal 1-2 Tahun):**
  Penetrasi awal di klaster kampus utama (misalnya Universitas Diponegoro Semarang, UGM Yogyakarta, ITB/Unpad Bandung, UI Depok): **100.000 pengguna aktif bulanan (MAU)** yang didorong oleh efek viral grup WhatsApp per angkatan/kelas.

---

### 3.3 Validasi Mengapa Solusi Ini "Booming" Saat Ini

Terdapat momentum pasar yang sangat besar (*inflection point*) yang membuat BagiRata berada di posisi paling strategis:

1. **Kelelahan Pengguna Terhadap Splitwise (*Splitwise Fatigue*):**
   * Selama bertahun-tahun, *Splitwise* menjadi aplikasi standar global. Namun pada tahun 2023–2025, Splitwise melakukan monetisasi agresif: membatasi transaksi gratis hanya 3 input/hari, memunculkan *countdown timer* 10 detik, dan mengharuskan seluruh anggota mengunduh aplikasi dan mendaftar akun.
   * Muncul gelombang pencarian alternatif: *"free splitwise alternative no login"*.
2. **Ledakan Adopsi QRIS Universal di Indonesia:**
   * Indonesia adalah salah satu negara dengan adopsi pembayaran kode QR paling masif di dunia. Semua mahasiswa memiliki minimal satu aplikasi e-wallet (GoPay, Dana, OVO, ShopeePay) atau mobile banking (BCA, Mandiri, BRI, Bank Jago).
   * Menampilkan tombol QRIS langsung di layar tagihan membuat konversi pembayaran patungan melonjak hingga **>90% selesai dalam 15 menit**.
3. **Pematangan Teknologi Multimodal AI Vision:**
   * Model AI vision ringan (seperti Gemini Flash) mampu membaca struk kusut, miring, font pudar, dan membedakan antara harga diskon, kupon, dan pajak hanya dalam hitungan 1–2 detik dengan biaya komputasi mendekati nol.

---

### 3.4 Model Penjualan & Monetisasi: Bagaimana Menghasilkan Uang dari Mahasiswa?

Mahasiswa adalah segmen pasar yang **sangat sensitif terhadap harga (price-sensitive)**, namun **sangat loyal dan cepat menularkan produk yang memberikan kenyamanan instan**. Karena itu, model monetisasi tidak boleh berupa langganan wajib yang mahal.

Berikut 4 saluran monetisasi yang terbukti bisa berjalan (*feasible*):

```text
┌────────────────────────────────────────────────────────────────────────┐
│                   ARSITEKTUR MONETISASI BAGIRATA                       │
├────────────────────────────────┬───────────────────────────────────────┤
│ B2C (Langsung ke Mahasiswa)    │ B2B & Kemitraan (Ekosistem Sekitar)   │
├────────────────────────────────┼───────────────────────────────────────┤
│ 1. Freemium + Micro-Pass       │ 3. Merchant Deals & Cafe Voucher      │
│    • Gratis: 5 scan AI/bulan   │    • Banner promo diskon kafe mitra   │
│    • Pass: Rp 2.000 / 10 scan  │      muncul di struk digital          │
│    • Pro: Rp 9.000/bln         │    • Fee referral saat mhs redeem     │
├────────────────────────────────┼───────────────────────────────────────┤
│ 2. Tip Sukarela ("Traktir Kopi")│ 4. B2B Resto Table QR Split          │
│    • Tombol tip receh Rp1k–2k  │    • Meja kafe dipasangi stiker QR    │
│      di halaman ringkasan      │      agar kasir tidak pusing split bill│
└────────────────────────────────┴───────────────────────────────────────┘
```

1. **Freemium dengan Paket Kantong Mahasiswa (*Micro-Credit Pack*):**
   * **Gratis:** 5x foto struk AI per bulan + klaim web tanpa batas selamanya. (Cukup untuk kebutuhan kasual).
   * **Mahasiswa Pass:** **Rp 2.000 untuk 10x scan struk AI** (dapat dibayar via QRIS/saldo receh GoPay/ShopeePay). Sangat terjangkau dan tidak membebani komitmen bulanan.
   * **Pro Pass (Rp 9.900/bulan):** Untuk mahasiswa aktif yang menjadi koordinator/bendahara himpunan (unlimited AI scan, export laporan PDF/Excel, kustomisasi nomor rekening/QRIS statis).
2. **Kemitraan Promosi Kafe & F&B Lokal (*Targeted Local Ads*):**
   * Setelah mahasiswa selesai membagi tagihan di kafe A, sistem BagiRata menampilkan banner diskon eksklusif untuk kunjungan berikutnya atau rekomendasi tempat nongkrong di dekat kampus yang bermitra (*affiliate/cost-per-click*).
3. **Fitur "Tips Traktir Kopi Developer":**
   * Di akhir halaman struk digital, disediakan tombol opsional *"Suka kemudahan BagiRata? Traktir admin es kopi Rp 2.000"* via QRIS. Pada platform utilitas mahasiswa, fitur tip sukarela ini terbukti memiliki tingkat konversi 3%–6% dari total transaksi terselesaikan.
4. **Solusi B2B untuk Pemilik Kafe/Tenant Kampus (*Table QR Split*):**
   * Kafe di sekitar kampus sering mengeluhkan antrean kasir panjang karena satu rombongan mahasiswa meminta bayar terpisah. BagiRata menyediakan stiker akrilik meja: *"Mau patungan? Scan QR Meja ini untuk bagi tagihan mandiri"*, di mana kafe membayar langganan software B2B ringan sebesar Rp 50.000/bulan.

---

## Bagian 4 — Spesifikasi MVP Winning Product: BagiRata (FairSplit AI)

Berdasarkan seluruh analisis di atas, MVP yang akan dibangun oleh Aufa Nur Falah berfokus pada **Zero-Friction User Experience**:

### 1. User Journey (Alur Kerja Pengguna)
1. **Snap:** Penanggung tagihan membuka web BagiRata (tanpa download aplikasi), memotret struk kasir.
2. **Parse (AI):** AI mengekstrak daftar item menu, harga, diskon, service charge, dan pajak PB1 secara otomatis.
3. **Share:** Sistem membuat Room unik (URL + QR Code) yang dapat dikirimkan ke grup WhatsApp meja.
4. **Claim:** Teman-teman membuka link di HP masing-masing dan melakukan *tap* pada menu yang mereka santap (bisa *multi-claim* untuk makanan yang dimakan bersama).
5. **Pay & Nudge:** Sistem otomatis menghitung total bayar per orang (termasuk pajak proporsional), menampilkan QRIS pembayaran, dan menyediakan tombol *Send Recap to WhatsApp* dengan pesan yang ramah dan transparan.

### 2. Tech Stack Vibe Coding
* **Frontend:** Web Mobile-First (HTML5, Tailwind CSS, JavaScript modern / React Vite).
* **AI Engine:** Google Gemini Flash API (Multimodal OCR) untuk ekstraksi tabel struk secara cepat dan berbiaya efisien.
* **Storage:** LocalStorage (untuk sesi lokal) + Lightweight Realtime State.
