# Analisis Mendalam — "Riset Pasar: Riwayat Harga Sembako Indonesia" (Laporan Riset Pasar, 2026)

**Catatan analis (Cline) — tanggal analisis: 12 Desember 2026**
**Dokumen sumber:** `source_original.pdf` (20 halaman, Bahasa Indonesia, tertanggal 23 November 2026, klasifikasi "Rahasia")
**Teks lengkap hasil ekstraksi:** `sembako_full_text.txt`

> ⚠️ **Catatan integritas berkas:** Salinan yang dilampirkan pada sesi chat ternyata rusak (setiap byte non-UTF-8 diganti dengan karakter pengganti UTF-8 `�` oleh pipeline teks, yang menghancurkan seluruh 2.497 stream PDF terkompresi — tidak dapat dipulihkan). Analisis ini dilakukan pada **salinan asli yang utuh** yang ditemukan di `C:\Users\Irma Janu\Downloads\Riset-Pasar-Harga-Sembako-Tama.pdf` (disalin ke sini sebagai `source_original.pdf`). Metadata mengonfirmasi berkas disimpan dari halaman web via Headless Chrome pada 2026-11-23 09:39:57 UTC.

---

## 1. Apa isi dokumen ini

Laporan riset pasar 20 halaman bergaya pitch (12 bagian bernomor) yang membangun kasus untuk **"Smart Sembako Tracker"**: aplikasi mobile Indonesia yang memungkinkan konsumen **melacak dan membandingkan riwayat harga bahan pokok (sembako) lintas warung kelontong, pasar tradisional, minimarket, supermarket, dan e-grocery**.

**Tesis satu baris (halaman 2):**
> "Belum ada satu pun aplikasi komersial berskala besar di Indonesia yang membandingkan harga sembako secara real-time lintas warung kelontong, pasar tradisional, dan swalayan modern dalam satu platform terpadu — meskipun 58% konsumen sudah aktif mencarinya."

Struktur: definisi masalah → ukuran pasar → pain point → data inflasi → riwayat harga komoditas → analisis kompetitor → benchmark global → perilaku konsumen → inisiatif pemerintah → celah/TAM-SAM-SOM/SWOT/skor kelayakan → strategi/GTM/monetisasi → risiko & kesimpulan.

---

## 2. Angka-angka kunci dalam laporan (dengan status uji fakta)

