FELADAT.emoji = {
  jatek(el, lab, ctx) {
    lab.hidden = true;
    const mezo = h('input', { class: 'mezo', type: 'text', maxlength: 60, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'send', 'aria-label': 'Megfejtés', placeholder: 'Írd ide a megfejtést' });
    ctx.lejaratkor(() => mezo.value.trim() ? { cim: mezo.value } : null);
    const hiba = h('p', { class: 'valaszhiba', role: 'alert' }), gomb = h('button', { class: 'fo', type: 'submit' }, 'Beküldöm');
    el.append(h('form', { class: 'kerdes', onsubmit: async (e) => {
      e.preventDefault(); if (!mezo.value.trim()) return;
      gomb.disabled = true; hiba.textContent = '';
      const x = await ctx.kesz({ cim: mezo.value }, true);
      if (x) { hiba.textContent = x; gomb.disabled = false; mezo.classList.remove('raz'); void mezo.offsetWidth; mezo.classList.add('raz'); mezo.focus(); mezo.select(); }
    } }, h('p', { class: 'emojik' }, this.sorba(ctx.adat.jelek)), h('h2', {}, `Melyik ${ctx.adat.fajta.toLowerCase()} ez?`), mezo, hiba, gomb, h('button', { class: 'mellek', type: 'button', onclick: () => ctx.kesz({ felad: true }) }, 'Feladom')));
  },
  sorba: (s) => [...new Intl.Segmenter('hu', { granularity: 'grapheme' }).segment(s)].map((x, i) => h('span', { style: `--i:${i}` }, x.segment)),
  eredmeny(el, ctx) { el.append(h('p', { class: 'emojik' }, this.sorba(ctx.adat.jelek)), h('div', {}, h('p', { class: 'kis' }, 'A megfejtés:'), h('h2', { class: 'megfejtes' }, ctx.megoldas.cim)), h('p', {}, ctx.eredmeny?.jo ? `Kitaláltad, ${ctx.eredmeny.mp.toLocaleString('hu-HU')} másodperc alatt.` : 'Ezt most nem találtad ki.')); },
  vetit(el, ctx) { el.append(h('div', { class: 'vkozep', style: 'align-items:center;text-align:center' }, h('p', { class: 'emojik oriasi', style: `--n:${this.sorba(ctx.adat.jelek).length}` }, this.sorba(ctx.adat.jelek)), h('p', {}, `Melyik ${ctx.adat.fajta.toLowerCase()} ez? Írd be a telefonodon!`))); },
  vetitEredmeny(el, ctx) { el.append(h('div', { class: 'vkozep', style: 'align-items:center;text-align:center' }, h('p', { class: 'emojik oriasi', style: `--n:${this.sorba(ctx.adat.jelek).length}` }, this.sorba(ctx.adat.jelek)), h('h2', { style: 'font-size:clamp(40px,4.6vw,76px)' }, ctx.megoldas.cim), h('p', {}, `${ctx.tippek.filter((t) => t.eredmeny?.jo).length} játékos találta ki.`))); },
  cim: () => 'Ez volt a megfejtés',
  reszlet: (e) => e.jo ? `${e.mp.toLocaleString('hu-HU')} mp` : 'nem találta ki',
};
