# Laporan Seleksi Ide Bisnis SaaS B2B dan Telaah Literatur Regulasi Indonesia

| Identitas Laporan | Keterangan |
| :--- | :--- |
| Penulis | Muhammad Royhan AFN (NIM 12010224130039) |
| Mata Kuliah | Bisnis Digital (2024), Kelompok 3 |
| Tema Riset | B2B Compliance dan Operational SaaS |
| Tanggal | 23 November 2026 |
| Rujukan Tahap 1 | [ide-01-10-royhan.md](../phase-1-50-ide/ide-01-10-royhan.md) |

## 1. Pendahuluan dan Kerangka Seleksi

Sepuluh konsep produk pada [ide-01-10-royhan.md](../phase-1-50-ide/ide-01-10-royhan.md) sejak awal membidik segmen usaha dan fasilitas layanan di Indonesia yang berhadapan dengan kewajiban administrasi maupun kepatuhan regulasi. Kejelasan siapa pihak pembayar menjadi keunggulan awal daftar tersebut, karena keputusan pembelian perangkat lunak di lingkungan usaha bertumpu pada penghematan waktu kerja atau pengurangan risiko denda finansial.

Supaya pemilihan lima ide prioritas memiliki dasar yang dapat dipertanggungjawabkan, saya menerapkan dua lapis penyaringan. Lapis pertama menelaah 18 artikel jurnal Indonesia terindeks Crossref yang terbit dalam kurun 2022 hingga 2026 bersama payung regulasi nasional masing-masing sektor. Lapis kedua menyaring seluruh sepuluh ide ke dalam matriks skor tertimbang untuk memisahkan masalah berulang yang layak dibangun menjadi prototipe MVP dari ide yang pasarnya sudah terlalu padat atau frekuensinya terlalu jarang.

## 2. Telaah Literatur dan Regulasi untuk 10 Ide SaaS B2B

Supaya pembahasan berjalan runtut sesuai konteks pembayarnya, sepuluh ide Tahap 1 dikelompokkan ke dalam tiga klaster operasional nyata: perpajakan dan arus kas, kepatuhan regulasi usaha, serta operasional klinik dan apotek.

### 2.1 Klaster Perpajakan dan Arus Kas (PajakSiap dan PotongIn)

