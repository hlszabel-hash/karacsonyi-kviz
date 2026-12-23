(() => {
  // Megmutatja a színt, amíg le nem telik az idő, aztán meghívja a folytatást.
  function mutat(el, ctx, utana) {
    let ido; const hatra = ctx.adat.latszik * 1000 - ctx.eltelt;
    if (hatra <= 0) { utana(); return { destroy() {} }; }
    el.append(h('div', { class: 'szinlap', style: 'background:' + hsl(ctx.adat.szin) }, h('span', {}, 'Jegyezd meg ezt a színt!')));
    ido = setTimeout(() => { el.replaceChildren(); utana(); }, hatra);
    return { destroy: () => clearTimeout(ido) };
  }
  const ket = (a, b) => h('div', { class: 'ketszin' }, h('div', { style: 'background:' + hsl(a) }, h('span', {}, 'Az igazi')), b && h('div', { style: 'background:' + hsl(b) }, h('span', {}, 'A tiéd')));
  FELADAT.szin = {
    jatek(el, lab, ctx) {
      return mutat(el, ctx, () => {
        const c = { ...(ctx.ertek || { h: 100, s: 50, l: 50 }) };
        const minta = h('div', { class: 'szinlap' }), be = {};
        const rajz = () => {
          minta.style.background = hsl(c);
          be.h.style.setProperty('--sav', `linear-gradient(90deg,${[0, 60, 120, 180, 240, 300, 360].map((x) => `hsl(${x} 80% 50%)`)})`);
          be.s.style.setProperty('--sav', `linear-gradient(90deg,${hsl({ ...c, s: 0 })},${hsl({ ...c, s: 100 })})`);
          be.l.style.setProperty('--sav', `linear-gradient(90deg,#000,${hsl({ ...c, l: 50 })},#fff)`);
        };
        const sor = (k, nev, max) => {
          be[k] = h('input', { type: 'range', min: 0, max, value: c[k], step: 1 });
          be[k].addEventListener('input', () => { c[k] = +be[k].value; rajz(); ctx.piszkozat({ ...c }); });
          return h('label', {}, nev, be[k]);
        };
        el.append(minta, h('div', { class: 'csuszkak' }, sor('h', 'Árnyalat', 360), sor('s', 'Élénkség', 100), sor('l', 'Világosság', 100)));
        lab.append(h('button', { class: 'cukor', onclick: () => ctx.kesz({ ...c }) }, 'Ez volt az'));
        rajz();
      });
    },
    eredmeny(el, ctx) { el.append(ket(ctx.megoldas.szin, ctx.ertek)); if (!ctx.ertek) el.append(h('p', {}, 'Ebben a körben nem tippeltél.')); },
    vetit(el, ctx) {
      // A vetítő eltorzítja a színeket, ezért a mintát csak a telefonok mutatják.
      el.append(h('div', { class: 'vkozep' }, h('h2', {}, 'Nézd a telefonod!'), h('p', {}, 'Öt másodpercig látszik a szín, utána fejből kell kikeverni.')));
    },
    vetitEredmeny(el, ctx) {
      el.append(h('div', { class: 'szinlap', style: 'background:' + hsl(ctx.megoldas.szin) }, h('span', {}, 'Az igazi')),
        h('div', { style: 'display:flex;flex:1' }, ctx.tippek.filter((t) => t.ertek).map((t) => h('div', { class: 'szinlap', style: 'background:' + hsl(t.ertek) }, h('span', {}, t.nev)))));
    },
    cim: () => 'Ez volt a szín',
    reszlet: () => '',
  };
})();
