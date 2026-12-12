(() => {
  "use strict";

  const STORAGE_KEY = "reda_entries_v1";
  const DEMO_FLAG_KEY = "reda_is_demo_v1";
  const TOMORROW_DONE_KEY = "reda_tomorrow_done_v1";

  const MOODS = {
    5: { label: "Tenang", cls: "mood-tone-5" },
    4: { label: "Baik", cls: "mood-tone-4" },
    3: { label: "Biasa", cls: "mood-tone-3" },
    2: { label: "Gelisah", cls: "mood-tone-2" },
    1: { label: "Cemas", cls: "mood-tone-1" }
  };

  const BEDTIMES = {
    "sebelum-2230": "Sebelum 22.30",
    "2230-2330": "22.30 - 23.30",
    "2330-0030": "23.30 - 00.30",
    "lewat-0030": "Lewat 00.30"
  };

  const TRIGGERS = [
    { id: "kopi-sore", label: "Kopi / kafein sore", kind: "risk" },
    { id: "telat-makan", label: "Telat makan / pedas", kind: "risk" },
    { id: "maag-gerd", label: "Maag / asam lambung", kind: "risk" },
    { id: "sakit-kepala", label: "Sakit kepala / tegang layar", kind: "risk" },
    { id: "tugas-menumpuk", label: "Tugas / kerja menumpuk", kind: "risk" },
    { id: "macet-lelah", label: "Macet / lelah di jalan", kind: "risk" },
    { id: "kurang-tidur", label: "Kurang tidur semalam", kind: "risk" },
    { id: "gulir-medsos", label: "Gulir medsos lewat 23.00", kind: "risk" },
    { id: "gerak-ringan", label: "Olahraga ringan / jalan", kind: "calm" },
    { id: "ngobrol-hangat", label: "Ngobrol hangat / istirahat", kind: "calm" }
  ];

  const triggerMap = Object.fromEntries(TRIGGERS.map((t) => [t.id, t]));

  const formatDateKey = (d) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const shiftDateKey = (daysAgo) => {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - daysAgo);
    return formatDateKey(d);
  };

  const formatDateIndo = (dateKey) => {
    const [y, m, d] = dateKey.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
  };

  const buildDemoEntries = () => [
    {
      id: "demo-14",
      date: shiftDateKey(13),
      mood: 4,
      bedtime: "2230-2330",
      triggers: ["gerak-ringan", "ngobrol-hangat"],
      tomorrowAction: "Siapkan bahan diskusi kelompok 15 menit setelah sarapan.",
      releaseNote: "",
      gratitude: "Sore sempat jalan kaki keliling taman kampus."
    },
    {
      id: "demo-13",
      date: shiftDateKey(12),
      mood: 2,
      bedtime: "lewat-0030",
      triggers: ["kopi-sore", "tugas-menumpuk", "gulir-medsos"],
      tomorrowAction: "Selesaikan dua slide presentasi dulu sebelum mengecek pesan grup.",
      releaseNote: "Takut revisi dosen terlalu banyak minggu depan.",
      gratitude: "Masih sempat makan malam hangat sebelum kos tutup."
    },
    {
      id: "demo-12",
      date: shiftDateKey(11),
      mood: 2,
      bedtime: "2330-0030",
      triggers: ["kurang-tidur", "telat-makan", "maag-gerd", "sakit-kepala"],
      tomorrowAction: "Bawa bekal roti dan air putih ke kelas pagi agar lambung terjaga.",
      releaseNote: "Badan pegal dan maag naik gara-gara telat makan siang.",
      gratitude: "Teman sekelas meminjamkan catatan materi yang terlewat."
    },
    {
      id: "demo-11",
      date: shiftDateKey(10),
      mood: 4,
      bedtime: "sebelum-2230",
      triggers: ["gerak-ringan", "ngobrol-hangat"],
      tomorrowAction: "Cek jadwal praktikum besok sore jam 13.00.",
      releaseNote: "",
      gratitude: "Tidur lebih awal kemarin membuat kepala jauh lebih ringan."
    },
    {
      id: "demo-10",
      date: shiftDateKey(9),
      mood: 3,
      bedtime: "2230-2330",
      triggers: ["macet-lelah", "sakit-kepala"],
      tomorrowAction: "Berangkat 15 menit lebih pagi supaya perjalanan lebih santai.",
      releaseNote: "Lelah macet pulang hujan membuat badan ingin langsung rebahan.",
      gratitude: "Sampai rumah dengan selamat sebelum hujan deras."
    },
    {
      id: "demo-9",
      date: shiftDateKey(8),
      mood: 1,
      bedtime: "lewat-0030",
      triggers: ["kopi-sore", "tugas-menumpuk", "gulir-medsos", "maag-gerd"],
      tomorrowAction: "Pecah tugas analisis menjadi 3 sub-bagian kecil di jam 10.00.",
      releaseNote: "Pikiran terus berputar memikirkan tenggat akhir pekan padahal mata sudah berat.",
      gratitude: "Sudah menuliskan rencana besok sehingga sedikit lebih lega."
    },
    {
      id: "demo-8",
      date: shiftDateKey(7),
      mood: 2,
      bedtime: "2330-0030",
      triggers: ["kurang-tidur", "sakit-kepala", "tugas-menumpuk"],
      tomorrowAction: "Kurangi kafein setelah jam 15.00 besok.",
      releaseNote: "Sisa lelah begadang semalam masih terasa di tengkuk.",
      gratitude: "Dua bagian tugas akhirnya beres hari ini."
    },
    {
      id: "demo-7",
      date: shiftDateKey(6),
      mood: 5,
      bedtime: "sebelum-2230",
      triggers: ["gerak-ringan", "ngobrol-hangat"],
      tomorrowAction: "Rapikan catatan pengeluaran mingguan selama 10 menit.",
      releaseNote: "",
      gratitude: "Akhir pekan tenang, sempat menelepon keluarga cukup lama."
    },
    {
      id: "demo-6",
      date: shiftDateKey(5),
      mood: 4,
      bedtime: "2230-2330",
      triggers: ["gerak-ringan"],
      tomorrowAction: "Mulai baca 1 jurnal referensi jam 09.30.",
      releaseNote: "",
      gratitude: "Kamar sudah rapi sehingga nyaman untuk beristirahat."
    },
    {
      id: "demo-5",
      date: shiftDateKey(4),
      mood: 3,
      bedtime: "2230-2330",
      triggers: ["telat-makan", "macet-lelah"],
      tomorrowAction: "Pesan makan siang sebelum jam 12.30 agar tidak telat lagi.",
      releaseNote: "Jadwal rapat organisasi mundur dari rencana.",
      gratitude: "Rapat tetap selesai dengan keputusan jelas."
    },
    {
      id: "demo-4",
      date: shiftDateKey(3),
      mood: 2,
      bedtime: "lewat-0030",
      triggers: ["kopi-sore", "gulir-medsos", "tugas-menumpuk"],
      tomorrowAction: "Kirim draf awal ke teman kelompok sebelum jam 14.00.",
      releaseNote: "Menunda tidur karena merasa belum punya waktu santai seharian.",
      gratitude: "Berhenti menggulir layar setelah melakukan check-in ini."
    },
    {
      id: "demo-3",
      date: shiftDateKey(2),
      mood: 3,
      bedtime: "2330-0030",
      triggers: ["kurang-tidur", "sakit-kepala"],
      tomorrowAction: "Ambil jeda peregangan leher setiap 50 menit di depan laptop.",
      releaseNote: "Mata agak perih karena menatap layar cukup lama.",
      gratitude: "Draf kelompok diterima dengan baik."
    },
    {
      id: "demo-2",
      date: shiftDateKey(1),
      mood: 4,
      bedtime: "2230-2330",
      triggers: ["gerak-ringan", "ngobrol-hangat"],
      tomorrowAction: "Latihan presentasi 10 menit besok pagi sebelum berangkat.",
      releaseNote: "",
      gratitude: "Makan sore tepat waktu, lambung terasa nyaman seharian."
    },
    {
      id: "demo-1",
      date: shiftDateKey(0),
      mood: 5,
      bedtime: "sebelum-2230",
      triggers: ["ngobrol-hangat"],
      tomorrowAction: "Uji prototipe Reda bersama 2 teman untuk mendapat masukan singkat.",
      releaseNote: "",
      gratitude: "Hari ini selesai tepat waktu dan kepala terasa lebih tenang."
    }
  ];

  // State
  let entries = [];
  let isDemoMode = false;
  let editingId = null;
  let selectedCalendarDate = null;
  const now = new Date();
  let viewYear = now.getFullYear();
  let viewMonth = now.getMonth();

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  };

  // Toast (status + optional undo)
  let toastTimer = null;
  const toast = (msg, undoFn) => {
    const box = $("toast");
    box.textContent = "";
    box.append(el("span", "", msg));
    if (undoFn) {
      const b = el("button", "link-btn", "Urungkan");
      b.type = "button";
      b.addEventListener("click", () => { undoFn(); box.hidden = true; });
      box.appendChild(b);
    }
    box.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { box.hidden = true; }, undoFn ? 8000 : 3500);
  };

  // Storage
  const loadEntries = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === null) {
        entries = buildDemoEntries().sort((a, b) => b.date.localeCompare(a.date));
        isDemoMode = true;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
        localStorage.setItem(DEMO_FLAG_KEY, "1");
        return;
      }
      const parsed = JSON.parse(raw);
      entries = (Array.isArray(parsed) ? parsed : []).sort((a, b) => b.date.localeCompare(a.date));
      isDemoMode = localStorage.getItem(DEMO_FLAG_KEY) === "1";
    } catch {
      entries = buildDemoEntries().sort((a, b) => b.date.localeCompare(a.date));
      isDemoMode = true;
    }
  };

  const saveEntries = () => {
    entries.sort((a, b) => b.date.localeCompare(a.date));
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
      localStorage.setItem(DEMO_FLAG_KEY, isDemoMode ? "1" : "0");
    } catch {
      // Storage unavailable
    }
  };

  // Theme Toggle (system default + live matchMedia listener)
  const initTheme = () => {
    const root = document.documentElement;
    const btn = $("theme-toggle");
    if (!btn) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    let mode = "system";
    try { mode = localStorage.getItem("reda_theme_v1") || "system"; } catch { /* ignore */ }

    btn.setAttribute("aria-label", "Ganti tema tampilan");
    const apply = () => {
      root.classList.remove("theme-light", "theme-dark");
      if (mode === "light") {
        root.classList.add("theme-light");
        btn.textContent = "Terang";
      } else if (mode === "dark") {
        root.classList.add("theme-dark");
        btn.textContent = "Gelap";
      } else {
        btn.textContent = mq.matches ? "Sistem (Gelap)" : "Sistem (Terang)";
      }
    };

    btn.addEventListener("click", () => {
      if (mode === "system") mode = mq.matches ? "light" : "dark";
      else if (mode === "dark") mode = "light";
      else mode = "system";
      try { localStorage.setItem("reda_theme_v1", mode); } catch { /* ignore */ }
      apply();
    });

    mq.addEventListener("change", () => {
      if (mode === "system") apply();
    });

    apply();
  };

  // Invoker Commands offline fallback (feature-detect on HTMLButtonElement.prototype)
  const initDialogInvokerFallback = () => {
    if (!("commandForElement" in HTMLButtonElement.prototype)) {
      document.addEventListener("click", (event) => {
        const trigger = event.target.closest("button[commandfor][command]");
        if (!trigger) return;
        const target = document.getElementById(trigger.getAttribute("commandfor"));
        if (!target || target.tagName !== "DIALOG") return;
        const cmd = trigger.getAttribute("command");
        if (cmd === "show-modal" && typeof target.showModal === "function") {
          target.showModal();
        } else if (cmd === "close" && typeof target.close === "function") {
          target.close();
        }
      });
    }
  };

  // Tabs
  const initTabs = () => {
    const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
    const activate = (tab) => {
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute("aria-selected", selected ? "true" : "false");
        t.tabIndex = selected ? 0 : -1;
        t.classList.toggle("is-active", selected);
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !selected;
      });
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", (e) => {
        let nextIdx = null;
        if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
        else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") nextIdx = 0;
        else if (e.key === "End") nextIdx = tabs.length - 1;
        if (nextIdx !== null) {
          e.preventDefault();
          activate(tabs[nextIdx]);
          tabs[nextIdx].focus();
        }
      });
    });

    return { activate };
  };

  // Build trigger chips & filter select options
  const buildTriggerControls = () => {
    const chipContainer = $("trigger-chips");
    const filterSelect = $("filter-trigger");
    chipContainer.textContent = "";

    TRIGGERS.forEach((t) => {
      const wrap = el("div", "chip-item");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.id = `trig-${t.id}`;
      input.name = "triggers";
      input.value = t.id;
      input.className = "visually-hidden";

      const label = document.createElement("label");
      label.setAttribute("for", input.id);
      label.textContent = t.label;

      wrap.append(input, label);
      chipContainer.appendChild(wrap);

      const opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = t.label;
      filterSelect.appendChild(opt);
    });
  };

  // Banners
  const renderBanners = () => {
    $("demo-banner").hidden = !isDemoMode || entries.length === 0;

    // Tomorrow's action from latest entry that has tomorrowAction
    const latestWithAction = entries.find((e) => e.tomorrowAction && e.tomorrowAction.trim());
    const tBanner = $("tomorrow-banner");
    if (latestWithAction) {
      tBanner.hidden = false;
      const doneKey = `${latestWithAction.id}:${latestWithAction.tomorrowAction}`;
      const isDone = localStorage.getItem(TOMORROW_DONE_KEY) === doneKey;
      const check = $("tomorrow-done-check");
      const text = $("tomorrow-action-text");
      check.checked = isDone;
      check.dataset.actionKey = doneKey;
      text.textContent = `${latestWithAction.tomorrowAction} (${formatDateIndo(latestWithAction.date)})`;
      text.classList.toggle("is-done", isDone);
    } else {
      tBanner.hidden = true;
    }

    // Gentle distress check: 3 most recent entries all mood <= 2
    const recentThree = entries.slice(0, 3);
    const heavyStreak = recentThree.length === 3 && recentThree.every((e) => Number(e.mood) <= 2);
    $("distress-banner").hidden = !heavyStreak;
  };

  // Calendar
  const renderCalendar = () => {
    const grid = $("calendar-grid");
    grid.textContent = "";
    const monthDate = new Date(viewYear, viewMonth, 1);
    $("calendar-month-label").textContent = monthDate.toLocaleDateString("id-ID", {
      month: "long",
      year: "numeric"
    });

    const entryByDate = new Map();
    entries.forEach((e) => {
      if (!entryByDate.has(e.date)) entryByDate.set(e.date, e);
    });

    const firstWeekday = (monthDate.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    for (let i = 0; i < firstWeekday; i += 1) {
      const empty = el("div", "cal-cell is-empty");
      empty.setAttribute("aria-hidden", "true");
      grid.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const key = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const entry = entryByDate.get(key);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-cell";
      if (entry) {
        btn.classList.add(MOODS[entry.mood].cls);
        btn.setAttribute("aria-label", `${day} ${monthDate.toLocaleDateString("id-ID", { month: "long" })}: ${MOODS[entry.mood].label}`);
      } else {
        btn.setAttribute("aria-label", `${day} ${monthDate.toLocaleDateString("id-ID", { month: "long" })}: belum ada catatan`);
      }
      btn.dataset.key = key;
      btn.setAttribute("aria-pressed", selectedCalendarDate === key ? "true" : "false");
      if (selectedCalendarDate === key) btn.classList.add("is-selected");

      btn.appendChild(el("span", "", String(day)));
      if (entry) btn.appendChild(el("span", "cal-cell-score", String(entry.mood)));

      btn.addEventListener("click", () => {
        selectedCalendarDate = selectedCalendarDate === key ? null : key;
        renderCalendar();
        renderEntriesList();
        const again = $("calendar-grid").querySelector(`[data-key="${key}"]`);
        if (again) again.focus();
      });

      grid.appendChild(btn);
    }
  };

  // History list
  const renderEntriesList = () => {
    const list = $("entries-list");
    list.textContent = "";
    const moodFilter = $("filter-mood").value;
    const triggerFilter = $("filter-trigger").value;

    const filtered = entries.filter((e) => {
      if (selectedCalendarDate && e.date !== selectedCalendarDate) return false;
      if (moodFilter !== "all" && String(e.mood) !== moodFilter) return false;
      if (triggerFilter !== "all" && !(e.triggers || []).includes(triggerFilter)) return false;
      return true;
    });

    $("entries-count").textContent = `${filtered.length} catatan`;

    if (filtered.length === 0) {
      list.appendChild(el("p", "muted-text", "Belum ada catatan yang cocok dengan pilihan filter ini."));
      return;
    }

    filtered.forEach((entry) => {
      const card = el("article", "entry-row");

      const top = el("div", "entry-top");
      const meta = el("div", "entry-meta");
      meta.appendChild(el("span", "entry-date", formatDateIndo(entry.date)));
      const moodBadge = el("span", `mood-badge ${MOODS[entry.mood].cls}`, `${entry.mood} · ${MOODS[entry.mood].label}`);
      meta.appendChild(moodBadge);
      if (entry.bedtime && BEDTIMES[entry.bedtime]) {
        meta.appendChild(el("span", "bedtime-meta", `Tidur ${BEDTIMES[entry.bedtime]}`));
      }

      const actions = el("div", "entry-actions");
      const editBtn = el("button", "btn btn-ghost btn-sm", "Ubah");
      editBtn.type = "button";
      editBtn.addEventListener("click", () => loadIntoForm(entry));

      const delBtn = el("button", "btn btn-ghost btn-sm", "Hapus");
      delBtn.type = "button";
      delBtn.addEventListener("click", () => {
        const before = entries.slice();
        const wasDemo = isDemoMode;
        entries = entries.filter((x) => x.id !== entry.id);
        isDemoMode = false;
        saveEntries();
        renderAll();
        toast(`Catatan ${formatDateIndo(entry.date)} dihapus.`, () => {
          entries = before;
          isDemoMode = wasDemo;
          saveEntries();
          renderAll();
        });
      });

      actions.append(editBtn, delBtn);
      top.append(meta, actions);
      card.appendChild(top);

      if (entry.triggers && entry.triggers.length > 0) {
        const tagWrap = el("div", "entry-tags");
        entry.triggers.forEach((tid) => {
          const info = triggerMap[tid];
          tagWrap.appendChild(el("span", "entry-tag", info ? info.label : tid));
        });
        card.appendChild(tagWrap);
      }

      const notes = el("div", "entry-notes");
      if (entry.tomorrowAction) {
        const p = el("p");
        p.append(el("strong", "", "Urus besok: "), document.createTextNode(entry.tomorrowAction));
        notes.appendChild(p);
      }
      if (entry.releaseNote) {
        const p = el("p");
        p.append(el("strong", "", "Dilepaskan malam ini: "), document.createTextNode(entry.releaseNote));
        notes.appendChild(p);
      }
      if (entry.gratitude) {
        const p = el("p");
        p.append(el("strong", "", "Syukur hari ini: "), document.createTextNode(entry.gratitude));
        notes.appendChild(p);
      }
      if (notes.childNodes.length > 0) card.appendChild(notes);

      list.appendChild(card);
    });
  };

  // Analytics & N-of-1 Correlation
  const computeAnalytics = () => {
    const total = entries.length;
    const avgMood = total ? entries.reduce((sum, e) => sum + Number(e.mood), 0) / total : 0;
    const lateCount = entries.filter((e) => e.bedtime === "2330-0030" || e.bedtime === "lewat-0030").length;
    const anxiousCount = entries.filter((e) => Number(e.mood) <= 2).length;

    const triggerStats = TRIGGERS.map((t) => {
      const matching = entries.filter((e) => (e.triggers || []).includes(t.id));
      const n = matching.length;
      if (n === 0) return { ...t, n: 0, avg: 0, delta: 0, anxiousRate: 0 };
      const avg = matching.reduce((s, e) => s + Number(e.mood), 0) / n;
      const anxious = matching.filter((e) => Number(e.mood) <= 2).length;
      return {
        ...t,
        n,
        avg,
        delta: avg - avgMood,
        anxiousRate: Math.round((anxious / n) * 100)
      };
    }).filter((s) => s.n >= 2);

    const negative = triggerStats
      .filter((s) => s.delta < 0)
      .sort((a, b) => a.avg - b.avg)
      .slice(0, 4);

    const positive = triggerStats
      .filter((s) => s.delta >= 0)
      .sort((a, b) => b.avg - a.avg)
      .slice(0, 3);

    // Lag H+1 analysis: mood on day after late sleep (lewat-0030 or 2330-0030)
    const asc = [...entries].sort((a, b) => a.date.localeCompare(b.date));
    const afterLate = [];
    const afterNormal = [];
    for (let i = 0; i < asc.length - 1; i += 1) {
      const cur = asc[i];
      const next = asc[i + 1];
      const diffDays = Math.round((new Date(next.date) - new Date(cur.date)) / 86400000);
      if (diffDays !== 1) continue;
      if (cur.bedtime === "lewat-0030" || cur.bedtime === "2330-0030") afterLate.push(Number(next.mood));
      else afterNormal.push(Number(next.mood));
    }

    const avgAfterLate = afterLate.length ? afterLate.reduce((a, b) => a + b, 0) / afterLate.length : null;
    const avgAfterNormal = afterNormal.length ? afterNormal.reduce((a, b) => a + b, 0) / afterNormal.length : null;

    return { total, avgMood, lateCount, anxiousCount, negative, positive, avgAfterLate, avgAfterNormal, afterLateN: afterLate.length };
  };

  const renderAnalytics = () => {
    const stats = computeAnalytics();
    const kpiGrid = $("analytics-kpis");
    kpiGrid.textContent = "";

    const kpis = [
      { val: `${stats.total} hari`, lbl: "Total catatan tersimpan lokal" },
      { val: stats.total ? `${stats.avgMood.toFixed(1)} / 5` : "-", lbl: "Rata-rata skor ketenangan" },
      { val: `${stats.anxiousCount} malam`, lbl: "Malam gelisah atau cemas (skor 1-2)" },
      { val: `${stats.lateCount} malam`, lbl: "Tidur larut lewat pukul 23.30" }
    ];

    kpis.forEach((k) => {
      const box = el("div", "stat-cell");
      box.append(el("span", "stat-val", k.val), el("span", "stat-lbl", k.lbl));
      kpiGrid.appendChild(box);
    });

    // Trend chart (latest 14 chronological)
    const chart = $("trend-chart");
    chart.textContent = "";
    const latest14 = [...entries].slice(0, 14).reverse();
    if (latest14.length === 0) {
      chart.appendChild(el("p", "section-desc", "Belum ada data untuk ditampilkan."));
    } else {
      latest14.forEach((e) => {
        const col = el("div", "trend-col");
        col.setAttribute("role", "listitem");
        const wrap = el("div", "trend-bar-wrap");
        const bar = el("div", `trend-bar ${MOODS[e.mood].cls}`);
        bar.style.setProperty("--bar-pct", `${(Number(e.mood) / 5) * 100}%`);
        bar.setAttribute("role", "img");
        bar.setAttribute("aria-label", `${formatDateIndo(e.date)}: ${MOODS[e.mood].label} (skor ${e.mood})`);
        wrap.appendChild(bar);

        const shortDate = e.date.slice(8, 10) + "/" + e.date.slice(5, 7);
        const isLate = e.bedtime === "2330-0030" || e.bedtime === "lewat-0030";
        col.append(wrap, el("span", "trend-date", shortDate));
        if (isLate) {
          const dot = el("span", "trend-late-dot");
          dot.setAttribute("aria-label", "Tidur lewat 23.30");
          col.appendChild(dot);
        }
        chart.appendChild(col);
      });
    }

    // Negative correlations
    const negBox = $("negative-correlations");
    negBox.textContent = "";
    if (stats.total < 5 || stats.negative.length === 0) {
      negBox.appendChild(el("p", "section-desc", "Catat minimal 5 sampai 7 malam agar pola pemicu pribadi mulai terlihat jelas."));
    } else {
      stats.negative.forEach((item) => {
        const card = el("div", "corr-row");
        const head = el("div", "corr-head");
        head.append(
          el("span", "", `${item.label} (${item.n} hari)`),
          el("span", "", `${item.avg.toFixed(1)} / 5`)
        );
        const track = el("div", "corr-track");
        const fill = el("div", "corr-fill is-warm");
        fill.style.setProperty("--bar-pct", `${Math.max(15, item.anxiousRate)}%`);
        track.appendChild(fill);
        const desc = el("span", "hint-text", `${item.anxiousRate}% muncul pada malam gelisah/cemas (selisih ${item.delta.toFixed(1)} dari rata-ratamu).`);
        card.append(head, track, desc);
        negBox.appendChild(card);
      });
    }

    // Positive correlations
    const posBox = $("positive-correlations");
    posBox.textContent = "";
    if (stats.total < 5 || stats.positive.length === 0) {
      posBox.appendChild(el("p", "section-desc", "Belum cukup catatan kebiasaan positif untuk dibandingkan."));
    } else {
      stats.positive.forEach((item) => {
        const card = el("div", "corr-row");
        const head = el("div", "corr-head");
        head.append(
          el("span", "", `${item.label} (${item.n} hari)`),
          el("span", "", `${item.avg.toFixed(1)} / 5`)
        );
        const track = el("div", "corr-track");
        const fill = el("div", "corr-fill");
        fill.style.setProperty("--bar-pct", `${(item.avg / 5) * 100}%`);
        track.appendChild(fill);
        card.append(head, track);
        posBox.appendChild(card);
      });
    }

    // Lag H+1 box
    const lagBox = $("lag-insight");
    lagBox.textContent = "";
    if (stats.avgAfterLate !== null && stats.avgAfterNormal !== null) {
      lagBox.append(
        el("strong", "", "Pola Keesokan Hari (Efek H+1): "),
        document.createTextNode(
          `Setelah malam tidur lewat 23.30 (${stats.afterLateN} kali), rata-rata skor esok harinya berada di ${stats.avgAfterLate.toFixed(1)}/5, sedangkan setelah tidur teratur berada di ${stats.avgAfterNormal.toFixed(1)}/5.`
        )
      );
    } else {
      lagBox.textContent = "Pola efek begadang ke esok hari (H+1) akan muncul otomatis setelah beberapa hari berturut-turut tercatat.";
    }
  };

  // Printable 1-page psychologist summary
  const renderSummarySheet = () => {
    const recent14 = entries.slice(0, 14);
    const stats = computeAnalytics();

    if (recent14.length > 0) {
      const oldest = recent14[recent14.length - 1].date;
      const newest = recent14[0].date;
      $("sheet-period").textContent = `Periode: ${formatDateIndo(oldest)} - ${formatDateIndo(newest)}`;
    } else {
      $("sheet-period").textContent = "Periode: Belum ada catatan";
    }
    $("sheet-generated").textContent = `Dicetak: ${formatDateIndo(formatDateKey(new Date()))}`;

    const kpiBox = $("sheet-kpis");
    kpiBox.textContent = "";
    [
      { val: `${recent14.length} hari`, lbl: "Catatan 14 hari terakhir" },
      { val: recent14.length ? `${(recent14.reduce((s, e) => s + Number(e.mood), 0) / recent14.length).toFixed(1)} / 5` : "-", lbl: "Skor emosi rata-rata" },
      { val: `${recent14.filter((e) => Number(e.mood) <= 2).length} malam`, lbl: "Malam gelisah/cemas" },
      { val: `${recent14.filter((e) => e.bedtime === "2330-0030" || e.bedtime === "lewat-0030").length} malam`, lbl: "Tidur lewat 23.30" }
    ].forEach((item) => {
      const div = el("div", "sheet-kpi");
      div.append(el("strong", "", item.val), el("span", "", item.lbl));
      kpiBox.appendChild(div);
    });

    const distBox = $("sheet-mood-dist");
    distBox.textContent = "";
    [5, 4, 3, 2, 1].forEach((m) => {
      const count = recent14.filter((e) => Number(e.mood) === m).length;
      const pct = recent14.length ? Math.round((count / recent14.length) * 100) : 0;
      const row = el("div", "sheet-bar-row");
      const track = el("div", "corr-track");
      const fill = el("div", "corr-fill");
      fill.style.setProperty("--bar-pct", `${pct}%`);
      track.appendChild(fill);
      row.append(el("span", "", `${m} ${MOODS[m].label}`), track, el("span", "", `${count}x`));
      distBox.appendChild(row);
    });

    const trigList = $("sheet-top-triggers");
    trigList.textContent = "";
    if (stats.negative.length === 0) {
      trigList.appendChild(el("li", "", "Belum cukup data untuk merangkum pemicu dominan."));
    } else {
      stats.negative.slice(0, 3).forEach((t) => {
        trigList.appendChild(
          el("li", "", `${t.label}: muncul ${t.n} hari (rata-rata skor ${t.avg.toFixed(1)}/5, ${t.anxiousRate}% pada malam gelisah/cemas).`)
        );
      });
    }

    const tbody = $("sheet-entries-body");
    tbody.textContent = "";
    const latest7 = recent14.slice(0, 7);
    if (latest7.length === 0) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 5;
      td.textContent = "Belum ada catatan untuk dirangkum.";
      tr.appendChild(td);
      tbody.appendChild(tr);
    } else {
      latest7.forEach((e) => {
        const tr = document.createElement("tr");
        const th = el("th", "", formatDateIndo(e.date));
        th.scope = "row";

        const tdMood = el("td", "", `${e.mood} - ${MOODS[e.mood].label}`);
        tdMood.dataset.label = "Kondisi";

        const tdBed = el("td", "", BEDTIMES[e.bedtime] || "-");
        tdBed.dataset.label = "Jam Tidur";

        const trigNames = (e.triggers || []).map((id) => (triggerMap[id] ? triggerMap[id].label : id)).join(", ") || "-";
        const tdTrig = el("td", "", trigNames);
        tdTrig.dataset.label = "Pemicu Utama";

        const noteText = e.releaseNote || e.tomorrowAction || e.gratitude || "-";
        const tdNote = el("td", "", noteText);
        tdNote.dataset.label = "Catatan Singkat";

        tr.append(th, tdMood, tdBed, tdTrig, tdNote);
        tbody.appendChild(tr);
      });
    }
  };

  // Load entry into form for editing
  let tabController = null;

  const loadIntoForm = (entry) => {
    editingId = entry.id;
    $("entry-date").value = entry.date;
    $("entry-bedtime").value = entry.bedtime || "2230-2330";
    const radio = document.querySelector(`input[name="mood"][value="${entry.mood}"]`);
    if (radio) radio.checked = true;

    document.querySelectorAll('input[name="triggers"]').forEach((cb) => {
      cb.checked = (entry.triggers || []).includes(cb.value);
    });

    $("note-tomorrow").value = entry.tomorrowAction || "";
    $("note-release").value = entry.releaseNote || "";
    $("note-gratitude").value = entry.gratitude || "";
    $("checkin-form").dispatchEvent(new Event("input", { bubbles: true }));

    $("editing-badge").hidden = false;
    $("btn-cancel-edit").hidden = false;
    $("btn-submit").textContent = "Perbarui catatan";
    $("form-status").textContent = `Sedang mengubah catatan tanggal ${formatDateIndo(entry.date)}.`;

    if (tabController) tabController.activate($("tab-checkin"));
    $("entry-date").focus();
  };

  const resetForm = () => {
    editingId = null;
    $("checkin-form").reset();
    $("entry-date").value = formatDateKey(new Date());
    $("entry-bedtime").value = "2230-2330";
    $("editing-badge").hidden = true;
    $("btn-cancel-edit").hidden = true;
    $("btn-submit").textContent = "Simpan check-in";
    $("mood-error").hidden = true;
  };

  // Voice Input (Web Speech API id-ID)
  const initVoiceInput = () => {
    const btn = $("btn-voice");
    const btnLabel = $("voice-btn-label");
    const status = $("voice-status");
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRec) {
      btn.disabled = true;
      status.textContent = "Peramban ini belum mendukung dikte suara. Silakan ketik singkat langsung di kolom bawah.";
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = "id-ID";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    let listening = false;
    let lastFocusedTextarea = $("note-release");

    [$("note-tomorrow"), $("note-release"), $("note-gratitude")].forEach((input) => {
      input.addEventListener("focus", () => {
        lastFocusedTextarea = input;
      });
    });

    btn.addEventListener("click", () => {
      if (listening) {
        recognition.stop();
        return;
      }
      try {
        listening = true;
        btn.setAttribute("aria-pressed", "true");
        if (btnLabel) btnLabel.textContent = "Mendengarkan...";
        status.textContent = "Silakan berbicara dalam bahasa Indonesia.";
        recognition.start();
      } catch {
        listening = false;
        btn.setAttribute("aria-pressed", "false");
        if (btnLabel) btnLabel.textContent = "Dikte suara";
      }
    });

    recognition.addEventListener("result", (event) => {
      const transcript = event.results[0]?.[0]?.transcript?.trim();
      if (!transcript) return;
      const target = lastFocusedTextarea || $("note-release");
      target.value = target.value ? `${target.value.trim()} ${transcript}` : transcript;
      target.dispatchEvent(new Event("input", { bubbles: true }));
      status.textContent = "Hasil suara dimasukkan ke kolom catatan.";
    });

    recognition.addEventListener("error", () => {
      status.textContent = "Mikrofon tidak dapat diakses atau suara kurang jelas. Kamu tetap bisa mengetik singkat.";
    });

    recognition.addEventListener("end", () => {
      listening = false;
      btn.setAttribute("aria-pressed", "false");
      if (btnLabel) btnLabel.textContent = "Dikte suara";
    });
  };

  // 4-7-8 Breathing Timer
  const initBreathingGuide = () => {
    const startBtn = $("btn-breath-start");
    const stopBtn = $("btn-breath-stop");
    const circle = $("breath-circle");
    const countEl = $("breath-count");
    const phaseEl = $("breath-phase");
    const cycleEl = $("breath-cycle");
    const dialog = $("breath-dialog");

    const steps = [
      { label: "Tarik napas pelan lewat hidung", cls: "is-inhale", sec: 4 },
      { label: "Tahan napas dengan rileks", cls: "is-hold", sec: 7 },
      { label: "Hembuskan perlahan lewat mulut", cls: "is-exhale", sec: 8 }
    ];

    let timer = null;
    let cycle = 1;
    let stepIdx = 0;
    let remaining = 4;

    const stop = (msg) => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      circle.classList.remove("is-inhale", "is-hold", "is-exhale");
      countEl.textContent = "4";
      phaseEl.textContent = msg || "Siap memulai 3 siklus napas tenang";
      cycleEl.textContent = "Tarik 4 detik · Tahan 7 detik · Hembuskan 8 detik";
      startBtn.disabled = false;
    };

    const tick = () => {
      if (remaining < 1) {
        stepIdx += 1;
        if (stepIdx >= steps.length) {
          stepIdx = 0;
          cycle += 1;
          if (cycle > 3) {
            stop("Selesai 3 siklus. Tubuh siap beristirahat, silakan letakkan ponsel.");
            return;
          }
        }
        remaining = steps[stepIdx].sec;
      }
      const cur = steps[stepIdx];
      circle.classList.remove("is-inhale", "is-hold", "is-exhale");
      circle.classList.add(cur.cls);
      phaseEl.textContent = cur.label;
      countEl.textContent = String(remaining);
      cycleEl.textContent = `Siklus ${cycle} dari 3`;
      remaining -= 1;
    };

    startBtn.addEventListener("click", () => {
      stop();
      cycle = 1;
      stepIdx = 0;
      remaining = steps[0].sec;
      startBtn.disabled = true;
      tick();
      timer = setInterval(tick, 1000);
    });

    stopBtn.addEventListener("click", () => stop("Siklus napas dihentikan."));
    dialog.addEventListener("close", () => stop());
  };

  // Master Render
  const renderAll = () => {
    renderBanners();
    renderCalendar();
    renderEntriesList();
    renderAnalytics();
    renderSummarySheet();
  };

  // Wire up events
  const initApp = () => {
    initTheme();
    initDialogInvokerFallback();
    tabController = initTabs();
    buildTriggerControls();
    loadEntries();
    initVoiceInput();
    initBreathingGuide();

    $("entry-date").value = formatDateKey(new Date());
    $("entry-date").max = formatDateKey(new Date());

    // Form submit
    $("checkin-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const checkedMood = document.querySelector('input[name="mood"]:checked');
      if (!checkedMood) {
        $("mood-error").hidden = false;
        $("mood-5").focus();
        return;
      }
      $("mood-error").hidden = true;

      const dateVal = $("entry-date").value || formatDateKey(new Date());
      const triggers = Array.from(document.querySelectorAll('input[name="triggers"]:checked')).map((c) => c.value);

      const record = {
        id: editingId || `entry-${Date.now()}`,
        date: dateVal,
        mood: Number(checkedMood.value),
        bedtime: $("entry-bedtime").value,
        triggers,
        tomorrowAction: $("note-tomorrow").value.trim(),
        releaseNote: $("note-release").value.trim(),
        gratitude: $("note-gratitude").value.trim()
      };

      if (editingId) {
        entries = entries.filter((item) => item.id === editingId || item.date !== dateVal);
        entries = entries.map((item) => (item.id === editingId ? record : item));
      } else {
        // Replace existing entry for the same date if user logs again today, keeping 1 clean daily log
        const existingIdx = entries.findIndex((item) => item.date === dateVal);
        if (existingIdx >= 0) entries[existingIdx] = record;
        else entries.unshift(record);
      }

      isDemoMode = false;
      saveEntries();
      const savedDateLabel = formatDateIndo(dateVal);
      resetForm();
      $("form-status").textContent = `Check-in tanggal ${savedDateLabel} berhasil disimpan di perangkat ini.`;
      renderAll();
    });

    // Clear mood error immediately once selected
    $("mood-options").addEventListener("change", () => {
      $("mood-error").hidden = true;
    });

    $("btn-cancel-edit").addEventListener("click", () => {
      resetForm();
      $("form-status").textContent = "Perubahan dibatalkan.";
    });

    // Tomorrow action checkbox
    $("tomorrow-done-check").addEventListener("change", (e) => {
      const key = e.target.dataset.actionKey || "";
      if (e.target.checked) localStorage.setItem(TOMORROW_DONE_KEY, key);
      else localStorage.removeItem(TOMORROW_DONE_KEY);
      $("tomorrow-action-text").classList.toggle("is-done", e.target.checked);
    });

    // Demo & Clear controls
    $("btn-clear-demo").addEventListener("click", () => {
      entries = [];
      isDemoMode = false;
      saveEntries();
      renderAll();
      $("form-status").textContent = "Data contoh dihapus. Kamu bisa mulai mengisi catatan pertamamu malam ini.";
    });

    $("btn-load-demo").addEventListener("click", () => {
      if (entries.length && !isDemoMode && !window.confirm("Catatanmu saat ini akan diganti data contoh. Lanjutkan? (Ekspor JSON dulu bila perlu.)")) return;
      entries = buildDemoEntries();
      isDemoMode = true;
      saveEntries();
      renderAll();
      $("privacy-status").textContent = "Data contoh 14 hari berhasil dimuat kembali.";
    });

    $("btn-confirm-clear").addEventListener("click", () => {
      entries = [];
      isDemoMode = false;
      localStorage.removeItem(TOMORROW_DONE_KEY);
      saveEntries();
      $("clear-dialog").close();
      renderAll();
      $("privacy-status").textContent = "Seluruh catatan lokal telah dihapus bersih.";
    });

    // Calendar navigation & filters
    $("btn-prev-month").addEventListener("click", () => {
      viewMonth -= 1;
      if (viewMonth < 0) {
        viewMonth = 11;
        viewYear -= 1;
      }
      renderCalendar();
    });

    $("btn-next-month").addEventListener("click", () => {
      viewMonth += 1;
      if (viewMonth > 11) {
        viewMonth = 0;
        viewYear += 1;
      }
      renderCalendar();
    });

    $("filter-mood").addEventListener("change", renderEntriesList);
    $("filter-trigger").addEventListener("change", renderEntriesList);
    $("btn-reset-filter").addEventListener("click", () => {
      selectedCalendarDate = null;
      $("filter-mood").value = "all";
      $("filter-trigger").value = "all";
      renderCalendar();
      renderEntriesList();
    });

    // Print psychologist summary
    $("btn-print-report").addEventListener("click", () => {
      window.print();
    });

    // Export JSON backup
    $("btn-export-json").addEventListener("click", () => {
      const payload = {
        app: "Reda",
        exportedAt: new Date().toISOString(),
        entries
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `reda-cadangan-${formatDateKey(new Date())}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      $("privacy-status").textContent = "Berkas cadangan JSON berhasil diunduh.";
    });

    // Import JSON backup
    $("input-import-json").addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const list = Array.isArray(parsed) ? parsed : parsed.entries;
        if (!Array.isArray(list)) throw new Error("Format tidak sesuai");
        const valid = list.filter(
          (item) => item && typeof item.date === "string" && Number(item.mood) >= 1 && Number(item.mood) <= 5
        );
        if (!valid.length) throw new Error("Kosong");
        const replace = !entries.length || isDemoMode ||
          window.confirm(`Ganti ${entries.length} catatan saat ini dengan ${valid.length} catatan dari berkas?\n\nOK = ganti semua, Batal = gabungkan (tanggal sama ditimpa berkas).`);
        const imported = valid.map((item, idx) => ({
          id: String(item.id || `imp-${Date.now()}-${idx}`),
          date: item.date.slice(0, 10),
          mood: Number(item.mood),
          bedtime: BEDTIMES[item.bedtime] ? item.bedtime : "2230-2330",
          triggers: Array.isArray(item.triggers) ? item.triggers.map(String) : [],
          tomorrowAction: typeof item.tomorrowAction === "string" ? item.tomorrowAction : "",
          releaseNote: typeof item.releaseNote === "string" ? item.releaseNote : "",
          gratitude: typeof item.gratitude === "string" ? item.gratitude : ""
        }));
        const byDate = new Map((replace ? [] : entries).map((x) => [x.date, x]));
        imported.forEach((x) => byDate.set(x.date, x));
        entries = [...byDate.values()];
        isDemoMode = false;
        saveEntries();
        renderAll();
        $("privacy-status").textContent = `${imported.length} catatan berhasil diimpor (${replace ? "mengganti" : "digabung dengan"} data lama).`;
      } catch {
        $("privacy-status").textContent = "Gagal membaca berkas JSON. Pastikan memilih berkas cadangan Reda yang valid.";
      }
      e.target.value = "";
    });

    // Tautan langsung ke tab (#riwayat, #pola, #ringkasan) + judul halaman
    const tabEls = Array.from(document.querySelectorAll('[role="tab"]'));
    const syncTab = () => {
      const t = tabEls.find((x) => x.getAttribute("aria-selected") === "true");
      if (!t) return;
      const name = t.id.replace("tab-", "");
      document.title = name === "checkin" ? "Reda - Catatan Malam & Pelacak Pemicu" : `${t.textContent.trim()} · Reda`;
      history.replaceState(null, "", name === "checkin" ? location.pathname + location.search : `#${name}`);
    };
    tabEls.forEach((t) => {
      t.addEventListener("click", syncTab);
      t.addEventListener("keydown", () => setTimeout(syncTab, 0));
    });
    const fromHash = tabEls.find((t) => `#${t.id.replace("tab-", "")}` === location.hash);
    if (fromHash) { tabController.activate(fromHash); syncTab(); }

    // Penghitung karakter + Ctrl/Cmd+Enter
    const counted = Array.from(document.querySelectorAll("#checkin-form [maxlength]")).map((f) => {
      const c = el("span", "char-count");
      c.setAttribute("aria-hidden", "true");
      f.insertAdjacentElement("afterend", c);
      return [f, c];
    });
    const refreshCounts = () => counted.forEach(([f, c]) => {
      c.textContent = `${f.value.length}/${f.maxLength}`;
      c.classList.toggle("is-near", f.value.length >= f.maxLength * 0.9);
    });
    const checkinForm = $("checkin-form");
    checkinForm.addEventListener("input", refreshCounts);
    checkinForm.addEventListener("reset", () => setTimeout(refreshCounts, 0));
    refreshCounts();
    checkinForm.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && e.target.matches("textarea,input")) {
        e.preventDefault();
        checkinForm.requestSubmit();
      }
    });

    renderAll();
  };

  document.addEventListener("DOMContentLoaded", initApp);
})();
