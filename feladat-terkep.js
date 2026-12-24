(() => {
  // Az utcakép csak a beúszás után kezd töltődni, és készen, áttűnve jelenik meg, így nem akasztja meg a mozgást.
  const BEUSZIK = document.body?.classList.contains('telefon') ? 420 : 1000;
  const utca = (a) => { const d = h('div', { class: 'utca' }); setTimeout(() => { if (!d.isConnected) return; const k = keret(a), be = () => k.classList.add('kesz'); k.addEventListener('load', () => setTimeout(be, 250)); setTimeout(be, 5000); d.append(k); }, nyugodt() ? 0 : BEUSZIK); return d; };
  const keret = (a) => h('iframe', {
    src: `https://maps.google.com/maps?layer=c&cbll=${a.lat},${a.lng}&cbp=12,${a.irany},0,0,0&hl=hu&output=svembed`,
    title: 'Utcakép', allow: 'accelerometer; gyroscope', allowfullscreen: false });
  function terkep(el, tul) {
    const t = L.map(el, { center: [30, 10], zoom: 1, minZoom: 1, maxZoom: 18, worldCopyJump: true, zoomSnap: 0.5, ...tul });
    t.attributionControl.setPrefix('Leaflet');
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(t);
    return t;
  }
  const tu = (szin, m = 34) => L.divIcon({ className: 'tu', iconSize: [m, m * 1.35], iconAnchor: [m / 2, m * 1.35], tooltipAnchor: [0, -m * 1.3],
    html: `<svg viewBox="0 0 20 27" width="${m}" height="${m * 1.35}"><path d="M10 26C4 17 1 14 1 9.500a9 9 0 0118 0c0 4.500-3 7.500-9 16.500z" fill="${szin}" stroke="#10132f" stroke-width="1.500"/><circle cx="10" cy="9.500" r="3.200" fill="#fff"/></svg>` });
  // Pont a gömbön: innen ennyi km-re, ebben az irányban.
  const RAD = Math.PI / 180, R = 6371;
  function odebb(p, km, irany) {
    const d = km / R, f = p.lat * RAD, s = Math.asin(Math.sin(f) * Math.cos(d) + Math.cos(f) * Math.sin(d) * Math.cos(irany));
    return { lat: s / RAD, lng: p.lng + Math.atan2(Math.sin(irany) * Math.sin(d) * Math.cos(f), Math.cos(d) - Math.sin(f) * Math.sin(s)) / RAD };
  }
  // Segítőkör: a hely biztosan benne van, de sosem a közepén: 40 és 93% között bárhol, bármerre. Ugyanabban a körben mindenkinek ugyanarra tolódik el.
  function segitoKor(t, hely, km, mag) {
    let m = 2166136261; for (const c of mag + '/kör') { m = Math.imul(m ^ c.charCodeAt(0), 16777619); m ^= m >>> 13; } // jól szétkevert véletlen
    const v1 = ((Math.imul(m ^ (m >>> 15), 2246822507) >>> 0) % 9973) / 9973, v2 = ((Math.imul(m ^ (m >>> 12), 3266489909) >>> 0) % 9967) / 9967;
    const kozep = odebb(hely, km * Math.sqrt(0.16 + 0.7 * v1), v2 * 2 * Math.PI), l = []; let elozo = null;
    for (let i = 0; i <= 120; i++) { const p = odebb(kozep, km, i * 3 * RAD); if (elozo !== null) { while (p.lng - elozo > 180) p.lng -= 360; while (p.lng - elozo < -180) p.lng += 360; } elozo = p.lng; l.push([Math.max(-85, Math.min(85, p.lat)), p.lng]); }
    if (Math.abs(l.at(-1)[1] - l[0][1]) > 180) { const sark = kozep.lat > 0 ? 85 : -85; l.push([sark, l.at(-1)[1]], [sark, l[0][1]]); } // a sark is benne van
    for (const el of [-360, 0, 360]) L.polygon(l.map(([x, y]) => [x, y + el]), { color: '#ff6b4e', weight: 3, fillColor: '#ffcd4a', fillOpacity: 0.22, interactive: false }).addTo(t);
    return L.latLngBounds(l);
  }
  if (location.hostname === 'localhost') window.MERETPROBA = segitoKor; // a helyi teszt ezen át ellenőrzi
  const fejTu = (x, m) => { const e = h('div', { class: 'fejtu', style: '--sz:' + SZINEK[x.szin] }, avatarKep(x, m)); return L.divIcon({ className: 'tu', iconSize: [m + 8, m + 18], iconAnchor: [m / 2 + 4, m + 18], tooltipAnchor: [0, -m - 14], html: e }); };
  // A tippek egyenként potyognak a világtérképre, aztán odarepülünk, és felvillan az igazi hely.
  const LEP = 320, idoAdat = (n) => ({ cel: 600 + n * LEP, vonal: 600 + n * LEP + 1700 });
  function eredmenyTerkep(el, megoldas, tippek, cimkek) {
    const t = terkep(el, { zoomControl: false }), jo = [megoldas.lat, megoldas.lng], van = tippek.filter((x) => x.ertek).sort((a, b) => (a.eredmeny?.pont ?? 0) - (b.eredmeny?.pont ?? 0)), idok = [], gyors = nyugodt();
    el.classList.add('sotet'); const m = cimkek ? 46 : 38, ido = idoAdat(van.length);
    const kesobb = (ms, fn) => { if (gyors) fn(); else idok.push(setTimeout(fn, ms)); };
    const hat = L.latLngBounds([jo, ...van.map((x) => [x.ertek.lat, x.ertek.lng])]).pad(0.28), hova = { maxZoom: 7, paddingTopLeft: [20, 60], paddingBottomRight: [20, 20] };
    t.invalidateSize(); t.setView([25, 10], el.clientWidth > 700 ? 2 : 1, { animate: false });
    van.forEach((x, i) => kesobb(300 + i * LEP, () => { const p = L.marker([x.ertek.lat, x.ertek.lng], { icon: fejTu(x, m) }).addTo(t); if (cimkek) p.bindTooltip(h('span', {}, x.nev), { permanent: true, direction: 'top', className: 'cimke' }); }));
    kesobb(ido.cel, () => { t.invalidateSize(); gyors ? t.fitBounds(hat, { ...hova, animate: false }) : t.flyToBounds(hat, { ...hova, duration: 1.5 }); });
    kesobb(ido.vonal, () => {
      L.marker(jo, { icon: L.divIcon({ className: 'tu', iconSize: [30, 30], html: '<div class="cel"><i></i><i></i><b></b></div>' }), zIndexOffset: 1000 }).addTo(t);
      for (const x of van) { const v = L.polyline([jo, [x.ertek.lat, x.ertek.lng]], { color: SZINEK[x.szin], weight: 4, opacity: 0.95, lineCap: 'round' }).addTo(t), u = v.getElement(); if (u && !gyors) { const hossz = u.getTotalLength(); u.animate([{ strokeDasharray: hossz, strokeDashoffset: hossz }, { strokeDasharray: hossz, strokeDashoffset: 0 }], { duration: 800, easing: 'ease-out' }); } }
    });
    return { destroy: () => { idok.forEach(clearTimeout); t.stop(); t.remove(); } };
  }
  FELADAT.terkep = {
    // Az utcakép tölti ki a képernyőt, a térkép kicsiben a jobb felső sarokban van. Koppintásra kinyílik.
    jatek(el, lab, ctx) {
      el.append(utca(ctx.adat)); lab.append(h('button', { class: 'fo', disabled: true }, 'Tippelek a térképen'));
      let bent = null, el_ = true; const ido = setTimeout(() => { if (el_) bent = this.terkepes(el, lab, ctx); }, nyugodt() ? 0 : BEUSZIK);
      return { destroy: () => { el_ = false; clearTimeout(ido); bent?.destroy(); } };
    },
    terkepes(el, lab, ctx) {
      const m = h('div', { class: 'terkep' }), felirat = h('span', {}), doboz = h('div', { class: 'terkepdoboz' }, m, h('button', { class: 'kinyit', 'aria-label': 'Térkép megnyitása', onclick: () => valt(true) }, felirat));
      el.append(doboz);
      const t = terkep(m, { zoomControl: false });
      let tipp = ctx.ertek, jel, nyitva = false;
      const nyit = h('button', { class: 'fo', onclick: () => valt(true) }, 'Tippelek a térképen'), kesz = h('button', { class: 'fo', onclick: () => ctx.kesz(tipp) }, 'Ez a tippem');
      const vissza = h('button', { class: 'mellek', onclick: () => valt(false) }, 'Utcakép');
      const meret = new ResizeObserver(() => t.invalidateSize({ animate: false })); meret.observe(doboz);
      function frissit() { felirat.textContent = tipp ? 'Tipped' : 'Térkép'; kesz.disabled = !tipp; lab.replaceChildren(...(nyitva ? [vissza, kesz] : tipp ? [nyit, kesz] : [nyit])); nyit.textContent = tipp ? 'Térkép' : 'Tippelek a térképen'; nyit.className = tipp ? 'mellek' : 'fo'; }
      function valt(ny) { nyitva = ny; doboz.classList.toggle('nyitva', ny); frissit(); if (ny && (hatar || t.getZoom() < 2.5)) setTimeout(() => hatar && !tipp ? t.fitBounds(hatar, { animate: false }) : t.setView(tipp ? [tipp.lat, tipp.lng] : [30, 10], 2.5, { animate: false }), 350); // innen már látszanak az országnevek
        if (!ny && tipp) setTimeout(() => t.setView([tipp.lat, tipp.lng], Math.max(2, t.getZoom() - 1), { animate: false }), 350); }
      function tesz() { jel ? jel.setLatLng(tipp) : (jel = L.marker(tipp, { icon: tu(SZINEK[ctx.szin], 40) }).addTo(t)); }
      t.on('click', (e) => { if (!nyitva) return; const p = e.latlng.wrap(); tipp = { lat: p.lat, lng: p.lng }; tesz(); jel.setLatLng(e.latlng); frissit(); ctx.piszkozat(tipp); });
      if (tipp) tesz();
      frissit();
      let el_ = true, hatar = null; // segítőkör, ha a házigazda adott
      ctx.segit().then(({ km }) => { if (!el_ || !km) return; hatar = segitoKor(t, ctx.adat, km, ctx.mag); if (!tipp) t.fitBounds(hatar, { animate: false }); el.append(h('p', { class: 'segitjel' }, `Segítség: a ${km.toLocaleString('hu-HU')} km-es körön belül vagyunk`)); }).catch(() => {});
      return { destroy: () => { el_ = false; meret.disconnect(); t.remove(); } };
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
    kesik: (l) => (nyugodt() ? 0 : idoAdat(l.filter((x) => x.ertek).length).vonal), // addig ne derüljön ki a hely
    reszlet: (e) => kmSzoveg(e.km),
  };
})();
