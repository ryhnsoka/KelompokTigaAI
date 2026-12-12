import './globals.css';

export const metadata = {
  title: 'RAPiKAN — Rapikan urusan pribadi Anda, sekali bayar',
  description:
    'RAPiKAN merapikan catatan, sandi, dokumen, tagihan, pinjaman, dan jadwal servis dalam satu aplikasi. Rp25.000 sekali bayar, tanpa langganan.',
  applicationName: 'RAPiKAN',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#bfe0ff',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Poppins:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body>{children}</body>
    </html>
  );
}