| Klaim | Nilai dalam laporan | Verifikasi eksternal (Des 2026) | Status |
|---|---|---|---|
| Ukuran pasar grocery Indonesia | Total ~$101–102 M; Tradisional ~$77 M (55–67%), Modern ~$24 M (25–30%), E-grocery ~$5 M (~5%), ~5% YoY | Sangat masuk akal (sizing tipe Euromonitor); komponen berjumlah ~$106 M ≠ total $101–102 M; $77 M menyiratkan porsi ~76%, bukan 55–67% → **inkonsistensi internal** | ⚠️ Sebagian konsisten |
| Inflasi pangan bergejolak 2025 | 6,21% (akhir tahun) | Inflasi IHK headline Des 2025 **2,92% terkonfirmasi** (rilis resmi BPS, 5 Jan 2026); angka 6,21% masuk akal/konsisten dengan tekanan harga pangan 2025 tetapi tidak diverifikasi langsung di sini | ⚠️ Masuk akal, sumber tunggal |
| Puncak inflasi IHK 2024 Q1 | Pangan bergejolak 8–10% (El Niño + Lebaran) | Konsisten dengan lonjakan beras/cabai El Niño 2024 yang diketahui | ✅ Masuk akal |
| IHK akhir 2024 | 1,57% | Konsisten dengan pelaporan BPS | ✅ Masuk akal |
| Pengguna internet | 229,4 jt, penetrasi 80,66% (urban 84,5%, rural 77%, Gen Z/Milenial 89%) | **APJII 2025: penetrasi 80,66% terkonfirmasi** (Kompas, 6 Agu 2025; ~55 jt masih offline per Suara) | ✅ Terverifikasi |
| Koneksi mobile | 356 jt aktif | **DataReportal Digital 2025: 356 jt koneksi mobile (125% populasi) terkonfirmasi** (catatan: DataReportal mencatat pengguna internet 212 jt/74,6% — metodologi berbeda dari APJII) | ✅ Terverifikasi |
| Warung kelontong | ~3,9 jt aktif (turun dari 6,1 jt pada 2007) | Angka industri yang banyak dikutip; arah tren dikonfirmasi pers 2026 ("Napas Warung Kelontong…", Liputan6 Nov 2026), angka persis belum diverifikasi ulang | ⚠️ Estimasi |
| Unit ritel UMKM | ~14,44 jt usaha | Konsisten dengan statistik Kemenkop UMKM; belum diverifikasi ulang | ⚠️ Estimasi |
| Pasar tradisional | di 514 kabupaten/kota | 514 kab/kota adalah jumlah administratif yang benar | ✅ Terverifikasi (fakta struktural) |
| Alfamart + Indomaret | 44.000–50.000+ gerai gabungan | **CNBC Indonesia (27 Feb 2026): 44.366 gerai terkonfirmasi** | ✅ Terverifikasi |
| "58% menggunakan aplikasi pembanding" / "71% value shopper" | YouGov APAC Grocery Retail 2025 | Tidak diverifikasi ulang secara independen; sumber tunggal; penulisan bergeser antara "58% aktif mencari" (hlm. 2) dan "58% menggunakan aplikasi pembanding" (hlm. 14) — perlakukan sebagai **sinyal niat, bukan realitas penggunaan** | ⚠️ Belum terverifikasi / ambigu |
| Tidak ada pembanding harga sembako terpadu | "0 aplikasi" | Pemindaian berita Des 2026 menemukan **tidak ada pembanding terpadu yang dominan**; hanya fragmen (PIHPS/SP2KP/Panel Harga, aplikasi ritel, katalog promo, berita harga). Tesis bertahan hari ini tetapi harus dicek ulang di level app store sebelum peluncuran | ✅ Terverifikasi secara arah |
| mySupermarket Inggris: 2006–2020, tutup | Tutup karena peritel menarik feed data | **Wikipedia mengonfirmasi peluncuran 2006, penutupan 1 Mar 2020**, harga diambil langsung dari situs peritel. Alasan resmi penutupan adalah "pergeseran strategi"; terjadi setelah akuisisi oleh Sainsbury's 2019. Narasi resistensi peritel searah tetapi disederhanakan | ✅/⚠️ Terverifikasi dengan nuansa |
| Puncak cabai Rp60–80 rb/kg; bawang merah ~Rp70 rb/kg (Apr 2024, banjir); telur Rp26–28 rb/kg; ayam Rp35–41 rb/kg; GKP beras Rp6,8–7 rb/kg | Level harga | Semua dalam rentang pasar 2024–2025 yang diketahui; hanya indikatif (laporan sendiri menyebut harga "indikatif") | ✅ Masuk akal |
| Kesuksesan model Flipp | Aggregator flyer digital Amerika Utara | Pengetahuan umum konsisten (platform circular digital berbasis Toronto yang bekerja *dengan* peritel); angka skala tidak diverifikasi ulang dalam sesi ini | ⚠️ Benar secara arah |

**Vonis kualitas data:** Laporan ini *akurat secara arah dan bersumber baik secara agregat*, tetapi mengandung (a) kelewat-teliti label unit ("$101 M" vs "$101 miliar" — seharusnya miliar), (b) inkonsistensi aritmetika komponen-vs-total (~$106 M vs $101–102 M; $77 M vs porsi 55–67%), (c) satu statistik perilaku bersumber tunggal (YouGov 58%/71%) yang menopang sebagian besar argumen permintaan, dan (d) pergeseran semantik antara "aktif mencari" dan "menggunakan" aplikasi pembanding. Tidak satu pun membalikkan tesis inti, tetapi semuanya penting untuk penggunaan di depan investor.

---

## 3. Analisis per bagian (apa yang sebenarnya diargumentasikan laporan)

