const app = document.getElementById('app');
let token = localStorage.getItem('kviz-gazda'), kod = location.hash.slice(1).replace(/\D/g, '');
let elozo = '', futo = null, ora = null, v = null, elo = () => {}, szakadt = 0;
const hibaSzoveg = (x) => (x.kod ? x.message : NINCS_NET);
function takarit() { futo?.destroy?.(); ora?.destroy(); futo = ora = null; elo = () => {}; app.replaceChildren(); window.scrollTo(0, 0); }
function kijelentkezve() { token = null; localStorage.removeItem('kviz-gazda'); belepes(); }

// ---- belépés ----
async function belepes() {
  takarit(); elozo = 'belepes';
  let van = true;
  try { van = (await ker('gazda-van')).van; } catch (x) { uzen(hibaSzoveg(x)); }
  const nev = h('input', { class: 'mezo', name: 'username', type: 'text', autocomplete: 'username', autocapitalize: 'off', maxlength: 30, required: true });
  const jelszo = h('input', { class: 'mezo', name: 'password', type: 'password', autocomplete: van ? 'current-password' : 'new-password', minlength: van ? null : 8, maxlength: 200, required: true });
  const gomb = h('button', { class: 'cukor', type: 'submit' }, van ? 'Belépek' : 'Ez lesz az');
  app.replaceChildren(h('div', { class: 'lap kozep' }, h('h1', {}, van ? 'Szia, házigazda!' : 'Válassz jelszót'), h('form', { class: 'belepo', onsubmit: async (e) => {
    e.preventDefault(); gomb.disabled = true;
    try { token = (await ker(van ? 'belepes' : 'regisztral', { nev: nev.value, jelszo: jelszo.value })).token; localStorage.setItem('kviz-gazda', token); uzen(''); kod ? frissit() : pult(); }
    catch (x) { uzen(hibaSzoveg(x)); if (x.kod === 409) belepes(); }
    gomb.disabled = false;
  } }, h('p', {}, van ? 'Lépj be, és nyiss egy szobát a családnak.' : 'Te vagy itt az első, ezért te leszel a házigazda. Ezzel a névvel és jelszóval lépsz be legközelebb is.'),
    h('label', {}, 'Felhasználónév', nev), h('label', {}, van ? 'Jelszó' : 'Jelszó (legalább 8 karakter)', jelszo), gomb)));
}

// ---- vezérlőpult ----
const FAZIS = { varo: 'még nem indult', vege: 'véget ért' };
async function pult() {
  kod = ''; v = null; history.replaceState(null, '', location.pathname); takarit(); elozo = 'pult';
  let p; try { p = await ker('pult', { token }); } catch (x) { if (x.kod === 401) return kijelentkezve(); uzen(hibaSzoveg(x)); return; }
  const be = new Set(p.feladatok.map((f) => f.id));
  const nyit = async (l) => { try { kod = (await ker('szoba-uj', { token, feladatok: l })).kod; history.replaceState(null, '', '#' + kod); elozo = ''; frissit(); } catch (x) { uzen(hibaSzoveg(x)); } };
  const gomb = h('button', { class: 'cukor', onclick: () => nyit([...be]) }, 'Szobát nyitok'), ossz = h('p', {});
  const szamol = () => { ossz.textContent = be.size === p.feladatok.length ? `Mind a ${be.size} feladat, feladatonként 3 kör.` : `${be.size} feladat a ${p.feladatok.length}-ből, feladatonként 3 kör.`; gomb.disabled = !be.size; };
  szamol();
  app.append(h('div', { class: 'pult' }, h('header', {}, h('h1', {}, 'Karácsonyi kvíz'), h('button', { class: 'mellek', onclick: async () => { await ker('kilep', { token }).catch(() => {}); kijelentkezve(); } }, 'Kilépek')),
    p.szobak.length > 0 && h('section', {}, h('h2', {}, 'Nyitott szobák'), p.szobak.map((s) => h('div', { class: 'sor' }, h('b', { class: 'szam' }, kodIro(s.kod)), h('span', { class: 'nev kis' }, `${s.letszam} játékos, ${s.feladatDb} feladat, ${FAZIS[s.fazis] || 'folyamatban'}`),
      h('button', { class: 'mellek', onclick: () => { kod = s.kod; history.replaceState(null, '', '#' + kod); elozo = ''; frissit(); } }, 'Megnyitom'),
      h('button', { class: 'mellek', onclick: async (e) => { if (e.target.dataset.biztos) { await ker('szoba-torol', { token, kod: s.kod }).catch((x) => uzen(hibaSzoveg(x))); pult(); } else { e.target.dataset.biztos = 1; e.target.textContent = 'Biztos törlöd?'; } } }, 'Törlöm')))),
    h('section', { class: 'dij' }, h('h2', {}, 'A nagy karácsonyi kvíz'), ossz, gomb),
    h('section', {}, h('h2', {}, 'Feladatok'), h('p', { class: 'kis' }, 'Vedd ki a pipát abból, ami most nem kell, vagy próbálj ki egyet külön.'), p.feladatok.map((f) => h('div', { class: 'sor feladat' },
      h('label', {}, h('input', { type: 'checkbox', checked: true, onchange: (e) => { e.target.checked ? be.add(f.id) : be.delete(f.id); szamol(); } }), h('span', {}, h('b', {}, f.cim), h('span', { class: 'kis' }, f.leiras))),
      h('button', { class: 'mellek', onclick: () => nyit([f.id]) }, 'Csak ez'))))));
}

