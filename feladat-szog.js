(() => {
  const pont = (fok, r) => { const t = fok * Math.PI / 180; return `${180 + r * Math.cos(t)} ${180 - r * Math.sin(t)}`; };
  const kep = (a, st = '') => svg(`<path d="M180 180L${pont(a.fordul, 60)}A60 60 0 ${a.fok > 180 ? 1 : 0} 0 ${pont(a.fordul + a.fok, 60)}z" fill="#f0b429"/><path d="M${pont(a.fordul, 160)}L180 180L${pont(a.fordul + a.fok, 160)}" fill="none" stroke="#17261f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
    { viewBox: '0 0 360 360', class: 'szinpad', preserveAspectRatio: 'xMidYMid meet', style: st });
  FELADAT.szog = {
    jatek(el, lab, ctx) { lab.hidden = true; const k = kep(ctx.adat); k.style.flex = '1 1 160px'; el.append(k); szamTipp(el, '', 'fok', 360, (n) => ctx.kesz({ fok: n }, true)); },
    eredmeny(el, ctx) { el.append(h('p', {}, h('b', {}, `${ctx.megoldas.fok} fok volt.`), ' ', ctx.eredmeny ? `Te ennyit tippeltél: ${ctx.eredmeny.fok}.` : 'Ebben a körben nem tippeltél.'), kep(ctx.adat, 'border-radius:14px;flex:none;height:auto;aspect-ratio:1')); },
    vetit(el, ctx) { el.append(kep(ctx.adat)); },
    vetitEredmeny(el, ctx) { el.append(kep(ctx.adat)); },
    cim: (m) => `${m.fok} fok volt`,
    reszlet: (e) => `tipp: ${e.fok} fok`,
  };
})();
