// Közös segédek a telefonhoz és a kivetítőhöz.
const SZINEK = ['#e0405a', '#f0b429', '#3fae7d', '#5b8def', '#b678e0', '#f07f3c', '#46bfd0', '#e88fb4'];
const FELADAT = {};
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
const ker = async (mit, adat = {}) => {
  const v = await fetch(SZERVER, { method: 'POST', body: JSON.stringify({ ...adat, mit }) });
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
  constructor() { this.el = h('span', { class: 'ido szam', role: 'timer' }); this.id = setInterval(() => this.rajz(), 200); }
  allit(ms) { this.vege = performance.now() + ms; this.rajz(); }
  rajz() { const m = Math.max(0, (this.vege ?? 0) - performance.now()); this.el.textContent = oraIro(m); this.el.classList.toggle('keves', m < 10000); }
  destroy() { clearInterval(this.id); }
}
const nevsor = (l) => l.length < 2 ? (l[0] ?? '') : l.slice(0, -1).join(', ') + ' és ' + l.at(-1);
const hsl = (c) => `hsl(${c.h} ${c.s}% ${c.l}%)`;
const kmSzoveg = (km) => km < 1 ? 'telibe találtad' : km.toLocaleString('hu-HU') + ' km';
// Számot kérő űrlap. A kuld() hibaszöveget ad vissza, vagy üreset, ha sikerült.
function szamTipp(el, kerdes, mertek, max, kuld) {
  const mezo = h('input', { class: 'mezo szam', type: 'text', inputmode: 'numeric', autocomplete: 'off', maxlength: 4, 'aria-label': 'Tipped, ' + mertek, placeholder: 'Tipped' });
  const hiba = h('p', { class: 'valaszhiba', role: 'alert' }), gomb = h('button', { class: 'cukor', type: 'submit' }, 'Ennyi');
  el.append(h('form', { class: 'kerdes szamos', onsubmit: async (e) => {
    e.preventDefault(); const n = Number(mezo.value.trim());
    if (!mezo.value.trim() || !Number.isInteger(n) || n < 1 || n > max) { hiba.textContent = `Írj be egy számot 1 és ${max.toLocaleString('hu-HU')} között.`; return; }
    gomb.disabled = true; hiba.textContent = await kuld(n) || ''; gomb.disabled = false;
  } }, kerdes && h('h2', {}, kerdes), h('div', { class: 'mezosor' }, mezo, h('span', {}, mertek)), hiba, gomb));
}
