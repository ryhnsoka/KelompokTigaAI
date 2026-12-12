# KARTU MEMORI — Riset Pasar: Riwayat Harga Sembako Indonesia (2026)

> Dimemorikan dari: *Riset Pasar — Riwayat Harga Sembako Indonesia*, 20 hlm., 23 Nov 2026, "Rahasia" (Bahasa Indonesia, kualitas pitch). PDF asli: `C:\Users\Irma Janu\AppData\Local\Cline\sembako_research\source_original.pdf`. Teks lengkap: `sembako_full_text.txt`. Analisis mendalam: `ANALYSIS.md`. Data terstruktur: `facts.json`.
> Saat pengguna menyebut "riset sembako", kartu ini adalah rujukannya. Semua angka di bawah sesuai laporan kecuali ditandai.

## 1. Identitas riset
- **Tujuan:** membangun kasus untuk **"Smart Sembako Tracker"** — aplikasi pelacak & pembanding riwayat harga bahan pokok (sembako) lintas warung kelontong, pasar tradisional, minimarket/supermarket, dan e-grocery.
- **Klaim inti:** **Tidak ada aplikasi komersial terpadu berskala besar di Indonesia yang membandingkan harga sembako real-time lintas ritel tradisional dan modern — meskipun ~58% konsumen aktif mencarinya. ("0" pembanding adalah seluruh peluangnya.)**
- **Catatan cakupan:** "sembako" diperluas melampaui 9 bahan pokok klasik mencakup bawang merah/putih, cabai, tepung terigu, kedelai (yang paling volatil).

## 2. Sepuluh angka yang wajib diingat
| # | Metrik | Nilai |
|---|---|---|
| 1 | Pasar grocery Indonesia 2025 | **~$101–102 M** (Tradisional ~$77 M/55–67%; Modern ~$24 M/25–30%; E-grocery ~$5 M/~5%), ~5% YoY |
| 2 | Inflasi pangan bergejolak 2025 | **6,21%** (vs IHK headline 2,92% → "paradoks inflasi") |
| 3 | Warung kelontong aktif | **~3,9 jt** (turun dari 6,1 jt pada 2007) |
| 4 | Value shopper | **71%** (YouGov APAC Grocery Retail 2025) |
| 5 | Aktif mencari/memakai pembanding harga | **58%** |
| 6 | Penetrasi internet 2025 | **80,66%** (229,4 jt pengguna; urban 84,5%, rural 77%; Gen Z/Milenial 89%; 7j22m online/hari; 356 jt koneksi mobile) |
| 7 | Jejak ritel modern | Alfamart+Indomaret **44.000–50.000+ gerai** (cek eksternal Feb 2026: 44.366) |
| 8 | Inflasi 2024 | IHK 1,57% akhir-2024; pangan bergejolak ~0,12% akhir-2024; puncak pangan bergejolak Q1-2024 **8–10%** (El Niño + Lebaran) |
| 9 | TAM / SAM / SOM | **282 jt** konsumen grocery / **160–180 jt** internet×pembeli / **25–40 jt** early adopter digital |
| 10 | Pemenang kelayakan (dari 20) | Receipt Scanner+Price History **16**, Promo Aggregator 14, Crowd DB 13, Q-commerce 13, B2B SaaS warung 12, Full API 8 |

## 3. Enam pain point → enam fitur (DNA produk)
1. Asimetri informasi (PIHPS/SP2KP = rata-rata makro, bukan per-toko, tidak real-time) → **AI receipt scanner**
2. Fragmentasi sumber (WhatsApp, medsos, 4–5 aplikasi ritel, berita, katalog promo) → **agregator terpadu**
3. Disparitas geografis (cabai 2–5× Jakarta vs Papua; non-Jawa belum digital) → **geo-localized pricing**
4. Shrinkflation tersembunyi (harga sama, kemasan lebih kecil) → **price-per-unit auto-calc**
5. Kesenjangan digital (berpenghasilan rendah/lansia paling tidak terlayani) → **UI sederhana**
6. Rantai pasok kompleks (5–6 lapis perantara) → **data komunitas crowd-sourced**

