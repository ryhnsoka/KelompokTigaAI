// GET /api/health — status aplikasi & mode penyimpanan
import { ok } from '@/lib/api';
import { hasDatabase } from '@/lib/prisma';

/* Dinamis: selalu tampilkan waktu & mode penyimpanan terkini */
export const dynamic = 'force-dynamic';

export async function GET() {
  return ok({
    database: hasDatabase() ? 'postgres (prisma)' : 'memori (fallback tanpa DATABASE_URL)',
    time: new Date().toISOString(),
  });
}
