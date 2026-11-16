NAMA & NIM

Muhammad Royhan AFN
Malvin Manuel Wibowo (12010224120008)
Iqbal
Tama
Aufa Nur Falah (12010224130027)

# Analisis Rumusan Masalah & Rekomendasi Solusi SaaS By Aufa Nur Falah

**Kategori:** Sosialisasi, Acara, dan Komunitas

Berikut adalah ringkasan 10 rumusan masalah beserta konsep solusi SaaS (*Micro-SaaS* maupun platform terintegrasi) yang disajikan dalam format tabel untuk memudahkan perbandingan.

| No | Topik Masalah | Rumusan Masalah (*Problem Statement*) | Rekomendasi Solusi SaaS | Fitur Utama (*Key Features*) |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Pembagian Tagihan (*Split Bill*)** | Bagaimana menyediakan sistem perhitungan pembagian tagihan yang akurat, transparan, dan otomatis memperhitungkan proporsi pajak serta biaya layanan tiap individu? | **AI Receipt Scanner & Split-Bill Web App** *(Aplikasi web tanpa login)* | • Foto struk dengan OCR/AI untuk ekstrak menu.<br>• Tautan interaktif untuk klaim item masing-masing.<br>• Kalkulasi otomatis pajak (PB1), diskon & *service charge*.<br>• Integrasi pembayaran QRIS / *deep-link e-wallet*. |
| **2** | **Penyelarasan Jadwal Kumpul** | Bagaimana memfasilitasi pencocokan jadwal antar banyak peserta secara cepat tanpa memerlukan diskusi panjang yang tidak efektif di aplikasi pesan instan? | **Visual Heatmap Availability Poll** *(Platform polling jadwal mobile-first)* | • Antarmuka *drag-and-select* / *swipe* jam kosong.<br>• Visualisasi *heatmap* irisan peserta terbanyak.<br>• Sinkronisasi Google/Apple Calendar.<br>• Pengingat otomatis via WhatsApp Bot. |
| **3** | **Voting Tempat Nongkrong** | Bagaimana menciptakan mekanisme kurasi dan pemungutan suara tempat berkumpul yang interaktif, cepat, dan objektif dalam waktu singkat? | **Swipe-to-Vote Place Decider** *(Aplikasi web bergaya gamifikasi)* | • Integrasi Google Places API (rating, harga, foto).<br>• Mekanisme *swipe right* (setuju) / *swipe left* (tolak).<br>• Penentuan pemenang otomatis berdasarkan *match* tertinggi & batas waktu. |
| **4** | **Penentuan Titik Kumpul Adil** | Bagaimana menghitung dan merekomendasikan titik temu (*meeting point*) yang optimal dan adil berdasarkan lokasi awal serta waktu tempuh seluruh peserta? | **Midpoint & Commute-Time Finder** *(SaaS berbasis location-intelligence)* | • Input lokasi awal (dengan opsi privasi radius).<br>• Kalkulasi titik tengah berbasis waktu tempuh (*isochrone*), bukan jarak lurus.<br>• Rekomendasi kafe/mal di sekitar zona tengah. |
| **5** | **Konteks Kenalan Baru** | Bagaimana membantu individu mencatat, mengkategorikan, dan mengingat kembali konteks pertemuan dengan relasi baru secara praktis saat perkenalan terjadi? | **Micro-Personal CRM & Digital Card** *(Manajemen relasi personal ringan)* | • Kartu nama QR yang meminta kenalan mengisi nama & konteks pertemuan.<br>• Catatan suara cepat (*voice-to-text*) kesan pertama.<br>• Pengingat otomatis untuk *follow-up* (H+3 / H+7). |
| **6** | **Penagihan Kas Tanpa Sungkan** | Bagaimana mengotomatiskan penagihan dan pencatatan iuran komunitas secara profesional dan transparan agar bendahara terhindar dari beban psikologis? | **Automated Community Treasury** *(Sistem manajemen & tagihan kas)* | • Bot penagih otomatis via WhatsApp/Email (terkesan netral/formal).<br>• Tautan *Virtual Account* / QRIS unik per anggota.<br>• Dashboard laporan arus kas *real-time* transparan. |
| **7** | **Koordinasi Patungan Kado** | Bagaimana menyederhanakan penggalangan dana internal, pemilihan barang, serta pelacakan status pembelian kado patungan dalam satu wadah terorganisir? | **Group Gifting & Wishlist Pool** *(Platform crowdfunding mikro)* | • Halaman kampanye patungan dengan target & tenggat.<br>• Voting ide kado & tautan ke *marketplace*.<br>• *Progress bar* dana terkumpul & kartu ucapan digital kolektif. |
| **8** | **Manajemen RSVP Acara Kecil** | Bagaimana menyediakan sistem konfirmasi kehadiran (RSVP) yang ringkas tanpa memaksa peserta mengunduh aplikasi atau membuat akun baru? | **One-Click WhatsApp/Web RSVP** *(Pembuat undangan mikro instan)* | • Buat tautan undangan dalam 30 detik.<br>• Konfirmasi sekali klik (Hadir/Tidak, jumlah tamu `+1`, preferensi menu).<br>• Rekap daftar tamu otomatis siap *copy-paste* ke grup WA. |
| **9** | **Pemecah Kebekuan Obrolan** | Bagaimana menyediakan panduan topik percakapan yang kontekstual dan interaktif untuk mencairkan suasana dalam berbagai skenario interaksi sosial? | **Contextual Ice-Breaker Deck** *(Aplikasi web kartu pertanyaan)* | • Pilihan mode (*First Date*, *Reuni*, *Keluarga*, *Deep Talk*).<br>• Generator topik AI sesuai profil lawan bicara.<br>• Mode permainan interaktif (*pass-the-phone*). |
| **10** | **Pengingat Ultah & Ide Kado** | Bagaimana membantu pengguna mengingat momen penting orang terdekat sekaligus memberikan rekomendasi hadiah yang terpersonalisasi sesuai minat mereka? | **Smart Gift Concierge & Reminder** *(Asisten pengingat & kurator kado)* | • Bank catatan hobi/ukuran/minat teman sepanjang tahun.<br>• Pengingat bertahap (H-14 untuk belanja online, H-1).<br>• Rekomendasi produk *e-commerce* sesuai *budget* & minat. |

## Catatan Strategis Pengembangan (Bundling Opportunity)

Jika Anda berencana membangun produk dari daftar ini, beberapa masalah memiliki irisan pengguna yang sangat kuat untuk digabungkan menjadi satu ekosistem **Social Hangout & Event Planner SaaS**:

* **Paket "Nongkrong Tanpa Drama":** Menggabungkan **#2 (Cek Jadwal)** + **#3 (Voting Tempat)** + **#4 (Titik Tengah)** + **#1 (Split Bill)** dalam satu alur (*end-to-end hangout lifecycle*).

* **Paket "Community & Event Lite":** Menggabungkan **#8 (RSVP Acara)** + **#6 (Tagihan Kas)** + **#7 (Patungan Kado)** untuk kebutuhan arisan, panitia reuni, dan komunitas hobi.
