# AGENTS.md — KelompokTigaAI

Panduan utama untuk agen AI yang bekerja di repositori **KelompokTigaAI**.

## 🏆 Winning Product: BagiRata (`projects/aufa/`)

- **Produk:** **BagiRata** — web app patungan/bagi tagihan makan
- **URL Produksi:** <https://bagiratadong.vercel.app/>
- **Folder Aktif:** [`projects/aufa/`](projects/aufa/) (Output Directory: `public/`)
- **Stack:** HTML + CSS + JS vanilla, **tanpa build step**, 1 Vercel Function (`api/license.js`)
- **Model Bisnis:** Satu kali bayar **Rp49.000 (lifetime)** — tanpa langganan, paket, atau iklan.

> 📌 **WAJIB:** Sebelum mengubah kode BagiRata, baca [`projects/aufa/AGENTS.md`](projects/aufa/AGENTS.md) untuk aturan lengkap, peta file, dan alur data.

---

## Peta Repositori

Root repositori memiliki 2 folder utama:
1. `projects/`
   - `projects/aufa/` → **Winning Product (BagiRata)**
   - `projects/royhan/`, `projects/malvin/`, `projects/iqbal/`, `projects/tama/` → Prototipe kandidat lain (jangan diubah tanpa izin pemiliknya)
   - `projects/penentuan-winning-product/` → Dokumen seleksi winning product
2. `research/` → Arsip riset 3 fase (jangan diubah)

---

## Perintah Cepat (BagiRata)

```bash
cd projects/aufa
npm run dev      # http://localhost:4173 (public/ + /api/license)
npm test         # Menjalankan unit test (node --test tests)
npm run deploy   # Deploy ke Vercel produksi
```

---

## Aturan Ringkas

1. **Isolasi folder:** Fokuskan perubahan produk utama di `projects/aufa/`. Jangan menyentuh folder kandidat lain atau `research/` kecuali diminta.
2. **Tanpa build step / dependensi baru:** `projects/aufa/` harus tetap berjalan sebagai situs statis + 1 Vercel Function.
3. **Secrets:** Jangan pernah commit `.env`, `LICENSE_SECRET`, nomor rekening asli, atau nomor WA asli ke repo.
4. **Tes:** Pastikan `node --test tests` di `projects/aufa/` lulus sebelum commit/push.