### 01 — Definisi masalah (hlm. 4)
Konsumen ingin belanja hemat → butuh data harga lintas toko → tidak ada alat terpadu → cek manual toko-per-toko/berbagai aplikasi → keputusan sub-optimal dan pengeluaran berlebih. Cakupan "sembako" dimodernkan melampaui 9 bahan pokok klasik untuk mencakup bawang merah/putih, cabai, tepung terigu, dan kedelai — komoditas paling volatil. **Penilaian:** rantai kausal bersih dan merupakan bagian terkuat dokumen. Ini juga secara implisit mendefinisikan produk: lapisan agregasi + riwayat + rekomendasi, bukan toko lain.

### 02 — Ukuran pasar & lanskap (hlm. 4–5)
- Perdagangan tradisional (warung, pasar basah, pedagang independen): ~$77 M, 55–67%, menurun perlahan.
- Perdagangan modern (minimarket/supermarket/hypermarket): ~$24 M, 25–30%, tumbuh agresif (format proximity menang; hypermarket menyusut).
- E-grocery/quick-commerce: ~$5 M, ~5%, pertumbuhan dua digit.
- Total ~$101–102 M, ~5% YoY. ~3,9 jt warung (dari 6,1 jt pada 2007); 514 kab/kota dengan pasar tradisional; ~14,44 jt unit ritel UMKM; Alfamart+Indomaret 44–50 rb gerai.
**Penilaian:** gambaran *kualitatif* (tradisional dominan, modern tumbuh, q-commerce kecil-tapi-cepat) adalah konsensus industri standar. Inkonsistensi *kuantitatif* (lihat §2) harus direkonsiliasi sebelum digunakan ke investor — kemungkinan mencampur nilai penjualan ritel vs nilai pasar grocery dari berbagai sumber.

### 03 — Enam pain point konsumen (hlm. 6) — mesin wawasan inti laporan
1. **Asimetri informasi** — harga riil pasar tradisional menyimpang dari rata-rata resmi; PIHPS/SP2KP menerbitkan data makro/agregat, bukan per-toko, tidak real-time.
2. **Fragmentasi sumber** — grup WhatsApp, medsos pasar, aplikasi tiap peritel, berita lokal, katalog promo.
3. **Disparitas geografis** — harga kepulauan: cabai 2–5× Jakarta vs Papua; pasar non-Jawa belum terdigitalisasi.
4. **Shrinkflation tersembunyi** — harga nominal sama, kemasan lebih kecil; konsumen tak bisa menghitung harga per-kg.
5. **Kesenjangan digital** — kelompok paling rentan (berpenghasilan rendah, lansia) paling sulit memakai alat digital.
6. **Rantai pasok kompleks** — petani → tengkulak (5–6 lapis) → distributor → agen → pengecer → konsumen; setiap lapisan menambah margin.
Setiap pain point dipetakan ke fitur produk: AI receipt scanning, agregator terpadu, geo-localized pricing, price-per-unit auto-calc, UI sederhana, crowd-sourcing. **Penilaian:** pemetaan pain↔fitur koheren; efektifnya ini adalah dokumen kebutuhan produk.

### 04 — Inflasi & volatilitas (hlm. 8)
IHK vs pangan bergejolak: puncak pangan bergejolak 2024 Q1 8–10% (El Niño + Lebaran); akhir 2024 IHK 1,57%, pangan bergejolak ~0,12%; akhir 2025 IHK 2,92% vs pangan bergejolak **6,21%** → "paradoks inflasi": headline tampak terkendali sementara keranjang pangan (yang riil dibeli rumah tangga berpenghasilan rendah) berada di bawah tekanan berat. Pemicu: cuaca ekstrem, hari besar keagamaan (+20–40% permintaan), komoditas global (CPO, kedelai, gandum), gangguan distribusi (5–6 lapis perantara, logistik antar-pulau).
**Penilaian:** ini adalah *pendorong permintaan* dari seluruh tesis — tervalidasi secara arah (BPS Des 2025: headline 2,92% terkonfirmasi; tekanan pangan berlanjut; pelemahan rupiah 2026 menambah risiko inflasi impor untuk gandum/kedelai — lihat §5).

