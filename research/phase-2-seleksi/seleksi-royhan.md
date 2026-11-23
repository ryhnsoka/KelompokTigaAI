# Laporan Seleksi 5 Masalah Prioritas dan Telaah 23 Literatur Tervalidasi

| Identitas Laporan | Keterangan |
| :--- | :--- |
| Penulis | Muhammad Royhan AFN (NIM 12010224130039) |
| Mata Kuliah | Bisnis Digital (2024), Kelompok 3 |
| Tema Riset | Kesehatan, Kebugaran, dan Kesejahteraan Mental |
| Tanggal | 23 November 2026 |
| Rujukan Tahap 1 | [masalah-kesehatan-royhan.md](../phase-1-50-ide/masalah-kesehatan-royhan.md) |
| Laporan Lanjutan | [hasil-riset-royhan.md](./hasil-riset-royhan.md) |

## Bagian 1: Rencana Riset (Desain Validasi Masalah)

Daftar sepuluh masalah harian pada Tahap 1 masih bertumpu pada observasi personal seputar kebiasaan mahasiswa dan pekerja muda. Sebelum melangkah ke pembuatan prototipe perangkat lunak, setiap asumsi perlu diuji lewat kerangka validasi dua tahap agar produk yang dibangun menjawab kebutuhan nyata di konteks Indonesia, khususnya kelompok usia 18 hingga 30 tahun.

Tahap A merupakan tinjauan literatur tervalidasi terhadap 23 artikel ilmiah *peer-reviewed* terindeks PubMed dan Crossref terbitan tahun 2016 hingga 2026. Telaah ini menguji apakah masalah yang dirumuskan memiliki dasar mekanisme fisiologis atau psikologis yang kuat, sekaligus mengukur sejauh mana intervensi digital terbukti efektif di lapangan. Dari literatur pula terlihat titik gagal produk sejenis, misalnya kelelahan notifikasi dan beban pencatatan manual yang membuat pengguna berhenti memakai aplikasi dalam beberapa pekan.

Tahap B adalah rencana riset lapangan primer yang difokuskan pada lima masalah terpilih hasil seleksi Tahap A. Pengumpulan data dirancang memakai survei kuantitatif terhadap minimal 50 responden serta 10 hingga 15 wawancara mendalam semi-terstruktur bersama mahasiswa dan pekerja kantoran muda di wilayah urban Indonesia. Instrumen survei dan wawancara mengukur empat indikator utama: frekuensi munculnya keluhan dalam seminggu, solusi pengganti (*workaround*) yang dipakai saat ini, faktor yang memicu pengguna berhenti memakai aplikasi kesehatan, serta uji kesediaan membayar (*willingness to pay*) untuk fitur berbayar maupun skema kemitraan.

Agar pengembangan prototipe memiliki pagar keputusan yang objektif, diterapkan kriteria lanjut atau berhenti (*go/no-go criteria*) sebelum fase pemrograman dimulai. Sebuah masalah dinyatakan layak masuk tahap prototipe apabila minimal 60% responden survei mengalaminya sedikitnya tiga kali dalam seminggu dan minimal 30% peserta bersedia menguji prototipe awal secara berulang selama tujuh hari berturut-turut.

## Bagian 2: Analisis Literatur Tervalidasi untuk 10 Masalah Tahap 1

### Masalah 1: Kebingungan memulai olahraga di rumah tanpa alat berat