// ---- szoba ----
const kodIro = (k) => k.slice(0, 3) + ' ' + k.slice(3);
const parancs = async (p, adat = {}) => { try { fogad(await ker('vetito', { ...adat, token, kod, parancs: p })); } catch (x) { uzen(hibaSzoveg(x)); } };
const tovabb = async (e) => { if (!v) return; const g = e?.currentTarget; if (g) g.disabled = true; await parancs('tovabb', { kulcs: v.kulcs }); if (g) g.disabled = false; };
const cukorGomb = (sz) => h('button', { class: 'cukor', onclick: tovabb }, sz);
let ujraIdo = 0;
const ujra = () => h('button', { class: 'mellek', onclick: (e) => { // két kattintás kell, hogy véletlenül ne vesszen el az állás
  if (Date.now() - ujraIdo < 5000) { ujraIdo = 0; parancs('ujra'); } else { ujraIdo = Date.now(); e.target.textContent = 'Biztos? Minden pont törlődik'; }
} }, 'Elölről');
function keret(cim, jobb, ter, ...lab) {
  app.append(h('div', { class: 'v' }, h('div', { class: 'vfej' }, h('h1', {}, cim), jobb), h('div', { class: 'vter' }, ter), h('div', { class: 'vlab' }, ...lab)));
}
const savok = (l) => { const max = Math.max(1, ...l.map((j) => j.pont));
  const cs = l.map((j) => h('div', { class: 'cs', style: `width:0;background:${SZINEK[j.szin]}` }));
  requestAnimationFrame(() => requestAnimationFrame(() => cs.forEach((c, i) => { c.style.width = 82 * l[i].pont / max + '%'; })));
  return h('div', { class: 'savok' }, l.map((j, i) => h('div', { class: 'sav' }, h('span', { class: 'szam' }, j.hely + '.'), h('span', { class: 'nev' }, avatarKep(j, 40), j.nev), h('div', { class: 'vg' }, cs[i], h('span', { class: 'szam' }, j.pont))))); };


