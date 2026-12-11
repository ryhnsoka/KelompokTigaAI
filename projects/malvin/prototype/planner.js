/* =========================================================
   planner.js — Perhitungan blok kerja (fungsi murni, tanpa DOM)
   ---------------------------------------------------------
   Dipisah agar mudah dipindahkan ke Flutter (Dart).
   Semua perhitungan waktu memakai zona waktu LOKAL.
   Tanggal keluar sebagai ISO string (UTC) untuk disimpan.
   ========================================================= */

const Planner = (function () {
  'use strict';

  const PRIORITY_WEIGHT = { low: 1, medium: 1.5, high: 2 };
  const MIN_SESSION = 25;   // durasi minimum satu sesi kerja (menit)
  const MAX_SESSION = 120;  // durasi maksimum satu sesi kerja (menit)
  const BUFFER_RATIO = 0.8;  // 20% kapasitas harian disisakan sebagai buffer

  /* ---------- util tanggal/waktu (lokal) ---------- */
  function toDate(v) { return v instanceof Date ? new Date(v.getTime()) : new Date(v); }
  function startOfDay(d) { const x = toDate(d); x.setHours(0, 0, 0, 0); return x; }
  function addDays(d, n) { const x = toDate(d); x.setDate(x.getDate() + n); return x; }
  function sameDay(a, b) { return startOfDay(a).getTime() === startOfDay(b).getTime(); }
  function dayKey(d) {
    const x = toDate(d);
    const m = String(x.getMonth() + 1).padStart(2, '0');
    const dd = String(x.getDate()).padStart(2, '0');
    return x.getFullYear() + '-' + m + '-' + dd;
  }
  function minutesOf(hhmm) {
    const p = String(hhmm || '0:00').split(':');
    return (Number(p[0]) || 0) * 60 + (Number(p[1]) || 0);
  }
  function dateAt(day, hhmm) {
    const x = startOfDay(day);
    const m = minutesOf(hhmm);
    x.setHours(Math.floor(m / 60), m % 60, 0, 0);
    return x;
  }
  function overlaps(aS, aE, bS, bE) { return aS < bE && bS < aE; }

  function subtractIntervals(windows, iv) {
    const out = [];
    windows.forEach(function (w) {
      if (!overlaps(w[0], w[1], iv.s, iv.e)) { out.push(w); return; }
      if (w[0] < iv.s) out.push([w[0], iv.s]);
      if (iv.e < w[1]) out.push([iv.e, w[1]]);
    });
    return out;
  }

  /* ---------- format (dipakai juga oleh UI) ---------- */
  function fmtTanggal(d) {
    return toDate(d).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' });
  }
  function fmtTanggalPendek(d) {
    return toDate(d).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' });
  }
  function fmtWaktu(d) {
    return toDate(d).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  }
  function fmtMenit(m) {
    const mm = Math.round(m);
    if (mm < 60) return mm + ' menit';
    const j = Math.floor(mm / 60), s = mm % 60;
    return s ? j + 'j ' + s + 'm' : j + ' jam';
  }

  /* ---------- event: ekspansi event berulang mingguan ---------- */
  function expandEvents(events, fromDate, toDate_) {
    const out = [];
    (events || []).forEach(function (ev) {
      const s = toDate(ev.start), e = toDate(ev.end);
      const dur = Math.max(0, e.getTime() - s.getTime());
      if (ev.recurring === 'weekly') {
        let cur = startOfDay(s);
        let guard = 0;
        while (cur <= toDate_ && guard < 2000) {
          const occStart = dateAt(cur, '00:00');
          occStart.setHours(s.getHours(), s.getMinutes(), 0, 0);
          const occEnd = new Date(occStart.getTime() + dur);
          if (occStart.getTime() >= startOfDay(fromDate).getTime() && occStart <= toDate_) {
            out.push({
              id: ev.id, title: ev.title, location: ev.location || '',
              start: occStart, end: occEnd, recurring: ev.recurring, originId: ev.id
            });
          }
          cur = addDays(cur, 7);
          guard++;
        }
      } else {
        if (s <= toDate_ && e >= fromDate) {
          out.push({
            id: ev.id, title: ev.title, location: ev.location || '',
            start: s, end: e, recurring: ev.recurring || 'none', originId: ev.id
          });
        }
      }
    });
    out.sort(function (a, b) { return a.start - b.start; });
    return out;
  }

  /* ---------- urgency (aturan 2) ---------- */
  function hitungUrgensi(task, now) {
    const nowD = toDate(now);
    const deadline = toDate(task.deadline);
    const sisaHari = Math.max(1, Math.ceil((deadline.getTime() - nowD.getTime()) / 86400000));
    const bobot = PRIORITY_WEIGHT[task.priority] || 1;
    return ((task.estimateMin || 0) / sisaHari) * bobot;
  }

  /* =========================================================
     hitungBlokKerja(tasks, events, settings, now, opts)
     opts: { existingBlocks: [], carriedOver: [{taskId, minutes}] }
     Return: { blocks, alerts, capacityByDay }
     ========================================================= */
  function hitungBlokKerja(tasks, events, settings, now, opts) {
    opts = opts || {};
    const existingBlocks = opts.existingBlocks || [];
    const carriedOver = opts.carriedOver || [];

    const S = {
      dayStart: settings.dayStart || '08:00',
      dayEnd: settings.dayEnd || '22:00',
      breakMinutes: typeof settings.breakMinutes === 'number' ? settings.breakMinutes : 120,
      maxSessionsPerDay: typeof settings.maxSessionsPerDay === 'number' ? settings.maxSessionsPerDay : 2
    };

    const nowD = toDate(now);
    const nowMs = nowD.getTime();
    const today = startOfDay(nowD);

    const openTasks = (tasks || []).filter(function (t) { return t.status !== 'done'; });

    /* horizon: hari ini sampai hari deadline terjauh */
    let horizonEnd = addDays(today, 14);
    openTasks.forEach(function (t) {
      const d = startOfDay(toDate(t.deadline));
      if (d > horizonEnd) horizonEnd = d;
    });
    horizonEnd = addDays(horizonEnd, 1);

    /* 1. event occurrence + interval sibuk per hari */
    const occurrences = expandEvents(events || [], today, horizonEnd);
    const busy = {};        // dayKey -> [{s,e}] event + blok done + blok baru
    const eventMinutes = {}; // dayKey -> menit event
    const eventIntervals = {}; // dayKey -> [{s,e}] khusus event (untuk penempatan istirahat)

    function pushBusy(k, s, e) {
      if (!busy[k]) busy[k] = [];
      busy[k].push({ s: s.getTime(), e: e.getTime() });
    }
    occurrences.forEach(function (o) {
      const k = dayKey(o.start);
      pushBusy(k, o.start, o.end);
      eventMinutes[k] = (eventMinutes[k] || 0) + Math.round((o.end.getTime() - o.start.getTime()) / 60000);
      if (!eventIntervals[k]) eventIntervals[k] = [];
      eventIntervals[k].push({ s: o.start.getTime(), e: o.end.getTime() });
    });

    /* blok lama yang sudah 'done' tetap occupying waktu */
    const doneBlocks = (existingBlocks || []).filter(function (b) { return b.status === 'done'; });
    doneBlocks.forEach(function (b) {
      const s = toDate(b.start), e = toDate(b.end);
      pushBusy(dayKey(s), s, e);
    });

    /* 2. kapasitas harian = (jam akhir - jam mulai) - event - istirahat, dikali buffer 20% */
    const capacity = {};
    for (let d = new Date(today); d < horizonEnd; d = addDays(d, 1)) {
      const k = dayKey(d);
      const total = minutesOf(S.dayEnd) - minutesOf(S.dayStart);
      const cap = Math.max(0, Math.floor((total - (eventMinutes[k] || 0) - S.breakMinutes) * BUFFER_RATIO));
      capacity[k] = cap;
    }

    /* 3. pemakaian slot harian */
    const used = {};     // dayKey -> menit terpakai
    const sessionCount = {}; // dayKey -> jumlah sesi
    doneBlocks.forEach(function (b) {
      const k = dayKey(b.start);
      used[k] = (used[k] || 0) + Math.round((toDate(b.end).getTime() - toDate(b.start).getTime()) / 60000);
      sessionCount[k] = (sessionCount[k] || 0) + 1;
    });

    const planned = [];
    let seq = 0;

    /* interval istirahat: 120 menit di tengah hari, digeser bila bentrok event */
    function breakInterval(day) {
      const k = dayKey(day);
      const ws = dateAt(day, S.dayStart).getTime();
      const we = dateAt(day, S.dayEnd).getTime();
      if (S.breakMinutes <= 0) return null;
      let start = ws + 240 * 60000;
      for (let i = 0; i < 12; i++) {
        if (start + S.breakMinutes * 60000 > we) break;
        const clash = (eventIntervals[k] || []).filter(function (iv) {
          return overlaps(start, start + S.breakMinutes * 60000, iv.s, iv.e);
        });
        if (!clash.length) return { s: start, e: start + S.breakMinutes * 60000 };
        start = clash[clash.length - 1].e;
      }
      return null;
    }

    /* jendela waktu kosong pada satu hari (setiap hari dihitung ulang) */
    function freeWindows(day) {
      const k = dayKey(day);
      const ws = dateAt(day, S.dayStart).getTime();
      const we = dateAt(day, S.dayEnd).getTime();
      let win = [[ws, we]];
      (busy[k] || []).forEach(function (iv) { win = subtractIntervals(win, iv); });
      const brk = breakInterval(day);
      if (brk) win = subtractIntervals(win, brk);
      return win.filter(function (w) { return w[1] > w[0]; });
    }

    /* cari slot: mode 'backward' = terdekat ke tenggat, 'forward' = terdekat ke sekarang */
    function placeOnDay(day, duration, limitMs, mode) {
      const wins = freeWindows(day);
      if (mode === 'forward') {
        for (let i = 0; i < wins.length; i++) {
          let s = wins[i][0];
          if (sameDay(day, today)) s = Math.max(s, nowMs);
          const e = s + duration * 60000;
          if (e > wins[i][1]) continue;
          if (limitMs && e > limitMs) continue;
          return { start: new Date(s), end: new Date(e) };
        }
        return null;
      }
      for (let i = wins.length - 1; i >= 0; i--) {
        let e = wins[i][1];
        if (limitMs) e = Math.min(e, limitMs);
        const s = e - duration * 60000;
        if (s < wins[i][0]) continue;
        if (sameDay(day, today) && s < nowMs) continue;
        return { start: new Date(s), end: new Date(e) };
      }
      return null;
    }

    function commit(taskId, slot) {
      const k = dayKey(slot.start);
      const dur = Math.round((slot.end.getTime() - slot.start.getTime()) / 60000);
      used[k] = (used[k] || 0) + dur;
      sessionCount[k] = (sessionCount[k] || 0) + 1;
      pushBusy(k, slot.start, slot.end);
      planned.push({
        id: 'bl-' + Date.now().toString(36) + '-' + (seq++),
        taskId: taskId,
        start: slot.start.toISOString(),
        end: slot.end.toISOString(),
        status: 'planned'
      });
    }

    /* 4. sesi terlewat yang dijadwalkan ulang: dipasang paling awal (dekat sekarang) */
    carriedOver.forEach(function (c) {
      let rem = c.minutes;
      for (let d = new Date(today); rem > 0 && d < horizonEnd; d = addDays(d, 1)) {
        const k = dayKey(d);
        if (sessionCount[k] >= S.maxSessionsPerDay) continue;
        const dur = Math.min(MAX_SESSION, rem);
        if ((used[k] || 0) + dur > (capacity[k] || 0)) continue;
        const slot = placeOnDay(d, dur, null, 'forward');
        if (!slot) continue;
        commit(c.taskId, slot);
        rem -= dur;
      }
    });

    /* 5. urutkan task belum selesai berdasarkan urgency menurun (aturan 3) */
    const sorted = openTasks.slice().sort(function (a, b) {
      const d = hitungUrgensi(b, nowD) - hitungUrgensi(a, nowD);
      if (d !== 0) return d;
      return toDate(a.deadline).getTime() - toDate(b.deadline).getTime();
    });

    const alerts = [];

    sorted.forEach(function (task) {
      const doneMin = doneBlocks.filter(function (b) { return b.taskId === task.id; })
        .reduce(function (s, b) {
          return s + Math.round((toDate(b.end).getTime() - toDate(b.start).getTime()) / 60000);
        }, 0);
      const carriedMin = carriedOver.filter(function (c) { return c.taskId === task.id; })
        .reduce(function (s, c) { return s + c.minutes; }, 0);

      let remaining = Math.max(0, (task.estimateMin || 0) - doneMin - carriedMin);
      if (remaining <= 0) return;

      const deadline = toDate(task.deadline);
      const overdue = deadline.getTime() < nowMs;

      /* hari terakhir yang boleh dipakai:
         - deadline hari ini -> hari ini (malam juga boleh)
         - deadline di masa depan -> HARI SEBELUM tanggal deadline
           (hari tenggat dipakai sebagai penyangga; contoh: deadline Kamis -> kerja Rabu & sebelumnya) */
      const lastDay = sameDay(deadline, today) ? today : addDays(startOfDay(deadline), -1);

      if (overdue) {
        /* Lewat tenggat: kerjakan secepatnya -> penempatan MAJU dari sekarang
           (batas tenggat yang sudah lewat diabaikan; sisa tetap diusahakan). */
        for (let d = new Date(today); remaining > 0 && d < horizonEnd; d = addDays(d, 1)) {
          const k = dayKey(d);
          if (sessionCount[k] >= S.maxSessionsPerDay) continue;
          const dur = Math.min(MAX_SESSION, remaining);
          if ((used[k] || 0) + dur > (capacity[k] || 0)) continue;
          const slot = placeOnDay(d, dur, null, 'forward');
          if (!slot) continue;
          commit(task.id, slot);
          remaining -= dur;
        }
        if (remaining > 0) {
          for (let d = new Date(today); remaining > 0 && d < horizonEnd; d = addDays(d, 1)) {
            const k = dayKey(d);
            while (remaining > 0 && sessionCount[k] < S.maxSessionsPerDay) {
              const dur = Math.min(MAX_SESSION, remaining);
              if ((used[k] || 0) + dur > (capacity[k] || 0)) break;
              const slot = placeOnDay(d, dur, null, 'forward');
              if (!slot) break;
              commit(task.id, slot);
              remaining -= dur;
            }
          }
        }
      } else {
        /* pass 1: satu sesi per hari, mundur dari hari paling dekat dengan tenggat */
        for (let d = new Date(lastDay); remaining > 0 && d >= today; d = addDays(d, -1)) {
          const k = dayKey(d);
          if (sessionCount[k] >= S.maxSessionsPerDay) continue;
          const dur = Math.min(MAX_SESSION, remaining);
          if ((used[k] || 0) + dur > (capacity[k] || 0)) continue;
          const slot = placeOnDay(d, dur, deadline.getTime(), 'backward');
          if (!slot) continue;
          commit(task.id, slot);
          remaining -= dur;
        }

        /* pass 2: kalau masih kurang, tambah sesi di hari yang sama (maks sesi/hari tetap berlaku) */
        if (remaining > 0) {
          for (let d = new Date(lastDay); remaining > 0 && d >= today; d = addDays(d, -1)) {
            const k = dayKey(d);
            while (remaining > 0 && sessionCount[k] < S.maxSessionsPerDay) {
              const dur = Math.min(MAX_SESSION, remaining);
              if ((used[k] || 0) + dur > (capacity[k] || 0)) break;
              const slot = placeOnDay(d, dur, deadline.getTime(), 'backward');
              if (!slot) break;
              commit(task.id, slot);
              remaining -= dur;
            }
          }
        }
      }

      if (overdue) {
        alerts.push({
          taskId: task.id,
          type: 'overdue',
          message: remaining > 0
            ? 'Sudah lewat tenggat dan sisa waktu tidak cukup. Kerjakan yang bisa, lalu tekan Selesai.'
            : 'Sudah lewat tenggat. Kerjakan sesi yang dijadwalkan, lalu tekan Selesai untuk konfirmasi.'
        });
      } else if (remaining > 0) {
        alerts.push({
          taskId: task.id,
          type: 'risky',
          message: 'Waktu sebelum tenggat tidak cukup untuk ' + fmtMenit(remaining) +
            ' tersisa. Turunkan estimasi, tambah jam kerja, atau mundurkan tenggat.'
        });
      }
    });

    return { blocks: planned, alerts: alerts, capacityByDay: capacity };
  }

  return {
    hitungBlokKerja: hitungBlokKerja,
    hitungUrgensi: hitungUrgensi,
    expandEvents: expandEvents,
    fmtTanggal: fmtTanggal,
    fmtTanggalPendek: fmtTanggalPendek,
    fmtWaktu: fmtWaktu,
    fmtMenit: fmtMenit,
    sameDay: sameDay,
    dayKey: dayKey,
    startOfDay: startOfDay,
    addDays: addDays,
    toDate: toDate,
    MIN_SESSION: MIN_SESSION,
    MAX_SESSION: MAX_SESSION
  };
})();
