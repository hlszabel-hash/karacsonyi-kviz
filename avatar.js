// Karácsonyi avatarok. Mindegyik fej középpontja (50,60), sugara kb. 27, így minden kalap és kiegészítő illik rá.
const AVATAR = (() => {
  const T = '#17261f';
  const kor = (x, y, r, s, p = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${s}" ${p}/>`;
  const el = (x, y, a, b, s, p = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${s}" ${p}/>`;
  const ut = (d, s, p = '') => `<path d="${d}" fill="${s}" ${p}/>`;
  const von = (d, s, w = 3) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const fej = (s, a = 27, b = 27) => el(50, 60, a, b, s);
  const szem = (s = T) => kor(40, 57, 3.4, s) + kor(60, 57, 3.4, s) + kor(41.2, 55.8, 1.1, '#fff') + kor(61.2, 55.8, 1.1, '#fff');
  const mosoly = (y = 70, s = T) => von(`M43 ${y}q7 6 14 0`, s, 2.6);
  const pir = (s = '#f08a8a') => kor(32, 66, 4, s, 'opacity=".6"') + kor(68, 66, 4, s, 'opacity=".6"');
  const orr = (s, y = 64) => el(50, y, 4, 3, s);
  const hegyes = (s, b, h = 14) => ut(`M25 50L27 ${h}l20 20zM75 50L73 ${h}L53 34z`, s) + ut(`M30 40l1-17 10 11zM70 40l-1-17-10 11z`, b);
  const kerek = (s, b) => kor(28, 38, 10, s) + kor(72, 38, 10, s) + kor(28, 38, 5, b) + kor(72, 38, 5, b);
  const pofa = (s, y = 69) => el(50, y, 13, 9, s);
  const bor = '#f6cfa8';
  const ALAK = {
    mikulas: ['Mikulás', fej(bor) + ut('M23 60q-2 34 27 34t27-34q-6 8-14 5-7-4-13 0-6-4-13 0-8 3-14-5z', '#fff') + szem() + von('M35 49q5-4 9-1M56 48q5-3 9 1', '#fff', 4) + kor(50, 63, 4.5, '#e88b77') + von('M45 75q5 4 10 0', '#c9243f', 3)],
    mikulasne: ['Mikulásné', kor(50, 28, 12, '#e9e4dc') + ut('M21 62q-2-36 29-36t29 36q-4-20-29-22-25 2-29 22z', '#e9e4dc') + fej(bor, 25, 26) + ut('M25 56q2-22 25-22t25 22q-10-14-25-14t-25 14z', '#e9e4dc') + szem() + pir() + mosoly()],
    mano: ['Manó', ut('M25 54L6 44q4 22 21 24zM75 54l19-10q-4 22-21 24z', bor) + fej(bor) + ut('M24 54q4-24 26-24t26 24q-12-12-26-12t-26 12z', '#c96a2b') + szem() + pir() + mosoly()],
    hoember: ['Hóember', fej('#fff', 29, 29) + szem() + ut('M49 60l26 6-26 4z', '#f07f3c') + [38, 43, 49, 55, 61].map((x, i) => kor(x, 74 + [0, 3, 4, 3, 0][i], 1.8, T)).join('')],
    renszarvas: ['Rénszarvas', von('M36 36Q24 28 24 10M25 22l-11-5M64 36Q76 28 76 10M75 22l11-5', '#8a5a34', 5) + el(20, 50, 11, 6, '#b07a48', 'transform="rotate(20 20 50)"') + el(80, 50, 11, 6, '#b07a48', 'transform="rotate(-20 80 50)"') + fej('#b07a48', 24, 28) + pofa('#d8ae80', 74) + szem() + kor(50, 68, 6.5, '#e0405a') + mosoly(78)],
    szarvasborju: ['Kis őzike', ut('M26 50L8 34q-2 20 17 26zM74 50l18-16q2 20-17 26z', '#c98f56') + fej('#c98f56', 25, 28) + [[36, 42], [64, 42], [50, 38], [43, 46], [57, 46]].map((p) => kor(p[0], p[1], 2, '#fff')).join('') + pofa('#f3dcc0', 74) + szem() + orr(T, 70) + mosoly(77)],
    pingvin: ['Pingvin', fej('#26333f', 28, 29) + ut('M50 44q-18-12-21 10-2 32 21 33 23-1 21-33-3-22-21-10z', '#fff') + szem() + ut('M42 63h16l-8 10z', '#f0a52b')],
    jegesmedve: ['Jegesmedve', kerek('#f3f7f8', '#cfdde2') + fej('#f3f7f8', 29, 27) + pofa('#dfeaee') + szem() + orr(T, 65) + mosoly(71)],
    barnamedve: ['Mackó', kerek('#8a5a34', '#c99a6b') + fej('#8a5a34', 29, 27) + pofa('#d8ae80') + szem() + orr(T, 65) + mosoly(71)],
    panda: ['Panda', kor(28, 37, 10, T) + kor(72, 37, 10, T) + fej('#fff', 29, 27) + el(39, 57, 8, 9, T, 'transform="rotate(25 39 57)"') + el(61, 57, 8, 9, T, 'transform="rotate(-25 61 57)"') + kor(41, 57, 3, '#fff') + kor(59, 57, 3, '#fff') + orr(T, 67) + mosoly(73)],
    mezeskalacs: ['Mézeskalács', fej('#b8743a', 28, 28) + von('M27 47q4-3 7 0t7 0 7 0 7 0 7 0 7 0 4 0', '#fff', 3) + szem('#fff') + kor(40, 57, 1.8, T) + kor(60, 57, 1.8, T) + pir('#e0405a') + mosoly(70, '#fff')],
    szaloncukor: ['Szaloncukor', ut('M26 50L4 36l5 12-6 10 6 10-4 12 21-12zM74 50l22-14-5 12 6 10-6 10 4 12-21-12z', '#f0b429') + ut('M28 40q22-8 44 0 8 20 0 40-22 8-44 0-8-20 0-40z', '#c9243f') + ut('M30 46q20-6 40 0v5q-20-6-40 0z', '#f0b429') + szem('#fff') + mosoly(70, '#fff')],
    karacsonyfa: ['Karácsonyfa', ut('M44 84h12v12H44z', '#8a5a34') + ut('M50 12l20 26h-8l16 22h-9l15 26H16l15-26h-9l16-22h-8z', '#1f8a5b') + kor(33, 78, 3.5, '#f0b429') + kor(66, 78, 3.5, '#e0405a') + kor(58, 42, 3.5, '#5b8def') + szem('#fff') + mosoly(68, '#fff')],
    csillag: ['Csillag', ut('M50 14l13 27 29 4-21 21 5 30-26-14-26 14 5-30L8 45l29-4z', '#f7c53b', 'stroke="#f7c53b" stroke-width="6" stroke-linejoin="round"') + szem() + pir('#f07f3c') + mosoly(68)],
    angyal: ['Angyal', ut('M30 66Q2 60 4 36q20 2 30 18zM70 66q28-6 26-30-20 2-30 18z', '#fff') + ut('M22 74q-4-46 28-46t28 46q-8 6-12-4H34q-4 10-12 4z', '#f2c94c') + fej(bor, 23, 25) + ut('M28 54q4-18 22-18t22 18q-10-8-22-9-12 1-22 9z', '#f2c94c') + szem() + pir() + mosoly()],
    krampusz: ['Krampusz', ut('M32 40Q18 30 22 10q8 14 20 22zM68 40q14-10 10-30-8 14-20 22z', '#e9dcc0') + fej('#a3202f') + von('M33 48l10 4M67 48l-10 4', T, 3.5) + szem() + ut('M40 69h20q-3 10-10 10t-10-10z', T) + ut('M43 69l2 5 2-5zM53 69l2 5 2-5z', '#fff')],
    harang: ['Harang', kor(50, 90, 6, '#b57d12') + ut('M50 24c-20 0-22 22-24 38-1 10-6 14-8 22h64c-2-8-7-12-8-22-2-16-4-38-24-38z', '#f0b429') + ut('M18 80h64v7H18z', '#d99a1c') + szem() + mosoly(69)],
    ajandek: ['Ajándék', ut('M24 40h52v48H24z', '#2f7fd0') + ut('M45 40h10v14h-10zM45 78h10v10h-10z', '#f7c53b') + ut('M20 34h60v11H20z', '#4b97e3') + ut('M50 34q-22-2-18-12 8-8 18 12 10-20 18-12 4 10-18 12z', '#f7c53b') + szem('#fff') + mosoly(68, '#fff')],
    gyertya: ['Gyertya', ut('M50 4q14 16 0 26-14-10 0-26z', '#f7a531') + ut('M50 14q6 8 0 14-6-6 0-14z', '#fff1a8') + ut('M28 40q0-8 22-8t22 8v50H28z', '#e0405a') + ut('M28 42q0-10 22-10t22 10v4q-4 8-8 0-5-3-7 4-4 6-7-3-4-5-8 2-4 5-7-3-4-3-7 0z', '#fff') + szem() + mosoly(70)],
    diotoro: ['Diótörő', ut('M27 14h46v26H27z', T) + ut('M27 32h46v6H27z', '#f0b429') + ut('M27 38h46v36q0 14-23 14T27 74z', bor) + szem() + ut('M50 63q-8 6-17 1 6 10 17 5 11 5 17-5-9 5-17-1z', T) + ut('M41 73h18v8H41z', '#fff', `stroke="${T}" stroke-width="1.500"`) + von('M47 73v8M53 73v8', T, 1.2)],
    gomb: ['Karácsonyfadísz', ut('M43 22h14v12H43z', '#d9a62b') + von('M50 22q-7-10 0-12t0 12', '#d9a62b', 2.5) + kor(50, 61, 29, '#7a3fb0') + von('M22 54q28 10 56 0M22 70q28 10 56 0', '#f0b429', 2.5) + szem('#fff') + mosoly(68, '#fff')],
    hopehely: ['Hópehely', von('M50 14v92M10 37l80 46M10 83l80-46M50 24l-8-8M50 24l8-8M19 42l-3-11M19 42l-11 3M81 42l3-11M81 42l11 3', '#a9dcf5', 6) + kor(50, 60, 22, '#d8f1fc') + szem() + mosoly(68)],
    roka: ['Róka', hegyes('#e0752d', T) + fej('#e0752d', 28, 26) + ut('M22 62q16-2 28 12 12-14 28-12-4 24-28 25-24-1-28-25z', '#fff') + szem() + orr(T, 73)],
    macska: ['Cica', hegyes('#8d96a3', '#f3b7bd') + fej('#8d96a3', 28, 25) + von('M50 36v8M43 37l1 6M57 37l-1 6', '#5f6875', 3) + szem() + ut('M46 63h8l-4 5z', '#f08a8a') + von('M50 68q-4 6-8 2M50 68q4 6 8 2M18 60l12 3M18 69l12-1M82 60l-12 3M82 69l-12-1', T, 1.8)],
    kutya: ['Kutya', fej('#e2b877', 27, 28) + ut('M28 38Q8 36 12 68q10 8 16-8zM72 38q20-2 16 30-10 8-16-8z', '#8a5a34') + pofa('#fff', 71) + szem() + orr(T, 66) + ut('M46 77h8v6q-4 5-8 0z', '#f08a8a') + mosoly(74)],
    nyuszi: ['Nyuszi', el(38, 24, 7, 22, '#f1ece6') + el(62, 24, 7, 22, '#f1ece6') + el(38, 24, 3.5, 16, '#f3b7bd') + el(62, 24, 3.5, 16, '#f3b7bd') + fej('#f1ece6', 26, 25) + szem() + pir() + orr('#f08a8a', 65) + ut('M46 71h8v7h-8z', '#fff', `stroke="${T}" stroke-width="1.200"`)],
    bagoly: ['Bagoly', ut('M24 48l-2-20 20 10zM76 48l2-20-20 10z', '#7b5a3c') + fej('#7b5a3c', 28, 29) + kor(39, 56, 12, '#f6e3c5') + kor(61, 56, 12, '#f6e3c5') + kor(40, 56, 5.5, T) + kor(60, 56, 5.500, T) + kor(42, 54, 1.8, '#fff') + kor(62, 54, 1.8, '#fff') + ut('M45 64h10l-5 9z', '#f0a52b')],
    mokus: ['Mókus', ut('M70 88q30-8 24-40-4-20-20-14 10 8 4 24z', '#a9502a') + hegyes('#c4622f', '#f6d3b0', 22) + fej('#c4622f', 25, 26) + ut('M30 66q20-10 40 0-4 20-20 20T30 66z', '#f6d3b0') + szem() + orr(T, 66) + ut('M46 73h8v6h-8z', '#fff', `stroke="${T}" stroke-width="1.200"`)],
    egerke: ['Egérke', kor(24, 38, 15, '#a7adb8') + kor(76, 38, 15, '#a7adb8') + kor(24, 38, 9, '#f3b7bd') + kor(76, 38, 9, '#f3b7bd') + fej('#a7adb8', 25, 25) + szem() + orr('#e0405a', 67) + von('M18 66l14 2M82 66l-14 2M18 74l14-1M82 74l-14-1', T, 1.500) + mosoly(73)],
    malac: ['Malac', ut('M26 48l-4-18 18 8zM74 48l4-18-18 8z', '#e88fa0') + fej('#f5aab8', 28, 27) + szem() + el(50, 67, 10, 7, '#e88fa0') + el(46.500, 67, 2, 3, '#a8485c') + el(53.500, 67, 2, 3, '#a8485c') + mosoly(77)],
    barany: ['Bárány', [[30, 42], [42, 34], [58, 34], [70, 42], [76, 56], [72, 72], [24, 56], [28, 72], [40, 82], [60, 82], [50, 58]].map((p) => kor(p[0], p[1], 12, '#fbf6ec')).join('') + el(20, 56, 9, 5, '#4a4038') + el(80, 56, 9, 5, '#4a4038') + el(50, 62, 18, 21, '#4a4038') + kor(43, 58, 4, '#fff') + kor(57, 58, 4, '#fff') + kor(43, 58, 2, T) + kor(57, 58, 2, T) + mosoly(71, '#fff')],
    csacsi: ['Csacsi', el(34, 24, 7, 20, '#8b8f99', 'transform="rotate(-12 34 24)"') + el(66, 24, 7, 20, '#8b8f99', 'transform="rotate(12 66 24)"') + ut('M44 26h12v18H44z', '#3d4049') + fej('#8b8f99', 24, 28) + el(50, 77, 16, 12, '#d9d6d0') + szem() + kor(45, 75, 2, T) + kor(55, 75, 2, T) + mosoly(81)],
    liba: ['Liba', ut('M34 96V60h32v36z', '#fff') + fej('#fff', 25, 25) + szem() + ut('M36 65q14-8 28 0l-14 14z', '#f07f3c') + von('M40 69h20', '#b8531b', 1.800)],
    ponty: ['Ponty', ut('M76 60l20-18q-6 18 0 36z', '#8d7a2f') + el(48, 60, 34, 24, '#c2a83e') + ut('M34 38q14-14 32 1z', '#8d7a2f') + von('M60 48q-6 6 0 12-6 6 0 12M70 50q-5 5 0 10-5 5 0 10', '#8d7a2f', 2) + szem() + el(48, 71, 6, 4, '#7a3b2b') + von('M38 72q-6 2-8 8M58 72q6 2 8 8', '#8d7a2f', 2)],
    bejgli: ['Bejgli', el(50, 60, 32, 27, '#c07a35') + el(50, 60, 27, 22, '#f3dcab') + von('M50 62q4-6-3-7-9 0-9 8 1 10 13 10 16-1 15-13-2-13-18-12-16 1-17 14 0 8 6 12', '#4a3326', 4) + kor(41, 54, 5, '#fff') + kor(59, 54, 5, '#fff') + kor(41, 54, 2.600, T) + kor(59, 54, 2.600, T) + mosoly(68)],
  };
  const SAPKA = {
    semmi: ['Nincs', ''],
    mikulas: ['Mikulássapka', ut('M26 38Q34 8 62 10q22 4 24 28-8-12-14-12l2 14z', '#c9243f') + kor(86, 39, 6.500, '#fff') + ut('M22 36q28-10 56 0v9q-28-9-56 0z', '#fff', 'stroke="#fff" stroke-width="3" stroke-linejoin="round"')],
    mano: ['Manósapka', ut('M27 40L58 2l15 38z', '#1f8a5b') + ut('M22 38l7 10 7-9 7 8 7-8 7 8 7-8 7 9 7-10q-28-9-56 0z', '#f0b429') + kor(58, 4, 5, '#e0405a')],
    bojtos: ['Bojtos sapka', kor(50, 12, 8, '#fff') + ut('M24 40q0-26 26-26t26 26z', '#2f7fd0') + von('M28 31l5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5', '#fff', 2.500) + ut('M22 36h56v9H22z', '#1c5da3')],
    agancs: ['Agancs', von('M38 36Q26 28 26 8M27 22l-12-4M62 36q12-8 12-28M73 22l12-4', '#8a5a34', 5) + von('M25 42q25-14 50 0', '#c9243f', 4)],
    korona: ['Korona', ut('M26 42l-4-26 15 12L50 8l13 20 15-12-4 26z', '#f7c53b') + kor(50, 34, 3.500, '#c9243f') + kor(36, 36, 2.500, '#2f7fd0') + kor(64, 36, 2.500, '#2f7fd0')],
    cilinder: ['Cilinder', ut('M32 6h36v32H32z', T) + ut('M32 28h36v7H32z', '#c9243f') + ut('M20 36h60v6H20z', T)],
    szakacs: ['Szakácssapka', kor(36, 18, 11, '#fff') + kor(64, 18, 11, '#fff') + kor(50, 13, 13, '#fff') + ut('M32 20h36v22H32z', '#fff') + von('M41 26v10M50 24v12M59 26v10', '#cdd6d8', 2)],
    parti: ['Partisapka', ut('M32 41L50 4l18 37z', '#b678e0') + kor(50, 5, 5, '#f0b429') + kor(46, 24, 3, '#f7c53b') + kor(56, 32, 3, '#46bfd0') + kor(43, 35, 2.500, '#fff')],
    gloria: ['Glória', `<ellipse cx="50" cy="18" rx="21" ry="6.500" fill="none" stroke="#f7c53b" stroke-width="5"/>`],
    masni: ['Masni', ut('M50 32L26 18q-4 14 2 26zM50 32l24-14q4 14-2 26z', '#e0405a') + kor(50, 32, 6, '#a3202f')],
    koszoru: ['Koszorú', [24, 31, 39, 48, 57, 66, 73, 77].map((x, i) => kor(x, [42, 36, 32, 30, 31, 34, 39, 44][i], 6, i % 2 ? '#1f8a5b' : '#2fa56f')).join('') + kor(35, 34, 3, '#e0405a') + kor(52, 30, 3, '#e0405a') + kor(69, 37, 3, '#e0405a')],
    fulvedo: ['Fülvédő', von('M22 56Q22 26 50 26t28 30', '#f0b429', 5) + kor(21, 58, 9, '#e0405a') + kor(79, 58, 9, '#e0405a')],
    fenyo: ['Fenyősapka', ut('M50 0l12 15h-6l10 13h-7l13 14H28l13-14h-7l10-13h-6z', '#1f8a5b') + kor(43, 34, 2.500, '#f0b429') + kor(57, 36, 2.500, '#e0405a') + kor(50, 20, 2.500, '#fff')],
    varazslo: ['Varázslósüveg', ut('M30 40L46 2l24 38z', '#4338a0') + ut('M16 42q34-12 68 0-34 7-68 0z', '#4338a0') + ut('M50 18l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5z', '#f7c53b')],
    cowboy: ['Kalap', ut('M32 36q-2-26 8-26 10 6 20 0 10 0 8 26z', '#a86a32') + ut('M10 34q40 12 80 0-6 12-40 12T10 34z', '#8a5226') + ut('M32 30h36v5H32z', '#c9243f')],
  };
  const EXTRA = {
    semmi: ['Nincs', ''],
    szemuveg: ['Szemüveg', `<g fill="#fff" fill-opacity=".25" stroke="${T}" stroke-width="2.800"><circle cx="39" cy="57" r="8.500"/><circle cx="61" cy="57" r="8.500"/><path d="M47.500 56q2.500-2 5 0M30.500 56l-7-2M69.500 56l7-2"/></g>`],
    napszemuveg: ['Napszemüveg', ut('M26 51h48l-2 5q-1 9-10 9t-10-9h-4q-1 9-10 9t-10-9z', T) + von('M33 55l5 5M57 55l5 5', '#fff', 1.800)],
    szives: ['Szíves szemüveg', ut('M39 66l-9-9q-2-7 4-7 4 0 5 4 1-4 5-4 6 0 4 7zM61 66l-9-9q-2-7 4-7 4 0 5 4 1-4 5-4 6 0 4 7z', '#e0405a')],
    monokli: ['Monokli', `<circle cx="61" cy="57" r="9" fill="#fff" fill-opacity=".25" stroke="#d99a1c" stroke-width="3"/>` + von('M69 62q6 12 2 24', '#d99a1c', 1.800)],
    pirosorr: ['Piros orr', kor(50, 65, 7, '#e0202f') + kor(48, 62.500, 2, '#fff', 'opacity=".7"')],
    bajusz: ['Bajusz', ut('M50 67q-9-6-15 1-4 4-8 0 1 10 12 9 8-1 11-6 3 5 11 6 11 1 12-9-4 4-8 0-6-7-15-1z', '#4a3326')],
    szakall: ['Szakáll', ut('M24 62q-1 36 26 36t26-36q-7 7-14 5-6-4-12 0-6-4-12 0-7 2-14-5z', '#fff') + von('M44 76q6 5 12 0', '#c9243f', 3)],
    sal: ['Sál', ut('M24 80q26 12 52 0l2 10q-28 13-56 0z', '#c9243f') + ut('M60 88l12-3 3 15H62z', '#c9243f') + von('M32 85l-1 7M42 88v7M54 88l1 7', '#fff', 2.500)],
    csokor: ['Csokornyakkendő', ut('M50 90L32 81v18zM50 90l18-9v18z', '#2f7fd0') + kor(50, 90, 4.500, '#1c5da3')],
    fenyfuzer: ['Fényfüzér', von('M20 76q30 26 60 0', '#1f5c45', 2.500) + [[24, 80, '#f0b429'], [34, 87, '#e0405a'], [45, 91, '#5b8def'], [56, 91, '#3fae7d'], [67, 87, '#f0b429'], [76, 80, '#e0405a']].map((p) => kor(p[0], p[1], 4, p[2])).join('')],
    nyaloka: ['Cukorbot', von('M82 96V70q0-9-8-9t-8 8', '#fff', 6) + von('M82 92v-5M82 81v-5M80 66l-3-3', '#e0405a', 6)],
  };
  const kep = (a, szin, m = 48) => {
    const r = (t, k) => (Object.hasOwn(t, k) ? t[k][1] : '');
    return svg(`<circle cx="50" cy="50" r="50" fill="${szin}"/>${r(ALAK, a.alak) || ALAK.csillag[1]}${r(EXTRA, a.extra)}${r(SAPKA, a.sapka)}`, { viewBox: '0 0 100 100', width: m, height: m, class: 'av', 'aria-hidden': 'true' });
  };
  return { ALAK, SAPKA, EXTRA, kep };
})();
const avatarKep = (j, m) => AVATAR.kep(j.avatar, SZINEK[j.szin], m);
