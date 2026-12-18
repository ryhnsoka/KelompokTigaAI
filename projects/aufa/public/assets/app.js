/* BagiRata — aplikasi UI.
 * State di localStorage, tanpa backend. Share & klaim lewat payload URL.
 */
(function () {
  'use strict';

  var L = window.BagiRataLogic;
  var C = window.BAGIRATA_CONFIG || {};
  var KEY = 'bagirata:v3';
  var LICENSE_KEY = 'bagirata:license';
  var TESSERACT_CDN = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
  var $ = function (id) { return document.getElementById(id); };
  var rp = L.formatRp;

  var state = loadState();
  var license = loadLicense();
  var pendingClaims = null;
  var claim = null;
  var modalStack = [];
  var lastFocus = null;

  /* ================= Persistence ================= */
  function loadState() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.peserta) && Array.isArray(parsed.items)) {
          return L.normalizeState(parsed);
        }
      }
    } catch (err) { /* localStorage bisa diblokir */ }
    return L.initialState();
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (err) { /* abaikan */ }
  }

  function loadLicense() {
    try {
      var raw = localStorage.getItem(LICENSE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.valid && parsed.key) return parsed;
      }
    } catch (err) { /* abaikan */ }
    return null;
  }

  function saveLicense(data) {
    license = data;
    try {
      if (data) localStorage.setItem(LICENSE_KEY, JSON.stringify(data));
      else localStorage.removeItem(LICENSE_KEY);
    } catch (err) { /* abaikan */ }
  }

  function isPro() { return !!(license && license.valid); }

  /* ================= Util ================= */
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function toast(message) {
    var el = $('toast');
    el.textContent = message;
    el.classList.add('is-on');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () { el.classList.remove('is-on'); }, 3200);
  }

  function b64url(value) { return L.encodeState(value); }

  function baseUrl() {
    if (location.origin && location.origin !== 'null') return location.origin + location.pathname;
    return location.href.split('#')[0];
  }

  function shareUrl() { return baseUrl() + '#s=' + b64url(state); }

  function waOpen(text) {
    window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
  }

  function copyText(text, okMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        toast(okMessage || 'Disalin.');
      }, function () { toast('Gagal menyalin. Salin manual dari kolom teks.'); });
    } else {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); toast(okMessage || 'Disalin.'); }
      catch (err) { toast('Gagal menyalin. Salin manual.'); }
      document.body.removeChild(ta);
    }
  }

  function renderQR(container, text, label) {
    container.textContent = '';
    if (!window.qrcode || !text) {
      container.innerHTML = '<p class="qr__empty">QR belum tersedia.</p>';
      return false;
    }
    try {
      var qr = window.qrcode(0, 'M');
      qr.addData(text, 'Byte');
      qr.make();
      var wrap = document.createElement('div');
      wrap.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
      var svg = wrap.querySelector('svg');
      if (!svg) throw new Error('svg');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', label || 'Kode QR');
      container.appendChild(svg);
      return true;
    } catch (err) {
      container.innerHTML = '<p class="qr__empty">Data terlalu panjang untuk QR. Gunakan tombol salin.</p>';
      return false;
    }
  }

  /* ================= Render: peserta ================= */
  function renderPeserta() {
    var ul = $('peserta');
    ul.textContent = '';
    if (!state.peserta.length) {
      var li = document.createElement('li');
      li.className = 'empty';
      li.textContent = 'Belum ada peserta. Tambahkan teman di meja.';
      ul.appendChild(li);
    }
    state.peserta.forEach(function (p, index) {
      var li = document.createElement('li');
      li.className = 'row';
      var av = document.createElement('span');
      av.className = 'avatar';
      av.textContent = (p.nama || '?').charAt(0).toUpperCase();
      var name = document.createElement('span');
      name.className = 'row__name';
      name.textContent = p.nama;
      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'row__del';
      del.textContent = '×';
      del.setAttribute('aria-label', 'Hapus ' + p.nama);
      del.addEventListener('click', function () {
        state.items.forEach(function (it) {
          it.ids = it.ids.filter(function (id) { return id !== p.id; });
        });
        state.peserta.splice(index, 1);
        update();
      });
      li.appendChild(av);
      li.appendChild(name);
      li.appendChild(del);
      ul.appendChild(li);
    });
    $('peserta-count').textContent = state.peserta.length + ' peserta';
  }

  /* ================= Render: item ================= */
  function renderItems() {
    var ul = $('items');
    ul.textContent = '';
    if (!state.items.length) {
      var empty = document.createElement('li');
      empty.className = 'empty';
      empty.textContent = 'Belum ada item. Scan struk atau tambah manual.';
      ul.appendChild(empty);
      return;
    }
    state.items.forEach(function (item, index) {
      var li = document.createElement('li');
      li.className = 'item';

      var head = document.createElement('div');
      head.className = 'item__head';
      var name = document.createElement('span');
      name.className = 'row__name';
      name.textContent = item.qty + '× ' + item.nama;
      var amount = document.createElement('span');
      amount.className = 'row__amount';
      amount.textContent = rp(item.harga * item.qty);
      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'row__del';
      del.textContent = '×';
      del.setAttribute('aria-label', 'Hapus ' + item.nama);
      del.addEventListener('click', function () {
        state.items.splice(index, 1);
        update();
      });
      head.appendChild(name);
      head.appendChild(amount);
      head.appendChild(del);

      var chips = document.createElement('div');
      chips.className = 'chips';
      chips.setAttribute('role', 'group');
      chips.setAttribute('aria-label', 'Siapa yang memesan ' + item.nama);

      state.peserta.forEach(function (p) {
        var on = item.ids.indexOf(p.id) > -1;
        var chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'chip';
        chip.textContent = p.nama;
        chip.setAttribute('aria-pressed', String(on));
        chip.addEventListener('click', function () {
          if (on) item.ids = item.ids.filter(function (id) { return id !== p.id; });
          else item.ids.push(p.id);
          update();
        });
        chips.appendChild(chip);
      });

      if (state.peserta.length > 1) {
        var allIds = state.peserta.map(function (p) { return p.id; });
        var allOn = allIds.every(function (id) { return item.ids.indexOf(id) > -1; });
        var all = document.createElement('button');
        all.type = 'button';
        all.className = 'chip chip--add';
        all.textContent = allOn ? 'Kosongkan' : 'Semua';
        all.addEventListener('click', function () {
          item.ids = allOn ? [] : allIds.slice();
          update();
        });
        chips.appendChild(all);
      }

      li.appendChild(head);
      li.appendChild(chips);
      ul.appendChild(li);
    });
  }

  /* ================= Render: hasil ================= */
  function renderHasil() {
    var h = L.hitung(state);
    var ul = $('hasil');
    ul.textContent = '';

    if (!state.peserta.length) {
      var empty = document.createElement('li');
      empty.className = 'empty';
      empty.textContent = 'Tambahkan peserta untuk melihat pembagian.';
      ul.appendChild(empty);
    }

    state.peserta.forEach(function (p, i) {
      var li = document.createElement('li');
      li.className = 'row';
      var av = document.createElement('span');
      av.className = 'avatar';
      av.textContent = (p.nama || '?').charAt(0).toUpperCase();
      var name = document.createElement('span');
      name.className = 'row__name';
      name.textContent = p.nama;
      var amount = document.createElement('span');
      amount.className = 'row__amount';
      amount.textContent = rp(h.amt[i]);
      var paid = document.createElement('button');
      paid.type = 'button';
      paid.className = 'badge ' + (p.lunas ? 'badge--paid' : 'badge--pending');
      paid.textContent = p.lunas ? 'Lunas' : 'Belum';
      paid.setAttribute('aria-label', 'Ubah status bayar ' + p.nama);
      paid.addEventListener('click', function () {
        p.lunas = !p.lunas;
        update();
      });
      li.appendChild(av);
      li.appendChild(name);
      li.appendChild(amount);
      li.appendChild(paid);
      ul.appendChild(li);
    });

    var lunas = state.peserta.filter(function (p) { return p.lunas; }).length;
    var paidAmount = L.sum(state.peserta.map(function (p, i) { return p.lunas ? h.amt[i] : 0; }));
    var grand = h.grand;

    $('s-total').textContent = rp(grand);
    $('s-paid').textContent = rp(paidAmount);
    $('s-sisa').textContent = rp(Math.max(0, grand - paidAmount));
    var status = $('s-status');
    status.textContent = lunas + ' dari ' + state.peserta.length + ' lunas';
    status.className = 'badge ' + (state.peserta.length && lunas === state.peserta.length ? 'badge--paid' : 'badge--pending');

    var warn = $('warn');
    var message = '';
    if (!state.peserta.length) {
      message = 'Belum ada peserta. Tambahkan nama teman di meja.';
    } else if (state.mode === 'item' && !state.items.length) {
      message = 'Mode per item aktif, tetapi belum ada item. Scan struk atau tambah manual.';
    } else if (state.mode === 'item' && h.belum > 0) {
      message = h.belum + ' item belum dipilih siapa yang memesan. ' + rp(h.unassigned) + ' dari tagihan belum dibebankan ke siapa pun.';
    }
    warn.hidden = !message;
    warn.textContent = message;

    renderPaybox();
  }

  function renderPaybox() {
    var box = $('paybox');
    box.textContent = '';
    var pay = state.pay || {};
    var hasList = Array.isArray(pay.rekeningList) && pay.rekeningList.length > 0;
    if (!pay.qris && !pay.rekening && !hasList) { box.hidden = true; return; }
    box.hidden = false;

    var wrap = document.createElement('div');
    wrap.style.marginTop = '14px';
    wrap.style.paddingTop = '14px';
    wrap.style.borderTop = '2px dashed var(--line)';

    var title = document.createElement('h4');
    title.textContent = 'Bayar ke';
    title.style.fontSize = '.85rem';
    title.style.marginBottom = '.5rem';
    wrap.appendChild(title);

    if (pay.qris) {
      var qr = document.createElement('div');
      qr.className = 'qr';
      qr.style.maxWidth = '180px';
      wrap.appendChild(qr);
      renderQR(qr, pay.qris, 'QRIS pembayaran');
    }

    var info = document.createElement('div');
    info.style.fontSize = '.82rem';
    info.style.color = 'var(--ink-soft)';
    info.style.marginTop = '.5rem';
    var lines = [];
    if (pay.rekening) lines.push('<strong>' + esc(pay.rekening) + '</strong>');
    if (pay.nama) lines.push('a.n. ' + esc(pay.nama));
    if (hasList) {
      pay.rekeningList.forEach(function (rk) {
        var label = (rk.bank ? esc(rk.bank) + ': ' : '') + '<strong>' + esc(rk.norek) + '</strong>';
        if (rk.nama) label += ' (a.n. ' + esc(rk.nama) + ')';
        lines.push(label);
      });
    }
    if (pay.catatan) lines.push('<span style="color:var(--muted)">' + esc(pay.catatan) + '</span>');
    info.innerHTML = lines.join('<br>');
    wrap.appendChild(info);
    box.appendChild(wrap);
  }

  /* ================= Render: pembayaran / lisensi ================= */
  function renderLicense() {
    var pro = isPro();
    var badge = $('license-badge');
    badge.textContent = pro ? 'Lifetime aktif' : 'Mode demo';
    badge.className = 'badge ' + (pro ? 'badge--paid' : 'badge--demo');

    $('demo-banner').hidden = pro;
    $('pay-fields').hidden = !pro;
    $('pay-lock').hidden = pro;
    $('pay-lock-badge').textContent = pro ? 'Aktif' : 'Lifetime';
    $('pay-lock-badge').className = 'badge ' + (pro ? 'badge--paid' : 'badge--pro');
  }

  function renderPriceLabels() {
    var label = C.priceLabel || rp(C.price || 49000);
    document.querySelectorAll('[data-price-label]').forEach(function (el) { el.textContent = label; });
  }

  function renderBuy() {
    var bank = C.payment || {};
    var note = $('buy-bank');
    if (bank.bank || bank.account) {
      note.innerHTML = '<strong>Transfer ' + esc(bank.bank || '') + '</strong><br>' +
        (bank.account ? 'No. rekening: <strong>' + esc(bank.account) + '</strong><br>' : '') +
        (bank.holder ? 'a.n. ' + esc(bank.holder) : '') +
        '<br>Setelah transfer, kirim bukti ke admin.';
      note.className = 'note';
    } else {
      note.textContent = 'Detail pembayaran belum diatur di assets/config.js. Hubungi admin melalui tombol di bawah.';
      note.className = 'note note--warn';
    }

    var wa = $('buy-wa');
    if (!C.waAdmin) {
      wa.disabled = true;
      wa.textContent = 'Nomor admin belum diatur';
    } else {
      wa.disabled = false;
      wa.textContent = 'Hubungi admin via WhatsApp';
    }
  }

  /* ================= Update siklus ================= */
  function update() {
    save();
    renderPeserta();
    renderItems();
    renderHasil();
  }

  function renderAll() {
    $('panel-rata').hidden = state.mode !== 'rata';
    $('panel-item').hidden = state.mode !== 'item';
    $('mode-hint').textContent = state.mode === 'rata' ? 'Dibagi rata' : 'Per item';
    syncInputs();
    renderPeserta();
    renderItems();
    renderHasil();
  }

  function syncInputs() {
    $('sesi-nama').value = state.sesi;
    $('total').value = state.total || '';
    $('service').value = state.service || '';
    $('pajak').value = state.pajak || '';
    $('diskon').value = state.diskon || '';
    $('pay-rekening').value = state.pay.rekening || '';
    $('pay-nama').value = state.pay.nama || '';
    $('pay-qris').value = state.pay.qris || '';
    $('pay-catatan').value = state.pay.catatan || '';
    renderRekeningList();
    document.querySelectorAll('input[name="mode"]').forEach(function (radio) {
      radio.checked = radio.value === state.mode;
    });
  }

  /* ================= Rekening pembayaran ================= */
  function renderRekeningList() {
    var ul = $('pay-rek-list');
    if (!ul) return;
    ul.textContent = '';
    var list = (state.pay && Array.isArray(state.pay.rekeningList)) ? state.pay.rekeningList : [];
    list.forEach(function (rk, idx) {
      var li = document.createElement('li');
      li.className = 'row';
      var info = document.createElement('div');
      info.className = 'row__main';
      info.innerHTML = '<strong>' + esc(rk.bank ? rk.bank + ' · ' : '') + esc(rk.norek) + '</strong>' +
        (rk.nama ? ' <span style="color:var(--muted)">a.n. ' + esc(rk.nama) + '</span>' : '');
      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'btn btn--ghost btn--sm';
      del.textContent = 'Hapus';
      del.addEventListener('click', function () {
        state.pay.rekeningList.splice(idx, 1);
        update();
        renderRekeningList();
      });
      li.appendChild(info);
      li.appendChild(del);
      ul.appendChild(li);
    });
  }

  function addRekening() {
    var bank = $('new-rek-bank').value.trim();
    var norek = $('new-rek-norek').value.trim();
    var nama = $('new-rek-nama').value.trim();
    if (!norek) {
      toast('Isi nomor rekening / e-wallet terlebih dahulu.');
      $('new-rek-norek').focus();
      return;
    }
    if (!state.pay.rekeningList) state.pay.rekeningList = [];
    if (state.pay.rekeningList.length >= 10) {
      toast('Maksimal 10 rekening pembayaran.');
      return;
    }
    state.pay.rekeningList.push({ bank: bank, norek: norek, nama: nama });
    $('new-rek-bank').value = '';
    $('new-rek-norek').value = '';
    $('new-rek-nama').value = '';
    update();
    renderRekeningList();
    toast('Norek pembayaran ditambahkan.');
  }

  /* ================= Ringkasan teks ================= */
  function ringkasan(includeLink) {
    var h = L.hitung(state);
    var lines = state.peserta.map(function (p, i) {
      return '- ' + p.nama + ': ' + rp(h.amt[i]) + (p.lunas ? ' (lunas)' : '');
    });
    var payLines = [];
    var pay = state.pay || {};
    if (pay.rekening) {
      payLines.push('- ' + pay.rekening + (pay.nama ? ' (a.n. ' + pay.nama + ')' : ''));
    }
    if (Array.isArray(pay.rekeningList)) {
      pay.rekeningList.forEach(function (rk) {
        payLines.push('- ' + (rk.bank ? rk.bank + ': ' : '') + rk.norek + (rk.nama ? ' (a.n. ' + rk.nama + ')' : ''));
      });
    }
    if (pay.catatan) payLines.push('Catatan: ' + pay.catatan);
    var payBlock = payLines.length ? '\n\nPembayaran:\n' + payLines.join('\n') : '';
    var text = 'Patungan ' + (state.sesi || 'BagiRata') + '\n' +
      'Total: ' + rp(h.grand) + '\n' +
      lines.join('\n') +
      payBlock;
    if (includeLink !== false) {
      text += '\n\nKlaim / lihat rincian: ' + shareUrl() + '\nDibuat dengan BagiRata';
    }
    return text;
  }

  /* ================= Share ================= */
  function openShare() {
    if (!state.peserta.length) {
      toast('Tambahkan peserta dulu sebelum membagikan.');
      return;
    }
    var url = shareUrl();
    $('share-link').value = url;
    renderQR($('share-qr'), url, 'QR link klaim patungan');
    openModal('modal-share');
  }

  function waShare() {
    var text = 'Patungan ' + (state.sesi || 'BagiRata') + '\nTotal: ' + rp(L.hitung(state).grand) +
      '\n\nBuka link ini untuk klaim menu yang kamu pesan:\n' + shareUrl();
    waOpen(text);
  }

  /* ================= OCR ================= */
  function muatOCR() {
    if (window.Tesseract) return Promise.resolve();
    return new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = TESSERACT_CDN;
      script.onload = resolve;
      script.onerror = function () { reject(new Error('mesin OCR tidak bisa dimuat')); };
      document.head.appendChild(script);
    });
  }

  function handleOCR(file) {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      $('ocr-status').textContent = 'Foto terlalu besar (maks 10 MB).';
      $('ocr-status').className = 'status status--err';
      return;
    }
    var info = $('ocr-status');
    info.className = 'status';
    info.textContent = 'Memuat mesin OCR...';
    muatOCR().then(function () {
      return window.Tesseract.recognize(file, 'ind', {
        logger: function (m) {
          if (m.status === 'recognizing text') {
            info.textContent = 'Membaca struk... ' + Math.round(m.progress * 100) + '%';
          }
        }
      });
    }).then(function (result) {
      var parsed = L.parseStruk(result.data.text);
      if (!parsed.items.length) {
        info.className = 'status status--err';
        info.textContent = 'Item tidak terbaca. Coba foto lebih terang dan lurus, atau isi manual.';
        return;
      }
      var allIds = state.peserta.map(function (p) { return p.id; });
      parsed.items.forEach(function (it) {
        state.items.push({ nama: it.nama, harga: it.harga, qty: it.qty, ids: allIds.slice() });
      });
      if (parsed.service) state.service = parsed.service;
      if (parsed.pajak) state.pajak = parsed.pajak;
      if (parsed.diskon) state.diskon = parsed.diskon;
      if (parsed.total) state.total = parsed.total;
      state.mode = 'item';
      update();
      syncInputs();
      $('panel-rata').hidden = true;
      $('panel-item').hidden = false;
      $('mode-hint').textContent = 'Per item';
      info.className = 'status status--ok';
      info.textContent = parsed.items.length + ' item terbaca. Periksa harga dan pilih siapa yang memesan tiap item.';
      toast(parsed.items.length + ' item ditambahkan dari struk.');
    }).catch(function (err) {
      info.className = 'status status--err';
      info.textContent = 'OCR gagal: ' + err.message + '. Pastikan terhubung internet.';
    }).then(function () { $('ocr-file').value = ''; });
  }

  /* ================= Ekspor ================= */
  function exportCSV() {
    if (!isPro()) {
      openModal('modal-license');
      toast('Ekspor tersedia untuk lisensi lifetime.');
      return;
    }
    var h = L.hitung(state);
    var rows = [['Peserta', 'Total (Rp)', 'Status', 'Item']];
    state.peserta.forEach(function (p, i) {
      var items = state.items.filter(function (it) { return it.ids.indexOf(p.id) > -1; })
        .map(function (it) { return it.qty + 'x ' + it.nama; }).join('; ');
      rows.push([p.nama, String(h.amt[i]), p.lunas ? 'Lunas' : 'Belum', items]);
    });
    rows.push(['TOTAL', String(h.grand), '', '']);
    var csv = '\uFEFF' + rows.map(function (row) {
      return row.map(function (cell) { return '"' + String(cell).replace(/"/g, '""') + '"'; }).join(',');
    }).join('\r\n');
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'bagirata-' + (state.sesi || 'patungan').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 3000);
    toast('CSV diunduh.');
  }

  /* ================= Klaim teman ================= */
  function openClaim(sharedState) {
    claim = { st: L.normalizeState(sharedState), by: '', selected: {} };
    $('claim-sesi').textContent = 'Sesi: ' + claim.st.sesi + ' · ' + claim.st.peserta.length + ' peserta';

    var select = $('claim-identity');
    select.innerHTML = '<option value="">— Pilih namamu —</option>';
    claim.st.peserta.forEach(function (p) {
      var opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.nama;
      select.appendChild(opt);
    });

    $('claim-status').textContent = '';
    renderClaimItems();
    renderClaimSummary();
    openModal('modal-claim');
  }

  function claimParticipant() {
    if (!claim || !claim.by) return null;
    var found = null;
    claim.st.peserta.forEach(function (p) { if (String(p.id) === String(claim.by)) found = p; });
    return found;
  }

  function renderClaimItems() {
    var ul = $('claim-items');
    ul.textContent = '';
    if (!claim.st.items.length) {
      var empty = document.createElement('li');
      empty.className = 'empty';
      empty.textContent = 'Belum ada item pada sesi ini.';
      ul.appendChild(empty);
      return;
    }
    claim.st.items.forEach(function (item, index) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'claim-item';
      btn.setAttribute('aria-pressed', String(!!claim.selected[index]));

      var check = document.createElement('span');
      check.className = 'claim-item__check';
      check.textContent = '✓';

      var body = document.createElement('span');
      body.className = 'claim-item__body';
      var title = document.createElement('strong');
      title.textContent = item.qty + '× ' + item.nama;
      var sub = document.createElement('span');
      if (!claim.by) {
        sub.textContent = item.ids.length ? item.ids.length + ' orang sudah klaim' : 'Belum ada yang klaim';
      } else {
        var others = item.ids.filter(function (id) { return String(id) !== String(claim.by); }).length;
        sub.textContent = others ? 'Juga dipesan ' + others + ' orang lain' : 'Hanya kamu yang klaim';
      }
      body.appendChild(title);
      body.appendChild(sub);

      var price = document.createElement('span');
      price.className = 'claim-item__price';
      price.textContent = rp(item.harga * item.qty);

      btn.appendChild(check);
      btn.appendChild(body);
      btn.appendChild(price);
      btn.addEventListener('click', function () {
        if (!claim.by) { toast('Pilih namamu dulu.'); return; }
        claim.selected[index] = !claim.selected[index];
        btn.setAttribute('aria-pressed', String(!!claim.selected[index]));
        renderClaimSummary();
      });
      ul.appendChild(btn);
    });
  }

  function claimClone() {
    var clone = L.clone(claim.st);
    var pid = claim.by;
    clone.items.forEach(function (item, index) {
      item.ids = item.ids.filter(function (id) { return String(id) !== String(pid); });
      if (claim.selected[index]) item.ids.push(pid);
    });
    return clone;
  }

  function renderClaimSummary() {
    if (!claim) return;
    var count = Object.keys(claim.selected).filter(function (k) { return claim.selected[k]; }).length;
    var amount = 0;
    if (claim.by) {
      var clone = claimClone();
      var h = L.hitung(clone);
      var idx = clone.peserta.findIndex(function (p) { return String(p.id) === String(claim.by); });
      amount = idx > -1 ? h.amt[idx] : 0;
    }
    $('claim-count').textContent = count;
    $('claim-total').textContent = rp(amount);
    var note = $('claim-note');
    if (claim.by) {
      note.textContent = 'Ini estimasi bagianmu. Nominal final dihitung penanggung tagihan setelah semua klaim masuk.';
    } else {
      note.textContent = 'Pilih namamu dulu, lalu ketuk menu yang kamu pesan.';
    }
  }

  function currentClaimItems() {
    return Object.keys(claim.selected)
      .filter(function (k) { return claim.selected[k]; })
      .map(function (k) {
        var index = Number(k);
        return { index: index, nama: claim.st.items[index].nama };
      });
  }

  function claimReturnUrl() {
    var participant = claimParticipant();
    var payload = L.encodeClaims({
      sesi: claim.st.sesi,
      by: claim.by,
      byName: participant ? participant.nama : '',
      items: currentClaimItems()
    });
    return baseUrl() + '#c=' + payload;
  }

  function sendClaim() {
    var participant = claimParticipant();
    if (!participant) { toast('Pilih namamu dulu.'); return; }
    var items = currentClaimItems();
    if (!items.length) { toast('Pilih minimal satu menu yang kamu pesan.'); return; }
    var clone = claimClone();
    var h = L.hitung(clone);
    var idx = clone.peserta.findIndex(function (p) { return String(p.id) === String(claim.by); });
    var amount = idx > -1 ? h.amt[idx] : 0;
    var lines = items.map(function (it) {
      var item = claim.st.items[it.index];
      return '- ' + item.qty + '× ' + item.nama + ' (' + rp(item.harga * item.qty) + ')';
    });
    var text = 'Halo, ini klaim pesanan saya di "' + claim.st.sesi + '":\n' +
      lines.join('\n') + '\n\nEstimasi bagian saya: ' + rp(amount) +
      '\n\nBuka link ini untuk menerapkan klaim ke sesi:\n' + claimReturnUrl();
    $('claim-status').textContent = 'Membuka WhatsApp...';
    waOpen(text);
    $('claim-status').textContent = 'Jika WhatsApp tidak terbuka, salin link klaim lalu kirim manual.';
  }

  /* ================= Klaim masuk ================= */
  function showClaimsBanner() {
    if (!pendingClaims) { $('claims-banner').hidden = true; return; }
    var text = 'Klaim dari ' + (pendingClaims.byName || 'teman') + ': ' + pendingClaims.items.length + ' item';
    if (pendingClaims.sesi && pendingClaims.sesi !== state.sesi) {
      text += ' (sesi "' + pendingClaims.sesi + '")';
    }
    $('claims-text').textContent = text + '. Tekan terapkan untuk memperbarui sesi saat ini.';
    $('claims-banner').hidden = false;
  }

  function applyClaims() {
    if (!pendingClaims) return;
    var result = L.mergeClaims(state, pendingClaims);
    state = result.state;
    state.mode = 'item';
    pendingClaims = null;
    save();
    renderAll();
    $('claims-banner').hidden = true;
    var msg = 'Klaim diterapkan: ' + result.applied + ' item.';
    if (result.addedParticipant) msg += ' Peserta baru ditambahkan.';
    if (result.skipped) msg += ' ' + result.skipped + ' item dilewati.';
    toast(msg);
  }

  /* ================= Routing link ================= */
  function handleRoute() {
    var hash = location.hash || '';
    if (hash.indexOf('#s=') === 0) {
      var shared = L.decodeState(hash.slice(3));
      clearHash();
      if (!shared) { toast('Link klaim tidak valid atau rusak.'); return; }
      openClaim(shared);
    } else if (hash.indexOf('#c=') === 0) {
      var claims = L.decodeClaims(hash.slice(3));
      clearHash();
      if (!claims) { toast('Link klaim balik tidak valid atau rusak.'); return; }
      pendingClaims = claims;
      showClaimsBanner();
      document.getElementById('aplikasi').scrollIntoView({ behavior: 'smooth' });
    }
  }

  function clearHash() {
    try { history.replaceState(null, '', location.pathname + location.search); }
    catch (err) { location.hash = ''; }
  }

  /* ================= Modal ================= */
  function openModal(id) {
    var modal = $(id);
    if (!modal || !modal.hidden) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    modalStack.push(id);
    document.body.style.overflow = 'hidden';
    var focusable = modal.querySelector('input:not([type="hidden"]), select, textarea, button, a[href]');
    if (focusable) setTimeout(function () { focusable.focus(); }, 20);
  }

  function closeModal(id) {
    var modal = $(id);
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modalStack = modalStack.filter(function (m) { return m !== id; });
    if (!modalStack.length) document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function closeTopModal() {
    if (modalStack.length) closeModal(modalStack[modalStack.length - 1]);
  }

  function trapFocus(event) {
    if (event.key !== 'Tab' || !modalStack.length) return;
    var modal = $(modalStack[modalStack.length - 1]);
    var nodes = modal.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]');
    if (!nodes.length) return;
    var first = nodes[0];
    var last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }

  /* ================= Lisensi ================= */
  function activateLicense() {
    var key = $('license-key').value.trim();
    var status = $('license-status');
    if (!key) {
      status.className = 'status status--err';
      status.textContent = 'Masukkan kode lisensi.';
      return;
    }
    if (!C.licenseEndpoint) {
      status.className = 'status status--err';
      status.textContent = 'Endpoint lisensi belum diatur.';
      return;
    }
    status.className = 'status';
    status.textContent = 'Memverifikasi...';
    $('btn-activate').disabled = true;

    fetch(C.licenseEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: key })
    }).then(function (res) {
      return res.json().then(function (data) { return { res: res, data: data }; });
    }).then(function (result) {
      if (result.res.ok && result.data && result.data.valid) {
        saveLicense({ key: key, name: result.data.name || '', valid: true, at: Date.now() });
        renderLicense();
        status.className = 'status status--ok';
        status.textContent = 'Lisensi aktif' + (result.data.name ? ' untuk ' + result.data.name : '') + '.';
        toast('Lifetime aktif. Seluruh fitur terbuka.');
        setTimeout(function () { closeModal('modal-license'); }, 900);
      } else {
        var message = (result.data && result.data.message) || 'Kode lisensi tidak valid.';
        status.className = 'status status--err';
        status.textContent = message;
      }
    }).catch(function () {
      status.className = 'status status--err';
      status.textContent = 'Tidak bisa menghubungi server lisensi. Coba lagi saat online, atau jalankan aplikasi lewat server lokal.';
    }).then(function () {
      $('btn-activate').disabled = false;
    });
  }

  function activateTesterAdmin() {
    saveLicense({ key: 'TESTER-ADMIN', name: 'Admin Tester', valid: true, tester: true, at: Date.now() });
    renderLicense();
    var status = $('license-status');
    if (status) {
      status.className = 'status status--ok';
      status.textContent = 'Mode Tester (Admin) aktif. Seluruh fitur lifetime terbuka.';
    }
    toast('Mode Tester (Admin) aktif.');
    setTimeout(function () { closeModal('modal-license'); }, 600);
  }

  function revalidateLicense() {
    if (!license || !license.key || license.tester || !C.licenseEndpoint) return;
    fetch(C.licenseEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: license.key })
    }).then(function (res) {
      return res.json().then(function (data) { return { res: res, data: data }; });
    }).then(function (result) {
      if (result.res.ok && result.data && result.data.valid) {
        saveLicense({ key: license.key, name: result.data.name || license.name, valid: true, at: Date.now() });
        renderLicense();
      } else if (result.data && result.data.configured === false) {
        // Server belum dikonfigurasi: pertahankan lisensi lokal.
      } else if (result.res.status === 401) {
        saveLicense(null);
        renderLicense();
      }
    }).catch(function () { /* offline: pertahankan lisensi tersimpan */ });
  }

  /* ================= Event ================= */
  function bind() {
    document.querySelectorAll('[data-price-label]').forEach(function (el) {
      el.textContent = C.priceLabel || rp(C.price || 49000);
    });

    document.querySelectorAll('input[name="mode"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (radio.checked) {
          state.mode = radio.value;
          renderAll();
          save();
        }
      });
    });

    var textFields = [
      ['sesi-nama', 'sesi', false],
      ['total', 'total', true],
      ['service', 'service', true],
      ['pajak', 'pajak', true],
      ['diskon', 'diskon', true]
    ];
    textFields.forEach(function (pair) {
      $(pair[0]).addEventListener('input', function () {
        state[pair[1]] = pair[2] ? Math.max(0, Number(this.value) || 0) : this.value;
        save();
        renderHasil();
      });
    });

    $('form-peserta').addEventListener('submit', function (event) {
      event.preventDefault();
      var name = $('p-nama').value.trim();
      if (!name) return;
      var all = state.items.map(function (it) { return it.ids.length === state.peserta.length; });
      var id = L.uid();
      state.peserta.push({ id: id, nama: name, lunas: false });
      state.items.forEach(function (it, i) { if (all[i]) it.ids.push(id); });
      event.target.reset();
      $('p-nama').focus();
      update();
    });

    $('form-item').addEventListener('submit', function (event) {
      event.preventDefault();
      var name = $('i-nama').value.trim();
      var price = Math.round(Number($('i-harga').value));
      var qty = Math.max(1, Math.round(Number($('i-qty').value)));
      if (!name || !(price > 0)) return;
      state.items.push({
        nama: name,
        harga: price,
        qty: qty,
        ids: state.peserta.map(function (p) { return p.id; })
      });
      event.target.reset();
      $('i-qty').value = 1;
      $('i-nama').focus();
      update();
    });

    $('btn-kosong').addEventListener('click', function () {
      if (!state.items.length) return;
      state.items = [];
      update();
    });

    $('btn-claim-all').addEventListener('click', function () {
      var allIds = state.peserta.map(function (p) { return p.id; });
      state.items.forEach(function (it) { it.ids = allIds.slice(); });
      update();
      toast('Semua item ditandai untuk semua peserta.');
    });

    $('ocr-file').addEventListener('change', function (event) {
      handleOCR(event.target.files && event.target.files[0]);
    });

    $('btn-share').addEventListener('click', openShare);
    $('btn-qr').addEventListener('click', function () {
      openShare();
      setTimeout(function () { $('share-qr').scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 80);
    });
    $('btn-copy').addEventListener('click', function () { copyText(ringkasan(true), 'Rincian disalin.'); });
    $('btn-wa-text').addEventListener('click', function () { waOpen(ringkasan(false)); });
    $('btn-add-rek').addEventListener('click', addRekening);
    $('btn-copy-link').addEventListener('click', function () { copyText($('share-link').value, 'Link klaim disalin.'); });
    $('btn-wa-link').addEventListener('click', waShare);
    $('btn-open-link').addEventListener('click', function () {
      var shared = L.decodeState(b64url(state));
      closeModal('modal-share');
      if (shared) openClaim(shared);
    });
    $('btn-csv').addEventListener('click', exportCSV);
    $('btn-print').addEventListener('click', function () { window.print(); });
    $('btn-reset').addEventListener('click', function () {
      if (!window.confirm('Reset sesi ini? Data peserta dan item akan dikembalikan ke contoh awal.')) return;
      state = L.initialState();
      save();
      renderAll();
      toast('Sesi direset.');
    });

    $('btn-license').addEventListener('click', function () { openModal('modal-license'); });
    $('btn-license-2').addEventListener('click', function () { openModal('modal-license'); });
    document.querySelectorAll('[data-buy]').forEach(function (btn) {
      btn.addEventListener('click', function () { closeModal('modal-license'); openModal('modal-buy'); });
    });
    $('btn-open-buy').addEventListener('click', function () { closeModal('modal-license'); openModal('modal-buy'); });
    $('btn-license-from-buy').addEventListener('click', function () { closeModal('modal-buy'); openModal('modal-license'); });
    $('btn-activate').addEventListener('click', activateLicense);
    if ($('btn-tester-admin')) $('btn-tester-admin').addEventListener('click', activateTesterAdmin);
    $('license-key').addEventListener('keydown', function (event) {
      if (event.key === 'Enter') activateLicense();
    });

    $('buy-wa').addEventListener('click', function () {
      if (!C.waAdmin) { toast('Atur nomor admin di assets/config.js.'); return; }
      var text = 'Halo admin BagiRata, saya ingin membeli lisensi lifetime ' + (C.priceLabel || rp(C.price)) + '.\nNama: \nBukti pembayaran: ';
      window.open('https://wa.me/' + C.waAdmin + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });

    var payFields = [
      ['pay-rekening', 'rekening'],
      ['pay-nama', 'nama'],
      ['pay-qris', 'qris'],
      ['pay-catatan', 'catatan']
    ];
    payFields.forEach(function (pair) {
      $(pair[0]).addEventListener('input', function () {
        state.pay[pair[1]] = this.value;
        save();
      });
      $(pair[0]).addEventListener('change', function () {
        state.pay[pair[1]] = this.value;
        save();
        renderPaybox();
      });
    });

    $('claim-identity').addEventListener('change', function () {
      if (!claim) return;
      claim.by = this.value;
      claim.selected = {};
      var pid = claim.by;
      if (pid) {
        claim.st.items.forEach(function (item, index) {
          if (item.ids.indexOf(pid) > -1) claim.selected[index] = true;
        });
      }
      renderClaimItems();
      renderClaimSummary();
    });
    $('btn-send-claim').addEventListener('click', sendClaim);
    $('btn-copy-claim').addEventListener('click', function () {
      if (!claim || !claim.by) { toast('Pilih namamu dulu.'); return; }
      if (!currentClaimItems().length) { toast('Pilih minimal satu menu.'); return; }
      copyText(claimReturnUrl(), 'Link klaim disalin. Kirim ke penanggung tagihan.');
    });

    $('btn-apply-claims').addEventListener('click', applyClaims);
    $('btn-dismiss-claims').addEventListener('click', function () {
      pendingClaims = null;
      $('claims-banner').hidden = true;
    });

    document.querySelectorAll('[data-close]').forEach(function (btn) {
      btn.addEventListener('click', function () { closeModal(btn.getAttribute('data-close')); });
    });
    document.querySelectorAll('.modal').forEach(function (modal) {
      modal.addEventListener('click', function (event) {
        if (event.target === modal) closeModal(modal.id);
      });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeTopModal();
      else trapFocus(event);
    });

    var nav = document.querySelector('.nav');
    var burger = document.querySelector('.nav__burger');
    burger.addEventListener('click', function () {
      var open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('.nav__links a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });

    window.addEventListener('hashchange', handleRoute);
  }

  function init() {
    document.querySelectorAll('[data-price-label]').forEach(function (el) {
      el.textContent = C.priceLabel || rp(C.price || 49000);
    });
    renderAll();
    renderLicense();
    renderBuy();
    bind();
    revalidateLicense();
    handleRoute();
    if (license) toast('Lifetime aktif. Seluruh fitur terbuka.');
  }

  init();
})();
