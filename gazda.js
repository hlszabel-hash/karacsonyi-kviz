const app = document.getElementById('app');
let token = localStorage.getItem('kviz-gazda'), kod = location.hash.slice(1).replace(/\D/g, '');
let elozo = '', futo = null, ora = null, v = null, elo = () => {}, szakadt = 0;
// A kvíz beállításai ezen a gépen maradnak meg.
const beall = { egyenlito: true, hang: true, mozgas: true, ...(() => { try { return JSON.parse(localStorage.getItem('kviz-beall')) || {}; } catch { return {}; } })() };
const mozgas = () => document.documentElement.classList.toggle('nyugodt', !beall.mozgas); mozgas();
const beallit = (k, x) => { beall[k] = x; mozgas(); localStorage.setItem('kviz-beall', JSON.stringify(beall)); };
const hibaSzoveg = (x) => (x.kod ? x.message : NINCS_NET);
function takarit() { futo?.destroy?.(); ora?.destroy(); futo = ora = null; elo = () => {}; app.replaceChildren(); window.scrollTo(0, 0); }
function kijelentkezve() { token = null; localStorage.removeItem('kviz-gazda'); belepes(); }

// ---- belépés ----
// Üveglencse: a lap szélén a háttér megtörik, mint vastag üvegben. Csak Chromiumban megy, máshol sima üveg marad.
function lencse(el) {
  if (!window.chrome || matchMedia('(prefers-reduced-transparency:reduce)').matches) return;
  const sz = Math.round(el.offsetWidth), m = Math.round(el.offsetHeight), r = 44, perem = 40;
  const c = h('canvas', { width: sz, height: m }), g = c.getContext('2d'), k = g.createImageData(sz, m);
  for (let y = 0; y < m; y++) for (let x = 0; x < sz; x++) {
    const qx = Math.max(r - x, x - (sz - r), 0), qy = Math.max(r - y, y - (m - r), 0), i = (y * sz + x) * 4;
    let nx = 0, ny = 0, d;
    if (qx && qy) { const t = Math.hypot(qx, qy); d = r - t; nx = (x < r ? 1 : -1) * qx / t; ny = (y < r ? 1 : -1) * qy / t; }
    else { const o = [x, sz - 1 - x, y, m - 1 - y]; d = Math.min(...o); [nx, ny] = [[1, 0], [-1, 0], [0, 1], [0, -1]][o.indexOf(d)]; }
    const e = d < perem ? (1 - Math.max(0, d) / perem) ** 2 : 0;
    k.data[i] = 128 + 127 * nx * e; k.data[i + 1] = 128 + 127 * ny * e; k.data[i + 2] = 128; k.data[i + 3] = 255;
  }
  g.putImageData(k, 0, 0); document.getElementById('lencseszuro')?.remove();
  const f = svg('<filter id="lencse" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage href="' + c.toDataURL() + '" x="0" y="0" width="' + sz + '" height="' + m + '" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="110" xChannelSelector="R" yChannelSelector="G"/></filter>', { id: 'lencseszuro', width: 0, height: 0, style: 'position:absolute' });
  document.body.append(f); el.style.backdropFilter = 'url(#lencse) blur(5px) saturate(1.5)';
}
const FORMAK = [['terkep', 230, 9, 10, 60, 50, 17], ['kor', 330, 58, 4, -70, 60, 23], ['szog', 210, 78, 56, -60, -60, 19], ['szin', 260, 20, 58, 80, -40, 21], ['dal', 170, 46, 70, 50, -50, 16], ['tiz', 150, 4, 74, 50, -60, 18], ['ritka', 170, 86, 14, -50, 60, 20], ['darab', 180, 33, 6, 40, 70, 22]];
async function belepes() {
  takarit(); elozo = 'belepes';
  let van = true;
  try { van = (await ker('gazda-van')).van; } catch (x) { uzen(hibaSzoveg(x)); }
  const nev = h('input', { class: 'mezo', name: 'username', type: 'text', autocomplete: 'username', autocapitalize: 'off', maxlength: 30, required: true });
  const jelszo = h('input', { class: 'mezo', name: 'password', type: 'password', autocomplete: van ? 'current-password' : 'new-password', minlength: van ? null : 8, maxlength: 200, required: true });
  const gomb = h('button', { class: 'fo', type: 'submit' }, van ? 'Belépek' : 'Létrehozom');
  const lap = h('div', { class: 'lencse' }, h('h1', {}, van ? 'Szia, házigazda!' : 'Válassz jelszót'), h('form', { class: 'belepo', onsubmit: async (e) => {
    e.preventDefault(); gomb.disabled = true;
    try { token = (await ker(van ? 'belepes' : 'regisztral', { nev: nev.value, jelszo: jelszo.value })).token; localStorage.setItem('kviz-gazda', token); uzen(''); kod ? frissit() : pult(); }
    catch (x) { uzen(hibaSzoveg(x)); if (x.kod === 409) belepes(); }
    gomb.disabled = false;
  } }, h('p', {}, van ? 'Lépj be, válassz egy kvízt, és indulhat a játék.' : 'Te vagy itt az első, ezért te leszel a házigazda. Ezzel a névvel és jelszóval lépsz be legközelebb is.'),
    h('label', {}, 'Felhasználónév', nev), h('label', {}, van ? 'Jelszó' : 'Jelszó (legalább 8 karakter)', jelszo), gomb));
  app.replaceChildren(h('div', { class: 'belepteto' }, h('div', { class: 'formak' }, FORMAK.map(([id, m, x, y, dx, dy, t]) => { const j = jel(id, m); j.style.cssText = `left:${x}%;top:${y}%;--dx:${dx}px;--dy:${dy}px;--t:${t}s;margin-left:${-m / 4}px`; return j; })), lap));
  lencse(lap); document.fonts?.ready.then(() => lap.isConnected && lencse(lap));
}

