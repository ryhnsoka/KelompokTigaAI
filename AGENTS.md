# AGENTS.md — KelompokTigaAI (Website RapiKan)

Panduan agen AI untuk repositori website **RAPiKAN** — winning product Kelompok 3 (Bisnis Digital 2024).

---

## 1. Apa yang Ada di Repo Ini

- **Website statis aktif (root):** murni HTML/CSS/JS tanpa build step, tanpa dependency.
  - `index.html` → landing page (penjualan, model *one-time purchase* Rp25.000, SEO JSON-LD).
  - `pembelian.html` → alur pembelian sekali bayar (konfigurasi ada di objek `KONFIG` bagian bawah file).
  - `app/index.html` → aplikasi RapiKan (single-file SPA, data di `localStorage`, kunci PIN, AES-GCM).
  - `manifest.json`, `sw.js`, `icons/` → PWA (bisa "Add to Home Screen"). Bump versi `CACHE` di `sw.js` setiap mengubah aset utama.
- **Arsip (JANGAN DIUBAH):** `projects/` (prototipe per anggota + analisis winning product) dan `research/`
  (riset 50 ide, seleksi, kompetitor). Arsip dipertahankan sebagai dokumentasi kelas.

## 2. Aturan Kerja untuk Agen AI

1. **Folder isolation:** jangan mengubah, menghapus, atau memindahkan isi `projects/` dan `research/`.
2. **Satu halaman = satu file:** halaman website bersifat *self-contained* (CSS/JS inline) agar tetap bisa
   dibuka langsung dari file tanpa server. Jaga konsistensi gaya: variabel CSS `:root` di bagian atas `<style>`.
3. **Model bisnis:** RapiKan adalah **one-time purchase (Rp25.000 sekali bayar)**. Jangan memperkenalkan
   langganan, paket FREE/PLUS, iklan, atau paywall baru di dalam aplikasi.
4. **Bahasa & nada:** seluruh copywriting berbahasa Indonesia, ramah orang awam, tanpa jargon teknis.
5. **Secrets:** jangan pernah commit `.env`, API key, token, nomor rekening/WA sungguhan.
   Nilai pembayaran di `KONFIG` (`pembelian.html`) harus tetap placeholder sampai admin menggantinya.
6. **Git:** boleh `git add`/`commit` lokal; **jangan `git push`** tanpa persetujuan pemilik repositori (Royhan).
   Workflow anggota: branch `work/<nama>` → Pull Request ke `main`.
7. **Perubahan pada aplikasi (`app/index.html`):** file ini berukuran besar (~2.400 baris) dan sudah teruji.
   Lakukan perubahan minimal dan terarah; jangan restrukturisasi ulang tanpa alasan kuat.
   Path asetnya relatif ke root (`../manifest.json`, `../icons/`, `../sw.js`) — jangan diubah ke absolut.

## 3. Menjalankan & Menguji

```bash
python -m http.server 8080   # buka http://localhost:8080
```

- Uji manual minimal: landing terbuka → "Coba versi Web" → tambah 1 item di sebuah modul → refresh (data tetap ada) → "Beli" → `pembelian.html` → tombol salin rekening & tombol WhatsApp.
- Gunakan `p2/esc()/uid()` dsb. yang sudah ada di aplikasi; ikuti pola kode yang ada.

## 4. Info Repo

- Remote: `https://github.com/ryhnsoka/KelompokTigaAI.git`
- Branch utama: `main` · Branch anggota: `work/<nama>`
- Deploy: GitHub Pages dari `main` root (lihat README → "Deploy ke GitHub Pages").