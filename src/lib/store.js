// ============================================================
// Store pembelian — abstraksi penyimpanan dengan dua backend:
//   1) PostgreSQL (Prisma)   : dipakai bila DATABASE_URL tersedia
//   2) Memori (fallback)     : tanpa konfigurasi; data hilang saat restart
// Kedua backend mengembalikan bentuk objek "purchase" yang sama persis.
// ============================================================
import { getPrisma, hasDatabase } from './prisma';
import crypto from 'crypto';

export const STATUS = {
  MENUNGGU_BAYAR: 'menunggu_pembayaran',
  MENUNGGU_VERIFIKASI: 'menunggu_verifikasi',
  TERVERIFIKASI: 'terverifikasi',
  DITOLAK: 'ditolak',
};

/* ---------------- Fallback memori ---------------- */
const mem = new Map();

function genId() {
  return 'rpk_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function genLicenseCode() {
  const ab = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // tanpa huruf/karakter mudah tertukar
  const pick = (n) =>
    Array.from(crypto.randomBytes(n))
      .map((b) => ab[b % ab.length])
      .join('');
  return 'RK-' + pick(4) + '-' + pick(4);
}

/* ---------------- API Store ---------------- */

/** Buat pesanan pembelian baru. */
export async function createPurchase({ name, contact, method }) {
  if (hasDatabase()) {
    const prisma = getPrisma();
    return prisma.purchase.create({ data: { name, contact, method } });
  }
  const now = new Date().toISOString();
  const p = {
    id: genId(),
    name,
    contact,
    method,
    status: STATUS.MENUNGGU_BAYAR,
    proofNote: null,
    proofImage: null,
    licenseCode: null,
    priceIdr: 25000,
    createdAt: now,
    updatedAt: now,
    verifiedAt: null,
  };
  mem.set(p.id, p);
  return { ...p };
}

/** Ambil satu pesanan (null bila tidak ada). */
export async function getPurchase(id) {
  if (hasDatabase()) {
    const prisma = getPrisma();
    return prisma.purchase.findUnique({ where: { id } });
  }
  const p = mem.get(id);
  return p ? { ...p } : null;
}

/** Simpan bukti pembayaran (menandai pesanan menunggu verifikasi). */
export async function saveProof(id, { proofNote, proofImage }) {
  if (hasDatabase()) {
    const prisma = getPrisma();
    return prisma.purchase.update({
      where: { id },
      data: { proofNote, proofImage, status: STATUS.MENUNGGU_VERIFIKASI },
    });
  }
  const p = mem.get(id);
  if (!p) return null;
  p.proofNote = proofNote;
  p.proofImage = proofImage || null;
  p.status = STATUS.MENUNGGU_VERIFIKASI;
  p.updatedAt = new Date().toISOString();
  return { ...p };
}

/** Daftar semua pesanan (terbaru dulu) untuk dashboard admin. */
export async function listPurchases(limit = 200) {
  if (hasDatabase()) {
    const prisma = getPrisma();
    return prisma.purchase.findMany({ orderBy: { createdAt: 'desc' }, take: limit });
  }
  return Array.from(mem.values())
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, limit)
    .map((p) => ({ ...p }));
}

/**
 * Verifikasi / tolak pesanan oleh admin.
 * action: "verifikasi" | "tolak"
 */
export async function reviewPurchase(id, action) {
  if (hasDatabase()) {
    const prisma = getPrisma();
    const existing = await prisma.purchase.findUnique({ where: { id } });
    if (!existing) return { notFound: true };
    if (action === 'tolak') {
      return prisma.purchase.update({
        where: { id },
        data: { status: STATUS.DITOLAK },
      });
    }
    // verifikasi — kode lisensi dibuat sekali dan dipertahankan
    if (existing.licenseCode) return existing;
    return prisma.purchase.update({
      where: { id },
      data: { status: STATUS.TERVERIFIKASI, licenseCode: genLicenseCode(), verifiedAt: new Date() },
    });
  }

  // mode memori
  const p = mem.get(id);
  if (!p) return { notFound: true };
  if (action === 'tolak') {
    p.status = STATUS.DITOLAK;
    p.updatedAt = new Date().toISOString();
    return { ...p };
  }
  if (!p.licenseCode) {
    p.licenseCode = genLicenseCode();
    p.verifiedAt = new Date().toISOString();
  }
  p.status = STATUS.TERVERIFIKASI;
  p.updatedAt = new Date().toISOString();
  return { ...p };
}

/** Periksa kode lisensi (untuk pembeli memastikan lisensinya aktif). */
export async function checkLicense(code) {
  if (hasDatabase()) {
    const prisma = getPrisma();
    const p = await prisma.purchase.findUnique({ where: { licenseCode: code } });
    return p ? { valid: true, status: p.status, verifiedAt: p.verifiedAt, name: p.name } : { valid: false };
  }
  for (const p of mem.values()) {
    if (p.licenseCode === code) {
      return { valid: true, status: p.status, verifiedAt: p.verifiedAt, name: p.name };
    }
  }
  return { valid: false };
}
