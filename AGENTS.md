# AGENTS.md — KelompokTigaAI

Panduan agen AI global untuk seluruh repositori proyek vibe code Kelompok 3 (Bisnis Digital 2024).

---

## 1. Aturan Kerja Global (Penting)

1. **Prinsip Folder Isolation:**
   - Setiap pengerjaan ide bisnis dilakukan di folder masing-masing di bawah `projects/<nama_anggota>/`.
   - Agen yang membantu seorang anggota **DILARANG KERAS** memodifikasi, menghapus, atau mengutak-atik file di luar folder proyek yang sedang dikerjakan (termasuk folder anggota lain atau arsip `research/`).
2. **Git Workflow — Lokal Dulu:**
   - Jangan pernah menjalankan `git push` tanpa persetujuan eksplisit dari pemilik repositori / Royhan.
   - Boleh melakukan `git add` dan `git commit` lokal untuk perubahan yang valid.
3. **Proteksi Kredensial & Secrets:**
   - Jangan pernah membuat atau meng-commit file `.env`, API key, token rahasia, atau kredensial pribadi ke dalam git.
4. **Tech Stack Bersahabat:**
   - Utamakan arsitektur yang mudah dijalankan lokal (seperti Vite + React, Tailwind CSS, Next.js sederhana, atau Python Streamlit/FastAPI).
   - Jangan membuat arsitektur over-engineered yang sulit dijalankan rekan tim lain.

---

## 2. Struktur Repositori

- `research/` : Berisi arsip riset 50 ide bisnis (Tahap 1) dan analisis seleksi 1 ide per orang (Tahap 2).
- `projects/` : Ruang kerja utama masing-masing anggota:
  - `projects/royhan/`
  - `projects/malvin/`
  - `projects/iqbal/`
  - `projects/tama/`
  - `projects/aufa/`
- `.gitignore` : Mencegah cache, dependensi (`node_modules/`), dan secret ter-commit.

---

## 3. Info Repo

- Remote: `https://github.com/ryhnsoka/KelompokTigaAI.git`
- Branch Utama: `main`
- Branch Anggota: `work/<nama-anggota>` (misal: `work/malvin`, `work/iqbal`, dll.)
