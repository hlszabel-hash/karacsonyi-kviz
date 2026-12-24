const app = document.getElementById('app');
const emlek = { get: () => { try { return JSON.parse(localStorage.getItem('kviz-szoba')) || {}; } catch { return {}; } }, set: (o) => localStorage.setItem('kviz-szoba', JSON.stringify(o)) };
const linkKod = (new URLSearchParams(location.search).get('kod') || '').replace(/\D/g, '').slice(0, 6);
let kviz = '', ai = false;
let { kod = '', token = null } = emlek.get();
if (linkKod && linkKod !== kod) { kod = linkKod; token = null; }
let elozo = '', futo = null, ora = null, szakadt = 0;
function takarit() { futo?.destroy?.(); ora?.destroy(); futo = ora = null; app.replaceChildren(); window.scrollTo(0, 0); }
const hibaSzoveg = (x) => (x.kod ? x.message : NINCS_NET);

async function belepKoddal(szam) {
  try { kod = (await ker('szoba-van', { kod: szam })).kod; token = null; belepo(); return true; } catch (x) { uzen(hibaSzoveg(x)); return false; }
}
// A kódból csak a szobaszámot vesszük ki, idegen címre sosem megy tovább.
function szobaszam(szoveg) {
  let k = szoveg.trim(); try { k = new URL(k).searchParams.get('kod') ?? ''; } catch { /* nem cím, lehet maga a szám */ }
  k = k.replace(/\s/g, ''); return /^\d{6}$/.test(k) ? k : null;
}
// QR-olvasó a kamerával. Ahol a böngészőnek nincs saját olvasója (például iPhone), ott a jsQR segít.
async function beolvaso() {
  if (document.querySelector('.qrolvaso')) return;
  const video = h('video', { playsinline: true, muted: true, autoplay: true }), jelzes = h('p', { role: 'status' }, 'Kamera indítása…');
  let megy = true, folyam = null; const zar = () => { megy = false; folyam?.getTracks().forEach((t) => t.stop()); doboz.remove(); };
  const doboz = h('div', { class: 'qrolvaso', role: 'dialog', 'aria-label': 'QR-kód beolvasása' }, video, h('div', { class: 'qrkeret' }, h('i')), h('div', { class: 'qralja' }, jelzes, h('button', { class: 'fo', onclick: zar }, 'Inkább beírom a számot')));
  video.muted = true; document.body.append(doboz);
  try {
    if (!navigator.mediaDevices?.getUserMedia) throw new Error('nincs kamera');
    folyam = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: 'environment', width: { ideal: 1280 } } });
    if (!megy) { folyam.getTracks().forEach((t) => t.stop()); return; }
    video.srcObject = folyam; await video.play();
    const sajat = 'BarcodeDetector' in window && (await BarcodeDetector.getSupportedFormats()).includes('qr_code') ? new BarcodeDetector({ formats: ['qr_code'] }) : null;
    if (!sajat && !window.jsQR) await new Promise((jo, rossz) => document.head.append(h('script', { src: 'vendor/jsqr.js', onload: jo, onerror: () => rossz(new Error('nem töltött be')) })));
    if (!megy) return;
    jelzes.textContent = 'Irányítsd a kamerát a kivetítőn lévő kódra!';
    const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true });
    while (megy) {
      let szoveg = null;
      if (video.videoWidth) {
        if (sajat) szoveg = (await sajat.detect(video).catch(() => []))[0]?.rawValue;
        else { const m = Math.min(1, 800 / Math.max(video.videoWidth, video.videoHeight)); c.width = video.videoWidth * m; c.height = video.videoHeight * m; g.drawImage(video, 0, 0, c.width, c.height); szoveg = jsQR(g.getImageData(0, 0, c.width, c.height).data, c.width, c.height, { inversionAttempts: 'dontInvert' })?.data; }
      }
      if (szoveg && megy) {
        const k = szobaszam(szoveg);
        if (k) { jelzes.textContent = 'Megvan, belépünk…'; doboz.classList.add('megvan'); navigator.vibrate?.(60); if (await belepKoddal(k)) { zar(); return; } doboz.classList.remove('megvan'); await new Promise((r) => setTimeout(r, 2500)); }
        jelzes.textContent = k ? 'Irányítsd a kamerát a kivetítőn lévő kódra!' : 'Ez nem a kvíz kódja. A kivetítőn lévőt keresd!';
      }
      await new Promise((r) => setTimeout(r, 140));
    }
  } catch (x) {
    if (!megy) return; folyam?.getTracks().forEach((t) => t.stop());
    jelzes.textContent = x.name === 'NotAllowedError' ? 'Nem kaptam engedélyt a kamerához. Engedélyezd a böngészőben, vagy írd be a számot.' : 'Nem sikerült elindítani a kamerát. Írd be a számot kézzel!'; doboz.classList.add('hibas');
  }
}
function kodLap() {
  takarit(); elozo = 'kod';
  const mezo = h('input', { class: 'mezo kodmezo szam', type: 'text', inputmode: 'numeric', autocomplete: 'off', maxlength: 7, placeholder: '000 000', 'aria-label': 'Szobakód' });
  lap(true, h('h1', {}, 'Lépj be a játékba'), h('form', { class: 'belepo', onsubmit: async (e) => {
    e.preventDefault();
    await belepKoddal(mezo.value);
  } }, h('p', {}, 'Olvasd be a kivetítőn látható QR-kódot, vagy írd be a számot.'), mezo, h('button', { class: 'fo', type: 'submit' }, 'Tovább')),
    h('button', { class: 'mellek qrgomb', onclick: beolvaso }, svg('<path d="M3 8V4a1 1 0 011-1h4M16 3h4a1 1 0 011 1v4M21 16v4a1 1 0 01-1 1h-4M8 21H4a1 1 0 01-1-1v-4M7 7h4v4H7zM13 7h4v4h-4zM7 13h4v4H7zM13 13h1.500v1.500H13zM15.500 15.500H17V17h-1.500z" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"/>', { viewBox: '0 0 24 24', width: 28, height: 28 }), 'QR-kód beolvasása'),
    h('a', { href: 'gazda.html', class: 'kis', style: 'margin-top:24px' }, 'Én vagyok a házigazda'));
}
const vel = (o) => { const k = Object.keys(o); return k[Math.floor(Math.random() * k.length)]; };
const RESZ = [['alak', 'Karakter', AVATAR.ALAK], ['sapka', 'Fejfedő', AVATAR.SAPKA], ['szem', 'Szemüveg', AVATAR.SZEM], ['extra', 'Arc', AVATAR.EXTRA], ['nyak', 'Nyak', AVATAR.NYAK], ['tars', 'Kézben', AVATAR.TARS], ['hatter', 'Háttér', AVATAR.HATTER]];
const sorsolt = () => { const a = {}; for (const [k, , t] of RESZ) a[k] = k === 'alak' || k === 'hatter' || Math.random() < 0.55 ? vel(t) : 'semmi'; return a; };
// Avatarválasztó: részenként külön fül, és ha be van kapcsolva, a rajzoltatás.
function oltozo(a) {
  const nagy = h('div', { class: 'proba' }), racs = h('div', { class: 'avracs' }), ful = h('div', { class: 'fulek', role: 'tablist' }), rajz = h('div', { class: 'uveg rajzolo' });
  let r = RESZ[0];
  const kep = (x, m) => AVATAR.kep(x, '#5c86ff', m);
  const mutat = () => { nagy.replaceChildren(kep(a, 150), h('button', { type: 'button', class: 'mellek', onclick: () => { delete a.kep; Object.assign(a, sorsolt()); mutat(); rajzol(); } }, 'Véletlen')); };
  const leir = h('input', { class: 'mezo', type: 'text', maxlength: 160, autocomplete: 'off', placeholder: 'Például: szörföző panda napszemüvegben', 'aria-label': 'Milyen karaktert rajzoljak?' });
  const kerem = h('button', { type: 'button', class: 'mellek', onclick: async () => {
    kerem.disabled = true; kerem.textContent = 'Rajzolom, ez pár másodperc…'; kerem.classList.add('dolgozik');
    try { a.kep = (await ker('avatar-rajz', { kod, leiras: leir.value })).kep; mutat(); } catch (x) { uzen(hibaSzoveg(x)); }
    kerem.disabled = false; kerem.textContent = 'Megrajzoltatom'; kerem.classList.remove('dolgozik');
  } }, 'Megrajzoltatom');
  rajz.append(h('b', {}, 'Írd le, ki legyél'), leir, kerem);
  const rajzol = () => {
    ful.replaceChildren(...(ai ? [...RESZ, ['ai', 'Saját rajz']] : RESZ).map((x) => h('button', { type: 'button', role: 'tab', 'aria-selected': String(x[0] === r[0]), onclick: (e) => { r = x; const b = ful.scrollLeft; rajzol(); ful.scrollLeft = b; } }, x[1])));
    rajz.hidden = r[0] !== 'ai'; racs.hidden = r[0] === 'ai'; if (r[0] === 'ai') return;
    racs.replaceChildren(...Object.entries(r[2]).map(([k, [nev]]) => h('button', { type: 'button', 'aria-label': nev, title: nev, 'aria-pressed': String(!a.kep && a[r[0]] === k), onclick: (e) => {
      delete a.kep; a[r[0]] = k; mutat(); for (const g of racs.children) g.setAttribute('aria-pressed', String(g === e.currentTarget));
    } }, kep(r[0] === 'alak' ? { alak: k } : { ...a, kep: null, [r[0]]: k }, 62))));
  };
  mutat(); rajzol();
  return h('div', { class: 'oltozo' }, nagy, ful, racs, rajz);
}
async function belepo() {
  takarit(); elozo = 'belepo';
  try { ({ kviz, ai } = await ker('szoba-van', { kod })); } catch (x) { if (x.kod === 404) { kod = ''; kodLap(); } uzen(hibaSzoveg(x)); if (x.kod) return; }
  if (elozo !== 'belepo') return;
  app.replaceChildren();
  const a = sorsolt();
  const nev = h('input', { class: 'mezo', type: 'text', maxlength: 16, autocomplete: 'off', placeholder: 'Beceneved', 'aria-label': 'Beceneved' });
  const gomb = h('button', { class: 'fo', type: 'submit' }, 'Belépek');
  app.append(h('form', { class: 'lap', onsubmit: async (e) => {
    e.preventDefault(); gomb.disabled = true;
    try { token = (await ker('csatlakozik', { kod, nev: nev.value, avatar: a })).token; emlek.set({ kod, token }); nev.blur(); frissit(); }
    catch (x) { if (x.kod === 404) { kod = ''; kodLap(); } uzen(hibaSzoveg(x)); }
    gomb.disabled = false;
  } }, kviz ? h('p', { class: 'kis' }, kviz) : null, h('h2', {}, 'Ki leszel?'), nev, oltozo(a), h('div', { class: 'ragados' }, gomb)));
}
async function atoltozik(e) {
  try { ({ ai } = await ker('szoba-van', { kod })); } catch {}
  takarit(); elozo = 'oltozo'; const a = { ...e.avatar };
  lap(false, h('h2', {}, 'Öltözz át!'), oltozo(a), h('div', { class: 'ragados' }, h('button', { class: 'fo', onclick: async () => {
    try { await ker('avatar', { kod, token, avatar: a }); } catch (x) { uzen(hibaSzoveg(x)); }
    elozo = ''; frissit();
  } }, 'Kész')));
}
const lap = (kozep, ...e) => app.append(h('div', { class: 'lap' + (kozep ? ' kozep' : '') }, ...e));
const sor = (j, te, pont, max, i) => h('div', { class: 'sor' + (te ? ' te' : '') }, csik(j.szin, pont, max, 500 + i * 140), h('span', { class: 'hely szam' }, j.hely + '.'), avatarKep(j, 38), h('span', { class: 'nev' }, j.nev), porog(h('b', { class: 'szam' }), pont, 500 + i * 140));
const sorok = (l, en, mezo) => l.map((j, i) => sor(j, j.id === en.id, j[mezo], Math.max(...l.map((x) => x[mezo])), i));

