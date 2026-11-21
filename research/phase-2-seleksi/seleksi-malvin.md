# Seleksi Ide — Malvin

**Tema:** Manajemen Kehidupan Kampus & Pelajar
**Masalah terpilih:** #2 — Info/deadline tugas yang menumpuk

---

## Bagian 1 — Analisis Kelayakan 10 Masalah

### 1.1 Rubrik penilaian

| Kriteria | Bobot | Definisi |
|---|---|---|
| Dampak (severity) | 25% | Seberapa berat akibat jika dibiarkan |
| Frekuensi | 15% | Seberapa sering dialami |
| Ukuran pasar | 15% | Seberapa banyak mahasiswa terdampak |
| Kemudahan MVP | 20% | Realistis dibuat sebagai proyek kecil |
| Diferensiasi | 10% | Seberapa beda dari aplikasi yang sudah ada |
| Validasi | 5% | Seberapa mudah dibuktikan orang mau memakai |
| Monetisasi | 10% | Ada pihak yang bersedia membayar |

Skor 1–5 per kriteria; total tertimbang maksimum 5.00.

### 1.2 Hasil skor

| # | Masalah | Dampak | Frek | Pasar | MVP | Beda | Valid | Uang | **Skor** |
|---|---|---|---|---|---|---|---|---|---|
| 2 | Info/deadline tugas menumpuk | 5 | 5 | 5 | 4 | 2 | 5 | 2 | **4.20** |
| 3 | Free rider kerja kelompok | 5 | 4 | 4 | 4 | 4 | 4 | 3 | **4.15** |
| 1 | Uang habis di akhir bulan | 4 | 5 | 5 | 4 | 2 | 5 | 2 | **3.95** |
| 8 | Sulit fokus / prokrastinasi | 4 | 5 | 4 | 3 | 3 | 4 | 2 | **3.65** |
| 9 | Sulit membagi waktu kegiatan | 4 | 5 | 4 | 3 | 3 | 4 | 1 | **3.55** |
| 6 | Sistem kebut semalam | 3 | 5 | 4 | 3 | 2 | 4 | 1 | **3.20** |
| 4 | Catatan materi tidak ada | 3 | 4 | 5 | 2 | 2 | 4 | 2 | **3.10** |
| 10 | Cari teman lomba | 4 | 3 | 3 | 2 | 4 | 3 | 2 | **3.05** |
| 7 | File tugas hilang | 3 | 3 | 4 | 4 | 1 | 4 | 1 | **3.00** |
| 5 | Teman kontrakan sefrekuensi | 3 | 2 | 3 | 3 | 3 | 3 | 1 | **2.65** |

```
#2  ████████████████████████ 4.20
#3  ███████████████████████▉ 4.15
#1  ██████████████████████▌  3.95
#8  ████████████████████▉    3.65
#9  ████████████████████▎    3.55
#6  ██████████████████▎      3.20
#4  █████████████████▊       3.10
#10 █████████████████▏       3.05
#7  █████████████████        3.00
#5  ██████████████▉          2.65
```

### 1.3 Pembacaan hasil

- **#2 unggul** karena dampaknya nyata (nilai akademik), frekuensinya tinggi, dan MVP-nya paling realistis. Kelemahannya: diferensiasi rendah — pasar sudah ramai aplikasi to-do. Ini harus ditutup lewat desain solusi.
- **#3 punya diferensiasi & potensi monetisasi terbaik**, tetapi pasar lebih sempit dan butuh adopsi kelompok.
- **#1 besar tetapi sulit dimonetisasi**; lebih tepat menjadi fitur, bukan produk utama.
- **Insight lintas-ide:** #2, #6, #7, #8, #9 adalah gejala dari satu akar — beban akademik yang tidak terkelola. Solusi #2 dirancang agar bisa menampung #7 dan #8 sebagai fitur lanjutan.

### 1.4 Justifikasi pemilihan

> Masalah #2 dipilih karena dampaknya langsung terasa, hampir semua mahasiswa mengalaminya, dan bisa divalidasi cepat dengan MVP kecil. Diferensiasi dibangun bukan dari "kalender", melainkan dari kemampuan **memutuskan apa yang harus dikerjakan hari ini**.

