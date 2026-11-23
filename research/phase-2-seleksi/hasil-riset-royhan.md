# Laporan Riset Pasar, Audit Kompetitor, dan Rancangan Validasi Lapangan

| Identitas Laporan | Keterangan |
| :--- | :--- |
| Penulis | Muhammad Royhan AFN (NIM 12010224130039) |
| Mata Kuliah | Bisnis Digital (2024), Kelompok 3 |
| Tema Riset | Kesehatan, Kebugaran, dan Kesejahteraan Mental |
| Tanggal | 23 November 2026 |
| Dokumen Terkait | [masalah-kesehatan-royhan.md](../phase-1-50-ide/masalah-kesehatan-royhan.md) dan [seleksi-royhan.md](./seleksi-royhan.md) |

## 1. Pendahuluan dan Ringkasan Temuan

Pemetaan 23 studi global pada [seleksi-royhan.md](./seleksi-royhan.md) menempatkan pengingat peregangan layar (#5), estimasi kalori makanan lokal (#7), penundaan tidur malam (#6), pelacakan pemicu keluhan fisik (#3), dan *micro-journaling* kecemasan malam (#4) sebagai lima masalah paling layak diteruskan. Pertanyaannya sekarang bergeser ke lapangan Indonesia: apakah keluhan yang kuat secara literatur klinis itu juga menyisakan ruang komersial ketika berhadapan dengan produk yang sudah dipakai mahasiswa dan pekerja muda saat ini?

Hasil penelusuran data epidemiologi nasional dan audit kompetitor nyata membalik urutan eksekusi di level produk konsumen. Masalah #5 memang tetap paling matang landasan ilmiahnya dan paling ringan dikerjakan secara teknis, padahal seluruh aplikasi pengingat desktop utamanya sudah beredar gratis dan *open-source*. Di sisi lain, Masalah #7 justru memperlihatkan celah harga dan fungsi yang sangat lebar di Indonesia. Pengguna terjepit di antara aplikasi gratis dengan basis data kuliner nusantara yang berantakan dan program klinik metabolik bertarif jutaan rupiah.

## 2. Metode dan Batasan Riset

Riset ini memadukan penelusuran data sekunder tervalidasi dengan pemetaan langsung produk pesaing yang aktif diakses pengguna Indonesia. Untuk menimbang skala masalah secara empiris, saya merujuk laporan nasional Survei Kesehatan Indonesia (SKI) 2023 dari Kementerian Kesehatan RI serta lima artikel jurnal Indonesia yang metadata DOI-nya telah diverifikasi melalui registri Crossref. Sementara itu, audit kompetitor menelaah fitur inti, model harga riil, dan keluhan struktural pengguna terhadap layanan yang sudah ada pada kelima segmen prioritas.

Satu batasan penting tetap saya jaga secara terbuka: tahap ini belum menyajikan angka survei lapangan dari responden primer. Pengumpulan kuesioner terhadap minimal 50 mahasiswa dan pekerja muda serta wawancara mendalam bersama 10 hingga 15 narasumber dijadwalkan sebagai tahap lanjutan memakai instrumen terstruktur pada Bab 6 sebelum prototipe kode mulai dibangun.

## 3. Gambaran Empiris Lima Masalah Prioritas di Indonesia

### 3.1 Masalah #5: Nyeri Leher dan Punggung Akibat Duduk Lama

Pola belajar dan bekerja di depan laptop dalam durasi panjang memunculkan keluhan muskuloskeletal yang berulang hampir setiap hari kerja. Pada populasi mahasiswa, penelitian Samaha (2022) mencatat prevalensi nyeri punggung bawah yang berkaitan dengan lamanya waktu duduk mencapai 69,1% selama pembelajaran daring ([DOI: 10.22487/preventif.v13i3.291](https://doi.org/10.22487/preventif.v13i3.291)). Temuan serupa muncul di lingkungan kerja formal: studi Jufri dan Indriani (2023) pada operator komputer menunjukkan hubungan bermakna antara durasi kerja harian maupun masa kerja dengan risiko keluhan nyeri leher ([DOI: 10.51171/jms.v12i2.337](https://doi.org/10.51171/jms.v12i2.337)).

### 3.2 Masalah #7: Estimasi Kalori Makanan Lokal dan Kaki Lima

Di tingkat populasi dewasa, persoalan kelebihan berat badan bergerak ke arah yang semakin mengkhawatirkan. Laporan SKI 2023 Kementerian Kesehatan RI mencatat prevalensi obesitas penduduk dewasa di atas 18 tahun mencapai 23,4%, meningkat dari catatan Riskesdas 2018 sebesar 21,8%, atau kurang lebih satu dari empat orang dewasa di Indonesia.

Angka tersebut berdampak langsung pada kebutuhan alat bantu pengaturan makan harian. Begitu mahasiswa kos atau pekerja muda mulai mengontrol porsi makan, mereka langsung berbenturan dengan kenyataan sehari-hari: menu warteg, warung tenda, maupun jajanan kaki lima hampir tidak pernah mengikuti gramasi seragam kemasan pabrik.

### 3.3 Masalah #6: Revenge Bedtime Procrastination

Kebiasaan menggulir ponsel pada larut malam ternyata mencerminkan fenomena psikologis yang sangat luas di kampus Indonesia. Riset Khou, Sahrani, dan Marella (2024) melaporkan 59,5% mahasiswa berada pada kategori *revenge bedtime procrastination* tingkat tinggi dan 39,6% lainnya masuk kategori sedang ([DOI: 10.24912/provitae.v17i1.29995](https://doi.org/10.24912/provitae.v17i1.29995)). Sebanyak 93,8% responden menyebut jadwal harian yang padat memicu penundaan tidur, sementara 63,2% memilih menunda jam tidur demi aktivitas hiburan. Artinya, akar persoalan pada dasarnya terletak pada kompensasi waktu santai yang hilang sepanjang siang hari.

### 3.4 Masalah #3: Pelacakan Pemicu Keluhan Fisik Harian

Gangguan saluran cerna atas menjadi keluhan yang kerap mengganggu ritme kuliah dan kerja mahasiswa. Studi Royani et al. (2024) mengaitkan kejadian *Gastroesophageal Reflux Disease* (GERD) dengan penurunan konsentrasi belajar mahasiswa ([DOI: 10.33096/fmj.v4i3.410](https://doi.org/10.33096/fmj.v4i3.410)). Di jalur yang berdekatan, Ashari, Yuniati, dan Murti (2021) membuktikan keterkaitan antara tingkat stres akademik dan kejadian dispepsia fungsional pada mahasiswa ([DOI: 10.31004/jkt.v2i2.1826](https://doi.org/10.31004/jkt.v2i2.1826)). Ketika keluhan seperti maag, migrain, atau jerawat kambuh berulang, penderita umumnya hanya menebak pemicunya tanpa catatan harian yang rapi.

### 3.5 Masalah #4: Kecemasan dan Overthinking Malam Hari

Pada aspek kesehatan jiwa, SKI 2023 Kementerian Kesehatan RI menempatkan kelompok usia 15 hingga 24 tahun sebagai rentang dengan prevalensi depresi tertinggi sebesar 2%, melampaui angka nasional sebesar 1,4%. Persoalan lebih serius terlihat pada akses layanan: kesenjangan pengobatan (*treatment gap*) di Indonesia tercatat masih di atas 87%, sehingga sekitar sembilan dari sepuluh penduduk dengan keluhan tersebut belum mendapatkan penanganan memadai. Ruang ini membutuhkan sarana regulasi emosi awal yang ringan, privat, dan mudah dijangkau sebelum seseorang siap mengakses psikolog.

## 4. Audit Kompetitor di Pasar Indonesia

| Masalah | Kompetitor Utama | Model Harga Riil | Kekuatan Utama | Kelemahan di Pasar Indonesia | Celah Diferensiasi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| #5 Pengingat Peregangan Layar | Stretchly, Workrave, BreakTimer | Gratis dan *open-source* | Stabil lintas desktop (Windows, macOS, Linux); dilengkapi *strict mode* dan deteksi aktivitas | Antarmuka Workrave terkesan kaku; minim panduan peregangan visual bahasa Indonesia yang peka jadwal rapat | Jalur B2B2C ergonomi kampus/kantor dengan panduan gerak duduk singkat berbahasa Indonesia |
| #7 Estimasi Kalori Makanan Lokal | MyFitnessPal, FatSecret Indonesia, Sirka | MyFitnessPal dan FatSecret freemium (*barcode* FatSecret gratis); Sirka mulai Rp1.125.000 | FatSecret memiliki pemindai kemasan lokal gratis; Sirka menyediakan pendampingan dokter dan nutrisionis | MyFitnessPal minim menu lokal; data *crowdsourced* FatSecret sering ganda/keliru; tarif Sirka jutaan rupiah | Pelacak porsi visual warteg dan kaki lima berbasis TKPI pada segmen freemium atau Rp15.000 hingga Rp39.000 per bulan |
| #6 Penghenti *Bedtime Procrastination* | Alarm tidur bawaan iOS/Android, aplikasi relaksasi tidur global | Gratis (bawaan OS) hingga langganan bulanan dalam USD | Terpasang langsung di sistem operasi ponsel tanpa instalasi baru | Alarm bawaan bersifat pasif dan mudah dimatikan sekali usap; fokus ke audio tidur pasif tanpa pengalihan kebiasaan | Protokol transisi tiga menit dan aktivitas pengalih bebas layar sebelum jam gulir media sosial dimulai |
| #3 Pelacak Pemicu Keluhan N-of-1 | Migraine Buddy | Freemium; paket MBplus USD 7.49 per bulan (USD 89.99 per tahun) hingga USD 12.49 per bulan | Analisis pemicu migrain dan faktor cuaca yang sangat terperinci | Berbahasa Inggris, mahal untuk daya beli mahasiswa Indonesia, dan terbatas pada migrain | Log 30 detik berbahasa Indonesia dengan korelasi N-of-1 untuk GERD/dispepsia, sakit kepala, dan jerawat sekaligus |
| #4 *Micro-Journaling* Malam | Riliv, Daylio | Riliv berbayar per sesi konseling atau paket; Daylio freemium | Riliv terhubung ke psikolog lokal berlisensi; Daylio ringan untuk melacak *mood* | Riliv berfokus pada konseling dan meditasi; Daylio terlalu umum tanpa alur khusus *brain-dump* cemas malam | Pemandu *brain-dump* satu hingga dua menit via suara atau teks untuk mengurai *overthinking* sebelum tidur |

Membandingkan kelima baris di atas memperlihatkan kontras struktural yang menentukan nasib monetisasi. Pada Masalah #5, kehadiran Stretchly, Workrave, dan BreakTimer secara gratis mematok batas atas harga di angka nol bagi pengguna perorangan. Meminta mahasiswa membayar langganan bulanan untuk pengingat jeda komputer terasa berat ketika alternatif lintas platform sudah tersedia tanpa biaya dan tanpa iklan. Pintu komersial pada segmen ini baru terbuka apabila sasaran pembelinya bergeser ke organisasi, seperti program kesehatan kerja perusahaan rintisan atau unit layanan mahasiswa.

Situasi berlawanan justru muncul pada Masalah #7 dan #3. Di sektor pencatat kalori, konsumen Indonesia terbelah di antara aplikasi gratis dengan basis data *crowdsourcing* yang tidak konsisten pada masakan rumahan (FatSecret Indonesia) maupun aplikasi barat yang asing dengan kuliner lokal (MyFitnessPal), melawan program pendampingan klinis seharga jutaan rupiah (Sirka mulai Rp1.125.000). Rentang harga menengah Rp15.000 hingga Rp39.000 per bulan dengan input porsi visual warteg masih terbuka lebar. Adapun pada Masalah #3, patokan tarif Migraine Buddy hingga USD 89.99 per tahun menjadi bukti pasar bahwa penderita keluhan fisik berulang memang bersedia membayar alat pelacak pemicu yang relevan.

## 5. Evaluasi Ulang dan Rekomendasi Kandidat MVP

### 5.1 Jalur B2C Konsumer: Estimasi Kalori Makanan Lokal dan Kaki Lima (#7)

Kenaikan prevalensi obesitas dewasa SKI 2023 menjadi 23,4% berpadu langsung dengan kekosongan produk di segmen menengah antara FatSecret dan Sirka, menjadikan Masalah #7 kandidat terkuat untuk produk konsumen langsung. Pencatatan makan berlangsung dua hingga tiga kali setiap hari, sehingga peluang membangun kebiasaan dan retensi mingguan jauh lebih tinggi dibanding pelacak keluhan yang sifatnya musiman.

Pada tahap prototipe *vibe coding*, ruang lingkup MVP perlu dijaga agar tetap ramping: kurasi 100 hingga 150 hidangan harian Indonesia (warteg, soto, pecel, gorengan, serta minuman manis) mengacu pada Tabel Komposisi Pangan Indonesia (TKPI). Input tidak perlu memaksa pengguna menimbang gramasi, cukup memakai pemilih porsi visual seperti centong nasi, potong lauk, sendok sayur, atau mangkuk. Karena takaran minyak, santan, dan gula tiap warung pasti bervariasi, aplikasi sebaiknya menampilkan estimasi kalori dalam bentuk rentang realistis beserta indikator kepadatan minyak agar pengguna tetap mendapat acuan kendali porsi tanpa merasa tertipu angka tunggal yang semu.

### 5.2 Jalur B2B2C dan Eksekusi Tercepat: Pengingat Peregangan Layar (#5)

Dilihat dari kesiapan teknis dan kekuatan bukti klinis, Masalah #5 tetap menjadi kandidat tercepat untuk diwujudkan menjadi produk kerja nyata. Prevalensi nyeri punggung bawah mahasiswa sebesar 69,1% membuktikan masalahnya luas, sementara prototipe aplikasi web desktop atau ekstensi peramban tidak bergantung pada basis data pangan maupun klaim medis.

Implikasi dari audit kompetitor menuntut perubahan posisi pasar sejak awal. Bersaing langsung dengan Stretchly dan BreakTimer untuk pengguna individu gratis hampir pasti buntu secara pendapatan. Karena itu, bila Masalah #5 dipilih untuk dieksekusi, prototipe harus diarahkan ke ruang kerja mahasiswa tingkat akhir dan tim perusahaan rintisan dengan keunggulan spesifik: pengingat peka jadwal rapat agar tidak memotong presentasi, kartu peregangan duduk 60 detik berbahasa Indonesia, serta dasbor ringkas untuk skema B2B2C.

### 5.3 Alternatif Niche Bernilai Tinggi: Pelacak Pemicu Keluhan Fisik N-of-1 (#3)

Kombinasi tingginya keluhan GERD dan dispepsia mahasiswa dengan tarif langganan Migraine Buddy di kisaran USD 89.99 per tahun menandakan celah *niche* yang sehat bagi Masalah #3. Penderita keluhan kambuhan memiliki motivasi paling konkret untuk membayar karena rasa sakit fisiknya langsung mengganggu kuliah dan pekerjaan.

Prototipe log malam berdurasi 30 detik yang menghasilkan grafik korelasi pribadi setelah 14 hari sangat realistis dibangun secara lokal. Kendati begitu, desain produknya wajib menarik batas tegas sebagai alat catatan observasi mandiri tanpa fitur diagnosis medis atau rekomendasi obat, dengan fokus utama menghasilkan ringkasan satu halaman yang siap dibawa saat berkonsultasi ke dokter.

## 6. Rencana dan Instrumen Validasi Lapangan

Sebelum masuk ke penulisan kode aplikasi, saya merencanakan pengumpulan data primer melalui dua instrumen di bawah ini terhadap minimal 50 responden survei Google Form dan 10 hingga 15 narasumber wawancara di kalangan mahasiswa serta pekerja muda urban Indonesia.

### 6.1 Kuesioner Survei Kuantitatif (15 Pertanyaan Google Form)

#### Bagian A: Profil Demografi Responden

1. Rentang usia saat ini: 18 hingga 21 tahun / 22 hingga 25 tahun / 26 hingga 30 tahun / di atas 30 tahun.
2. Aktivitas utama saat ini: Mahasiswa S1 / Mahasiswa pascasarjana / Pekerja penuh waktu (*office* atau *remote*) / Pekerja lepas (*freelancer*).
3. Rata-rata durasi menatap layar laptop atau ponsel untuk kerja dan kuliah per hari: kurang dari 4 jam / 4 hingga 6 jam / 7 hingga 9 jam / 10 jam atau lebih.

#### Bagian B: Frekuensi Masalah Harian dalam 14 Hari Terakhir

Pilihan skala seragam untuk nomor 4 hingga 8: Tidak pernah / 1 hingga 2 hari per minggu / 3 hingga 4 hari per minggu / 5 hingga 7 hari per minggu.

4. Seberapa sering Anda merasakan tegang atau pegal di leher, bahu, atau punggung bawah akibat duduk terlalu lama di depan layar? (Mengukur Masalah #5)
5. Seberapa sering Anda kesulitan mengetahui perkiraan kalori atau porsi gizi makanan warteg, soto, pecel, gorengan, atau jajanan kaki lima saat mencoba menjaga pola makan? (Mengukur Masalah #7)
6. Seberapa sering Anda menunda jam tidur pada malam hari untuk bermain media sosial atau hiburan meski sebenarnya sudah merasa lelah? (Mengukur Masalah #6)
7. Seberapa sering Anda mengalami keluhan fisik berulang seperti maag/asam lambung, sakit kepala/migrain, atau jerawat mendadak tanpa tahu pasti pemicunya? (Mengukur Masalah #3)
8. Seberapa sering Anda merasa cemas atau *overthinking* pada malam hari sehingga sulit menenangkan pikiran sebelum tidur? (Mengukur Masalah #4)

#### Bagian C: Solusi Pengganti dan Friksi Produk Saat Ini

9. Dari kelima keluhan pada Bagian B, mana satu keluhan yang paling mengganggu produktivitas atau kenyamanan Anda saat ini? (Pilihan tunggal: Pegal layar / Bingung kalori makanan lokal / Begadang gulir layar / Keluhan fisik kambuhan / Overthinking malam).
10. Cara apa yang biasa Anda lakukan sekarang untuk mengatasi keluhan pilihan nomor 9? (Kotak centang: Membiarkannya sampai hilang sendiri / Mencari panduan di TikTok atau YouTube / Memakai aplikasi kesehatan global / Mencatat di Notes atau WhatsApp pribadi / Berkonsultasi ke tenaga medis).
11. Jika Anda pernah mengunduh aplikasi kesehatan, diet, tidur, atau jurnal lalu berhenti memakainya, apa alasan utamanya? (Kotak centang: Input data terlalu ribet dan lama / Terlalu banyak notifikasi mengganggu / Menu atau bahasanya kurang sesuai kebiasaan Indonesia / Fitur pentingnya terkunci berbayar mahal / Tidak pernah mengunduh aplikasi sejenis).
12. Khusus untuk pencatatan makanan lokal, metode mana yang paling mungkin Anda pakai secara konsisten setiap hari? (Pilihan tunggal: Pilih cepat porsi visual seperti centong, potong, atau mangkuk / Ketik kalimat bebas misalnya "nasi uduk telur dadar tempe orek" / Foto piring makanan lalu dikoreksi singkat / Tidak tertarik mencatat makanan).

#### Bagian D: Uji Coba Prototipe 7 Hari dan Kesediaan Membayar

13. Jika tersedia aplikasi web gratis berbahasa Indonesia yang dirancang khusus untuk keluhan pilihan Anda pada nomor 9 (dengan waktu pakai di bawah 1 menit per sesi), apakah Anda bersedia mencobanya selama 7 hari berturut-turut dan mengisi umpan balik singkat? (Ya, bersedia / Mungkin, lihat tampilannya dulu / Tidak bersedia).
14. Jika aplikasi tersebut benar-benar meringankan keluhan pilihan Anda dan menyediakan fitur lanjutan (seperti laporan PDF konsultasi dokter, scan foto cepat, atau analitik mingguan), berapa rentang biaya langganan bulanan yang terasa wajar? (Gratis saja / Rp10.000 hingga Rp19.000 per bulan / Rp20.000 hingga Rp39.000 per bulan / Rp40.000 atau lebih per bulan).
15. Tuliskan alamat email atau nomor WhatsApp (opsional) bila bersedia dihubungi untuk tautan uji coba prototipe tahap awal.

### 6.2 Panduan Wawancara Semi-Terstruktur (10 hingga 15 Narasumber)

1. Ceritakan aktivitas harian Anda dari sore hingga menjelang tidur dalam tiga hari kerja terakhir; kapan rasa lelah fisik, pegal layar, atau keluhan makan paling terasa?
2. Saat keluhan yang paling sering mengganggu itu muncul, tindakan apa yang terakhir kali Anda coba, dan di titik mana Anda memutuskan berhenti melakukannya?
3. Jika pernah memakai FatSecret, MyFitnessPal, pengingat peregangan, atau aplikasi jurnal, langkah mana yang paling terasa membuang waktu?
4. Bagaimana kebiasaan makan siang dan makan malam Anda dalam seminggu (masak sendiri, beli di warteg/kaki lima, atau pesan antar daring)?
5. Ketika mencoba menjaga pola makan dengan hidangan lokal seperti soto atau nasi padang, seberapa penting bagi Anda mengetahui angka kalori pasti dibandingkan rentang perkiraan dan peringatan minyak/gula?
6. Pada momen malam hari sebelum tidur, pemicu apa yang paling sering membuat Anda menunda tidur atau terus menggulir ponsel melewati pukul 23.00?
7. Untuk keluhan fisik seperti maag, migrain, atau kulit berjerawat, seandainya aplikasi memberi ringkasan pola pemicu setelah 14 hari mencatat 30 detik per malam, faktor apa yang membuat Anda mau atau malas mengisi catatan di minggu pertama?
8. Fitur spesifik apa yang membuat Anda rela membayar Rp15.000 hingga Rp30.000 per bulan atau merekomendasikan aplikasi tersebut ke teman satu kos maupun rekan kerja?

### 6.3 Kriteria Keputusan Lanjut atau Berhenti (*Go/No-Go*)

Setelah minimal 50 tanggapan survei terkumpul, data pertanyaan 4 hingga 8 dan pertanyaan 13 akan dievaluasi mengacu pada pagar keputusan dari [seleksi-royhan.md](./seleksi-royhan.md). Suatu masalah dinyatakan layak masuk tahap pengembangan MVP apabila memenuhi dua ambang batas sekaligus: minimal 60% responden mengalami keluhan tersebut sedikitnya tiga hari dalam seminggu (gabungan pilihan "3 hingga 4 hari" dan "5 hingga 7 hari") serta minimal 30% pemilih keluhan menyatakan "Ya, bersedia" mengikuti uji coba prototipe selama tujuh hari.

Apabila Masalah #7 dan Masalah #5 sama-sama melewati ambang tersebut, keputusan final ditentukan oleh jawaban pertanyaan 14 (*willingness to pay*) untuk menguji kelayakan jalur B2C melawan kesiapan akses mitra kampus atau perusahaan rintisan pada jalur B2B2C.

## 7. Daftar Pustaka

### Artikel Jurnal Indonesia Terverifikasi

1. Samaha, R. (2022). Nyeri Punggung Bawah dan Hubungannya dengan Lama Duduk pada Mahasiswa di Masa Pandemi COVID-19. *Preventif : Jurnal Kesehatan Masyarakat*. [https://doi.org/10.22487/preventif.v13i3.291](https://doi.org/10.22487/preventif.v13i3.291)
2. Jufri, & Indriani. (2023). Hubungan Waktu Kerja Dan Masa Kerja Dengan Risiko Keluhan Nyeri Leher (Neck Pain) Pada Pekerja Operator Komputer Di PT. Sucofindo Makassar Tahun 2022. *Jurnal Mitrasehat*. [https://doi.org/10.51171/jms.v12i2.337](https://doi.org/10.51171/jms.v12i2.337)
3. Khou, M. A., Sahrani, R., & Marella, B. (2024). Gambaran revenge bedtime procrastination pada mahasiswa. *Provitae: Jurnal Psikologi Pendidikan*, 17(1), 39-51. [https://doi.org/10.24912/provitae.v17i1.29995](https://doi.org/10.24912/provitae.v17i1.29995)
4. Royani, I., Syafitri, K., Hamzah, P. N., Kanang, I. L. D., & Mokhtar, S. (2024). Hubungan Gastroesophageal Reflux Disease (GERD) dengan Konsentrasi Belajar Mahasiswa Angkatan 2021. *Fakumi Medical Journal: Jurnal Mahasiswa Kedokteran*. [https://doi.org/10.33096/fmj.v4i3.410](https://doi.org/10.33096/fmj.v4i3.410)
5. Ashari, A. N., Yuniati, Y., & Murti, I. S. (2021). Hubungan tingkat stres dengan kejadian dispepsia fungsional pada mahasiswa Fakultas Kedokteran Universitas Mulawarman. *Jurnal Kesehatan Tambusai*. [https://doi.org/10.31004/jkt.v2i2.1826](https://doi.org/10.31004/jkt.v2i2.1826)

### Laporan Nasional dan Rujukan Literatur Global

1. Kementerian Kesehatan Republik Indonesia (2024). Laporan Survei Kesehatan Indonesia (SKI) 2023 (prevalensi obesitas dewasa 23,4%, depresi nasional 1,4%, kelompok usia 15 hingga 24 tahun sebesar 2%, serta *treatment gap* di atas 87%).
2. Rujukan 23 artikel ilmiah global tervalidasi Crossref dan PubMed untuk analisis klinis dan perilaku ke-10 masalah awal tercantum lengkap pada Bagian 5 dokumen [seleksi-royhan.md](./seleksi-royhan.md).
