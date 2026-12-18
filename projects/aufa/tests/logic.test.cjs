'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../public/assets/logic.js');

function baseState() {
  return L.normalizeState({
    sesi: 'Makan Malam',
    mode: 'item',
    service: 10,
    pajak: 10,
    diskon: 0,
    peserta: [
      { id: '1', nama: 'Aufa', lunas: false },
      { id: '2', nama: 'Andi', lunas: false },
      { id: '3', nama: 'Budi', lunas: false }
    ],
    items: [
      { nama: 'Nasi Goreng', harga: 30000, qty: 1, ids: ['1', '2'] },
      { nama: 'Es Teh', harga: 10000, qty: 2, ids: ['1'] }
    ]
  });
}

test('bagi rata: total selalu pas dan sisa dibagikan', () => {
  const st = L.normalizeState({
    mode: 'rata', total: 100000,
    peserta: [{ id: '1', nama: 'A' }, { id: '2', nama: 'B' }, { id: '3', nama: 'C' }]
  });
  const h = L.hitung(st);
  assert.equal(h.total, 100000);
  assert.equal(L.sum(h.amt), 100000);
  assert.deepEqual(h.amt, [33334, 33333, 33333]);
});

test('bagi rata: total nol dan tanpa peserta aman', () => {
  assert.deepEqual(L.hitung({ mode: 'rata', total: 0, peserta: [] }).amt, []);
  const h = L.hitung({ mode: 'rata', total: 0, peserta: [{ id: '1', nama: 'A' }] });
  assert.deepEqual(h.amt, [0]);
});

test('per item: service, pajak, dan item bersama dihitung proporsional', () => {
  const st = baseState();
  // sub = 30.000 + 20.000 = 50.000
  // service 10% = 5.000; pajak 10% dari (sub+service) = 5.500; grand = 60.500
  const h = L.hitung(st);
  assert.equal(h.sub, 50000);
  assert.equal(h.svc, 5000);
  assert.equal(h.tax, 5500);
  assert.equal(h.grand, 60500);
  assert.equal(h.total, 60500);
  assert.equal(L.sum(h.amt), 60500);
  // Aufa: 15.000 + 20.000 = 35.000/50.000; Andi: 15.000/50.000; Budi: 0
  assert.deepEqual(h.amt, [42350, 18150, 0]);
});

test('per item: diskon mengurangi total dan tetap konsisten', () => {
  const st = baseState();
  st.diskon = 5000;
  const h = L.hitung(st);
  assert.equal(h.grand, 55500);
  assert.equal(L.sum(h.amt), 55500);
});

test('per item: item tanpa pemesan tidak dibebankan diam-diam', () => {
  const st = baseState();
  st.items.push({ nama: 'Kentang', harga: 12000, qty: 1, ids: [] });
  const h = L.hitung(st);
  assert.equal(h.belum, 1);
  assert.ok(h.unassigned > 0);
  assert.equal(L.sum(h.amt), h.total);
  assert.ok(h.total < h.grand);
});

test('per item: semua item diklaim berarti seluruh grand total terbagi', () => {
  const st = baseState();
  st.peserta.forEach((p) => st.items.forEach((it) => { if (!it.ids.includes(p.id)) it.ids.push(p.id); }));
  const h = L.hitung(st);
  assert.equal(h.belum, 0);
  assert.equal(h.unassigned, 0);
  assert.equal(L.sum(h.amt), h.grand);
});

test('per item: pembulatan tidak pernah negatif atau melebihi total', () => {
  const st = L.normalizeState({
    mode: 'item', service: 7.5, pajak: 11, diskon: 1,
    peserta: [{ id: 'a', nama: 'A' }, { id: 'b', nama: 'B' }, { id: 'c', nama: 'C' }],
    items: [
      { nama: 'X', harga: 1, qty: 1, ids: ['a', 'b', 'c'] },
      { nama: 'Y', harga: 9999, qty: 3, ids: ['b'] }
    ]
  });
  const h = L.hitung(st);
  h.amt.forEach((v) => assert.ok(v >= 0));
  assert.equal(L.sum(h.amt), h.total);
  assert.ok(h.total <= h.grand);
});

test('parseStruk: membaca item, qty, service, PB1, diskon, total', () => {
  const text = [
    'MOKA POS',
    'Tanggal 12/12/2026 19:30',
    'Nasi Goreng 25.000',
    '2x Es Teh 10.000',
    'Service 5.000',
    'PB1 3.000',
    'Diskon 2.000',
    'TOTAL 54.000',
    'Tunai 100.000',
    'Kembali 46.000'
  ].join('\n');
  const d = L.parseStruk(text);
  assert.equal(d.items.length, 2);
  assert.equal(d.items[0].nama, 'Nasi Goreng');
  assert.equal(d.items[0].harga, 25000);
  assert.equal(d.items[1].nama, 'Es Teh');
  assert.equal(d.items[1].qty, 2);
  assert.equal(d.items[1].harga, 5000);
  assert.equal(d.total, 54000);
  assert.equal(d.diskon, 2000);
  assert.ok(d.service > 0);
  assert.ok(d.pajak > 0);
});

