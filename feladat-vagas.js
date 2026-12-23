(() => {
  const SZIN = { liba: '#f4f1ea', szarvas: '#b07a48', csizma: '#c9243f' };
  const DISZ = {
    liba: '<path d="M61 64L18 82l44 12q8-14-1-30z" fill="#f07f3c"/><circle cx="84" cy="70" r="6" fill="#17261f"/><path d="M150 190q40 34 92 0M160 212q32 20 62 2" fill="none" stroke="#c9c2b2" stroke-width="5" stroke-linecap="round"/>',
    szarvas: '<circle cx="128" cy="196" r="8" fill="#17261f"/><circle cx="182" cy="196" r="8" fill="#17261f"/><ellipse cx="155" cy="262" rx="27" ry="22" fill="#e0405a"/><path d="M130 292q25 14 50 0" fill="none" stroke="#17261f" stroke-width="4" stroke-linecap="round"/>',
    csizma: '<path d="M86 30q60-20 126-14l3 30-10 12q-56-4-108 14L85 58z" fill="#fff4df"/><path d="M92 176q50 14 98-8" fill="none" stroke="#17261f" stroke-width="14"/><circle cx="312" cy="150" r="15" fill="#f0b429"/>',
  };
  const kor = (a) => 'M' + a.pontok.map((p) => p.join(' ')).join('L') + 'z';
  function rajz(a, vonalak) {
    const v = (x) => { const d = Math.hypot(x.b[0] - x.a[0], x.b[1] - x.a[1]) || 1, u = [(x.b[0] - x.a[0]) / d * 900, (x.b[1] - x.a[1]) / d * 900];
      return `x1="${x.a[0] - u[0]}" y1="${x.a[1] - u[1]}" x2="${x.a[0] + u[0]}" y2="${x.a[1] + u[1]}"`; };
    return `<defs><clipPath id="k"><path d="${kor(a)}"/></clipPath></defs><path d="${kor(a)}" fill="${SZIN[a.nev]}" stroke="#17261f" stroke-width="3" stroke-linejoin="round"/><g clip-path="url(#k)">${DISZ[a.nev]}</g>` +
      vonalak.map((x) => `<line ${v(x)} stroke="#17261f" stroke-width="7"/><line ${v(x)} stroke="${x.szin}" stroke-width="4"/>`).join('');
  }
  const lap = () => svg('', { viewBox: '0 0 350 320', class: 'szinpad', style: 'background:#b9d3c5' });
  const szaz = (x) => x.toLocaleString('hu-HU', { maximumFractionDigits: 1 }) + '%';
  const arany = (e) => `${szaz(e.resz)} és ${szaz(100 - e.resz)}`;
  const vonal = (t) => ({ a: t.ertek.a, b: t.ertek.b, szin: SZINEK[t.szin] });
  FELADAT.vagas = {
    jatek(el, lab, ctx) {
      const s = lap(); let tipp = ctx.ertek, kezd = null;
      const gomb = h('button', { class: 'cukor', onclick: () => ctx.kesz(tipp) }, 'Elvágom');
      const ir = () => { s.innerHTML = rajz(ctx.adat, tipp ? [{ ...tipp, szin: SZINEK[ctx.szin] }] : []); gomb.disabled = !tipp; };
      const hol = (e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); return [p.x, p.y]; };
      s.addEventListener('pointerdown', (e) => { if (!e.isPrimary) return; s.setPointerCapture(e.pointerId); kezd = hol(e); });
      s.addEventListener('pointermove', (e) => { if (!kezd || !e.isPrimary) return; const b = hol(e); if (Math.hypot(b[0] - kezd[0], b[1] - kezd[1]) > 12) { tipp = { a: kezd, b }; ir(); ctx.piszkozat(tipp); } });
      for (const n of ['pointerup', 'pointercancel']) s.addEventListener(n, () => { kezd = null; });
      el.append(h('p', { class: 'magyar' }, 'Húzz egy vonalat, és ', h('b', {}, `vágd pont félbe ${ctx.adat.cel}!`)), s); lab.append(gomb); ir();
    },
    eredmeny(el, ctx) {
      const s = lap(); s.style.cssText += ';border-radius:14px;flex:none;height:auto;aspect-ratio:35/32';
      s.innerHTML = rajz(ctx.adat, ctx.ertek ? [vonal(ctx)] : []);
      el.append(h('p', {}, ctx.eredmeny ? ['Így vágtad ketté: ', h('b', {}, arany(ctx.eredmeny))] : 'Ebben a körben nem vágtál.'), s);
    },
    vetit(el, ctx) { const s = lap(); s.innerHTML = rajz(ctx.adat, []); el.append(s); },
    vetitEredmeny(el, ctx) { const s = lap(); s.innerHTML = rajz(ctx.adat, ctx.tippek.filter((t) => t.ertek).map(vonal)); el.append(s); },
    cim: () => 'Így vágtátok ketté',
    reszlet: arany,
  };
})();
