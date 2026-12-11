#!/usr/bin/env node
'use strict';

/**
 * Buat kode lisensi lifetime BagiRata.
 *
 * Pemakaian:
 *   LICENSE_SECRET="rahasia-minimal-16-karakter" node scripts/generate-license.cjs "Nama Pembeli" "ORDER-001"
 *
 * Secret harus sama dengan environment variable LICENSE_SECRET di Vercel.
 * Jangan commit secret ke repository.
 */

const crypto = require('crypto');

const name = (process.argv[2] || '').trim();
const order = (process.argv[3] || '').trim() || 'manual-' + Date.now();
const secret = process.env.LICENSE_SECRET || '';

if (!name) {
  console.error('Nama pembeli wajib diisi.');
  console.error('Contoh: node scripts/generate-license.cjs "Aufa" "INV-001"');
  process.exit(1);
}
if (!secret || secret.length < 16) {
  console.error('LICENSE_SECRET wajib diisi dan minimal 16 karakter.');
  console.error('Contoh: LICENSE_SECRET="ganti-dengan-secret-panjang" node scripts/generate-license.cjs "Aufa" "INV-001"');
  process.exit(1);
}

const payload = Buffer.from(JSON.stringify({
  v: 1,
  n: name.slice(0, 80),
  o: order.slice(0, 40),
  t: new Date().toISOString()
})).toString('base64')
  .replace(/\+/g, '-')
  .replace(/\//g, '_')
  .replace(/=+$/, '');

const signature = crypto.createHmac('sha256', secret)
  .update(payload)
  .digest('hex')
  .slice(0, 32);

console.log(`BR1.${payload}.${signature}`);
