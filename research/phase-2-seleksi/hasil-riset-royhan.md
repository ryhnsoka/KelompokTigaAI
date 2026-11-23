# Laporan Riset Pasar Indonesia, Audit Kompetitor, dan Rancangan Validasi Lapangan

| Identitas Laporan | Keterangan |
| :--- | :--- |
| Penulis | Muhammad Royhan AFN (NIM 12010224130039) |
| Mata Kuliah | Bisnis Digital (2024), Kelompok 3 |
| Tema Riset | Kesehatan, Kebugaran, dan Kesejahteraan Mental |
| Tanggal | 23 November 2026 |
| Dokumen Terkait | [masalah-kesehatan-royhan.md](../phase-1-50-ide/masalah-kesehatan-royhan.md) dan [seleksi-royhan.md](./seleksi-royhan.md) |

## 1. Pendahuluan, Cakupan Data, dan Batasan Riset

Telaah 23 artikel ilmiah global pada [seleksi-royhan.md](./seleksi-royhan.md) menyaring sepuluh keluhan harian menjadi lima kandidat terkuat: pengingat peregangan layar (#5), estimasi kalori makanan lokal (#7), penundaan jam tidur (#6), pelacakan pemicu keluhan fisik (#3), dan *micro-journaling* malam (#4). Pada tahap literatur tersebut, pengingat peregangan layar menempati skor tertinggi berkat dukungan meta-analisis yang matang dan kemudahan teknis.

Kuat secara literatur klinis belum otomatis berarti sehat secara bisnis saat dibawa ke pasar Indonesia. Untuk menguji sisi komersialnya, saya menelusuri data epidemiologi lokal dari Laporan Survei Kesehatan Indonesia (SKI) 2023 Kementerian Kesehatan RI serta lima artikel jurnal Indonesia yang metadata DOI-nya telah diverifikasi melalui registri Crossref, lalu menyandingkannya langsung dengan fitur dan tarif produk pesaing yang beredar sekarang.

Satu batasan tetap berlaku pada laporan ini: seluruh angka empiris berasal dari data sekunder dan audit pasar terbuka, belum dari penyebaran kuesioner ke responden langsung. Pengumpulan data primer terhadap minimal 50 mahasiswa serta pekerja muda dan wawancara mendalam bersama 10 hingga 15 narasumber menjadi langkah lapangan berikutnya memakai instrumen pada Bab 4 sebelum penulisan kode prototipe dimulai.

## 2. Peta Masalah dan Persaingan Pasar di Indonesia

Kelima masalah prioritas sejatinya membentuk satu siklus keseharian yang saling berkaitan pada mahasiswa dan pekerja muda urban: duduk berjam-jam di depan laptop sejak pagi, makan praktis di warteg atau kaki lima tanpa tahu komposisinya, menghadapi keluhan lambung maupun sakit kepala yang kambuh saat tekanan kerja meningkat, lalu menebus lelah pada larut malam dengan menggulir ponsel di tengah pikiran yang belum tenang. Membaca data lokal sekaligus peta pesaingnya mengikuti alur harian ini memperlihatkan secara gamblang di mana ruang pasar benar-benar terbuka.

### 2.1 Duduk Lama di Depan Layar dan Nyeri Leher atau Punggung (#5)

Aktivitas kuliah dan kerja pengetahuan membuat banyak anak muda duduk statis enam hingga sepuluh jam sehari, dan dampaknya tercatat jelas dalam studi lokal. Penelitian Samaha (2022) menemukan prevalensi nyeri punggung bawah pada mahasiswa yang berhubungan dengan lamanya waktu duduk mencapai 69,1% selama masa pembelajaran daring ([DOI: 10.22487/preventif.v13i3.291](https://doi.org/10.22487/preventif.v13i3.291)). Kondisi serupa terjadi di lingkungan kantor: studi Jufri dan Indriani (2023) pada pekerja operator komputer menunjukkan hubungan bermakna antara durasi kerja harian maupun masa kerja terhadap risiko keluhan nyeri leher ([DOI: 10.51171/jms.v12i2.337](https://doi.org/10.51171/jms.v12i2.337)).

Masalahnya memang nyata, tetapi begitu melihat produk yang sudah beredar, ruang jualan ke konsumen perorangan langsung menyempit. Tiga aplikasi pengingat jeda desktop yang paling dikenal, yakni Stretchly, Workrave, dan BreakTimer, seluruhnya tersedia gratis dan *open-source* untuk Windows, macOS, maupun Linux. Stretchly sudah menyediakan jeda mikro, saran gerak, dan *strict mode*; Workrave fokus pada pencegahan cedera kerja berulang meski tampilannya kaku; sedangkan BreakTimer dilengkapi deteksi aktivitas otomatis. Meminta mahasiswa atau pekerja individu berlangganan bulanan untuk pengingat jeda komputer terasa berat ketika alternatif lintas platform tersedia tanpa biaya dan tanpa iklan. Peluang komersial pada segmen ini baru masuk akal apabila posisinya bergeser ke organisasi lewat paket ergonomi B2B2C untuk kampus atau perusahaan rintisan, dilengkapi panduan peregangan duduk berbahasa Indonesia yang peka jadwal rapat.

### 2.2 Pola Makan Harian dan Estimasi Kalori Makanan Lokal (#7)

Dari meja kerja, persoalan harian segera berpindah ke jam makan siang dan makan malam. Laporan SKI 2023 Kementerian Kesehatan RI mencatat prevalensi obesitas penduduk dewasa berusia di atas 18 tahun naik menjadi 23,4% dari angka Riskesdas 2018 sebesar 21,8%, yang berarti hampir satu dari empat orang dewasa di Indonesia hidup dengan obesitas. Kesadaran mengatur asupan makan ikut meningkat, padahal begitu seseorang mencoba mencatat porsi harian, ia langsung berbenturan dengan realitas kuliner lokal: menu warteg, soto, pecel, hingga gorengan kaki lima jarang memiliki label gizi maupun gramasi seragam seperti makanan kemasan.

Di titik inilah peta kompetitor memperlihatkan jurang paling lebar di antara seluruh segmen riset. Pada kutub gratis, MyFitnessPal miskin pilihan menu lokal Indonesia dan mengunci pemindai *barcode* di balik paket berbayar, sementara FatSecret Indonesia memang menggratiskan pemindai produk kemasan, namun basis data masakan tradisionalnya yang bergantung pada input komunitas (*crowdsourcing*) kerap ganda, keliru hitung makronutrisi, dan kabur takaran porsinya. Pada kutub seberang, layanan klinik metabolik lokal seperti Sirka menawarkan pendampingan dokter dan nutrisionis dengan tarif program mulai Rp1.125.000. Di antara aplikasi gratis yang datanya berantakan dan program klinis jutaan rupiah tersebut, ruang menengah pada kisaran Rp15.000 hingga Rp39.000 per bulan untuk pelacak porsi visual warteg berbasis Tabel Komposisi Pangan Indonesia (TKPI) masih nyaris kosong.

### 2.3 Keluhan Fisik Kambuhan Akibat Stres dan Pola Makan (#3)

Tekanan jam kerja dan pola makan yang serba terburu-buru kerap berujung pada gangguan fisik berulang, terutama keluhan lambung dan sakit kepala. Riset Royani et al. (2024) pada mahasiswa mengaitkan kejadian *Gastroesophageal Reflux Disease* (GERD) secara langsung dengan menurunnya konsentrasi belajar ([DOI: 10.33096/fmj.v4i3.410](https://doi.org/10.33096/fmj.v4i3.410)), sejalan dengan temuan Ashari, Yuniati, dan Murti (2021) yang membuktikan keterkaitan tingkat stres akademik dengan kejadian dispepsia fungsional pada mahasiswa ([DOI: 10.31004/jkt.v2i2.1826](https://doi.org/10.31004/jkt.v2i2.1826)). Ketika maag, migrain, atau jerawat mendadak kambuh, penderita biasanya hanya mengira-ngira penyebabnya dari ingatan seminggu terakhir tanpa catatan sistematis.

Menariknya, pasar global sudah membuktikan bahwa pengguna bersedia membayar untuk alat pelacak pemicu keluhan fisik. Migraine Buddy mematok paket berbayar MBplus sekitar USD 7.49 per bulan untuk tagihan tahunan (USD 89.99 per tahun) hingga USD 12.49 per bulan pada skema jangka pendek. Bagi pengguna muda Indonesia, tarif dalam dolar tersebut terasa mahal, antarmukanya berbahasa Inggris, dan cakupannya terbatas pada migrain. Ruang diferensiasi terbuka bagi catatan malam 30 detik berbahasa Indonesia dengan korelasi personal N-of-1 yang merangkum pemicu GERD, sakit kepala, dan jerawat sekaligus pada harga lokal.

### 2.4 Penundaan Tidur Malam dan Pikiran Penuh Menjelang Tidur (#6 dan #4)

Rangkaian kelelahan sepanjang siang sering ditutup oleh dua masalah yang saling mengunci pada malam hari: menunda tidur demi mencari hiburan pribadi, serta rasa cemas yang membuat pikiran sulit berhenti berputar. Studi Khou, Sahrani, dan Marella (2024) mendapati 59,5% mahasiswa Indonesia berada pada kategori *revenge bedtime procrastination* tingkat tinggi dan 39,6% lainnya pada kategori sedang ([DOI: 10.24912/provitae.v17i1.29995](https://doi.org/10.24912/provitae.v17i1.29995)). Hampir seluruh responden (93,8%) menyebut jadwal harian yang padat sebagai pemicu penundaan tidur, sementara 63,2% memilih bertahan melek demi aktivitas hiburan malam. Di lapis emosionalnya, SKI 2023 Kementerian Kesehatan RI menempatkan kelompok usia 15 hingga 24 tahun sebagai rentang dengan prevalensi depresi tertinggi sebesar 2%, melampaui rata-rata nasional 1,4%, dengan kesenjangan pengobatan (*treatment gap*) di atas 87% atau sekitar sembilan dari sepuluh penderita belum mendapat layanan memadai.

Meski kedua persoalan malam hari ini sangat dekat dengan keseharian mahasiswa, posisi produk pesaing membuat jalur monetisasinya lebih menantang dibandingkan #7 maupun #3. Untuk urusan tidur (#6), alarm bawaan iOS dan Android sudah terpasang gratis di setiap ponsel meski sifatnya pasif dan mudah dimatikan sekali usap, sedangkan aplikasi relaksasi tidur global bertarif USD hanya menawarkan audio pengantar tidur tanpa protokol pengalih kebiasaan sebelum gulir media sosial dimulai. Untuk kecemasan malam (#4), ekosistem lokal sudah mengenal Riliv yang berfokus pada konseling psikolog berlisensi serta meditasi berbayar, berdampingan dengan Daylio sebagai pelacak *mood* harian gratis-berbayar yang bersifat umum. Celah produk tetap ada pada protokol transisi tidur tiga menit maupun pemandu *brain-dump* satu hingga dua menit berbahasa Indonesia, namun tingkat kesediaan membayar konsumen muda untuk layanan perilaku malam hari masih perlu dibuktikan lebih ketat di lapangan.

### 2.5 Ringkasan Peta Pasar dan Posisi Kompetitif

| Masalah | Bukti Lokal Kunci | Pesaing Utama & Tarif Riil | Kelemahan di Pasar Indonesia | Celah Produk |
| :--- | :--- | :--- | :--- | :--- |
| #5 Nyeri Layar | 69,1% nyeri punggung bawah mahasiswa; nyeri leher terkait lama kerja komputer | Stretchly, Workrave, BreakTimer (gratis, *open-source*) | Tampilan Workrave kaku; minim panduan gerak bahasa Indonesia peka rapat | Jalur B2B2C ergonomi kampus/kantor dan kartu gerak duduk singkat |
| #7 Kalori Lokal | Obesitas dewasa SKI 2023 naik ke 23,4% (dari 21,8%) | MyFitnessPal & FatSecret (freemium); Sirka mulai Rp1.125.000 | Data lokal MyFitnessPal minim; entri komunitas FatSecret sering keliru; Sirka mahal | Pelacak porsi visual warteg berbasis TKPI (freemium atau Rp15.000 hingga Rp39.000/bulan) |
| #3 Pemicu Fisik | GERD ganggu konsentrasi belajar; stres berkaitan dengan dispepsia mahasiswa | Migraine Buddy MBplus (USD 7.49/bln tahunan atau USD 89.99/thn, s.d. USD 12.49/bln) | Berbahasa Inggris, mahal bagi mahasiswa, hanya khusus migrain | Log malam 30 detik bahasa Indonesia berkorelasi N-of-1 untuk GERD, sakit kepala, jerawat |
| #6 Begadang | 59,5% mahasiswa kategori tinggi, 39,6% sedang; 93,8% jadwal padat | Alarm bawaan OS (gratis); aplikasi relaksasi tidur (USD bulanan) | Alarm OS pasif; fokus audio tidur tanpa substitusi kebiasaan layar | Protokol penutupan hari 3 menit dan aktivitas pengalih bebas layar |
| #4 Cemas Malam | Depresi tertinggi usia 15 hingga 24 tahun (2%, nasional 1,4%); *treatment gap* > 87% | Riliv (per sesi/paket konseling); Daylio (freemium) | Riliv fokus terapi formal; Daylio terlalu umum tanpa alur cemas malam | Pemandu *brain-dump* 1 hingga 2 menit via suara atau teks sebelum tidur |

## 3. Arah Implementasi dan Pemilihan Kandidat MVP

Menyandingkan skala masalah lokal dengan struktur harga pesaing mengubah urutan prioritas dari tahap seleksi literatur sebelumnya. Dua kandidat yang sempat berada di puncak kini memiliki jalur bisnis yang sangat berbeda, sementara satu kandidat lain menguat sebagai opsi *niche* yang sehat.

### 3.1 Kandidat Utama Jalur B2C: Pelacak Kalori Makanan Lokal (#7)

Jika sasaran utamanya adalah produk konsumen langsung (B2C) yang punya peluang monetisasi organik di Indonesia, Masalah #7 menjadi pilihan paling rasional. Kekosongan pasar menengah antara FatSecret dan Sirka memberi ruang posisi yang jelas, sekaligus ditopang frekuensi penggunaan alami dua hingga tiga kali setiap hari saat jam makan.

Agar realistis dikerjakan pada fase prototipe *vibe coding*, ruang lingkup MVP harus dibatasi secara disiplin pada kurasi 100 hingga 150 menu harian paling akrab (warteg, soto, pecel, gorengan, dan minuman manis) dengan rujukan TKPI. Kuncinya berada pada penghapusan friksi timbangan gram: pengguna cukup mengetuk satuan visual seperti centong nasi, potong lauk, sendok sayur, atau porsi mangkuk. Mengingat takaran minyak, gula, dan santan tiap pedagang kaki lima pasti berbeda, penyajian kalori sebaiknya memakai rentang realistis disertai tanda kepadatan minyak atau gula supaya pengguna tetap mendapat panduan porsi yang jujur tanpa ilusi presisi palsu.

### 3.2 Kandidat Eksekusi Tercepat dan Jalur B2B2C: Pengingat Peregangan Layar (#5)

Dari sisi kecepatan bangun dan minimnya ketergantungan data eksternal, Masalah #5 tetap menjadi prototipe paling cepat diwujudkan sebagai aplikasi web desktop maupun ekstensi peramban. Aplikasi ini bebas dari risiko akurasi basis data makanan maupun sensitivitas klaim kesehatan medis.

Konsekuensi dari hadirnya Stretchly dan BreakTimer secara gratis adalah penyesuaian target pembeli sejak hari pertama. Mengandalkan langganan mahasiswa perorangan berisiko macet, sehingga nilai jualnya perlu diarahkan ke skema B2B2C untuk tim perusahaan rintisan atau unit kemahasiswaan, bertumpu pada pengingat peka jadwal rapat agar presentasi tidak terpotong, kartu peregangan duduk 60 detik berbahasa Indonesia, serta ringkasan kepatuhan jeda mingguan.

### 3.3 Alternatif Niche Bernilai Tinggi: Pelacak Pemicu Keluhan Fisik (#3)

Masalah #3 layak dipertahankan sebagai opsi cadangan bernilai tinggi berkat kemauan membayar yang sudah terbukti oleh tarif Migraine Buddy sekaligus tingginya keluhan GERD dan dispepsia di kalangan mahasiswa. Prototipe log malam berdurasi 30 detik yang mengolah pola korelasi pribadi setelah 14 hari cukup ringan dibangun secara lokal. Batas desainnya wajib tegas: aplikasi berperan murni sebagai catatan observasi harian non-diagnosis tanpa rekomendasi obat, dengan keluaran utama berupa ringkasan satu halaman yang mudah dibawa saat berkonsultasi ke dokter.

## 4. Rencana dan Instrumen Validasi Lapangan

Ketiga jalur di Bab 3 masih menyisakan pertanyaan kunci yang hanya bisa dijawab oleh calon pengguna: seberapa sering keluhan itu benar-benar mengganggu aktivitas mereka, solusi apa yang sedang dipakai sekarang, dan apakah mereka bersedia menguji prototipe secara rutin serta membayar fitur lanjutannya. Untuk menjawabnya sebelum penulisan kode dimulai, saya menyiapkan survei Google Form bagi minimal 50 responden serta panduan wawancara semi-terstruktur untuk 10 hingga 15 mahasiswa dan pekerja muda urban.

### 4.1 Kuesioner Survei Kuantitatif (15 Pertanyaan Google Form)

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

### 4.2 Panduan Wawancara Semi-Terstruktur (10 hingga 15 Narasumber)

1. Ceritakan aktivitas harian Anda dari sore hingga menjelang tidur dalam tiga hari kerja terakhir; kapan rasa lelah fisik, pegal layar, atau keluhan makan paling terasa?
2. Saat keluhan yang paling sering mengganggu itu muncul, tindakan apa yang terakhir kali Anda coba, dan di titik mana Anda memutuskan berhenti melakukannya?
3. Jika pernah memakai FatSecret, MyFitnessPal, pengingat peregangan, atau aplikasi jurnal, langkah mana yang paling terasa membuang waktu?
4. Bagaimana kebiasaan makan siang dan makan malam Anda dalam seminggu (masak sendiri, beli di warteg/kaki lima, atau pesan antar daring)?
5. Ketika mencoba menjaga pola makan dengan hidangan lokal seperti soto atau nasi padang, seberapa penting bagi Anda mengetahui angka kalori pasti dibandingkan rentang perkiraan dan peringatan minyak/gula?
6. Pada momen malam hari sebelum tidur, pemicu apa yang paling sering membuat Anda menunda tidur atau terus menggulir ponsel melewati pukul 23.00?
7. Untuk keluhan fisik seperti maag, migrain, atau kulit berjerawat, seandainya aplikasi memberi ringkasan pola pemicu setelah 14 hari mencatat 30 detik per malam, faktor apa yang membuat Anda mau atau malas mengisi catatan di minggu pertama?
8. Fitur spesifik apa yang membuat Anda rela membayar Rp15.000 hingga Rp30.000 per bulan atau merekomendasikan aplikasi tersebut ke teman satu kos maupun rekan kerja?

### 4.3 Kriteria Keputusan Lanjut atau Berhenti (*Go/No-Go*)

Begitu minimal 50 tanggapan survei terkumpul, hasil pertanyaan 4 hingga 8 dan pertanyaan 13 diukur terhadap pagar keputusan yang ditetapkan pada [seleksi-royhan.md](./seleksi-royhan.md). Sebuah masalah layak masuk ke tahap pengembangan MVP apabila memenuhi dua syarat sekaligus: minimal 60% responden mengalami keluhan tersebut sedikitnya tiga hari per minggu (gabungan pilihan "3 hingga 4 hari" dan "5 hingga 7 hari") serta minimal 30% pemilih keluhan menyatakan "Ya, bersedia" mengikuti uji coba prototipe tujuh hari.

Apabila Masalah #7 dan Masalah #5 sama-sama melewati ambang tersebut, penentuan final akan bertumpu pada respons kesediaan membayar pada pertanyaan 14 untuk menguji daya tarik jalur B2C, ditimbang terhadap kesiapan akses mitra kampus atau perusahaan rintisan pada jalur B2B2C.

## 5. Daftar Pustaka

### Artikel Jurnal Indonesia Terverifikasi

1. Samaha, R. (2022). Nyeri Punggung Bawah dan Hubungannya dengan Lama Duduk pada Mahasiswa di Masa Pandemi COVID-19. *Preventif : Jurnal Kesehatan Masyarakat*. [https://doi.org/10.22487/preventif.v13i3.291](https://doi.org/10.22487/preventif.v13i3.291)
2. Jufri, & Indriani. (2023). Hubungan Waktu Kerja Dan Masa Kerja Dengan Risiko Keluhan Nyeri Leher (Neck Pain) Pada Pekerja Operator Komputer Di PT. Sucofindo Makassar Tahun 2022. *Jurnal Mitrasehat*. [https://doi.org/10.51171/jms.v12i2.337](https://doi.org/10.51171/jms.v12i2.337)
3. Khou, M. A., Sahrani, R., & Marella, B. (2024). Gambaran revenge bedtime procrastination pada mahasiswa. *Provitae: Jurnal Psikologi Pendidikan*, 17(1), 39-51. [https://doi.org/10.24912/provitae.v17i1.29995](https://doi.org/10.24912/provitae.v17i1.29995)
4. Royani, I., Syafitri, K., Hamzah, P. N., Kanang, I. L. D., & Mokhtar, S. (2024). Hubungan Gastroesophageal Reflux Disease (GERD) dengan Konsentrasi Belajar Mahasiswa Angkatan 2021. *Fakumi Medical Journal: Jurnal Mahasiswa Kedokteran*. [https://doi.org/10.33096/fmj.v4i3.410](https://doi.org/10.33096/fmj.v4i3.410)
5. Ashari, A. N., Yuniati, Y., & Murti, I. S. (2021). Hubungan tingkat stres dengan kejadian dispepsia fungsional pada mahasiswa Fakultas Kedokteran Universitas Mulawarman. *Jurnal Kesehatan Tambusai*. [https://doi.org/10.31004/jkt.v2i2.1826](https://doi.org/10.31004/jkt.v2i2.1826)

### Laporan Nasional dan Rujukan Literatur Global

1. Kementerian Kesehatan Republik Indonesia (2024). Laporan Survei Kesehatan Indonesia (SKI) 2023 (prevalensi obesitas dewasa 23,4%, depresi nasional 1,4%, kelompok usia 15 hingga 24 tahun sebesar 2%, serta *treatment gap* di atas 87%).
2. Rujukan 23 artikel ilmiah global tervalidasi Crossref dan PubMed untuk analisis klinis dan perilaku ke-10 masalah awal tercantum lengkap pada Bagian 5 dokumen [seleksi-royhan.md](./seleksi-royhan.md).
