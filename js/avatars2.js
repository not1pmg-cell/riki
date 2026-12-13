// =====================================================================
//  Avatarlar: uy botlari (RIKI Gift / Ice / Fire robotlari) va
//  Anonymous mode — "Royal Gazelle 859" kabi nom + hayvon rasmi, bir xil fon.
//  app.js dagi avHTML() shu yerdagi AVHOOK ni birinchi chaqiradi.
// =====================================================================
(function () {
  // ---------- robotlar (o'zimiz chizgan SVG) ----------
  const robot = (id, o) => `<svg class="rbt" viewBox="0 0 64 64" aria-hidden="true"><defs>
<linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.h1}"/><stop offset="1" stop-color="${o.h2}"/></linearGradient>
<radialGradient id="${id}e" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="${o.eye}"/><stop offset="1" stop-color="${o.eye}" stop-opacity="0"/></radialGradient></defs>
<circle cx="32" cy="32" r="32" fill="${o.bg}"/>
${o.top}
<rect x="9" y="27" width="6" height="12" rx="3" fill="${o.h2}"/><rect x="49" y="27" width="6" height="12" rx="3" fill="${o.h2}"/>
<rect x="13" y="19" width="38" height="29" rx="11" fill="url(#${id}h)"/>
<rect x="17" y="25" width="30" height="16" rx="8" fill="${o.vis}"/>
<circle cx="25.5" cy="33" r="5" fill="url(#${id}e)"/><circle cx="38.5" cy="33" r="5" fill="url(#${id}e)"/>
<rect x="23.5" y="31.6" width="4" height="2.8" rx="1.4" fill="#fff"/><rect x="36.5" y="31.6" width="4" height="2.8" rx="1.4" fill="#fff"/>
<path d="M27 44.5h10" stroke="${o.vis}" stroke-width="2" stroke-linecap="round"/>
<path d="M18 56c2-5 7-8 14-8s12 3 14 8" fill="${o.h2}"/>${o.chest || ''}</svg>`;

  const BOW = '<path d="M32 18c-4-7-11-7-11-3s7 4 11 3zM32 18c4-7 11-7 11-3s-7 4-11 3z" fill="#c4b5fd"/><circle cx="32" cy="18" r="2.6" fill="#ede9fe"/>';
  const ICEC = '<path d="M32 4v15M25 8l7 5 7-5M26 15l6-3 6 3" stroke="#e0f7ff" stroke-width="2.4" stroke-linecap="round" fill="none"/>';
  const FLM = '<path d="M32 3c2 5 8 7 8 13a8 8 0 0 1-16 0c0-3 1.5-5 3.5-6.5 0 3 1.5 4.5 3 4.5 0-5-1-8 1.5-11z" fill="#ffc24a"/><path d="M32 10c1 2.5 4 3.5 4 6.5a4 4 0 0 1-8 0c0-2 1.2-3 2.3-3.8.2 1.4.9 2.3 1.7 2.3 0-2.4-.5-3.5 0-5z" fill="#fff1b8"/>';

  const RB = {
    gift: robot('rg', { bg: '#17122b', h1: '#9a6bff', h2: '#5b30c9', vis: '#1c1238', eye: '#b794ff', top: BOW,
      chest: '<rect x="27" y="50" width="10" height="8" rx="1.5" fill="#c4b5fd"/><path d="M32 50v8M27 53.5h10" stroke="#5b30c9" stroke-width="1.6"/>' }),
    ice: robot('ri', { bg: '#0f3346', h1: '#f2fdff', h2: '#8fd8ea', vis: '#0e4d63', eye: '#5ee0ff', top: ICEC }),
    fire: robot('rf', { bg: '#3a130b', h1: '#ff9d3c', h2: '#c2410c', vis: '#3d1208', eye: '#ffd166', top: FLM })
  };
  // Bot avatarlari — Epic skrinshotlaridan kesilgan robotlar (PvP binafsha, Ice ko'k, Fire olovrang)
  const BANAV = {
    gift: '<img class="rbt" src="assets/riki/bots/pvp.png" alt="">',
    ice: '<img class="rbt" src="assets/riki/bots/ice.png" alt="">',
    fire: '<img class="rbt" src="assets/riki/bots/fire.png" alt="">'
  };
  const brand = () => (window.CFG && CFG.BRAND) || 'RIKI';
  function botKind(name) {
    if (name === brand() + ' Gift' || name === 'PvP') return 'gift';
    if (name === 'Ice') return 'ice';
    if (name === 'Fire') return 'fire';
    return null;
  }

  // ---------- Anonymous mode: tekis vektor hayvon boshlari, bir xil uslubdagi fon ----------
  const E = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c || '#1f2430'}"/>`;
  const EYES = (y, r, c) => E(25, y, r, c) + E(39, y, r, c) + E(26.2, y - 1.2, r * .35, '#fff') + E(40.2, y - 1.2, r * .35, '#fff');
  const HEAD = (c, extra) => `<ellipse cx="32" cy="36" rx="17" ry="15.5" fill="${c}"/>${extra || ''}`;
  const A = {
    Cat: () => `<path d="M17 30 19 13l11 9zM47 30 45 13l-11 9z" fill="#f3d6ff"/><path d="M20 26 21 17l6 5zM44 26 43 17l-6 5z" fill="#f9a8d4"/>` + HEAD('#f3d6ff') + EYES(35, 3.4) + '<path d="M30 41l2 2 2-2z" fill="#f472b6"/><path d="M32 43c-1 2-3 2-4 1M32 43c1 2 3 2 4 1" stroke="#1f2430" stroke-width="1.2" fill="none" stroke-linecap="round"/>',
    Fox: () => `<path d="M16 32 18 12l13 10zM48 32 46 12 33 22z" fill="#f97316"/><path d="M20 27 21 17l6 5zM44 27 43 17l-6 5z" fill="#fff3e0"/>` + HEAD('#f97316', '<path d="M15 38c6 0 11 3 17 11 6-8 11-11 17-11-2 7-8 13-17 13S17 45 15 38z" fill="#fff7ed"/>') + EYES(34, 3) + E(32, 45, 2.4),
    Panda: () => E(19, 22, 6) + E(45, 22, 6) + HEAD('#fafafa') + '<ellipse cx="25" cy="35" rx="5" ry="6" fill="#1f2430" transform="rotate(-20 25 35)"/><ellipse cx="39" cy="35" rx="5" ry="6" fill="#1f2430" transform="rotate(20 39 35)"/>' + E(25.5, 34, 1.8, '#fff') + E(38.5, 34, 1.8, '#fff') + E(32, 42, 2.4),
    Bear: () => E(19, 23, 6, '#a16207') + E(45, 23, 6, '#a16207') + E(19, 23, 3, '#fcd9a8') + E(45, 23, 3, '#fcd9a8') + HEAD('#b45309') + '<ellipse cx="32" cy="42" rx="7" ry="5.5" fill="#fcd9a8"/>' + EYES(33, 2.8) + E(32, 40, 2.3),
    Rabbit: () => '<ellipse cx="24" cy="15" rx="4.5" ry="12" fill="#f1f5f9"/><ellipse cx="40" cy="15" rx="4.5" ry="12" fill="#f1f5f9"/><ellipse cx="24" cy="16" rx="2" ry="8" fill="#fbcfe8"/><ellipse cx="40" cy="16" rx="2" ry="8" fill="#fbcfe8"/>' + HEAD('#f1f5f9') + EYES(35, 3) + '<path d="M30 41l2 2 2-2z" fill="#f472b6"/>' + E(22, 41, 2.6, '#fbcfe8') + E(42, 41, 2.6, '#fbcfe8'),
    Owl: () => '<path d="M17 26 20 16l7 6zM47 26 44 16l-7 6z" fill="#7c5a3a"/>' + HEAD('#8b6b4a') + E(25, 34, 7, '#fef3c7') + E(39, 34, 7, '#fef3c7') + EYES(34, 3.4) + '<path d="M30 39l2 5 2-5z" fill="#f59e0b"/>',
    Frog: () => E(23, 24, 7, '#4ade80') + E(41, 24, 7, '#4ade80') + E(23, 24, 4.5, '#fff') + E(41, 24, 4.5, '#fff') + E(23, 24.5, 2.6) + E(41, 24.5, 2.6) + HEAD('#4ade80') + '<path d="M22 40c5 5 15 5 20 0" stroke="#166534" stroke-width="2" fill="none" stroke-linecap="round"/>' + E(20, 38, 2.4, '#f9a8d4') + E(44, 38, 2.4, '#f9a8d4'),
    Ghost: () => '<path d="M16 50V32a16 16 0 0 1 32 0v18l-5.3-4-5.3 4-5.4-4-5.3 4-5.4-4z" fill="#1e3a3a"/>' + '<ellipse cx="26" cy="33" rx="3.2" ry="4.4" fill="#9ae6b4"/><ellipse cx="38" cy="33" rx="3.2" ry="4.4" fill="#9ae6b4"/>',
    Raccoon: () => '<path d="M17 28 19 14l10 8zM47 28 45 14l-10 8z" fill="#6b7280"/>' + HEAD('#9ca3af') + '<path d="M14 34c6-5 12-5 18 0 6-5 12-5 18 0-4 4-10 5-18 1-8 4-14 3-18-1z" fill="#1f2430"/>' + E(25, 34, 2, '#fff') + E(39, 34, 2, '#fff') + '<ellipse cx="32" cy="43" rx="6" ry="4.5" fill="#f3f4f6"/>' + E(32, 41.5, 2),
    Penguin: () => HEAD('#1f2937', '<path d="M20 40c0-10 5-14 12-14s12 4 12 14c0 5-5 9-12 9s-12-4-12-9z" fill="#f8fafc"/>') + EYES(35, 2.6) + '<path d="M29 40h6l-3 4z" fill="#f59e0b"/>',
    Tiger: () => E(20, 22, 5.5, '#f59e0b') + E(44, 22, 5.5, '#f59e0b') + HEAD('#f59e0b', '<path d="M32 21v6M27 22l1 5M37 22l-1 5M16 34h5M16 39h4M48 34h-5M48 39h-4" stroke="#1f2430" stroke-width="2" stroke-linecap="round"/><ellipse cx="32" cy="43" rx="8" ry="5.5" fill="#fff7ed"/>') + EYES(34, 2.8) + E(32, 41, 2.2),
    Koala: () => E(17, 27, 8, '#9ca3af') + E(47, 27, 8, '#9ca3af') + E(17, 27, 4.5, '#f3f4f6') + E(47, 27, 4.5, '#f3f4f6') + HEAD('#9ca3af') + EYES(34, 2.6) + '<ellipse cx="32" cy="41" rx="4" ry="5.5" fill="#374151"/>',
    Raven: () => HEAD('#334155', '<path d="M32 38l12 4-12 5z" fill="#facc15"/>') + EYES(33, 3, '#0f172a') + E(25.5, 32, 1.1, '#fff') + E(39.5, 32, 1.1, '#fff') + '<path d="M20 22c4-4 8-5 12-5 5 0 9 2 12 6" stroke="#1e293b" stroke-width="3" fill="none" stroke-linecap="round"/>',
    Gazelle: () => '<path d="M24 22c-3-5-3-10 0-14M40 22c3-5 3-10 0-14" stroke="#78350f" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="17" cy="28" rx="6" ry="3.2" fill="#d97706" transform="rotate(-25 17 28)"/><ellipse cx="47" cy="28" rx="6" ry="3.2" fill="#d97706" transform="rotate(25 47 28)"/>' + HEAD('#d97706', '<ellipse cx="32" cy="44" rx="7" ry="5" fill="#fef3c7"/>') + EYES(34, 2.8) + E(32, 42.5, 2)
  };
  // ---- Epic uslubi (foydalanuvchi skrinshotlari): rangli doira fonida bir rangli tekis personaj (mushuk-boyo'g'li, kosmonavt,
  // robot, ayiq, arvoh, o'zga sayyoralik, shilimshiq, tulki) — 8 shakl × 8 rang = 64 xil; nom xeshiga qarab tanlanadi
  const GL = {
    owl: (c, d) => `<path d="M19 22 22 10l8 9M45 22 42 10l-8 9" fill="${c}"/><ellipse cx="32" cy="33" rx="15" ry="14" fill="${c}"/><circle cx="25.5" cy="31" r="5.2" fill="${d}"/><circle cx="38.5" cy="31" r="5.2" fill="${d}"/><circle cx="25.5" cy="31" r="2.6" fill="${c}"/><circle cx="38.5" cy="31" r="2.6" fill="${c}"/><path d="M30 39l2 3 2-3z" fill="${d}"/><path d="M22 47h20" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
    astro: (c, d) => `<circle cx="32" cy="29" r="15" fill="${c}"/><rect x="19.5" y="23" width="25" height="12" rx="6" fill="${d}"/><circle cx="39.5" cy="27" r="1.8" fill="${c}" opacity=".9"/><path d="M24 43h16l3 8H21z" fill="${c}"/>`,
    robot: (c, d) => `<path d="M32 9v7" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/><circle cx="32" cy="8.5" r="2.6" fill="${c}"/><rect x="18" y="16" width="28" height="26" rx="5" fill="${c}"/><rect x="23" y="24" width="5" height="5" rx="1" fill="${d}"/><rect x="36" y="24" width="5" height="5" rx="1" fill="${d}"/><path d="M26 35h12" stroke="${d}" stroke-width="2.2" stroke-linecap="round"/><rect x="14.5" y="25" width="3.5" height="9" rx="1.6" fill="${c}"/><rect x="46" y="25" width="3.5" height="9" rx="1.6" fill="${c}"/><rect x="26" y="44" width="12" height="7" rx="2" fill="${c}"/>`,
    bear: (c, d) => `<circle cx="20" cy="21" r="6" fill="${c}"/><circle cx="44" cy="21" r="6" fill="${c}"/><circle cx="32" cy="33" r="15" fill="${c}"/><circle cx="26" cy="30" r="2.4" fill="${d}"/><circle cx="38" cy="30" r="2.4" fill="${d}"/><ellipse cx="32" cy="38" rx="5.5" ry="4.2" fill="${d}" opacity=".35"/><ellipse cx="32" cy="36.5" rx="2.6" ry="1.9" fill="${d}"/>`,
    ghost: (c, d) => `<path d="M17 50V31a15 15 0 0 1 30 0v19l-5-3.5-5 3.5-5-3.5-5 3.5-5-3.5z" fill="${c}"/><ellipse cx="26" cy="31" rx="3" ry="4.2" fill="${d}"/><ellipse cx="38" cy="31" rx="3" ry="4.2" fill="${d}"/><ellipse cx="32" cy="40" rx="2.6" ry="1.8" fill="${d}"/>`,
    alien: (c, d) => `<path d="M32 13c11 0 17 8 17 16 0 10-9 20-17 20s-17-10-17-20c0-8 6-16 17-16z" fill="${c}"/><path d="M20 28c4-1 8 1 9 6-4 1-8-1-9-6zM44 28c-4-1-8 1-9 6 4 1 8-1 9-6z" fill="${d}"/><path d="M29 42h6" stroke="${d}" stroke-width="2" stroke-linecap="round"/>`,
    slime: (c, d) => `<path d="M32 12c6 8 16 15 16 25a16 13 0 0 1-32 0c0-10 10-17 16-25z" fill="${c}"/><circle cx="26.5" cy="36" r="3" fill="${d}"/><circle cx="37.5" cy="36" r="3" fill="${d}"/><path d="M28 43c2.5 2 5.5 2 8 0" stroke="${d}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    fox: (c, d) => `<path d="M17 30 18 11l12 11zM47 30 46 11 34 22z" fill="${c}"/><path d="M16 29c2-7 8-10 16-10s14 3 16 10c-2 9-9 17-16 19-7-2-14-10-16-19z" fill="${c}"/><circle cx="25" cy="31" r="2.5" fill="${d}"/><circle cx="39" cy="31" r="2.5" fill="${d}"/><path d="M30 40h4l-2 3z" fill="${d}"/>`
  };
  const GLK = Object.keys(GL);
  // [fon 1, fon 2, personaj rangi, ko'z/detal rangi]
  const PAL2 = [['#58b947', '#2f7d2b', '#f4c6f0', '#2f6b28'], ['#3fae94', '#1c6b5b', '#f8dccb', '#1c6b5b'], ['#b94fdc', '#6a1f8e', '#f7d2e4', '#6a1f8e'],
    ['#f5b566', '#c97a2a', '#5a2c7c', '#f5c98a'], ['#5d97b8', '#2b5b77', '#cfd0ff', '#2b5b77'], ['#8fe26f', '#3fa33a', '#f2ffe6', '#2f6e2b'],
    ['#62e294', '#27a35b', '#1d5c3a', '#9af0bd'], ['#e26c9f', '#992c5d', '#ffe2ef', '#992c5d']];
  const hsh = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) } return h >>> 0 };
  const anonSvg = (name) => {
    const h = hsh(name), g = GLK[h % GLK.length], [b1, b2, c, d] = PAL2[(h >>> 4) % PAL2.length], id = 'ag' + (h % 100000);
    return `<svg class="anv" viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="${id}" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></radialGradient></defs>
<circle cx="32" cy="32" r="32" fill="url(#${id})"/><path d="M-4 40 40 -4M8 68 68 8" stroke="#fff" stroke-opacity=".07" stroke-width="7"/><g transform="translate(32 33) scale(1.14) translate(-32 -32)">${GL[g](c, d)}</g></svg>`;
  };
  const SPY = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M3 11h18M6 11l1.5-5h9L18 11"/><circle cx="8" cy="16" r="2.5"/><circle cx="16" cy="16" r="2.5"/><path d="M10.5 16h3"/></svg>';
  // yashirin nom: Sifat + Ot (+ 3 xonali son) — "Royal Gazelle 859", "Dreamy Titan", "Ivory Tempest 210"
  const ADJ = ['Royal', 'Dreamy', 'Brave', 'Honey', 'Misty', 'Ivory', 'Ruby', 'Loyal', 'Sunny', 'Amber', 'Vivid', 'Cosmic', 'Jolly', 'Velvet', 'Giddy',
    'Spicy', 'Jazzy', 'Cobalt', 'Cozy', 'Polar', 'Swift', 'Lucky', 'Silent', 'Golden', 'Silver', 'Crimson', 'Lunar', 'Frosty', 'Mighty', 'Wild', 'Rainy', 'Stormy', 'Clever', 'Happy', 'Shy', 'Neon'];
  const NOUN = ['Gazelle', 'Titan', 'Nova', 'Nebula', 'Galaxy', 'Tempest', 'Weasel', 'Wizard', 'Viking', 'Raven', 'Hawk', 'Falcon', 'Phoenix', 'Comet', 'Otter',
    'Fox', 'Panda', 'Koala', 'Tiger', 'Lion', 'Owl', 'Penguin', 'Wolf', 'Rabbit', 'Frog', 'Raccoon', 'Bear', 'Cat', 'Ranger', 'Knight', 'Pilot', 'Rocket', 'Meteor', 'Orbit', 'Pixel', 'Ninja', 'Samurai', 'Dragon', 'Golem', 'Sprite'];
  window.ANON_ADJ = ADJ; window.ANON_NOUN = NOUN;
  const ANON_RE = new RegExp('^(' + ADJ.join('|') + ') (' + NOUN.join('|') + ')( \\d{3})?$');
  window.ANON_ANIMALS = A;
  window.anonAvatar = name => ANON_RE.test(String(name || '')) ? anonSvg(name) : '';
  window.ANON_SPY = SPY;
  window.anonNameFor = seed => { const h = hsh('anon:' + seed); return ADJ[h % ADJ.length] + ' ' + NOUN[(h >>> 6) % NOUN.length] + ((h >>> 12) % 2 ? ' ' + (100 + (h >>> 13) % 900) : '') };

  window.AVHOOK = function (name, cls) {
    name = String(name || '');
    const k = botKind(name);
    if (k) return `<span class="av bot rbav rb-${k} ${cls || ''}">${BANAV[k]}<i class="bb">BOT</i></span>`;
    if (ANON_RE.test(name)) return `<span class="av anav ${cls || ''}">${anonSvg(name)}<i class="spy">${SPY}</i></span>`;
    return '';
  };
  window.ROBOT_SVG = RB;
})();
