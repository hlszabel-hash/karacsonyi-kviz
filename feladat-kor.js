(() => {
  const vonal = (p, szin, w = 7) => `<polyline points="${p.map((q) => q.join(',')).join(' ')}" fill="none" stroke="${szin}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // a teljes rajz beleférjen a képbe
  const keret = (p) => { const x = p.map((q) => q[0]), y = p.map((q) => q[1]), a = Math.min(...x), b = Math.min(...y); return `${a - 14} ${b - 14} ${Math.max(...x) - a + 28} ${Math.max(...y) - b + 28}`; };
  const szaz = (e) => `${e.kerek.toLocaleString('hu-HU')}%-ban szabályos`;
  const sarkok = (n) => n === 2 ? [[4, 14], [44, 14], [44, 34], [4, 34]] : Array.from({ length: n || 40 }, (_, i) => { const t = i / (n || 40) * 2 * Math.PI - Math.PI / 2; return [24 + 20 * Math.cos(t), 24 + 20 * Math.sin(t)]; });
  const alakJel = (n, m) => svg(`<polygon points="${sarkok(n).map((q) => q.join(',')).join(' ')}" fill="#ffcd4a" fill-opacity=".25" stroke="#ffcd4a" stroke-width="3.500" stroke-linejoin="round"/>`, { viewBox: '0 0 48 48', width: m, height: m, class: 'ikon', style: 'display:inline-block;vertical-align:middle;margin-right:10px' });
  const idealis = (m) => m ? `<polygon points="${m.map((q) => q.join(',')).join(' ')}" fill="#4d6dff" fill-opacity=".12" stroke="#4d6dff" stroke-width="3" stroke-dasharray="7 7" stroke-linejoin="round"/>` : '';
  const lap = (kod, stilus) => svg(kod, { viewBox: '0 0 360 360', class: 'szinpad', style: stilus });
  FELADAT.kor = {
    jatek(el, lab, ctx) {
      const s = lap('', ''); let p = [], rajzol = false, jo = false;
      const gomb = h('button', { class: 'fo', disabled: true, onclick: () => { const l = Math.max(1, Math.ceil(p.length / 150)); ctx.kesz({ p: p.filter((_, i) => i % l === 0 || i === p.length - 1).map((q) => q.map(Math.round)) }); } }, 'Beküldöm');
      const hol = (e) => { const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); return [q.x, q.y]; };
      const ir = () => { s.innerHTML = vonal(p, SZINEK[ctx.szin]); gomb.disabled = !jo || rajzol; };
      s.addEventListener('pointerdown', (e) => { if (!e.isPrimary) return; s.setPointerCapture(e.pointerId); p = [hol(e)]; rajzol = true; jo = false; ir(); });
      s.addEventListener('pointermove', (e) => { if (!rajzol || !e.isPrimary) return; for (const x of e.getCoalescedEvents?.() ?? [e]) { const q = hol(x), u = p.at(-1); if (Math.hypot(q[0] - u[0], q[1] - u[1]) > 2) p.push(q); } ir(); });
      for (const n of ['pointerup', 'pointercancel']) s.addEventListener(n, () => { rajzol = false; jo = p.length >= 12; ir(); });
      el.append(h('p', { class: 'magyar' }, alakJel(ctx.adat.alak ?? 0, 34), h('b', {}, ctx.adat.szoveg), ' Ha nem tetszik, rajzold újra.'), s); lab.append(gomb);
    },
    eredmeny(el, ctx) {
      el.append(h('p', {}, ctx.eredmeny ? ['A rajzod ', h('b', {}, szaz(ctx.eredmeny)), '.'] : 'Ebben a körben nem küldtél be rajzot.'));
      if (ctx.ertek) el.append(svg(idealis(ctx.ertek.minta) + vonal(ctx.ertek.p, SZINEK[ctx.szin]), { viewBox: keret([...ctx.ertek.p, ...(ctx.ertek.minta ?? [])]), class: 'szinpad', style: 'border-radius:26px;flex:none;height:auto;aspect-ratio:1' }));
    },
    vetit(el, ctx) { el.append(h('div', { class: 'vkozep' }, alakJel(ctx.adat.alak ?? 0, 150), h('h2', { style: 'font-size:clamp(44px,5.400vw,86px)' }, ctx.adat.szoveg), h('p', {}, 'Egyetlen vonallal, a telefonodon.'))); },
    vetitEredmeny(el, ctx) {
      el.append(h('div', { class: 'vracs' }, ctx.tippek.filter((t) => t.ertek).map((t) => h('div', {}, svg(idealis(t.ertek.minta) + vonal(t.ertek.p, SZINEK[t.szin], 9), { viewBox: keret([...t.ertek.p, ...(t.ertek.minta ?? [])]), style: 'width:100%;height:20vh;display:block' }), h('h3', {}, t.nev)))));
    },
    cim: () => 'Ilyeneket rajzoltatok',
    reszlet: szaz,
  };
})();
