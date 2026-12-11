#!/usr/bin/env node
'use strict';

/**
 * Server lokal tanpa dependensi:
 * - menyajikan file statis dari folder projects/aufa/public
 * - menjalankan api/license.js seperti Vercel Function
 *
 * Jalankan: npm run dev  (atau node scripts/serve.cjs)
 * Lisensi lokal: buat .env.local berisi LICENSE_SECRET=... lalu restart.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const PORT = Number(process.env.PORT) || 4173;

function loadEnvFile() {
  ['.env.local', '.env'].forEach(function (file) {
    const full = path.join(ROOT, file);
    if (!fs.existsSync(full)) return;
    fs.readFileSync(full, 'utf8').split(/\r?\n/).forEach(function (line) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!match) return;
      if (!process.env[match[1]]) {
        process.env[match[1]] = match[2].replace(/^["']|["']$/g, '');
      }
    });
  });
}
loadEnvFile();

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.csv': 'text/csv; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2'
};

function send(res, status, body, type) {
  res.writeHead(status, {
    'Content-Type': type || 'text/plain; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(body);
}

function apiLicense(req, res, rawBody) {
  let parsed = {};
  try { parsed = rawBody ? JSON.parse(rawBody) : {}; } catch (err) { parsed = {}; }

  const fakeReq = { method: req.method, body: parsed };
  const fakeRes = {
    statusCode: 200,
    headers: {},
    setHeader: function (key, value) { this.headers[key] = value; },
    status: function (code) { this.statusCode = code; return this; },
    json: function (data) {
      res.writeHead(this.statusCode, Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, this.headers));
      res.end(JSON.stringify(data));
    }
  };

  try {
    require(path.join(ROOT, 'api', 'license.js'))(fakeReq, fakeRes);
  } catch (err) {
    send(res, 500, JSON.stringify({ valid: false, message: 'Server error: ' + err.message }), 'application/json; charset=utf-8');
  }
}

const server = http.createServer(function (req, res) {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch (err) { send(res, 400, 'Bad request'); return; }

  if (pathname === '/api/license') {
    let body = '';
    req.on('data', function (chunk) { body += chunk; if (body.length > 20000) req.destroy(); });
    req.on('end', function () { apiLicense(req, res, body); });
    return;
  }

  if (pathname === '/') pathname = '/index.html';
  const target = path.normalize(path.join(PUBLIC_DIR, pathname));
  if (!target.startsWith(PUBLIC_DIR)) { send(res, 403, 'Forbidden'); return; }

  let file = target;
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    if (fs.existsSync(file + '.html')) file = file + '.html';
    else if (fs.existsSync(path.join(file, 'index.html'))) file = path.join(file, 'index.html');
    else { send(res, 404, 'Tidak ditemukan: ' + pathname); return; }
  }

  fs.readFile(file, function (err, data) {
    if (err) { send(res, 500, 'Gagal membaca file'); return; }
    const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': type,
      'Cache-Control': path.extname(file) === '.html' ? 'no-store' : 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin'
    });
    res.end(data);
  });
});

server.listen(PORT, function () {
  console.log('BagiRata berjalan di http://localhost:' + PORT);
  if (!process.env.LICENSE_SECRET) {
    console.log('Catatan: LICENSE_SECRET belum diatur — aktivasi lisensi akan menampilkan pesan "belum dikonfigurasi".');
  }
});
