// =====================================================================
//  PvP Hub — PvP va TvT kartalari (Epic videosi bo'yicha, 2026-12-01)
//  app.js dagi pvHub() ni almashtiradi. Belgilar: index.html #pvphub (.ph2 / .th2)
// =====================================================================
(function () {
  const $id = id => document.getElementById(id);
  const TIMER = '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/></svg>';
  const TROPHY = ICO.trophy2 || ICO.trophy;
  const USERS = ICO.users;
  const SLOTS = 6;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const secs = end => Math.max(0, Math.ceil((end - Date.now()) / 1000));

  // ---------- TvT chok (Ice | Fire chegarasi) ----------
  const SEAM = [0, -7, 6, -9, 4, -5, 9, -6, 3, -8, 5, 0];   // zigzag (px, viewBox 400x140)
  let seamS = 50, seamT = 50, seamRaf = 0;
  function seamDraw() {
    const x0 = seamS * 4, n = SEAM.length - 1, pts = SEAM.map((dx, i) => [x0 + dx + (i / n - .5) * -10, i / n * 140]);
    const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    const fp = $id('thFirePath'), sp = $id('thSeam'), card = $id('thCard');
    if (fp) fp.setAttribute('d', line + ' L400 140 L400 0 Z');
    if (sp) sp.setAttribute('d', line);
    if (card) card.style.setProperty('--s', seamS.toFixed(2) + '%');
  }
  function seamTo(t, from) {
    seamT = clamp(t, 14, 86);
    if (from != null) seamS = from;
    if (seamRaf) return;
    const step = () => {
      const d = seamT - seamS;
      seamS += Math.abs(d) < .05 ? d : d * .075;
      seamDraw();
      seamRaf = Math.abs(seamT - seamS) > .01 ? requestAnimationFrame(step) : 0;
    };
    seamRaf = requestAnimationFrame(step);
  }

  // ---------- qiymat o'zgarsa — "bump" ----------
  const last = {};
  function setVal(id, html, raw) {
    const el = $id(id); if (!el) return;
    if (el.innerHTML !== html) {
      el.innerHTML = html;
      if (last[id] != null && raw > last[id]) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump') }
    }
    last[id] = raw;
  }

  // ---------- PvP kartasi ----------
  function pvCard() {
    const tot = pvTotal(), pl = [...PV.pl].sort((a, b) => b.amt - a.amt);
    let st;
    if (PV.phase === 'done' || (PV.phase === 'spin' && PV.winner && Date.now() >= (PV.spinEnd || 0)))
      st = PV.winner ? `${TROPHY}${esc(PV.winner.name)} won` : 'Finished';
    else if (PV.phase === 'spin') st = '<span class="dot"></span>Live';
    else if (PV.end) st = `${TIMER}Starts in ${secs(PV.end)}s`;
    else st = pl.length === 1 ? '1 more to start' : pl.length ? 'Waiting for players' : 'Waiting';
    $id('phStarts').innerHTML = st;

    const box = $id('phSlots'), key = pl.map(p => p.uid + ':' + p.amt).join('|') + '#' + pl.length;
    if (box.dataset.k !== key) {
      box.dataset.k = key;
      let h = '';
      const shown = pl.length > SLOTS ? pl.slice(0, SLOTS - 1) : pl;
      shown.forEach(p => { h += `<div class="ph2-sl f" style="--c:${p.c || '#8b5cf6'}">${pvAv(p)}${p.bot ? '<span class="bt">BOT</span>' : ''}<b>${esc(p.name)}</b></div>` });
      if (pl.length > SLOTS) h += `<div class="ph2-sl m">+${pl.length - SLOTS + 1}</div>`;
      for (let i = shown.length + (pl.length > SLOTS ? 1 : 0); i < SLOTS; i++) h += '<div class="ph2-sl e"></div>';
      box.innerHTML = h;
      let a = pl.slice(0, 3).map(p => `<span class="p">${pvAv(p)}</span>`).join('');
      for (let i = Math.min(3, pl.length); i < 3; i++) a += '<span></span>';
      $id('phAvs').innerHTML = a;
    }
    setVal('phPot', g$(tot), tot);
  }

  // ---------- TvT kartasi ----------
  function tvCard() {
    const it = tvSum('ice'), ft = tvSum('fire'), t = it + ft, ni = TV.ice.length, nf = TV.fire.length;
    let st;
    if (TV.phase === 'done' && TV.win) st = `${TROPHY}${TV.win === 'ice' ? 'Ice' : 'Fire'} wins`;
    else if (TV.phase !== 'wait') st = '<span class="dot"></span>Live';
    else if (TV.end) st = `${TIMER}Starts in ${secs(TV.end)}s`;
    else st = !ni && !nf ? 'Waiting for players' : !ni ? 'Waiting for Ice' : 'Waiting for Fire';
    $id('thSt').innerHTML = st;
    const chip = n => n ? `${USERS}${n}` : '';
    $id('thIn').innerHTML = chip(ni); $id('thFn').innerHTML = chip(nf);
    $id('thIx').textContent = it && ft ? 'x' + (t / it).toFixed(2) : '';
    $id('thFx').textContent = it && ft ? 'x' + (t / ft).toFixed(2) : '';
    setVal('thI', g$(it), it); setVal('thF', g$(ft), ft);
    const card = $id('thCard');
    card.classList.toggle('won-ice', TV.phase === 'done' && TV.win === 'ice');
    card.classList.toggle('won-fire', TV.phase === 'done' && TV.win === 'fire');
    seamTo(t > 0 ? it / t * 100 : 50);
  }

  window.pvHub = function () {
    try { pvCard() } catch (e) { console.warn('pvCard', e) }
    try { tvCard() } catch (e) { console.warn('tvCard', e) }
    $$('#pvphub [data-icon]').forEach(e => { if (!e.dataset.f) { e.innerHTML = ICO[e.dataset.icon] || ''; e.dataset.f = 1 } });
  };

  // Hub ochilganda: chok chapdan suzib keladi (videodagi kabi), soniyalar har 0.5 s yangilanadi
  const enter = ENTER.pvphub;
  ENTER.pvphub = function () {
    const r = enter && enter.apply(this, arguments);
    const it = tvSum('ice'), ft = tvSum('fire');
    seamS = 14; seamDraw(); seamTo(it + ft ? it / (it + ft) * 100 : 50, 14);
    pvHub();
    return r;
  };
  setInterval(() => { if (typeof cur !== 'undefined' && cur === 'pvphub') { pvCard(); tvCard() } }, 500);

  // Join tugmalari: karta bilan bir xil — o'yin ekraniga
  $$('#pvphub .ph2-join,#pvphub .th2-join').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation(); hap && hap('light'); go(b.closest('[data-go]').dataset.go);
  }));
  seamDraw();
})();

