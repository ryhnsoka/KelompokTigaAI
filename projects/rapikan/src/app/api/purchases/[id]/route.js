// GET /api/purchases/[id] — cek status pesanan
import { ok, bad, fail, publicView } from '@/lib/api';
import { getPurchase } from '@/lib/store';

export async function GET(request, { params }) {
  try {
    const { id } = params;
    if (!id) return bad('ID pesanan wajib diisi.');
    const purchase = await getPurchase(id);
    if (!purchase) return bad('Pesanan tidak ditemukan. Periksa kembali ID-nya.', 404);
    return ok({ purchase: publicView(purchase) });
  } catch (error) {
    return fail(error);
  }
}