## 4. Fakta harga komoditas (2024–2025, indikatif)
- **Beras:** lonjakan tajam Q1–Q2 2024; GKP Rp6,8–7 rb/kg (di atas HPP); 2025 stabil-tinggi dengan HET baru. Volatilitas TINGGI.
- **Bawang merah:** Apr 2024 ~Rp70 rb/kg (banjir Jawa); 2025 kumulatif +16%+. SANGAT TINGGI.
- **Cabai:** pendorong utama pangan bergejolak; Rp60–80 rb+/kg saat puncak. EKSTREM.
- **Minyak goreng:** stabil, Minyakita sesuai HET; penyesuaian kecil kemasan premium. RENDAH.
- **Telur:** Rp26–28 rb/kg musiman. SEDANG. **Ayam:** Rp35–41 rb/kg, naik saat HBKN. SEDANG.
- Wawasan: item HET (beras, minyak) = anchor kepercayaan; cabai/bawang = pendorong kebiasaan harian.

## 5. Peta kompetitor (siapa yang ada, mengapa mereka tidak menyelesaikannya)
- **Pemerintah:** PIHPS/hargapangan.id (BI+Kemendag; harian, provinsi/kota, agregat, UX buruk); SP2KP (Kemendag; harga+stok, peta disparitas, tidak real-time); Panel Harga (Bapanas; produsen→konsumen, harian, UI tidak praktis).
- **Walled garden peritel:** KlikIndomaret, Alfagift, Hypermart Online, Super Indo App → harga sendiri saja.
- **E-grocery/q-commerce:** Sayurbox (farm-to-table, segar kompetitif), TaniHub (B2C+B2B), Astro (15 menit, markup premium), Pasarnow (Jabodetabek/Bandung/Sby).
- **B2B warung:** AYO Toko (SRC), Mitra Bukalapak, Mitra Tokopedia, SuperApp/Mitra Warga.
- **Tambahan eksternal (tidak di PDF):** pencarian marketplace (Shopee/Tokopedia), roundup berita harian "Harga Sembako Hari Ini" (detik/Kompas) = bukti permintaan; Kopdes Merah Putih (~80 rb koperasi desa) — kanal 2025–26; jaringan Warung Madura.

## 6. Analisis celah (apa yang hilang vs tersedia)
❌ perbandingan multi-toko per item · ❌ riwayat harga per toko · ❌ rekomendasi toko keranjang termurah · ❌ alert penurunan harga · ❌ perbandingan warung-vs-swalayan · ⚠️ cek promo (parsial) · ✅ rata-rata nasional/regional (pemerintah).

## 7. Benchmark global & pelajaran
| Model | Contoh | Status | Pelajaran |
|---|---|---|---|
| Pembanding keranjang penuh | mySupermarket (Inggris 2006–2020) | TUTUP | Jangan bergantung feed data peritel |
| Keranjang live | Basket (AS), Trolley.co.uk | aktif, sulit skala | Scraping mahal; peritel blokir bot |
| Aggregator flyer | Flipp (Amerika Utara) | sukses besar | Bekerja DENGAN peritel |
| Receipt scanner/AI | Groceries Tracker, CartLens | naik | Data dari konsumen, tanpa API |
| Pembanding Q-commerce | Quick Compare, Comparify (India) | berkembang | Cocok urban Indonesia |
| **Pemenang untuk RI** | **Receipt scanning + crowd-sourcing** | — | Tanpa kerja sama peritel, mencakup warung, transaksi riil, akurasi tinggi |

Matriks resistensi: Flipp (resistensi rendah/hanya promo); Basket-live (tinggi/fluktuatif); CartLens receipt (rendah/akurasi sangat tinggi = **optimal RI**); Quick Compare (sedang/tinggi, urban).

