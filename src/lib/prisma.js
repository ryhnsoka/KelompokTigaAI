// ============================================================
// Singleton Prisma Client — dipakai hanya jika DATABASE_URL tersedia.
// Aplikasi tetap berjalan (mode memori) tanpa database.
// ============================================================
import { PrismaClient } from '@prisma/client';

const prismaSingleton = globalThis;

/** Apakah database dikonfigurasi? */
export function hasDatabase() {
  const url = process.env.DATABASE_URL;
  return Boolean(url && url.trim().length > 0);
}

/** Kembalikan PrismaClient (null bila tidak ada DATABASE_URL). */
export function getPrisma() {
  if (!hasDatabase()) return null;
  if (!prismaSingleton.__rapikanPrisma) {
    prismaSingleton.__rapikanPrisma = new PrismaClient();
  }
  return prismaSingleton.__rapikanPrisma;
}
