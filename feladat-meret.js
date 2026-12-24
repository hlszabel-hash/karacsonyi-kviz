(() => {
  // Saját rajzok. sz = szélesség, m = magasság; a kettő aránya a valódi tárgyé.
  const ablakok = (x0, x1, l, y, m) => { let s = ''; for (let x = x0; x < x1; x += l) s += `<path d="M${x} ${y + m}v-${m - 2}q1.500-3 3 0v${m - 2}z"/>`; return s; };
  const RAJZ = {
    tenisz: { sz: 100, m: 100, k: '<circle cx="50" cy="50" r="50" fill="#c9dc3c"/><path d="M14 16q32 34 0 68M86 16q-32 34 0 68" fill="none" stroke="#fff" stroke-width="5"/>' },
    kosar: { sz: 100, m: 100, k: '<circle cx="50" cy="50" r="50" fill="#e0752d"/><path d="M0 50h100M50 0v100M15 14q34 36 0 72M85 14q-34 36 0 72" fill="none" stroke="#3a1d0c" stroke-width="2.500"/>' },
    doboz: { sz: 66, m: 168, k: '<path d="M7 0h52l7 13v142l-6 13H6l-6-13V13z" fill="#c9243f"/><path d="M7 0h52l3 6H4zM3 162h60l-3 6H6z" fill="#cdd3d6"/><path d="M0 60l66-22v62L0 122z" fill="#fff4df"/><path d="M9 14h6v140H9z" fill="#fff" opacity=".25"/>' },
    rubik: { sz: 57, m: 57, k: '<rect width="57" height="57" rx="4" fill="#17261f"/>' + ['#e0405a', '#f0b429', '#fff', '#3b7ddd', '#e0405a', '#2f9e6b', '#f07f3c', '#fff', '#f0b429'].map((c, i) => `<rect x="${2.5 + (i % 3) * 18}" y="${2.5 + Math.floor(i / 3) * 18}" width="16" height="16" rx="3" fill="${c}"/>`).join('') },
    pingpong: { sz: 100, m: 100, k: '<circle cx="50" cy="50" r="50" fill="#ff9a3d"/><path d="M12 34q38 22 76 0" fill="none" stroke="#d9741c" stroke-width="3"/><circle cx="34" cy="28" r="11" fill="#fff" opacity=".5"/>' },
    golf: { sz: 100, m: 100, k: '<circle cx="50" cy="50" r="50" fill="#fff"/>' + [30, 50, 70].flatMap((y, i) => [20, 38, 56, 74].map((x) => `<circle cx="${x + (i % 2) * 8}" cy="${y}" r="5" fill="#cfd5ec"/>`)).join('') + '<circle cx="50" cy="50" r="49" fill="none" stroke="#aab2d4" stroke-width="2"/>' },
    foci: { sz: 100, m: 100, k: '<circle cx="50" cy="50" r="49" fill="#fff" stroke="#17261f" stroke-width="2"/><path d="M50 32l17 12-6 20H39l-6-20zM50 1l12 8-12 9-12-9zM96 36l3 16-11 6-6-14zM4 36L1 52l11 6 6-14zM76 90l-15 7-1-14 12-8zM24 90l15 7 1-14-12-8z" fill="#17261f"/><path d="M50 32V18M67 44l15-1M61 64l11 11M39 64L28 75M33 44l-15-1" stroke="#17261f" stroke-width="2.500"/>' },
    tojas: { sz: 76, m: 100, k: '<path d="M38 0c21 0 38 36 38 62a38 38 0 01-76 0C0 36 17 0 38 0z" fill="#e9b98d"/><ellipse cx="25" cy="38" rx="8" ry="15" fill="#fff" opacity=".4" transform="rotate(18 25 38)"/>' },
    bor: { sz: 75, m: 300, k: '<path d="M26 0h23v84q0 18 16 32 10 9 10 26v146q0 12-12 12H12q-12 0-12-12V142q0-17 10-26 16-14 16-32z" fill="#1f5b3d"/><path d="M25 0h25v46H25z" fill="#a3202f"/><path d="M0 170h75v84H0z" fill="#fff4df"/><path d="M14 196h47M14 212h47M22 228h31" stroke="#a3202f" stroke-width="5"/>' },
    kartya: { sz: 85.6, m: 54, k: '<rect width="85.6" height="54" rx="4" fill="#4d6dff"/><rect x="8" y="16" width="13" height="10" rx="2" fill="#ffcd4a"/><path d="M8 36h48M8 44h28" stroke="#fff" stroke-width="3"/><circle cx="66" cy="42" r="6" fill="#ff5c72"/><circle cx="74" cy="42" r="6" fill="#ffcd4a" opacity=".9"/>' },
    ember: { sz: 36, m: 100, k: '<circle cx="18" cy="8" r="8" fill="#f0c39a"/><path d="M10 8Q9 0 18 0t8 8q-8-6-16 0z" fill="#4a3326"/><path d="M8 18h20q7 0 7 7l1 26h-6l-2-22v24H8V29L6 51H0l1-26q0-7 7-7z" fill="#4d6dff"/><path d="M8 52h20l-1 45h-7l-2-34-2 34H9z" fill="#24305e"/><path d="M6 96h11v4H6zM19 96h11v4H19z" fill="#17261f"/>' },
    ajto: { sz: 43, m: 100, k: '<path d="M0 0h43v100H0z" fill="#8a5a34"/><path d="M4 4h35v96H4z" fill="#b5794a"/><path d="M9 10h25v34H9zM9 52h25v38H9z" fill="#9c6438"/><circle cx="35" cy="50" r="2" fill="#ffcd4a"/>' },
    zsiraf: { sz: 62, m: 100, k: '<g fill="#eeb04a"><path d="M44 8l14 5 4 5-3 3-13-2-6 34q4 3 4 10v37h-5l-2-25H16l-2 25H9l-1-32Q4 58 10 52l24-2z"/><path d="M45 9l-3-9h3l4 9z"/></g><path d="M9 56Q2 62 4 76" stroke="#a86a22" stroke-width="2" fill="none"/><g fill="#a86a22"><circle cx="17" cy="57" r="3"/><circle cx="26" cy="60" r="3.500"/><circle cx="35" cy="56" r="3"/><circle cx="39" cy="42" r="2.500"/><circle cx="41" cy="31" r="2.300"/><circle cx="43" cy="21" r="2"/><path d="M9 96h5v4H9zM37 96h7v4h-7z"/></g><circle cx="51" cy="13" r="1.300" fill="#17261f"/>' },
    elefant: { sz: 150, m: 100, k: '<path d="M22 26Q40 0 82 4q22 0 34 12 24-4 28 20 4 26 0 50-4 10-9 4 3-30-7-42-8 10-18 8l-4 44H88l-2-28H54l-2 28H34l-4-34Q14 50 22 26z" fill="#8d95a8"/><path d="M88 14q22-10 30 12 2 26-14 32-22-10-16-44z" fill="#737b90"/><circle cx="126" cy="30" r="2.600" fill="#17261f"/><path d="M118 50q10 10 20 6" stroke="#fff" stroke-width="5" fill="none"/><path d="M22 30Q8 40 10 62" stroke="#737b90" stroke-width="3" fill="none"/>' },
    busz: { sz: 240, m: 100, k: '<path d="M8 0h222q10 0 10 10v78H0V8q0-8 8-8z" fill="#d3202f"/><g fill="#cfe6fb"><path d="M10 10h220v24H10zM10 50h44v24H10zM86 50h144v24H86z"/></g><path d="M60 48h20v40H60z" fill="#8f1420"/><path d="M52 10v24M94 10v24M136 10v24M178 10v24M134 50v24M182 50v24" stroke="#d3202f" stroke-width="5"/><g fill="#17261f"><circle cx="40" cy="86" r="14"/><circle cx="196" cy="86" r="14"/></g><circle cx="40" cy="86" r="6" fill="#aab2d4"/><circle cx="196" cy="86" r="6" fill="#aab2d4"/>' },
    kheopsz: { sz: 230, m: 139, k: '<path d="M115 0l115 139H0z" fill="#e3bd74"/><path d="M115 0l115 139h-80z" fill="#c2974c"/><path d="M96 23h34M77 46h61M58 69h84M39 92h105M20 115h127" stroke="#b58a45" stroke-width="2"/>' },
    burdzs: { sz: 100, m: 500, k: '<path d="M49 0h2l3 90 5 4v70l8 6v70l9 8v80l10 8v84l14 8v72H0v-72l14-8v-84l10-8v-80l9-8v-70l8-6V94l5-4z" fill="#9fb6d6"/><path d="M50 20v480M34 250v250M66 250v250M20 350v150M80 350v150" stroke="#6b86ad" stroke-width="3"/>' },
    pisa: { sz: 72, m: 200, k: '<g transform="rotate(5 36 200)"><path d="M12 20h46v180H12z" fill="#f3ead6"/><path d="M18 2h34v20H18z" fill="#f3ead6"/><g stroke="#b7a57f" stroke-width="3"><path d="M9 22h52M9 48h52M9 72h52M9 96h52M9 120h52M9 144h52M9 168h52"/><path d="M18 24v142M27 24v142M36 24v142M45 24v142M53 24v142" stroke-width="2"/></g></g>' },
    szabadsag: { sz: 68, m: 200, k: '<path d="M6 200v-26h8v-14h6l4-54h22l4 54h5v14h8v26z" fill="#cdb88f"/><path d="M24 106q-2-38 4-50-3-6 1-12l-9-28h5l12 26q8 2 7 12 8 16 4 52z" fill="#6fb8a0"/><path d="M18 16h8l-1-6h-6z" fill="#ffcd4a"/><path d="M22 0q6 6 0 11-6-5 0-11z" fill="#ff8a45"/><path d="M28 46l-3-8 6 5 2-8 3 8 5-6-1 9z" fill="#6fb8a0"/><path d="M42 62l9 4-4 16-7-3z" fill="#5a9f89"/>' },
    fold: { sz: 100, m: 100, k: '<circle cx="50" cy="50" r="50" fill="#2f7fe0"/><path d="M20 22q18-14 30-8 4 10-8 14 6 10-6 14-4 12-14 4-10-8-2-24zM52 48q16-8 24 4 2 18-10 30-12-2-10-16-8-6-4-18zM66 12q18 6 26 24-10 4-18-4-10-6-8-20z" fill="#3ecf8e"/>' },
    hold: { sz: 100, m: 100, k: '<circle cx="50" cy="50" r="50" fill="#c3c7d6"/><g fill="#a2a8bd"><circle cx="34" cy="32" r="13"/><circle cx="66" cy="56" r="17"/><circle cx="32" cy="70" r="9"/><circle cx="68" cy="22" r="7"/></g>' },
    mars: { sz: 100, m: 100, k: '<circle cx="50" cy="50" r="50" fill="#d9643a"/><path d="M4 42q30 12 56 0t38 6M10 68q34-10 60 4t22-4" fill="none" stroke="#a8431f" stroke-width="6"/><ellipse cx="50" cy="5" rx="16" ry="4" fill="#fff"/>' },
    neptun: { sz: 100, m: 100, k: '<circle cx="50" cy="50" r="50" fill="#3d5cf0"/><path d="M3 36q46 14 94 0M1 56q50 14 98 0" fill="none" stroke="#7f97ff" stroke-width="6"/><ellipse cx="62" cy="68" rx="13" ry="6" fill="#22338f"/>' },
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
    return `<path d="M0 290h360v10H0z" fill="#c5cbee"/>${tegla(a.ref, bal, a.mutat)}${plusz}${tegla(a.cel, bal + rsz + 10 + (maxSz - csz) / 2, celM)}`;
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
      el.append(h('p', { class: 'magyar' }, `${nagy(a.refNev)}: ${a.refSzoveg} ${a.mi}. `, h('b', {}, `Mekkora mellette a ${a.celNev}?`)), s,
        h('div', { class: 'huzo' }, h('button', { class: 'gombocska', 'aria-label': 'Kisebb', onclick: () => ir(m * 0.98) }, '−'), cs, h('button', { class: 'gombocska', 'aria-label': 'Nagyobb', onclick: () => ir(m * 1.02) }, '+')));
      lab.append(h('button', { class: 'fo', onclick: () => ctx.kesz({ arany: m / a.mutat }) }, 'Ekkora'));
      ir(m, false);
    },
    eredmeny(el, ctx) {
      const s = ujSzinpad(); s.style.cssText = 'border-radius:26px;flex:none;height:auto;aspect-ratio:6/5'; rajzol(s, ctx.adat, ctx.megoldas.arany);
      el.append(h('p', {}, h('b', {}, `${nagy(ctx.adat.celNev)}: ${ctx.megoldas.szoveg} ${ctx.adat.mi}.`), h('br'), ctx.eredmeny ? this.reszlet(ctx.eredmeny, true) : 'Ebben a körben nem tippeltél.'), s);
    },
    vetit(el, ctx) {
      const s = ujSzinpad(); rajzol(s, ctx.adat, ctx.adat.kezd / ctx.adat.mutat);
      el.append(h('p', { class: 'magyar' }, `${nagy(ctx.adat.refNev)}: ${ctx.adat.refSzoveg} ${ctx.adat.mi}. `, h('b', {}, `Mekkora mellette a ${ctx.adat.celNev}?`)), s);
    },
    vetitEredmeny(el, ctx) { const s = ujSzinpad(); rajzol(s, ctx.adat, ctx.megoldas.arany); el.append(s); },
    cim: (m, a) => `${nagy(a.celNev)}: ${m.szoveg} ${a.mi}`,
    reszlet: (e, te) => e.szazalek === 0 ? 'pontosan jó' : `${Math.abs(e.szazalek)}%-kal ${e.szazalek > 0 ? 'nagyobb' : 'kisebb'}${te ? ' lett a tiéd a valódinál.' : ''}`,
  };
})();
