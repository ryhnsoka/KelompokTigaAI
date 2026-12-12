# NASKAH PITCH DECK — Smart Sembako Tracker (v1.0, Des 2026)

**Cara pakai:** buka `PITCH_DECK.html` di browser → navigasi dengan **← → / spasi / klik**, tekan **F** untuk layar penuh, **Ctrl+P** untuk ekspor PDF (15 halaman). Dokumen ini adalah naskah + catatan pembicara per slide.

**Durasi target:** 10–12 menit (15 slide × ±45 detik).

---

## Slide 1 — Cover
**Tampil:** SMART SEMBAKO TRACKER · "Riwayat & perbandingan harga sembako untuk 282 juta konsumen Indonesia" · Pasar $101–102 M · Inflasi pangan 6,21% · 0 pembanding terpadu.

**Catatan pembicara:**
> "Selamat pagi. Produk kami menjawab satu pertanyaan sederhana yang belum dijawab siapa pun di Indonesia: *di mana keranjang belanja saya paling murah hari ini?* Kami membangun lapisan riwayat dan perbandingan harga sembako — dan riset kami menunjukkan celahnya nyata, permintaannya memuncak, dan momentumnya tepat."

---

## Slide 2 — Masalah
**Poin kunci:**
- Inflasi pangan bergejolak **6,21%** vs IHK headline **2,92%** — "paradoks inflasi".
- Cabai **Rp105.900/kg** nasional (Des 2026), **Rp120.000/kg** di Mamuju.
- Beras **+13,01% YoY** sementara produksi turun.
- Untuk membandingkan **satu barang**, konsumen membuka **4–5 aplikasi** berbeda.

**Catatan pembicara:**
> "Ini bukan masalah yang saya karang. Minggu ini, cabai di Mamuju tembus seratus dua puluh ribu per kilo. Konsumen paling rentan — ibu rumah tangga berpenghasilan terbatas — adalah yang paling terdampak, dan mereka tidak punya alat untuk melindungi diri."

---

## Slide 3 — Celah pasar
**Poin kunci:**
- 5 dari 7 kebutuhan inti **tidak terlayani sama sekali** (❌): perbandingan multi-toko, riwayat per toko, rekomendasi keranjang, alert, warung vs swalayan.
- Bukti independen: pemindaian **14 aplikasi Play Store** (Des 2026) — tidak ada pembanding terpadu.

**Catatan pembicara:**
> "Kami memindai semua aplikasi 'harga sembako' di Play Store. Hasilnya: direktori harga statis, aplikasi pemerintah berating rendah, dan aplikasi grosir B2B. Tidak ada satu pun yang menjawab pertanyaan inti. Inilah celah yang kami isi."

---

## Slide 4 — Mengapa sekarang
**Poin kunci:**
- **58%** konsumen aktif mencari pembanding (YouGov).
- **QRIS:** 65,77 jt pengguna, 44,86 jt merchant, +75,8% Q3 2026.
- **230 jt** pengguna internet (80,5%), 331 jt koneksi mobile.
- **PP 33/2026** (UU PDP) + agenda transparansi pemerintah.
- Teknologi OCR/LLM kini murah & akurat (±$0,002/scan).

**Catatan pembicara:**
> "Empat gelombang bertemu: permintaan konsumen, infrastruktur pembayaran, teknologi OCR yang murah, dan regulasi yang mendukung transparansi. Jendela masuknya 2026–2027 — sebelum incumbent mana pun menyadarinya."

---

## Slide 5 — Solusi
**Poin kunci:**
1. AI Receipt Scanner (fallback manual).
2. Riwayat harga 7/30/90/365 hari + harga per kg (anti-shrinkflation).
3. Crowd-sourcing komunitas + moderasi & anti-fraud.
4. Smart Alerts (ambang harga, digest mingguan).
5. Basket Comparison (top-3 toko termurah).
- **Kepercayaan sebagai fitur:** sumber + usia data + jumlah observasi di setiap harga.

**Catatan pembicara:**
> "Lima fitur inti, satu prinsip: kepercayaan. Setiap harga yang kami tampilkan menyertakan sumbernya, kapan diamati, dan berapa banyak observasinya. Kami tidak menjual ranking berbayar — peringkat kami netral."

---

## Slide 6 — Cara kerja (flywheel)
**Poin kunci:**
- Pindai → Normalisasi (AI SKU, Rp/kg) → Bandingkan (riwayat, toko, alert) → Berkembang (share WA, komunitas).
- Tiga moat: **data** (korpus harga 12–24 bulan), **komunitas** (reputasi & kebiasaan), **pipeline** (model OCR Indonesia).

