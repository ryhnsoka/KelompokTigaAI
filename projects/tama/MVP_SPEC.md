# SPESIFIKASI MVP — Smart Sembako Tracker

| | |
|---|---|
| **Versi** | 1.0 (draf untuk eksekusi) |
| **Tanggal** | 12 Desember 2026 |
| **Status** | Siap ditinjau — gerbang peluncuran (§17) |
| **Pemilik produk** | WallcroftGlisenti |
| **Diturunkan dari** | `ANALYSIS.md`, `ADDENDUM.md`, `UX_RESEARCH.md`, `MEMORY.md`, `facts.json` (riset per 12 Des 2026) |
| **Bahasa produk** | Bahasa Indonesia |

> **Cara membaca dokumen ini:** setiap keputusan produk dirujuk ke bagian riset sumbernya (contoh: *UX_RESEARCH §6.2*, *ADDENDUM §4.1*). Angka bertanda **[EST]** adalah estimasi perencanaan; angka tanpa tanda berasal dari riset terverifikasi.

---

## 1. RINGKASAN EKSEKUTIF

**Smart Sembako Tracker** adalah aplikasi web progresif (PWA) + Android yang memungkinkan konsumen Indonesia **melacak dan membandingkan riwayat harga bahan pokok (sembako) lintas warung kelontong, pasar tradisional, minimarket, dan supermarket** — sesuatu yang belum dilayani platform terpadu mana pun (terverifikasi di level app store & berita, Des 2026; *ANALYSIS §2*).

**Hipotesis MVP (satu kalimat):**
> Jika pengguna dapat memindai struk belanja dan langsung melihat riwayat harga per item per toko yang segar dan tepercaya, maka mereka akan memindai berulang setiap minggu (kebiasaan), sehingga tercipta basis data harga independen yang menjadi moat dan produk analitik B2B.

**Mengapa sekarang:** inflasi pangan bergejolak 6,21% (vs IHK 2,92%); cabai Rp105.900–120.000/kg (Des 2026); beras +13,01% YoY; 58% konsumen aktif mencari pembanding harga; QRIS 65,77 jt pengguna; PP 33/2026 memberi kerangka kepatuhan data yang jelas (*MEMORY §2, §16*).

**Ruang lingkup MVP (Fase 1 — 0–6 bulan):** pemindaian struk AI + riwayat harga + pencarian + laporan harga komunitas ringan + alert dasar, diluncurkan di **Jakarta** lebih dulu (2–3 kecamatan pilot), lalu **Bandung & Surabaya** (*ANALYSIS §5.3*). Target: **10.000 early adopter**, **≥3 observasi/SKU/minggu/kota** untuk keranjang inti.

**Yang TIDAK dibangun di MVP (disiplin ruang lingkup):** perbandingan keranjang penuh, integrasi katalog promo peritel, B2B dashboard berbayar, white-label, gamifikasi penuh, versi iOS native — semuanya Fase 2–3 (*ADDENDUM §10*).

---

## 2. TUJUAN & KRITERIA KEBERHASILAN

### 2.1 North Star Metric
**Jumlah observasi harga valid yang dipindai/dilaporkan per minggu** (struk + laporan manual) — karena inilah aset inti produk.

### 2.2 KPI MVP (6 bulan) — target & ambang gerbang
| Kategori | Metrik | Target MVP | Ambang Gerbang (go/no-go) | Rujukan |
|---|---|---|---|---|
| Akuisisi | Pengguna terdaftar | 10.000 | ≥ 5.000 | *ANALYSIS §5.3* |
| Aktivasi | % pengguna baru memindai struk pertama ≤ 24 jam | ≥ 25% | ≥ 15% | *UX_RESEARCH §5.2* |
| Kebiasaan | Scan/pengguna aktif/minggu | ≥ 2 | ≥ 1 | *ADDENDUM §4.1* |
| Retensi | D30 (kohort mingguan) | ≥ 8% | ≥ 5% | *UX_RESEARCH §5.2* |
| Kualitas data | % SKU keranjang inti dengan ≥3 observasi/minggu/kota | ≥ 80% | ≥ 60% | *ADDENDUM §5.2* |
| Kesegaran | % SKU dengan observasi < 7 hari | ≥ 80% | ≥ 60% | *ADDENDUM §5.2* |
| Kepercayaan | Laporan harga yang dikonfirmasi valid (tidak ditolak moderasi) | ≥ 90% | ≥ 80% | *UX_RESEARCH §6.5* |
| Kegunaan | SUS (survei in-app) | ≥ 75 | ≥ 68 (rata-rata industri) | *UX_RESEARCH §5.2* |
| Performa | LCP p75 / INP p75 / CLS (RUM) | ≤ 2,0 dtk / ≤ 200 mdtk / ≤ 0,1 | ≤ 2,5 dtk / ≤ 200 mdtk / ≤ 0,1 | *UX_RESEARCH §6.3* |
| Aksesibilitas | Pelanggaran kritis WCAG 2.2 AA | 0 | 0 | *UX_RESEARCH §6.4* |
| Alert | Opt-in alert di antara MAU | ≥ 30% | ≥ 15% | *UX_RESEARCH §5.2* [EST] |