### 05 — Riwayat harga komoditas 2024–2025 (hlm. 9)
| Komoditas | 2024 | 2025 | Volatilitas |
|---|---|---|---|
| Beras medium/premium | Lonjakan tajam Q1–Q2; GKP Rp6.800–7.000/kg (di atas HPP) | Stabil-tinggi, level lebih tinggi; HET baru | TINGGI |
| Bawang merah | Lonjakan April ~Rp70 rb/kg (banjir Jawa) | Kumulatif +16%+ | SANGAT TINGGI |
| Cabai merah/rawit | Pendorong utama inflasi pangan bergejolak; Rp60–80 rb+/kg saat puncak | (volatilitas berlanjut) | EKSTREM |
| Minyak goreng | Stabil; Minyakita sesuai HET | Penyesuaian kecil kemasan premium | RENDAH |
| Telur ayam ras | Rp26–28 rb/kg; musiman | (musiman) | SEDANG |
| Daging ayam ras | Rp35–41 rb/kg; naik saat HBKN | (musiman) | SEDANG |
**Wawasan yang diberikan:** komoditas yang diatur HET (beras, minyak goreng) menyediakan *anchor* kepercayaan yang stabil; item volatilitas ekstrem (cabai, bawang merah) menciptakan kebutuhan *kebiasaan* harian.

### 06 — Lanskap kompetitor (hlm. 10–11)
- **Pemerintah:** PIHPS/hargapangan.id (BI+Kemendag) — harga harian strategis, perbandingan provinsi/kota; batasan: rata-rata, pasar terbatas, UX buruk. SP2KP (Kemendag) — pemantauan harga+stok, peta disparitas; tidak real-time, makro, buletin bulanan. Panel Harga (Bapanas) — harga produsen-ke-konsumen, fluktuasi harian; tidak praktis untuk harian.
- **Aplikasi peritel (walled gardens):** KlikIndomaret, Alfagift, Hypermart Online, Super Indo App — masing-masing hanya menampilkan harga sendiri → 4–5 aplikasi untuk membandingkan satu item.
- **E-grocery/q-commerce:** Sayurbox (farm-to-table, segar kompetitif), TaniHub (farmer-to-consumer B2C+B2B), Astro (q-commerce 15 menit, markup premium), Pasarnow (B2C + supply chain, Jabodetabek/Bandung/Surabaya).
- **Platform warung/grosir B2B:** AYO Toko (SRC), Mitra Bukalapak, Mitra Tokopedia, SuperApp/Mitra Warga.
**Penilaian:** peta akurat untuk tanggal laporan; melewatkan hanya (a) perilaku pencarian marketplace (Shopee/Tokopedia sebagai cek harga de-facto), (b) roundup harga harian media (detik/Kompas menerbitkan "Harga Sembako Hari Ini" — bukti permintaan tak terpenuhi), (c) **Kopdes Merah Putih** 2025–26 (target ~80 rb gerai) — kanal/klien white-label potensial (lihat §5).

### 07 — Analisis celah & benchmark global (hlm. 12–13)
Tabel celah (kebutuhan vs ketersediaan): perbandingan multi-toko per item ❌; riwayat harga per item per toko ❌; rekomendasi toko keranjang termurah ❌; notifikasi penurunan harga ❌; perbandingan warung-vs-supermarket ❌; pengecekan promo ⚠️ parsial; rata-rata nasional/regional ✅.
Benchmark: mySupermarket (Inggris 2006–2020) — TUTUP; pelajaran: jangan bergantung pada itikad baik data peritel. Basket/Trolley.co.uk — aktif tetapi sulit diskalakan (biaya scraping, pemblokiran bot). **Flipp** — sukses besar; bekerja *dengan* peritel (data flyer/katalog). **AI receipt scanner** (Groceries Tracker, CartLens) — naik; data dari konsumen, tanpa need API peritel. Pembanding q-commerce (Quick Compare, Comparify, India) — berkembang; cocok untuk urban Indonesia.
Matriks resistensi: Flipp (resistensi rendah / akurasi hanya promo / dapat diadaptasi untuk RI), Basket-live (resistensi tinggi / fluktuatif), CartLens receipt (resistensi rendah / akurasi sangat tinggi / **optimal untuk RI**), Quick Compare (sedang / akurasi tinggi / urban).
Kesimpulan: **pemindaian struk + crowd-sourcing** adalah model paling realistis untuk Indonesia.