---

## Bagian 2 — Problem Statement

> Mahasiswa menerima tugas dan pengumuman dari banyak kanal — lisan dosen, chat grup, papan informasi, email. Karena tercatat di tempat berbeda atau tidak tercatat sama sekali, tenggat menumpuk tanpa disadari hingga mendekati batas waktu. Kalender biasa hanya **menampilkan** jadwal; ia tidak membantu mahasiswa **memutuskan** kapan dan apa yang harus dikerjakan lebih dulu.

**Persona utama:** mahasiswa aktif semester 3–6, mengikuti 5–7 mata kuliah dan 1–2 organisasi; mencatat tugas secara sporadis; sering mengerjakan di menit terakhir.

**Kebutuhan inti:**

1. Menangkap tugas secepat mungkin, tepat saat informasi muncul.
2. Melihat beban nyata minggu ini, bukan sekadar daftar panjang.
3. Mendapat keputusan konkret "hari ini kerjakan apa, berapa lama".

---

## Bagian 3 — Solusi

### 3.1 Konsep

Aplikasi **mobile** berbentuk kalender dengan dua jenis entri yang diperlakukan berbeda:

| Aspek | **Event** | **Task** |
|---|---|---|
| Sifat | Titik waktu tetap | Tenggat + butuh durasi kerja |
| Contoh | Rapat organisasi, kuliah, seminar | Essay, laporan praktikum |
| Data wajib | Tanggal, jam, lokasi (opsional) | Deadline, estimasi durasi, prioritas |
| Bisa berulang | Ya (jadwal kuliah mingguan) | Tidak |
| Peran di penjadwalan | Mengisi waktu | Memakan waktu |

Perbedaan inilah pembeda utamanya: **event adalah kenyataan yang harus dihadiri; task adalah pekerjaan yang harus dijadwalkan.**

Inti nilai produk: dari data event + deadline + estimasi durasi, aplikasi menyusun **blok kerja** dan menampilkan **"Hari ini: 3 hal"** — keputusan, bukan sekadar tampilan.

### 3.2 MVP

**Fitur yang ada:**

1. **Dua jenis entri** — event (sekali jalan & berulang mingguan) dan task (deadline, estimasi durasi, prioritas, mata kuliah).
2. **Quick add dengan rekam suara** — buka menu quick add, tekan tombol mic, rekam penjelasan tugas. Sambil merekam, ucapan diubah menjadi teks memakai speech API bawaan OS (tanpa AI berbayar).
3. **Audio & transkrip tersimpan** — rekaman bisa diputar ulang; transkrip bisa diedit untuk dirapikan.
4. **Chip deadline cepat** — setelah rekaman selesai, pilih deadline lewat chip (Hari ini / Besok / +7 hari / pilih tanggal), lalu simpan.
5. **Langsung tampil di kalender** — entri tersimpan langsung muncul; detail tambahan (catatan, sub-tugas, prioritas) bisa diisi dari halaman detail.
6. **Layar "Hari Ini"** — maksimal 3 rekomendasi kerja + event hari ini.
7. **Kalender mingguan** — event dan blok kerja task dibedakan warna.
8. **Pengingat** — H-1 dan hari-H.
9. **Penyimpanan lokal (offline)** — tidak butuh internet, tidak butuh server.

**Di luar MVP:** sinkronisasi Google Calendar, OCR screenshot, timer fokus, mode kelompok, AI extraction, sinkronisasi multi-perangkat.

---

## Bagian 4 — Monetisasi

Untuk aplikasi mahasiswa, tantangan terbesarnya: **mahasiswa paling enggan membayar**. Karena itu monetisasi sebaiknya tidak bertumpu pada mahasiswa saja.

### 4.1 Pilihan model

