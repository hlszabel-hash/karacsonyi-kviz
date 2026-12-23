const app = document.getElementById('app');
const emlek = { get: () => { try { return JSON.parse(localStorage.getItem('kviz-szoba')) || {}; } catch { return {}; } }, set: (o) => localStorage.setItem('kviz-szoba', JSON.stringify(o)) };
const linkKod = (new URLSearchParams(location.search).get('kod') || '').replace(/\D/g, '').slice(0, 6);
let { kod = '', token = null } = emlek.get();
if (linkKod && linkKod !== kod) { kod = linkKod; token = null; }
let elozo = '', futo = null, ora = null, szakadt = 0;
function takarit() { futo?.destroy?.(); ora?.destroy(); futo = ora = null; app.replaceChildren(); window.scrollTo(0, 0); }
const hibaSzoveg = (x) => (x.kod ? x.message : NINCS_NET);

function kodLap() {
  takarit(); elozo = 'kod';
  const mezo = h('input', { class: 'mezo kodmezo szam', type: 'text', inputmode: 'numeric', autocomplete: 'off', maxlength: 7, placeholder: '000 000', 'aria-label': 'Szobakód' });
  lap(true, h('h1', {}, 'Karácsonyi kvíz'), h('form', { class: 'belepo', onsubmit: async (e) => {
    e.preventDefault();
    try { kod = (await ker('szoba-van', { kod: mezo.value })).kod; token = null; belepo(); } catch (x) { uzen(hibaSzoveg(x)); }
  } }, h('p', {}, 'Írd be a kivetítőn látható kódot, vagy olvasd be a QR-kódot.'), mezo, h('button', { class: 'cukor', type: 'submit' }, 'Tovább')),
    h('a', { href: 'gazda.html', class: 'kis', style: 'margin-top:24px' }, 'Én vagyok a házigazda'));
}
const vel = (o) => { const k = Object.keys(o); return k[Math.floor(Math.random() * k.length)]; };
// Avatarválasztó: alak, sapka, kiegészítő külön füleken.
function oltozo(a, valt) {
  const nagy = h('div', { class: 'proba' }), racs = h('div', { class: 'avracs' }), ful = h('div', { class: 'fulek', role: 'tablist' });
  const RESZ = [['alak', 'Alak', AVATAR.ALAK], ['sapka', 'Sapka', AVATAR.SAPKA], ['extra', 'Kiegészítő', AVATAR.EXTRA]];
  let r = RESZ[0];
  const kep = (x, m) => AVATAR.kep(x, '#22604f', m);
  const mutat = () => { nagy.replaceChildren(kep(a, 150), h('button', { type: 'button', class: 'mellek', onclick: () => { Object.assign(a, { alak: vel(AVATAR.ALAK), sapka: vel(AVATAR.SAPKA), extra: vel(AVATAR.EXTRA) }); valt?.(); mutat(); rajzol(); } }, 'Véletlen')); };
  const rajzol = () => {
    ful.replaceChildren(...RESZ.map((x) => h('button', { type: 'button', role: 'tab', 'aria-selected': String(x === r), onclick: () => { r = x; rajzol(); } }, x[1])));
    racs.replaceChildren(...Object.entries(r[2]).map(([k, [nev]]) => h('button', { type: 'button', 'aria-label': nev, title: nev, 'aria-pressed': String(a[r[0]] === k), onclick: (e) => {
      a[r[0]] = k; valt?.(); mutat(); for (const g of racs.children) g.setAttribute('aria-pressed', String(g === e.currentTarget));
    } }, kep(r[0] === 'alak' ? { alak: k, sapka: 'semmi', extra: 'semmi' } : { ...a, [r[0]]: k }, 62))));
  };
  mutat(); rajzol();
  return h('div', { class: 'oltozo' }, nagy, ful, racs);
}
function belepo() {
  takarit(); elozo = 'belepo';
  const a = { alak: vel(AVATAR.ALAK), sapka: 'mikulas', extra: 'semmi' };
  const nev = h('input', { class: 'mezo', type: 'text', maxlength: 16, autocomplete: 'off', placeholder: 'Beceneved', 'aria-label': 'Beceneved' });
  const gomb = h('button', { class: 'cukor', type: 'submit' }, 'Belépek');
  app.append(h('form', { class: 'lap', onsubmit: async (e) => {
    e.preventDefault(); gomb.disabled = true;
    try { token = (await ker('csatlakozik', { kod, nev: nev.value, avatar: a })).token; emlek.set({ kod, token }); nev.blur(); frissit(); }
    catch (x) { if (x.kod === 404) { kod = ''; kodLap(); } uzen(hibaSzoveg(x)); }
    gomb.disabled = false;
  } }, h('h2', {}, 'Ki leszel?'), nev, oltozo(a), h('div', { class: 'ragados' }, gomb)));
}
function atoltozik(e) {
  takarit(); elozo = 'oltozo'; const a = { ...e.avatar };
  lap(false, h('h2', {}, 'Öltözz át!'), oltozo(a), h('div', { class: 'ragados' }, h('button', { class: 'cukor', onclick: async () => {
    try { await ker('avatar', { kod, token, avatar: a }); } catch (x) { uzen(hibaSzoveg(x)); }
    elozo = ''; frissit();
  } }, 'Kész')));
}
const lap = (kozep, ...e) => app.append(h('div', { class: 'lap' + (kozep ? ' kozep' : '') }, ...e));
const sor = (j, te, pont = j.pont) => h('div', { class: 'sor' + (te ? ' te' : '') }, h('span', { class: 'hely szam' }, j.hely + '.'), avatarKep(j, 38), h('span', { class: 'nev' }, j.nev), h('b', { class: 'szam' }, pont));