**Catatan pembicara:**
> "Setiap struk adalah satu titik data. Semakin banyak pengguna, semakin akurat peta harga — dan semakin sulit direplikasi. Ini flywheel yang membangun moat secara majemuk."

---

## Slide 7 — Ukuran pasar
**Poin kunci:**
- Pasar grocery **$101–102 M** (~5% YoY): tradisional ~$77 M (±76%), modern ~$24 M, e-grocery ~$5 M.
- **TAM 282 jt · SAM 160–180 jt · SOM 25–40 jt.**
- Konteks: 3,9 jt warung · 44.366 gerai Alfamart+Indomaret · 514 kab/kota · Kopdes 31.397 gerai.

**Catatan pembicara:**
> "Ini pasar seratus miliar dolar, dan mayoritasnya — hampir 76% — masih perdagangan tradisional yang paling belum terdigitalisasi. Di situlah nilai data kami paling tinggi, dan di situlah kompetitor tidak mau repot masuk."

---

## Slide 8 — Lanskap kompetitif
**Poin kunci:**
- Pemerintah: data agregat, bukan per-toko; UX buruk (2,6–3,7).
- Aplikasi peritel: walled garden (4–5 aplikasi untuk satu perbandingan).
- Snapcart: data B2B, bukan pembanding konsumen — calon mitra.
- iPrice/Priceza/Hargapedia: umum/legacy, bukan sembako.
- Marketplace: tanpa cakupan warung/pasar, tanpa alert/keranjang.
- **Posisi kami:** satu-satunya pembanding konsumen lintas warung–pasar–swalayan.

**Catatan pembicara:**
> "Setiap pemain memegang satu potong teka-teki. Tidak ada yang menyatukannya. Dan yang paling penting: kami tidak bergantung pada data peritel — itulah yang membunuh mySupermarket."

---

## Slide 9 — Model bisnis
**Poin kunci:**
- Konsumen gratis; pendapatan: **B2B Data & Analytics (★★★★★)** → brand partnerships → affiliate → white-label Pemda → freemium.
- Benchmark: retail audit $50–500 rb/tahun; produk kami $10–50 rb/tahun [EST].
- Target: CAC $0,5–2,0 · D30 ≥8% · ACV B2B $10–50 rb [EST].

**Catatan pembicara:**
> "Konsumen tidak akan membayar untuk perbandingan harga — dan kami tidak memintanya. Yang membayar adalah merek FMCG yang butuh intelijen harga rak real-time, peritel yang butuh intelijen kompetitif, dan pemerintah yang butuh pemantauan pasar. Snapcart sudah membuktikan pembeli data ini ada."

---

## Slide 10 — GTM & peta jalan
**Poin kunci:**
- **F1 (0–6 bln):** Jakarta 2–3 kecamatan, 10 rb early adopter, seed PIHPS.
- **F2 (6–18 bln):** Bandung/Surabaya, komunitas, alert, pilot B2B.
- **F3 (18–36 bln):** tier-2/3, B2B penuh, white-label.
- Gerbang go/no-go: aktivasi ≥25%, D30 ≥8%, ≥3 obs/SKU/minggu, LCP ≤2,5 dtk, SUS ≥75.

**Catatan pembicara:**
> "Kami tidak mengejar 282 juta orang sekaligus. Kami menang di 2–3 kecamatan Jakarta dulu — kedalaman data — lalu mereplikasi ke Bandung dan Surabaya. Setiap fase punya gerbang terukur."

---