// ---- kvízek ----
const FAZIS = { varo: 'még nem indult', vege: 'véget ért' };
const SZINPAR = [['#ff5c72', '#7a1f6b'], ['#ffb02e', '#c43d3d'], ['#23b27a', '#0f4f6e'], ['#4d6dff', '#2a1f8a'], ['#a35cff', '#4a1b8c'], ['#ff7a3d', '#8a1f4f'], ['#1fb5cf', '#1d3f9a'], ['#ff7fb8', '#7c2a9c']];
const NAGY = { id: null, nev: 'A nagy karácsonyi kvíz', sajat: [] };
// Borító: a kvíz színe, rajta a benne lévő feladatok jelei.
function borito(k) {
  const [c1, c2] = k.id === null ? ['#e23b52', '#4a1258'] : SZINPAR[k.szin], az = 'b' + (k.id ?? 'n') + Math.random().toString(36).slice(2, 6);
  const l = [...k.feladatok, ...(k.sajat.length ? ['sajat'] : [])], hely = [[262, 34, 112], [392, 22, 88], [168, 18, 80], [84, 44, 66], [404, 124, 62], [14, 16, 54]];
  const feher = (id) => JEL[id][1];
  let kod = '<defs><linearGradient id="' + az + '" x1="0" y1="0" x2="1" y2="1"><stop stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs><path fill="url(#' + az + ')" d="M0 0h500v260H0z"/>';
  kod += hely.slice(0, Math.max(1, Math.min(6, l.length))).map(([x, y, m], i) => '<g><svg x="' + x + '" y="' + y + '" width="' + m + '" height="' + m + '" viewBox="0 0 48 48" fill="' + JEL[l[i]][0] + '" overflow="visible">' + feher(l[i]) + '</svg></g>').join('');
  return svg(kod, { viewBox: '0 0 500 260', preserveAspectRatio: 'xMaxYMin slice', class: 'borito', 'aria-hidden': 'true' });
}
const leirKviz = (k) => [k.feladatok.length && k.feladatok.length + ' feladat', k.sajat.length && k.sajat.length + ' saját kérdés'].filter(Boolean).join(', ');
const pultFej = (cim, vissza, ...gombok) => h('header', {}, vissza && h('button', { class: 'mellek', onclick: vissza }, 'Vissza'), h('h1', {}, cim), gombok);
const nyit = async (kviz, l) => { try { kod = (await ker('szoba-uj', { token, kviz, feladatok: l })).kod; history.replaceState(null, '', '#' + kod); elozo = ''; frissit(); } catch (x) { uzen(hibaSzoveg(x)); } };
async function pult() {
  kod = ''; v = null; history.replaceState(null, '', location.pathname); takarit(); elozo = 'pult';
  let p; try { p = await ker('pult', { token }); } catch (x) { if (x.kod === 401) return kijelentkezve(); uzen(hibaSzoveg(x)); return; }
  const mind = [{ ...NAGY, feladatok: p.feladatok.map((f) => f.id) }, ...p.kvizek];
  app.replaceChildren(h('div', { class: 'pult' }, pultFej('Kvízek', null, h('button', { class: 'mellek', onclick: async () => { await ker('kilep', { token }).catch(() => {}); kijelentkezve(); } }, 'Kilépek')),
    h('div', { class: 'kvizracs' }, mind.map((k, i) => h('button', { class: 'kviz' + (i ? '' : ' nagy'), style: '--i:' + i, onclick: () => atmenet(() => kvizLap(k, p)) }, borito(k), h('b', {}, k.nev), h('span', {}, leirKviz(k)))),
      h('button', { class: 'kviz uj', style: '--i:' + mind.length, onclick: () => atmenet(() => keszito(null, p)) }, h('span', { class: 'plusz' }, '+'), h('div', {}, h('b', {}, 'Új kvíz'), h('br'), h('span', {}, 'Válogass feladatokat, írj saját kérdéseket')))),
    p.szobak.length > 0 && h('section', {}, h('h2', {}, 'Nyitott szobák'), h('div', { class: 'uveg lista' }, p.szobak.map((s) => h('div', { class: 'sor' }, h('b', { class: 'szam' }, kodIro(s.kod)), h('span', { class: 'nev kis' }, (s.nev ? s.nev + ', ' : '') + s.letszam + ' játékos, ' + (FAZIS[s.fazis] || 'folyamatban')),
      h('button', { class: 'mellek', onclick: () => { kod = s.kod; history.replaceState(null, '', '#' + kod); elozo = ''; frissit(); } }, 'Megnyitom'),
      ketszer('Törlöm', 'Biztos törlöd?', async () => { await ker('szoba-torol', { token, kod: s.kod }).catch((x) => uzen(hibaSzoveg(x))); pult(); })))))));
}
const ketszer = (sz, biztos, tesz) => h('button', { class: 'mellek', onclick: (e) => { if (e.target.dataset.b) tesz(); else { e.target.dataset.b = 1; e.target.textContent = biztos; } } }, sz);
const feladatSor = (f, be, valt, gomb) => h('div', { class: 'sor feladat' }, h('label', {}, h('span', { class: 'jelveny' }, jel(f.id, 32)), h('span', { style: 'flex:1' }, h('b', {}, f.cim), h('span', { class: 'kis' }, f.leiras)),
  h('input', { class: 'kapcs', type: 'checkbox', checked: be.has(f.id), 'aria-label': f.cim, onchange: (e) => { e.target.checked ? be.add(f.id) : be.delete(f.id); valt(); } })), gomb);
