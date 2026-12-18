/* BagiRata — logika murni (dipakai browser & Node test)
 * Tidak menyentuh DOM. Semua fungsi deterministik.
 * Lisensi: MIT (proyek tugas Bisnis Digital 2024 — Kelompok 3).
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.BagiRataLogic = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var STATE_VERSION = 3;
  var MAX_PAYLOAD = 12000;

  function angka(value) {
    if (typeof value === 'number') return isFinite(value) ? value : 0;
    return parseInt(String(value == null ? '' : value).replace(/[^\d]/g, ''), 10) || 0;
  }

  function sum(list) {
    return list.reduce(function (a, b) { return a + b; }, 0);
  }

  function clampNumber(value, min, max) {
    var n = Number(value);
    if (!isFinite(n)) n = 0;
    return Math.min(max, Math.max(min, n));
  }

  function uid() {
    return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  /**
   * Hitung tagihan per peserta.
   * @param {object} st state sesi
   * @returns {{amt:number[], total:number, belum:number, unassigned:number, sub:number, svc:number, tax:number, grand:number, assignedSub:number}}
   */
  function hitung(st) {
    var peserta = Array.isArray(st && st.peserta) ? st.peserta : [];
    var items = Array.isArray(st && st.items) ? st.items : [];
    var n = peserta.length;
    var amt = peserta.map(function () { return 0; });
    var empty = { amt: amt, total: 0, belum: 0, unassigned: 0, sub: 0, svc: 0, tax: 0, grand: 0, assignedSub: 0 };
    if (!n) return empty;

    if (st.mode === 'rata') {
      var total = Math.max(0, Math.round(Number(st.total) || 0));
      var base = Math.floor(total / n);
      var remainder = total - base * n;
      return {
        amt: amt.map(function (_, i) { return base + (i < remainder ? 1 : 0); }),
        total: total,
        belum: 0,
        unassigned: 0,
        sub: total,
        svc: 0,
        tax: 0,
        grand: total,
        assignedSub: total
      };
    }

    var sub = 0;
    items.forEach(function (it) {
      sub += Math.max(0, Math.round(Number(it.harga) || 0)) * Math.max(1, Math.round(Number(it.qty) || 1));
    });

    var servicePct = clampNumber(st.service, 0, 100);
    var taxPct = clampNumber(st.pajak, 0, 100);
    var diskon = Math.max(0, Math.round(Number(st.diskon) || 0));
    var svc = sub * servicePct / 100;
    var tax = (sub + svc) * taxPct / 100;
    var grand = Math.max(0, Math.round(sub + svc + tax - diskon));

    var raw = amt.slice();
    var assignedSub = 0;
    var belum = 0;

    items.forEach(function (it) {
      var ids = Array.isArray(it.ids) ? it.ids : [];
      var owners = [];
      peserta.forEach(function (p, idx) {
        if (ids.indexOf(p.id) > -1) owners.push(idx);
      });
      var cost = Math.max(0, Math.round(Number(it.harga) || 0)) * Math.max(1, Math.round(Number(it.qty) || 1));
      if (!owners.length) {
        belum += 1;
        return;
      }
      assignedSub += cost;
      owners.forEach(function (idx) { raw[idx] += cost / owners.length; });
    });

    if (sub <= 0 || assignedSub <= 0) {
      return {
        amt: amt, total: grand, belum: belum, unassigned: grand,
        sub: sub, svc: svc, tax: tax, grand: grand, assignedSub: 0
      };
    }

    // Bagian yang benar-benar dibebankan: proporsi item yang sudah diklaim.
    var chargeable = Math.round(grand * assignedSub / sub);
    var scaled = raw.map(function (v) { return v / sub * grand; });
    var floors = scaled.map(function (v) { return Math.floor(v); });
    var diff = chargeable - sum(floors);

    // Metode sisa terbesar: +1 ke pecahan terbesar, agar total selalu pas.
    var order = scaled.map(function (v, i) { return { i: i, frac: v - Math.floor(v), value: v }; })
      .filter(function (o) { return o.value > 0; })
      .sort(function (a, b) { return b.frac - a.frac || a.i - b.i; });

    var cursor = 0;
    while (diff > 0 && order.length) {
      floors[order[cursor % order.length].i] += 1;
      diff -= 1;
      cursor += 1;
    }
    // Jika pembulatan membuat kelebihan (jarang), kurangi dari yang terbesar.
    while (diff < 0) {
      var maxIdx = -1;
      floors.forEach(function (v, i) { if (v > 0 && (maxIdx < 0 || v > floors[maxIdx])) maxIdx = i; });
      if (maxIdx < 0) break;
      floors[maxIdx] -= 1;
      diff += 1;
    }

    return {
      amt: floors,
      total: chargeable,
      belum: belum,
      unassigned: Math.max(0, grand - chargeable),
      sub: sub,
      svc: svc,
      tax: tax,
      grand: grand,
      assignedSub: assignedSub
    };
  }

  /**
   * Parser struk Indonesia sederhana (baris teks OCR).
   * Mendukung "2x Nama 25.000", "Nama 25.000", PB1/PPN, service, diskon.
   */
  function parseStruk(text) {
    var out = { items: [], service: 0, pajak: 0, diskon: 0, total: 0, subtotal: 0 };
    var svcAmt = 0;
    var taxAmt = 0;

    String(text || '').split(/\r?\n/).forEach(function (rawLine) {
      var line = rawLine.replace(/\s+/g, ' ').trim();
      if (line.length < 3) return;

      // Ambil nominal di akhir baris: 25.000 / 25,000 / 25000 / Rp 25.000
      var match = line.match(/(?:rp\.?\s*)?(\d{1,3}(?:[.,]\d{3})+|\d{3,})\s*$/i);
      if (!match) return;
      var price = angka(match[1]);
      if (!price) return;
      var name = line.slice(0, match.index)
        .replace(/[Rr][Pp]\.?\s*$/, '')
        .replace(/[:=\-\s]+$/, '')
        .trim();
      var low = name.toLowerCase();

      if (/sub\s*-?\s*total/.test(low)) { out.subtotal = price; return; }
      if (/grand\s*total|total\s*(bayar|tagihan|akhir)?|jumlah|amount/.test(low) && !/sub/.test(low)) {
        out.total = price;
        return;
      }
      if (/service|servis|svc|biaya\s*layanan/.test(low)) { svcAmt = price; return; }
      if (/pajak|ppn|pb\s*1|pb1|tax/.test(low)) { taxAmt = price; return; }
      if (/diskon|disc|potongan|promo|voucher/.test(low)) { out.diskon = price; return; }
      if (/tunai|cash|kembali|change|bayar|debit|kredit|kartu|card|qris|npwp|invoice|no\.?\s*transaksi|kasir|tanggal|jam/.test(low)) return;

      var qty = 1;
      var qtyMatch = name.match(/^(\d{1,2})\s*[xX]\s+(?=\D)/) || name.match(/^(\d{1,2})\s+(?=[A-Za-z])/);
      if (qtyMatch) {
        qty = Math.max(1, parseInt(qtyMatch[1], 10));
        name = name.slice(qtyMatch[0].length).trim();
      }
      if (!/[A-Za-z]{2}/.test(name) || price < 500) return;

      out.items.push({
        nama: name.slice(0, 40),
        harga: Math.round(price / qty),
        qty: qty
      });
    });

    var sub = sum(out.items.map(function (it) { return it.harga * it.qty; }));
    if (!out.subtotal) out.subtotal = sub;
    if (sub > 0 && svcAmt) out.service = Math.round(svcAmt / sub * 1000) / 10;
    if (sub > 0 && taxAmt) out.pajak = Math.round(taxAmt / (sub + svcAmt) * 1000) / 10;
    if (!out.total) out.total = Math.round(sub + svcAmt + taxAmt - out.diskon);
    return out;
  }

  function utf8ToB64Url(str) {
    var b64;
    if (typeof Buffer !== 'undefined') {
      b64 = Buffer.from(str, 'utf8').toString('base64');
    } else {
      b64 = btoa(unescape(encodeURIComponent(str)));
    }
    return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function b64UrlToUtf8(value) {
    if (typeof value !== 'string' || !value) return '';
    var b64 = value.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    if (typeof Buffer !== 'undefined') return Buffer.from(b64, 'base64').toString('utf8');
    return decodeURIComponent(escape(atob(b64)));
  }

  function normalizeState(input) {
    var st = input && typeof input === 'object' ? input : {};
    var peserta = Array.isArray(st.peserta) ? st.peserta : [];
    var items = Array.isArray(st.items) ? st.items : [];
    var seen = {};
    var cleanPeserta = peserta.map(function (p, i) {
      var id = p && p.id != null ? String(p.id) : 'p' + i;
      while (seen[id]) id += 'x';
      seen[id] = true;
      return {
        id: id,
        nama: String((p && p.nama) || ('Peserta ' + (i + 1))).slice(0, 30),
        lunas: !!(p && p.lunas)
      };
    });
    var ids = cleanPeserta.map(function (p) { return p.id; });
    var cleanItems = items.slice(0, 80).map(function (it) {
      var itemIds = Array.isArray(it && it.ids) ? it.ids.map(String).filter(function (id) { return ids.indexOf(id) > -1; }) : ids.slice();
      return {
        nama: String((it && it.nama) || 'Item').slice(0, 40),
        harga: Math.max(0, Math.round(Number(it && it.harga) || 0)),
        qty: Math.max(1, Math.min(99, Math.round(Number(it && it.qty) || 1))),
        ids: itemIds
      };
    });
    var next = Number(st.next);
    if (!isFinite(next) || next < 1) next = cleanPeserta.length + 1;
    var pay = st.pay && typeof st.pay === 'object' ? st.pay : {};
    var rekeningList = Array.isArray(pay.rekeningList) ? pay.rekeningList.slice(0, 10).map(function (rk) {
      if (!rk || typeof rk !== 'object') return null;
      var bank = String(rk.bank || '').trim().slice(0, 30);
      var norek = String(rk.norek || '').trim().slice(0, 40);
      var nama = String(rk.nama || '').trim().slice(0, 60);
      if (!bank && !norek) return null;
      return { bank: bank, norek: norek, nama: nama };
    }).filter(Boolean) : [];
    return {
      v: STATE_VERSION,
      sesi: String(st.sesi || 'Patungan Bareng').slice(0, 40),
      mode: st.mode === 'item' ? 'item' : 'rata',
      total: Math.max(0, Math.round(Number(st.total) || 0)),
      service: clampNumber(st.service, 0, 100),
      pajak: clampNumber(st.pajak, 0, 100),
      diskon: Math.max(0, Math.round(Number(st.diskon) || 0)),
      next: Math.max(next, cleanPeserta.length + 1),
      items: cleanItems,
      peserta: cleanPeserta,
      pay: {
        qris: String(pay.qris || '').slice(0, 2000),
        rekening: String(pay.rekening || '').slice(0, 80),
        nama: String(pay.nama || '').slice(0, 60),
        catatan: String(pay.catatan || '').slice(0, 120),
        rekeningList: rekeningList
      }
    };
  }

  function initialState() {
    return normalizeState({
      sesi: 'Makan Malam Jumat',
      mode: 'rata',
      total: 250000,
      service: 0,
      pajak: 0,
      diskon: 0,
      next: 5,
      items: [],
      peserta: [
        { id: '1', nama: 'Aufa', lunas: true },
        { id: '2', nama: 'Andi', lunas: false },
        { id: '3', nama: 'Budi', lunas: false },
        { id: '4', nama: 'Sinta', lunas: false }
      ]
    });
  }

  /** Encode state ke payload URL (base64url JSON ringkas). */
  function encodeState(state) {
    var st = normalizeState(state);
    var compact = {
      v: STATE_VERSION,
      s: st.sesi,
      m: st.mode,
      t: st.total,
      sv: st.service,
      p: st.pajak,
      d: st.diskon,
      n: st.next,
      r: st.peserta.map(function (x) { return [String(x.id), x.nama, x.lunas ? 1 : 0]; }),
      i: st.items.map(function (x) { return [x.nama, x.harga, x.qty, x.ids.map(String)]; }),
      q: st.pay.qris,
      a: st.pay.rekening,
      an: st.pay.nama,
      c: st.pay.catatan
    };
    if (st.pay.rekeningList && st.pay.rekeningList.length) {
      compact.rl = st.pay.rekeningList.map(function (rk) { return [rk.bank, rk.norek, rk.nama]; });
    }
    return utf8ToB64Url(JSON.stringify(compact));
  }

  function decodeState(payload) {
    if (!payload || typeof payload !== 'string' || payload.length > MAX_PAYLOAD) return null;
    try {
      var c = JSON.parse(b64UrlToUtf8(payload));
      if (!c || c.v !== STATE_VERSION || !Array.isArray(c.r) || !Array.isArray(c.i)) return null;
      return normalizeState({
        sesi: c.s,
        mode: c.m,
        total: c.t,
        service: c.sv,
        pajak: c.p,
        diskon: c.d,
        next: c.n,
        peserta: c.r.map(function (row) { return { id: row[0], nama: row[1], lunas: !!row[2] }; }),
        items: c.i.map(function (row) { return { nama: row[0], harga: row[1], qty: row[2], ids: row[3] || [] }; }),
        pay: {
          qris: c.q,
          rekening: c.a,
          nama: c.an,
          catatan: c.c,
          rekeningList: Array.isArray(c.rl) ? c.rl.map(function (row) {
            return { bank: row[0], norek: row[1], nama: row[2] };
          }) : []
        }
      });
    } catch (err) {
      return null;
    }
  }

  /** Encode klaim peserta menjadi payload untuk dikirim balik ke pemilik sesi. */
  function encodeClaims(claims) {
    var data = claims && typeof claims === 'object' ? claims : {};
    return utf8ToB64Url(JSON.stringify({
      v: STATE_VERSION,
      s: String(data.sesi || ''),
      b: String(data.by || ''),
      bn: String(data.byName || ''),
      c: Array.isArray(data.items) ? data.items.slice(0, 80).map(function (x) {
        return { i: Number(x.index) || 0, n: String(x.nama || '').slice(0, 40) };
      }) : []
    }));
  }

  function decodeClaims(payload) {
    if (!payload || typeof payload !== 'string' || payload.length > MAX_PAYLOAD) return null;
    try {
      var d = JSON.parse(b64UrlToUtf8(payload));
      if (!d || d.v !== STATE_VERSION || !Array.isArray(d.c)) return null;
      return {
        sesi: String(d.s || ''),
        by: String(d.b || ''),
        byName: String(d.bn || ''),
        items: d.c.map(function (x) { return { index: Math.max(0, Number(x.i) || 0), nama: String(x.n || '') }; })
      };
    } catch (err) {
      return null;
    }
  }

  /**
   * Terapkan klaim dari teman ke state pemilik.
   * @returns {{state:object, applied:number, addedParticipant:boolean, skipped:number}}
   */
  function mergeClaims(state, claims) {
    var st = normalizeState(state);
    var data = claims || {};
    var participant = null;
    var added = false;

    st.peserta.forEach(function (p) {
      if (!participant && data.by && String(p.id) === String(data.by)) participant = p;
      if (!participant && data.byName && p.nama.toLowerCase() === String(data.byName).toLowerCase()) participant = p;
    });
    if (!participant && data.byName) {
      participant = { id: uid(), nama: String(data.byName).slice(0, 30), lunas: false };
      st.peserta.push(participant);
      added = true;
    }
    if (!participant) return { state: st, applied: 0, addedParticipant: false, skipped: data.items ? data.items.length : 0 };

    var applied = 0;
    var skipped = 0;
    (data.items || []).forEach(function (claim) {
      var item = st.items[claim.index];
      if (!item || (claim.nama && item.nama !== claim.nama)) {
        item = null;
        st.items.forEach(function (candidate) {
          if (!item && candidate.nama === claim.nama) item = candidate;
        });
      }
      if (!item) { skipped += 1; return; }
      if (item.ids.indexOf(participant.id) === -1) item.ids.push(participant.id);
      applied += 1;
    });
    return { state: st, applied: applied, addedParticipant: added, skipped: skipped };
  }

  function formatRp(value) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency', currency: 'IDR', maximumFractionDigits: 0
    }).format(Number(value) || 0);
  }

  return {
    STATE_VERSION: STATE_VERSION,
    angka: angka,
    sum: sum,
    uid: uid,
    clone: clone,
    hitung: hitung,
    parseStruk: parseStruk,
    normalizeState: normalizeState,
    initialState: initialState,
    encodeState: encodeState,
    decodeState: decodeState,
    encodeClaims: encodeClaims,
    decodeClaims: decodeClaims,
    mergeClaims: mergeClaims,
    formatRp: formatRp
  };
});
