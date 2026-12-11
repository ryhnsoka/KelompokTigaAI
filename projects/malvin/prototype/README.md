# Fokus — Perencana Tugas Mahasiswa

> Prototipe (proof of concept) aplikasi yang mengubah tumpukan deadline menjadi rencana kerja harian yang konkret.

---

## Tentang Aplikasi

**Fokus** adalah kalender mobile untuk mahasiswa yang tidak berhenti pada menampilkan jadwal, tetapi **memutuskan apa yang harus dikerjakan hari ini**.

Mahasiswa menerima tugas dan pengumuman dari banyak tempat — dijelaskan lisan oleh dosen, mencuat di chat grup, tertempel di papan informasi. Catatan tersebar, atau tidak ada sama sekali. Akibatnya tenggat menumpuk tanpa disadari sampai tinggal beberapa hari, lalu semuanya dikerjakan dengan sistem kebut semalam. Kalender biasa tidak menolong di titik ini: ia menunjukkan bahwa tanggal 5 ada tugas, tetapi tidak memberi tahu **kapan harus mulai** dan **apa yang dikerjakan lebih dulu**.

Fokus menjawab masalah itu dengan tiga gagasan sederhana:

1. **Event dan task diperlakukan berbeda.**
   Event adalah kegiatan pada waktu tetap (kuliah, rapat, seminar) — ia *mengisi* waktu. Task adalah pekerjaan dengan tenggat — ia *memakan* waktu dan butuh durasi, bukan sekadar tanggal.

2. **Tenggat diubah menjadi komitmen waktu.**
   Setiap task punya estimasi durasi. Dari deadline, estimasi, dan waktu kosong di antara jadwal kuliah, sistem menyusun **blok kerja** ("Rabu 20.00–22.00") secara otomatis. Pengguna tidak lagi bertanya "kapan saya sempat?", karena jawabannya sudah tersedia.

3. **Penangkapan tugas dibuat semurah mungkin.**
   Saat dosen menjelaskan tugas, pengguna cukup membuka aplikasi, menekan tombol rekam, dan berbicara. Ucapan diubah menjadi teks lewat fitur pengenalan suara bawaan browser, lalu deadline dipilih lewat chip cepat. Tidak ada formulir panjang, tidak ada biaya AI.

Layar utama aplikasi — **"Hari Ini"** — hanya menampilkan maksimal **tiga** hal yang paling layak dikerjakan. Tujuannya bukan memberi daftar panjang, tetapi menghilangkan rasa kewalahan dan menggantinya dengan satu keputusan yang jelas.

### Masalah yang diselesaikan

| Yang dialami mahasiswa | Yang dilakukan Fokus |
|---|---|
| Tugas dari banyak kanal, mudah terlupa | Tangkap cepat lewat suara atau teks, langsung tersimpan |
| Tenggat terasa jauh, mulai dikerjakan mepet | Tenggat dipecah menjadi blok kerja bertanggal |
| Bingung harus mengerjakan yang mana | "Hari Ini" memilihkan maksimal tiga prioritas |
| Estimasi waktu selalu meleset | Estimasi durasi + buffer 20% + penjadwalan ulang |
| Jadwal kuliah dan tugas bercampur | Event dan blok kerja dipisahkan secara visual |
| Perencanaan manual butuh disiplin tinggi | Sistem menyusun rencana; pengguna cukup mengeksekusi |

### Untuk siapa

Mahasiswa aktif yang mengambil 5–7 mata kuliah dan terlibat 1–2 organisasi, mencatat tugas secara sporadis, dan sering mengerjakan di menit terakhir.

### Apa yang bukan

Fokus bukan aplikasi to-do serba bisa, bukan pengganti Google Calendar, dan bukan asisten AI. Prototipe ini sengaja dibatasi pada satu hal: **membantu memutuskan dan menjadwalkan pekerjaan akademik**. Fitur di luar itu (sinkronisasi, kolaborasi, statistik) sengaja ditunda sampai konsep intinya terbukti.

### Dasar riset

Desain ini diturunkan dari literatur prokrastinasi akademik, *implementation intentions*, *planning fallacy*, *spacing effect*, dan manajemen waktu. Rincian rujukan ada di bagian **Catatan akademik** di bawah.

