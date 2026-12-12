// POST /api/purchases/[id]/proof — kirim bukti pembayaran
import { ok, bad, fail, publicView } from '@/lib/api';
import { getPurchase, saveProof, STATUS } from '@/lib/store';

const MAX_IMAGE_CHARS = 1_500_000; // ~1.5 juta karakter data URL (~1.1 MB gambar)

export async function POST(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json().catch(() => ({}));
    const proofNote = String(body.proofNote || '').trim();
    let proofImage = body.proofImage ? String(body.proofImage) : null;

    if (proofNote.length > 500) return bad('Catatan bukti maks. 500 karakter.');
    if (proofImage) {
      if (!proofImage.startsWith('data:image/')) return bad('Format gambar bukti harus data URL (data:image/...).');
      if (proofImage.length > MAX_IMAGE_CHARS) return bad('Ukuran gambar bukti terlalu besar (maks. ~1 MB).');
    } else if (!proofNote) {
      return bad('Sertakan catatan bukti atau lampirkan gambar bukti pembayaran.');
    }

    const existing = await getPurchase(id);
    if (!existing) return bad('Pesanan tidak ditemukan. Periksa kembali ID-nya.', 404);
    if (existing.status === STATUS.TERVERIFIKASI) return bad('Pesanan ini sudah terverifikasi.', 409);
    if (existing.status === STATUS.DITOLAK) return bad('Pesanan ini sudah ditolak admin.', 409);

    const updated = await saveProof(id, { proofNote, proofImage });
    return ok({ purchase: publicView(updated) });
  } catch (error) {
    return fail(error);
  }
}
