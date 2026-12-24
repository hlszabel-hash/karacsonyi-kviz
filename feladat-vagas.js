(() => {
  const SZIN = { sziv: '#ff5c72', korte: '#b9d443', hal: '#5c86ff', felho: '#ffffff', hold: '#ffcd4a', gomba: '#ff7a5c', balna: '#4aa3d8', cipo: '#a35cff', level: '#e8843c', banan: '#ffd93b', liba: '#f4f1ea', szarvas: '#b07a48', csizma: '#c9243f' };
  const pont = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#17261f"/>`;
  const DISZ = {
    korte: '<path d="M206 34q-4-20 10-30" stroke="#6b4423" stroke-width="8" fill="none"/>', hal: pont(74, 160) + '<path d="M112 100q26 60 0 130" fill="none" stroke="#fff" stroke-width="5"/>', balna: pont(80, 164) + '<path d="M30 200q90 40 190 0v80H30z" fill="#fff" opacity=".5"/>',
    gomba: '<circle cx="110" cy="110" r="17" fill="#fff"/><circle cx="180" cy="80" r="21" fill="#fff"/><circle cx="248" cy="124" r="17" fill="#fff"/><path d="M110 172h110v140H110z" fill="#fff4df"/>', hold: pont(118, 130) + '<path d="M104 200q22 26 46 14" fill="none" stroke="#17261f" stroke-width="5" stroke-linecap="round"/>',
    cipo: '<path d="M30 236h310v40H30z" fill="#fff"/><path d="M150 134l24-18M176 152l22-20M202 166l20-20" stroke="#fff" stroke-width="7"/>', level: '<path d="M52 276Q150 180 296 44M130 204l-20-70M130 204l70 12M186 152l-10-60M186 152l66-2" fill="none" stroke="#8a4416" stroke-width="5"/>',
    banan: '<path d="M60 240q150 20 212-190" fill="none" stroke="#c79a12" stroke-width="5"/>',
    liba: '<path d="M61 64L18 82l44 12q8-14-1-30z" fill="#f07f3c"/><circle cx="84" cy="70" r="6" fill="#17261f"/><path d="M150 190q40 34 92 0M160 212q32 20 62 2" fill="none" stroke="#c9c2b2" stroke-width="5" stroke-linecap="round"/>',
    szarvas: '<circle cx="128" cy="196" r="8" fill="#17261f"/><circle cx="182" cy="196" r="8" fill="#17261f"/><ellipse cx="155" cy="262" rx="27" ry="22" fill="#e0405a"/><path d="M130 292q25 14 50 0" fill="none" stroke="#17261f" stroke-width="4" stroke-linecap="round"/>',
    csizma: '<path d="M86 30q60-20 126-14l3 30-10 12q-56-4-108 14L85 58z" fill="#fff4df"/><path d="M92 176q50 14 98-8" fill="none" stroke="#17261f" stroke-width="14"/><circle cx="312" cy="150" r="15" fill="#f0b429"/>',
  };
  const kor = (a) => 'M' + a.pontok.map((p) => p.join(' ')).join('L') + 'z';
  const ut = (p) => 'M' + p.map((q) => q.map((x) => Math.round(x * 10) / 10).join(' ')).join('L');
  function rajz(a, vonalak, animal) {
    const szin = SZIN[a.nev] || '#ff8a45';
    return `<defs><clipPath id="k"><path d="${kor(a)}"/></clipPath><linearGradient id="vf" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".4"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0a0f32" stop-opacity=".35"/></linearGradient></defs><path d="${kor(a)}" transform="translate(5 9)" fill="#0a0f32" opacity=".28"/><path d="${kor(a)}" fill="${szin}" stroke="#17261f" stroke-width="3" stroke-linejoin="round"/><g clip-path="url(#k)">${DISZ[a.nev] || ''}<path d="M0 0h360v330H0z" fill="url(#vf)"/></g>` +
      vonalak.map((x, i) => `<g fill="none" stroke-linecap="round" stroke-linejoin="round"${animal ? ` class="huzodik" style="--i:${i}"` : ''}><path pathLength="1" d="${ut(x.p)}" stroke="#10132f" stroke-width="8"/><path pathLength="1" d="${ut(x.p)}" stroke="${x.szin}" stroke-width="4.500"/></g>`).join('');
  }
  // Egy jó megoldás: a legrövidebb egyenes, ami pontosan két egyforma darabra vág.
  const JO = new Map();
  function joVagas(a) {
    if (JO.has(a.nev)) return JO.get(a.nev);
    const p = a.pontok, bent = []; let jo = null;
    for (let y = 2; y < 330; y += 4) for (let x = 2; x < 360; x += 4) { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; if (c) bent.push([x, y]); }
    for (let f = 0; f < 180; f += 5) {
      const nx = Math.cos(f * Math.PI / 180), ny = Math.sin(f * Math.PI / 180), v = bent.map((q) => q[0] * nx + q[1] * ny).sort((x, y) => x - y), d = (v[(v.length - 1) >> 1] + v[v.length >> 1]) / 2 + 0.013, m = [];
      p.forEach((q, i) => { const w = p[(i + 1) % p.length], e = q[0] * nx + q[1] * ny - d, g = w[0] * nx + w[1] * ny - d; if (e * g < 0) { const t = e / (e - g); m.push([q[0] + (w[0] - q[0]) * t, q[1] + (w[1] - q[1]) * t]); } });
      if (m.length !== 2) continue; const h_ = Math.hypot(m[0][0] - m[1][0], m[0][1] - m[1][1]); if (!jo || h_ < jo.h_) jo = { h_, m };
    }
    if (jo) { const [q, w] = jo.m, ux = (w[0] - q[0]) / jo.h_ * 16, uy = (w[1] - q[1]) / jo.h_ * 16; jo = [[q[0] - ux, q[1] - uy], [w[0] + ux, w[1] + uy]]; }
    JO.set(a.nev, jo); return jo;
  }
  const joVonal = (a) => { const j = joVagas(a); return j ? `<g fill="none" stroke-linecap="round" class="jomeret"><path d="${ut(j)}" stroke="#10132f" stroke-width="7"/><path d="${ut(j)}" stroke="#ffcd4a" stroke-width="3.400" stroke-dasharray="9 8"/></g>` : ''; };
  const jelkulcs = () => h('p', { class: 'jelkulcs feher' }, h('i'), 'A szaggatott vonal egy tökéletes vágás.');
  const lap = () => svg('', { viewBox: '0 0 350 320', class: 'szinpad', style: 'background:#dfe4fb' });
  const szaz = (x) => x.toLocaleString('hu-HU', { maximumFractionDigits: 1 }) + '%';
  const arany = (e) => `${szaz(e.resz)} és ${szaz(100 - e.resz)}`;
  const vonal = (t) => (t.ertek.v ?? [t.ertek.p]).map((p) => ({ p, szin: SZINEK[t.szin] }));
  FELADAT.vagas = {
    jatek(el, lab, ctx) {
      const s = lap(), t = rajztabla(s, (v, rajzol, kesz) => { s.innerHTML = rajz(ctx.adat, v.filter((l) => l.length > 1).map((p) => ({ p, szin: SZINEK[ctx.szin] }))); gomb.disabled = !v.length || rajzol; if (kesz && v.length) ctx.piszkozat({ v: t.ritkit(400) }); }, ctx.ertek?.v ?? []);
      const gomb = h('button', { class: 'fo', onclick: () => ctx.kesz({ v: t.ritkit(400) }) }, 'Elvágom');
      ctx.lejaratkor(() => t.v.length ? { v: t.ritkit(400) } : null);
      el.append(h('p', { class: 'magyar' }, 'Rajzolj vonalat a szélétől a széléig, és ', h('b', {}, `vágd két egyforma darabra ${ctx.adat.cel}!`)), s); lab.append(t.vissza, gomb, t.torol); t.frissit();
    },
    eredmeny(el, ctx) {
      const s = lap(); s.style.cssText += ';border-radius:26px;flex:none;height:auto;aspect-ratio:35/32';
      s.innerHTML = rajz(ctx.adat, ctx.ertek ? vonal(ctx) : [], true) + joVonal(ctx.adat);
      el.append(h('p', {}, ctx.eredmeny ? ['Így vágtad ketté: ', h('b', {}, arany(ctx.eredmeny))] : 'Ebben a körben nem vágtad ketté.'), s, jelkulcs());
    },
    vetit(el, ctx) { const s = lap(); s.innerHTML = rajz(ctx.adat, []); el.append(s); },
    vetitEredmeny(el, ctx) { const s = lap(); s.innerHTML = rajz(ctx.adat, ctx.tippek.filter((t) => t.ertek).flatMap(vonal), true) + joVonal(ctx.adat); el.append(s); },
    cim: () => 'Így vágtátok ketté',
    reszlet: arany,
  };
})();