## 8. Perilaku konsumen (YouGov APAC Grocery Retail 2025)
- Playbook hemat: kurangi makanan instan/snack → kurangi frekuensi protein → downgrade merek → berburu promo digital → kanal hybrid.
- Anomali "**hemat selektif**": ketat pada sembako, boros pada lifestyle/premium viral. Loyalitas merek sembako tipis → setiap pembelian = peluang konversi. 71% hanya beli yang perlu; 63% pakai aplikasi supermarket; 59% pakai daftar; 58% pakai aplikasi pembanding.
- ⚠️ Pergeseran penulisan internal: hlm. 2 "58% aktif mencari", hlm. 14 "58% memakai aplikasi pembanding" — perlakukan sebagai sinyal niat; validasi di MVP.

## 9. Pemerintah & tailwind kebijakan
PIHPS + SP2KP + Panel Harga → GNPIP (program inflasi pangan BI). PP 29/2021 zonasi ritel (koeksistensi warung–minimarket) · program digitalisasi warung · QRIS mikro-merchant · benchmark SPHP & Minyakita · peta jalan inflasi 2025–2027 (fokus transparansi). Tambahan 2026: aturan transparansi harga pengiriman Kemkomdigi dalam penyusunan (Okt 2026); gelar Kopdes; pelemahan rupiah menekan bahan impor (gandum/kedelai) — Kompas Mar 2026.

## 10. SWOT (ringkas)
- **S:** tanpa kompetitor langsung; demand siap (58%); receipt-scan menghindari peritel; mobile-first.
- **W:** data tradisional sulit; biaya akuisisi tinggi; fragmentasi regional ekstrem; butuh DB besar.
- **O:** inflasi pangan tinggi → demand; digitalisasi pemerintah; Gen Z 89%; e-grocery/QRIS booming.
- **T:** penolakan transparansi peritel; preseden mySupermarket; monetisasi sulit (pengguna berharap gratis); super-app bisa masuk kapan saja.

## 11. Produk & GTM (sesuai rekomendasi)
- **Produk "Smart Sembako Tracker":** (1) AI receipt scanner toko mana pun; (2) riwayat harga pribadi; (3) crowd-sourcing komunitas; (4) alert pintar penurunan harga terdekat; (5) perbandingan keranjang (toko termurah).
- **Persona:** 🥇 ibu rumah tangga urban 25–45, sensitif harga, belanja 2–3×/minggu; 🥈 mahasiswa/pekerja muda (gamifikasi); 🥉 pemilik warung/UMKM (B2B).
- **Fase:** F1 0–6 bln: MVP receipt scanner, Jakarta/Surabaya/Bandung, 10 rb early adopter, seed PIHPS. F2 6–18 bln: skala komunitas, PIHPS + katalog promo, alert + basket compare, affiliate + brand partnership. F3 18–36 bln: kota tier-2/3, B2B analytics, kemitraan warung/e-grocery, white-label Pemda.
- **Monetisasi:** freemium ★★ (F1) · affiliate ★★★ (F2) · **B2B data & analytics ★★★★★ (F2–3, utama)** · brand partnership ★★★★ · white-label pemerintah ★★★.

## 12. Register risiko (milik laporan)
| Risiko | P × D | Mitigasi |
|---|---|---|
| Peritel blokir transparansi | T×T | Receipt scanning (data sisi konsumen) |
| Cold start (DB kosong) | T×T | Seed PIHPS + kontributor awal bergamifikasi |
| Monetisasi sulit | S×T | Pivot B2B awal; hybrid freemium+affiliate |
| Akurasi crowd | S×S | Verifikasi AI + moderasi + skor reputasi |
| Masuknya kompetitor besar | S×T | First-mover + moat komunitas/data |
| Regulasi privasi data | R×S | Kepatuhan by design; anonimisasi |

Pelajaran mySupermarket: ❌ tanpa ketergantungan feed peritel; ❌ tanpa pendapatan affiliate-saja; ✅ data independen (struk, crowd); ✅ diversifikasi B2B awal; ✅ bekerja dengan ekosistem.

## 13. Vonis (laporan)
Demand kuat + celah nyata + infrastruktur memadai + dukungan kebijakan → **timing optimal 2026–2027**.

