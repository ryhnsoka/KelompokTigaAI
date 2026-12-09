'use client';

/* ============================================================
   RAPiKAN — Halaman Unduh (/unduh)
   Kode lisensi divalidasi lewat /api/licenses/check (database atau memori).
   Setelah valid & status "terverifikasi", tombol unduh APK muncul.
   ============================================================ */
import { useEffect, useState } from 'react';

export default function UnduhPage() {
  const [code, setCode] = useState('');
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  /* Baca ?kode= dari URL (dihindari useSearchParams agar tidak butuh Suspense) */
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('kode') || '';
    if (fromUrl) { setCode(fromUrl.toUpperCase()); check(fromUrl); }
  }, []);

  async function check(value) {
    const kode = String(value || '').trim().toUpperCase();
    if (!kode) return;
    setBusy(true); setResult(null);
    try {
      const res = await fetch('/api/licenses/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ licenseCode: kode }),
      });
      const data = await res.json();
      setResult(data.ok ? data.license : { valid: false, error: data.error || 'Kode tidak valid.' });
    } catch (e) {
      setResult({ valid: false, error: 'Tidak dapat menghubungi server. Coba lagi.' });
    } finally {
      setBusy(false);
    }
  }

  const bisaUnduh = result && result.valid && result.status === 'terverifikasi';

  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a className="rlogo" href="/" aria-label="Beranda RAPiKAN">
            <svg className="lgm" viewBox="0 0 34 27" aria-hidden="true"><path d="M2 5q0-3 3-3h8l3 3h13q3 0 3 3v14q0 3-3 3H5q-3 0-3-3z" fill="#ffd97d" stroke="#111" strokeWidth="2"/></svg>
            RAPi<b style={{ color: '#ff4fa0' }}>KAN</b>
          </a>
          <nav aria-label="Navigasi">
            <ul>
              <li><a href="/">Beranda</a></li>
              <li><a href="/beli">Beli</a></li>
              <li><a href="/app/index.html">Coba Web</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <section className="sec-band">
        <div className="wrap narrow center">
          <span className="orb" style={{ '--oc': '#4fb43c' }}>⬇ Unduhan Resmi</span>
          <h1 style={{ fontWeight: 900, fontSize: 'clamp(32px,5vw,52px)', marginTop: 14 }}>
            Unduh <em>RAPiKAN</em>
          </h1>
          <p className="sub">Masukkan kode lisensi yang Anda terima setelah pembayaran terverifikasi.
            Kode hanya berlaku untuk pesanan yang sudah diverifikasi admin.</p>

          <article className="card" style={{ maxWidth: 620, margin: '28px auto 0' }}>
            <h3>🔑 Verifikasi kode lisensi</h3>
            <form onSubmit={(e) => { e.preventDefault(); check(code); }} style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
              <input
                className="in" style={{ flex: '1 1 260px' }} value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="RK-XXXX-XXXX" maxLength={11} aria-label="Kode lisensi"
              />
              <button type="submit" className="btn-sm dark" disabled={busy || !code.trim()}>
                {busy ? 'Memeriksa…' : 'Periksa'}
              </button>
            </form>

            {result && !bisaUnduh && (
              <p className="msg err" style={{ marginTop: 14 }}>
                {result.error || 'Kode belum aktif. Pastikan pembayaran sudah diverifikasi admin.'}
              </p>
            )}

            {bisaUnduh && (
              <div style={{ marginTop: 18 }}>
                <p style={{ fontSize: 13.5, margin: '0 0 8px' }}>
                  Lisensi aktif untuk <b>{result.name || 'pembeli'}</b> · {result.licenseCode || code}
                </p>
                <a className="btn-lg" href="/download/RapiKan-debug.apk" download>
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16"/></svg>
                  <span><small>Android · File APK</small><b>Unduh RAPiKAN</b></span>
                </a>
                <p className="note">Saat memasang, Android mungkin meminta izin “sumber tidak dikenal” —
                  izinkan hanya untuk file ini. Unduh versi Web gratis di <a href="/app/index.html">/app</a>.</p>
              </div>
            )}
          </article>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} Kelompok Tiga AI — Bayar sekali, tanpa langganan.</span>
          <nav aria-label="Tautan footer"><a href="/beli">Beli</a> · <a href="/">Beranda</a></nav>
        </div>
      </footer>
    </>
  );
}
