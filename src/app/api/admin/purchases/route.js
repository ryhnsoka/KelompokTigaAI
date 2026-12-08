// GET /api/admin/purchases — daftar semua pesanan (khusus admin)
import { ok, fail, isAdmin, adminView } from '@/lib/api';
import { listPurchases } from '@/lib/store';

/* Selalu dinamis: membaca header x-admin-token */
export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    if (!isAdmin(request)) return ok({ purchases: [], error: 'Token admin tidak valid.' }, 401);
    const purchases = await listPurchases();
    return ok({ purchases: purchases.map(adminView) });
  } catch (error) {
    return fail(error);
  }
}