function kvizLap(k, p) {
  takarit(); elozo = 'pult';
  const van = p.feladatok.filter((f) => k.feladatok.includes(f.id)), be = new Set(k.feladatok);
  const gomb = h('button', { class: 'fo', onclick: async () => { gomb.disabled = true; await nyit(k.id, [...be]); gomb.disabled = false; } }, 'Szobát nyitok'), ossz = h('p', { class: 'kis' });
  const szamol = () => { gomb.disabled = !be.size && !k.sajat.length; ossz.textContent = leirKviz({ feladatok: [...be], sajat: k.sajat }) + (be.size ? '. Feladatonként 3 kör, minden szobában újra sorsolva.' : '.'); };
  szamol();
  app.append(h('div', { class: 'pult' }, pultFej(k.nev, pult), h('div', { class: 'reszlet' },
    h('aside', {}, h('div', { class: 'kviz', style: '--i:0' }, borito(k)), gomb, ossz, k.id !== null && h('div', { class: 'gombsor' }, h('button', { class: 'mellek', onclick: () => keszito(k, p) }, 'Szerkesztem'), ketszer('Törlöm', 'Biztos törlöd?', async () => { await ker('kviz-torol', { token, id: k.id }).catch((x) => uzen(hibaSzoveg(x))); pult(); }))),
    h('div', {}, h('h2', { style: 'margin-top:0' }, 'Kvíz beállításai'), h('div', { class: 'uveg lista', style: 'margin-bottom:34px' }, [
      ['egyenlito', 'A győztes kap -10%-ot', 'Aki megnyer egy fordulót, a következőben 10%-kal kevesebb pontot kap, így szorosabb marad a játék. Nem halmozódik, és a feladat előtt átírhatod.'],
      ['hang', 'Hangok az eredményhirdetésnél', 'Dobpergés és fanfár a dobogónál.'],
      ['mozgas', 'Animációk', 'Mozgó pontcsíkok, átmenetek a kérdések között, dobogó. Akkor is megy, ha a Windowsban ki vannak kapcsolva az effektek.'],
    ].map(([k, cim, leiras]) => h('div', { class: 'sor feladat' }, h('label', {}, h('span', { style: 'flex:1' }, h('b', {}, cim), h('span', { class: 'kis' }, leiras)), h('input', { class: 'kapcs', type: 'checkbox', checked: beall[k], 'aria-label': cim, onchange: (e) => beallit(k, e.target.checked) }))))),
      van.length > 0 && h('h2', {}, 'Feladatok'), van.length > 0 && h('div', { class: 'uveg lista' }, van.map((f) => feladatSor(f, be, szamol, h('button', { class: 'mellek', onclick: () => nyit(null, [f.id]) }, 'Csak ez')))),
      k.sajat.length > 0 && h('div', {}, h('h2', {}, 'Saját kérdések'), h('div', { class: 'uveg lista' }, k.sajat.map((q, i) => h('div', { class: 'sor' }, h('span', { class: 'hely' }, i + 1 + '.'), h('span', { style: 'flex:1' }, q.kerdes))))))))); 
}
function keszito(k, p) {
  takarit(); elozo = 'pult';
  const be = new Set(k?.feladatok ?? []), kerdesek = structuredClone(k?.sajat ?? []); let szin = k?.szin ?? 3;
  const nev = h('input', { class: 'mezo', maxlength: 50, value: k?.nev ?? '', placeholder: 'Például: Szilveszteri kvíz' }), hely = h('div', {}), szinek = h('div', { class: 'szinek' });
  const szinRajz = () => szinek.replaceChildren(...SZINPAR.map(([a, b], i) => h('button', { type: 'button', style: 'background:linear-gradient(135deg,' + a + ',' + b + ')', 'aria-label': i + 1 + '. szín', 'aria-pressed': String(i === szin), onclick: () => { szin = i; szinRajz(); } })));
  const rajzol = () => hely.replaceChildren(...kerdesek.map((q, i) => {
    const valt = (t) => { if (q.tipus === t) return; q.tipus = t; rajzol(); };
    while (q.tipus === 'valaszt' && q.valaszok.length < 4) q.valaszok.push('');
    return h('div', { class: 'uveg kerdeskartya' }, h('div', { class: 'kfej' }, h('b', {}, i + 1 + '. kérdés'),
      h('div', { class: 'szegmens' }, [['valaszt', 'Választós'], ['ir', 'Beírós']].map(([t, sz]) => h('button', { type: 'button', 'aria-pressed': String(q.tipus === t), onclick: () => valt(t) }, sz))),
      h('button', { class: 'mellek', type: 'button', onclick: () => { kerdesek.splice(i, 1); rajzol(); } }, 'Törlöm')),
      h('input', { class: 'mezo', maxlength: 200, value: q.kerdes, placeholder: 'Írd be a kérdést', 'aria-label': i + 1 + '. kérdés szövege', oninput: (e) => { q.kerdes = e.target.value; } }),
      q.tipus === 'valaszt' ? h('div', { class: 'valaszracs' }, [0, 1, 2, 3].map((n) => h('label', {}, h('input', { type: 'radio', name: 'jo' + i, checked: q.jo === n, 'aria-label': 'Ez a jó válasz', onchange: () => { q.jo = n; } }), h('input', { class: 'mezo', maxlength: 80, value: q.valaszok[n], placeholder: n + 1 + '. válasz', oninput: (e) => { q.valaszok[n] = e.target.value; } }))))
        : h('input', { class: 'mezo', maxlength: 400, value: q.valaszok.filter(Boolean).join(', '), placeholder: 'Jó válasz. Ha több is elfogadható, vesszővel válaszd el', oninput: (e) => { q.valaszok = e.target.value.split(',').map((x) => x.trim()); } }),
      h('p', { class: 'kis' }, q.tipus === 'valaszt' ? 'A karikával jelöld a jó választ.' : 'A kisebb elírásokat elfogadja a játék.'));
  }));
  const uj = () => { kerdesek.push({ tipus: 'valaszt', kerdes: '', valaszok: ['', '', '', ''], jo: 0 }); rajzol(); hely.lastChild.querySelector('.mezo').focus(); };
  const ment = h('button', { class: 'fo', onclick: async () => {
    ment.disabled = true;
    try { await ker('kviz-ment', { token, id: k?.id, nev: nev.value, szin, feladatok: [...be], sajat: kerdesek }); uzen('Elmentettem a kvízt.'); await pult(); } catch (x) { uzen(hibaSzoveg(x)); }
    ment.disabled = false;
  } }, 'Mentem');
  szinRajz(); rajzol();
  app.append(h('div', { class: 'pult' }, pultFej(k ? 'Kvíz szerkesztése' : 'Új kvíz', pult), h('label', {}, 'A kvíz neve', nev), h('h2', {}, 'Szín'), szinek,
    h('h2', {}, 'Saját kérdések'), hely, h('button', { class: 'mellek', onclick: uj }, 'Kérdést írok'),
    h('h2', {}, 'Kész feladatok'), h('div', { class: 'uveg lista' }, p.feladatok.map((f) => feladatSor(f, be, () => {}))), h('div', { class: 'uveg mentes' }, ment)));
}