// =====================================================================
//  TvT o'yin ekrani: sarlavha yig'ilishi, g'olib rangi maydonni egallashi,
//  to'p urilganda halqa, taymer rangi
// =====================================================================
(function () {
  const $id = id => document.getElementById(id);
  const sec = $id('tvt'), ar = $id('tvArena');
  if (!sec || !ar) return;
  function sync() {
    const playing = TV.phase === 'play' || TV.phase === 'done';
    sec.classList.toggle('tvplay', playing);
    const ring = sec.querySelector('.ringc');
    if (ring) ring.classList.toggle('hot', TV.phase === 'wait' && TV.end > 0 && TV.end - Date.now() <= 5000);
  }
  setInterval(sync, 250);

  const play0 = window.tvPlay;
  window.tvPlay = async function (forced) {
    ar.classList.remove('w-ice', 'w-fire');
    sec.classList.add('tvplay');
    const r = await play0.apply(this, arguments);
    const w = TV.win;
    if (w) ar.classList.add('w-' + w);
    return r;
  };
  const reset0 = window.tvReset;
  window.tvReset = function () {
    ar.classList.remove('w-ice', 'w-fire'); sec.classList.remove('tvplay');
    return reset0.apply(this, arguments);
  };
  // devorga urilish: arena "hit" klassini oladi — to'p joyida halqa chiqadi
  new MutationObserver(() => {
    if (!ar.classList.contains('hit')) return;
    const b = $id('tvBall'); if (!b) return;
    const r = document.createElement('i'); r.className = 'tv2-ring'; r.style.left = b.style.left; r.style.top = b.style.top;
    ar.appendChild(r); setTimeout(() => r.remove(), 600);
  }).observe(ar, { attributes: true, attributeFilter: ['class'] });
})();
