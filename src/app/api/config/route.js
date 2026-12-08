// GET /api/config — konfigurasi publik pembelian (harga, rekening, WhatsApp)
import { ok } from '@/lib/api';
import config from '@/lib/config';

export async function GET() {
  return ok({ config });
}