// ---- szoba ----
const kodIro = (k) => k.slice(0, 3) + ' ' + k.slice(3);
const parancs = async (p, adat = {}) => { try { fogad(await ker('vetito', { ...adat, token, kod, parancs: p })); } catch (x) { uzen(hibaSzoveg(x)); } };
const tovabb = async (e) => { if (!v) return; const g = e?.currentTarget; if (g) g.disabled = true; await parancs('tovabb', { kulcs: v.kulcs }); if (g) g.disabled = false; };
const foGomb = (sz) => h('button', { class: 'fo', onclick: tovabb }, sz);
let ujraIdo = 0;
const ujra = () => h('button', { class: 'mellek', onclick: (e) => { // két kattintás kell, hogy véletlenül ne vesszen el az állás
  if (Date.now() - ujraIdo < 5000) { ujraIdo = 0; parancs('ujra'); } else { ujraIdo = Date.now(); e.target.textContent = 'Biztos? Minden pont törlődik'; }
} }, 'Elölről');
function keret(cim, jobb, ter, ...lab) {
  app.append(h('div', { class: 'v' }, h('div', { class: 'vfej' }, h('h1', {}, cim), jobb), h('div', { class: 'vter' }, ter), h('div', { class: 'vlab' }, ...lab)));
}
// Versenyállás: sorban beúsznak, az avatar elcsúszik a régi pontjáig, onnan az újig, végül helyet cserélnek.
function verseny(l, hely) {
  const max = Math.max(1, ...l.map((j) => j.pont)), n = l.length, M = Math.max(22, Math.min(82, Math.floor(hely / Math.max(1, n)))), fej = Math.min(56, M - 8), nevsz = Math.max(5, ...l.map((j) => [...j.nev].length)), gyors = nyugodt();
  const van = l.some((j) => j.elozo), sorrend = (i) => (van ? i : n - 1 - i), regi = [...l].sort((x, y) => y.elozo - x.elozo || x.id - y.id), rajt = van ? regi : l, sz = (p) => `calc(${fej}px + (100% - ${fej + 190}px) * ${p / max})`;
  const idok = []; const kesobb = (ms, fn) => { if (gyors) fn(); else idok.push(setTimeout(fn, ms)); };
  const sorok = l.map((j) => {
    const i = rajt.indexOf(j), pont = h('span', { class: 'szam' }, van ? j.elozo : gyors ? j.pont : 0), sav = h('div', { class: 'cs', style: `--sz:${SZINEK[j.szin]};width:${gyors ? sz(j.pont) : fej + 'px'};height:${fej}px` }, avatarKep(j, fej));
    const helyE = h('span', { class: 'szam helyszam' }, van ? 1 + l.filter((x) => x.elozo > j.elozo).length + '.' : j.hely + '.'), jel_ = h('span', { class: 'valtozas' }), plusz = h('span', { class: 'plusz' }, van && j.pont > j.elozo ? '+' + (j.pont - j.elozo) : '');
    const e = h('div', { class: 'sav', style: `height:${M}px;top:${(gyors ? l.indexOf(j) : i) * M}px;--i:${sorrend(i)}` }, helyE, h('span', { class: 'nev' }, j.nev), h('div', { class: 'vg' }, sav, pont, plusz), jel_);
    if (van) { kesobb(350 + i * 170, () => { sav.style.width = sz(j.elozo); }); }
    return { j, e, sav, pont, plusz, helyE, jel_, i };
  });
  const T = van ? 350 + n * 170 + 1500 : 0;
  for (const x of sorok) kesobb(van ? T : 800 + sorrend(x.i) * 420, () => { x.sav.style.width = sz(x.j.pont); x.sav.classList.add('halad'); porog(x.pont, x.j.pont, 0, x.j.elozo); x.plusz.classList.add('latszik'); });
  kesobb(van ? T + 1700 : 800 + n * 420 + 1300, () => { for (const x of sorok) {
    const uj = l.indexOf(x.j), regiH = parseInt(x.helyE.textContent); x.e.style.top = uj * M + 'px'; x.helyE.textContent = x.j.hely + '.'; x.sav.classList.remove('halad');
    if (van && x.j.hely !== regiH) { x.jel_.textContent = x.j.hely < regiH ? '▲' : '▼'; x.jel_.classList.add(x.j.hely < regiH ? 'fel' : 'le'); }
    if (x.j.hely === 1 && x.j.pont) x.e.classList.add('elso');
  } });
  return { el: h('div', { class: 'palya' + (M < 54 ? ' suru' : ''), style: `height:${n * M}px;--nevsz:${nevsz * 0.72 + 1}em` }, sorok.map((x) => x.e)), destroy: () => idok.forEach(clearTimeout) };
}
// Rövid hangok az eredményhirdetéshez, saját szintetizátorral.
let hangGep;
function szol(mit) {
  if (!beall.hang) return; try { hangGep ||= new AudioContext(); hangGep.resume(); } catch { return; }
  const g = hangGep, t0 = g.currentTime + 0.03, ki = g.createGain(); ki.gain.value = 0.32; ki.connect(g.destination);
  const hangja = (f, t, d, tipus = 'triangle', ero = 0.5) => { const o = g.createOscillator(), v = g.createGain(); o.type = tipus; o.frequency.value = f; o.connect(v); v.connect(ki); v.gain.setValueAtTime(0, t0 + t); v.gain.linearRampToValueAtTime(ero, t0 + t + 0.02); v.gain.exponentialRampToValueAtTime(0.001, t0 + t + d); o.start(t0 + t); o.stop(t0 + t + d + 0.05); };
  if (mit === 'lep') [392, 523].forEach((f, i) => hangja(f, i * 0.11, 0.5));
  if (mit === 'fanfar') [[523, 0], [523, 0.16], [523, 0.32], [659, 0.48], [784, 0.8], [659, 1.05], [1047, 1.25]].forEach(([f, t], i) => { hangja(f, t, i === 6 ? 1.8 : 0.35, 'sawtooth', 0.22); hangja(f / 2, t, i === 6 ? 1.8 : 0.35, 'triangle', 0.4); });
  if (mit === 'dob') { const n = g.sampleRate * 0.09, z = g.createBuffer(1, n, g.sampleRate), d = z.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2; for (let i = 0; i < 52; i++) { const b = g.createBufferSource(), v = g.createGain(); b.buffer = z; v.gain.value = 0.12 + i / 52 * 0.6; b.connect(v); v.connect(ki); b.start(t0 + i * 0.052); } }
}
function tuzijatek() {
  if (nyugodt()) return { destroy() {} };
  const c = h('canvas', { class: 'konfetti' }), g = c.getContext('2d'); document.body.append(c); c.width = innerWidth; c.height = innerHeight;
  let l = [], megy = true, kov = 0; const kezd = performance.now();
  (function lep(t) {
    if (!megy) return; g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'lighter';
    if (t > kov && t - kezd < 14000) { kov = t + 260 + Math.random() * 480; const x = c.width * (0.12 + Math.random() * 0.76), y = c.height * (0.08 + Math.random() * 0.4), s = SZINEK[Math.floor(Math.random() * 8)], n = 54; for (let i = 0; i < n; i++) { const f = i / n * 6.283, v = 2.4 + Math.random() * 4.2; l.push({ x, y, a: Math.cos(f) * v, b: Math.sin(f) * v, e: 1, s: i % 6 ? s : '#fff' }); } }
    for (const p of l) { p.x += p.a; p.y += p.b; p.a *= 0.975; p.b = p.b * 0.975 + 0.045; p.e -= 0.013; g.globalAlpha = Math.max(0, p.e); g.fillStyle = p.s; g.beginPath(); g.arc(p.x, p.y, 2.600, 0, 7); g.fill(); }
    g.globalAlpha = 1; l = l.filter((p) => p.e > 0); if (l.length || t - kezd < 14000) requestAnimationFrame(lep); else c.remove();
  })(kezd);
  return { destroy() { megy = false; c.remove(); } };
}


