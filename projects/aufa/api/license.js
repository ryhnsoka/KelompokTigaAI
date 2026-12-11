'use strict';

const crypto = require('crypto');

const PREFIX = 'BR1';
const SIG_LENGTH = 32;

function b64urlDecode(value) {
  const b64 = String(value || '').replace(/-/g, '+').replace(/_/g, '/');
  const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  return Buffer.from(padded, 'base64').toString('utf8');
}

function sign(payload) {
  return crypto.createHmac('sha256', process.env.LICENSE_SECRET)
    .update(payload)
    .digest('hex')
    .slice(0, SIG_LENGTH);
}

function verify(key) {
  const parts = String(key || '').trim().split('.');
  if (parts.length !== 3 || parts[0] !== PREFIX) return null;
  const payload = parts[1];
  const signature = parts[2];
  if (!payload || !signature) return null;

  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  let data;
  try {
    data = JSON.parse(b64urlDecode(payload));
  } catch (err) {
    return null;
  }
  if (!data || data.v !== 1 || !data.n) return null;
  return data;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method !== 'POST') {
    res.status(405).json({ valid: false, message: 'Gunakan POST.' });
    return;
  }

  if (!process.env.LICENSE_SECRET) {
    res.status(503).json({
      valid: false,
      configured: false,
      message: 'Server lisensi belum dikonfigurasi. Set environment variable LICENSE_SECRET.'
    });
    return;
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (err) { body = null; }
  }
  const key = body && body.key ? String(body.key).trim() : '';
  if (!key) {
    res.status(400).json({ valid: false, message: 'Kode lisensi kosong.' });
    return;
  }

  const data = verify(key);
  if (!data) {
    res.status(401).json({ valid: false, message: 'Kode lisensi tidak valid.' });
    return;
  }

  res.status(200).json({
    valid: true,
    name: data.n,
    order: data.o || '',
    issued: data.t || ''
  });
};
