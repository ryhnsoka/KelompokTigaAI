# Analisis Kompetitor — Aplikasi Kalender Mahasiswa

**Produk:** Kalender mobile untuk mahasiswa — pemisahan event/task, quick add suara, penjadwalan blok kerja, dan tampilan "Hari ini: 3 hal"
**Disusun oleh:** Malvin Manuel Wibowo (12010224120008)
**Fokus:** Manajemen Kehidupan Kampus & Pelajar

> Catatan: harga, fitur, dan posisi pasar kompetitor berubah cepat. Semua angka di dokumen ini adalah perkiraan saat penyusunan dan perlu diverifikasi ulang sebelum dipakai dalam proposal atau presentasi.

---

## 1. Ringkasan Eksekutif

Produk ini bersaing di ruang yang **sudah sangat ramai**, tetapi tidak pada sumbu yang sama. Kompetitor terberat bukan aplikasi mahasiswa, melainkan **kalender bawaan HP yang gratis dan sudah terpasang** — terutama Google Calendar. Aplikasi tugas populer seperti TickTick dan Todoist kuat, tetapi tetap menuntut pengguna mengatur sendiri kapan mengerjakan sesuatu. Penjadwal otomatis seperti Motion dan Reclaim.ai memiliki "otak" yang kita incar, tetapi mahal dan berorientasi pekerja kantoran. Aplikasi khusus mahasiswa seperti MyStudyLife paling dekat secara konsep, namun tidak berevolusi dan tidak mengambil keputusan untuk pengguna.

**Celah yang kita ambil:** belum ada satu aplikasi pun yang menggabungkan *(a)* konteks mahasiswa, *(b)* pemisahan konseptual event dan task, *(c)* penangkapan tugas lewat suara tanpa biaya AI, dan *(d)* keputusan harian "kerjakan apa sekarang" — dalam satu aplikasi yang sederhana dan gratis.

**Posisi yang dituju:** **otomatis namun sederhana** — bukan kalender yang lebih lengkap, melainkan asisten yang memutuskan.

---

## 2. Definisi Produk Pembanding

Empat klaim nilai yang menjadi dasar perbandingan:

1. **Event dan task diperlakukan berbeda** — event mengisi waktu, task memakan waktu.
2. **Sistem menyusun blok kerja sendiri** berdasarkan deadline, estimasi durasi, dan waktu kosong.
3. **Tampilan "Hari ini: 3 hal"** — keputusan, bukan daftar panjang.
4. **Quick add suara berbiaya nol** — mic → transkrip OS → chip deadline → simpan.

---

## 3. Peta Kompetitor

| Kategori | Contoh | Karakter ancaman |
|---|---|---|
| Kalender & tugas bawaan ekosistem | Google Calendar + Tasks, Apple Calendar + Reminders, Outlook | **Paling berbahaya** — gratis, sudah terpasang, tersinkron otomatis |
| Aplikasi tugas populer | TickTick, Todoist, Microsoft To Do, Notion | Fitur lengkap, harga murah, basis pengguna besar |
| Aplikasi khusus mahasiswa | MyStudyLife, iStudiez Pro, Structured | Paling dekat secara konsep, tetapi jarang berinovasi |
| Penjadwal otomatis | Motion, Reclaim.ai, Sunsama, Akiflow, SkedPal, FlowSavvy | Memiliki mesin penjadwalan yang kita incar, tetapi mahal dan untuk profesional |

---

## 4. Profil Kompetitor Utama

### 4.1 Kalender dan tugas bawaan ekosistem

| Kompetitor | Kekuatan | Kelemahan untuk mahasiswa | Tingkat ancaman |
|---|---|---|---|
| **Google Calendar + Tasks** | Gratis, default di Android, sinkron sempurna, kolaborasi, sudah dipakai lingkup kampus | Event dan task tercampur; tidak ada estimasi durasi; tidak menyusun blok kerja; keputusan harian tetap manual | **Sangat tinggi** |
| **Apple Calendar + Reminders** | Terintegrasi rapi di iOS, gratis, andal | Terkunci ekosistem Apple; tidak ada penjadwalan kerja otomatis | Tinggi (pengguna iPhone) |
| **Microsoft Outlook Calendar** | Kuat di institusi yang memakai Microsoft 365 | Berat, dirancang untuk kerja/korporat, bukan ritme mahasiswa | Sedang |

### 4.2 Aplikasi tugas populer

