FELADAT.ritka = {
  jatek(el, lab, ctx) {
    const mezo = h('input', { class: 'mezo', type: 'text', maxlength: 40, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'send', 'aria-label': 'Válasz', placeholder: 'Írd ide a választ' });
    ctx.lejaratkor(() => mezo.value.trim() ? { szoveg: mezo.value } : null);
    const hiba = h('p', { class: 'valaszhiba', role: 'alert' });
    const gomb = h('button', { class: 'fo', type: 'submit' }, 'Beküldöm');
    const urlap = h('form', { class: 'kerdes', onsubmit: async (e) => {
      e.preventDefault(); if (!mezo.value.trim()) return;
      gomb.disabled = true; hiba.textContent = '';
      const h2 = await ctx.kesz({ szoveg: mezo.value }, true);
      if (h2) { hiba.textContent = h2; gomb.disabled = false; mezo.focus(); mezo.select(); }
    } }, h('h2', {}, ctx.adat.kerdes), mezo, hiba, gomb);
    el.append(urlap); lab.hidden = true; mezo.focus();
  },
  eredmeny(el, ctx) {
    el.append(h('p', {}, ctx.eredmeny ? ['A válaszod: ', h('b', {}, ctx.eredmeny.valasz)] : 'Ebben a körben nem volt elfogadott válaszod.'),
      h('p', { class: 'kis' }, 'Ezek például 100 pontot értek: ' + nevsor(ctx.megoldas.ritkak) + '.'));
  },
  vetit(el, ctx) { el.append(h('div', { class: 'vkozep' }, h('h2', {}, ctx.adat.kerdes), h('p', {}, 'Egy elfogadott válasz után már nem lehet változtatni.'))); },
  vetitEredmeny(el, ctx) {
    el.append(h('div', { class: 'vracs' }, ctx.tippek.filter((t) => t.eredmeny).map((t) => h('div', {}, h('h3', {}, t.eredmeny.valasz), h('p', { class: 'kis' }, t.nev, ', ', t.eredmeny.pont, ' pont')))),
      h('p', { style: 'padding:14px 36px' }, 'Ezek például 100 pontot értek: ' + nevsor(ctx.megoldas.ritkak) + '.'));
  },
  cim: (m, a) => a.kerdes,
  reszlet: (e) => e.valasz,
};
