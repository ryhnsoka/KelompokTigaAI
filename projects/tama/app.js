/* ============================================================
   SEMBAKO TRACKER — Demo App Logic
   Data ilustrasi (berbasis riset Des 2026). Bukan data live.
   ============================================================ */

const SKUS = [
  { id:'cabai',   emoji:'🌶️', name:'Cabai Rawit Merah', unit:'kg',    price:105900, stores:[['Warung Bu Tini','warung',102000,'2 hari lalu',14,'fresh'],['Pasar Santa','pasar',105000,'kemarin',9,'fresh'],['Indomaret Tebet','minimarket',112500,'3 hari lalu',11,'fresh'],['Alfamart Kebayoran','minimarket',115000,'5 hari lalu',7,'stale'],['Superindo','supermarket',118500,'5 hari lalu',6,'stale']] },
  { id:'beras',   emoji:'🍚', name:'Beras Medium',      unit:'kg',    price:14900,  stores:[['Pasar Santa','pasar',14200,'hari ini',22,'fresh'],['Warung Bu Tini','warung',14500,'2 hari lalu',18,'fresh'],['Indomaret Tebet','minimarket',15200,'kemarin',15,'fresh'],['Superindo','supermarket',15600,'3 hari lalu',9,'fresh']] },
  { id:'telur',   emoji:'🥚', name:'Telur Ayam Ras',     unit:'kg',    price:28500,  stores:[['Warung Bu Tini','warung',27800,'hari ini',19,'fresh'],['Pasar Santa','pasar',28200,'kemarin',12,'fresh'],['Alfamart Kebayoran','minimarket',29500,'4 hari lalu',8,'fresh']] },
  { id:'minyak',  emoji:'🫗', name:'Minyak Goreng Kemasan', unit:'liter', price:17500, stores:[['Indomaret Tebet','minimarket',16900,'hari ini',25,'fresh'],['Alfamart Kebayoran','minimarket',17100,'kemarin',21,'fresh'],['Pasar Santa','pasar',17400,'2 hari lalu',14,'fresh'],['Warung Bu Tini','warung',18000,'3 hari lalu',9,'fresh']] },
  { id:'bawang',  emoji:'🧄', name:'Bawang Merah',        unit:'kg',    price:42000,  stores:[['Pasar Santa','pasar',40000,'hari ini',17,'fresh'],['Warung Bu Tini','warung',41500,'kemarin',13,'fresh'],['Superindo','supermarket',44500,'4 hari lalu',6,'fresh']] },
  { id:'gula',    emoji:'🍬', name:'Gula Pasir',          unit:'kg',    price:17200,  stores:[['Indomaret Tebet','minimarket',17000,'kemarin',16,'fresh'],['Pasar Santa','pasar',17100,'hari ini',11,'fresh'],['Warung Bu Tini','warung',17500,'3 hari lalu',8,'fresh']] },
  { id:'terigu',  emoji:'🌾', name:'Tepung Terigu',       unit:'kg',    price:12800,  stores:[['Alfamart Kebayoran','minimarket',12500,'kemarin',12,'fresh'],['Indomaret Tebet','minimarket',12700,'2 hari lalu',10,'fresh'],['Pasar Santa','pasar',13000,'4 hari lalu',5,'fresh']] },
  { id:'ayam',    emoji:'🍗', name:'Daging Ayam Ras',     unit:'kg',    price:38000,  stores:[['Pasar Santa','pasar',36500,'hari ini',20,'fresh'],['Warung Bu Tini','warung',37500,'kemarin',15,'fresh'],['Superindo','supermarket',39500,'3 hari lalu',7,'fresh']] },
  { id:'susu',    emoji:'🥛', name:'Susu UHT 1L',         unit:'kotak', price:19500,  stores:[['Indomaret Tebet','minimarket',18900,'hari ini',14,'fresh'],['Alfamart Kebayoran','minimarket',19200,'kemarin',11,'fresh'],['Superindo','supermarket',19900,'2 hari lalu',6,'fresh']] },
  { id:'kecap',   emoji:'🧴', name:'Kecap Manis 275ml',   unit:'botol', price:9800,   stores:[['Warung Bu Tini','warung',9500,'2 hari lalu',9,'fresh'],['Indomaret Tebet','minimarket',9900,'kemarin',8,'fresh'],['Pasar Santa','pasar',9700,'3 hari lalu',5,'fresh']] }
];