---

## Cara menjalankan

1. Buka folder `prototype`.
2. Klik ganda `index.html`, atau jalankan server sederhana:
   ```bash
   python -m http.server 8080
   ```
   lalu buka `http://localhost:8080`.

**Rekomendasi:** Untuk fitur mikrofon + transkrip suara, buka lewat `localhost` agar lebih stabil. Beberapa browser membatasi `getUserMedia` di `file://`.

## Struktur file

```
prototype/
├── index.html            │ kerangka layar, sheet, toast, dialog
├── style.css             │ styling mobile-first tanpa framework
├── app.js                │ state, render, event handler, recorder
├── planner.js            │ algoritma penjadwalan (fungsi murni)
├── README.md             │ dokumen ini
├── preview-today.png     │ tangkapan layar "Hari Ini" di 390 px
└── preview-calendar.png  │ tangkapan layar "Kalender" di 390 px
```

- Tidak ada build step, tidak ada framework, tidak ada npm.
- Tanpa permintaan jaringan eksternal. Font sistem saja.

## Cara kerja algoritma (planner.js)

1. Kapasitas harian = jam produktif (`08:00–22:00`) dikurangi durasi event dan istirahat 2 jam, lalu dikalikan 80% (buffer 20%).
2. Urgency = `(estimasi / max(1, sisa hari ke deadline)) × bobot prioritas`.
   - Rendah = 1, Sedang = 1.5, Tinggi = 2.
3. Urut task berdasarkan urgency menurun.
4. Blok kerja dipasang **mundur dari hari sebelum deadline** ke slot kosong terdekat.
   - Hari tenggat **tidak** dipakai untuk menempatkan blok (kecuali tenggat hari ini) — memberi penyangga hari-D.
   - Task yang tenggatnya sudah lewat (overdue) dijadwalkan **maju dari hari ini** (ASAP), bukan mundur dari tanggal lampau.
   - Maksimal 2 sesi per hari, durasi 25–120 menit per sesi. Distribusi: satu sesi per task per hari di pass pertama, sesi kedua baru diisi setelah semua task dapat sesi pertama.
   - Slot yang sudah lewat "sekarang" dilewati (sesi selalu di masa depan).
5. Kalau masih kurang setelah semua hari terpakai, task ditandai **berisiko** (tenggat di masa depan) atau **telat** (tenggat sudah lewat) dan muncul banner di "Hari Ini".
6. Sesi kerja adalah data tersendiri (`id`, `taskId`, `start`, `end`, `status: planned|done|missed`) sehingga bisa dipindah tanpa mengubah task. Tombol "Jadwalkan ulang" memindahkan satu sesi ke slot kosong terdekat dari sekarang.

### Contoh yang harus benar

- Task "Essay", deadline 3 hari lagi, estimasi 240 menit, prioritas tinggi.
- Event kuliah besok 08:00–11:00.
- Hasil: 2 sesi × 120 menit (Rabu 20:00–22:00, Selasa 20:00–22:00), tidak bentrok dengan event, plus buffer 20%.

## Skenario uji manual

1. **Buka halaman.** Lihat "Fokus hari ini" · Kalender · Pengaturan.
2. **Hari Ini:** lihat 3 event mingguan dan 4 tugas (satu berisiko). Banner pengingat simulasi muncul kalau ada tugas lewat tenggat / berisiko / sesi terlewat.
3. **Tambah cepat:** tekan FAB 🎤 di layar "Hari Ini" (atau tombol **+ Tugas** / **+ Event** di layar Kalender). Tekan tombol rekam → berhenti → pilih estimasi → simpan.
   - Waktu menambah tugas < 20 detik (menggunakan chip, tanpa mikrofon pun bisa).
