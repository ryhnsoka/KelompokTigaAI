# Pengujian Demo (jsdom)

Uji otomatis untuk memastikan situs demo berfungsi (0 error runtime):

```sh
npm install jsdom
node tests/test-demo.js    # uji app.html + app.js (pencarian, grafik, modal, keranjang, scanner)
node tests/test-index.js   # uji index.html (ticker, grafik hero, counter, FAQ, fitur)
```

Status terakhir: **semua uji lulus (0 error)** — 12 Des 2026.