const rupiah = n => 'Rp' + Math.round(n).toLocaleString('id-ID');

/* ---------- Pseudo-random deterministik per SKU ---------- */
function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = s * 16807 % 2147483647) / 2147483647;
}

/* ---------- Riwayat harga (deterministik) ---------- */
function priceHistory(sku, days) {
  const rand = seededRandom(sku.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0) * 31 + days);
  const arr = [];
  let v = 1;
  const trend = (sku.id === 'cabai') ? .0045 : (sku.id === 'beras' ? .0008 : sku.id === 'telur' ? -.0006 : .0003);
  for (let i = 0; i < days; i++) {
    v = v * (1 + trend + (rand() - .5) * .035);
    if (i % 7 === 0 && rand() > .6) v *= 1.04;
    arr.push(v);
  }
  const last = arr[arr.length - 1];
  const scale = sku.price / last;
  return arr.map(x => x * scale);
}

/* ---------- State ---------- */
const state = { sku: null, range: 30, basket: [] };

/* ---------- Elemen ---------- */
const $ = id => document.getElementById(id);
const searchInput = $('searchInput');
const suggestions = $('suggestions');
const chipsEl = $('chips');

/* ---------- Chips populer ---------- */
SKUS.slice(0, 6).forEach(s => {
  const b = document.createElement('button');
  b.className = 'chip';
  b.innerHTML = `${s.emoji} ${s.name}`;
  b.addEventListener('click', () => { searchInput.value = s.name; selectSku(s); hideSuggestions(); });
  chipsEl.appendChild(b);
});

/* ---------- Pencarian + sinonim ---------- */
const synonyms = {
  'cabe':'cabai','rawit':'cabai','migor':'minyak','minyak':'minyak',
  'brs':'beras','beras':'beras','telor':'telur','telur':'telur','brambang':'bawang',
  'bawang':'bawang','gula':'gula','terigu':'terigu','ayam':'ayam','susu':'susu','kecap':'kecap'
};
function matchSku(q) {
  q = q.toLowerCase().trim();
  if (!q) return [];
  const key = Object.keys(synonyms).find(k => q.includes(k));
  return SKUS.filter(s => s.name.toLowerCase().includes(q) || (key && s.id.includes(synonyms[key])) || s.id.includes(q));
}
function renderSuggestions(list) {
  if (!list.length) { suggestions.innerHTML = `<div class="sug-item"><span class="emoji">🤔</span><div><b>Tidak ditemukan</b><small>Coba kata lain, mis. "beras" atau "minyak"</small></div></div>`; }
  else {
    suggestions.innerHTML = list.map(s => `
      <div class="sug-item" data-id="${s.id}" role="option">
        <span class="emoji">${s.emoji}</span>
        <div><b>${s.name}</b><small>per ${s.unit} · ${s.stores.length} toko</small></div>
        <span class="sug-price">${rupiah(s.price)}</span>
      </div>`).join('');
  }
  suggestions.classList.add('open');
  suggestions.querySelectorAll('.sug-item[data-id]').forEach(el => el.addEventListener('click', () => {
    const s = SKUS.find(x => x.id === el.dataset.id);
    searchInput.value = s.name; selectSku(s); hideSuggestions();
  }));
}
function hideSuggestions() { suggestions.classList.remove('open'); }

searchInput.addEventListener('input', () => {
  $('searchClear').classList.toggle('show', !!searchInput.value);
  const q = searchInput.value;
  if (q.trim().length < 1) { hideSuggestions(); return; }
  renderSuggestions(matchSku(q));
});
searchInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const list = matchSku(searchInput.value);
    if (list.length) { selectSku(list[0]); hideSuggestions(); }
  }
  if (e.key === 'Escape') hideSuggestions();
});
$('searchClear').addEventListener('click', () => { searchInput.value = ''; $('searchClear').classList.remove('show'); hideSuggestions(); searchInput.focus(); });
document.addEventListener('click', e => { if (!e.target.closest('.search-box')) hideSuggestions(); });

