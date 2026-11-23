# Workspace Proyek: Aufa Nur Falah
> Mata Kuliah: Bisnis Digital (2024) — Kelompok 3

## 👤 Informasi Mahasiswa
- **Nama:** Aufa Nur Falah
- **NIM:** 12010224130027
- **Kategori Bidang:** Sosialisasi, Acara, & Komunitas
- **Winning Product:** **BagiRata (FairSplit AI)** — *Zero-Friction AI Receipt Scanner & Collaborative Split-Bill Web App*
- **Dokumen Riset Terkait:**
  - 10 Ide Awal (Tahap 1): [research/phase-1-50-ide/ide-41-50-aufa.txt](../../research/phase-1-50-ide/ide-41-50-aufa.txt)
  - Seleksi Ide (Tahap 2): [research/phase-2-seleksi/seleksi-aufa.md](../../research/phase-2-seleksi/seleksi-aufa.md)
  - Analisis Kompetitor Lengkap (Tahap 3): [research/phase-3-competitor-analysis/kompetitor-produk-aufa.md](../../research/phase-3-competitor-analysis/kompetitor-produk-aufa.md)

---

## 🏆 Penentuan 1 Winning SaaS: BagiRata (FairSplit AI)

Dari 10 ide yang dieksplorasi di kategori komunitas dan sosialisasi, **BagiRata** terpilih sebagai *winning application* dengan alasan:
1. **Masalah Nyata & Frekuensi Tinggi:** Terjadi berulang kali setiap minggu pada mahasiswa dan anak muda ketika nongkrong, makan bersama, atau acara kelompok.
2. **Viral Loop Alami (CAC Rendah):** 1 orang yang menalangi tagihan membagikan link ke 5–10 orang teman di meja; semua teman langsung menjadi pengguna tanpa friksi download/registrasi.
3. **Momen Disrupsi Pasar:** Petahana terbesar (*Splitwise*) menuai kritik tajam pengguna akibat pembatasan 3 transaksi/hari di versi gratis, iklan masif, dan keharusan mengunduh aplikasi bagi seluruh anggota.

---

## 🔍 Ringkasan Riset Kompetitor & Celah Pasar (*The Gaps*)

Berikut ringkasan kelemahan kompetitor utama dan celah pasar yang diambil oleh **BagiRata**:

| Nama Kompetitor | Kategori | Kelemahan Utama / Pain Point Pengguna | Celah Pasar yang Diambil BagiRata |
|---|---|---|---|
| **Splitwise** | Global Incumbent | Batasan ekstrem versi gratis (maks 3 expense/hari), paywall mahal untuk scan struk, wajib install app & wajib bikin akun bagi seluruh anggota. | **100% Web-based tanpa install & tanpa wajib login akun untuk anggota.** AI scan struk dapat diakses dengan mudah dan terjangkau. |
| **BCA & GoPay Split Bill** | In-App Fintech | *Walled-garden* (hanya bisa sesama nasabah BCA atau sesama GoPay), input menu manual satu per satu tanpa scan struk, tidak bisa split item porsi bersama. | **Agnostik platform:** Bisa dibagikan ke pengguna bank/e-wallet mana pun, scan struk otomatis, dan terintegrasi QRIS universal. |
| **Line SplitBill** | Chat App Legacy | Terikat pada aplikasi LINE yang tren penggunaannya di kalangan anak muda Indonesia sudah menurun drastis; OCR sering gagal di struk thermal pudar. | Berjalan di web modern dan rekap penagihan langsung terkoneksi ke **WhatsApp** dengan pesan sopan 1-klik. |
| **Tab / Plates (US Apps)** | Receipt Scanner Global | Dibuat untuk budaya restoran AS (model *tips* persen), gagal mengenali formula pajak restoran Indonesia (**PB1 10%** + **Service Charge 5–7.5%**). | **Lokalisasi penuh:** Perhitungan presisi PB1, service charge, diskon voucher, dan pembulatan nominal Rupiah. |
| **Kalkulator & Excel Manual** | Konvensional | Memakan waktu lama (10–15 menit), rawan salah hitung, dan membebani satu orang penanggung jawab sendirian. | Memangkas proses hitung menjadi **di bawah 30 detik** dengan *snap & interactive tap claim*. |

---

## 🚀 Fitur Utama (*Core Features*) BagiRata

1. 📸 **AI OCR Receipt Scanner:** Foto struk kasir, AI secara otomatis mengekstrak daftar menu, harga satuan, diskon, *service charge*, dan pajak PB1.
2. 🔗 **Interactive Web Claim Link:** Cukup buat room dan bagikan link/QR ke grup WA. Teman cukup tap menu yang dimakannya (mendukung bagi item porsi bersama seperti pizza/platter).
3. 💳 **Smart Multi-Payment & QRIS:** Menampilkan nominal tagihan presisi per orang lengkap dengan nomor rekening penanggung tagihan atau tombol scan QRIS.
4. 💬 **WhatsApp 1-Click Reminder:** Menghasilkan pesan rekapitulasi ramah dan detail per orang yang siap dikirim ke WhatsApp tanpa rasa canggung/sungkan.

---

## 📂 Struktur Isi Folder `projects/aufa/`

```text
projects/aufa/
├── README.md               # Dokumentasi workspace, winning SaaS, dan riset kompetitor
├── AGENTS.md               # Aturan isolasi pengerjaan AI harness agent
├── index.html              # Dashboard interaktif web (Tabel Penilaian, Riset Pasar, Demo Split Bill)
├── Laporan_Seleksi_MVP_BagiRata_Aufa.pdf  # Dokumen laporan resmi PDF siap cetak / presentasi
└── (prototipe aplikasi)    # Pengembangan lanjutan prototipe web BagiRata
```

---

## 📄 Berkas Laporan Resmi & Interaktif

1. 📑 **Laporan PDF Siap Cetak/Kumpul**: [Laporan_Seleksi_MVP_BagiRata_Aufa.pdf](file:///D:/CODING/KelompokTigaAI/projects/aufa/Laporan_Seleksi_MVP_BagiRata_Aufa.pdf)
2. 🌐 **Dashboard Interaktif Web & Simulator**: [index.html](file:///D:/CODING/KelompokTigaAI/projects/aufa/index.html) (Buka langsung di browser Chrome/Edge untuk melihat simulasi bagi tagihan dan generator pesan WhatsApp).

---

## 🛠️ Panduan Menjalankan & Memulai
*(Akan dilengkapi dengan tautan demo interaktif prototipe web BagiRata)*