| Model | Cara kerja | Kelebihan | Kekurangan | Kelayakan |
|---|---|---|---|---|
| **Freemium** | Gratis fitur dasar; fitur lanjutan berbayar | Pengguna bisa mencoba tanpa risiko | Konversi mahasiswa rendah (sekitar 1–3%) | Tinggi |
| **Langganan Pro** | Rp15.000–30.000/bulan atau Rp99.000/tahun | Pendapatan berulang | Perlu fitur yang benar-benar "wajib" | Sedang |
| **Sekali beli** | Rp25.000–50.000 sekali, selamanya | Simpel, disukai mahasiswa | Tidak ada pendapatan berulang | Tinggi |
| **Lisensi kampus (B2B)** | Kampus/prodi bayar per mahasiswa atau per tahun | Pasar besar, satu transaksi | Butuh relasi & birokrasi kampus | Sangat tinggi |
| **Sponsor / afiliasi** | Sponsor alat tulis, bimbel, marketplace buku; komisi | Tidak membebani pengguna | Bisa mengganggu pengalaman | Rendah |
| **Iklan** | Banner/rewarded ads | Mudah dipasang | Merusak UX, pendapatan kecil | Sangat rendah |
| **Donasi / "traktir kopi"** | Sukarela | Tidak memaksa | Tidak dapat diprediksi | Rendah |
| **Data & insight (agregat)** | Jual laporan tren akademik anonim | Nilai tinggi bagi kampus | Risiko privasi besar, etika sulit | Sangat rendah |

### 4.2 Pembagian gratis vs Pro (freemium)

| Fitur | Gratis | Pro |
|---|---|---|
| Event & task tak terbatas | Ya | Ya |
| Quick add suara | Ya (mis. 10 rekaman/bulan) | Ya, tanpa batas |
| Penyimpanan audio | 30 hari | Selamanya |
| Rekomendasi "Hari Ini" | Ya (maks. 3) | Ya + penjadwalan otomatis penuh |
| Heatmap beban mingguan | Tidak | Ya |
| Sub-task & progres | Tidak | Ya |
| Sinkronisasi Google Calendar | Tidak | Ya |
| Ekspor data (PDF/ICS) | Tidak | Ya |
| Tema & widget kustom | Tidak | Ya |

### 4.3 Rekomendasi untuk proyek ini

**Fase MVP (sekarang): jangan monetisasi dulu.**
Fokus pada validasi pemakaian. Menambahkan pembayaran di tahap ini hanya menambah kerumitan tanpa bukti pasar.

**Urutan yang disarankan:**

1. **Fase 1 — Gratis penuh**, kumpulkan 30–50 pengguna nyata, ukur retensi 7 hari.
2. **Fase 2 — Freemium ringan** (batas rekaman/bulan + fitur Pro kecil), harga **Rp19.000/bulan** atau **Rp99.000/tahun**; tambahkan opsi **sekali beli Rp39.000** untuk mahasiswa yang antipelangganan.
3. **Fase 3 — Jalur kampus**, tawarkan lisensi ke prodi/kampus: mis. **Rp5.000–10.000 per mahasiswa per tahun** dengan minimum 200 mahasiswa. Ini pendapatan paling stabil dan tidak membebani mahasiswa langsung.
4. **Fase 4 (opsional)** — sponsor/afiliasi yang relevan (bimbel, toko buku) alih-alih iklan banner.

### 4.4 Catatan etika & privasi

- Rekaman suara adalah data pribadi: minta izin mikrofon secara jelas, beri opsi hapus otomatis, dan jangan pernah mengunggah audio tanpa persetujuan.
- Jika kelak ada monetisasi berbasis data, wajib **agregat dan anonim** — jangan pernah menjual data individu mahasiswa.

---

**Ringkasan:** #2 menang (4.20/5) karena paling parah, paling sering, dan paling cepat dibuat MVP-nya; kelemahan pasar ramai ditutup dengan posisi sebagai "asisten keputusan" berfitur quick add suara. MVP-nya kecil: event/task, rekam suara + transkrip OS, chip deadline, kalender, "Hari Ini", pengingat, penyimpanan lokal. Monetisasi ditunda sampai ada bukti pemakaian, lalu freemium, langganan/sekali beli, dan lisensi kampus.