| Kompetitor | Kekuatan | Kelemahan | Tingkat ancaman |
|---|---|---|---|
| **TickTick** | All-in-one: tugas, kalender, Pomodoro, kebiasaan, widget; harga terjangkau | Tetap manual — pengguna menentukan sendiri kapan mengerjakan; kurva belajar sedang; bukan konteks mahasiswa | **Tinggi** |
| **Todoist** | Cepat, andal, input bahasa alami, banyak integrasi | Berpusat pada daftar tugas, bukan kalender kerja; penjadwalan terbatas | Sedang |
| **Notion (Calendar + database)** | Fleksibel, populer di kalangan mahasiswa produktif | Menuntut disiplin menyusun sistem sendiri; tidak otomatis; berat untuk pencatatan cepat | Sedang |
| **Microsoft To Do** | Gratis, sederhana, terintegrasi Office | Tidak ada penjadwalan; fitur minim | Rendah–sedang |

### 4.3 Aplikasi khusus mahasiswa

| Kompetitor | Kekuatan | Kelemahan | Tingkat ancaman |
|---|---|---|---|
| **MyStudyLife** | Jadwal kuliah berulang, tugas, ujian; gratis; dirancang untuk kampus | Tampilan usang; tidak ada penjadwalan kerja otomatis; pengembangan lambat | **Sedang–tinggi** (paling dekat secara konsep) |
| **iStudiez Pro** | Manajemen jadwal kuliah dan nilai; beli sekali | Berbasis iOS, UI lama, tidak ada keputusan harian | Rendah–sedang |
| **Structured** | Timeline harian visual yang sangat baik | Fokus pada tampilan jadwal, bukan prioritas; bukan khusus mahasiswa | Sedang (acuan UX) |

### 4.4 Penjadwal otomatis

| Kompetitor | Kekuatan | Kelemahan | Tingkat ancaman |
|---|---|---|---|
| **Motion** | Penjadwalan ulang otomatis, sangat canggih | Mahal, untuk profesional, kompleks | Sedang (benchmark fitur) |
| **Reclaim.ai** | Auto-schedule berbasis prioritas dan kebiasaan | Berorientasi tim kerja, harga per pengguna | Sedang |
| **Sunsama** | Ritual perencanaan harian yang kuat | Mahal, menuntut komitmen tinggi, manual-heavy | Rendah–sedang |
| **Akiflow / SkedPal / FlowSavvy** | Time-blocking dan auto-scheduling | Kompleks dan berbayar, untuk power user | Rendah |

---

## 5. Matriks Fitur

| Fitur | **Produk kita** | Google Cal + Tasks | TickTick | MyStudyLife | Motion / Sunsama |
|---|---|---|---|---|---|
| Event dan task dipisah secara konsep | Ya | Sebagian (dua aplikasi) | Sebagian | Ya | Sebagian |
| Jadwal kuliah berulang | Ya | Ya | Ya | Ya | Ya |
| Quick add suara gratis | Ya | Sebagian (via asisten) | Sebagian | Tidak | Sebagian |
| Estimasi durasi per tugas | Ya | Tidak | Sebagian | Tidak | Ya |
| Penjadwalan blok kerja otomatis | Ya (sederhana) | Tidak | Tidak | Tidak | Ya (mahal) |
| Tampilan "Hari ini: 3 hal" | Ya | Tidak | Tidak | Tidak | Sebagian (kompleks) |
| Offline / data lokal | Ya | Sebagian | Ya | Sebagian | Tidak |
| Bahasa Indonesia | Ya | Ya | Ya | Ya | Tidak |
| Fokus mahasiswa | Ya | Sebagian | Tidak | Ya | Tidak |
| Harga | Gratis (MVP) | Gratis | Murah | Gratis | Mahal |

**Temuan kunci:** setiap kompetitor memenuhi sebagian kebutuhan, tidak ada yang memenuhi keempatnya sekaligus. Namun perlu disadari: **keunggulan ini mudah ditiru**. Pertahanan utama bukan teknologi, melainkan kecepatan eksekusi dan kedalaman pemahaman ritme kampus.

---

## 6. Peta Posisi Kompetitif

