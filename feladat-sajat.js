FELADAT.sajat = {
  jatek(el, lab, ctx) {
    lab.hidden = true;
    if (ctx.adat.tipus === 'valaszt') {
      const gombok = ctx.adat.valaszok.map((c) => h('button', { class: 'valasz', onclick: async () => {
        gombok.forEach((g) => { g.disabled = true; });
        const x = await ctx.kesz({ valasz: c }, true); if (x) { gombok.forEach((g) => { g.disabled = false; }); uzen(x); }
      } }, c));
      el.append(h('div', { class: 'kerdes' }, h('h2', {}, ctx.adat.kerdes), gombok));
      return;
    }
    const mezo = h('input', { class: 'mezo', type: 'text', maxlength: 80, autocomplete: 'off', autocapitalize: 'off', enterkeyhint: 'send', 'aria-label': 'Válasz', placeholder: 'Írd ide a választ' }), gomb = h('button', { class: 'fo', type: 'submit' }, 'Beküldöm');
    ctx.lejaratkor(() => mezo.value.trim() ? { valasz: mezo.value } : null);
    el.append(h('form', { class: 'kerdes', onsubmit: async (e) => { e.preventDefault(); if (!mezo.value.trim()) return; gomb.disabled = true; const x = await ctx.kesz({ valasz: mezo.value }, true); if (x) { uzen(x); gomb.disabled = false; } } }, h('h2', {}, ctx.adat.kerdes), mezo, gomb));
    mezo.focus();
  },
  eredmeny(el, ctx) { el.append(h('p', {}, 'A jó válasz: ', h('b', {}, ctx.megoldas.valasz), h('br'), !ctx.eredmeny ? 'Ebben a körben nem válaszoltál.' : ctx.eredmeny.jo ? 'Eltaláltad!' : `Te ezt írtad: ${ctx.eredmeny.valasz}`)); },
  vetit(el, ctx) { el.append(h('div', { class: 'vkozep' }, h('h2', { style: 'font-size:clamp(40px,5vw,78px)' }, ctx.adat.kerdes), ctx.adat.valaszok ? h('div', { class: 'valaszracs' }, ctx.adat.valaszok.map((x) => h('div', { class: 'valasz', style: 'font-size:28px;display:flex;align-items:center;min-height:84px' }, x))) : h('p', {}, 'Írd be a választ a telefonodon!'))); },
  vetitEredmeny(el, ctx) { el.append(h('div', { class: 'vkozep' }, h('p', {}, ctx.adat.kerdes), h('h2', {}, ctx.megoldas.valasz), h('p', {}, `${ctx.tippek.filter((t) => t.eredmeny?.jo).length} játékos találta el.`))); },
  cim: () => 'A jó válasz',
  reszlet: (e) => e.valasz,
};