### 08 — Perilaku konsumen (hlm. 14)
YouGov APAC Grocery Retail 2025: 71% perilaku "value shopper" (hanya beli yang perlu); 63% memakai aplikasi supermarket; 59% membuat daftar belanja; 58% memakai aplikasi pembanding harga. Playbook penghematan: kurangi makanan instan/snack → kurangi frekuensi protein → downgrade merek → berburu promo via kanal digital → belanja hybrid multi-kanal. Anomali "hemat selektif": ketat pada sembako harian tetapi boros pada produk lifestyle/viral premium. Loyalitas merek sembako tipis → setiap pembelian adalah peluang switching → potensi engagement tinggi bagi pembanding.

### 09 — Inisiatif pemerintah (hlm. 14–15)
PIHPS BI + SP2KP Kemendag + Panel Harga Bapanas → GNPIP (gerakan pengendalian inflasi pangan). Tailwind kebijakan: PP 29/2021 zonasi ritel (koeksistensi warung–minimarket), program digitalisasi warung, QRIS untuk mikro-merchant, benchmark harga resmi SPHP & Minyakita, peta jalan inflasi 2025–2027 dengan fokus transparansi. **Penilaian:** benar; tambahkan konteks 2026 di §5 (aturan transparansi harga Kemkomdigi; gelar Kopdes).

### 10 — TAM/SAM/SOM, SWOT, kelayakan (hlm. 16)
TAM 282 jt konsumen grocery; SAM 160–180 jt pengguna internet × pembeli grocery; SOM 25–40 jt konsumen digital early-adopter.
SWOT: S — tidak ada kompetitor langsung, demand siap (58%), receipt scanner menghindari resistensi peritel, budaya mobile-first. W — data tradisional sulit diperoleh, biaya akuisisi tinggi, fragmentasi regional ekstrem, butuh database besar. O — inflasi pangan bergejolak menaikkan demand, pemerintah mempercepat digitalisasi warung, Gen Z/Milenial 89% digital, ekspansi e-grocery/QRIS. T — penolakan transparansi oleh peritel, preseden mySupermarket, monetisasi sulit (konsumen berharap gratis), super-app (Gojek/Grab/Shopee) bisa masuk kapan saja.
Skor kelayakan (dari 20): Receipt Scanner + Price History **16/20**; Promo Aggregator (Flipp) 14/20; Crowd-sourced Price DB 13/20; Q-Commerce Comparator 13/20; B2B SaaS warung 12/20; Full API comparator 8/20.

### 11 — Strategi, produk, GTM, monetisasi (hlm. 17–18)
Produk "Smart Sembako Tracker" — 5 fitur inti: (1) AI receipt scanner (toko mana pun), (2) riwayat harga pribadi, (3) crowd-sourcing komunitas, (4) notifikasi pintar penurunan harga terdekat, (5) perbandingan keranjang (toko termurah untuk keranjang Anda).
Target: 🥇 ibu rumah tangga urban 25–45, sensitif harga, belanja 2–3×/minggu; 🥈 mahasiswa/pekerja muda (gamifikasi); 🥉 pemilik warung/UMKM (B2B tersier).
GTM 3 fase: **F1 Foundation (0–6 bln):** MVP receipt-scanner di Jakarta/Surabaya/Bandung, 10 rb early adopter, seed data PIHPS. **F2 Growth (6–18 bln):** crowd-sourcing komunitas, integrasi PIHPS + katalog promo, alert + basket comparison, monetisasi affiliate & brand partnership. **F3 Scale (18–36 bln):** ekspansi kota tier-2/3, B2B data analytics untuk brand/retailer, kemitraan warung-digital & e-grocery, white-label untuk pemerintah daerah.
Monetisasi: freemium (F1, ★★), affiliate (F2, ★★★), **B2B data & analytics (F2–3, ★★★★★ — pendapatan utama)**, brand partnership (★★★★), white-label pemerintah (★★★).