/* ---------- Panel switching ---------- */
function showPanel(id) {
  ['skuPanel','basketPanel','scanPanel'].forEach(p => $(p).classList.remove('show'));
  $(id).classList.add('show');
  $(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
}
$('openBasket').addEventListener('click', () => { renderBasket(); showPanel('basketPanel'); });
$('openScan').addEventListener('click', () => showPanel('scanPanel'));

/* ---------- Pilih SKU & render ---------- */
function selectSku(sku) {
  state.sku = sku;
  $('skuTitle').textContent = `${sku.emoji} ${sku.name}`;
  $('skuSub').textContent = `per ${sku.unit} · ${sku.stores.length} toko · sumber: komunitas & struk (demo)`;
  $('skuPrice').textContent = rupiah(sku.price);
  const deltaEl = $('skuDelta');
  const h = priceHistory(sku, 30);
  const change = ((h[h.length - 1] - h[0]) / h[0]) * 100;
  deltaEl.textContent = `${change >= 0 ? '▲' : '▼'} ${Math.abs(change).toFixed(1)}% (30 hari)`;
  deltaEl.classList.toggle('down', change < 0);

  const icons = { warung:'🏪', pasar:'🏟️', minimarket:'🏬', supermarket:'🛒' };
  $('storeList').innerHTML = sku.stores
    .slice()
    .sort((a, b) => a[2] - b[2])
    .map(([name, type, price, fresh, obs, status], i) => `
      <div class="store-row">
        <div class="st-icon">${icons[type] || '🏪'}</div>
        <div class="st-info">
          <b>${name} ${i === 0 ? '· <span style="color:var(--green-600)">Termurah</span>' : ''}</b>
          <small><span class="${status === 'fresh' ? 'fresh' : 'stale'}">${status === 'fresh' ? '● Segar' : '● Basi'}</span> ${fresh} · ${obs} observasi</small>
        </div>
        <div class="st-price"><b>${rupiah(price)}</b><small>/ ${sku.unit}</small></div>
      </div>`).join('');

  showPanel('skuPanel');
  requestAnimationFrame(() => renderChart());
}

/* ---------- Grafik ---------- */
function renderChart() {
  const sku = state.sku; if (!sku) return;
  const data = priceHistory(sku, state.range);
  const W = 900, H = 240, padX = 10, padY = 22;
  const n = data.length;
  const min = Math.min(...data), max = Math.max(...data);
  const span = (max - min) || 1;
  const x = i => padX + (i / (n - 1)) * (W - padX * 2);
  const y = v => H - padY - ((v - min) / span) * (H - padY * 2);

  let g = '';
  for (let i = 1; i <= 3; i++) {
    const gy = padY + (i / 4) * (H - padY * 2);
    g += `<line x1="${padX}" y1="${gy}" x2="${W - padX}" y2="${gy}" stroke="rgba(148,163,184,.22)" stroke-width="1"/>`;
  }
  $('skuGrid').innerHTML = g;

  let d = `M ${x(0)} ${y(data[0])}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = { x: x(Math.max(i - 1, 0)), y: y(data[Math.max(i - 1, 0)]) };
    const p1 = { x: x(i), y: y(data[i]) };
    const p2 = { x: x(i + 1), y: y(data[i + 1]) };
    const p3 = { x: x(Math.min(i + 2, n - 1)), y: y(data[Math.min(i + 2, n - 1)]) };
    d += ` C ${p1.x + (p2.x - p0.x) / 6} ${p1.y + (p2.y - p0.y) / 6}, ${p2.x - (p3.x - p1.x) / 6} ${p2.y - (p3.y - p1.y) / 6}, ${p2.x} ${p2.y}`;
  }
  const line = $('skuLine'), area = $('skuArea');
  line.setAttribute('d', d);
  area.setAttribute('d', d + ` L ${x(n - 1)} ${H - padY} L ${x(0)} ${H - padY} Z`);

  let len = 0;
  try { len = line.getTotalLength() || 0; } catch (err) { len = 0; }
  line.style.transition = 'none';
  if (len > 0) {
    line.style.strokeDasharray = len;
    line.style.strokeDashoffset = len;
  } else {
    line.style.strokeDasharray = 'none';
    line.style.strokeDashoffset = 0;
  }
  area.style.opacity = 0;
  requestAnimationFrame(() => {
    line.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(.22,.61,.36,1)';
    line.style.strokeDashoffset = 0;
    area.style.transition = 'opacity .9s ease .2s';
    area.style.opacity = 1;
  });

  $('skuPoints').innerHTML = `<circle cx="${x(n - 1)}" cy="${y(data[n - 1])}" r="6" fill="#fff" stroke="#16A34A" stroke-width="4"/>`;

  const svg = $('skuChart'), tip = $('chartTip');
  const move = ev => {
    const rect = svg.getBoundingClientRect();
    const px = (ev.touches ? ev.touches[0].clientX : ev.clientX) - rect.left;
    const i = Math.round((px / rect.width) * (n - 1));
    if (i < 0 || i >= n) return;
    const cx = (x(i) / W) * rect.width, cy = (y(data[i]) / H) * rect.height;
    const label = state.range - 1 - i;
    tip.innerHTML = `${rupiah(data[i])}<br><small>${label === 0 ? 'hari ini' : label + ' hari lalu'}</small>`;
    tip.style.left = Math.min(Math.max(cx, 40), rect.width - 80) + 'px';
    tip.style.top = Math.max(cy - 56, 0) + 'px';
    tip.classList.add('show');
  };
  svg.onmousemove = move;
  svg.ontouchmove = move;
  svg.onmouseleave = () => tip.classList.remove('show');
  svg.ontouchend = () => tip.classList.remove('show');
}

/* ---------- Tab rentang ---------- */
document.querySelectorAll('.range-tabs button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.range-tabs button').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected','false'); });
    btn.classList.add('active'); btn.setAttribute('aria-selected','true');
    state.range = parseInt(btn.dataset.range, 10);
    if (state.sku) renderChart();
  });
});

/* ---------- Toast ---------- */
let toastTimer = null;
function toast(msg, emoji = '✅') {
  $('toastText').textContent = msg;
  $('toastEmoji').textContent = emoji;
  $('toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.remove('show'), 3200);
}

/* ---------- Modal Alert ---------- */
$('alertBtn').addEventListener('click', () => {
  if (!state.sku) return;
  $('alertModalSub').textContent = `${state.sku.name} — kami beri tahu saat harga turun di area Anda.`;
  $('alertThreshold').value = Math.round(state.sku.price * 0.95);
  $('alertModal').classList.add('open');
});
$('alertCancel').addEventListener('click', () => $('alertModal').classList.remove('open'));
$('alertModal').addEventListener('click', e => { if (e.target === $('alertModal')) $('alertModal').classList.remove('open'); });
$('alertConfirm').addEventListener('click', () => {
  $('alertModal').classList.remove('open');
  toast(`Peringatan dibuat: ${rupiah(+$('alertThreshold').value)} — ${$('alertFreq').value}`, '🔔');
});

/* ---------- Modal Lapor ---------- */
$('reportBtn').addEventListener('click', () => {
  if (!state.sku) return;
  $('reportModalSub').textContent = `${state.sku.name} — bantu komunitas dengan melaporkan harga terbaru.`;
  $('reportPrice').value = Math.round(state.sku.price);
  $('reportModal').classList.add('open');
});
$('reportCancel').addEventListener('click', () => $('reportModal').classList.remove('open'));
$('reportModal').addEventListener('click', e => { if (e.target === $('reportModal')) $('reportModal').classList.remove('open'); });
$('reportConfirm').addEventListener('click', () => {
  $('reportModal').classList.remove('open');
  toast('Laporan terkirim! Menunggu moderasi (≤24 jam). +10 poin kontribusi.', '📸');
});

/* ---------- Keranjang ---------- */
function addToBasket() {
  if (!state.sku) return;
  const found = state.basket.find(b => b.id === state.sku.id);
  if (found) found.qty += 1;
  else state.basket.push({ id: state.sku.id, qty: 1 });
  $('basketCount').textContent = state.basket.reduce((a, b) => a + b.qty, 0);
  renderBasket();
  toast(`${state.sku.name} ditambahkan ke keranjang`, '🧺');
}
$('addBasketBtn').addEventListener('click', addToBasket);

function renderBasket() {
  const wrap = $('basketItems');
  const compare = $('compareList');
  if (!state.basket.length) {
    wrap.innerHTML = `<div class="basket-row"><span class="emoji">🧺</span><div><b>Keranjang kosong</b><small>Tambahkan barang dari halaman SKU</small></div></div>`;
    compare.innerHTML = `<div class="compare-row"><span>—</span><b>Rp0</b></div>`;
    $('basketCount').textContent = '0';
    return;
  }
  wrap.innerHTML = state.basket.map(b => {
    const s = SKUS.find(x => x.id === b.id);
    return `<div class="basket-row">
      <span class="emoji">${s.emoji}</span>
      <div><b>${s.name}</b><small>${rupiah(s.price)} / ${s.unit}</small></div>
      <div class="qty">
        <button data-act="minus" data-id="${b.id}" aria-label="Kurangi ${s.name}">−</button>
        <span>${b.qty}</span>
        <button data-act="plus" data-id="${b.id}" aria-label="Tambah ${s.name}">+</button>
      </div>
    </div>`;
  }).join('');
  wrap.querySelectorAll('button[data-act]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = state.basket.find(b => b.id === btn.dataset.id);
      if (!item) return;
      if (btn.dataset.act === 'plus') item.qty += 1;
      else item.qty -= 1;
      if (item.qty <= 0) state.basket = state.basket.filter(b => b.id !== item.id);
      $('basketCount').textContent = state.basket.reduce((a, b) => a + b.qty, 0);
      renderBasket();
    });
  });

  // Perbandingan total per toko
  const storeNames = [...new Set(state.basket.flatMap(b => SKUS.find(x => x.id === b.id).stores.map(s => s[0])))];
  const totals = storeNames.map(name => {
    let total = 0, missing = false;
    state.basket.forEach(b => {
      const sku = SKUS.find(x => x.id === b.id);
      const st = sku.stores.find(s => s[0] === name);
      if (st) total += st[2] * b.qty; else missing = true;
    });
    return { name, total, missing };
  }).filter(t => !t.missing).sort((a, b) => a.total - b.total);

  compare.innerHTML = totals.slice(0, 4).map((t, i) => `
    <div class="compare-row ${i === 0 ? 'best' : ''}">
      <span><span class="rank">${i + 1}</span>${t.name}</span><b>${rupiah(t.total)}</b>
    </div>`).join('') + `<div class="compare-note">${totals.length > 1 ? `Hemat hingga <b style="color:var(--amber-2)">${rupiah(totals[totals.length - 1].total - totals[0].total)}</b> dibanding toko termahal.` : ''} Diurutkan harga terendah — bukan komisi.</div>`;
}

/* ---------- Scanner simulasi ---------- */
let scanning = false;
function startScan() {
  if (scanning) return;
  scanning = true;
  $('scanZone').style.display = 'none';
  $('scanPreview').classList.add('show');
  $('extractTable').style.display = 'none';
  $('scanActions').style.display = 'none';
  setTimeout(() => {
    $('extractTable').style.display = 'table';
    $('scanActions').style.display = 'flex';
    $('scanPreview').classList.remove('show');
    $('scanZone').style.display = 'block';
    scanning = false;
  }, 2200);
}
$('scanZone').addEventListener('click', startScan);
$('scanZone').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); startScan(); } });
['dragover','dragenter'].forEach(ev => $('scanZone').addEventListener(ev, e => { e.preventDefault(); $('scanZone').classList.add('dragover'); }));
['dragleave','drop'].forEach(ev => $('scanZone').addEventListener(ev, () => $('scanZone').classList.remove('dragover')));
$('confirmScan').addEventListener('click', () => {
  $('extractTable').style.display = 'none';
  $('scanActions').style.display = 'none';
  toast('3 harga tersimpan! +30 poin kontribusi. Terima kasih!', '🎉');
});
$('retryScan').addEventListener('click', () => {
  $('extractTable').style.display = 'none';
  $('scanActions').style.display = 'none';
  startScan();
});

/* ---------- Init: buka SKU cabai secara default ---------- */
window.addEventListener('DOMContentLoaded', () => {
  renderBasket();
  // Deep link: app.html?sku=cabai
  const params = new URLSearchParams(location.search);
  const id = params.get('sku');
  const sku = SKUS.find(s => s.id === id) || SKUS[0];
  // Jangan tampilkan panel sebelum pengguna memilih (kecuali deep link)
  if (id) selectSku(sku);
});
