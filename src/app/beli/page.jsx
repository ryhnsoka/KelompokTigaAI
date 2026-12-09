'use client';

/* ============================================================
   RAPiKAN — Halaman Pembelian (full-stack)
   Alur: buat pesanan (API) → bayar → kirim bukti (API) →
   verifikasi admin → terima kode lisensi.
   Tanpa DATABASE_URL, API otomatis memakai mode memori.
   ============================================================ */
import { useEffect, useState } from 'react';

const STATUS_LABEL = {
  menunggu_pembayaran: 'Menunggu pembayaran',
  menunggu_verifikasi: 'Menunggu verifikasi admin',
  terverifikasi: 'Terverifikasi ✓',
  ditolak: 'Ditolak',
};

/* Konfigurasi fallback bila /api/config tidak terjangkau */
const CONFIG_DEFAULT = {
  hargaIdr: 25000,
  hargaLabel: 'Rp25.000',
  whatsapp: '6281234567890',
  rekening: [
    { bank: 'Bank BCA', nomor: '1234567890', atasNama: 'Admin RapiKan' },
    { bank: 'DANA / GoPay', nomor: '0812-3456-7890', atasNama: 'Admin RapiKan' },
  ],
  adminTokenDemo: true,
};

export default function BeliPage() {
  const [config, setConfig] = useState(CONFIG_DEFAULT);
  const [dbMode, setDbMode] = useState(null);

  /* Form pesanan */
  const [nama, setNama] = useState('');
  const [kontak, setKontak] = useState('');
  const [metode, setMetode] = useState('transfer');

  /* Pesanan aktif */
  const [order, setOrder] = useState(null);
  const [proofNote, setProofNote] = useState('');
  const [proofImage, setProofImage] = useState(null);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  /* Cek status pesanan lama */
  const [cekId, setCekId] = useState('');
  const [cekResult, setCekResult] = useState(null);

  useEffect(() => {
    /* Tahun footer */
    const thn = document.getElementById('thn');
    if (thn) thn.textContent = new Date().getFullYear();
    /* Ambil konfigurasi + status mode penyimpanan dari server */
    (async () => {
      try {
        const r = await fetch('/api/config');
        const j = await r.json();
        if (j.ok && j.config) setConfig(j.config);
      } catch (e) { /* pakai fallback */ }
      try {
        const r2 = await fetch('/api/health');
        const j2 = await r2.json();
        if (j2.ok) setDbMode(j2.database);
      } catch (e) { /* abaikan */ }
    })();
  }, []);

  async function buatPesanan(e) {
    e.preventDefault();
    setError(''); setInfo(''); setBusy(true);
    try {
      const r = await fetch('/api/purchases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nama, contact: kontak, method: metode }),
      });
      const j = await r.json();
      if (!j.ok) { setError(j.error || 'Gagal membuat pesanan.'); return; }
      setOrder(j.purchase);
      setInfo('Pesanan dibuat! Simpan ID pesanan Anda, lalu lakukan pembayaran.');
    } catch (e) {
      setError('Tidak dapat menghubungi server. Coba lagi.');
    } finally {
      setBusy(false);
    }
  }
  async function kirimBukti(e) {
    e.preventDefault();
    if (!order) return;
    setError(''); setInfo(''); setBusy(true);
    try {
      const r = await fetch(`/api/purchases/${order.id}/proof`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ proofNote, proofImage }),
      });
      const j = await r.json();
      if (!j.ok) { setError(j.error || 'Gagal mengirim bukti.'); return; }
      setOrder(j.purchase);
      setProofNote(''); setProofImage(null);
      setInfo('Bukti terkirim! Tunggu verifikasi admin, lalu cek status kembali.');
    } catch (e) {
      setError('Tidak dapat menghubungi server. Coba lagi.');
    } finally {
      setBusy(false);
    }
  }

  async function cekStatus(e) {
    e && e.preventDefault();
    setError(''); setInfo(''); setBusy(true);
    try {
      const r = await fetch(`/api/purchases/${cekId.trim()}`);
      const j = await r.json();
      if (!j.ok) { setError(j.error || 'Pesanan tidak ditemukan.'); setCekResult(null); return; }
      setCekResult(j.purchase);
      if (order && j.purchase.id === order.id) setOrder(j.purchase);
    } catch (e) {
      setError('Tidak dapat menghubungi server. Coba lagi.');
    } finally {
      setBusy(false);
    }
  }

  function onPickImage(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > 1024 * 1024) { setError('Gambar maksimal 1 MB. Kompres dulu atau kirim via WhatsApp.'); return; }
    const reader = new FileReader();
    reader.onload = () => setProofImage(String(reader.result));
    reader.readAsDataURL(file);
  }

  async function salin(text, btn) {
    const done = () => { const t = btn.textContent; btn.textContent = 'Tersalin ✓'; setTimeout(() => (btn.textContent = t), 1400); };
    try {
      await navigator.clipboard.writeText(text);
      done();
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e2) {}
      document.body.removeChild(ta);
    }
  }

  function waBukti() {
    const pesan =
      'Halo admin RAPiKAN! Saya ingin membeli RAPiKAN (sekali bayar ' + config.hargaLabel + ').' +
      (order ? '\nID Pesanan: ' + order.id : '') +
      '\nNama saya: ' + (order ? order.name : '_isi nama_') +
      '\nMetode bayar: ' + (order ? order.method : '_QRIS / transfer_') +
      '\nBukti pembayaran: (lampirkan foto/screenshot di chat ini)';
    window.open('https://wa.me/' + config.whatsapp + '?text=' + encodeURIComponent(pesan), '_blank', 'noopener');
  }

  function statusBadge(status) {
    return <span className={'status-badge st-' + status}>{STATUS_LABEL[status] || status}</span>;
  }
  return (
    <>
      <a className="skip" href="#utama">Lewati ke konten utama</a>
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
              <span className="mode-badge" title="Mode penyimpanan data pesanan">
                <span className={'dot ' + (dbMode.startsWith('postgres') ? 'on' : 'off')}></span>
                {dbMode.startsWith('postgres') ? 'Database aktif' : 'Mode memori'}
              </span>
            )}
            <a className="btn-sm" href="/">← Beranda</a>
          </div>
        </div>
      </header>

      <main id="utama">
        {/* ============ HERO PEMBELIAN ============ */}
        <section className="hero" style={{ paddingBottom: 20 }}>
          <div className="wrap center">
            <span className="orb" style={{ '--oc': '#ff4fa0' }}>✦ Sekali Bayar · Selamanya ✦</span>
            <h1 style={{ fontWeight: 900, fontSize: 'clamp(30px,5vw,46px)', marginTop: 14 }}>Beli RAPiKAN</h1>
            <div className="price-card amount" style={{ fontSize: 'clamp(42px,7vw,64px)', fontWeight: 900, letterSpacing: '-.03em', lineHeight: 1, marginTop: 12 }}>
              {config.hargaLabel}
            </div>
            <div style={{ fontWeight: 700, color: '#666', marginTop: 6 }}>sekali bayar · bukan per bulan · tanpa langganan</div>
          </div>
        </section>

        <div className="wrap narrow">
          {error && <div className="msg err">{error}</div>}
          {info && <div className="msg info">{info}</div>}

          {/* ============ METODE PEMBAYARAN ============ */}
          <div className="pay" style={{ textAlign: 'left' }}>
            <article className="card">
              <h3>💳 Metode pembayaran</h3>
              <p style={{ fontSize: 13.5, color: '#444', margin: '4px 0 12px' }}>
                Transfer ke salah satu rekening di bawah, atau pindai QRIS.
              </p>
              {config.rekening.map((r, i) => (
                <div className="acc" key={i}>
                  <div>
                    <b>{r.bank} · {r.nomor}</b>
                    <small>a.n. {r.atasNama}</small>
                  </div>
                  <button type="button" className="copy" onClick={(e) => salin(r.bank + ' - ' + r.nomor + ' a.n. ' + r.atasNama, e.currentTarget)}>Salin</button>
                </div>
              ))}
              <p className="note">
                * Nomor rekening di atas adalah <b>contoh prototype</b> — atur lewat Environment Variables
                (REKENING_*) di Vercel sebelum digunakan sungguhan.
              </p>
            </article>
            <article className="card">
              <h3>📱 QRIS</h3>
              <div className="qris">
                <div className="tile" role="img" aria-label="Placeholder kode QRIS"></div>
                <small>Gambar QRIS asli dapat ditempel menggantikan placeholder ini.</small>
              </div>
            </article>
          </div>
          {/* ============ 1. BUAT PESANAN ============ */}
          <div className="pay" style={{ marginTop: 0, textAlign: 'left' }}>
            <article className="card plain">
              <h3>1️⃣ Buat pesanan</h3>
              {!order ? (
                <form onSubmit={buatPesanan}>
                  <label className="lb" htmlFor="nama">Nama lengkap</label>
                  <input id="nama" className="in field" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="mis. Iqbal" maxLength={80} required />
                  <label className="lb" htmlFor="kontak">Kontak (WhatsApp / email)</label>
                  <input id="kontak" className="in field" value={kontak} onChange={(e) => setKontak(e.target.value)} placeholder="mis. 0812xxxxxxx atau email" maxLength={80} required />
                  <label className="lb" htmlFor="metode">Metode pembayaran</label>
                  <select id="metode" className="in field" value={metode} onChange={(e) => setMetode(e.target.value)}>
                    <option value="transfer">Transfer Bank</option>
                    <option value="qris">QRIS</option>
                  </select>
                  <button type="submit" className="btn-sm dark" style={{ marginTop: 16, width: '100%' }} disabled={busy}>
                    {busy ? 'Memproses…' : 'Buat Pesanan · ' + config.hargaLabel}
                  </button>
                </form>
              ) : (
                <div>
                  <p style={{ fontSize: 14 }}>ID pesanan Anda:</p>
                  <span className="order-id">{order.id}</span>
                  <p style={{ fontSize: 13.5, color: '#444', marginTop: 10 }}>
                    Akses: {order.name} ({order.contact}) · {STATUS_LABEL[order.status]}
                  </p>
                  <p className="note">Simpan ID ini untuk cek status pesanan kapan pun.</p>
                </div>
              )}
            </article>

            {/* ============ 2. KIRIM BUKTI ============ */}
            <article className="card plain">
              <h3>2️⃣ Kirim bukti pembayaran</h3>
              {!order ? (
                <p style={{ fontSize: 13.5, color: '#666' }}>Buat pesanan dulu, lalu unggah bukti di sini.</p>
              ) : (
                <form onSubmit={kirimBukti}>
                  <label className="lb" htmlFor="proof">Foto/screenshot bukti transfer (opsional, maks 1 MB)</label>
                  <input id="proof" type="file" accept="image/*" className="in field" style={{ padding: '8px 10px' }} onChange={onPickImage} />
                  {proofImage && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '8px 0' }}>
                      <img src={proofImage} alt="Pratinjau bukti" style={{ width: 70, height: 70, objectFit: 'cover', border: '1.5px solid var(--ink)', borderRadius: 10 }} />
                      <button type="button" className="copy" onClick={() => setProofImage(null)}>Hapus gambar</button>
                    </div>
                  )}
                  <label className="lb" htmlFor="note">Catatan bukti (opsional)</label>
                  <textarea id="note" className="in field" value={proofNote} onChange={(e) => setProofNote(e.target.value)} placeholder="mis. Transfer BCA 25.000 tgl 9 Des, a.n. Iqbal" maxLength={500} />
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
                    <button type="submit" className="btn-sm dark" disabled={busy}>{busy ? 'Mengirim…' : 'Kirim Bukti'}</button>
                    <button type="button" className="btn-sm" onClick={waBukti}>Kirim via WhatsApp</button>
                  </div>
                  <p className="note">Verifikasi tetap dilakukan admin. Status pesanan bisa Anda pantau di bawah.</p>
                </form>
              )}
            </article>
          </div>
          {/* ============ 3. STATUS PESANAN ============ */}
          <article className="card plain" style={{ marginTop: 0, textAlign: 'left' }}>
            <h3>3️⃣ Status pesanan &amp; kode lisensi</h3>
            <form onSubmit={cekStatus} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <input className="in" style={{ flex: '1 1 240px' }} value={cekId} onChange={(e) => setCekId(e.target.value)} placeholder="Tempel ID pesanan, mis. rpk_abc123" />
              <button type="submit" className="btn-sm" disabled={busy || !cekId.trim()}>Cek Status</button>
            </form>
            {(cekResult || order) && (
              <div style={{ marginTop: 14 }}>
                {(() => {
                  const o = cekResult || order;
                  return (
                    <div>
                      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                        <span className="order-id">{o.id}</span>
                        {statusBadge(o.status)}
                      </div>
                      <p style={{ fontSize: 13.5, color: '#444', marginTop: 8 }}>
                        {o.name} · {o.method} · {config.hargaLabel}
                      </p>
                      {o.status === 'terverifikasi' && o.licenseCode ? (
                        <div style={{ marginTop: 10 }}>
                          <p style={{ fontSize: 13, fontWeight: 700, margin: '0 0 6px' }}>Kode lisensi Anda (sekali bayar, aktif selamanya):</p>
                          <span className="lic">{o.licenseCode}</span>
                          <p className="note">Gunakan kode ini untuk membuka aplikasi web. Simpan baik-baik, jangan dibagikan.</p>
                          <a className="btn-sm dark" href={'/akses?kode=' + encodeURIComponent(o.licenseCode)} style={{ marginTop: 10 }}>✨ Buka Web App →</a>
                        </div>
                      ) : o.status === 'ditolak' ? (
                        <p className="msg err" style={{ marginTop: 10 }}>Pesanan ditolak admin. Hubungi kami via WhatsApp untuk bantuan.</p>
                      ) : (
                        <p className="msg info" style={{ marginTop: 10 }}>
                          {o.status === 'menunggu_pembayaran'
                            ? 'Lakukan pembayaran lalu kirim bukti di atas.'
                            : 'Bukti diterima. Admin akan memverifikasi — cek kembali di sini sesekali.'}
                        </p>
                      )}
                    </div>
                  );
                })()}
              </div>
            )}
          </article>
        </div>
      </main>

      <footer>
        <div className="wrap">
          <span>© <span id="thn">2026</span> Kelompok Tiga AI — Bisnis Digital</span>
          <span style={{ display: 'flex', gap: 18 }}>
            <a href="/">Beranda</a>
            <a href="/app/index.html">Coba Web</a>
            <a href="/admin">Admin</a>
            <a href="https://github.com/ryhnsoka/KelompokTigaAI" target="_blank" rel="noopener">GitHub</a>
          </span>
        </div>
      </footer>
    </>
  );
}