function jatekRajz(v) {
  const ter = h('div', { class: 'ter' }), lab = h('div', { class: 'lab' });
  ora = new Ora(); ora.allit(v.maradt);
  app.append(h('div', { class: 'jatek' }, h('div', { class: 'fej' }, avatarKep(v.en, 36), h('b', {}, `${v.feladat.cim} ${v.kor}/${v.feladat.korDb}`), ora.el), ter, lab));
  let ido, varakozo = Promise.resolve();
  const kuld = (ertek, k) => { const p = varakozo.then(() => ker('tipp', { kod, token, kulcs: v.kulcs, ertek, kesz: k })); varakozo = p.catch(() => {}); return p; };
  const ctx = { adat: v.adat, ertek: v.en.ertek, szin: v.en.szin, eltelt: v.eltelt,
    piszkozat: (e) => { clearTimeout(ido); ido = setTimeout(() => kuld(e, false).catch(() => {}), 300); },
    kesz: async (e, visszaadja) => {
      clearTimeout(ido);
      try { await kuld(e, true); frissit(); return ''; }
      catch (x) { const sz = x.kod ? x.message : 'Nem ment át. Próbáld újra!'; if (!visszaadja) uzen(sz); return sz; }
    } };
  const m = FELADAT[v.feladat.id].jatek(ter, lab, ctx);
  futo = { destroy: () => { clearTimeout(ido); m?.destroy?.(); } };
}
function rajz(v) {
  takarit();
  const e = v.en, z = v.en.eredmeny;
  if (v.fazis === 'varo') lap(true, avatarKep(e, 190), h('h2', {}, `Szia, ${e.nev}!`), h('p', {}, 'Bent vagy. Mindjárt kezdünk, addig nézd a kivetítőt.'), h('button', { class: 'mellek', style: 'align-self:flex-start', onclick: () => atoltozik(e) }, 'Átöltözöm'));
  else if (v.fazis === 'bevezeto') lap(true, h('p', { class: 'kis' }, `${v.feladatSzam}. feladat, ${v.feladat.korDb} kör`), h('h1', {}, v.feladat.cim), h('p', {}, v.feladat.leiras));
  else if (v.fazis === 'jatek' && e.kesz) lap(true, h('h2', {}, 'Megvan a tipped!'), h('p', {}, 'Várjuk a többieket.'));
  else if (v.fazis === 'jatek') jatekRajz(v);
  else if (v.fazis === 'eredmeny') {
    const d = h('div', { style: 'display:contents' });
    lap(false, h('div', {}, h('p', { class: 'nagypont szam' }, z?.pont ?? 0), h('p', {}, `pont ebben a körben. Összesen ${e.pont}, most ${e.hely}. vagy.`)), d);
    futo = FELADAT[v.feladat.id].eredmeny(d, { adat: v.adat, megoldas: v.megoldas, ertek: e.ertek, eredmeny: z, szin: e.szin, nev: e.nev });
  } else if (v.fazis === 'allas') {
    const nyert = v.gyoztesek.some((g) => g.id === e.id);
    lap(false, h('div', { class: 'dij' }, h('p', { class: 'kis' }, v.feladat.cim), h('h2', {}, nyert ? 'Tiéd az édesség!' : v.gyoztesek.length ? `Az édesség: ${nevsor(v.gyoztesek.map((g) => g.nev))}` : 'Most senki sem szerzett pontot'),
      h('p', {}, `Te ebben a feladatban ${e.feladatPont} pontot szereztél.`)), h('h3', {}, 'Összesített állás'), h('div', {}, v.rangsor.map((j) => sor(j, j.id === e.id))));
  } else lap(false, h('h1', {}, e.hely === 1 && e.pont ? 'Te nyertél!' : `${e.hely}. lettél`), h('p', {}, `${e.pont} pontod lett. Boldog karácsonyt!`), h('div', {}, v.rangsor.map((j) => sor(j, j.id === e.id))));
}
let fut = false;
async function frissit() {
  if (fut || !token || document.hidden) return; fut = true;
  try {
    const v = await ker('allapot', { kod, token });
    if (szakadt > 2) uzen(''); szakadt = 0;
    if (elozo === 'oltozo' && v.fazis === 'varo') return; // öltözés közben ne ugorjon el az oldal
    const k = v.kulcs + (v.en.kesz ? 'k' : '');
    if (k !== elozo) { elozo = k; rajz(v); } else if (v.fazis === 'jatek') ora?.allit(v.maradt);
  } catch (e) {
    if (e.kod === 401 || e.kod === 404) { token = null; emlek.set({}); if (e.kod === 401) belepo(); else { kod = ''; kodLap(); } uzen(e.message); }
    else if (++szakadt > 2) uzen('Megszakadt a kapcsolat, próbálom újra…', true);
  } finally { fut = false; }
}
if (token) frissit(); else if (kod) belepo(); else kodLap();
setInterval(frissit, 1000);
document.addEventListener('visibilitychange', () => frissit());
