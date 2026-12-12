const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');

const dir = require('path').join(__dirname, '..');
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (!scripts.length) { console.log('NO INLINE SCRIPT FOUND'); process.exit(1); }

const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => errors.push('JSDOM: ' + e.message));
vc.on('error', (...a) => errors.push('console.error: ' + a.join(' ')));

const dom = new JSDOM(html, { runScripts: 'outside-only', virtualConsole: vc, url: 'https://example.com/' });
const w = dom.window;
w.HTMLElement.prototype.scrollIntoView = () => {};
const svgProto = (w.SVGPathElement || w.SVGElement || {}).prototype;
if (svgProto) svgProto.getTotalLength = () => 1000;
w.requestAnimationFrame = cb => setTimeout(() => cb(Date.now()), 0);
// jsdom tidak punya IntersectionObserver — stub agar animasi terpicu
w.IntersectionObserver = class {
  constructor(cb) { this.cb = cb; }
  observe(el) { this.cb([{ isIntersecting: true, target: el }], this); }
  unobserve() {}
  disconnect() {}
};

(async () => {
  try {
    for (const s of scripts) w.eval(s);
    await new Promise(r => setTimeout(r, 50));
  } catch (e) {
    console.log('EVAL ERROR:', e && e.stack || e);
    process.exit(1);
  }
  const d = w.document;
  console.log('TEST ticker items:', d.querySelectorAll('#tickerTrack .tick').length);
  console.log('TEST hero line path set:', (d.getElementById('heroLine').getAttribute('d') || '').startsWith('M'));
  console.log('TEST counters:', d.querySelectorAll('[data-count]').length);
  console.log('TEST faq items:', d.querySelectorAll('.faq-item').length);
  console.log('TEST features:', d.querySelectorAll('.feature').length);
  console.log('TEST how steps:', d.querySelectorAll('.how-step').length);
  console.log('\nERRORS(' + errors.length + '):');
  errors.forEach(e => console.log(' -', e));
  console.log(errors.length === 0 ? '\nRESULT: INDEX OK' : '\nRESULT: ERRORS FOUND');
  process.exit(errors.length === 0 ? 0 : 1);
})();
