(() => {
  const vonal = (p, szin, w = 7) => `<polyline points="${p.map((q) => q.join(',')).join(' ')}" fill="none" stroke="${szin}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // a teljes rajz beleférjen a képbe
  const keret = (p) => { const x = p.map((q) => q[0]), y = p.map((q) => q[1]), a = Math.min(...x), b = Math.min(...y); return `${a - 14} ${b - 14} ${Math.max(...x) - a + 28} ${Math.max(...y) - b + 28}`; };
  const szaz = (e) => `${e.kerek.toLocaleString('hu-HU')}%-ban kerek`;
  const lap = (kod, stilus) => svg(kod, { viewBox: '0 0 360 360', class: 'szinpad', style: stilus });
  FELADAT.kor = {
    jatek(el, lab, ctx) {
      const s = lap('', ''); let p = [], rajzol = false, jo = false;
      const gomb = h('button', { class: 'cukor', disabled: true, onclick: () => { const l = Math.max(1, Math.ceil(p.length / 150)); ctx.kesz({ p: p.filter((_, i) => i % l === 0 || i === p.length - 1).map((q) => q.map(Math.round)) }); } }, 'Beküldöm');
      const hol = (e) => { const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); return [q.x, q.y]; };
      const ir = () => { s.innerHTML = vonal(p, SZINEK[ctx.szin]); gomb.disabled = !jo || rajzol; };
      s.addEventListener('pointerdown', (e) => { if (!e.isPrimary) return; s.setPointerCapture(e.pointerId); p = [hol(e)]; rajzol = true; jo = false; ir(); });
      s.addEventListener('pointermove', (e) => { if (!rajzol || !e.isPrimary) return; for (const x of e.getCoalescedEvents?.() ?? [e]) { const q = hol(x), u = p.at(-1); if (Math.hypot(q[0] - u[0], q[1] - u[1]) > 2) p.push(q); } ir(); });
      for (const n of ['pointerup', 'pointercancel']) s.addEventListener(n, () => { rajzol = false; jo = p.length >= 12; ir(); });
      el.append(h('p', { class: 'magyar' }, h('b', {}, ctx.adat.szoveg), ' Ha nem tetszik, rajzold újra.'), s); lab.append(gomb);
    },
    eredmeny(el, ctx) {
      el.append(h('p', {}, ctx.eredmeny ? ['A köröd ', h('b', {}, szaz(ctx.eredmeny)), '.'] : 'Ebben a körben nem küldtél be rajzot.'));
      if (ctx.ertek) el.append(svg(vonal(ctx.ertek.p, SZINEK[ctx.szin]), { viewBox: keret(ctx.ertek.p), class: 'szinpad', style: 'border-radius:14px;flex:none;height:auto;aspect-ratio:1' }));
    },
    vetit(el, ctx) { el.append(h('div', { class: 'vkozep' }, h('h2', {}, ctx.adat.szoveg), h('p', {}, 'Egyetlen vonallal, a telefonodon.'))); },
    vetitEredmeny(el, ctx) {
      el.append(h('div', { class: 'vracs' }, ctx.tippek.filter((t) => t.ertek).map((t) => h('div', {}, svg(vonal(t.ertek.p, SZINEK[t.szin], 9), { viewBox: keret(t.ertek.p), style: 'width:100%;height:20vh;display:block' }), h('h3', {}, t.nev)))));
    },
    cim: () => 'Ilyen köröket rajzoltatok',
    reszlet: szaz,
  };
})();
