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
  // Ugyanaz a tárgy egyszínű formaként: halvány kitöltés, erős körvonal. A legnagyobb kerül hátra, így mindegyik látszik.
  const HELYES = '#ffffff';
  const forma = (a, arany, szin, telt, i) => {
    const p = hely(a, Math.min(arany, a.max / a.mutat * 1.02)), r = RAJZ[a.cel], f = 'forma' + i;
    return `<filter id="${f}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="400" height="340" color-interpolation-filters="sRGB"><feComponentTransfer in="SourceAlpha" result="t"><feFuncA type="linear" slope="6"/></feComponentTransfer><feMorphology in="t" operator="dilate" radius="3" result="n"/><feMorphology in="t" operator="dilate" radius="1.900" result="k"/><feFlood flood-color="#10132f" flood-opacity=".75"/><feComposite in2="n" operator="in"/><feComposite in2="k" operator="out" result="szel"/><feFlood flood-color="${szin}"/><feComposite in2="k" operator="in"/><feComposite in2="t" operator="out" result="vonal"/><feFlood flood-color="${szin}" flood-opacity="${telt}"/><feComposite in2="t" operator="in" result="lap"/><feMerge><feMergeNode in="szel"/><feMergeNode in="lap"/><feMergeNode in="vonal"/></feMerge></filter><g class="forma" style="--i:${i}"><g filter="url(#${f})"><svg x="${p.x}" y="${290 - p.m}" width="${p.sz}" height="${p.m}" viewBox="0 0 ${r.sz} ${r.m}">${r.k}</svg></g></g>`;
  };
  const ment = (n) => n.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
  function formak(s, a, jo, tippek, nevek) {
    const l = [...tippek.map((t) => ({ arany: t.arany, szin: SZINEK[t.szin], nev: t.nev, telt: 0.3 })), { arany: jo, szin: HELYES, nev: 'Helyes', telt: 0.45, jo: true }].sort((x, y) => y.arany - x.arany);
    let k = l.map((x, i) => forma(a, x.arany, x.szin, x.telt, i)).join('');
    if (nevek) { // nevek jobb oldalt egymás alatt, vékony vonal vezet a forma tetejéhez
      const koz = Math.min(15, 276 / l.length); l.forEach((x, i) => { const p = hely(a, Math.min(x.arany, a.max / a.mutat * 1.02)); x.x = p.x + p.sz / 2; x.y = 290 - p.m; x.f = Math.max(i ? l[i - 1].f + koz : 12, x.y); });
      for (let i = l.length - 1, also = 284; i >= 0; i--) { l[i].f = Math.min(l[i].f, also); also = l[i].f - koz; }
      k += l.map((x, i) => `<g class="tippvonal" style="--i:${i}"><path d="M${x.x} ${x.y}L${318} ${x.f}H356" fill="none" stroke="${x.szin}" stroke-width="1.200" opacity=".85"/><text x="356" y="${x.f - 2}" text-anchor="end" font-size="${Math.min(x.jo ? 13 : 11, koz * 0.86)}" font-weight="800" fill="${x.szin}" stroke="#10132f" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${ment(x.nev)}</text></g>`).join('');
    }
    s.lastChild.innerHTML = k;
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
      const s = ujSzinpad(); s.style.cssText = 'border-radius:26px;flex:none;height:auto;aspect-ratio:6/5'; const tipp = ctx.ertek?.arany; rajzol(s, ctx.adat, tipp ?? ctx.megoldas.arany); if (tipp) formak(s, ctx.adat, ctx.megoldas.arany, [{ arany: tipp, szin: ctx.szin }]);
      el.append(h('p', {}, h('b', {}, `${nagy(ctx.adat.celNev)}: ${ctx.megoldas.szoveg} ${ctx.adat.mi}.`), h('br'), ctx.eredmeny ? this.reszlet(ctx.eredmeny, true) : 'Ebben a körben nem tippeltél, ekkora lett volna.'), s, tipp ? h('div', { class: 'szinkulcs' }, h('span', {}, h('i', { style: 'background:' + SZINEK[ctx.szin] }), 'A tiéd'), h('span', {}, h('i', { style: 'background:' + HELYES }), 'A helyes')) : '');
    },
    vetit(el, ctx) {
      const s = ujSzinpad(); rajzol(s, ctx.adat, ctx.adat.kezd / ctx.adat.mutat);
      el.append(h('p', { class: 'magyar' }, `${nagy(ctx.adat.refNev)}: ${ctx.adat.refSzoveg} ${ctx.adat.mi}. `, h('b', {}, `Mekkora mellette a ${ctx.adat.celNev}?`)), s);
    },
    vetitEredmeny(el, ctx) { const s = ujSzinpad(); rajzol(s, ctx.adat, ctx.megoldas.arany); const l = ctx.tippek.filter((t) => t.ertek).map((t) => ({ arany: t.ertek.arany, szin: t.szin, nev: t.nev })); if (l.length) formak(s, ctx.adat, ctx.megoldas.arany, l, true); el.append(s); },
    cim: (m, a) => `${nagy(a.celNev)}: ${m.szoveg} ${a.mi}`,
    reszlet: (e, te) => e.szazalek === 0 ? 'pontosan jó' : `${Math.abs(e.szazalek)}%-kal ${e.szazalek > 0 ? 'nagyobb' : 'kisebb'}${te ? ' lett a tiéd a valódinál.' : ''}`,
  };
})();
