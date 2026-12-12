// ============================================================
// Helper respons API yang seragam untuk semua route.
// ============================================================
import { NextResponse } from 'next/server';
import { hasDatabase } from './prisma';

export function ok(data, status = 200) {
  return NextResponse.json({ ok: true, ...data }, { status });
}

export function bad(message, status = 400) {
  return NextResponse.json({ ok: false, error: message }, { status });
}

export function fail(error) {
  console.error('[api]', error);
  return NextResponse.json(
    {
      ok: false,
      error: hasDatabase()
        ? 'Database tidak dapat dihubungi. Periksa DATABASE_URL dan pastikan skema sudah diterapkan (npx prisma db push).'
        : 'Terjadi kesalahan internal.',
    },
    { status: 503 }
  );
}

/** Cek header x-admin-token terhadap ADMIN_TOKEN (fallback demo: "admin-demo"). */
export function isAdmin(request) {
  const token = request.headers.get('x-admin-token') || '';
  const expected = process.env.ADMIN_TOKEN || 'admin-demo';
  return token && token === expected;
}

/** View "publik" satu pesanan (tanpa field internal yang tidak perlu). */
export function publicView(p) {
  if (!p) return null;
  return {
    id: p.id,
    name: p.name,
    contact: p.contact,
    method: p.method,
    status: p.status,
    proofNote: p.proofNote,
    hasProofImage: Boolean(p.proofImage),
    licenseCode: p.licenseCode,
    priceIdr: p.priceIdr,
    createdAt: p.createdAt,
    verifiedAt: p.verifiedAt,
  };
}

/** View untuk admin (termasuk ukuran bukti gambar). */
export function adminView(p) {
  return {
    ...publicView(p),
    proofImageSize: p.proofImage ? p.proofImage.length : 0,
  };
}
