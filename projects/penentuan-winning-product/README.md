Setelah semua orang bikin prototype produknya, dibuat analisisnya disini untuk nentuin mana yang akan menjadi winning product. Nanti project pembuatan winning product juga disini

# Penilaian & Penentuan Winning Product — Kelompok Tiga AI

Dokumen ini berisi hasil evaluasi menyeluruh terhadap lima kandidat produk pada direktori `projects/` (`aufa`, `iqbal`, `malvin`, `royhan`, dan `tama`), dengan mempertimbangkan konsep produk, kecocokan pasar (*product-market fit*), potensi monetisasi, diferensiasi, serta **ketersediaan dan kematangan prototipe website**.

---

## 1. Ringkasan Ketersediaan Prototipe Website

| Folder / Anggota | Nama Produk | Status Prototipe Website | Detail Teknis & Artefak |
| :--- | :--- | :--- | :--- |
| **`iqbal/`** | **RapiKan (RAPiKAN)** | **Sangat Lengkap (Multi-halaman + Aset + APK)** | Memiliki aplikasi web interaktif `rapikan-folderly-style.html` (470 baris, 6 modul `localStorage`), landing page komersial `LP & Backend/index-landing-rapikan.html` (1.056 baris), dashboard admin `admin_backend.html` & `admin_backend_real.html`, 11 aset logo, `RapiKan-debug.apk`, serta PWA di root repo. *(Catatan: endpoint `localhost:3000` di landing/admin belum disertai kode server backend di repo.)* |
| **`malvin/`** | **Fokus (Perencana Tugas)** | **Matang & Terstruktur (Modular MVP)** | Berisi web app mobile-first di `prototype/` (`index.html`, `style.css`, `app.js` 992 baris, `planner.js` 394 baris) beserta `preview-today.png` & `preview-calendar.png`. Mendukung voice input (Web Speech API / MediaRecorder), auto-scheduler mundur dari deadline dengan buffer 20%, tampilan Hari Ini (maks. 3 fokus), Kalender, Pengaturan, dan `localStorage`. |
| **`aufa/`** | **BagiRata (FairSplit AI)** | **Fungsional (Single-File MVP)** | Berisi `bagirata.html` (558 baris) yang interaktif dengan `localStorage`, mendukung split rata & per-item, kalkulasi PB1 10% + service charge + diskon + pembulatan Rupiah, OCR struk *client-side* via `tesseract.js@5.1.1` (Bahasa Indonesia), dan ringkasan WhatsApp. *(Belum ada backend/room sync multi-user real-time.)* |
| **`royhan/`** | **Micro-Journaling ala Daylio** | **Tidak Ada (0%)** | Folder `projects/royhan/` hanya berisi `AGENTS.md` dan `README.md` placeholder. Riset fase 1–3 ada di `research/`, tetapi belum ada implementasi website. |
| **`tama/`** | **Manajemen Rumah Tangga & Kos** | **Tidak Ada (0%)** | Folder `projects/tama/` hanya berisi `AGENTS.md` dan `README.md` placeholder. Riset fase 1–3 ada di `research/`, tetapi belum ada implementasi website. |

---

## 2. Matriks Penilaian & Pembobotan

Penilaian menggunakan skala **1–5** dengan lima kriteria utama:
1. **Ketersediaan & Kematangan Prototipe Website (25%)**
2. **Product-Market Fit & Urgensi Masalah (25%)**
3. **Potensi Monetisasi & Model Bisnis (20%)**
4. **Diferensiasi & Keunggulan Kompetitif (15%)**
5. **Kesiapan Eksekusi Lanjutan Tim (15%)**

| Kriteria (Bobot) | `iqbal` (RapiKan) | `malvin` (Fokus) | `aufa` (BagiRata) | `tama` (Kos/Sembako) | `royhan` (Journaling) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Prototipe Website (25%)** | 5.0 | 4.5 | 4.0 | 0.0 | 0.0 |
| **Product-Market Fit (25%)** | 4.0 | 4.0 | 4.5 | 4.0 | 3.5 |
| **Potensi Monetisasi (20%)** | 4.5 | 3.5 | 3.5 | 3.5 | 3.0 |
| **Diferensiasi (15%)** | 4.0 | 4.5 | 4.5 | 3.5 | 3.0 |
| **Kesiapan Eksekusi (15%)** | 4.5 | 4.5 | 4.0 | 1.0 | 1.0 |
| **Skor Total (Maks. 5.00)** | **4.43** | **4.18** | **4.10** | **2.38** | **2.08** |
| **Persentase** | **88.5%** | **83.5%** | **82.0%** | **47.5%** | **41.5%** |

---

## 3. Analisis Singkat Tiap Kandidat