## Slide 11 — Bukti & validasi
**Poin kunci:**
- Snapcart membuktikan model struk → data B2B (klien Nestlé, Wardah, L'Oréal).
- Riset lengkap: 24 domain, verifikasi eksternal (BPS, APJII, CNBC, DataReportal), koreksi angka terdokumentasi.
- Rencana validasi: RITE 3×5, SUS ≥75, 10 eksperimen A/B pra-registrasi, gerbang CI.
- Pelajaran mySupermarket: jangan bergantung feed peritel.

**Catatan pembicara:**
> "Kami datang dengan riset yang bisa dipertanggungjawabkan — termasuk mengoreksi angka-angka laporan awal yang tidak konsisten. Kami tahu apa yang kami klaim, dan kami punya rencana untuk membuktikannya."

---

## Slide 12 — Tim & pendanaan
**Poin kunci:**
- Tim inti 10–12 orang (PM, tech lead, 2 full-stack, frontend/PWA, mobile/OCR, designer, UX researcher, data/ML, QA, BD/community).
- **Ask: seed $1,5–3 juta**, runway 18 bulan.
- Alokasi: 60% tim & produk · 20% data & moderasi · 12% pemasaran · 8% legal & infra.
- Milestone: M6 10 rb terdaftar/3 kota · M12 pilot B2B · M18 Series A.

**Catatan pembicara:**
> "Kami mencari 1,5 sampai 3 juta dolar untuk 18 bulan — cukup untuk membuktikan retensi, kualitas data, dan kontrak B2B pertama. Itu yang akan membuka Series A."

---

## Slide 13 — Risiko & mitigasi
**Poin kunci:**
- Cold start (T×T) → seed PIHPS + audit manual + gamifikasi kontributor.
- Akurasi OCR (S×T) → ML Kit + fallback LLM + manual + korpus 200 sampel.
- Kualitas crowd (S×S) → moderasi + reputasi + geo-fencing + audit spot.
- Kepatuhan PDP (S×S) → privasi-by-design + DPO + anonimisasi.
- Monetisasi (S×T) → pilot B2B sejak bulan 4.
- Kompetitor besar (S×T) → kecepatan + moat data/komunitas.

**Catatan pembicara:**
> "Kami tidak menyembunyikan risiko. Yang kami tunjukkan adalah bahwa setiap risiko punya mitigasi terukur dan pemicu yang jelas. Itulah bedanya riset dengan pitch kosong."

---

## Slide 14 — Dampak
**Poin kunci:**
- Rumah tangga: penghematan keranjang 5–15% [EST] → Rp150–600 rb/bulan.
- Warung: data harga & tren → bersaing dengan minimarket.
- Publik: **Indeks Harga Sembako nasional independen** (data granular per toko).

**Catatan pembicara:**
> "Dampaknya bukan hanya bagi pengguna kami. Indeks harga sembako yang independen — per toko, per kota, setiap minggu — adalah barang publik yang belum pernah ada. Pemerintah, peneliti, dan media akan memakainya."

---

## Slide 15 — Penutup
**Poin kunci:**
- $100 M+ pasar · 58% demand · 0 pembanding terpadu.
- Ask: **seed $1,5–3 juta** · Jakarta → Bandung/Surabaya → nasional.
- Repo: github.com/WallcroftGlisenti/AI-VC-Candidate-Riwayat-harga-sembako.

**Catatan pembicara:**
> "Harga sembako menyentuh setiap dapur di Indonesia. Kami ingin membuatnya transparan — satu struk demi satu struk. Terima kasih; kami siap menjawab pertanyaan."

---

## Lampiran A — Antisipasi Q&A investor

| Pertanyaan | Jawaban ringkas |
|---|---|
| "Mengapa tidak ada yang melakukannya?" | Data per-toko sulit & mahal; peritel menolak transparansi (mySupermarket); solusinya baru matang: OCR + komunitas. |
| "Bagaimana Anda mengalahkan Snapcart?" | Kami bukan pesaing langsung untuk sementara — fokus kami pembanding konsumen + harga per toko; potensi kemitraan (pipeline struk mereka, data kami). |
| "Dari mana data awalnya?" | Seed PIHPS/Panel Harga + audit manual 2–3 kecamatan Jakarta + kontributor awal bergamifikasi; target ≥3 obs/SKU/minggu. |
| "Bagaimana monetisasinya?" | B2B data & analytics sebagai pendapatan utama; affiliate & brand partnership sebagai pelengkap; white-label pemerintah fase 3. |
| "Apakah konsumen mau bayar?" | Tidak — dan kami tidak mengandalkannya. Model gratis untuk konsumen; yang membayar adalah pihak yang mendapat nilai dari data. |
| "Berapa lama sampai profit?" | Fokus 18 bulan pertama: traksi, kualitas data, kontrak B2B pertama; profitabilitas bukan target seed. |
| "Bagaimana kepatuhan data?" | UU PDP 27/2022 + PP 33/2026: consent, DPO, anonimisasi, hapus ≤30 hari; privasi-by-design sejak hari pertama. |
| "Apa metrik terpenting Anda?" | Observasi harga valid/minggu (north star), retensi D30, dan % SKU dengan ≥3 observasi/minggu/kota. |

## Lampiran B — Aset pendukung
- **Spesifikasi MVP:** `MVP_SPEC.md` (19 bagian — ruang lingkup, FR, NFR, data, stack, GTM, risiko, anggaran).
- **Riset lengkap:** `ANALYSIS.md`, `ADDENDUM.md`, `UX_RESEARCH.md`, `MEMORY.md`, `facts.json`.
- **Sumber asli:** `source_original.pdf` (laporan riset 20 halaman).

> **Akhir naskah** — Pitch Deck v1.0, 12 Desember 2026.