function varo() {
  const link = new URL('./?kod=' + kod, location.href).href, qr = h('div', { class: 'qr' }), lancs = h('div', { class: 'lancs' }), indit = foGomb('Kezdjük!');
  const q = qrcode(0, 'M'); q.addData(link); q.make(); qr.innerHTML = q.createSvgTag({ scalable: true, margin: 0 });
  app.append(h('div', { class: 'v' }, h('div', { class: 'vfej' }, h('h1', {}, v.kviz), h('span', { class: 'kis' }, 'Szobakód: ', h('b', { class: 'szam szobakod' }, kodIro(kod)))), h('div', { class: 'vter' }, h('div', { class: 'varo' }, qr, h('div', {}, h('h2', { class: 'olvasd' }, 'Olvasd be a QR-kódot a telefonoddal!'), lancs))),
    h('div', { class: 'vlab' }, h('button', { class: 'mellek', onclick: pult }, 'Vissza a kvízekhez'), h('span', { class: 'kis hely' }, 'Ha ki akarsz venni valakit, kattints rá.'), indit)));
  let nevek = '';
  elo = () => {
    const n = JSON.stringify(v.jatekosok); if (n === nevek) return; nevek = n;
    lancs.replaceChildren(...(v.jatekosok.length ? v.jatekosok.map((j) => h('button', { class: 'fuzer' + (j.itt ? '' : ' nincs'), title: 'Kiveszem', onclick: () => parancs('kidob', { id: j.id }) }, avatarKep(j, 84), j.nev)) : [h('p', { class: 'kis' }, 'Még senki sem lépett be.')]));
    indit.disabled = !v.jatekosok.length;
  };
}
const gyoztesTar = (x) => { const k = 'kviz-gyoztes-' + kod; if (x) { try { sessionStorage.setItem(k, JSON.stringify(x)); } catch {} return x; } try { return JSON.parse(sessionStorage.getItem(k)) || {}; } catch { return {}; } };
function rajz() {
  takarit(); ujraIdo = 0;
  const f = v.feladat, m = f && FELADAT[f.id];
  if (v.fazis === 'varo') varo();
  else if (v.fazis === 'bevezeto') {
    const n = h('div', { class: 'uveg nehez' }), ik = h('div', { class: 'bevikon uveg' }, jel(f.id, 90));
    keret('', h('span', { class: 'kis' }, `${v.feladatSzam}. feladat, összesen ${v.feladatDb}`), h('div', { class: 'bev' }, h('div', { class: 'szoveg' }, ik, h('h2', {}, f.cim), h('p', {}, f.leiras), h('p', { class: 'kis' }, `${f.korDb} kör, körönként legfeljebb 100 pont.`)), n), ujra(), h('span', { class: 'hely' }), foGomb('Kezdjük'));
    let volt = '', km = {}; const terkepes = f.id === 'terkep';
    const kor = async (mit, adat = {}) => { try { km = (await ker(mit, { token, kod, ...adat }, SEGIT)).km; if (n.isConnected) elo(); } catch (x) { uzen(hibaSzoveg(x)); } };
    // A két beállítás ugyanabba a mezőbe ír, ezért sorban mennek.
    let sorban = Promise.resolve(); const sorba = (fn) => { sorban = sorban.then(fn); };
    const korValaszto = (ertek, kinek, nev) => h('select', { class: 'korv', 'aria-label': nev, onchange: (e) => { const x = Number(e.target.value); for (const i of kinek) km[i] = x; volt = ''; elo(); sorba(() => kor('allit', { kinek, km: x })); } },
      ertek === null && h('option', { value: '', selected: true, disabled: true }, 'Válassz'), [0, 500, 1000, 2000, 3000, 5000].map((x) => h('option', { value: x, selected: x === ertek }, x ? x.toLocaleString('hu-HU') + ' km' : 'Nincs')));
    if (terkepes) kor('lista');
    // Az előző forduló győztesei automatikusan -10%-ot kapnak, de csak egyszer állítja be, utána a házigazdáé a szó.
    const gy = gyoztesTar(); let elozoGy = [];
    if (gy.szam === v.feladatSzam - 1) {
      elozoGy = gy.kik;
      if (beall.egyenlito && !gy.kesz && gy.kik.length < v.jatekosok.length) { gyoztesTar({ ...gy, kesz: true }); for (const j of v.jatekosok) if (gy.kik.includes(j.id) && !j.levonas) { j.levonas = 10; sorba(() => parancs('nehezites', { id: j.id, szazalek: 10 })); } }
    }
    elo = () => {
      const m = JSON.stringify([v.jatekosok.map((j) => [j.id, j.levonas]), km]); if (m === volt) return; volt = m;
      const allit = (j, x) => { j.levonas = Math.max(0, Math.min(90, j.levonas + x)); elo(); const sz = j.levonas; sorba(() => parancs('nehezites', { id: j.id, szazalek: sz })); };
      const mind = v.jatekosok.map((j) => j.id), azonos = new Set(mind.map((i) => km[i] ?? 0)).size === 1;
      n.classList.toggle('ket', terkepes); n.classList.toggle('suru', v.jatekosok.length > 5);
      n.replaceChildren(h('h3', {}, terkepes ? 'Segítség és nehezítés' : 'Nehezítés'), h('p', { class: 'kis' }, terkepes ? 'A kör a játékos térképén mutatja, hol belül vagyunk: minél kisebb, annál könnyebb. A százalékkal kevesebb pontot kap mindegyik körben.' : 'Ennyivel kevesebb pontot kap ebben a feladatban, mindegyik körben.'),
        terkepes ? h('div', { class: 'sor' }, h('b', { class: 'nev' }, 'Kör mindenkinek'), korValaszto(azonos ? km[mind[0]] ?? 0 : null, mind, 'Mindenki segítsége'), h('span', { class: 'helyki' })) : '',
        ...v.jatekosok.map((j) => h('div', { class: 'sor' }, avatarKep(j, 40), h('span', { class: 'nev' }, j.nev, elozoGy.includes(j.id) && h('small', { class: 'gyjel' }, 'előző győztes')), terkepes && korValaszto(km[j.id] ?? 0, [j.id], j.nev + ' segítsége'),
          h('button', { class: 'gombocska', disabled: !j.levonas, 'aria-label': j.nev + ': kisebb nehezítés', onclick: () => allit(j, -10) }, '−'), h('span', { class: 'ertek szam' }, j.levonas ? `-${j.levonas}%` : '0%'), h('button', { class: 'gombocska', 'aria-label': j.nev + ': nagyobb nehezítés', onclick: () => allit(j, 10) }, '+'))));
    };
  }
  else if (v.fazis === 'jatek') {
    if (!f.oraNelkul) ora = new Ora(); const ter = h('div', { class: 'vfo' }), kesz = h('span', { class: 'hely' });
    keret(`${f.cim} ${v.kor}/${f.korDb}`, ora?.el, ter, kesz, h('button', { class: 'mellek', onclick: () => parancs('ido') }, '+30 másodperc'), h('button', { class: 'mellek', onclick: tovabb }, 'Lezárom a kört'));
    futo = m.vetit(ter, { adat: v.adat, vetitoAdat: v.vetitoAdat, eltelt: v.eltelt });
    elo = () => { ora?.allit(v.maradt); const var_ = v.jatekosok.filter((j) => !j.kesz).map((j) => j.nev);
      kesz.textContent = `Kész: ${v.letszam - var_.length}/${v.letszam}` + (var_.length && var_.length <= 4 ? `. Még gondolkodik: ${nevsor(var_)}` : ''); };
  } else if (v.fazis === 'eredmeny') {
    const ter = h('div', { class: 'vfo' }), kes = m.kesik?.(v.tippek) ?? 0;
    const oldal = h('div', { class: 'voldal uveg' + (m.kesik ? ' kesve' : '') + (v.tippek.length > 6 ? ' suru' : '') }, v.tippek.map((t, i) => h('div', { class: 'sor', style: `animation-delay:calc(var(--kesik, 0ms) + ${i * 110}ms)` }, csik(t.szin, t.eredmeny?.pont ?? 0, 100, kes + 450 + i * 160), avatarKep(t, 44), h('span', { class: 'nev' }, t.nev, h('br'), h('span', { class: 'kis' }, t.eredmeny ? [m.reszlet(t.eredmeny), t.eredmeny.levonas && `-${t.eredmeny.levonas}%`].filter(Boolean).join(', ') : 'nincs tipp')), porog(h('b', { class: 'szam' }), t.eredmeny?.pont ?? 0, kes + 450 + i * 160))));
    const kulso = h('div', { style: 'display:flex;width:100%;min-height:0;gap:22px' }, ter, oldal);
    if (m.kesik) app.style.setProperty('--kesik', m.kesik(v.tippek) + 'ms'); else app.style.removeProperty('--kesik');
    keret(m.cim(v.megoldas, v.adat), h('span', { class: 'kis' }, `${v.kor}/${f.korDb}. kör`), kulso, h('span', { class: 'hely' }), foGomb(v.kor < f.korDb ? 'Következő kör' : 'Kié az édesség?'));
    futo = m.vetitEredmeny(ter, { adat: v.adat, megoldas: v.megoldas, tippek: v.tippek });
  } else if (v.fazis === 'fordulo') {
    if (gyoztesTar().szam !== v.feladatSzam) gyoztesTar({ szam: v.feladatSzam, kik: v.gyoztesek.map((x) => x.id) });
    const g = v.gyoztesek, dij = h('div', { class: 'dij dijv' + (v.rangsor.length > 5 ? ' lapos' : '') }, h('div', { style: 'display:flex' }, g.map((x) => avatarKep(x, 110))), h('div', {}, h('p', { class: 'kis' }, g.length > 1 ? 'Holtverseny! Mindannyian kaptok édességet' : 'A forduló legjobbja, jár neki az édesség'), h('h2', {}, g.length ? `${nevsor(g.map((x) => x.nev))}, ${g[0].feladatPont} pont` : 'Most senki sem szerzett pontot')));
    const l = v.rangsor.map((j) => ({ ...j, pont: j.feladatPont, elozo: 0, hely: j.feladatHely })).sort((a, b) => a.hely - b.hely), p = verseny(l, innerHeight - (v.rangsor.length > 5 ? 345 : 385));
    futo = p;
    keret(`Fordulóállás: ${f.cim}`, h('span', { class: 'kis' }, `A ${f.korDb} kör pontjai összesen`), h('div', { class: 'allo' }, dij, h('div', { class: 'uveg allodoboz' }, p.el)), ujra(), h('span', { class: 'hely' }), foGomb('Összesített állás'));
  } else if (v.fazis === 'allas') {
    const p = verseny(v.rangsor.map((j) => ({ ...j, elozo: j.pont - j.feladatPont })), innerHeight - 240); futo = p;
    keret('Összesített állás', h('span', { class: 'kis' }, `${v.feladatSzam} feladat után, a teljes játék pontjai`), h('div', { class: 'allo' }, h('div', { class: 'uveg allodoboz', style: 'margin:auto 0' }, p.el)), ujra(), h('span', { class: 'hely' }), foGomb(v.feladatSzam < v.feladatDb ? 'Következő feladat' : 'Eredményhirdetés'));
  } else {
    const csop = (n) => v.rangsor.filter((j) => j.hely === n), tobbi = v.rangsor.filter((j) => j.hely > 3);
    // Menetrend: bronz, ezüst, dobpergés, aztán a győztes. Az üres fokok kimaradnak.
    let t = 2000; const k = {}; for (const n of [3, 2]) if (csop(n).length) { k[n] = t; t += 3300; } const perges = t; t += 3000; k[1] = t;
    const dob = h('div', { class: 'dobogo' }, [2, 1, 3].map((n) => csop(n).length ? h('div', { class: 'fok f' + n, style: `--k:${k[n]}ms;--kd:${{ 2: 150, 1: 330, 3: 510 }[n]}ms;--m:${{ 1: 40, 2: 30, 3: 21 }[n]}vh;--a:${({ 1: 18, 2: 14, 3: 14 }[n] / Math.max(1, Math.sqrt(csop(n).length / 1.6))).toFixed(1)}vh;--b:${({ 1: 6, 2: 4.4, 3: 4.4 }[n] * Math.min(1, (13 / nevsor(csop(n).map((j) => j.nev)).length) ** 0.6)).toFixed(2)}vh` },
      h('div', { class: 'fejek' }, n === 1 && h('div', { class: 'sugarak' }), csop(n).map((j, i) => h('div', { class: 'fejhely', style: `--i:${i}` }, n === 1 && svg('<path d="M4 34L1 8l13 11L25 2l11 17L49 8l-3 26z" fill="#ffcd4a" stroke="#b87a12" stroke-width="2" stroke-linejoin="round"/><circle cx="25" cy="26" r="3.500" fill="#ff5c72"/><circle cx="12" cy="27" r="2.500" fill="#4d6dff"/><circle cx="38" cy="27" r="2.500" fill="#4d6dff"/>', { viewBox: '0 0 50 36', class: 'korona' }), avatarKep(j, n === 1 ? 136 : 104)))),
      h('b', {}, nevsor(csop(n).map((j) => j.nev))),
      h('div', { class: 'kocka' }, h('div', {}, n + '.', h('small', { class: 'szam' }, porog(h('span', {}), csop(n)[0].pont, k[n] + 700), ' pont')))) : h('span')));
    // Névtábla: oldalról kicsúszik, felpörög rajta a pont, aztán továbbáll. A győztesé marad.
    const tabla = (n) => h('div', { class: 'nevtabla t' + n, style: `--k:${k[n] + (n === 1 ? 1500 : 500)}ms` }, h('b', { class: 'tablahely' }, n + '.'), h('div', { class: 'tablanev' }, h('span', {}, n === 1 ? (csop(1).length > 1 ? 'A győztesek' : 'A győztes') : n + '. helyezett'), h('b', {}, nevsor(csop(n).map((j) => j.nev)))), h('div', { class: 'tablapont szam' }, porog(h('b', {}), csop(n)[0].pont, k[n] + (n === 1 ? 2300 : 1200)), h('span', {}, 'pont')));
    const tablak = nyugodt() ? [] : [3, 2, 1].filter((n) => csop(n).length).map(tabla);
    const felirat = h('p', { class: 'esagy', style: `--k:${perges}ms` }, 'És a győztes…');
    keret('Eredményhirdetés', h('span', { class: 'kis' }, v.kviz), h('div', { class: 'szinpadi' + (tobbi.length ? ' oldallal' : '') }, h('i', { class: 'reflektor r1' }), h('i', { class: 'reflektor r2' }), h('i', { class: 'reflektor r3' }), dob, tobbi.length > 0 && h('div', { class: 'voldal tobbiek', style: `--sor:${Math.min(8, 72 / tobbi.length).toFixed(2)}vh` }, tobbi.map((j, i) => h('div', { class: 'sor', style: `animation-delay:${900 + i * 120}ms` }, csik(j.szin, j.pont, v.rangsor[0].pont, 1200 + i * 120), h('span', { class: 'hely' }, j.hely + '.'), avatarKep(j, 44), h('span', { class: 'nev' }, j.nev), porog(h('b', { class: 'szam' }), j.pont, 1200 + i * 120)))), felirat, tablak, h('i', { class: 'lokes', style: `--k:${k[1] + 1050}ms` })), ujra(), h('span', { class: 'hely' }), h('button', { class: 'fo', onclick: pult }, 'Vissza a kvízekhez'));
    const idok = [], vege = [], kesobb = (ms, fn) => idok.push(setTimeout(fn, ms));
    if (!nyugodt()) { for (const n of [3, 2]) if (k[n]) kesobb(k[n] + 600, () => szol('lep')); kesobb(perges, () => szol('dob')); kesobb(k[1] + 150, () => { szol('fanfar'); vege.push(konfetti(), tuzijatek()); }); }
    futo = { destroy: () => { idok.forEach(clearTimeout); vege.forEach((x) => x.destroy()); } };
  }
}
// Ha egy nagy feliratos lap nem fér el, addig kicsinyíti, amíg az egész látszik.
function befer() {
  for (const k of app.querySelectorAll('.vfo>.vkozep,.vfo>.dalvetit,.vfo>.kerdes')) {
    const d = k.parentElement; k.style.zoom = ''; let z = 1;
    for (let i = 0; i < 14 && (d.scrollWidth > d.clientWidth + 2 || d.scrollHeight > d.clientHeight + 2 || k.getBoundingClientRect().height > d.clientHeight - 8) && z > 0.35; i++) { z *= 0.92; k.style.zoom = z; }
  }
}
addEventListener('resize', befer); document.fonts?.ready.then(befer);
function fogad(uj) { if (elozo === 'pult' || uj.kod !== kod) return; v = uj; if (v.kulcs === elozo) { elo(); return; } const k = elozo = v.kulcs; elo = () => {};
  const csere = () => { if (elozo === k) { rajz(); elo(); befer(); } }, f = v.feladat;
  const felirat = { bevezeto: () => [`${v.feladatSzam}. feladat`, f.cim, jel(f.id, 130)], jatek: () => [`${v.kor}. kör`, f.cim, jel(f.id, 130)], fordulo: () => ['Fordulóállás', f.cim], allas: () => ['Összesített állás', `${v.feladatSzam} feladat után`], vege: () => ['Eredményhirdetés', 'Lássuk a dobogót!'] }[v.fazis]?.();
  if (felirat) fuggony(...felirat.slice(0, 2), felirat[2], csere); else atmenet(csere);
}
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
