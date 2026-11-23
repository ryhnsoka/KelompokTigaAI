# Analisis Kompetitor & Penentuan Winning SaaS — BagiRata (FairSplit AI)

**Produk:** **BagiRata (FairSplit AI)** — *Zero-Friction AI Receipt Scanner & Collaborative Split-Bill Web App*  
**Disusun oleh:** Aufa Nur Falah (12010224130027)  
**Kategori:** Sosialisasi, Acara, & Komunitas (Bisnis Digital 2024)  

> Catatan: Data fitur, skema tarif, dan batasan kompetitor dirangkum berdasarkan kondisi pasar aktif tahun 2024–2026 dan ditujukan sebagai landasan strategis pengembangan produk prototipe *vibe coding*.

---

## 1. Rasionalisasi & Penentuan 1 Winning SaaS

Dari 10 rumusan masalah yang dieksplorasi pada Tahap 1 dan Tahap 2, ide **#1: AI Receipt Scanner & Instant Split-Bill Web App** ditetapkan sebagai **Winning Application** dengan nama produk **BagiRata (FairSplit AI)**.

### Mengapa Ide Ini yang Menang?
1. **Tingkat Urgensi & Frekuensi Tertinggi (*High Frequency Pain Point*):**
   Aktivitas makan bersama, nongkrong di kafe, dan patungan acara terjadi 2–4 kali per minggu di kalangan mahasiswa dan pekerja muda (*Gen Z & Millennial*). "Drama split bill" (struk kusut, perhitungan pajak/service charge manual yang membingungkan, hingga canggung menagih teman) selalu berulang.
2. **Viral Loop Alami (*Built-in Virality*):**
   Setiap kali 1 orang membuat tagihan, ia akan membagikan tautan/QR ke 4–10 orang temannya di meja. Teman-teman tersebut langsung berinteraksi dengan produk tanpa hambatan instalasi, menciptakan akuisisi pengguna organik berbiaya nol (*CAC = Rp 0*).
3. **Momen Disrupsi Pasar (Kelemahan Petahana):**
   Petahana global (*Splitwise*) saat ini sedang menghadapi gelombang protes pengguna setelah membatasi fitur gratis secara agresif (maksimal 3 transaksi per hari, *countdown timer* 10 detik, dan iklan invasif). Ini membuka peluang emas untuk produk baru yang lebih cepat, ringan, dan relevan secara lokal.
4. **Feasibilitas Implementasi Vibe Coding:**
   Teknologi AI Vision (seperti Gemini Flash OCR / Tesseract) kini sangat cepat dan murah untuk mengekstraksi tabel menu dari foto struk kasir, memungkinkan produk dibangun secara tangkas dengan performa luar biasa.

---

## 2. Definisi Produk: BagiRata (FairSplit AI)

**Proposisi Nilai Kunci (*Core Value Propositions*):**
1. **Zero-Friction (Tanpa Wajib Download & Tanpa Wajib Login):**
   Hanya pengunggah struk yang membuat sesi web ringan; anggota lain cukup membuka tautan via browser HP dan langsung klaim menu masing-masing.
2. **AI Vision OCR Adaptif Struk Indonesia:**
   Mampu membaca berbagai format struk kasir Indonesia (Moka POS, Pawoon, struk manual kasir), mendeteksi diskon nominal/persen, biaya layanan (*service charge* 5–7.5%), dan pajak restoran (PB1 10%) secara otomatis dan proporsional.
3. **Interactive Menu Claiming (Real-Time):**
   Tampilan daftar menu interaktif. Pengguna tinggal menekan (*tap*) menu yang dipesan. Jika satu menu dimakan berdua atau bertiga, sistem otomatis membagi porsinya secara adil.
4. **Multi-Payment Gateway & Direct QRIS Generator:**
   Menghasilkan rincian nominal presisi untuk tiap orang lengkap dengan opsi scan QRIS langsung atau salin nomor rekening/e-wallet (GoPay, OVO, Dana, ShopeePay, BCA) milik pihak penanggung tagihan.
5. **WhatsApp Polite Nudge Generator:**
   Menyediakan teks rekapitulasi ramah dan transparan yang siap dikirimkan ke grup WhatsApp hanya dengan satu kali klik.

---

## 3. Peta Lanskap Kompetitor

