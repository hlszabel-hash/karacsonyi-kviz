(() => {
  const utca = (a) => h('div', { class: 'utca' }, h('iframe', {
    src: `https://maps.google.com/maps?layer=c&cbll=${a.lat},${a.lng}&cbp=12,${a.irany},0,0,0&hl=hu&output=svembed`,
    title: 'Utcakép', allow: 'accelerometer; gyroscope', allowfullscreen: false }));
  function terkep(el, tul) {
    const t = L.map(el, { center: [30, 10], zoom: 1, minZoom: 1, maxZoom: 18, worldCopyJump: true, zoomSnap: 0.5, ...tul });
    t.attributionControl.setPrefix('Leaflet');
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(t);
    return t;
  }
  const tu = (szin, m = 34) => L.divIcon({ className: 'tu', iconSize: [m, m * 1.35], iconAnchor: [m / 2, m * 1.35], tooltipAnchor: [0, -m * 1.3],
    html: `<svg viewBox="0 0 20 27" width="${m}" height="${m * 1.35}"><path d="M10 26C4 17 1 14 1 9.500a9 9 0 0118 0c0 4.500-3 7.500-9 16.500z" fill="${szin}" stroke="#10132f" stroke-width="1.500"/><circle cx="10" cy="9.500" r="3.200" fill="#fff"/></svg>` });
  function eredmenyTerkep(el, megoldas, tippek, cimkek) {
    const t = terkep(el, {}), jo = [megoldas.lat, megoldas.lng], hat = [jo];
    for (const x of tippek) if (x.ertek) {
      const p = [x.ertek.lat, x.ertek.lng]; hat.push(p);
      L.polyline([jo, p], { color: '#10132f', weight: 2, dashArray: '5 6' }).addTo(t);
      const m = L.marker(p, { icon: tu(SZINEK[x.szin]) }).addTo(t);
      if (cimkek) m.bindTooltip(h('span', {}, x.nev), { permanent: true, direction: 'top', className: 'cimke' });
    }
    L.marker(jo, { icon: tu('#10132f', 44), zIndexOffset: 1000 }).addTo(t);
    const ig = () => { t.invalidateSize(); t.fitBounds(L.latLngBounds(hat).pad(0.25), { maxZoom: 9, animate: false }); };
    ig(); requestAnimationFrame(ig);
    return { destroy: () => t.remove() };
  }
  FELADAT.terkep = {
    // Az utcakép tölti ki a képernyőt, a térkép kicsiben a jobb felső sarokban van. Koppintásra kinyílik.
    jatek(el, lab, ctx) {
      const m = h('div', { class: 'terkep' }), felirat = h('span', {}), doboz = h('div', { class: 'terkepdoboz' }, m, h('button', { class: 'kinyit', 'aria-label': 'Térkép megnyitása', onclick: () => valt(true) }, felirat));
      el.append(utca(ctx.adat), doboz);
      const t = terkep(m, { zoomControl: false });
      let tipp = ctx.ertek, jel, nyitva = false;
      const nyit = h('button', { class: 'fo', onclick: () => valt(true) }, 'Tippelek a térképen'), kesz = h('button', { class: 'fo', onclick: () => ctx.kesz(tipp) }, 'Ez a tippem');
      const vissza = h('button', { class: 'mellek', onclick: () => valt(false) }, 'Utcakép');
      const meret = new ResizeObserver(() => t.invalidateSize({ animate: false })); meret.observe(doboz);
      function frissit() { felirat.textContent = tipp ? 'Tipped' : 'Térkép'; kesz.disabled = !tipp; lab.replaceChildren(...(nyitva ? [vissza, kesz] : tipp ? [nyit, kesz] : [nyit])); nyit.textContent = tipp ? 'Térkép' : 'Tippelek a térképen'; nyit.className = tipp ? 'mellek' : 'fo'; }
      function valt(ny) { nyitva = ny; doboz.classList.toggle('nyitva', ny); frissit(); if (ny && t.getZoom() < 2.5) setTimeout(() => t.setView(tipp ? [tipp.lat, tipp.lng] : [30, 10], 2.5, { animate: false }), 350); // innen már látszanak az országnevek
        if (!ny && tipp) setTimeout(() => t.setView([tipp.lat, tipp.lng], Math.max(2, t.getZoom() - 1), { animate: false }), 350); }
      function tesz() { jel ? jel.setLatLng(tipp) : (jel = L.marker(tipp, { icon: tu(SZINEK[ctx.szin], 40) }).addTo(t)); }
      t.on('click', (e) => { if (!nyitva) return; const p = e.latlng.wrap(); tipp = { lat: p.lat, lng: p.lng }; tesz(); jel.setLatLng(e.latlng); frissit(); ctx.piszkozat(tipp); });
      if (tipp) tesz();
      frissit();
      return { destroy: () => { meret.disconnect(); t.remove(); } };
    },
    eredmeny(el, ctx) {
      const d = h('div', { style: 'position:relative;height:46dvh;border-radius:26px;overflow:hidden' }, h('div', { class: 'terkep' }));
      el.append(h('p', {}, h('b', {}, ctx.megoldas.nev), h('br'), ctx.eredmeny ? (ctx.eredmeny.km < 1 ? 'Telibe találtad!' : `Ennyivel tévedtél: ${kmSzoveg(ctx.eredmeny.km)}`) : 'Ebben a körben nem tippeltél.'), d);
      return eredmenyTerkep(d.firstChild, ctx.megoldas, [ctx], false);
    },
    vetit(el, ctx) { el.append(utca(ctx.adat)); },
    vetitEredmeny(el, ctx) {
      const m = h('div', { class: 'terkep' }); el.append(m);
      return eredmenyTerkep(m, ctx.megoldas, ctx.tippek, true);
    },
    cim: (m) => m.nev,
    reszlet: (e) => kmSzoveg(e.km),
  };
})();