function jatekRajz(v) {
  let vegso = null; // ezt adja be magától, ha lejár az idő
  const ter = h('div', { class: 'ter' }), lab = h('div', { class: 'lab' });
  if (!v.feladat.oraNelkul) { ora = new Ora(() => { const e = vegso?.(); if (e) { clearTimeout(ido); kuld(e, true).then(frissit, () => {}); } }); ora.allit(v.maradt); }
  app.append(h('div', { class: 'jatek' }, h('div', { class: 'fej' }, avatarKep(v.en, 36), h('b', {}, `${v.feladat.cim} ${v.kor}/${v.feladat.korDb}`), ora?.el ?? ''), ter, lab));
  let ido, varakozo = Promise.resolve();
  const kuld = (ertek, k) => { const p = varakozo.then(() => ker('tipp', { kod, token, kulcs: v.kulcs, ertek, kesz: k })); varakozo = p.catch(() => {}); return p; };
  const ctx = { lejaratkor: (fn) => { vegso = fn; }, probal: (e) => kuld(e, false).then((o) => ({ ertek: o.ertek }), (x) => ({ hiba: x.kod ? x.message : 'Nem ment át. Próbáld újra!' })), mag: v.kod + '/' + v.kor, segit: () => ker('enyem', { kod, token }, SEGIT), adat: v.adat, ertek: v.en.ertek, szin: v.en.szin, eltelt: v.eltelt,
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
  else if (v.fazis === 'bevezeto') lap(true, jel(v.feladat.id, 84), h('p', { class: 'kis' }, `${v.feladatSzam}. feladat, ${v.feladat.korDb} kör`), h('h1', {}, v.feladat.cim), h('p', {}, v.feladat.leiras), h('span', { class: 'jelzes', style: e.levonas ? '' : 'visibility:hidden' }, `Nehezítés: -${e.levonas}% pont`)); // a helye mindig megvan, így nem csúszik el semmi
  else if (v.fazis === 'jatek' && e.kesz) lap(true, h('h2', {}, 'Megvan a tipped!'), h('p', {}, 'Várjuk a többieket.'));
  else if (v.fazis === 'jatek') jatekRajz(v);
  else if (v.fazis === 'eredmeny') {
    const d = h('div', { style: 'display:contents' });
    lap(false, h('div', {}, porog(h('p', { class: 'nagypont szam' }), z?.pont ?? 0, 250), h('div', { class: 'csuszka' }, h('div', { style: `--sz:${SZINEK[e.szin]};--w:${z?.pont ?? 0}%` }, avatarKep(e, 42))), h('p', {}, `pont ebben a körben. Összesen ${e.pont}, most ${e.hely}. vagy.`), z?.levonas ? h('span', { class: 'jelzes', style: 'display:inline-block;margin-top:10px' }, `${z.nyers} pont lett volna, a nehezítés -${z.levonas}%`) : ''), d);
    futo = FELADAT[v.feladat.id].eredmeny(d, { adat: v.adat, megoldas: v.megoldas, ertek: e.ertek, eredmeny: z, szin: e.szin, nev: e.nev, avatar: e.avatar });
  } else if (v.fazis === 'fordulo') {
    const nyert = v.gyoztesek.some((g) => g.id === e.id), l = [...v.rangsor].sort((a, b) => a.feladatHely - b.feladatHely);
    lap(false, h('div', { class: 'dij' }, h('p', { class: 'kis' }, v.gyoztesek.length > 1 ? `Holtverseny: ${v.feladat.cim}` : v.feladat.cim), h('h2', {}, nyert ? (v.gyoztesek.length > 1 ? `Tiétek az édesség: ${nevsor(v.gyoztesek.map((g) => g.nev))}` : 'Tiéd az édesség!') : v.gyoztesek.length ? `Az édesség: ${nevsor(v.gyoztesek.map((g) => g.nev))}` : 'Most senki sem szerzett pontot'),
      h('p', {}, `Te ebben a fordulóban ${e.feladatPont} pontot szereztél.`)), h('h3', {}, 'Fordulóállás'), h('div', { class: 'uveg lista' }, sorok(l.map((j) => ({ ...j, hely: j.feladatHely })), e, 'feladatPont')));
  } else if (v.fazis === 'allas') lap(false, h('h2', {}, 'Összesített állás'), h('p', {}, `${v.feladatSzam} feladat után ${e.pont} pontod van, ${e.hely}. vagy.`), h('div', { class: 'uveg lista' }, sorok(v.rangsor, e, 'pont')));
  else { lap(false, avatarKep(e, 130), h('h1', {}, e.hely === 1 && e.pont ? 'Te nyertél!' : `${e.hely}. lettél`), h('p', {}, `${e.pont} pontod lett. Köszi a játékot!`), h('div', { class: 'uveg lista' }, sorok(v.rangsor, e, 'pont'))); if (e.hely === 1 && e.pont) futo = konfetti(); }
}
let fut = false;
async function frissit() {
  if (fut || !token || document.hidden) return; fut = true;
  try {
    const v = await ker('allapot', { kod, token });
    if (szakadt > 2) uzen(''); szakadt = 0;
    if (elozo === 'oltozo' && v.fazis === 'varo') return; // öltözés közben ne ugorjon el az oldal
    const k = v.kulcs + (v.en.kesz ? 'k' : '') + (v.fazis === 'bevezeto' ? '/' + v.en.levonas : '');
    if (k !== elozo) { const helyben = v.fazis === 'bevezeto' && String(elozo).startsWith(v.kulcs + '/'); elozo = k;
      const ff = { bevezeto: () => [`${v.feladatSzam}. feladat`, v.feladat.cim, jel(v.feladat.id, 96)], fordulo: () => ['Fordulóállás', v.feladat.cim], vege: () => ['Eredményhirdetés', ''] }[v.fazis];
      if (ff && !helyben) { const [a, b, c] = ff(); fuggony(a, b, c, () => { if (elozo === k) rajz(v); }); } else rajz(v);
      if (helyben) document.querySelector('.lap')?.classList.add('helyben'); } else if (v.fazis === 'jatek') ora?.allit(v.maradt);
  } catch (e) {
    if (e.kod === 401 || e.kod === 404) { token = null; emlek.set({}); if (e.kod === 401) belepo(); else { kod = ''; kodLap(); } uzen(e.message); }
    else if (++szakadt > 2) uzen('Megszakadt a kapcsolat, próbálom újra…', true);
  } finally { fut = false; }
}
if (token) frissit(); else if (kod) belepo(); else kodLap();
setInterval(frissit, 1000);
document.addEventListener('visibilitychange', () => frissit());
