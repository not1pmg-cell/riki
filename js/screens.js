// =====================================================================
//  v5 — videodagi ekranlar: Rocket, qutilar, Daily Box, Top Up, Earn,
//  Giveaways, Leaderboard, Invite, Backpack, VIP, Provably Fair tarix
// =====================================================================
(function () {
'use strict';
const CUR = CFG.CUR || 'GRAM';
const BRAND = CFG.BRAND || 'RIKI';
const GBOT = 'buyernewss';   // Send gift → https://t.me/buyernewss (foydalanuvchi ko'rsatmasi K)
const $id = id => document.getElementById(id);
const svgI = p => `<svg class="ic" viewBox="0 0 24 24">${p}</svg>`;
const IC = {
  wifi: svgI('<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>'),
  gear: svgI('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  back: svgI('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  globe: svgI('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9s1.3-6.3 3.8-9z"/>'),
  box: svgI('<path d="M12 2.5 3.5 7v10l8.5 4.5 8.5-4.5V7z"/><path d="M3.5 7 12 11.5 20.5 7M12 11.5v10"/>'),
  wallet: svgI('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M16 12h2M3 9h13"/>'),
  coin: svgI('<circle cx="12" cy="12" r="8"/><path d="M9 9h5a2 2 0 0 1 0 4H9v-4zm0 4h6M10 7v10"/>'),
  star: '<svg class="ic" viewBox="0 0 24 24" style="fill:currentColor;stroke:none"><path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.3L12 17.1l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/></svg>',
  gift: svgI('<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-2-4-6-4-6-1.5S9 8 12 8zM12 8c2-4 6-4 6-1.5S15 8 12 8z"/>'),
  ext: svgI('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
  spark: svgI('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>'),
  logout: svgI('<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H4"/>'),
  copy: svgI('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'),
  shield: svgI('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
  down: svgI('<path d="M6 9l6 6 6-6"/>'),
  up: svgI('<path d="M6 15l6-6 6 6"/>'),
  clock: svgI('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  trophy: svgI('<path d="M8 21h8M12 16.5V21M7 3.5h10V9a5 5 0 0 1-10 0z"/><path d="M7 5.5H4c0 2.6 1.4 4 3.2 4.4M17 5.5h3c0 2.6-1.4 4-3.2 4.4"/>'),
  help: svgI('<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01"/>'),
  info: svgI('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>'),
  refresh: svgI('<path d="M20 11a8 8 0 0 0-14.6-4.4M4 13a8 8 0 0 0 14.6 4.4"/><path d="M5 3v4h4M19 21v-4h-4"/>'),
  users: svgI('<circle cx="9" cy="8" r="3.6"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M15.5 4.6a3.6 3.6 0 0 1 0 6.8M21.5 20c0-2.8-1.6-4.8-4-5.6"/>'),
  share: svgI('<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>'),
  lock: svgI('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  trend: svgI('<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>'),
  plinko: svgI('<circle cx="12" cy="5" r="1.4"/><circle cx="8" cy="10" r="1.4"/><circle cx="16" cy="10" r="1.4"/><circle cx="4" cy="15" r="1.4"/><circle cx="12" cy="15" r="1.4"/><circle cx="20" cy="15" r="1.4"/><path d="M3 20h18"/>'),
  cal: svgI('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
  flame: svgI('<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-9z"/>'),
  bolt: svgI('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
  shuffle: svgI('<path d="M3 7h3c4 0 6 10 10 10h5M3 17h3c1.5 0 2.7-1.4 3.8-3M14.2 10c1-1.6 2.3-3 3.8-3h3M18 4l3 3-3 3M18 14l3 3-3 3"/>'),
  target: svgI('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>'),
  rocket: '<svg viewBox="0 0 48 48"><path d="M24 4c8 6 10 16 8 28H16C14 20 16 10 24 4z" fill="#7c6cf6"/><circle cx="24" cy="20" r="4" fill="#fff"/><path d="M16 26l-6 10 7-2zM32 26l6 10-7-2z" fill="#a78bfa"/><path d="M19 34h10l-5 10z" fill="#c4b5fd"/></svg>'
};
const gem = n => `${GEM}${fmt(n)}`;
const tk = n => `<span class="tkic"></span>${n}`;
const pad2 = n => String(n).padStart(2, '0');
const dur = ms => { ms = Math.max(0, ms); const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4), s = Math.floor(ms % 6e4 / 1e3); return d ? `${d}d ${h}h ${pad2(m)}m ${pad2(s)}s` : h ? `${h}h ${m}m` : `${m}m ${pad2(s)}s` };
const hms = ms => { ms = Math.max(0, ms); const h = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4), s = Math.floor(ms % 6e4 / 1e3); return `${h}h ${pad2(m)}m ${pad2(s)}s` };
const mask = n => n.length <= 4 ? n : n.slice(0, 2) + '***' + n.slice(-2);
const sec = (id, html) => { let s = $id(id); if (!s) { s = document.createElement('section'); s.className = 'screen'; s.id = id; document.querySelector('.app').appendChild(s) } if (html != null) s.innerHTML = html; return s };
window.copyTxt = (...a) => copyTxt(...a); window.openLink = (...a) => openLink(...a);
function copyTxt(t) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Copied ✓')).catch(() => prompt('Nusxa oling:', t)) }
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href^="https://t.me/"]'); if (a) { e.preventDefault(); openLink(a.href) } });
function openLink(u) { if (LOCAL_POINTS_PREVIEW) { toast('External services disabled in local preview'); return } if (tg && u.startsWith('https://t.me/') && tg.openTelegramLink) tg.openTelegramLink(u); else if (tg && tg.openLink) tg.openLink(u); else window.open(u, '_blank') }

// ---------- holat qo'shimchalari ----------
const D5 = { tix: 4, cnt: {}, daily: 0, freeBox: 0, mh: [], tvh: [], ga: {}, dep: 0, invEarn: 0, clientSeed: '', nonce: 0, tasks5: {}, gfx: 'med', limDone: 0, dayDone: 0 };
Object.keys(D5).forEach(k => { if (S[k] === undefined) S[k] = JSON.parse(JSON.stringify(D5[k])) });
if (!S.clientSeed) S.clientSeed = rndHex(16);
save();

// =====================================================================
//  SHA-256 (provably fair uchun, sinxron)
// =====================================================================
function sha256(ascii) {
  const rr = (v, a) => (v >>> a) | (v << (32 - a));
  const maxW = 2 ** 32; let res = '';
  const words = []; const bitLen = ascii.length * 8;
  let hash = sha256.h = sha256.h || []; const k = sha256.k = sha256.k || []; let pl = k.length;
  const isC = {};
  for (let c = 2; pl < 64; c++) { if (!isC[c]) { for (let i = 0; i < 313; i += c) isC[i] = c; hash[pl] = (c ** .5 * maxW) | 0; k[pl++] = (c ** (1 / 3) * maxW) | 0 } }
  hash = hash.slice(0, 8);
  const str = unescape(encodeURIComponent(ascii)) + '\x80';
  let s = str; while (s.length % 64 - 56) s += '\x00';
  for (let i = 0; i < s.length; i++) { const j = s.charCodeAt(i); words[i >> 2] |= j << ((3 - i) % 4) * 8 }
  const bl = (str.length - 1) * 8;
  words[words.length] = (bl / maxW) | 0; words[words.length] = bl;
  for (let j = 0; j < words.length;) {
    const w = words.slice(j, j += 16); const old = hash; hash = hash.slice(0, 8);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2]; const a = hash[0], e = hash[4];
      const t1 = hash[7] + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & hash[5]) ^ (~e & hash[6])) + k[i] + (w[i] = i < 16 ? w[i] : (w[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
      const t2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash = [(t1 + t2) | 0].concat(hash); hash[4] = (hash[4] + t1) | 0;
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + old[i]) | 0;
  }
  for (let i = 0; i < 8; i++) for (let j = 3; j + 1; j--) { const b = (hash[i] >> (j * 8)) & 255; res += (b < 16 ? '0' : '') + b.toString(16) }
  return res;
}
function rndHex(n) { const a = new Uint8Array(n); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach((_, i) => a[i] = ri(256)); return [...a].map(b => b.toString(16).padStart(2, '0')).join('') }
// seed + client + nonce -> mina joylari (Fisher–Yates)
function minesFrom(seed, client, nonce, n) {
  const idx = [...Array(25).keys()]; let cur2 = 0, buf = '';
  const next = () => { if (buf.length < 8) { buf += sha256(`${seed}:${client}:${nonce}:${cur2++}`) } const v = parseInt(buf.slice(0, 8), 16) / 4294967296; buf = buf.slice(8); return v };
  for (let i = 24; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]] }
  return idx.slice(0, n).sort((a, b) => a - b);
}
let PF = { seed: rndHex(32) }; PF.hash = sha256(PF.seed);

// =====================================================================
//  MODALLAR: How it works, Provably fair, umumiy
// =====================================================================
document.body.insertAdjacentHTML('beforeend', `
<div class="modal howm" id="howM"><div class="mbox"><div class="mhead"><span id="howTt"></span><button class="mx" data-close>✕</button></div><div class="mbody" id="howB2"></div></div></div>
<div class="modal pfm" id="pfM"><div class="mbox"><div class="mhead"><span id="pfT">History</span><button class="mx" data-close>✕</button></div><div class="mbody" id="pfB"></div></div></div>
<div class="modal" id="balM"><div class="mbox balm" id="balB"></div></div>
<div class="toastg" id="toastg"><i>✓</i><span></span></div>
<div id="splash"><div class="spin2"></div><small>Checking system status...</small></div>`);
function toastG(t) { const e = $id('toastg'); e.querySelector('span').textContent = t; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), 2200) }
function howModal(title, steps, extra) {
  $id('howTt').textContent = title;
  $id('howB2').innerHTML = steps.map((s, i) => `<div class="st1"><i>${i + 1}</i><div><b>${s[0]}</b><small>${s[1]}</small></div></div>`).join('') + (extra || '');
  openM('howM');
}
function balModal(v, g, title) {
  $id('balB').innerHTML = `<button class="mx" data-close style="position:absolute;right:11px;top:11px">✕</button><h3>${title || 'Balance Increased!'}</h3><p>${g ? 'Gift added to your Backpack' : 'Your balance has been updated'}</p><div class="gc">${g ? (g.img ? `<span class="gi-wrap"><img class="gim" src="assets/box/i/${g.img}.webp" alt=""></span>` : GIM(g.g || g, g.ms).replace(/loading="lazy"/g, '')) : GEM}</div><div class="rt-lottie-host" id="balLottie" style="width:80px;height:80px;margin:0 auto 8px"></div><b>${g ? esc((g.g || g).n) : fmt(v) + ' ' + CUR + ' Balance'}</b><span class="bp">${g ? 'Gift' : 'Balance'}</span><div class="bv">${gem(v)}</div><button class="btn-g" data-close>Continue</button>`;
  // Play local lottie animation in the modal if available
  try {
    const host = $id('balLottie');
    const ANIM = window.RIKI_ANIMATIONS;
    const pick = window.RIKI_PICK_VARIANT;
    if (host && ANIM && window.lottie) {
      const item = g ? (g.g || g) : null;
      const variant = (item && pick) ? pick(item) : 'gift';
      const data = ANIM[variant] || ANIM.gift;
      if (data) {
        host.innerHTML = '';
        window.lottie.loadAnimation({ container: host, renderer: 'svg', loop: true, autoplay: true, animationData: JSON.parse(JSON.stringify(data)) });
      }
    }
  } catch (e) { /* lottie optional */ }
  openM('balM'); hapN('success');
}
const HOWS = {
  mines: ['How it works', [['Choose how many mines', 'Mines are hidden under the cells of a 5×5 board, and every other cell contains a gem. More mines mean higher multipliers and higher risk.'], ['Place your bet', `Use ${CUR} or pick a gift from your Backpack. A gift is played as one full stake for the round.`], ['Open cells', 'Each gem you find increases your multiplier. If you hit a mine, the round ends and the stake is lost.'], ['Take the win', `You can cash out after any gem. Wins are credited to your ${CUR} balance instantly.`]]],
  rocket: ['How Rocket works', [['Place your bet', `Bet ${CUR} or a gift before the countdown ends.`], ['Watch the rocket', 'The multiplier grows while the rocket flies. It can explode at any moment.'], ['Cash out in time', `Press Cash out before it explodes. Your win is paid as the most valuable real NFT that fits the amount, the rest goes to your ${CUR} balance.`], ['Auto cashout', 'Set a target multiplier and your bet will be cashed out automatically.']]],
  tvt: ['How TvT works', [['Pick a team', `Choose Ice or Fire and bet ${CUR}, gifts, or both.`], ['Wait for the round to start', 'Once both teams have bets, a 20-second betting period begins. When it ends, no more bets can be placed and the game starts to determine the winner.'], ['Winners share the pool', `The losing pool is shared among winners in proportion to their bets. Losing gifts are distributed where possible, and the remaining value is paid in ${CUR}.`], ['Stay with your team', "During the betting period, you can add to your bet, but you can't switch teams."]]],
  pvp: ['How PvP works', [['Join the battle', `Bet ${CUR} or gifts. Your chance equals your share of the total pool.`], ['Wait for the timer', 'The round starts when at least 2 players join and the timer ends.'], ['Winner takes all', 'The wheel picks one winner who receives the whole pool.']]],
  plinko: ['How Plinko works', [['Choose risk', 'Easy, Medium or Hard. Hard has 16 rows and up to 1000x.'], ['Drop the ball', 'The ball bounces through the pins and lands in a multiplier slot.'], ['Get paid', `Bet × multiplier is credited to your ${CUR} balance.`]]],
  dice: ['How Dice works', [['Pick a target', 'Drag the slider or type a multiplier or chance.'], ['Higher or Lower', 'Swap the direction with the arrows button.'], ['Roll', 'A number from 0 to 100 is rolled. Land in the green zone to win.']]],
  spins: ['How Spins works', [['Spin the board', '25 gifts drop on the board.'], ['Match gifts', '8 or more of the same gift pay out. 12+ pays the most.'], ['Features', 'Double Chance adds 25% to the bet and boosts win chance. Buy Features gives 10 free spins with x10 wins.']]],
  upgrade: ['How Upgrades Work', [['Select Your Gift', 'Choose a gift from your backpack to upgrade'], ['Choose Target', 'Pick the gift you want to upgrade to from the available pool'], ['Spin the Wheel', 'Press the upgrade button and watch as your gift is upgraded to a higher value or lost in the attempt']]],
  crafts: ['How it works', [['Add Gifts', 'Select 2 to 10 gifts from your inventory to start a craft'], ['Choose Risk Level', 'Pick SAFE, NORMAL, or RISKY mode based on your risk tolerance'], ['Execute Craft', 'Confirm and execute your craft to combine the gifts'], ['Receive Reward', 'Get a new gift based on the craft outcome']]]
};

// =====================================================================
//  SARLAVHA (header): Rocket uchun wifi + sozlama, avatar -> profil
// =====================================================================
$id('hPill').insertAdjacentHTML('afterbegin', `<div class="hrk" id="hRk"><div class="wf"><i></i>${IC.wifi}</div><button class="gr" id="gfxB">${IC.gear}</button><div class="gdd" id="gfxD"><small>GRAPHICS</small><button data-g="high">High</button><button data-g="med">Medium</button><button data-g="low">Low</button></div></div>`);
function gfxSync() { $$('#gfxD [data-g]').forEach(b => b.classList.toggle('on', b.dataset.g === S.gfx)) }
$id('gfxB').onclick = e => { e.stopPropagation(); gfxSync(); $id('gfxD').classList.toggle('on') };
$id('gfxD').onclick = e => { e.stopPropagation(); const b = e.target.closest('[data-g]'); if (!b) return; S.gfx = b.dataset.g; S.gfxSet = 1; save(); hqGfx(); gfxSync(); $id('gfxD').classList.remove('on'); rkResize() };
document.addEventListener('click', e => { if (!e.target.closest('#gfxB,#gfxD')) $id('gfxD').classList.remove('on') });
$$('#hMain .avw, #hAv').forEach(a => { a.style.cursor = 'pointer'; a.onclick = () => go('profile') });

// go() kengaytmasi
const _go = go;
const MAIN5 = ['boxp', 'daily', 'topup', 'profile'];
go = function (id, np) {
  _go(id, np);
  const main = MAIN_HDR.includes(id) || MAIN5.includes(id);
  $id('hMain').style.display = main ? 'flex' : 'none';
  $id('hPill').style.display = main ? 'none' : 'flex';
  const rk = id === 'rocket';
  $id('hRk').style.display = rk ? 'flex' : 'none';
  $id('hIcons').style.display = rk ? 'none' : 'flex';
};

// =====================================================================
//  ROCKET — canvas: egri chiziq, sanoq, portlash
// =====================================================================
const RKV = { rkGift: byName('Stellar Rocket'), boomAt: 0, curve: [] };
const stage = $id('rkStage');
stage.insertAdjacentHTML('beforeend', `<canvas id="rkCv"></canvas><div id="rkImg"></div><div id="rkBoom"><svg viewBox="0 0 100 100"><defs><radialGradient id="bmg"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#fde047"/><stop offset=".7" stop-color="#f97316"/><stop offset="1" stop-color="#ef4444"/></radialGradient></defs><path d="M50 2l9 26 22-16-10 25 27 3-25 12 20 18-27-5 3 27-16-22-16 22 3-27-27 5 20-18L8 40l27-3-10-25 22 16z" fill="url(#bmg)"/></svg></div><div id="rkBig"></div><div id="rkCount"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" stroke="#2e2e2e" stroke-width="5" fill="#161616"/><circle id="rkArc" cx="50" cy="50" r="44" stroke="#22c55e" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="276.5" stroke-dashoffset="0"/></svg><b id="rkCnt">5</b></div><div class="rkload" id="rkLoad">${IC.rocket.replace('<svg', '<svg width="46" height="46"')}<div class="spin"></div></div>`);
const cv = $id('rkCv'), cx = cv.getContext('2d');
function rkResize() { const r = stage.getBoundingClientRect(); const dpr = S.gfx === 'low' ? 1 : Math.min(2, window.devicePixelRatio || 1); cv.width = r.width * dpr; cv.height = r.height * dpr; cv.style.width = r.width + 'px'; cv.style.height = r.height + 'px'; RKV.dpr = dpr; RKV.W = r.width; RKV.H = r.height }
window.addEventListener('resize', rkResize);
// Rocket: faqat Stellar Rocket NFT — har raundda boshqa model (repo: models/stellar_rocket/*.webp)
const RK_MODELS = 'alien_pizza astro_peach baby_carrot banana bitcoin black_wing cardboard checkered chrome clever_bird doomsday fireworks first_step fishing_cat flower_power green_jelly gunship hornet jet_bike jewels knowledge laika lava_lamp little_journey lollipop malfunction mega_death mission_uranus neon_fuel normandy nostromo pencil pepelatz planet_express police_box popsicle rocket_plush ruby_sparkle silver_ride sky_ghost soap_bubbles space_bot space_veggie squirrel submarine telegram to_the_moon unicorn vintage_toy worm_gun'.split(' ');
let rkPrevM = '';
function rkSetSkin() { const g = byName('Stellar Rocket'); let ms; do { ms = pick(RK_MODELS) } while (ms === rkPrevM && RK_MODELS.length > 1); rkPrevM = ms; RKV.rkGift = g; RKV.rkModel = ms; $id('rkImg').innerHTML = GIM(g, ms).replace(/loading="lazy"/g, ''); setTimeout(() => { const im = $('#rkImg img'); if (im && window.RIKI_HQ) window.RIKI_HQ(im) }, 0) };   // har raundda boshqa Stellar Rocket modeli
function rkPos(t) { // t: soniya
  const W = RKV.W, H = RKV.H, q = 1 - Math.exp(-t / 3.2);
  return [W * (.08 + .5 * q), H * (.86 - .52 * q)];
}
function rkDraw(now) {
  if (!RKV.W) rkResize();
  const W = RKV.W, H = RKV.H, dpr = RKV.dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
  const img = $id('rkImg'), big = $id('rkBig'), cnt = $id('rkCount');
  if (RK.phase === 'wait') {
    img.classList.remove('on'); big.classList.remove('on', 'fly'); cnt.classList.add('on');
    const left = Math.max(0, (RK.waitEnd - now) / 1000), tot = 7;
    $id('rkCnt').textContent = Math.ceil(left) || '0';
    const arc = $id('rkArc'); arc.style.strokeDashoffset = 276.5 * (1 - left / tot); arc.style.stroke = left > 3 ? '#22c55e' : '#fbbf24';
    return;
  }
  cnt.classList.remove('on');
  const t = RK.phase === 'fly' ? (now - RK.t0) / 1000 : (RK.crashAt - RK.t0) / 1000;
  const [rx, ry] = rkPos(t);
  // egri chiziq
  const x0 = -10, y0 = H * .92, c1x = rx * .55, c1y = H * .92;
  const crashed = RK.phase === 'crash';
  const col = crashed ? '#ef4444' : '#7c6cf6';
  cx.lineCap = 'round';
  if (S.gfx !== 'low') { cx.shadowColor = col; cx.shadowBlur = 16 }
  const gr = cx.createLinearGradient(x0, y0, rx, ry);
  gr.addColorStop(0, crashed ? '#ef444433' : '#6d5cf633'); gr.addColorStop(.5, col); gr.addColorStop(1, crashed ? '#f87171' : '#a5b4fc');
  cx.strokeStyle = gr; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(x0, y0); cx.quadraticCurveTo(c1x, c1y, rx, ry); cx.stroke(); cx.shadowBlur = 0;
  if (!crashed) { cx.fillStyle = '#fff'; cx.shadowColor = '#fff'; cx.shadowBlur = 12; cx.beginPath(); cx.arc(rx, ry, 5, 0, 7); cx.fill(); cx.shadowBlur = 0 }
  // raketa
  const ang = Math.atan2(ry - c1y, rx - c1x) * 180 / Math.PI;
  if (!crashed) {
    const sz = Math.min(84, W * .24), bob = Math.sin(now / 160) * 3;
    img.style.width = img.style.height = sz + 'px';
    img.style.transform = `translate(${rx - sz * .25}px,${ry - sz * .78 + bob}px) rotate(${ang + 45}deg)`;
    img.classList.add('on'); big.classList.remove('on'); big.classList.add('fly'); big.textContent = RK.m.toFixed(2) + 'x';
    if (S.gfx === 'high' && Math.random() < .6) rkSpark(rx, ry);
  } else {
    img.classList.remove('on'); big.classList.remove('fly');
    const bm = $id('rkBoom'); bm.style.left = rx + 'px'; bm.style.top = ry + 'px';
    if (!bm.classList.contains('on') && now - RK.crashAt < 100) { bm.classList.remove('on'); void bm.offsetWidth; bm.classList.add('on') }
    big.textContent = RK.crash.toFixed(2) + 'x'; big.style.color = RK.crash < 1.2 ? '#ef4444' : RK.crash < 2 ? '#7c6cf6' : RK.crash < 5 ? '#8b5cf6' : '#a855f7';
    if (now - RK.crashAt > 500) big.classList.add('on');
  }
}
function rkSpark(x, y) { const s = document.createElement('i'); s.className = 'frag'; s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.background = pick(['#e4e4e7', '#a1a1aa', '#fff']); s.style.setProperty('--dx', rnd(-60, -20) + 'px'); s.style.setProperty('--dy', rnd(0, 40) + 'px'); stage.appendChild(s); setTimeout(() => s.remove(), 900) }
const _rkNew = rkNew;
rkNew = function () { _rkNew(); rkSetSkin(); $id('rkBoom').classList.remove('on') };
// ro'yxat va chiplar
let rkL = 0;
const _rkRender = rkRender;
rkRender = function (force) {
  _rkRender(force);
  const now = performance.now();
  if (cur === 'rocket') rkDraw(now);
  if (!force && now - rkL < 280) return; rkL = now;
  const chip = RK.phase === 'wait' ? `<span class="bet">BET</span>` : RK.phase === 'fly' ? `<span class="now">${RK.m.toFixed(2)}x</span>` : '';
  $id('rkHist').innerHTML = chip + RK.hist.map(h => `<span class="${h < 1.2 ? 'c-red' : h < 2 ? 'c-blu' : h < 5 ? 'c-grn' : h < 10 ? 'c-pur' : 'c-gld'}">${h.toFixed(2)}x</span>`).join('');
  const list = [...RK.bets].sort((a, b) => (b.me ? 1 : 0) - (a.me ? 1 : 0) || (b.out ? 1 : 0) - (a.out ? 1 : 0) || b.amt - a.amt);
  if (window.ERK_ON) return;   // ro'yxatni epic-rocket.js chizadi (ikki renderer almashib miltillamasligi uchun)
  $id('rkPl').innerHTML = list.length ? list.map(b => {
    const lose = RK.phase === 'crash' && !b.out, m = b.out || (RK.phase === 'fly' ? RK.m : RK.phase === 'crash' ? RK.crash : 1);
    const val = b.out ? b.amt * b.out : lose ? b.amt : b.amt * m;
    return `<div class="prow ${b.out ? 'win' : ''} ${lose ? 'lose' : ''} ${b.me ? 'me' : ''}">${avHTML(b.name)}<div class="pi"><b>${esc(b.name)}${b.me ? ' (you)' : ''}${b.bot ? ' <span class="bt">BOT</span>' : ''}</b><span class="chipg">${GEM}${fmt(b.amt)} ×${m.toFixed(2)}</span></div><span class="pv">${gem(val)}</span>${b.nf ? `<span class="gsq">${GIM(b.nf.g, b.nf.ms)}</span>` : ''}</div>`;
  }).join('') : `<div class="noply rk0"><img src="assets/rocket/noply.png" alt=""><b>No players yet</b><small>Wait for next round</small><em>• • •</em></div>`;
};
// tikish oynasi — video bo'yicha
const _btGo = $id('btGo').onclick;
$id('betM').classList.add('bm2', 'sheet2');
$id('betM').querySelector('.mbody').innerHTML = `
  <div class="tabs" id="btTabs"><button data-t="gift">Gifts</button><button data-t="coin" class="on">${CUR}</button></div>
  <div id="btCoin" class="mcard">
    <div class="mrow"><span>Available Balance</span><b><span class="balv"></span><span class="gm">${GEM}</span></b></div>
    <div class="lbl">Bet Amount</div><div class="inp"><input id="btAmt" type="number" inputmode="decimal" placeholder="${CUR} amount" step="0.01"><span class="gm">${GEM}</span></div>
    <div class="mrow" style="margin:15px 0 0"><span>Auto cashout</span><label class="sw"><input type="checkbox" id="btAutoOn"><i></i></label></div>
    <div class="acrow" id="btAutoW" style="display:none"><button id="acM">−</button><div class="inp"><input id="btAuto" type="number" value="2.00" step="0.1"><span>x</span></div><button id="acP">+</button></div>
    <button class="mbtn dis" id="btGo">Place ${CUR} Bet ${ICO.rocket}</button>
  </div>
  <div id="btGift" style="display:none"><div class="grid" id="btGifts"></div><button class="mbtn dis hide" id="btGoG">Place Gift Bet ${ICO.rocket}</button></div>`;
$id('acM').onclick = () => { $id('btAuto').value = Math.max(1.01, (parseFloat($id('btAuto').value) || 2) - .1).toFixed(2) };
$id('acP').onclick = () => { $id('btAuto').value = ((parseFloat($id('btAuto').value) || 2) + .1).toFixed(2) };
$id('btAmt').oninput = () => { const v = parseFloat($id('btAmt').value) || 0; $id('btGo').className = 'mbtn ' + (v >= .05 && v <= S.bal ? 'go' : 'dis') };
$id('btGo').onclick = _btGo;
openBetModal = function () {
  BS.bt = BS.bt || { mode: 'coin', gifts: [], on: () => {} }; BS.bt.inp = $id('btAmt');
  const drawG = () => {
    const g = $id('btGifts');
    if (!S.inv.length) { g.style.display = 'block'; g.innerHTML = `<div class="nogift"><div class="gic">${IC.spark}</div><b>No Gifts Available</b><p>Send gifts to <a class="lnk" href="https://t.me/${GBOT}">@${GBOT}</a> and play Rocket</p><button class="btn-b" id="ngSend">${IC.ext}Send Gifts</button><div class="orsep">OR</div><p style="margin-bottom:11px">Open gift boxes to get gifts for Rocket</p><button class="btn-d" id="ngBox" style="max-width:166px;margin:0 auto">${IC.spark}Open Boxes</button></div>`; $id('btGoG').classList.add('hide'); $id('ngSend').onclick = () => openLink(`https://t.me/${GBOT}`); $id('ngBox').onclick = () => { closeM('betM'); go('home'); setTimeout(() => $('.boxes') && $('.boxes').scrollIntoView({ behavior: 'smooth' }), 100) }; return }
    g.style.display = ''; g.innerHTML = S.inv.map(it => itemCard(it, `data-id="${it.id}"`, BS.bt.gifts.includes(it.id) ? 'sel' : '')).join('');
    const v = BS.bt.gifts.reduce((s, id) => s + (invGet(id)?.v || 0), 0);
    const b = $id('btGoG'); b.classList.remove('hide'); b.className = 'mbtn ' + (v ? 'go' : 'dis'); b.innerHTML = `Place Gift Bet ${v ? '· ' + gem(v) : ''} ${ICO.rocket}`;
  };
  const setT = t => { BS.bt.mode = t; $$('#btTabs button').forEach(b => b.classList.toggle('on', b.dataset.t === t)); $id('btCoin').style.display = t === 'coin' ? '' : 'none'; $id('btGift').style.display = t === 'gift' ? '' : 'none'; drawG() };
  $$('#btTabs button').forEach(b => b.onclick = () => setT(b.dataset.t));
  $id('btGifts').onclick = e => { const c = e.target.closest('.gift'); if (!c) return; const id = c.dataset.id; BS.bt.gifts = BS.bt.gifts.includes(id) ? BS.bt.gifts.filter(x => x !== id) : [...BS.bt.gifts, id]; drawG() };
  $id('btAutoOn').onchange = () => $id('btAutoW').style.display = $id('btAutoOn').checked ? '' : 'none';
  $id('btGoG').onclick = () => $id('btGo').click();
  setT(BS.bt.mode); renderBal(); $id('btAmt').oninput(); openM('betM');
};
$id('rkBtn').addEventListener('click', () => { if (cur === 'rocket') setTimeout(() => rkRender(true), 0) });
ENTER.rocket = () => { const l = $id('rkLoad'); l.classList.remove('off'); rkResize(); setTimeout(() => { l.classList.add('off'); rkResize() }, 650); rkRender(true) };

// =====================================================================
//  MINES — provably fair + video bo'yicha tarix
// =====================================================================
$id('mBtn').onclick = () => {
  if (MN.on) { if (!MN.open.size) return; const k = MN.open.size, w = Math.round(MN.bet * mMul(k) * 100) / 100; setBal(w); logGame('Mines', MN.bet, w, k + ' cells'); mEnd(w, mMul(k)); hapN('success'); toast(`✅ +${g$(w)}`); mRender(); return }
  const a = takeBet('mn', 0.05); if (!a) return;
  S.nonce++;
  MN.pf = { seed: PF.seed, hash: PF.hash, client: S.clientSeed, nonce: S.nonce, n: MN.n, bet: a, t: Date.now() };
  MN.mines = new Set(minesFrom(PF.seed, S.clientSeed, S.nonce, MN.n));
  PF.seed = rndHex(32); PF.hash = sha256(PF.seed);
  MN.on = true; MN.bet = a; MN.open = new Set(); MN.revealed = false;
  hap('medium'); mRender();
};
function mEnd(pay, mult) {
  MN.on = false; MN.revealed = true;
  if (!MN.pf) return;
  const r = Object.assign({}, MN.pf, { opened: MN.open.size, max: 25 - MN.n, pay, mult, pos: [...MN.mines] });
  S.mh.unshift(r); if (S.mh.length > 40) S.mh.length = 40; save(); MN.pf = null;
}
$id('mGrid').onclick = e => {
  const c = e.target.closest('.cell'); if (!c || !MN.on) return; const i = +c.dataset.i; if (MN.open.has(i)) return;
  MN.open.add(i);
  if (MN.mines.has(i)) { logGame('Mines', MN.bet, 0, '💣'); mEnd(0, 0); hapN('error'); toast('💣 Boom!'); mRender(); return }
  hap();
  if (MN.open.size === 25 - MN.n) { const w = Math.round(MN.bet * mMul(MN.open.size) * 100) / 100; setBal(w); logGame('Mines', MN.bet, w, 'MAX'); mEnd(w, mMul(MN.open.size)); showRes(true, null, 'MAX WIN!', `+${g$(w)}`) }
  mRender();
};
function pfHistory() {
  const t = d => new Date(d).toTimeString().slice(0, 8);
  const rows = S.mh.map((r, i) => `<div class="hr2" data-i="${i}"><div class="top"><span class="xb ${r.pay > 0 ? 'w' : 'l'}">×${(r.mult || 0).toFixed(2)}</span><div class="tx"><b>${r.opened} of ${r.max} <em>· Mines: ${r.n}</em></b><small>${fmt(r.bet)} ${CUR}</small><small>${t(r.t)} · Payout: ${fmt(r.pay)} ${CUR}</small></div><span class="ch">${IC.down}</span></div><div class="bd"></div></div>`).join('');
  $id('pfT').textContent = 'History';
  $id('pfB').innerHTML = `<div class="nh">${IC.shield}<div>Next round hash, committed before the bet<b>${PF.hash}</b></div></div>${rows || '<div class="empty">No games yet</div>'}`;
  openM('pfM');
}
function pfVerify(r) {
  const okH = sha256(r.seed) === r.hash;
  const pos = minesFrom(r.seed, r.client, r.nonce, r.n);
  const okL = pos.join(',') === [...r.pos].sort((a, b) => a - b).join(',');
  return { okH, okL, pos };
}
function pfBody(r) {
  const v = pfVerify(r), fv = (x, c) => `<div class="fv"><span>${x}</span><button data-cp="${x}">${IC.copy}</button></div>`;
  return `<div class="chk ${v.okH && v.okL ? '' : 'bad'}"><b>${v.okH && v.okL ? 'Checked on your device' : 'Mismatch!'}</b>The revealed server seed matches the hash published before the round and the mine layout recomputed here matches the board you played.<small>Checked at ${new Date().toTimeString().slice(0, 8)}</small></div>
  <div class="fl">Server seed hash: committed before the round</div>${fv(r.hash)}
  <div class="fl">Server seed (revealed when the round ends)</div>${fv(r.seed)}
  <div class="fl"><span>Client seed</span><span>Nonce</span></div><div class="fvr">${fv(r.client)}<div class="fv">${r.nonce}</div></div>
  <div class="fl">Mine positions</div><div class="fv"><span>${v.pos.map(p => p + 1).join(', ')}</span></div>
  <div class="mt"><div>Seed hash <em class="${v.okH ? '' : 'no'}">${v.okH ? '✓ Matches' : '✗ No'}</em></div><div>Mine layout <em class="${v.okL ? '' : 'no'}">${v.okL ? '✓ Matches' : '✗ No'}</em></div></div>
  <button class="btn-g" data-chk style="margin-top:11px">${IC.refresh}Check again</button>
  <div class="pfn">The check runs here, on your phone, from the same public formula the server uses: SHA-256(server seed) must equal the published hash, and SHA-256(seed:client:nonce:n) drives the mine shuffle.</div>`;
}
$id('pfB').onclick = e => {
  const cp = e.target.closest('[data-cp]'); if (cp) { copyTxt(cp.dataset.cp); return }
  const row = e.target.closest('.hr2'); if (!row) return; const r = S.mh[+row.dataset.i];
  if (e.target.closest('[data-chk]')) { row.querySelector('.bd').innerHTML = pfBody(r); toastG('The round matches its seeds'); return }
  if (e.target.closest('.top')) { row.classList.toggle('open'); if (row.classList.contains('open')) { row.querySelector('.bd').innerHTML = pfBody(r); toastG(pfVerify(r).okH ? 'The round matches its seeds' : 'Mismatch!') } }
};

// =====================================================================
//  TvT — tarix, natija plashkasi
// =====================================================================
const _tvReset = tvReset;
tvReset = function () {
  if (TV.win && !NET.on) { S.tvh.unshift({ id: TV.game, win: TV.win, i: tvSum('ice'), f: tvSum('fire'), me: TV.ice.concat(TV.fire).some(p => p.me), pl: ['ice', 'fire'].flatMap(t => TV[t].map(p => ({ name: p.name, bot: !!p.bot && !p.me, me: !!p.me, team: t, amt: p.amt, photo: p.photo || '' }))) }); if (S.tvh.length > 30) S.tvh.length = 30; save() }
  $id('tvRes').classList.remove('on'); _tvReset();
};
$id('tvArena').insertAdjacentHTML('beforeend', '<div id="tvRes"><b></b><small></small></div>');
if (false) for (let i = 0; i < 14; i++) { const ic = rnd(40, 230), fi = rnd(20, 160); S.tvh.push({ id: 25504 - i, win: Math.random() < ic / (ic + fi) ? 'ice' : 'fire', i: ic, f: fi, me: false }) }
window.tvHist = f => tvHist(f);
// TvT Provably fair — 11:14 yozuvi 4:17: Seed hash, Server seed, Round, Pools (nanoTON), Roll, "Verified: the seed matches the hash and the roll picks Fire"
async function tvFair(h) {
  if (!h) return;
  const sha = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(x => x.toString(16).padStart(2, '0')).join('');
  const nano = v => Math.round((+v || 0) * 1e9);
  let ok = false, rollHex = '—', pick = '';
  if (h.seed && h.hash) { const hx = await sha(h.seed); rollHex = hx.slice(0, 13); const r = parseInt(rollHex, 16) / 16 ** 13; pick = r < h.i / ((h.i + h.f) || 1) ? 'ice' : 'fire'; ok = hx === h.hash && pick === h.win }
  const row = (lb, v, cls) => `<div class="tf-l">${lb}</div><div class="tf-v ${cls || ''}"><span>${esc(String(v))}</span><button data-cp="${esc(String(v))}"><img src="assets/ui/ic_copy.png" alt="" onerror="this.replaceWith('⧉')"></button></div>`;
  $id('pfT').textContent = 'Provably fair';
  $id('pfB').innerHTML = `<div class="tfair">${row('Seed hash', h.hash || '—')}${row('Server seed', h.seed || '—', 'g')}
    <div class="tf-2"><div><div class="tf-l">Round</div><div class="tf-v sm"><span>#${h.id}</span></div></div><div><div class="tf-l">Pools (nanoTON)</div><div class="tf-v b"><span>${nano(h.i)} / ${nano(h.i + h.f)}</span><button data-cp="${nano(h.i)} / ${nano(h.i + h.f)}">⧉</button></div></div></div>
    ${row('Roll', rollHex, 'g')}
    <div class="tf-ok ${ok ? '' : 'no'}">${ok ? `✓ Verified: the seed matches the hash and the roll picks ${pick === 'ice' ? 'Ice' : 'Fire'} <i class="${pick}"></i>` : h.seed ? '✕ Mismatch' : 'Seeds are published after the round ends'}</div>
    <p class="tf-p">The hash was published before any bet. The roll uses the final pools, so the result exists only when the round locks.</p></div>`;
  $$('#pfB [data-cp]').forEach(b => b.onclick = () => copyTxt(b.dataset.cp));
  openM('pfM');
}
window.tvFair = tvFair;
function tvHist(f) {
  // 11:14 yozuvi 4:16–4:21: "History", All | Mine (sariq), qator: doira ikonka (ice/fire), "Fire wins #id", "● Ice X GRAM, Fire Y GRAM", Mine da +/− natija, qalqon
  f = f || 'all'; const all = S.tvh || [], l = all.filter(h => f === 'all' || h.me);
  $id('pfT').textContent = 'History';
  const res = h => { const me = (h.pl || []).filter(p => p.me); if (!me.length) return ''; const t = h.win === 'ice' ? h.i : h.f, o = h.win === 'ice' ? h.f : h.i; let v = 0; me.forEach(p => { v += p.team === h.win ? p.amt / (t || 1) * o : -p.amt }); return `<b class="mv ${v >= 0 ? 'p' : 'm'}">${v >= 0 ? '+' : ''}${fmt(v)}</b>` };
  $id('pfB').innerHTML = `<div class="seg2 ph2s" id="tvhSeg"><button data-f="all" class="${f === 'all' ? 'on' : ''}">All</button><button data-f="mine" class="${f === 'mine' ? 'on' : ''}">Mine</button></div><div class="pvt-history-list">` +
    (l.length ? l.map(h => `<div class="ph2r tvh2" data-id="${h.id}"><img class="ti" src="assets/tvt/hist_${h.win}.png" alt=""><div class="n"><b>${h.win === 'ice' ? 'Ice' : 'Fire'} wins <em>#${h.id}</em></b><small><i class="pvt-history-dot" data-team="${h.win}" aria-hidden="true"></i>Ice ${fmt(h.i)} ${CUR}, Fire ${fmt(h.f)} ${CUR}</small></div>${f === 'mine' ? res(h) : ''}<i class="sh" data-pf="${h.id}"><img src="assets/ui/ic_shield_h.png" alt=""></i></div>`).join('') : '<div class="empty">No rounds yet</div>') + '</div>';
  $id('tvhSeg').onclick = e => { const b = e.target.closest('[data-f]'); if (b) tvHist(b.dataset.f) };
  $$('#pfB .tvh2').forEach(r => r.onclick = e => { const h = all.find(x => String(x.id) === r.dataset.id); if (e.target.closest('.sh') && window.tvFair) return tvFair(h); tvRound(h) });
  openM('pfM');
}
// raund natijasi (video: "Fire wins! Round #25855 · 68%" + Payouts / Losses)
document.body.insertAdjacentHTML('beforeend', `<div class="modal sheet2" id="tvRM"><div class="mbox"><div class="mhead tvrh"><span id="tvRT"></span><button class="mx" data-close>✕</button></div><div class="mbody" id="tvRB"></div></div></div>`);
window.tvRound = h => tvRound(h);
function tvRound(h) {
  // 409.mp4 9:27–9:31 ("Ice wins!" varag'i): sarlavha, Ice/Fire kartalari, "You" kartasi (Bet/Won), Payouts / Losses
  if (!h) return;
  const tot = (h.i + h.f) || 1, wt = h.win === 'ice' ? h.i : h.f, lt = tot - wt, pct = Math.round(wt / tot * 100);
  const TN = t => t === 'ice' ? 'Ice' : 'Fire', ic = t => t === 'ice' ? ICO.snow : ICO.flame;
  const gain = p => p.team === h.win ? r2(p.amt / (wt || 1) * lt) : -p.amt;   // sof natija (tikish qaytadi + mag'lub jamoa ulushi)
  const me = (h.pl || []).find(p => p.me);
  $id('tvRT').innerHTML = `<span class="tr3-ic t-${h.win}">${ic(h.win)}</span><div><b>${TN(h.win)} wins!</b><small>Round #${h.id} · ${pct}%</small></div>`;
  const card = t => { const w = t === h.win; return `<div class="tr3-c t-${t} ${w ? 'w' : 'l'}"><span class="i">${ic(t)}</span><div><small>${TN(t)}</small><em>${w ? 'WON' : 'LOST'}</em></div><b>${GEM}${fmt(t === 'ice' ? h.i : h.f)}</b></div>` };
  const chip = v => `<span class="tr3-ch">${GEM}${fmt(Math.abs(v))}</span>`;
  const sgn = v => v > 0 ? '+' + fmt(v) : fmt(Math.abs(v));
  const teamSum = t => (h.pl || []).filter(p => p.team === t).reduce((s, p) => s + p.amt, 0) || 1;
  let you = '';
  if (me) { const g = gain(me), w = me.team === h.win; you = `<div class="tr3-you t-${me.team} ${w ? 'w' : 'l'}"><div class="hd">${avP(me.name, me.photo)}<div class="n"><b>You</b><small>${(me.amt / teamSum(me.team) * 100).toFixed(1)}% of ${TN(me.team)}</small></div><b class="g">${GEM}${sgn(g)}</b><i class="ar">›</i></div>
    <div class="ln"><span>Bet</span>${chip(me.amt)}<b>${GEM}${fmt(me.amt)}</b></div><div class="ln"><span>${w ? 'Won' : 'Lost'}</span>${chip(w ? g : me.amt)}<b class="${w ? 'p' : 'm'}">${GEM}${sgn(w ? g : -me.amt)}</b></div></div>` }
  const pl = (h.pl || []).slice();
  const sect = t => {
    const r = pl.filter(p => p.team === t).sort((a, b) => (!!b.me - !!a.me) || b.amt - a.amt), w = t === h.win; if (!r.length) return '';
    // tartib: ulush bo'yicha (11:14 yozuvi: 81.6 → 18.1 → 0.1 %)
    // 11:14 yozuvi 4:40–4:45: qator — avatar, nom, %, [sovg'a chiplari], tikish chipi, +natija, ⌄; bosilganda Bet / Won qatorlari ochiladi
    const gchips = p => { const gs = (p.gifts || []).slice(0, 2).map(g => `<span class="tr3-g">${GI(g)}</span>`).join(''); const more = (p.gifts || []).length > 2 ? `<span class="tr3-ch">+${p.gifts.length - 2}</span>` : ''; return gs + more };
    return `<div class="tr3-sh"><b>${w ? 'Payouts' : 'Losses'}</b><small>${r.length} ${w ? (r.length === 1 ? 'winner' : 'winners') : (r.length === 1 ? 'loser' : 'losers')}</small></div><div class="tr3-l">${r.map(p => { const g = gain(p); return `<div class="tr3-rw"><div class="tr3-r ${p.me ? 'me' : ''} t-${t}">${avP(p.name, p.photo)}<div class="n"><b>${p.me ? 'You' : esc(p.name)}${p.bot ? '<span class="bt2">BOT</span>' : ''}</b><small>${+(p.amt / teamSum(t) * 100).toFixed(1)}%</small></div>${gchips(p)}${chip(w ? g : p.amt)}<b class="v ${w ? 'p' : 'm'}">${GEM}${w ? sgn(g) : fmt(p.amt)}</b><i class="cv">⌄</i></div>
      <div class="tr3-x"><div class="ln"><span>Bet</span>${gchips(p)}${chip(p.amt)}<b>${GEM}${fmt(p.amt)}</b></div><div class="ln"><span>${w ? 'Won' : 'Lost'}</span>${w ? chip(g) : chip(p.amt)}<b class="${w ? 'p' : 'm'}">${GEM}${w ? sgn(g) : '-' + fmt(p.amt)}</b></div></div></div>` }).join('')}</div>`;
  };
  // o'zi yutqazgan bo'lsa birinchi "Losses" (409.mp4 9:30.5 varianti), aks holda "Payouts"
  const first = me && me.team !== h.win ? (h.win === 'ice' ? 'fire' : 'ice') : h.win;
  // 210132.mp4 231–234 s: varaqda bitta ro'yxat ko'rinadi; Ice/Fire kartasi bosilsa shu jamoa ro'yxati (Payouts ↔ Losses) almashadi
  const show = t => {
    $id('tvRB').innerHTML = `<div class="tr3-cs">${card('ice')}${card('fire')}</div>${you}${sect(t) || sect(t === 'ice' ? 'fire' : 'ice')}`;
    $$('#tvRB .tr3-c').forEach(c => { c.classList.toggle('sel', c.classList.contains('t-' + t)); c.onclick = () => { show(c.classList.contains('t-ice') ? 'ice' : 'fire'); hap('light') } });
    $$('#tvRB .tr3-r').forEach(r => r.onclick = () => { r.parentElement.classList.toggle('op'); hap('light') });
  };
  show(first);
  $id('tvRM').classList.add('tr3');
  openM('tvRM');
}

// =====================================================================
//  PvP — yuqori statistika va hash
// =====================================================================
window.PVS_ = 1; const PVS = { last: S.pvLast || null, top: (S.pvTop && S.pvTop.d === new Date().toDateString()) ? S.pvTop : null, hash: rndHex(20) };
$('#pvp .pvarc').insertAdjacentHTML('beforebegin', `<div class="pvst" id="pvSt"></div>`);
$id('pvPl').insertAdjacentHTML('afterend', `<div class="pvhash" id="pvHash"></div>`);
function pvStats() {
  const box = (x, lb) => x ? `<div><b>${esc(x.n)}${x.bot ? ' <span class="bt">BOT</span>' : ''}</b><em>+${+(+x.w).toFixed(2)}${GEM}</em><small><span>${lb}</span><span>${x.c.toFixed(1)}%</span></small></div>` : `<div><b style="color:#777">—</b><small><span>${lb}</span><span></span></small></div>`;
  $id('pvSt').innerHTML = box(PVS.last, 'Last Game') + box(PVS.top, 'Top of the Day');
  $id('pvHash').innerHTML = `Hash: ${PVS.hash.slice(0, 5)}...${PVS.hash.slice(-5)} <button data-cp>${IC.copy}</button>`;
}
$id('pvHash').onclick = () => copyTxt(PVS.hash);
window.PVS = PVS; window.pvStats = pvStats;
const _pvReset = pvReset;
pvReset = function () {
  if (PV.winner && !NET.on) {   // mahalliy tarix (History sheet uchun)
    const tot = pvTotal(), pl = PV.pl.map((p, i) => ({ uid: 'l' + i, name: p.name, amt: p.amt, me: !!p.me, bot: !!p.bot && !p.me, photo: p.photo || '' })), wi = PV.pl.indexOf(PV.winner);
    S.pvHist = [{ id: PV.game, n: PV.winner.name, photo: PV.winner.photo || '', tot, ch: Math.round(PV.winner.amt / (tot || 1) * 1000) / 10, ton: tot, wuid: 'l' + wi, won: !!PV.winner.me, me: pl.some(p => p.me), my: (pl.find(p => p.me) || {}).amt || 0, pl }].concat(S.pvHist || []).slice(0, 50);
  }
  if (PV.winner) { const tot = pvTotal(); const w = { n: PV.winner.name, w: tot, c: PV.winner.amt / (tot || 1) * 100, d: new Date().toDateString() }; PVS.last = w; if (!PVS.top || w.w > PVS.top.w) PVS.top = w; S.pvLast = PVS.last; S.pvTop = PVS.top; save() }
  PVS.hash = rndHex(20); _pvReset(); pvStats();
};
pvStats();

// =====================================================================
//  PLINKO — Hard 16 qator, 1000x
// =====================================================================
PL_M.hard = [1000, 130, 26, 9, 4, 2, .2, .2, .2, .2, .2, 2, 4, 9, 26, 130, 1000];
const PLR = () => PL_M[PLS.d].length - 1;
plGeo = function () { const R = PLR(), W = PLS.W, H = PLS.H; const gap = W / (R + 3); const top = gap * .8; return { R, gap, top, rowH: (H - top - gap * 1.6) / (R - 1), W, H } };
pegXY = function (r, c) { const g = plGeo(); const n = r + 3; return [g.W / 2 + (c - (n - 1) / 2) * g.gap, g.top + r * g.rowH] };
plDraw = function () {
  const c = $id('plCv'); if (!c.width) return; const x = c.getContext('2d'); const g = plGeo(), R = g.R;
  x.setTransform(PLS.dpr, 0, 0, PLS.dpr, 0, 0); x.clearRect(0, 0, g.W, g.H);
  for (let r = 0; r < R; r++) for (let k = 0; k < r + 3; k++) { const [px, py] = pegXY(r, k); const gr = x.createRadialGradient(px - 1, py - 1, 0, px, py, 5); gr.addColorStop(0, '#fff'); gr.addColorStop(1, '#c4b5fd'); x.fillStyle = gr; x.beginPath(); x.arc(px, py, Math.max(2.5, g.gap * .185), 0, 7); x.fill() }
  const M = PL_M[PLS.d], mid = R / 2, sy = g.top + (R - 1) * g.rowH + g.gap * .55, sw = g.gap * .92;
  M.forEach((m, i) => {
    const sx = g.W / 2 + (i - mid) * g.gap - sw / 2, t = Math.abs(i - mid) / mid;
    const hit = PLS.hit[i] && performance.now() - PLS.hit[i] < 300, y = sy + (hit ? 4 : 0);
    x.fillStyle = `hsl(${262 - t * 8},${45 + t * 45}%,${hit ? 72 : 26 + t * 30}%)`;
    x.beginPath(); x.roundRect ? x.roundRect(sx, y, sw, g.gap * .85, 6) : x.rect(sx, y, sw, g.gap * .85); x.fill();
    x.strokeStyle = '#ffffff22'; x.lineWidth = 1; x.stroke();
    x.fillStyle = '#fff'; x.font = `800 ${Math.max(7, g.gap * (String(m).length > 3 ? .26 : .34))}px Inter,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(m >= 1000 ? '1k' : m, sx + sw / 2, y + g.gap * .43);
  });
  PLS.balls.forEach(b => { x.fillStyle = '#fbbf24'; x.shadowColor = '#fbbf24'; x.shadowBlur = 10; x.beginPath(); x.arc(b.x, b.y, Math.max(4, g.gap * .26), 0, 7); x.fill(); x.shadowBlur = 0 });
};
$id('plBtn').onclick = () => {
  const a = takeBet('pl', 0.05); if (!a) return;
  const g = plGeo(), R = g.R; const pts = [[g.W / 2 + rnd(-g.gap * .3, g.gap * .3), 0]];
  let pos = 0; const p0 = pegXY(0, 1); pts.push([p0[0] + rnd(-3, 3), p0[1] - g.gap * .2]);
  for (let r = 1; r < R; r++) { if (Math.random() < .5) pos++; const [px, py] = pegXY(r, pos + 1); pts.push([px + rnd(-2, 2), py - g.gap * .2]) }
  const slot = pos + (Math.random() < .5 ? 1 : 0);
  pts.push([g.W / 2 + (slot - R / 2) * g.gap, g.top + (R - 1) * g.rowH + g.gap * .95]);
  PLS.balls.push({ pts, i: 0, t: performance.now(), x: pts[0][0], y: 0, slot, bet: a, d: PLS.d }); hap();
};
$$('#plDiff button').forEach(b => b.onclick = () => { if (PLS.balls.length) { toast('Wait for the balls to land'); return } PLS.d = b.dataset.d; $$('#plDiff button').forEach(x => x.classList.toggle('on', x === b)); plDraw() });
$$('.c-pln small').forEach(s => s.textContent = 'Win up to 1000x');

// =====================================================================
//  UPGRADE / CRAFTS — sarlavha va "How it works"
// =====================================================================
$('#upgrade .upcard').insertAdjacentHTML('afterbegin', `<div class="uph"><i>${IC.trend}</i><div><b>Gift Upgrade</b><small>Transform your gift into something better</small></div></div>`);
const howBlock = (key, open) => { const [t, st] = HOWS[key]; return `<div class="howc" id="how_${key}"><div class="hh"><i>!</i>${t}<button data-tg>${open ? 'Hide' : 'Show'} ⌃</button></div><div class="hb" ${open ? '' : 'style="display:none"'}>${st.map((s, i) => `<div class="st1"><i>${i + 1}</i><div><b>${s[0]}</b><small>${s[1]}</small></div></div>`).join('')}${key === 'upgrade' ? `<div class="sf"><div class="s"><b>Success</b>If you win, you receive the target gift from the upgrade pool</div><div class="f"><b>Failure</b>If you lose, your gift is lost and goes to the upgrade pool</div></div>` : ''}${key === 'crafts' ? `<div style="font-weight:800;margin:15px 0 3.8px">What each mode does</div><div class="mdl s"><i>${ICO.shield}</i><div><b>Safe</b>Play it safe and steady. Minimal risk of loss, but smaller potential wins.</div></div><div class="mdl n"><i>${ICO.target}</i><div><b>Normal</b>A fair game. Balanced odds. Equal chances for win or loss. Mid-range rewards.</div></div><div class="mdl r"><i>${ICO.flame}</i><div><b>Risky</b>All or nothing. High risk of total loss, but one lucky hit can pay off up to 100x.</div></div>` : ''}</div></div>` };
$id('upBtn').insertAdjacentHTML('afterend', howBlock('upgrade', true));
const howOld = $('#crafts .how'); if (howOld) howOld.outerHTML = howBlock('crafts', true);
document.addEventListener('click', e => { const b = e.target.closest('.howc [data-tg]'); if (!b) return; const hb = b.closest('.howc').querySelector('.hb'); const o = hb.style.display === 'none'; hb.style.display = o ? '' : 'none'; b.textContent = (o ? 'Hide' : 'Show') + ' ⌃' });
const _upRender = upRender;
upRender = function () { _upRender(); const b = $id('upBtn'); if (!upChance() && !UP.spinning) { b.className = 'bigbtn'; b.innerHTML = `${IC.trend.replace('class="ic"', 'class="ic" style="width:19px;height:19px;vertical-align:-3.8px;margin-right:8px"')}Select both gifts to upgrade` } };
ENTER.upgrade = upRender;

// =====================================================================
//  QUTILAR (BOXES) — home grid + box sahifasi
// =====================================================================

// =====================================================================
//  ORIGINAL ART — RIKI o'z chizmalari (SVG). Telegram stikerlari ishlatilmaydi.
// =====================================================================
const MOTIF = { // 24×24 belgilar (oq rang bilan chiziladi)
  farm: '<path d="M12 21v-8M12 13c0-4-3-6-7-6 0 4 3 6 7 6zm0-2c0-4 3-7 7-7 0 4-3 7-7 7z"/>',
  autumn: '<path d="M12 3c4 3 7 7 4 12-2 3-6 3-8 0-3-5 0-9 4-12zM12 8v13"/>',
  movie: '<path d="M4 9h16v11H4zM4 9l2-5 14 2-1 3M9 4.5l-1 4.5M14 5l-1 4"/>',
  space: '<circle cx="12" cy="12" r="5"/><path d="M3 15c3 2 15-2 18-8"/>',
  telegram: '<path d="M3 11l17-7-3 16-5-4-3 3v-5l9-7-11 6z"/>',
  adult: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
  money: '<ellipse cx="12" cy="7" rx="7" ry="3"/><path d="M5 7v5c0 1.7 3 3 7 3s7-1.3 7-3V7M5 12v5c0 1.7 3 3 7 3s7-1.3 7-3v-5"/>',
  pepe: '<circle cx="8.5" cy="9" r="3"/><circle cx="15.5" cy="9" r="3"/><path d="M5 13c2 5 12 5 14 0"/>',
  black: '<path d="M12 3c-5 0-8 3-8 7 0 3 2 4 2 6h12c0-2 2-3 2-6 0-4-3-7-8-7zM9 16v4h6v-4"/><circle cx="9" cy="10" r="1.6"/><circle cx="15" cy="10" r="1.6"/>',
  onyx: '<path d="M6 4h12l3 5-9 11L3 9zM3 9h18M12 4v16"/>',
  perfume: '<path d="M9 3h6v4H9zM6 9h12v11H6zM10 7v2M14 7v2"/>',
  oscar: '<path d="M7 4h10v4a5 5 0 0 1-10 0zM12 13v4M8 20h8M7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4"/>',
  magic: '<path d="M4 20L15 9M15 9l2-5 1 4 4 1-4 2-1 4-2-4z"/>',
  kitty: '<path d="M5 20v-9l-1-7 5 4h6l5-4-1 7v9z"/><circle cx="9.5" cy="13" r="1"/><circle cx="14.5" cy="13" r="1"/>',
  gem: '<path d="M6 4h12l3 5-9 11L3 9zM3 9h18M9 4l3 5 3-5"/>',
  cap: '<path d="M3 15c0-6 4-9 9-9s9 3 9 9zM2 15h20v2H2zM12 6V3"/>',
  ring: '<circle cx="12" cy="14" r="6"/><path d="M9 6l3-3 3 3-3 2z"/>',
  epic: '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
  elite: '<path d="M3 9l4 3 5-7 5 7 4-3-2 9H5zM8 21h8"/>',
  free: '<path d="M12 3v18M3 12h18"/>'
};
const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255; const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))); return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('') };
let ARTN = 0;
function caseSVG(bx) {
  const c = bx.c, id = 'cs' + (ARTN++), m = MOTIF[bx.id] || MOTIF.free;
  return `<svg class="csvg" viewBox="0 0 120 112" aria-hidden="true"><defs>
    <radialGradient id="${id}g" cx="50%" cy="55%" r="55%"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>
    <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(c, .18)}"/><stop offset="1" stop-color="${shade(c, -.45)}"/></linearGradient>
    <linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(c, .42)}"/><stop offset="1" stop-color="${shade(c, -.05)}"/></linearGradient>
    <linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="${shade(c, .7)}"/></linearGradient></defs>
    <ellipse cx="60" cy="64" rx="56" ry="46" fill="url(#${id}g)"/>
    <ellipse cx="60" cy="103" rx="38" ry="5" fill="#000" opacity=".35"/>
    <rect x="24" y="52" width="72" height="48" rx="7" fill="url(#${id}b)"/>
    <path d="M24 60h72" stroke="#000" stroke-opacity=".25" stroke-width="2"/>
    <rect x="54" y="52" width="12" height="48" fill="url(#${id}r)" opacity=".9"/>
    <rect x="18" y="40" width="84" height="17" rx="5" fill="url(#${id}l)"/>
    <rect x="18" y="40" width="84" height="5" rx="3" fill="#fff" opacity=".22"/>
    <rect x="53" y="40" width="14" height="17" fill="url(#${id}r)"/>
    <path d="M60 41c-7-14-25-15-22-5 2 6 13 6 22 5zM60 41c7-14 25-15 22-5-2 6-13 6-22 5z" fill="url(#${id}r)" stroke="${shade(c, -.3)}" stroke-width="1.2"/>
    <circle cx="60" cy="41" r="5" fill="#fff"/>
    <circle cx="40" cy="78" r="13" fill="#000" opacity=".28"/>
    <g transform="translate(29 67) scale(.92)" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${m}</g>
    <path d="M100 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM16 26l1.4 3.4 3.4 1.4-3.4 1.4L16 35.6l-1.4-3.4-3.4-1.4 3.4-1.4z" fill="#fff" opacity=".85"/></svg>`;
}
function rocketSVG() {
  const id = 'rk' + (ARTN++);
  return `<svg class="rsvg" viewBox="0 0 140 120" aria-hidden="true"><defs>
    <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#dbe7ff"/><stop offset="1" stop-color="#94a9d6"/></linearGradient>
    <linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff3d6e"/><stop offset="1" stop-color="#ff8a3d"/></linearGradient>
    <radialGradient id="${id}w" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#bff3ff"/><stop offset="1" stop-color="#1d6fd8"/></radialGradient>
    <linearGradient id="${id}x" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe066"/><stop offset=".5" stop-color="#ff9a1f"/><stop offset="1" stop-color="#ff3d00" stop-opacity="0"/></linearGradient></defs>
    <g transform="rotate(-38 70 60)">
      <path d="M38 60c-14-8-30-6-36 0 6 6 22 8 36 0z" fill="url(#${id}x)" class="rflame"/>
      <path d="M50 45L34 34l-2 14zM50 75L34 86l-2-14z" fill="url(#${id}f)"/>
      <path d="M36 60c0-14 22-26 58-26 18 0 30 12 34 26-4 14-16 26-34 26-36 0-58-12-58-26z" fill="url(#${id}b)"/>
      <path d="M112 42c8 5 13 11 16 18-3 7-8 13-16 18 4-6 6-12 6-18s-2-12-6-18z" fill="url(#${id}f)"/>
      <circle cx="86" cy="60" r="12" fill="url(#${id}w)" stroke="#fff" stroke-width="4"/>
      <circle cx="82" cy="56" r="3.5" fill="#fff" opacity=".8"/>
      <path d="M58 52v16" stroke="#ff4d6d" stroke-width="5" stroke-linecap="round"/>
      <path d="M48 60h-10" stroke="#94a9d6" stroke-width="3" stroke-linecap="round"/></g></svg>`;
}
function freeSVG(kind) { // FREE24: soat + sovg'a; FREE: sovg'alar to'plami
  if (kind === '24') return `<svg class="psvg" viewBox="0 0 120 110" aria-hidden="true">${caseSVG({ id: 'free', c: '#f5b301' }).replace(/^<svg[^>]*>|<\/svg>$/g, '')}<g transform="translate(76 8)"><circle cx="17" cy="17" r="16" fill="#1c1c22" stroke="#ffd34d" stroke-width="3"/><path d="M17 8v9l6 4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g></svg>`;
  const a = caseSVG({ id: 'adult', c: '#ec4899' }).replace(/^<svg[^>]*>|<\/svg>$/g, ''), b = caseSVG({ id: 'magic', c: '#8b5cf6' }).replace(/^<svg[^>]*>|<\/svg>$/g, ''), d = caseSVG({ id: 'gem', c: '#22d3ee' }).replace(/^<svg[^>]*>|<\/svg>$/g, '');
  return `<svg class="psvg" viewBox="0 0 120 110" aria-hidden="true"><g transform="translate(-14 30) scale(.62)">${b}</g><g transform="translate(58 30) scale(.62)">${d}</g><g transform="translate(18 4) scale(.8)">${a}</g></svg>`;
}

function gemSVG(c) { const id = 'gm' + (ARTN++); return `<svg viewBox="0 0 48 48" class="asvg"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(c, .55)}"/><stop offset="1" stop-color="${shade(c, -.35)}"/></linearGradient></defs><path d="M12 8h24l8 11-20 23L4 19z" fill="url(#${id})"/><path d="M4 19h40M18 8l6 11 6-11M24 19v23M12 8l6 11M36 8l-6 11" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.4"/><path d="M14 10h8l-4 7z" fill="#fff" opacity=".45"/></svg>` }
function bombSVG() { return `<svg viewBox="0 0 48 48" class="asvg"><circle cx="21" cy="28" r="15" fill="#2b2b33"/><circle cx="16" cy="23" r="4" fill="#fff" opacity=".25"/><path d="M30 16l5-5" stroke="#a16207" stroke-width="4" stroke-linecap="round"/><path d="M37 5l1.4 3.4 3.4 1.4-3.4 1.4L37 15l-1.4-3.8L32 10l3.6-1.6z" fill="#fbbf24"/></svg>` }
function symSVG(k) { const P = { gem: gemSVG('#38bdf8'), heart: `<svg viewBox="0 0 48 48" class="asvg"><path d="M24 42S6 31 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24z" fill="#ff4d8d"/><path d="M14 14a5 5 0 0 1 6 1" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/></svg>`, star: `<svg viewBox="0 0 48 48" class="asvg"><path d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z" fill="#ffd34d" stroke="#f59e0b" stroke-width="2" stroke-linejoin="round"/></svg>`, seven: `<svg viewBox="0 0 48 48" class="asvg"><path d="M10 8h28l-14 34h-9l13-26H10z" fill="#ff3d6e" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/></svg>` }; return P[k] || P.gem }
function dieSVG(n) { const pos = { 1: [[24, 24]], 2: [[15, 15], [33, 33]], 3: [[14, 14], [24, 24], [34, 34]], 4: [[15, 15], [33, 15], [15, 33], [33, 33]], 5: [[15, 15], [33, 15], [24, 24], [15, 33], [33, 33]], 6: [[15, 13], [33, 13], [15, 24], [33, 24], [15, 35], [33, 35]] }[n]; return `<svg viewBox="0 0 48 48" class="asvg"><rect x="3" y="3" width="42" height="42" rx="10" fill="#fff"/><rect x="3" y="33" width="42" height="12" rx="8" fill="#000" opacity=".08"/>${pos.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.4" fill="${n === 1 ? '#ef4444' : '#1f2937'}"/>`).join('')}</svg>` }
{ // Play Hub — Telegram stikerlari o'rniga original chizmalar
  const strip = sv => sv.replace(/^<svg[^>]*>|<\/svg>$/g, '');
  const M = { 'Astral Shard': () => gemSVG('#22d3ee'), 'Hex Pot': bombSVG, 'Neko Helmet': () => caseSVG({ id: 'gem', c: '#38bdf8' }), 'Plush Pepe': () => caseSVG({ id: 'magic', c: '#a855f7' }), 'Hypno Lollipop': () => symSVG('heart'), 'Jolly Chimp': () => symSVG('star'), 'Stellar Rocket': () => symSVG('seven'), 'Precious Peach': () => dieSVG(5), 'Kissed Frog': () => dieSVG(3), 'Signet Ring': () => caseSVG({ id: 'ring', c: '#eab308' }) };
  [].forEach(e => { const f = M[e.dataset.g];   // v14: SVG o'rniga haqiqiy sovg'a rasmlari qoladi
 if (!f) return; let sv = f(); if (e.closest('.c-crf') && e.dataset.g === 'Kissed Frog') sv = caseSVG({ id: 'pepe', c: '#22c55e' }); if (e.closest('.c-crf') && e.dataset.g === 'Astral Shard') sv = caseSVG({ id: 'gem', c: '#22d3ee' }); if (e.closest('.c-dic') && e.dataset.g === 'Plush Pepe') sv = dieSVG(6); e.innerHTML = sv; e.removeAttribute('data-g'); e.dataset.f = 1; e.classList.add('oart') });
}
const BOXES = [   // tartib va narxlar — 578/580.mp4 uy sahifasi (2026-12-04)
  { id: 'farm', n: 'Farm', p: 0.1, tag: 'farm', c: '#22c55e', art: ['Plush Pepe', 'Astral Shard', 'Ion Gem'] },
  { id: 'winter', n: 'Winter', p: 3.5, tag: 'lim', c: '#60a5fa', art: ['Mighty Arm', 'Precious Peach', 'Perfume Bottle'] },
  { id: 'heaven', n: 'Heaven', p: 10, tag: 'new', c: '#60a5fa', art: ['Faith Amulet', 'Eternal Candle', 'Jelly Bunny'] },
  { id: 'hell', n: 'Hell', p: 10, tag: 'new', c: '#ef4444', art: ['Evil Eye', 'Voodoo Doll', 'Electric Skull'] },
  { id: 'movie', n: 'Movie', p: 4, c: '#eab308', art: ['Mini Oscar', 'Vintage Cigar', 'Record Player'] },
  { id: 'telegram', n: 'Telegram', p: 5, c: '#3b82f6', art: ['Input Key', "Durov's Cap", 'Star Notepad'] },
  { id: 'space', n: 'Space', p: 6, c: '#8b5cf6', art: ['Heart Locket', 'Stellar Rocket', 'Moon Pendant'] },
  { id: 'adult', n: '18+', p: 7, c: '#e11d48', art: ['Sharp Tongue', 'Sky Stilettos', 'Love Potion'] },
  { id: 'money', n: 'Money', p: 8, c: '#22c55e', art: ['Loot Bag', 'Money Pot', 'Swag Bag'] },
  { id: 'pepe', n: 'Pepe', p: 15, c: '#84cc16', art: ['Plush Pepe', 'Kissed Frog', 'Pet Snake'] },
  { id: 'black', n: 'Black', p: 20, c: '#71717a', art: ["Durov's Cap", 'Electric Skull', 'Heroic Helmet'] },
  { id: 'onyx', n: 'Onyx Black', p: 8, c: '#a1a1aa', art: ['Plush Pepe', 'Swiss Watch', 'Top Hat'] },
  { id: 'arm', n: 'Arm', p: 2, c: '#6366f1', art: ['Mighty Arm', 'Jolly Chimp', 'Artisan Brick'] },
  { id: 'heart', n: 'Heart', p: 2, c: '#ec4899', art: ['Heart Locket', 'Eternal Rose', 'Love Potion'] },
  { id: 'perfume', n: 'Perfume', p: 4, c: '#ec4899', art: ['Perfume Bottle', 'Love Potion', 'Neko Helmet'] },
  { id: 'oscar', n: 'Oscar', p: 4, c: '#facc15', art: ['Mini Oscar', 'Crystal Ball', 'Kissed Frog'] },
  { id: 'ring', n: 'Ring', p: 8, c: '#eab308', art: ['Signet Ring', 'Bonded Ring', 'Swiss Watch'] },
  { id: 'gem', n: 'Gem', p: 9, c: '#22d3ee', art: ['Astral Shard', 'Eternal Rose', 'Scared Cat'] },
  { id: 'peach', n: 'Peach', p: 15, c: '#c084fc', art: ['Precious Peach', 'Mini Oscar', 'Genie Lamp'] },
  { id: 'kitty', n: 'Kitty', p: 20, c: '#a3e635', art: ['Scared Cat', 'Mad Pumpkin', 'Top Hat'] },
  { id: 'cap', n: 'Cap', p: 25, c: '#64748b', art: ["Durov's Cap", 'Neko Helmet', 'Scared Cat'] },
  { id: 'epic', n: 'Epic', p: 30, c: '#d946ef', art: ['Plush Pepe', 'Perfume Bottle', "Durov's Cap"] },
  { id: 'vip', n: 'VIP', p: 80, c: '#facc15', art: ['Plush Pepe', "Durov's Cap", 'Heart Locket'] },
  { id: 'elite', n: 'Elite', p: 125, c: '#38bdf8', art: ['Plush Pepe', 'Heart Locket', 'Precious Peach'] }
];
// 578/580.mp4 dan olingan haqiqiy ro'yxatlar (js/boxdata.js): yangi sovg'alar (Resistance Dog, Myth Mask…) katalogga qo'shiladi
const BXI = k => `assets/box/i/${k}.webp`;
(function bdGifts() {
  const D = window.BOXDATA || {};
  Object.values(D).forEach(L => L.forEach(r => {
    if (r[0] === 'bal' || r[0] === 'none') return;
    let g = GBS[r[4]] || GBN[r[0]];
    if (!g) { g = mkGift([r[0], r[4], r[1], '🎁', []], GIFTS.length); g.img = r[3] ? BXI(r[3]) : ''; GIFTS.push(g); GBN[g.n] = g; GBS[g.sh] = g }
  }));
  BYPRICE = [...GIFTS].sort((a, b) => a.p - b.p);
})();
const bdImg = o => o.img ? `<span class="gi-wrap"><img class="gim" src="${BXI(o.img)}" alt="${esc(o.g.n)}" draggable="false"></span>` : o.ms ? GIM(o.g, o.ms) : GI(o.g);
// karta — 578/580.mp4: rasm (oltin ramka), narx belgisi, nom, belgi (model / ⚫Black / ⚫Onyx Black / Random / yo'q); foiz ko'rsatilmaydi
function ocCard(o) {
  if (o.none) return `<div class="ocx nn"><div class="im"><img src="assets/ui/box_tile_nothing.png" alt="" draggable="false"><em>0.00${GEM}</em></div><b>Nothing</b></div>`;
  if (o.bal) return `<div class="ocx bl"><div class="im">${GEM.replace('class="gem"', 'class="gem" style="width:56%;height:56%"')}<em>${fmt(o.v)}${GEM}</em></div><b>${o.v} ${CUR} Balance</b><span class="md">Balance</span></div>`;
  const t = o.tag || '', bk = /^(Black|Onyx Black)$/.test(t);
  return `<div class="ocx"><div class="im">${bdImg(o)}<em>${fmt(o.v)}${GEM}</em></div><b>${esc(o.g.n)}</b>${t ? `<span class="md ${bk ? 'bk' : ''}">${bk ? '<i></i>' : ''}${esc(t)}</span>` : ''}</div>`;
}
// rasm kaliti: sh|belgi|narx → assets/box/i (serverdan kelgan yutuq va Backpack uchun)
const BDIMG = {}; Object.values(window.BOXDATA || {}).forEach(L => L.forEach(r => { if (r[3]) { BDIMG[`${r[4]}|${r[2]}|${r[1]}`] = r[3]; if (r[2] === 'Random') BDIMG[`${r[4]}||${r[1]}`] = r[3] } }));
window.BDIMG = BDIMG;
function bdOuts(bx) {
  const L = (window.BOXDATA || {})[bx.id]; if (!L) return null;
  return L.map(r => r[0] === 'bal' ? { bal: true, v: r[1] } : r[0] === 'none' ? { none: true, v: 0 } : { g: GBS[r[4]] || GBN[r[0]], v: r[1], tag: r[2], img: r[3], ms: r[5] || null });
}
const TOPC = ['Plush Pepe', 'Heart Locket', "Durov's Cap", 'Scared Cat', 'Precious Peach', 'Heroic Helmet', 'Loot Bag', 'Astral Shard'];
const BOOSTS = [1, 3, 10, 20, 50, 100];
// BOOST shkalasi — jonli skrinshot (Farm Box): belgilar trekning 3.7/12.7/27.6/40.5/62.7/100 % ida, chiziqlar 7.3/12.9/18.5/27.6/40.5/62.7 %
const BST_F = [.037, .127, .276, .405, .627, 1], BST_TK = [.073, .129, .185, .276, .405, .627];
const gOk = n => GBN[n] || GBN[n.replace(/'/g, '’')];
function boxPool(bx) {
  const set = new Map();
  [...bx.art, ...TOPC].forEach(n => { const g = gOk(n); if (g) set.set(g.n, g) });
  BYPRICE.filter(g => g.p <= Math.max(6, bx.p * 3)).slice(0, 10).forEach(g => set.set(g.n, g));
  return [...set.values()];
}
// natijalar: sovg'alar + balans; EV = 0.92 × narx (power-law og'irliklar, bisection)
function boxOdds(bx, boost) {
  const cost = bx.p * (boost || 1); const bd = bdOuts(bx);
  if (bd) {   // haqiqiy ro'yxat: qiymatga teskari darajali og'irlik, EV = RTP × narx (bisection); "Nothing" (Farm) — qolgan ehtimol
    const outs = bd.filter(o => !o.none), hasNone = bd.some(o => o.none), target = cost * RTP('cases');
    let lo = 0, hi = 8, a = 1, q = 1;
    for (let i = 0; i < 50; i++) { a = (lo + hi) / 2; const w = outs.map(o => Math.pow(Math.max(o.v, .01), -a)), sw = w.reduce((x, y) => x + y); const ev = outs.reduce((t, o, j) => t + o.v * w[j] / sw, 0); if (ev > target) lo = a; else hi = a }
    const w = outs.map(o => Math.pow(Math.max(o.v, .01), -a)), sw = w.reduce((x, y) => x + y);
    if (hasNone) { const ev = outs.reduce((t, o, j) => t + o.v * w[j] / sw, 0); q = Math.min(1, target / ev) }
    outs.forEach((o, j) => o.w = q * w[j] / sw);
    return hasNone ? [...outs, { none: true, v: 0, w: 1 - q }] : outs;
  }
  const pool = boxPool(bx);
  if (bx.p > 0 && bx.p <= 0.1) {   // Farm (BOOST): sovg'a yoki hech narsa — 408.mp4 0:36–0:46 ("⊘" plitkalar, "Not This Time")
    const g = pool.map(x => ({ g: x, v: x.p })), w = g.map(o => Math.pow(o.v, -1)), sw = w.reduce((x, y) => x + y);
    const ev = g.reduce((t, o, j) => t + o.v * w[j] / sw, 0), q = Math.min(1, cost * RTP('cases') / ev);
    g.forEach((o, j) => o.w = q * w[j] / sw); g.push({ none: true, v: 0, w: 1 - q }); return g;
  }
  const outs = pool.map(g => ({ g, v: g.p }));
  [.15, .35, .6, .9, 1.4, 2.5].forEach(k => outs.push({ bal: true, v: Math.max(.01, Math.round(cost * k * 100) / 100) }));
  const target = cost * RTP('cases'); let lo = 0, hi = 8, a = 1;
  for (let i = 0; i < 50; i++) { a = (lo + hi) / 2; const w = outs.map(o => Math.pow(o.v, -a)); const s = w.reduce((x, y) => x + y); const ev = outs.reduce((t, o, j) => t + o.v * w[j] / s, 0); if (ev > target) lo = a; else hi = a }
  const w = outs.map(o => Math.pow(o.v, -a)); const s = w.reduce((x, y) => x + y);
  outs.forEach((o, j) => o.w = w[j] / s);
  return outs;
}
function rollOut(outs) { let r = Math.random(); for (const o of outs) { if (r < o.w) return o; r -= o.w } return outs[0] }
// v14: qutilar va promo kartalarida Telegram sovg'alarining 3D rasmlari (o'z SVG chizmalarimiz o'rniga)
function gStack(names, cls) { const g = names.map(n => gOk(n) || byName(n)).filter(Boolean); return `<div class="gstk ${cls || ''}">${g.map((x, i) => `<span class="gs${i}">${GI(x)}</span>`).join('')}</div>` }
function boxArt(bx) {
  return `<div class="art cover gart" style="--bc:${bx.c}"><img src="assets/box/${bx.id}.png" alt="${esc(bx.n)}" decoding="async" draggable="false"></div>`;
}
function boxCard(bx) {
  const rib = bx.tag === 'lim' ? `<span class="rib lim"><img class="capture-leaf" src="assets/imported/capture/epic/images/leaf-icon.svg" alt="" draggable="false">LIMITED</span>` : bx.tag === 'new' ? `<span class="rib new">${IC.bolt}NEW</span>` : '';
  return `<button class="bx ${bx.tag === 'farm' ? 'farm' : ''}" data-box="${bx.id}">
    ${bx.id === 'autumn' || bx.id === 'winter' ? '' : rib}${boxArt(bx)}
    <div class="ft"><b>${esc(bx.n)}</b><em>${fmt(bx.p).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1')} ${GEM}</em></div>
  </button>`;
}

// HOME: Rocket / PvP Hub / Play Hub bannerlari index.html da.
// Ulardan keyin Epic kabi: Free24 + Free kartalari, so'ng barcha qutilar bitta 2 ustunli gridda.
const homeRoot = $('#home');
const freeCards = `<button class="bx f24" data-go="daily"><div class="art cover"><img src="assets/box/free24.png" alt="Free 24h" decoding="async" draggable="false"><div class="cdov" id="f24cd"><i>${IC.clock}</i><span></span></div></div><div class="ft"><b>Free<br>24h</b><em class="fy">${IC.cal}FREE</em></div></button>
  <button class="bx fre" data-box="free"><div class="art cover"><img src="assets/box/free.png" alt="Free" decoding="async" draggable="false"></div><div class="ft"><b>Free</b><em>${IC.gift}FREE</em></div></button>`;
if (homeRoot && !$id('boxGrid')) {
  const anchor = homeRoot.querySelector('.epic-home-banners') || homeRoot.lastElementChild;
  anchor.insertAdjacentHTML('afterend', `<div class="boxes" id="boxGrid">${freeCards}${BOXES.map(boxCard).join('')}</div>`);
}
// The React Home screen owns the section, so it renders the same local box
// grid from this markup builder (prices, ribbons and art stay in one place).
window.RIKI_HOME_BOXES = () => `${freeCards}${BOXES.map(boxCard).join('')}`;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-box]');
  if (b && !e.target.closest('.modal')) openBox(b.dataset.box);
});

const FREEBOX = { id: 'free', n: 'Free', p: 0, c: '#8b5cf6', art: ['Hypno Lollipop', 'Neko Helmet', 'Desk Calendar'] };
const BX = { cur: null, boost: 1, busy: false };
// Free24: olingandan keyin Epic kabi xira rasm + soat + qolgan vaqt
function f24Tick() { const o = $id('f24cd'); if (!o) return; const left = S.daily + 864e5 - Date.now(); o.classList.toggle('on', left > 0); if (left > 0) { const h = Math.floor(left / 36e5), m = Math.floor(left % 36e5 / 6e4); o.querySelector('span').textContent = `${h}h ${m}m` } }
f24Tick(); setInterval(f24Tick, 20000);
sec('boxp');
function openBox(id) { BX.cur = id === 'free' ? FREEBOX : BOXES.find(b => b.id === id); BX.boost = 1; go('boxp') }
function reelTile(o) { if (o.none) return `<div class="tl none"><img src="assets/ui/box_tile_nothing.png" alt="" draggable="false"></div>`; if (o.bal) return `<div class="tl bal">${GEM}</div>`;    // 093753.mp4 (Heaven/Hell): narxi ≥ quti narxi — oltin (#f2c026); arzonroq — ko'k (#40a8ee→#5b6be9) yoki binafsha (#ca33ea→#8a4eee); Black/Onyx — qora; balans — yashil-moviy
  const bp = (BX.cur && BX.cur.p) || 0, h = [...(o.g.sh || '')].reduce((a, c) => a + c.charCodeAt(0), 0);
  const cls = /^(Black|Onyx Black)$/.test(o.tag || '') ? 'blk' : !bp || o.v >= bp || cur === 'daily' ? 'gf' : h % 2 ? 'cb' : 'cp';
  return `<div class="tl ${cls}">${o.g.img ? bdImg(o) : o.ms ? GIM(o.g, o.ms) : GI(o.g)}</div>` }
function boxRender() {
  if (window.__rikiBoxReact) return;
  const bx = BX.cur; if (!bx) return; const free = !bx.p;
  const canBoost = !free && bx.p <= 0.1, bst = canBoost ? BX.boost : 1; // BOOST faqat 0.1 TON'lik kasede
  const outs = free ? freeOdds() : boxOdds(bx, bst);
  const cost = bx.p * bst;
  const gifts = outs.filter(o => !o.bal && !o.none).sort((a, b) => b.v - a.v);
  const bi = BOOSTS.indexOf(BX.boost);
  sec('boxp', `<div class="bxh">${esc(bx.n)} Box</div>
  <div class="reel2 ${bx.id === 'black' ? 'bk' : ''}"><div class="tr" id="bxTr">${Array.from({ length: 14 }, () => reelTile(dShow(outs))).join('')}</div><div class="dim"></div><div class="ln"></div></div>
  ${!canBoost ? '' : `<div class="boost"><small>BOOST</small><div class="row"><button id="bsM">−</button><div class="bar">${BST_TK.map(f => `<i style="left:${f * 100}%"></i>`).join('')}<b style="width:${BST_F[bi] * 100}%"></b></div><button id="bsP">+</button></div><div class="lb">${BOOSTS.map((b, j) => `<span class="${b === BX.boost ? 'on' : ''}" style="left:${BST_F[j] * 100}%">x${b}</span>`).join('')}</div><p>Higher boost — better drops</p></div>`}
  <div style="margin-top:12px">${free ? `<div class="pc3"><label class="pcin"><input id="pcIn" placeholder="Enter promo code to open the box" autocomplete="off" maxlength="32" value="${BX.promo && BX.promo !== 'server' ? esc(BX.promo) : ''}"><i>${IC.gift}</i></label></div><p class="pcn3">Check our community for new codes</p><button class="pcgo" id="pcGo">${IC.gift}Open Free Box</button>`: cost > S.bal ? `<button class="btn-o" id="bxTop">${IC.wallet}Top Up Balance</button>` : `<button class="bxopen ${canBoost ? 'g' : ''}" id="bxGo">Open for ${+cost.toFixed(2)} ${CUR} ${GEM}</button>`}</div>
  <div class="boxsec">${canBoost ? IC.box + 'Possible Outcomes' : '<img class="bsi" src="assets/ui/ic_box_sec.png" alt="">Collections in this Box'}</div>
  <div class="oc">${bdOuts(free ? FREEBOX : bx) ? bdOuts(free ? FREEBOX : bx).map(ocCard).join('') : gifts.map(o => `<div class="ocx"><div class="im">${GI(o.g)}<em>${fmt(o.v)}${GEM}</em></div><b>${esc(o.g.n)}</b><span class="md">Random</span></div>`).join('')}</div>`);
  const m = $id('bsM'), p = $id('bsP');
  if (m) { m.onclick = () => { BX.boost = BOOSTS[Math.max(0, bi - 1)]; boxRender() }; p.onclick = () => { BX.boost = BOOSTS[Math.min(BOOSTS.length - 1, bi + 1)]; boxRender() } }
  const tp = $id('bxTop'); if (tp) tp.onclick = () => go('topup');
  const gb = $id('bxGo'); if (gb) gb.onclick = () => boxOpen(outs, cost, free);
  // Free Box (jonli skrinshot): kod maydoni + "Open Free Box" — kod tekshiriladi va quti darhol ochiladi
  const pg = $id('pcGo'); if (pg) pg.onclick = async () => {
    if (BX.busy || pg.disabled) return;
    const code = ($id('pcIn').value || '').trim();
    if (!BX.promo) {
      if (!code) { toast('Enter a promo code'); $id('pcIn').focus(); hapN('error'); return }
      if (!NET.on) { offSync(); return }
      pg.disabled = true; pg.classList.add('ld');
      try { await api('/api/promo', { method: 'POST', body: { code } }); BX.promo = code; hapN('success') } catch (e) { toast(esc(e.message)); hapN('error'); pg.disabled = false; pg.classList.remove('ld'); return }
    }
    boxOpen(outs, cost, true);
  };
}
async function boxOpen(outs, cost, free) {
  if (BX.busy) return; const bx = BX.cur;
  if (free) { if (!BX.promo) return; BX.promo = null } else { if (cost > S.bal) { go('topup'); return } setBal(-cost) }
  BX.busy = true; const win = rollOut(outs);
  const items = Array.from({ length: 46 }, () => dShow(outs)); items[38] = win;
  const tr = $id('bxTr'); tr.innerHTML = items.map(reelTile).join(''); tr.style.transition = 'none'; tr.style.transform = 'translateX(0)';
  const gbtn = $id('bxGo'); if (gbtn) { gbtn.className = 'btn-skip'; gbtn.innerHTML = `<img class="uic" src="assets/ui/ic_bolt.png" alt="">Skip`; gbtn.onclick = () => { tr.style.transition = 'transform .25s ease-out' } }
  await sleep(40);
  const mid = tr.parentElement.clientWidth / 2; tr.style.transition = 'transform .76s cubic-bezier(.08,.72,.12,1)'; const c38 = tr.children[38]; tr.style.transform = `translateX(${-(c38.offsetLeft + c38.offsetWidth / 2 - mid) + rnd(-c38.offsetWidth * .35, c38.offsetWidth * .35)}px)`;
  hap('medium');
  await new Promise(r => { const t0 = Date.now(); const ck = () => { if (Date.now() - t0 > 780 || tr.style.transition.startsWith('transform .25')) { setTimeout(r, 80) } else setTimeout(ck, 60) }; ck() });
  boxPay(win, (free ? 'Free' : bx.n) + ' Box', cost);
  BX.busy = false; boxRender(); save();
  try { window.dispatchEvent(new Event('riki:box')); } catch (e) {}
}
function boxPay(win, game, cost) {
  if (win.none) { logGame(game, cost, 0, ''); loseSheet(cost); S.cnt.box = (S.cnt.box || 0) + 1; return }
  if (win.bal) { setBal(win.v); logGame(game, cost, win.v, CUR); balModal(win.v) }
  else {
    const g = win.g; let it;
    if (win.tag !== undefined) {   // haqiqiy ro'yxatdagi aniq NFT: narx, model va rasm kartadagidek
      it = addItem(g, win.v, null, win.tag && win.tag !== 'Random' ? win.tag : null, win.ms || null); if (win.img && g.img) { it.img = win.img; save() }   // kesilgan rasm faqat katalogda yo'q sovg'alarga (boshqalariga shaffof rasm)
    } else { const mods = g.mods.filter(m => m[2] <= g.p * 1.6); const md = mods.length && Math.random() < .7 ? pick(mods) : null; it = addItem(g, g.p, null, md ? md[0] : null, md ? md[1] : null) }
    logGame(game, cost, it.v, itName(it)); balModal(it.v, { g, ms: it.ms, img: it.img }, 'You won a gift!');
  }
  S.cnt.box = (S.cnt.box || 0) + 1;
}
window.BX = BX; window.BOOSTS = BOOSTS; window.BST_F = BST_F; window.BST_TK = BST_TK;
window.boxOdds = boxOdds; window.freeOdds = freeOdds; window.bdOuts = bdOuts; window.ocCard = ocCard; window.dShow = (outs) => (typeof dShow === 'function' ? dShow(outs) : null); window.reelTile = reelTile;
window.boxOpenLegacy = boxOpen;
ENTER.boxp = boxRender;
// "Not This Time" — 408.mp4 0:44 (frames2/05)
document.body.insertAdjacentHTML('beforeend', `<div class="modal sheet2 lsm" id="lsM"><div class="mbox"><span class="grab"></span><button class="mx" data-close>✕</button><h3>Not This Time</h3><p>Don't give up! Try again for a chance to hit the jackpot!</p><img class="shr" src="assets/ui/lose_shrug.png" alt="" draggable="false"><b>Better Luck Next Time!</b><button class="ta" id="lsTry"></button><button class="ml" data-close>Maybe Later</button></div></div>`);
function loseSheet(cost) { $id('lsTry').innerHTML = `Try Again for ${+cost.toFixed(2)} ${GEM}`; $id('lsTry').onclick = () => { closeM('lsM'); const b = $id('bxGo'); if (b) b.click() }; openM('lsM'); hapN('error') }

// =====================================================================
//  DAILY BOX (FREE24)
// =====================================================================
const DAILY_R = ['Nail Bracelet', 'Bonded Ring', 'Signet Ring', 'Diamond Ring', 'Swiss Watch', 'Toy Bear', 'Jolly Chimp', 'Lush Bouquet', 'Chill Flame', 'Hypno Lollipop'];
function freeOdds() {   // Free Box: 578.mp4 ro'yxati (28 sovg'a, Random) + kichik balanslar (Daily kabi)
  const bd = bdOuts(FREEBOX); if (!bd) return dailyOdds();
  bd.forEach(o => o.w = .00025 * Math.min(4, 20 / o.v)); const bal = [[.05, .08], [.01, .5], [.005, .25], [.002, .17]].map(([v, w]) => ({ bal: true, v, w }));
  const all = bd.concat(bal), sm = all.reduce((t, o) => t + o.w, 0); all.forEach(o => o.w /= sm); return all;
}
function dailyOdds() {
  const bd = bdOuts({ id: 'daily' });
  if (bd) { const gifts = bd.filter(o => !o.bal), bal = bd.filter(o => o.bal);   // 578.mp4: 26 sovg'a (Random) + 0.05/0.01/0.005/0.002 balans
    gifts.forEach(o => o.w = .00025 * Math.min(4, 20 / o.v)); const bw = { 0.05: .08, 0.01: .5, 0.005: .25, 0.002: .17 }; bal.forEach(o => o.w = bw[o.v] || .05);
    const all = gifts.concat(bal), sm = all.reduce((t, o) => t + o.w, 0); all.forEach(o => o.w /= sm); return all }
  const gifts = DAILY_R.map(gOk).filter(Boolean).map(g => ({ g, v: g.p, w: .00025 * Math.min(4, 20 / g.p) }));
  const bal = [[.01, .5], [.02, .25], [.05, .12], [.1, .06], [.25, .03], [1, .005]].map(([v, w]) => ({ bal: true, v, w }));
  const all = gifts.concat(bal); const s = all.reduce((t, o) => t + o.w, 0); all.forEach(o => o.w /= s); return all;
}
function topRow() {
  const l = (NET.on ? NET.feed : (S.myFeed || [])).filter(x => x.sh || x.n); if (!l.length) return '<div id="topRow"></div>';   // faqat sovg'a yutuqlari
  const d = [...l].slice(0, 20).sort((a, b) => b.v - a.v)[0]; const g = GBS[d.sh] || byName(d.n); const m = Math.floor((Date.now() - d.t) / 6e4);
  return `<div class="toprow" id="topRow"><span class="hot">● HOT</span>${GI(g)}<div><b>${esc(d.n)}</b><small>${fmt(d.v)}${GEM}</small></div><time>${IC.clock}${m < 1 ? 'Just now' : m < 60 ? m + 'm ago' : Math.floor(m / 60) + 'h ago'}</time></div>`;
}
const DB = { busy: false };
// lenta to'ldiruvchi plitkalar (faqat ko'rinish; yutuq alohida rollOut bilan tanlanadi)
const dShow = outs => { const g = outs.filter(o => !o.bal); return Math.random() < .7 && g.length ? pick(g) : rollOut(outs) };
sec('daily');
function dailyRender() {
  const outs = dailyOdds(), left = Math.max(0, S.daily + 864e5 - Date.now());
  sec('daily', `<div class="dbx"><div class="dbh"><span class="ic2">${IC.cal}</span>Daily Box<small>Latest TOP drops <i></i><i></i></small></div>${topRow()}
  <div class="reel2"><div class="tr" id="dbTr">${Array.from({ length: 14 }, () => reelTile(dShow(outs))).join('')}</div><div class="dim"></div><div class="ln" style="background:#a78bfa"></div></div>
  ${left && !DB.busy ? `<div class="cbin">Come back in</div><div class="cdpill" id="dbCd">${IC.clock}${hms(left)}</div>` : `<button class="btn-y" id="dbGo" style="margin-top:12px">${IC.gift}Open Daily Box</button>`}</div>
  <div class="boxsec">${IC.box}Daily Rewards</div>
  <div class="oc">${(bdOuts({ id: 'daily' }) || outs.filter(o => !o.bal).sort((a, b) => b.v - a.v)).map(o => o.tag !== undefined || o.bal ? ocCard(o) : `<div class="ocx"><div class="im">${GI(o.g)}<em>${fmt(o.v)}${GEM}</em></div><b>${esc(o.g.n)}</b><span class="md">Random</span></div>`).join('')}</div>`);
  const b = $id('dbGo'); if (b) b.onclick = () => dailyOpen(outs);
}
async function dailyOpen(outs) {
  if (DB.busy || S.daily + 864e5 > Date.now()) return; DB.busy = true; S.daily = Date.now(); save();
  const win = rollOut(outs); const items = Array.from({ length: 46 }, () => dShow(outs)); items[38] = win;
  const tr = $id('dbTr'); tr.innerHTML = items.map(reelTile).join(''); tr.style.transition = 'none'; tr.style.transform = 'translateX(0)';
  const b = $id('dbGo'); let skip = false; b.className = 'btn-skip'; b.innerHTML = `<img class="uic" src="assets/ui/ic_bolt.png" alt="">Skip`; b.onclick = () => { skip = true; tr.style.transition = 'transform .25s ease-out' };
  await sleep(40); const mid = tr.parentElement.clientWidth / 2;
  tr.style.transition = 'transform .76s cubic-bezier(.08,.72,.12,1)'; const c38 = tr.children[38]; tr.style.transform = `translateX(${-(c38.offsetLeft + c38.offsetWidth / 2 - mid) + rnd(-c38.offsetWidth * .35, c38.offsetWidth * .35)}px)`;
  for (let t = 0; t < 47 && !skip; t++) await sleep(100); await sleep(300);
  boxPay(win, 'Daily Box', 0); DB.busy = false; dailyRender();
}
ENTER.daily = dailyRender;
// Handles for the React Daily Box screen: the roll, the reel filler, the art
// cards and the local reward payout all live in this closure, so the
// component reads them through this object instead of copying the logic.
window.RIKI_DAILY = { odds: dailyOdds, showcase: dShow, rollOut, card: ocCard, topRow, pools: bdOuts, pay: boxPay, reelTile, save, balance: () => S.daily };
setInterval(() => { if (!window.__rikiDailyReact && cur === 'daily') { const c = $id('dbCd'); if (c) c.innerHTML = `${IC.clock}${hms(S.daily + 864e5 - Date.now())}` } if (cur === 'boxp' && BX.cur && !BX.cur.p && !BX.busy) { const c = $('#boxp .cdpill'); if (c) c.innerHTML = `${IC.clock}${hms(S.freeBox + 864e5 - Date.now())}` } }, 1000);

// =====================================================================
//  TOP UP (Deposit) — demo
// =====================================================================
const TU = { t: 'gram' };
sec('topup');
openDeposit = function () { closeM('depM'); go('topup') };
const fakeAddr = 'UQ' + rndHex(3).toUpperCase().slice(0, 2) + 'w...' + rndHex(2).slice(0, 2).toUpperCase() + 'Bp';
function tuRender() {
  const t = TU.t;
  const tabs = [['gram', GEM.replace('class="gem"', 'class="gem" style="width:20px;height:20px"'), CUR], ['crypto', IC.coin, 'Other Crypto'], ['stars', IC.star, 'Stars'], ['gifts', IC.gift, 'Gifts']];
  let body = '';
  if (t === 'gram') body = `<div class="wpill">${GEM}${fakeAddr}${IC.logout}</div><div class="wbal"><small>Wallet Balance ${IC.wallet.replace('class="ic"', 'class="ic" style="width:15px;height:15px"')}</small><b>0.01${GEM}</b></div><div class="tul">Amount (minimum 0.1 ${CUR})</div><div class="inp"><input id="tuA" type="number" inputmode="decimal" placeholder="Enter amount..."><span class="gm">${GEM}</span></div><div class="tuq" style="grid-template-columns:repeat(3,1fr)"><button data-a="1">+1 ${CUR}</button><button data-a="10">+10 ${CUR}</button><button data-a="100">+100 ${CUR}</button></div><button class="btn-tu" id="tuGo">Top Up</button>`;
  else if (t === 'crypto') body = `<div class="tul">Amount (minimum 0.1 ${CUR})</div><div class="inp"><input id="tuA" type="number" inputmode="decimal" placeholder="Enter amount..."><span class="gm">${GEM}</span></div><div class="tuq" style="grid-template-columns:repeat(3,1fr)"><button data-a="1">+1 ${CUR}</button><button data-a="10">+10 ${CUR}</button><button data-a="100">+100 ${CUR}</button></div><button class="btn-tu" id="tuGo">Top Up</button>`;
  else if (t === 'stars') body = `<div class="tul">Amount in Stars (10 – 10 000)</div><div class="inp"><input id="tuA" type="number" inputmode="numeric" placeholder="0"></div><div class="tuq" style="grid-template-columns:repeat(5,1fr)"><button data-a="50">+50</button><button data-a="100">+100</button><button data-a="500">+500</button><button data-a="1000">+1k</button><button data-a="5000">+5k</button></div><button class="btn-tu st" id="tuGo">Top Up</button>`;
  else body = `<div class="tug"><div class="hd"><i>${IC.gift}</i><div><b>Top Up with Gifts</b><small>Send gifts to our bot and they'll appear in your backpack</small></div></div><div class="steps"><div class="sh">How it works<span>Hide steps ⌃</span></div><div class="st1"><i>1</i><div><b>Open Gift Bot</b><small>Click the button below to open @${GBOT} bot</small></div></div><div class="st1"><i>2</i><div><b>Send Your Gift</b><small>Send your gift directly to the bot.</small></div></div><div class="st1"><i>3</i><div><b>Gift Added to Backpack</b><small>Your gift will appear in your backpack within seconds. You can then quick-sell it for balance, or use them for upgrades, crafts, or in PvP and Rocket games</small></div></div><div class="okl"><span><b>Instant processing:</b> Gifts appear in your backpack immediately after sending</span></div><div class="okl"><span><b>Quick-sell option:</b> Sell gifts from your backpack for instant ${CUR} balance</span></div></div></div><button class="btn-p" id="tuBot" style="margin-top:15px">${IC.ext}Open @${GBOT}</button>`;
  sec('topup', `<div class="tuh"><button id="tuBk">${IC.back}</button>Top Up Balance</div><div class="tut">${tabs.map(x => `<button data-t="${x[0]}" class="${x[0] === t ? 'on' : ''}">${x[1]}${x[2]}</button>`).join('')}</div>${body}<p class="note" style="margin-top:15px">⚠️ Demo mode: no real payment is taken, demo ${CUR} is added.</p>`);
  $id('tuBk').onclick = back;
  $$('#topup .tut button').forEach(b => b.onclick = () => { TU.t = b.dataset.t; tuRender() });
  const A = $id('tuA'), G = $id('tuGo');
  const sync = () => { const v = parseFloat(A.value) || 0; const ok = t === 'stars' ? v >= 10 && v <= 10000 : v >= .1; G.classList.toggle('on', ok) };
  if (A) { A.oninput = sync; $$('#topup .tuq button').forEach(b => b.onclick = () => { A.value = (parseFloat(A.value) || 0) + +b.dataset.a; sync() }) }
  if (G) G.onclick = () => { const v = parseFloat(A.value) || 0; const add = t === 'stars' ? Math.round(v * .004 * 100) / 100 : v; if (!G.classList.contains('on')) return; setBal(add); S.dep += add; save(); A.value = ''; sync(); balModal(add) };
  const bt = $id('tuBot'); if (bt) bt.onclick = () => openLink(`https://t.me/${GBOT}`);
}
ENTER.topup = tuRender;

// =====================================================================
//  BACKPACK
// =====================================================================
const _bpRender = bpRender;
function bpEmpty() { return `<div class="bph">Backpack</div><div class="bpe"><div class="gi0">${GEM}</div><h3>Your backpack is empty</h3><p>Send your Telegram gifts to <a class="lnk" href="https://t.me/${GBOT}">our bot</a> and they will appear here.</p><button class="btn-p" id="bpSend">${IC.ext}Send a gift</button><div class="nt">Your gifts will appear here within a minute</div><div class="orsep">OR</div><p>Open boxes and win gifts right in the app.</p><button class="btn-p" id="bpBuy">Buy gifts</button></div>` }   // frames/14 (A 59.5 s)
const bpOrig = $id('backpack').innerHTML;
bpRender = function () {
  if (!S.inv.length) { $id('backpack').innerHTML = bpEmpty(); $id('bpSend').onclick = () => openLink(`https://t.me/${GBOT}`); $id('bpBuy').onclick = () => { go('home'); setTimeout(() => $id('boxGrid').scrollIntoView({ behavior: 'smooth' }), 120) }; return }
  if (!$id('bpGrid')) { $id('backpack').innerHTML = '<div class="bph">Your Gifts</div>' + bpOrig; $id('bpGrid').onclick = e => { const c = e.target.closest('.gift'); if (!c) return; const it = invGet(c.dataset.id); if (it) nftModal({ g: GIFTS[it.g], n: it.n, v: it.v, item: it, m: it.m, ms: it.ms }) }; $id('sellAll').onclick = () => { if (!S.inv.length) return; const v = Math.round(S.inv.reduce((s, x) => s + x.v, 0) * 100) / 100; if (!confirm(`Sell all for ${fmt(v)} ${CUR}?`)) return; S.inv = []; setBal(v); bpRender(); toast(`+${g$(v)}`) } }
  _bpRender();
};
ENTER.backpack = bpRender;

// =====================================================================
//  INVITE
// =====================================================================
ENTER.invite = () => {
  const pct = (NET.ref ? NET.ref.pct : 10).toString().replace(/\.0+$/, '');
  $id('invite').innerHTML = `<div class="ivc"><img class="ivt" src="assets/inv/tile_users.png" alt=""><div><h3>${T('Earn up to')} <em>${pct}%</em><br>${T('by inviting friends')}</h3><small>${T('from their deposits')}</small></div><button class="q" id="ivQ"><img src="assets/inv/btn_help.png" alt=""></button></div>
  <div class="ivb"><button class="btn-p" id="ivInv"><img src="assets/inv/ic_share.png" alt="">Invite Friends</button><button class="btn-d" id="ivCp"><img src="assets/inv/ic_copy.png" alt="">Copy Link</button></div>
  <div class="ivs">${typeof refInviteStat === 'function' ? refInviteStat('Total earned', fmt(S.invEarn).replace(/(\.\d\d)$/, '$10') + ' GRAM', refIcon('coins', 16)) : `<div>Total earned<b>${fmt(S.invEarn)}</b></div>`}${typeof refInviteStat === 'function' ? refInviteStat('My invites', S.ref, refIcon('users', 16)) : ''}</div>
  <div class="ivm"><b>My Invites <em>${S.ref}</em></b><div class="ne">No invites yet</div></div>`;
  $id('ivInv').onclick = () => openLink(`https://t.me/share/url?url=${encodeURIComponent(refLink())}&text=${encodeURIComponent(BRAND + ' — NFT gifts! Join:')}`);
  // frames2/60: "How referral works" oynasi
  $id('ivQ').onclick = () => { let m = $id('ivHow'); if (!m) { document.body.insertAdjacentHTML('beforeend', `<div class="modal sheet2" id="ivHow"><div class="mbox"><button class="mx" data-close><img src="assets/hub2/ic_x.png" alt=""></button><div class="ivh"><img class="ivt" src="assets/inv/tile_users.png" alt=""><b>How referral works</b></div><ol class="ivl"><li><i>1</i><span>Share your referral link with friends.</span></li><li><i>2</i><span>They join ${BRAND} using your link and make deposits.</span></li><li><i>3</i><span>You earn up to <em>${pct}%</em> from their deposits, credited to your balance.</span></li></ol><button class="ivok" data-close>Got it</button></div></div>`); m = $id('ivHow'); m.onclick = e => { if (e.target === m || e.target.closest('[data-close]')) m.classList.remove('on') } } m.classList.add('on') };
  $id('ivCp').onclick = () => copyTxt(refLink());
};

// =====================================================================
//  EARN + GIVEAWAYS
// =====================================================================
const _logGame = logGame;
logGame = function (game, bet, win, note) {
  const k = game.split(' ')[0]; S.cnt[k] = (S.cnt[k] || 0) + 1;
  _logGame(game, bet, win, note);
};
const LIMEND = Date.now() + 12 * 36e5 + 32 * 6e4;
const T5 = {
  lim: [{ id: 'pl20', n: 'Play Plinko 20 times', g: 'Plinko', need: 20, r: 50, go: 'plinko' }, { id: 'pl50', n: 'Play Plinko 50 times', g: 'Plinko', need: 50, r: 125, go: 'plinko' }, { id: 'pl100', n: 'Play Plinko 100 times', g: 'Plinko', need: 100, r: 250, go: 'plinko' }, { id: 'rk500', n: 'Play Rocket 500 times', g: 'Rocket', need: 500, r: 1000, go: 'rocket' }],
  day: [{ id: 'ref3', n: 'Send your referral link to 3 friends', need: 3, r: 5, act: 'share' }, { id: 'story', n: 'Share a Story', r: 5, act: 'story' }, { id: 'open', n: 'Open the app', r: 1, act: 'claim' }],
  extra: [{ id: 'dep', n: 'Make Deposit', r: 10, act: 'dep' }],
  one: [{ id: 'l25', n: 'Complete 25 limited tasks', need: 25, r: 100, cnt: 'limDone' }, { id: 'vip1', n: 'Reach VIP Level Iron', r: 1000, act: 'vip' }, { id: 'd100', n: 'Complete 100 daily tasks', need: 100, r: 250, cnt: 'dayDone' }]
};
const today = () => new Date().toDateString();
function tState(t, kind) {
  const st = S.tasks5[t.id] || {}; const doneToday = kind === 'day' && st.d === today(); const done = kind === 'day' ? doneToday : !!st.done;
  let prog = 0, need = t.need || 0;
  if (t.g) prog = S.cnt[t.g] || 0; else if (t.cnt) prog = S[t.cnt] || 0; else if (t.id === 'ref3') prog = S.ref;
  let ready = need ? prog >= need : true;
  if (t.act === 'dep') ready = S.dep > 0; if (t.act === 'vip') ready = S.wag >= 1000;
  return { done, prog: Math.min(prog, need), need, ready };
}
const E5 = { tab: 'earn', gt: 'active', gm: 'all', gs: 'end' };
// The React Earn screen reads the local task tables through these handles.
window.RIKI_TASKS = T5; window.RIKI_TASK_STATE = tState; window.RIKI_LIMEND = LIMEND; window.RIKI_E5 = E5;
window.RIKI_ICONS = IC; window.RIKI_TK = tk; window.RIKI_GEM = GEM; window.RIKI_HMS = hms;
// ---- Earn vazifalari SERVERDA (progress, claim, ticketlar) — Epic uslubidagi kartalar
const ET = { d: null, at: 0, busy: false }; window.ET = ET; window.E5 = E5;
const TKI = {
  cal: IC.cal, rocket: IC.rocket, plinko: IC.plinko, spins: IC.refresh, box: IC.gift, wallet: IC.wallet, star: IC.star,
  invite: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1"/><path d="M19 8v6M16 11h6"/></svg>',
  mines: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="14" r="7"/><path d="M15.5 8.5 18 6M18 3v1.5M21 6h-1.5M20.2 3.8l-1 1"/></svg>',
  dice: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="12" height="12" rx="2.5"/><path d="M15 13.5 19.6 9a2 2 0 0 0 0-2.8L15.8 2.4a2 2 0 0 0-2.8 0L9 6.4"/><circle cx="7" cy="17" r=".8" fill="currentColor"/><circle cx="11" cy="13" r=".8" fill="currentColor"/><circle cx="15.5" cy="5.5" r=".8" fill="currentColor"/></svg>',
  pvp: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2M9.5 17.5 21 6V3h-3L6.5 14.5M11 19l-6-6M8 16l-4 4M5 21l-2-2"/></svg>',
  upgrade: '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M12 16.5v-8M8.5 11.5 12 8l3.5 3.5" stroke="#1f1f1f" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chat: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/></svg>'
};
const tkLang = () => ({ ru: 'ru', uz: 'uz' })[(S.lang || '').slice(0, 2)] || 'en';
async function etPull(force) {
  if (!NET.on) return null;
  if (!force && ET.d && Date.now() - ET.at < 15000) return ET.d;
  try { ET.d = await api('/api/tasks?lang=' + tkLang()); ET.at = Date.now(); if (ET.d && ET.d.tix != null) { S.tix = ET.d.tix; save() } } catch (e) {}
  return ET.d;
}
function etNum(x) { return (Math.round(x * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }) }
// Earn kartasi — 2026-12-04 Epic skrinshotlari: Go (sovg'a belgisi), Share, Start, VIP, Claim (to'q sariq→sariq, ✦)
const TKG = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>';
const TKSP = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.9 15.5A2 2 0 0 0 8.5 14.1L2.4 12.5a.5.5 0 0 1 0-1l6.1-1.6a2 2 0 0 0 1.4-1.4l1.6-6.1a.5.5 0 0 1 1 0l1.6 6.1a2 2 0 0 0 1.4 1.4l6.1 1.6a.5.5 0 0 1 0 1l-6.1 1.6a2 2 0 0 0-1.4 1.4l-1.6 6.1a.5.5 0 0 1-1 0z"/><path d="M20 3v4M22 5h-4M4 17v2M5 18H3"/></svg>';
const TKSH = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>';
const TKT = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2h4M12 14l3-3"/><circle cx="12" cy="14" r="8"/></svg>';
const TKD = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9z"/><path d="M11 3 8 9l4 12 4-12-3-6M2 9h20"/></svg>';
function etNum(x) { return (Math.round(x * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }) }
function etCard(t) {
  const done = t.st === 'done';
  const lbl = t.act === 'invite' ? [TKSH, 'Share'] : t.act === 'story' ? [TKSH, 'Share story'] : t.act === 'dep' ? [IC.wallet, 'Deposit'] : t.act === 'vip' ? [TKD, 'VIP'] : t.go ? [TKG, 'Go'] : t.url ? ['', 'Join'] : ['', 'Start'];
  const btn = done ? `<button class="et-b dn">${IC.check || '✓'} Claimed</button>`
    : t.st === 'claim' && t.act !== 'story' ? `<button class="et-b cl" data-tc="${t.id}">${TKSP}Claim</button>`
    : `<button class="et-b go" data-tg="${t.id}">${lbl[0]}${lbl[1]}</button>`;
  const pg = t.need > 1 ? `<div class="et-pg"><b style="width:${Math.min(100, t.prog / t.need * 100)}%"></b></div><div class="et-pl"><span>Progress: ${etNum(t.prog)}/${etNum(t.need)}</span><span>${etNum(Math.max(0, t.need - t.prog))} remaining</span></div>` : '';
  const ic = t.ic === 'box' ? TKG : t.ic === 'share' || t.ic === 'story' ? TKSH : t.ic === 'clock' ? TKT : (TKI[t.ic] || IC.star);
  const tm = t.end ? `<span class="et-tm">${TKT}${hms(t.end * 1000 - Date.now()).replace(/ \d+s$/, '')}</span>` : '';
  return `<div class="et">${tm}<div class="et-h"><i class="et-ic">${ic}</i><b>${esc(t.n)}</b></div><div class="et-r"><span class="et-tk"><span class="tkic"></span>${t.r.toLocaleString('en-US').replace(/,/g, '')}</span>${btn}</div>${pg}</div>`;
}
function earnSrvRender(tabs) {
  const d = ET.d;
  if (!d) { $id('earn').innerHTML = tabs + `<div class="tix"><i><span class="tkic"></span></i><div><small>Your Tickets</small><b>${S.tix}<em>available</em></b></div><button id="tixQ">${typeof refIcon === 'function' ? refIcon('info', 14) : IC.info}</button></div><div class="empty" style="padding:40px 0">Loading tasks…</div>`; bindEarn(); return }
  const dep = d.dep || {}, owed = dep.owed || 0;
  $id('earn').innerHTML = tabs + `<div class="tix"><i><span class="tkic"></span></i><div><small>Your Tickets</small><b>${(d.tix ?? S.tix).toLocaleString('en-US').replace(/,/g, '')}<em>available</em></b></div><button id="tixQ">${typeof refIcon === 'function' ? refIcon('info', 14) : IC.info}</button></div>
  ${(d.lim || []).length ? `<div class="tkc"><small>${TKT}LIMITED TASKS</small>${d.lim.map(etCard).join('')}</div>` : ''}
  <div class="tkc"><small>${IC.cal}DAILY TASKS</small>${d.daily.map(etCard).join('')}</div>
  ${dep.rate ? `<div class="tkc"><div class="et et-dep"><div class="et-h"><i class="et-ic">${IC.spark}</i><div><b>Make Deposit</b><small>${dep.rate.toLocaleString('en-US').replace(/,/g, ' ')} tickets for every 1 TON deposited</small></div><span class="et-tk sm"><span class="tkic"></span>${owed}</span></div><div class="et-2"><button class="et-b go" data-dep>${IC.wallet}Deposit</button><button class="et-b ${owed > 0 ? 'cl' : 'off'}" data-tc="deposit" ${owed > 0 ? '' : 'disabled'}>${IC.spark}Claim</button></div></div></div>` : ''}
  <div class="tkc"><small><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>ONE-TIME TASKS</small>${d.once.map(etCard).join('')}</div>`;
  bindEarn();
  $$('#earn [data-tc]').forEach(b => b.onclick = () => etClaim(b.dataset.tc, b));
  $$('#earn [data-tg]').forEach(b => b.onclick = () => {
    const t = [...(d.lim || []), ...d.daily, ...d.once].find(x => x.id === b.dataset.tg); if (!t) return;
    if (t.go === 'farm') { go('home'); setTimeout(() => { const f = document.querySelector('[data-box=farm]'); f && f.click() }, 60); return }
    if (t.go) { go(t.go); return }
    if (t.act === 'story') { try { tg.shareToStory && tg.shareToStory('https://cdn.jsdelivr.net/gh/ssamy2/TelegramGiftsAssests@main/webp/by_name/plush_pepe.webp', { text: BRAND, widget_link: { url: refLink(), name: BRAND } }) } catch (e) {} setTimeout(() => etClaim('story', b), 2000); return }
    if (!t.go && !t.act && !t.url) { toast('Complete the task — progress is tracked automatically'); return }
    if (t.act === 'invite') { openLink(`https://t.me/share/url?url=${encodeURIComponent(refLink())}&text=${encodeURIComponent('🎁 ' + BRAND + ' — NFT gifts! Join:')}`); return }
    if (t.act === 'dep') { openDeposit(); return }
    if (t.act === 'vip') { go('profile'); return }
    if (t.url) { if (tg && tg.openTelegramLink && /t\.me\//.test(t.url)) tg.openTelegramLink(t.url); else openLink(t.url); b.innerHTML = 'Checking…'; setTimeout(() => etClaim('chan', b, true), 5000); return }
  });
}
async function etClaim(id, b, quiet) {
  if (ET.busy) return; ET.busy = true; if (b) b.disabled = true;
  try {
    const r = await api('/api/tasks/claim?lang=' + tkLang(), { method: 'POST', body: { id } });
    ET.d = r; ET.at = Date.now(); S.tix = r.tix; save(); hapN('success'); toastG(`+${r.got} tickets`);
  } catch (e) {
    const m = String(e.message || '');
    toast(m === 'subscribe first' ? 'Subscribe to the channel first, then press Claim' : m === 'not completed yet' ? 'Task is not completed yet' : m === 'already claimed' ? 'Already claimed' : m === 'nothing to claim' ? 'Nothing to claim yet — make a deposit' : 'Error: ' + m);
    if (quiet) await etPull(true);
  }
  ET.busy = false; if (cur === 'earn') earnRender();
}
function earnRender() {
  const tabs = `<div class="etabs"><button data-e="earn" class="${E5.tab === 'earn' ? 'on' : ''}">${typeof refIcon === 'function' ? refIcon('trophy', 15) : IC.trophy}Earn</button><button data-e="ga" class="${E5.tab === 'ga' ? 'on' : ''}">${typeof refIcon === 'function' ? refIcon('gift', 15) : IC.gift}Giveaways ${(() => { const n = gaList().filter(g => !(g.endAt <= Date.now() || g.status === 'ended')).length; return n ? `<span class="bd">${n}</span>` : '' })()}</button></div>`;
  if (E5.tab === 'earn' && NET.on) { earnSrvRender(tabs); return }
  if (E5.tab === 'ga') { if (!NET.on) gaLocalFinalize(); const dg = E5.det && gaList().find(x => x.id === E5.det); if (dg) { $id('earn').innerHTML = gaDetail(dg); bindGaDet(dg); return } E5.det = null; $id('earn').innerHTML = tabs + gaRender(); bindEarn(); return }
  const tkRow = (t, kind, ic) => {
    const s = tState(t, kind);
    const btn = s.done ? `<button class="dn">✓ Done</button>` : s.ready ? `<button class="${t.act === 'share' || t.act === 'story' ? '' : 'cl'}" data-claim="${t.id}" data-k="${kind}">${t.act === 'share' ? IC.share + 'Share' : t.act === 'story' ? IC.share + 'Share story' : 'Claim'}</button>` : t.go ? `<button data-gogame="${t.go}">${IC.plinko}Bet</button>` : t.act === 'dep' ? `<button data-dep>Deposit</button>` : t.act === 'vip' ? `<button data-go="profile">${ICO.gem2 || GEM}VIP</button>` : t.act === 'share' ? `<button data-claim="${t.id}" data-k="${kind}">${IC.share}Share</button>` : `<button data-st="${t.id}">Start</button>`;
    return `<div class="tk">${kind === 'lim' ? `<span class="tm">${IC.clock}${hms(LIMEND - Date.now()).replace(/ \d+s$/, '')}</span>` : ''}<div class="hd"><i>${ic}</i><b>${t.n}</b></div><div class="rw"><span>${tk(t.r)}</span>${btn}</div>${s.need ? `<div class="pg"><b style="width:${s.prog / s.need * 100}%"></b></div><div class="pl"><span>Progress: ${s.prog}/${s.need}</span><span>${s.need - s.prog} remaining</span></div>` : ''}</div>`;
  };
  $id('earn').innerHTML = tabs + `<div class="tix"><i><span class="tkic"></span></i><div><small>Your Tickets</small><b>${S.tix}<em>available</em></b></div><button id="tixQ">${typeof refIcon === 'function' ? refIcon('info', 14) : IC.info}</button></div>
  <div class="tkc"><small>${IC.cal}DAILY TASKS</small>${T5.day.map(t => tkRow(t, 'day', t.act === 'share' ? IC.share : t.act === 'story' ? IC.refresh : IC.cal)).join('')}</div>
  <div class="tkc"><small>${IC.spark}EXTRA TASKS</small>${T5.extra.map(t => tkRow(t, 'extra', IC.wallet)).join('')}</div>
  <div class="tkc"><small><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>ONE-TIME TASKS</small>${T5.one.map(t => tkRow(t, 'one', t.act === 'vip' ? IC.star : IC.clock)).join('')}</div>`;
  bindEarn();
}
function bindEarn() {
  $$('#earn [data-e]').forEach(b => b.onclick = () => { E5.tab = b.dataset.e; ENTER.earn() });
  const q = $id('tixQ'); if (q) q.onclick = () => howModal('Tickets', [['Complete tasks', 'Each task gives you tickets.'], ['Join giveaways', 'Spend tickets to join giveaways and win real NFT gifts.'], ['More tickets — more chances', 'Every ticket is one entry in the draw.']]);
  $$('#earn [data-gogame]').forEach(b => b.onclick = () => go(b.dataset.gogame));
  $$('#earn [data-claim]').forEach(b => b.onclick = () => {
    const id = b.dataset.claim, k = b.dataset.k; const t = [...T5.lim, ...T5.day, ...T5.extra, ...T5.one].find(x => x.id === id);
    const fin = () => { S.tasks5[id] = k === 'day' ? { d: today() } : { done: 1 }; S.tix += t.r; if (k === 'lim') S.limDone++; if (k === 'day') S.dayDone++; save(); toastG(`+${t.r} tickets`); earnRender() };
    if (t.act === 'share') { openLink(`https://t.me/share/url?url=${encodeURIComponent(refLink())}`); setTimeout(fin, 3000); return }
    if (t.act === 'story') { try { tg.shareToStory && tg.shareToStory('https://cdn.jsdelivr.net/gh/ssamy2/TelegramGiftsAssests@main/webp/by_name/plush_pepe.webp', { text: BRAND, widget_link: { url: refLink(), name: BRAND } }) } catch (e) {} setTimeout(fin, 2000); return }
    fin();
  });
  $$('#earn [data-st]').forEach(b => b.onclick = () => toast('Complete the task — progress is tracked automatically'));
  $$('#earn .gtabs button').forEach(b => b.onclick = () => { E5.gt = b.dataset.g; earnRender() });
  $$('#earn .gflt [data-m]').forEach(b => b.onclick = () => { E5.gm = b.dataset.m; earnRender() });
  $$('#earn [data-join]').forEach(b => b.onclick = () => { E5.det = b.dataset.join; E5.qty = 1; earnRender(); window.scrollTo(0, 0) });
  $$('#earn .gac .gs').forEach(b => b.onclick = () => { const id = b.closest('.gac').querySelector('[data-join],[data-win]')?.dataset; if (id && id.join) { E5.det = id.join; E5.qty = 1; earnRender(); window.scrollTo(0, 0) } });
  $$('#earn [data-win]').forEach(b => b.onclick = () => { const g = gaList().find(x => x.id === b.dataset.win); const w = g.winners || []; info('Winners', w.length ? w.map((x, i) => `<div class="lr"><span class="n">${i + 1}</span>${x.name && x.name !== '—' ? avP(x.name, x.photo) : '<span class="av">—</span>'}<b>${esc(x.name || '—')}</b><span class="pz">${GI(gaGift(x))}</span><span class="lpt">${fmt(x.p)}</span></div>`).join('') : '<div class="empty">Selecting winners...</div>') });
  $$('#earn .gflt [data-s]').forEach(b => b.onclick = () => { E5.gs = b.dataset.s; earnRender() });
  $$('#earn [data-gend]').forEach(b => b.onclick = () => gaAdminAct('end', b.dataset.gend));
  $$('#earn [data-gdel]').forEach(b => b.onclick = () => gaAdminAct('del', b.dataset.gdel));
  $$('#earn [data-gall]').forEach(b => b.onclick = () => { const g = gaList().find(x => x.id === b.dataset.gall); info(esc(g.title || 'All Gifts') + ' · ' + g.gifts.length, `<div class="grid">${g.gifts.map(x => giftCard(gaGift(x), x.p)).join('')}</div>`) });
  const gn = $id('gaNew'); if (gn) gn.onclick = gaNewOpen;
}
// =====================================================================
//  ONLINE (server) — real o'yinchilar: Leaderboard, Live lenta, Giveaway
//  CFG.API_URL bo'sh bo'lsa — offline rejim (faqat shu qurilma)
// =====================================================================
// Server manzili: bot havolasidagi ?api= (avto) → CFG.API_URL → oxirgi saqlangan. Faqat ruxsat etilgan domenlar.
const API = (() => {
  if (LOCAL_POINTS_PREVIEW) return '';
  const ok = u => { try { const x = new URL(u); if (x.protocol !== 'https:' && x.hostname !== 'localhost' && x.hostname !== '127.0.0.1') return false; const cfg = CFG.API_URL ? new URL(CFG.API_URL).host : ''; return x.host === cfg || /\.trycloudflare\.com$/i.test(x.hostname) || (CFG.API_HOSTS || []).includes(x.hostname) || x.hostname === 'localhost' || x.hostname === '127.0.0.1' } catch (e) { return false } };
  let q = ''; try { q = new URLSearchParams(location.search).get('api') || '' } catch (e) {}
  let saved = ''; try { saved = localStorage.getItem('riki_api' + (CFG.API_KEY_SFX || '')) || '' } catch (e) {}
  const pick = [q, CFG.API_URL, saved].map(x => String(x || '').replace(/\/+$/, '')).find(x => x && ok(x)) || '';
  if (pick && pick === q) { try { localStorage.setItem('riki_api' + (CFG.API_KEY_SFX || ''), pick) } catch (e) {} }
  return pick;
})();
const NET = { on: false, admin: false, lb: [], lbTs: 0, feed: [], ga: [], gaTs: 0 }; window.NET = NET;
async function api(path, opt) {
  opt = opt || {};
  if (LOCAL_POINTS_PREVIEW || !API) throw new Error('offline');
  const r = await fetch(API + path, { method: opt.method || 'GET', headers: { 'Content-Type': 'application/json', 'X-Init-Data': (tg && tg.initData) || '', 'X-Dev-User': tg && tg.initData ? '' : String(TGU.id || 0) + ':' + ME }, body: opt.body ? JSON.stringify(opt.body) : undefined });
  if (!r.ok) { let m = 'HTTP ' + r.status; try { m = (await r.json()).error || m } catch (e) {} if (m === 'subscribe') setTimeout(() => subCheck(true), 0); throw new Error(m === 'subscribe' ? 'Subscribe to our channel first' : m) }
  return r.json();
}
const isAdmin = () => NET.on ? NET.admin : (CFG.ADMIN_IDS || []).map(String).includes(String(TGU.id || 0));
const myPoints = () => Math.round(S.wag * 100);
const myPvp = () => Math.round((S.pvpScore || 0) * 100);
let statT = 0;
// ---- server boshqaruvi: reset epoxalari, blok, texnik ishlar, o'chirilgan o'yinlar
function srvState(d) {
  if (d && d.ref) NET.ref = d.ref;
  if (d && d.wallet && typeof wApplyBal === 'function') { NET.wallet = Object.assign(NET.wallet || {}, d.wallet); wApplyBal(d.wallet.bal) }
  if (!d || !d.ep) return;
  NET.cfg = { off: d.off || [], maint: !!d.maint }; if (d.ch && d.ch !== CFG.CHANNEL_URL) { CFG.CHANNEL_URL = d.ch; try { const tk = TASKS.find(x => x.id === 'chan'); if (tk) tk.link = d.ch } catch (e) {} } if (d.rtp) CFG.RTP = d.rtp; if (d.tonRate) CFG.TON_RATE = d.tonRate; if (d.starsRate) CFG.STARS_RATE = d.starsRate;
  const e = d.ep;
  if (!S.ep) { S.ep = e; save(); }                       // birinchi ulanish: joriy holatni qabul qilamiz
  else if (S.ep.all !== e.all) {                          // to'liq reset
    try { localStorage.removeItem(CFG.STORAGE_KEY); if (tg && tg.CloudStorage) tg.CloudStorage.removeItem(CFG.STORAGE_KEY) } catch (x) {}
    const fresh = defState(); fresh.ep = e; try { localStorage.setItem(CFG.STORAGE_KEY, JSON.stringify(fresh)) } catch (x) {}
    toastG('The game was reset by the admin'); setTimeout(() => location.reload(), 900); return;
  } else {
    let ch = false;
    if (S.ep.bal !== e.bal) { S.bal = 0; renderBal(); ch = true; toastG('Your balance was reset by the admin') }
    if (S.ep.pts !== e.pts) { S.wag = 0; S.pvpScore = 0; ch = true; NET.lbTs = 0 }
    if (ch) { S.ep = e; save(); pushStats(true) }
  }
  blockSync();
}
function srvErr(e) { const m = (e && e.message) || ''; if (m === 'banned') { NET.banned = true; blockSync() } else if (m === 'maintenance') { NET.cfg = Object.assign(NET.cfg || {}, { maint: true }); blockSync() } }
document.body.insertAdjacentHTML('beforeend', `<div class="offlv blk" id="blkLv"><div class="ob"><b id="blkT"></b><small id="blkS"></small><button class="btn-p" id="blkB">Back to Home</button></div></div>`);
function blockSync() {
  const c = NET.cfg || {}, adm = NET.admin; let t = '', st = '', home = true;
  if (NET.banned) { t = 'Account blocked'; st = 'Your account has been blocked. Contact support if you think this is a mistake.'; home = false }
  else if (c.maint && !adm) { t = 'Maintenance'; st = 'We are improving the app. Please come back in a few minutes.'; home = false }
  else if ((c.off || []).includes(cur === 'boxp' || cur === 'daily' ? 'cases' : cur) && !adm) { t = 'Temporarily unavailable'; st = 'This game is turned off for now. Please try another game.' }
  $id('blkLv').classList.toggle('on', !!t); $id('blkT').textContent = t; $id('blkS').textContent = st; $id('blkB').style.display = home ? '' : 'none';
}
$id('blkB').onclick = () => go('home');
// ---- majburiy obuna: kanallarga obuna bo'lmaguncha ilova yopiq
document.body.insertAdjacentHTML('beforeend', `<div class="offlv sublv" id="subLv"><div class="ob"><div class="sub-ic">${IC.users}</div><b>Subscribe to continue</b><small>Join our channel(s) to use ${esc(BRAND)}. It's free and takes a second.</small><div id="subL" class="sub-l"></div><button class="btn-p" id="subChk">✓ I've subscribed</button><small id="subMsg" class="sub-msg"></small></div></div>`);
function subSync(l) {
  NET.subs = l || [];
  const on = NET.subs.length > 0 && !NET.admin;
  $id('subLv').classList.toggle('on', on);
  if (on) $id('subL').innerHTML = NET.subs.map((c, i) => `<button class="sub-c" data-su="${i}"><i>${IC.users}</i><span>${esc(c.title)}</span><em>Join</em></button>`).join('');
  $$('#subL [data-su]').forEach(b => b.onclick = () => { const c = NET.subs[+b.dataset.su]; if (c && c.url) { openLink(c.url); b.classList.add('done'); b.querySelector('em').textContent = 'Opened' } });
}
async function subCheck(silent) {
  const b = $id('subChk'), msg = $id('subMsg'); b.disabled = true; msg.textContent = '';
  try { const d = await api('/api/ping?sub=1'); subSync(d.subs); if (d.subs && d.subs.length) { if (!silent) msg.textContent = 'You are not subscribed yet — join and try again.' } else if (!silent) toastG('Thank you! Enjoy the game 🎉') }
  catch (e) { if (!silent) msg.textContent = 'Error: ' + e.message }
  b.disabled = false;
}
$id('subChk').onclick = () => subCheck(false);

setInterval(() => { if (API && (NET.on || NET.banned || (NET.cfg && NET.cfg.maint))) pushStats(true) }, 4000);
function pushStats(now) {
  if (!NET.on) return; clearTimeout(statT);
  statT = setTimeout(() => { const ep = S.ep || {}; api('/api/stats', { method: 'POST', body: { name: pubName(), photo: pubPhoto(), points: myPoints(), pvp: myPvp(), bal: S.bal, inv: S.inv.length, invv: r2(sumV(S.inv.map(x => x.v))), pe: ep.pts, be: ep.bal, ae: ep.all, gl: (NET.glS = (NET.gl || []).splice(0)) } }).then(srvState).catch(e => { NET.gl = (NET.glS || []).concat(NET.gl || []); srvErr(e) }) }, now ? 0 : 4000);
}
async function pullLb(force) {
  if (!NET.on || (!force && Date.now() - NET.lbTs < 15000)) return;
  try { const d = await api('/api/leaderboard'); NET.lb = d.list || []; NET.lbPvp = d.pvpList || []; NET.lbMe = d.me || null; NET.online = d.online || 0; NET.lbTs = Date.now(); NET.lbEnd = d.endsAt || 0; NET.lbLast = d.last || {}; NET.lbErr = false } catch (e) { NET.lbErr = true; console.warn('leaderboard:', e.message) }
}
// ---------------- Live lenta (real yutuqlar) ----------------
function feedPush(g, v, game) {
  const it = { kind: 'gift', sh: g.sh, n: g.n, v: Math.round(v * 100) / 100, name: pubName(), game: game || '', t: Date.now() };
  NET.feed.unshift(it); NET.feed = NET.feed.slice(0, 30);
  S.myFeed = [it].concat(S.myFeed || []).slice(0, 30); save();
  if (NET.on) api('/api/feed', { method: 'POST', body: it }).catch(e => console.warn('feed post:', e.message));
  feedDraw();
}
async function pullFeed() { if (!NET.on) return; try { const d = await api('/api/feed'); const prev = new Set((NET.feed || []).map(x => x.t + x.name)); NET.feed = d.list || []; NET.feedNew = NET.feedLoaded ? NET.feed.filter(x => !prev.has(x.t + x.name)).length : 0; NET.feedLoaded = true; NET.feedErr = false } catch (e) { NET.feedErr = true; console.warn('feed:', e.message) } feedDraw() }
function feedTile(x, i, isNew) {
  const ton = x.kind === 'ton' || !x.sh && !x.n;
  if (ton) return `<div class="fi ton ${isNew ? 'nw' : ''}" data-fi="${i}">${GEM.replace('class="gem"', 'class="gem fton"')}</div>`;
  const g = GBS[x.sh] || GBN[x.n]; if (!g) return '';
  return `<div class="fi tiers${tierOf(x.v)} ${isNew ? 'nw' : ''}" data-fi="${i}">${GI(g)}</div>`;
}
function feedDraw() {
  // The React ticker owns #feed/#feed2; it re-reads the store on this event.
  if (window.__rikiFeedReact) { try { window.dispatchEvent(new Event('riki:feed')); } catch (e) {} return }
  const f = $id('feed'); if (!f) return;
  const l = (NET.on ? NET.feed : (S.myFeed || [])).slice(0, 14);
  const loading = !!API && (!NET.pinged || (NET.on && !NET.feedLoaded));
  const sampleArt = () => {
    const out = [], data = (typeof BOXDATA !== 'undefined' && BOXDATA) || {};
    for (const key in data) {
      for (const row of data[key]) {
        if (out.length >= 20) return out;
        if (!Array.isArray(row) || row[0] === 'bal' || row[0] === 'none' || !row[3]) continue;
        out.push({ h: row[3], v: row[1] });
      }
      if (out.length >= 20) return out;
    }
    return out;
  };
  f.innerHTML = loading ? `<div class="fempty"><span class="spin" style="width:14px;height:14px;display:inline-block;vertical-align:-2px;margin-right:6px"></span>Loading live drops...</div>`
    : l.length ? l.map((x, i) => feedTile(x, i, i < (NET.feedNew || 0))).join('')
      : (typeof LOCAL_POINTS_PREVIEW !== 'undefined' && LOCAL_POINTS_PREVIEW)
        ? `<div class="simfeed" aria-label="Sample drops, simulation only">${sampleArt().slice(0, 10).map(x => `<div class="fi sim tiers${tierOf(x.v)}"><img src="assets/box/i/${x.h}.webp" alt=""></div>`).join('')}<span class="simtag">SIM</span></div>`
        : `<div class="fempty">${NET.feedErr ? 'Live feed is unavailable right now' : 'No drops yet — be the first!'}</div>`;
  f.onclick = e => { const d = e.target.closest('[data-fi]'); if (!d) return; if (d.classList.contains('sim')) { toast('Sample drops — simulation only, no real wins'); return } const x = l[+d.dataset.fi]; const what = x.kind === 'ton' || !x.sh ? `${g$(x.v)}` : `${esc(x.n)} (${g$(x.v)})`; toast(`<b>${esc(x.name)}</b> won ${what}${x.game ? ' in ' + esc(x.game) : ''}`) };
  // A missing local art file drops its tile instead of leaving an empty box.
  f.querySelectorAll('.simfeed img').forEach(img => { img.onerror = () => { const tile = img.closest('.fi'); if (tile) tile.remove() } });
  const f2 = $id('feed2'); if (f2) { f2.innerHTML = f.innerHTML; f2.onclick = f.onclick }
  NET.feedNew = 0;
}
window.feedDraw = feedDraw;
function feedPushTon(v, game) {
  const it = { kind: 'ton', v: r2(v), name: pubName(), game, t: Date.now() };
  NET.feed.unshift(it); NET.feed = NET.feed.slice(0, 30); S.myFeed = [it].concat(S.myFeed || []).slice(0, 30); save();
  if (NET.on) api('/api/feed', { method: 'POST', body: it }).catch(e => console.warn('feed post:', e.message));
  feedDraw();
}
// addItem kengaytmasi: sovg'a yutilganda lentaga yoziladi (market xaridi bundan mustasno)
const _addItem = addItem;
addItem = function (g, v, n, m, ms, noFeed) { const it = _addItem(g, v, n, m, ms); if (!noFeed) feedPush(g, it.v); return it };
const _logGame5 = logGame;
const LOCAL_G = ['Mines', 'Dice', 'Plinko', 'Spins'];
logGame = function (game, bet, win, note) { _logGame5(game, bet, win, note); (NET.gl = NET.gl || []).push([game.split(' ')[0], r2(+bet || 0), r2(+win || 0)]); if (NET.gl.length > 200) NET.gl.shift(); pushStats(); if (LOCAL_G.includes(game) && win >= .5 && win >= bet * 2 && !(NET.on && API)) feedPushTon(win, game) }   // onlayn: lentaga server o'zi yozadi;

// ---------------- Leaderboard (faqat real o'yinchilar) ----------------
const LB_PRIZE = ['Plush Pepe', 'Heart Locket', 'Ghostface', "Durov's Cap", "Durov's Cap", 'Trojan Horse', 'Precious Peach', 'Astral Shard', 'Ion Gem', 'Magic Potion'];   // bot.py LB_PRIZES bilan bir xil
// byName topilmasa eng arzon sovg'ani qaytaradi (Chill Flame) — shuning uchun avval katalogda borligini tekshiramiz
const prizeFor = i => { const n = LB_PRIZE[Math.min(i, LB_PRIZE.length - 1)]; return GBN[n] || GBN[n.replace(/'/g, '’')] || byName('Precious Peach') };
// The React PvP hub renders the same prize tiles for its leaderboard rows.
window.RIKI_LB_PRIZE = LB_PRIZE;
function lbData(kind) {
  // asosiy reyting — serverdagi HAQIQIY balans; PvP — haftalik PvP ballari
  if (kind === 'pvp') {
    let l = NET.on ? (NET.lbPvp || []).map(x => ({ id: x.id, name: x.name, photo: x.photo, s: x.pvp || 0 })) : [];
    if (!NET.on && myPvp() > 0) l = [{ id: TGU.id, name: pubName(), photo: pubPhoto(), s: myPvp(), me: 1 }];
    l = l.filter(x => x.s > 0).sort((a, b) => b.s - a.s);
    const mi = l.findIndex(x => String(x.id) === String(TGU.id || 0));
    return { l, rank: mi >= 0 ? mi + 1 : 0, mine: myPvp() };
  }
  let l = NET.on ? NET.lb.map(x => ({ id: x.id, name: x.name, photo: x.photo, s: +x.bal || 0 })) : (S.bal > 0 ? [{ id: TGU.id, name: pubName(), photo: pubPhoto(), s: S.bal, me: 1 }] : []);
  l = l.filter(x => x.s > 0);   // server tartibi: balans ↓, tenglikda — ertaroq erishgan
  const mi = l.findIndex(x => String(x.id) === String(TGU.id || 0));
  return { l, rank: NET.lbMe && NET.lbMe.rank ? NET.lbMe.rank : mi >= 0 ? mi + 1 : 0, mine: S.bal };
}
// yashirin nom bo'lsa — rasm berilgan bo'lsa ham anonim avatar (Telegram rasmi ko'rinmaydi)
const avP = (name, photo) => photo && !(window.anonAvatar && anonAvatar(name)) ? `<span class="av" style="background:#393939 url('${esc(photo)}') center/cover"></span>` : (typeof refPlayerAvatar === 'function' ? refPlayerAvatar(null, name, 32) : avHTML(name));
// boshqa o'yinchilarning ismi yashiriladi (Epic'dagidek: nn***z4); o'zingizniki to'liq
const lbMask = (n, me) => { n = String(n || ''); if (me || n.length <= 5) return n; return n.slice(0, 2) + '***' + n.slice(-2) };
function lbRows(d, max) {
  return d.l.slice(0, max).map((r, i) => { const me = String(r.id) === String(TGU.id || 0); return `<div class="lr ${i < 3 ? 't' + (i + 1) : ''}${me ? ' me' : ''}"><span class="n">${typeof refRankMedal === 'function' ? refRankMedal(i + 1) : i + 1}</span>${avP(r.name, r.photo)}<b>${esc(lbMask(r.name, me))}${me ? ' <span class="you">YOU</span>' : ''}</b><span class="pz">${i < LB_PRIZE.length ? GI(prizeFor(i)) : '<img class="px" src="assets/hub2/ic_x.png" alt="">'}</span><span class="lpt">${fmtK(r.s)}</span></div>` }).join('') || `<div class="empty">No players yet — play and be the first!</div>`;
}
const LBEND = (() => { const W0 = (4 * 86400 + 14 * 3600) * 1000, W = 604800000; return W0 + (Math.floor((Date.now() - W0) / W) + 1) * W })(); // server bilan bir xil: dushanba 14:00 UTC
ENTER.leader = async () => {
  const draw = () => {
    const d = lbData('points');
    $id('leader').innerHTML = `<div class="lbc"><div class="t"><img class="lbti" src="assets/lb/tile_trophy.png" alt="">Leaderboard<button id="lbQ"><img src="assets/lb/btn_help.png" alt=""></button></div><div class="r"><div><small>Ends in</small><div class="ends" id="lbE"><img src="assets/lb/ic_clock.png" alt="">${dur((NET.lbEnd || LBEND) - Date.now())}</div></div><div class="pw"><small>Prizes &amp; Winners</small><b><img src="assets/lb/ic_users.png" alt="">${Math.max(d.l.length, 1)}</b></div></div><p>Compete with others and win amazing prizes!</p></div>
    <div class="tph"><img class="tpi" src="assets/lb/ic_trophy_sm.png" alt="">Top Players <button class="rf" id="lbR"><img src="assets/lb/ic_refresh.png" alt=""></button><span><em style="font-style:normal">Prize</em><em style="font-style:normal">Points</em></span></div>
    <div id="lbRows">${NET.on && !NET.lbTs ? `<div class="lbload"><span class="spin"></span>Loading leaderboard...</div>` : NET.lbErr && !NET.lb.length ? `<div class="empty">Couldn't load the leaderboard. Pull to refresh.</div>` : lbRows(d, 250)}</div>
    <div class="lbme"><span class="r9">${d.rank ? d.rank : '999+'}</span>${avP(pubName(), pubPhoto())}<span class="you">YOU</span><span class="x"><img src="assets/hub2/ic_x.png" alt=""></span><span class="lpt">${fmtK(d.mine || 0)}</span></div>`;
    $id('lbR').onclick = async () => { await pullLb(true); draw(); toast('Updated') };
    $id('lbQ').onclick = () => howModal('Leaderboard', [['Real balances', `Players are ranked by their real ${CUR} balance stored on the server.`], ['Zero balance', 'Players with 0 balance are not shown. Top up or win to get back in.'], ['Get your prize', 'At the end of the week the top players receive the prizes shown next to their rank.']]);
  };
  draw(); await pullLb(); if (cur === 'leader') draw();
};
setInterval(() => { const e = $id('lbE'); if (e && cur === 'leader') e.innerHTML = `<img src="assets/lb/ic_clock.png" alt="">${dur(Math.max(0, (NET.lbEnd || LBEND) - Date.now()))}` }, 1000);
// PvP hub leaderboard ham real
const _pvHubEnter = ENTER.pvphub;
ENTER.pvphub = async () => {
  _pvHubEnter && _pvHubEnter();
  // 408.mp4 6:04: sovrin plitkalari (sovg'a yo'q bo'lsa — ✕), qatorlar: o'rin · avatar · ism/You · sovg'a · ⚔ ball
  const X = '<img class="x" src="assets/hub2/ic_x.png" alt="">', SW = '<img class="sw" src="assets/hub2/ic_sw_small.png" alt="">';
  const tile = g => g ? GI(g) : X;
  const draw = () => { const d = lbData('pvp');
    $$('#pvphub [data-pz]').forEach(e => e.innerHTML = tile(prizeFor(+e.dataset.pz)));
    $id('phLb').innerHTML = `<div class="r me"><span class="rk">${d.rank || '–'}</span>${avP(pubName(), pubPhoto())}<span class="you">You</span><span class="g">${tile(d.rank ? prizeFor(d.rank - 1) : null)}</span><span class="sc">${SW}${fmtK(d.mine)}</span></div>` + d.l.slice(0, 10).map((r, i) => `<div class="r ${i < 3 ? 't' + (i + 1) : ''}"><span class="rk">${i + 1}</span>${avP(r.name, r.photo)}<b>${esc(r.name)}</b><span class="g">${tile(prizeFor(i))}</span><span class="sc">${SW}${fmtK(r.s)}</span></div>`).join('') };
  draw(); await pullLb(); if (cur === 'pvphub') draw();
};

// ---------------- Giveaways (admin yaratadi) ----------------
const UZM = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const uzDate = ms => { const d = new Date(ms); return `${d.getDate()} ${UZM[d.getMonth()]}, ${pad2(d.getHours())}:${pad2(d.getMinutes())}` };
const gaList = () => NET.on ? NET.ga : (S.gaLocal || []);
async function pullGa(force) {
  if (!NET.on) { gaLocalFinalize(); return }
  if (!force && Date.now() - NET.gaTs < 10000) return;
  try { const d = await api('/api/giveaways'); NET.ga = d.list || []; NET.gaTs = Date.now() } catch (e) {}
}
// offline: tugagan giveaway — ishtirok etgan bo'lsangiz, sovg'alar sizga
function gaLocalFinalize() {
  (S.gaLocal || []).forEach(g => {
    if (g.endAt > Date.now() || g.winners) return;
    const my = S.ga[g.id] || 0;
    g.winners = g.gifts.map(x => ({ name: my ? ME : '—', sh: x.sh, n: x.n, p: x.p }));
    if (my) g.gifts.forEach(x => { const gg = GBS[x.sh] || byName(x.n); addItem(gg, gg.p) });
    if (my) setTimeout(() => balModal(g.gifts.reduce((s, x) => s + x.p, 0), { g: GBS[g.gifts[0].sh] || byName(g.gifts[0].n) }, 'You won a giveaway! 🎉'), 300);
  });
  save();
}
const gaGift = x => GBS[x.sh] || byName(x.n);
function gaCard(g) {
  const ended = g.endAt <= Date.now() || g.status === 'ended'; const my = NET.on ? (g.my || 0) : (S.ga[g.id] || 0); const pool = NET.on ? (g.pool || 0) : my;
  const adm = isAdmin() ? `<div class="gadm">${ended ? '' : `<button data-gend="${g.id}">End now</button>`}<button data-gdel="${g.id}">Delete</button></div>` : '';
  return `<div class="gac"><div class="hd" data-gall="${g.id}">${(typeof refIcon === 'function' ? refIcon('gift', 15) : IC.gift).replace('class="ic"', 'class="ic" style="width:15px;height:15px"')}${esc(g.title || 'All Gifts')} <em>${g.gifts.length}</em>${g.vip ? `<span class="vp">${GEM}Bronze+</span>` : ''}</div><div class="gs">${g.gifts.slice(0, 3).map(x => { const gi = gaGift(x); return `<div><div class="im" style="background:radial-gradient(circle,${TIER_C[tierOf(x.p)]}55,#343434 70%)">${GI(gi)}</div><b>${esc(x.n)}</b><small>${g$(x.p)}</small></div>` }).join('')}</div><div class="st"><div><small>${typeof refIcon === 'function' ? refIcon('gift', 12) : IC.box}Ticket Pool</small><b>${pool.toLocaleString('ru-RU')}</b></div><div><small>${typeof refIcon === 'function' ? refIcon('timer', 12) : IC.clock}${ended ? 'Giveaway Ended' : 'Time Remaining'}</small><b class="${ended ? 'end' : ''}">${ended ? uzDate(g.endAt) : dur(g.endAt - Date.now()).replace(/ \d+s$/, '')}</b></div></div>${ended ? `<button class="btn-w win" data-win="${g.id}">${typeof refIcon === 'function' ? refIcon('trophy', 14) : IC.trophy}Winners</button>` : my ? `<button class="btn-w jn" data-join="${g.id}">✓ Joined · ${my} ticket(s) — add more</button>` : `<button class="btn-w ${g.vip ? 'vip' : ''}" data-join="${g.id}">${g.vip ? 'Join VIP Giveaway' : 'Join Giveaway'}</button>`}${adm}</div>`;
}
function gaRender() {
  const all = gaList(); const act = all.filter(g => !(g.endAt <= Date.now() || g.status === 'ended')), fin = all.filter(g => g.endAt <= Date.now() || g.status === 'ended');
  let l = E5.gt === 'active' ? act : fin;
  const myN = g => NET.on ? (g.my || 0) : (S.ga[g.id] || 0);
  if (E5.gm === 'mine') l = l.filter(g => myN(g));
  l = [...l].sort(E5.gs === 'pool' ? (a, b) => b.gifts.reduce((s, x) => s + x.p, 0) - a.gifts.reduce((s, x) => s + x.p, 0) : E5.gt === 'active' ? (a, b) => a.endAt - b.endAt : (a, b) => b.endAt - a.endAt);
  return `${isAdmin() ? `<button class="btn-y" id="gaNew" style="margin-bottom:11px">＋ Create giveaway (admin)</button>` : ''}<div class="gtabs"><button data-g="active" class="${E5.gt === 'active' ? 'on' : ''}">Active <em>${act.length}</em></button><button data-g="fin" class="${E5.gt === 'fin' ? 'on' : ''}">Finished <em>${fin.length}</em></button></div><div class="gflt"><button data-m="all" class="${E5.gm === 'all' ? 'on' : ''}">All</button><button data-m="mine" class="${E5.gm === 'mine' ? 'on' : ''}">Mine</button><span class="sp"></span><button data-s="end" class="${E5.gs !== 'pool' ? 'on' : ''}">${IC.cal}End date</button><button data-s="pool" class="${E5.gs === 'pool' ? 'on' : ''}">${IC.gift}Prize pool</button></div>${l.map(gaCard).join('') || `<div class="empty">${E5.gt === 'active' ? 'No active giveaways' : 'No finished giveaways'}</div>`}`;
}
async function gaJoin(id, n = 1) {
  const g = gaList().find(x => x.id === id); if (!g) return;
  n = Math.max(1, Math.floor(n));
  if (g.vip && S.wag < 5000) { toast('VIP Bronze required (5 000 ' + CUR + ' turnover)'); return }
  if (S.tix < n) { toast('Not enough tickets — complete tasks'); return }
  if (NET.on) { try { const d = await api(`/api/giveaways/${id}/join`, { method: 'POST', body: { n } }); g.my = d.my; g.pool = d.pool; if (d.tix != null) { S.tix = d.tix + n } ET.at = 0; pullGa(true).then(() => { if (cur === 'earn' && E5.det === id) earnRender() }) } catch (e) { toast('Error: ' + e.message); return } }
  else S.ga[id] = (S.ga[id] || 0) + n;
  S.tix -= n; save(); toastG(`Joined with ${n} ticket(s)`); E5.qty = 1; earnRender();
}
// ---- giveaway tafsilot sahifasi
function gaDetail(g) {
  const ended = g.endAt <= Date.now() || g.status === 'ended';
  const my = NET.on ? (g.my || 0) : (S.ga[g.id] || 0), pool = NET.on ? (g.pool || 0) : my;
  const parts = NET.on ? (g.parts || 0) : (my ? 1 : 0);
  const top = NET.on ? (g.top || []) : (my ? [{ name: ME, photo: '', n: my, me: true }] : []);
  const q = Math.max(1, E5.qty || 1), can = !ended && S.tix >= q;
  const tic = '<span class="tkic"></span>';
  const cup = c => `<svg class="ic gd-cup" style="color:${c}" viewBox="0 0 24 24"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/></svg>`;
  const rk = i => i === 0 ? cup('#fbbf24') : i === 1 ? cup('#cbd5e1') : i === 2 ? cup('#d97706') : `<span>${i + 1}</span>`;
  const k = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace('.0', '') + 'K' : n;
  return `<div class="gd-top"><button class="gd-back" id="gdBack"><svg class="ic" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button><h2>${esc(g.title || 'Giveaway')}</h2>${g.vip ? `<span class="vp">${GEM}Bronze+</span>` : ''}</div>
  <div class="gd-stats"><div><i style="color:#34d399">${typeof refIcon === 'function' ? refIcon('users', 16) : (IC.users || IC.user || '👥')}</i><b>${parts.toLocaleString('ru-RU')}</b><small>PARTICIPANTS</small></div><div><i style="color:#a78bfa">${typeof refIcon === 'function' ? refIcon('gift', 16) : IC.gift}</i><b>${g.gifts.length}</b><small>GIFTS</small></div><div><i style="color:#fbbf24">${typeof refIcon === 'function' ? refIcon('timer', 16) : IC.clock}</i><b class="${ended ? '' : 'gd-time'}" id="gdTime">${ended ? 'Ended' : dur(g.endAt - Date.now()).replace(/ \d+s$/, '')}</b><small>${ended ? uzDate(g.endAt) : 'TIME REMAINING'}</small></div></div>
  <div class="gd-pool"><i>${tic}</i><div><b>${pool.toLocaleString('ru-RU')}</b><small>TOTAL POOL</small></div>${my ? `<div class="gd-my"><small>YOUR ENTRIES</small><b>${my}</b></div>` : ''}</div>
  ${ended ? (g.winners && g.winners.length ? `<button class="gd-join on" id="gdWin">${IC.trophy}Show winners</button>` : `<div class="gd-card gd-end">Giveaway ended — selecting winners…</div>`) : `<div class="gd-card"><div class="gd-bal"><span>Your tickets</span><b>${tic}${S.tix}</b></div>
    <div class="gd-step"><button id="gdMin" ${q <= 1 ? 'disabled' : ''}>−</button><input id="gdQ" inputmode="numeric" value="${q}"><button id="gdPl">+</button></div>
    <div class="gd-qk">${[1, 10, 50, 100].map(v => `<button data-q="${v}">${v}</button>`).join('')}<button data-q="max">MAX</button></div>
    <small class="gd-min">Min: 1</small>
    <button class="gd-join ${can ? 'on' : ''}" id="gdJoin" ${can ? '' : 'disabled'}>${tic}Join with ${q} Ticket(s)</button>
    ${S.tix < q ? `<div class="gd-warn">Not enough tickets <button id="gdEarn">Get tickets →</button></div>` : ''}</div>`}
  <div class="gd-card"><div class="gd-h">${IC.gift}All Gifts<em>${g.gifts.length}</em></div><div class="gd-gifts">${g.gifts.map(x => { const gi = gaGift(x); const c = TIER_C[tierOf(x.p)]; return `<div class="gd-g"><div class="im" style="--gc:${c}">${GI(gi)}</div><b>${esc(x.n)}</b><small>${g$(x.p)}</small></div>` }).join('')}</div></div>
  <div class="gd-card"><div class="gd-h">${IC.users || IC.user || ''}Top Entries<em>${top.length}</em></div>${top.length ? top.map((r, i) => `<div class="gd-r ${r.me ? 'me' : ''}"><i>${rk(i)}</i>${avP(r.name, r.photo)}<b>${esc(r.name)}${r.me ? ' <u>you</u>' : ''}</b><span>${tic}${k(r.n)}</span></div>`).join('') : `<div class="empty">No entries yet — be the first!</div>`}</div>`;
}
function bindGaDet(g) {
  const set = v => { E5.qty = Math.max(1, Math.min(100000, Math.floor(+v || 1))); earnRender() };
  $id('gdBack').onclick = () => { E5.det = null; earnRender() };
  const w = $id('gdWin'); if (w) w.onclick = () => { const l = g.winners || []; info('Winners', l.map((x, i) => `<div class="lr"><span class="n">${i + 1}</span>${avP(x.name, x.photo)}<b>${esc(x.name || '—')}</b><span class="pz">${GI(gaGift(x))}</span><span class="lpt">${fmt(x.p)}</span></div>`).join('')) };
  if (!$id('gdQ')) return;
  $id('gdMin').onclick = () => set((E5.qty || 1) - 1);
  $id('gdPl').onclick = () => set((E5.qty || 1) + 1);
  $id('gdQ').onchange = e => set(e.target.value);
  $$('#earn .gd-qk button').forEach(b => b.onclick = () => set(b.dataset.q === 'max' ? Math.max(1, S.tix) : b.dataset.q));
  $id('gdJoin').onclick = () => gaJoin(g.id, E5.qty || 1);
  const ge = $id('gdEarn'); if (ge) ge.onclick = () => { E5.det = null; E5.tab = 'earn'; earnRender() };
}
setInterval(() => { const t = $id('gdTime'); if (t && cur === 'earn' && E5.det) { const g = gaList().find(x => x.id === E5.det); if (g) t.textContent = dur(Math.max(0, g.endAt - Date.now())).replace(/ \d+s$/, '') } }, 1000);
async function gaAdminAct(kind, id) {
  if (kind === 'del' && !confirm('Delete this giveaway?')) return;
  if (NET.on) { try { await api(`/api/giveaways/${id}${kind === 'end' ? '/end' : ''}`, { method: kind === 'end' ? 'POST' : 'DELETE' }); await pullGa(true) } catch (e) { toast('Error: ' + e.message); return } }
  else { const l = S.gaLocal || []; const g = l.find(x => x.id === id); if (kind === 'del') S.gaLocal = l.filter(x => x.id !== id); else if (g) { g.endAt = Date.now() - 1; gaLocalFinalize() } save() }
  earnRender();
}
// ---- admin: yangi giveaway oynasi
document.body.insertAdjacentHTML('beforeend', `<div class="modal" id="gaNewM"><div class="mbox"><div class="mhead">New giveaway<button class="mx" data-close>✕</button></div><div class="mbody">
  <div class="lbl2">Title</div><div class="inp"><input id="gnT" placeholder="All Gifts" maxlength="40"></div>
  <div class="lbl2">Gifts <span id="gnCnt"></span></div><div class="gnsel" id="gnSel"></div>
  <input class="gpsearch" id="gnQ" placeholder="Search gifts: Plush Pepe, Durov's Cap..."><div class="gnpick" id="gnPick"></div>
  <div class="lbl2">Duration</div><div class="gndur" id="gnDur"><button data-h="1">1 hour</button><button data-h="6">6 hours</button><button data-h="12">12 hours</button><button data-h="24" class="on">1 day</button><button data-h="72">3 days</button><button data-h="168">7 days</button></div>
  <div class="inp" style="margin-top:8px"><input id="gnEnd" type="datetime-local"></div>
  <div class="mrow" style="margin:12px 0 0"><span>VIP only (Bronze+)</span><label class="sw"><input type="checkbox" id="gnVip"><i></i></label></div>
  <button class="btn-g" id="gnGo" style="margin-top:15px">Create giveaway</button>
  <p class="note" style="margin-top:9px">One winner is drawn per gift, weighted by tickets. Winners are notified by the bot and the gift lands in their Backpack.</p>
</div></div></div>`);
const GN = { sel: [], h: 24 };
const dtLocal = ms => { const d = new Date(ms - new Date().getTimezoneOffset() * 6e4); return d.toISOString().slice(0, 16) };
function gnDraw() {
  $id('gnCnt').textContent = GN.sel.length ? `(${GN.sel.length} · ${fmt(GN.sel.reduce((s, g) => s + g.p, 0))} ${CUR})` : '';
  $id('gnSel').innerHTML = GN.sel.map((g, i) => `<span class="gnc" data-rm="${i}">${GI(g)}${esc(g.n)} ✕</span>`).join('') || '<span class="note" style="margin:0">Pick gifts below</span>';
  const q = $id('gnQ').value.trim().toLowerCase();
  $id('gnPick').innerHTML = [...GIFTS].sort((a, b) => b.p - a.p).filter(g => !q || g.n.toLowerCase().includes(q)).slice(0, 60).map(g => `<button data-add="${g.i}">${GI(g)}<b>${esc(g.n)}</b><small>${fmt(g.p)}</small></button>`).join('');
}
function gaNewOpen() { GN.sel = []; GN.h = 24; $id('gnT').value = ''; $id('gnQ').value = ''; $id('gnVip').checked = false; $id('gnEnd').value = dtLocal(Date.now() + 24 * 36e5); $$('#gnDur button').forEach(b => b.classList.toggle('on', +b.dataset.h === 24)); gnDraw(); openM('gaNewM') }
$id('gnQ').oninput = gnDraw;
$id('gnPick').onclick = e => { const b = e.target.closest('[data-add]'); if (!b) return; if (GN.sel.length >= 50) { toast('Maximum 50'); return } GN.sel.push(GIFTS[+b.dataset.add]); hap(); gnDraw() };
$id('gnSel').onclick = e => { const b = e.target.closest('[data-rm]'); if (!b) return; GN.sel.splice(+b.dataset.rm, 1); gnDraw() };
$id('gnDur').onclick = e => { const b = e.target.closest('[data-h]'); if (!b) return; GN.h = +b.dataset.h; $$('#gnDur button').forEach(x => x.classList.toggle('on', x === b)); $id('gnEnd').value = dtLocal(Date.now() + GN.h * 36e5) };
$id('gnEnd').onchange = () => $$('#gnDur button').forEach(x => x.classList.remove('on'));
$id('gnGo').onclick = async () => {
  if (!GN.sel.length) { toast('Select at least 1 gift'); return }
  const endAt = new Date($id('gnEnd').value).getTime(); if (!(endAt > Date.now() + 6e4)) { toast('End time must be at least 1 minute ahead'); return }
  const body = { title: $id('gnT').value.trim() || 'All Gifts', gifts: GN.sel.map(g => ({ sh: g.sh, n: g.n, p: g.p })), endAt, vip: $id('gnVip').checked };
  if (NET.on) { try { await api('/api/giveaways', { method: 'POST', body }); await pullGa(true) } catch (e) { toast('Error: ' + e.message); return } }
  else { S.gaLocal = S.gaLocal || []; S.gaLocal.unshift(Object.assign({ id: 'l' + Date.now().toString(36), createdAt: Date.now() }, body)); save() }
  closeM('gaNewM'); E5.tab = 'ga'; E5.gt = 'active'; earnRender(); toastG('Giveaway created');
};
// ---- g'oliblik sovg'alari (server)
async function pullRewards() {
  if (!NET.on) return;
  try {
    const d = await api('/api/rewards'); const l = d.list || []; if (!l.length) return;
    await api('/api/rewards/claim', { method: 'POST', body: { ids: l.map(r => r.id) } });
    let firstGift = null, gram = 0, tix = 0, from = '', win = 0, wonG = 0, wonFrom = '', wonGame = 0; const wonItems = [];
    wSkip(() => l.forEach(r => {
      if (r.kind === 'win') { win += +r.p || 0; setBal(+r.p || 0); S.pvpScore = (S.pvpScore || 0) + (+r.tot || +r.p || 0); wonFrom = r.from; wonGame = r.game || wonGame }
      else if (r.kind === 'gram') { gram += +r.p || 0; setBal(+r.p || 0); from = r.from }
      else if (r.kind === 'ref') { const n = r.srv ? (r.tix || 0) : (r.tix || 5); tix += n; if (!r.srv) S.tix += n; else ET.at = 0; S.ref = (S.ref || 0) + 1 }
      else { const g = GBS[r.sh] || byName(r.n); const it = addItem(g, r.p || g.p, null, r.m || null, r.ms || null, true); if (r.win) { wonG += +r.p || 0; wonFrom = r.from; wonGame = r.game || wonGame; wonItems.push(it) } else firstGift = firstGift || { g, ms: it.ms, from: r.from, ga: !!r.ga } }
    }));
    save();
    if ((win || wonG) && wonFrom === 'PvP' && $id('pvWM') && $id('pvWM').classList.contains('on')) { toastG(`+${fmt(win + wonG)} ${CUR} added to your balance`); return }
    if (win || wonG) { winSheet(wonFrom, win, wonItems, wonGame); return }
    if (firstGift) balModal(l.filter(r => r.kind !== 'gram' && r.kind !== 'ref').reduce((s, r) => s + (r.p || 0), 0), firstGift, firstGift.ga ? 'You won a giveaway! 🎉' : `🎁 ${esc(firstGift.from || '')} sent you a gift`);
    else if (gram > 0) { if (from === 'Deposit') S.dep = (S.dep || 0) + gram; save(); balModal(gram, null, from === 'Deposit' ? 'Balance Increased!' : from === 'Bonus' ? 'Bonus activated! 🎁' : `💎 ${esc(from)} sent you ${fmt(gram)} ${CUR}`) }
    else if (gram < 0) toastG(`Balance adjusted: ${fmt(gram)} ${CUR}`);
    if (tix) toastG(`+${tix} tickets — your friend joined`);
  } catch (e) {}
}
// =====================================================================
//  TRANSFER — GRAM yoki gift'ni boshqa o'yinchiga yuborish
// =====================================================================
document.body.insertAdjacentHTML('beforeend', `<div class="modal" id="trM"><div class="mbox"><div class="mhead"><span id="trT">Transfer</span><button class="mx" data-close>✕</button></div><div class="mbody">
  <div class="tabs" id="trTabs"><button data-k="gram" class="on">${GEM}${CUR}</button><button data-k="gift">${IC.gift}Gift</button></div>
  <div class="lbl2">Recipient</div><div class="inp"><input id="trTo" placeholder="@username or Telegram ID" autocomplete="off"></div>
  <div class="trwho" id="trWho"></div>
  <div id="trGram"><div class="lbl2">Amount <span style="float:right">Balance: <span class="balv"></span> ${CUR}</span></div><div class="inp"><input id="trAmt" type="number" inputmode="decimal" placeholder="${CUR} amount" step="0.01"><span class="gm">${GEM}</span></div>
    <div class="tuq" style="grid-template-columns:repeat(4,1fr);margin:10px 0 0"><button data-a="1">1</button><button data-a="10">10</button><button data-a="100">100</button><button data-a="max">Max</button></div></div>
  <div id="trGift" style="display:none"><div class="lbl2">Gift</div><div class="trgift" id="trGsel"></div></div>
  <button class="btn-p" id="trGo" style="margin-top:16px">Send</button>
  <p class="note" style="margin-top:10px">The recipient must have opened the app at least once. The bot will notify them.</p>
</div></div></div>`);
const TR = { k: 'gram', to: null, item: null };
function trOpen(kind, item) {
  if (!NET.on) { info('Transfer', `<div class="helpb">Transfers need the server connection.<br><br>1) Run <b>python bot.py</b><br>2) <b>cloudflared tunnel --url http://localhost:8080</b><br>3) Put the URL into <b>js/app.js → CFG.API_URL</b>.</div>`); return }
  TR.k = kind || 'gram'; TR.item = item || null; TR.to = null; $id('trTo').value = ''; $id('trAmt').value = ''; $id('trWho').innerHTML = '';
  trSync(); renderBal(); openM('trM');
}
const numIn = id => { const v = parseFloat(String($id(id).value || '').replace(/[\s,]/g, '')); return isFinite(v) ? v : 0 };
function trSync() {
  $$('#trTabs button').forEach(b => b.classList.toggle('on', b.dataset.k === TR.k));
  $id('trGram').style.display = TR.k === 'gram' ? '' : 'none'; $id('trGift').style.display = TR.k === 'gift' ? '' : 'none';
  const it = TR.item && invGet(TR.item.id);
  $id('trGsel').innerHTML = it ? `<div class="trsel">${GII(it)}<div><b>${esc(itName(it))}</b><small>${g$(it.v)}</small></div><button id="trPick">Change</button></div>` : `<button class="btn-d" id="trPick">${IC.gift}Pick from Backpack</button>`;
  const pk = $id('trPick'); if (pk) pk.onclick = () => pickGifts({ multi: false, title: 'Gift to send', done: id => { TR.item = invGet(id); trSync(); openM('trM') } });
  const v = numIn('trAmt');
  const ok = TR.to && (TR.k === 'gram' ? v >= .1 && v <= S.bal + 1e-9 : !!it);
  $id('trGo').className = ok ? 'btn-p' : 'btn-d'; $id('trGo').textContent = TR.k === 'gram' ? `Send${v ? ' · ' + fmt(v) + ' ' + CUR : ''}` : 'Send gift';
}
$$('#trTabs button').forEach(b => b.onclick = () => { TR.k = b.dataset.k; trSync() });
$id('trAmt').oninput = trSync;
$$('#trGram .tuq button').forEach(b => b.onclick = () => { $id('trAmt').value = b.dataset.a === 'max' ? String(Math.floor(S.bal * 100) / 100) : b.dataset.a; trSync() });
let trLook = 0;
$id('trTo').oninput = () => {
  TR.to = null; trSync(); clearTimeout(trLook); const q = $id('trTo').value.trim(); if (q.length < 2) { $id('trWho').innerHTML = ''; return }
  $id('trWho').innerHTML = '<div class="spin" style="width:18px;height:18px"></div>';
  trLook = setTimeout(async () => { try { const u = await api('/api/user?q=' + encodeURIComponent(q)); if (String(u.id) === String(TGU.id)) throw new Error("You can't send to yourself"); TR.to = u; $id('trWho').innerHTML = `<div class="trok">${avP(u.name, u.photo)}<b>${esc(u.name)}</b>${u.username ? `<small>@${esc(u.username)}</small>` : ''}<em>✓</em></div>` } catch (e) { $id('trWho').innerHTML = `<div class="trno">${esc(e.message)}</div>` } trSync() }, 450);
};
$id('trGo').onclick = async () => {
  const v = Math.floor(numIn('trAmt') * 100) / 100, it = TR.item && invGet(TR.item.id);
  if (!TR.to) { toast('Enter a recipient'); return }
  if (TR.k === 'gram' && !(v >= .1 && v <= S.bal + 1e-9)) { toast(v > S.bal ? 'Insufficient balance' : 'Minimum 0.10'); return }
  if (TR.k === 'gift' && !it) { toast("Select a gift"); return }
  if (!confirm(TR.k === 'gram' ? `${fmt(v)} ${CUR} → ${TR.to.name}?` : `${itName(it)} → ${TR.to.name}?`)) return;
  const btn = $id('trGo'); btn.disabled = true;
  try {
    const body = TR.k === 'gram' ? { to: String(TR.to.id), kind: 'gram', amount: v } : { to: String(TR.to.id), kind: 'gift', gift: { id: it.id, sh: GIFTS[it.g].sh, n: GIFTS[it.g].n, p: it.v, m: it.m, ms: it.ms } };
    await api('/api/transfer', { method: 'POST', body });
    wSkip(() => { if (TR.k === 'gram') setBal(-v); else { invDel([it.id]); bpRender() } });   // server o'zi yechdi
    S.hist.unshift({ game: 'Transfer', bet: TR.k === 'gram' ? v : it.v, win: 0, note: '→ ' + TR.to.name, t: Date.now() }); save();
    closeM('trM'); toastG(`Sent → ${TR.to.name}`); hapN('success');
  } catch (e) { toast('Error: ' + esc(e.message)) }
  btn.disabled = false;
};
const LIVE_G = ['pvp', 'tvt', 'rocket'];
document.body.insertAdjacentHTML('beforeend', `<div class="offlv" id="offLv"><span class="csp"></span><small>Checking system status...</small></div>`);   // video: B 25.0 / 58.5 / 104.5 s
function offSync() {
  const show = !LOCAL_POINTS_PREVIEW && LIVE_G.includes(cur) && !NET.on;
  $id('offLv').classList.toggle('on', show);
  if (!show) return;

}
let netTry = 0;
setInterval(() => { if (API && !NET.on && Date.now() - netTry > 5000) netInit() }, 1000);
async function netInit() {
  netTry = Date.now();
  feedDraw();
  if (!API) return;
  try { const d = await api('/api/ping'); NET.on = true; NET.pinged = true; NET.banned = false; offSync(); srvState(d); NET.admin = !!d.admin; subSync(d.subs); wInit(d); gCatalog(); gSyncState(); pushStats(true); pullFeed(); pullRewards(); pullGa(true) } catch (e) { srvErr(e); if (NET.banned || (NET.cfg && NET.cfg.maint)) { NET.pinged = true; return } NET.on = false; NET.pinged = true; feedDraw(); offSync(); console.warn('API offline:', e.message) }
}
setInterval(() => { if (!NET.on) return; pushStats(true); pullFeed(); pullRewards(); if (cur === 'earn' && E5.tab === 'ga') pullGa().then(() => earnRender()) }, 20000);

ENTER.earn = () => { earnRender(); if (E5.tab === 'ga') pullGa(true).then(() => { if (cur === 'earn') earnRender() }); else if (NET.on) etPull(true).then(() => { if (cur === 'earn' && E5.tab === 'earn') earnRender() }) };
renderTasks = function () { const n = [...T5.lim, ...T5.day].filter(t => { const s = tState(t, T5.day.includes(t) ? 'day' : 'lim'); return !s.done && s.ready && !t.go }).length; const b = $id('earnBadge'); if (b) { b.style.display = n ? '' : 'none'; b.textContent = n } if (!window.__rikiEarnReact && cur === 'earn' && E5.tab === 'earn') earnRender() };

// =====================================================================
//  PROFIL / VIP
// =====================================================================
// ---- Anonymous mode (video: "Anonymous mode" oynasi)
const ANONI = '<svg viewBox="0 0 24 24" width="15" height="15"><path d="M3 11h18M6 11l1.5-5h9L18 11M8 16a2 2 0 1 0 0 .01M16 16a2 2 0 1 0 0 .01M10 16h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const ANON_A = ['Royal', 'Amber', 'Vivid', 'Dreamy', 'Cosmic', 'Jolly', 'Velvet', 'Misty', 'Giddy', 'Spicy', 'Jazzy', 'Cobalt', 'Cozy', 'Sunny', 'Polar', 'Swift', 'Lucky'];
const ANON_B = window.ANON_ANIMALS ? Object.keys(window.ANON_ANIMALS) : ['Gazelle', 'Otter', 'Fox', 'Panda', 'Koala', 'Tiger', 'Lion', 'Owl', 'Penguin', 'Dolphin', 'Wolf', 'Rabbit', 'Frog', 'Hamster', 'Raccoon', 'Flamingo'];
const anonName = () => window.anonNameFor ? anonNameFor(TGU.id || 7) : (() => { const n = Math.abs(+(TGU.id || 7) * 2654435761 % 4294967296); return ANON_A[n % ANON_A.length] + ' ' + ANON_B[(n >> 4) % ANON_B.length] + ' ' + (100 + (n >> 9) % 900) })();
function pubName() { return S.anon ? anonName() : ME }
function pubPhoto() { return S.anon ? '' : (TGU.photo_url || '') }
window.pubName = pubName; window.pubPhoto = pubPhoto; if (S.anon) setTimeout(fillStatic, 0);   // yuklanganda header avatari ham anonim
document.body.insertAdjacentHTML('beforeend', `<div class="modal sheet2" id="anM"><div class="mbox"><div class="mhead anh"><i>${ANONI}</i><div><b>Anonymous mode</b><small id="anSt"></small></div><button class="mx" data-close>✕</button></div><div class="mbody">
  <div class="an-id"><span class="ai">${ANONI}</span><div><small>Your secret identity</small><b id="anNm"></b><p>Turn the mode on to get a secret name and avatar.</p></div></div>
  <label class="an-sw"><span>Hide my name and photo</span><span class="sw"><input type="checkbox" id="anCb"><i></i></span></label>
  <ul class="an-ul"><li>In PvP, TvT, giveaways, and leaderboards, other players will see your anonymous name and avatar instead of your regular profile.</li><li>Your anonymous name and avatar stay the same. Contact support if you want to change them.</li><li>Only bets and giveaway wins made while Anonymous mode is on are hidden. Previous activity remains under your regular profile.</li><li>You can't turn the mode on or off during a live PvP or TvT round.</li><li>Leaderboards and giveaway top lists show your current choice, so switching back and forth makes it easy for others to tell it's you.</li></ul>
</div></div></div>`);
function anonDraw() { $id('anSt').textContent = S.anon ? 'On' : 'Off'; $id('anSt').className = S.anon ? 'on' : ''; $id('anNm').textContent = S.anon ? anonName() : 'Hidden until enabled'; $id('anCb').checked = !!S.anon }
function anonOpen() { anonDraw(); openM('anM') }
$id('anCb').onchange = () => { const live = (PV.pl || []).some(p => p.me) || (TV.ice || []).concat(TV.fire || []).some(p => p.me); if (live && PV.phase !== 'wait') { $id('anCb').checked = !!S.anon; toast("Can't change during a live round"); return } S.anon = $id('anCb').checked; save(); anonDraw(); fillStatic(); if (cur === 'profile') ENTER.profile(); if (typeof pushStats === 'function') pushStats(true) };
const CHK = '<svg viewBox="0 0 24 24" width="17" height="17"><circle cx="12" cy="12" r="10" fill="#8b8b94"/><path d="M7.5 12.3l3 3 6-6.3" fill="none" stroke="#262626" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// videodagi (176719, 0:22–0:34) ro'yxatlar — barcha 7 daraja kadrlardan tekshirilgan
const VIP_PERKS = {
  Iron: ['One-time task: 1 000 Tickets', 'Bonus NFT Gift for reaching a level', 'Exclusive Promo Codes', 'Surprise Gift Drops'],
  Bronze: ['One-time task: 2 500 Tickets', `10 ${CUR} Bonus for Reaching This Level`, 'Exclusive Promo Codes', 'Surprise Gift Drops', 'Exclusive VIP Giveaways'],
  Silver: ['One-time task: 5 000 Tickets', `25 ${CUR} Bonus for Reaching This Level`, 'Exclusive Promo Codes', 'Surprise Gift Drops', 'Exclusive VIP Giveaways', 'PLAYBONUS'],
  Gold: ['One-time task: 10 000 Tickets', `50 ${CUR} Bonus for Reaching This Level`, 'Exclusive Promo Codes', 'Surprise Gift Drops', 'Exclusive VIP Giveaways', 'PLAYBONUS', 'Dedicated VIP Manager'],
  Platinum: ['One-time task: 25 000 Tickets', `100 ${CUR} Bonus for Reaching This Level`, 'Exclusive Promo Codes', 'Surprise Gift Drops', 'Exclusive VIP Giveaways', 'PLAYBONUS', 'Dedicated VIP Manager', 'Bonus From VIP Manager'],
  Diamond: ['One-time task: 100 000 Tickets', `500 ${CUR} Bonus for Reaching This Level`, 'Exclusive Promo Codes', 'Surprise Gift Drops', 'Exclusive VIP Giveaways', 'PLAYBONUS', 'Dedicated VIP Manager', 'Bonus From VIP Manager'],
  Obsidian: ['One-time task: 500 000 Tickets', `2500 ${CUR} Bonus for Reaching This Level`, 'Exclusive Promo Codes', 'Surprise Gift Drops', 'Exclusive VIP Giveaways', 'PLAYBONUS', 'Dedicated VIP Manager', 'Bonus From VIP Manager'],
};
// "How VIP Status Works" — videodagi matn
document.body.insertAdjacentHTML('beforeend', `<div class="modal" id="vipHM"><div class="mbox vhm"><div class="vhh"><i><svg viewBox="0 0 24 24" width="20" height="20"><path d="M6 4h12l3 5-9 11L3 9z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M3 9h18M9 4l3 5 3-5M12 9v11" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></i><b>How VIP Status Works</b><button class="mx" data-close>✕</button></div>
  <h4>Level</h4><p>Your VIP level increases with your total turnover. The more you play, the higher your level and the more rewards you unlock.</p>
  <h4>Privileges</h4><p>Rewards grow with every level: bigger bonuses, exclusive giveaways, promo codes, and a personal VIP manager at the top tiers.</p>
  <h4>PLAYBONUS</h4><p>Part of your bets comes back to you as a bonus. See the PLAYBONUS section for details.</p>
  <div class="vhf">VIP levels are based on your total turnover and do not reset. Some bonuses may be granted individually depending on your activity.</div></div></div>`);
const VIPS = [['Iron', 1000, '#9ca3af'], ['Bronze', 5000, '#d97706'], ['Silver', 10000, '#cbd5e1'], ['Gold', 25000, '#fbbf24'], ['Platinum', 50000, '#a5f3fc'], ['Diamond', 250000, '#c084fc'], ['Obsidian', 1000000, '#334155']];
const dmd = c => { const v = VIPS.find(x => x[2] === c); return `<img class="dm" src="assets/epic2/vip_${v ? v[0].toLowerCase() : 'iron'}.png" alt="" draggable="false">` };   // Epic VIP olmoslari
sec('profile');
ENTER.profile = () => {
  const t = Math.max(S.wag, wOn() && NET.wallet ? NET.wallet.turnover || 0 : 0), lvl = VIPS.filter(v => t >= v[1]).pop(), nx = VIPS.find(v => t < v[1]) || VIPS[VIPS.length - 1];
  const pbTot = Math.floor((wOn() && NET.wallet ? NET.wallet.turnover || 0 : t) * .0005 * 100) / 100, pbGot = wOn() && NET.wallet ? NET.wallet.pb || 0 : (S.pbClaimed || 0);
  const pb = Math.max(0, r2(pbTot - pbGot)), silver = t >= 10000;   // ko'rsatiladi: hali olinmagan qism (Claim'dan keyin 0)
  sec('profile', `<div class="pfhero"><button class="pfc l" id="pfAnon">${ANONI}${S.anon ? 'ON' : 'OFF'}</button><button class="pfc r" id="pfLang">${IC.globe || '🌐'}${LANG() === 'uz' ? 'UZ' : 'EN'}</button><div class="lgdd" id="lgDd"><small>Language</small><button data-l="en" class="${LANG() === 'en' ? 'on' : ''}">English<i>✓</i></button><button data-l="uz" class="${LANG() === 'uz' ? 'on' : ''}">O'zbekcha<i>✓</i></button></div><div class="av-wrap">${avP(pubName(), pubPhoto())}</div><b>${esc(pubName())}</b>${typeof refLeaguePill === 'function' ? refLeaguePill('bronze', 'Practice league') : ''}</div>
  <div class="vipc"><div class="hd">${lvl ? dmd(lvl[2]) : dmd('').replace('class="dm"', 'class="dm lock"')}<div><small>VIP-STATUS</small><b>${lvl ? lvl[0] : 'No status'}</b></div><button id="vipQ">${typeof refIcon === 'function' ? refIcon('info', 14) : IC.info}</button></div>
  <div class="pr"><b>${fmt(t)} / ${nx[1].toLocaleString('ru-RU')} ${CUR}</b><span>To ${dmd(nx[2]).replace('class="dm"', 'class="dm" style="width:16px;height:16px;vertical-align:-3px"')} ${nx[0]} Level</span></div><div class="bar"><b style="width:${Math.min(100, t / nx[1] * 100)}%"></b></div><div class="ft"><span>Turnover</span><span>${fmt(Math.max(0, nx[1] - t))} ${CUR} left</span></div></div>
  <div class="pbc"><div class="hd"><span>${typeof refIcon === 'function' ? refIcon('gift', 14) : IC.gift}PLAYBONUS</span>${typeof refIcon === 'function' ? refIcon('info', 14) : IC.info}</div><div class="v">${fmt(pb)}${GEM}</div><button class="${silver ? 'btn-p' : 'btn-d'}" id="pbC">${silver ? 'Claim' : (typeof refIcon === 'function' ? refIcon('lock', 14) : IC.lock) + 'Reach Silver to claim'}</button><p>PLAYBONUS accumulates automatically and can be claimed after reaching Silver level.</p></div>
  <div class="ref-stats">${typeof refInviteStat === 'function' ? refInviteStat('Collection items', S.inv.length, refIcon('gift', 16)) : ''}${typeof refInviteStat === 'function' ? refInviteStat('Turnover', fmt(t) + ' ' + CUR, refIcon('coins', 16)) : ''}${typeof refInviteStat === 'function' ? refInviteStat('Next VIP', nx[0], refIcon('trophy', 16)) : ''}</div>
  <div class="vipl"><div class="hd">VIP Levels<small>${CUR} Turnover</small></div>${VIPS.map(v => `<div class="vl ${t >= v[1] ? 'got' : ''}">${dmd(v[2])}<div><b>${v[0]} ${t >= v[1] ? '✓' : IC.lock}</b><small>${GEM}${v[1].toLocaleString('ru-RU')} ${CUR}</small></div><span class="ch">${IC.down}</span><div class="bd2">${(VIP_PERKS[v[0]] || []).map(x => `<div class="pk">${CHK}${x}</div>`).join('')}</div></div>`).join('')}</div>`);
  $$('#profile .vl').forEach(e => e.onclick = () => e.classList.toggle('open'));
  $('#profile').insertAdjacentHTML('beforeend', '<button class="btn-d" data-go="settings" style="width:100%;margin-top:12px">Settings &amp; help ›</button>');
  
  $id('pfAnon').onclick = anonOpen;
  const langButton = $id('pfLang'), langMenu = $id('lgDd');
  langButton.setAttribute('aria-controls','lgDd');
  langButton.setAttribute('aria-label','Language');
  langButton.setAttribute('aria-expanded','false');
  langMenu.querySelectorAll('button[data-l]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.l === LANG())));
  langButton.onclick = e => {
    e.stopPropagation();
    const expanded = langMenu.classList.toggle('on');
    langButton.setAttribute('aria-expanded',String(expanded));
  };
  langMenu.onclick = e => {
    const b = e.target.closest('[data-l]');
    if (!b) return;
    langMenu.classList.remove('on');
    langButton.setAttribute('aria-expanded','false');
    if (b.dataset.l !== LANG()) setLang(b.dataset.l);
    else langButton.focus();
  };
  $id('vipQ').onclick = () => openM('vipHM');
  $id('pbC').onclick = () => { if (!silver) return; const c = pb; if (c <= 0) { toast('No bonus yet'); return } S.pbClaimed = pbTot; wWith({ game: 'pb', why: 'pb' }, () => setBal(c)); if (NET.wallet) NET.wallet.pb = r2((NET.wallet.pb || 0) + c); balModal(c); ENTER.profile && ENTER.profile() };
};

// ---------------------------------------------------------------- SETTINGS
const SETTINGS_KEY = 'riki_training_prefs';
function settingsPrefs() { try { return JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}') } catch (e) { return {} } }
function saveSettingsPrefs(p) { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(p)) } catch (e) {} }
ENTER.settings = () => {
  const p = settingsPrefs();
  const reduced = document.documentElement.classList.contains('riki-training-reduced');
  const sw = (id, label, on, note) => `<label class="mrow" style="display:flex;justify-content:space-between;align-items:center;gap:12px"><span>${label}${note ? `<small style="display:block;color:#8b8b95;font-size:11px;font-weight:400">${note}</small>` : ''}</span><span class="sw"><input type="checkbox" id="${id}" ${on ? 'checked' : ''}><i></i></span></label>`;
  sec('settings', `<h4 style="margin-top:3px">Settings</h4>
    <div class="box"><b>Preferences</b>
      ${sw('stHap', 'Haptics', p.haptics !== false, 'Vibration feedback on actions')}
      ${sw('stSound', 'Sound', p.sound !== false, 'Sound effects on wins and losses')}
      ${sw('stReduced', 'Reduced motion', reduced, 'Turn off most animations')}
    </div>
    <div class="box"><b>Language</b><div class="seg" id="stLang"><button data-l="en" class="${LANG() === 'en' ? 'on' : ''}">English</button><button data-l="uz" class="${LANG() === 'uz' ? 'on' : ''}">O‘zbekcha</button></div></div>
    <div class="box"><b>About</b><p>RIKI Training simulation. GRAM is a virtual unit with no monetary value.</p><p style="font-size:11px;color:#8b8b95">Build <code id="stBuild">—</code></p><button class="btn-d" id="stRules" style="width:100%;margin-top:8px">Rules &amp; help</button></div>`);
  const setPref = (k, v) => { const q = settingsPrefs(); q[k] = v; saveSettingsPrefs(q) };
  $id('stHap').onchange = e => { setPref('haptics', e.target.checked); toast(e.target.checked ? 'Haptics on' : 'Haptics off') };
  $id('stSound').onchange = e => { setPref('sound', e.target.checked); toast(e.target.checked ? 'Sound on' : 'Sound off') };
  $id('stReduced').onchange = e => { setPref('reduced', e.target.checked); document.documentElement.classList.toggle('riki-training-reduced', e.target.checked); toast(e.target.checked ? 'Reduced motion on' : 'Reduced motion off') };
  $id('stLang').onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; setLang(b.dataset.l); ENTER.settings() };
  $id('stRules').onclick = () => howModal('Rules & help', [['Virtual points', 'GRAM is a virtual unit with no monetary value.'], ['Practice only', 'All games are simulations. No real money is wagered or paid.'], ['Data', 'Your collection is stored on this device only.']]);
  fetch('/build.json').then(r => r.ok ? r.json() : null).then(d => { const el = $id('stBuild'); if (el && d && d.sha) el.textContent = d.sha.slice(0, 12) }).catch(() => {});
};

// A single delegated listener, rather than one on every Profile render.
function closeProfileLanguage(returnFocus = false) {
  const menu = $id('lgDd'), button = $id('pfLang');
  if (!menu || !menu.classList.contains('on')) return;
  menu.classList.remove('on');
  if (button) {
    button.setAttribute('aria-expanded','false');
    if (returnFocus) button.focus();
  }
}
document.addEventListener('click', ev => {
  if (ev.target.closest && !ev.target.closest('#lgDd,#pfLang')) closeProfileLanguage();
});
document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape' && $id('profile')?.classList.contains('on') && $id('lgDd')?.classList.contains('on')) {
    ev.preventDefault();
    closeProfileLanguage(true);
  }
});

// =====================================================================
//  Tarix / yordam tugmalari
// =====================================================================
$id('hHist').onclick = () => {
  if (cur === 'mines') return pfHistory();
  if (cur === 'tvt') return tvHist('all');
  if (cur === 'pvp') return pvHistory('all');
  const map = { rocket: 'Rocket', pvp: 'PvP', mines: 'Mines', spins: 'Spins', plinko: 'Plinko', dice: 'Dice' };
  const l = S.hist.filter(h => !map[cur] || h.game.startsWith(map[cur]));
  $id('pfT').textContent = 'History';
  $id('pfB').innerHTML = l.length ? l.slice(0, 60).map(h => `<div class="hr2"><div class="top"><span class="xb ${h.win > 0 ? 'w' : 'l'}">×${h.bet ? (h.win / h.bet).toFixed(2) : '—'}</span><div class="tx"><b>${esc(h.game)} <em>${esc(h.note)}</em></b><small>${fmt(h.bet)} ${CUR}</small><small>${new Date(h.t).toTimeString().slice(0, 8)} · Payout: ${fmt(h.win)} ${CUR}</small></div></div></div>`).join('') : '<div class="empty">No games yet</div>';
  openM('pfM');
};
$id('hHelp').onclick = () => { const h = HOWS[cur] || HOWS.rocket; howModal(h[0], h[1]) };

// =====================================================================
//  Valyuta matnlari (TON -> GRAM)
// =====================================================================
$$('input[placeholder="TON amount"]').forEach(i => i.placeholder = CUR + ' amount');
document.querySelectorAll('.demo').forEach(e => e.textContent = 'DEMO');

// =====================================================================
//  Ishga tushirish
// =====================================================================
rkSetSkin(); rkResize(); netInit();
setTimeout(() => $id('splash').classList.add('off'), 900);
setTimeout(() => { const sp = $id('splash'); sp && sp.remove() }, 1400);
renderTasks();
setInterval(() => {
  const r = $id('tvRes');
  if (TV.phase === 'done' && TV.win) { if (!TV.doneAt) TV.doneAt = Date.now(); if (Date.now() - TV.doneAt < 3200) { r.className = ''; return } r.className = 'on ' + TV.win; r.querySelector('b').textContent = (TV.win === 'ice' ? 'Ice' : 'Fire') + ' wins'; r.querySelector('small').textContent = 'Next round in ' + Math.max(0, Math.ceil((TV.doneAt + 9000 - Date.now()) / 1000)) + 's' }
  else { TV.doneAt = 0; r.className = '' }
}, 250);
// =====================================================================
//  v7 — PvP Hub (PvP / TvT / Roulette), Roulette o'yini, Increase oynasi,
//  Backpack kartalari, Deposit (TON / Stars / Transfer / Send gift), P2P
// =====================================================================
const RL_COL = ['#3df2ff', '#ff2d95', '#2563eb', '#ff6b5a', '#22c55e', '#f59e0b', '#8b5cf6', '#06b6d4', '#ef4444', '#eab308', '#14b8a6'];
const sumV = arr => arr.reduce((s, x) => s + (+x || 0), 0);
const r2 = v => Math.round(v * 100) / 100;

// ---------------------------------------------------------------- Increase oynasi (Gifts / TON)
document.body.insertAdjacentHTML('beforeend', `<div class="modal" id="incM"><div class="mbox"><div class="mhead"><span id="incT">Increase</span><button class="mx" data-close>✕</button></div><div class="mbody">
  <div class="tabs" id="incTabs"><button data-t="gift" class="on">Gifts</button><button data-t="ton">${CUR}</button></div>
  <div id="incGift"><div class="incsum"><small id="incN">No gifts selected</small><b id="incV">${GEM}0 ${CUR}</b><em id="incNew"></em></div><button class="btn-y" id="incGo">Increase</button><div class="lbl2" id="incLbl">Select gifts</div><div class="incgrid" id="incGrid"></div></div>
  <div id="incTon" style="display:none"><div class="mrow"><span>Available balance</span><b><span class="balv"></span>${GEM}</b></div><div class="lbl2">Bet amount</div><div class="inp"><input id="incAmt" type="number" inputmode="decimal" placeholder="${CUR} amount" step="0.01"><span class="gm">${GEM}</span></div><button class="btn-b" id="incGoT" style="max-width:none;margin-top:14px">Place bet</button></div>
</div></div></div>`);
const INC = { sel: [], cb: null, cur: 0 };
function incOpen(o) {
  INC.sel = []; INC.cb = o.done; INC.cur = o.current || 0;
  $id('incT').textContent = o.title || 'Increase'; $id('incGo').textContent = o.btn || 'Increase'; $id('incAmt').value = '';
  incTab(o.tab || (S.inv.length ? 'gift' : 'ton')); renderBal(); openM('incM');
}
function incTab(t) {
  $$('#incTabs button').forEach(b => b.classList.toggle('on', b.dataset.t === t));
  $id('incGift').style.display = t === 'gift' ? '' : 'none'; $id('incTon').style.display = t === 'ton' ? '' : 'none'; incDraw();
}
function incDraw() {
  const v = sumV(INC.sel.map(id => invGet(id)?.v));
  $id('incN').textContent = INC.sel.length ? `${INC.sel.length} gifts selected` : 'No gifts selected';
  $id('incV').innerHTML = `${GEM}+${fmt(v)} ${CUR}`; $id('incNew').textContent = INC.cur || v ? `New total: ${fmt(INC.cur + v)}` : '';
  $id('incGo').className = 'btn-y' + (INC.sel.length ? '' : ' dim');
  $id('incLbl').textContent = INC.sel.length ? 'Select more gifts' : 'Select gifts';
  $id('incGrid').innerHTML = S.inv.length ? [...S.inv].sort((a, b) => b.v - a.v).map(it => `<button class="incg ${INC.sel.includes(it.id) ? 'on' : ''}" data-id="${it.id}"><i class="ck"></i><em>${fmt(it.v)}${GEM}</em>${GII(it)}<b>${esc(GIFTS[it.g].n)}</b><span>${esc(it.m || 'Random')}</span></button>`).join('') : `<div class="empty">Your backpack is empty — <a data-go="home">open boxes</a></div>`;
}
$$('#incTabs button').forEach(b => b.onclick = () => incTab(b.dataset.t));
$id('incGrid').onclick = e => { const b = e.target.closest('.incg'); if (!b) return; const id = b.dataset.id; INC.sel = INC.sel.includes(id) ? INC.sel.filter(x => x !== id) : [...INC.sel, id]; hap(); incDraw() };
$id('incGo').onclick = () => { if (!INC.sel.length) return; const items = INC.sel.map(invGet).filter(Boolean); invDel(items.map(x => x.id)); closeM('incM'); INC.cb && INC.cb({ ton: 0, gifts: items }) };
$id('incGoT').onclick = () => { const v = r2(parseFloat($id('incAmt').value) || 0); if (v < .1) { toast(`Minimum bet ${GEM}0.10`); return } if (v > S.bal) { toast('Insufficient balance'); go('topup'); return } setBal(-v); closeM('incM'); INC.cb && INC.cb({ ton: v, gifts: [] }) };

// ---------------------------------------------------------------- PvP: "Increase" (videodagidek)
const _pvRender7 = pvRender;
pvRender = function (force) {
  _pvRender7(force);
  const mine = PV.pl.find(p => p.me), b = $id('pvJoin');
  if (mine && PV.phase === 'wait') { b.className = 'bigbtn y'; b.textContent = 'Increase Your Bet' }   // 409.mp4 9:42
  if (PV.phase !== 'wait') { b.className = 'bigbtn dis'; b.textContent = mine ? 'Increase Your Bet' : 'Join the Battle' }   // 409.mp4 10:04: aylanishda o'chirilgan, matn o'zgarmaydi
  $$('#pvPl .vrow').forEach((r, i) => r.style.setProperty('--c', ([...PV.pl].sort((a, b) => b.amt - a.amt)[i] || {}).c || '#555'));
};
const _pvJoin7 = $id('pvJoin').onclick;
$id('pvJoin').onclick = () => {
  const mine = PV.pl.find(p => p.me);
  if (!mine && betVal('pv') > 0) return _pvJoin7();
  if (PV.phase !== 'wait') { toast('Round in progress'); return }
  incOpen({ title: mine ? 'Increase' : 'Place bet', btn: mine ? 'Increase' : 'Join the Battle', current: mine ? mine.amt : 0, done: r => { pvAdd(ME, r2(r.ton + sumV(r.gifts.map(x => x.v))), true); PV.pl.find(p => p.me).gifts = (PV.pl.find(p => p.me).gifts || []).concat(r.gifts); hap('medium'); pvRender(true) } });
};

const _goRL = go; go = function (id, np) { _goRL(id, np); offSync(); blockSync() };


// ---------------------------------------------------------------- BACKPACK (skrinshotdagidek)
bpRender = function () {
  const head = `<div class="bph">Backpack</div><div class="sendc"><div><b>Send gifts to <a class="lnk2" href="https://t.me/${GBOT}">our gift bot</a></b><small>Use them in upgrades and games</small></div><button id="bpSendB"><img src="assets/bp/ic_send.png" alt="">Send</button></div>`;
  if (!S.inv.length) { $id('backpack').innerHTML = bpEmpty(); $id('bpSend').onclick = () => openLink(`https://t.me/${GBOT}`); $id('bpBuy').onclick = () => { go('home'); setTimeout(() => $id('boxGrid') && $id('boxGrid').scrollIntoView({ behavior: 'smooth' }), 120) } }
  else {
    const tot = sumV(S.inv.map(x => x.v));
    $id('backpack').innerHTML = head + `<div class="bpg">${S.inv.map(it => { const g = GIFTS[it.g]; return `<div class="bpc" data-id="${it.id}"><div class="im ${typeof refRarityRing === 'function' ? refRarityRing(it.v) : ''}"><em>${fmt(it.v)}<img src="assets/epic2/gram.svg" alt=""></em>${GII(it)}<span class="rp-anim" data-rlottie="${(window.RIKI_PICK_VARIANT && window.RIKI_PICK_VARIANT(it)) || 'gift'}" aria-hidden="true"></span></div><span class="bd ${it.m ? 'm' : ''}">${it.m ? (typeof refGiftChip === 'function' ? refGiftChip(it.m, 'sm') : `<i></i>${esc(it.m)}`) : 'Random'}</span><b>${esc(g.n)}</b><button class="wd" data-a="wd"><img src="assets/bp/ic_withdraw.png" alt="">Withdraw</button><button class="sl" data-a="sell">Sell for <b>${fmt(it.v)}</b><img src="assets/epic2/gram.svg" alt=""></button><div class="two2"><button class="up" data-a="up"><img src="assets/bp/ic_upgrade.png" alt="">Upgrade</button><button class="ph" data-a="ph"><img src="assets/bp/ic_playhub.png" alt="">Play Hub</button></div></div>` }).join('')}</div><div class="bphelp"><img src="assets/bp/ic_info.png" alt="">Need help? <a class="lnk2" href="https://t.me/${GBOT}">support</a></div>`;
    window.refMountLottie && window.refMountLottie($id('backpack'));
    const sa = $id('bpSellAll'); if (sa) sa.onclick = () => { const v = r2(sumV(S.inv.map(x => x.v))); if (!confirm(`Sell all for ${fmt(v)} ${CUR}?`)) return; invDel(S.inv.map(x => x.id)); setBal(v); bpRender(); toastG(`+${fmt(v)} ${CUR}`) };
  }
  const sb = $id('bpSendB'); if (sb) sb.onclick = () => openLink(`https://t.me/${GBOT}`);
};
$id('backpack').onclick = e => {
  const c = e.target.closest('.bpc'); if (!c) return; const it = invGet(c.dataset.id); if (!it) return; const a = e.target.closest('[data-a]');
  if (!a) { nftModal({ g: GIFTS[it.g], n: it.n, v: it.v, item: it, m: it.m, ms: it.ms }); return }
  if (a.dataset.a === 'wd') { TU.t = 'gift'; TU.sel = [it.id]; go('topup') }
  else if (a.dataset.a === 'sell') { sellItem(it); bpRender() }
  else if (a.dataset.a === 'up') { UP.mode = 'gift'; UP.from = it.id; UP.to = null; go('upgrade') }
  else go('playhub');
};
ENTER.backpack = bpRender;

// ---------------------------------------------------------------- DEPOSIT: TON / Stars / Transfer / Send gift
TU.t = 'ton'; TU.sel = [];
// ---------------- HAQIQIY DEPOZIT: TON Connect + Telegram Stars ----------------
const tonRate = () => (DEP.info && DEP.info.tonRate) || CFG.TON_RATE || 100000;
const starRate = () => (DEP.info && DEP.info.rate) || CFG.STARS_RATE || 800;
const DEP = { info: null, tc: null, addr: '', bal: null, loading: null };
const shortA = a => a ? a.slice(0, 4) + '...' + a.slice(-4) : '';
async function depInfo() { if (!NET.on) return null; if (DEP.info) return DEP.info; try { DEP.info = await api('/api/deposit/info') } catch (e) { DEP.info = null } return DEP.info }
function loadTC() {
  if (window.TON_CONNECT_UI) return Promise.resolve();
  if (DEP.loading) return DEP.loading;
  DEP.loading = new Promise((ok, no) => { const sc = document.createElement('script'); sc.src = 'https://unpkg.com/@tonconnect/ui@2.0.9/dist/tonconnect-ui.min.js'; sc.onload = ok; sc.onerror = () => { DEP.loading = null; no(new Error('TON Connect yuklanmadi')) }; document.head.appendChild(sc) });
  return DEP.loading;
}
async function tcInit() {
  if (LOCAL_POINTS_PREVIEW) throw new Error('Wallets disabled in local preview');
  if (DEP.tc) return DEP.tc;
  await loadTC();
  const manifest = CFG.TC_MANIFEST || new URL('tonconnect-manifest.json', location.href).href;
  DEP.tc = new TON_CONNECT_UI.TonConnectUI({ manifestUrl: manifest });
  try { DEP.tc.uiOptions = { twaReturnUrl: CFG.BOT_USERNAME ? `https://t.me/${CFG.BOT_USERNAME}` : undefined } } catch (e) {}
  DEP.tc.onStatusChange(w => { tcSync(w) });
  await DEP.tc.connectionRestored.catch(() => {});
  tcSync(DEP.tc.wallet);
  return DEP.tc;
}
async function tcSync(w) {
  const raw = w && w.account && w.account.address;
  DEP.addr = raw ? TON_CONNECT_UI.toUserFriendlyAddress(raw) : ''; DEP.bal = null;
  if (raw && NET.on) api('/api/ton/bind', { method: 'POST', body: { address: raw } }).catch(() => {});
  if (raw) { try { const r = await fetch('https://toncenter.com/api/v2/getAddressBalance?address=' + encodeURIComponent(DEP.addr)); const d = await r.json(); DEP.bal = (+d.result || 0) / 1e9 } catch (e) {} }
  if (cur === 'topup' && TU.t === 'ton') tuRender();
}
async function tonPay(amount) {
  if (LOCAL_POINTS_PREVIEW) { toast('Payments disabled in local preview'); return }
  const info = await depInfo();
  if (!info || !info.ton) { toast('TON deposits are not configured'); return }
  const tc = await tcInit();
  if (!tc.wallet) { await tc.openModal(); return }
  try {
    await tc.sendTransaction({ validUntil: Math.floor(Date.now() / 1000) + 600, messages: [{ address: info.address, amount: String(Math.round(amount * 1e9)) }] });
    sentToast('Transaction sent', `${fmt(amount)} ${CUR} — credited after confirmation (≈15–60 s)`);
    [20, 45, 90].forEach(t => setTimeout(pullRewards, t * 1000));
  } catch (e) { toast('Cancelled') }
}
async function starsPay(stars) {
  if (LOCAL_POINTS_PREVIEW) { toast('Payments disabled in local preview'); return }
  const info = await depInfo();
  if (!info || !info.stars) { toast('Stars payments need the server'); return }
  try {
    const { link } = await api('/api/stars/invoice', { method: 'POST', body: { stars } });
    if (tg && tg.openInvoice) tg.openInvoice(link, st => { if (st === 'paid') { sentToast('Payment received', `+${fmt(stars * info.rate)} ${CUR} is being credited`); [2, 6, 15].forEach(t => setTimeout(pullRewards, t * 1000)) } else if (st === 'failed') toast('Payment failed') });
    else openLink(link);
  } catch (e) { toast('Error: ' + esc(e.message)) }
}
function rcpField(id) { return `<div class="lbl2">Recipient ID</div><div class="inp"><input id="${id}" placeholder="123456789 / @username" autocomplete="off"></div><div class="trwho" id="${id}W"></div>` }
async function rcpLook(id, cb) {
  const q = $id(id).value.trim(); const W = $id(id + 'W'); cb(null);
  if (q.length < 2) { W.innerHTML = ''; return }
  if (!NET.on) { W.innerHTML = `<div class="trno">Server not connected</div>`; return }
  W.innerHTML = '<div class="spin" style="width:18px;height:18px"></div>';
  try { const u = await api('/api/user?q=' + encodeURIComponent(q)); if (String(u.id) === String(TGU.id)) throw new Error("You can't send to yourself"); W.innerHTML = `<div class="trok">${avP(u.name, u.photo)}<b>${esc(u.name)}</b>${u.username ? `<small>@${esc(u.username)}</small>` : ''}<em>✓</em></div>`; cb(u) } catch (e) { W.innerHTML = `<div class="trno">${esc(e.message)}</div>` }
}
function sentToast(t, s) { const e = $id('sentT'); e.innerHTML = `<b>✓ ${t}</b><span>${s}</span>`; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), 2600) }
document.body.insertAdjacentHTML('beforeend', '<div class="sentt" id="sentT"></div>');
tuRender = function () {
  const t = TU.t;
  const tabs = [['ton', IC.wallet, CUR], ['crypto', IC.coin, 'Other Crypto'], ['stars', IC.star, 'Stars'], ['gifts', IC.gift, 'Gifts']];
  let body = '';
  const REAL = NET.on && DEP.info && DEP.info.ton, REALS = NET.on && DEP.info && DEP.info.stars;
  if (t === 'ton') body = (REAL ? (DEP.addr ? `<div class="wpill" id="tcDisc">${GEM}${shortA(DEP.addr)}${IC.logout}</div><div class="wbal"><small>Wallet Balance ${IC.wallet.replace('class="ic"', 'class="ic" style="width:16px;height:16px"')}</small><b>${DEP.bal == null ? '…' : fmt(DEP.bal)}${GEM}</b></div>` : `<button class="btn-tc" id="tcConn">${GEM}Connect Wallet</button>`) : `<div class="offc">${IC.wallet}<b>Deposits are temporarily unavailable</b><small>The payment server is not connected. Please try again later.</small></div>`) + `<div class="tul">Amount (minimum 0.1 ${CUR})</div><div class="inp"><input id="tuA" type="number" inputmode="decimal" placeholder="Enter amount..."><span class="gm">${GEM}</span></div><div class="tuq" style="grid-template-columns:repeat(3,1fr)"><button data-a="1">+1 ${CUR}</button><button data-a="10">+10 ${CUR}</button><button data-a="100">+100 ${CUR}</button></div><div class="tuget" id="tuGet"></div><button class="btn-tu" id="tuGo">Top Up</button>${REAL ? `<div class="manual"><div class="mh">Or send manually</div><div class="mr"><span>Address</span><b>${shortA(DEP.info.address)}</b><button data-cp="${DEP.info.address}">${IC.copy}</button></div><div class="mr"><span>Comment</span><b>${DEP.info.comment}</b><button data-cp="${DEP.info.comment}">${IC.copy}</button></div><small>⚠️ The comment is required, otherwise the deposit can't be matched to you. Minimum ${DEP.info.min} ${CUR}.</small></div>` : ''}<div class="tulinks"><button id="tuTf">${IC.shuffle}Transfer</button><button id="tuSg">${IC.gift}Send gift</button></div>`;
  else if (t === 'stars') body = `<div class="tul">Amount in Stars (10 – 10 000)</div><div class="inp"><input id="tuA" type="number" inputmode="numeric" placeholder="0"></div><div class="tuq" style="grid-template-columns:repeat(5,1fr)"><button data-a="50">+50</button><button data-a="100">+100</button><button data-a="500">+500</button><button data-a="1000">+1k</button><button data-a="5000">+5k</button></div><div class="tuget" id="tuGet"></div><button class="btn-tu st" id="tuGo">Top Up</button>`;
  else if (t === 'crypto') body = `<div class="tul">Amount (minimum 0.1 ${CUR})</div><div class="inp"><input id="tuA" type="number" inputmode="decimal" placeholder="Enter amount..."><span class="gm">${GEM}</span></div><div class="tuq" style="grid-template-columns:repeat(3,1fr)"><button data-a="1">+1 ${CUR}</button><button data-a="10">+10 ${CUR}</button><button data-a="100">+100 ${CUR}</button></div><button class="btn-tu" id="tuGo">Top Up</button>`;
  else if (t === 'gifts') body = `<div class="tug"><div class="tug-h"><i>${IC.gift}</i><div><b>Top Up with Gifts</b><small>Send gifts to our bot and they'll appear in your backpack</small></div></div>
    <div class="tug-how"><div class="hh">How it works<button id="tugT">Hide steps ⌃</button></div><div class="hb" id="tugB">${[['Open Gift Bot', `Click the button below to open @${GBOT} bot`], ['Send Your Gift', 'Send your gift directly to the bot.'], ['Gift Added to Backpack', 'Your gift will appear in your backpack within seconds. You can then quick-sell it for balance, or use them for upgrades, crafts, or in PvP and Rocket games']].map((x, i) => `<div class="st1"><i>${i + 1}</i><div><b>${x[0]}</b><small>${x[1]}</small></div></div>`).join('')}
    <div class="tug-ok">${IC.check || '✓'} <b>Instant processing:</b> Gifts appear in your backpack immediately after sending</div><div class="tug-ok">${IC.check || '✓'} <b>Quick-sell option:</b> Sell gifts from your backpack for instant ${CUR} balance</div></div></div>
    <button class="btn-p tug-go" id="tuGb2">${IC.ext}Open @${GBOT}</button></div>
    <div class="tug-n"><b>After sending gifts:</b><span>Check your <a data-go2="backpack">backpack</a> to quick-sell for ${CUR} balance. Need help? Contact support.</span></div>`;
  else if (t === 'transfer') body = `<p class="tuh2">Send ${CUR} from your balance to a friend — it arrives instantly.</p>${rcpField('tfTo')}<div class="tul" style="margin-top:12px">Amount <span style="float:right">Balance: <span class="balv"></span></span></div><div class="inp"><input id="tfA" type="number" inputmode="decimal" placeholder="${CUR} amount" step="0.01"><span class="gm">${GEM}</span></div><button class="btn-p" id="tfGo" style="margin-top:14px">${IC.ext}Send</button>`;
  else {
    TU.sel = TU.sel.filter(id => invGet(id)); const v = sumV(TU.sel.map(id => invGet(id).v));
    body = `<p class="tuh2">Pick gifts from your backpack and send them to a friend — they arrive instantly.</p>${rcpField('sgTo')}<div class="sgbox"><div class="r"><span>${TU.sel.length} selected</span><b>${fmt(v)}${GEM}</b></div><button class="btn-p ${TU.sel.length ? '' : 'dim'}" id="sgGo">${IC.ext}Send</button></div><div class="bpg sgg">${S.inv.map(it => `<div class="bpc sg ${TU.sel.includes(it.id) ? 'on' : ''}" data-id="${it.id}"><i class="ck"></i><div class="im"><em>${fmt(it.v)}${GEM}</em>${GII(it)}</div><b>${esc(GIFTS[it.g].n)}</b></div>`).join('') || '<div class="empty">Your backpack is empty</div>'}</div>`;
  }
  sec('topup', `<div class="tuh"><button id="tuBk">${IC.back}</button>Top Up Balance</div><div class="tut">${tabs.map(x => `<button data-t="${x[0]}" class="${x[0] === t ? 'on' : ''}">${x[3] ? `<span class="hotb">${x[3]}</span>` : ''}${x[1]}${x[2]}</button>`).join('')}</div>${body}${(t === 'ton' && !REAL) || (t === 'stars' && !REALS) ? `<p class="note" style="margin-top:16px">⚠️ Server not connected — deposits are disabled.</p>` : t === 'stars' ? `<p class="note" style="margin-top:16px">⭐ Paid inside Telegram, credited instantly.</p>` : ''}`);
  renderBal();
  $id('tuBk').onclick = back;
  $$('#topup .tut button').forEach(b => b.onclick = () => { TU.t = b.dataset.t; tuRender() });
  const A = $id('tuA'), G = $id('tuGo');
  if (A) {
    const sync = () => { const v = parseFloat(A.value) || 0; G.classList.toggle('on', t === 'stars' ? v >= 10 && v <= 10000 : v >= .1); const yg = $id('tuGet'); if (yg) yg.innerHTML = v ? `You get: <b>${GEM}${fmt(t === 'stars' ? v * starRate() : v * tonRate())}</b>` : `${t === 'stars' ? '125 ⭐' : '1 TON'} = <b>${GEM}${fmt(t === 'stars' ? 125 * starRate() : tonRate()).replace(/\.00$/, '')}</b>` };
    sync(); A.oninput = sync; $$('#topup .tuq button').forEach(b => b.onclick = () => { A.value = (parseFloat(A.value) || 0) + +b.dataset.a; sync() });
    G.onclick = () => {
      if (!G.classList.contains('on')) return; const v = parseFloat(A.value) || 0;
      if (t === 'ton' && REAL) return tonPay(v);
      if (t === 'stars' && REALS) return starsPay(Math.round(v));
      if (t === 'crypto') return info('Other Crypto', `<div class="helpb">USDT / BTC / ETH deposits are not connected to this bot yet. Please use ${CUR} or Stars.</div>`);
      toast('Deposits are temporarily unavailable');
    };
  }
  const tcb = $id('tcConn'); if (tcb) tcb.onclick = async () => { try { const tc = await tcInit(); if (!tc.wallet) tc.openModal() } catch (e) { toast(esc(e.message)) } };
  const tcd = $id('tcDisc'); if (tcd) tcd.onclick = async () => { if (confirm('Disconnect wallet?')) { await DEP.tc.disconnect(); tcSync(null) } };
  $$('#topup [data-cp]').forEach(b => b.onclick = () => copyTxt(b.dataset.cp));
  if (NET.on && !DEP.info) depInfo().then(i => { if (i && cur === 'topup') tuRender() });
  if (t === 'ton' && REAL && !DEP.tc) tcInit().catch(() => {});
  const cr = $id('tuCr'); if (cr) cr.onclick = () => info('Other Crypto', `<div class="helpb">Top up with USDT, BTC, ETH and other cryptocurrencies — coming soon.</div>`);
  const gb = $id('tuGb'); if (gb) gb.onclick = () => openLink(`https://t.me/${GBOT}`);
  const tf = $id('tuTf'); if (tf) tf.onclick = () => { TU.t = 'transfer'; tuRender() }; const sg = $id('tuSg'); if (sg) sg.onclick = () => { TU.t = 'gift'; tuRender() };
  const gb2 = $id('tuGb2'); if (gb2) gb2.onclick = () => openLink(`https://t.me/${GBOT}`);
  const tgT = $id('tugT'); if (tgT) tgT.onclick = () => { const b = $id('tugB'), o = b.style.display === 'none'; b.style.display = o ? '' : 'none'; tgT.textContent = o ? 'Hide steps ⌃' : 'Show steps ⌄' };
  $$('#topup [data-go2]').forEach(a => a.onclick = () => go(a.dataset.go2));
  if (t === 'transfer') {
    let to = null; const sync = () => { const v = numIn('tfA'); $id('tfGo').classList.toggle('dim', !(to && v >= .1 && v <= S.bal + 1e-9)) }; sync();
    let lk = 0; $id('tfTo').oninput = () => { clearTimeout(lk); lk = setTimeout(() => rcpLook('tfTo', u => { to = u; sync() }), 450) };
    $id('tfA').oninput = sync;
    $id('tfGo').onclick = async () => {
      const v = Math.floor(numIn('tfA') * 100) / 100; if (!to) { toast('Recipient not found'); return } if (!(v >= .1 && v <= S.bal + 1e-9)) { toast(v > S.bal ? 'Insufficient balance' : 'Minimum 0.10'); return }
      const bt = $id('tfGo'); if (bt.disabled) return; bt.disabled = true;
      try { await api('/api/transfer', { method: 'POST', body: { to: String(to.id), kind: 'gram', amount: v } }); wSkip(() => setBal(-v)); try { wPull() } catch (e) {} S.hist.unshift({ game: 'Transfer', bet: v, win: 0, note: '→ ' + to.name, t: Date.now() }); save(); sentToast(`${CUR} sent`, `Sent ${fmt(v)} ${CUR} to ${esc(to.name)}`); $id('tfA').value = ''; sync() } catch (e) { toast('Error: ' + esc(e.message)) } bt.disabled = false;
    };
  }
  if (t === 'gift') {
    let to = null; let lk = 0;
    $id('sgTo').oninput = () => { clearTimeout(lk); lk = setTimeout(() => rcpLook('sgTo', u => { to = u }), 450) };
    $('#topup .sgg').onclick = e => { const c = e.target.closest('.bpc'); if (!c) return; const id = c.dataset.id; TU.sel = TU.sel.includes(id) ? TU.sel.filter(x => x !== id) : [...TU.sel, id]; const q = $id('sgTo').value; tuRender(); $id('sgTo').value = q; if (q) $id('sgTo').oninput() };
    $id('sgGo').onclick = async () => {
      if (!TU.sel.length) return; if (!to) { toast('Recipient not found'); return }
      const items = TU.sel.map(invGet).filter(Boolean); let ok = 0;
      for (const it of items) { try { await api('/api/transfer', { method: 'POST', body: { to: String(to.id), kind: 'gift', gift: { id: it.id, sh: GIFTS[it.g].sh, n: GIFTS[it.g].n, p: it.v, m: it.m, ms: it.ms } } }); wSkip(() => invDel([it.id])); ok++ } catch (e) { toast('Error: ' + esc(e.message)); break } }
      if (ok) { try { wPull() } catch (e) {} TU.sel = []; S.hist.unshift({ game: 'Transfer', bet: 0, win: 0, note: `${ok} gift(s) → ${to.name}`, t: Date.now() }); save(); tuRender(); sentToast('Gifts sent', `Sent ${ok} gift(s) to ${esc(to.name)}`) }
    };
  }
};
ENTER.topup = tuRender;
trOpen = function (kind, item) { TU.t = kind === 'gift' ? 'gift' : 'transfer'; TU.sel = item ? [item.id] : []; closeM('trM'); go('topup') };
// =====================================================================
//  LIVE (server) — Roulette, PvP, TvT, Rocket: barcha o'yinchilar bitta raundda
// =====================================================================
const LV = { st: {}, off: 0, played: {}, paidRk: null, lostRk: null, queue: null, doneSeen: {} };
const srvNow = () => Date.now() + LV.off;
const isMe = uid => String(uid) === String(TGU.id || 0);
const toItems = gifts => (gifts || []).map(x => { const g = GBS[x.sh] || byName(x.n); return { g: g.i, v: x.p, m: x.m || null, ms: x.ms || null } });
const giftPayload = items => items.map(it => ({ id: it.id, sh: GIFTS[it.g].sh, n: GIFTS[it.g].n, p: it.v, m: it.m, ms: it.ms }));
async function lvPull(g) { const t0 = performance.now(); const d = await api('/api/live?g=' + g); const rtt = performance.now() - t0; LV.rtt = LV.rtt ? LV.rtt * .7 + rtt * .3 : rtt; LV.off = d.now - Date.now(); LV.st[g] = d; return d }   // RTT — Rocket ko'rsatkichi serverdan oldinga o'tmasligi uchun
function liveStake(g, ton, items, extra) {
  const body = Object.assign({ g, ton, gifts: giftPayload(items), name: pubName(), photo: pubPhoto() }, extra || {});
  return api('/api/live/bet', { method: 'POST', body }).then(d => {
    LV.off = d.now - Date.now(); LV.st[g] = d; lvApply(g, d); hap('medium'); if (g !== 'rocket') WQ.hold = Date.now() + 90000;
    logGame(g === 'rocket' ? 'Rocket' : g === 'tvt' ? 'TvT' : g === 'pvp' ? 'PvP' : g === 'race' ? 'Race' : 'Roulette', r2(ton + sumV(items.map(x => x.v))), 0, 'bet');
  }).catch(e => { if (ton) setBal(ton); items.forEach(it => S.inv.unshift(it)); save(); toast(esc(e.message)) });
}
function lvApply(g, d) { try { if (g === 'race') return window.rcSet && window.rcSet(d); (g === 'pvp' ? lvPvp : g === 'tvt' ? lvTvt : lvRocket)(d) } catch (e) { console.warn('live apply', e) } }
Object.assign(window, { LV, lvPull, liveStake, srvNow, isMe, api, CUR });
function lvPlayers(list) { return (list || []).map(p => ({ uid: p.uid, name: p.name, me: isMe(p.uid), bot: p.bot, ton: p.ton, gifts: toItems(p.gifts), amt: p.amt, c: p.c, photo: p.photo })) }
function lvEnd(endAt, now) { return endAt ? Date.now() + (endAt - now) : 0 }

// ---- PvP
function lvPvp(d) {
  if (d.phase === 'wait') {
    if (d.id !== PV.game && PV.phase !== 'wait') pvReset();
    PV.phase = 'wait'; PV.game = d.id; PV.winner = null; PV.pl = lvPlayers(d.players); PV.end = lvEnd(d.endAt, d.now); PV.hash = d.hash || PV.hash;
  } else if (LV.played.pvp !== d.id) {
    LV.played.pvp = d.id; PV.game = d.id; PV.pl = lvPlayers(d.players);
    const w = PV.pl.find(p => p.uid === d.winner); if (w) pvSpin(w);
  }
  S.pvHist = (d.hist || []).map(x => ({ hash: x.hash, seed: x.seed, fr: x.roll, id: x.id, roll: x.id, n: x.n, photo: x.photo, tot: x.tot, ch: x.ch, win: x.win, ton: x.ton, wuid: x.wuid, pl: x.pl || [], me: (x.uids || []).some(isMe), won: isMe(x.wuid), t: x.t }));
  // Last Game / Top of the Day — serverdan (hamma bir xil ko'radi)
  const h0 = (d.hist || [])[0];
  if (h0) PVS.last = { n: h0.n, w: h0.tot, c: h0.ch, photo: h0.photo, bot: h0.bot };
  if (d.top) PVS.top = { n: d.top.n, w: d.top.tot, c: d.top.ch, photo: d.top.photo, bot: d.top.bot };
  if (cur === 'pvp') { pvRender(true); pvStats() } if (cur === 'pvphub') pvHub();
}
function lvPvTick() {
  if (PV.phase === 'spin' && Date.now() >= PV.spinEnd) {
    PV.phase = 'done'; const mine = PV.pl.find(p => p.me);
    if (mine && PV.winner && PV.winner.me) pullRewards();
    else if (cur === 'pvp' && PV.winner) pvWinSheet();
  }
}

// ---- TvT
function lvTvt(d) {
  const map = l => lvPlayers(l).map(p => Object.assign(p, { items: p.gifts, gifts: p.gifts.map(x => x.g) }));
  if (d.phase === 'wait') {
    if (d.id !== TV.game && TV.phase !== 'wait') tvReset();
    TV.phase = 'wait'; TV.game = d.id; TV.ice = map(d.ice); TV.fire = map(d.fire); TV.end = lvEnd(d.endAt, d.now);
  } else if (LV.played.tvt !== d.id && d.win) {
    LV.played.tvt = d.id; TV.game = d.id; TV.ice = map(d.ice); TV.fire = map(d.fire); tvPlay(d.win);
  }
  if (d.phase === 'done' && d.win && window.tvShowLive) {
    const pl = ['ice', 'fire'].flatMap(t => lvPlayers(d[t]).map(p => ({ name: p.name, photo: p.photo, bot: p.bot, me: p.me, team: t, amt: +p.amt || 0 })));
    const left = (d.doneAt ? d.doneAt + 1570 - d.now : 0);
    setTimeout(() => window.tvShowLive(d, pl), Math.max(0, left));
  }
  S.tvh = (d.hist || []).map(h => ({ id: h.id, win: h.win, i: h.i, f: h.f, hash: h.hash, seed: h.seed, roll: h.roll, me: (h.uids || []).some(isMe), pl: (h.pl || []).map(p => ({ name: p.name, bot: p.bot, me: isMe(p.uid), team: p.team, amt: p.amt, photo: p.photo })) }));
  if (cur === 'tvt') tvRender(true); if (cur === 'pvphub') pvHub();
}

// ---- Rocket
function lvRocket(d) { LV.rk = d; LV.rkAt = performance.now(); if (d && d.pepeMin != null) window.RK_PEPE_MIN = +d.pepeMin }
function lvRkTick(now) {
  const d = LV.rk; if (!d) return;
  const sNow = d.now + (now - LV.rkAt);
  if (d.id !== RK.round) {
    RK.round = d.id; RK.my = null; RK.m = 1; $('#rkStage').classList.remove('fly', 'boom'); $id('rkBoom').classList.remove('on'); rkSetSkin();
    if (LV.queue) { const q = LV.queue; LV.queue = null; RK.next = null; liveStake('rocket', q.ton, q.items, { auto: q.auto }) }
  }
  if (d.phase === 'wait') { RK.phase = 'wait'; RK.waitEnd = now + (d.startAt - sNow) }
  else if (d.phase === 'fly') {
    if (RK.phase !== 'fly') { RK.phase = 'fly'; $('#rkStage').classList.add('fly') }
    // ko'rsatkich serverdan biroz orqada yuradi (so'rov oralig'i + aloqa kechikishi): portlash qiymatidan oshib, keyin orqaga qaytmaydi
    const lag = Math.min(1200, Math.max(300, 220 + (LV.rtt || 300)));
    RK.t0 = now - (sNow - d.t0) + lag; const m = rkMult(Math.max(0, (now - RK.t0) / 1000));
    RK.m = Math.max(1, Math.max(RK.m || 1, m));
  }
  else if (d.phase === 'crash' && RK.phase !== 'crash') {
    RK.phase = 'crash'; RK.crash = d.crash; RK.m = d.crash; RK.crashAt = now - (sNow - d.crashAt);   // yakuniy qiymat — serverdagi aniq portlash nuqtasi
    $('#rkStage').classList.remove('fly'); $('#rkStage').classList.add('boom'); rkFrags();
    if (RK.my && !RK.my.out && LV.lostRk !== d.id) { LV.lostRk = d.id; if (cur === 'rocket') { hapN('error'); toast('💥 Crashed at ' + d.crash.toFixed(2) + 'x') } }
  }
  RK.hist = (d.hist || []).slice(0, 14); try { localStorage.setItem('rk_hist', JSON.stringify(RK.hist)) } catch (e) {}   // keyingi kirishda darhol haqiqiy tarix
  RK.bets = (d.bets || []).map(b => ({ name: b.name, amt: b.amt, auto: b.auto, out: b.out, gift: b.gift, photo: b.photo, bot: !!b.bot, me: isMe(b.uid) }));
  RK.my = RK.bets.find(b => b.me) || null;
  RK.next = LV.queue ? { amt: LV.queue.ton + sumV(LV.queue.items.map(x => x.v)) } : null;
  if (RK.my && RK.my.out && LV.paidRk !== d.id) { LV.paidRk = d.id; const b = { me: true, amt: RK.my.amt, out: 0 }; rkCash(b, RK.my.out); RK.my.nf = b.nf; LV.rkNf = b.nf || null }
}

window.LIVE_HOOK = { on: () => NET.on, rk: lvRkTick, pv: lvPvTick, tv: () => {}, rewards: () => pullRewards() };
async function lvLoop() {
  let wait = 1500;
  if (NET.on) {
    const gs = cur === 'pvp' ? ['pvp'] : cur === 'tvt' ? ['tvt'] : cur === 'rocket' ? ['rocket'] : cur === 'pvphub' ? ['pvp', 'tvt'] : [];
    if ((RK.my || LV.queue) && !gs.includes('rocket')) gs.push('rocket');
    for (const g of gs) { try { lvApply(g, await lvPull(g)) } catch (e) {} }
    wait = gs.includes('rocket') && RK.phase === 'fly' ? 180 : gs.length ? 700 : 1500;
  }
  setTimeout(lvLoop, wait);
}
setTimeout(lvLoop, 1200);

// ---- foydalanuvchi tikishlari (live rejimda serverga)
// PvP
$id('pvJoin').onclick = () => {
  // "Increase" oynasi olib tashlandi — pastki paneldagi tanlov (sovg'a / TON summa) to'g'ridan-to'g'ri ishlatiladi (TvT dagidek)
  if (PV.phase !== 'wait') { toast('Round in progress'); return }
  let ton = 0, items = [];
  if (BS.pv.mode === 'gift') {
    items = BS.pv.gifts.map(invGet).filter(Boolean);
    if (!items.length) { pickGifts({ multi: true, title: 'Gifts to bet', sel: BS.pv.gifts, done: ids => { BS.pv.gifts = ids; syncBet('pv') } }); return }
    invDel(items.map(x => x.id)); BS.pv.gifts = []; syncBet('pv');
  } else {
    ton = betVal('pv'); if (ton < .1) { toast('Minimum bet 0.10'); BS.pv.inp.focus(); return } if (ton > S.bal) { toast('Insufficient balance'); go('topup'); return }
    setBal(-ton); BS.pv.inp.value = ''; BS.pv.inp.dispatchEvent(new Event('input'));
  }
  hap('medium');
  if (NET.on) { liveStake('pvp', ton, items); return }
  pvAdd(ME, r2(ton + sumV(items.map(x => x.v))), true); const me = PV.pl.find(p => p.me); me.gifts = (me.gifts || []).concat(items); pvRender(true);
};
// TvT
$$('[data-team]').forEach(b => { const old = b.onclick; b.onclick = () => {
  if (!NET.on) return old();
  if (TV.phase !== 'wait') { toast('Round in progress'); return }
  const team = b.dataset.team; let ton = 0, items = [];
  if (BS.tv.mode === 'gift') { items = BS.tv.gifts.map(invGet).filter(Boolean); if (!items.length) { toast('Select a gift'); return } invDel(items.map(x => x.id)); BS.tv.gifts = []; BS.tv.inp.value = '' }
  else { ton = betVal('tv'); if (ton < .1) { toast('Minimum bet 0.10'); return } if (ton > S.bal) { toast('Insufficient balance'); go('topup'); return } setBal(-ton) }
  liveStake('tvt', ton, items, { team });
} });
// Rocket
const _btGoL = $id('btGo').onclick;
$id('btGo').onclick = () => {
  if (!NET.on) return _btGoL();
  const auto = $id('btAutoOn').checked ? Math.max(1.01, parseFloat($id('btAuto').value) || 2) : 0;
  let ton = 0, items = [];
  if (BS.bt.mode === 'gift') { items = BS.bt.gifts.map(invGet).filter(Boolean); if (!items.length) { toast('Select a gift'); return } invDel(items.map(x => x.id)); BS.bt.gifts = [] }
  else { ton = r2(parseFloat($id('btAmt').value) || 0); if (ton < .1) { toast('Minimum bet 0.10'); return } if (ton > S.bal) { toast('Insufficient balance'); go('topup'); return } setBal(-ton) }
  closeM('betM');
  if (RK.phase !== 'wait' || (RK.waitEnd - performance.now()) < 600) { LV.queue = { ton, items, auto }; toast('Bet placed for next round'); return }
  liveStake('rocket', ton, items, { auto }).then(() => toast('🚀 Bet placed'));
};
const _rkBtnL = $id('rkBtn').onclick;
$id('rkBtn').onclick = async () => {
  if (!NET.on) return _rkBtnL();
  if (RK.phase === 'fly' && RK.my && !RK.my.out) {
    try { const r = await api('/api/live/cashout', { method: 'POST', body: {} }); if (LV.paidRk !== RK.round) { LV.paidRk = RK.round; RK.my.out = r.m; const bb = { me: true, amt: r.amt, out: 0 }; rkCash(bb, r.m); LV.rkNf = bb.nf || null } } catch (e) { toast(esc(e.message)) }
    rkRender(true); return;
  }
  if (RK.phase === 'wait' && RK.my) {
    if (RK.my.gift) { toast("Gift bets can't be cancelled"); return }
    try { const r = await api('/api/live/cancel', { method: 'POST', body: {} }); setBal(r.amt); toast('Cancelled') } catch (e) { toast(esc(e.message)) } return;
  }
  if (LV.queue) { if (LV.queue.ton) setBal(LV.queue.ton); LV.queue.items.forEach(it => S.inv.unshift(it)); LV.queue = null; RK.next = null; save(); toast('Cancelled'); return }
  openBetModal();
};

window.RIKI_TR = trOpen;

// ---------------------------------------------------------------- P2P (nav) + Earn kartasi
const navE = $('nav [data-go="earn"]');
if (navE) { navE.innerHTML = `<i class="nvi"></i>Earn<span class="badge" id="earnBadge" style="display:none"></span>` }
// ---------------------------------------------------------------- Upgrade: Potential Profit + x2/x5/x10
$('#upgrade .upcard').insertAdjacentHTML('beforeend', `<div class="upq" id="upQ"><button data-x="1.5">x1.5</button><button data-x="2">x2</button><button data-x="5">x5</button><button data-x="10">x10</button></div><div class="ppro" id="upPP"></div>`);
$id('upQ').onclick = e => { const b = e.target.closest('[data-x]'); if (!b || UP.spinning) return; const fv = upFromVal(); if (!fv) { toast('Select your gift first'); return } const t = fv * +b.dataset.x; let best = null; for (const g of BYPRICE) { if (g.p > fv * 1.05 && g.p <= t) best = g } best = best || BYPRICE.find(g => g.p > fv * 1.05); if (best) { UP.to = best.i; upRender() } };
const _upR7 = upRender;
upRender = function () { _upR7(); const fv = upFromVal(), p = UP.to != null && fv ? GIFTS[UP.to].p - fv : 0; $id('upPP').innerHTML = p > 0 ? `${IC.trend}Potential Profit <b>+${fmt(p)}${GEM}</b>` : ''; $id('upPP').style.display = p > 0 ? '' : 'none' };
ENTER.upgrade = upRender;

// ---------------------------------------------------------------- Crafts: Craft value / Potential profit
$id('cSlots').insertAdjacentHTML('beforeend', `<div class="cval" id="cVal"></div>`);
const _crR7 = crRender;
crRender = function () { _crR7(); const t = crTotal(); $id('cVal').innerHTML = CR.slots.length ? `<div><span>Craft Value</span><b>${fmt(t)}${GEM}</b></div><div><span>Potential Profit</span><b class="g">${fmt(t * CR_M[CR.mode].x * .5)} – ${fmt(t * CR_M[CR.mode].x)} ${CUR}</b></div>` : '' };
ENTER.crafts = crRender;

// ---------------------------------------------------------------- Mines: "Tap a cell to start the round" + qizil chaqnash
const _mR7 = mRender;
mRender = function () { _mR7(); const b = $id('mBtn'); if (MN.on && !MN.open.size) { b.className = 'bigbtn wait'; b.textContent = 'Tap a cell to start the round' } };
ENTER.mines = mRender;
$id('mGrid').addEventListener('click', () => setTimeout(() => { if (!MN.on && MN.revealed && [...MN.open].some(i => MN.mines.has(i))) { const m = $('.mbox2'); m.classList.remove('boomr'); void m.offsetWidth; m.classList.add('boomr') } }, 0));

// ---------------------------------------------------------------- Rocket: Auto @x belgisi va "Cash Out"
const _rkR7 = rkRender;
rkRender = function (f) { _rkR7(f); const b = $id('rkBtn'); if (b.classList.contains('out')) b.innerHTML = b.innerHTML.replace('Cash out', 'Cash Out'); if (RK.my && RK.my.auto) { const r = $('#rkPl .prow.me .pi'); if (r && !r.querySelector('.auto')) r.insertAdjacentHTML('beforeend', `<span class="auto">Auto @${RK.my.auto.toFixed(2)}x</span>`) } };

window.RIKI_TR = trOpen;
window.loseSheet = loseSheet; window.RIKI = { BOXES, openBox, sha256, minesFrom, boxOdds, dailyOdds };
// =====================================================================
//  v10 — qayta ishlangan o'yinlar: Mines, Dice, Upgrade, Crafts,
//  Spins (Buy Feature oynasi), quti ochish animatsiyasi, sovg'a tanlash
// =====================================================================
const RAR = ['#5eead4', '#4ade80', '#60a5fa', '#a78bfa', '#fbbf24'];
const rarC = v => RAR[tierOf(v)];
const BOMB = '<svg viewBox="0 0 64 64" class="bombi"><circle cx="28" cy="38" r="20" fill="#1f1f24"/><circle cx="21" cy="31" r="6" fill="#ffffff22"/><rect x="34" y="12" width="10" height="10" rx="3" transform="rotate(35 39 17)" fill="#3a3a44"/><path d="M44 10c4-6 10-4 12 0" stroke="#f59e0b" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="57" cy="10" r="4" fill="#fde047"/><circle cx="57" cy="10" r="2" fill="#fff"/></svg>';
const GEMBIG = liftDefs('<svg viewBox="0 0 64 64" class="gemi"><defs><linearGradient id="gg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a7f3d0"/><stop offset=".5" stop-color="#10b981"/><stop offset="1" stop-color="#047857"/></linearGradient></defs><path d="M18 10h28l12 16-26 30L6 26z" fill="url(#gg1)"/><path d="M6 26h52M18 10l8 16 6-16 6 16 8-16M26 26l6 30 6-30" stroke="#ffffff66" stroke-width="1.5" fill="none"/></svg>');
function burst(el, col, n) { const r = el.getBoundingClientRect(); for (let i = 0; i < (n || 14); i++) { const p = document.createElement('i'); p.className = 'pfx'; p.style.left = r.left + r.width / 2 + 'px'; p.style.top = r.top + r.height / 2 + 'px'; p.style.background = Array.isArray(col) ? pick(col) : col; const a = Math.random() * 6.28, d = rnd(30, 90); p.style.setProperty('--dx', Math.cos(a) * d + 'px'); p.style.setProperty('--dy', Math.sin(a) * d + 'px'); document.body.appendChild(p); setTimeout(() => p.remove(), 800) } }

// ---------------------------------------------------------------- umumiy tikish paneli (TON yoki sovg'a)
const BB = {};
function betBar(key) {
  return `<div class="bb2" id="bb_${key}"><div class="bbm"><button data-m="ton" class="on">${GEM}</button><button data-m="gift">${IC.gift}</button></div><div class="bbi"><input id="bbA_${key}" type="number" inputmode="decimal" placeholder="Bet amount" step="0.01"><div class="bbg" id="bbG_${key}"></div><span class="gm"><img class="tgs" src="assets/epic2/gram.svg" alt=""></span></div><div class="bbq"><button data-q="half">½</button><button data-q="dbl">2×</button><button data-q="max">Max</button></div></div>`;
}
function bbInit(key, onChange) {
  BB[key] = { mode: 'ton', items: [], on: onChange || (() => {}) };
  const root = $id('bb_' + key), A = $id('bbA_' + key);
  root.querySelectorAll('.bbm button').forEach(b => b.onclick = () => {
    BB[key].mode = b.dataset.m; root.querySelectorAll('.bbm button').forEach(x => x.classList.toggle('on', x === b));
    if (b.dataset.m === 'gift') pickGifts({ multi: true, title: 'Gifts to bet', sel: BB[key].items, done: ids => { BB[key].items = ids; bbDraw(key) } });
    bbDraw(key);
  });
  // Bet steps come from the ported reference module (base units of 100 000) so
  // ½/2× and invalid typed amounts snap to the same denominations as the source UI.
  const betMath = () => (typeof window !== 'undefined' && window.RIKI_BET) || null;
  const stepHalf = v => {
    const m = betMath(); if (!m) return Math.max(.1, v / 2);
    const d = m.DENOMINATION || 1;
    return Math.max(m.MIN_BET || 0, m.halfStep(Math.max(.1, v) * d)) / d;
  };
  root.querySelectorAll('.bbq button').forEach(b => b.onclick = () => {
    if (BB[key].mode !== 'ton') return; const v = parseFloat(A.value) || 0, q = b.dataset.q;
    A.value = fmt(q === 'max' ? S.bal : q === 'half' ? stepHalf(v) : Math.min(S.bal, Math.max(.1, v * 2))); BB[key].on();
  });
  A.oninput = () => BB[key].on();
  A.onblur = () => {
    const m = betMath(); if (!m || BB[key].mode !== 'ton' || !A.value) return;
    const d = m.DENOMINATION || 1, min = (m.MIN_BET || 0) / d;
    const typed = parseFloat(A.value);
    if (!Number.isFinite(typed)) { A.value = ''; BB[key].on(); return }
    // Amounts below the minimum snap to the nearest standard bet step instead
    // of silently betting an invalid value.
    if (typed >= min) return;
    const snapped = Math.max(min, m.halfStep((typed || min) * d) / d);
    A.value = fmt(Math.min(snapped, S.bal || snapped)); BB[key].on();
  };
  $id('bbG_' + key).onclick = () => pickGifts({ multi: true, title: 'Gifts to bet', sel: BB[key].items, done: ids => { BB[key].items = ids; bbDraw(key) } });
  bbDraw(key);
}
function bbDraw(key) {
  const b = BB[key], A = $id('bbA_' + key), G = $id('bbG_' + key); if (!A) return;
  b.items = b.items.filter(id => invGet(id));
  A.style.display = b.mode === 'ton' ? '' : 'none'; G.style.display = b.mode === 'gift' ? 'flex' : 'none';
  G.innerHTML = b.items.length ? b.items.slice(0, 4).map(id => GII(invGet(id))).join('') + `<b>${fmt(sumV(b.items.map(id => invGet(id).v)))}</b>` : '<em>Tap to select gifts</em>';
  b.on();
}
function bbVal(key) { const b = BB[key]; return b.mode === 'ton' ? r2(parseFloat($id('bbA_' + key).value) || 0) : r2(sumV(b.items.map(id => invGet(id) ? invGet(id).v : 0))) }
function bbTake(key, min) {
  min = min || .1; const b = BB[key], v = bbVal(key);
  if (b.mode === 'gift') { if (!b.items.length) { toast('Select gifts'); return 0 } invDel(b.items); b.items = []; bbDraw(key); return v }
  if (v < min) { toast(`Minimum bet ${GEM}${fmt(min)}`); return 0 }
  if (v > S.bal) { toast('Insufficient balance'); go('topup'); return 0 }
  setBal(-v); return v;
}

// =====================================================================
//  MINES
// =====================================================================
const M2 = { on: false, n: 3, bet: 0, mines: new Set(), open: new Set(), pf: null, done: false };
const RTP = g => ((CFG.RTP || {})[g] || { mines: 97.5, dice: 98, upgrade: 95, cases: 92, plinko: 100, spins: 100, crafts: 100 }[g]) / 100;
const m2Mul = k => { let m = 1; for (let i = 0; i < k; i++) m *= (25 - i) / (25 - M2.n - i); return Math.floor(m * RTP('mines') * 100 + 1e-9) / 100 };   // floor(fair·0.975) — frames/52,55 qiymatlari bilan tekshirilgan
// video uslubidagi tikish paneli: [sovg'a | TON] + miqdor (+ qo'shimcha)
function betBar3(key, extra, ph) {
  return `<div class="bb2 bb3" id="bb_${key}"><div class="bbm"><button data-m="gift"><img class="tgi" src="assets/ui/ic_gift_tog.png" alt=""></button><button data-m="ton" class="on"><img class="tgg" src="assets/epic2/gram.svg" alt=""></button></div><div class="bbi"><input id="bbA_${key}" type="number" inputmode="decimal" placeholder="${ph || 'Amount'}" step="0.01"><div class="bbg" id="bbG_${key}"></div><span class="gm"><img class="tgs" src="assets/epic2/gram.svg" alt=""></span></div>${extra || ''}</div>`;
}
const GBOX = '<svg viewBox="0 0 24 24" class="gbx"><path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9c-2-4-6-4-6-1.5S9 9 12 9zm0 0c2-4 6-4 6-1.5S15 9 12 9z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const BOMBI = '<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="10" cy="14" r="7" fill="#3f6212"/><circle cx="8" cy="12" r="2" fill="#a3e63566"/><path d="M14 8l3-3" stroke="#a16207" stroke-width="2.2" stroke-linecap="round"/><circle cx="18.5" cy="4" r="1.6" fill="#f97316"/></svg>';
// MINES — har bir element 409.mp4 kadrlaridan: 62.5 s (bo'sh), 68.0 (miqdor kiritilgan), 69.6 (raund boshlandi), 70.2/72.0/75.6 (Cash Out),
// 76.27–77.4 (mina: qizil), 81.0 (minalar soni — tizim ro'yxati), 84.5 (History), 88.8 (How it works); yutuq: frames/55 (desktop)
sec('mines', `<div class="mn3-hid"><b id="m2Next"></b><b id="m2Prof"></b><b id="m2Left"></b><button id="m2Rand"></button><div id="m2N"></div></div>
  <div class="mx-chips" id="m2Chips"></div>
  <div class="mx-card" id="m2Card"><img class="mx-glow r" src="assets/mines2/glow_red.png" alt=""><img class="mx-glow g" src="assets/mines2/glow_green.png" alt="">
    <div class="mx-board" id="m2Board">${Array.from({ length: 25 }, (_, i) => `<button class="mx-t" data-i="${i}"><img class="c" src="assets/mines2/tile_closed.png" alt="" draggable="false"><img class="o" src="assets/mines2/tile_closed.png" alt="" draggable="false"></button>`).join('')}</div>
    <div class="mx-win" id="m2Win"></div></div>
  <button class="mx-go" id="m2Go">Enter a bet amount</button>
  <div class="mx-row" id="bb_mn"><div class="bbm mx-tog"><button data-m="gift"><img src="assets/ui/ic_gift_tog.png" alt=""></button><button data-m="ton" class="on"><img src="assets/epic2/gram.svg" alt=""></button></div>
    <div class="mx-amt"><input id="bbA_mn" type="number" inputmode="decimal" placeholder="Amount" step="0.01"><div class="bbg" id="bbG_mn"></div><img class="g" src="assets/epic2/gram.svg" alt=""></div>
    <label class="mx-sel" id="m2Dd"><img class="b" src="assets/mines/ic_mine.png" alt=""><b id="m2DdN">3</b><img class="v" src="assets/ui/ic_chev.png" alt=""><select id="m2Sel">${Array.from({ length: 24 }, (_, i) => `<option value="${i + 1}"${i === 2 ? ' selected' : ''}>${i + 1}</option>`).join('')}</select></label></div>`);
function m2Render() {
  const k = M2.open.size, safe = 25 - M2.n;
  $id('m2Next').textContent = M2.on && k < safe ? m2Mul(k + 1).toFixed(2) + 'x' : m2Mul(1).toFixed(2) + 'x';
  $id('m2Prof').innerHTML = `${GEM}${fmt(M2.on && k ? M2.bet * m2Mul(k) - M2.bet : 0)}`;
  $id('m2Left').textContent = M2.on ? safe - k : safe;
  // chiplar (62.5/72.0): o'tganlar #676767, joriy — binafsha ramka, keyingilar #bebebe; o'ngda oltin chip
  // oltin chip = 1000x dan oshmaydigan eng katta koeffitsient (n=3: k22 = 2231x > 1000 → k21 = 560.62x; n=1: k24 = 24.37x) — ikkala kuzatuv bilan mos
  let top = safe; while (top > 1 && m2Mul(top) > 1000) top--;
  let c = '<div class="s">'; for (let i = 1; i < top; i++) c += `<span class="${(M2.on || M2.done) && i === k ? 'cur' : (M2.on || M2.done) && i < k ? 'past' : ''}">${m2Mul(i).toFixed(2)}x</span>`; c += `</div><span class="max">${m2Mul(top).toFixed(2)}x</span>`;
  const C0 = $id('m2Chips');
  // Reuse the existing strip when the visible values have not changed.
  // Rebuilding on input events interrupts scrolling and image decoding.
  if (C0._m2Markup !== c || !C0.firstElementChild) {
    const sl = C0.firstElementChild ? C0.firstElementChild.scrollLeft : 0;
    C0.innerHTML = c; C0._m2Markup = c;
    const S2 = C0.firstElementChild; S2.scrollLeft = sl;
    const cc = S2.querySelector('.cur');
    const step = S2.firstElementChild ? S2.firstElementChild.getBoundingClientRect().width + (parseFloat(getComputedStyle(S2).columnGap)||8.2) : 58.6;
    const left = cc ? Math.max(0, cc.offsetLeft - 2 * step) : 0;
    S2.scrollTo({left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  }
  const b = $id('m2Go'), v = BB.mn ? bbVal('mn') : 0;
  if (M2.boom) { b.className = 'mx-go'; b.textContent = '' }                                           // 76.3: bo'sh
  else if (M2.on && k) { b.className = 'mx-go grn'; const g = byPriceGift(M2.bet * m2Mul(k)); b.innerHTML = `Cash Out ${g ? `<span class="gi">${GI(g)}</span>` : ''}${fmt(M2.bet * m2Mul(k))}<img class="g" src="assets/epic2/gram.svg" alt="">` }
  else if (M2.on) { b.className = 'mx-go'; b.textContent = `Cashout 0.00 ${CUR}` }                    // 69.6
  else { b.className = 'mx-go'; b.textContent = v > 0 ? 'Tap a cell to start the round' : 'Enter a bet amount' }   // 68.0 / 62.5
  $id('bb_mn').classList.toggle('dis', !!M2.on);                                              // 69.6: pastki qator xira
  $id('m2Rand').disabled = !M2.on;
}
function byPriceGift(v) { let best = null; for (const g of GIFTS) if (g.p <= v && (!best || g.p > best.p)) best = g; return best }
function m2Flip(i, kind, dim) {
  const t = $(`#m2Board .mx-t[data-i="${i}"]`); if (!t || t.classList.contains('rv')) return;
  // 210132.mp4 8.5–9.6 s (30 fps): fon darhol binafsha; tosh markazdagi nuqtadan kattalashib (+33 ms 85%, +66 ms 108%) yorqin nur bilan chiqadi, ~0.4 s da joyiga o'tiradi
  if (kind === 'gem') {
    t.querySelector('.o').src = 'assets/mines2/tile_gem_bg.png';
    let g = t.querySelector('.gm'); if (!g) { g = document.createElement('img'); g.className = 'gm'; g.alt = ''; g.draggable = false; t.appendChild(g) }
    g.src = 'assets/mines2/tile_gem.png'; if (!dim) g.classList.add('pop');
  } else t.querySelector('.o').src = 'assets/mines2/tile_mine.png';
  t.classList.add('rv', kind); if (dim) t.classList.add('dim');
}
function m2Reset() { $$('#m2Board .mx-t').forEach(t => { t.className = 'mx-t'; t.querySelector('.o').src = 'assets/mines2/tile_closed.png'; const g = t.querySelector('.gm'); g && g.remove() }); $id('m2Win').className = 'mx-win'; $id('m2Card').className = 'mx-card'; M2.boom = false }
function m2End(pay, mult) {
  M2.on = false; M2.done = true; M2.endAt = Date.now();
  if (pay > 0) { for (const j of M2.mines) m2Flip(j, 'bomb'); M2.boom = true; setTimeout(() => { M2.boom = false; m2Render() }, 920) }   // frames/55: faqat minalar ochiladi, tugma bo'sh (UNCLEAR: davomiyligi — mina holatidagi 0.92 s olindi)
  if (M2.pf) { S.mh.unshift(Object.assign({}, M2.pf, { opened: M2.open.size, max: 25 - M2.n, pay, mult, pos: [...M2.mines] })); if (S.mh.length > 40) S.mh.length = 40; save(); M2.pf = null }
  m2Render();
}
// mina (409.mp4 76.27–77.42, 20 fps): urilgan katak qizil (+0), qolgan minalar shu kadrda ochiladi; +0.118 s qizil nur + oq chaqnash,
// chaqnash +0.35 s gacha so'nadi; nur 2 to'lqin (cho'qqi .155, past .324, .47) va +0.92 s da o'chadi — taxta yopiladi
function m2Boom(i) {
  M2.boom = true; const t = $(`#m2Board .mx-t[data-i="${i}"]`);
  // 210132.mp4 4.4–4.8 s: urilgan mina — oq qatlam (~75%) bilan darhol ochiladi va ~0.35 s da silliq so'nadi
  t.querySelector('.o').src = 'assets/mines2/tile_hit.png'; t.classList.add('rv', 'hit', 'flash');
  for (const j of M2.mines) if (j !== i) m2Flip(j, 'bomb');
  hapN('error'); m2Render();
  const card = $id('m2Card'); card.classList.remove('lose'); void card.offsetWidth; card.classList.add('lose');
  setTimeout(() => { M2.boom = false; m2Reset(); m2Render() }, 920);
}
function m2Start() {
  const a = bbTake('mn'); if (!a) return;
  if (M2.done) m2Reset(); M2.done = false;
  S.nonce++; M2.pf = { seed: PF.seed, hash: PF.hash, client: S.clientSeed, nonce: S.nonce, n: M2.n, bet: a, t: Date.now() };
  M2.mines = new Set(minesFrom(PF.seed, S.clientSeed, S.nonce, M2.n)); PF.seed = rndHex(32); PF.hash = sha256(PF.seed);
  M2.on = true; M2.lost = false; M2.bet = a; M2.open = new Set(); hap('medium'); m2Render();
}
function m2Pick(i) {
  if (!M2.on || M2.open.has(i)) return; M2.open.add(i);
  if (M2.mines.has(i)) {
    M2.on = false; M2.lost = true;
    logGame('Mines', M2.bet, 0, '💣'); m2End(0, 0); m2Boom(i); return;
  }
  m2Flip(i, 'gem'); hap();
  if (M2.open.size === 25 - M2.n) return m2Cash();
  m2Render();
}
function m2Cash() {
  if (!M2.on || M2.lost || !M2.open.size || [...M2.open].some(i => M2.mines.has(i))) return;
  const k = M2.open.size, m = m2Mul(k), w = r2(M2.bet * m); payWin(w, 'Mines'); logGame('Mines', M2.bet, w, k + ' gems'); hapN('success');
  const W = $id('m2Win'); W.innerHTML = m2WinHTML(m, w, typeof mIts !== 'undefined' ? mIts : null); W.className = 'mx-win on'; $id('m2Card').classList.add('win');
  m2End(w, m);
}
// yutuq qutisi (frames/55): "2.43X", chiziq, sovg'a rasmi, nomi, qiymat (yashil pill)
function m2WinHTML(m, w, its) {
  const it = its && its[0], g = it ? GIFTS[it.g] : null;
  return `<b>${m.toFixed(2)}X</b><i></i>${g ? `<span class="gi2">${GI(g)}</span><small>${esc(g.n)}</small>` : ''}<em><img src="assets/epic2/gram.svg" alt="">${fmt(it ? it.v : w)}</em>`;
}
$id('m2Board').onclick = async e => {   // 68.0→69.6: katakka bosish raundni boshlaydi
  const t = e.target.closest('.mx-t'); if (!t || M2.boom || M2.busy) return; const i = +t.dataset.i;
  if (!M2.on) { if (!(BB.mn && bbVal('mn') > 0)) { const A = $id('bbA_mn'); A.focus(); return } if (M2.done) m2Reset(); await m2Start(); if (!M2.on) return }
  m2Pick(i);
};
$id('m2Go').onclick = () => { if (M2.busy || M2.boom) return; if (M2.on && M2.open.size && !M2.lost) m2Cash() };   // tugma faqat Cash Out
$id('m2Rand').onclick = () => { if (!M2.on) return; const free = [...Array(25).keys()].filter(i => !M2.open.has(i)); if (free.length) m2Pick(pick(free)) };
// minalar soni — tizimning tanlash ro'yxati (81.0 s), shuning uchun oddiy <select>
window.RIKI_M2 = { st: () => M2, setN: n => m2SetN(n), render: () => m2Render(), boom: i => m2Boom(i) };   // testlar uchun
function m2SetN(n) { M2.n = n; $id('m2DdN').textContent = n; $id('m2Sel').value = n; if (M2.done) { m2Reset(); M2.done = false } m2Render() }
$id('m2Sel').onchange = e => { if (M2.on) { e.target.value = M2.n; return } hap(); m2SetN(+e.target.value) };
$id('bbA_mn').addEventListener('focus', () => $id('m2Card').classList.add('foc')); $id('bbA_mn').addEventListener('blur', () => $id('m2Card').classList.remove('foc'));   // 68.0: taxta xiralashadi
bbInit('mn', () => { if (!M2.on) m2Render() });
ENTER.mines = m2Render;

// =====================================================================
//  DICE
// =====================================================================
const D2 = { over: true, t: 49.99, busy: false, hist: [] };
const SWAP = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 8h14l-4-4M20 16H6l4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
sec('dice', `<div class="dc3-c dc3-sl"><div class="dc3-rg">0 – 100</div>
    <div class="dc3-tk">${[0, 25, 50, 75, 100].map(v => `<span style="left:${v}%">${v}<i></i></span>`).join('')}</div>
    <div class="dc3-trk"><div class="dc3-bar" id="d2Bar"></div><div class="dc3-knob" id="d2K"></div><div class="dc3-pin" id="d2Pin"><span id="d2PinV"></span></div><input type="range" id="d2R" min="2" max="98" step="0.01" value="49.99"></div>
  </div>
  <div class="dc3-c dc3-f">
    <div class="dc3-row"><label><small>Multiplier</small><div class="dc3-in"><input id="d2M" type="number" step="0.01" inputmode="decimal"><em>✕</em></div></label><label><small id="d2HL">Higher</small><div class="dc3-in"><input id="d2T" type="number" step="0.01" inputmode="decimal"><button id="d2Sw">${SWAP}</button></div></label></div>
    <label class="dc3-ch"><small>Chance Of Winning</small><div class="dc3-in"><input id="d2C" type="number" step="0.01" inputmode="decimal"><em>%</em></div></label>
  </div>
  <div class="dc3-c dc3-b">${betBar3('dc', '', CUR + ' amount')}<button class="go3" id="d2Go">Place Bet</button></div>
  <div class="dc3-hist" id="d2Hist"></div>`);
const d2Ch = () => D2.over ? 99.99 - D2.t : D2.t;   // IMG_0291: Higher 49.99 → 50.00%, ×1.9600
function d2Sync(from) {
  D2.t = Math.round(clamp(D2.t, 2, 98) * 100) / 100; const ch = Math.round(d2Ch() * 100) / 100, m = RTP('dice') * 100 / ch;
  if (from !== 'r') $id('d2R').value = D2.t;
  if (from !== 'm') $id('d2M').value = m.toFixed(4);
  if (from !== 'c') $id('d2C').value = ch.toFixed(2);
  if (from !== 't') $id('d2T').value = D2.t.toFixed(2);
  $id('d2HL').textContent = D2.over ? 'Higher' : 'Lower';
  $id('d2K').style.left = D2.t + '%';
  const r = 'repeating-linear-gradient(120deg,#f0234f 0 6px,#d3123d 6px 12px)', g = 'repeating-linear-gradient(120deg,#2ee36c 0 6px,#1dc85a 6px 12px)';   // 210132.mp4 128 s
  $id('d2Bar').style.background = D2.over ? `${r} 0 0/${D2.t}% 100% no-repeat,${g}` : `${g} 0 0/${D2.t}% 100% no-repeat,${r}`;
  $id('d2Bar').style.setProperty('--gl', D2.over ? '#22c55e' : '#f43f5e');
  const v = bbVal('dc'), G = $id('d2Go'); if (!D2.busy) { G.className = 'go3' + (v > 0 ? ' pur' : ''); G.textContent = 'Place Bet' }
}
$id('d2R').oninput = () => { D2.t = parseFloat($id('d2R').value); d2Sync('r') };
$id('d2M').onchange = () => { const m = clamp(parseFloat($id('d2M').value) || 1.96, 1.0001, 49), ch = RTP('dice') * 100 / m; D2.t = D2.over ? 100 - ch : ch; d2Sync('m') };
$id('d2C').onchange = () => { const ch = clamp(parseFloat($id('d2C').value) || 50, 2, 98); D2.t = D2.over ? 99.99 - ch : ch; d2Sync('c') };
$id('d2T').onchange = () => { D2.t = parseFloat($id('d2T').value) || 50; d2Sync('t') };
$id('d2Sw').onclick = () => { D2.over = !D2.over; D2.t = r2(99.99 - D2.t); hap(); d2Sync() };
$id('d2Go').onclick = async () => {
  if (D2.busy) return; const a = bbTake('dc'); if (!a) return; D2.busy = true;
  const ch = d2Ch(), m = RTP('dice') * 100 / ch, r = Math.floor(Math.random() * 10000) / 100, win = D2.over ? r > D2.t : r < D2.t;
  const P = $id('d2Pin'), V = $id('d2PinV'), G = $id('d2Go'); G.className = 'go3 dim'; G.textContent = 'Rolling…';
  P.className = 'dc3-pin on roll'; const t0 = performance.now();
  await new Promise(res => { const st = now => { const k = Math.min(1, (now - t0) / 800), e = 1 - Math.pow(1 - k, 3), x = k < 1 ? (Math.random() * 100 * (1 - e) + r * e) : r; P.style.left = x + '%'; V.textContent = x.toFixed(2); if (k < 1) requestAnimationFrame(st); else res() }; requestAnimationFrame(st) });
  P.className = 'dc3-pin on ' + (win ? 'w' : 'l');
  const w = win ? r2(a * m) : 0; d2GiftPill(win ? w : 0);
  if (win) { payWin(w, 'Dice'); hapN('success'); burst(P, ['#22c55e', '#86efac'], 14) } else { hapN('error'); toast(`Rolled ${r.toFixed(2)} — no luck`) }
  logGame('Dice', a, w, r.toFixed(2));
  D2.hist.unshift({ r, win }); D2.hist = D2.hist.slice(0, 12);
  $id('d2Hist').innerHTML = D2.hist.map(h => `<span class="${h.win ? 'w' : 'l'}">${h.r.toFixed(2)}</span>`).join('');
  setTimeout(() => { D2.busy = false; d2Sync() }, 300);
};
bbInit('dc', () => d2Sync());
ENTER.dice = () => d2Sync();

// =====================================================================
//  UPGRADE
// =====================================================================
sec('upgrade', `<div class="up2-wheel eu-dial" id="u2Wheel"><img class="eu-base" src="assets/up/dial_base.png" alt="" draggable="false"><svg class="eu-arc" viewBox="0 0 390 332.7"><circle id="u2Arc" cx="195" cy="166" r="117.3"/><circle id="u2Arc2" cx="195" cy="166" r="147.3"/></svg>
    <b class="eu-l l100">100</b><b class="eu-l l50a">50</b><b class="eu-l l50b">50</b><b class="eu-l l0">0</b>
    <div class="up2-nd eu-nd" id="u2Nd"><img src="assets/up/needle.png" alt="" draggable="false"></div><div class="up2-cen eu-cen"><b id="u2Ch"></b><small id="u2Lv"></small></div></div>
  <div class="eu-cards"><button class="up2-c eu-c" id="u2From"></button><img class="eu-arr" src="assets/up/btn_arrow.png" alt="" draggable="false"><button class="up2-c eu-c tgt" id="u2To"></button></div>
  <div class="up2-tog" style="display:none"><button data-m="gift" class="on">${IC.gift} Gift</button><button data-m="ton">${GEM} ${CUR}</button></div>
  <div class="inp up2-ton" id="u2TonW" style="display:none"><input id="u2Ton" type="number" inputmode="decimal" placeholder="${CUR} amount" step="0.01"><span class="gm">${GEM}</span></div>
  <div class="up2-q eu-q" id="u2Q">${[2, 4, 8].map(x => `<button data-x="${x}">X${x}</button>`).join('')}${[35, 55, 75].map(p => `<button data-pct="${p}" class="p${p}">${p}%</button>`).join('')}</div>
  <button class="go3 up3-go eu-go" id="u2Go"></button>`);
const upLvl = c => c >= 80 ? 'VERY HIGH' : c >= 50 ? 'HIGH' : c >= 25 ? 'MEDIUM' : c >= 10 ? 'LOW' : 'VERY LOW';
const U2 = { rot: 0 };
// yashil yoy: 0 (pastda) markazli, uzunligi = chance% (frames/45: bo'sh = 50%, 49: 49.8%). r 117.3 (src 161–191 → 107.3–127.3), ingichka halqa r 147.3
function euArc(p, on) { const L = 2 * Math.PI * 117.3, L2 = 2 * Math.PI * 147.3, A = $id('u2Arc'), B = $id('u2Arc2'); if (!A) return;
  A.style.strokeDasharray = `${L * p / 100} ${L}`; A.style.strokeDashoffset = `${-L * (0.25 - p / 200)}`;
  B.style.strokeDasharray = `${L2 * p / 100} ${L2}`; B.style.strokeDashoffset = `${-L2 * (0.25 - p / 200)}`;
  $id('u2Wheel').classList.toggle('eu-on', on) }
// IMG_0289/0290: Upgrade'ga bir nechta sovg'a (≤10) qo'yiladi — qiymatlar yig'indisi bilan
const upIds = () => (Array.isArray(UP.from) ? UP.from : UP.from ? [UP.from] : []).filter(id => invGet(id));
const u2From = () => UP.mode === 'gift' ? r2(sumV(upIds().map(id => invGet(id).v))) : r2(parseFloat($id('u2Ton').value) || 0);
// maqsad: katalog sovg'asi yoki qutilardagi aniq model (narxi o'sha modelniki — IMG_0289: bir nechta Heart Locket)
const upT = () => UP.to == null ? null : UP.tgt && UP.tgt.gi === UP.to ? UP.tgt : { gi: UP.to, v: GIFTS[UP.to].p, m: '', img: '' };
const upTgP = () => upT() ? upT().v : 0;
const u2Chance = () => { const f = u2From(); return f && UP.to != null ? clamp(f / upTgP() * RTP('upgrade') * 100, .5, 90) : 0 };
function u2Render() {
  const its = UP.mode === 'gift' ? (UP.spinning && U2.lockIts ? U2.lockIts : upIds().map(invGet)) : [], it = its.length === 1 ? its[0] : null, fv = UP.spinning && U2.lockIts ? sumV(U2.lockIts.map(x => x.v)) : u2From();
  $id('u2From').innerHTML = its.length > 1 ? `<div class="eu-many n${Math.min(its.length, 5)}">${its.slice(0, 5).map(x => `<span>${GII(x)}</span>`).join('')}</div><b>${its.length} Gifts</b><em class="blu">${GEM}${fmt(fv)}</em>` : it ? `<span class="rb" style="--rc:${rarC(it.v)}"></span>${GII(it)}<b>${esc(GIFTS[it.g].n)}</b><em>${GEM}${fmt(it.v)}</em>` : UP.mode === 'ton' && fv ? `<span class="rb" style="--rc:#38bdf8"></span><span class="bigg">${GEM}</span><b>${CUR}</b><em>${GEM}${fmt(fv)}</em>` : `<img class="eu-pl" src="assets/up/plus_green.png" alt=""><b>Select Gifts</b><small>From your backpack</small>`;
  const tg_ = UP.to != null ? GIFTS[UP.to] : null;
  const T_ = upT();
  $id('u2To').innerHTML = tg_ ? `<span class="rb" style="--rc:${rarC(T_.v)}"></span>${T_.img ? `<span class="gi-wrap"><img class="gim" src="assets/box/i/${T_.img}.webp" alt=""></span>` : GI(tg_)}<b>${esc(tg_.n)}</b><em>${GEM}${fmt(T_.v)}</em>` : `<img class="eu-pl" src="assets/up/plus_${fv ? 'green' : 'grey'}.png" alt=""><b>Choose Target</b><small>Or use a preset below</small>`;
  const ch = UP.spinning && U2.lock ? U2.lock : u2Chance(), shown = ch || 100;
  euArc(ch ? shown : 50, !!ch); $id('upgrade').classList.toggle('has-from', !!fv); $id('u2To').classList.toggle('on', !!fv);
  const toEl = $id('u2To'); if (toEl) { if (typeof refRarityRing === 'function') { toEl.classList.remove('rr-emerald', 'rr-blue', 'rr-violet', 'rr-gold'); if (tg_) toEl.classList.add(...refRarityRing(T_ ? T_.v : 0).split(' ')); } }
  $id('u2Ch').innerHTML = ch ? `${shown.toFixed(1).replace(/\.(\d)$/, '.<small>$1%</small>')}` : `<img src="assets/up/gift_green.png" alt="">`;   // frames/45,47,49
  $id('u2Lv').textContent = ch ? upLvl(shown) : fv ? 'SELECT TARGET TO UPGRADE' : 'SELECT GIFTS TO UPGRADE';
  $id('u2Wheel').classList.toggle('e-idle', !ch);

  $$('.up2-tog button').forEach(b => b.classList.toggle('on', b.dataset.m === UP.mode)); $id('u2TonW').style.display = UP.mode === 'ton' ? '' : 'none';
  const g = $id('u2Go'); g.className = 'go3 up3-go eu-go' + (ch && !UP.spinning ? ' grn' : ''); g.innerHTML = UP.spinning ? `<img class="eu-ui" src="assets/up/ic_upgrade.png" alt="">Upgrading...` : ch ? `<img class="eu-ui" src="assets/up/ic_upgrade.png" alt="">Upgrade` : fv ? 'Select target to upgrade' : 'Select gifts to upgrade';
}
$id('u2From').onclick = () => { if (UP.spinning || UP.mode !== 'gift') return; pickGifts({ multi: true, max: 10, sel: upIds(), title: 'Select Your Gifts', done: ids => { UP.from = ids; if (UP.to != null && upTgP() <= u2From()) UP.to = null; u2Render() } }) };
$id('u2To').onclick = () => { if (UP.spinning) return; const fv = u2From(); if (!fv) { toast('Select your gift first'); return } pickGifts({ source: 'cat', up: fv, title: 'Select Target Gift', filter: g => g.p > fv * 1.05 && g.p <= fv * 200, done: (gi, v, m, img) => { UP.to = gi; UP.tgt = m ? { gi, v, m, img } : null; u2Render() } }) };
$$('.up2-tog button').forEach(b => b.onclick = () => { if (UP.spinning) return; UP.mode = b.dataset.m; UP.from = null; UP.to = null; u2Render() });
$id('u2Ton').oninput = u2Render;
$id('u2Q').onclick = e => {
  const b = e.target.closest('[data-x], [data-pct]');
  if (!b || UP.spinning) return;
  const fv = u2From();
  if (!fv) { toast('Select your gift first'); return; }
  const candidates = BYPRICE.filter(g => g.p > fv * 1.05);
  if (!candidates.length) { toast('No suitable target gift found'); return; }
  let targetPrice;
  if (b.dataset.pct) {
    const wantedChance = clamp(+b.dataset.pct, 1, 90);
    targetPrice = fv * RTP('upgrade') * 100 / wantedChance;
  } else {
    targetPrice = fv * +b.dataset.x;
  }
  let best = candidates[0], bestDiff = Infinity;
  for (const g of candidates) {
    const diff = Math.abs(Math.log(g.p / targetPrice));
    if (diff < bestDiff) { best = g; bestDiff = diff; }
  }
  UP.to = best.i; UP.tgt = null;
  hap();
  u2Render();
};
$id('u2Go').onclick = async () => {
  const ch = u2Chance(); if (!ch || UP.spinning) return; const fv = u2From(), tg_ = GIFTS[UP.to];
  if (UP.mode === 'ton') { if (fv > S.bal) { toast('Insufficient balance'); return } if (fv < .1) { toast('Minimum 0.10'); return } setBal(-fv) } else { U2.lockIts = upIds().map(invGet); invDel(upIds()) }
  UP.spinning = true; U2.lock = ch; U2.lockTo = UP.to; u2Render(); const W = $id('u2Wheel'); W.className = 'up2-wheel eu-dial uspin';
  const r = Math.random() * 100, win = r < ch;
  const land = win ? rnd(.08, .92) * ch : ch + rnd(.08, .92) * (100 - ch); // yashil yoy ichida = yutuq
  U2.rot += 360 * 6 + (360 - (U2.rot % 360)) + ((180 - ch * 1.8 + land * 3.6) % 360 + 360) % 360;
  const nd = $id('u2Nd'); nd.style.transition = 'transform 4.6s cubic-bezier(.12,.75,.1,1)'; nd.style.transform = `rotate(${U2.rot}deg)`;
  hap('medium'); await sleep(4700);
  UP.spinning = false; U2.lock = 0; U2.lockIts = null; W.className = 'up2-wheel eu-dial ' + (win ? 'win' : 'lose');
  if (win) { const T_ = upT(), it = addItem(tg_, T_.v, null, T_.m || null); burst(W, ['#34d399', '#fde047', '#a78bfa'], 26); logGame('Upgrade', fv, upTgP(), tg_.n); setTimeout(() => rwSheet('upgrade', it && it.g != null ? it : { g: GIFTS.indexOf(tg_), v: upTgP() }, 0), 500) }
  else { logGame('Upgrade', fv, 0, tg_.n); hapN('error'); setTimeout(() => showRes(false, tg_, 'Upgrade failed', `${ch.toFixed(1)}% chance`), 500) }
  UP.from = null; if (UP.mode === 'ton') $id('u2Ton').value = ''; setTimeout(() => { W.className = 'up2-wheel eu-dial'; u2Render() }, 1600); u2Render();
};
ENTER.upgrade = u2Render;

// =====================================================================
//  CRAFTS
// =====================================================================
sec('crafts', `<div class="cf3-mode"><div class="cf3-h"><i>${IC.shuffle}</i><div><b>Craft Mode</b><small>Combine your gifts to craft a new one</small></div></div><div class="cf3-ms" id="c2Modes"></div></div>
  <div class="cf3-sl" id="c2Forge"><div class="cf3-sh"><b>Craft Slots</b><span id="c2Cnt">0/10</span><em id="c2Val"></em></div><div class="cf3-grid" id="c2Slots"></div><div class="cf3-fx"><i></i></div></div>
  <div class="cf2-tgt cf3-tgt" id="c2Tgt"></div>
  <button class="go3 cf3-go" id="c2Go"></button>
  ${howBlock('crafts', true)}`);
const SPARK = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8zM5 2l.6 1.4L7 4l-1.4.6L5 6l-.6-1.4L3 4l1.4-.6z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';
function c2Target() { const tot = crTotal(), t = tot * CR_M[CR.mode].x; let best = null; for (const g of BYPRICE) { if (g.p <= t && g.p > tot) best = g } return best || BYPRICE.find(g => g.p > tot) || BYPRICE[BYPRICE.length - 1] }
function c2Render() {
  CR.slots = CR.slots.filter(id => invGet(id));
  $id('c2Modes').innerHTML = Object.entries(CR_M).map(([k, m]) => `<button class="${CR.mode === k ? 'on' : ''} ${k}" data-m="${k}"><span class="ic">${ICO[m.ic]}</span><b>${m.n}</b><em>x${m.x}</em><small>min cost</small><i>${fmt(m.min)}${GEM}</i></button>`).join('');
  let h = ''; const nx = CR.slots.length; for (let i = 0; i < 10; i++) { const it = invGet(CR.slots[i]); h += `<button class="cs3 ${it ? 'f' : ''} ${i === nx ? 'nx' : ''}" data-i="${i}">${it ? GII(it) + `<i>${fmt(it.v)}</i>` : '＋'}</button>` }
  $id('c2Slots').innerHTML = h;
  const tot = crTotal(), m = CR_M[CR.mode];
  $id('c2Cnt').textContent = `${CR.slots.length}/10`; $id('c2Cnt').className = CR.slots.length >= 2 ? 'ok' : '';
  $id('c2Val').innerHTML = tot ? `${GEM}${fmt(tot)}` : '';
  const tg_ = CR.slots.length >= 2 ? c2Target() : null;
  $id('c2Tgt').innerHTML = tg_ ? `${GI(tg_)}<div><small>Possible reward</small><b>${esc(tg_.n)}</b><em>${GEM}${fmt(tg_.p)} · x${(tg_.p / tot).toFixed(1)}</em></div><span class="ch">${(m.ch * Math.min(1, tot * m.x / tg_.p) * 100).toFixed(1)}%</span>` : '';
  $id('c2Tgt').style.display = tg_ ? '' : 'none';
  const ok = CR.slots.length >= 2 && tot >= m.min && !CR.busy, g = $id('c2Go');
  g.className = 'go3 cf3-go' + (ok ? (CR.mode === 'risky' ? ' red' : ' pur') : '');
  g.innerHTML = CR.busy ? 'Crafting…' : CR.slots.length < 2 ? `${SPARK}Add at least 2 gifts to start` : tot < m.min ? `${SPARK}Min cost ${fmt(m.min)} ${CUR}` : `${SPARK}Craft · ${m.n}`;
}
$id('c2Modes').onclick = e => { const b = e.target.closest('[data-m]'); if (!b || CR.busy) return; CR.mode = b.dataset.m; hap(); c2Render() };
const c2Pick = () => pickGifts({ multi: true, max: 10, title: 'Gifts to craft', sel: CR.slots, done: ids => { CR.slots = ids.slice(0, 10); c2Render() } });
$id('c2Slots').onclick = e => { if (CR.busy) return; const s = e.target.closest('.cs3'); if (!s) return; const i = +s.dataset.i; if (CR.slots[i]) { CR.slots.splice(i, 1); c2Render() } else c2Pick() };
$id('c2Go').onclick = async () => {
  const tot = crTotal(), m = CR_M[CR.mode]; if (CR.busy || CR.slots.length < 2 || tot < m.min) { if (CR.slots.length < 2 && !CR.busy) c2Pick(); return }
  const t = c2Target(), ids = [...CR.slots]; CR.busy = true; c2Render();
  const F = $id('c2Forge'), G = $id('c2Slots'), gr = G.getBoundingClientRect(), cx0 = gr.left + gr.width / 2, cy0 = gr.top + gr.height / 2;
  await cfFly(F, G);
  invDel(ids); CR.slots = [];
  const win = Math.random() < m.ch * Math.min(1, tot * m.x / t.p);
  F.classList.remove('go'); F.classList.add(win ? 'win' : 'lose'); burst(G, win ? ['#fde047', '#a78bfa', '#34d399'] : ['#ef4444', '#555'], 26);
  if (win) { addItem(t, t.p); logGame('Crafts', tot, t.p, t.n) } else logGame('Crafts', tot, 0, t.n);
  await sleep(450); if (win) window.RIKI_RW('craft', S.inv[S.inv.length - 1], 0); else showRes(false, t, 'Craft failed', `${ids.length} gifts lost`);
  F.classList.remove('win', 'lose'); CR.busy = false; c2Render();
};
ENTER.crafts = c2Render;

// =====================================================================
//  SPINS — Buy Feature oynasi
// =====================================================================
document.body.insertAdjacentHTML('beforeend', `<div class="modal" id="bfM"><div class="mbox bf2"><button class="mx" data-close>✕</button>
  <div class="bf2-art">${['Plush Pepe', 'Heart Locket', 'Precious Peach', 'Scared Cat', 'Stellar Rocket'].map((n, i) => `<span style="--i:${i}">${GI(byName(n))}</span>`).join('')}</div>
  <small>BUY FEATURE</small><h3>10 FREE SPINS</h3><p>Every win in free spins is multiplied <b>×10</b></p>
  <div class="bf2-bet"><button id="bfM1">−</button><div><small>Bet per spin</small><b id="bfBet"></b></div><button id="bfP1">＋</button></div>
  <div class="bf2-cost"><span>Price</span><b id="bfCost"></b></div>
  <button class="btn-y" id="bfGo">Buy Feature</button></div></div>
  <div class="fsban" id="fsBan"><small>FEATURE ACTIVATED</small><b>10 FREE SPINS</b><span>×10 multiplier</span></div>`);
function bfDraw() { const b = spBet(); $id('bfBet').innerHTML = `${GEM}${fmt(b)}`; $id('bfCost').innerHTML = `${GEM}${fmt(b * 100)}`; $id('bfGo').className = 'btn-y' + (b * 100 > S.bal ? ' dim' : '') }
$id('spBuy').onclick = () => { if (SP.free || SP.busy) { toast('Free spins in progress'); return } bfDraw(); openM('bfM') };
$id('bfM1').onclick = () => { $('#spBet').value = fmt(Math.max(.05, spBet() - (spBet() > 1 ? .5 : .05))); spUI(); bfDraw() };
$id('bfP1').onclick = () => { $('#spBet').value = fmt(Math.min(500, spBet() + (spBet() >= 1 ? .5 : .05))); spUI(); bfDraw() };
$id('bfGo').onclick = () => {
  const c = r2(spBet() * 100); if (c > S.bal) { toast('Insufficient balance'); go('topup'); return }
  setBal(-c); logGame('Spins', c, 0, 'Buy feature'); SP.free = 10; SP.freeMul = 10; spUI(); closeM('bfM');
  spBonus(10, () => spSpin());
};

// =====================================================================
//  QUTI OCHISH — rarity, sekinlashuv, "tik" va g'olib kartochka
// =====================================================================
reelTile = function (o) {
  if (o.none) return `<div class="tl none"><img src="assets/ui/box_tile_nothing.png" alt="" draggable="false"></div>`;
  if (o.bal) return `<div class="tl bal" style="--rc:#38bdf8">${GEM}<em>${fmt(o.v)}</em></div>`;
  return `<div class="tl" style="--rc:${rarC(o.v)}">${GI(o.g)}<em>${fmt(o.v)}</em></div>`;
};
// 093753.mp4 (30 fps, Heaven 10.7–15.6 s): 0.22 s tezlashish, ≈1.2 s gacha bir xil tez, keyin eksponent sekinlashish (τ≈0.6 s), ≈4.4 s da to'xtaydi
function rkProfile(T) { const N = 400, F = [0]; let v, acc = 0; for (let i = 1; i <= N; i++) { const t = T * i / N; v = t < .22 ? (t / .22) * (t / .22) * (3 - 2 * t / .22) : t < 1.2 ? 1 : Math.exp(-(t - 1.2) / .6); acc += v; F.push(acc) } return t => { const k = Math.max(0, Math.min(N, t / T * N)), i = Math.floor(k), f = k - i; return (F[i] + (F[Math.min(N, i + 1)] - F[i]) * f) / acc } }
async function reelRunLong(tr, idx, skipRef, T = 4400) {
  const mid = tr.parentElement.clientWidth / 2, c = tr.children[idx];
  const x = -(c.offsetLeft + c.offsetWidth / 2 - mid) + rnd(-c.offsetWidth * .3, c.offsetWidth * .3);
  tr.style.transition = 'none'; tr.parentElement.classList.add('run');
  const P = rkProfile(T / 1000), w = c.offsetWidth + 12, t0 = performance.now(); let last = 0;
  await new Promise(res => { const st = now => {
    if (skipRef && skipRef.skip) { tr.style.transition = 'transform .25s ease-out'; tr.style.transform = `translateX(${x}px)`; setTimeout(res, 280); return }
    const p = P((now - t0) / 1000), cx = x * p; tr.style.transform = `translateX(${cx}px)`;
    const k = Math.floor(-cx / w); if (k !== last) { last = k; if (now - t0 > 1200) hap('light') }
    if (now - t0 < T) requestAnimationFrame(st); else { tr.style.transform = `translateX(${x}px)`; res() }
  }; requestAnimationFrame(st) });
  tr.parentElement.classList.remove('run'); hapN('success');
  await sleep(400);   // to'xtagach ≈0.4 s da natija oynasi
}
async function reelRun(tr, idx, dur, skipRef) {
  const mid = tr.parentElement.clientWidth / 2, c = tr.children[idx];
  const x = -(c.offsetLeft + c.offsetWidth / 2 - mid) + rnd(-c.offsetWidth * .35, c.offsetWidth * .35);
  tr.parentElement.classList.add('run');
  tr.style.transition = `transform ${dur}ms ${dur > 1200 ? 'cubic-bezier(.42,.02,.18,1)' : 'cubic-bezier(.08,.72,.12,1)'}`;   // 578.mp4 Daily: sekin boshlanadi, tezlashadi, ≈0.5 s sekinlashadi tr.style.transform = `translateX(${x}px)`;
  const w = c.offsetWidth + 10; let last = 0; const t0 = performance.now();
  await new Promise(res => { const st = now => {
    const m = new DOMMatrix(getComputedStyle(tr).transform); const k = Math.floor(-m.m41 / w);
    if (k !== last) { last = k; hap('light') }
    if (now - t0 < dur + 80 && !(skipRef && skipRef.skip)) requestAnimationFrame(st); else res();
  }; requestAnimationFrame(st) });
  if (skipRef && skipRef.skip) { tr.style.transition = 'transform .25s ease-out'; tr.style.transform = `translateX(${x}px)`; await sleep(280) }
  tr.parentElement.classList.remove('run'); hapN('success');
  await sleep(100);   // 578.mp4: lenta to'xtagach ≈0.1 s da natija oynasi (ajratish/chaqnash yo'q)
}
boxOpen = async function (outs, cost, free) {
  if (BX.busy) return; const bx = BX.cur;
  if (free) { if (!BX.promo) return; BX.promo = null } else { if (cost > S.bal) { go('topup'); return } setBal(-cost) }
  BX.busy = true; const win = rollOut(outs);
  const pb = $id('bxGo'); if (pb) { pb.className = 'btn-proc'; pb.innerHTML = `Processing...<img class="spn" src="assets/ui/spin_arc.png" alt="">`; pb.onclick = null } await sleep(500);   // 093753.mp4: ≈0.5 s
  const items = Array.from({ length: 100 }, () => dShow(outs)); items[92] = win;
  const tr = $id('bxTr'); tr.innerHTML = items.map(reelTile).join(''); tr.style.transition = 'none'; tr.style.transform = 'translateX(0)';
  const skip = { skip: false }, gb = $id('bxGo'); if (gb) { gb.className = 'btn-skip'; gb.innerHTML = `<img class="uic" src="assets/ui/ic_bolt.png" alt="">Skip`; gb.onclick = () => skip.skip = true }
  await sleep(40); hap('medium'); await reelRunLong(tr, 92, skip);
  boxPay(win, (free ? 'Free' : bx.n) + ' Box', cost); BX.busy = false; boxRender(); save();
};
dailyOpen = async function (outs) {
  if (DB.busy || S.daily + 864e5 > Date.now()) return; DB.busy = true; S.daily = Date.now(); save();
  const win = rollOut(outs), items = Array.from({ length: 52 }, () => dShow(outs)); items[44] = win;
  const tr = $id('dbTr'); tr.innerHTML = items.map(reelTile).join(''); tr.style.transition = 'none'; tr.style.transform = 'translateX(0)';
  const skip = { skip: false }, b = $id('dbGo'); b.className = 'btn-y'; b.innerHTML = `${IC.bolt}Skip Animation`; b.onclick = () => skip.skip = true;
  await sleep(40); await reelRun(tr, 44, 1650, skip);   // 578.mp4 23.77–25.4 s
  boxPay(win, 'Daily Box', 0); DB.busy = false; dailyRender();
};

// =====================================================================
//  SOVG'A TANLASH oynasi (yangi)
// =====================================================================
// IMG_0288 (Select Your Gifts) / IMG_0289 (Select Target Gift) bo'yicha 1:1
document.body.insertAdjacentHTML('beforeend', `<div class="modal sheet2 gp2 gp3" id="gp2M"><div class="mbox"><span class="grab"></span><div class="gp2h"><b id="gp2T">Select gifts</b><button class="mx" data-close>✕</button></div>
  <div class="gp3tab" id="gp3Tab"><button data-f="0" class="on">All</button><button data-f="2">×2</button><button data-f="5">×5</button><button data-f="10">×10</button></div>
  <button class="gp3sort" id="gp3Sort"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4"/></svg><span></span></button>
  <label class="gp3q">${typeof refIcon === 'function' ? refIcon('search', 18) : '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>'}<input id="gp2Q" placeholder="Search by name" autocomplete="off"></label>
  <div class="gp3n" id="gp2N"></div>
  <div class="gp2g" id="gp2G"></div>
  <div class="gp2b" id="gp2B"><div class="gp3sum"><small id="gp2C">0 selected</small><b id="gp2V"></b></div><button id="gp2Ok">Confirm</button></div></div></div>`);
const GP = { o: null, sel: [], sort: 'lo', f: 0 };
const GP_SORT = { rec: 'Recommended', lo: 'Price: Low to High', hi: 'Price: High to Low' };
pickGifts = function (o) {
  GP.o = o; GP.sel = [...(o.sel || [])]; GP.sort = o.up ? 'rec' : 'lo'; GP.f = 0;
  $id('gp2T').textContent = o.title || 'Select gifts'; $id('gp2Q').value = '';
  $id('gp2B').style.display = o.multi ? '' : 'none'; $id('gp3Tab').style.display = o.up ? '' : 'none';
  $$('#gp3Tab button').forEach(b => b.classList.toggle('on', b.dataset.f === '0'));
  gpDraw(); openM('gp2M'); setTimeout(() => $id('gp2G').scrollTop = 0, 0);
};
// Upgrade maqsadi: har bir sovg'a (va qimmat modellari) — chance% va ×; "Recommended" ≈ ×2 ga yaqinlari birinchi
function gpDraw() {
  const o = GP.o, q = $id('gp2Q').value.trim().toLowerCase(), cat = o.source === 'cat';
  let l;
  if (cat) {
    l = [];
    GIFTS.forEach(g => { if (!o.filter || o.filter(g)) l.push({ k: g.i, g, v: g.p, ms: null, m: null }); });
    if (o.up) Object.values(window.BOXDATA || {}).forEach(L => L.forEach(r => { if (r[0] === 'bal' || r[0] === 'none' || !r[2] || r[2] === 'Random') return; const g = GBS[r[4]]; if (g && (!o.filter || o.filter({ ...g, p: r[1] })) && !l.some(x => x.g === g && x.v === r[1] && x.m === r[2])) l.push({ k: g.i, g, v: r[1], m: r[2], img: r[3] || '' }) }));
  } else l = S.inv.filter(it => !o.filter || o.filter(it)).map(it => ({ k: it.id, g: GIFTS[it.g], v: it.v, ms: it.ms, m: it.m, it }));
  if (q) l = l.filter(x => (x.g.n + ' ' + (x.m || '')).toLowerCase().includes(q));
  if (o.up && GP.f) l = l.filter(x => { const k = x.v / o.up; return GP.f === 2 ? k < 3.5 : GP.f === 5 ? k >= 3.5 && k < 7.5 : k >= 7.5 });
  const rec = x => Math.abs(Math.log(x.v / ((o.up || 1) * 2)));
  l.sort(GP.sort === 'rec' ? (a, b) => rec(a) - rec(b) : GP.sort === 'hi' ? (a, b) => b.v - a.v : (a, b) => a.v - b.v);
  $('#gp3Sort span').textContent = 'Sort by: ' + GP_SORT[GP.sort];
  $id('gp2N').textContent = `${l.length} gifts available`;
  const tag = m => !m || m === 'Random' ? `<small class="rnd">Random</small>` : /^(Black|Onyx Black)$/.test(m) ? `<small class="bk"><i></i>${esc(m)}</small>` : `<small class="rnd">${esc(m)}</small>`;
  $id('gp2G').innerHTML = l.length ? l.slice(0, 300).map(x => { const ch = o.up ? clamp(o.up / x.v * RTP('upgrade') * 100, .5, 90) : 0;
    return `<button class="gc2 gc3 ${GP.sel.includes(x.k) ? 'on' : ''}" data-k="${x.k}" data-v="${x.v}" data-m="${esc(x.m || '')}" data-img="${x.img || ''}"><i class="ck"></i><span class="im">${x.img ? `<span class="gi-wrap"><img class="gim" src="assets/box/i/${x.img}.webp" alt=""></span>` : x.it ? GII(x.it) : GI(x.g)}<em>${fmt(x.v)}${GEM}</em>${o.up ? `<span class="pc">${ch.toFixed(1)}% ×${(x.v / o.up).toFixed(1)}</span>` : ''}</span><b>${esc(x.g.n)}</b>${tag(x.m)}</button>` }).join('')
    : `<div class="gp2e">${cat ? 'No gifts match' : `Your backpack is empty<br><a data-go2="home">Open boxes</a> or <a data-go2="topup">deposit gifts</a>`}</div>`;
  const tv = sumV(GP.sel.map(id => invGet(id) ? invGet(id).v : 0));
  $id('gp2C').textContent = `${GP.sel.length} selected`; $id('gp2V').innerHTML = `${GEM}${fmt(tv)}`;
  $id('gp2Ok').className = GP.sel.length ? '' : 'dim'; $id('gp2Ok').textContent = GP.sel.length ? `Confirm (${GP.sel.length}) · ${fmt(tv)}` : 'Confirm';
}
$id('gp2Q').oninput = gpDraw;
$id('gp3Sort').onclick = () => { const k = GP.o.up ? ['rec', 'lo', 'hi'] : ['lo', 'hi']; GP.sort = k[(k.indexOf(GP.sort) + 1) % k.length]; hap(); gpDraw() };
$id('gp3Tab').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; GP.f = +b.dataset.f; $$('#gp3Tab button').forEach(x => x.classList.toggle('on', x === b)); hap(); gpDraw() };
$id('gp2G').onclick = e => {
  const a = e.target.closest('[data-go2]'); if (a) { closeM('gp2M'); go(a.dataset.go2); return }
  const c = e.target.closest('.gc2'); if (!c) return; const o = GP.o; hap();
  if (o.source === 'cat') { closeM('gp2M'); o.done(+c.dataset.k, +c.dataset.v, c.dataset.m, c.dataset.img); return }
  const id = c.dataset.k;
  if (!o.multi) { closeM('gp2M'); o.done(id); return }
  if (GP.sel.includes(id)) GP.sel = GP.sel.filter(x => x !== id); else { if (o.max && GP.sel.length >= o.max) { toast(`Maximum ${o.max}`); return } GP.sel.push(id) }
  gpDraw();
};
$id('gp2Ok').onclick = () => { if (!GP.sel.length) return; closeM('gp2M'); GP.o.done(GP.sel) };


// =====================================================================
//  v11 ROCKET — video bo'yicha: markazda sovg'a-raketa, chapda iz, sanoq halqasi
// =====================================================================

const trailCol = m => m < 2 ? '#22c55e' : m < 5 ? '#3b82f6' : m < 10 ? '#a855f7' : '#facc15';
const bigCol = m => m < 1.2 ? '#ef4444' : m < 2 ? '#22c55e' : m < 5 ? '#3b82f6' : m < 10 ? '#a855f7' : '#facc15';   // tarix chiplari bilan bir xil
const cntCol = n => n >= 4 ? '#3b82f6' : n === 3 ? '#facc15' : n === 2 ? '#f97316' : '#ef4444';
rkDraw = function (now) {
  if (!RKV.W) rkResize();
  const W = RKV.W, H = RKV.H, dpr = RKV.dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
  const img = $id('rkImg'), big = $id('rkBig'), cnt = $id('rkCount'), cyc = H * .44;
  stage.classList.toggle('v11', true);
  if (RK.phase === 'wait') {
    img.classList.remove('on'); big.classList.remove('on', 'fly'); cnt.classList.add('on'); $id('rkBoom').classList.remove('on');
    const left = Math.max(0, (RK.waitEnd - now) / 1000), n = Math.max(1, Math.ceil(left)), c = cntCol(n);
    $id('rkCnt').textContent = n;
    const arc = $id('rkArc'); arc.style.strokeDashoffset = 276.5 * (1 - (left - Math.floor(left) || 1)); arc.style.stroke = c;
    cnt.style.setProperty('--cc', c); cnt.style.top = cyc + 'px';
    return;
  }
  cnt.classList.remove('on');
  const crashed = RK.phase === 'crash';
  const t = crashed ? (RK.crashAt - RK.t0) / 1000 : (now - RK.t0) / 1000;
  const m = crashed ? RK.crash : RK.m, col = crashed ? '#ef4444' : trailCol(m);
  // iz: chap chetdan chiqib keladi
  const sz0 = Math.min(150, W * .38), rx = W / 2 - sz0 * .42; // iz raketa tomon uzluksiz cho'ziladi (asimptotik)
  const hx = 18 + (rx - 18) * (1 - Math.exp(-t / 7)), y0 = H * .78, hy = y0 - H * .16 * (1 - Math.exp(-t / 5)) + Math.sin(now / 420) * 2;   // iz yuqoriga egiladi
  const gr = cx.createLinearGradient(0, hy, hx, hy); gr.addColorStop(0, col + '00'); gr.addColorStop(1, col);
  cx.lineCap = 'round'; if (S.gfx !== 'low') { cx.shadowColor = col; cx.shadowBlur = 14 }
  cx.strokeStyle = gr; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(-6, y0 + 4); cx.quadraticCurveTo(hx * .62, y0 + 2, hx, hy); cx.stroke();
  cx.fillStyle = crashed ? '#ef4444' : '#fff'; cx.shadowColor = col; cx.shadowBlur = 16; cx.beginPath(); cx.arc(hx, hy, 6.5, 0, 7); cx.fill(); cx.shadowBlur = 0;
  if (!crashed) {
    const sz = Math.min(150, W * .38), bob = Math.sin(now / 230) * 5, sw = Math.sin(now / 610) * 6, rot = -6 + Math.sin(now / 500) * 3;
    img.style.width = img.style.height = sz + 'px';
    img.style.transform = `translate(${W / 2 - sz / 2 + sw}px,${cyc - sz / 2 + bob}px) rotate(${rot}deg)`;
    img.classList.add('on'); big.classList.remove('on', 'fly');
    if (S.gfx === 'high' && Math.random() < .35) rkSpark(W / 2 - sz * .35 + sw, cyc + sz * .2 + bob);
  } else {
    img.classList.remove('on');
    const bm = $id('rkBoom'); bm.style.left = W / 2 + 'px'; bm.style.top = cyc + 'px';
    if (!bm.classList.contains('on') && now - RK.crashAt < 120) { void bm.offsetWidth; bm.classList.add('on') }
    big.textContent = RK.crash.toFixed(2) + 'x'; big.style.color = bigCol(RK.crash); big.style.setProperty('--bc', bigCol(RK.crash)); big.style.top = (cyc - 36) + 'px';
    if (now - RK.crashAt > 380) big.classList.add('on');
  }
};
const _rkR11 = rkRender;
rkRender = function (f) {
  _rkR11(f);
  const b = $id('rkBtn'); if (!window.ERK_ON && b && RK.my && RK.my.out && RK.phase === 'fly') { b.className = 'bigbtn ok'; const nf = RK.my.nf || (typeof LV !== 'undefined' && LV.paidRk === RK.round ? LV.rkNf : null); b.innerHTML = nf ? `✓ Won ${esc(nf.g.n)} · ${g$(nf.p)}` : `✓ Cashed out ${g$(RK.my.amt * RK.my.out)}` }
  if (b && /^Place bet \(next round\)$/.test(b.textContent.trim())) b.textContent = 'Place bet';
  if (!window.ERK_ON && b && RK.next && RK.phase !== 'wait') { b.className = 'bigbtn wait'; b.innerHTML = `Next round · ${g$(RK.next.amt)} <small style="opacity:.7;font-weight:600">tap to cancel</small>` }
  const h = $id('rkHist'); if (h && !h._v11) { h._v11 = 1 }
  $$('#rkHist span').forEach(e => { const v = parseFloat(e.textContent); if (!isNaN(v) && !e.classList.contains('bet')) { e.className = (e.classList.contains('now') ? 'now ' : '') + (v < 1.2 ? 'c-red' : v < 2 ? 'c-grn' : v < 5 ? 'c-blu' : v < 10 ? 'c-pur' : 'c-gld') } });
};

// =====================================================================
//  PvP WINNER sheet — video: "Winner · Game #…" + Rewards kartalari
// =====================================================================
document.body.insertAdjacentHTML('beforeend', `<div class="modal sheet2" id="pvWM"><div class="mbox"><div class="mhead"><div><b>Winner</b><small id="pvWG"></small></div><button class="mx" data-close>✕</button></div><div class="mbody" id="pvWB"></div></div></div>`);
// Live o'yin g'alabasi — videodagi "Winner" oynasi: nima yutilgani (TON + sovg'alar) kartalar bilan
function winSheet(from, ton, items, game) {
  const tot = r2((ton || 0) + sumV(items.map(it => it.v)));
  $id('pvWG').textContent = `${from || 'Game'}${game ? ' · Game #' + game : ''}`;
  const cards = (ton > 0 ? [`<div class="pwr gram" style="--d:0"><em>${fmt(ton)}${GEM}</em><div class="ic">${GEM.replace('class="gem"', 'class="gem" style="width:46px;height:46px"')}</div><span class="lb">${CUR} Prize</span><b>${CUR}</b></div>`] : [])
    .concat(items.map((it, i) => `<div class="pwr" style="--rc:${TIER_C[tierOf(it.v)]};--d:${i + 1}"><em>${fmt(it.v)}${GEM}</em><div class="ic">${GII(it)}</div><span class="lb">${it.m ? esc(it.m) : 'Random'}</span><b>${esc(GIFTS[it.g].n)}</b></div>`));
  $id('pvWB').innerHTML = `<div class="pwin me wnew">${avP(pubName(), pubPhoto())}<div class="n"><b>${esc(pubName())}</b><small>You won! 🏆</small></div><div class="r"><b>${GEM}${fmt(tot)}</b><small>${items.length ? (ton > 0 ? 'Backpack + balance' : '→ Backpack') : 'added to balance'}</small></div></div>
    <div class="pwl">Rewards</div><div class="pwg">${cards.join('')}</div>`;
  openM('pvWM'); hapN('success');
  const box = $id('pvWM').querySelector('.mbox'); box.classList.remove('wfx'); void box.offsetWidth; box.classList.add('wfx');
  setTimeout(() => burst($id('pvWB').querySelector('.pwin'), ['#fde047', '#a78bfa', '#34d399', '#38bdf8', '#f472b6'], 40), 250);
}
function pvWinner(w, pl, game) {
  if (!w) return;
  const tot = pl.reduce((s, p) => s + (+p.amt || 0), 0) || 1, ton = pl.reduce((s, p) => s + (+p.ton || 0), 0);
  const items = pl.flatMap(p => (p.gifts || []).filter(it => it && typeof it.g === 'number' && GIFTS[it.g]));
  $id('pvWG').textContent = 'Game #' + (game || PV.game || '');
  const cards = (ton > 0 ? [`<div class="pwr gram"><em>${fmt(ton)}${GEM}</em><div class="ic">${GEM.replace('class="gem"', 'class="gem" style="width:46px;height:46px"')}</div><span class="lb">${CUR} Prize</span><b>${CUR}</b></div>`] : [])
    .concat(items.map(it => `<div class="pwr" style="--rc:${TIER_C[tierOf(it.v)]}"><em>${fmt(it.v)}${GEM}</em><div class="ic">${GII(it)}</div><span class="lb">${it.m ? esc(it.m) : 'Random'}</span><b>${esc(GIFTS[it.g].n)}</b></div>`));
  $id('pvWB').innerHTML = `<div class="pwin ${w.me ? 'me' : ''}">${avP(w.name, w.photo)}<div class="n"><b>${esc(w.name)}</b><small>${w.me ? 'You won! 🏆' : 'Winner'}</small></div><div class="r"><b>${GEM}${fmt(tot)}</b><small>${(w.amt / tot * 100).toFixed(1)}% chance</small></div></div>
    <div class="pwl">Rewards</div><div class="pwg">${cards.join('') || `<div class="empty">—</div>`}</div>`;
  openM('pvWM');
}
const _pvSpin11 = pvSpin;
pvSpin = function (forced) {
  const pl = PV.pl.map(p => Object.assign({}, p)), game = PV.game;
  _pvSpin11(forced);
  const w = PV.winner;
  if (pl.some(p => p.me)) setTimeout(() => { if (cur === 'pvp' && PV.game === game) { const o = $id('resOv'); if (o && w && w.me) o.classList.remove('on'); pvWinSheet() } }, PV_SHEET_MS);
};
['gp2M', 'trM', 'infoM', 'pfM'].forEach(id => { const m = $id(id); if (m) m.classList.add('sheet2') });

// =====================================================================
//  HQ NFT: modellarning webp rasmi 128px — kattada xira. Vektor .tgs (Lottie) bilan almashtiramiz.
// =====================================================================
const HQ = { cache: {}, live: 0, MAX_LIVE: 4, list: [] };
// Kuchsiz telefon: foydalanuvchi grafikani o'zi tanlamagan bo'lsa — avtomatik "Low"
if (!S.gfxSet && ((navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3)) S.gfx = 'low';
// Animatsiyalar faqat "High" rejimda va faqat ekranda ko'rinib turganda o'ynaydi; boshqa paytda to'xtatiladi (CPU tejash)
function hqVis(el) { return el.isConnected && el.offsetParent !== null && !document.hidden }
function hqTick() {
  HQ.list = HQ.list.filter(o => { if (!o.box.isConnected) { try { o.an.destroy() } catch (e) {} return false } return true });
  let live = 0;
  HQ.list.forEach(o => { const want = S.gfx === 'high' && live < HQ.MAX_LIVE && hqVis(o.box); if (want) { live++; if (o.an.isPaused) o.an.play() } else if (!o.an.isPaused) o.an.pause() });
}
function hqGfx() { hqTick() }
window.RIKI_HQS = HQ; window.RIKI_GFX = g => { S.gfx = g; hqTick() };
setInterval(hqTick, 1000); document.addEventListener('visibilitychange', hqTick);
async function tgsData(path) {
  // Training mode uses the local Lottie library; remote .tgs is never fetched.
  if (LOCAL_POINTS_PREVIEW) throw new Error('local mode: remote .tgs disabled');
  if (HQ.cache[path]) return HQ.cache[path];
  HQ.cache[path] = (async () => {
    if (!window.DecompressionStream || !window.lottie) throw new Error('no-hq');
    for (const base of [ASSET, RAWB]) {
      try {
        const r = await fetch(base + path); if (!r.ok) continue;
        const txt = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).text();
        return JSON.parse(txt);
      } catch (e) {}
    }
    throw new Error('tgs not found');
  })();
  HQ.cache[path].catch(() => {});
  return HQ.cache[path];
}
async function hqImg(img) {
  if (img.dataset.hq) return; img.dataset.hq = 1;
  const m = (img.getAttribute('src') || '').match(/models\/([^/]+)\/([^/?]+)\.webp/); if (!m) return;
  const wrap = img.parentElement; if (!wrap || !wrap.isConnected) return;
  try {
    const data = await tgsData(`models/${m[1]}/${m[2]}.tgs`);
    if (!wrap.isConnected || !img.isConnected) return;
    const box = document.createElement('span'); box.className = 'lt'; wrap.appendChild(box);
    const an = lottie.loadAnimation({ container: box, renderer: 'svg', loop: true, autoplay: false, animationData: JSON.parse(JSON.stringify(data)), rendererSettings: { preserveAspectRatio: 'xMidYMid meet', progressiveLoad: true } });
    an.addEventListener('DOMLoaded', () => { img.style.opacity = '0'; wrap.classList.remove('ld'); an.goToAndStop(0, true); HQ.list.push({ an, box }); hqTick() });
  } catch (e) { /* webp qoladi */ }
}
let hqT = 0;
function hqScan() {
  clearTimeout(hqT);
  hqT = setTimeout(() => {
    if (S.gfx === 'low' || document.hidden) return;
    const roots = [document.querySelector('.screen.on'), ...document.querySelectorAll('.modal.on')].filter(Boolean);
    roots.forEach(rt => rt.querySelectorAll('img.gim:not([data-hq])').forEach(img => { if (!/\/models\//.test(img.getAttribute('src') || '') || img.offsetParent === null) return; const w = img.getBoundingClientRect().width; if (w >= (S.gfx === 'high' ? 56 : 120)) hqImg(img) }));
  }, 400);
}
new MutationObserver(hqScan).observe(document.body, { childList: true, subtree: true });
window.RIKI_HQ = hqImg; { const im = $('#rkImg img'); if (im) hqImg(im) }
hqScan();

// Play Hub yutuqlari: TON o'rniga summaga mos NFT (eng qimmat ≤ yutuq); qoldiq balansga. NFT'dan arzon yutuq — balansga.
function payWin(w, game, quiet) {
  w = r2(w); if (w <= 0) return null;
  const nf = giftFor(w);
  if (!nf) { setBal(w); if (!quiet) toastG(`+${fmt(w)} ${CUR}`); return null }
  const it = addItem(nf.g, nf.p, null, nf.m, nf.ms);
  const rest = r2(w - nf.p); if (rest > 0) setBal(rest);
  toastG(`🎁 ${nf.g.n}${nf.m ? ' · ' + nf.m : ''} (${fmt(nf.p)}) → Backpack${rest > 0 ? ' · +' + fmt(rest) : ''}`);
  return it;
}
window.payWin = payWin;

// ---- Onlayn o'yinlar tarixi: har raundda kim qancha tikkan, kim nima yutgan
document.body.insertAdjacentHTML('beforeend', `<div class="modal sheet2" id="rdM"><div class="mbox"><div class="mhead"><div><b id="rdT"></b><small id="rdS"></small></div><button class="mx" data-close>✕</button></div><div class="mbody" id="rdB"></div></div></div>`);
const giftIt = x => { const g = GBS[x.sh] || GBN[x.n]; return g ? { g: g.i, v: +x.p || g.p, m: x.m || null, ms: x.ms || null } : null };
// PvP History — 11:14 yozuvi 3:20–3:28: All | Mine (sariq tab), qator: avatar, nom #o'yin, "👥 N · 💎 pool · X% chance", qalqon tugmasi;
// Mine: o'ng tomonda yutuq (yashil) / yo'qotish (qizil), sovg'alar soni
function pvHistory(f) {
  f = f || 'all'; const all = S.pvHist || [], l = all.filter(h => f === 'all' || h.me);
  $id('pfT').textContent = 'History';
  $id('pfB').innerHTML = `<div class="seg2 ph2s" id="pvhSeg"><button data-f="all" class="${f === 'all' ? 'on' : ''}">All</button><button data-f="mine" class="${f === 'mine' ? 'on' : ''}">Mine</button></div><div class="pvt-history-list">` +
    (l.length ? l.map(h => { const i = all.indexOf(h), ng = (h.pl || []).reduce((a, p) => a + ((p.gifts || []).length), 0);
      const r = f !== 'none' ? `${ng ? `<span class="ng"><img src="assets/ui/ic_gift_tog.png" alt="">${ng}</span>` : ''}${f === 'mine' ? `<b class="mv ${h.won ? 'p' : 'm'}">${fmt(h.won ? h.tot : h.my)}</b>` : ''}` : '';
      return `<div class="ph2r" data-i="${i}">${avP(h.n, h.photo)}<div class="n"><b>${esc(h.n || '')}${(h.pl || []).some(p => p.bot && p.name === h.n) ? ' <span class="bt">BOT</span>' : ''} <em>#${h.id}</em></b><small><img class="pi" src="assets/ui/ic_players.png" alt="">${(h.pl || []).length} · ${fmt(h.tot)}${GEM} · ${(+h.ch).toFixed(1)}% chance</small></div>${r}<i class="sh"><img src="assets/ui/ic_shield_h.png" alt=""></i></div>` }).join('') : '<div class="empty">No games yet</div>') + '</div>';
  $id('pvhSeg').onclick = e => { const b = e.target.closest('[data-f]'); if (b) pvHistory(b.dataset.f) };
  $$('#pfB .ph2r').forEach(r => r.onclick = () => { const h = all[+r.dataset.i]; window.pvGameSheet ? pvGameSheet(h, 'Game details') : roundSheet('pvp', h) });
  openM('pfM');
}
window.pvHistory = pvHistory;
function liveHist(game) {
  const l = (game === 'pvp' ? S.pvHist : S.rlHist) || [];
  $id('pfT').textContent = game === 'pvp' ? 'PvP history' : 'Roulette history';
  $id('pfB').innerHTML = l.length ? l.map((h, i) => `<div class="lhr ${h.won ? 'won' : ''}" data-i="${i}">${avP(h.n, h.photo)}<div class="n"><b>${esc(h.n)} <em>won</em></b><small>${game === 'pvp' ? 'Game' : 'Roll'} #${h.id} · ${(h.pl || []).length} players · ${h.ch}%${h.me ? ' · you played' : ''}</small></div><div class="r"><b>${GEM}${fmt(h.tot)}</b><span class="gs">${(h.pl || []).flatMap(p => p.gifts || []).slice(0, 3).map(x => { const it = giftIt(x); return it ? GII(it) : '' }).join('')}</span></div><i class="ch">›</i></div>`).join('') : '<div class="empty">No games yet</div>';
  $$('#pfB .lhr').forEach(r => r.onclick = () => roundSheet(game, l[+r.dataset.i]));
  openM('pfM');
}
function roundSheet(game, h) {
  if (!h) return;
  const pl = [...(h.pl || [])].sort((a, b) => (b.uid === h.wuid) - (a.uid === h.wuid) || b.amt - a.amt), tot = h.tot || 1;
  $id('rdT').textContent = 'Winner'; $id('rdS').textContent = `${game === 'pvp' ? 'Game' : 'Roll'} #${h.id}`;
  const w = pl.find(p => p.uid === h.wuid) || { name: h.n, photo: h.photo, amt: 0 };
  const items = pl.flatMap(p => (p.gifts || []).map(giftIt).filter(Boolean));
  const cards = (h.ton > 0 ? [`<div class="pwr gram"><em>${fmt(h.ton)}${GEM}</em><div class="ic">${GEM.replace('class="gem"', 'class="gem" style="width:46px;height:46px"')}</div><span class="lb">${CUR} Prize</span><b>${CUR}</b></div>`] : [])
    .concat(items.map(it => `<div class="pwr" style="--rc:${TIER_C[tierOf(it.v)]}"><em>${fmt(it.v)}${GEM}</em><div class="ic">${GII(it)}</div><span class="lb">${it.m ? esc(it.m) : 'Random'}</span><b>${esc(GIFTS[it.g].n)}</b></div>`));
  const rows = pl.map(p => { const win = p.uid === h.wuid; return `<div class="rdr ${win ? 'w' : ''} ${isMe(p.uid) ? 'me' : ''}">${avP(p.name, p.photo)}<div class="n"><b>${esc(p.name)}${p.bot ? ' <span class="bt">BOT</span>' : ''}${isMe(p.uid) ? ' <span class="bt you">YOU</span>' : ''}</b><small>${(p.amt / tot * 100).toFixed(1)}% chance</small></div><span class="gs">${(p.gifts || []).slice(0, 3).map(x => { const it = giftIt(x); return it ? GII(it) : '' }).join('')}</span><span class="bt2">${GEM}${fmt(p.amt)}</span><span class="rs ${win ? 'g' : 'r'}">${win ? '+' + fmt(tot - p.amt) : '−' + fmt(p.amt)}</span></div>` }).join('');
  $id('rdB').innerHTML = `<div class="pwin ${isMe(w.uid) ? 'me' : ''}">${avP(w.name, w.photo)}<div class="n"><b>${esc(w.name)}</b><small>Winner 🏆</small></div><div class="r"><b>${GEM}${fmt(tot)}</b><small>${h.ch}% chance</small></div></div>
    <div class="pwl">Rewards</div><div class="pwg">${cards.join('') || '<div class="empty">—</div>'}</div>
    <div class="pwl">Players <small style="color:#8b8b95;font-weight:600">${pl.length}</small></div>${rows || '<div class="empty">No player data</div>'}`;
  openM('rdM');
}

// =====================================================================
//  Rocket: raketa o'rniga NFT uchadi — tikilgan summa × koeffitsiyentga mos NFT, tez almashadi
// =====================================================================
stage.insertAdjacentHTML('beforeend', `<div id="rkTag"><b id="rtName"></b><span><i id="rtBet"></i><em id="rtVal"></em></span></div>`);
const RW = { key: '', t: 0 }, RW_PRE = new Set();
const RK_PEPE = () => (window.RK_PEPE_MIN != null ? window.RK_PEPE_MIN : 10000) || Infinity;   // shu summadan (TON) tiksa — faqat o'sha o'yinchiga Pepe uchadi (serverdagi RK_PEPE_MIN bilan bir xil)
function rwSrc() { return RK.my && !RK.my.out ? { b: RK.my, me: true } : null }   // faqat o'zining tikishi — boshqalarga raketa ko'rinadi
const _rkD12 = rkDraw;
rkDraw = function (now) {
  _rkD12(now);
  const img = $id('rkImg'), tag = $id('rkTag');
  const src = RK.phase === 'fly' ? rwSrc() : null;
  if (!src) {
    tag.classList.remove('on');
    if (RW.key) { RW.key = ''; img.classList.remove('nft'); if (RKV.rkGift) img.innerHTML = GIM(RKV.rkGift, RKV.rkModel).replace(/loading="lazy"/g, '') }
    return;
  }
  const val = src.b.amt * RK.m;
  if (src.b.amt >= RK_PEPE()) {   // katta tikish — bitta katta yashil Pepe
    const pepe = GBS.plush_pepe || byName('Plush Pepe');
    if (RW.key !== 'pepe') { RW.key = 'pepe'; img.innerHTML = GI(pepe).replace(/loading="lazy"/g, ''); img.classList.add('nft'); img.style.setProperty('--rwc', '#4ade80'); $id('rtName').textContent = 'Plush Pepe' }
  } else {                      // yutuq qiymatiga mos NFT — qiymat oshgani sari tez almashadi
    const nf = giftFor(val);
    if (!nf) { tag.classList.remove('on'); if (RW.key) { RW.key = ''; img.classList.remove('nft'); if (RKV.rkGift) img.innerHTML = GIM(RKV.rkGift, RKV.rkModel).replace(/loading="lazy"/g, '') } return }
    const key = nf.g.i + ':' + (nf.m || '');
    if (key !== RW.key && now - RW.t > 140) {
      RW.key = key; RW.t = now;
      img.innerHTML = GIM(nf.g, nf.ms).replace(/loading="lazy"/g, ''); img.classList.add('nft');
      img.style.setProperty('--rwc', TIER_C[tierOf(nf.p)]);
      img.classList.remove('pop'); void img.offsetWidth; img.classList.add('pop');
      $id('rtName').textContent = nf.g.n + (nf.m ? ' · ' + nf.m : '');
      const k = NFTS.indexOf(nf);
      for (let j = k + 1; j < Math.min(NFTS.length, k + 6); j++) { const u = (GIM(NFTS[j].g, NFTS[j].ms).match(/src="([^"]+)"/) || [])[1]; if (u && !RW_PRE.has(u)) { RW_PRE.add(u); const x = new Image(); x.src = u } }
    }
  }
  // raketa emas — NFT tekis uchadi (aylanmaydi)
  const sz = parseFloat(img.style.width) || 100, H = RKV.H, W = RKV.W, cyc = H * .44, bob = Math.sin(now / 230) * 5, sw = Math.sin(now / 610) * 6;
  img.style.transform = `translate(${W / 2 - sz / 2 + sw}px,${cyc - sz / 2 + bob - 10}px) scale(${1 + Math.sin(now / 300) * .03})`;
  $id('rtBet').innerHTML = (src.me ? 'Your bet ' : esc(src.b.name) + ' ') + g$(src.b.amt) + ` <b class="rtm">×${RK.m.toFixed(2)}</b> =`;
  $id('rtVal').innerHTML = g$(val);
  tag.style.top = (cyc + sz / 2 - 6) + 'px'; tag.classList.add('on');
};

// =====================================================================
//  SERVER HAMYONI — balans va sovg'alar serverda saqlanadi, telefon faqat ko'rsatadi.
//  Har o'zgarish /api/wallet/op orqali serverga boradi (takror so'rovdan himoyalangan id bilan);
//  server tekshiradi va haqiqiy balansni qaytaradi. Live o'yinlar, depozit, bonus, transfer — to'liq serverda.
// =====================================================================
const LIVE_SCR = { rocket: 1, pvp: 1, tvt: 1, pvphub: 1, race: 1 };   // live o'yinlar: pul serverda (/api/live/bet) yechiladi — /api/wallet/op ga yuborilmaydi
const GAME_OF = { mines: 'mines', dice: 'dice', plinko: 'plinko', spins: 'spins', upgrade: 'upgrade', crafts: 'crafts', boxp: 'cases', cases: 'cases', market: 'market', backpack: 'backpack' };
const WQ = { q: [], pend: [], busy: false, ctx: null, hold: 0, n: 0, t: 0 };
const wOn = () => !!(NET.on && API);
function wCtx() { if (WQ.ctx) return WQ.ctx; if (LIVE_SCR[cur]) return { skip: true }; if (cur === 'daily') return { game: 'daily', why: 'daily' }; return { game: GAME_OF[cur] || cur } }
function wWith(ctx, fn) { const p = WQ.ctx; WQ.ctx = ctx; try { return fn() } finally { WQ.ctx = p } }
const wSkip = fn => wWith({ skip: true }, fn);
const itemOut = it => { const g = GIFTS[it.g] || {}; return { id: it.id, g: it.g, sh: it.sh || g.sh, nm: g.n, v: it.v, n: it.n, m: it.m || null, ms: it.ms || null } };
const srvItem = x => { const g = (x.g != null && GIFTS[x.g]) ? GIFTS[x.g] : (GBS[x.sh] || (x.nm && byName(x.nm))); return g ? { id: x.id, g: g.i, sh: g.sh, v: +x.v, n: x.n || 1 + (parseInt(x.id, 36) % 900 || 0), m: x.m || null, ms: x.ms || null } : null };
function wPush(kind, data) {
  if (!wOn()) return; const c = wCtx(); if (c.skip) return;
  WQ.q.push({ kind, data, game: c.game || '', why: c.why || '' });
  if (!WQ.t) WQ.t = setTimeout(wFlush, 0);
}
// bir xil "shakl"dagi amallar bitta so'rovga birlashadi: tikish(−balans, −sovg'a) / yutuq(+balans, +sovg'a) / sotish / sotib olish
const SHAPES = [['out', 'del'], ['in', 'add'], ['del', 'in'], ['out', 'add']];
function wFlush() {
  WQ.t = 0; let op = null;
  for (const e of WQ.q.splice(0)) {
    const k = e.kind === 'bal' ? (e.data < 0 ? 'out' : 'in') : e.kind;
    if (op && op.game === e.game && op.why === e.why) {
      const ks = [...new Set([...op.kinds, k])];
      if (SHAPES.some(sh => ks.every(x => sh.includes(x)))) { op.kinds = ks; wMerge(op, e); continue }
    }
    op = { game: e.game, why: e.why, kinds: [k], delta: 0, add: [], del: [], tries: 0 }; WQ.pend.push(op); wMerge(op, e);
  }
  wSend();
}
function wMerge(op, e) { if (e.kind === 'bal') op.delta = Math.round((op.delta + e.data) * 1e6) / 1e6; else if (e.kind === 'add') op.add.push(itemOut(e.data)); else op.del.push(...e.data) }
async function wSend() {
  if (WQ.busy) return; WQ.busy = true; let last = null, bad = false;
  while (WQ.pend.length) {
    const o = WQ.pend[0];
    o.id = o.id || `${TGU.id || 0}-${Date.now().toString(36)}-${++WQ.n}`;
    try { const r = await api('/api/wallet/op', { method: 'POST', body: { id: o.id, game: o.game, why: o.why, delta: o.delta, add: o.add, del: o.del } }); WQ.pend.shift(); last = r.bal }
    catch (e) {
      if (/Failed to fetch|NetworkError|HTTP 5|offline|Load failed/i.test(e.message) && ++o.tries < 6) { await sleep(1500 * o.tries); continue } // tarmoq — o'sha id bilan qayta (ikki marta yozilmaydi)
      WQ.pend.shift(); bad = true; toast('⚠️ ' + esc(e.message));
    }
  }
  WQ.busy = false;
  if (bad) await wPull(true); else if (last != null) wApplyBal(last);
}
const wIdle = () => !WQ.q.length && !WQ.pend.length && !WQ.busy && !WQ.t;
function wApplyBal(b) {
  if (b == null || !wIdle() || Date.now() < WQ.hold) return;
  if (Math.abs(S.bal - b) > 1e-9) { S.bal = b; renderBal(); save() }
}
function wApplyInv(list) {
  if (!wIdle() || !Array.isArray(list)) return;
  const inv = list.map(srvItem).filter(Boolean);
  const sig = l => l.map(x => x.id).sort().join(',');
  if (sig(inv) !== sig(S.inv)) { S.inv = inv; save(); if (cur === 'backpack' && typeof bpRender === 'function') bpRender() }
}
function wApply(w) { if (!w) return; NET.wallet = Object.assign(NET.wallet || {}, w); wApplyBal(w.bal); if (w.inv) wApplyInv(w.inv); if (w.tix != null && S.tix !== w.tix) { S.tix = w.tix; save(); if (cur === 'earn' && E5.tab === 'earn' && !ET.busy) earnRender() } }
async function wPull(force) {
  if (!wOn()) return; if (!force && !wIdle()) return;
  try { const d = await api('/api/wallet'); WQ.hold = 0; wApply(d); NET.walletTx = d.tx || [] } catch (e) {}
}
async function wInit(d) {   // ping'dan keyin: eski (telefondagi) sovg'alarni bir marta ko'chirish, keyin server holatini olish
  if (d.legacyInv && S.inv.length) { try { const r = await api('/api/wallet/legacy', { method: 'POST', body: { inv: S.inv.map(itemOut) } }); wApply(r); return } catch (e) {} }
  wApply(d.wallet);
}
// --- asosiy funksiyalarni serverga ulash
const _setBalW = setBal; setBal = function (d) { _setBalW(d); if (d) wPush('bal', +d) };
const _addItemW = addItem; addItem = function (...a) { const it = _addItemW(...a); wPush('add', it); return it };
const _invDelW = invDel; invDel = function (ids) { const own = ids.filter(id => S.inv.some(x => x.id === id)); _invDelW(ids); if (own.length) wPush('del', own) };
// server o'zi yozgan pul (live, depozit, bonus, transfer) — telefon faqat ko'rsatadi, so'ng serverdan oladi
const _pullRewardsW = pullRewards;
pullRewards = async function () { await _pullRewardsW(); WQ.hold = 0; setTimeout(() => wPull(true), 300) };
setInterval(() => { if (wOn() && document.visibilityState === 'visible') wPull() }, 15000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') wPull(true) });

// =====================================================================
//  SERVER O'YINLARI — natija, yutuq va tekshiruv FAQAT serverda.
//  Telefon "tikaman" deydi, server natijani qaytaradi; ilova faqat animatsiya qiladi.
//  (Server ulanmagan demo rejimida eski lokal o'yin ishlaydi.)
// =====================================================================
async function gPlay(path, body) {
  try { return await api('/api/game/' + path, { method: 'POST', body: body || {} }) }
  catch (e) { toast('⚠️ ' + esc(e.message)); wPull(true); return null }
}
// tikish qabul qilingach: ishlatilgan sovg'alar olib tashlanadi, balans = server balansi (yutuqsiz)
function gStake(r) {
  if (r.used && r.used.length) S.inv = S.inv.filter(x => !r.used.includes(x.id));
  if (r.bal0 != null) { S.bal = r.bal0; renderBal() } save();
}
// animatsiya tugagach: yutuq (sovg'a + qoldiq) va yakuniy server balansi
function gFinish(r, game, quiet) {
  const its = (r.items || []).map(srvItem).filter(Boolean); its.forEach(it => S.inv.unshift(it));
  if (r.bal != null) { S.bal = r.bal; renderBal() } save();
  if (!quiet && its.length) { const it = its[0]; toastG(`🎁 ${esc(itName(it))} (${fmt(it.v)}) → Backpack${r.cash > 0 ? ' · +' + fmt(r.cash) : ''}`) }
  else if (!quiet && r.cash > 0) toastG(`+${fmt(r.cash)} ${CUR}`);
  if (cur === 'backpack') bpRender();
  return its;
}
window.RIKI_GF = (r, game, quiet) => gFinish(r, game, quiet);
// barcha o'yinlar uchun yagona yutuq oynasi (konfetti + mukofot kartalari)
function winFx(game, cash, items) { if ((cash || 0) <= 0 && !(items || []).length) return; setTimeout(() => winSheet(game, cash || 0, items || [], 0), 150) }
window.RIKI_WIN = winFx;
// tikish parametrlari (pul yechilmaydi — buni server qiladi)
function bbStake(key, min) {
  min = min || .1; const b = BB[key], v = bbVal(key);
  if (b.mode === 'gift') { if (!b.items.length) { toast('Select gifts'); return null } return { amount: 0, items: [...b.items], v } }
  if (v < min) { toast(`Minimum bet ${GEM}${fmt(min)}`); return null }
  if (v > S.bal) { toast('Insufficient balance'); go('topup'); return null }
  return { amount: v, items: [], v };
}
function bbClear(key) { const b = BB[key]; if (b && b.mode === 'gift') { b.items = []; bbDraw(key) } }

// ---------------------------------------------------------------- MINES (holat serverda; boshqa telefondan davom ettirish mumkin)
const _m2Start = m2Start, _m2Pick = m2Pick, _m2Cash = m2Cash;
m2Start = async function () {
  if (!wOn()) return _m2Start(); if (M2.busy) return;
  const st = bbStake('mn'); if (!st) return; M2.busy = true;
  const r = await gPlay('mines/start', { amount: st.amount, items: st.items, n: M2.n }); M2.busy = false; if (!r) return;
  gStake(r); bbClear('mn');
  if (M2.done) m2Reset(); M2.done = false;
  M2.pf = { hash: r.hash, client: '', nonce: r.nonce, n: M2.n, bet: r.bet, t: Date.now(), srv: 1 };
  M2.mines = new Set(); M2.on = true; M2.lost = false; M2.bet = r.bet; M2.open = new Set(); hap('medium'); m2Render();
};
m2Pick = async function (i) {
  if (!wOn()) return _m2Pick(i); if (!M2.on || M2.open.has(i) || M2.busy) return;
  M2.busy = true; const t = $(`#m2Board .mx-t[data-i="${i}"]`); t && t.classList.add('pend');
  const r = await gPlay('mines/pick', { i }); M2.busy = false; t && t.classList.remove('pend'); if (!r) return;
  M2.open.add(i);
  if (!r.gem) {
    M2.on = false; M2.lost = true;
    M2.mines = new Set(r.mines);
    gFinish(r, 'Mines', true); logGame('Mines', M2.bet, 0, '💣'); m2End(0, 0); m2Boom(i); return;
  }
  m2Flip(i, 'gem'); hap();
  if (r.end) return m2Done(r);
  m2Render();
};
m2Cash = async function () {
  if (!wOn()) return _m2Cash(); if (M2.busy || !M2.on || M2.lost) return;
  M2.busy = true; const r = await gPlay('mines/cashout'); M2.busy = false; if (!r) return; m2Done(r);
};
function m2Done(r) {
  M2.mines = new Set(r.mines); const w = r.pay, m = r.mult;
  const mIts = gFinish(r, 'Mines', true); logGame('Mines', M2.bet, w, M2.open.size + ' gems'); hapN('success');
  const W = $id('m2Win'); W.innerHTML = m2WinHTML(m, w, typeof mIts !== 'undefined' ? mIts : null); W.className = 'mx-win on'; $id('m2Card').classList.add('win');
  m2End(w, m);
}
$id('m2Board').onclick = async e => {   // 68.0→69.6: katakka bosish raundni boshlaydi
  const t = e.target.closest('.mx-t'); if (!t || M2.boom || M2.busy) return; const i = +t.dataset.i;
  if (!M2.on) { if (!(BB.mn && bbVal('mn') > 0)) { const A = $id('bbA_mn'); A.focus(); return } if (M2.done) m2Reset(); await m2Start(); if (!M2.on) return }
  m2Pick(i);
};
$id('m2Go').onclick = () => { if (M2.busy || M2.boom) return; if (M2.on && M2.open.size) m2Cash() };
$id('m2Rand').onclick = () => { if (!M2.on) return; const free = [...Array(25).keys()].filter(i => !M2.open.has(i)); if (free.length) m2Pick(pick(free)) };
async function gSyncState() {   // ochiq Mines raundi va free spins — serverdan (boshqa telefondan boshlangan bo'lsa ham)
  if (!wOn()) return;
  try {
    const d = await api('/api/game/state'); NET.gst = d;
    if (d.mines && !M2.on) { m2Reset(); M2.on = true; M2.done = false; M2.n = d.mines.n; $id('m2DdN').textContent = d.mines.n; M2.bet = d.mines.bet; M2.open = new Set(d.mines.open); M2.mines = new Set(); M2.pf = { hash: d.mines.hash, nonce: d.mines.nonce, n: d.mines.n, bet: d.mines.bet, t: Date.now(), srv: 1 }; d.mines.open.forEach(i => m2Flip(i, 'gem')); if (cur === 'mines') m2Render() }
    if (d.spins) { SP.free = d.spins.free; SP.freeMul = d.spins.mul; if (d.spins.free && d.spins.bet) $('#spBet').value = fmt(d.spins.bet); if (cur === 'spins') spUI() }
    if (d.dailyNext != null) { S.daily = d.dailyNext ? d.dailyNext - 864e5 : 0; save() }
    if (d.freebox && !BX.promo) BX.promo = 'server';
  } catch (e) {}
}
const _entMines = ENTER.mines; ENTER.mines = () => { _entMines && _entMines(); gSyncState() };

// ---------------------------------------------------------------- DICE
const _d2Go = $id('d2Go').onclick;
$id('d2Go').onclick = async () => {
  if (!wOn()) return _d2Go(); if (D2.busy) return;
  const st = bbStake('dc'); if (!st) return; D2.busy = true;
  const G = $id('d2Go'), P = $id('d2Pin'), V = $id('d2PinV'); G.className = 'go3 dim'; G.textContent = 'Rolling…';
  const r = await gPlay('dice', { amount: st.amount, items: st.items, over: D2.over, t: D2.t });
  if (!r) { D2.busy = false; d2Sync(); return }
  gStake(r); bbClear('dc');
  P.className = 'dc3-pin on roll'; const t0 = performance.now(), R = r.r;
  await new Promise(res => { const step = now => { const k = Math.min(1, (now - t0) / 800), e = 1 - Math.pow(1 - k, 3), x = k < 1 ? (Math.random() * 100 * (1 - e) + R * e) : R; P.style.left = x + '%'; V.textContent = x.toFixed(2); if (k < 1) requestAnimationFrame(step); else res() }; requestAnimationFrame(step) });
  P.className = 'dc3-pin on ' + (r.win ? 'w' : 'l'); d2GiftPill(r.win ? r.pay || 0 : 0);
  const dIts = gFinish(r, 'Dice', true);
  if (r.win) { hapN('success'); burst(P, ['#22c55e', '#86efac'], 14); if (dIts.length || r.pay >= st.v * 2) winFx('Dice', r.cash, dIts); else toastG(`+${fmt(r.pay)} ${CUR}`) } else { hapN('error'); toast(`Rolled ${R.toFixed(2)} — no luck`) }
  logGame('Dice', st.v, r.pay, R.toFixed(2));
  D2.hist.unshift({ r: R, win: r.win }); D2.hist = D2.hist.slice(0, 12);
  $id('d2Hist').innerHTML = D2.hist.map(h => `<span class="${h.win ? 'w' : 'l'}">${h.r.toFixed(2)}</span>`).join('');
  setTimeout(() => { D2.busy = false; d2Sync() }, 300);
};

// ---------------------------------------------------------------- PLINKO (yo'l = server bergan bitlar)
const _plBtn = $id('plBtn').onclick;
$id('plBtn').onclick = async () => {
  if (!wOn()) return _plBtn();
  const b = BS.pl; if (b && b.mode === 'gift') { toast(`Plinko: bet in ${CUR}`); return }
  const a = betVal('pl'); if (a < .05) { toast(`Minimum bet ${GEM}0.05`); return } if (a > S.bal) { toast('Insufficient balance'); go('topup'); return }
  if (PLS.wait > 3) return; PLS.wait = (PLS.wait || 0) + 1;
  const r = await gPlay('plinko', { amount: a, d: PLS.d }); PLS.wait--; if (!r) return;
  gStake(r);
  const g = plGeo(), R = g.R; const pts = [[g.W / 2 + rnd(-g.gap * .3, g.gap * .3), 0]];
  let pos = 0; const p0 = pegXY(0, 1); pts.push([p0[0] + rnd(-3, 3), p0[1] - g.gap * .2]);
  for (let k = 0; k < R - 1; k++) { pos += r.bits[k]; const [px, py] = pegXY(k + 1, pos + 1); pts.push([px + rnd(-2, 2), py - g.gap * .2]) }
  const slot = r.slot;
  pts.push([g.W / 2 + (slot - R / 2) * g.gap, g.top + (R - 1) * g.rowH + g.gap * .95]);
  PLS.balls.push({ pts, i: 0, t: performance.now(), x: pts[0][0], y: 0, slot, bet: a, d: PLS.d, srv: r }); hap();
};

// ---------------------------------------------------------------- SPINS (free spins holati serverda)
const _spSpinL = spSpin;
async function spSpinS() {
  if (!wOn()) return _spSpinL(); if (SP.busy) return;
  const bet = spBet(), free = SP.free > 0, cost = free ? 0 : r2(bet * (SP.dc ? 1.25 : 1));
  if (cost > S.bal) { toast('Insufficient balance'); $('#spAuto').checked = false; go('topup'); return }
  SP.busy = true; $('#spBtn').classList.add('busy');
  const r = await gPlay('spins', { bet, dc: SP.dc });
  if (!r) { SP.busy = false; $('#spBtn').classList.remove('busy'); $('#spAuto').checked = false; return }
  gStake(r); SP.grid = r.grid; await spPresent(r.grid, r.wins, r.pay, r);
  if (r.trig) { await new Promise(res => spBonus(r.add || 10, res)) }   // 4 ta Pepe → "You have won 10 Free Spins" 
  const win = r.pay, sIts = gFinish(r, 'Spins', true);
  if (win > 0) { hapN('success'); if (win >= r.bet * 10 || sIts.length) winFx('Spins', r.cash, sIts); else toast(`+${g$(win)}`) }
  logGame('Spins', cost, win, free ? 'free' : '');
  SP.free = r.free; if (r.wasFree && !SP.free) { toast('🎁 Free spins finished'); SP.freeMul = 1 }
  spUI(); SP.busy = false; $('#spBtn').classList.remove('busy');
  if ((SP.free > 0 || $('#spAuto').checked) && cur === 'spins') { await sleep(win >= r.bet * 10 ? 1900 : 500); spSpinS() }
}
$('#spBtn').onclick = spSpinS;
$('#spAuto').onchange = () => { if ($('#spAuto').checked) spSpinS() };
const _bfGo = $id('bfGo').onclick;
$id('bfGo').onclick = async () => {
  if (!wOn()) return _bfGo();
  const c = r2(spBet() * 100); if (c > S.bal) { toast('Insufficient balance'); go('topup'); return }
  const r = await gPlay('spins', { bet: spBet(), buy: true }); if (!r) return;
  S.bal = r.bal; renderBal(); save(); logGame('Spins', c, 0, 'Buy feature'); SP.free = r.free; SP.freeMul = r.mul; spUI(); closeM('bfM');
  spBonus(10, () => spSpinS());
};
const _entSpins = ENTER.spins; ENTER.spins = () => { _entSpins && _entSpins(); gSyncState() };

// ---------------------------------------------------------------- UPGRADE
const _u2Go = $id('u2Go').onclick;
$id('u2Go').onclick = async () => {
  if (!wOn()) return _u2Go();
  const ch = u2Chance(); if (!ch || UP.spinning) return; const fv = u2From(), tg_ = GIFTS[UP.to];
  if (UP.mode === 'ton') { if (fv > S.bal) { toast('Insufficient balance'); return } if (fv < .1) { toast('Minimum 0.10'); return } }
  const ids = UP.mode === 'gift' ? upIds() : [];
  UP.spinning = true; U2.lock = ch; U2.lockTo = UP.to; U2.lockIts = UP.mode === 'gift' ? ids.map(invGet) : null; u2Render();
  const T_ = upT(), r = await gPlay('upgrade', { amount: UP.mode === 'ton' ? fv : 0, items: ids, to: tg_.sh, m: T_.m || '', v: T_.v });
  if (!r) { UP.spinning = false; U2.lock = 0; U2.lockIts = null; u2Render(); return }
  gStake(r); U2.lock = r.ch; u2Render();
  const W = $id('u2Wheel'); W.className = 'up2-wheel eu-dial uspin';
  const land = r.r;   // server soni: chance'dan kichik — yashil yoyda
  U2.rot += 360 * 6 + (360 - (U2.rot % 360)) + ((180 - r.ch * 1.8 + land * 3.6) % 360 + 360) % 360;
  const nd = $id('u2Nd'); nd.style.transition = 'transform 4.6s cubic-bezier(.12,.75,.1,1)'; nd.style.transform = `rotate(${U2.rot}deg)`;
  hap('medium'); await sleep(4700);
  UP.spinning = false; U2.lock = 0; U2.lockIts = null; W.className = 'up2-wheel eu-dial ' + (r.win ? 'win' : 'lose');
  const uIts = gFinish(r, 'Upgrade', true);
  if (r.win) { burst(W, ['#34d399', '#fde047', '#a78bfa'], 26); logGame('Upgrade', fv, upTgP(), tg_.n); winFx('Upgrade', 0, uIts) }
  else { logGame('Upgrade', fv, 0, tg_.n); hapN('error'); setTimeout(() => showRes(false, tg_, 'Upgrade failed', `${r.ch.toFixed(1)}% chance`), 500) }
  UP.from = null; if (UP.mode === 'ton') $id('u2Ton').value = ''; setTimeout(() => { W.className = 'up2-wheel eu-dial'; u2Render() }, 1600); u2Render();
};

// ---------------------------------------------------------------- CRAFTS
const _c2Go = $id('c2Go').onclick;
$id('c2Go').onclick = async () => {
  if (!wOn()) return _c2Go();
  const tot = crTotal(), m = CR_M[CR.mode]; if (CR.busy || CR.slots.length < 2 || tot < m.min) { if (CR.slots.length < 2 && !CR.busy) c2Pick(); return }
  const ids = [...CR.slots]; CR.busy = true; c2Render();
  const r = await gPlay('crafts', { items: ids, mode: CR.mode }); if (!r) { CR.busy = false; c2Render(); return }
  const t = GBS[r.to] || c2Target(), F = $id('c2Forge'), G = $id('c2Slots'), gr = G.getBoundingClientRect(), cx0 = gr.left + gr.width / 2, cy0 = gr.top + gr.height / 2;
  await cfFly(F, G);
  gStake(r); CR.slots = [];
  F.classList.remove('go'); F.classList.add(r.win ? 'win' : 'lose'); burst(G, r.win ? ['#fde047', '#a78bfa', '#34d399'] : ['#ef4444', '#555'], 26);
  const cIts = gFinish(r, 'Crafts', true); logGame('Crafts', tot, r.win ? t.p : 0, t.n);
  await sleep(450); if (r.win) winFx('Crafts', 0, cIts); else showRes(false, t, 'Craft failed', `${ids.length} gifts lost`);
  F.classList.remove('win', 'lose'); CR.busy = false; c2Render();
};

// ---------------------------------------------------------------- QUTILAR va DAILY BOX (yutuq — serverdan)
const srvOut = o => o.none ? { none: true, v: 0 } : o.bal ? { bal: true, v: o.v } : o.tag !== undefined ? { g: GBS[o.sh] || BYPRICE[0], v: o.v, tag: o.tag, ms: o.ms || null, img: (GBS[o.sh] && GBS[o.sh].img) ? BDIMG[`${o.sh}|${o.tag}|${o.v}`] || '' : '' } : { g: GBS[o.sh] || BYPRICE[0], v: o.v };
const _boxOpen = boxOpen;
boxOpen = async function (outs, cost, free) {
  if (!wOn()) return _boxOpen(outs, cost, free); if (BX.busy) return; const bx = BX.cur;
  if (free && !BX.promo) return; if (!free && cost > S.bal) { go('topup'); return }
  BX.busy = true;
  const pb = $id('bxGo'); if (pb) { pb.className = 'btn-proc'; pb.innerHTML = `Processing...<img class="spn" src="assets/ui/spin_arc.png" alt="">`; pb.onclick = null }   // 408.mp4 4:20.4–4:20.6: server javobini kutish
  const r = await gPlay('box', { id: free ? 'free' : bx.id, boost: BX.boost || 1 }); if (!r) { BX.busy = false; boxRender(); return }
  if (free) BX.promo = null; gStake(r);
  const win = srvOut(r.o), items = Array.from({ length: 100 }, () => dShow(outs)); items[92] = win;
  const tr = $id('bxTr'); tr.innerHTML = items.map(reelTile).join(''); tr.style.transition = 'none'; tr.style.transform = 'translateX(0)';
  const skip = { skip: false }, gb = $id('bxGo'); if (gb) { gb.className = 'btn-skip'; gb.innerHTML = `<img class="uic" src="assets/ui/ic_bolt.png" alt="">Skip`; gb.onclick = () => skip.skip = true }
  await sleep(40); hap('medium'); await reelRunLong(tr, 92, skip);   // 093753.mp4: ≈4.4 s aylanish + 0.4 s
  const its = gFinish(r, 'Box', true);
  if (win.none) loseSheet(cost); else if (win.bal) balModal(win.v); else winFx((free ? 'Free' : bx.n) + ' Box', 0, its);
  logGame((free ? 'Free' : bx.n) + ' Box', cost, win.v, win.none ? '' : win.bal ? CUR : win.g.n); S.cnt.box = (S.cnt.box || 0) + 1;
  BX.busy = false; boxRender(); save();
};
const _dailyOpen = dailyOpen;
dailyOpen = async function (outs) {
  if (!wOn()) return _dailyOpen(outs); if (DB.busy) return; DB.busy = true;
  const cb = $id('dbGo'); if (cb) { cb.className = 'btn-chk'; cb.innerHTML = `${IC.clock}Checking availability...`; cb.onclick = null }   // 578.mp4 22.0–22.8 s
  const [r] = await Promise.all([gPlay('daily'), sleep(600)]); if (!r) { DB.busy = false; gSyncState().then(() => cur === 'daily' && dailyRender()); return }
  S.daily = r.next - 864e5; save();
  const win = srvOut(r.o), items = Array.from({ length: 52 }, () => dShow(outs)); items[44] = win;
  const tr = $id('dbTr'); tr.innerHTML = items.map(reelTile).join(''); tr.style.transition = 'none'; tr.style.transform = 'translateX(0)';
  const skip = { skip: false }, b = $id('dbGo'); b.className = 'btn-y'; b.innerHTML = `${IC.bolt}Skip Animation`; b.onclick = () => skip.skip = true;
  await sleep(40); await reelRun(tr, 44, 1650, skip);   // 578.mp4 23.77–25.4 s
  const its = gFinish(r, 'Daily', true);
  if (win.bal) balModal(win.v); else winFx('Daily Box', 0, its);
  logGame('Daily Box', 0, win.v, win.bal ? CUR : win.g.n); DB.busy = false; dailyRender();
};
const _entDaily = ENTER.daily; ENTER.daily = () => { _entDaily && _entDaily(); gSyncState().then(() => { if (cur === 'daily' && !DB.busy) _entDaily() }) };


// ---------------------------------------------------------------- PROVABLY FAIR (server seed): tarix, tekshirish, seed almashtirish
const _pfHistory = pfHistory;
pfHistory = async function () {
  if (!wOn()) return _pfHistory();
  $id('pfT').textContent = 'History'; $id('pfB').innerHTML = '<div class="lbload"><span class="spin"></span>Loading…</div>'; openM('pfM');
  let h = [], st = {};
  try { [h, st] = await Promise.all([api('/api/game/history?game=mines').then(d => d.list || []), api('/api/game/state')]) } catch (e) { $id('pfB').innerHTML = `<div class="empty">${esc(e.message)}</div>`; return }
  const f = st.fair || {}, prev = f.prev || null, t = d => new Date(d).toTimeString().slice(0, 8);
  NET.pfRows = h.map(r => ({ ...r, seed: prev && prev.hash === r.hash ? prev.seed : null }));
  const rows = NET.pfRows.map((r, i) => `<div class="hr2" data-i="${i}"><div class="top"><span class="xb ${r.pay > 0 ? 'w' : 'l'}">×${(r.mult || 0).toFixed(2)}</span><div class="tx"><b>${(r.d.open || []).length - (r.pay > 0 ? 0 : 1)} of ${25 - (r.d.n || 0)} <em>· Mines: ${r.d.n}</em></b><small>${fmt(r.bet)} ${CUR}</small><small>${t(r.t)} · Payout: ${fmt(r.pay)} ${CUR}</small></div><span class="ch">${IC.down}</span></div><div class="bd"></div></div>`).join('');
  $id('pfB').innerHTML = `<div class="nh">${IC.shield}<div>Current server seed hash (committed before your bets)<b>${esc(f.hash || '')}</b><small style="display:block;margin-top:4px;color:#9a9aa3">Client seed <b style="display:inline">${esc(f.client || '')}</b> · nonce ${f.nonce || 0}</small></div></div>
    <button class="btn-g" id="pfRot" style="margin:8px 0 10px">${IC.refresh}Reveal seed &amp; start a new one</button>${rows || '<div class="empty">No games yet</div>'}`;
  $id('pfRot').onclick = async () => { try { await api('/api/fair/rotate', { method: 'POST', body: {} }); toastG('Seed revealed — your previous rounds can now be verified'); pfHistory() } catch (e) { toast(esc(e.message)) } };
};
function pfSrvBody(r) {
  const fv = x => `<div class="fv"><span>${esc(String(x))}</span><button data-cp="${esc(String(x))}">${IC.copy}</button></div>`;
  let chk = `<div class="chk"><b>Seed not revealed yet</b>Tap “Reveal seed” above. The server then shows the secret seed of these rounds and your phone recomputes every mine layout.</div>`;
  if (r.seed) { const okH = sha256(r.seed) === r.hash, pos = minesFrom(r.seed, r.client, r.nonce, r.d.n), okL = pos.join(',') === [...(r.d.mines || [])].sort((a, b) => a - b).join(','); chk = `<div class="chk ${okH && okL ? '' : 'bad'}"><b>${okH && okL ? 'Checked on your device ✓' : 'Mismatch!'}</b>SHA-256(seed) ${okH ? 'matches' : 'does NOT match'} the hash · mine layout ${okL ? 'matches' : 'does NOT match'}.</div>` }
  return `${chk}<div class="fl">Server seed hash</div>${fv(r.hash)}${r.seed ? `<div class="fl">Server seed (revealed)</div>${fv(r.seed)}` : ''}
  <div class="fl"><span>Client seed</span><span>Nonce</span></div><div class="fvr">${fv(r.client)}<div class="fv">${r.nonce}</div></div>
  <div class="fl">Mine positions</div><div class="fv"><span>${(r.d.mines || []).map(p => p + 1).join(', ')}</span></div>`;
}
const _pfClick = $id('pfB').onclick;
$id('pfB').onclick = e => {
  if (!wOn() || !NET.pfRows || !$id('pfRot')) return _pfClick(e);
  const cp = e.target.closest('[data-cp]'); if (cp) { copyTxt(cp.dataset.cp); return }
  const row = e.target.closest('.hr2'); if (!row) return; const r = NET.pfRows[+row.dataset.i];
  if (e.target.closest('.top')) { row.classList.toggle('open'); if (row.classList.contains('open')) row.querySelector('.bd').innerHTML = pfSrvBody(r) }
};
// ---------------------------------------------------------------- narxlar serverdan (server bilan bir xil bo'lishi uchun)
async function gCatalog() {
  try {
    const d = await api('/api/catalog');
    (d.gifts || []).forEach(([n, sh, p, e, mods]) => {
      const g = GBS[sh];
      if (g) { g.p = +p; g.mods = mods || g.mods }
      else { const ng = mkGift([n, sh, p, e, mods || []], GIFTS.length); GIFTS.push(ng); GBN[ng.n] = ng; GBS[ng.sh] = ng }
    });
    PRICE_TS = (d.ts || Date.now() / 1000) * 1000; PRICE_LIVE = true;
    BYPRICE = [...GIFTS].sort((a, b) => a.p - b.p); buildNFTS(); if (ENTER[cur]) ENTER[cur]();
  } catch (e) {}
}
// v14: PvP SOLO kartasidagi harfli avatarlar o'rniga sovg'a rasmlari
$$('#home .b-pvp .sav .av').forEach((a, i) => { const g = byName(['Plush Pepe', "Durov's Cap", 'Heart Locket'][i] || 'Plush Pepe'); a.textContent = ''; a.innerHTML = GI(g); a.classList.add('gav') });
window.RIKI_W = { on: () => wOn(), skip: wSkip, with: wWith, pull: wPull };
Object.assign(window, { wSkip, RIKI_STAKE: (g, ton, items, ex) => liveStake(g, ton, items, ex), winSheet, offSync, M2, m2Pick, u2Render, c2Render, NET, pushStats, pullFeed, balModal });
// =====================================================================
//  PvP — g'olib oynasi (hamma ko'radi): Winner · Game # · chance · Rewards
// =====================================================================
window.pvWinner = pvWinner;
function pvWinSheet() {
  if (!PV.winner) return;
  if (window.pvGameSheet) {   // pvptvt2.js "Winner" oynasi (pvWM CSS da yashirilgan) — mahalliy rejimda ham shu oyna
    const pl = PV.pl.map((p, i) => Object.assign({}, p, { uid: p.uid != null ? p.uid : 'l' + i })), w = pl[PV.pl.indexOf(PV.winner)];
    const tot = pl.reduce((s, p) => s + (+p.amt || 0), 0);
    return pvGameSheet({ id: PV.game, n: w.name, photo: w.photo, tot, ch: w.amt / (tot || 1) * 100, ton: tot, wuid: w.uid, pl: pl.map(p => Object.assign(p, { me: !!p.me })) }, 'Winner');
  }
  pvWinner(PV.winner, PV.pl.map(p => Object.assign({}, p)), PV.game);
}   // bitta umumiy g'olib oynasi (pvWinner)
window.pvWinSheet = pvWinSheet;
// ROCKET banneri: katta chip — joriy uchish (yoki oxirgi crash), kichiklari — oldingi raundlar
(function rkBanner() {
  const set = (id, v) => { const e = $id(id); if (!e) return; const t = 'x' + (v || 1).toFixed(2); if (e.textContent !== t) { e.textContent = t; e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop') } };
  setInterval(() => {
    if (cur !== 'home' || typeof RK === 'undefined') return;
    const h = RK.hist || [];
    set('rkxA', RK.phase === 'fly' ? RK.m : (h[0] || 1));
    const o = RK.phase === 'fly' ? 0 : 1;
    set('rkxB', h[o]); set('rkxC', h[o + 1]); set('rkxD', h[o + 2]);
  }, 150);
})();
// =====================================================================
//  YUTUQ OYNASI — Epic videosi bo'yicha 1:1
//  Box/Daily/Free: "Congratulations!"  ·  Rocket: "Rocket Reward!"  ·  Upgrade: "Upgrade Successful!"
// =====================================================================
document.body.insertAdjacentHTML('beforeend', `<div class="modal sheet2 rwm" id="rwM"><div class="mbox"><span class="grab"></span><button class="mx" data-close>✕</button><div id="rwB"></div></div></div>`);
function rwConf() {
  const box = $id('rwM'); box.querySelectorAll('i.cf').forEach(e => e.remove());
  const cols = ['#f472b6', '#facc15', '#34d399', '#60a5fa', '#a78bfa', '#fb923c', '#22d3ee'];
  for (let i = 0; i < 70; i++) { const c = document.createElement('i'); c.className = 'cf'; c.style.left = Math.random() * 100 + '%'; c.style.background = cols[i % cols.length];
    c.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); c.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg');
    c.style.animationDelay = (Math.random() * .5) + 's'; c.style.animationDuration = (2.2 + Math.random() * 1.6) + 's'; if (i % 3 === 0) c.style.borderRadius = '50%'; box.appendChild(c) }
  setTimeout(() => box.querySelectorAll('i.cf').forEach(e => e.remove()), 4500);
}
function rwSheet(kind, it, ton) {
  const isG = !!it, g = isG ? GIFTS[it.g] : null, v = isG ? it.v : ton, sell = r2(v);
  const tile = isG ? GII(it).replace(/loading="lazy"/g, '') : GEM.replace('class="gem"', 'class="gem" style="width:62%;height:62%"');
  const name = isG ? esc(g.n) : `${fmt(ton)} ${CUR}`, chip = isG ? `<span class="rwch ${kind === 'rocket' ? 't' : ''}">${it.m ? esc(it.m) : 'Random'}</span>` : `<span class="rwch">${CUR} Balance</span>`;
  const sellLbl = `Sell for ${fmt(sell)} ${GEM}`;
  let head, body, btns; $id('rwM').classList.remove('bxw', 'cfw');
  if (kind === 'rocket') {
    head = `<h3 class="l">Rocket Reward!</h3>`;
    body = `<div class="rwt">${tile}</div><b class="rwn big">${name}</b>${chip}<div class="rwp">${fmt(v)} ${GEM}</div>`;
    btns = `<button class="rwb blue" data-a="rocket">${IC.rocket ? '' : ''}<svg class="ic" viewBox="0 0 24 24"><path d="M5 15c-1.5 1.5-2 4-2 6 2 0 4.5-.5 6-2M9 18l-3-3M14.5 4.5C17 2 21 3 21 3s1 4-1.5 6.5L13 16l-5-5z"/><circle cx="15.5" cy="8.5" r="1.5"/></svg>Place bet in rocket</button>
      <div class="rw2">${isG ? `<button class="rwb green" data-a="sell"><b>$</b>Sell</button>` : ''}<button class="rwb dark" data-a="keep">Keep</button></div>`;
  } else if (kind === 'craft') {
    // 210132.mp4 153–157 s: "Craft Successful!" — markazdagi karta; Sell (binafsha), Upgrade (yashil) + Craft (binafsha), Keep Gift
    head = `<h3>Craft Successful!</h3><p>You've received a special gift</p>`;
    body = `<div class="rwt glow craft-result-tile">${tile}</div><b class="rwn cfn">${name}</b><span class="rwch">${it && it.m ? esc(it.m) : 'Random'}</span><div class="rwp">${fmt(v)} ${GEM}</div>`;
    btns = `<button class="rwb cfp" data-a="sell">Sell for ${fmt(v)} ${GEM}</button><div class="rw2"><button class="rwb cfg" data-a="upgrade">${IC.up || '↗'} Upgrade</button><button class="rwb cfp2" data-a="craft">${IC.shuffle || '⇄'} Craft</button></div><button class="rwb dark" data-a="keep">Keep Gift</button>`;
    $id('rwM').classList.add('cfw');
  } else if (kind === 'upgrade') {
    head = `<h3>Upgrade Successful!</h3><p>Congratulations! Your gift has been upgraded.</p>`;
    body = `<div class="rwt glow">${tile}</div><b class="rwn">${name}</b>${chip}<div class="rwv">${GEM}${fmt(v)}</div>`;
    btns = `${isG ? `<button class="rwb green" data-a="sell">${sellLbl}</button>` : ''}<button class="rwb orange" data-a="upgrade">Upgrade Again</button><button class="rwb dark" data-a="keep">Keep Gift</button>`;
  } else {
    // Box / Free / Daily — 408.mp4 4:21.7 ("Balance Increased!") va 4:25.5 ("Congratulations!"): narx qatori va "Sell for" bir xil qiymat
    const pv = isG ? sell : v;
    head = isG ? `<h3>Congratulations!</h3><p>You've received a special gift</p>` : `<h3>Balance Increased!</h3><p>Your balance has been updated</p>`;
    body = isG ? `<div class="rwt bx">${tile}</div><b class="rwn">${name}</b>${/^(Black|Onyx Black)$/.test(it.m || '') ? `<span class="rwmd bk"><i></i>${esc(it.m)}</span>` : `<span class="rwmd">${it.m ? esc(it.m) : 'Random'}</span>`}<div class="rwv">${GEM}${fmt(pv)}</div>`
      : `<div class="rwt bxb"><img src="assets/ui/rw_gem.png" alt=""></div><b class="rwn">${(+v).toFixed(1)} ${CUR} Balance</b><span class="rwbl">Balance</span><div class="rwv">${GEM}${fmt(v)}</div>`;
    btns = isG ? `<button class="rwb green" data-a="sell">Sell for ${fmt(pv)} ${GEM}</button><div class="rw2"><button class="rwb orange" data-a="upgrade"><img src="assets/ui/rw_upgrade.png" alt="">Upgrade</button><button class="rwb purple" data-a="playhub"><img src="assets/ui/rw_playhub.png" alt="">Play Hub</button></div>
      <div class="rw2"><button class="rwb blue" data-a="rocket"><img src="assets/ui/rw_rocket.png" alt="">Rocket</button><button class="rwb dark" data-a="keep">Keep Gift</button></div>`
      : `<button class="rwb green" data-a="keep">Continue</button>`;
    $id('rwM').classList.add('bxw');
  }
  $id('rwB').innerHTML = `<div class="rwh ${kind === 'rocket' ? 'l' : ''}">${head}</div><div class="rwbody">${body}</div><div class="rwbtns">${btns}</div>`;
  $id('rwB').onclick = e => {
    const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a; closeM('rwM');
    const inv = isG ? (invGet(it.id) || S.inv.find(x => x.g === it.g && Math.abs(x.v - it.v) < .01)) : null;
    if (a === 'sell' && inv) sellItem(inv);
    else if (a === 'upgrade') { if (inv) { UP.mode = 'gift'; UP.from = inv.id; UP.to = null } go('upgrade') }
    else if (a === 'playhub') go('playhub');
    else if (a === 'rocket') go('rocket');
    else if (a === 'craft') { if (inv) CR.slots = [inv.id]; go('crafts') }
    else if (a === 'keep' && kind === 'craft') { toast('Gift added to your backpack!'); setTimeout(() => toast(`Craft executed successfully! You received: ${name}`), 400) }
  };
  openM('rwM'); hapN('success'); if (kind !== 'craft') rwConf();
}
window.RIKI_RW = rwSheet;
// yagona yutuqlar: barcha o'yinlar shu oynani ochadi (bir nechta sovg'a / PvP pot — eski "Winner" oynasi)
const _winFx0 = winFx;
winFx = function (game, cash, items) {
  items = items || [];
  const kind = /rocket/i.test(game || '') ? 'rocket' : /upgrade/i.test(game || '') ? 'upgrade' : /craft/i.test(game || '') ? 'craft' : 'box';
  if (items.length === 1 && (!(cash > 0) || kind === 'rocket')) return setTimeout(() => rwSheet(kind, items[0], 0), 150);
  if (!items.length && cash > 0 && kind !== 'box') return setTimeout(() => rwSheet(kind, null, cash), 150);
  return _winFx0(game, cash, items);
};
window.RIKI_WIN = winFx;
const _balModal0 = balModal;
balModal = function (v, g, title) {
  if (title && /giveaway|Deposit|Bonus|Balance Increased/i.test(title)) return _balModal0(v, g, title);
  if (g) { const gg = g.g || g; const it = S.inv.slice().reverse().find(x => GIFTS[x.g] === gg) || { g: GIFTS.indexOf(gg), v, ms: g.ms }; return rwSheet('box', it, 0) }
  return rwSheet('box', null, v);
};
window.balModal = balModal;
// =====================================================================
//  DEPOSIT | TRANSFER oynasi + WITHDRAW (spec.md "ISTISNO"). Faqat videodagi komponentlar.
//  "+" (balans pilli) va header "Deposit" — Deposit tabida ochiladi.
// =====================================================================
document.body.insertAdjacentHTML('beforeend', `<div class="modal" id="dtM"><div class="mbox"><span class="grab"></span><div class="dh"><b id="dtT"></b><button data-close>✕</button></div><div id="dtB"></div></div></div>`);
const DT = { tab: 'dep', sub: 'ton', to: null, sel: [], step: 'form', wd: null };
const SRCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
function dtMsg(t) { toastG(t) }   // frames/25 uslubi, faqat matn o'zgaradi
function dtOpen(tab, opts) { Object.assign(DT, { tab: tab || 'dep', sub: 'ton', to: null, sel: [], step: 'form', wd: null }, opts || {}); dtRender(); openM('dtM') }
function dtRcp(id) { return `<div class="dl">${T('Recipient')}</div><div class="ds">${SRCH}<input id="${id}" placeholder="${T('Username or ID')}" autocomplete="off"></div><div class="dwho" id="dtWho"></div>` }
async function dtLook(q) {
  DT.to = null; const W = $id('dtWho'); if (!W) return;
  if (q.length < 2) { W.innerHTML = ''; dtSync(); return }
  try { const u = await api('/api/user?q=' + encodeURIComponent(q)); if (String(u.id) === String(TGU.id)) throw new Error("You can't send to yourself"); DT.to = u; W.innerHTML = `${avP(u.name, u.photo)}${esc(u.name)}${u.username ? ' · @' + esc(u.username) : ''}` }
  catch (e) { W.textContent = e.message || 'Recipient not found' }
  dtSync();
}
function dtTotal() { return sumV(DT.sel.map(id => (invGet(id) || {}).v || 0)) }
function dtSync() {
  const b = $id('dtGo'); if (!b) return;
  if (DT.tab === 'dep') { const v = numIn('dtA'); b.textContent = `Deposit ${fmt(v || 0)} ${CUR}`; b.classList.toggle('dim', !(v >= .1)); return }
  if (DT.wd) { b.textContent = DT.to ? `${T('Send')} (1) - ${fmt(dtTotal())}` : 'Withdraw'; b.classList.remove('dim'); return }
  if (DT.sub === 'ton') { const v = numIn('dtA'); b.textContent = `${T('Send')} ${fmt(v || 0)} ${CUR}`; b.classList.toggle('dim', !(DT.to && v >= .1)); return }
  b.className = 'db ' + (DT.sel.length ? 'g' : 'dim'); b.textContent = DT.sel.length ? `${T('Send')} (${DT.sel.length}) - ${fmt(dtTotal())}` : 'Select gifts';
  const sv = $id('dtSv'); if (sv) sv.innerHTML = `${GEM}${fmt(dtTotal())}`;
}
function dtRender() {
  const wd = !!DT.wd;
  $id('dtT').textContent = wd ? 'Withdraw' : DT.after === 'topup' ? (DT.sub === 'gift' ? 'Send gifts' : 'Transfer') : DT.tab === 'dep' ? 'Deposit' : 'Transfer';
  let h = wd || DT.after === 'topup' ? '' : `<div class="dt"><button data-t="dep" class="${DT.tab === 'dep' ? 'on' : ''}">Deposit</button><button data-t="tr" class="${DT.tab === 'tr' ? 'on' : ''}">Transfer</button></div>`;
  if (DT.step === 'confirm') {
    const what = DT.wd ? (DT.to ? `<b>${esc(GIFTS[invGet(DT.sel[0]).g].n)}</b> → <b>${esc(DT.to.name)}</b>` : `<b>${esc(GIFTS[invGet(DT.sel[0]).g].n)}</b> → Telegram`)
      : DT.sub === 'ton' ? `<b>${fmt(DT.amt)} ${CUR}</b> → <b>${esc(DT.to.name)}</b>` : `<b>${DT.sel.length}</b> gift(s) · <b>${fmt(dtTotal())} ${CUR}</b> → <b>${esc(DT.to.name)}</b>`;
    $id('dtB').innerHTML = h + `<div class="dc"><div class="dcf">${what}</div><button class="db c" id="dtOk">Confirm</button></div>`;
  } else if (DT.tab === 'dep') {
    h += `<div class="dc"><div class="dr"><span>Available balance</span><b><span class="balv"></span>${GEM}</b></div><div class="df"><input id="dtA" type="number" inputmode="decimal" placeholder="10" step="0.01">${GEM}</div><button class="db" id="dtGo"></button></div>`;
    $id('dtB').innerHTML = h;
  } else if (wd) {
    const it = invGet(DT.sel[0]);
    h += `<div class="dc">${dtRcp('dtTo')}<div class="dg" style="grid-template-columns:1fr"><button class="on" style="cursor:default"><em>${fmt(it.v)}${GEM}</em><span class="im">${GII(it)}</span><b>${esc(GIFTS[it.g].n)}</b><small>${esc(it.m || 'Random')}</small></button></div><button class="db g" id="dtGo"></button></div>`;
    $id('dtB').innerHTML = h;
  } else {
    h += `<div class="dt"><button data-s="gift" class="${DT.sub === 'gift' ? 'on' : ''}">Gifts</button><button data-s="ton" class="${DT.sub === 'ton' ? 'on' : ''}">TON</button></div><div class="dc">${dtRcp('dtTo')}`;
    if (DT.sub === 'ton') h += `<div class="dr"><span>Available balance</span><b><span class="balv"></span>${GEM}</b></div><div class="df"><input id="dtA" type="number" inputmode="decimal" placeholder="10" step="0.01">${GEM}</div><button class="db" id="dtGo"></button>`;
    else h += (S.inv.length ? `<div class="dl">${S.inv.length} gifts available</div><div class="dg" id="dtG">${S.inv.map(it => `<button data-id="${it.id}" class="${DT.sel.includes(it.id) ? 'on' : ''}"><em>${fmt(it.v)}${GEM}</em><span class="im">${GII(it)}</span><b>${esc(GIFTS[it.g].n)}</b><small>${esc(it.m || 'Random')}</small></button>`).join('')}</div>` : `<div class="dnone">Your backpack is empty</div>`)
      + `<div class="dsum"><span>Select gifts</span><b id="dtSv"></b></div><button class="db dim" id="dtGo"></button>`;
    $id('dtB').innerHTML = h + '</div>';
  }
  renderBal();
  $$('#dtB [data-t]').forEach(b => b.onclick = () => { DT.tab = b.dataset.t; DT.step = 'form'; DT.to = null; dtRender() });
  $$('#dtB [data-s]').forEach(b => b.onclick = () => { DT.sub = b.dataset.s; DT.to = null; dtRender() });
  const to = $id('dtTo'); let lk = 0; if (to) to.oninput = () => { clearTimeout(lk); lk = setTimeout(() => dtLook(to.value.trim()), 400) };
  const A = $id('dtA'); if (A) A.oninput = dtSync;
  const G = $id('dtG'); if (G) G.onclick = e => { const c = e.target.closest('[data-id]'); if (!c) return; const id = c.dataset.id; DT.sel = DT.sel.includes(id) ? DT.sel.filter(x => x !== id) : [...DT.sel, id]; c.classList.toggle('on'); hap(); dtSync() };
  const go_ = $id('dtGo'); if (go_) go_.onclick = dtSubmit;
  const ok_ = $id('dtOk'); if (ok_) ok_.onclick = dtSend;
  dtSync();
}
function dtSubmit() {
  if (DT.tab === 'dep') { const v = numIn('dtA'); if (!(v >= .1)) return; if (!NET.on) { offSync(); return } closeM('dtM'); return tonPay(v) }
  if (!NET.on) { dtMsg('Server is not connected'); return }
  if (DT.wd) { if ($id('dtTo').value.trim() && !DT.to) { dtMsg('User not found'); return } DT.step = 'confirm'; return dtRender() }
  if (!DT.to) { dtMsg('User not found'); return }
  if (DT.sub === 'ton') { const v = Math.floor(numIn('dtA') * 100) / 100; if (!(v >= .1)) return; if (v > S.bal + 1e-9) { dtMsg('Insufficient balance'); return } DT.amt = v }
  else if (!DT.sel.length) return;
  DT.step = 'confirm'; dtRender();
}
async function dtSend() {
  const b = $id('dtOk'); if (b.disabled) return; b.disabled = true;
  try {
    if (DT.wd && !DT.to) {
      const it = invGet(DT.sel[0]); await api('/api/withdraw', { method: 'POST', body: { gift: { id: it.id, n: GIFTS[it.g].n, m: it.m } } }); wSkip(() => invDel([it.id])); dtMsg('Withdraw request sent');
    } else if (!DT.wd && DT.sub === 'ton') {
      await api('/api/transfer', { method: 'POST', body: { to: String(DT.to.id), kind: 'gram', amount: DT.amt } }); wSkip(() => setBal(-DT.amt)); dtMsg(`Sent ${fmt(DT.amt)} ${CUR} to ${DT.to.name}`);
    } else {
      let n = 0; for (const id of DT.sel) { const it = invGet(id); if (!it) continue; await api('/api/transfer', { method: 'POST', body: { to: String(DT.to.id), kind: 'gift', gift: { id: it.id, sh: GIFTS[it.g].sh, n: GIFTS[it.g].n, p: it.v, m: it.m, ms: it.ms } } }); wSkip(() => invDel([it.id])); n++ }
      dtMsg(`Sent ${n} gift(s) to ${DT.to.name}`);
    }
    try { wPull(true) } catch (e) {} save(); closeM('dtM'); if (cur === 'backpack') bpRender();
  } catch (e) { dtMsg(/balance/i.test(e.message) ? 'Insufficient balance' : /not found/i.test(e.message) ? 'User not found' : e.message); b.disabled = false; DT.step = 'form'; dtRender() }
}
trOpen = (kind, item) => item ? dtOpen('tr', { wd: true, sel: [item.id] }) : dtOpen('tr', { sub: kind === 'gift' ? 'gift' : 'ton' });
// Backpack "Withdraw" → Withdraw oynasi (qabul qiluvchi bo'sh = o'zimga)
document.addEventListener('click', e => { const a = e.target.closest('#backpack [data-a="wd"]'); if (!a) return; e.stopImmediatePropagation(); const c = a.closest('.bpc'); const it = c && invGet(c.dataset.id); if (it) dtOpen('tr', { wd: true, sel: [it.id] }) }, true);
// =====================================================================
//  TOP UP BALANCE — 409.mp4 6:16–6:52 (frames2/62–68) asosida 1:1.
//  Tablar: TON · Stars (HOT) · Transfer · Send gift. Sarlavha tabga qarab: "Top Up Balance" / "Transfer" / "Send gifts".
//  Ikonkalar — kadrdan qirqilgan PNG (assets/ui/). Yuborishdan oldin tasdiqlash (foydalanuvchi talabi) — dtM "Confirm".
// =====================================================================
const UI = n => `<img class="uic" src="assets/ui/${n}.png" alt="" draggable="false">`;
const TU2 = { to: null, look: 0 };
function tuBlackToast(title, sub) { const e = $id('sentT'); e.innerHTML = `<b>✓ ${esc(title)}</b><span>${esc(sub)}</span>`; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), 2600) }
function tuRcp() { return `<div class="t2l">Recipient ID</div><div class="t2i" id="t2RcpB"><input id="t2Rcp" placeholder="123456789 / @username" autocomplete="off"></div><div class="t2who" id="t2Who"></div>` }
async function tuLook() {
  const q = $id('t2Rcp').value.trim(), W = $id('t2Who'), B = $id('t2RcpB'); TU2.to = null; B.classList.remove('ok'); W.innerHTML = ''; tuSync();
  if (q.length < 2 || !NET.on) return;
  try { const u = await api('/api/user?q=' + encodeURIComponent(q)); if (String(u.id) === String(TGU.id)) throw new Error("You can't send to yourself"); TU2.to = u; B.classList.add('ok'); W.innerHTML = `${UI('ic_check_green')}<span>${esc(u.name)} · ${u.id}</span>` }
  catch (e) { W.innerHTML = `<span class="no">${esc(/not found/i.test(e.message) ? 'User not found' : e.message)}</span>` }
  tuSync();
}
function tuSync() {
  const t = TU.t, b = $id('t2Go'); if (!b) return;
  if (t === 'transfer') { const v = numIn('t2A'); const ok = TU2.to && v >= .1; b.classList.toggle('on', !!ok); b.textContent = v >= .1 ? `Send ${fmt2(v)} ${CUR}` : 'Send' }
  else if (t === 'stars') { const v = numIn('t2A'); b.innerHTML = `Top Up ${v || 0} <img class="uic st" src="assets/ui/ic_star_gold.png" alt="">`; b.classList.toggle('on', v >= 15 && v <= 1000); const r = $id('t2Rate'); if (r) r.textContent = `≈ ${fmt(v * starRate())} ${CUR}` }
  else if (t === 'gift') { const v = sumV(TU.sel.map(id => (invGet(id) || {}).v || 0)); $id('t2SelN').textContent = `${TU.sel.length} selected`; $id('t2SelV').innerHTML = `${fmt2(v)} ${GEM}`; b.classList.toggle('on', !!(TU.sel.length && TU2.to)) }
}
const fmt2 = v => (Math.round(v * 100) / 100).toFixed(2);
tuRender = function () {
  if (TU.t === 'crypto' || TU.t === 'gifts') TU.t = 'ton';
  const t = TU.t, title = t === 'transfer' ? 'Transfer' : t === 'gift' ? 'Send gifts' : 'Top Up Balance';
  const tabs = [['ton', 'ic_tab_ton', 'TON'], ['stars', 'ic_tab_stars', 'Stars', 1], ['transfer', 'ic_tab_transfer', 'Transfer'], ['gift', 'ic_tab_gift', 'Send gift']];
  let body = '';
  if (t === 'ton') body = DEP.addr
    ? `<div class="t2l">Amount (minimum 0.10 TON)</div><div class="t2i"><input id="t2A" type="number" inputmode="decimal" placeholder="Enter amount">${GEM}</div><div class="t2q">${[1, 5, 10, 50].map(a => `<button data-a="${a}">+${a}</button>`).join('')}</div><button class="t2b on" id="t2Ton">Top Up</button>`   // UNCLEAR: hamyon ulangandan keyingi holat videoda yo'q
    : `<button class="t2c" id="t2Conn">${UI('ic_wallet')}Connect wallet</button>`;
  else if (t === 'stars') body = `<div class="t2l">Amount in Stars (15 – 1000)</div><div class="t2i"><input id="t2A" type="number" inputmode="numeric" value="500"></div><div class="t2q c5">${[15, 25, 50, 100, 500].map(a => `<button data-a="${a}">+${a}</button>`).join('')}</div><div class="t2rate" id="t2Rate"></div><button class="t2b" id="t2Go"></button>`;
  else if (t === 'transfer') body = `<div class="t2bal"><small>Your balance</small><b><span class="balv"></span> ${GEM}</b>${UI('ic_swap')}</div>${tuRcp()}<div class="t2l">Amount (minimum 0.10 TON)</div><div class="t2i"><input id="t2A" type="number" inputmode="decimal" placeholder="Enter amount">${GEM}</div><div class="t2q">${[1, 5, 10, 50].map(a => `<button data-a="${a}">+${a}</button>`).join('')}</div><button class="t2b" id="t2Go">Send</button><div class="t2f">Instant • no fees • minimum 0.10 TON</div>`;
  else { TU.sel = TU.sel.filter(id => invGet(id));
    body = `<p class="t2p">Pick gifts from your backpack and send them to a friend — they arrive instantly.</p>${tuRcp()}<div class="t2sel"><div class="r"><span id="t2SelN"></span><b id="t2SelV"></b></div><button class="t2b g" id="t2Go">${UI('ic_send')}Send</button></div><div class="t2g">${S.inv.map(it => `<button data-id="${it.id}" class="${TU.sel.includes(it.id) ? 'on' : ''}"><em>${fmt(it.v)} ${GEM}</em>${GII(it)}</button>`).join('')}</div>` }
  sec('topup', `<div class="t2h"><button id="t2Bk">${UI('ic_back_arrow')}</button><b>${title}</b></div><div class="t2t">${tabs.map(x => `<button data-t="${x[0]}" class="${x[0] === t ? 'on' : ''}">${x[3] ? `<img class="hot" src="assets/ui/badge_hot.png" alt="HOT">` : ''}${UI(x[1])}<span>${x[2]}</span></button>`).join('')}</div>${body}`);
  renderBal();
  $id('t2Bk').onclick = back;
  $$('#topup .t2t button').forEach(b => b.onclick = () => { TU.t = b.dataset.t; TU2.to = null; tuRender() });
  const A = $id('t2A'); if (A) { A.oninput = tuSync; $$('#topup .t2q button').forEach(b => b.onclick = () => { A.value = fmt2((parseFloat(A.value) || 0) + +b.dataset.a).replace(/\.00$/, ''); tuSync() }) }
  const R = $id('t2Rcp'); if (R) R.oninput = () => { clearTimeout(TU2.look); TU2.look = setTimeout(tuLook, 450) };
  const c = $id('t2Conn'); if (c) c.onclick = async () => { if (!NET.on) return offSync(); try { const tc = await tcInit(); if (!tc.wallet) tc.openModal() } catch (e) { tuBlackToast('Error', e.message) } };
  const tt = $id('t2Ton'); if (tt) tt.onclick = () => { const v = numIn('t2A'); if (v >= .1) tonPay(v) };
  const G = $('#topup .t2g'); if (G) G.onclick = e => { const b = e.target.closest('[data-id]'); if (!b) return; const id = b.dataset.id; TU.sel = TU.sel.includes(id) ? TU.sel.filter(x => x !== id) : [...TU.sel, id]; b.classList.toggle('on'); hap(); tuSync() };
  const go_ = $id('t2Go'); if (go_) go_.onclick = () => {
    if (t === 'stars') { const v = Math.round(numIn('t2A')); if (v >= 15 && v <= 1000) starsPay(v); return }
    if (!NET.on) return offSync();
    if (!TU2.to) { if ($id('t2Rcp').value.trim()) tuBlackToast('Error', 'User not found'); return }
    if (t === 'transfer') { const v = Math.floor(numIn('t2A') * 100) / 100; if (!(v >= .1)) return; if (v > S.bal + 1e-9) { tuBlackToast('Error', 'Insufficient balance'); return }
      Object.assign(DT, { tab: 'tr', sub: 'ton', to: TU2.to, amt: v, wd: null, sel: [], step: 'confirm', after: 'topup' }) }
    else { if (!TU.sel.length) return; Object.assign(DT, { tab: 'tr', sub: 'gift', to: TU2.to, wd: null, sel: TU.sel.slice(), step: 'confirm', after: 'topup' }) }
    dtRender(); openM('dtM');
  };
  tuSync();
  if (NET.on && !DEP.info) depInfo().catch(() => {});
};
ENTER.topup = tuRender;
openDeposit = () => { TU.t = 'ton'; go('topup') }; window.openDeposit = openDeposit;
// tasdiqlangandan keyin: videodagi qora xabar ("✓ Transferred / Sent 22.68 TON to Дима · 5685929121")
const _dtSend0 = dtSend;
dtSend = async function () {
  if (DT.after !== 'topup') return _dtSend0();
  const b = $id('dtOk'); if (b.disabled) return; b.disabled = true;
  try {
    if (DT.sub === 'ton') { await api('/api/transfer', { method: 'POST', body: { to: String(DT.to.id), kind: 'gram', amount: DT.amt } }); wSkip(() => setBal(-DT.amt)); tuBlackToast('Transferred', `Sent ${fmt2(DT.amt)} TON to ${DT.to.name} · ${DT.to.id}`) }
    else { let n = 0; for (const id of DT.sel) { const it = invGet(id); if (!it) continue; await api('/api/transfer', { method: 'POST', body: { to: String(DT.to.id), kind: 'gift', gift: { id: it.id, sh: GIFTS[it.g].sh, n: GIFTS[it.g].n, p: it.v, m: it.m, ms: it.ms } } }); wSkip(() => invDel([it.id])); n++ } TU.sel = []; tuBlackToast('Transferred', `Sent ${n} gift(s) to ${DT.to.name} · ${DT.to.id}`) }
    try { wPull(true) } catch (e) {} save(); closeM('dtM'); DT.after = null; tuRender();
  } catch (e) { b.disabled = false; closeM('dtM'); tuBlackToast('Error', /balance/i.test(e.message) ? 'Insufficient balance' : /not found/i.test(e.message) ? 'User not found' : e.message) }
};
$id('dtOk') || 0;
document.addEventListener('click', e => { const o = e.target.closest('#dtOk'); if (o && DT.after === 'topup') { e.stopImmediatePropagation(); dtSend() } }, true);
// header "+" va "Deposit" — Top Up Balance, TON tabi
document.addEventListener('click', e => { const p = e.target.closest('#hPill .plus, #hMain .depbtn, [data-dep]'); if (!p) return; e.stopImmediatePropagation(); e.preventDefault(); openDeposit() }, true);
})()

// =====================================================================
//  ROCKET — "Place bet" oynasi, Gifts tabi (409.mp4 10:25.5 kadri, 390 px o'lchovlar):
//  tanlangan sovg'a kartasi + Auto cashout + "Place bet in rocket"; pastda "Choose a different gift:" 3 ustunli to'r.
//  Bitta sovg'a tanlanadi (kadrda faqat bittasi belgilangan).
// =====================================================================
;(function () {
  const $id = id => document.getElementById(id), GBOT = 'buyernewss';
  const gbox = $id('btGift');
  gbox.innerHTML = `<div class="rg-hero" id="rgHero"></div><div class="rg-lbl">Choose a different gift:</div><div class="rg-grid" id="btGifts"></div><button class="mbtn hide" id="btGoG"></button>`;
  const head = $('#betM .mhead'); if (head) head.innerHTML = `Place bet<button class="mx rg-x" data-close><img src="assets/rocket/close.png" alt=""></button>`;
  const card = it => { const g = GIFTS[it.g]; return `<div class="rg-c ${BS.bt.gifts[0] === it.id ? 'sel' : ''}" data-id="${it.id}"><span class="rg-im">${GII(it)}</span><span class="rg-p">${fmt(it.v)}${GEM}</span><b>${esc(g.n)}</b>${it.m ? `<em><i></i>${esc(it.m)}</em>` : ''}</div>` };
  const drawG = () => {
    const grid = $id('btGifts'), hero = $id('rgHero');
    if (!S.inv.length) { hero.style.display = 'none'; $('#btGift .rg-lbl').style.display = 'none'; grid.innerHTML = `<div class="nogift"><b>No Gifts Available</b><p>Send gifts to <a class="lnk" href="https://t.me/${GBOT}">@${GBOT}</a> and play Rocket</p></div>`; return }
    hero.style.display = ''; $('#btGift .rg-lbl').style.display = '';
    const it = invGet(BS.bt.gifts[0]);
    $('#btGift .rg-lbl').textContent = it ? 'Choose a different gift:' : 'Choose a gift';   // 409.mp4 10:47.6 → 10:48.0
    if (!it) { hero.style.display = 'none'; grid.innerHTML = S.inv.map(card).join(''); return }
    const g = GIFTS[it.g];
    const on = $id('btAutoOn').checked;
    hero.innerHTML = `<div class="rg-top"><span class="rg-tile">${GII(it)}</span><div class="rg-inf"><b>${esc(g.n)}</b>${it.m ? `<em><i></i>${esc(it.m)}</em>` : ''}<span><img src="assets/rocket/ton.png" alt="">${fmt(it.v)}</span></div></div>
      <div class="rg-auto"><span>Auto cashout</span><label class="sw rg-sw"><input type="checkbox" id="rgAuto" ${on ? 'checked' : ''}><i></i></label></div>
      <div class="acrow" id="rgAutoW" style="${on ? '' : 'display:none'}"><button id="rgM">−</button><div class="inp"><input id="rgAutoV" type="number" value="${$id('btAuto').value}" step="0.1"><span>x</span></div><button id="rgP">+</button></div>
      <button class="rg-go" id="rgGo">Place bet in rocket</button>`;
    grid.innerHTML = S.inv.map(card).join('');
    $id('rgAuto').onchange = () => { $id('btAutoOn').checked = $id('rgAuto').checked; $id('rgAutoW').style.display = $id('rgAuto').checked ? '' : 'none'; hap('light') };
    $id('rgAutoV').oninput = () => { $id('btAuto').value = $id('rgAutoV').value };
    $id('rgM').onclick = () => { $id('rgAutoV').value = Math.max(1.01, (parseFloat($id('rgAutoV').value) || 2) - .1).toFixed(2); $id('rgAutoV').oninput() };
    $id('rgP').onclick = () => { $id('rgAutoV').value = ((parseFloat($id('rgAutoV').value) || 2) + .1).toFixed(2); $id('rgAutoV').oninput() };
    $id('rgGo').onclick = () => { if ($id('rgGo').disabled) return; $id('rgGo').disabled = true; setTimeout(() => { const b = $id('rgGo'); if (b) b.disabled = false }, 600); BS.bt.mode = 'gift'; $id('btGo').click() };
  };
  // TON tabi — 409.mp4 10:48.4: "Available balance", "Bet amount", markazlangan qiymat, "Place 400.00 TON Bet"
  const coin = $id('btCoin');
  coin.querySelector('.mrow span').textContent = 'Available balance';
  const lb = coin.querySelector('.lbl'); if (lb) lb.textContent = 'Bet amount';
  $id('btAmt').placeholder = '';
  const goTxt = () => { const v = parseFloat($id('btAmt').value) || 0; $id('btGo').textContent = `Place ${v.toFixed(2)} ${CUR} Bet` };
  const _inp = $id('btAmt').oninput; $id('btAmt').oninput = () => { _inp && _inp(); goTxt() };
  const _open = openBetModal;
  openBetModal = function () {
    _open(); goTxt();
    BS.bt.gifts = [];   // har ochilganda tanlov bo'sh (409.mp4 10:47.6)
    $id('btGifts').onclick = e => { const c = e.target.closest('.rg-c'); if (!c) return; BS.bt.gifts = [c.dataset.id]; hap('light'); drawG(); $('#betM .mbox').scrollTo({ top: 0, behavior: 'smooth' }) };
    const setT = t => { BS.bt.mode = t; $$('#btTabs button').forEach(b => b.classList.toggle('on', b.dataset.t === t)); $id('btCoin').style.display = t === 'coin' ? '' : 'none'; $id('btGift').style.display = t === 'gift' ? '' : 'none'; if (t === 'gift') drawG() };
    $$('#btTabs button').forEach(b => b.onclick = () => { setT(b.dataset.t); hap('light') });
    setT(BS.bt.mode);
  };
})();

// harakatli bannerlar: ba'zi WebView larda autoplay ishlamaydi — ekran ochilganda va birinchi teginishda majburan ijro
(function () {
  const playAll = () => document.querySelectorAll('video.bv, #playhub .hv video').forEach(v => { v.muted = true; v.playsInline = true; const p = v.play(); p && p.catch(() => {}) });
  const _g = window.go; window.go = go = function (id, np) { const r = _g(id, np); if (id === 'home' || id === 'playhub') setTimeout(playAll, 50); return r };
  ['touchstart', 'pointerdown', 'visibilitychange'].forEach(ev => document.addEventListener(ev, playAll, { passive: true }));
  setTimeout(playAll, 300);
})();

// =====================================================================
//  SPINS — 210132.mp4 (48–110 s) bo'yicha ko'rinish:
//  tushish → yutgan belgilar yonib uchqun bilan yorilib ketadi, qolganlar pastga tushadi, yangilari tepadan to'ladi (tumble);
//  tepada "Tumble Win ◆ X", markazda yashil "+X"; free spins — oltin ramka/oltin tangalar, "TOTAL WIN", "Free spins: N";
//  sotib olinganda "Congratulations! You have won 10 Free Spins" oynasi. To'lov serverdagidek (grid/wins/pay) — o'zgarmaydi.
// =====================================================================
(function () {
  const $id = id => document.getElementById(id), r2 = v => Math.round(v * 100) / 100;
  const box = document.querySelector('#spins .spbox'), grid = $id('sGrid');
  grid.insertAdjacentHTML('beforebegin', '<div class="sp-tw" id="spTw"></div>');
  $id('spBtn').insertAdjacentHTML('afterend', '<div class="sp-fs" id="spFs"></div>');
  const inpBox = $id('spBet').parentElement; inpBox.insertAdjacentHTML('afterbegin', '<small class="sp-twl">TOTAL WIN</small><b class="sp-twv" id="spTot"></b>');
  document.body.insertAdjacentHTML('beforeend', `<div class="modal sp-bon" id="spBonM"><div class="mbox"><small>BONUS</small><h3>Congratulations! You have won</h3><b id="spBonN">10</b><span>Free Spins</span><button class="btn-y" id="spBonGo">Get 10 Free Spins</button></div></div>`);
  let tot = 0;
  const sp = () => [0, 1, .7, .45][SP.spd] || 1;
  const sl = ms => sleep(ms * sp());
  const tok = (k, cls, st) => `<div class="tok ${cls || ''}" style="${st || ''}" data-k="${k}">${GI(SP_SYM[k])}</div>`;
  function gold() {
    const on = SP.free > 0 || box.classList.contains('fsx');
    box.classList.toggle('gold', on);
    $id('spFs').textContent = SP.free > 0 ? 'Free spins: ' + SP.free : ''; $id('spFs').classList.toggle('on', SP.free > 0);
    $id('spTot').innerHTML = `${fmt(tot)}`;
  }
  window.spGold = gold;
  function burst(t) {
    const r = t.getBoundingClientRect(), g = grid.getBoundingClientRect();
    for (let i = 0; i < 10; i++) {
      const p = document.createElement('i'); p.className = 'sp-pt'; const a = Math.random() * 6.28, d = 18 + Math.random() * 34;
      p.style.left = (r.left - g.left + r.width / 2) + 'px'; p.style.top = (r.top - g.top + r.height / 2) + 'px';
      p.style.setProperty('--dx', Math.cos(a) * d + 'px'); p.style.setProperty('--dy', Math.sin(a) * d + 'px');
      p.style.background = ['#7cf7c4', '#69b7ff', '#ffe27a', '#c58cff', '#fff'][i % 5];
      grid.appendChild(p); setTimeout(() => p.remove(), 700);
    }
  }
  const gemTok = v => `<div class="tok mg" data-k="-1"><img src="assets/mines2/tile_gem.png" alt=""><b>${v}x</b></div>`;
  const scTok = () => `<div class="tok sc" data-k="-2">${GI(byName('Plush Pepe'))}</div>`;
  function deco(ex) {   // ko'paytiruvchi toshlar va Pepe (scatter) — yutuq belgilarini almashtirmaydi
    if (!ex) return; const ch = grid.children;
    (ex.gems || []).forEach(gm => { const t = ch[gm.i]; if (t) t.outerHTML = gemTok(gm.v).replace('class="tok mg"', `class="tok mg ${t.classList.contains('drop') ? 'drop' : ''}" style="${t.getAttribute('style') || ''}"`) });
    (ex.sc || []).forEach(i => { const t = ch[i]; if (t) t.outerHTML = scTok().replace('class="tok sc"', `class="tok sc ${t.classList.contains('drop') ? 'drop' : ''}" style="${t.getAttribute('style') || ''}"`) });
  }
  window.spPresent = async function (g, wins, pay, ex) {
    const mulSum = ex && ex.gems && ex.gems.length ? ex.gems.reduce((a, b) => a + b.v, 0) : 1;
    grid.style.position = 'relative';
    $id('spTw').classList.remove('on');
    // 1) ustunlar bo'yicha tushish (chapdan o'ngga ketma-ket)
    grid.innerHTML = g.map((k, i) => tok(k, 'drop', `--sd:${.32 * sp()}s;animation-delay:${((i % 5) * .06 + Math.floor(i / 5) * .03) * sp()}s`)).join('');
    deco(ex);
    hap(); await sl(750);
    if (ex && ex.add) { $$('#sGrid .tok.sc').forEach(t => t.classList.add('win')); await sl(500); if (!ex.trig) spToast(`+${ex.add} free spins!`); hapN('success') }
    // tumble bosqichlari: serverdan (ex.steps) — har bosqich yangi yutuq berishi mumkin; bo'lmasa bitta bosqich (eski)
    const steps = ex && ex.steps && ex.steps.length ? ex.steps : (wins && wins.length && pay > 0 ? [{ wins, w: 1, grid: null }] : []);
    if (!steps.length || !(pay > 0)) { if (SP.free > 0 || box.classList.contains('gold')) gold(); return }
    const base = r2(pay / mulSum), wSum = steps.reduce((a, b) => a + (b.w || 0), 0) || 1;
    const keepGems = (ex && ex.gems || []).map(gm => ({ i: gm.i, v: gm.v }));
    let cur = g, acc = 0;
    for (let si = 0; si < steps.length; si++) {
      const st = steps[si], sw = st.wins, part = si === steps.length - 1 ? r2(base - acc) : r2(base * (st.w || 0) / wSum);
      acc = r2(acc + part);
      // 2) yutgan belgilar yonadi
      const W = [...grid.children].filter(t => sw.includes(+t.dataset.k));
      W.forEach(t => t.classList.add('win')); await sl(si ? 520 : 650);
      // markazda "+X" va tepada "Tumble Win" (yig'ilib boradi)
      const gr = grid.getBoundingClientRect(); let cx = 0, cy = 0; W.forEach(t => { const r = t.getBoundingClientRect(); cx += r.left + r.width / 2 - gr.left; cy += r.top + r.height / 2 - gr.top });
      const pl = document.createElement('div'); pl.className = 'sp-plus'; pl.innerHTML = `${GEM}+${fmt(part)}`; pl.style.left = cx / Math.max(1, W.length) + 'px'; pl.style.top = cy / Math.max(1, W.length) + 'px'; grid.appendChild(pl); setTimeout(() => pl.remove(), 1500);
      $id('spTw').innerHTML = `Tumble Win ${GEM}${fmt(acc)}`; $id('spTw').classList.add('on', 'bump'); setTimeout(() => $id('spTw').classList.remove('bump'), 400);
      // 3) yorilish
      W.forEach(t => { burst(t); t.classList.add('pop') }); hapN('success');
      await sl(380);
      // 4) qolganlar pastga, tepadan yangilari (server berganlari; bo'lmasa yutuq bermaydiganlar)
      const cnt = Array(9).fill(0); cur.forEach(k => { if (!sw.includes(k)) cnt[k]++ });
      const pick = () => { const ok = SP_SYM.map((_, k) => k).filter(k => !sw.includes(k) && cnt[k] < 7); const k = ok[Math.floor(Math.random() * ok.length)] ?? 0; cnt[k]++; return k };
      const ng = Array(25), fall = Array(25).fill(0);
      for (let c = 0; c < 5; c++) {
        const keep = []; for (let r = 4; r >= 0; r--) { const k = cur[r * 5 + c]; if (!sw.includes(k)) keep.push([k, r]) }
        let r = 4; keep.forEach(([k, r0]) => { ng[r * 5 + c] = k; fall[r * 5 + c] = r - r0; r-- });
        const n = r + 1; for (; r >= 0; r--) { ng[r * 5 + c] = st.grid ? st.grid[r * 5 + c] : pick(); fall[r * 5 + c] = n }
      }
      grid.innerHTML = ng.map((k, i) => fall[i] ? tok(k, 'fall', `--fy:${fall[i]};--sd:${(.22 + fall[i] * .05) * sp()}s;animation-delay:${(i % 5) * .03 * sp()}s`) : tok(k)).join('');
      keepGems.forEach(gm => { const t = grid.children[gm.i]; if (t) t.outerHTML = gemTok(gm.v) });   // toshlar joyida qoladi
      cur = ng; SP.grid = ng; await sl(600);
    }
    if (mulSum > 1) {   // toshlar yonadi, banner: base → base × N
      $$('#sGrid .tok.mg').forEach(t => t.classList.add('win')); hapN('success'); await sl(550);
      $id('spTw').innerHTML = `Tumble Win ${GEM}${fmt(pay)} <i>x${mulSum}</i>`; $id('spTw').classList.add('on', 'bump'); setTimeout(() => $id('spTw').classList.remove('bump'), 400);
      await sl(500);
    }
    tot = r2(tot + pay); if (SP.free > 0 || box.classList.contains('gold')) gold();
    await sl(200);
  };
  window.spToast = msg => { const e = document.createElement('div'); e.className = 'sp-toast'; e.innerHTML = `<i></i>${msg}`; document.getElementById('spins').appendChild(e); setTimeout(() => e.remove(), 2200) };
  window.spBonus = function (n, go) {
    $id('spBonN').textContent = n; $id('spBonGo').textContent = `Get ${n} Free Spins`;
    openM('spBonM'); hapN('success');
    $id('spBonGo').onclick = () => { closeM('spBonM'); tot = 0; box.classList.add('fsx'); gold(); go && go() };
  };
  // free spins tugaganda: oltin rejim 2 s turadi, keyin oddiy holat
  const ui0 = window.spUI || spUI;
  window.spUI = spUI = function () {
    const r = ui0.apply(this, arguments);
    if (SP.free > 0) gold();
    else if (box.classList.contains('fsx')) { gold(); setTimeout(() => { if (SP.free > 0) return; box.classList.remove('fsx', 'gold'); tot = 0; gold() }, 2200) }
    return r;
  };
})();
// 210132.mp4: Mines — Cash Out tugmasi va tikish qatori bitta qorong'i karta ichida, pastga yopishgan
(function () { const go = document.getElementById('m2Go'), row = document.getElementById('bb_mn'); if (!go || !row || go.parentElement.classList.contains('mx-dock')) return; const d = document.createElement('div'); d.className = 'mx-dock'; go.before(d); d.append(go, row) })();

// 210132.mp4 147–152 s: craft jarayoni — sahifa qorayadi, tanlangan sovg'alar qiyshiq kartalarda ekran chetlaridan
// aylanib slotlar markaziga uchadi, markazda yorug' shar va atrofida aylanayotgan kichik sovg'alar; tugma "Executing Craft..."
async function cfFly(F, G) {
  const gr = G.getBoundingClientRect(), cx = gr.left + gr.width / 2, cy = gr.top + gr.height / 2;
  const its = [...G.querySelectorAll('.cs3.f')].map(s => s.innerHTML.replace(/<i>[^<]*<\/i>/, ''));
  const btn = document.getElementById('c2Go'); if (btn) { btn.className = 'go3 cf3-go exe'; btn.innerHTML = `${typeof SPARK !== 'undefined' ? SPARK : ''}Executing Craft...` }
  const ov = document.createElement('div'); ov.className = 'cf-ov'; document.body.appendChild(ov);
  const orb = document.createElement('div'); orb.className = 'cf-orb'; orb.style.left = cx + 'px'; orb.style.top = cy + 'px';
  orb.innerHTML = '<i class="rg"></i>' + its.slice(0, 6).map((h, i) => `<span style="--a:${i * 360 / Math.min(6, its.length)}deg">${h}</span>`).join(''); document.body.appendChild(orb);
  const W = innerWidth, H = innerHeight, cards = [];
  its.forEach((h, i) => {
    const c = document.createElement('div'); c.className = 'cf-card'; c.innerHTML = h;
    const a = (i / its.length) * Math.PI * 2 + .6, R = Math.max(W, H) * .55;
    const x0 = cx + Math.cos(a) * R * .75, y0 = cy + Math.sin(a) * R * .55;
    c.style.left = x0 + 'px'; c.style.top = y0 + 'px'; document.body.appendChild(c); cards.push([c, a, R]);
  });
  hap('heavy');
  const t0 = performance.now(), D = 2300;
  await new Promise(res => {
    const st = now => {
      const k = Math.min(1, (now - t0) / D), e = k * k * (3 - 2 * k);
      cards.forEach(([c, a, R], i) => {
        const ang = a + e * 2.4, r = (1 - e) * R * .62 + 8;
        c.style.left = cx + Math.cos(ang) * r + 'px'; c.style.top = cy + Math.sin(ang) * r * .8 + 'px';
        c.style.transform = `translate(-50%,-50%) rotate(${20 + e * 340 + i * 17}deg) scale(${1 - e * .55})`; c.style.opacity = k > .9 ? (1 - k) * 10 : 1;
      });
      if (k > .45) orb.classList.add('on');
      if (k < 1) requestAnimationFrame(st); else res();
    };
    requestAnimationFrame(st);
  });
  cards.forEach(([c]) => c.remove()); hap('medium');
  await sleep(500);
  orb.classList.add('out'); ov.classList.add('out'); setTimeout(() => { orb.remove(); ov.remove() }, 400);
}

// 210132.mp4 127–131 s: Dice — natijalar tarixi (chiplar) slayder kartasining tepasida ("0 – 100" o'rnida),
// yutganda raqam pilli ustida yashil sovg'a pilli (yutuq qiymatidagi sovg'a nomi)
(function () {
  const h = document.getElementById('d2Hist'), rg = document.querySelector('#dice .dc3-rg');
  if (h && rg) { rg.replaceWith(h) }
  const P = document.getElementById('d2Pin'); if (P && !P.querySelector('.gf')) P.insertAdjacentHTML('afterbegin', '<em class="gf"></em>');
  window.d2GiftPill = v => {
    const e = document.querySelector('#d2Pin .gf'); if (!e) return;
    const g = v > 0 && typeof byPriceGift === 'function' ? byPriceGift(v) : null;
    e.innerHTML = g ? `${GI(g)}${esc(g.n)}` : ''; e.style.display = g ? '' : 'none';
  };
})();

// telefon skrinshoti (2026-12-04): o'yinchilar ostida "Waiting for other players to join." va "Hash:: eaa4a…e2255 ⧉"
(function () {
  const pl = document.getElementById('pvPl'); if (!pl) return;
  pl.insertAdjacentHTML('afterend', '<div class="pvwt" id="pvWt"></div>');
  const W = document.getElementById('pvWt');
  const draw = () => {
    const wait = PV.phase === 'wait' && (PV.pl || []).length < 2, h = PV.hash || '';
    const hs = h ? `${h.slice(0, 5)}...${h.slice(-5)}` : '';
    const k = (wait ? 1 : 0) + '|' + hs;
    if (W.dataset.k === k) return; W.dataset.k = k;
    W.innerHTML = (wait ? '<p>Waiting for other players to join.</p>' : '') + (hs ? `<button class="hs" type="button">Hash:: ${hs}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg></button>` : '');
    const b = W.querySelector('.hs'); if (b) b.onclick = () => { try { navigator.clipboard.writeText(h) } catch (e) {} toast('Copied') };
  };
  setInterval(() => { if (document.getElementById('pvp').classList.contains('on')) draw() }, 500);
})();

// =====================================================================
//  TvT — "Bet gifts" oynasi (ac3731e6: kartalar + "N gifts selected · summa" + Join Ice / Join Fire)
// =====================================================================
(function () {
const $id = i => document.getElementById(i), sumV = a => a.reduce((s, x) => s + (+x || 0), 0);
document.body.insertAdjacentHTML('beforeend', `<div class="modal sheet2 tvgm" id="tvGiftM"><div class="mbox"><div class="tvgh"><b>Bet gifts</b><button class="mx" data-close>✕</button></div>
  <div class="tvgg" id="tvgG"></div>
  <div class="tvgf"><div class="tvgs"><span id="tvgN">0 gifts selected</span><b id="tvgV"></b></div>
  <div class="tvgb"><button class="ji" data-tvg="ice"><img src="assets/hub2/ic_snow.png" alt="">Join Ice</button><button class="jf" data-tvg="fire"><img src="assets/hub2/ic_flame.png" alt="">Join Fire</button></div></div></div></div>`);
const TVG = { sel: [], o: null };
function tvgDraw() {
  const l = [...S.inv].sort((a, b) => b.v - a.v);
  $id('tvgG').innerHTML = l.length ? l.map(it => `<button class="tvgc ${TVG.sel.includes(it.id) ? 'on' : ''}" data-k="${it.id}"><i class="ck"></i><span class="im">${GII(it)}</span><b>${esc(GIFTS[it.g].n)}</b><em>${GEM}${fmt(it.v)}</em></button>`).join('')
    : `<div class="gp2e">Your backpack is empty<br><a data-go2="home">Open boxes</a> or <a data-go2="topup">deposit gifts</a></div>`;
  const tv = sumV(TVG.sel.map(id => invGet(id) ? invGet(id).v : 0)), n = TVG.sel.length;
  $id('tvgN').textContent = `${n} gift${n === 1 ? '' : 's'} selected`; $id('tvgV').innerHTML = `${GEM}${fmt(tv)}`;
  const mi = TV.ice.some(p => p.me), mf = TV.fire.some(p => p.me);
  $$('#tvGiftM [data-tvg]').forEach(b => { const t = b.dataset.tvg; b.classList.toggle('dim', !n || (t === 'ice' ? mf : mi)); b.lastChild.textContent = (t === 'ice' ? (mi ? 'Add to Ice' : 'Join Ice') : (mf ? 'Add to Fire' : 'Join Fire')) });
}
function tvGiftSheet(o) { TVG.o = o; TVG.sel = [...(o.sel || [])].filter(id => invGet(id)); tvgDraw(); openM('tvGiftM') }
$id('tvgG').onclick = e => {
  const a = e.target.closest('[data-go2]'); if (a) { closeM('tvGiftM'); go(a.dataset.go2); return }
  const c = e.target.closest('.tvgc'); if (!c) return; hap(); const id = c.dataset.k;
  TVG.sel = TVG.sel.includes(id) ? TVG.sel.filter(x => x !== id) : [...TVG.sel, id]; tvgDraw();
};
$$('#tvGiftM [data-tvg]').forEach(b => b.onclick = () => {
  if (b.classList.contains('dim')) { if (!TVG.sel.length) toast('Select gifts'); else toast("You're already on the other team"); return }
  closeM('tvGiftM'); TVG.o.done(TVG.sel);
  const tb = document.querySelector(`#tvt [data-team="${b.dataset.tvg}"]`); tb && tb.onclick();
});
{ const _pg = pickGifts; pickGifts = function (o) { if (cur === 'tvt' && o && o.multi && /bet/i.test(o.title || '')) return tvGiftSheet(o); return _pg(o) } }
})();
