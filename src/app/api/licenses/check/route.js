// POST /api/licenses/check — periksa keabsahan kode lisensi
// Body: { licenseCode: "RK-XXXX-XXXX" }
import { ok, bad, fail } from '@/lib/api';
import { checkLicense } from '@/lib/store';

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const code = String(body.licenseCode || '').trim().toUpperCase();
    if (!code) return bad('Kode lisensi wajib diisi.');
    const result = await checkLicense(code);
    return ok({ license: result });
  } catch (error) {
    return fail(error);
  }
}