test('parseStruk: format ribuan koma dan Rp prefix', () => {
  const d = L.parseStruk('Ayam Bakar Rp 35,000\nNasi Uduk 12,500\nTOTAL Rp 47,500');
  assert.equal(d.items.length, 2);
  assert.equal(d.items[0].harga, 35000);
  assert.equal(d.items[1].harga, 12500);
  assert.equal(d.total, 47500);
});

test('parseStruk: teks kosong tidak melempar error', () => {
  assert.deepEqual(L.parseStruk('').items, []);
  assert.deepEqual(L.parseStruk(null).items, []);
});

test('encode/decode state: roundtrip termasuk unicode dan pembayaran', () => {
  const st = baseState();
  st.sesi = 'Nongkrong 🍜 & Kopi';
  st.items[0].nama = 'Nasi Goreng Spesial 🍚';
  st.pay = { qris: '00020101021226670016COM.GOJEK.WALLET', rekening: '08123456789', nama: 'Aufa', catatan: 'Bayar sebelum pulang' };

  const payload = L.encodeState(st);
  assert.ok(!/[+/=]/.test(payload));
  const out = L.decodeState(payload);

  assert.equal(out.sesi, st.sesi);
  assert.equal(out.items[0].nama, st.items[0].nama);
  assert.equal(out.pay.qris, st.pay.qris);
  assert.deepEqual(out.peserta.map((p) => p.nama), ['Aufa', 'Andi', 'Budi']);
});

test('decode state: payload rusak mengembalikan null', () => {
  assert.equal(L.decodeState('bukan-payload'), null);
  assert.equal(L.decodeState(''), null);
  assert.equal(L.decodeState(null), null);
});

test('klaim: encode/decode dan merge menambahkan id ke item', () => {
  const st = baseState();
  const claims = L.decodeClaims(L.encodeClaims({
    sesi: st.sesi,
    by: '3',
    byName: 'Budi',
    items: [{ index: 0, nama: 'Nasi Goreng' }, { index: 1, nama: 'Es Teh' }]
  }));
  assert.ok(claims);
  assert.equal(claims.byName, 'Budi');

  const merged = L.mergeClaims(st, claims);
  assert.equal(merged.applied, 2);
  assert.ok(merged.state.items[0].ids.includes('3'));
  assert.ok(merged.state.items[1].ids.includes('3'));

  // Idempoten: merge dua kali tidak menduplikasi id.
  const twice = L.mergeClaims(merged.state, claims);
  assert.equal(twice.state.items[0].ids.filter((id) => id === '3').length, 1);
});

test('klaim: peserta baru otomatis ditambahkan', () => {
  const st = baseState();
  const merged = L.mergeClaims(st, {
    byName: 'Citra',
    items: [{ index: 0, nama: 'Nasi Goreng' }]
  });
  assert.equal(merged.addedParticipant, true);
  assert.ok(merged.state.peserta.some((p) => p.nama === 'Citra'));
  assert.equal(merged.applied, 1);
});

test('klaim: item yang sudah berubah dilewati, bukan salah tempel', () => {
  const st = baseState();
  const merged = L.mergeClaims(st, {
    by: '2',
    byName: 'Andi',
    items: [{ index: 0, nama: 'Menu Yang Sudah Dihapus' }]
  });
  assert.equal(merged.applied, 0);
  assert.equal(merged.skipped, 1);
});

test('normalizeState: id/sesi/nominal dibersihkan', () => {
  const st = L.normalizeState({
    sesi: 'x'.repeat(100),
    total: '250000',
    service: 999,
    items: [{ nama: 'A', harga: -5, qty: 0, ids: ['hilang'] }],
    peserta: [{ id: '1', nama: 'A' }]
  });
  assert.equal(st.sesi.length, 40);
  assert.equal(st.total, 250000);
  assert.equal(st.service, 100);
  assert.equal(st.items[0].harga, 0);
  assert.equal(st.items[0].qty, 1);
  assert.deepEqual(st.items[0].ids, []);
});

test('rekeningList: encode/decode roundtrip dan normalisasi', () => {
  const st = L.normalizeState({
    sesi: 'Ngopi',
    peserta: [{ id: '1', nama: 'Aufa' }],
    pay: {
      rekeningList: [
        { bank: 'BCA', norek: '1234567890', nama: 'Aufa' },
        { bank: '', norek: '', nama: 'Kosong' }
      ]
    }
  });
  assert.equal(st.pay.rekeningList.length, 1);
  const decoded = L.decodeState(L.encodeState(st));
  assert.deepEqual(decoded.pay.rekeningList, [{ bank: 'BCA', norek: '1234567890', nama: 'Aufa' }]);
});
