# Laporan Riset Pasar, Audit Kompetitor, dan Rancangan Validasi B2B SaaS

| Identitas Laporan | Keterangan |
| :--- | :--- |
| Penulis | Muhammad Royhan AFN (NIM 12010224130039) |
| Mata Kuliah | Bisnis Digital (2024), Kelompok 3 |
| Tema Riset | B2B Compliance dan Operational SaaS |
| Tanggal | 23 November 2026 |
| Dokumen Terkait | [ide-01-10-royhan.md](../phase-1-50-ide/ide-01-10-royhan.md) dan [seleksi-royhan.md](./seleksi-royhan.md) |

## 1. Pendahuluan, Cakupan Data, dan Batasan Riset

Matriks seleksi pada [seleksi-royhan.md](./seleksi-royhan.md) menyaring sepuluh ide B2B dari [ide-01-10-royhan.md](../phase-1-50-ide/ide-01-10-royhan.md) menjadi lima kandidat paling potensial: **PotongIn (#2)**, **PajakSiap (#1)**, **KlaimLacak (#9)**, **StokObat (#10)**, dan **HalalSiap (#4)**. Kelima produk ini unggul secara skor karena menyentuh kewajiban regulasi rutin atau kebocoran kas langsung di pihak pembayar.

Skor literatur tetap perlu diuji terhadap kondisi persaingan riil di Indonesia sebelum kode prototipe ditulis. Untuk itu, saya menyandingkan temuan jurnal Indonesia terverifikasi dan aturan pelaksana masing-masing sektor dengan fitur serta tarif layanan B2B yang sudah beredar di pasar. Satu batasan perlu dicatat secara terbuka: laporan ini memetakan data sekunder dan audit kompetitor nyata, sementara konfirmasi langsung dari minimal 30 pelaku usaha, konsultan pajak, maupun admin faskes disiapkan sebagai langkah lapangan memakai instrumen pada Bab 4.

## 2. Peta Masalah Operasional dan Persaingan Pasar di Indonesia

Kelima kandidat terpilih tersebar di tiga segmen pembayar yang struktur kompetisinya berbeda jauh satu sama lain. Menggabungkan bukti lokal dengan posisi para pemain eksisting di tiap klaster memperlihatkan di mana celah produk yang benar-benar bisa dimasuki oleh tim kecil.

### 2.1 Klaster Pajak B2B: PotongIn (#2) dan PajakSiap (#1)

Transisi menuju Coretax DJP dan implementasi PMK 81/2024 mendorong perusahaan maupun UMKM menertibkan pencatatan pajak mereka, sebagaimana terlihat dalam kajian Artha Aryasa dan Sari Dewi (2025) mengenai dampak modernisasi Coretax terhadap kepatuhan UMKM ([DOI: 10.32534/jpk.v12i4.7992](https://doi.org/10.32534/jpk.v12i4.7992)). Pada sisi pelaksanaannya, Dewi, Lukman, dan Henny (2026) masih mencatat hambatan teknis aplikasi serta kebingungan wajib pajak dalam menyesuaikan alur pelaporan baru ([DOI: 10.65307/je.v1i4.156](https://doi.org/10.65307/je.v1i4.156)). Untuk PPh Pasal 23, penelitian Fitriani dan Muslimin (2024) memang membuktikan e-Bupot Unifikasi menertibkan proses pembuatan bukti potong di pihak pemotong ([DOI: 10.30640/akuntansi45.v5i2.3339](https://doi.org/10.30640/akuntansi45.v5i2.3339)), namun pihak vendor yang menerima potongan 2% tersebut justru sering kewalahan mengumpulkan berkas PDF bukti potong dari puluhan klien melalui email dan grup WhatsApp.

Menariknya, peta penyedia jasa aplikasi perpajakan (PJAP) resmi mitra DJP yang sudah mapan seperti **Mekari Klikpajak** (paket gratis terbatas hingga paket berbayar mulai sekitar Rp250.000 per bulan, terintegrasi dengan Mekari Jurnal) dan **OnlinePajak** (skema freemium hingga tier perusahaan) berfokus pada sisi *penerbitan* faktur, e-Billing, dan e-Bupot oleh perusahaan pemotong. Celah di sisi *penerima bukti potong* (PotongIn) justru dibiarkan kosong dan masih ditangani secara manual memakai folder PDF serta rekap Excel bulanan. Adapun untuk **PajakSiap**, persaingan langsung dengan Mekari Klikpajak atau OnlinePajak terlalu berat bila memosisikan diri sebagai alat setor dan lapor resmi; peluang yang jauh lebih aman ada pada lapisan asisten pra-pelaporan bagi konsultan pajak kecil yang menangani puluhan klien UMKM sekaligus.

### 2.2 Klaster Klinik dan Apotek: KlaimLacak (#9) dan StokObat (#10)

Di sektor layanan kesehatan tingkat pertama dan lanjutan, persoalan administrasi langsung memukul arus kas. Analisis Juliansyah (2025) mencatat bahwa penerapan Rekam Medis Elektronik (RME) di Indonesia memang membawa manfaat integrasi data, namun kendala jaringan dan kesiapan sumber daya manusia masih sering menghambat alur kerja di fasilitas kesehatan ([DOI: 10.7454/ihpa.v10i1.1140](https://doi.org/10.7454/ihpa.v10i1.1140)). Sumbatan paling mahal terlihat pada pembiayaan JKN: studi Kharisma Sendy dkk. (2026) mendapati bahwa berkas penunjang medis yang kurang lengkap dan ketidaktepatan pengkodean INA-CBGs terus membuat klaim BPJS Kesehatan berstatus *pending* ([DOI: 10.7454/eki.v11i1.1185](https://doi.org/10.7454/eki.v11i1.1185)). Sementara pada lini farmasi, tinjauan Danishara dan Lestari (2026) menekankan pentingnya disiplin metode *First Expired First Out* (FEFO) agar stok obat kedaluwarsa tidak menggerus margin apotek ([DOI: 10.61132/obat.v4i5.2427](https://doi.org/10.61132/obat.v4i5.2427)).

Ketika ditinjau dari sisi kompetitor, pasar software klinik di Indonesia ternyata sudah terisi penuh oleh pemain besar. **Klinik Pintar** menyediakan RME terintegrasi SATUSEHAT dan PCare BPJS dengan **Paket Mandiri gratis** untuk praktik dokter perorangan, **Assist.id** menawarkan ERP klinik lengkap beserta modul apotek FEFO dan *bridging* BPJS, dan **Trustmedis** memasarkan SIM klinik maupun apotek mulai kisaran Rp500.000 per bulan. Situasi ini menyiratkan dua implikasi bisnis. Pertama, **KlaimLacak** tetap bernilai tinggi bagi klinik atau RS kecil selama diposisikan sebagai *alat audit kelengkapan berkas pra-klaim* dan pelacak umur piutang berbasis ekspor data, tanpa mewajibkan klinik membongkar SIM utama mereka. Kedua, **StokObat** harus menyasar apotek mandiri atau toko obat kecil yang enggan mengadopsi ERP penuh, dengan antarmuka input batch kedaluwarsa yang secepat kasir biasa.

### 2.3 Klaster Kepatuhan Pangan UMKM: HalalSiap (#4)

Di luar pajak dan klinik, mandat sertifikasi halal di bawah BPJPH dan PP Nomor 42 Tahun 2024 terus memperluas pasar pendampingan dokumen usaha pangan. Gustiana (2023) mengulas peran BPJPH dalam mempercepat sertifikasi halal UMKM sekaligus menyoroti hambatan teknis pelaku usaha kecil ketika merapikan dokumen persyaratan ([DOI: 10.32493/amq.v1i1.31673](https://doi.org/10.32493/amq.v1i1.31673)). Kanal resmi pemerintah seperti portal SiHalal dan program fasilitasi SEHATI memang tersedia gratis untuk pengajuan, tetapi sistem tersebut berfokus pada tahap registrasi akhir. Sebelum mendaftar, UMKM pangan menengah maupun pendamping proses produk halal (P3H) tetap harus menyusun daftar bahan baku, memantau masa berlaku sertifikat pemasok, dan merapikan alur produksi SJPH. Ruang bagi **HalalSiap** terbuka pada sisi *alat kerja pra-pengajuan* bagi koordinator pendamping halal atau UMKM dengan puluhan varian bahan baku.

### 2.4 Ringkasan Peta Pasar 5 Kandidat Prioritas

| Peringkat & Ide | Target Pembayar Utama | Pesaing Eksisting & Tarif Riil | Celah Kerja yang Belum Terisi | Hambatan Utama |
| :--- | :--- | :--- | :--- | :--- |
| 1. #2 PotongIn | Vendor B2B jasa/agensi & akuntan | Mekari Klikpajak (mulai ~Rp250.000/bln), OnlinePajak (freemium) | Kotak masuk khusus *penerima* bukti potong PPh 23, OCR, dan cocokkan ke invoice | Akurasi OCR tata letak PDF Coretax/e-Bupot beragam |
| 2. #1 PajakSiap | Konsultan pajak kecil & UMKM berbadan usaha | Mekari Klikpajak, OnlinePajak, portal DJP Coretax | Asisten pra-pelaporan multi-klien (checklist dokumen & validasi format sebelum impor) | Perubahan berkala aturan dan skema impor Coretax |
| 3. #9 KlaimLacak | Admin casemix klinik & RS kecil | Assist.id, Trustmedis (~Rp500.000+/bln), VClaim BPJS | Checklist kelengkapan berkas pra-klaim dan pelacak umur klaim *pending* di luar ERP berat | Akses data klinis sensitif dan batas integrasi VClaim |
| 4. #10 StokObat | Pemilik apotek mandiri & toko obat | Assist.id (modul farmasi), Trustmedis, Excel manual | Pengingat kedaluwarsa FEFO ringan tanpa biaya dan kerumitan ERP rumah sakit | Disiplin staf menginput nomor batch & tanggal kedaluwarsa saat barang datang |
| 5. #4 HalalSiap | Pendamping halal (P3H) & UMKM pangan menengah | Portal SiHalal BPJPH & program SEHATI (gratis pemerintah) | Manajemen daftar bahan, dokumen pemasok, dan pengingat perpanjangan SJPH sebelum unggah | Kemauan membayar rendah pada usaha mikro skala rumahan |

## 3. Arah Implementasi dan Penentuan Kandidat Utama MVP

Hasil audit di Bab 2 menegaskan catatan penting pada [ide-01-10-royhan.md](../phase-1-50-ide/ide-01-10-royhan.md): agar cepat dipakai oleh staf keuangan maupun operasional di Indonesia tanpa proses migrasi sistem yang berat, versi awal produk harus menyatu dengan kebiasaan kerja mereka saat ini, yakni **jalur masuk lewat WhatsApp/email** dan **keluaran langsung ke Excel**.

### 3.1 Kandidat Utama MVP: PotongIn (#2)

Dari kelima kandidat terpilih, **PotongIn** memiliki kombinasi paling bersih antara nilai ekonomi langsung, minimnya perang fitur melawan raksasa PJAP, dan kemudahan pembangunan prototipe. Setiap satu bukti potong PPh 23 sebesar 2% yang terselip berarti vendor jasa langsung kehilangan hak kredit pajak tahunan senilai 2% dari nilai tagihan tersebut. Pada sisi teknis, PotongIn berperan sebagai pengelola arsip dan rekonsiliasi bukti potong yang diterima vendor, sehingga tidak membutuhkan lisensi resmi PJAP DJP untuk berjalan.

Alur MVP yang realistis dibangun cukup terdiri atas empat langkah: vendor atau staf keuangan meneruskan PDF bukti potong dari WhatsApp atau email masuk ke ruang kerja PotongIn; sistem membaca data inti (NPWP pemotong, nomor bukti potong, masa pajak, nominal DPP, dan PPh 23 terpotong) secara otomatis; sistem mencocokkan bukti potong tersebut dengan daftar invoice tagihan yang diunggah dari Excel sehingga langsung terlihat klien mana yang belum mengirim bukti potong; lalu pengguna dapat mengekspor rekap kredit pajak siap pakai ke Excel beserta pengingat penagihan sopan untuk klien yang menunggak bukti potong.

### 3.2 Kandidat Kedua: PajakSiap (#1)

**PajakSiap** paling tepat diposisikan bagi konsultan pajak independen atau biro pembukuan kecil yang mengurus sepuluh hingga lima puluh klien UMKM sekaligus. Untuk menghindari perang fitur setor-lapor langsung melawan Mekari Klikpajak dan OnlinePajak, prototipe difokuskan pada satu dasbor kendali multi-klien: daftar cek dokumen bulanan per klien, validasi kelengkapan kolom faktur sebelum diimpor ke Coretax, serta pengingat tenggat via WhatsApp kepada pemilik UMKM yang sering terlambat mengirim nota.

### 3.3 Pilihan Sektor Kesehatan: KlaimLacak (#9) vs StokObat (#10)

Di klaster kesehatan, **KlaimLacak** menyasar kerugian kas terbesar bagi klinik peserta BPJS, namun implementasinya terbentur ketatnya izin integrasi VClaim apabila ingin otomatis membaca status klaim. **StokObat** jauh lebih cepat dibangun dan diuji langsung bersama apotek independen di sekitar kampus atau pemukiman, asalkan proses masuk barang barunya dibuat sepraktis memfoto faktur pembelian PBF atau memindai barcode kemasan, lalu otomatis mengurutkan jadwal jual FEFO dan mengirim peringatan H-90 sebelum obat kedaluwarsa.

## 4. Rencana dan Instrumen Validasi Lapangan B2B

Sebelum menulis kode prototipe PotongIn maupun kandidat lainnya, seluruh asumsi di Bab 3 harus dikonfirmasi langsung oleh orang yang sehari-hari memegang faktur, bukti potong, stok obat, atau berkas klaim. Saya merancang instrumen survei singkat bagi minimal 30 responden pelaku usaha/staf operasional B2B serta panduan wawancara 8 hingga 10 narasumber.

### 4.1 Kuesioner Validasi B2B (12 Pertanyaan)

1. Peran Anda saat ini di organisasi atau usaha: Pemilik UMKM / Staf finance atau akunting vendor B2B / Konsultan pajak / Admin klinik atau apoteker / Pendamping halal (P3H).
2. Skala usaha atau jumlah transaksi dokumen yang dikelola setiap bulan: kurang dari 20 transaksi / 20 hingga 50 transaksi / 51 hingga 150 transaksi / lebih dari 150 transaksi.
3. Alat apa yang paling sering Anda gunakan saat ini untuk merekap dokumen administrasi atau kepatuhan tersebut? (Excel atau Google Sheets / WhatsApp dan folder email / Software akuntansi atau PJAP seperti Mekari Klikpajak atau OnlinePajak / SIM klinik atau aplikasi kasir).
4. Khusus pelaku usaha/finance B2B: seberapa sering bukti potong PPh 23 dari klien terlambat diterima, tercecer di chat/email, atau terlewat direkap untuk kredit pajak? (Tidak pernah atau tidak memakai PPh 23 / 1 hingga 2 kali per kuartal / Hampir setiap bulan / Sering terjadi setiap siklus penagihan).
5. Khusus wajib pajak UMKM dan konsultan pajak: kendala apa yang paling banyak menyita waktu sejak berlakunya Coretax dan aturan pajak terbaru? (Mengumpulkan data transaksi klien yang berantakan / Memvalidasi kesesuaian format sebelum unggah / Memantau tenggat banyak klien sekaligus / Masih bingung alur aplikasi resmi).
6. Khusus admin klinik/apotek: masalah operasional mana yang paling terasa merugikan secara kas dalam enam bulan terakhir? (Klaim BPJS berstatus *pending* akibat berkas kurang atau salah kode / Obat mendekati kedaluwarsa menumpuk karena stok keluar tidak urut FEFO / Pencatatan RME lambat atau jaringan terputus / Tidak bekerja di sektor kesehatan).
7. Khusus UMKM pangan dan pendamping halal: tahapan mana yang paling sering menghambat pengajuan sertifikat halal? (Menata matriks bahan baku dan dokumen halal pemasok / Memantau masa berlaku sertifikat bahan / Menyusun alur dokumen SJPH / Tidak bergerak di sektor pangan halal).
8. Berapa jam kerja staf yang terbuang setiap bulan hanya untuk mengecek, menagih ulang, atau menyalin data dokumen kepatuhan dari PDF/WhatsApp ke Excel? (Kurang dari 2 jam / 2 hingga 5 jam / 6 hingga 12 jam / Lebih dari 12 jam).
9. Pernahkah usaha Anda mengalami kerugian finansial nyata dalam satu tahun terakhir akibat masalah tersebut (misalnya kredit pajak PPh 23 hangus, denda pajak, klaim tertunda berbulan-bulan, atau obat kedaluwarsa terbuang)? (Ya, pernah dan nilainya terasa / Pernah tetapi nominal kecil / Tidak pernah / Tidak tahu pasti).
10. Seandainya tersedia aplikasi web yang menerima PDF langsung dari WhatsApp atau email lalu otomatis merapikan rekap siap unduh ke Excel, apakah Anda bersedia mengujinya selama 14 hari menggunakan sampel data non-rahasia atau yang disamarkan? (Ya, bersedia / Perlu izin atasan terlebih dulu / Tidak bersedia).
11. Jika alat tersebut terbukti menghemat minimal separuh waktu rekap dan menyelamatkan potensi kerugian kas bulanan, rentang biaya langganan yang paling masuk akal bagi anggaran usaha Anda adalah: Gratis saja / Rp50.000 hingga Rp99.000 per bulan / Rp100.000 hingga Rp249.000 per bulan / Rp250.000 atau lebih per bulan.
12. Cantumkan kontak WhatsApp atau email kerja (opsional) apabila bersedia dikirimi tautan uji coba prototipe.

### 4.2 Panduan Wawancara Mendalam B2B (8 hingga 10 Narasumber)

1. Boleh ceritakan alur dokumen dari awal sampai selesai setiap kali Anda mengurus bukti potong PPh 23, pelaporan pajak klien, berkas klaim BPJS, atau stok obat masuk?
2. Pada tahap mana dokumen paling sering tersangkut, hilang, atau harus ditagih berulang kali ke pihak lain?
3. Bagaimana cara tim Anda hari ini melacak mana klien yang sudah mengirim bukti potong atau berkas mana yang belum lengkap sebelum tanggal tutup buku?
4. Dalam satu tahun terakhir, seberapa besar kira-kira nilai kredit pajak yang gagal dikreditkan, piutang klaim yang tertahan, atau stok barang kedaluwarsa yang akhirnya dihapuskan?
5. Jika Anda sudah memakai Mekari Klikpajak, OnlinePajak, Assist.id, atau Excel, pekerjaan manual apa yang tetap harus Anda kerjakan sendiri di luar aplikasi tersebut?
6. Seberapa nyaman Anda bila alur awalnya hanya meneruskan berkas lewat email atau WhatsApp lalu mengunduh hasilnya sebagai file Excel, dibandingkan harus masuk ke portal baru setiap hari?
7. Syarat keamanan dan privasi apa (seperti penghapusan file otomatis atau penyamaran data sensitif) yang wajib dipenuhi sebelum kantor Anda mau mencoba alat baru?
8. Siapa di perusahaan atau klinik Anda yang menyetujui pembelian software operasional seharga Rp100.000 hingga Rp250.000 per bulan, dan metrik penghematan apa yang mereka minta sebagai bukti?

### 4.3 Kriteria Keputusan Lanjut atau Berhenti (*Go/No-Go*)

Sesudah minimal 30 tanggapan survei B2B dan 8 wawancara terkumpul, keputusan melanjutkan **PotongIn (#2)** sebagai MVP utama ditetapkan bila memenuhi dua syarat: minimal 50% responden pada segmen sasaran melaporkan kebocoran dokumen atau keterlambatan bukti potong minimal setiap bulan, serta minimal lima perusahaan vendor B2B atau biro konsultan pajak bersedia mengikuti uji coba prototipe selama 14 hari menggunakan sampel dokumen yang disamarkan. Apabila syarat di klaster pajak belum terpenuhi sementara klaster apotek/klinik justru melampaui ambang yang sama, fokus eksekusi akan dialihkan ke **StokObat (#10)**.

## 5. Daftar Pustaka

### Artikel Jurnal Indonesia Terverifikasi

1. Artha Aryasa, I. P. G. C., & Sari Dewi, C. I. R. (2025). Pengaruh Sosialisasi PMK 81/2024 dan Modernisasi Coretax terhadap Kepatuhan Wajib Pajak UMKM di Tabanan. *Jurnal Proaksi*, 12(4), 694-711. [https://doi.org/10.32534/jpk.v12i4.7992](https://doi.org/10.32534/jpk.v12i4.7992)
2. Dewi, M. R. P., Lukman, H., & Henny. (2026). Analisis hambatan dalam implementasi aplikasi Coretax terhadap kepatuhan pajak oleh wajib pajak. *Jelajah Ekonomi: Jurnal Ekonomi dan Bisnis Indonesia*, 1(4), 151-162. [https://doi.org/10.65307/je.v1i4.156](https://doi.org/10.65307/je.v1i4.156)
3. Fitriani, N., & Muslimin. (2024). Analisis implementasi e-Bupot Unifikasi terhadap kepatuhan pajak dalam pelaksanaan pengisian dan pelaporan Pajak Penghasilan Pasal 23 di PT HD Surabaya. *AKUNTANSI 45*, 5(2), 75-85. [https://doi.org/10.30640/akuntansi45.v5i2.3339](https://doi.org/10.30640/akuntansi45.v5i2.3339)
4. Juliansyah, R. (2025). Implementation of EMR System in Indonesian Health Facilities: Benefits and Constraints. *Journal of Indonesian Health Policy and Administration*, 10(1). [https://doi.org/10.7454/ihpa.v10i1.1140](https://doi.org/10.7454/ihpa.v10i1.1140)
5. Kharisma Sendy, J. S., dkk. (2026). Gambaran Penyebab Klaim BPJS Rawat Inap Berstatus Pending di Rumah Sakit Ciremai Kota Cirebon Tahun 2025. *Jurnal Ekonomi Kesehatan Indonesia*, 11(1). [https://doi.org/10.7454/eki.v11i1.1185](https://doi.org/10.7454/eki.v11i1.1185)
6. Danishara, A., & Lestari, K. (2026). Penerapan Metode FIFO dan FEFO dalam Pengelolaan Obat di Apotek: Literatur Review. *OBAT: Jurnal Riset Ilmu Farmasi dan Kesehatan*, 4(5), 103-114. [https://doi.org/10.61132/obat.v4i5.2427](https://doi.org/10.61132/obat.v4i5.2427)
7. Gustiana, R. (2023). Efektifitas BPJPH terhadap Sertifikasi Halal Produk UMKM Indonesia. *Al-Maqrizi: Jurnal Ekonomi Syariah dan Studi Islam*, 1(1), 1-21. [https://doi.org/10.32493/amq.v1i1.31673](https://doi.org/10.32493/amq.v1i1.31673)

### Rujukan Seleksi Penuh dan Regulasi Nasional

1. Seluruh 18 artikel ilmiah terverifikasi untuk sepuluh ide SaaS B2B tercantum lengkap pada Bab 4 dokumen [seleksi-royhan.md](./seleksi-royhan.md).
2. Payung regulasi rujukan: PMK Nomor 81 Tahun 2024 dan sistem Coretax DJP, UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi, PP Nomor 42 Tahun 2024 tentang Penyelenggaraan Bidang Jaminan Produk Halal, serta Permenkes Nomor 24 Tahun 2022 tentang Rekam Medis Elektronik.
