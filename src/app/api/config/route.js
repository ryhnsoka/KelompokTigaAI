// GET /api/config — konfigurasi publik pembelian (harga, rekening, WhatsApp)
import { ok } from '@/lib/api';
import config from '@/lib/config';

/* Dinamis: env Vercel dapat diubah tanpa build ulang */
export const dynamic = 'force-dynamic';

export async function GET() {
  return ok({ config });
}