| Kategori | Kompetitor Utama | Karakter Ancaman |
|---|---|---|
| **Aplikasi Global Incumbent** | Splitwise, Tricount, Settle Up | Basis pengguna kuat, namun monetize agresif dan tidak ramah struk lokal Indonesia |
| **Fitur Fintech Domestik** | BCA Split Bill, GoPay Split Bill, Jenius | Tepercaya & punya ekosistem dana, namun *walled-garden* (wajib sama-sama nasabah/aplikasi) |
| **Aplikasi Chat Legacy** | Line SplitBill | Populer di masa lalu, namun adopsi aplikasi LINE di Indonesia anjlok drastis |
| **Receipt Scanner Luar Negeri** | Tab (Tabapp), Plates by Splitwise | OCR dirancang untuk mata uang asing ($) dan struk luar negeri, gagal membaca PB1 Indonesia |
| **Metode Konvensional** | Excel, Kalkulator HP, Catatan Manual | Gratis, fleksibel, namun memakan waktu lama (5–15 menit) dan rawan salah hitung |

---

## 4. Analisis Mendalam Tiap Kompetitor & Celah Pasarnya (The Gaps)

### 4.1 Splitwise (Global Incumbent)
* **Kekuatan:**
  * Standar *de facto* pencatatan utang-piutang kelompok internasional.
  * Fitur penyelesaian utang kelompok (*debt simplification*) sangat matang.
* **Kelemahan & Pain Point Pengguna:**
  * Versi gratis dibatasi secara ekstrem (maksimal 3 input expense/hari, jeda hitung mundur 10 detik setiap buka halaman).
  * Menuntut seluruh anggota mengunduh aplikasi dan membuat akun login.
  * Fitur scan struk (OCR) dikunci di balik langganan berbayar mahal (*Splitwise Pro* ~\$39.99/tahun).
  * Tidak terintegrasi dengan metode transfer lokal Indonesia (QRIS / Bank Virtual Account).
* **Celah Pasar yang Diambil BagiRata:**
  Menyediakan utilitas berbasis web yang gratis, instan tanpa login akun untuk anggota, dan OCR otomatis tanpa paywall ketat.

---

### 4.2 BCA Split Bill & GoPay Split Bill (In-App Fintech)
* **Kekuatan:**
  * Terhubung langsung ke saldo rekening bank / dompet digital.
  * Proses transfer langsung tereksekusi di dalam aplikasi.
* **Kelemahan & Pain Point Pengguna:**
  * **Walled Garden:** Hanya bekerja jika semua anggota kelompok menggunakan aplikasi yang sama (BCA ke BCA, atau GoPay ke GoPay). Realitanya, satu meja kafe memiliki preferensi bank/e-wallet berbeda-beda.
  * Input manual: Pengguna harus mengetik nama item dan harga satu per satu secara manual.
  * Tidak mendukung pembagian proporsional untuk item yang dimakan bersama (*shared items*).
* **Celah Pasar yang Diambil BagiRata:**
  Agnostik platform (bisa dipakai siapa saja tanpa batasan bank), mendukung QRIS serbaguna, dan input otomatis dengan foto struk.

---

### 4.3 Line SplitBill
* **Kekuatan:**
  * Memiliki teknologi OCR struk yang sempat menjadi pelopor di Indonesia.
* **Kelemahan & Pain Point Pengguna:**
  * Tergantung pada ekosistem aplikasi LINE yang kini sudah jarang dipakai oleh generasi mahasiswa saat ini (mayoritas beralih ke WhatsApp & Telegram).
  * OCR sering mengalami distorsi jika struk berkerut, pudar, atau menggunakan font thermal kasir yang tipis.
  * Tidak ada fitur pengingat tagihan terintegrasi ke WhatsApp.
* **Celah Pasar yang Diambil BagiRata:**
  Berjalan mandiri di browser modern dan hasil tagihannya langsung terkoneksi ke WhatsApp.

---

### 4.4 Tab (by Tabapp) & Plates (by Splitwise)
* **Kekuatan:**
  * Konsep *itemized receipt scanning* yang intuitif (geser item ke nama orang).
* **Kelemahan & Pain Point Pengguna:**
  * Dirancang untuk budaya restoran Amerika Serikat (perhitungan *Tips* persentase), bukan *Service Charge* + *Pajak Resto PB1 (10%)* berjenjang khas Indonesia.
  * Format mata uang tidak ramah Rupiah (masalah desimal dan ribuan).
  * Tidak tersedia di Play Store regional Indonesia atau tidak terawat (*outdated*).