### 2.3 Pertanyaan yang harus dijawab MVP (learning goals)
1. Apakah orang **benar-benar memindai struk berulang** (perilaku), bukan sekadar menyatakan minat (survei 58%)? (*ANALYSIS §5.2*)
2. Berapa **akurasi OCR** pada struk Indonesia nyata (Indomaret/Alfamart vs warung tulisan tangan)?
3. Apakah **badge kesegaran + jumlah observasi** cukup membangun kepercayaan? (uji A/B #3, *UX_RESEARCH §7.4*)
4. Apakah pengguna bersedia **berbagi data harga** untuk imbalan non-finansial (reputasi/poin)?
5. Berapa **biaya akuisisi nyata** per pengguna aktif?

---

## 3. RUANG LINGKUP

### 3.1 Termasuk (P0 — wajib untuk peluncuran)
| # | Fitur | Ringkasan |
|---|---|---|
| P0-1 | Pencarian & Beranda | Search-first + autocomplete + sinonim lokal + "Harga hari ini" |
| P0-2 | Halaman SKU & Riwayat Harga | Rentang/median, grafik 7/30/90/365 hari, harga per unit (Rp/kg), daftar toko + kesegaran + jumlah observasi |
| P0-3 | Scanner Struk (AI + fallback manual) | Kamera → OCR → tabel ekstraksi dapat diedit → simpan observasi |
| P0-4 | Lapor Harga Manual | Kontribusi harga dengan bukti opsional + moderasi |
| P0-5 | Akun & Privasi | OTP telepon; browsing tamu; pusat privasi (UU PDP/PP 33/2026) |
| P0-6 | Berbagi & Deep Link | Kartu share WhatsApp per SKU/toko |
| P0-7 | Moderasi & Anti-fraud | Reputasi kontributor, deteksi duplikat, geo-fencing, audit spot |
| P0-8 | Panel Admin Internal | Verifikasi kontribusi, kelola katalog SKU, kelola toko |

### 3.2 Menyusul (P1 — cepat setelah MVP, bulan 4–6)
- Alert harga berbasis ambang + digest mingguan (bila P0 stabil).
- Sparkline pada daftar hasil pencarian.
- Mode lansia (font besar, kontras tinggi).
- Ekspor keranjang sederhana (daftar belanja → total estimasi).

### 3.3 Di luar lingkup MVP (P2+ — Fase 2–3)
Perbandingan keranjang penuh & rekomendasi toko termurah · integrasi katalog promo peritel · dashboard B2B berbayar · white-label Pemda/Kopdes · gamifikasi penuh (streak/tier) · aplikasi iOS native · pembayaran/afiliasi · API publik.

### 3.4 Asumsi & ketergantungan
- Seed data awal: **PIHPS/Panel Harga** (level pasar) + **audit toko manual** di 2–3 kecamatan Jakarta (*ADDENDUM §5.2*).
- Ketentuan penggunaan data PIHPS harus dikonfirmasi ke pemilik data sebelum peluncuran.
- Tidak ada kerja sama peritel yang diasumsikan (model receipt-scanning; *ANALYSIS §4*).

---

## 4. TARGET PENGGUNA & USER STORIES

### 4.1 Persona
| Prioritas | Persona | Karakteristik | Kebutuhan utama |
|---|---|---|---|
| 🥇 Primer | **Ibu rumah tangga urban 25–45** | Sensitif harga, belanja 2–3×/minggu, pengguna WhatsApp aktif, Android kelas menengah | Tahu harga termurah tanpa keliling toko; hemat waktu & uang |
| 🥈 Sekunder | **Mahasiswa & pekerja muda** | Budget terbatas, digital native, suka gamifikasi | Diskon/promo & harga per unit yang jelas |
| 🥉 Tersier (B2B, pasca-MVP) | **Pemilik warung / UMKM** | Margin tipis, butuh cek harga pesaing | Intelijen harga & tren |

*(Sumber: ANALYSIS §11, MEMORY §11)*

### 4.2 User stories + kriteria terima (Ringkas)
| ID | Sebagai… | Saya ingin… | Kriteria terima |
|---|---|---|---|
| US-01 | Pengguna baru | Mencari barang tanpa membuat akun | Beranda dapat dipakai penuh sebagai tamu; auth hanya diminta saat memindai/menyimpan |
| US-02 | Ibu rumah tangga | Melihat harga cabai 30 hari terakhir | Halaman SKU menampilkan grafik 7/30/90/365 hari + median + harga per kg; data <7 hari ditandai |
| US-03 | Pengguna | Memindai struk belanja | Kamera → OCR ≤5 dtk → tabel dapat diedit → simpan; fallback manual tersedia; gagal OCR memberi panduan |
| US-04 | Pengguna | Melaporkan harga tanpa struk | Formulir 3 langkah (SKU, harga, toko/foto opsional) → masuk moderasi |
| US-05 | Pengguna | Mendapat notifikasi saat harga turun | Buat alert dengan ambang harga + area; default digest mingguan; dapat diubah 1 ketuk |
| US-06 | Pengguna | Membagikan perbandingan ke grup WA | Kartu share berisi SKU, harga, toko, timestamp, deep link |
| US-07 | Kontributor | Dipercaya komunitas | Skor reputasi terlihat; kontribusi valid menaikkan tier |
| US-08 | Admin | Menjaga kualitas data | Panel verifikasi: antrean laporan, setujui/tolak dengan alasan, audit spot, blokir penyalahguna |
| US-09 | Pengguna | Menghapus data saya | Pusat privasi: ekspor & hapus data dalam ≤30 hari (UU PDP) |
| US-10 | Pengguna | Memakai aplikasi di HP lambat/data mahal | Halaman awal ≤500 KB, LCP ≤2 dtk pada 4G kelas menengah; mode hemat data |

---

## 5. KEBUTUHAN FUNGSIONAL (P0)

> Setiap kebutuhan memiliki ID (FR-xx), prioritas, dan kriteria terima. Semua teks UI dalam Bahasa Indonesia sederhana (level SD–SMP untuk copy inti; *UX_RESEARCH §6.4*).

### 5.1 FR-01 — Beranda & Pencarian (search-first)
**Deskripsi:** Beranda menempatkan satu kolom pencarian menonjol + daftar "Harga hari ini" (top mover) + modul "Laporkan harga" + penghitung penghematan (bila ada data).
- FR-01.1 Autocomplete menampilkan saran SKU setelah ≥2 karakter, termasuk **sinonim lokal** ("migor"→minyak goreng, "brambang"→bawang merah, "cabe"→cabai).
- FR-01.2 Zero-state menampilkan: tren naik/turun 24 jam, kategori populer, dan CTA lapor harga.
- FR-01.3 Hasil nol menampilkan saran ejaan & SKU terdekat (bukan halaman kosong).
- FR-01.4 Setiap hasil menampilkan sparkline 30 hari (P1) atau harga median + badge kesegaran (P0).
- **Kriteria terima:** first-click correctness ≥60% pada uji first-click (n≥30); pencarian mengembalikan hasil <1 dtk p75 untuk katalog ≤1.000 SKU.

### 5.2 FR-02 — Halaman SKU & Riwayat Harga
**Deskripsi:** Halaman utama per SKU: harga saat ini (rentang + median), grafik riwayat, harga per unit, daftar toko.
- FR-02.1 Grafik garis dengan rentang waktu 7/30/90/365 hari; sumbu berlabel Rupiah; tap untuk nilai; alternatif tabel aksesibel (*UX_RESEARCH §3.6*).
- FR-02.2 **Harga per unit (Rp/kg, Rp/liter, Rp/potong)** dihitung otomatis — fitur anti-shrinkflation (*ANALYSIS §3*).
- FR-02.3 Daftar toko diurutkan harga naik; tiap baris: nama toko, jarak (jika izin lokasi), **badge kesegaran** ("diperbarui 2 hari lalu"), **jumlah observasi**, tipe sumber (struk/komunitas/pemerintah).
- FR-02.4 Bila data <7 hari tidak tersedia: tampilkan state "harga belum tersedia" dengan CTA lapor harga (bukan angka kosong).
- FR-02.5 CTA "Buat peringatan" dan "Laporkan harga" selalu terlihat.
- FR-02.6 Status data: data basi (>14 hari) ditandai jelas secara visual dan teks.
- **Kriteria terima:** setiap harga yang tampil memiliki sumber + timestamp + jumlah observasi (kebijakan kepercayaan §11.2); grafik lulus uji aksesibilitas (alternatif tabel).

### 5.3 FR-03 — Scanner Struk (AI + fallback manual)
**Deskripsi:** Alur pemindaian struk: kamera dalam konteks → tangkap → ekstraksi → konfirmasi → simpan observasi + reward.
- FR-03.1 Izin kamera diminta **saat pengguna menekan "Pindai"** dengan pratinjau manfaat (bukan saat aplikasi pertama dibuka) (*UX_RESEARCH §3.1*).
- FR-03.2 Panduan bingkai: deteksi tepi, indikator cahaya, tombol lampu, dukungan multi-halaman.
- FR-03.3 OCR on-device (ML Kit) sebagai lintasan pertama; fallback cloud (Document AI/LLM vision) saat confidence rendah (*ADDENDUM §5.1*).
- FR-03.4 **Tabel ekstraksi dapat diedit** (item, qty, unit, harga, diskon) sebelum disimpan; setiap baris dapat dihapus/ditambah.
- FR-03.5 **Fallback manual selalu terlihat** ("Isi manual") untuk struk pudar/tulisan tangan.
- FR-03.6 Anti-fraud: hash duplikat, cek EXIF/timestamp, geo-fencing toko, deteksi anomali harga (*ADDENDUM §5.1*).
- FR-03.7 Setelah sukses: tampilkan ringkasan ("X harga tersimpan"), poin kontribusi, dan tawaran bagikan.
- **Kriteria terima:** akurasi ekstraksi baris ≥85% pada struk Indomaret/Alfamart bersih; waktu proses ≤5 dtk p75; tingkat gagal yang ditangani (fallback) 100%; tidak ada observasi tersimpan tanpa konfirmasi pengguna.

### 5.4 FR-04 — Lapor Harga Manual (kontribusi komunitas)
- FR-04.1 Formulir 3 langkah: (1) pilih SKU (search), (2) harga + satuan + toko (pilih dari peta/daftar atau tambah baru), (3) foto struk/rak opsional + kirim.
- FR-04.2 Validasi input: rentang kewajaran harga per SKU (mis. cabai Rp20.000–200.000/kg) dengan peringatan, bukan blokir; konfirmasi unit yang dipilih.
- FR-04.3 Setiap laporan masuk **antrean moderasi** sebelum tampil publik (P0), dengan SLA ≤24 jam.
- FR-04.4 Pengguna melihat status laporan ("menunggu", "disetujui", "ditolak + alasan").
- FR-04.5 Poin kontribusi diberikan saat disetujui; penolakan tidak menghukum pengguna baru (grace 3 laporan pertama).
- **Kriteria terima:** ≥90% laporan yang disetujui bertahan setelah audit spot 7 hari; formulir selesai ≤60 dtk p75.

### 5.5 FR-05 — Peringatan Harga (alert)
- FR-05.1 Buat alert per SKU: ambang harga ("di bawah Rp14.000/kg") + area (kecamatan/kota).
- FR-05.2 Kanal: push (P0) dan WhatsApp (P1); **default digest mingguan**, dapat diubah ke instan per SKU.
- FR-05.3 Batas frekuensi: maksimum 1 push/hari/pengguna (kecuali alert instan yang diminta eksplisit); jam tenang 21.00–07.00.
- FR-05.4 Manajemen: daftar alert, edit, jeda, hapus — satu ketuk; berhenti berlangganan di setiap pesan.
- FR-05.5 **Tanpa urgensi palsu** (tanpa timer fiktif/kelangkaan) (*UX_RESEARCH §3.7*).
- **Kriteria terima:** alert terkirim hanya bila data memenuhi ambang & kesegaran <7 hari; unsubscribe ≤1 ketuk; opt-in ≥30% MAU (target).

### 5.6 FR-06 — Akun & Privasi (UU PDP/PP 33/2026)
- FR-06.1 Auth: **OTP nomor telepon** (WhatsApp/SMS); browsing tamu penuh diizinkan; tidak ada dinding login untuk melihat harga.
- FR-06.2 Pusat privasi: ringkasan data yang dikumpulkan, riwayat consent, ekspor data (JSON), hapus akun (≤30 hari).
- FR-06.3 Izin minimum: kamera (in-context), lokasi (opsional, untuk jarak toko), notifikasi (opsional).
- FR-06.4 Penghapusan gambar struk mentah setelah ekstraksi (default), retensi opt-in untuk perbaikan model.
- FR-06.5 Pemberitahuan privasi versi ringkas (≤2 layar) + versi lengkap.
- **Kriteria terima:** alur consent tercatat dengan timestamp & versi kebijakan; permintaan hapus selesai ≤30 hari; tidak ada PII di analitik.

### 5.7 FR-07 — Berbagi & Loop WhatsApp
- FR-07.1 Kartu share per SKU/toko: judul, harga median + rentang, toko termurah (top-3), timestamp, deep link.
- FR-07.2 Halaman web publik yang dapat dibuka tanpa aplikasi (SEO-friendly, SSR).
- FR-07.3 UTM tracking untuk mengukur K-factor referral.
- **Kriteria terima:** halaman share LCP ≤2,5 dtk; kartu dirender benar di WhatsApp (OG tags).

### 5.8 FR-08 — Moderasi, Verifikasi & Anti-fraud
- FR-08.1 Reputasi kontributor: skor naik untuk laporan disetujui, turun untuk yang ditolak; tier: Pemula → Terpercaya → Ahli.
- FR-08.2 Deteksi duplikat (hash struk, kombinasi toko+waktu+total), geo-fencing (radius toko), anomali harga (z-score per SKU/kota).
- FR-08.3 Audit spot acak 5% laporan berisiko; blokir sementara akun yang melanggar berulang.
- FR-08.4 Log audit lengkap untuk admin (siapa, kapan, perubahan apa).
- **Kriteria terima:** ≤1% data publik berasal dari sumber yang kemudian terbukti tidak valid; semua aksi moderasi tercatat.

### 5.9 FR-09 — Panel Admin Internal
- FR-09.1 Manajemen katalog SKU (tambah/edit/gabung duplikat, kategori, taksonomi v1 300–1.000 SKU).
- FR-09.2 Manajemen toko & identitas (gabung toko duplikat, verifikasi alamat, peta).
- FR-09.3 Antrean moderasi laporan + alat audit spot + dashboard kualitas data (observasi/SKU/minggu, kesegaran).
- FR-09.4 Manajemen pengguna (cari, reset, blokir) dengan jejak audit.
- **Kriteria terima:** admin dapat menyelesaikan antrean harian ≤2 jam kerja; dashboard kualitas data real-time (≤15 menit delay).

---

## 6. ALUR PENGGUNA UTAMA

### 6.1 Alur 1 — Pencarian & Riwayat Harga (tanpa akun)
```
Buka aplikasi (guest) → Beranda (search-first)
→ Ketik "cabe" → Autocomplete menampilkan "Cabai Rawit Merah"
→ Halaman SKU: median Rp105.900/kg, grafik 30 hari, daftar 5 toko terdekat
→ Tap toko → detail (jarak, kesegaran, observasi)
→ [CTA] "Buat peringatan" → login OTP (hanya saat ini)
```
**Kriteria:** seluruh langkah sebelum CTA selesai ≤45 detik (uji RITE); setiap harga menampilkan sumber + usia + jumlah observasi.

### 6.2 Alur 2 — Pemindaian Struk (pengguna login)
```
Tap "Pindai" (tab tengah) → izin kamera (in-context, pratinjau manfaat)
→ Kamera + panduan bingkai → Tangkap otomatis → "Memproses…" (≤5 dtk)
→ Tabel ekstraksi (item, qty, harga) → Edit/hapus/tambah baris
→ [Fallback] "Isi manual" kapan pun
→ Konfirmasi → "12 harga tersimpan • +10 poin" → tawaran bagikan
```
**Kriteria:** tidak ada data tersimpan tanpa konfirmasi; kegagalan OCR selalu memiliki jalur keluar (manual); reward terlihat.

### 6.3 Alur 3 — Lapor Harga Manual
```
Halaman SKU → "Laporkan harga" → Pilih toko (atau tambah baru) → Input harga + satuan
→ Foto struk/rak (opsional) → Kirim → Status "Menunggu moderasi" (≤24 jam)
→ Notifikasi hasil (disetujui/ditolak + alasan)
```

### 6.4 Alur 4 — Alert Harga
```
Halaman SKU → "Buat peringatan" → Pilih ambang ("di bawah Rp14.000/kg") + area
→ Default: digest mingguan → [Opsional] instan per SKU
→ Terima notifikasi → tap → halaman SKU dengan konteks harga saat itu
```

### 6.5 Alur 5 — Onboarding Pengguna Baru
```
Splash → Beranda langsung (tanpa layar login) → Tooltip 1x: "Cari harga atau pindai struk"
→ Setelah interaksi pertama bernilai (scan/lapor/alert) → OTP → selesai
```
**Prinsip:** nilai dulu, akun kemudian (*UX_RESEARCH §3.2*).

---

## 7. ARSITEKTUR INFORMASI & LAYAR

### 7.1 Navigasi utama (mobile, ≤5 tab — *UX_RESEARCH §6.1*)
| Tab | Ikon | Fungsi |
|---|---|---|
| Beranda | 🏠 | Search bar, "Harga hari ini", kategori, CTA lapor |
| Cari | 🔍 | Pencarian penuh + filter (kategori, area, rentang harga) |
| **Pindai** | 📷 (tengah, menonjol) | Scanner struk |
| Notifikasi | 🔔 | Alert & digest |
| Akun | 👤 | Profil, reputasi, alert, pusat privasi |

### 7.2 Peta layar MVP
1. **Beranda** — search-first, top mover, kategori, modul lapor.
2. **Hasil pencarian** — daftar SKU + harga median + badge kesegaran (sparkline P1).
3. **Halaman SKU** — harga, grafik, harga/unit, daftar toko, CTA alert & lapor, share.
4. **Detail toko** — alamat/peta, daftar harga toko tsb, kesegaran.
5. **Scanner** — kamera + panduan → tabel ekstraksi → konfirmasi.
6. **Form lapor** — 3 langkah.
7. **Notifikasi & alert** — daftar, pengaturan frekuensi.
8. **Akun** — profil, reputasi, riwayat kontribusi, pusat privasi, keluar.
9. **Pusat privasi** — ringkasan data, consent, ekspor, hapus.
10. **Admin (web)** — katalog, toko, moderasi, kualitas data, pengguna.

### 7.3 Prinsip IA
- Search-first; kategori divalidasi card sorting (*UX_RESEARCH §2.4*).
- Setiap state penting punya URL & deep link; share card OG untuk WhatsApp.
- Empty/error state selalu didesain (tidak ada layar kosong) (*UX_RESEARCH §6.5*).

---

## 8. KEBUTUHAN NON-FUNGSIONAL

### 8.1 Performa (ditegakkan di CI — *UX_RESEARCH §6.3*)
| Metrik | Anggaran |
|---|---|
| LCP p75 (4G, Android 2–4 GB RAM) | ≤ 2,0 dtk (batas keras 2,5 dtk) |
| INP p75 | ≤ 200 mdtk |
| CLS | ≤ 0,1 |
| TTFB p75 | ≤ 0,8 dtk |
| JS+CSS awal (gzip) | ≤ 170 KB |
| Bobot halaman awal | ≤ 500 KB |
| Font | ≤ 2 keluarga, subset Latin |
| JS pihak ketiga | 0 default (tinjauan wajib per penambahan) |
| PWA | Dapat diinstal; cache offline untuk halaman SKU terakhir dilihat |

### 8.2 Aksesibilitas (gerbang peluncuran)
- **WCAG 2.2 AA**; nol pelanggaran kritis; kontras ≥4,5:1; target ketuk ≥48 dp; font dasar 16 px; `lang="id"`; alternatif tabel untuk grafik; uji TalkBack + VoiceOver; "Mode Lansia" (P1); teks dapat diskalakan 200%.

### 8.3 Keamanan
- HTTPS wajib; OTP rate-limited; enkripsi at-rest untuk PII & gambar struk; akses admin berbasis peran + MFA; log audit; dependency scanning di CI; tidak menyimpan data kartu (tidak relevan).

### 8.4 Privasi & Kepatuhan
- **UU PDP No. 27/2022 + PP No. 33/2026**: consent, notifikasi kebocoran, hak subjek data, DPO, retensi terbatas (*ADDENDUM §6*).
- Registrasi **PSE** Kemkomdigi; PMSE/PPN sesuai aturan pajak yang berlaku.
- Anonimisasi sebelum analitik; larangan monetisasi yang mengungkap struk individual.

### 8.5 Perangkat & Jaringan
- Android 8+ (target pangsa >95%); browser: Chrome 100+, WebView; iOS Safari (PWA) minimal.
- Offline-first untuk fitur baca; antrean unggah struk saat kembali online.
- Mode hemat data (gambar minimal, kompresi).

### 8.6 Ketersediaan & Skalabilitas
- Uptime ≥99,5% bulanan; RPO ≤24 jam; RTO ≤4 jam.
- Target 50.000 MAU tanpa perubahan arsitektur (vertical scaling + cache); pemantauan p95/p99.

### 8.7 Lokalisasi & Konten
- Bahasa Indonesia baku; format Rupiah konsisten (`Rp10.500`); tanggal `12 Des 2026`; unit kg/ons/liter/potong; istilah (HET, HPP, pangan bergejolak) didefinisikan inline.

---

## 9. ARSITEKTUR DATA & MODEL

### 9.1 Entitas inti
| Entitas | Atribut kunci | Catatan |
|---|---|---|
| `users` | id, phone (hash), nama, tier_reputasi, consent_version, created_at | PII dienkripsi; hapus ≤30 hari |
| `skus` | id, nama_baku, merek, varian, ukuran, unit, kategori, sinonim[] | Taksonomi v1: **300–1.000 SKU** (*ADDENDUM §5.2*) |
| `stores` | id, nama, alamat, geo (lat/lng), tipe (warung/pasar/minimarket/supermarket), qris_merchant_id?, status_verifikasi | Graf identitas toko + dedupe |
| `price_observations` | id, sku_id, store_id, harga, satuan, qty, sumber (struk/komunitas/pemerintah), confidence, observed_at, receipt_id?, status (pending/approved/rejected) | Inti aset data |
| `receipts` | id, user_id, image_hash, ocr_raw (json), status_ekstraksi, created_at | Gambar mentah dihapus setelah ekstraksi (default) |
| `alerts` | id, user_id, sku_id, ambang_harga, area, frekuensi, status | — |
| `contributions` | id, user_id, observation_id, poin, status_moderasi, alasan | — |
| `audit_logs` | id, actor, aksi, entitas, before/after, timestamp | Wajib untuk kepatuhan |

### 9.2 Model kualitas data
- **Confidence score** per observasi = f(sumber, kelengkapan, reputasi kontributor, konsistensi harga, kesegaran).
- **Aturan publikasi:** data tampil publik hanya jika status `approved`; observasi >14 hari ditandai basi; median dihitung dari observasi `approved` ≤30 hari.
- **Target kualitas:** ≥3 observasi/SKU/minggu/kota untuk keranjang inti; kesegaran <7 hari untuk ≥80% SKU (*ADDENDUM §5.2*).
- **Normalisasi:** harga per kg/liter/potong dihitung dari qty & unit; konversi ons/kg; deteksi ukuran kemasan (anti-shrinkflation).

### 9.3 Taksonomi & sinonim
- Kategori v1: Beras · Minyak & Gula · Bumbu Dapur · Telur & Daging · Susu & Anak · Lainnya.
- Kamus sinonim lokal wajib: migor, brambang, cabe, gula pasir, telur ras, dll.
- Proses penggabungan SKU duplikat via panel admin (FR-09.1).

---

## 10. USULAN STACK TEKNOLOGI

> **Catatan:** ini usulan, bukan mandat. Kriteria pemilihan: kecepatan rilis, biaya, ketersediaan talenta di Indonesia, dukungan PWA/SEO, dan kepatuhan data.

| Lapisan | Usulan | Alternatif |
|---|---|---|
| Frontend | **Next.js (App Router) + TypeScript + Tailwind CSS**, PWA (service worker, offline cache) | Nuxt, SvelteKit |
| Backend | **Node.js (NestJS) monolit modular** + REST/JSON | Supabase (BaaS), Go |
| Database | **PostgreSQL** (+ PostGIS untuk geo toko) | MySQL |
| Cache & antrean | **Redis** (cache + BullMQ untuk OCR/moderasi) | SQS |
| Penyimpanan objek | **S3-compatible** (gambar struk, enkripsi at-rest) | GCS |
| OCR | **Google ML Kit** (on-device) + **Document AI / LLM vision** (fallback cloud) | AWS Textract |
| Peta & geocoding | **Google Maps Platform** | Mapbox |
| Auth | **OTP telepon** (WhatsApp Business API / SMS provider lokal) | Email magic link |
| Notifikasi | **FCM** (push) + WhatsApp Business API (P1) | — |
| Analitik | **PostHog** (self-host, privasi) atau GA4 + event server-side | Mixpanel |
| Pemantauan | **Sentry** + RUM (web-vitals) + uptime monitor | Datadog |
| CI/CD | **GitHub Actions** + **Lighthouse CI** (anggaran performa) + a11y CI (axe) | — |
| Infrastruktur | Managed Postgres + container (Railway/Fly.io/AWS) + CDN (Cloudflare) | Vercel + Neon |
| Feature flag | **Unleash/Flagsmith** (self-host) | — |

**Prinsip arsitektur:** monolit modular dulu (kecepatan); pemisahan layanan OCR sebagai worker; semua mutasi melalui API tervalidasi; event log append-only untuk observasi (audit & replay).

---

## 11. STANDAR DESAIN & UX

### 11.1 Design system minimum
- **Tipografi:** 16 px dasar; skala 14/16/20/24/32; line-height 1,5; font ≤2 keluarga.
- **Warna:** primer (brand), semantik (sukses/peringatan/error), netral; kontras ≥4,5:1; tanpa makna warna-saja.
- **Komponen wajib:** Search bar, kartu SKU, kartu toko, badge kesegaran, chip filter, tabel ekstraksi, grafik (dengan tabel alternatif), bottom navigation, sheet, toast, dialog konfirmasi, state kosong/error/loading (skeleton).
- **Target ketuk:** ≥48×48 dp; jarak antar-target ≥8 dp.
- **Ikon:** ikon + label teks (bukan ikon-saja untuk aksi utama).

### 11.2 Arsitektur kepercayaan (wajib di setiap tampilan harga)
1. **Sumber** (struk/komunitas/pemerintah) — label teks.
2. **Usia data** ("diperbarui 2 hari lalu") + warna kesegaran.
3. **Jumlah observasi** ("dari 14 laporan").
4. **Peringkat netral** ("diurutkan harga terendah — bukan komisi").
5. **Halaman metodologi** yang dapat diakses dari footer & setiap info harga.
6. **Pusat privasi** (consent, ekspor, hapus) — UU PDP/PP 33/2026.

### 11.3 Kebijakan anti-pola-gelap (larangan keras — *UX_RESEARCH §3.7*)
Tanpa kelangkaan/urgensi/social proof palsu · tanpa preseleksi berbayar · tanpa biaya tersembunyi · tanpa confirmshaming · sponsorship selalu berlabel · berhenti berlangganan 1 ketuk · tanpa iklan menyamar sebagai konten.

### 11.4 Copywriting
- Bahasa Indonesia sederhana; kalimat ≤20 kata untuk petunjuk inti.
- Error = apa yang terjadi + cara memperbaiki (contoh: "Struk tidak terbaca. Coba lagi dengan cahaya lebih terang, atau isi manual.").
- Angka Rupiah konsisten; hindari jargon tanpa definisi; nada netral & membantu (bukan menyalahkan).

### 11.5 Anti-shrinkflation & transparansi harga
- Setiap tampilan harga menyertakan **harga per unit** (Rp/kg) dan ukuran kemasan.
- Riwayat perubahan ukuran kemasan terlihat di halaman SKU (bila terdeteksi).

---

## 12. ANALITIK & INSTRUMENTASI

### 12.1 Taksonomi event (wajib)
| Event | Properti | Dipakai untuk |
|---|---|---|
| `view_home` | source | Aktivasi |
| `search_submit` | query, results_count | Kualitas pencarian |
| `search_zero_result` | query | Kamus sinonim |
| `sku_view` | sku_id, source (search/category/share) | Engagement |
| `store_view` | store_id | Engagement |
| `price_observe` | sku_id, store_id, source | North star |
| `scan_start` | — | Funnel scan |
| `scan_success` | duration_ms, items_extracted, confidence | Kualitas OCR |
| `scan_fail` | reason (blur/low_light/no_text) | Perbaikan alur |
| `manual_entry_open` | from (scan_fail/cta) | Fallback |
| `report_submit` | sku_id, store_id | Kontribusi |
| `alert_create` | sku_id, threshold, area | Retensi |
| `alert_click` | alert_id | Efektivitas |
| `share_click` | sku_id, channel | K-factor |
| `consent_view` / `consent_grant` | version | Kepatuhan |
| `account_delete_request` | — | Kepatuhan |

**Aturan:** tanpa PII di properti; event server-side untuk mutasi kritikal; versi skema event di dokumentasi.

### 12.2 Dashboard & ritme
- **Harian:** scan sukses/gagal, observasi baru, antrean moderasi, error rate.
- **Mingguan:** aktivasi, retensi D7, SKU coverage per kota, kesegaran, opt-in alert.
- **Bulanan:** kohort D30, SUS, NPS (directional), biaya per scan, kualitas data.
- **Kerangka HEART** untuk pelaporan investor (*UX_RESEARCH §1.3*).

### 12.3 Eksperimen (pra-registrasi — *UX_RESEARCH §7.4*)
10 uji A/B prioritas: search vs scan-first; penonjolan Rp/kg; badge kesegaran; kartu top-3; digest vs harian; pengungkapan sponsorship; penghitung penghematan; guest-first; sparkline; kartu share WA. Aturan: α=0,05, power 80%, cek SRM, guardrail (crash-free, p95, uninstall, keluhan).

---

## 13. RENCANA PELUNCURAN & MILESTONE (0–6 BULAN)

### 13.1 Strategi peluncuran
- **Kota pilot:** Jakarta — 2–3 kecamatan padat (mis. Tebet, Kebayoran Baru, Kelapa Gading) untuk kedalaman data sebelum ekspansi.
- **Seed data:** PIHPS/Panel Harga (level pasar) + audit toko manual (2–3 kecamatan) + kontributor awal bergamifikasi (*ANALYSIS §5.3*).
- **Akuisisi awal:** komunitas WhatsApp (grup PKK/arisan), duta kampus, PR "Indeks Harga Sembako" bulanan.
- **Lalu:** Bandung & Surabaya pada bulan 4–5 setelah gerbang kualitas data kota pilot terpenuhi.

### 13.2 Milestone & gerbang (go/no-go)
| Milestone | Minggu | Output | Gerbang |
|---|---|---|---|
| **M0 — Fondasi** | 0–2 | Evaluasi heuristik (3 evaluator) + benchmark kompetitif; keputusan stack; desain sistem v0 | Skor benchmark terdokumentasi |
| **M1 — Desain & Riset** | 2–6 | Prototipe Figma klikabel; 3× RITE (5 pengguna/putaran); card sort + tree test | Task success ≥80%; nol severity-1 |
| **M2 — Build Inti** | 4–14 | Katalog SKU v1 (300–1.000); pencarian; halaman SKU; riwayat; scanner + fallback; akun OTP; admin | Demo end-to-end; LCP CI ≤2,5 dtk |
| **M3 — Data & Moderasi** | 10–16 | Seed PIHPS + audit manual; antrean moderasi; anti-fraud; dashboard kualitas | ≥3 obs/SKU/minggu di 2 kecamatan |
| **M4 — Beta Tertutup** | 16–20 | 500–1.000 pengguna beta (komunitas); instrumentasi penuh; perbaikan | Aktivasi ≥15%; crash-free ≥99,5% |
| **M5 — Peluncuran Publik (Jakarta)** | 20–24 | Rilis publik + PR Indeks Harga Sembako #1; target 10 rb terdaftar | Semua KPI §2.2 ambang gerbang |
| **M6 — Ekspansi** | 24–26 | Bandung & Surabaya (bila gerbang kota pilot lolos) | Data kota pilot stabil 4 minggu |

### 13.3 Rencana konten & PR
- Indeks Harga Sembako bulanan (metodologi terbuka) — mesin SEO, PR, dan lead B2B (*ADDENDUM §7*).
- Artikel edukasi: "Cara membaca harga per kg", "Kenapa cabai naik turun".

---

## 14. RENCANA PENGUJIAN & VALIDASI

### 14.1 Pengujian kualitas
| Jenis | Cakupan | Alat | Kriteria lulus |
|---|---|---|---|
| Unit & integrasi | Domain inti (harga, moderasi, auth) | Vitest/Jest | Coverage ≥70% modul kritis |
| E2E | 5 alur utama (§6) | Playwright | 100% lulus di CI |
| Performa | Setiap PR | Lighthouse CI | Anggaran §8.1 |
| Aksesibilitas | Setiap PR + audit manual | axe + TalkBack/VoiceOver | 0 kritis; ≥95 skor otomatis |
| Keamanan | Pra-rilis | OWASP ZAP, dependency scan, uji izin | 0 high/critical |
| OCR | Korpus struk nyata (≥200 sampel) | Evaluasi akurasi | ≥85% baris benar (struk bersih) |
| Kepatuhan PDP | Pra-rilis | Audit alur consent & data | Sesuai checklist ADDENDUM §6.3 |

### 14.2 Validasi UX (mengikuti UX_RESEARCH §7)
- **Fase 0:** evaluasi heuristik + scorecard kompetitif (M0).
- **Fase 1:** 3× RITE (5 pengguna/putaran) — ibu rumah tangga, mahasiswa, warung; task success ≥80%→≥90%; SEQ ≥5,5.
- **Fase 2:** uji tanpa moderator n≥100/alur (scan & pencarian); SUS ≥75; instrumentasi HEART.
- **Fase 3:** eksperimen A/B sesuai §12.3, dimulai setelah peluncuran publik.

### 14.3 UAT (User Acceptance Testing)
- Panel 20 pengguna nyata (bukan tim) menjalankan 10 tugas inti; lulus jika ≥90% tugas selesai tanpa bantuan dan SUS ≥75.

---

## 15. RISIKO MVP & MITIGASI

| # | Risiko | P×D | Dampak pada MVP | Mitigasi | Pemicu (trigger) |
|---|---|---|---|---|---|
| 1 | **Cold start** — data awal tipis | T×T | Pengguna baru melihat harga sedikit | Seed PIHPS + audit manual 2–3 kecamatan; kontributor awal bergamifikasi | <3 obs/SKU/minggu di kota pilot → tambah insentif |
| 2 | **Akurasi OCR rendah** (struk pudar/tulisan tangan) | S×T | Pengguna frustrasi, kontribusi turun | ML Kit + fallback LLM; fallback manual; korpus ≥200 sampel; evaluasi mingguan | Akurasi <85% → prioritaskan perbaikan model/jalur manual |
| 3 | **Kualitas data crowd** (laporan palsu) | S×S | Kepercayaan rusak | Moderasi + reputasi + geo-fencing + audit spot | Penolakan >10%/minggu → perketat aturan |
| 4 | **Kepatuhan privasi** (UU PDP/PP 33/2026) | S×S | Sanksi, kepercayaan | Privasi-by-design, DPO, consent, anonimisasi, audit | Perubahan regulasi → tinjauan legal |
| 5 | **Monetisasi belum terbukti** | S×T | Runway pendek | Fokus traksi & data untuk B2B; mulai percakapan brand bulan 4 | <2 pilot B2B pada bulan 6 → evaluasi model |
| 6 | **Kompetitor besar meniru** (Snapcart/super-app) | S×T | Akuisisi mahal | Kecepatan eksekusi; moat data kota pilot; komunitas | Rilis fitur serupa → percepat diferensiasi |
| 7 | **Ketergantungan platform** (Play/WhatsApp) | S×S | Distribusi terganggu | PWA + web + bot WA multi-kanal | Perubahan kebijakan → kanal alternatif |
| 8 | **Beban operasional moderasi** | S×S | Biaya naik | Otomatisasi + alat admin efisien; SLA | Antrean >24 jam → tambah otomatisasi |

*(Sumber: UX_RESEARCH §9, ADDENDUM §9, MEMORY §12)*

---

## 16. TIM & ESTIMASI BIAYA (6 BULAN) **[EST]**

### 16.1 Tim minimum (10–12 orang)
| Peran | FTE | Fokus |
|---|---|---|
| Product Manager | 1 | Visi, prioritas, gerbang |
| Tech Lead / Backend | 1 | Arsitektur, API, moderasi |
| Full-stack Engineer | 2 | Fitur inti |
| Frontend/PWA Engineer | 1 | UX performa, aksesibilitas |
| Mobile/OCR Engineer | 1 | Scanner, ML Kit, worker |
| Product Designer | 1 | Design system, prototipe, riset |
| UX Researcher (paruh waktu) | 0,5 | RITE, uji, analitik |
| Data/ML Engineer | 1 | SKU normalisasi, kualitas data |
| QA Engineer | 1 | Otomatisasi, UAT |
| BD/Community & Ops | 1 | Mitra, komunitas, moderasi |

### 16.2 Anggaran indikatif
| Pos | Rentang 6 bulan |
|---|---|
| Gaji tim (10–12 orang, pasar Indonesia) | $180.000–320.000 |
| Infrastruktur (cloud, OCR, peta, WA API) | $8.000–20.000 |
| Riset & desain (alat, insentif partisipan) | $5.000–15.000 |
| Pemasaran awal (komunitas, PR, konten) | $20.000–50.000 |
| Legal & kepatuhan (PDP, PSE, merek) | $5.000–15.000 |
| **Total** | **~$220.000–420.000** |

*(Benchmark: seed $1,5–3 jt untuk runway 18 bulan; ADDENDUM §4.2. Angka di atas adalah fase MVP 6 bulan.)*

---

## 17. DEFINISI SELESAI (LAUNCH CHECKLIST)

### 17.1 Fungsional
- [ ] Semua FR P0 (§5) terimplementasi & lulus kriteria terima.
- [ ] 5 alur utama (§6) lulus E2E di perangkat nyata (Android kelas menengah + iPhone).
- [ ] Panel admin dapat menyelesaikan antrean moderasi harian ≤2 jam.

### 17.2 Kualitas & Performa
- [ ] Lighthouse CI: LCP ≤2,5 dtk, INP ≤200 mdtk, CLS ≤0,1, skor a11y ≥95, 0 kritis.
- [ ] RUM p75 memenuhi anggaran §8.1 selama 2 minggu uji beban.
- [ ] Akurasi OCR ≥85% pada korpus uji; fallback manual 100% berfungsi.
- [ ] Coverage unit ≥70% modul kritis; 0 high/critical security findings.

### 17.3 Kepatuhan
- [ ] Alur consent & pusat privasi sesuai UU PDP/PP 33/2026 (checklist ADDENDUM §6.3).
- [ ] Registrasi PSE selesai; kebijakan privasi & ToS terbit; DPO ditunjuk.
- [ ] Pemberitahuan privasi versi ringkas & lengkap tayang.

### 17.4 Data & Operasional
- [ ] Katalog SKU v1 (≥300 SKU) + toko pilot terverifikasi.
- [ ] ≥3 observasi/SKU/minggu di 2 kecamatan pilot selama 2 minggu berturut-turut.
- [ ] Dashboard kualitas data & runbook moderasi aktif; on-call ditetapkan.

### 17.5 Validasi
- [ ] UAT 20 pengguna: ≥90% tugas lulus, SUS ≥75.
- [ ] Semua KPI ambang gerbang §2.2 terpenuhi di beta.

---

## 18. PERTANYAAN TERBUKA (perlu divalidasi di MVP)

1. Berapa **frekuensi pemindaian berkelanjutan** (bukan hanya minggu pertama)? → Diukur via kohort D30/D60.
2. **Ambang harga alert** seperti apa yang paling sering dipakai? → Analisis `alert_create`.
3. Apakah **poin/reputasi** cukup memotivasi kontribusi, atau butuh insentif finansial kecil? → Eksperimen.
4. **Kanal auth** mana yang paling lancar: OTP WhatsApp vs SMS? → Uji A/B.
5. Apakah **harga per unit** dipahami dan dipakai untuk keputusan? → Uji kegunaan.
6. Berapa **biaya moderasi per 1.000 laporan** dalam praktik? → Instrumen admin.
7. Apakah pengguna bersedia **membagikan lokasi** untuk jarak toko? → Analisis consent.

---

## 19. LAMPIRAN

### 19.1 Glosarium
| Istilah | Definisi |
|---|---|
| **Sembako** | Sembilan bahan pokok; dalam produk ini diperluas mencakup bawang, cabai, tepung, kedelai |
| **HET** | Harga Eceran Tertinggi (ditetapkan pemerintah) |
| **HPP** | Harga Pokok Penjualan / Harga Pembelian Pemerintah (konteks GKP beras) |
| **PIHPS** | Pusat Informasi Harga Pangan Strategis (Bank Indonesia) |
| **SP2KP** | Sistem Pemantauan Pasar dan Kebutuhan Pokok (Kemendag) |
| **GKP** | Gabah Kering Panen |
| **HBKN** | Hari Besar Keagamaan Nasional |
| **SUS** | System Usability Scale (0–100; rata-rata industri 68) |
| **PWA** | Progressive Web App |
| **UU PDP/PP 33/2026** | UU Perlindungan Data Pribadi No. 27/2022 + peraturan pelaksana PP No. 33/2026 |

### 19.2 Rujukan dokumen riset
- `ANALYSIS.md` — analisis laporan riset asli & verifikasi eksternal.
- `ADDENDUM.md` — riset lanjutan (kompetitor, finansial, teknis, hukum).
- `UX_RESEARCH.md` — metodologi & standar UX (blueprint §6, validasi §7).
- `MEMORY.md` — kartu memori 17 bagian.
- `facts.json` — data terstruktur.
- `source_original.pdf` — laporan riset asli.

> **Akhir dokumen** — Versi 1.0, 12 Des 2026.