### 12 — Risiko & kesimpulan (hlm. 19–20)
Enam risiko × mitigasi: pemblokiran peritel (TINGGI/TINGGI → receipt-scanning); cold start (TINGGI/TINGGI → seed PIHPS + kontributor awal bergamifikasi); monetisasi sulit (SEDANG/TINGGI → pivot B2B lebih awal, hybrid freemium+affiliate); akurasi crowd (SEDANG/SEDANG → verifikasi AI + moderasi + reputasi); masuknya kompetitor besar (SEDANG/TINGGI → first-mover + moat komunitas/data); regulasi privasi data (RENDAH/SEDANG → compliance by design, anonimisasi).
Pelajaran mySupermarket: jangan bergantung pada feed peritel; jangan hanya mengandalkan affiliate grocery; bangun data independen; diversifikasi ke B2B lebih awal; bekerja dengan ekosistem, bukan melawan peritel.
Vonis: demand kuat + celah nyata + infrastruktur memadai + dukungan kebijakan → **masuk 2026–2027**.

---

## 4. Di luar PDF — konteks eksternal & verifikasi langsung (per 12 Des 2026)

### 4.1 Yang saya verifikasi secara eksternal
1. **Penetrasi internet** — Survei APJII 2025 (terbit Agu 2025): **80,66% penetrasi**, mayoritas di Jawa (Kompas.com, 6 Agu 2025); ~55 jt orang Indonesia masih offline (Suara.com). Angka 229,4 jt pengguna/80,66% konsisten dengan metodologi APJII. (Estimasi DataReportal Jan-2025 berbasis Kepios/ITU berbeda: 212 jt pengguna/74,6%, 356 jt koneksi mobile — angka 356 jt laporan cocok persis dengan DataReportal.)
2. **Inflasi headline** — Rilis resmi BPS (5 Jan 2026): **inflasi YoY Desember 2025 = 2,92%** — persis seperti yang dinyatakan laporan. Ini memvalidasi baseline tabel inflasi dan framing "paradoks inflasi" (headline terkendali, tekanan pangan lebih tinggi).
3. **Jejak ritel modern** — CNBC Indonesia (27 Feb 2026): **gabungan Alfamart + Indomaret = 44.366 gerai** — mengonfirmasi rentang "44.000–50.000+" (batas bawah).
4. **mySupermarket** — Wikipedia: diluncurkan Okt 2006, tutup 1 Mar 2020, harga diambil langsung dari situs peritel. Nuansa: pengumuman penutupan menyebut "pergeseran aktivitas ke bidang bisnis lain"; perusahaan telah diakuisisi Sainsbury's pada 2019. Penjelasan laporan ("peritel menarik feed data") adalah penyederhanaan — pelajaran yang lebih aman: *akses pembanding independen terhadap data peritel secara struktural rapuh*.
5. **Tesis kekosongan kompetitif** — pemindaian berita Indonesia Des 2026 untuk aplikasi pembanding harga sembako/grocery **tidak menemukan pembanding terpadu yang dominan**; ruang ini dilayani PIHPS/SP2KP/Panel Harga (agregat pemerintah), aplikasi walled-garden peritel, konten katalog promo, penjual e-grocery, dan roundup berita harian "Harga Sembako Hari Ini". Klaim inti "0 aplikasi terpadu" benar secara arah, tetapi harus divalidasi ulang di level Google Play/App Store (level fitur, bukan hanya berita) sebelum peluncuran.

### 4.2 Perkembangan baru di sekitar laporan (Des 2026) yang belum dicakup
- **Kemkomdigi menyiapkan aturan transparansi harga untuk layanan pengiriman barang/makanan** (berita, 10 Okt 2026) — tailwind regulasi bagi transparansi harga; juga potensi persyaratan kepatuhan bagi pembanding q-commerce.
- **Pelemahan rupiah 2026** menekan bahan pokok impor (gandum/terigu, kedelai/tempe, sebagian beras) — Kompas (27 Mar 2026) "Harga Sembako Berpotensi Naik Imbas Melemahnya Rupiah". Ini memperkuat proposisi nilai tracker sekaligus membuat data harga lebih berisik.
- **Kopdes/Kelurahan Merah Putih** — program koperasi desa pemerintah (target ~80.000 gerai; liputan detikFinance 2026) adalah kanal ritel pedesaan baru: potensi mitra data, kanal distribusi, atau pelanggan white-label — sekaligus kompetitor mindshare warung.
- **Jaringan "Warung Madura"** (24 jam, sering berbasis keluarga; SWA, Jan 2025) — format tradisional terorganisasi yang sedang tumbuh; segmen crowd-sourcing/kemitraan yang menjanjikan.
- **Mood kebijakan 2026** — fokus pemerintah tetap pada pengendalian inflasi dan digitalisasi (GNPIP, ekspansi QRIS), konsisten dengan tesis timing laporan. Jendela masuk 2026–2027 tetap terbuka, dengan catatan super-app bisa bergerak lebih dulu.

