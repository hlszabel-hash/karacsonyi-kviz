(() => {
  const mp = (ms) => (ms / 1000).toLocaleString('hu-HU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  FELADAT.tiz = {
    jatek(el, lab, ctx) {
      lab.hidden = true;
      let kezd = 0, ms = 0;
      const gomb = h('button', { class: 'nagygomb' }, 'Indítom', h('small', {}, '3 másodpercig látod az órát, utána fejben számolj'));
      gomb.addEventListener('pointerdown', async (e) => { // az érintés pillanata számít, nem az elengedésé
        if (!e.isPrimary) return;
        if (!kezd) { // 3 másodpercig látszik az óra, hogy elkapd a ritmust, aztán eltűnik
          kezd = e.timeStamp; gomb.classList.add('megy');
          const szam = h('span', {}, '0,0'), alatta = h('small', {}, 'Kapd el a ritmust!'); gomb.replaceChildren(szam, alatta);
          (function lep() { if (ms || !gomb.isConnected) return; const t = performance.now() - kezd; if (t >= 3000) { szam.textContent = 'Állj!'; alatta.textContent = 'Koppints, amikor szerinted 10 másodperc telt el'; return; } szam.textContent = (Math.floor(Math.max(0, t) / 100) / 10).toLocaleString('hu-HU', { minimumFractionDigits: 1 }); requestAnimationFrame(lep); })();
          return;
        }
        if (!ms) { if (e.timeStamp - kezd < 300) return; ms = e.timeStamp - kezd; }
        gomb.disabled = true; gomb.textContent = 'Megvan';
        if (await ctx.kesz({ ms }, true)) { gomb.disabled = false; gomb.textContent = 'Küldés újra'; }
      });
      el.append(gomb);
    },
    eredmeny(el, ctx) { el.append(h('p', {}, ctx.eredmeny ? ['Itt állítottad meg: ', h('b', {}, `${mp(ctx.eredmeny.ms)} másodperc`)] : 'Ebben a körben nem állítottad meg az órát.')); },
    vetit(el) { el.append(h('div', { class: 'vkozep' }, h('h2', {}, 'Állítsd meg pontosan 10-nél!'), h('p', {}, 'Mindenki akkor indítja az órát a telefonján, amikor akarja. 3 másodpercig látszik, utána fejben kell számolni. Aki közben hangosan számol, az csal.'))); },
    vetitEredmeny(el, ctx) {
      const l = ctx.tippek.filter((t) => t.eredmeny);
      el.append(h('div', { class: 'vkozep' }, h('h2', { class: 'szam' }, l.length ? mp(l[0].eredmeny.ms) : 'Senki'), h('p', {}, l.length ? `másodpercnél állította meg ${l[0].nev}, ez volt a legközelebb a 10-hez.` : 'Most senki sem állította meg az órát.')));
    },
    cim: () => 'A legpontosabb',
    reszlet: (e) => mp(e.ms) + ' mp',
  };
})();