Modernisasi sistem perpajakan Indonesia lewat implementasi Coretax DJP dan PMK 81/2024 memaksa pelaku UMKM dan konsultan pajak menyesuaikan alur kerja pelaporan mereka dalam waktu singkat. Riset Artha Aryasa dan Sari Dewi (2025) mencatat bahwa sosialisasi PMK 81/2024 dan modernisasi Coretax berpengaruh langsung terhadap kepatuhan wajib pajak UMKM ([DOI: 10.32534/jpk.v12i4.7992](https://doi.org/10.32534/jpk.v12i4.7992)). Pada praktiknya, transisi ini tetap menyisakan gesekan operasional di lapangan: studi Dewi, Lukman, dan Henny (2026) mengidentifikasi kendala teknis aplikasi Coretax serta kesenjangan pemahaman wajib pajak sebagai penghambat utama kepatuhan saat pelaporan berjalan ([DOI: 10.65307/je.v1i4.156](https://doi.org/10.65307/je.v1i4.156)). Di sinilah **PajakSiap (#1)** menempati peran sebagai lapisan asisten pra-pelaporan yang membantu konsultan pajak maupun UMKM memvalidasi faktur, kalender tenggat, dan kelengkapan dokumen sebelum masuk ke portal resmi.

Persoalan yang lebih tajam dan langsung menyentuh uang tunai perusahaan justru muncul pada transaksi antarperusahaan (B2B) yang dikenai pemotongan PPh Pasal 23. Sejak diberlakukannya e-Bupot Unifikasi, Fitriani dan Muslimin (2024) menunjukkan bahwa digitalisasi bukti potong memang meningkatkan ketertiban pengisian dan pelaporan PPh Pasal 23 dari sisi pemotong pajak ([DOI: 10.30640/akuntansi45.v5i2.3339](https://doi.org/10.30640/akuntansi45.v5i2.3339)), sementara kajian Jannah dan Wijaya (2025) menegaskan bahwa proses e-Bupot sangat bergantung pada validitas data dan akurasi sinkronisasi administrasi ([DOI: 10.54957/jurnalku.v5i3.1618](https://doi.org/10.54957/jurnalku.v5i3.1618)). Celah yang luput disentuh oleh portal pemerintah adalah sisi *vendor penerima bukti potong*: ratusan berkas PDF bukti potong dikirim terpisah lewat email atau WhatsApp oleh berbagai klien, sering telat ditagih, lalu direkap manual saat menghitung kredit pajak tahunan. **PotongIn (#2)** menjawab langsung kebocoran kredit pajak tersebut lewat kotak masuk khusus bukti potong yang langsung terhubung ke invoice.

### 2.2 Klaster Kepatuhan Regulasi Usaha (PrivasiKita, HalalSiap, IzinWatch, K3Lens, dan KerjaPatuh)

Di luar pajak, badan usaha di Indonesia berhadapan dengan lima payung regulasi sektoral yang tingkat urgensi hariannya berbeda jauh satu sama lain. Pada ranah perlindungan data, berlakunya UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) membawa konsekuensi hukum bagi perusahaan pengelola data konsumen. Kajian Junaedi (2025) memaparkan urgensi tata kelola data pribadi di era digital sesuai mandat UU PDP ([DOI: 10.51878/knowledge.v5i2.5269](https://doi.org/10.51878/knowledge.v5i2.5269)), sementara Rinjani dan Firmansyah (2025) menyoroti hambatan implementasi seperti keterbatasan kesiapan teknis dan tata kelola internal perusahaan ([DOI: 10.38043/jah.v8i1.6793](https://doi.org/10.38043/jah.v8i1.6793)). Meskipun demikian, **PrivasiKita (#3)** cenderung dibutuhkan secara berkala atau saat audit kepatuhan saja oleh perusahaan menengah ke atas.

Kebutuhan yang lebih merata di sektor usaha kecil tampak pada kewajiban sertifikasi halal di bawah koordinasi BPJPH dan PP Nomor 42 Tahun 2024. Penelitian Gustiana (2023) mengulas efektivitas peran BPJPH dalam mendorong sertifikasi halal UMKM sekaligus kendala administratif pelaku usaha dalam menyiapkan dokumen ([DOI: 10.32493/amq.v1i1.31673](https://doi.org/10.32493/amq.v1i1.31673)), sedangkan studi komparatif Jannah, Suryani, dan Syarifudin (2025) menegaskan posisi kelembagaan BPJPH dalam ekosistem ekonomi halal nasional ([DOI: 10.32939/dhb.v6i1.4937](https://doi.org/10.32939/dhb.v6i1.4937)). Bagi UMKM pangan dan pendamping proses produk halal (P3H), penataan daftar bahan, pemasok, dan alur produksi masih banyak dilakukan secara terpisah di folder manual, sehingga **HalalSiap (#4)** memiliki pijakan kebutuhan operasional yang jelas.

Tiga ide kepatuhan lainnya menghadapi keterbatasan frekuensi maupun kejenuhan pasar. Sistem perizinan berusaha OSS-RBA menurut Agung, Sudaryat, dan Suryamah (2022) memberi kepastian hukum bagi UMKM ([DOI: 10.31289/mercatoria.v15i2.7793](https://doi.org/10.31289/mercatoria.v15i2.7793)), sementara Wahyuniarti, Karjoko, dan Candrakirana (2024) mencatat masih adanya kendala literasi digital pelaku usaha di daerah saat mengurus NIB ([DOI: 10.62383/terang.v1i1.123](https://doi.org/10.62383/terang.v1i1.123)). Namun izin usaha umumnya hanya berubah setahun sekali atau saat ekspansi cabang, sehingga **IzinWatch (#5)** sulit mendorong pemakaian rutin setiap minggu. Pada isu keselamatan kerja di bawah PP Nomor 50 Tahun 2012 (SMK3), Salianto, Akhyar, dan Subhan (2022) menelaah pentingnya evaluasi penerapan K3 secara konsisten ([DOI: 10.55904/nautical.v1i6.326](https://doi.org/10.55904/nautical.v1i6.326)), sejalan dengan prototipe aplikasi seluler SMK3 oleh Nasution (2023) untuk mendukung pemantauan lapangan ([DOI: 10.59574/jpk.v1i1.20](https://doi.org/10.59574/jpk.v1i1.20)). Kendati relevan bagi pabrik dan kontraktor, pasar **K3Lens (#6)** menuntut proses penjualan korporasi yang panjang. Sementara itu, di ranah ketenagakerjaan, studi Susanti (2024) ([DOI: 10.46799/syntax-idea.v6i8.4276](https://doi.org/10.46799/syntax-idea.v6i8.4276)) dan Mudiyono (2025) ([DOI: 10.18860/jibl.v9i3.17166](https://doi.org/10.18860/jibl.v9i3.17166)) memang menyoroti masalah penunggakan iuran BPJS Ketenagakerjaan serta pengawasan kepatuhan perusahaan, tetapi fungsi kepatuhan HR dan BPJS pada **KerjaPatuh (#7)** sudah digarap mapan oleh platform HRIS dan payroll lengkap.

### 2.3 Klaster Operasional Klinik dan Apotek (RekamKlinik, KlaimLacak, dan StokObat)

Sektor fasilitas kesehatan tingkat pertama mengalami tekanan digitalisasi yang tinggi sejak berlakunya Permenkes Nomor 24 Tahun 2022 tentang kewajiban Rekam Medis Elektronik (RME) yang terhubung ke platform SATUSEHAT. Analisis Juliansyah (2025) menguraikan manfaat sistem RME di fasilitas kesehatan Indonesia di samping kendala kesiapan infrastruktur jaringan dan sumber daya manusia ([DOI: 10.7454/ihpa.v10i1.1140](https://doi.org/10.7454/ihpa.v10i1.1140)). Walaupun kebutuhannya nyata, membangun **RekamKlinik (#8)** sebagai produk RME penuh di tahap awal tergolong berat karena berhadapan langsung dengan pemain klinik yang sudah mengantongi sertifikasi integrasi resmi dan bahkan menawarkan paket dasar gratis.

Ruang yang jauh lebih tajam justru berada di dua celah operasional yang menyangkut arus kas harian klinik dan apotek. Pada urusan pembiayaan BPJS Kesehatan, penelitian Kharisma Sendy dkk. (2026) terhadap klaim rawat inap berstatus *pending* menunjukkan bahwa ketidaklengkapan berkas medis serta ketidaktepatan kode diagnosis terus menghambat pencairan dana fasilitas kesehatan ([DOI: 10.7454/eki.v11i1.1185](https://doi.org/10.7454/eki.v11i1.1185)). Alat ringan seperti **KlaimLacak (#9)** untuk memeriksa kelengkapan berkas pra-pengajuan dan memantau umur piutang klaim menargetkan langsung titik sumbatan arus kas tersebut. Di sisi logistik obat, tinjauan Danishara dan Lestari (2026) menegaskan peran metode *First Expired First Out* (FEFO) dalam menekan kerugian obat kedaluwarsa di apotek ([DOI: 10.61132/obat.v4i5.2427](https://doi.org/10.61132/obat.v4i5.2427)), diperkuat implementasi sistem informasi stok berbasis FEFO oleh Fitrulloh, Kristyawan, dan Kacung (2025) untuk mengurangi kesalahan pencatatan manual ([DOI: 10.51401/jinteks.v7i2.6029](https://doi.org/10.51401/jinteks.v7i2.6029)). Karena fokusnya spesifik pada pergerakan batch dan batas kedaluwarsa, **StokObat (#10)** jauh lebih ringan dibangun dibandingkan sistem klinik menyeluruh.

## 3. Matriks Seleksi Tertimbang dan 5 Ide Terpilih

Untuk memilih lima ide paling layak diuji ke pasar Indonesia, seluruh sepuluh ide dinilai memakai enam kriteria tertimbang dengan skala 1 (sangat rendah) hingga 5 (sangat tinggi) dan nilai maksimum 5.00. Pembobotan memberi porsi terbesar pada tekanan regulasi dan dampak finansial serta kejelasan pembayar, sebab dua faktor inilah yang menentukan apakah produk B2B benar-benar dibeli atau sekadar dicoba gratis.

| Kriteria Penilaian | Bobot | Definisi Operasional |
| :--- | :---: | :--- |
| Tekanan Regulasi dan Dampak Finansial | 25% | Seberapa langsung ide menekan risiko denda, kehilangan kredit pajak, obat kedaluwarsa, atau penundaan arus kas. |
| Frekuensi Operasional | 15% | Seberapa sering alur kerja tersebut terjadi dalam ritme harian, mingguan, atau bulanan tim operasional. |
| Kejelasan Pembayar dan Kemauan Membayar | 20% | Kematangan anggaran dan kejelasan pihak pengambil keputusan pembelian di perusahaan atau fasilitas layanan. |
| Celah Pasar dan Diferensiasi | 15% | Ketersediaan ruang inovasi yang belum tertutup oleh software akuntansi, PJAP, HRIS, atau SIM klinik mapan. |
| Kelayakan Implementasi MVP | 15% | Kemudahan membangun prototipe fungsional berbasis web, OCR, WhatsApp/email, dan ekspor Excel tanpa izin negara yang panjang. |
| Kemudahan Validasi Lapangan | 10% | Kemudahan mengakses calon responden wawancara dan data sampel kerja nyata di sekitar lingkungan bisnis lokal. |

Hasil perhitungan skor tertimbang untuk kesepuluh ide tersaji pada tabel berikut.

| Peringkat | Kode & Nama Ide | Regulasi & Finansial (25%) | Frekuensi (15%) | Pembayar (20%) | Celah Pasar (15%) | MVP (15%) | Validasi (10%) | Total Skor |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | #2 PotongIn (Kotak masuk bukti potong PPh 23) | 5 | 4 | 5 | 5 | 5 | 4 | **4.75** |
| 2 | #1 PajakSiap (Asisten kepatuhan UMKM & Coretax) | 5 | 4 | 4 | 3 | 4 | 5 | **4.20** |
| 3 | #9 KlaimLacak (Pelacak status & *pending* klaim BPJS) | 5 | 5 | 4 | 4 | 3 | 3 | **4.15** |
| 4 | #10 StokObat (Stok obat FEFO & kedaluwarsa) | 4 | 5 | 4 | 3 | 5 | 4 | **4.15** |
| 5 | #4 HalalSiap (Dokumen sertifikasi halal UMKM) | 4 | 3 | 3 | 4 | 5 | 5 | **3.90** |
| 6 | #3 PrivasiKita (Kesiapan kepatuhan UU PDP) | 4 | 2 | 4 | 4 | 4 | 2 | **3.50** |
| 7 | #6 K3Lens (Arsip & audit dokumen SMK3) | 4 | 3 | 4 | 3 | 3 | 2 | **3.35** |
| 8 | #8 RekamKlinik (RME ringan klinik kecil) | 5 | 5 | 3 | 1 | 2 | 3 | **3.35** |
| 9 | #5 IzinWatch (Pemantau masa berlaku izin OSS-RBA) | 3 | 2 | 3 | 4 | 5 | 3 | **3.30** |
| 10 | #7 KerjaPatuh (Kepatuhan ketenagakerjaan & BPJS) | 4 | 3 | 3 | 1 | 3 | 2 | **2.85** |

Lima ide teratas, yakni **PotongIn (4.75)**, **PajakSiap (4.20)**, **KlaimLacak (4.15)**, **StokObat (4.15)**, dan **HalalSiap (3.90)**, memisahkan diri dengan selisih 0.40 poin dari peringkat keenam (**PrivasiKita**, 3.50). PotongIn menduduki peringkat pertama karena menyentuh uang kas langsung berupa kredit pajak PPh 23 yang terbuang apabila bukti potong hilang, sekaligus dapat dijalankan sebagai lapisan dokumen di luar infrastruktur PJAP resmi tanpa izin negara yang berbelit. PajakSiap menyusul di posisi kedua dengan fokus pada pekerjaan pra-pelaporan konsultan pajak kecil yang menangani puluhan UMKM di masa transisi Coretax.

Sebaliknya, lima ide terbawah tersaring keluar karena dua kendala struktural. Pertama, **RekamKlinik (#8)** dan **KerjaPatuh (#7)** berhadapan langsung dengan pasar yang sudah sangat padat oleh sistem klinik bersertifikat SATUSEHAT maupun platform HRIS lengkap, sehingga skor diferensiasinya jatuh ke angka 1. Kedua, **PrivasiKita (#3)**, **K3Lens (#6)**, dan **IzinWatch (#5)** menghadapi frekuensi pakai tahunan atau siklus penjualan korporasi yang panjang, sehingga lebih sulit divalidasi cepat dan rawan ditinggalkan setelah satu kali audit selesai.

## 4. Daftar Pustaka Terverifikasi

Seluruh 18 artikel ilmiah Indonesia berikut telah diverifikasi metadatanya melalui registri Crossref:

1. Artha Aryasa, I. P. G. C., & Sari Dewi, C. I. R. (2025). Pengaruh Sosialisasi PMK 81/2024 dan Modernisasi Coretax terhadap Kepatuhan Wajib Pajak UMKM di Tabanan. *Jurnal Proaksi*, 12(4), 694-711. [https://doi.org/10.32534/jpk.v12i4.7992](https://doi.org/10.32534/jpk.v12i4.7992)
2. Dewi, M. R. P., Lukman, H., & Henny. (2026). Analisis hambatan dalam implementasi aplikasi Coretax terhadap kepatuhan pajak oleh wajib pajak. *Jelajah Ekonomi: Jurnal Ekonomi dan Bisnis Indonesia*, 1(4), 151-162. [https://doi.org/10.65307/je.v1i4.156](https://doi.org/10.65307/je.v1i4.156)
3. Fitriani, N., & Muslimin. (2024). Analisis implementasi e-Bupot Unifikasi terhadap kepatuhan pajak dalam pelaksanaan pengisian dan pelaporan Pajak Penghasilan Pasal 23 di PT HD Surabaya. *AKUNTANSI 45*, 5(2), 75-85. [https://doi.org/10.30640/akuntansi45.v5i2.3339](https://doi.org/10.30640/akuntansi45.v5i2.3339)
4. Jannah, A. M., & Wijaya, S. (2025). Kepatuhan pajak dalam pusaran digitalisasi: Implementasi e-bupot untuk PPh Pasal 21 program pensiun di DPLK PT Bank Negara Indonesia. *Jurnalku*, 5(3), 272-292. [https://doi.org/10.54957/jurnalku.v5i3.1618](https://doi.org/10.54957/jurnalku.v5i3.1618)
5. Rinjani, M. A., & Firmansyah, R. (2025). Hambatan Implementasi UU 27/2022 dan Strategi Penguatan Perlindungan Data Pribadi di Indonesia. *Jurnal Analisis Hukum*, 8(1), 70-83. [https://doi.org/10.38043/jah.v8i1.6793](https://doi.org/10.38043/jah.v8i1.6793)
6. Junaedi, A. M. (2025). Urgensi perlindungan data pribadi dalam era digital: analisis Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi. *KNOWLEDGE: Jurnal Inovasi Hasil Penelitian dan Pengembangan*, 5(2), 247-257. [https://doi.org/10.51878/knowledge.v5i2.5269](https://doi.org/10.51878/knowledge.v5i2.5269)
7. Gustiana, R. (2023). Efektifitas BPJPH terhadap Sertifikasi Halal Produk UMKM Indonesia. *Al-Maqrizi: Jurnal Ekonomi Syariah dan Studi Islam*, 1(1), 1-21. [https://doi.org/10.32493/amq.v1i1.31673](https://doi.org/10.32493/amq.v1i1.31673)
8. Jannah, M. N., Suryani, & Syarifudin, E. (2025). Halal Economic Ecosystem of Indonesia and Thailand through Halal Certification Bodies (BPJPH & CICOT). *Al Dzahab*, 6(1), 55-62. [https://doi.org/10.32939/dhb.v6i1.4937](https://doi.org/10.32939/dhb.v6i1.4937)
9. Agung, R. H. P. A., Sudaryat, & Suryamah, A. (2022). Pendaftaran Perizinan Melalui OSS RBA terhadap UMKM Ditinjau dari Teori Kepastian Hukum. *Jurnal Mercatoria*, 15(2), 160-166. [https://doi.org/10.31289/mercatoria.v15i2.7793](https://doi.org/10.31289/mercatoria.v15i2.7793)
10. Wahyuniarti, D. P. S., Karjoko, L., & Candrakirana, R. (2024). Implementasi Pelaksanaan Perizinan Berusaha Bagi Usaha Mikro Kecil Dan Menengah di Kota Surakarta Melalui Online Single Submission Risk Based Approach. *Terang: Jurnal Kajian Ilmu Sosial, Politik dan Hukum*, 1(1), 290-297. [https://doi.org/10.62383/terang.v1i1.123](https://doi.org/10.62383/terang.v1i1.123)
11. Nasution, M. I. (2023). Pengembangan Sistem Manajemen Keselamatan Dan Kesehatan Kerja PP 50 Tahun 2012 Berbasis Mobile Application. *Jurnal Pengembangan Ketenagakerjaan*, 1(1). [https://doi.org/10.59574/jpk.v1i1.20](https://doi.org/10.59574/jpk.v1i1.20)
12. Salianto, Akhyar, M., & Subhan, M. (2022). Evaluasi penerapan keselamatan dan kesehatan kerja (K3) berdasarkan sistem manajemen keselamatan dan kesehatan kerja (SMK3): studi literature. *Nautical: Jurnal Ilmiah Multidisiplin Indonesia*, 1(6), 396-399. [https://doi.org/10.55904/nautical.v1i6.326](https://doi.org/10.55904/nautical.v1i6.326)
13. Susanti, I. (2024). Efektivitas Penegakan Hukum Terhadap Perusahaan yang Mengabaikan Tunggakan Iuran BPJS Ketenagakerjaan. *Syntax Idea*, 6(8), 3625-3641. [https://doi.org/10.46799/syntax-idea.v6i8.4276](https://doi.org/10.46799/syntax-idea.v6i8.4276)
14. Mudiyono. (2025). Efektivitas Pengawasan Dinas Ketenagakerjaan Jawa Timur Terhadap Perusahaan Penunggak Iuran BPJS Ketenagakerjaan. *Journal of Islamic Business Law*, 9(3), 63-70. [https://doi.org/10.18860/jibl.v9i3.17166](https://doi.org/10.18860/jibl.v9i3.17166)
15. Juliansyah, R. (2025). Implementation of EMR System in Indonesian Health Facilities: Benefits and Constraints. *Journal of Indonesian Health Policy and Administration*, 10(1). [https://doi.org/10.7454/ihpa.v10i1.1140](https://doi.org/10.7454/ihpa.v10i1.1140)
16. Kharisma Sendy, J. S., dkk. (2026). Gambaran Penyebab Klaim BPJS Rawat Inap Berstatus Pending di Rumah Sakit Ciremai Kota Cirebon Tahun 2025. *Jurnal Ekonomi Kesehatan Indonesia*, 11(1). [https://doi.org/10.7454/eki.v11i1.1185](https://doi.org/10.7454/eki.v11i1.1185)
17. Danishara, A., & Lestari, K. (2026). Penerapan Metode FIFO dan FEFO dalam Pengelolaan Obat di Apotek: Literatur Review. *OBAT: Jurnal Riset Ilmu Farmasi dan Kesehatan*, 4(5), 103-114. [https://doi.org/10.61132/obat.v4i5.2427](https://doi.org/10.61132/obat.v4i5.2427)
18. Fitrulloh, M. J. A., Kristyawan, Y., & Kacung, S. (2025). Sistem informasi manajemen stok obat pada Apotek Jafna menggunakan metode FEFO. *Jurnal Informatika Teknologi dan Sains (Jinteks)*, 7(2), 956-965. [https://doi.org/10.51401/jinteks.v7i2.6029](https://doi.org/10.51401/jinteks.v7i2.6029)
