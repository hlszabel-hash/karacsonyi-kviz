// Avatarok. Mindegyik fej középpontja (50,60), sugara kb. 27, így minden kalap és kiegészítő illik rá.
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
  Object.assign(ALAK, {
    ...Object.fromEntries([
      ['lany', 'Lány', '#f6cfa8', '#7a4a24', 'M22 86Q14 28 50 28t28 58q-10 2-10-8V52q-18 0-26-10-2 8-10 12v24q0 10-10 8z', 0], ['fiu', 'Fiú', '#f1c096', '#4a3326', '', 'M23 56q-4-30 28-30 28 0 26 30-6-4-7-12-16 4-30-4-8 4-10 12-3 4-7 4z'],
      ['szoke', 'Szőke lány', '#fbd9bb', '#f2c94c', 'M20 82Q16 26 50 26t30 56q-12 6-12-6V54q-20-2-34-12-2 8-2 34 0 12-12 6z', 0], ['gondor', 'Göndör', '#9a6440', '#2b1c17', 'G', 0],
      ['voros', 'Vörös', '#fbd9bb', '#d9572b', '', 'M22 58q-6-34 28-34 34 0 28 34-6-2-8-14-10 4-14-4-6 8-16 4-8 0-10 8-2 6-8 6z'], ['konty', 'Kontyos', '#d79a6c', '#2b1c17', 'K', 'M24 56q0-30 26-30t26 30q-8-14-26-16-18 2-26 16z'],
      ['nagypapa', 'Nagypapa', '#f1c9a5', '#e9e4dc', '', 'M22 60q-2-14 6-20 0 12-1 20zM78 60q2-14-6-20 0 12 1 20z'], ['kekhaj', 'Kék hajú', '#f6cfa8', '#4d6dff', '', 'M22 54L18 34l12 4 2-16 12 10 8-16 8 15 12-9 1 15 12-3-7 20q-8-10-28-10T22 54z'],
    ].map(([k, nev, b, haj, hat, elol]) => [k, [nev, (hat === 'G' ? [[26, 40], [34, 28], [48, 23], [62, 27], [73, 38], [78, 52], [22, 53]].map((p) => kor(p[0], p[1], 12, haj)).join('') : hat === 'K' ? kor(50, 18, 11, haj) : hat ? ut(hat, haj) : '') + fej(b, 25, 27) + (hat && hat.length > 1 ? ut('M26 52q0-22 24-22t24 22q-16-2-26-10-6 8-22 10z', haj) : '') + (hat === 'G' ? ut('M26 50q4-18 24-18t24 18q-24-10-48 0z', haj) : '') + (elol ? ut(elol, haj) : '') + szem() + pir() + (k === 'nagypapa' ? von('M34 49q6-4 11 0M55 49q5-4 11 0', haj, 4) : '') + mosoly()]])),
    robot: ['Robot', von('M50 32V18', '#8b95ad', 4) + kor(50, 15, 5, '#ff5c72') + '<rect x="24" y="32" width="52" height="54" rx="13" fill="#c3cbdd"/><rect x="31" y="45" width="38" height="20" rx="10" fill="#17261f"/><path d="M18 52h6v16h-6zM76 52h6v16h-6z" fill="#8b95ad"/>' + kor(41, 55, 4.500, '#37d7c4') + kor(59, 55, 4.500, '#37d7c4') + von('M40 75h20M45 72v6M50 72v6M55 72v6', '#17261f', 2)],
    urleny: ['Űrlény', von('M36 38L26 18M64 38l10-20', '#6fd64f', 4) + kor(26, 17, 5, '#c08cff') + kor(74, 17, 5, '#c08cff') + ut('M50 32c24 0 32 16 26 32S58 90 50 90 30 80 24 64s2-32 26-32z', '#7be35a') + el(38, 57, 8, 11, T, 'transform="rotate(-22 38 57)"') + el(62, 57, 8, 11, T, 'transform="rotate(22 62 57)"') + kor(41, 53, 2.500, '#fff') + kor(65, 53, 2.500, '#fff') + mosoly(77)],
    szellem: ['Szellem', ut('M22 92V56a28 28 0 0156 0v36l-9-8-10 8-9-8-9 8-10-8z', '#fff') + el(40, 56, 4.500, 7, T) + el(60, 56, 4.500, 7, T) + el(50, 72, 5, 6, T) + pir()],
    sarkany: ['Sárkány', ut('M30 42L22 16l18 18zM70 42l8-26-18 18z', '#f7e3b0') + ut('M50 20l7 14H43z', '#ff8a45') + fej('#3ecf8e', 28, 28) + pofa('#a8efc9', 73) + szem() + kor(45, 70, 1.800, T) + kor(55, 70, 1.800, T) + von('M41 77q9 6 18 0', T, 2.600) + ut('M44 78l2 5 2-4zM52 79l2 4 2-5z', '#fff')],
    dino: ['Dínó', ut('M24 46l-8-10 14 0-2-14 14 8 6-14 8 14 14-6-4 14 14 2-10 10z', '#ff8a45') + fej('#5cc36b', 29, 27) + pofa('#c7efb8', 73) + szem() + kor(45, 70, 1.600, T) + kor(55, 70, 1.600, T) + mosoly(76)],
    unikornis: ['Unikornis', ut('M46 34L52 2l8 32z', '#ffcd4a') + ut('M26 48L22 26l18 12zM74 48l4-22-18 12z', '#fff') + fej('#fff', 25, 28) + ut('M50 32q-26-2-30 28 10-4 10-14 12 2 20-14z', '#c08cff') + ut('M50 32q-14 0-22 18 14 0 22-18z', '#ff8fb8') + pofa('#ffe0ea', 74) + szem() + pir() + mosoly(76)],
    oroszlan: ['Oroszlán', Array.from({ length: 14 }, (_, i) => kor(Math.round(50 + 29 * Math.cos(i * .449)), Math.round(60 + 28 * Math.sin(i * .449)), 11, i % 2 ? '#b5561f' : '#cf6c28')).join('') + fej('#f2b84b', 25, 24) + pofa('#ffe6ae', 70) + szem() + orr(T, 65) + mosoly(71)],
    tigris: ['Tigris', kerek('#f08a2c', '#fff') + fej('#f08a2c', 29, 27) + pofa('#fff', 71) + von('M50 34v9M42 35l2 7M58 35l-2 7M22 56l9 2M23 66l8-1M78 56l-9 2M77 66l-8-1', T, 3.500) + szem() + orr('#e0405a', 66) + mosoly(72)],
    beka: ['Béka', kor(33, 38, 13, '#5fc24a') + kor(67, 38, 13, '#5fc24a') + fej('#5fc24a', 31, 24) + kor(33, 37, 8, '#fff') + kor(67, 37, 8, '#fff') + kor(34, 38, 4, T) + kor(66, 38, 4, T) + von('M32 66q18 13 36 0', T, 3) + pir()],
    krokodil: ['Krokodil', kor(36, 34, 10, '#3f9d4f') + kor(64, 34, 10, '#3f9d4f') + ut('M24 42q26-12 52 0l6 34q-32 20-64 0z', '#3f9d4f') + kor(36, 34, 4, '#fff') + kor(64, 34, 4, '#fff') + kor(36, 34, 2, T) + kor(64, 34, 2, T) + kor(42, 56, 2, T) + kor(58, 56, 2, T) + von('M22 70q28 12 56 0', T, 2.500) + ut('M30 72l3 7 4-5zM42 75l3 7 4-6zM54 76l3 6 4-7zM65 74l3 5 3-7z', '#fff')],
    capa: ['Cápa', ut('M50 4q16 14 14 32H42q8-14 8-32z', '#5b7fa6') + fej('#6f94bd', 30, 28) + ut('M22 66q28-14 56 0-4 22-28 22T22 66z', '#fff') + szem() + ut('M34 70q16-6 32 0-4 12-16 12T34 70z', '#7a1f2f') + ut('M36 70l4 6 4-7 4 7 4-7 4 7 4-7 4 7 2-6q-16-5-30 0z', '#fff')],
    polip: ['Polip', [24, 37, 50, 63, 76].map((x, i) => von(`M${x} 76q${i % 2 ? 6 : -6} 10 0 18`, '#c0458f', 9)).join('') + fej('#e065b0', 29, 30) + szem() + kor(34, 42, 4, '#f39ad0') + kor(64, 40, 5, '#f39ad0') + kor(50, 37, 3, '#f39ad0') + mosoly()],
    mehecske: ['Méhecske', el(20, 44, 15, 10, '#dff1ff', 'transform="rotate(30 20 44)"') + el(80, 44, 15, 10, '#dff1ff', 'transform="rotate(-30 80 44)"') + von('M40 34L32 16M60 34l8-18', T, 3) + kor(32, 15, 4, T) + kor(68, 15, 4, T) + fej('#ffcd4a') + ut('M26 72q24 10 48 0-3 6-6 9-18 6-36 0-4-3-6-9z', T) + szem() + pir('#ff8a45') + mosoly(66)],
    katica: ['Katica', von('M42 32L36 16M58 32l6-16', T, 3) + fej('#e0303f', 30, 28) + ut('M26 46q24-28 48 0-24 10-48 0z', T) + kor(30, 70, 5, T) + kor(70, 70, 5, T) + kor(41, 41, 3.500, '#fff') + kor(59, 41, 3.500, '#fff') + szem('#17261f') + mosoly(70)],
    csibe: ['Csibe', ut('M46 34q-6-14 4-18 0 6 4 8 4-6 8-4-2 10-10 14z', '#ff8a45') + fej('#ffdf5a', 28, 28) + szem() + ut('M42 64h16l-8 10z', '#ff8a45') + pir('#ff8a45')],
    papagaj: ['Papagáj', ut('M44 34Q36 10 54 6q-2 10 4 12 6-6 10 0-8 6-10 18z', '#ffcd4a') + fej('#e0303f', 28, 29) + el(38, 57, 11, 12, '#fff') + el(62, 57, 11, 12, '#fff') + szem() + ut('M41 62q9-8 18 0 0 14-9 20-9-6-9-20z', '#3a3f55')],
    flamingo: ['Flamingó', fej('#ff8fb8', 26, 28) + ut('M44 34q2-16 12-18-2 8 4 10-2 6-8 10z', '#ff5c92') + szem() + ut('M38 64q12-8 24 0l-6 18q-8 6-10-2z', '#fff') + ut('M45 78l11 0-2 6q-6 4-8-2z', T)],
    lajhar: ['Lajhár', fej('#a88a68', 29, 28) + el(50, 60, 22, 20, '#ead9bd') + el(37, 58, 9, 5.500, '#6b5238', 'transform="rotate(22 37 58)"') + el(63, 58, 9, 5.500, '#6b5238', 'transform="rotate(-22 63 58)"') + szem() + orr(T, 67) + mosoly(73)],
    koala: ['Koala', kor(22, 44, 15, '#97a1b5') + kor(78, 44, 15, '#97a1b5') + kor(22, 45, 8, '#f3c9d5') + kor(78, 45, 8, '#f3c9d5') + fej('#97a1b5', 27, 26) + szem() + el(50, 65, 6, 9, T) + mosoly(78)],
    majom: ['Majom', kor(21, 58, 11, '#7a4a2b') + kor(79, 58, 11, '#7a4a2b') + kor(21, 58, 6, '#e8b98d') + kor(79, 58, 6, '#e8b98d') + fej('#7a4a2b', 28, 28) + kor(40, 56, 12, '#e8b98d') + kor(60, 56, 12, '#e8b98d') + el(50, 73, 18, 13, '#e8b98d') + szem() + kor(47, 67, 1.500, T) + kor(53, 67, 1.500, T) + von('M40 75q10 7 20 0', T, 2.600)],
    sun: ['Süni', ut('M50 22l7 8 9-6 3 10 11-1-1 11 9 4-5 9 7 7-9 6 2 10-11 1-2 9H30l-2-9-11-1 2-10-9-6 7-7-5-9 9-4-1-11 11 1 3-10 9 6z', '#6b4a34') + fej('#ecc9a0', 22, 21) + szem() + orr(T, 66) + pir() + mosoly(73)],
    kaktusz: ['Kaktusz', ut('M32 92V50a18 18 0 0136 0v42zM32 70H22q-9 0-9-10v-8q0-5 5-5t5 5v8h9zM68 64h9v-12q0-5 5-5t5 5v12q0 10-10 10h-9z', '#36a865') + von('M42 38v6M58 38v6M50 34v6M40 84v5M50 82v5M60 84v5', '#d7f5de', 2.500) + szem() + pir('#ff8fb8') + mosoly() + kor(50, 30, 5, '#ff5c92')],
    avokado: ['Avokádó', ut('M50 18c14 0 16 16 22 30 10 22-2 46-22 46S18 70 28 48c6-14 8-30 22-30z', '#3f7d3a') + ut('M50 25c10 0 12 14 17 26 8 18-2 36-17 36S25 69 33 51c5-12 7-26 17-26z', '#dcee9a') + kor(50, 74, 10, '#8a5a34') + szem('#17261f') + mosoly(63)],
    pizza: ['Pizza', ut('M14 32q36-18 72 0L50 98z', '#ffcf57') + ut('M10 34q40-24 80 0l-4 9q-36-20-72 0z', '#c97a34') + kor(34, 50, 6, '#d8392f') + kor(66, 50, 6, '#d8392f') + kor(50, 84, 4, '#d8392f') + kor(44, 60, 3.200, T) + kor(57, 60, 3.200, T) + von('M46 68q5 5 9 0', T, 2.600)],
    fank: ['Fánk', kor(50, 58, 32, '#d99a52') + ut('M50 28c20 0 30 14 29 31q-6 10-12 4-5 10-13 5-8 8-14 0-9 5-12-4-6 4-8-5c0-17 10-31 30-31z', '#ff8fb8') + [[34, 42, '#fff'], [48, 35, '#4d6dff'], [64, 40, '#ffcd4a'], [71, 52, '#37d7c4'], [29, 53, '#ffcd4a']].map((p) => kor(p[0], p[1], 2.500, p[2])).join('') + szem() + mosoly(76)],
    fagyi: ['Fagyi', ut('M28 62h44L50 100z', '#e0a55a') + von('M36 64l20 26M64 64L44 90', '#b5793a', 2) + kor(50, 46, 26, '#ffb3cf') + ut('M24 50q0 14 8 12t9 2 9 0 9 0 9 0 8-14z', '#ffb3cf') + kor(50, 17, 6, '#e0303f') + kor(41, 46, 3.400, T) + kor(59, 46, 3.400, T) + von('M44 56q6 5 12 0', T, 2.600)],
    hold: ['Hold', ut('M62 18a40 40 0 100 76 34 34 0 010-76z', '#ffdf7a') + kor(38, 52, 3.400, T) + von('M34 68q8 6 14-1', T, 2.600) + kor(28, 62, 4, '#ff8a45', 'opacity=".5"')],
    nap: ['Nap', Array.from({ length: 10 }, (_, i) => `<path d="M44 26L50 8l6 18z" fill="#ff9a3d" transform="rotate(${i * 36} 50 60)"/>`).join('') + fej('#ffcd4a', 28, 28) + szem() + pir('#ff8a45') + mosoly()],
    urhajos: ['Űrhajós', kor(50, 58, 34, '#eef1fb') + el(50, 58, 25, 23, '#25306b') + ut('M29 52q6-14 20-16-10 6-14 18z', '#7f97ff') + kor(41, 58, 3.400, '#fff') + kor(59, 58, 3.400, '#fff') + mosoly(68, '#fff') + '<rect x="12" y="50" width="8" height="18" rx="4" fill="#ff5c72"/><rect x="80" y="50" width="8" height="18" rx="4" fill="#ff5c72"/>'],
    ninja: ['Nindzsa', fej('#23263f', 28, 29) + ut('M25 50h50v15H25z', bor) + szem() + ut('M23 42h54v6H23z', '#e0303f') + ut('M76 42l16-6-4 9 6 6-18-3z', '#e0303f')],
    kaloz: ['Kalóz', fej(bor) + ut('M23 48q2-24 27-24t27 24q-27-8-54 0z', '#e0303f') + kor(38, 36, 2.500, '#fff') + kor(52, 32, 2.500, '#fff') + kor(65, 37, 2.500, '#fff') + szem() + ut('M52 50h16v10q-8 8-16 0z', T) + von('M26 46l28 6M66 52l10-6', T, 2.200) + ut('M32 72q18 24 36 0-18 10-36 0z', '#4a3326') + mosoly(70)],
    vampir: ['Vámpír', ut('M16 92L24 60l26 24 26-24 8 32z', '#7a1f2f') + fej('#e6e3f2', 25, 28) + ut('M25 54q-2-26 25-26t25 26q-6-12-14-14l-11 9-11-9q-8 2-14 14z', T) + szem('#c9243f') + von('M42 71q8 5 16 0', T, 2.600) + ut('M43 72l2 6 3-5zM52 73l3 5 2-6z', '#fff')],
    zombi: ['Zombi', fej('#9ccf8a', 27, 28) + ut('M25 48q2-18 25-20 23 2 25 20l-8-6-6 5-7-6-7 6-8-5-6 6z', '#4a5a3a') + kor(40, 57, 6, '#fff') + kor(61, 58, 4.500, '#fff') + kor(40, 57, 2, T) + kor(61, 58, 1.800, T) + von('M40 73h20M44 70v6M50 70v6M56 70v6', T, 2) + von('M62 40l10 6M65 46l5-7', '#5f8a50', 2)],
    boszorkany: ['Boszorkány', ut('M20 88Q18 34 50 32t30 56q-10 4-14-6H34q-4 10-14 6z', '#7a3fb0') + fej('#a8dd8f', 23, 25) + szem() + el(50, 65, 4, 5, '#8cc574') + kor(58, 73, 1.800, '#4a7a3a') + mosoly(75)],
    kiraly: ['Lovag', ut('M22 88V52a28 28 0 0156 0v36q-28 10-56 0z', '#b4bdd2') + ut('M28 50h44v14H28z', T) + kor(41, 57, 3, '#fff') + kor(59, 57, 3, '#fff') + von('M50 64v24M38 72v10M44 72v12M56 72v12M62 72v10', '#7b86a3', 2.500) + ut('M46 26q-10-18 12-22 10 2 14 10-10-2-14 12z', '#e0303f')],
    szornyi: ['Szőrmók', ut('M50 24l6 8 9-5 1 10 11 0-3 10 9 5-7 8 6 8-10 4 1 10-11 0-4 9-8-6-8 6-4-9-11 0 1-10-10-4 6-8-7-8 9-5-3-10 11 0 1-10 9 5z', '#ff7a3d') + kor(50, 54, 13, '#fff') + kor(50, 54, 6, T) + kor(52, 52, 2, '#fff') + ut('M36 72q14 12 28 0-3 13-14 13T36 72z', T) + ut('M42 75l3 5 3-3zM53 77l3 3 3-5z', '#fff')],
  });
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
  Object.assign(SAPKA, {
    baseball: ['Baseballsapka', ut('M25 40q0-26 25-26t25 26z', '#4d6dff') + ut('M50 34q30-2 42 10-20 0-42-2z', '#2f49c9') + kor(50, 14, 3, '#fff') + ut('M43 22h14v11H43z', '#fff')],
    kalozkalap: ['Kalózkalap', ut('M10 40q10-6 16-22 24-12 48 0 6 16 16 22-40 10-80 0z', T) + kor(50, 26, 6, '#fff') + ut('M46 30h8v5h-8z', '#fff') + kor(48, 26, 1.500, T) + kor(52, 26, 1.500, T)],
    viking: ['Vikingsisak', ut('M24 34Q8 28 10 8q12 4 20 18zM76 34q16-6 14-26-12 4-20 18z', '#f3ead6') + ut('M24 42q0-28 26-28t26 28z', '#a3acc4') + ut('M22 38h56v7H22z', '#8a5a34') + ut('M46 14h8v30h-8z', '#8a5a34')],
    diplomas: ['Diplomáskalap', ut('M32 28h36v14q-18 8-36 0z', '#24305e') + ut('M50 10l42 15-42 14L8 25z', '#34427c') + von('M84 27v16', '#ffcd4a', 2.500) + kor(84, 45, 4, '#ffcd4a')],
    szombrero: ['Szombrero', ut('M34 36q0-28 16-28t16 28z', '#ffcd4a') + el(50, 37, 45, 9, '#f2a93b') + von('M36 31q14 5 28 0', '#e0303f', 4) + von('M10 38q40 12 80 0', '#e0303f', 2)],
    fejhallgato: ['Fejhallgató', von('M22 56Q20 24 50 24t28 32', '#24305e', 5) + '<rect x="14" y="48" width="12" height="22" rx="6" fill="#ff5c72"/><rect x="74" y="48" width="12" height="22" rx="6" fill="#ff5c72"/>'],
    viragkoszoru: ['Virágkoszorú', [[25, 42], [36, 34], [50, 31], [64, 34], [75, 42]].map((p, i) => [0, 72, 144, 216, 288].map((f) => `<circle cx="${p[0]}" cy="${p[1] - 4.500}" r="3.600" fill="${['#ff8fb8', '#fff', '#c08cff', '#ffcd4a', '#ff8a45'][i]}" transform="rotate(${f} ${p[0]} ${p[1]})"/>`).join('') + kor(p[0], p[1], 2.600, i === 3 ? '#ff5c72' : '#ffcd4a')).join('')],
    propeller: ['Propelleres sapka', ut('M26 40q0-24 24-24z', '#ff5c72') + ut('M50 16q24 0 24 24H50z', '#ffcd4a') + ut('M26 40h48v4H26z', '#4d6dff') + von('M50 16V8', T, 3) + el(38, 8, 12, 3.500, '#37d7c4') + el(62, 8, 12, 3.500, '#37d7c4')],
    svajci: ['Svájcisapka', ut('M20 34q4-20 36-18 28 2 26 18-10 8-32 6-24 2-30-6z', '#c9243f') + von('M52 16l3-7', '#c9243f', 4)],
    tuzolto: ['Tűzoltósisak', ut('M26 40q0-28 24-28t24 28z', '#e0303f') + ut('M16 40q34-10 68 0v5q-34-7-68 0z', '#b81f2e') + ut('M41 20h18v14l-9 6-9-6z', '#ffcd4a') + ut('M47 8h6v12h-6z', '#ffcd4a')],
    rendor: ['Rendőrsapka', ut('M20 28q30-26 60 0l-8 12H28z', '#24408f') + ut('M28 36h44v6H28z', T) + ut('M28 42q22 10 44 0l-6 7q-16 4-32 0z', T) + kor(50, 26, 5, '#ffcd4a')],
    nyuszifül: ['', ''],
    nyuszifulek: ['Nyuszifül', el(36, 18, 7, 19, '#fff') + el(64, 18, 7, 19, '#fff') + el(36, 18, 3.500, 13, '#ff8fb8') + el(64, 18, 3.500, 13, '#ff8fb8') + von('M25 42q25-14 50 0', '#ff8fb8', 4)],
    cicaful: ['Cicafül', ut('M24 38L26 12l18 16zM76 38l-2-26-18 16z', T) + ut('M29 32l1-12 8 8zM71 32l-1-12-8 8z', '#ff8fb8') + von('M25 40q25-14 50 0', T, 4)],
    ordogszarv: ['Ördögszarv', ut('M28 38Q16 26 24 8q4 14 16 22zM72 38q12-12 4-30-4 14-16 22z', '#e0303f') + von('M27 40q23-13 46 0', T, 3)],
    tarej: ['Punk taréj', ut('M32 40l-4-18 10 6 0-18 10 10 4-16 6 16 10-8-1 16 9-4-6 16q-18-8-38 0z', '#37d7c4')],
    bukosisak: ['Bukósisak', ut('M18 58q-4-46 32-46t32 46l-9 2q-2-20-23-20T27 60z', '#ff8a45') + ut('M44 12h12v28H44z', '#fff')],
    virag: ['Virág', [0, 60, 120, 180, 240, 300].map((f) => `<circle cx="71" cy="25" r="6" fill="#ff5c92" transform="rotate(${f} 71 34)"/>`).join('') + kor(71, 34, 5, '#ffcd4a')],
    urantenna: ['Antennák', von('M38 34L28 10M62 34l10-24', '#c3cbdd', 3) + kor(28, 9, 6, '#7be35a') + kor(72, 9, 6, '#7be35a') + von('M27 40q23-13 46 0', '#c3cbdd', 4)],
  });
  delete SAPKA.nyuszifül;
  const SZEM = {
    semmi: ['Nincs', ''],
    monokli: ['Monokli', `<circle cx="61" cy="57" r="9" fill="#fff" fill-opacity=".25" stroke="#d99a1c" stroke-width="3"/>` + von('M69 62q6 12 2 24', '#d99a1c', 1.800)],
    szives: ['Szíves szemüveg', ut('M39 66l-9-9q-2-7 4-7 4 0 5 4 1-4 5-4 6 0 4 7zM61 66l-9-9q-2-7 4-7 4 0 5 4 1-4 5-4 6 0 4 7z', '#e0405a')],
    napszemuveg: ['Napszemüveg', ut('M26 51h48l-2 5q-1 9-10 9t-10-9h-4q-1 9-10 9t-10-9z', T) + von('M33 55l5 5M57 55l5 5', '#fff', 1.800)],
    szemuveg: ['Szemüveg', `<g fill="#fff" fill-opacity=".25" stroke="${T}" stroke-width="2.800"><circle cx="39" cy="57" r="8.500"/><circle cx="61" cy="57" r="8.500"/><path d="M47.500 56q2.500-2 5 0M30.500 56l-7-2M69.500 56l7-2"/></g>`],
    csillag: ['Csillagszemüveg', [39, 61].map((x) => `<path transform="translate(${x} 57)" d="M0-11l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#ffcd4a" stroke="${T}" stroke-width="1.500"/>`).join('')],
    pixel: ['Menő szemüveg', ut('M22 50h56v5h-4v5h-4v4H56v-4h-4v-5h-4v5h-4v4H30v-4h-4v-5h-4z', T) + ut('M32 55h4v4h-4zM36 51h4v4h-4zM60 55h4v4h-4zM64 51h4v4h-4z', '#fff')],
    haromd: ['3D szemüveg', ut('M24 48h52v17H54l-4-5-4 5H24z', '#fff') + ut('M28 52h17v9H28z', '#e0303f') + ut('M55 52h17v9H55z', '#38cfe0')],
    vr: ['VR-szemüveg', von('M22 56h56', '#3a3f66', 7) + '<rect x="26" y="45" width="48" height="24" rx="9" fill="#23263f"/><path d="M33 52h22" stroke="#37d7c4" stroke-width="4" stroke-linecap="round"/>'],
    buvar: ['Búvárszemüveg', '<rect x="26" y="46" width="48" height="23" rx="11" fill="#9fe4ff" fill-opacity=".55" stroke="#ff8a45" stroke-width="5"/>' + von('M80 72V30', '#ffcd4a', 5)],
    szemkoto: ['Szemkötő', von('M24 44l26 9M66 54l10-8', T, 2.600) + ut('M51 50h18v9q-9 9-18 0z', T)],
    sotet: ['Kerek napszemüveg', kor(39, 57, 9.500, '#ff5c72', 'stroke="#ffcd4a" stroke-width="2.500"') + kor(61, 57, 9.500, '#ff5c72', 'stroke="#ffcd4a" stroke-width="2.500"') + von('M36 53l4 4M58 53l4 4', '#fff', 2)],
    maszk: ['Szuperhősálarc', '<path fill-rule="evenodd" d="M22 48q28 8 56 0 0 20-14 20-8 0-14-8-6 8-14 8-14 0-14-20zM33 57a6 5 0 1012 0 6 5 0 10-12 0zM55 57a6 5 0 1012 0 6 5 0 10-12 0z" fill="#4d6dff"/>'],
  };
  const NYAK = {
    semmi: ['Nincs', ''],
    fenyfuzer: ['Fényfüzér', von('M20 76q30 26 60 0', '#1f5c45', 2.500) + [[24, 80, '#f0b429'], [34, 87, '#e0405a'], [45, 91, '#5b8def'], [56, 91, '#3fae7d'], [67, 87, '#f0b429'], [76, 80, '#e0405a']].map((p) => kor(p[0], p[1], 4, p[2])).join('')],
    csokor: ['Csokornyakkendő', ut('M50 90L32 81v18zM50 90l18-9v18z', '#2f7fd0') + kor(50, 90, 4.500, '#1c5da3')],
    sal: ['Sál', ut('M24 80q26 12 52 0l2 10q-28 13-56 0z', '#c9243f') + ut('M60 88l12-3 3 15H62z', '#c9243f') + von('M32 85l-1 7M42 88v7M54 88l1 7', '#fff', 2.500)],
    nyakkendo: ['Nyakkendő', ut('M44 84h12l-3 6 5 10H42l5-10z', '#e0303f')],
    lanc: ['Aranylánc', von('M28 80q22 26 44 0', '#ffcd4a', 4) + kor(50, 94, 6, '#ffcd4a') + kor(50, 94, 3, '#e09a1c')],
    erem: ['Érem', von('M36 82l14 12 14-12', '#4d6dff', 6) + kor(50, 93, 7, '#ffcd4a') + kor(50, 93, 4, '#f2a93b')],
    viragfuzer: ['Virágfüzér', [[24, 78], [31, 86], [40, 91], [50, 93], [60, 91], [69, 86], [76, 78]].map((p, i) => kor(p[0], p[1], 6, ['#ff5c92', '#ffcd4a', '#c08cff', '#ff8a45'][i % 4]) + kor(p[0], p[1], 2, '#fff')).join('')],
    kendo: ['Kendő', ut('M24 78q26 14 52 0l-4 8-22 14-22-14z', '#ff8a45') + kor(42, 88, 2, '#fff') + kor(52, 92, 2, '#fff') + kor(60, 87, 2, '#fff')],
    gyongy: ['Gyöngysor', [[27, 78], [32, 84], [38, 88], [44, 91], [51, 92], [58, 91], [64, 88], [69, 83], [73, 77]].map((p) => kor(p[0], p[1], 3.500, '#fdf6ff', 'stroke="#c9b8e0" stroke-width="1"')).join('')],
    palast: ['Hősköpeny', ut('M26 76q24 12 48 0l16 24H10z', '#e0303f') + kor(50, 84, 5, '#ffcd4a')],
  };
  const TARS = {
    semmi: ['Nincs', ''],
    nyaloka: ['Cukorbot', von('M82 96V70q0-9-8-9t-8 8', '#fff', 6) + von('M82 92v-5M82 81v-5M80 66l-3-3', '#e0405a', 6)],
    lufi: ['Lufi', von('M84 40q-6 26 0 50', '#fff', 1.600) + el(84, 26, 11, 14, '#ff5c72') + el(80, 21, 3, 5, '#fff', 'opacity=".6"')],
    bogre: ['Bögre', '<rect x="70" y="72" width="18" height="20" rx="4" fill="#fff"/>' + von('M88 77q8 0 7 6t-7 5', '#fff', 3) + ut('M79 87l-5-5q-1-4 2-4l3 2 3-2q3 0 2 4z', '#e0303f') + von('M75 68q-2-4 0-7M82 68q-2-4 0-7', '#fff', 2)],
    kard: ['Kard', ut('M80 38l5-10 5 10v38H80z', '#dfe6f5') + ut('M72 74h26v5H72z', '#ffcd4a') + ut('M82 79h6v14h-6z', '#8a5a34')],
    palca: ['Varázspálca', von('M72 92l14-30', '#4a3326', 4) + ut('M88 44l3 8 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z', '#ffcd4a')],
    gitar: ['Gitár', von('M74 80L96 48', '#6b4423', 5) + kor(72, 84, 11, '#d9762f') + kor(79, 74, 8, '#d9762f') + kor(74, 81, 4, '#3a2214')],
    mikrofon: ['Mikrofon', von('M78 92l5-20', '#3a3f66', 6) + kor(85, 65, 8, '#c3cbdd') + von('M79 62l11 6M82 58l9 9', '#8b95ad', 1.500)],
    serleg: ['Serleg', ut('M70 58h22v10q0 12-11 12T70 68z', '#ffcd4a') + von('M70 62q-7 0-5 6t7 5M92 62q7 0 5 6t-7 5', '#ffcd4a', 3) + ut('M78 79h6v8h-6zM73 87h16v6H73z', '#e09a1c')],
    sziv: ['Szív', ut('M82 88L68 74q-5-12 6-13 6 0 8 6 2-6 8-6 11 1 6 13z', '#ff5c72')],
    kacsa: ['Gumikacsa', el(80, 84, 14, 9, '#ffcd4a') + kor(74, 71, 8, '#ffcd4a') + ut('M67 71l-8 2 8 4z', '#ff8a45') + kor(73, 69, 1.600, T)],
    zaszlo: ['Magyar zászló', von('M72 94V46', '#c3cbdd', 3) + ut('M73 46h24v6H73z', '#ce2939') + ut('M73 52h24v6H73z', '#fff') + ut('M73 58h24v6H73z', '#477050')],
    jegkrem: ['Jégkrém', ut('M80 82h5v14h-5z', '#e8c896') + '<rect x="72" y="54" width="21" height="31" rx="10" fill="#ff8fb8"/><path d="M72 66V64a10 10 0 0121 0v5q-5 5-10 0-6 4-11-3z" fill="#7a4a2b"/>'],
    kontroller: ['Kontroller', ut('M66 76q0-8 8-8h14q8 0 8 8l2 12q-1 6-7 1l-4-5H75l-4 5q-6 5-7-1z', '#3a3f66') + von('M74 73v6M71 76h6', '#fff', 2) + kor(87, 74, 1.800, '#ff5c72') + kor(91, 78, 1.800, '#37d7c4')],
  };
  const sugar = (a, b) => Array.from({ length: 8 }, (_, i) => `<path d="M50 50L40-10h20z" fill="${b}" transform="rotate(${i * 45} 50 50)"/>`).join('').replace(/^/, kor(50, 50, 50, a));
  const HATTER = {
    semmi: ['Saját szín', ''],
    napsugar: ['Napsugár', sugar('#ffb02e', '#ffd36b')], neon: ['Neon', sugar('#a35cff', '#ff5c92')], tenger: ['Tenger', kor(50, 50, 50, '#38cfe0') + ut('M0 62q12-8 25 0t25 0 25 0 25 0v40H0z', '#2f7fe0') + ut('M0 78q12-8 25 0t25 0 25 0 25 0v30H0z', '#24408f')],
    ur: ['Világűr', kor(50, 50, 50, '#1b1f52') + [[18, 30], [30, 14], [78, 22], [88, 44], [12, 56], [60, 8], [84, 72], [22, 80]].map((p, i) => kor(p[0], p[1], 1 + i % 3 * .6, '#fff')).join('') + kor(82, 24, 8, '#ff8a45') + von('M70 28q12 2 24-8', '#ffcd4a', 2)],
    potty: ['Pöttyös', kor(50, 50, 50, '#ff8fb8') + Array.from({ length: 25 }, (_, i) => kor(10 + i % 5 * 20, 10 + Math.floor(i / 5) * 20, 4, '#fff')).join('')],
    csik: ['Csíkos', kor(50, 50, 50, '#37d7c4') + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${i * 28 - 40} 110L${i * 28 + 20}-10h12L${i * 28 - 28} 110z" fill="#1c9c94"/>`).join('')],
    szivarvany: ['Szivárvány', ['#ff5c72', '#ff8a45', '#ffcd4a', '#3ecf8e', '#4d6dff', '#a35cff'].map((c, i) => kor(50, 100, 100 - i * 13, c)).join('')],
    konfetti: ['Konfetti', kor(50, 50, 50, '#fff4df') + Array.from({ length: 30 }, (_, i) => `<rect x="${i * 37 % 100}" y="${i * 53 % 100}" width="7" height="3.500" fill="${['#ff5c72', '#4d6dff', '#ffcd4a', '#37d7c4', '#a35cff'][i % 5]}" transform="rotate(${i * 47} ${i * 37 % 100} ${i * 53 % 100})"/>`).join('')],
    lang: ['Lángok', kor(50, 50, 50, '#7a1f2f') + ut('M0 100V50q10 8 12-14 10 10 14-12 12 12 14-8 10-4 10-16 14 8 16 24 8-2 10-10 10 12 10 24 8-2 14-8v70z', '#ff8a45') + ut('M10 100V70q10 4 14-12 10 10 18-10 8 10 14-6 10 6 12 18 8-2 12-8 8 14 10 20v28z', '#ffcd4a')],
    ho: ['Hóesés', kor(50, 50, 50, '#5c86ff') + Array.from({ length: 22 }, (_, i) => kor(i * 41 % 100, i * 29 % 100, 1.500 + i % 3, '#fff')).join('')],
    sakk: ['Kockás', kor(50, 50, 50, '#f6f7ff') + Array.from({ length: 18 }, (_, i) => `<path d="M${(i % 3) * 34 + (Math.floor(i / 3) % 2) * 17} ${Math.floor(i / 3) * 17}h17v17h-17z" fill="#23263f"/>`).join('')],
    dzsungel: ['Dzsungel', kor(50, 50, 50, '#1f7a4d') + [[10, 20, 40], [90, 20, -40], [6, 60, 70], [94, 60, -70], [20, 92, 120], [80, 92, -120], [50, 4, 0]].map((p, i) => el(p[0], p[1], 8, 22, i % 2 ? '#3ecf8e' : '#2aa564', `transform="rotate(${p[2]} ${p[0]} ${p[1]})"`)).join('')],
  };
  const EXTRA = {
    semmi: ['Nincs', ''],
    nyelv: ['Kinyújtott nyelv', von('M41 70q9 6 18 0', T, 2.800) + ut('M46 72h9v8q-4.500 6-9 0z', '#ff5c72')],
    rozsa: ['Rúzs', ut('M41 71q5-5 9-2 4-3 9 2-9 9-18 0z', '#e0304f')], szeplo: ['Szeplők', [[32, 63], [36, 67], [30, 68], [68, 63], [64, 67], [70, 68]].map((p) => kor(p[0], p[1], 1.500, '#a8602f')).join('')],
    tapasz: ['Ragtapasz', '<g transform="rotate(-28 66 68)"><rect x="57" y="64" width="18" height="8" rx="4" fill="#e8b98d"/><rect x="63" y="64" width="6" height="8" fill="#f6dcc0"/></g>'],
    konny: ['Könnycsepp', ut('M65 62q6 8 0 12-6-4 0-12z', '#38cfe0')], festek: ['Harci festés', von('M27 63h12M28 69h11M61 63h12M61 69h11', '#e0303f', 3.500)],
    kecske: ['Kecskeszakáll', ut('M42 80q8 4 16 0-2 16-8 16t-8-16z', '#4a3326')], ragyog: ['Csillám', [[28, 66], [72, 66]].map((p) => `<path transform="translate(${p[0]} ${p[1]})" d="M0-7l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffcd4a"/>`).join('')],
    rago: ['Rágó', kor(52, 74, 10, '#ff8fb8') + kor(49, 71, 2.500, '#fff', 'opacity=".8"')],
    pirosorr: ['Piros orr', kor(50, 65, 7, '#e0202f') + kor(48, 62.500, 2, '#fff', 'opacity=".7"')],
    bajusz: ['Bajusz', ut('M50 67q-9-6-15 1-4 4-8 0 1 10 12 9 8-1 11-6 3 5 11 6 11 1 12-9-4 4-8 0-6-7-15-1z', '#4a3326')],
    szakall: ['Szakáll', ut('M24 62q-1 36 26 36t26-36q-7 7-14 5-6-4-12 0-6-4-12 0-7 2-14-5z', '#fff') + von('M44 76q6 5 12 0', '#c9243f', 3)],
  };
  const KEPTAR = SZERVER.replace('/functions/v1/kviz', '/storage/v1/object/public/avatarok/');
  const kep = (a, szin, m = 48) => {
    if (a.kep) return h('img', { class: 'av', src: KEPTAR + a.kep, width: m, height: m, alt: '' }); // rajzoltatott karakter
    const r = (t, k) => (k && Object.hasOwn(t, k) ? t[k][1] : ''), id = 'av' + Math.random().toString(36).slice(2, 9);
    return svg(`<defs><clipPath id="${id}"><circle cx="50" cy="50" r="50"/></clipPath></defs><g clip-path="url(#${id})"><circle cx="50" cy="50" r="50" fill="${szin}"/>${r(HATTER, a.hatter)}</g>${a.nyak === 'palast' ? r(NYAK, a.nyak) : ''}${r(ALAK, a.alak) || ALAK.csillag[1]}${a.nyak === 'palast' ? '' : r(NYAK, a.nyak)}${r(EXTRA, a.extra)}${r(SZEM, a.szem)}${r(SAPKA, a.sapka)}${r(TARS, a.tars)}`, { viewBox: '0 0 100 100', width: m, height: m, class: 'av', 'aria-hidden': 'true' });
  };
  return { ALAK, SAPKA, SZEM, EXTRA, NYAK, TARS, HATTER, kep };
})();
const avatarKep = (j, m) => AVATAR.kep(j.avatar, SZINEK[j.szin], m);