4. **Kalender:** event biru solid; blok kerja ungu dashed; penanda tenggat merah dotted. Ketiganya dibedakan jelas di legenda.
5. **Tenggat tugas berisiko:** buka detail tugas "Bahan presentasi kelompok". Ubah estimasi menjadi 60 menit → simpan. Blok kerja langsung berubah dan peringatan berisiko hilang.
6. **Tandai selesai:** di Hari Ini, tekan ✓ Selesai → tugas dicoret, blok kerjanya hilang.
7. **Tugas lewat tenggat:** edit deadline tugas ke kemarin → simpan. Muncul banner merah "telat" dan blok kerjanya otomatis dipasang **maju dari hari ini** (bukan mundur dari tanggal lampau). Buka detail → daftar sesi ada tombol "Jadwalkan ulang" untuk memindahkan satu sesi ke slot kosong terdekat.
8. **Reload halaman.** Semua data masih ada (localStorage). Juga teruji di `file://` (klik ganda `index.html`).
9. **Reset demo:** Pengaturan → Reset data demo → semua data kembali ke seed awal.

## Keterbatasan yang diketahui

- Web Speech API di Chrome mengirim audio ke server Google (perilaku internal browser). Di `file://` terkadang gagal karena pembatasan keamanan — solusinya: jalankan lewat localhost atau ketik manual (fallback selalu tersedia).
- MediaRecorder tidak semua browser mendukung format yang sama — catatan suara disimpan sebagai blob `.webm`/`audio/webm`.
- `file://` terkadang membatasi `localStorage`; jika tidak tersimpan, jalankan via localhost.
- Desain ini murni front-end: tidak ada login, sinkronisasi, backup, atau autentikasi.
- Kapasitas localStorage bervariasi; rekaman suara dibatasi 90 detik untuk menjaga kuota.
- Zona waktu ditangani lokal, tetapi perbedaan zona tidak relevan karena tidak ada perangkat lain.

## Status pengujian (sudah diuji vs belum)

**Sudah diuji di browser (Chrome/Chromium, 390×844 dan desktop):**

- Halaman dimuat tanpa error konsol di `http://localhost` **dan** `file://` (seed data langsung terbentuk).
- Quick add lewat fallback teks: tersimpan < 100 ms, blok kerja langsung terbentuk, tidak bentrok dengan event.
- Planner otomatis: task dengan deadline + estimasi selalu mendapat ≥ 1 blok, 0 overlap dengan event.
- Mengubah estimasi / deadline → blok kerja dihitung ulang seketika.
- Tandai selesai → blok kerja ikut hilang.
- "Jadwalkan ulang" → sesi berpindah ke slot kosong terdekat dari sekarang.
- Task lewat tenggat → banner "telat" + blok dipasang maju dari hari ini, tetap dipin di "Hari Ini".
- "Hari Ini" ≤ 3 item, konsisten setelah reload.
- Data bertahan setelah reload (localStorage), "Reset data demo" mengembalikan seed.
- Kalender membedakan event / blok kerja / tenggat secara visual (terlihat di `preview-calendar.png`).

**Belum diuji (perlu kamu coba manual):**

- Rekam suara sungguhan + transkrip Web Speech API — butuh izin mikrofon; pada Chrome desktop transkrip Bahasa Indonesia bisa kurang akurat.
- Perilaku di Firefox (tidak ada `webkitSpeechRecognition` → otomatis pakai fallback teks) dan di iOS Safari (izin mikrofon + batasan storage).
- Rekaman > 90 detik (sudah dibatasi di kode, tapi belum diuji beban storage-nya).
- Uji keyboard/tab dan kontras warna formal (belum ada audit WCAG).

## Usulan fase berikutnya (di luar lingkup prototipe)

- Sinkronisasi cloud + autentikasi akun (supaya data aman antar perangkat).
- Notifikasi push asli (OS) sebagai pengingat 15 menit sebelum sesi.
- Analisis statistik ringkas (mingguan) — persentase selesai, rata-rata estimasi vs realita.
- Dukungan sub-task dan checklist.
- Tema gelap.
- PWA + service worker untuk offline penuh.

## Catatan akademik

Desain ini mengacu pada riset terkait manajemen waktu akademik dan prokrastinasi: Steel (2007), Solomon & Rothblum (1984), Kim & Seo (2015), Gollwitzer & Sheeran (2006), Buehler et al. (1994), Cepeda et al. (2006), Motz et al. (2021), Britton & Tesser (1991), Macan et al. (1990). Rujukan tidak ditampilkan di UI agar tidak mengganggu pengguna.
