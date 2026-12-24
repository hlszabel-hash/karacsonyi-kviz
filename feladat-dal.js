(() => {
  // A részleteket az Apple Music adja, közvetlenül onnan szólnak. Egy azonosítót csak egyszer kérdez le.
  const TAR = {};
  const adatlap = (id) => TAR[id] ??= (async () => {
    for (let i = 0; ; i++) { try { const v = await fetch(`https://itunes.apple.com/lookup?country=HU&id=${id}`), x = (await v.json()).results?.[0]; if (x?.previewUrl) return x; throw new Error('nincs részlet'); } catch (e) { if (i >= 3) { delete TAR[id]; throw e; } await new Promise((r) => setTimeout(r, 1200 * (i + 1))); } }
  })();
  let szolo = null; // egyszerre csak egy zene szóljon
  function lejatszo(id) {
    szolo?.allj(); const a = new Audio(); a.loop = true; let el = true, ido;
    const halkul = (cel, ms, utana) => { clearInterval(ido); const k = a.volume, t0 = performance.now(); ido = setInterval(() => { const x = Math.min(1, (performance.now() - t0) / ms); a.volume = Math.max(0, Math.min(1, k + (cel - k) * x)); if (x === 1) { clearInterval(ido); utana?.(); } }, 40); };
    const l = { a, indul: async () => { const x = await adatlap(id); if (!el) return; if (!a.src) a.src = x.previewUrl; a.volume = 1; await a.play(); }, elolrol: () => { a.currentTime = 0; return l.indul(); }, halkul, allj: () => { if (!el) return; el = false; if (szolo === l) szolo = null; halkul(0, 500, () => { a.pause(); a.removeAttribute('src'); }); } };
    return szolo = l;
  }
  const lemez = (kep) => h('div', { class: 'lemez' }, h('div', { class: 'korong' }, h('div', { class: 'cimkekor' }, kep ? h('img', { src: kep, alt: '' }) : '?')), h('i', { class: 'tu-kar' }));
  const talalat = (v) => [v?.cimMp != null, v?.eaMp != null];
  FELADAT.dal = {
    jatek(el, lab, ctx) {
      lab.hidden = true; let ertek = ctx.ertek;
      const mezok = [['cim', 'A dal címe', 60], ['eloado', 'Az előadó', 40]].map(([k, nev, pont]) => {
        const m = h('input', { class: 'mezo', type: 'text', maxlength: 60, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'send', 'aria-label': nev, placeholder: nev });
        return { k, m, e: h('label', { class: 'dalmezo' }, h('span', {}, nev, h('small', {}, `legfeljebb ${pont} pont`)), m) };
      });
      const hiba = h('p', { class: 'valaszhiba', role: 'alert' }), gomb = h('button', { class: 'fo', type: 'submit' }, 'Beküldöm');
      const csomag = () => ({ cim: mezok[0].m.disabled ? '' : mezok[0].m.value, eloado: mezok[1].m.disabled ? '' : mezok[1].m.value });
      const zarol = () => talalat(ertek).forEach((jo, i) => { if (jo && !mezok[i].m.disabled) { mezok[i].m.disabled = true; mezok[i].e.classList.add('megvan'); if (!mezok[i].m.value.trim()) mezok[i].m.value = 'Megvan!'; } });
      ctx.lejaratkor(() => { const c = csomag(); return c.cim.trim() || c.eloado.trim() ? c : null; });
      el.append(h('form', { class: 'kerdes', onsubmit: async (e) => {
        e.preventDefault(); const c = csomag(); if (!c.cim.trim() && !c.eloado.trim()) return;
        gomb.disabled = true; hiba.textContent = ''; const o = await ctx.probal(c); gomb.disabled = false;
        if (o.hiba) { hiba.textContent = o.hiba; for (const x of mezok) if (!x.m.disabled && x.m.value.trim()) { x.m.classList.remove('raz'); void x.m.offsetWidth; x.m.classList.add('raz'); } return; }
        ertek = o.ertek; zarol(); const [a, b] = talalat(ertek);
        if (a && b) { ctx.kesz({ felad: true }); return; }
        hiba.textContent = a ? 'A cím megvan! Az előadót is tudod?' : 'Az előadó megvan! A címet is tudod?'; mezok[a ? 1 : 0].m.focus();
      } }, h('h2', {}, 'Melyik dal szól?'), mezok.map((x) => x.e), hiba, gomb, h('button', { class: 'mellek', type: 'button', onclick: () => ctx.kesz({ felad: true }) }, 'Nem tudok többet')));
      zarol();
    },
    eredmeny(el, ctx) {
      const e = ctx.eredmeny, sor = (nev, ertek, pont) => h('div', { class: 'sor' }, h('span', { style: 'flex:1' }, h('span', { class: 'kis' }, nev), h('br'), h('b', {}, ertek)), h('b', { class: 'szam', style: pont ? 'color:var(--arany)' : '' }, pont ? '+' + pont : '0'));
      const l = lemez(); el.append(l, h('div', { class: 'uveg lista' }, sor('Cím', ctx.megoldas.cim, e?.cimPont), sor('Előadó', ctx.megoldas.eloado, e?.eaPont)));
      adatlap(ctx.megoldas.id).then((x) => { l.querySelector('.cimkekor').replaceChildren(h('img', { src: x.artworkUrl100.replace('100x100', '300x300'), alt: '' })); }).catch(() => {});
    },
    vetit(el, ctx) {
      const z = lejatszo(ctx.vetitoAdat.id), l = lemez(), allapot = h('p', { class: 'kis' }, 'Töltöm a zenét…');
      const indit = h('button', { class: 'fo', hidden: true, onclick: () => megy(z.indul) }, 'Indítom a zenét');
      const megy = async (fn) => { try { await fn(); indit.hidden = true; l.classList.add('forog'); allapot.textContent = ''; } catch (e) { indit.hidden = false; allapot.textContent = e.name === 'NotAllowedError' ? 'A böngésző egy kattintást kér a hanghoz.' : e.name === 'AbortError' ? '' : 'Nem sikerült betölteni a zenét. Van internet?'; } };
      el.append(h('div', { class: 'dalvetit' }, l, h('div', { class: 'vkozep', style: 'margin:0;padding:0' }, h('h2', {}, 'Melyik dal szól?'), h('p', {}, 'Írd be a címét és az előadóját a telefonodon! A cím 60, az előadó 40 pontot ér, és az idővel fogy.'), h('div', { class: 'gombsor', style: 'align-items:center' }, indit, h('button', { class: 'mellek', style: 'flex:none', onclick: () => megy(z.elolrol) }, 'Elölről'), allapot))));
      megy(z.indul);
      return { destroy: () => z.allj() };
    },
    vetitEredmeny(el, ctx) {
      const z = lejatszo(ctx.megoldas.id), l = lemez(), jo = ctx.tippek.filter((t) => t.eredmeny?.jo).length, forras = h('p', { class: 'kis' }); l.classList.add('forog', 'felfed');
      el.append(h('div', { class: 'dalvetit' }, l, h('div', { class: 'vkozep dalfelfed', style: 'margin:0;padding:0' }, h('h2', {}, ctx.megoldas.cim), h('p', { class: 'daleloado' }, ctx.megoldas.eloado), h('p', {}, jo ? `${jo} játékos ismerte fel.` : 'Ezt most senki sem ismerte fel.'), forras)));
      adatlap(ctx.megoldas.id).then((x) => { l.querySelector('.cimkekor').replaceChildren(h('img', { src: x.artworkUrl100.replace('100x100', '600x600'), alt: '' })); forras.append('Zenei részlet: ', h('a', { href: x.trackViewUrl, target: '_blank', rel: 'noopener' }, 'Apple Music')); }).catch(() => {});
      z.indul().catch(() => {}); return { destroy: () => z.allj() };
    },
    cim: () => 'Ez szólt',
    reszlet: (e) => [e.cimPont && 'cím', e.eaPont && 'előadó'].filter(Boolean).join(' és ') || 'nem találta el',
  };
})();
