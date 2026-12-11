# Deploy & Operasional — BagiRata (bagiratadong)

Dokumen ini menjelaskan cara menerbitkan situs, mengelola environment, dan menerbitkan kode lisensi.

## 1. Identitas Deployment

| Item | Nilai |
|---|---|
| Nama situs (domain Vercel) | **bagiratadong** |
| URL produksi | <https://bagiratadong.vercel.app> |
| Project Vercel | `bagirata/bagiratadong` |
| Project ID | `prj_uYFq2ZpcA0MqwhbK1aGpuZC62cKs` |
| Team | `bagirata` (`team_wnIX8r8Uz8irzPWRZPvVGBEt`) |
| Framework preset | `Other` (static, tanpa build) |
| Root Directory | `projects/aufa` |
| Output Directory | `public` |
| Fungsi | `api/license.js` → `/api/license` |
| Environment wajib | `LICENSE_SECRET` |

Repository: <https://github.com/ryhnsoka/KelompokTigaAI>

## 2. Deploy

### Dari CLI (cara yang dipakai saat ini)

```bash
cd projects/aufa
vercel link --yes --project bagiratadong --scope bagirata   # sekali per clone
npm run deploy                                              # = vercel deploy --prod --yes --scope bagirata
```

Deploy pertama membuat project; deploy berikutnya menimpa produksi.

### Dari dashboard / Git

1. Import `ryhnsoka/KelompokTigaAI`.
2. Root Directory `projects/aufa`, Framework `Other`.
3. Build Command dikosongkan, Output Directory `public`.
4. Set `LICENSE_SECRET` untuk Production (dan Preview bila perlu).
5. Deploy.

> Auto-deploy per push hanya aktif jika akun Vercel sudah punya login connection GitHub. Saat ini deploy dilakukan lewat CLI.

## 3. Environment Variable

| Nama | Wajib | Keterangan |
|---|---|---|
| `LICENSE_SECRET` | Ya | Secret HMAC untuk menandatangani kode lisensi. Minimal 16 karakter. |

```bash
# set / ganti untuk satu environment
vercel env add LICENSE_SECRET --environment production --scope bagirata --force
vercel env ls --scope bagirata
```

Tanpa `LICENSE_SECRET`, `/api/license` membalas `503` dengan `configured: false` dan aplikasi menampilkan "server lisensi belum dikonfigurasi".

**Mengganti secret = semua kode lisensi lama tidak berlaku.** Simpan secret di pengelola password, bukan di repo.

## 4. Menerbitkan Kode Lisensi

```bash
cd projects/aufa
export LICENSE_SECRET="secret-yang-sama-dengan-vercel"     # PowerShell: $env:LICENSE_SECRET = "..."
node scripts/generate-license.cjs "Nama Pembeli" "INV-001"
```

Output berupa satu string `BR1.<payload>.<signature>`. Kirim ke pembeli lewat WhatsApp setelah pembayaran diverifikasi. Pembeli membuka **Aktivasi lisensi** dan menempelkan kode tersebut.

Verifikasi cepat endpoint produksi:

```bash
curl -X POST https://bagiratadong.vercel.app/api/license \
  -H 'content-type: application/json' \
  -d '{"key":"BR1...."}'
# {"valid":true,"name":"Nama Pembeli","order":"INV-001","issued":"..."}
```

## 5. Domain

- Domain Vercel utama: `bagiratadong.vercel.app` (sudah terpasang & verified).
- Domain bawaan project: `bagiratadong-bagirata.vercel.app`.
- Alias lama `bagirata-tan.vercel.app` masih mengarah ke project yang sama; hapus dari **Project → Domains** bila sudah tidak dipakai.
- Domain kustom: **Project → Domains → Add**, lalu ikuti instruksi DNS.

## 6. Rollback

```bash
vercel ls bagiratadong --scope bagirata          # daftar deployment
vercel promote <deployment-url> --scope bagirata # kembalikan ke versi sebelumnya
```

## 7. Checklist Sebelum Rilis

- [ ] `npm test` lulus (16 tes).
- [ ] `public/assets/config.js` sudah diisi `waAdmin` dan data rekening/QRIS.
- [ ] `LICENSE_SECRET` production sama dengan yang dipakai generator.
- [ ] Halaman `/` terbuka dan `/api/license` menjawab.
- [ ] Tidak ada `.env`, secret, atau data pribadi yang ter-commit.