* **Celah Pasar yang Diambil BagiRata:**
  Lokalisasi kalkulasi pajak Indonesia (PB1 & service fee bertingkat) serta pembulatan nominal rupiah (*round to nearest 100/500*).

---

### 4.5 Kalkulator Manual & Spreadsheet (Excel / Google Sheets)
* **Kekuatan:**
  * Fleksibilitas tanpa batas, 100% gratis.
* **Kelemahan & Pain Point Pengguna:**
  * Membutuhkan waktu lama (5–15 menit) saat orang-orang sudah bersiap pulang.
  * Rawan terjadi salah ketik atau salah rumus pada perhitungan pajak dan diskon gabungan.
  * Beban psikologis pada satu orang ("bendahara dadakan") yang harus menghitung sendirian.
* **Celah Pasar yang Diambil BagiRata:**
  Memangkas waktu 15 menit menjadi kurang dari 30 detik melalui *snap & tap collaborative claiming*.

---

## 5. Matriks Perbandingan Fitur Kompetitor

| Kriteria / Fitur | Splitwise | BCA / GoPay | Line SplitBill | Tab (US App) | BagiRata (FairSplit AI) |
|---|:---:|:---:|:---:|:---:|:---:|
| **Akses Tanpa Install App** | ❌ (Wajib App) | ❌ (Wajib App) | ❌ (Wajib LINE) | ❌ (Wajib App) | ✅ **100% Web-based** |
| **Klaim Tanpa Login Akun** | ❌ | ❌ | ❌ | ❌ | ✅ **Cukup Buka Link** |
| **AI OCR Struk Otomatis** | 🔒 (Hanya Pro) | ❌ (Manual) | ⚠️ (Terbatas) | ⚠️ (Format US) | ✅ **AI Vision Multimodal** |
| **Dukungan Pajak PB1 & Service** | ⚠️ (Manual) | ❌ | ⚠️ | ❌ (Model Tips) | ✅ **Presisi & Proporsional** |
| **Split Item Bersama (1/N)** | ⚠️ | ❌ | ⚠️ | ✅ | ✅ **Multi-Claim Share** |
| **Integrasi QRIS / Multi E-Wallet** | ❌ | ⚠️ (Internal) | ❌ | ❌ | ✅ **QRIS & Salin Rekening** |
| **Kirim Rekap ke WhatsApp 1-Klik** | ❌ | ❌ | ❌ | ❌ | ✅ **Format WhatsApp Siap Kirim** |

---

## 6. Model Monetisasi SaaS (Micro-SaaS Berkelanjutan)

Untuk memastikan produk dapat bertahan secara finansial (*sustainable*), BagiRata menerapkan 4 pilar monetisasi:

1. **Freemium Tier (B2C Mahasiswa & Umum):**
   * **Gratis:** Hingga 5 kali scan AI per bulan, klaim web tanpa batas, kalkulator manual tak terbatas.
   * **BagiRata Pro (Rp 9.900 / bulan atau Rp 49.000 / tahun):** *Unlimited* AI scan struk resolusi tinggi, riwayat tagihan tersimpan di cloud, ekspor PDF/Excel profesional, dan kustomisasi QRIS dinamis.
2. **Pay-as-you-go Credit Pack:**
   * Paket kupon scan instan bagi non-langganan (misal: Rp 3.000 untuk 10 kali scan struk AI).
3. **Affiliate & Merchant Cashback:**
   * Menampilkan voucher promo makanan/kafe rekanan di halaman klaim tagihan (*targeted ads* yang relevan saat pengguna selesai nongkrong).
4. **B2B Light (Plugin untuk Cafe / POS Restoran):**
   * Memberikan API atau widget kepada kasir kafe agar kasir bisa langsung mencetak struk bertuliskan *QR Split Bill BagiRata*, sehingga kasir tidak perlu repot memisahkan struk per orang.

---

## 7. Kesimpulan & Langkah Eksekusi Vibe Coding

BagiRata menempati posisi unik sebagai **alat bantu sosial yang praktis, cepat, dan nol-hambatan**. Prototipe awal akan dikembangkan di dalam direktori `projects/aufa/` dengan arsitektur web modern yang ringan (HTML5/Tailwind/JavaScript atau Vite + React) agar dapat langsung diuji coba secara interaktif oleh dosen dan rekan tim.
