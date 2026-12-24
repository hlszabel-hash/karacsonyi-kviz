// Közös segédek a telefonhoz és a kivetítőhöz.
const SZINEK = ['#ff5c72', '#ffc53d', '#3ecf8e', '#5c86ff', '#b77bff', '#ff8a45', '#38cfe0', '#ff94c6'];
const FELADAT = {};
// A feladatok jelei: menüben, bevezetőn, borítón ugyanaz.
const JEL = {
  terkep: ['#37d7c4', '<path d="M24 44C13 31 9 25 9 18a15 15 0 0130 0c0 7-4 13-15 26z"/><circle cx="24" cy="18" r="6" fill="#fff"/>'],
  meret: ['#ffcd4a', '<rect x="7" y="27" width="12" height="16" rx="4"/><rect x="24" y="5" width="17" height="38" rx="5"/><path d="M31 13h10M34 21h7M31 29h10" stroke="#fff" stroke-width="3"/>'],
  ritka: ['#c08cff', '<path d="M13 7h22l10 13-21 23L3 20z"/><path d="M3 20h42M17 20l7 21 7-21-7-13z" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/>'],
  szin: ['#ff6b4e', '<circle cx="24" cy="16" r="12"/><circle cx="15" cy="31" r="12" fill="#4d6dff" fill-opacity=".85"/><circle cx="33" cy="31" r="12" fill="#ffcd4a" fill-opacity=".85"/>'],
  dal: ['#ff8fb8', '<ellipse cx="14" cy="37" rx="9" ry="7"/><ellipse cx="36" cy="32" rx="8" ry="6.500"/><path d="M18 37V11l26-6v27h-5V14l-16 4v19z"/>'],
  tiz: ['#ff6b4e', '<circle cx="24" cy="27" r="18"/><rect x="19" y="2" width="10" height="7" rx="3"/><path d="M24 17v11l7 5" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'],
  vagas: ['#37d7c4', '<path d="M21 6a18 18 0 000 36z"/><path d="M27 6a18 18 0 010 36z" fill="#4d6dff"/>'],
  kor: ['#ffcd4a', '<circle cx="24" cy="24" r="16" fill="none" stroke="#ffcd4a" stroke-width="8" stroke-dasharray="88 13" stroke-linecap="round" transform="rotate(-60 24 24)"/>'],
  darab: ['#7f97ff', '<circle cx="12" cy="13" r="7"/><circle cx="33" cy="10" r="7" fill="#ff6b4e"/><circle cx="24" cy="26" r="7" fill="#ffcd4a"/><circle cx="10" cy="37" r="7" fill="#37d7c4"/><circle cx="37" cy="36" r="7"/>'],
  emoji: ['#ffcd4a', '<circle cx="24" cy="24" r="20"/><circle cx="17" cy="20" r="3.400" fill="#10132f"/><circle cx="31" cy="20" r="3.400" fill="#10132f"/><path d="M13 28q11 13 22 0z" fill="#10132f"/><path d="M18 32q6-3 12 0-6 5-12 0z" fill="#ff6b4e"/>'],
  sajat: ['#ffcd4a', '<path d="M8 6h32a5 5 0 015 5v20a5 5 0 01-5 5H25l-10 9v-9H8a5 5 0 01-5-5V11a5 5 0 015-5z"/><path d="M19 17a5.500 5.500 0 115.500 6v3" fill="none" stroke="#10132f" stroke-width="3.500" stroke-linecap="round"/><circle cx="24.500" cy="31" r="2.200" fill="#10132f"/>'],
};
const jel = (id, m = 28) => svg((JEL[id] || JEL.sajat)[1], { viewBox: '0 0 48 48', width: m, height: m, fill: (JEL[id] || JEL.sajat)[0], class: 'ikon', 'aria-hidden': 'true' });
function konfetti() {
  if (nyugodt()) return { destroy() {} };
  const c = h('canvas', { class: 'konfetti' }), g = c.getContext('2d'); document.body.append(c);
  c.width = innerWidth; c.height = innerHeight;
  const l = Array.from({ length: 170 }, (_, i) => ({ x: Math.random() * c.width, y: -Math.random() * c.height, v: 2 + Math.random() * 3.500, f: Math.random() * 6, m: 7 + Math.random() * 9, s: SZINEK[i % 8] }));
  let megy = true; const kezd = performance.now();
  (function lep(t) {
    if (!megy) return; g.clearRect(0, 0, c.width, c.height); let van = false;
    for (const p of l) { p.y += p.v; p.f += 0.06; if (p.y > c.height && t - kezd < 9000) p.y = -20; if (p.y < c.height) van = true;
      g.save(); g.translate(p.x + Math.sin(p.f) * 22, p.y); g.rotate(p.f); g.fillStyle = p.s; g.fillRect(-p.m / 2, -p.m / 4, p.m, p.m / 2); g.restore(); }
    van ? requestAnimationFrame(lep) : c.remove();
  })(kezd);
  return { destroy() { megy = false; c.remove(); } };
}
function h(nev, tul = {}, ...gyerek) {
  const e = document.createElement(nev);
  for (const [k, v] of Object.entries(tul || {})) {
    if (v === false || v == null) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'class') e.className = v;
    else if (k === 'style') e.style.cssText = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...gyerek.flat().filter((x) => x != null && x !== false));
  return e;
}
function svg(kod, tul = {}) { // csak saját, beégetett rajzokhoz
  const e = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  for (const [k, v] of Object.entries(tul)) e.setAttribute(k, v);
  e.innerHTML = kod;
  return e;
}
const ker = async (mit, adat = {}, hova = SZERVER) => {
  const v = await fetch(hova, { method: 'POST', body: JSON.stringify({ ...adat, mit }) });
  const o = await v.json();
  if (!v.ok) throw Object.assign(new Error(o.hiba || 'Hiba történt.'), { kod: v.status });
  return o;
};
const NINCS_NET = 'Nem érem el a játékot. Van interneted?';
let uzIdo;
function uzen(sz, tart) {
  const u = document.getElementById('uzenet');
  u.textContent = sz; u.hidden = !sz; clearTimeout(uzIdo);
  if (sz && !tart) uzIdo = setTimeout(() => { u.hidden = true; }, 3500);
}
const oraIro = (ms) => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
class Ora { // a szervertől kapott hátralévő időt pörgeti tovább
  constructor(vegen) { this.vegen = vegen; this.el = h('span', { class: 'ido szam', role: 'timer' }); this.id = setInterval(() => this.rajz(), 200); }
  allit(ms) { if (ms > 1500) this.leadva = this.lejart = false; this.vege = performance.now() + ms; this.rajz(); }
  rajz() { const m = Math.max(0, (this.vege ?? 0) - performance.now()); this.el.textContent = oraIro(m); this.el.classList.toggle('keves', m < 10000);
    if (this.vege && m < 350 && !this.leadva) { this.leadva = true; this.vegen?.(); } // még időben beadja, ami a képernyőn van
    if (this.vege && !m && !this.lejart) { this.lejart = true; villan('Lejárt az idő!'); } }
  destroy() { clearInterval(this.id); }
}
const nyugodt = () => document.documentElement.classList.contains('nyugodt');
if (matchMedia('(prefers-reduced-motion:reduce)').matches) document.documentElement.classList.add('nyugodt'); // a kivetítő felülírja a saját beállításával
// Felpörgeti a számot a végértékig.
function porog(el, veg, kesleltet = 0, honnan = 0) {
  if (nyugodt() || veg === honnan) { el.textContent = veg; return el; }
  el.textContent = honnan; const kezd = performance.now() + kesleltet;
  (function lep(t) { const a = Math.max(0, Math.min(1, (t - kezd) / 900)); el.textContent = Math.round(honnan + (veg - honnan) * (1 - (1 - a) ** 3)); if (a < 1) requestAnimationFrame(lep); })(performance.now());
  return el;
}
// Rövid, átkattintható felirat a képernyő közepén.
function villan(szoveg, alatta) {
  if (nyugodt()) return; document.querySelector('.villan')?.remove();
  const e = h('div', { class: 'villan', 'aria-hidden': 'true' }, h('b', {}, szoveg), alatta && h('span', {}, alatta)); document.body.append(e); setTimeout(() => e.remove(), 1400);
}
// Színes függöny a kérdések között: átsöpör a képernyőn, és takarásban cseréli a tartalmat.
function fuggony(cim, alatta, ikon, csere) {
  if (nyugodt() || document.hidden) { csere(); return; }
  document.querySelector('.fuggony')?.remove(); document.activeElement?.blur();
  const e = h('div', { class: 'fuggony', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('div', { class: 'fugszoveg' }, ikon, h('b', {}, cim), alatta && h('span', {}, alatta)));
  document.body.append(e); setTimeout(csere, 620); setTimeout(() => e.remove(), 1900);
}
// Pontcsík egy sor mögött: balról kicsúszik a pontnak megfelelő hosszig.
const csik = (szin, pont, max, kesleltet) => h('i', { class: 'csik', style: `--sz:${SZINEK[szin]};--w:${Math.max(0, Math.min(100, pont / Math.max(1, max) * 100))}%;animation-delay:${kesleltet}ms` });
// Rajztábla: a vonalak gyűlnek, a nyíl az utolsót veszi vissza, a kuka mindet.
function rajztabla(s, valt, kezdet = []) {
  const v = kezdet; let rajzol = false;
  const hol = (e) => { const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); return [q.x, q.y]; };
  s.addEventListener('pointerdown', (e) => { if (!e.isPrimary) return; s.setPointerCapture(e.pointerId); v.push([hol(e)]); rajzol = true; frissit(); });
  s.addEventListener('pointermove', (e) => { if (!rajzol || !e.isPrimary) return; const l = e.getCoalescedEvents?.() ?? []; for (const x of l.length ? l : [e]) { const q = hol(x), u = v.at(-1).at(-1); if (Math.hypot(q[0] - u[0], q[1] - u[1]) > 3) v.at(-1).push(q); } frissit(); });
  for (const n of ['pointerup', 'pointercancel']) s.addEventListener(n, () => { if (!rajzol) return; rajzol = false; if (v.at(-1).length < 2) v.pop(); frissit(true); });
  const ikon = (d) => svg(`<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>`, { viewBox: '0 0 24 24', width: 27, height: 27 });
  const vissza = h('button', { class: 'gombocska rajzgomb', 'aria-label': 'Utolsó vonal visszavonása', onclick: () => { v.pop(); frissit(true); } }, ikon('M9 6L4 11l5 5M4 11h10a5.500 5.500 0 010 11h-3'));
  const torol = h('button', { class: 'gombocska rajzgomb', 'aria-label': 'Rajz törlése', onclick: () => { v.length = 0; frissit(true); } }, ikon('M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5'));
  function frissit(kesz) { vissza.disabled = torol.disabled = !v.length || rajzol; valt(v, rajzol, kesz); }
  const ritkit = (max) => { const n = v.reduce((x, l) => x + l.length, 0), l = Math.max(1, Math.ceil(n / max)); return v.map((x) => x.filter((_, i) => i % l === 0 || i === x.length - 1)); };
  return { v, vissza, torol, ritkit, frissit };
}
// Képernyőváltás: a régi hátralép és elhalványul, az új puhán beúszik.
function atmenet(fn) {
  if (nyugodt() || document.hidden || !document.startViewTransition) { fn(); return; }
  const t = document.startViewTransition(fn); for (const p of [t.ready, t.finished]) p.catch(() => {});
}
const nevsor = (l) => l.length < 2 ? (l[0] ?? '') : l.slice(0, -1).join(', ') + ' és ' + l.at(-1);
const hsl = (c) => `hsl(${c.h} ${c.s}% ${c.l}%)`;
const kmSzoveg = (km) => km < 1 ? 'telibe találtad' : km.toLocaleString('hu-HU') + ' km';
// Számot kérő űrlap. A kuld() hibaszöveget ad vissza, vagy üreset, ha sikerült.
function szamTipp(el, kerdes, mertek, max, kuld, ctx, ertek) {
  const mezo = h('input', { class: 'mezo szam', type: 'text', inputmode: 'numeric', autocomplete: 'off', maxlength: 4, 'aria-label': 'Tipped, ' + mertek, placeholder: 'Tipped' });
  const hiba = h('p', { class: 'valaszhiba', role: 'alert' }), gomb = h('button', { class: 'fo', type: 'submit' }, 'Ennyi');
  ctx?.lejaratkor(() => { const n = Number(mezo.value.trim()); return Number.isInteger(n) && n > 0 && n <= max ? ertek(n) : null; });
  el.append(h('form', { class: 'kerdes szamos', onsubmit: async (e) => {
    e.preventDefault(); const n = Number(mezo.value.trim());
    if (!mezo.value.trim() || !Number.isInteger(n) || n < 1 || n > max) { hiba.textContent = `Írj be egy számot 1 és ${max.toLocaleString('hu-HU')} között.`; return; }
    gomb.disabled = true; hiba.textContent = await kuld(n) || ''; gomb.disabled = false;
  } }, kerdes && h('h2', {}, kerdes), h('div', { class: 'mezosor' }, mezo, h('span', {}, mertek)), hiba, gomb));
}