## 14. Delta verifikasi saya (Cline) — terapkan koreksi ini saat menggunakan ulang
- ✅ Terverifikasi: APJII 80,66% (Kompas 6 Agu 2025); BPS IHK Des-2025 2,92% (resmi, 5 Jan 2026); 44.366 gerai Alfamart+Indomaret (CNBC 27 Feb 2026); mySupermarket 2006→1 Mar 2020 (Wikipedia; nuansa penutupan = akuisisi Sainsbury's 2019 + pergeseran strategi, bukan sekadar "peritel menarik feed"); tidak ada pembanding terpadu dominan dalam pemindaian Des-2026.
- ⚠️ Perbaiki sebelum dipakai ke investor: "$101 M" → **$101 miliar**; komponen berjumlah $106 M ≠ $101–102 M; $77 M menyiratkan porsi ~76%, bertentangan dengan "55–67%" — rekonsiliasi ke satu sumber. Statistik YouGov 58%/71% = sumber tunggal, level niat. SOM 25–40 jt ambisius; potong ulang untuk fundraising. Laporan melewatkan: model finansial, arsitektur SKU/data, CAC/LTV, kepatuhan (UU PDP 27/2022).
- 📌 Peluang eksternal tak ada di PDF: Kopdes Merah Putih (~80 rb gerai) sebagai kanal/white-label; aturan transparansi harga pengiriman Kemkomdigi; jaringan Warung Madura; inflasi impor akibat rupiah (gandum/kedelai) sebagai pendorong permintaan.

## 15. Elevator pitch siap pakai (turunan)
> "Harga sembako tersebar di warung, pasar, aplikasi minimarket, dan portal pemerintah yang hanya menerbitkan rata-rata. Kami membangun lapisan riwayat & perbandingan harga pertama untuk pasar grocery Indonesia $100 M+: pengguna memindai struk, komunitas mengisi celah, dan AI kami menormalisasi setiap SKU menjadi peta harga hidup — sehingga rumah tangga selalu tahu di mana keranjangnya termurah, dan merek/peritel akhirnya melihat harga rak riil secara real-time. Tanpa perlu kerja sama peritel."

## 16. SOROTAN ADDENDUM (riset lanjutan, 12 Des 2026 — lihat ADDENDUM.md)

### 16.1 Temuan kompetitor baru (delta terbesar dari PDF)
- **Snapcart** (incumbent yang terlewat): **panel konsumen pemindaian struk + data shopper B2B** Indonesia; layanan TASC (survei/crowdsourcing), OPTI (pelacakan pembelian offline), CART (pelacakan ritel); klien termasuk Nestlé, Wardah, L'Oréal (situs, Des 2026). **Membuktikan model struk→data→B2B bekerja**; bukan pembanding harga konsumen. Mitra/akuisitor potensial; awasi pivot ke pembanding konsumen.
- **Pemindaian Play Store ("harga sembako", Des 2026):** 14 aplikasi — direktori harga statis (Daftar Harga Sembako 4,6, Harga Sembako Provinsi 3,9), aplikasi pemerintah (BI 3,7, Bapanas 2,6 — UX buruk), aplikasi grosir B2B, Hargapedia (Malaysia, perbandingan umum 3,9), PriceSnap (pembuat daftar harga 4,8). **Tidak ada pembanding sembako lintas toko terpadu** — celah terkonfirmasi di level app store.
- **iPrice / Priceza:** legacy, hanya liputan era 2018; tanpa kehadiran grocery saat ini → ancaman rendah.
- **Astro:** meraih **Google Play Best of 2026** (Nov 2026) — q-commerce kuat; sumber data/mitra potensial.
- **GetPlus:** jaringan retail media AI pertama Indonesia (Jan 2024) — sinyal monetisasi retail media.
- **Kopdes Merah Putih:** **31.397 terbangun, omzet Rp403,58 M** (Kumparan, 2 Des 2026); transaksi didominasi **pupuk & sembako** (InvestorTrust, 13 Jul 2026); target ~80 rb — kanal pedesaan baru/mitra.

### 16.2 Bukti pasar live (Des 2026)
- **Cabai: Rp105.900/kg** nasional (Bloomberg Technoz, 12 Des 2026), **Rp120.000/kg Mamuju** (Kompas, 8 Des 2026) — volatilitas EKSTREM live.
- **Beras +13,01% YoY** (1 Des 2026); Bulog menyiapkan **400.000 ton** untuk Nataru (Kompas, 10 Des 2026).
- **Inflasi:** 2,23% YoY Okt 2026 (Bloomberg Technoz) — headline terkendali, pangan panas.
- **Digital 2026 (DataReportal):** 230 jt pengguna internet, 80,5%, 331 jt koneksi mobile, 180 jt identitas sosial, populasi 286 jt, 60% urban.
- **QRIS: 65,77 jt pengguna, 44,86 jt merchant** (ANTARA, Agu 2026); transaksi **+75,80%** Q3 2026.
- **Pendanaan:** Rp7,02 T YTD 2026, investor selektif (youngster.id); beban eFishery.

### 16.3 Artefak riset baru
- **ADDENDUM.md** — pendalaman 11 bagian: kompetitor terlewat (§1), snapshot live (§2), ekonomi kanal (§3), model finansial & unit economics (§4), stack teknis/OCR/SKU (§5), hukum/UU PDP + PP 33/2026 (§6), benchmark monetisasi (§7), pendanaan (§8), register risiko 14 item (§9), strategi terbarui (§10), **sertifikasi kelengkapan riset (§11)**.
- **facts.json** kini memuat `addendum_2026_12` dan `research_completeness`.

### 16.4 Pembaruan status hukum
- **UU PDP No. 27/2022** berlaku sejak 17 Okt 2024; **PP No. 33/2026** sebagai peraturan pelaksana berlaku (Hukumonline 21 Okt 2026; Kompasiana 31 Agu 2026); pembentukan badan PDP dipercepat (Bisnis Tekno 13 Sep 2026). Sanksi hingga **2% pendapatan tahunan**. Bangun privasi-by-design: OCR on-device, penghapusan PII, anonimisasi, DPO, alur consent.

### 16.5 Vonis kelengkapan
Semua domain yang dapat di-desk-research (pasar, kompetitor, konsumen, harga, kanal, teknis, hukum, monetisasi, pendanaan, benchmark, risiko, GTM) **selesai dan terdokumentasi**. Hanya 5 ketidakpastian tersisa, semuanya memerlukan riset primer: WTP konsumen, CAC/LTV/retensi aktual, campuran SKU/struk, kesediaan mitra, opini hukum. Roadmap kompetitor persis tak dapat diketahui → pantau. **Segala hal lainnya diketahui per 12 Des 2026.**

## 17. RISET UX — STANDAR ILMIAH UNTUK SITUS LAYANAN (lihat UX_RESEARCH.md)

### 17.1 Dua belas hukum berbasis bukti (ringkas)
1. **Kecepatan = UX:** LCP ≤2,5 dtk, INP ≤200 mdtk, CLS ≤0,1; 53% pergi >3 dtk; 0,1 dtk → +8,4% konversi mobile ritel (Deloitte/Google).
2. **Kesan pertama 50 mdtk** (Lindgaard 2006); efek estetika–kegunaan (Kurosu 1995) — kualitas visual mengubah kegunaan yang dipersepsikan.
3. **Kejelasan mengalahkan kepintaran:** pemindaian pola F (NN/g); heading diawali kata informasi; desain untuk scan, bukan baca.
4. **Lebih sedikit pilihan:** hukum Hick–Hyman; studi selai 24 → 3% vs 6 → 30% (Iyengar & Lepper 2000); progressive disclosure.
5. **Minimalkan biaya interaksi:** hukum Fitts; target minimum WCAG 2.2 24×24 px; ≥48dp + zona jempol.
6. **Hormati memori kerja:** Miller 7±2 → Cowan 4±1; persistensikan, autofill, jangan suruh mengingat.
7. **Kepercayaan dalam detik:** 75% kredibilitas digerakkan desain (Stanford, Fogg 2003); tampilkan sumber, kesegaran, jumlah observasi, peringkat netral.
8. **Formulir membunuh konversi:** 70,22% rata-rata cart abandonment (Baymard 2026); penyebab: biaya tambahan 48%, akun paksa 26%, total tak terlihat 22%, distrust 19%.
9. **Aksesibilitas = jangkauan:** 1,3 M disabilitas (WHO); WCAG 2.2 AA / ISO 40500:2025; lansia & literasi rendah persona inti Indonesia.
10. **Mobile-first = Indonesia-first:** 230 jt pengguna/80,5%; dominan Android; sensitif biaya data; distribusi WhatsApp; PWA/offline; rel QRIS.
11. **Kebiasaan meretensi:** Fogg B=MAP; digest mingguan + alert ambang; penghitung penghematan; gamifikasi etis; overload notifikasi nyata.
12. **Tanpa pola gelap:** 23 tipe (deceptive.design); terutama pencegahan perbandingan, biaya tersembunyi, preseleksi, urgensi palsu — kematian kepercayaan instan bagi pembanding.

### 17.2 Scorecard keefektifan (bobot)
**Performance 20 · Clarity 20 · Trust 20 · Ease 15 · Habit 15 · Inclusion 10.** Target peluncuran ≥75/100; kelas dunia ≥88. Ambang: task success ≥90%, first-click ≥60%, SEQ ≥5,5, SUS ≥75 (rata-rata 68), LCP target ≤2 dtk, INP ≤200 mdtk, CLS ≤0,1, D30 ≥8%, aktivasi ≥25%, opt-in alert ≥30%.

### 17.3 Esensi blueprint desain
- IA: home search-first + "Harga hari ini" + modul promo + nav bawah (Beranda/Cari/Pindai/Notifikasi/Akun); kategori hasil card sorting; deep link + kartu share WhatsApp.
- Halaman SKU: rentang+median, sparkline + grafik 7/30/90/365, harga per unit Rp/kg, daftar toko (harga, jarak, kesegaran, observasi), CTA alert, CTA lapor harga, sponsorship terungkap.
- Alur scan: izin in-context → tangkap otomatis → tabel ekstraksi dapat diedit → reward; fallback manual; kegagalan anggun.
- Anggaran performa: ≤170 KB JS/CSS awal; LCP ≤2,0 dtk; TTFB ≤0,8 dtk; nol JS pihak ketiga default; SSR/SSG + CDN + PWA.
- Gerbang aksesibilitas: WCAG 2.2 AA, nol kritis, lulus TalkBack/VoiceOver, "Mode Lansia", dasar 16 px, 4,5:1, 48dp, alternatif tabel grafik.
- Kepercayaan: provenans + kesegaran + jumlah pada setiap harga; halaman metodologi; pusat privasi (UU PDP/PP 33/2026).
- Kebiasaan: default digest mingguan, jam tenang, berhenti satu ketuk, penghitung penghematan, tier reputasi.

### 17.4 Rencana validasi (bagaimana "paling efektif" dibuktikan)
- Fase 0: evaluasi heuristik (3 evaluator) + scorecard kompetitif (PIHPS, Panel Harga, KlikIndomaret, Alfagift, Hargapedia, Keepa, Flipp).
- Fase 1: 3× putaran RITE, 5 pengguna/putaran (IRT/ mahasiswa/warung); task success ≥80%→≥90%; card sort + tree test (n≥50) + first-click (n≥30, ≥60%).
- Fase 2: tanpa moderator n≥100/alur; SUS ≥75; HEART + funnel + kohort; gerbang Lighthouse CI + RUM p75.
- Fase 3: 10 uji A/B pra-registrasi (search vs scan dulu; penonjolan Rp/kg; badge kesegaran; kartu top-3; digest vs harian; pengungkapan sponsorship; penghitung penghematan; guest-first; sparkline; kartu share WA). α=0,05, power 80%, cek SRM, guardrail.

### 17.5 Vonis kelengkapan UX
16/20 domain UX terdokumentasi penuh; 3 memerlukan pengujian primer (task success/SUS/retensi kita; efek konversi; kadensi notifikasi); 1 dipantau (WCAG 3). **Tidak ada pertanyaan UX yang dapat di-desk-research yang masih terbuka per 12 Des 2026.**



