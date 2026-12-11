// ============================================================
// RAPiKAN — Smoke test full-stack (tanpa dependency tambahan)
// Jalankan server dulu: npm run build && npm start
// Lalu: npm run smoke
// Env: BASE_URL (default http://localhost:3000), ADMIN_TOKEN (default admin-demo)
// ============================================================
const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const ADMIN = process.env.ADMIN_TOKEN || 'admin-demo';

let passed = 0, failed = 0;

async function call(label, path, options = {}, expect = {}) {
  try {
    const res = await fetch(BASE + path, options);
    const type = res.headers.get('content-type') || '';
    const data = type.includes('application/json') ? await res.json() : null;
    const problems = [];
    if (expect.status && res.status !== expect.status) problems.push(`status ${res.status} != ${expect.status}`);
    if (expect.ok === true && !data?.ok) problems.push('ok bukan true');
    if (expect.ok === false && data?.ok !== false) problems.push('ok bukan false');
    if (problems.length) throw new Error(problems.join(', '));
    console.log(`  ✓ ${label} (${res.status})`);
    passed++;
    return { res, data };
  } catch (err) {
    console.error(`  ✗ ${label}: ${err.message}`);
    failed++;
    return { res: null, data: null };
  }
}

const json = (body, extraHeaders = {}) => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json', ...extraHeaders },
  body: JSON.stringify(body),
});

console.log(`Smoke test RAPiKAN → ${BASE}\n`);

/* 1. Kesehatan & konfigurasi */
const health = await call('GET /api/health', '/api/health', {}, { status: 200, ok: true });
console.log(`     mode penyimpanan: ${health.data?.database || '?'}`);
await call('GET /api/config', '/api/config', {}, { status: 200, ok: true });

/* 2. Buat pesanan */
const created = await call('POST /api/purchases', '/api/purchases',
  json({ name: 'Smoke Test', contact: 'smoke@example.com', method: 'qris' }),
  { status: 201, ok: true });
const id = created.data?.purchase?.id;
if (!id) { console.error('  ✗ Tidak ada ID pesanan — hentikan smoke test.'); process.exit(1); }
console.log(`     id pesanan: ${id}`);

/* 3. Cek status awal + kirim bukti */
await call('GET /api/purchases/[id]', `/api/purchases/${encodeURIComponent(id)}`, {}, { status: 200, ok: true });
await call('POST /api/purchases/[id]/proof', `/api/purchases/${encodeURIComponent(id)}/proof`,
  json({ proofNote: 'Smoke test: bukti transfer Rp25.000' }), { status: 200, ok: true });

/* 4. Keamanan admin & verifikasi */
await call('GET /api/admin/purchases tanpa token (harus 401)', '/api/admin/purchases',
  { headers: { 'x-admin-token': 'salah' } }, { status: 401, ok: false });
await call('GET /api/admin/purchases dengan token', '/api/admin/purchases',
  { headers: { 'x-admin-token': ADMIN } }, { status: 200, ok: true });
const verified = await call('POST /api/admin/verify', '/api/admin/verify',
  json({ id, action: 'verifikasi' }, { 'x-admin-token': ADMIN }), { status: 200, ok: true });
const code = verified.data?.purchase?.licenseCode;
if (!code || !/^RK-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code)) {
  console.error('  ✗ Kode lisensi tidak valid dibuat.'); failed++;
} else {
  console.log(`  ✓ Format kode lisensi (${code})`); passed++;
}

/* 5. Cek lisensi & akses web app responsif (bukan APK) */
await call('POST /api/licenses/check', '/api/licenses/check',
  json({ licenseCode: code || 'RK-AAAA-AAAA' }), { status: 200, ok: true });
await call('GET /akses?kode=...', '/akses?kode=' + encodeURIComponent(code || ''), {}, { status: 200 });
const appRes = await call('GET /app/index.html', '/app/index.html', {}, { status: 200 });
if (appRes.res) {
  try {
    const html = await appRes.res.text();
    const mobile = html.includes('name="viewport"');
    const lisensi = html.includes('rp-lisensi');
    if (mobile && lisensi) { console.log('  ✓ Web app mobile-friendly + badge lisensi'); passed++; }
    else { console.error(`  ✗ Web app: viewport=${mobile}, badge lisensi=${lisensi}`); failed++; }
  } catch (e) { console.error(`  ✗ Gagal membaca /app/index.html: ${e.message}`); failed++; }
}

console.log(`\nHasil: ${passed} lulus, ${failed} gagal`);
process.exit(failed ? 1 : 0);
