(() => {
  const mp = (ms) => (ms / 1000).toLocaleString('hu-HU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  // Stopperóra: a mutató 15 másodperc alatt ér körbe. A fedél két fele 3 másodpercnél csukódik össze.
  function ora() {
    const vonas = Array.from({ length: 60 }, (_, i) => `<path d="M150 ${i % 4 ? 34 : 28}V44" stroke="${i % 4 ? '#8a94c9' : '#10132f'}" stroke-width="${i % 4 ? 2 : 4}" stroke-linecap="round" transform="rotate(${i * 6} 150 150)"/>`).join('');
    const szam = Array.from({ length: 5 }, (_, i) => { const t = i * 72 * Math.PI / 180; return `<text x="${150 + 88 * Math.sin(t)}" y="${157 - 88 * Math.cos(t)}" text-anchor="middle" font-size="20" font-weight="800" fill="#10132f">${i ? i * 3 : 15}</text>`; }).join('');
    const e = h('div', { class: 'stopper' }, h('div', { class: 'gombfej' }), h('div', { class: 'fulecske' }), h('div', { class: 'szamlap' }, svg(`<circle cx="150" cy="150" r="148" fill="#f3f5ff"/><circle cx="150" cy="150" r="126" fill="#fff"/>${vonas}${szam}<g class="mutato"><path d="M150 172V46" stroke="#4d6dff" stroke-width="5" stroke-linecap="round"/></g><circle cx="150" cy="150" r="9" fill="#10132f"/>`, { viewBox: '0 0 300 300' }),
      h('b', { class: 'kijelzo szam' }, '0,00'), h('i', { class: 'fedel bal' }), h('i', { class: 'fedel jobb' }), h('div', { class: 'zarfelirat' })));
    return { e, mutat(ms) { e.querySelector('.mutato').setAttribute('transform', `rotate(${ms / 15000 * 360} 150 150)`); e.querySelector('.kijelzo').textContent = mp(ms); }, zar(sz) { e.querySelector('.zarfelirat').textContent = sz; e.classList.add('zart'); } };
  }
  FELADAT.tiz = {
    jatek(el, lab, ctx) {
      lab.hidden = true;
      let kezd = 0, ms = 0; const o = ora(), cel = ctx.adat.cel, alatta = h('p', { class: 'stopszoveg' }, 'Koppints az indításhoz');
      const gomb = h('button', { class: 'stopfelulet', 'aria-label': 'Stopper' }, h('span', { class: 'cel-ido' }, 'A cél: ', h('b', {}, cel + ' másodperc')), o.e, alatta);
      gomb.addEventListener('pointerdown', async (e) => { // az érintés pillanata számít, nem az elengedésé
        if (!e.isPrimary) return;
        if (!kezd) {
          kezd = e.timeStamp; gomb.classList.add('megy'); alatta.textContent = 'Kapd el a ritmust!';
          (function lep() { if (ms || !gomb.isConnected) return; const t = Math.max(0, performance.now() - kezd); if (t >= 3000) { o.mutat(3000); o.zar(cel + ' mp'); alatta.textContent = `Koppints, amikor szerinted letelt a ${cel} másodperc`; return; } o.mutat(t); requestAnimationFrame(lep); })();
          return;
        }
        if (!ms) { if (e.timeStamp - kezd < 300) return; ms = e.timeStamp - kezd; }
        gomb.disabled = true; alatta.textContent = 'Megvan!';
        if (await ctx.kesz({ ms }, true)) { gomb.disabled = false; alatta.textContent = 'Nem ment át. Koppints újra a küldéshez!'; }
      });
      el.append(gomb);
    },
    eredmeny(el, ctx) {
      const cel = ctx.megoldas.ms / 1000, e = ctx.eredmeny, o = ora(); if (e) { o.mutat(e.ms); }
      el.append(h('p', {}, `A cél ${cel} másodperc volt. `, e ? ['Te itt állítottad meg: ', h('b', {}, mp(e.ms)), ' másodperc.'] : 'Ebben a körben nem állítottad meg az órát.'), e ? h('div', { class: 'stopkicsi' }, o.e) : '');
    },
    vetit(el, ctx) { const o = ora(); o.zar(ctx.adat.cel + ' mp'); el.append(h('div', { class: 'vkozep stopvetit' }, o.e, h('div', {}, h('h2', {}, `${ctx.adat.cel} másodperc`), h('p', {}, 'Ennyinél kell megállítani a stoppert. 3 másodpercig látszik, utána fejben számoltok. Hangosan számolni nem ér!')))); },
    vetitEredmeny(el, ctx) {
      const l = ctx.tippek.filter((t) => t.eredmeny), cel = ctx.megoldas.ms / 1000, max = Math.max(1.5, ...l.map((t) => Math.min(6, Math.abs(t.eredmeny.ms / 1000 - cel)))) * 1.15;
      // Idővonal: középen a cél, körülötte ki hol állította meg.
      el.append(h('div', { class: 'idovonal' }, h('div', { class: 'vonal' }), h('div', { class: 'celjel' }, h('b', {}, cel + ' mp')), l.map((t, i) => { const d = Math.max(-1, Math.min(1, (t.eredmeny.ms / 1000 - cel) / max)); return h('div', { class: 'idotu', style: `left:${50 + d * 44}%;--i:${i};--m:${(i % 3) * 92}px` }, avatarKep(t, 58), h('b', { class: 'szam' }, mp(t.eredmeny.ms)), h('i')); })), l.length ? '' : h('p', { style: 'text-align:center;padding:20px' }, 'Most senki sem állította meg az órát.'));
    },
    cim: (m) => `A cél ${m.ms / 1000} másodperc volt`,
    reszlet: (e) => mp(e.ms) + ' mp',
  };
})();