Banyak orang gagal menjaga rutinitas olahraga di rumah pada pekan pertama karena ragu apakah urutan gerakan yang dipilih aman untuk kondisi tubuhnya. Tinjauan Argent et al. (2018) mencatat angka ketidakpatuhan program latihan berbasis rumah berkisar antara 30% hingga 50%, terutama akibat ketiadaan umpan balik langsung, kekhawatiran soal ketepatan postur, dan rasa jenuh berlatih sendirian ([DOI: 10.2196/mhealth.8518](https://doi.org/10.2196/mhealth.8518)). Pemetaan Zhou et al. (2025) memperlihatkan bahwa integrasi teknologi digital mampu mendorong partisipasi latihan di rumah jika memadukan bimbingan terstruktur dan dukungan sosial dengan antarmuka yang mudah diakses ([DOI: 10.1186/s12889-025-24679-9](https://doi.org/10.1186/s12889-025-24679-9)). Kendati begitu, melimpahnya video panduan gratis di YouTube dan TikTok membuat aplikasi baru sulit bersaing tanpa sensor gerak atau pendampingan personal.

### Masalah 2: Ketidakdisiplinan minum air putih akibat pengingat kaku

Aplikasi pengingat minum air termasuk kategori yang paling cepat ditinggalkan pengguna meskipun niat awalnya tinggi. Dalam tinjauan cakupan Tran et al. (2022), elemen gamifikasi seperti poin, lencana, dan bilah progres menaikkan keterlibatan jangka pendek pada aplikasi kesehatan, padahal bukti keberlanjutan jangka panjangnya masih lemah tanpa strategi perubahan perilaku yang kokoh ([DOI: 10.2196/30671](https://doi.org/10.2196/30671)). Uji acak terkendali oleh Stout et al. (2022) pada pasien batu ginjal menemukan peningkatan asupan cairan yang bermakna justru tercapai saat pengingat aktif dihubungkan dengan botol pintar yang mencatat volume minum secara otomatis ([DOI: 10.1053/j.jrn.2021.07.007](https://doi.org/10.1053/j.jrn.2021.07.007)). Temuan itu menegaskan batas struktural pengingat ponsel murni yang terus menuntut input manual berulang untuk kebiasaan berisiko rendah.

### Masalah 3: Sulit melacak pemicu keluhan fisik harian

Keluhan berulang seperti sakit kepala, asam lambung, atau jerawat kerap ditangani dengan pantangan umum yang sering meleset dari kondisi tiap individu. Studi observasional prospektif lewat aplikasi ponsel pintar oleh Casanova et al. (2022) membuktikan bahwa banyak faktor pemicu yang diyakini pasien dalam ingatan retrospektif ternyata tidak menunjukkan hubungan statistik terhadap serangan saat dicatat harian ([DOI: 10.1111/head.14328](https://doi.org/10.1111/head.14328)). Riset Peris et al. (2016) sebelumnya sudah menunjukkan bahwa profil pemicu sangat khas bagi masing-masing individu, sehingga analisis berbasis N-of-1 pada log harian jauh lebih akurat dibandingkan daftar larangan seragam ([DOI: 10.1177/0333102416649761](https://doi.org/10.1177/0333102416649761)). Peluang produk digital terbuka pada pencatat log satu ketukan yang menghubungkan pola makan, tidur, stres, dan gejala menjadi korelasi personal sederhana, dengan batas etis tetap menjaga posisi sebagai catatan observasi non-diagnosis.

### Masalah 4: Cemas dan overthinking malam hari versus keengganan journaling panjang

Ketika pikiran menumpuk menjelang tidur, menulis catatan harian yang panjang justru terasa seperti pekerjaan baru. Meta-analisis atas 20 uji acak terkendali oleh Sohal et al. (2022) melaporkan bahwa praktik menulis jurnal memberi manfaat kecil hingga sedang dalam menurunkan skor kecemasan dan stres, sekitar 5% lebih baik dibandingkan kelompok kontrol, walaupun protokol penulisannya masih beragam ([DOI: 10.1136/fmch-2021-001154](https://doi.org/10.1136/fmch-2021-001154)).

Untuk memangkas friksi menulis panjang, riset mutakhir menguji pendekatan *ecological momentary intervention* (EMI), yakni intervensi singkat kontekstual di ponsel pintar. Uji pilot acak terkendali O'Driscoll et al. (2025) memperlihatkan bahwa intervensi singkat berbasis ponsel layak dijalankan dan membantu meredakan distres maupun kecemasan dengan beban interaksi yang ringan ([DOI: 10.2196/79296](https://doi.org/10.2196/79296)). Format *micro-journaling* satu hingga dua menit lewat rekaman suara atau pemantik cepat jauh lebih selaras dengan kondisi pengguna yang kelelahan pada malam hari.

### Masalah 5: Nyeri leher dan punggung akibat duduk lama tanpa pengingat peregangan layar

Duduk berjam-jam di depan laptop membuat keluhan tegang leher dan punggung bawah menjadi rutinitas mahasiswa maupun pekerja digital, dan masalah ini memiliki pijakan bukti ilmiah terkuat dalam daftar Tahap 1. Meta-analisis Leppe-Zamora et al. (2025) menyimpulkan bahwa pengingat yang muncul langsung di layar komputer efektif memutus durasi duduk berkepanjangan dan mendorong jeda gerak pekerja meja tanpa menurunkan produktivitas ([DOI: 10.1186/s12966-025-01781-0](https://doi.org/10.1186/s12966-025-01781-0)). Temuan tersebut konsisten dengan tinjauan sistematis Taylor et al. (2021) mengenai perangkat lunak pengingat jeda di tempat kerja ([DOI: 10.1177/00187208211034271](https://doi.org/10.1177/00187208211034271)).

Di sisi efektivitas klinis, meta-analisis Chen et al. (2017) membuktikan program peregangan dan latihan terarah di tempat kerja menurunkan intensitas nyeri leher ([DOI: 10.1093/ptj/pzx101](https://doi.org/10.1093/ptj/pzx101)), diperkuat oleh meta-analisis jejaring Eisele-Metzger et al. (2022) yang menempatkan latihan fisik dan jeda aktif terstruktur sebagai strategi pencegahan nyeri punggung bagi pekerja meja ([DOI: 10.5271/sjweh.4070](https://doi.org/10.5271/sjweh.4070)). Tantangan implementasinya bergeser ke tata kelola notifikasi agar jeda muncul pada momen yang tepat dan tidak memutus alur rapat daring atau fokus mendalam.

### Masalah 6: Jam tidur berantakan akibat revenge bedtime procrastination

Keinginan mempertahankan waktu luang pribadi pada larut malam sering mengorbankan jam tidur meskipun tubuh sebenarnya sudah lelah. Meta-analisis atas 43 studi oleh Hill et al. (2022) memetakan hubungan langsung antara penundaan jam tidur (*bedtime procrastination*), menipisnya kendali diri pada penghujung hari, kecenderungan kronotipe malam, serta penurunan kualitas tidur dan rasa kantuk pada siang hari ([DOI: 10.1016/j.smrv.2022.101697](https://doi.org/10.1016/j.smrv.2022.101697)). Untuk sisi intervensinya, uji acak percontohan REST-O (*Reducing Evening Screen Time*) oleh Hill et al. (2025) membuktikan bahwa strategi substitusi kebiasaan dan pengurangan paparan layar malam layak dijalankan serta menurunkan penundaan tidur sekaligus menambah durasi tidur ([DOI: 10.1016/j.sleep.2025.02.043](https://doi.org/10.1016/j.sleep.2025.02.043)).

### Masalah 7: Sulit memperkirakan kalori dan gizi makanan lokal atau jajanan kaki lima

Pelaku diet di Indonesia sering berhenti mencatat makanan dalam beberapa hari karena hidangan warteg, soto, pecel, maupun gorengan sulit ditemukan dengan takaran yang masuk akal di aplikasi global. Tinjauan sistematis König et al. (2021) mengidentifikasi beban pencatatan manual dan ketidaksesuaian basis data makanan lokal sebagai penghalang utama kepatuhan pengguna aplikasi gizi ([DOI: 10.2196/20037](https://doi.org/10.2196/20037)). Satu dekade pengamatan aplikasi penghitung kalori oleh Dugas et al. (2026) kembali menegaskan keterbatasan database regional dan akurasi estimasi porsi sebagai faktor friksi yang terus berulang ([DOI: 10.2196/64139](https://doi.org/10.2196/64139)).

Di konteks Indonesia sendiri, penelitian Agustina et al. (2022) lewat pengembangan aplikasi EatsUp membuktikan bahwa pengintegrasian tabel komposisi pangan lokal bersama panduan ukuran porsi rumah tangga mampu menghasilkan estimasi asupan energi yang valid dibandingkan catatan manual ([DOI: 10.1186/s12889-022-13579-x](https://doi.org/10.1186/s12889-022-13579-x)). Celah produk paling nyata terletak pada pencatatan cepat makanan lokal berbasis satuan saji jalanan seperti centong, potong, atau mangkuk.

### Masalah 8: Lupa memantau siklus menstruasi dan pola gejala PMS

Aplikasi pelacak haid sudah banyak dipakai secara luas, sehingga persoalannya bergeser ke kualitas prediksi dan kedalaman pencatatan gejala. Studi metode campuran oleh Hong et al. (2024) pada milenial dan Gen Z memperlihatkan adopsi yang tinggi untuk mengelola nyeri dan kesadaran siklus, namun pengguna menghadapi friksi notifikasi, prediksi tanggal yang meleset pada siklus tidak teratur, serta kekhawatiran privasi data reproduksi ([DOI: 10.2196/53146](https://doi.org/10.2196/53146)). Riset desain berpusat pada pengguna oleh Apsey et al. (2024) menambahkan bahwa pelacak menstruasi umum sering kurang memadai menampung catatan gejala suasana hati dan fisik pramenstruasi berat secara sistematis ([DOI: 10.2196/59333](https://doi.org/10.2196/59333)). Meskipun kebutuhannya nyata, dominasi pemain mapan dan sensitivitas data membuat ruang diferensiasi untuk proyek rintisan tahap awal cukup sempit.

### Masalah 9: Sulit membedakan kelelahan fisik versus kelelahan mental

Sepulang kuliah atau bekerja di depan komputer, rasa lelah sering langsung diartikan sebagai kebutuhan untuk tidur, padahal pemicunya kerap berupa kejenuhan kognitif. Tinjauan sistematis Proost et al. (2022) memetakan mekanisme penanggulangan kelelahan mental dan menjelaskan mengapa pemulihan kognitif membutuhkan pendekatan yang berbeda dari istirahat pasif semata ([DOI: 10.1007/s40279-022-01678-z](https://doi.org/10.1007/s40279-022-01678-z)). Uji acak terkendali oleh Oberste et al. (2021) memperkuat bukti tersebut: satu sesi singkat latihan aerobik ringan hingga sedang membantu memulihkan fleksibilitas kognitif setelah kelelahan mental dibandingkan istirahat pasif ([DOI: 10.1016/j.physbeh.2021.113588](https://doi.org/10.1016/j.physbeh.2021.113588)). Gagasan pemeriksaan diri cepat untuk memilah lelah fisik dan mental terbilang menarik, tetapi lebih tepat menjadi modul pengambil keputusan di dalam aplikasi kebugaran atau jeda kerja.

### Masalah 10: Demotivasi harian karena ketiadaan sistem apresiasi diri sederhana

Rutinitas padat mudah terasa hampa ketika pencapaian kecil sehari-hari lewat begitu saja tanpa pengakuan. Meta-analisis atas 64 uji klinis acak oleh Diniz et al. (2023) memastikan bahwa praktik syukur terstruktur meningkatkan kesejahteraan psikologis sekaligus menekan gejala kecemasan maupun depresi ([DOI: 10.31744/einstein_journal/2023RW0371](https://doi.org/10.31744/einstein_journal/2023RW0371)). Pada populasi mahasiswa, uji acak terkendali oleh Fuller et al. (2025) mengonfirmasi intervensi rasa syukur berbasis aplikasi seluler mampu menurunkan skor stres, kecemasan, dan depresi terutama pada kelompok dengan gejala awal tingkat sedang ([DOI: 10.2196/53850](https://doi.org/10.2196/53850)). Kendatipun mudah dibangun, fitur syukur dan apresiasi diri sulit berdiri sebagai produk komersial tunggal karena sudah tertanam gratis di berbagai aplikasi jurnal umum.

## Bagian 3: Rubrik dan Matriks Seleksi Tertimbang

Pemilihan lima masalah paling relevan disaring memakai matriks skor tertimbang (*Weighted Scoring Matrix*) dengan skala 1 (sangat rendah) hingga 5 (sangat tinggi) dan total nilai maksimum 5.00. Enam kriteria pembobotan disusun untuk menyeimbangkan validitas ilmiah, urgensi masalah harian, celah pasar lokal Indonesia, serta kelayakan implementasi prototipe *vibe coding*.

| Kriteria Penilaian | Bobot | Definisi Operasional |
| :--- | :---: | :--- |
| Kekuatan Bukti Ilmiah | 15% | Dukungan literatur klinis/perilaku terhadap masalah dan efektivitas intervensi digitalnya. |
| Tingkat Keparahan dan Dampak | 20% | Konsekuensi nyeri fisik, gangguan tidur, atau beban psikologis bila masalah terus berulang. |
| Frekuensi dan Potensi Retensi | 20% | Seberapa sering masalah dialami dalam ritme harian/mingguan sebagai alasan membuka produk. |
| Celah Pasar Lokal dan Diferensiasi | 20% | Ketersediaan ruang inovasi yang belum dijawab baik oleh aplikasi global maupun lokal gratis. |
| Kelayakan Implementasi MVP | 15% | Kemudahan membangun prototipe fungsional yang stabil tanpa ketergantungan perangkat keras khusus. |
| Kelayakan Monetisasi | 10% | Kejelasan model pendapatan dari pengguna individu, paket freemium, atau mitra institusi/B2B2C. |

Evaluasi seluruh sepuluh masalah pada enam kriteria di atas menghasilkan urutan peringkat berikut.

| Peringkat | Kode & Topik Masalah | Bukti (15%) | Dampak (20%) | Frekuensi (20%) | Celah (20%) | MVP (15%) | Monetisasi (10%) | Total Skor |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | #5 Nyeri leher/punggung dan pengingat peregangan layar | 5 | 5 | 5 | 4 | 5 | 4 | **4.70** |
| 2 | #7 Estimasi kalori dan gizi makanan lokal/kaki lima | 5 | 4 | 5 | 5 | 4 | 4 | **4.55** |
| 3 | #6 Jam tidur berantakan akibat *revenge bedtime procrastination* | 5 | 5 | 5 | 4 | 4 | 3 | **4.45** |
| 4 | #3 Pelacakan pemicu (*trigger*) keluhan fisik harian | 4 | 4 | 4 | 4 | 4 | 4 | **4.00** |
| 5 | #4 Cemas dan *overthinking* malam hari (*micro-journaling*) | 4 | 4 | 4 | 3 | 5 | 3 | **3.85** |
| 6 | #10 Demotivasi dan sistem apresiasi diri (*gratitude*) | 4 | 3 | 4 | 2 | 5 | 1 | **3.25** |
| 7 | #9 Membedakan lelah fisik vs lelah mental | 4 | 3 | 3 | 4 | 3 | 2 | **3.25** |
| 8 | #1 Bingung urutan gerakan olahraga rumah tanpa alat | 4 | 3 | 4 | 2 | 3 | 3 | **3.15** |
| 9 | #8 Pemantauan siklus menstruasi dan pola gejala PMS | 4 | 4 | 3 | 2 | 3 | 3 | **3.15** |
| 10 | #2 Disiplin minum air putih dan pengingat kaku | 3 | 2 | 5 | 2 | 4 | 1 | **2.95** |

Ada jarak tegas sebesar 0.60 poin antara kelompok lima besar (skor 3.85 hingga 4.70) dan lima peringkat bawah (skor 2.95 hingga 3.25). Kelima masalah teratas sama-sama mengombinasikan frekuensi kejadian harian yang tinggi dengan celah diferensiasi yang realistis untuk pengguna Indonesia.

Lima masalah terbawah tertahan oleh dua hambatan struktural: pasar yang sudah jenuh oleh opsi gratis (seperti video olahraga rumah dan aplikasi pelacak haid) atau rendahnya kesediaan membayar untuk satu fungsi tunggal seperti pengingat minum air dan catatan syukur. Masalah #9 (membedakan lelah fisik dengan kelelahan mental) dan #10 (apresiasi diri sederhana) sebenarnya ditopang bukti ilmiah yang baik, sehingga jauh lebih tepat disisipkan sebagai modul pendamping di dalam produk #5 atau #4 daripada dirilis sebagai produk tunggal.

## Bagian 4: Pendalaman 5 Masalah Paling Relevan untuk Diimplementasikan

### 1. Masalah #5 (Skor 4.70): Pengingat Peregangan Terintegrasi Layar untuk Nyeri Leher dan Punggung

Mahasiswa dan pekerja pengetahuan di Indonesia menghabiskan rata-rata enam hingga sepuluh jam per hari di depan layar laptop, padahal posisi duduk statis nyaris jarang disadari sampai tengkuk dan punggung bawah mulai nyeri. Dari sepuluh ide awal, intervensi inilah yang memiliki dukungan bukti paling lengkap: meta-analisis Leppe-Zamora et al. (2025) serta tinjauan Taylor et al. (2021) memastikan efektivitas pengingat di layar komputer untuk memutus waktu duduk tanpa mengganggu produktivitas, sementara meta-analisis Chen et al. (2017) dan Eisele-Metzger et al. (2022) memvalidasi peregangan kerja terstruktur terhadap nyeri leher dan punggung.

Kebanyakan pekerja muda saat ini hanya memakai timer Pomodoro generik yang mengajak berhenti mengetik tanpa arahan gerak anatomis. Celah tersebut dapat diisi oleh prototipe MVP berupa aplikasi web desktop ringan atau ekstensi peramban (*browser extension*) yang memantau durasi sesi layar aktif dan memunculkan kartu peregangan terpandu berdurasi 60 hingga 90 detik khusus leher, bahu, dan punggung bawah.

Di lapangan, risiko terbesar produk pengingat desktop adalah kelelahan notifikasi (*notification fatigue*). Peringatan yang memblokir layar secara paksa ketika pengguna sedang presentasi atau panggilan video akan langsung dicopot hari itu juga. Desain MVP harus memprioritaskan tombol tunda (*snooze*) sekali klik, mode rapat atau jam tenang otomatis, serta pilihan peregangan duduk agar tetap bisa dilakukan di ruang kerja sempit. Potensi monetisasinya terbuka pada paket Pro individu (analitik kepatuhan jeda dan kustomisasi rutinitas) maupun lisensi B2B2C untuk program ergonomi perusahaan rintisan dan unit kemahasiswaan. Validasi primer akan menguji frekuensi keluhan tegang leher/punggung selama tujuh hari terakhir serta berapa kali pengguna bersedia menyelesaikan peregangan singkat di sela jam kerja.

### 2. Masalah #7 (Skor 4.55): Estimasi Kalori dan Gizi Makanan Lokal serta Jajanan Kaki Lima

Keinginan menjaga asupan makan di Indonesia sering putus di pekan pertama akibat tingginya friksi pencatatan hidangan lokal. Aplikasi kalori global memaksa pengguna menerjemahkan menu ke bahasa Inggris atau menebak bobot gram bahan mentah untuk sepiring pecel, soto ayam, nasi padang, maupun gorengan. Tinjauan König et al. (2021) dan Dugas et al. (2026) konsisten mencatat basis data pangan yang tidak relevan dan kelelahan input manual sebagai biang turunnya kepatuhan pengguna, sedangkan studi Agustina et al. (2022) pada EatsUp membuktikan integrasi data pangan lokal dengan ukuran rumah tangga menghasilkan estimasi yang valid.

Peluang produk yang kuat terletak pada penghapusan kewajiban menimbang gramasi makanan. Prototipe MVP dapat dibangun sebagai aplikasi web *mobile-first* berbasis Tabel Komposisi Pangan Indonesia (TKPI) dengan satuan visual warteg dan kaki lima, seperti satu centong nasi, satu potong tempe goreng, satu sendok sayur bersantan, atau satu mangkuk bakso, lengkap dengan input teks alami maupun foto piring cepat.

Secara jujur, sistem ini menghadapi batas akurasi karena takaran minyak, gula, dan santan berbeda drastis antarpenjual kaki lima. Menampilkan satu angka kalori yang terkesan eksak justru berisiko menyesatkan pengguna. Sebagai jalan tengah, MVP perlu menyajikan angka estimasi dalam rentang realistis (misalnya 480 hingga 580 kkal) beserta indikator kepadatan minyak atau gula. Pendapatan dapat digerakkan lewat skema freemium untuk pemindaian foto porsi cepat, penyusun menu hemat anak kos sesuai anggaran harian, serta afiliasi katering sehat lokal. Riset primer akan mengukur waktu rata-rata yang bersedia diluangkan responden untuk mencatat satu kali makan dan memetakan 30 menu harian paling sering disantap.

### 3. Masalah #6 (Skor 4.45): Pemutus Siklus *Revenge Bedtime Procrastination*

Di kalangan mahasiswa dan pekerja awal karier, kebiasaan begadang sering muncul akibat dorongan mengambil kembali waktu luang pribadi pada malam hari lewat media sosial, meskipun keesokan paginya tetap harus beraktivitas. Meta-analisis Hill et al. (2022) mengaitkan pola ini dengan menipisnya kendali diri pada pengujung hari yang berujung pada kurang tidur dan kelelahan siang hari. Uji percontohan REST-O oleh Hill et al. (2025) memberi panduan konkret bagi perancang produk: pengurangan layar malam berhasil ketika pengguna diberi aktivitas pengganti terstruktur yang mengalihkan kebiasaan sebelum tidur.

Alarm jam tidur bawaan ponsel biasanya langsung dimatikan dengan sekali usap karena sifatnya pasif. Bentuk MVP yang lebih efektif adalah aplikasi web atau PWA pendamping jeda malam (*evening wind-down companion*) yang aktif pada jam target (misalnya pukul 22.00 hingga 23.30) lewat protokol tiga menit: memindahkan daftar tugas tertunda ke catatan besok agar pikiran tenang, memilih satu aktivitas pengalih bebas layar berdurasi 10 menit, dan mengaktifkan mode tidur bersama teman akuntabilitas.

Keterbatasan teknis utama datang dari kebijakan sistem operasi modern yang membatasi aplikasi web maupun *mobile* untuk mengunci aplikasi media sosial lain tanpa hak akses sistem khusus. Oleh sebab itu, kekuatan MVP bertumpu pada rekayasa transisi kebiasaan sebelum pengguna masuk ke pola gulir tanpa henti serta komitmen sosial ringan antar-teman kos atau pasangan belajar. Monetisasi dapat diarahkan ke langganan konten audio pengantar tidur lokal, analitik utang tidur mingguan, dan fitur kelompok akuntabilitas. Validasi lapangan akan menelusuri jam mulai penggunaan ponsel di tempat tidur serta jenis aktivitas pengganti tanpa layar yang benar-benar mau dijalani responden.

### 4. Masalah #3 (Skor 4.00): Pelacak Pemicu (*Trigger*) Keluhan Fisik Harian Berbasis N-of-1

Penderita maag atau GERD, migrain kambuhan, dan jerawat sering bergantung pada ingatan saat mencoba menebak penyebab kekambuhan. Padahal studi prospektif Casanova et al. (2022) serta kerangka individual Peris et al. (2016) membuktikan bahwa banyak dugaan pemicu retrospektif tidak terkonfirmasi secara statistik saat dicatat harian, karena sensitivitas tiap orang berbeda. Di Indonesia, alat pencatat sederhana berbahasa Indonesia yang menyatukan tiga keluhan umum tersebut ke dalam satu alur masih jarang ditemui.

Untuk tahap MVP, aplikasi cukup menghadirkan sesi *check-in* malam di bawah 30 detik berisi tiga komponen: skor keparahan gejala hari itu, pilihan cepat faktor pemicu umum (makan pedas, kafein, telat makan, kurang tidur, stres), serta catatan singkat opsional. Setelah terkumpul log selama 14 hingga 21 hari, sistem menampilkan peta korelasi personal sederhana (*lag correlation* hari yang sama dan H+1) untuk memetakan faktor mana yang paling sering mendahului keluhan.

Batas etis produk ini wajib dijaga sejak rancangan awal: aplikasi hanya berposisi sebagai catatan pola observasi diri yang dapat diekspor menjadi ringkasan satu halaman untuk dibawa ke dokter, tanpa memberikan diagnosis medis maupun resep pengobatan. Tantangan retensi terbesarnya adalah risiko pengguna berhenti mengisi log sebelum hari ke-14. Solusinya adalah menghadirkan ringkasan tren awal mulai hari ketujuh dan antarmuka satu ketukan tanpa kolom tulisan wajib. Karena menyentuh keluhan fisik yang mengganggu aktivitas, masalah ini memiliki potensi kesediaan membayar (*willingness to pay*) yang kuat untuk fitur ekspor laporan konsultasi klinis, pelacakan multi-gejala, serta peluang kerja sama klinik pratama. Survei primer akan mengonfirmasi jenis keluhan berulang terbanyak dan komitmen pencatatan selama dua minggu.

### 5. Masalah #4 (Skor 3.85): *Micro-Journaling* Malam untuk Meredakan Cemas dan *Overthinking*

Ketika kecemasan memuncak pada malam hari, saran menulis jurnal panjang justru terhalang oleh rasa lelah menatap halaman kosong. Meta-analisis Sohal et al. (2022) mengukuhkan manfaat menulis terstruktur dalam menekan kecemasan, sementara uji pilot O'Driscoll et al. (2025) membuktikan pendekatan *ecological momentary intervention* yang ringkas dan kontekstual jauh lebih mudah dipertahankan pengguna.

Prototipe MVP paling pas untuk kebutuhan ini adalah alat *brain-dump* dan *micro-journaling* malam berdurasi satu hingga dua menit: pengguna memilih emosi dominan dalam satu ketukan, merekam suara singkat atau mengisi tiga pemantik singkat guna memilah masalah yang dapat ditangani besok pagi dari kekhawatiran di luar kendali, lalu menutup hari dengan satu aksi kecil keesokan harinya. Secara teknis, kelayakan eksekusinya mendapat nilai sempurna (skor 5) karena seluruh fitur dapat berjalan murni di peramban modern memanfaatkan penyimpanan lokal dan *speech-to-text* bawaan tanpa infrastruktur berat.

Dua rambu penting tidak boleh ditawar dalam pengembangannya: jaminan privasi lewat penyimpanan lokal atau enkripsi catatan agar pengguna nyaman bercerita, serta batas jelas dari terapi klinis dengan menyediakan tautan rujukan layanan konseling profesional apabila pengguna mencatat distres berat berkepanjangan. Jalur monetisasi dapat dikembangkan lewat model freemium untuk ringkasan pola pemicu stres bulanan dan pustaka pemantik refleksi berbasis CBT ringan. Validasi lapangan akan menguji batas durasi pengisian yang terasa paling melegakan saat pikiran sedang penuh pada malam hari.

### Ringkasan Perbandingan Strategis 5 Masalah Terpilih

| Peringkat & Masalah | Target Pengguna Utama | Bentuk MVP Paling Realistis | Risiko Terbesar | Peluang Monetisasi |
| :--- | :--- | :--- | :--- | :--- |
| 1. #5 Pengingat Peregangan Layar (4.70) | Mahasiswa akhir, pekerja remote, programmer, analis | Ekstensi peramban / web desktop pengatur jeda gerak 60-90 detik | Kelelahan notifikasi saat fokus kerja atau rapat | Freemium Pro & lisensi B2B2C kantor/kampus |
| 2. #7 Kalori Makanan Lokal (4.55) | Mahasiswa kos & pekerja muda yang mengatur berat badan | Web *mobile-first* pencatat porsi warteg/kaki lima berbasis TKPI | Variasi minyak/santan membuat estimasi tidak eksak | Langganan fitur foto cepat & rencana makan hemat |
| 3. #6 Penghenti *Bedtime Procrastination* (4.45) | Pengguna aktif ponsel larut malam (18 hingga 30 tahun) | PWA pendamping transisi tidur 3 menit + pengalih bebas layar | Batas izin OS memblokir aplikasi hiburan lain | Konten audio tidur lokal & mode akuntabilitas grup |
| 4. #3 Pelacak Pemicu Keluhan Fisik (4.00) | Penderita maag/GERD, migrain, atau jerawat berulang | Log harian 30 detik + grafik korelasi N-of-1 setelah 14 hari | Berhenti sebelum data cukup; batas klaim medis | Ekspor ringkasan dokter & paket pelacakan lanjutan |
| 5. #4 *Micro-Journaling* Cemas Malam (3.85) | Mahasiswa dan pekerja muda rentan *overthinking* malam | Pemandu *brain-dump* suara/teks singkat 1-2 menit | Kekhawatiran privasi & batas non-terapi klinis | Analisis pola stres bulanan & paket refleksi CBT |

Untuk langkah implementasi setelah riset primer selesai, Masalah #5 (pengingat peregangan layar) menempati posisi kandidat terkuat apabila prioritas tim mengejar kecepatan pembangunan MVP dengan landasan bukti ilmiah terkokoh dan jalur monetisasi B2B2C yang jelas. Sementara itu, Masalah #7 (estimasi kalori makanan lokal) menjadi alternatif utama jika fokus diarahkan pada celah pasar konsumer Indonesia yang paling terasa belum terjawab oleh aplikasi global.

## Bagian 5: Daftar Pustaka Tervalidasi (DOI)

Seluruh metadata 23 artikel ilmiah di bawah ini telah diverifikasi melalui registri Crossref:

1. Argent, R., Daly, A., & Caulfield, B. (2018). Patient Involvement With Home-Based Exercise Programs: Can Connected Health Interventions Influence Adherence? *JMIR mHealth and uHealth*, 6(3), e47. [https://doi.org/10.2196/mhealth.8518](https://doi.org/10.2196/mhealth.8518)
2. Zhou, T., Zhang, S., Liu, S., & Yu, J. (2025). Digital technology integration in home-based exercise: a systematic review of research evolution, applications, and impact mechanisms. *BMC Public Health*, 25(1), 3528. [https://doi.org/10.1186/s12889-025-24679-9](https://doi.org/10.1186/s12889-025-24679-9)
3. Tran, S., Smith, L., El-Den, S., & Carter, S. (2022). The Use of Gamification and Incentives in Mobile Health Apps to Improve Medication Adherence: Scoping Review. *JMIR mHealth and uHealth*, 10(2), e30671. [https://doi.org/10.2196/30671](https://doi.org/10.2196/30671)
4. Stout, T. E., Lingeman, J. E., Krambeck, A. E., Humphreys, M. R., Zisman, A., Elfering, S., Large, T., Dahm, P., & Borofsky, M. (2022). A Randomized Trial Evaluating the Use of a Smart Water Bottle to Increase Fluid Intake in Stone Formers. *Journal of Renal Nutrition*, 32(4), 389-395. [https://doi.org/10.1053/j.jrn.2021.07.007](https://doi.org/10.1053/j.jrn.2021.07.007)
5. Casanova, A., Vives-Mestres, M., Donoghue, S., Mian, A., & Martin, P. R. (2022). An observational study of self-reported migraine triggers and prospective evaluation of the relationships with occurrence of attacks enabled by a smartphone application (App). *Headache: The Journal of Head and Face Pain*, 62(10), 1406-1415. [https://doi.org/10.1111/head.14328](https://doi.org/10.1111/head.14328)
6. Peris, F., Donoghue, S., Torres, F., Mian, A., & Wöber, C. (2016). Towards improved migraine management: Determining potential trigger factors in individual patients. *Cephalalgia*, 37(5), 452-463. [https://doi.org/10.1177/0333102416649761](https://doi.org/10.1177/0333102416649761)
7. Sohal, M., Singh, P., Dhillon, B. S., & Gill, H. S. (2022). Efficacy of journaling in the management of mental illness: a systematic review and meta-analysis. *Family Medicine and Community Health*, 10(1), e001154. [https://doi.org/10.1136/fmch-2021-001154](https://doi.org/10.1136/fmch-2021-001154)
8. O'Driscoll, C., O'Reilly, S., Jaremba, A. J., Nolte, T., & Shaikh, M. (2025). Smartphone-Based Mindfulness and Mentalization Ecological Momentary Interventions for Common Mental Health Problems: Pilot Randomized Controlled Trial. *JMIR Mental Health*, 12, e79296. [https://doi.org/10.2196/79296](https://doi.org/10.2196/79296)
9. Leppe-Zamora, J., Ramos-Fuster, S., Muñoz-Monari, B., Roa-Alcaino, S., & Sarmiento, O. L. (2025). The effect of computer prompt in breaks of sedentary behaviour among office workers: a systematic review and meta-analysis. *International Journal of Behavioral Nutrition and Physical Activity*, 22(1), 75. [https://doi.org/10.1186/s12966-025-01781-0](https://doi.org/10.1186/s12966-025-01781-0)
10. Taylor, W. C., Williams, J. R., Harris, L. E., & Shegog, R. (2021). Computer Prompt Software to Reduce Sedentary Behavior and Promote Physical Activity Among Desk-Based Workers: A Systematic Review. *Human Factors: The Journal of the Human Factors and Ergonomics Society*, 65(5), 891-908. [https://doi.org/10.1177/00187208211034271](https://doi.org/10.1177/00187208211034271)
11. Chen, X., Coombes, B. K., Sjøgaard, G., Jun, D., O'Leary, S., & Johnston, V. (2017). Workplace-Based Interventions for Neck Pain in Office Workers: Systematic Review and Meta-Analysis. *Physical Therapy*, 98(1), 40-62. [https://doi.org/10.1093/ptj/pzx101](https://doi.org/10.1093/ptj/pzx101)
12. Eisele-Metzger, A., Schoser, D. S., Klein, M. D., Grummich, K., Schwarzer, G., Schwingshackl, L., Hermann, R., Biallas, B., Wilke, C., Meerpohl, J. J., & Braun, C. (2022). Interventions for preventing back pain among office workers - a systematic review and network meta-analysis. *Scandinavian Journal of Work, Environment & Health*, 49(1), 5-22. [https://doi.org/10.5271/sjweh.4070](https://doi.org/10.5271/sjweh.4070)
13. Hill, V. M., Rebar, A. L., Ferguson, S. A., Shriane, A. E., & Vincent, G. E. (2022). Go to bed! A systematic review and meta-analysis of bedtime procrastination correlates and sleep outcomes. *Sleep Medicine Reviews*, 66, 101697. [https://doi.org/10.1016/j.smrv.2022.101697](https://doi.org/10.1016/j.smrv.2022.101697)
14. Hill, V. M., Ferguson, S. A., Rebar, A. L., Meaklim, H., & Vincent, G. E. (2025). A randomised pilot trial for bedtime procrastination: Examining the efficacy and feasibility of the Reducing Evening Screen Time online intervention (REST-O). *Sleep Medicine*, 129, 306-315. [https://doi.org/10.1016/j.sleep.2025.02.043](https://doi.org/10.1016/j.sleep.2025.02.043)
15. Agustina, R., Febriyanti, E., Putri, M., Martineta, M., Hardiany, N. S., Mustikawati, D. E., Hanifa, H., & Shankar, A. H. (2022). Development and preliminary validity of an Indonesian mobile application for a balanced and sustainable diet for obesity management. *BMC Public Health*, 22(1), 1221. [https://doi.org/10.1186/s12889-022-13579-x](https://doi.org/10.1186/s12889-022-13579-x)
16. König, L. M., Attig, C., Franke, T., & Renner, B. (2021). Barriers to and Facilitators for Using Nutrition Apps: Systematic Review and Conceptual Framework. *JMIR mHealth and uHealth*, 9(6), e20037. [https://doi.org/10.2196/20037](https://doi.org/10.2196/20037)
17. Dugas, K., Giroux, M.-A., Guerroudj, A., Leger, J., Rouhafzay, A., Rouhafzay, G., & Jbilou, J. (2026). Calorie-Counting Apps for Monitoring and Managing Calorie Intake in Adults Living With Weight-Related Chronic Diseases: Decade-Long Scoping Review (2013-2024). *JMIR mHealth and uHealth*, 14, e64139. [https://doi.org/10.2196/64139](https://doi.org/10.2196/64139)
18. Hong, M., Rajaguru, V., Kim, K., Jang, S.-Y., & Lee, S. G. (2024). Menstrual Cycle Management and Period Tracker App Use in Millennial and Generation Z Individuals: Mixed Methods Study. *Journal of Medical Internet Research*, 26, e53146. [https://doi.org/10.2196/53146](https://doi.org/10.2196/53146)
19. Apsey, C., Di Florio, A., & Stawarz, K. (2024). Developing a Mood and Menstrual Tracking App for People With Premenstrual Dysphoric Disorder: User-Centered Design Study. *JMIR Formative Research*, 8, e59333. [https://doi.org/10.2196/59333](https://doi.org/10.2196/59333)
20. Proost, M., Habay, J., De Wachter, J., De Pauw, K., Rattray, B., Meeusen, R., Roelands, B., & Van Cutsem, J. (2022). How to Tackle Mental Fatigue: A Systematic Review of Potential Countermeasures and Their Underlying Mechanisms. *Sports Medicine*, 52(9), 2129-2158. [https://doi.org/10.1007/s40279-022-01678-z](https://doi.org/10.1007/s40279-022-01678-z)
21. Oberste, M., de Waal, P., Joisten, N., Walzik, D., Egbringhoff, M., Javelle, F., Bloch, W., & Zimmer, P. (2021). Acute aerobic exercise to recover from mental exhaustion - a randomized controlled trial. *Physiology & Behavior*, 241, 113588. [https://doi.org/10.1016/j.physbeh.2021.113588](https://doi.org/10.1016/j.physbeh.2021.113588)
22. Diniz, G., Korkes, L., Tristão, L. S., Pelegrini, R., Bellodi, P. L., & Bernardo, W. M. (2023). The effects of gratitude interventions: a systematic review and meta-analysis. *einstein (São Paulo)*, 21, eRW0371. [https://doi.org/10.31744/einstein_journal/2023RW0371](https://doi.org/10.31744/einstein_journal/2023RW0371)
23. Fuller, C., Marin-Dragu, S., Iyer, R. S., & Meier, S. M. (2025). A Mobile App-Based Gratitude Intervention's Effect on Mental Well-Being in University Students: Randomized Controlled Trial. *JMIR mHealth and uHealth*, 13, e53850. [https://doi.org/10.2196/53850](https://doi.org/10.2196/53850)
