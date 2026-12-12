// ============================================================
// Konfigurasi publik pembelian (dibaca dari environment variables).
// Semua nilai punya placeholder default agar siap jalan tanpa setup.
// GANTI lewat file .env.local atau Environment Variables di Vercel.
// ============================================================

function hargaLabel(idr) {
  try {
    return 'Rp' + Number(idr).toLocaleString('id-ID');
  } catch (e) {
    return 'Rp' + Number(idr);
  }
}

const hargaIdr = Number(process.env.HARGA_IDR || 25000);

const config = {
  hargaIdr,
  hargaLabel: hargaLabel(hargaIdr),
  // Nomor WhatsApp admin (format internasional, tanpa "+" dan tanpa "0" di awal)
  whatsapp: process.env.WHATSAPP_ADMIN || '6281234567890',
  rekening: [
    {
      bank: process.env.REKENING_BANK_1 || 'Bank BCA',
      nomor: process.env.REKENING_NOMOR_1 || '1234567890',
      atasNama: process.env.REKENING_ATAS_NAMA_1 || 'Admin RapiKan',
    },
    {
      bank: process.env.REKENING_BANK_2 || 'DANA / GoPay',
      nomor: process.env.REKENING_NOMOR_2 || '0812-3456-7890',
      atasNama: process.env.REKENING_ATAS_NAMA_2 || 'Admin RapiKan',
    },
  ],
  // true bila ADMIN_TOKEN belum diset (dashboard /admin memakai token demo "admin-demo")
  adminTokenDemo: !process.env.ADMIN_TOKEN,
};

export default config;
