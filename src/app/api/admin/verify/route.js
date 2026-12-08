// POST /api/admin/verify — verifikasi atau tolak pesanan (khusus admin)
// Body: { id, action: "verifikasi" | "tolak" }
import { ok, bad, fail, isAdmin, publicView } from '@/lib/api';
import { reviewPurchase } from '@/lib/store';

export async function POST(request) {
  try {
    if (!isAdmin(request)) return bad('Token admin tidak valid. Kirim header x-admin-token.', 401);
    const body = await request.json().catch(() => ({}));
    const id = String(body.id || '').trim();
    const action = String(body.action || '').trim().toLowerCase();

    if (!id) return bad('ID pesanan wajib diisi.');
    if (!['verifikasi', 'tolak'].includes(action)) return bad('action harus "verifikasi" atau "tolak".');

    const result = await reviewPurchase(id, action);
    if (result.notFound) return bad('Pesanan tidak ditemukan.', 404);
    return ok({ purchase: publicView(result) });
  } catch (error) {
    return fail(error);
  }
}
