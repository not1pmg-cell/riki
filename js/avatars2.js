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
  const brand = () => (window.CFG && CFG.BRAND) || 'RIKI';
  function botKind(name) {
    if (name === brand() + ' Gift' || name === 'PvP') return 'gift';
    if (name === 'Ice') return 'ice';
    if (name === 'Fire') return 'fire';
    return null;
  }

  // ---------- Anonymous mode: hayvonlar (bir xil fon) ----------
  const ANIM = {
    Gazelle: '🦌', Otter: '🦦', Fox: '🦊', Panda: '🐼', Koala: '🐨', Tiger: '🐯', Lion: '🦁', Owl: '🦉',
    Penguin: '🐧', Dolphin: '🐬', Wolf: '🐺', Rabbit: '🐰', Frog: '🐸', Hamster: '🐹', Raccoon: '🦝', Flamingo: '🦩',
    Parrot: '🦜', Turtle: '🐢', Bear: '🐻', Monkey: '🐵', Unicorn: '🦄', Hedgehog: '🦔', Whale: '🐳', Butterfly: '🦋'
  };
  window.ANON_ANIMALS = ANIM;
  const ANON_RE = new RegExp('^[A-Z][a-z]+ (' + Object.keys(ANIM).join('|') + ') \\d{3}$');

  window.AVHOOK = function (name, cls) {
    name = String(name || '');
    const k = botKind(name);
    if (k) return `<span class="av bot rbav rb-${k} ${cls || ''}">${RB[k]}<i class="bb">BOT</i></span>`;
    const m = name.match(ANON_RE);
    if (m) return `<span class="av anav ${cls || ''}"><i>${ANIM[m[1]]}</i></span>`;
    return '';
  };
  window.ROBOT_SVG = RB;
})();
