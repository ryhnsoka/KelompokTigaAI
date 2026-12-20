/* Konfigurasi publik BagiRata.
 * Ubah nilai di sini sebelum deploy. Jangan menaruh secret di file ini.
 */
window.BAGIRATA_CONFIG = {
  brand: 'BagiRata',
  tagline: 'Patungan adil, tanpa drama.',
  // Model bisnis: SATU pembayaran lifetime, tanpa langganan.
  price: 49000,
  priceLabel: 'Rp49.000',
  priceNote: 'sekali bayar · akses selamanya',
  // Ganti dengan nomor WhatsApp admin (format 62xxxxxxxxxx, tanpa +/spasi).
  // Kosongkan untuk menonaktifkan tombol checkout WhatsApp.
  waAdmin: '62895403131952',
  // Rekening manual (opsional). Tampil di modal pembelian.
  payment: {
    bank: 'BCA',
    account: '8165496171',
    holder: 'AUFA NURFALAH'
  },
  // Endpoint verifikasi lisensi (Vercel Function di /api/license).
  licenseEndpoint: '/api/license',
  repoUrl: 'https://github.com/ryhnsoka/KelompokTigaAI',
  siteUrl: 'https://bagiratadong.vercel.app',
  deployRoot: 'projects/aufa'
};