```
                    OTOMATIS (memutuskan)
                             ▲
                             │
          Motion ●           │           ● Produk kita
          Reclaim ●          │
                             │
   ──────────────────────────┼──────────────────────────▶
   RUMIT (power user)        │        SEDERHANA (mahasiswa)
                             │
          Notion ●           │           ● Google Calendar
          TickTick ●         │           ● MyStudyLife
                             │
                             ▼
                     MANUAL (menampilkan)
```

Ruang yang dituju: **kanan-atas — otomatis tetapi sederhana**. Ini ruang paling kosong, sekaligus paling rawan diduduki pemain besar jika ide ini terbukti diminati.

---

## 7. Analisis SWOT

| Strengths | Weaknesses |
|---|---|
| Fokus sempit dan jelas (mahasiswa) | Merek belum dikenal |
| Alur input tercepat di kelasnya | Fitur masih sedikit dibanding kompetitor |
| Biaya operasional nol untuk voice (STT bawaan OS) | Bergantung pada kualitas speech API perangkat |
| Offline dan data lokal (privasi) | Belum ada sinkronisasi di MVP |
| Keputusan harian yang jelas | Sulit mengalahkan "sudah terpasang di HP" |

| Opportunities | Threats |
|---|---|
| Google Calendar dan TickTick tidak mengambil keputusan untuk pengguna | Google dapat menambah fitur serupa kapan saja |
| Motion dan Sunsama terlalu mahal untuk mahasiswa | TickTick berpotensi meniru alur serupa |
| Mahasiswa Indonesia sangat aktif di WhatsApp — peluang penangkapan tugas dari chat | Pengguna enggan pindah dari kalender yang sudah berisi jadwal |
| Kampus sebagai kanal distribusi dan monetisasi | Monetisasi ke mahasiswa sangat sulit |

---

## 8. Strategi Bersaing

### 8.1 Yang harus dilakukan

1. **Berposisi sebagai "asisten keputusan", bukan kalender.** Kalender adalah wadah; nilai jualnya adalah keputusan.
2. **Menangkan kecepatan input.** Target: dari membuka aplikasi hingga tugas tersimpan di bawah 15 detik.
3. **Kedalaman konteks kampus.** Jadwal kuliah berulang, minggu ujian, tugas kelompok, istilah lokal.
4. **Impor, bukan migrasi.** Integrasi Google Calendar (fase lanjut) menurunkan hambatan pindah.
5. **Distribusi lewat kampus.** Rekomendasi satu ketua kelas atau prodi lebih efektif daripada iklan.

### 8.2 Yang harus dihindari

- Menambah fitur kalender umum (undangan, kolaborasi, zona waktu) — itu medan Google.
- Meniru Motion secara penuh — kompleksitas akan membunuh proyek kecil.
- Menjanjikan "AI" sebelum terbukti pengguna membutuhkannya.

---

## 9. Perbandingan Harga dan Model Bisnis

| Layanan | Perkiraan harga | Model |
|---|---|---|
| Google Calendar, MyStudyLife | Gratis | Ekosistem / iklan tidak langsung |
| TickTick | Puluhan ribu rupiah per bulan (tahunan lebih murah) | Freemium |
| Todoist | Sekitar $4–5/bulan | Freemium |
| Motion, Sunsama | Puluhan dolar/bulan | Langganan profesional |
| **Produk kita (usulan)** | Gratis → Rp19.000/bulan atau Rp99.000/tahun; lisensi kampus Rp5.000–10.000/mahasiswa/tahun | Freemium + B2B kampus |

**Implikasi:** kita tidak dapat bersaing pada kelengkapan fitur. Kita bersaing pada **harga untuk nilai yang spesifik** — selama nilai "keputusan harian" terbukti dalam pemakaian nyata.

---

## 10. Kesimpulan

Kompetitor terberat adalah **kalender bawaan yang gratis dan sudah terpasang**, bukan aplikasi mahasiswa lain. Karena itu produk ini tidak boleh diposisikan sebagai "kalender yang lebih baik", melainkan **"asisten yang memutuskan apa yang dikerjakan hari ini"**, dengan quick add suara sebagai pintu masuk dan "Hari ini: 3 hal" sebagai bukti nilai.

Celah kompetitifnya nyata, tetapi rendah pertahanan. Keunggulan harus dibangun dari pemahaman ritme kampus dan kecepatan eksekusi — bukan dari jumlah fitur.

---

**Langkah berikutnya:** validasi wawancara (minimal 10 mahasiswa), lalu finalisasi spesifikasi MVP: skema data, aturan penjadwalan, dan wireframe empat layar.
