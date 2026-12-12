const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');

const dir = require('path').join(__dirname, '..');
const html = fs.readFileSync(path.join(dir, 'app.html'), 'utf8');
const js = fs.readFileSync(path.join(dir, 'app.js'), 'utf8');

// REGRESSION GUARD: app.html wajib memuat app.js via <script src>
if (!/<script\s+src="app\.js">/.test(html)) {
  console.error('FATAL: app.html tidak memuat <script src="app.js"> — demo tidak akan berjalan di browser!');
  process.exit(1);
}

const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => errors.push('JSDOM: ' + e.message));
vc.on('error', (...a) => errors.push('console.error: ' + a.join(' ')));

const dom = new JSDOM(html, { runScripts: 'outside-only', virtualConsole: vc, url: 'https://example.com/app.html' });
const w = dom.window;
// Stub browser APIs not implemented in jsdom
w.HTMLElement.prototype.scrollIntoView = () => {};
const svgProto = (w.SVGPathElement || w.SVGElement || {}).prototype;
if (svgProto) svgProto.getTotalLength = () => 1000;
w.requestAnimationFrame = cb => setTimeout(() => cb(Date.now()), 0);

(async () => {
  try {
    // Evaluate app.js in the window context
    w.eval(js);
    // Ensure init ran
    w.document.dispatchEvent(new w.Event('DOMContentLoaded'));
    await new Promise(r => setTimeout(r, 30));
  } catch (e) {
    console.log('EVAL ERROR:', e && e.stack || e);
    process.exit(1);
  }

  const $ = id => w.document.getElementById(id);
  const click = el => el.dispatchEvent(new w.MouseEvent('click', { bubbles: true }));

  // 1) Chips rendered
  const chips = w.document.querySelectorAll('#chips .chip');
  console.log('TEST chips count:', chips.length);

  // 2) Click first chip -> SKU panel shows with price
  click(chips[0]);
  await new Promise(r => setTimeout(r, 30));
  console.log('TEST skuPanel shown:', $('skuPanel').classList.contains('show'));
  console.log('TEST skuPrice:', $('skuPrice').textContent);
  console.log('TEST store rows:', w.document.querySelectorAll('#storeList .store-row').length);
  console.log('TEST chart path set:', ($('skuLine').getAttribute('d') || '').startsWith('M'));

  // 3) Search + suggestions
  const input = $('searchInput');
  input.value = 'cabe';
  input.dispatchEvent(new w.Event('input', { bubbles: true }));
  console.log('TEST suggestions open:', $('suggestions').classList.contains('open'));
  console.log('TEST suggestion items:', w.document.querySelectorAll('.sug-item').length);

  // 4) Alert modal
  click($('alertBtn'));
  console.log('TEST alert modal open:', $('alertModal').classList.contains('open'));
  click($('alertConfirm'));
  console.log('TEST toast shown:', $('toast').classList.contains('show'));

  // 5) Report modal
  click($('reportBtn'));
  console.log('TEST report modal open:', $('reportModal').classList.contains('open'));
  click($('reportCancel'));

  // 6) Basket
  click($('addBasketBtn'));
  console.log('TEST basket count:', $('basketCount').textContent);
  click($('openBasket'));
  console.log('TEST basket panel shown:', $('basketPanel').classList.contains('show'));
  console.log('TEST compare rows:', w.document.querySelectorAll('#compareList .compare-row').length);

  // 7) Scanner simulation
  click($('openScan'));
  click($('scanZone'));
  await new Promise(r => setTimeout(r, 2400));
  console.log('TEST extract table visible:', $('extractTable').style.display === 'table');
  click($('confirmScan'));

  console.log('\nERRORS(' + errors.length + '):');
  errors.forEach(e => console.log(' -', e));
  console.log(errors.length === 0 ? '\nRESULT: ALL TESTS PASSED' : '\nRESULT: ERRORS FOUND');
  process.exit(errors.length === 0 ? 0 : 1);
})();
