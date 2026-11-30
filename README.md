# Kelompok 3 — Proyek Bisnis Berbasis Vibe Coding
> Mata Kuliah: Bisnis Digital (2024)

Repositori kolaboratif untuk eksplorasi ide bisnis, seleksi model bisnis *sustainable*, dan pengembangan prototipe berbasis *vibe coding* menggunakan *harness agent* (AI coding assistant).

---

## 👥 Anggota Kelompok & Ruang Kerja

| No | Nama | NIM | Ruang Kerja Proyek | Fokus Ide Bisnis |
|:--:|:---|:---:|:---|:---|
| 1 | **Muhammad Royhan AFN** | 12010224130039 | [`projects/royhan/`](projects/royhan/) | Habit & Health Tracking |
| 2 | **Malvin Manuel Wibowo** | 12010224120008 | [`projects/malvin/`](projects/malvin/) | Campus Life & Student Budgeting |
| 3 | **Muhammad Zaky Iqbal Habibi** | 12010224140064 | [`projects/iqbal/`](projects/iqbal/) | RapiKan (Personal Administration) |
| 4 | **Adiyatma Pratama** | 12010224140059 | [`projects/tama/`](projects/tama/) | Smart Grocery & Household Management |
| 5 | **Aufa Nur Falah** | 12010224130027 | [`projects/aufa/`](projects/aufa/) | BagiRata (AI Split-Bill & Receipt Scanner) |

---

## 📁 Struktur Repositori

```text
KelompokTigaAI/
├── .gitignore              # Proteksi dependencies (node_modules), cache, & file rahasia (.env)
├── README.md               # Dokumentasi utama kelompok
├── AGENTS.md               # Panduan harness agent global
│
├── research/               # Dokumentasi & arsip riset ide bisnis
│   ├── phase-1-50-ide/     # 50 ide awal (10 ide per anggota)
│   └── phase-2-seleksi/    # Pendalaman & seleksi 1 ide paling sustain per anggota
│
└── projects/               # Workspace coding masing-masing anggota (Folder Isolation)
    ├── royhan/             # Workspace & prototipe Royhan
    ├── malvin/             # Workspace & prototipe Malvin
    ├── iqbal/              # Workspace & prototipe Iqbal
    ├── tama/               # Workspace & prototipe Tama
    └── aufa/               # Workspace & prototipe Aufa
```

---

## 🚀 Panduan Alur Kerja Git (Untuk Anggota Tim)

Untuk menjaga repositori tetap rapi dan **mencegah terjadinya merge conflict**, seluruh anggota wajib mengikuti aturan:

### 1. Pertama Kali Mengambil Repositori (Clone)
```bash
git clone https://github.com/ryhnsoka/KelompokTigaAI.git
cd KelompokTigaAI
```

### 2. Mulai Bekerja (Tarik Update Terbaru & Pindah ke Branch Sendiri)
Sebelum mulai ngoding setiap hari, pastikan branch lokalmu up-to-date:
```bash
# Pastikan berada di branch kerja masing-masing (misal: work/malvin)
git checkout work/nama-kamu   # atau git checkout -b work/nama-kamu jika belum ada

# Ambil update terbaru dari main
git pull origin main
```

### 3. Vibe Coding dengan Harness Agent
- Kerjakan prototipe kamu **hanya di dalam folder `projects/<nama-kamu>/`**.
- Pastikan agent AI membaca file `projects/<nama-kamu>/AGENTS.md`.

### 4. Menyimpan & Mengunggah Perubahan (Commit & Push)
Setelah selesai mengerjakan fitur:
```bash
# Cek perubahan file
git status

# Simpan perubahan
git add projects/nama-kamu/
git commit -m "feat(nama-kamu): deskripsi singkat fitur yang dibuat"

# Push ke branch sendiri
git push origin work/nama-kamu
```

### 5. Buat Pull Request (PR)
1. Buka repositori di browser: [GitHub KelompokTigaAI](https://github.com/ryhnsoka/KelompokTigaAI).
2. Klik tombol **"Compare & pull request"**.
3. Pastikan arah merge adalah dari `work/<nama-kamu>` menuju `main`.
4. Beri judul PR dan jelaskan apa saja yang dibuat, lalu klik **"Create pull request"**.
5. Admin akan mereview dan melakukan merge ke branch `main`.
