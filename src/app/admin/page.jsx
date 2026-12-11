'use client';

/* ============================================================
   RAPiKAN — Dashboard Admin
   Verifikasi/tolak pesanan pembelian. Autentikasi sederhana
   memakai ADMIN_TOKEN (kirim sebagai header x-admin-token).
   Untuk produksi: set ADMIN_TOKEN di Environment Variables Vercel.
   ============================================================ */
import { useEffect, useState } from 'react';

const STATUS_LABEL = {
  menunggu_pembayaran: 'Menunggu pembayaran',
  menunggu_verifikasi: 'Menunggu verifikasi',
  terverifikasi: 'Terverifikasi ✓',
  ditolak: 'Ditolak',
};

export default function AdminPage() {
  const [token, setToken] = useState('');
  const [masuk, setMasuk] = useState(false);
  const [purchases, setPurchases] = useState([]);
  const [dbMode, setDbMode] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState('semua');

  useEffect(() => {
    const thn = document.getElementById('thn');
    if (thn) thn.textContent = new Date().getFullYear();
    const saved = sessionStorage.getItem('rk-admin-token');
    if (saved) { setToken(saved); muat(saved); }
    fetch('/api/health').then((r) => r.json()).then((j) => j.ok && setDbMode(j.database)).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function muat(tok) {
    setBusy(true); setError('');
    try {
      const r = await fetch('/api/admin/purchases', { headers: { 'x-admin-token': tok } });
      const j = await r.json();
      if (r.status === 401) { setError(j.error || 'Token admin tidak valid.'); setMasuk(false); return; }
      setPurchases(j.purchases || []);
      setMasuk(true);
      sessionStorage.setItem('rk-admin-token', tok);
    } catch (e) {
      setError('Tidak dapat menghubungi server.');
    } finally {
      setBusy(false);
    }
  }

  async function aksi(id, action) {
    setBusy(true); setError('');
    try {
      const r = await fetch('/api/admin/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
        body: JSON.stringify({ id, action }),
      });
      const j = await r.json();
      if (!j.ok) { setError(j.error || 'Gagal memproses.'); return; }
      setPurchases((list) => list.map((p) => (p.id === id ? { ...p, ...j.purchase } : p)));
    } catch (e) {
      setError('Tidak dapat menghubungi server.');
    } finally {
      setBusy(false);
    }
  }
  const terfilter = filter === 'semua' ? purchases : purchases.filter((p) => p.status === filter);

  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a className="rlogo" href="/" aria-label="Kembali ke beranda RAPiKAN">
            <svg className="lgm" viewBox="0 0 34 27" aria-hidden="true">
              <path d="M2 5q0-3 3-3h8l3 3h13q3 0 3 3v14q0 3-3 3H5q-3 0-3-3z" fill="#ffd97d" stroke="#111" strokeWidth="2" />
            </svg>
            RAPi<b style={{ color: '#ff4fa0' }}>KAN</b>
          </a>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {dbMode && (
              <span className="mode-badge">
                <span className={'dot ' + (dbMode.startsWith('postgres') ? 'on' : 'off')}></span>
                {dbMode.startsWith('postgres') ? 'Database aktif' : 'Mode memori'}
              </span>
            )}
            <a className="btn-sm" href="/">← Beranda</a>
          </div>
        </div>
      </header>

      <main style={{ padding: '44px 0 70px' }}>
        <div className="wrap narrow center">
          <span className="orb" style={{ '--oc': '#ff4fa0' }}>Dashboard Admin</span>
          <h1 style={{ fontWeight: 900, fontSize: 'clamp(28px,4.5vw,42px)', marginTop: 12 }}>Verifikasi Pembelian</h1>
          <p className="sub">Periksa bukti pembayaran, lalu verifikasi untuk menerbitkan kode lisensi sekali bayar.</p>

          {error && <div className="msg err" style={{ textAlign: 'left' }}>{error}</div>}

          {!masuk ? (
            <form
              className="card plain"
              style={{ maxWidth: 420, margin: '26px auto 0', textAlign: 'left' }}
              onSubmit={(e) => { e.preventDefault(); muat(token); }}
            >
              <label className="lb" htmlFor="tok">Token admin</label>
              <input id="tok" type="password" className="in" value={token} onChange={(e) => setToken(e.target.value)} placeholder="ADMIN_TOKEN" required />
              <button type="submit" className="btn-sm dark" style={{ width: '100%', marginTop: 14 }} disabled={busy}>
                {busy ? 'Memeriksa…' : 'Masuk Dashboard'}
              </button>
              <p className="note">
                Nilai default demo: <code>admin-demo</code> — set <code>ADMIN_TOKEN</code> di Vercel untuk produksi.
              </p>
            </form>
          ) : (
            <div style={{ textAlign: 'left', marginTop: 26 }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 14 }}>
                {['semua', 'menunggu_verifikasi', 'menunggu_pembayaran', 'terverifikasi', 'ditolak'].map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={'copy' + (filter === f ? '' : '')}
                    style={filter === f ? { background: 'var(--yellow)' } : { background: '#fff' }}
                    onClick={() => setFilter(f)}
                  >
                    {f === 'semua' ? 'Semua' : STATUS_LABEL[f]}
                  </button>
                ))}
                <button type="button" className="copy" style={{ marginLeft: 'auto', background: '#fff' }} onClick={() => muat(token)} disabled={busy}>
                  Muat ulang
                </button>
              </div>

              {terfilter.length === 0 ? (
                <div className="card plain center" style={{ padding: '40px 20px' }}>
                  <p style={{ fontSize: 40, margin: 0 }}>🗂️</p>
                  <p>Belum ada pesanan pada filter ini.</p>
                </div>
              ) : (
                <div className="card plain">
                  {terfilter.map((p) => (
                    <div className="adm-row" key={p.id}>
                      <div className="adm-meta">
                        <b>{p.name}</b>
                        <small>{p.contact} · metode: {p.method} · {new Date(p.createdAt).toLocaleString('id-ID')}</small>
                        <small>ID: <code>{p.id}</code></small>
                        {p.proofNote && <small>Bukti: “{p.proofNote}”</small>}
                        {p.hasProofImage && (
                          <small>
                            Bukti gambar tersimpan ({Math.round(p.proofImageSize / 1024)} KB) —
                            <a href={`/api/purchases/${p.id}`} target="_blank" rel="noopener"> cek via API</a>
                          </small>
                        )}
                      </div>
                      <div className="adm-actions">
                        <span className={'status-badge st-' + p.status}>{STATUS_LABEL[p.status]}</span>
                        {p.licenseCode && <span className="lic" style={{ fontSize: 13, padding: '4px 10px' }}>{p.licenseCode}</span>}
                        {p.status !== 'terverifikasi' && (
                          <button type="button" className="copy" style={{ background: 'var(--mint)' }} disabled={busy} onClick={() => aksi(p.id, 'verifikasi')}>
                            Verifikasi
                          </button>
                        )}
                        {p.status !== 'ditolak' && (
                          <button type="button" className="copy" style={{ background: 'var(--pink)' }} disabled={busy} onClick={() => aksi(p.id, 'tolak')}>
                            Tolak
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <footer>
        <div className="wrap">
          <span>© <span id="thn">2026</span> Kelompok Tiga AI — Bisnis Digital</span>
          <span style={{ display: 'flex', gap: 18 }}>
            <a href="/">Beranda</a>
            <a href="/beli">Pembelian</a>
          </span>
        </div>
      </footer>
    </>
  );
}
