(() => {
  const cukor = ([x, y, f, sz]) => `<g transform="translate(${x} ${y}) rotate(${f}) scale(.62)"><path fill="${SZINEK[sz]}" stroke="#17261f" stroke-width="1.500" stroke-linejoin="round" d="M-25-8l9 5q2-6 8-6H8q6 0 8 6l9-5-3 4 3 4-3 4 3 4-9-5q-2 6-8 6H-8q-6 0-8-6l-9 5 3-4-3-4 3-4z"/></g>`;
  const kep = (k, st = '') => svg(k.map(cukor).join(''), { viewBox: '0 0 360 380', class: 'szinpad', preserveAspectRatio: 'xMidYMid meet', style: st });
  FELADAT.darab = {
    jatek(el, lab, ctx) {
      const hatra = ctx.adat.latszik * 1000 - ctx.eltelt;
      const kerdez = () => szamTipp(el, 'Hány szaloncukrot láttál?', 'db', 9999, (n) => ctx.kesz({ db: n }, true));
      lab.hidden = true;
      if (hatra <= 0) return kerdez();
      el.append(kep(ctx.adat.kupac));
      const ido = setTimeout(() => { el.replaceChildren(); kerdez(); }, hatra);
      return { destroy: () => clearTimeout(ido) };
    },
    eredmeny(el, ctx) { el.append(h('p', {}, h('b', {}, `${ctx.megoldas.db} darab volt.`), ' ', ctx.eredmeny ? `Te ennyit tippeltél: ${ctx.eredmeny.db}.` : 'Ebben a körben nem tippeltél.'), kep(ctx.adat.kupac, 'border-radius:26px;flex:none;height:auto;aspect-ratio:36/38')); },
    vetit(el) { el.append(h('div', { class: 'vkozep' }, h('h2', {}, 'Nézd a telefonod!'), h('p', {}, 'Négy másodpercig látszanak a szaloncukrok, utána tippelni kell.'))); },
    vetitEredmeny(el, ctx) { el.append(kep(ctx.adat.kupac)); },
    cim: (m) => `${m.db} darab volt`,
    reszlet: (e) => `tipp: ${e.db}`,
  };
})();
