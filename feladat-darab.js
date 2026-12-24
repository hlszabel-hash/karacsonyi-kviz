(() => {
  const V = 'stroke="#10132f" stroke-width="1.800" stroke-linejoin="round"', FENY = '<ellipse cx="-6" cy="-7" rx="5" ry="3" fill="#fff" opacity=".7" transform="rotate(-30 -6 -7)"/>';
  // Körönként másféle apróság hullik.
  const FAJTA = [
    ['szaloncukrot', 'szaloncukor', (c) => `<path fill="${c}" ${V} d="M-13-9L-26-11l4 6-4 5 4 6-4 5 13-2q3 5 9 5H4q6 0 9-5l13 2-4-5 4-6-4-5 4-6-13 2q-3-5-9-5H-4q-6 0-9 5z"/><path d="M-5-13L-9 13M5-13L1 13" stroke="#fff" stroke-width="3" opacity=".55"/>` + FENY],
    ['csillagot', 'csillag', (c) => `<path fill="${c}" ${V} d="M0-21l6 13 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2z"/>` + FENY],
    ['szívet', 'szív', (c) => `<path fill="${c}" ${V} d="M0 18L-17 1q-6-13 5-16 8-1 12 7 4-8 12-7 11 3 5 16z"/>` + FENY],
    ['karácsonyfadíszt', 'karácsonyfadísz', (c) => `<path d="M-4-21h8v7h-8z" fill="#ffcd4a" ${V}/><circle r="16" fill="${c}" ${V}/><path d="M-15-3q15 7 30 0M-15 4q15 7 30 0" fill="none" stroke="#fff" stroke-width="2.500" opacity=".75"/>` + FENY],
    ['ajándékot', 'ajándék', (c) => `<path d="M-16-9h32v25h-32z" fill="${c}" ${V}/><path d="M-18-13h36v8h-36z" fill="${c}" ${V}/><path d="M-4-13h8v29h-8z" fill="#fff" opacity=".85"/><path d="M0-13q-13-10-13-2 3 5 13 2 13-10 13-2-3 5-13 2z" fill="#ffcd4a" ${V}/>`],
    ['léggömböt', 'léggömb', (c) => `<path d="M0 16q5 6 0 12" stroke="#fff" stroke-width="1.500" fill="none"/><path d="M0-20c18 0 17 24 3 33l3 5h-12l3-5c-14-9-15-33 3-33z" fill="${c}" ${V}/>` + FENY],
  ];
  const fajta = (k) => FAJTA[(k.length + Math.round(k[0][0])) % FAJTA.length];
  const kep = (k, st = '') => svg('<defs><radialGradient id="dh" cx=".5" cy=".4" r=".8"><stop stop-color="#33409a"/><stop offset="1" stop-color="#151a45"/></radialGradient></defs><path d="M-900-600h2200v1700h-2200z" fill="url(#dh)"/>' + k.map(([x, y, f, sz], i) => `<g transform="translate(${x} ${y}) rotate(${f}) scale(.62)"><g class="bepattan" style="--i:${i / k.length}">${fajta(k)[2](SZINEK[sz])}</g></g>`).join(''), { viewBox: '0 0 360 380', class: 'szinpad', preserveAspectRatio: 'xMidYMid meet', style: 'background:#151a45;' + st });
  FELADAT.darab = {
    jatek(el, lab, ctx) {
      const hatra = ctx.adat.latszik * 1000 - ctx.eltelt;
      const kerdez = () => szamTipp(el, `Hány ${fajta(ctx.adat.kupac)[0]} láttál?`, 'db', 9999, (n) => ctx.kesz({ db: n }, true), ctx, (n) => ({ db: n }));
      lab.hidden = true;
      if (hatra <= 0) return kerdez();
      el.append(kep(ctx.adat.kupac));
      const ido = setTimeout(() => { el.replaceChildren(); kerdez(); }, hatra);
      return { destroy: () => clearTimeout(ido) };
    },
    eredmeny(el, ctx) { el.append(h('p', {}, h('b', {}, `${ctx.megoldas.db} ${fajta(ctx.adat.kupac)[1]} volt.`), ' ', ctx.eredmeny ? `Te ennyit tippeltél: ${ctx.eredmeny.db}.` : 'Ebben a körben nem tippeltél.'), kep(ctx.adat.kupac, 'border-radius:26px;flex:none;height:auto;aspect-ratio:36/38')); },
    vetit(el) { el.append(h('div', { class: 'vkozep' }, h('h2', {}, 'Nézd a telefonod!'), h('p', {}, 'Négy másodpercig látszik a halom, utána tippelni kell.'))); },
    vetitEredmeny(el, ctx) { el.append(kep(ctx.adat.kupac)); },
    cim: (m, a) => `${m.db} ${fajta(a.kupac)[1]} volt`,
    reszlet: (e) => `tipp: ${e.db}`,
  };
})();