### 4.3 Bacaan independen atas ukuran pasar
- Perdagangan tradisional yang tersisa ~60–76% nilai grocery konsisten dengan konsensus industri FMCG (warung masih kanal dominan, perlahan kehilangan porsi ke minimarket dan q-commerce).
- Nilai segmen laporan ($77 M + $24 M + $5 M = $106 M vs total yang dinyatakan $101–102 M) harus dinormalisasi ke satu sumber (mis. nilai ritel Euromonitor) sebelum dipakai eksternal. Jika total $101–102 M dipertahankan, ~$77 M menyiratkan porsi ~76% (bukan 55–67%); alternatifnya, 55–67% berarti ~$55,6–67,7 M. Bagaimanapun, **hierarki kualitatif tidak berubah**.
- TAM/SAM/SOM (282 jt / 160–180 jt / 25–40 jt) adalah framing funnel yang wajar; SOM 25–40 jt "early adopter" ambisius untuk horizon 3 tahun (10–17% dari SAM) dan harus dipotong ke kapasitas akuisisi realistis (mis. 1–3 jt MAU pada tahun ke-3 di 6–10 kota) untuk model fundraising.

---

## 5. Interpretasi strategis — artinya jika kita membangun layanan ini

### 5.1 Mengapa tesis ini kuat
- **Celah nyata dan struktural:** data harga untuk SKU yang sama benar-benar hidup di puluhan tempat terpisah, dan 60%+ volume grocery (perdagangan tradisional) adalah yang paling belum terdigitalisasi — struk + komunitas adalah satu-satunya jalur penangkapan yang realistis.
- **Asimetri permintaan:** inflasi pangan (pangan bergejolak > IHK headline) menjadikan penemuan harga kebutuhan berulang, frekuensi tinggi, dan emosi tinggi; sembako memiliki loyalitas merek mendekati nol → perbandingan langsung mengubah perilaku pembelian.
- **Potensi moat:** korpus riwayat harga per-toko yang ternormalisasi, ber-geotag, dan berlapis waktu yang terakumulasi 12–24 bulan (katalog SKU + identitas toko + data latih OCR) sulit direplikasi cepat; ini juga memberi daya pada produk analitik B2B dengan data yang benar-benar langka.
- **Timing:** 2026–2027 memiliki tailwind kebijakan (agenda transparansi, penetrasi QRIS, digitalisasi warung, gelar Kopdes) dan belum ada incumbent mapan.

