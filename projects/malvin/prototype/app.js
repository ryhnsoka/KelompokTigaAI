/* app.js — state, render, dan event handler untuk prototipe Fokus */
(function () {
  'use strict';

  /* ================= state ================= */
  const STORAGE_KEY = 'fokus-tugas.v1';
  const DEFAULT_SETTINGS = { dayStart: '08:00', dayEnd: '22:00', breakMinutes: 120, maxSessionsPerDay: 2 };
  const MAX_RECORD_SEC = 90;
  const NAMA = 'Malvin';

  let state = { events: [], tasks: [], blocks: [], notes: [], settings: Object.assign({}, DEFAULT_SETTINGS) };
  let ui = { view: 'today', weekOffset: 0, detail: null, alerts: [], carried: [] };
  let quick = { kind: 'task', dl: 'today', est: 60, prio: 'medium', customDate: '' };
  let rec = { stream: null, mr: null, chunks: [], timer: null, startTs: 0, dataUrl: null, durationSec: 0, recog: null, audioCtx: null, analyser: null, raf: 0, active: false, finalText: '' };

  /* ================= helper ================= */
  const $ = function (sel, root) { return (root || document).querySelector(sel); };
  const $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  const esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  const uid = function (p) { return p + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7); };
  const clamp = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };

  function toLocalInput(iso) {
    const d = new Date(iso);
    const p = function (n) { return String(n).padStart(2, '0'); };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function salam(d) {
    const h = d.getHours();
    if (h < 11) return 'Selamat pagi, ' + NAMA;
    if (h < 15) return 'Selamat siang, ' + NAMA;
    if (h < 18) return 'Selamat sore, ' + NAMA;
    return 'Selamat malam, ' + NAMA;
  }
  function startOfWeek(d) {
    const x = new Date(d); x.setHours(0, 0, 0, 0);
    const diff = (x.getDay() + 6) % 7; // Senin = 0
    x.setDate(x.getDate() - diff);
    return x;
  }
  const HARI_SINGKAT = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

  /* ================= penyimpanan ================= */
  function load() {
    let raw = null;
    try { raw = localStorage.getItem(STORAGE_KEY); } catch (e) { raw = null; }
    if (!raw) { seed(); return; }
    try {
      const parsed = JSON.parse(raw);
      state = {
        events: Array.isArray(parsed.events) ? parsed.events : [],
        tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
        blocks: Array.isArray(parsed.blocks) ? parsed.blocks : [],
        notes: Array.isArray(parsed.notes) ? parsed.notes : [],
        settings: Object.assign({}, DEFAULT_SETTINGS, parsed.settings || {})
      };
    } catch (e) {
      console.warn('Data tersimpan rusak, memuat data demo.', e);
      seed();
    }
  }
  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      toast('Penyimpanan browser penuh. Hapus catatan suara lama untuk melanjutkan.', true);
    }
  }

  /* ================= data demo ================= */
  function seed() {
    const now = new Date();
    const iso = function (d) { return d.toISOString(); };
    function dayAt(offset, h, m) {
      const d = new Date(now);
      d.setDate(d.getDate() + offset);
      d.setHours(h, m || 0, 0, 0);
      return d;
    }
    function lastWeekdayAt(dow, h, m) {
      const d = new Date(now);
      d.setHours(h, m || 0, 0, 0);
      const diff = (d.getDay() - dow + 7) % 7;
      d.setDate(d.getDate() - diff);
      return d;
    }

    state.events = [
      { id: uid('ev'), title: 'Kuliah Metode Penelitian', start: iso(lastWeekdayAt(1, 8, 0)), end: iso(lastWeekdayAt(1, 11, 0)), location: 'Ruang A-204', recurring: 'weekly', createdAt: now.toISOString() },
      { id: uid('ev'), title: 'Kuliah Analitik Data', start: iso(lastWeekdayAt(2, 8, 0)), end: iso(lastWeekdayAt(2, 10, 0)), location: 'Lab Komputasi', recurring: 'weekly', createdAt: now.toISOString() },
      { id: uid('ev'), title: 'Kuliah Kewirausahaan', start: iso(lastWeekdayAt(3, 13, 0)), end: iso(lastWeekdayAt(3, 15, 30)), location: 'Ruang B-101', recurring: 'weekly', createdAt: now.toISOString() }
    ];

    state.tasks = [
      { id: uid('tk'), title: 'Draft esai: studi kelayakan usaha', course: 'Kewirausahaan', deadline: iso(dayAt(4, 23, 59)), estimateMin: 240, priority: 'high', status: 'todo', createdAt: now.toISOString() },
      { id: uid('tk'), title: 'Analisis data survei', course: 'Analitik Data', deadline: iso(dayAt(2, 23, 59)), estimateMin: 180, priority: 'medium', status: 'todo', createdAt: now.toISOString() },
      { id: uid('tk'), title: 'Bahan presentasi kelompok: business model', course: 'Metode Penelitian', deadline: iso(dayAt(1, 9, 0)), estimateMin: 300, priority: 'high', status: 'todo', createdAt: now.toISOString() },
      { id: uid('tk'), title: 'Rangkuman bab 3 + bacaan pendukung', course: 'Analitik Data', deadline: iso(dayAt(9, 23, 59)), estimateMin: 60, priority: 'low', status: 'todo', createdAt: now.toISOString() }
    ];

    state.blocks = [];
    state.notes = [];
    state.settings = Object.assign({}, DEFAULT_SETTINGS);
    save();
  }

  /* ================= planner ================= */
  function replan() {
    const res = Planner.hitungBlokKerja(state.tasks, state.events, state.settings, new Date(), {
      existingBlocks: state.blocks,
      carriedOver: ui.carried
    });
    ui.alerts = res.alerts || [];
    const keep = state.blocks.filter(function (b) { return b.status !== 'planned'; });
    state.blocks = keep.concat(res.blocks || []);

    // blok 'planned' yang sudah lewat waktunya menjadi 'missed'
    const now = Date.now();
    state.blocks.forEach(function (b) {
      if (b.status === 'planned' && new Date(b.end).getTime() < now) b.status = 'missed';
    });

    ui.carried = [];
    save();
  }

  /* ================= render: umum ================= */
  function switchView(name) {
    ui.view = name;
    $$('.view').forEach(function (v) { v.classList.toggle('is-active', v.id === 'view-' + name); });
    $$('.nav-btn').forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-view') === name); });
    $('#fab').hidden = (name !== 'today');
  }

  function renderAll() {
    renderToday();
    renderCalendar();
    renderSettings();
    $('#topbar-date').textContent = Planner.fmtTanggalPendek(new Date());
  }

  function toast(msg, isError) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.toggle('is-error', !!isError);
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.hidden = true; }, 3400);
  }

  function confirmAction(title, text, okLabel) {
    return new Promise(function (resolve) {
      const dlg = $('#dlg-confirm');
      if (!dlg || typeof dlg.showModal !== 'function') { resolve(window.confirm(text)); return; }
      $('#dlg-title').textContent = title;
      $('#dlg-text').textContent = text;
      $('#dlg-ok').textContent = okLabel || 'Hapus';
      dlg.returnValue = 'cancel';
      const onClose = function () {
        dlg.removeEventListener('close', onClose);
        resolve(dlg.returnValue === 'ok');
      };
      dlg.addEventListener('close', onClose);
      dlg.showModal();
    });
  }

  /* ================= render: HARI INI ================= */
  function renderToday() {
    const now = new Date();
    $('#today-greeting').textContent = salam(now);
    $('#today-date').textContent = Planner.fmtTanggal(now);

    /* banner pengingat simulasi */
    const banners = [];
    const overdue = ui.alerts.filter(function (a) { return a.type === 'overdue'; });
    const risky = ui.alerts.filter(function (a) { return a.type === 'risky'; });
    const missed = state.blocks.filter(function (b) { return b.status === 'missed'; });

    if (overdue.length) {
      banners.push('<div class="notice notice-danger">⏰ ' + overdue.length + ' tugas sudah lewat tenggat. Selesaikan, lalu tekan “Selesai” untuk konfirmasi.</div>');
    }
    if (risky.length) {
      banners.push('<div class="notice notice-warn">⚠️ ' + risky.length + ' tugas berisiko: sisa waktu sebelum tenggat tidak cukup untuk semua sesi. Buka detail untuk menyesuaikan.</div>');
    }
    if (missed.length) {
      banners.push('<div class="notice notice-warn">🕘 Ada ' + missed.length + ' sesi kerja terlewat. Buka detail tugas lalu tekan “Jadwalkan ulang”.</div>');
    }
    $('#today-banners').innerHTML = banners.join('');

    /* fokus: maksimal 3 item */
    const focus = buildFocus(now);
    const list = $('#focus-list');
    if (!focus.length) {
      list.innerHTML = '<li class="empty-state">' +
        '<div class="empty-icon" aria-hidden="true">🌤️</div>' +
        '<p class="empty-title">Hari ini masih lapang</p>' +
        '<p class="empty-text">Belum ada sesi yang harus dikerjakan. Kamu bisa beristirahat, atau rekam tugas baru dengan tombol mikrofon.</p>' +
        '</li>';
    } else {
      list.innerHTML = focus.map(focusItemHtml).join('');
    }
    $('#focus-count').textContent = focus.length + '/3';

    const openTasks = state.tasks.filter(function (t) { return t.status !== 'done'; });
    const rest = Math.max(0, openTasks.length - focus.length);
    const foot = $('#focus-foot');
    if (rest > 0) {
      foot.hidden = false;
      foot.textContent = rest + ' tugas lain menunggu di Kalender.';
    } else {
      foot.hidden = true;
    }

    /* agenda event hari ini */
    const todayEvents = Planner.expandEvents(state.events, now, now);
    const evList = $('#today-events');
    if (!todayEvents.length) {
      evList.innerHTML = '<li class="muted-line">Tidak ada event hari ini.</li>';
    } else {
      evList.innerHTML = todayEvents.map(function (e) {
        const past = e.end.getTime() < now.getTime();
        return '<li class="event-item' + (past ? ' is-past' : '') + '" data-action="open-detail" data-type="event" data-id="' + e.originId + '">' +
          '<div class="event-time">' + Planner.fmtWaktu(e.start) + '–' + Planner.fmtWaktu(e.end) + '</div>' +
          '<div class="event-main"><div class="event-title">' + esc(e.title) + '</div>' +
          (e.location ? '<div class="event-meta">📍 ' + esc(e.location) + '</div>' : '') +
          '</div></li>';
      }).join('');
    }
  }

  function buildFocus(now) {
    const openTasks = state.tasks.filter(function (t) { return t.status !== 'done'; });
    const items = [];
    openTasks.forEach(function (t) {
      const deadline = new Date(t.deadline);
      const isOverdue = deadline.getTime() < now.getTime();
      const todayBlock = state.blocks
        .filter(function (b) { return b.taskId === t.id && b.status === 'planned' && Planner.sameDay(new Date(b.start), now); })
        .sort(function (a, b) { return new Date(a.start) - new Date(b.start); })[0];
      if (isOverdue) {
        items.push({ task: t, block: todayBlock || null, overdue: true });
      } else if (todayBlock) {
        items.push({ task: t, block: todayBlock, overdue: false });
      }
    });
    items.sort(function (a, b) {
      if (a.overdue !== b.overdue) return a.overdue ? -1 : 1;
      return Planner.hitungUrgensi(b.task, now) - Planner.hitungUrgensi(a.task, now);
    });
    return items.slice(0, 3);
  }

  function focusItemHtml(item) {
    const t = item.task;
    const b = item.block;
    const dur = b ? Math.round((new Date(b.end) - new Date(b.start)) / 60000) : (t.estimateMin || 0);
    const waktu = b
      ? Planner.fmtWaktu(new Date(b.start)) + '–' + Planner.fmtWaktu(new Date(b.end))
      : 'Belum dijadwalkan hari ini';
    const meta = [];
    if (t.course) meta.push('<span class="chip chip-course">' + esc(t.course) + '</span>');
    meta.push('<span class="meta-item">⏱ ' + Planner.fmtMenit(dur) + '</span>');
    meta.push('<span class="meta-item">🕒 ' + waktu + '</span>');
    if (item.overdue) meta.push('<span class="meta-item meta-danger">Lewat tenggat</span>');

    return '<li class="focus-item' + (item.overdue ? ' is-overdue' : '') + '">' +
      '<div class="focus-main" data-action="open-detail" data-type="task" data-id="' + t.id + '">' +
      '<div class="focus-title">' + esc(t.title) + '</div>' +
      '<div class="focus-meta">' + meta.join('') + '</div>' +
      '</div>' +
      '<div class="focus-actions">' +
      '<button class="btn-primary btn-sm" data-action="complete-task" data-id="' + t.id + '">✓ Selesai</button>' +
      '<button class="btn-ghost btn-sm" data-action="open-detail" data-type="task" data-id="' + t.id + '">Detail</button>' +
      '</div></li>';
  }

  /* ================= render: KALENDER ================= */
  function renderCalendar() {
    const monday = Planner.addDays(startOfWeek(new Date()), ui.weekOffset * 7);
    $('#week-label').textContent = Planner.fmtTanggalPendek(monday) + ' – ' + Planner.fmtTanggalPendek(Planner.addDays(monday, 6));

    const days = [];
    for (let i = 0; i < 7; i++) days.push(Planner.addDays(monday, i));

    $('#week-strip').innerHTML = days.map(function (d) {
      const today = Planner.sameDay(d, new Date());
      return '<button class="wd' + (today ? ' is-today' : '') + '" data-action="goto-day" data-key="' + Planner.dayKey(d) + '">' +
        '<span class="wd-name">' + HARI_SINGKAT[d.getDay()] + '</span>' +
        '<span class="wd-num">' + d.getDate() + '</span></button>';
    }).join('');

    const weekEnd = Planner.addDays(monday, 7);
    const occurrences = Planner.expandEvents(state.events, monday, weekEnd);
    const now = new Date();

    $('#week-days').innerHTML = days.map(function (d) {
      const key = Planner.dayKey(d);
      const dayEvents = occurrences.filter(function (e) { return Planner.sameDay(e.start, d); });
      const dayBlocks = state.blocks.filter(function (b) { return Planner.sameDay(new Date(b.start), d); })
        .sort(function (a, b) { return new Date(a.start) - new Date(b.start); });
      const dayDeadlines = state.tasks.filter(function (t) {
        return t.status !== 'done' && Planner.sameDay(new Date(t.deadline), d);
      });

      const rows = [];

      dayEvents.forEach(function (e) {
        const past = e.end.getTime() < now.getTime();
        rows.push({
          sort: e.start.getTime(),
          html: '<li class="cal-item cal-event' + (past ? ' is-past' : '') + '" data-action="open-detail" data-type="event" data-id="' + e.originId + '">' +
            '<span class="cal-time">' + Planner.fmtWaktu(e.start) + '\u2013' + Planner.fmtWaktu(e.end) + '</span>' +
            '<span class="cal-tag">Event</span>' +
            '<span class="cal-title">' + esc(e.title) + '</span></li>'
        });
      });

      dayBlocks.forEach(function (b) {
        const t = state.tasks.find(function (x) { return x.id === b.taskId; });
        if (!t) return;
        const st = new Date(b.start), en = new Date(b.end);
        const isOverdue = t.status !== 'done' && new Date(t.deadline).getTime() < now.getTime();
        const cls = 'cal-block' + (b.status === 'done' ? ' is-done' : '') + (b.status === 'missed' ? ' is-missed' : '') +
          (isOverdue ? ' is-overdue' : '') + (t.status === 'done' ? ' is-task-done' : '');
        rows.push({
          sort: st.getTime() + 1,
          html: '<li class="cal-item ' + cls + '" data-action="open-detail" data-type="task" data-id="' + t.id + '">' +
            '<span class="cal-time">' + Planner.fmtWaktu(st) + '–' + Planner.fmtWaktu(en) + '</span>' +
            '<span class="cal-tag">' + (b.status === 'done' ? 'Selesai' : b.status === 'missed' ? 'Terlewat' : 'Blok kerja') + '</span>' +
            '<span class="cal-title">' + esc(t.title) + '</span></li>'
        });
      });

      dayDeadlines.forEach(function (t) {
        rows.push({
          sort: new Date(t.deadline).getTime(),
          html: '<li class="cal-item cal-deadline" data-action="open-detail" data-type="task" data-id="' + t.id + '">' +
            '<span class="cal-time">' + Planner.fmtWaktu(new Date(t.deadline)) + '</span>' +
            '<span class="cal-tag">Tenggat</span>' +
            '<span class="cal-title">' + esc(t.title) + '</span></li>'
        });
      });

      rows.sort(function (a, b) { return a.sort - b.sort; });

      const isToday = Planner.sameDay(d, now);
      return '<section class="day-block" id="day-' + key + '">' +
        '<div class="day-head"><span>' + Planner.fmtTanggalPendek(d) + (isToday ? ' · hari ini' : '') + '</span>' +
        '<span class="day-count">' + rows.length + ' item</span></div>' +
        (rows.length ? '<ul class="cal-list">' + rows.map(function (r) { return r.html; }).join('') + '</ul>'
          : '<p class="muted-line">Kosong.</p>') +
        '</section>';
    }).join('');
  }

  /* ================= render: PENGATURAN ================= */
  function renderSettings() {
    $('#set-start').value = state.settings.dayStart;
    $('#set-end').value = state.settings.dayEnd;
    $('#set-break').value = state.settings.breakMinutes;
    $('#set-max').value = state.settings.maxSessionsPerDay;
  }

  /* ================= quick add ================= */
  function openQuick(kind) {
    quick = { kind: kind || 'task', dl: 'today', est: 60, prio: 'medium', customDate: '' };
    $('#qa-text').value = '';
    $('#qa-title').value = '';
    $('#qa-date-wrap').hidden = true;
    $('#qa-date').value = '';
    $('#qa-weekly').checked = false;
    $('#voice-error').hidden = true;
    setQuickKind(quick.kind);
    updateQuickChips();
    openSheet('#sheet-quick');
    setTimeout(function () { $('#qa-text').focus(); }, 80);
  }

  function setQuickKind(kind) {
    quick.kind = kind;
    $$('#qa-kind .chip').forEach(function (c) { c.classList.toggle('is-on', c.getAttribute('data-kind') === kind); });
    const isEvent = kind === 'event';
    $('#qa-est-field').hidden = isEvent;
    $('#qa-prio-field').hidden = isEvent;
    $('#qa-event-fields').hidden = !isEvent;
    $('#qa-deadline-label').textContent = isEvent ? 'Tanggal event' : 'Tenggat';
    $('#qa-title').placeholder = isEvent ? 'Nama event' : 'Judul tugas';
    $('#rec-hint').textContent = isEvent ? 'Tekan untuk merekam. Event memakai jam mulai di bawah.' : 'Tekan untuk merekam. Maksimal 90 detik.';
  }

  function updateQuickChips() {
    $$('#qa-deadline .chip').forEach(function (c) { c.classList.toggle('is-on', c.getAttribute('data-dl') === quick.dl); });
    $$('#qa-est .chip').forEach(function (c) { c.classList.toggle('is-on', Number(c.getAttribute('data-min')) === quick.est); });
    $$('#qa-prio .chip').forEach(function (c) { c.classList.toggle('is-on', c.getAttribute('data-prio') === quick.prio); });
    $('#qa-date-wrap').hidden = quick.dl !== 'custom';
  }

  function resolveDeadline() {
    const base = new Date();
    if (quick.dl === 'custom' && $('#qa-date').value) {
      const parts = $('#qa-date').value.split('-');
      base.setFullYear(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      base.setHours(23, 59, 0, 0);
      return base;
    }
    const add = quick.dl === 'tomorrow' ? 1 : quick.dl === 'd3' ? 3 : quick.dl === 'd7' ? 7 : 0;
    base.setDate(base.getDate() + add);
    base.setHours(23, 59, 0, 0);
    return base;
  }

  function deriveTitle(text) {
    const t = String(text || '').trim();
    if (!t) return '';
    const first = t.split(/[.!?\n]/)[0].trim();
    const cut = first.length > 64 ? first.slice(0, 61).trim() + '…' : first;
    return cut.charAt(0).toUpperCase() + cut.slice(1);
  }

  function saveQuick() {
    const text = $('#qa-text').value.trim();
    const titleInput = $('#qa-title').value.trim();
    const title = titleInput || deriveTitle(text) || (quick.kind === 'task' ? 'Tugas baru' : 'Event baru');
    const nowIso = new Date().toISOString();

    if (quick.kind === 'task') {
      const deadline = resolveDeadline();
      const task = {
        id: uid('tk'), title: title, course: '', deadline: deadline.toISOString(),
        estimateMin: quick.est, priority: quick.prio, status: 'todo', createdAt: nowIso
      };
      state.tasks.push(task);
      if (rec.dataUrl) {
        state.notes.push({
          id: uid('nt'), taskId: task.id, audioDataUrl: rec.dataUrl,
          transcript: text, durationSec: rec.durationSec, createdAt: nowIso
        });
      }
      resetRecorder();
      replan();
      renderAll();
      closeSheets();
      switchView('today');
      toast('Tugas disimpan. Blok kerja dijadwalkan otomatis.');
    } else {
      const date = resolveDeadline();
      const startStr = $('#qa-start').value || '08:00';
      const endStr = $('#qa-end').value || '09:00';
      const start = new Date(date); start.setHours(Number(startStr.split(':')[0]), Number(startStr.split(':')[1]), 0, 0);
      let end = new Date(date); end.setHours(Number(endStr.split(':')[0]), Number(endStr.split(':')[1]), 0, 0);
      if (end <= start) end = new Date(start.getTime() + 60 * 60000);
      state.events.push({
        id: uid('ev'), title: title, start: start.toISOString(), end: end.toISOString(),
        location: '', recurring: $('#qa-weekly').checked ? 'weekly' : 'none', createdAt: nowIso
      });
      resetRecorder();
      replan();
      renderAll();
      closeSheets();
      switchView('calendar');
      toast('Event tersimpan.');
    }
  }

  /* ================= sheet ================= */
  function openSheet(sel) {
    const el = $(sel);
    el.hidden = false;
    document.body.classList.add('no-scroll');
  }
  function closeSheets() {
    $$('.backdrop').forEach(function (b) { b.hidden = true; });
    document.body.classList.remove('no-scroll');
    if (rec.active) stopRecording();
    ui.detail = null;
  }

  /* ================= detail ================= */
  function openDetail(type, id) {
    ui.detail = { type: type, id: id };
    renderDetail();
    openSheet('#sheet-detail');
  }

  function sessItem(b, task) {
    const st = new Date(b.start), en = new Date(b.end);
    const dur = Math.round((en - st) / 60000);
    const overdue = task && task.status !== 'done' && new Date(task.deadline).getTime() < Date.now();
    const cls = 'sess ' + (b.status === 'done' ? 'is-done' : b.status === 'missed' ? 'is-missed' : 'is-planned') +
      (overdue && b.status !== 'done' ? ' is-overdue' : '');
    const label = b.status === 'done' ? 'Selesai' : b.status === 'missed' ? 'Terlewat' : 'Direncanakan';
    return '<li class="' + cls + '">' +
      '<div class="sess-main"><div class="sess-time">' + Planner.fmtTanggalPendek(st) + ' · ' + Planner.fmtWaktu(st) + '–' + Planner.fmtWaktu(en) + '</div>' +
      '<div class="sess-meta">' + dur + ' menit · ' + label + '</div></div>' +
      (b.status !== 'done' ? '<button class="btn-ghost btn-sm" data-action="reschedule" data-id="' + b.id + '">Jadwalkan ulang</button>' : '') +
      '</li>';
  }

  function noteItem(n) {
    return '<div class="note">' +
      '<div class="note-head"><span class="pill">🎙 ' + (n.durationSec || 0) + ' dtk</span>' +
      '<button class="btn-danger-ghost btn-sm" data-action="delete-note" data-id="' + n.id + '">Hapus audio</button></div>' +
      '<audio controls preload="none" src="' + n.audioDataUrl + '"></audio>' +
      '<label class="field"><span class="field-label">Transkrip (bisa diedit)</span>' +
      '<textarea rows="2" data-note-id="' + n.id + '">' + esc(n.transcript || '') + '</textarea></label>' +
      '</div>';
  }

  function renderDetail() {
    if (!ui.detail) return;
    const type = ui.detail.type, id = ui.detail.id;
    const body = $('#detail-body');

    if (type === 'task') {
      const t = state.tasks.find(function (x) { return x.id === id; });
      if (!t) { closeSheets(); return; }
      $('#detail-title').textContent = 'Detail tugas';
      const blocks = state.blocks.filter(function (b) { return b.taskId === t.id; })
        .sort(function (a, b) { return new Date(a.start) - new Date(b.start); });
      const notes = state.notes.filter(function (n) { return n.taskId === t.id; });
      const alert = ui.alerts.find(function (a) { return a.taskId === t.id; });
      const isDone = t.status === 'done';

      body.innerHTML =
        (alert ? '<div class="notice ' + (alert.type === 'overdue' ? 'notice-danger' : 'notice-warn') + '">' + esc(alert.message) + '</div>' : '') +
        '<label class="field"><span class="field-label">Judul</span><input type="text" id="dt-title" value="' + esc(t.title) + '" /></label>' +
        '<label class="field"><span class="field-label">Mata kuliah (opsional)</span><input type="text" id="dt-course" value="' + esc(t.course || '') + '" placeholder="mis. Kewirausahaan" /></label>' +
        '<div class="row">' +
        '<label class="field"><span class="field-label">Tenggat</span><input type="datetime-local" id="dt-deadline" value="' + toLocalInput(t.deadline) + '" /></label>' +
        '<label class="field"><span class="field-label">Estimasi (menit)</span><input type="number" id="dt-est" min="5" step="5" value="' + (t.estimateMin || 30) + '" /></label>' +
        '</div>' +
        '<div class="field"><span class="field-label">Prioritas</span><div class="chips" id="dt-prio">' +
        '<button class="chip' + (t.priority === 'low' ? ' is-on' : '') + '" data-action="dt-prio" data-prio="low">Rendah</button>' +
        '<button class="chip' + (t.priority === 'medium' ? ' is-on' : '') + '" data-action="dt-prio" data-prio="medium">Sedang</button>' +
        '<button class="chip' + (t.priority === 'high' ? ' is-on' : '') + '" data-action="dt-prio" data-prio="high">Tinggi</button>' +
        '</div></div>' +
        '<section class="sub"><h3>Sesi kerja</h3>' +
        (blocks.length
          ? '<ul class="sess-list">' + blocks.map(function (b) { return sessItem(b, t); }).join('') + '</ul>'
          : '<p class="hint">Belum ada sesi. Simpan dengan tenggat dan estimasi yang masuk akal.</p>') +
        '</section>' +
        '<section class="sub"><h3>Catatan suara</h3>' +
        (notes.length ? notes.map(noteItem).join('') : '<p class="hint">Tidak ada catatan suara untuk tugas ini.</p>') +
        '</section>' +
        '<div class="sheet-actions">' +
        '<button class="btn-primary btn-block" data-action="dt-save">Simpan perubahan</button>' +
        (isDone
          ? '<button class="btn-ghost btn-block" data-action="dt-reopen">Buka lagi (belum selesai)</button>'
          : '<button class="btn-ghost btn-block" data-action="complete-task" data-id="' + t.id + '">Tandai selesai</button>') +
        '<button class="btn-danger-ghost btn-block" data-action="dt-delete">Hapus tugas</button>' +
        '</div>';
    } else {
      const e = state.events.find(function (x) { return x.id === id; });
      if (!e) { closeSheets(); return; }
      $('#detail-title').textContent = 'Detail event';
      body.innerHTML =
        '<label class="field"><span class="field-label">Judul</span><input type="text" id="de-title" value="' + esc(e.title) + '" /></label>' +
        '<label class="field"><span class="field-label">Lokasi (opsional)</span><input type="text" id="de-loc" value="' + esc(e.location || '') + '" /></label>' +
        '<div class="row">' +
        '<label class="field"><span class="field-label">Mulai</span><input type="datetime-local" id="de-start" value="' + toLocalInput(e.start) + '" /></label>' +
        '<label class="field"><span class="field-label">Selesai</span><input type="datetime-local" id="de-end" value="' + toLocalInput(e.end) + '" /></label>' +
        '</div>' +
        '<label class="field"><span class="field-label">Pengulangan</span>' +
        '<select id="de-rec"><option value="none"' + (e.recurring !== 'weekly' ? ' selected' : '') + '>Sekali saja</option>' +
        '<option value="weekly"' + (e.recurring === 'weekly' ? ' selected' : '') + '>Berulang mingguan</option></select></label>' +
        '<div class="sheet-actions">' +
        '<button class="btn-primary btn-block" data-action="de-save">Simpan perubahan</button>' +
        '<button class="btn-danger-ghost btn-block" data-action="de-delete">Hapus event</button>' +
        '</div>';
    }
  }

  /* ================= aksi task/event ================= */
  function completeTask(id) {
    const t = state.tasks.find(function (x) { return x.id === id; });
    if (!t) return;
    t.status = 'done';
    // sesi yang belum selesai dihapus; sesi yang sudah selesai tetap sebagai riwayat
    state.blocks = state.blocks.filter(function (b) { return !(b.taskId === id && b.status !== 'done'); });
    replan();
    renderAll();
    if (ui.detail && ui.detail.id === id) renderDetail();
    toast('Mantap, tugas ditandai selesai. ✅');
  }

  function reopenTask(id) {
    const t = state.tasks.find(function (x) { return x.id === id; });
    if (!t) return;
    t.status = 'todo';
    replan();
    renderAll();
    renderDetail();
    toast('Tugas dibuka lagi. Blok kerja dijadwalkan ulang.');
  }

  function deleteTask(id) {
    confirmAction('Hapus tugas?', 'Tugas, sesi kerja, dan catatan suaranya ikut terhapus. Tindakan ini tidak bisa dibatalkan.', 'Hapus')
      .then(function (ok) {
        if (!ok) return;
        state.tasks = state.tasks.filter(function (t) { return t.id !== id; });
        state.blocks = state.blocks.filter(function (b) { return b.taskId !== id; });
        state.notes = state.notes.filter(function (n) { return n.taskId !== id; });
        replan();
        renderAll();
        closeSheets();
        toast('Tugas dihapus.');
      });
  }

  function deleteEvent(id) {
    confirmAction('Hapus event?', 'Event ini akan dihapus dari kalender.', 'Hapus')
      .then(function (ok) {
        if (!ok) return;
        state.events = state.events.filter(function (e) { return e.id !== id; });
        replan();
        renderAll();
        closeSheets();
        toast('Event dihapus.');
      });
  }

  function saveTaskEdits() {
    const t = state.tasks.find(function (x) { return x.id === ui.detail.id; });
    if (!t) return;
    const title = $('#dt-title').value.trim();
    if (!title) { toast('Judul tidak boleh kosong.', true); return; }
    t.title = title;
    t.course = $('#dt-course').value.trim();
    const dl = $('#dt-deadline').value;
    if (dl) t.deadline = new Date(dl).toISOString();
    t.estimateMin = clamp(Number($('#dt-est').value) || 30, 5, 1440);
    const prioOn = $('#dt-prio .chip.is-on');
    if (prioOn) t.priority = prioOn.getAttribute('data-prio');
    $$('#detail-body textarea[data-note-id]').forEach(function (ta) {
      const n = state.notes.find(function (x) { return x.id === ta.getAttribute('data-note-id'); });
      if (n) n.transcript = ta.value;
    });
    replan();
    renderAll();
    renderDetail();
    toast('Perubahan disimpan. Blok kerja dijadwalkan ulang.');
  }

  function saveEventEdits() {
    const e = state.events.find(function (x) { return x.id === ui.detail.id; });
    if (!e) return;
    const title = $('#de-title').value.trim();
    if (!title) { toast('Judul tidak boleh kosong.', true); return; }
    const startVal = $('#de-start').value, endVal = $('#de-end').value;
    if (!startVal || !endVal) { toast('Jam mulai dan selesai wajib diisi.', true); return; }
    const s = new Date(startVal), en = new Date(endVal);
    if (en <= s) { toast('Jam selesai harus setelah jam mulai.', true); return; }
    e.title = title;
    e.location = $('#de-loc').value.trim();
    e.start = s.toISOString();
    e.end = en.toISOString();
    e.recurring = $('#de-rec').value === 'weekly' ? 'weekly' : 'none';
    replan();
    renderAll();
    renderDetail();
    toast('Event diperbarui. Blok kerja disesuaikan.');
  }

  function rescheduleBlock(blockId) {
    const b = state.blocks.find(function (x) { return x.id === blockId; });
    if (!b) return;
    const minutes = Math.round((new Date(b.end) - new Date(b.start)) / 60000);
    state.blocks = state.blocks.filter(function (x) { return x.id !== blockId; });
    ui.carried = [{ taskId: b.taskId, minutes: minutes }];
    replan();
    renderAll();
    renderDetail();
    toast('Sesi dijadwalkan ulang ke slot terdekat.');
  }

  /* ================= rekaman & transkrip ================= */
  function showVoiceError(msg) {
    const el = $('#voice-error');
    el.textContent = msg;
    el.hidden = false;
  }

  async function startRecording() {
    if (rec.active) return;
    $('#voice-error').hidden = true;

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showVoiceError('Mikrofon tidak tersedia di browser ini (atau halaman dibuka tanpa localhost). Ketik saja — tetap bisa disimpan.');
      $('#qa-text').focus();
      return;
    }

    try {
      rec.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      showVoiceError('Izin mikrofon ditolak. Kamu tetap bisa mengetik catatan di kotak teks.');
      $('#qa-text').focus();
      return;
    }

    try {
      rec.mr = new MediaRecorder(rec.stream);
    } catch (err) {
      showVoiceError('Perekam audio tidak didukung browser ini. Ketik saja catatanmu.');
      $('#qa-text').focus();
      return;
    }

    rec.chunks = [];
    rec.dataUrl = null;
    rec.durationSec = 0;
    rec.finalText = '';
    rec.active = true;
    rec.startTs = Date.now();

    rec.mr.ondataavailable = function (e) { if (e.data && e.data.size) rec.chunks.push(e.data); };
    rec.mr.onstop = function () {
      const blob = new Blob(rec.chunks, { type: rec.mr.mimeType || 'audio/webm' });
      rec.durationSec = Math.round((Date.now() - rec.startTs) / 1000);
      const reader = new FileReader();
      reader.onload = function () { rec.dataUrl = reader.result; };
      reader.readAsDataURL(blob);
      stopStream();
    };
    rec.mr.start();

    $('#rec-btn').classList.add('is-rec');
    $('#rec-btn').textContent = '⏹';
    $('#rec-hint').textContent = 'Merekam… tekan lagi untuk berhenti.';
    updateTimer();
    rec.timer = setInterval(updateTimer, 250);
    rec.autoStop = setTimeout(stopRecording, MAX_RECORD_SEC * 1000);
    startMeter();
    startSpeech();
  }

  function updateTimer() {
    const sec = Math.min(MAX_RECORD_SEC, Math.round((Date.now() - rec.startTs) / 1000));
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    $('#rec-timer').textContent = m + ':' + s;
  }

  function startSpeech() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      showVoiceError('Browser ini tidak mendukung transkrip otomatis (Web Speech API). Audio tetap direkam — ketik judulnya manual.');
      $('#qa-text').focus();
      return;
    }
    try {
      const r = new SR();
      r.lang = 'id-ID';
      r.continuous = true;
      r.interimResults = true;
      r.onresult = function (ev) {
        let interim = '';
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const t = ev.results[i][0].transcript;
          if (ev.results[i].isFinal) rec.finalText += t + ' ';
          else interim += t;
        }
        const combined = (rec.finalText + interim).trim();
        $('#qa-text').value = combined;
        if (!$('#qa-title').value.trim()) $('#qa-title').value = deriveTitle(combined);
      };
      r.onerror = function (ev) {
        if (ev.error === 'not-allowed') showVoiceError('Izin mikrofon untuk transkrip ditolak. Ketik manual ya.');
        else if (ev.error === 'network') showVoiceError('Transkrip otomatis butuh koneksi internet (layanan browser). Ketik manual bila tetap gagal.');
      };
      r.onend = function () {
        if (rec.active) { try { r.start(); } catch (e) { /* abaikan */ } }
      };
      rec.recog = r;
      r.start();
    } catch (e) {
      showVoiceError('Transkrip otomatis gagal dimulai. Ketik manual saja.');
    }
  }

  function startMeter() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC || !rec.stream) return;
    try {
      rec.audioCtx = new AC();
      const src = rec.audioCtx.createMediaStreamSource(rec.stream);
      const an = rec.audioCtx.createAnalyser();
      an.fftSize = 256;
      src.connect(an);
      rec.analyser = an;
      const data = new Uint8Array(an.frequencyBinCount);
      const loop = function () {
        if (!rec.analyser) return;
        rec.analyser.getByteTimeDomainData(data);
        let peak = 0;
        for (let i = 0; i < data.length; i++) peak = Math.max(peak, Math.abs(data[i] - 128));
        $('#meter-fill').style.width = Math.min(100, Math.round((peak / 128) * 100)) + '%';
        rec.raf = requestAnimationFrame(loop);
      };
      loop();
    } catch (e) { /* meter opsional */ }
  }

  function stopStream() {
    if (rec.stream) {
      rec.stream.getTracks().forEach(function (t) { t.stop(); });
      rec.stream = null;
    }
    if (rec.audioCtx) {
      try { rec.audioCtx.close(); } catch (e) { /* abaikan */ }
      rec.audioCtx = null;
    }
    rec.analyser = null;
    if (rec.raf) cancelAnimationFrame(rec.raf);
    rec.raf = 0;
    $('#meter-fill').style.width = '0%';
  }

  function stopRecording() {
    if (!rec.active) return;
    rec.active = false;
    clearInterval(rec.timer);
    clearTimeout(rec.autoStop);
    if (rec.recog) { try { rec.recog.onend = null; rec.recog.stop(); } catch (e) { /* abaikan */ } rec.recog = null; }
    if (rec.mr && rec.mr.state !== 'inactive') { try { rec.mr.stop(); } catch (e) { /* abaikan */ } }
    $('#rec-btn').classList.remove('is-rec');
    $('#rec-btn').textContent = '🎙️';
    $('#rec-hint').textContent = 'Rekaman berhenti. Periksa teks, lalu simpan.';
  }

  function resetRecorder() {
    if (rec.active) stopRecording();
    stopStream();
    rec.dataUrl = null;
    rec.durationSec = 0;
    rec.finalText = '';
    $('#rec-timer').textContent = '00:00';
  }

  /* ================= event delegation ================= */
  document.addEventListener('click', function (ev) {
    const el = ev.target.closest('[data-action]');
    if (!el) return;
    const action = el.getAttribute('data-action');

    switch (action) {
      case 'nav':
        switchView(el.getAttribute('data-view'));
        break;
      case 'open-quick':
        openQuick('task');
        break;
      case 'new-task':
        openQuick('task');
        break;
      case 'new-event':
        openQuick('event');
        break;
      case 'close-sheet':
        closeSheets();
        break;
      case 'week-prev':
        ui.weekOffset -= 1; renderCalendar();
        break;
      case 'week-next':
        ui.weekOffset += 1; renderCalendar();
        break;
      case 'goto-day': {
        const target = document.getElementById('day-' + el.getAttribute('data-key'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        break;
      }
      case 'open-detail':
        openDetail(el.getAttribute('data-type'), el.getAttribute('data-id'));
        break;
      case 'complete-task':
        completeTask(el.getAttribute('data-id'));
        break;
      case 'dt-reopen':
        reopenTask(ui.detail.id);
        break;
      case 'dt-save':
        saveTaskEdits();
        break;
      case 'de-save':
        saveEventEdits();
        break;
      case 'dt-delete':
        deleteTask(ui.detail.id);
        break;
      case 'de-delete':
        deleteEvent(ui.detail.id);
        break;
      case 'reschedule':
        rescheduleBlock(el.getAttribute('data-id'));
        break;
      case 'delete-note': {
        const id = el.getAttribute('data-id');
        state.notes = state.notes.filter(function (n) { return n.id !== id; });
        save();
        renderDetail();
        toast('Catatan suara dihapus.');
        break;
      }
      case 'qa-kind':
        setQuickKind(el.getAttribute('data-kind'));
        break;
      case 'qa-deadline':
        quick.dl = el.getAttribute('data-dl');
        updateQuickChips();
        break;
      case 'qa-est':
        quick.est = Number(el.getAttribute('data-min'));
        updateQuickChips();
        break;
      case 'qa-prio':
        quick.prio = el.getAttribute('data-prio');
        updateQuickChips();
        break;
      case 'toggle-record':
        if (rec.active) stopRecording(); else startRecording();
        break;
      case 'save-quick':
        saveQuick();
        break;
      case 'dt-prio':
        $$('#dt-prio .chip').forEach(function (c) { c.classList.remove('is-on'); });
        el.classList.add('is-on');
        break;
      case 'reset-demo':
        confirmAction('Reset data demo?', 'Semua data saat ini akan diganti dengan data contoh baru.', 'Reset')
          .then(function (ok) {
            if (!ok) return;
            seed();
            replan();
            renderAll();
            switchView('today');
            toast('Data demo dimuat ulang.');
          });
        break;
      default:
        break;
    }
  });

  /* klik backdrop untuk menutup sheet */
  document.addEventListener('click', function (ev) {
    if (ev.target.classList && ev.target.classList.contains('backdrop')) closeSheets();
  });

  /* Escape menutup sheet */
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') closeSheets();
  });

  /* pengaturan */
  ['set-start', 'set-end', 'set-break', 'set-max'].forEach(function (id) {
    const el = document.getElementById(id);
    el.addEventListener('change', function () {
      if (id === 'set-start') state.settings.dayStart = el.value || '08:00';
      if (id === 'set-end') state.settings.dayEnd = el.value || '22:00';
      if (id === 'set-break') state.settings.breakMinutes = clamp(Number(el.value) || 0, 0, 480);
      if (id === 'set-max') state.settings.maxSessionsPerDay = clamp(Number(el.value) || 1, 1, 6);
      replan();
      renderAll();
      toast('Pengaturan disimpan. Blok kerja dijadwalkan ulang.');
    });
  });

  /* tombol dialog konfirmasi */
  $('#dlg-ok').addEventListener('click', function () {
    const dlg = $('#dlg-confirm');
    dlg.returnValue = 'ok';
    dlg.close();
  });
  $('#dlg-cancel').addEventListener('click', function () {
    const dlg = $('#dlg-confirm');
    dlg.returnValue = 'cancel';
    dlg.close();
  });

  /* ================= init ================= */
  load();
  replan();
  renderAll();
  switchView('today');
})();
