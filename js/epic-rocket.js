window.ERK_ON = true;
// =====================================================================
//  ROCKET — Epic videosidan 1:1 (spec.md). O'yin mantig'i (RK, tikish, server) o'zgarmaydi,
//  faqat ko'rinish va vaqtlar shu fayldan.
//  O'lchangan vaqtlar (B video, 30 fps):
//    sanoq: har raqam 1000 ms (5→1), 1 dan 1000 ms keyin uchish
//    portlash: 0–170 ms olov yulduz, 170–330 ms oq-oltin yulduz, 330–830 ms oltin halqa (d 61→94 px) so'nadi
//    crash yozuvi: portlashdan 1100 ms keyin chiqadi, 1550 ms turadi
//    iz: uchishda #ded147 (7.5 px), crashda #c93346 (6.2 px)
// =====================================================================
(function () {
'use strict';
const T = { cnt: 5000, boom: [170, 330, 830], txtOn: 1125, txtOff: 99999 };   // 409.mp4: raqam portlashdan 996 ms keyin, keyingi raundgacha turadi
// portlash — 17 ta PNG kadr (409.mp4 643.548 s dan), har biri shu ms da almashadi
const BOOM_T = [0, 29, 51, 74, 95, 115, 128, 148, 162, 183, 203, 225, 246, 261, 284, 305, 342], BOOM_END = 375, BOOM_DELAY = 750;
const BOOM_IMG = BOOM_T.map((_, k) => { const im = new Image(); im.src = `assets/riki/rocket/boom_${String(k).padStart(2, '0')}.png`; return im });
const COUNT_COL = { 5: '#5fa3f6', 4: '#32d196', 3: '#f97b1b', 2: '#f77115', 1: '#ec4345' };   // 409.mp4 635.5–638.5 s
const TRAIL_FLY = '#ded147', TRAIL_CRASH = '#d64242';   // crash: 408.mp4 353.3 s
const Y0 = 224.4;   // kanvas sahifadan 6.4 px pastda — sahifada iz y = 230.8 (408.mp4 4:42)
// iz rangi — ko'paytiruvchiga qarab silliq (409.mp4 641.1–643.5 s; 408.mp4 346–352 s)
const TC = [[1, [0x24, 0xb1, 0x5f]], [1.07, [0x24, 0xb1, 0x5f]], [1.22, [0x26, 0xaa, 0x73]], [1.45, [0x2b, 0x9b, 0x8d]], [1.74, [0x31, 0x8d, 0xb3]], [1.98, [0x33, 0x81, 0xc4]], [2.29, [0x3c, 0x73, 0xdf]], [2.73, [0x48, 0x72, 0xe6]], [3.21, [0x52, 0x68, 0xdf]], [3.75, [0x5f, 0x63, 0xe2]], [4.35, [0x71, 0x5f, 0xe6]], [4.76, [0x75, 0x59, 0xdf]], [5.39, [0x84, 0x5a, 0xdc]], [6.08, [0x8f, 0x5d, 0xbb]], [6.82, [0x9c, 0x67, 0x98]], [7.62, [0xb3, 0x74, 0x7a]], [8.3, [0xbc, 0x7b, 0x58]], [8.78, [0xc9, 0x83, 0x48]], [9.6, [0xd4, 0x89, 0x24]], [10.04, [0xe1, 0x91, 0x10]], [13.12, [0xdf, 0x9f, 0x0d]], [41, [0xdf, 0xc5, 0x0c]]];   // 576.mp4: jonli chip chegarasi = iz rangi (31 kadr o'lchandi); 568.jpg 41x #da650c
function trailCol(m) { let j = 1; while (j < TC.length - 1 && TC[j][0] < m) j++; const [m0, c0] = TC[j - 1], [m1, c1] = TC[j], k = Math.max(0, Math.min(1, (m - m0) / (m1 - m0))); return '#' + c0.map((v, i) => Math.round(v + (c1[i] - v) * k).toString(16).padStart(2, '0')).join('') }
const TRAIL_COL = { red: '#c93346', grn: '#2fbf71', blu: '#4874e6', pur: '#1eba91', yel: '#ded147' };   // grn/blu: 409.mp4 10:55/10:59; yel: desktop 80x; pur: chip rangidan (UNCLEAR)
const W = 390, H = 300;
const P0 = [0, 218], PC = [230, 210], P2 = [W, 125];          // iz egri chizig'i (31, 36 kadrlar)
const bz = t => [(1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * PC[0] + t * t * P2[0], (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * PC[1] + t * t * P2[1]];
const chipCls = m => m < 1.2 ? 'red' : m < 2 ? 'grn' : m < 5 ? 'blu' : m < 10 ? 'pur' : 'yel';   // 408/409.mp4: 1.08 qizil, 1.20/1.52 yashil, 2.21/2.56/3.11 ko'k, 5.31/9.04 binafsha, 10.0/39.0 sariq
const txtCol = m => m < 1.2 ? '#ec434d' : m < 2 ? '#4181ef' : m < 10 ? '#21c35c' : '#e56d11';   // 1.20x/1.48x → #4181ef, 2.21x (408.mp4 5:02) → #21c35c, 80.03x → #e56d11 (UNCLEAR: 5–10 oralig'i)
const chipTxt = m => (m >= 10 ? m.toFixed(1) : m.toFixed(2)) + 'x';   // "11.3x", "3.11x"

const stage = document.getElementById('rkStage');
if (!stage) return;
stage.insertAdjacentHTML('beforeend', `<div id="erk"><canvas id="erkCv"></canvas><div id="erkG" class="off"></div>
  <div id="erkC"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47.9" fill="none" stroke="#202a4d" stroke-width="4.25"/><circle id="erkA" cx="50" cy="50" r="47.9" fill="none" stroke-width="4.25" stroke-linecap="round" stroke-dasharray="301" stroke-dashoffset="0"/></svg><b id="erkN">5</b><i class="halo"></i></div>
  <div id="erkT"></div><div id="erkH"></div></div>`);
const cv = document.getElementById('erkCv'), cx = cv.getContext('2d');
const G = document.getElementById('erkG'), C = document.getElementById('erkC'), A = document.getElementById('erkA'), N = document.getElementById('erkN'), TX = document.getElementById('erkT'), HI = document.getElementById('erkH');
const dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr;
let dsx = 1, dsy = 1, desktopWide = false;
function desktopCanvas() {
  desktopWide = document.documentElement.classList.contains('riki-desktop-client') && window.innerWidth >= 700;
  const w = stage.clientWidth || W, h = stage.clientHeight || H;
  const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
  if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
  dsx = w / W; dsy = h / H;
}

// yulduzlar (pastel nuqtalar)
const STAR_C = ['#d0bbd0', '#d6c4a6', '#d0d0d0', '#23d7a7', '#b4c5df'];
const stars = Array.from({ length: 14 }, () => ({ x: Math.random() * W, y: Math.random() * (H - 50), r: 2.0 + Math.random() * 3.0,   // 576.mp4: nuqta d 4–8 px   // 568.jpg: 6–9 × 14–22 px cho'zinchoq
  c: STAR_C[Math.floor(Math.random() * STAR_C.length)] }));

const desktopStars = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 2.2 + Math.random() * 2.4, c: STAR_C[Math.floor(Math.random() * STAR_C.length)] }));
const rkHeading = tf => Math.max(0, Math.min(82, (tf - 1.5) * 7.5)) + 8 * Math.sin(tf * 1.8) * Math.min(1, tf / 3);
let stAng = 0, trAng = 0, roundGift = null, lastRound = -1, lastPhase = '', boomAt = 0, tipX = 200, tipY = 144;
function pickGift() { const pool = (typeof GIFTS !== 'undefined' ? GIFTS : []).filter(g => g && g.p > 3); return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null }
function rkHide() { G.classList.add('off'); G.style.opacity = '0'; if (G._lot && !G._lot.isPaused) G._lot.pause() }
function setGift(g) { if (!g || G._g === g) return; G._g = g; G._n = null; G._lot && G._lot.destroy(); G._lot = null; G.classList.remove('lt'); G.innerHTML = GI(g).replace(/loading="lazy"/g, '') }
// 2026-12-03 11:14 yozuvi: har raundda boshqa Stellar Rocket MODELI uchadi (ko'k raketa, kristall kema, NLO, haydovchili, oltin…).
// Manba — Telegram/Fragment NFT animatsiyasi (Lottie): nft.fragment.com/gift/stellarrocket-<N>.lottie.json; N raund raqamidan.
// Yuklanmasa — oddiy Stellar Rocket rasmi qoladi.
// Stellar Rocket modellari — Telegram'ning o'z .tgs (vektor Lottie) fayllari, repo ichida (assets/rocket/m).
// webp 128 px edi → kattalashtirganda xira; .tgs vektor — har qanday o'lchamda tiniq.
const RK_MODELS = ['alien_pizza','astro_peach','baby_carrot','banana','bitcoin','black_wing','cardboard','checkered','chrome','clever_bird','doomsday','fireworks','first_step','fishing_cat','flower_power','green_jelly','gunship','hornet','jet_bike','jewels','knowledge','laika','lava_lamp','little_journey','lollipop','malfunction','mega_death','mission_uranus','neon_fuel','normandy','nostromo','pencil','pepelatz','planet_express','police_box','popsicle','rocket_plush','ruby_sparkle','silver_ride','sky_ghost','soap_bubbles','space_bot','space_veggie','squirrel','submarine','telegram','to_the_moon','unicorn','vintage_toy','worm_gun'];
const TGS = {};   // nom → Promise<animationData>
function loadTgs(nm) {
  if (TGS[nm]) return TGS[nm];
  return TGS[nm] = fetch(`assets/rocket/m/${nm}.tgs`).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => {
    const u = new Uint8Array(b);
    if (u[0] === 0x7b) return JSON.parse(new TextDecoder().decode(u));   // server o'zi ochib bergan bo'lsa
    if (u[0] === 0x1f && u[1] === 0x8b && window.DecompressionStream) return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
    throw 0;
  }).catch(e => { delete TGS[nm]; throw e });
}
const modelFor = round => RK_MODELS[Math.abs(Math.imul((round | 0) + 7, 2654435761)) % RK_MODELS.length];
function setRocketModel(round) {
  const nm = modelFor(round);
  if (G._n === nm) return; G._n = nm; G._g = 'lottie';
  const old = G._lot;
  if (!old) { const g = typeof byName === 'function' ? byName('Stellar Rocket') : null; G.innerHTML = g ? GI(g).replace(/loading="lazy"/g, '') : '' }
  if (!window.lottie) return;
  loadTgs(nm).then(data => {
    if (G._n !== nm) return;
    const box = document.createElement('div'); box.className = 'lot';
    const a = lottie.loadAnimation({ container: box, renderer: 'svg', loop: true, autoplay: true, animationData: data, rendererSettings: { preserveAspectRatio: 'xMidYMid meet' } });
    a.addEventListener('DOMLoaded', () => { if (G._n !== nm) { a.destroy(); return } G._lot && G._lot.destroy(); G.innerHTML = ''; G.appendChild(box); G._lot = a; G.classList.add('lt') });
    loadTgs(modelFor(round + 1)).catch(() => {});   // keyingi raund oldindan
  }).catch(() => {});
}

