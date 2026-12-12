'use client';

/* ============================================================
   RAPiKAN — Landing Page (client component)
   Konten & gaya mengikuti versi statis sebelumnya; interaksi
   (burger, reveal-on-scroll, tahun footer, service worker) via useEffect.
   ============================================================ */
import { useEffect, useState } from 'react';

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: 'RAPiKAN', inLanguage: 'id', url: 'https://rapikan.vercel.app/' },
    {
      '@type': 'WebApplication',
      name: 'RAPiKAN',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web browser (responsif)',
      inLanguage: 'id',
      description:
        'Aplikasi administrasi pribadi: tugas & catatan, kotak sandi, loker dokumen, tagihan & pengingat, pinjaman, serta servis & perawatan kendaraan.',
      offers: { '@type': 'Offer', price: '25000', priceCurrency: 'IDR' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: 'Apa itu RAPiKAN?', acceptedAnswer: { '@type': 'Answer', text: 'RAPiKAN adalah aplikasi administrasi pribadi untuk merapikan tugas dan catatan, kotak sandi, loker dokumen, tagihan dan pengingat, catatan pinjaman, serta servis dan perawatan kendaraan, dalam satu tempat dan berbahasa Indonesia.' } },
        { '@type': 'Question', name: 'Berapa harganya dan apakah ada biaya lain?', acceptedAnswer: { '@type': 'Answer', text: 'Harganya Rp25.000 dengan pembayaran satu kali di awal. Tidak ada langganan bulanan atau tahunan, tidak ada paket FREE atau PLUS. Pembaruan versi tidak perlu dibayar ulang selama produk masih dipelihara.' } },
        { '@type': 'Question', name: 'Bagaimana cara membeli RAPiKAN?', acceptedAnswer: { '@type': 'Answer', text: 'Buka halaman pembelian, buat pesanan, bayar via QRIS atau transfer bank, kirim bukti, tunggu verifikasi admin, lalu terima kode lisensi dan buka aplikasi web RAPiKAN.' } },
        { '@type': 'Question', name: 'Bolehkah mencoba dulu sebelum membeli?', acceptedAnswer: { '@type': 'Answer', text: 'Boleh. Versi Web RAPiKAN bisa dicoba gratis langsung di browser tanpa memasang apa pun, dan data tersimpan di perangkat Anda.' } },
        { '@type': 'Question', name: 'Apakah data saya aman?', acceptedAnswer: { '@type': 'Answer', text: 'Catatan, sandi, dan foto disimpan di perangkat Anda, dan Kunci PIN 4 angka tersedia sebagai pilihan. Namun tidak ada sistem yang aman 100%.' } },
        { '@type': 'Question', name: 'Apakah RAPiKAN butuh internet?', acceptedAnswer: { '@type': 'Answer', text: 'Membuka halaman dan memvalidasi lisensi memerlukan internet. Setelah halaman aplikasi dimuat, mencatat data tidak memerlukan koneksi internet.' } },
        { '@type': 'Question', name: 'Apakah perlu memasang aplikasi atau APK?', acceptedAnswer: { '@type': 'Answer', text: 'Tidak. RAPiKAN adalah website responsif yang dibuka langsung di browser HP, tablet, atau laptop. Di HP, gunakan menu Tambahkan ke Layar Utama agar tampil seperti aplikasi — tidak ada file APK.' } },
        { '@type': 'Question', name: 'Perangkat apa saja yang didukung?', acceptedAnswer: { '@type': 'Answer', text: 'Semua perangkat dengan browser modern: Android, iPhone/iPad, dan komputer. Tampilan menyesuaikan ukuran layar.' } },
      ],
    },
  ],
};

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    /* Tahun footer otomatis */
    const thn = document.getElementById('thn');
    if (thn) thn.textContent = new Date().getFullYear();

    /* Animasi muncul saat scroll */
    let io = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('in');
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    } else {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
    }

    /* Daftarkan service worker (PWA) */
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    return () => io && io.disconnect();
  }, []);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <a className="skip" href="#utama">Lewati ke konten utama</a>

      {/* ============ NAVBAR ============ */}
      <header className="nav" id="topnav">
        <div className="wrap">
          <a className="rlogo" href="./" aria-label="RAPiKAN beranda">
            <svg className="lgm" viewBox="0 0 34 27" aria-hidden="true">
              <path d="M2 5q0-3 3-3h8l3 3h13q3 0 3 3v14q0 3-3 3H5q-3 0-3-3z" fill="#ffd97d" stroke="#111" strokeWidth="2" />
            </svg>
            RAPi<b style={{ color: '#ff4fa0' }}>KAN</b>
          </a>
          <nav aria-label="Navigasi utama">
            <ul>
              <li><a href="#modul">Modul</a></li>
              <li><a href="#cara-pakai">Cara Pakai</a></li>
              <li><a href="#privasi">Privasi</a></li>
              <li><a href="#harga">Harga</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="/app/index.html">Coba Web</a></li>
            </ul>
          </nav>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <a className="btn-sm" href="/beli" style={{ whiteSpace: 'nowrap' }}>Beli · Rp25.000</a>
            <button type="button" className="burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka menu" aria-expanded={menuOpen}>
              <i></i>
            </button>
          </div>
        </div>
      </header>
      <main id="utama">
        {/* ============ HERO ============ */}
        <section className="hero" aria-labelledby="h-hero">
          <div className="wrap">
            <div>
              <span className="orb" style={{ '--oc': '#ff4fa0' }}>✦ Aplikasi Administrasi Pribadi ✦</span>
              <h1 id="h-hero">Urusan pribadi Anda, <em>rapi</em> dalam satu genggaman.</h1>
              <p className="lead">
                Catatan, sandi, dokumen, tagihan, pinjaman, dan jadwal servis — semua dalam
                <b> satu aplikasi berbahasa Indonesia</b>. Bayar sekali, milik selamanya. Tanpa langganan, tanpa iklan.
              </p>
              <div className="store-row">
                <a className="btn-lg" href="/beli">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 7h12l1 13H5zM9 7a3 3 0 0 1 6 0" />
                  </svg>
                  <span><small>Website · Sekali bayar</small><b>Beli RAPiKAN</b></span>
                </a>
                <a className="btn-sm alt" href="/app/index.html">Coba versi Web gratis →</a>
              </div>
              <div className="chips">
                <span className="chip">Bayar sekali · Rp25.000</span>
                <span className="chip">Tanpa langganan</span>
                <span className="chip">Catatan di perangkat</span>
                <span className="chip">Gaya Y2K</span>
              </div>
            </div>
            <div className="stage" aria-hidden="true">
              <div className="blob"></div>
              <span className="float-f" style={{ '--c': '#a0c4ff', left: '6%', top: '10%', '--r': '-8deg' }}></span>
              <span className="float-f" style={{ '--c': '#b5e8b0', right: '4%', top: '22%', '--r': '8deg' }}></span>
              <span className="float-f" style={{ '--c': '#ffd97d', right: '10%', bottom: '8%', '--r': '6deg' }}></span>
              <span className="float-f" style={{ '--c': '#ffb7ce', left: '10%', bottom: '12%', '--r': '-6deg' }}></span>
              <div className="phone">
                <b className="m-hello">Halo! ✦</b>
                <p className="m-date">Rabu, 9 Desember 2026</p>
                <div className="m-id">
                  <span className="av">🙂</span>
                  <div>
                    <span className="bd">Kartu Rapi</span>
                    <small>NAMA</small><b className="v">Anda</b>
                    <small>CATATAN</small><b className="v">0 · belum diisi</b>
                  </div>
                </div>
                <div className="m-fold">
                  <span style={{ background: '#ffe3e6' }}>📝 Tugas &amp; Catatan</span>
                  <span style={{ background: '#fff3b8' }}>🔐 Kotak Sandi</span>
                  <span style={{ background: '#cdeec8' }}>📁 Loker Dokumen</span>
                  <span style={{ background: '#dcebff' }}>⏰ Tagihan</span>
                  <span style={{ background: '#f0e6ff' }}>🤝 Pinjaman</span>
                  <span style={{ background: '#ffe8df' }}>🛠️ Servis</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ PITA BERJALAN ============ */}
        <div className="band" aria-hidden="true">
          <div className="track">
            <span>✦ Bayar sekali, pakai selamanya</span><span>🔐 Tanpa iklan</span><span>📂 Data di perangkat Anda</span>
            <span>⏰ Pengingat jatuh tempo</span><span>🇮🇩 Bahasa Indonesia penuh</span><span>✦ Rp25.000 sekali bayar</span>
            <span>✦ Bayar sekali, pakai selamanya</span><span>🔐 Tanpa iklan</span><span>📂 Data di perangkat Anda</span>
            <span>⏰ Pengingat jatuh tempo</span><span>🇮🇩 Bahasa Indonesia penuh</span><span>✦ Rp25.000 sekali bayar</span>
          </div>
        </div>
        {/* ============ MODUL ============ */}
        <section className="sec-band" id="modul" aria-labelledby="h-modul">
          <div className="wrap center">
            <span className="orb" style={{ '--oc': '#4fb43c' }}>6 Modul Inti</span>
            <h2 className="title" id="h-modul">Semua urusan pribadi, <em>satu tempat</em></h2>
            <p className="sub">
              Berhenti mencatat di lima aplikasi berbeda. RAPiKAN mengelompokkan hidup administratif Anda
              menjadi enam folder yang mudah dipahami — bahkan untuk orang awam.
            </p>
            <div className="mods" style={{ textAlign: 'left' }}>
              <article className="mod reveal"><span className="ic" style={{ background: '#ffe3e6' }}>📝</span><h3>Tugas &amp; Catatan</h3><p>Catatan cepat dan daftar tugas harian. Selesai? Centang dan hilangkan dari pandangan.</p></article>
              <article className="mod reveal d1"><span className="ic" style={{ background: '#fff3b8' }}>🔐</span><h3>Kotak Sandi</h3><p>Simpan akun dan password di satu tempat, terkunci PIN. Tidak perlu lagi reset password tiap minggu.</p></article>
              <article className="mod reveal d2"><span className="ic" style={{ background: '#cdeec8' }}>📁</span><h3>Loker Dokumen</h3><p>KTP, KK, ijazah — catat lokasinya supaya tidak tercecer di galeri saat paling dibutuhkan.</p></article>
              <article className="mod reveal"><span className="ic" style={{ background: '#dcebff' }}>⏰</span><h3>Tagihan &amp; Pengingat</h3><p>Pajak, STNK, cicilan. Radar jatuh tempo memberi peringatan sebelum Anda kena denda.</p></article>
              <article className="mod reveal d1"><span className="ic" style={{ background: '#f0e6ff' }}>🤝</span><h3>Pinjaman</h3><p>Catat siapa meminjam apa. Helm, charger, buku — semua tercatat dan mudah ditagih kembali.</p></article>
              <article className="mod reveal d2"><span className="ic" style={{ background: '#ffe8df' }}>🛠️</span><h3>Servis &amp; Perawatan</h3><p>Riwayat ganti oli dan servis per kendaraan. Tunjukkan ke bengkel, tidak mudah ditipu.</p></article>
            </div>
          </div>
        </section>

        {/* ============ CARA PAKAI ============ */}
        <section className="sec-band sky" id="cara-pakai" aria-labelledby="h-cara">
          <div className="wrap center">
            <span className="orb" style={{ '--oc': '#3f7bf0' }}>Prinsip 3 Ketukan</span>
            <h2 className="title" id="h-cara">Cara pakainya <em>semudah</em> membuka folder</h2>
            <p className="sub">Tanpa pelatihan. Tanpa tutorial panjang. Buka, isi, selesai.</p>
            <div className="steps" style={{ textAlign: 'left' }}>
              <article className="step reveal"><span className="n">1</span><h3>Buka &amp; perkenalan</h3><p>Masukkan nama Anda — RAPiKAN langsung menyapa. Tanpa email, tanpa verifikasi.</p></article>
              <article className="step reveal d1"><span className="n">2</span><h3>Isi folder sesuai kebutuhan</h3><p>Tambahkan catatan, sandi, dokumen, tagihan, pinjaman, atau servis — semua simetris dan rapi.</p></article>
              <article className="step reveal d2"><span className="n">3</span><h3>Atur agenda di kalender</h3><p>Pakai “Tempel Jadwal” untuk memasukkan banyak jadwal sekaligus, lalu tandai yang selesai.</p></article>
              <article className="step reveal d3"><span className="n">4</span><h3>Pantau radar &amp; cadangkan</h3><p>Radar jatuh tempo menampilkan yang mendekat. Ekspor cadangan JSON/CSV kapan saja.</p></article>
            </div>
          </div>
        </section>

        {/* ============ PRIVASI ============ */}
        <section className="sec-band" id="privasi" aria-labelledby="h-privasi">
          <div className="wrap center">
            <span className="orb" style={{ '--oc': '#8a5cf0' }}>Privasi Dulu</span>
            <h2 className="title" id="h-privasi">Privasi dan keamanan, <em>apa adanya</em></h2>
            <p className="sub">Kami tidak punya server data Anda — karena datanya memang tidak pernah keluar dari ponsel Anda.</p>
            <div className="pvc-grid" style={{ textAlign: 'left' }}>
              <article className="pvc reveal">
                <h3><span className="fic" style={{ '--c': '#b5e8b0' }}>🛡️</span>Yang kami lakukan</h3>
                <ul>
                  <li>Semua data tersimpan di perangkat Anda (localStorage).</li>
                  <li>Kunci PIN 4 angka opsional untuk membuka aplikasi.</li>
                  <li>Kotak sandi terenkripsi AES-GCM 256-bit.</li>
                  <li>Ekspor cadangan JSON kapan pun Anda mau.</li>
                </ul>
              </article>
              <article className="pvc reveal d1">
                <h3><span className="fic" style={{ '--c': '#ffd97d' }}>🤝</span>Yang perlu Anda ketahui</h3>
                <ul>
                  <li>Tidak ada sistem yang aman 100% — kunci PIN bukan pengganti kunci layar HP.</li>
                  <li>Ganti HP? Pulihkan dari file cadangan yang Anda simpan.</li>
                  <li>Simpan salinan dokumen penting di tempat lain juga.</li>
                </ul>
              </article>
              <article className="pvc reveal d2">
                <h3><span className="fic" style={{ '--c': '#a0c4ff' }}>🧾</span>Data pembelian</h3>
                <ul>
                  <li>Verifikasi pembayaran hanya melihat bukti transfer yang Anda kirim.</li>
                  <li>Data pembelian tidak digabungkan dengan data aplikasi Anda.</li>
                  <li>Tidak ada pelacakan iklan atau analitik pihak ketiga.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        {/* ============ HARGA ============ */}
        <section className="sec-band sky" id="harga" aria-labelledby="h-harga">
          <div className="wrap center">
            <span className="orb" style={{ '--oc': '#ff4fa0' }}>✦ Sekali Bayar ✦</span>
            <h2 className="title" id="h-harga">Model bisnisnya <em>jujur</em>: sekali bayar</h2>
            <p className="sub">
              Tidak ada langganan bulanan. Tidak ada paket FREE vs PLUS. Tidak ada fitur yang dikunci
              setelah Anda bayar. Satu harga, semua modul, selamanya.
            </p>
            <div className="pricing" style={{ textAlign: 'left' }}>
              <article className="price-card reveal">
                <span className="ptag">SEKALI BAYAR</span>
                <span className="orb" style={{ '--oc': '#3f7bf0' }}>RapiKan Penuh</span>
                <div className="amount">Rp25.000</div>
                <div className="per">sekali bayar · bukan per bulan</div>
                <ul>
                  <li><span className="ok">✓</span>Semua 6 modul terbuka penuh sejak hari pertama</li>
                  <li><span className="ok">✓</span>Aplikasi web responsif (PWA) — tanpa APK, bisa dibuka di HP, tablet, dan laptop</li>
                  <li><span className="ok">✓</span>Pembaruan versi tidak perlu dibayar ulang selama produk masih dipelihara</li>
                  <li><span className="ok">✓</span>Tanpa iklan, tanpa pelacakan, tanpa biaya tersembunyi</li>
                  <li><span className="ok">✓</span>Membuat folder sebanyak apa pun — gratis</li>
                </ul>
                <a className="btn-lg" href="/beli">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 7h12l1 13H5zM9 7a3 3 0 0 1 6 0" />
                  </svg>
                  <span><small>Website · Sekali bayar</small><b>Beli RAPiKAN</b></span>
                </a>
                <p className="note">Masih ragu? <a href="/app/index.html">Coba demo dulu — gratis</a>, tanpa daftar apa pun.</p>
              </article>
              <article className="compare reveal d1">
                <h3>Langganan bulanan vs RAPiKAN sekali bayar</h3>
                <table>
                  <thead><tr><th>Perbandingan</th><th>Aplikasi langganan</th><th>RAPiKAN</th></tr></thead>
                  <tbody>
                    <tr><td>Biaya tahun pertama</td><td className="no">Rp180.000–600.000/tahun</td><td className="yes">Rp25.000 sekali</td></tr>
                    <tr><td>Biaya setelah itu</td><td className="no">Terus berjalan</td><td className="yes">Rp0</td></tr>
                    <tr><td>Fitur penuh</td><td className="no">Sering dikunci di paket premium</td><td className="yes">Semua terbuka</td></tr>
                    <tr><td>Iklan</td><td className="no">Umum ada di versi gratis</td><td className="yes">Tidak ada</td></tr>
                    <tr><td>Lokasi data Anda</td><td className="no">Server penyedia</td><td className="yes">Perangkat Anda sendiri</td></tr>
                  </tbody>
                </table>
                <p className="note">Perhitungan biaya tahunan mengacu pada harga umum aplikasi produktivitas berlangganan di Indonesia.</p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ FAQ ============ */}
        <section className="sec-band" id="faq" aria-labelledby="h-faq">
          <div className="wrap center">
            <span className="orb" style={{ '--oc': '#f0a500' }}>FAQ</span>
            <h2 className="title" id="h-faq">Pertanyaan yang <em>sering</em> ditanyakan</h2>
            <div className="faq-list">
              <details><summary>Apa itu RAPiKAN?</summary><div className="ans"><p>RAPiKAN adalah aplikasi administrasi pribadi untuk merapikan tugas &amp; catatan, kotak sandi, loker dokumen, tagihan &amp; pengingat, catatan pinjaman, serta servis &amp; perawatan kendaraan — dalam satu tempat dan berbahasa Indonesia penuh.</p></div></details>
              <details><summary>Berapa harganya dan apakah ada biaya lain?</summary><div className="ans"><p>Harganya <b>Rp25.000 dengan pembayaran satu kali di awal</b>. Tidak ada langganan bulanan atau tahunan, tidak ada paket FREE atau PLUS, dan menambah folder tidak dikenai biaya tambahan. Pembaruan versi tidak perlu dibayar ulang selama produk masih dipelihara.</p></div></details>
              <details><summary>Bagaimana cara membeli RAPiKAN?</summary><div className="ans"><p>Buka <a href="/beli">halaman pembelian</a>: buat pesanan, bayar lewat QRIS atau transfer bank, kirim bukti pembayaran, tunggu verifikasi admin, lalu terima kode lisensi dan buka aplikasi web RAPiKAN.</p></div></details>
              <details><summary>Bolehkah mencoba dulu sebelum membeli?</summary><div className="ans"><p>Boleh. <a href="/app/index.html">Versi demo</a> bisa dibuka gratis langsung di browser tanpa memasang apa pun, dan data tersimpan di perangkat Anda. Pembelian sekali bayar diperuntukkan bagi kode lisensi aplikasi web.</p></div></details>
              <details><summary>Apakah data saya aman?</summary><div className="ans"><p>Catatan, sandi, dan foto disimpan di perangkat Anda, dan Kunci PIN 4 angka tersedia sebagai pilihan. Namun tidak ada sistem yang aman 100%. Kunci PIN tidak menggantikan kunci layar HP, dan file cadangan sebaiknya disimpan di tempat yang Anda percaya.</p></div></details>
              <details><summary>Apakah RAPiKAN butuh internet?</summary><div className="ans"><p>Membuka halaman dan memvalidasi lisensi memerlukan internet. Setelah halaman aplikasi dimuat, mencatat data tetap bisa dilakukan tanpa koneksi internet.</p></div></details>
              <details><summary>Apakah perlu memasang aplikasi atau APK?</summary><div className="ans"><p>Tidak. RAPiKAN murni <b>website responsif</b> yang dibuka di browser HP, tablet, atau laptop. Di HP, pilih menu browser <b>“Tambahkan ke Layar Utama”</b> agar tampil seperti aplikasi — tidak ada file APK yang dipasang.</p></div></details>
              <details><summary>Perangkat apa saja yang didukung?</summary><div className="ans"><p>Semua perangkat dengan browser modern — Android, iPhone/iPad, dan komputer. Tampilan otomatis menyesuaikan ukuran layar.</p></div></details>
            </div>
          </div>
        </section>
        {/* ============ CTA BELI ============ */}
        <section className="dl" aria-labelledby="h-cta">
          <div className="wrap">
            <span className="orb" style={{ '--oc': '#fff', color: 'var(--ink)' }}>✦ Sekali Bayar ✦</span>
            <h2 id="h-cta" style={{ fontWeight: 900, fontSize: 'clamp(28px,4.5vw,44px)', marginTop: 14 }}>
              Rapikan urusan pribadi Anda, <em>sekali</em> bayar.
            </h2>
            <div className="card">
              <p style={{ margin: '0 0 18px', fontSize: 15 }}>Rp25.000 · sekali bayar · tanpa langganan · tanpa iklan.</p>
              <div className="store-row" style={{ justifyContent: 'center' }}>
                <a className="btn-lg" href="/beli">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 7h12l1 13H5zM9 7a3 3 0 0 1 6 0" />
                  </svg>
                  <span><small>Website · Sekali bayar</small><b>Beli RAPiKAN</b></span>
                </a>
                <a className="btn-sm alt" href="/app/index.html">Coba Web gratis →</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div>
            <a className="rlogo" href="./" style={{ color: '#fff' }}>
              <svg className="lgm" viewBox="0 0 34 27" aria-hidden="true">
                <path d="M2 5q0-3 3-3h8l3 3h13q3 0 3 3v14q0 3-3 3H5q-3 0-3-3z" fill="#ffd97d" stroke="#fff" strokeWidth="2" />
              </svg>
              RAPi<b style={{ color: '#ff9aa2' }}>KAN</b>
            </a>
            <small>© <span id="thn">2026</span> Kelompok Tiga AI — Bisnis Digital. Dibuat dengan vibe coding.</small>
          </div>
          <nav aria-label="Tautan footer" style={{ display: 'flex', gap: 18, flexWrap: 'wrap', fontSize: 14 }}>
            <a href="/app/index.html">Coba Web</a>
            <a href="/beli">Beli · Rp25.000</a>
            <a href="/admin">Admin</a>
            <a href="https://github.com/ryhnsoka/KelompokTigaAI" target="_blank" rel="noopener">GitHub</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