function varo() {
  const link = new URL('./?kod=' + kod, location.href).href, qr = h('div', { class: 'qr' }), lancs = h('div', { class: 'lancs' }), indit = cukorGomb('Kezdjük!');
  const q = qrcode(0, 'M'); q.addData(link); q.make(); qr.innerHTML = q.createSvgTag({ scalable: true, margin: 0 });
  app.append(h('div', { class: 'v' }, h('div', { class: 'vfej' }, h('span')), h('div', { class: 'vter' }, h('div', { class: 'varo' }, qr, h('div', {}, h('p', {}, 'Olvasd be a kódot a telefonoddal, vagy írd be itt:'), h('p', { class: 'cimsor' }, link.replace(/^https?:\/\//, '').replace(/\?.*/, '')), h('p', { class: 'nagykod szam' }, kodIro(kod)), lancs))),
    h('div', { class: 'vlab' }, h('button', { class: 'mellek', onclick: pult }, 'Vissza a pultra'), h('span', { class: 'kis hely' }, 'Ha ki akarsz venni valakit, kattints rá.'), indit)));
  let nevek = '';
  elo = () => {
    const n = JSON.stringify(v.jatekosok); if (n === nevek) return; nevek = n;
    lancs.replaceChildren(...(v.jatekosok.length ? v.jatekosok.map((j) => h('button', { class: 'fuzer' + (j.itt ? '' : ' nincs'), title: 'Kiveszem', onclick: () => parancs('kidob', { id: j.id }) }, avatarKep(j, 84), j.nev)) : [h('p', { class: 'kis' }, 'Még senki sem lépett be.')]));
    indit.disabled = !v.jatekosok.length;
  };
}
function rajz() {
  takarit(); ujraIdo = 0;
  const f = v.feladat, m = f && FELADAT[f.id];
  if (v.fazis === 'varo') varo();
  else if (v.fazis === 'bevezeto') keret('', h('span', { class: 'kis' }, `${v.feladatSzam}. feladat`), h('div', { class: 'vkozep' }, h('h2', {}, f.cim), h('p', {}, f.leiras), h('p', { class: 'kis' }, `${f.korDb} kör, körönként legfeljebb 100 pont.`)), ujra(), h('span', { class: 'hely' }), cukorGomb('Tovább'));
  else if (v.fazis === 'jatek') {
    ora = new Ora(); const ter = h('div', { class: 'vfo' }), kesz = h('span', { class: 'hely' });
    keret(`${f.cim} ${v.kor}/${f.korDb}`, ora.el, ter, kesz, h('button', { class: 'mellek', onclick: () => parancs('ido') }, '+30 másodperc'), h('button', { class: 'mellek', onclick: tovabb }, 'Lezárom a kört'));
    futo = m.vetit(ter, { adat: v.adat, vetitoAdat: v.vetitoAdat, eltelt: v.eltelt });
    elo = () => { ora.allit(v.maradt); const var_ = v.jatekosok.filter((j) => !j.kesz).map((j) => j.nev);
      kesz.textContent = `Kész: ${v.letszam - var_.length}/${v.letszam}` + (var_.length && var_.length <= 4 ? `. Még gondolkodik: ${nevsor(var_)}` : ''); };
  } else if (v.fazis === 'eredmeny') {
    const ter = h('div', { class: 'vfo' });
    const oldal = h('div', { class: 'voldal' }, v.tippek.map((t) => h('div', { class: 'sor' }, avatarKep(t, 44), h('span', { class: 'nev' }, t.nev, h('br'), h('span', { class: 'kis' }, t.eredmeny ? m.reszlet(t.eredmeny) : 'nincs tipp')), h('b', { class: 'szam' }, t.eredmeny?.pont ?? 0))));
    const kulso = h('div', { style: 'display:flex;width:100%;min-height:0' }, ter, oldal);
    keret(m.cim(v.megoldas, v.adat), h('span', { class: 'kis' }, `${v.kor}/${f.korDb}. kör`), kulso, h('span', { class: 'hely' }), cukorGomb(v.kor < f.korDb ? 'Következő kör' : 'Kié az édesség?'));
    futo = m.vetitEredmeny(ter, { adat: v.adat, megoldas: v.megoldas, tippek: v.tippek });
  } else if (v.fazis === 'allas') {
    const g = v.gyoztesek, dij = h('div', { class: 'dij dijv' }, g.map((x) => avatarKep(x, 120)), h('div', {}, h('p', { class: 'kis' }, g.length > 1 ? 'Holtverseny, mindannyian kaptok édességet' : 'A feladat legjobbja, jár neki az édesség'), h('h2', {}, g.length ? `${nevsor(g.map((x) => x.nev))}, ${g[0].pont} pont` : 'Most senki sem szerzett pontot')));
    keret(f.cim, null, h('div', { style: 'display:flex;flex-direction:column;width:100%;min-height:0' }, dij, h('p', { class: 'kis', style: 'padding:6px 48px' }, 'Összesített állás'), savok(v.rangsor)), ujra(), h('span', { class: 'hely' }), cukorGomb(v.feladatSzam < v.feladatDb ? 'Következő feladat' : 'Végeredmény'));
  } else {
    const e = v.rangsor.filter((j) => j.hely === 1).map((j) => j.nev);
    keret(`${nevsor(e)} nyert!`, null, savok(v.rangsor), ujra(), h('button', { class: 'mellek', onclick: pult }, 'Vezérlőpult'), h('span', { class: 'hely' }), h('span', {}, 'Boldog karácsonyt!'));
  }
}
function fogad(uj) { if (elozo === 'pult' || uj.kod !== kod) return; v = uj; if (v.kulcs !== elozo) { elozo = v.kulcs; rajz(); } elo(); }
let fut = false;
async function frissit() {
  if (fut || !token || !kod) return; fut = true;
  try { fogad(await ker('vetito', { token, kod })); if (szakadt > 2) uzen(''); szakadt = 0; }
  catch (e) {
    if (e.kod === 401) kijelentkezve();
    else if (e.kod === 404 || e.kod === 400) { await pult(); uzen(e.message); }
    else if (++szakadt > 2) uzen('Megszakadt a kapcsolat, próbálom újra…', true);
  } finally { fut = false; }
}
document.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' && !e.repeat && v && v.fazis !== 'jatek' && v.fazis !== 'varo') tovabb(); });
if (!token) belepes(); else if (kod) frissit(); else pult();
setInterval(frissit, 1000);
