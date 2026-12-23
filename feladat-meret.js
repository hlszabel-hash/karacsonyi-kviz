(() => {
  // Saját rajzok. sz = szélesség, m = magasság; a kettő aránya a valódi tárgyé.
  const ablakok = (x0, x1, l, y, m) => { let s = ''; for (let x = x0; x < x1; x += l) s += `<path d="M${x} ${y + m}v-${m - 2}q1.500-3 3 0v${m - 2}z"/>`; return s; };
  const RAJZ = {
    tenisz: { sz: 100, m: 100, k: '<circle cx="50" cy="50" r="50" fill="#c9dc3c"/><path d="M14 16q32 34 0 68M86 16q-32 34 0 68" fill="none" stroke="#fff" stroke-width="5"/>' },
    kosar: { sz: 100, m: 100, k: '<circle cx="50" cy="50" r="50" fill="#e0752d"/><path d="M0 50h100M50 0v100M15 14q34 36 0 72M85 14q-34 36 0 72" fill="none" stroke="#3a1d0c" stroke-width="2.500"/>' },
    doboz: { sz: 66, m: 168, k: '<path d="M7 0h52l7 13v142l-6 13H6l-6-13V13z" fill="#c9243f"/><path d="M7 0h52l3 6H4zM3 162h60l-3 6H6z" fill="#cdd3d6"/><path d="M0 60l66-22v62L0 122z" fill="#fff4df"/><path d="M9 14h6v140H9z" fill="#fff" opacity=".25"/>' },
    rubik: { sz: 57, m: 57, k: '<rect width="57" height="57" rx="4" fill="#17261f"/>' + ['#e0405a', '#f0b429', '#fff', '#3b7ddd', '#e0405a', '#2f9e6b', '#f07f3c', '#fff', '#f0b429'].map((c, i) => `<rect x="${2.5 + (i % 3) * 18}" y="${2.5 + Math.floor(i / 3) * 18}" width="16" height="16" rx="3" fill="${c}"/>`).join('') },
    eiffel: { sz: 125, m: 330, k: '<path fill="#7a5a3c" fill-rule="evenodd" d="M61 0h3l1 22 4 4v10l-2 2q3 90 14 150h4v9h-3q10 52 26 82h3v10h-2q6 24 16 41H93q-6-41-30.500-41T32 330H0q10-17 16-41h-2v-10h3q16-30 26-82h-3v-9h4q11-60 14-150l-2-2V26l4-4zM55 188h15l-7.500-60zM50 197q-6 46-19 82h63q-13-36-19-82z"/><path d="M50 197l38 82M75 197l-38 82M56 160l16 28M69 160l-16 28" stroke="#7a5a3c" stroke-width="3"/>' },
    parlament: { sz: 268, m: 96, k: `<g fill="#efe0c0" stroke="#a68f66" stroke-width=".6"><path d="M0 96V66h268v30zM0 66V56h26v10zM242 66V56h26v10zM74 96V54h26v42zM168 96V54h26v42zM108 96V50h52v46z"/></g>
      <g fill="#8c3b34"><path d="M26 66l5-9h40l3 9zM194 66l3-9h40l5 9zM1 56l5-13h14l5 13zM243 56l5-13h14l5 13zM76 54l11-13 11 13zM170 54l11-13 11 13zM112 50q1-24 22-30 21 6 22 30z"/></g>
      <g fill="#d9c69e" stroke="#a68f66" stroke-width=".6"><path d="M104 96V44l4-20 4 20v52zM156 96V44l4-20 4 20v52zM131 21l3-21 3 21z"/></g>
      <g fill="#5e4e33">${ablakok(4, 70, 7, 72, 9)}${ablakok(4, 70, 7, 84, 9)}${ablakok(78, 98, 6, 62, 11)}${ablakok(78, 98, 6, 80, 12)}${ablakok(116, 152, 6, 58, 13)}${ablakok(116, 152, 6, 78, 14)}${ablakok(172, 192, 6, 62, 11)}${ablakok(172, 192, 6, 80, 12)}${ablakok(199, 264, 7, 72, 9)}${ablakok(199, 264, 7, 84, 9)}</g>` },
  };
  const tegla = (id, x, m, plusz = '') => { const r = RAJZ[id], sz = (m * r.sz) / r.m; return `<svg x="${x}" y="${290 - m}" width="${sz}" height="${m}" viewBox="0 0 ${r.sz} ${r.m}" ${plusz}>${r.k}</svg>`; };
  // A színpad mindig 360 x 300 egység, így minden telefonon ugyanazok az arányok.
  function szinpad(a, celM, plusz = '') {
    const r = RAJZ[a.ref], rsz = (a.mutat * r.sz) / r.m, c = RAJZ[a.cel], csz = (celM * c.sz) / c.m;
    const maxSz = (a.max * c.sz) / c.m, bal = (360 - rsz - maxSz - 10) / 2;
    return `<path d="M0 290h360v10H0z" fill="#d8c7a0"/>${tegla(a.ref, bal, a.mutat)}${plusz}${tegla(a.cel, bal + rsz + 10 + (maxSz - csz) / 2, celM)}`;
  }
  const rajzol = (s, a, arany) => { s.innerHTML = szinpad(a, arany * a.mutat); };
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
      el.append(h('p', { class: 'magyar' }, `${nagy(a.refNev)}: ${a.refSzoveg} magas. `, h('b', {}, `Mekkora mellette a ${a.celNev}?`)), s,
        h('div', { class: 'huzo' }, h('button', { class: 'gombocska', 'aria-label': 'Kisebb', onclick: () => ir(m * 0.98) }, '−'), cs, h('button', { class: 'gombocska', 'aria-label': 'Nagyobb', onclick: () => ir(m * 1.02) }, '+')));
      lab.append(h('button', { class: 'cukor', onclick: () => ctx.kesz({ arany: m / a.mutat }) }, 'Ekkora'));
      ir(m, false);
    },
    eredmeny(el, ctx) {
      const s = ujSzinpad(); s.style.cssText = 'border-radius:14px;flex:none;height:auto;aspect-ratio:6/5'; rajzol(s, ctx.adat, ctx.megoldas.arany);
      el.append(h('p', {}, h('b', {}, `${nagy(ctx.adat.celNev)}: ${ctx.megoldas.szoveg} magas.`), h('br'), ctx.eredmeny ? this.reszlet(ctx.eredmeny, true) : 'Ebben a körben nem tippeltél.'), s);
    },
    vetit(el, ctx) {
      const s = ujSzinpad(); rajzol(s, ctx.adat, ctx.adat.kezd / ctx.adat.mutat);
      el.append(h('p', { class: 'magyar' }, `${nagy(ctx.adat.refNev)}: ${ctx.adat.refSzoveg} magas. `, h('b', {}, `Mekkora mellette a ${ctx.adat.celNev}?`)), s);
    },
    vetitEredmeny(el, ctx) { const s = ujSzinpad(); rajzol(s, ctx.adat, ctx.megoldas.arany); el.append(s); },
    cim: (m, a) => `${nagy(a.celNev)}: ${m.szoveg} magas`,
    reszlet: (e, te) => e.szazalek === 0 ? 'pontosan jó' : `${Math.abs(e.szazalek)}%-kal ${e.szazalek > 0 ? 'nagyobb' : 'kisebb'}${te ? ' lett a tiéd a valódinál.' : ''}`,
  };
})();
