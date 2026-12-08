// POST /api/purchases — buat pesanan pembelian baru
import { ok, bad, fail, publicView } from '@/lib/api';
import { createPurchase, STATUS } from '@/lib/store';

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const name = String(body.name || '').trim();
    const contact = String(body.contact || '').trim();
    const method = String(body.method || 'transfer').trim().toLowerCase();

    if (!name || name.length > 80) return bad('Nama wajib diisi (maks. 80 karakter).');
    if (!contact || contact.length > 80) return bad('Kontak (WhatsApp/email) wajib diisi (maks. 80 karakter).');
    if (!['qris', 'transfer'].includes(method)) return bad('Metode pembayaran harus "qris" atau "transfer".');

    const purchase = await createPurchase({ name, contact, method });
    return ok({ purchase: publicView(purchase) }, 201);
  } catch (error) {
    return fail(error);
  }
}
