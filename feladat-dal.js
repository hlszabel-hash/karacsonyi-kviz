(() => {
  const FEL = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  let hang; // egyetlen hangkimenet, mert a böngésző csak kattintás után engedi megszólalni
  const frekv = (n) => { const m = n.match(/^([A-G])(#?)(\d)$/); return 440 * 2 ** ((FEL[m[1]] + (m[2] ? 1 : 0) + 12 * (+m[3] + 1) - 69) / 12); };
  function jatssz(d) {
    hang ||= new AudioContext();
    const ki = hang.createGain(); ki.gain.value = 0.5; ki.connect(hang.destination);
    const utes = 60 / d.tempo, hangok = d.dallam.split(' ').map((x) => { const [n, l] = x.split(':'); return [n, +l * utes]; });
    let i = 0, ido = 0;
    const utemez = () => { // mindig csak fél másodperccel előre
      if (hang.state !== 'running') return;
      if (ido < hang.currentTime) ido = hang.currentTime + 0.1;
      while (ido < hang.currentTime + 0.5) {
        const [n, l] = hangok[i];
        if (n !== '-') for (const [szor, ero, le] of [[1, 0.5, 1.6], [2, 0.16, 0.9], [5.4, 0.05, 0.25]]) { // zenedoboz: alaphang és csilingelés
          const o = hang.createOscillator(), g = hang.createGain();
          o.frequency.value = frekv(n) * 2 * szor; o.connect(g); g.connect(ki);
          g.gain.setValueAtTime(0, ido); g.gain.linearRampToValueAtTime(ero, ido + 0.006); g.gain.exponentialRampToValueAtTime(0.0005, ido + le);
          o.start(ido); o.stop(ido + le + 0.05);
        }
        ido += l; if (++i === hangok.length) { i = 0; ido += 1.2; }
      }
    };
    const id = setInterval(utemez, 100);
    return { indul: () => hang.resume(), allj: () => { clearInterval(id); ki.disconnect(); } };
  }
  FELADAT.dal = {
    jatek(el, lab, ctx) {
      lab.hidden = true;
      const gombok = ctx.adat.valaszok.map((c) => h('button', { class: 'valasz', onclick: async () => {
        gombok.forEach((g) => { g.disabled = true; });
        if (await ctx.kesz({ cim: c }, true)) { gombok.forEach((g) => { g.disabled = false; }); uzen('Nem ment át. Próbáld újra!'); }
      } }, c));
      el.append(h('div', { class: 'kerdes' }, h('h2', {}, 'Melyik dal szól?'), gombok));
    },
    eredmeny(el, ctx) {
      el.append(h('p', {}, 'Ez szólt: ', h('b', {}, ctx.megoldas.cim), h('br'), !ctx.eredmeny ? 'Ebben a körben nem tippeltél.' : ctx.eredmeny.jo ? `Eltaláltad, ${ctx.eredmeny.mp.toLocaleString('hu-HU')} másodperc alatt.` : `Te ezt jelölted be: ${ctx.ertek.cim}.`));
    },
    vetit(el, ctx) {
      const z = jatssz(ctx.vetitoAdat), gomb = h('button', { class: 'cukor', style: 'align-self:flex-start', onclick: () => { z.indul(); gomb.hidden = true; } }, 'Hang bekapcsolása');
      gomb.hidden = true;
      el.append(h('div', { class: 'vkozep' }, h('h2', {}, 'Melyik dal szól?'), h('p', {}, 'Válassz a telefonodon! Csak egy tipped van.'), gomb));
      const hiba = setTimeout(() => { if (hang.state !== 'running') gomb.hidden = false; }, 700);
      Promise.resolve(z.indul()).catch(() => { gomb.hidden = false; });
      return { destroy: () => { clearTimeout(hiba); z.allj(); } };
    },
    vetitEredmeny(el, ctx) { el.append(h('div', { class: 'vkozep' }, h('h2', {}, ctx.megoldas.cim), h('p', {}, `${ctx.tippek.filter((t) => t.eredmeny?.jo).length} játékos találta el.`))); },
    cim: () => 'Ez szólt',
    reszlet: (e) => e.jo ? `${e.mp.toLocaleString('hu-HU')} mp` : 'nem talált',
  };
})();
