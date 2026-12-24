(() => {
  const { RAJZ, DEF, HATTER, ALAP } = MERETRAJZ;
  const tegla = (id, x, m) => { const r = RAJZ[id], sz = (m * r.sz) / r.m; return (r.hely === 'ur' ? '' : `<ellipse cx="${x + sz / 2}" cy="290.500" rx="${sz * 0.58}" ry="${Math.min(8, 2 + sz * 0.05)}" fill="url(#mArny)"/>`) + `<svg x="${x}" y="${290 - m}" width="${sz}" height="${m}" viewBox="0 0 ${r.sz} ${r.m}">${r.k}</svg>`; };
  // A színpad mindig 360 x 300 egység, így minden telefonon ugyanazok az arányok. A háttér egyszer készül el, húzáskor csak a tárgy változik.
  function rajzol(s, a, arany) {
    const r = RAJZ[a.ref], rsz = (a.mutat * r.sz) / r.m, c = RAJZ[a.cel], celM = arany * a.mutat, csz = (celM * c.sz) / c.m;
    const maxSz = (a.max * c.sz) / c.m, bal = (360 - rsz - maxSz - 10) / 2;
    if (!s.dataset.kesz) {
      s.dataset.kesz = 1; s.style.background = ALAP[r.hely];
      s.innerHTML = `${DEF}<g>${HATTER[r.hely]}</g><g>${tegla(a.ref, bal, a.mutat)}</g><g></g>`;
    }
    s.lastChild.innerHTML = tegla(a.cel, bal + rsz + 10 + (maxSz - csz) / 2, celM);
  }
  // Hol van a mérendő tárgy a színpadon, ha ekkora az aránya.
  function hely(a, arany) { const r = RAJZ[a.ref], c = RAJZ[a.cel], rsz = (a.mutat * r.sz) / r.m, maxSz = (a.max * c.sz) / c.m, bal = (360 - rsz - maxSz - 10) / 2, m = arany * a.mutat, sz = (m * c.sz) / c.m; return { m, sz, x: bal + rsz + 10 + (maxSz - sz) / 2, tol: bal + rsz + 10, ig: bal + rsz + 10 + maxSz }; }
  // A jó méret halványan, szaggatott kerettel. Ha a tipp nagyobb volt, előtte látszik, ha kisebb, mögötte.
  function joMeret(s, a, jo, tipp) {
    const p = hely(a, jo), g = svg(`<g opacity=".5">${tegla(a.cel, p.x, p.m)}</g><rect x="${p.x - 2}" y="${288 - p.m}" width="${p.sz + 4}" height="${p.m + 3}" rx="4" fill="#ffcd4a22" stroke="#10132f" stroke-width="4.500"/><rect x="${p.x - 2}" y="${288 - p.m}" width="${p.sz + 4}" height="${p.m + 3}" rx="4" fill="none" stroke="#ffcd4a" stroke-width="2.600" stroke-dasharray="7 5"/>`, {});
    const cs = document.createElementNS('http://www.w3.org/2000/svg', 'g'); cs.setAttribute('class', 'jomeret'); cs.append(...g.childNodes);
    if (jo > tipp) s.insertBefore(cs, s.lastChild); else s.append(cs);
  }
  // A kivetítőn minden tipp egy színes vonal a jó méret mellett, névvel. A feliratok nem csúsznak egymásra.
  function tippVonalak(s, a, tippek) {
    const l = tippek.filter((t) => t.ertek).map((t) => ({ t, y: 290 - Math.min(286, t.ertek.arany * a.mutat) })).sort((x, y) => x.y - y.y), p = hely(a, 1), koz = Math.min(14, 280 / Math.max(1, l.length)), jobb = 354;
    l.forEach((x, i) => { x.f = i ? Math.max(x.y, l[i - 1].f + koz) : Math.max(13, x.y); }); const tul = (l.at(-1)?.f ?? 0) - 288; if (tul > 0) for (let i = l.length - 1, h_ = 288; i >= 0; i--) { l[i].f = Math.min(l[i].f, h_); h_ = l[i].f - koz; }
    const cs = document.createElementNS('http://www.w3.org/2000/svg', 'g'), ment = (n) => n.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
    cs.innerHTML = l.map(({ t, y, f }, i) => `<g class="tippvonal" style="--i:${i}"><path d="M${p.tol - 4} ${y}H${jobb}" fill="none" stroke="#10132f" stroke-width="4" stroke-linejoin="round"/><path d="M${p.tol - 4} ${y}H${jobb}" fill="none" stroke="${SZINEK[t.szin]}" stroke-width="2.200" stroke-linejoin="round"/><text x="${jobb}" y="${f - 3}" text-anchor="end" font-size="${Math.min(11, koz * 0.82)}" font-weight="800" fill="#fff" stroke="#10132f" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${ment(t.nev)}</text></g>`).join('');
    s.append(cs);
  }
  const ujSzinpad = () => svg('', { viewBox: '0 0 360 300', class: 'szinpad', preserveAspectRatio: 'xMidYMax meet', role: 'img' });
  const nagy = (s) => s[0].toUpperCase() + s.slice(1);
  FELADAT.meret = {
    jatek(el, lab, ctx) {
      const a = ctx.adat, s = ujSzinpad(), min = a.max * 0.06;
      let m = ctx.ertek ? ctx.ertek.arany * a.mutat : a.kezd;
      const cs = h('input', { type: 'range', min, max: a.max, step: 'any', 'aria-label': nagy(a.celNev) + ' mérete' });
      const ir = (uj, kuld = true) => { m = Math.max(min, Math.min(a.max, uj)); cs.value = m; rajzol(s, a, m / a.mutat); if (kuld) ctx.piszkozat({ arany: m / a.mutat }); };
      cs.addEventListener('input', () => ir(+cs.value));
      let y0 = null, m0;
      s.addEventListener('pointerdown', (e) => { s.setPointerCapture(e.pointerId); y0 = e.clientY; m0 = m; });
      s.addEventListener('pointermove', (e) => { if (y0 !== null) ir(m0 + (y0 - e.clientY) * 0.7); });
      for (const n of ['pointerup', 'pointercancel']) s.addEventListener(n, () => { y0 = null; });
      el.append(h('p', { class: 'magyar' }, `${nagy(a.refNev)}: ${a.refSzoveg} ${a.mi}. `, h('b', {}, `Mekkora mellette a ${a.celNev}?`)), s,
        h('div', { class: 'huzo' }, h('button', { class: 'gombocska', 'aria-label': 'Kisebb', onclick: () => ir(m * 0.98) }, '−'), cs, h('button', { class: 'gombocska', 'aria-label': 'Nagyobb', onclick: () => ir(m * 1.02) }, '+')));
      lab.append(h('button', { class: 'fo', onclick: () => ctx.kesz({ arany: m / a.mutat }) }, 'Ekkora'));
      ir(m, false);
    },
    eredmeny(el, ctx) {
      const s = ujSzinpad(); s.style.cssText = 'border-radius:26px;flex:none;height:auto;aspect-ratio:6/5'; const tipp = ctx.ertek?.arany; rajzol(s, ctx.adat, tipp ?? ctx.megoldas.arany); if (tipp) joMeret(s, ctx.adat, ctx.megoldas.arany, tipp);
      el.append(h('p', {}, h('b', {}, `${nagy(ctx.adat.celNev)}: ${ctx.megoldas.szoveg} ${ctx.adat.mi}.`), h('br'), ctx.eredmeny ? this.reszlet(ctx.eredmeny, true) : 'Ebben a körben nem tippeltél, ekkora lett volna.'), s, tipp ? h('p', { class: 'jelkulcs' }, h('i'), 'A halvány, szaggatott keretes a jó méret, a másik a tiéd.') : '');
    },
    vetit(el, ctx) {
      const s = ujSzinpad(); rajzol(s, ctx.adat, ctx.adat.kezd / ctx.adat.mutat);
      el.append(h('p', { class: 'magyar' }, `${nagy(ctx.adat.refNev)}: ${ctx.adat.refSzoveg} ${ctx.adat.mi}. `, h('b', {}, `Mekkora mellette a ${ctx.adat.celNev}?`)), s);
    },
    vetitEredmeny(el, ctx) { const s = ujSzinpad(); rajzol(s, ctx.adat, ctx.megoldas.arany); tippVonalak(s, ctx.adat, ctx.tippek); el.append(s); },
    cim: (m, a) => `${nagy(a.celNev)}: ${m.szoveg} ${a.mi}`,
    reszlet: (e, te) => e.szazalek === 0 ? 'pontosan jó' : `${Math.abs(e.szazalek)}%-kal ${e.szazalek > 0 ? 'nagyobb' : 'kisebb'}${te ? ' lett a tiéd a valódinál.' : ''}`,
  };
})();
