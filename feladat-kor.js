(() => {
  const vonal = (p, szin, w = 7) => `<polyline points="${p.map((q) => q.join(',')).join(' ')}" fill="none" stroke="${szin}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // a teljes rajz beleférjen a képbe
  const keret = (p) => { const x = p.map((q) => q[0]), y = p.map((q) => q[1]), a = Math.min(...x), b = Math.min(...y); return `${a - 14} ${b - 14} ${Math.max(...x) - a + 28} ${Math.max(...y) - b + 28}`; };
  const szaz = (e) => `${e.kerek.toLocaleString('hu-HU')}%-ban szabályos`;
  const alakJel = (s, m) => { const xs = s.map((p) => p[0]), ys = s.map((p) => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), sz = Math.max(...xs) - x0, mg = Math.max(...ys) - y0, k = 40 / Math.max(sz, mg);
    return svg(`<polygon points="${s.map((p) => [24 + (p[0] - x0 - sz / 2) * k, 24 + (p[1] - y0 - mg / 2) * k].join(',')).join(' ')}" fill="#ffcd4a" fill-opacity=".25" stroke="#ffcd4a" stroke-width="3.500" stroke-linejoin="round"/>`, { viewBox: '0 0 48 48', width: m, height: m, class: 'ikon', style: 'display:inline-block;vertical-align:middle;margin-right:10px' }); };
  const idealis = (m) => m ? `<polygon points="${m.map((q) => q.join(',')).join(' ')}" fill="#4d6dff" fill-opacity=".12" stroke="#4d6dff" stroke-width="3" stroke-dasharray="7 7" stroke-linejoin="round"/>` : '';
  const lap = (kod, stilus) => svg(kod, { viewBox: '0 0 360 360', class: 'szinpad', style: stilus });
  FELADAT.kor = {
    // Több vonalból is összeállhat: a végeket a legközelebbi véghez fűzi.
    egybe(l) {
      const m = l.filter((x) => x.length > 1).map((x) => [...x]), tav = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]); let ki = m.shift() ?? [];
      while (m.length) { let jo = null; m.forEach((x, i) => { for (const f of [false, true]) { const d = tav(ki.at(-1), f ? x.at(-1) : x[0]); if (!jo || d < jo.d) jo = { d, i, f }; } }); const [x] = m.splice(jo.i, 1); ki = [...ki, ...(jo.f ? x.reverse() : x)]; }
      const o = Math.max(1, Math.ceil(ki.length / 180)); return ki.filter((_, i) => i % o === 0 || i === ki.length - 1).map((q) => q.map(Math.round));
    },
    jatek(el, lab, ctx) {
      const s = lap('', ''), jo = (v) => v.reduce((n, l) => n + l.length, 0) >= 12;
      const t = rajztabla(s, (v, rajzol, kesz) => { s.innerHTML = v.map((p) => vonal(p, SZINEK[ctx.szin])).join(''); gomb.disabled = !jo(v) || rajzol; if (kesz && jo(v)) ctx.piszkozat({ p: this.egybe(v) }); });
      const gomb = h('button', { class: 'fo', onclick: () => ctx.kesz({ p: this.egybe(t.v) }) }, 'Beküldöm');
      ctx.lejaratkor(() => jo(t.v) ? { p: this.egybe(t.v) } : null);
      el.append(h('p', { class: 'magyar' }, alakJel(ctx.adat.pontok, 34), h('b', {}, ctx.adat.szoveg)), s); lab.append(t.vissza, gomb, t.torol); t.frissit();
    },
    eredmeny(el, ctx) {
      el.append(h('p', {}, ctx.eredmeny ? ['A rajzod ', h('b', {}, szaz(ctx.eredmeny)), '.'] : 'Ebben a körben nem küldtél be rajzot.'));
      if (ctx.ertek) el.append(svg(idealis(ctx.ertek.minta) + vonal(ctx.ertek.p, SZINEK[ctx.szin]), { viewBox: keret([...ctx.ertek.p, ...(ctx.ertek.minta ?? [])]), class: 'szinpad', style: 'border-radius:26px;flex:none;height:auto;aspect-ratio:1' }));
    },
    vetit(el, ctx) { el.append(h('div', { class: 'vkozep' }, alakJel(ctx.adat.pontok, 150), h('h2', { style: 'font-size:clamp(44px,5.400vw,86px)' }, ctx.adat.szoveg), h('p', {}, 'Egyetlen vonallal, a telefonodon.'))); },
    vetitEredmeny(el, ctx) {
      el.append(h('div', { class: 'vracs' }, ctx.tippek.filter((t) => t.ertek).map((t) => h('div', {}, svg(idealis(t.ertek.minta) + vonal(t.ertek.p, SZINEK[t.szin], 9), { viewBox: keret([...t.ertek.p, ...(t.ertek.minta ?? [])]), style: 'width:100%;height:20vh;display:block' }), h('h3', {}, t.nev)))));
    },
    cim: () => 'Ilyeneket rajzoltatok',
    reszlet: szaz,
  };
})();