let lastFrame = 0, frozenFlight = null, lastVisualGift = null;
function draw(now) {
  if (cur !== 'rocket') return;
  const ph = RK.phase;
  if (RK.round !== lastRound) { lastRound = RK.round; roundGift = pickGift(); frozenFlight = null; lastVisualGift = null; lastPhase = ''; }
  if (ph === 'crash' && lastPhase !== 'crash') { boomAt = Number.isFinite(RK.crashAt) && RK.crashAt > 0 && RK.crashAt <= now ? RK.crashAt : now; frozenFlight = null; }
  lastPhase = ph;
  const dt = lastFrame ? Math.min(2, Math.max(0, (now-lastFrame)/16.667)) : 1; lastFrame=now;
  desktopCanvas();
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height);
  cx.setTransform(dpr * dsx, 0, 0, dpr * dsy, 0, 0);
  // yulduzlar: uchishda chapga suriladi
  const sp = ph === 'fly' ? 1.1 : .15;
  const starPool = desktopWide ? desktopStars : stars;
  const nst = S.gfx === 'low' ? 0 : S.gfx === 'high' ? starPool.length : desktopWide ? 42 : 8;   // GRAPHICS: High 12 / Medium 8 / Low 0 yulduz
  // 570/574.jpg: kutish/crash — dumaloq nuqtalar (d 5–11 px); 572/568.jpg: uchishda iz yo'nalishi bo'ylab cho'zilgan (3.23x qiya, 41x tik)
  const fly = ph === 'fly', ca = Math.cos(stAng), sa = Math.sin(stAng);
  starPool.slice(0, nst).forEach(s => {
    if (fly) { s.x -= ca * 1.6 * dt / dsx; s.y -= sa * 1.6 * dt / dsy } else s.x -= .15 * dt / dsx;
    if (s.x < -8) { s.x = W + 8; s.y = Math.random() * (H - 50) } if (s.y > H + 8) { s.y = -8; s.x = Math.random() * W } if (s.y < -8) { s.y = H + 8 }
    cx.fillStyle = s.c; cx.globalAlpha = .94; cx.beginPath(); cx.save(); cx.setTransform(dpr,0,0,dpr,0,0); cx.ellipse(s.x*dsx,s.y*dsy,s.r*(fly?2.1:1),s.r*(fly?.68:1),fly?stAng:0,0,Math.PI*2); cx.fill(); cx.restore(); });
  cx.globalAlpha = 1;
  // sanoq
  if (ph === 'wait') {
    const left = Math.max(0, (RK.waitEnd - now) / 1000), n = Math.min(5, Math.max(1, Math.ceil(left))), col = COUNT_COL[n];   // 409.mp4 634.61/635.67/636.61/637.67 → 638.61: har raqam 1000 ms
    if (N.textContent !== String(n)) { N.textContent=String(n); C.classList.remove('pop'); void C.offsetWidth; C.classList.add('pop'); } C.classList.add('on'); C.style.setProperty('--cc', col); A.style.stroke = col; A.style.strokeDashoffset = 301 * (1 - Math.max(0, Math.min(1,left - (n - 1))));   // yoy har raqamda to'ladi va 1 s da soat yo'nalishida bo'shaydi
    rkHide(); TX.classList.remove('on');
    return;
  }
  C.classList.remove('on');
  // iz — o'lchangan: chapdan y=313, uchi x = 21.6 + 18.3·(t−1.38)^1.06; x>60 dan keyin y = 312.8 − 4.61e-9·(x−60)^4.55 (408.mp4 7.95x kadri)
  const crashed = ph === 'crash';
  const m = crashed ? RK.crash : RK.m;
  const col = crashed ? TRAIL_CRASH : trailCol(m);
  const elapsed = Math.max(0, ((crashed ? boomAt : now) - RK.t0) / 1000);
  const tf = crashed ? (frozenFlight === null ? (frozenFlight = elapsed) : frozenFlight) : elapsed;
  const rawX = 21.6 + 18.3 * Math.pow(Math.max(0, tf - 1.38), 1.0424);
  const tx = Math.min(W - 8, rawX);   // 408.mp4 5:37–5:47 + 409.mp4 10:39–10:43, xato ≈1.7 px
  const riseLimit = Math.max(1,Y0 - 53);
  const yAt = x => { const rise=4.61e-9*Math.pow(Math.max(0,x-60),4.55); return Y0-riseLimit*Math.tanh(rise/riseLimit); };
  cx.lineCap = 'round'; cx.lineJoin = 'round';
  cx.setTransform(dpr,0,0,dpr,0,0);
  const path = () => { cx.beginPath(); cx.moveTo(Math.min(17,tx)*dsx,yAt(Math.min(17,tx))*dsy); for(let x=20;x<=tx;x+=3)cx.lineTo(x*dsx,yAt(x)*dsy); cx.lineTo(tx*dsx,yAt(tx)*dsy); };
  // 568.jpg: yadro ≈7.5 px yorqin, atrofida ≈20 px xira nur (rang 35% → 0)
  // nur — shadowBlur'siz (telefonda har kadrda blur qotishga sabab bo'lardi): 2 ta keng yarim shaffof chiziq
  path();
  if (crashed && now-boomAt<420 && tx>18) { const g=cx.createLinearGradient(17*dsx,0,Math.max(18,tx)*dsx,0); const edge=Math.max(0,1-(now-boomAt)/420); const base=trailCol(m); g.addColorStop(0,base);g.addColorStop(Math.max(0,edge-.13),base);g.addColorStop(edge,col);g.addColorStop(1,col);cx.strokeStyle=g; } else cx.strokeStyle=col;
  // Path coordinates follow the viewport, but stroke and glow remain in CSS pixels.
  const inkScale = Math.max(.85, Math.min(1.08, dsx));
  if (S.gfx !== 'low') { cx.save(); cx.globalAlpha=.48; cx.lineWidth=7*inkScale; cx.shadowColor=col; cx.shadowBlur=12*dpr*inkScale; cx.stroke(); cx.restore(); }
  cx.globalAlpha = 1; cx.lineWidth = 6.5*inkScale; cx.stroke();
  if (crashed) { const x=tx*dsx,y=yAt(tx)*dsy; cx.save(); if(S.gfx!=='low'){cx.shadowColor='#ed5050';cx.shadowBlur=14*dpr*inkScale;} cx.fillStyle='#ed5050';cx.beginPath();cx.arc(x,y,5.8*inkScale,0,Math.PI*2);cx.fill();cx.restore(); }
  if (!crashed) { const ty = yAt(tx)*dsy; cx.fillStyle = 'rgba(255,255,255,.35)'; cx.beginPath(); cx.arc(tx*dsx, ty, 9, 0, 7); cx.fill(); cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(tx*dsx, ty, 5, 0, 7); cx.fill() }
  trAng = Math.atan2(yAt(tx) - yAt(Math.max(17, tx - 4)), Math.min(4, tx - 17) || 1);
  stAng = -rkHeading(tf) * Math.PI / 180;   // 576.mp4: yulduz izlari raketa yo'nalishida (1.0x yotiq, 13x tik)
  cx.shadowBlur = 0;
  tipX = stage.clientWidth/2; tipY = stage.clientHeight*.50;   // sovg'a/raketa markazi — 408.mp4 4:56
  if (!crashed) {
    // 408.mp4 4:42 (tikishsiz): markazda Stellar Rocket sovg'asi; 4:56 (tikish bilan): mening yutug'imga mos sovg'a
    const mine = RK.my && !RK.my.out && typeof giftFor === 'function' ? (giftFor(RK.my.amt * RK.m) || {}).g : null;
    if (mine) setGift(mine); else setRocketModel(RK.round);
    G.classList.remove('off'); G.classList.toggle('rkt', !mine); if (G._lot && G._lot.isPaused) G._lot.play();
    // burilish — 11:14 yozuvi 114.6–124.0 s: ≈6.7°/s chiziqli, uchishdan 0.5 s keyin boshlanadi, ≈70° da to'xtaydi
    // 576.mp4 (3 raund, 2 fps): raketa yo'nalishi 1.00x da o'ngga (0°), ≈1.5 s dan ≈7.5°/s ko'tariladi, ≈82° da to'xtaydi,
    // ustiga ±8° sekin tebranish (80/92/104-kadrlar). .tgs modeli o'zi 45° qiya chizilgan → rotate(45° − yo'nalish).
    const hd = rkHeading(tf);
    G.style.left = '50%'; G.style.top = '50%';
    G.style.transform = `translate(-50%,-50%) translateY(${Math.sin(now/420)*2.5}px) rotate(${(45-hd).toFixed(1)}deg)`;
    G.style.opacity = Math.min(1, tf / .4).toFixed(2);   // 31-kadr: paydo bo'lishda xira
    TX.classList.remove('on');
  } else {
    rkHide();   // portlashda raketa darhol yo'qoladi
    const e = now - boomAt;
    boom(e - BOOM_DELAY, tipX, tipY);
    const show=e>=T.txtOn && e<T.txtOff;
    const value=Number(RK.crash);
    const label=Number.isFinite(value)?value.toFixed(2)+'x':'';
    if(TX.textContent!==label)TX.textContent=label;
    TX.style.color=txtCol(value);TX.classList.toggle('on',show&&!!label);
  }
}
function boom(e, x, y) {
  if (e < 0 || e >= BOOM_END) return; let k = 0; while (k < BOOM_T.length - 1 && BOOM_T[k + 1] <= e) k++;
  const im = BOOM_IMG[k]; if (!im.complete || !im.naturalWidth || e < 0) return;
  // sprite 210×210 px kadr (588 px video) → 139 px (390 px); markaz = sovg'a markazi
  const size = desktopWide ? 120 : stage.clientWidth*.30; cx.drawImage(im,x-size/2,y-size/2,size,size);
}
// ro'yxat, chiplar, tugma
let listAt = 0;
// 576.mp4: jonli chip rangi iz bilan bir xil, uzluksiz o'zgaradi; fon = shu rang ≈28% (#1a432c 1.07x, #263254 2.73x, #4f3915 10x)
function updateLiveChip(el,m){
  const colour=trailCol(m),rgb=[1,3,5].map(k=>parseInt(colour.slice(k,k+2),16));
  const bg='#'+rgb.map(v=>Math.round(25+(v-25)*.28).toString(16).padStart(2,'0')).join('');
  const label=m.toFixed(2)+'x'; if(el.textContent!==label)el.textContent=label;
  el.style.setProperty('--erk-chip-bg',bg);el.style.setProperty('--erk-chip-colour',colour);
}
const HIc={phase:'',signature:'',round:null,live:null},ROWS=new Map();
function setTxt(el,v){if(el._v!==v){el._v=v;el.innerHTML=v}}
function updateHistory(){
  const phase=RK.phase, round=String(RK.round);
  const values=(RK.hist||[]).map(Number).filter(v=>Number.isFinite(v)&&v>0).slice(0,14);
  const signature=values.join('|');
  if(HIc.phase!==phase||HIc.signature!==signature||HIc.round!==round){
    const animate=HIc.round!==null&&(HIc.phase!==phase||HIc.signature!==signature);
    const fragment=document.createDocumentFragment();
    HIc.live=null;
    if(phase==='wait'||phase==='fly'){
      const el=document.createElement('span');el.className=phase==='wait'?'bet':'live';
      if(phase==='wait')el.textContent='BET';else {HIc.live=el;updateLiveChip(el,Number(RK.m)||1);}
      fragment.appendChild(el);
    }
    for(const m of values){const el=document.createElement('span');el.className=chipCls(m);el.textContent=chipTxt(m);fragment.appendChild(el);}
    HI.replaceChildren(fragment);
    if(animate&&HI.firstElementChild)HI.firstElementChild.classList.add('erk-chip-in');
    HIc.phase=phase;HIc.signature=signature;HIc.round=round;
  }else if(phase==='fly'&&HIc.live)updateLiveChip(HIc.live,Number(RK.m)||1);
}
function ui(now){
  updateHistory();
  if(now-listAt<120)return;listAt=now;
  const L = document.getElementById('rkPl');
  const bets = [...RK.bets].sort((a, b) => (b.me ? 1 : 0) - (a.me ? 1 : 0) || b.amt - a.amt);
  if (!bets.length) { if (!L.querySelector('.rk0')) { ROWS.clear(); L.innerHTML = `<div class="noply rk0"><img src="assets/riki/rocket/noply.png" alt=""><b>No players yet</b><small>Wait for next round</small><em>• • •</em></div>` } }
  else {
    if (L.querySelector('.rk0')) L.innerHTML = '';
    const keep = new Set(), list = bets.slice(0, 100);
    list.forEach((b, i) => {
      const base = (b.me ? 'me|' : '') + (b.uid ?? b.name) + '|' + b.amt; let k=base; for(let n=1;keep.has(k);n++)k=base+'|'+n; keep.add(k);
      let r = ROWS.get(k);
      if (!r) { r = document.createElement('div'); r.innerHTML = `${avHTML(b.name)}<div class="nm"><b>${esc(b.name)}${b.bot ? ' <span class="bt">BOT</span>' : ''}</b><small></small></div><span class="v"></span><span class="gt"></span>`; r._s = r.querySelector('small'); r._v = r.querySelector('.v'); r._g = r.querySelector('.gt'); ROWS.set(k, r) }
      const lose = RK.phase === 'crash' && !b.out, m = b.out || (RK.phase === 'fly' ? RK.m : RK.phase === 'crash' ? RK.crash : 1);
      const val = b.out ? b.amt * b.out : b.amt * m, gg = typeof giftFor === 'function' ? (giftFor(val) || {}).g : null;
      const cls = 'er ' + (b.out ? 'w' : lose ? 'l' : ''); if (r.className !== cls) r.className = cls;
      setTxt(r._s, `${GEM}${fmt(b.amt)} ×${m.toFixed(2)}`); setTxt(r._v, `${GEM}${fmt(val)}`);
      const gk = gg ? gg.sh : ''; if (r._gk !== gk) { r._gk = gk; r._g.innerHTML = gg ? GI(gg) : '' }   // rasm faqat sovg'a almashganda
      if (L.children[i] !== r) L.insertBefore(r, L.children[i] || null);
    });
    for (const [k, r] of ROWS) if (!keep.has(k)) { r.remove(); ROWS.delete(k) }
    let mo = L.querySelector('.more'); const mt = bets.length > list.length ? `+${bets.length - list.length} more players` : '';
    if (mt) { if (!mo) { mo = document.createElement('div'); mo.className = 'more'; L.appendChild(mo) } if (mo.textContent !== mt) mo.textContent = mt } else if (mo) mo.remove();
  }
  const B = document.getElementById('rkBtn');
  // This renderer owns the button's appearance. Never alternate with the
  // legacy renderer, and do not rebuild unchanged labels on every tick.
  let cls = '', txt = 'Place bet', markup = null;
  if (RK.next && RK.phase !== 'wait') {
    cls = 'wait';
    markup = `Next round · ${g$(RK.next.amt)} <small style="opacity:.7;font-weight:600">tap to cancel</small>`;
  }
  else if (RK.my && !RK.my.out && RK.phase === 'fly') { cls = 'e-cash'; txt = 'Cash Out' }
  else if (RK.my && !RK.my.out && RK.phase === 'wait') { cls = 'e-grey'; txt = 'Waiting' }
  const buttonClass = ('bigbtn ' + cls).trim();
  if (B.className.trim() !== buttonClass) B.className = buttonClass;
  const labelKey = markup === null ? 'text:'+txt : 'html:'+markup;
  if (B._erkLabelKey !== labelKey) {
    if (markup === null) B.textContent = txt; else B.innerHTML = markup;
    B._erkLabelKey = labelKey;
  }
}
(function loop(now) { if (cur === 'rocket' && !document.hidden) { draw(now); ui(now); } else { lastFrame=0; } requestAnimationFrame(loop); })(performance.now());
// Local non-monetary practice only: reflect the existing click handler
// immediately and suppress accidental duplicate clicks.
const rkButton=document.getElementById('rkBtn');
const isPointsPractice=()=>typeof CFG!=='undefined' && /^(points?|practice points)$/i.test(String(CFG.CUR||'').trim()) && (LOCAL_POINTS_PREVIEW || (!CFG.API_URL && !new URLSearchParams(location.search).has('api'))) && (typeof NET==='undefined'||!NET.on);
let practiceClickUntil=0;
rkButton.addEventListener('click',event=>{
  if(!isPointsPractice())return;
  const now=performance.now();
  if(now<practiceClickUntil){event.preventDefault();event.stopImmediatePropagation();return;}
  if(RK.phase==='fly'&&RK.my&&!RK.my.out){
    practiceClickUntil=now+600;
    const round=RK.round,player=RK.my;
    queueMicrotask(()=>{if(isPointsPractice()&&RK.round===round&&player.out){listAt=-Infinity;ui(performance.now());}});
  }
},true);
// sarlavha: Rocket ekranida body.e-rk
const _go = window.go;
window.go = go = function (id, np) { _go(id, np); if (id !== 'rocket') rkHide(); document.body.classList.toggle('e-rk', id === 'rocket'); document.body.dataset.cur = id };
document.body.dataset.cur = typeof cur !== 'undefined' ? cur : 'home';
})();