### 5.2 Di mana laporan terlalu optimistis atau tipis (jujur dalam perencanaan)
1. **Statistik permintaan 58%** menopang argumen tetapi bersumber tunggal (YouGov) dan semantiknya tidak stabil ("aktif mencari" vs "menggunakan aplikasi"). MVP harus memvalidasi frekuensi pemindaian nyata, bukan niat survei.
2. **Cold start + kualitas data** diremehkan: struk sangat bervariasi antar toko; normalisasi SKU (mis. "Beras Pandan Wangi 5kg" di 20 merek/ukuran) adalah masalah rekayasa tersulit. Anggarkan upaya ML/NLP secara eksplisit dan rancang fallback manual sejak hari pertama.
3. **Monetisasi:** kemauan bayar konsumen untuk perbandingan harga mendekati nol; margin affiliate sembako tipis (di bawah 2–5%). Rekomendasi laporan sendiri untuk B2B-analytics-first harus ditarik maju ke Fase 1 (jual dashboard pilot ke 2–3 merek FMCG sambil mengumpulkan data).
4. **Endgame kompetitif:** super-app (Grab/Gojek/Shopee) atau platform warung B2B (Mitra Bukalapak/Tokopedia) bisa menambahkan feed harga. Pertahanan adalah komunitas + kedalaman data di kota-kota spesifik, bukan keluasan fitur.
5. **Hukum/kepatuhan** (tidak ada di laporan): UU PDP No. 27/2022 (data struk memuat data pribadi/transaksi), ToS peritel soal scraping (hindari scraping; utamakan OCR/kontribusi berconsent), dan kebijakan app store. Rancang privasi-by-default (OCR on-device bila memungkinkan, agregasi anonim).
6. **Model finansial tidak ada** — tidak ada CAC/LTV, ask pendanaan, unit economics, atau desain organisasi. Ini adalah celah pertama yang harus diisi saat mengoperasionalkan riset ini.
7. **Label mata uang/skala** ("$101 M" vs "$101 miliar") harus dikoreksi dalam penggunaan ke investor; diperlukan model spreadsheet yang merekonsiliasi sumber ukuran pasar.

### 5.3 Peta jalan aplikasi yang direkomendasikan (diturunkan dari laporan + pemeriksaan eksternal)
- **Fase 0 (sekarang–3 bln):** validasi permintaan dengan MVP concierge (bot WhatsApp + indeks harga manual untuk 2–3 kecamatan Jakarta); rekrut 500 pengguna pilot; bangun taksonomi SKU v1; amankan ketentuan penggunaan PIHPS; pilih badan hukum; susun kepatuhan UU PDP.
- **Fase 1 (0–6 bln):** rilis MVP receipt-scanner (Jakarta dulu, lalu Bandung/Surabaya), seed PIHPS + survei pasar manual, loop kontributor bergamifikasi; terbitkan "Indeks Harga Sembako" bulanan untuk PR dan lead-gen B2B.
- **Fase 2 (6–18 bln):** crowd-sourcing komunitas diskalakan; penyerapan katalog promo (kemitraan ala Flipp dengan peritel — melengkapi, bukan bertentangan); alert + basket comparison; dashboard B2B berbayar pertama (brand: pemantauan distribusi/harga; peritel: intelijen kompetitif; Pemda: pemantauan pasar).
- **Fase 3 (18–36 bln):** ekspansi tier-2/3; white-label untuk Pemda/Kopdes; lisensi API/data; jelajahi B2B SaaS untuk analitik pengadaan warung.
- **Metrik bintang utara:** struk dipindai/minggu; sel SKU-toko aktif per kota; % SKU dengan ≥3 observasi/minggu; retensi D30; ACV B2B & SLA kesegaran data.

### 5.4 Apa yang dibangun vs. apa yang dikemitrakan
- **Bangun:** OCR struk (format struk Indonesia), mesin normalisasi SKU, graf identitas toko geo, time series riwayat harga, alerting, UX aplikasi konsumen.
- **Mitra/beli:** feed katalog promo (peritel), baseline PIHPS/Panel Harga (pemerintah), jaringan QRIS/merchant untuk identitas toko, distribusi komunitas (grup WhatsApp/Facebook, duta kampus, jaringan arisan/PKK).
- **Hindari:** scraping aplikasi/situs peritel dalam skala besar (risiko ToS + pemblokiran bot, pelajaran mySupermarket), dan ketergantungan pada feed harga yang dijamin peritel.

---

## 6. Kesimpulan akhir

Ini adalah **laporan riset yang solid, akurat secara arah, dan siap pitch** yang kesimpulan intinya bertahan terhadap pemeriksaan eksternal: *Indonesia kekurangan platform riwayat/perbandingan harga sembako yang terpadu, tekanan permintaan nyata, dan model receipt-scanning + crowd-sourcing adalah jalur masuk paling defensibel.* Kelemahannya adalah kebersihan kuantitatif (label unit, jumlah komponen, statistik permintaan bersumber tunggal) dan kedalaman operasional yang hilang (model finansial, arsitektur SKU/data, kepatuhan). Perbaiki itu, pertahankan strateginya, dan jendela 2026–2027 kredibel.