### 1. `iqbal/` — RapiKan (**Skor: 4.43 / 5.00 — Peringkat #1**)
- **Keunggulan:** Ekosistem paling siap untuk dijadikan produk nyata. Sudah memiliki prototipe aplikasi (`rapikan-folderly-style.html`), landing page komersial, dashboard admin, identitas visual/logo lengkap, hingga APK Android. Strategi monetisasi paling jelas (jual putus Rp25.000/APK, opsi freemium, serta potensi B2B2C bengkel/asuransi).
- **Risiko / Catatan:** Cakupan fitur (6–10 modul administrasi) berisiko terasa terlalu luas di awal; perlu mengunci *beachhead feature* (misalnya pengingat STNK & dokumen penting) serta melengkapi backend server yang saat ini masih diarahkan ke `localhost:3000`.

### 2. `malvin/` — Fokus (**Skor: 4.18 / 5.00 — Peringkat #2**)
- **Keunggulan:** Kode paling bersih dan modular (`app.js` & `planner.js`), punya fitur pembeda yang kuat (input suara <20 detik, aturan maksimal 3 tugas harian agar tidak *overwhelmed*, dan *auto-scheduler* gratis ala Motion/Reclaim).
- **Risiko / Catatan:** Pasar *task planner* sangat padat (Notion, TickTick, Google Calendar) dan target utama mahasiswa memiliki *willingness to pay* yang rendah.

### 3. `aufa/` — BagiRata (**Skor: 4.10 / 5.00 — Peringkat #3**)
- **Keunggulan:** Masalah sangat nyata dan berulang (*frequent pain point*), *zero-friction* (tanpa login/install), punya OCR struk lokal (`tesseract.js`) serta perhitungan PB1 10% + *service charge* khas restoran Indonesia. Potensi *viral loop* organik sangat tinggi setiap kali link/ringkasan patungan dibagikan.
- **Risiko / Catatan:** Monetisasi langsung ke pengguna patungan cukup sulit di Indonesia, dan saat ini belum memiliki sinkronisasi *room* multi-user secara *real-time*.

### 4. `tama/` — Manajemen Rumah Tangga & Kos (**Skor: 2.38 / 5.00 — Peringkat #4**)
- **Keunggulan:** Konsep penghematan belanja, pelacak kedaluwarsa, dan buku harga sembako komunitas memiliki celah pasar yang menarik.
- **Kekurangan Fatal:** Belum ada prototipe website sama sekali di `projects/tama/`, serta butuh usaha input data harian yang tinggi dari pengguna.

### 5. `royhan/` — Micro-Journaling ala Daylio (**Skor: 2.08 / 5.00 — Peringkat #5**)
- **Keunggulan:** Riset fase 1–3 sudah rapi dan menargetkan masalah *overthinking* malam hari dengan alur <60 detik.
- **Kekurangan Fatal:** Belum ada prototipe website di `projects/royhan/`, dan aplikasi *journaling* umumnya menghadapi tantangan retensi jangka panjang serta monetisasi.

---

## 4. Keputusan Akhir: Winning Product

> **WINNING PRODUCT TERPILIH: `RapiKan` (Folder `iqbal/`)**

### Alasan Penetapan
1. **Kesiapan Prototipe Tertinggi:** Satu-satunya kandidat yang tidak hanya memiliki prototipe aplikasi web interaktif, tetapi juga *landing page* penjualan, *admin panel*, aset branding lengkap, dan build APK/PWA. Tim dapat langsung melangkah ke tahap penyempurnaan produk tanpa membangun fondasi dari nol.
2. **Jalur Monetisasi Paling Realistis:** Sudah memiliki proposisi harga yang jelas (Rp25.000/akses atau freemium) dan segmen awal (*beachhead*) pemilik kendaraan/STNK yang memiliki urgensi biaya denda nyata.
3. **Skalabilitas Tim:** Arsitektur frontend, branding, dan alur penjualan sudah terbentuk sehingga pembagian tugas tim (backend, penyempurnaan UI/UX, pemasaran, dan QA) bisa langsung berjalan efektif.

### Rekomendasi Tindak Lanjut
1. **Fokuskan Fitur Inti (MVP Terkurasi):** Prioritaskan 2–3 modul dengan urgensi tertinggi (mis. Pengingat Tenggat/STNK, Loker Dokumen, dan Buku Servis/Langganan) agar pengalaman pengguna tetap sederhana ("maksimal 3 ketukan").
2. **Lengkapi Backend & Autentikasi:** Implementasikan backend nyata (mis. Supabase/Node.js) untuk menggantikan panggilan `localhost:3000` pada `index-landing-rapikan.html` dan `admin_backend_real.html`.
3. **Adopsi Keunggulan Runner-Up (Opsional):** Pertimbangkan pola kode modular dari `malvin/` (`Fokus`) untuk menjaga kualitas codebase serta prinsip *zero-friction onboarding* dari `aufa/` (`BagiRata`).
