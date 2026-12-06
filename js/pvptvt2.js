// Hub kartalari: ui-from-video dagi PNG kartalar (app.js pvHub) ishlatiladi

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
    if (TV.phase === 'wait' && (reveal || ar.classList.contains('tv-finish'))) clearReveal();
    sec.classList.toggle('tvplay', playing);
    const ring = sec.querySelector('.ringc');
    if (ring) ring.classList.toggle('hot', TV.phase === 'wait' && TV.end > 0 && TV.end - Date.now() <= 5000);
  }
  setInterval(sync, 250);
  // Winner reveal is presentation only: the game/server supplies the winner.
  const FILL_MS = 3000, HOLD_MS = 1570;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const layer = $id('tvWinnerSurface'), edgeGlow = $id('tvWinnerEdge');
  let reveal = null, pending = null, playingId = null, rShown = null;
  const key = value => String(value);
  const winnerOK = w => w === 'ice' || w === 'fire';

  function clearReveal() {
    if (reveal && reveal.animation) reveal.animation.cancel();
    if (reveal && reveal.edgeAnimation) reveal.edgeAnimation.cancel();
    if(edgeGlow)edgeGlow.style.removeProperty('left');
    reveal = null; pending = null;
    ar.querySelectorAll('.tv-hit-glow,.tv2-ring,.trail').forEach(el=>el.remove());
    ar.classList.remove('w-ice','w-fire','w-go','tv-finish','tv-finish-complete');
    if (layer) { layer.removeAttribute('data-winner'); layer.style.removeProperty('clip-path'); }
  }
  function beginReveal(id, winner) {
    if (!layer || !winnerOK(winner) || key(TV.game) !== key(id) || TV.phase !== 'done') return;
    if (reveal && reveal.id === key(id)) return;
    if (reveal && reveal.animation) reveal.animation.cancel();
    if (reveal && reveal.edgeAnimation) reveal.edgeAnimation.cancel();
    const width = ar.clientWidth || 390;
    const ice = $id('tvIce');
    const measured = ice ? ice.getBoundingClientRect().width : 0;
    const arenaWidth = ar.getBoundingClientRect().width || width;
    const ratio = Number.parseFloat(ice ? ice.style.getPropertyValue('--ip') : '');
    const edge = Math.max(0,Math.min(100,measured > 0 ? (measured - 54*arenaWidth/width)/arenaWidth*100 : Number.isFinite(ratio)?ratio:50));
    const isIce = winner === 'ice';
    const duration = reduced.matches ? 0 : FILL_MS;
    const polygon = x => {
      const a = x+'%', b = (x+(isIce?1.6:-1.6))+'%', d = (x+(isIce?-.8:.8))+'%';
      return isIce
        ? 'polygon(0 0,'+a+' 0,'+b+' 14%,'+d+' 28%,'+b+' 45%,'+a+' 61%,'+d+' 79%,'+b+' 91%,'+a+' 100%,0 100%)'
        : 'polygon('+a+' 0,100% 0,100% 100%,'+a+' 100%,'+b+' 91%,'+d+' 79%,'+a+' 61%,'+b+' 45%,'+d+' 28%,'+b+' 14%)';
    };
    const final = polygon(isIce ? 104 : -4);
    layer.dataset.winner = winner;
    $id('tvFinishIcePct').textContent = $id('tvIp').textContent;
    $id('tvFinishFirePct').textContent = $id('tvFp').textContent;
    layer.style.clipPath = duration ? polygon(edge) : final;
    if(edgeGlow)edgeGlow.style.left=edge+'%';
    ar.classList.remove('w-ice','w-fire','w-go');
    ar.classList.add('tv-finish');
    ar.classList.remove('tv-finish-complete');
    const state = { id:key(id), winner, start:performance.now(), duration, animation:null, edgeAnimation:null };
    reveal = state;
    function complete() {
      if (reveal !== state || key(TV.game) !== state.id || TV.phase !== 'done') return;
      layer.style.clipPath = 'inset(0)';
      if(edgeGlow)edgeGlow.style.left=(isIce?104:-4)+'%';
      ar.classList.add('tv-finish-complete');
    }
    if (duration && typeof layer.animate === 'function') {
      const anim = layer.animate([{clipPath:polygon(edge)},{clipPath:final}],{
        duration,easing:'cubic-bezier(.45,0,.35,1)',fill:'forwards'
      });
      state.animation = anim; anim.onfinish = complete;
      if(edgeGlow && typeof edgeGlow.animate === 'function') state.edgeAnimation=edgeGlow.animate([{left:edge+'%'},{left:(isIce?104:-4)+'%'}],{duration,easing:'cubic-bezier(.45,0,.35,1)',fill:'forwards'});
    } else complete();
  }
  function present(round) {
    if (!round || !reveal || reveal.id !== key(round.id) || rShown === reveal.id) return;
    if (typeof cur !== 'undefined' && cur !== 'tvt') return;
    if (performance.now()-reveal.start < reveal.duration+HOLD_MS) return;
    if (!ar.classList.contains('tv-finish-complete')) {
      layer.style.clipPath = 'inset(0)';
      ar.classList.add('tv-finish-complete');
    }
    if (typeof window.tvRound !== 'function') return;
    rShown = reveal.id; window.tvRound(round);
  }
  window.tvShowLive = function (d, pl) {
    if (!d || !winnerOK(d.win) || key(d.id) !== key(TV.game) || rShown === key(d.id)) return;
    if (TV.phase !== 'play' && TV.phase !== 'done') return;
    pending = {id:d.id,win:d.win,
      i:Math.round(pl.filter(p=>p.team==='ice').reduce((a,p)=>a+(+p.amt||0),0)*100)/100,
      f:Math.round(pl.filter(p=>p.team==='fire').reduce((a,p)=>a+(+p.amt||0),0)*100)/100,pl};
    if (TV.phase === 'done' && playingId !== key(d.id)) beginReveal(d.id,d.win);
  };
  setInterval(() => {
    if (TV.phase !== 'done' || !winnerOK(TV.win)) return;
    if (playingId === key(TV.game)) return;
    beginReveal(TV.game,TV.win);
    if (pending && key(pending.id) === key(TV.game)) { present(pending); return; }
    const all=TV.ice.map(p=>['ice',p]).concat(TV.fire.map(p=>['fire',p]));
    if (!all.length) return;
    const sum=t=>TV[t].reduce((a,p)=>a+(+p.amt||0),0);
    present({id:TV.game,win:TV.win,i:Math.round(sum('ice')*100)/100,f:Math.round(sum('fire')*100)/100,
      pl:all.map(([team,p])=>({name:p.name,photo:p.photo,bot:p.bot,me:!!p.me,team,amt:+p.amt||0}))});
  },100);

  const play0 = window.tvPlay;
  window.tvPlay = async function (forced) {
    clearReveal();
    const id = key(TV.game); playingId=id;
    sec.classList.add('tvplay');
    try { return await play0.apply(this,arguments); }
    finally {
      if (playingId === id) playingId=null;
      if (key(TV.game) === id && TV.phase === 'done') beginReveal(TV.game,TV.win);
    }
  };
  const reset0 = window.tvReset;
  window.tvReset = function () {
    playingId=null; clearReveal(); sec.classList.remove('tvplay');
    return reset0.apply(this,arguments);
  };
  // devorga urilish: arena "hit" klassini oladi — to'p joyida halqa chiqadi
  // The reference shows a short wall flare, not a ring at every class change.
  new MutationObserver(records => {
    if (TV.phase !== 'play' || reduced.matches || !sec.classList.contains('on') || document.hidden) return;
    if (!ar.classList.contains('hit') || !records.some(record=>!(record.oldValue||'').split(/\s+/).includes('hit'))) return;
    const b = $id('tvBall'); if (!b || b.classList.contains('chg')) return;
    const x=parseFloat(b.style.left), y=parseFloat(b.style.top), w=ar.clientWidth, h=ar.clientHeight;
    if (!Number.isFinite(x) || !Number.isFinite(y) || !w || !h) return;
    const distances=[x,w-x,y,h-y];
    const side=distances.indexOf(Math.min(...distances));
    const glow=document.createElement('i'); glow.className='tv-hit-glow '+['left','right','top','bottom'][side];
    glow.style.left=(side===0?0:side===1?w:x)+'px';
    glow.style.top=(side===2?0:side===3?h:y)+'px';
    glow.setAttribute('aria-hidden','true');
    ar.appendChild(glow);
    const remove=()=>glow.remove();
    glow.addEventListener('animationend',remove,{once:true});
    setTimeout(remove,700);
  }).observe(ar,{attributes:true,attributeFilter:['class'],attributeOldValue:true});
})();

// =====================================================================
//  PvP va TvT o'yinchilar qatorlari — Epic skrinshotlari bo'yicha:
//  NFT rasmlari (3 ta + "+N"), TON chipi, foiz, jami
// =====================================================================
(function () {
  const $id = id => document.getElementById(id);
  const nftThumb = it => `<span class="nt2">${it && GIFTS[it.g] ? GII(it) : ''}</span>`;
  function stakeChips(p, items) {
    items = [...(items || [])].sort((a, b) => (b.v || 0) - (a.v || 0));
    let h = items.slice(0, 3).map(nftThumb).join('');
    if (items.length > 3) h += `<span class="nt2 more">+${items.length - 3}</span>`;
    const ton = +(p.ton != null ? p.ton : (items.length ? 0 : p.amt)) || 0;
    if (ton > 0) h += `<span class="tc2">${g$(ton)}</span>`;
    return h;
  }

  // ---------- PvP ----------
  const pv0 = window.pvRender;
  const seenPreviewPlayers = new Set();
  let seenPreviewRound = null;
  window.PV_ROWS2 = true;   // app.js dagi eski #pvPl chizishini o'chiradi (aks holda har tikda NFT rasmlari qayta yuklanib, bo'sh plitka ko'rinardi)
  window.pvRender = function () {
    const r = pv0.apply(this, arguments);
    try {
      const tot = pvTotal() || 1, pl = [...PV.pl].sort((a, b) => b.amt - a.amt);
      const key = JSON.stringify([PV.phase,PV.winner && PV.winner.uid,pl.map(p => [p.uid,p.name,p.amt,p.c,p.me,p.bot,p.photo,p.ton,p.gifts])]);
      const box = $id('pvPl');
      if (box && (box.dataset.k2 !== key || !box.querySelector('.vrow2,.vwait'))) {
        box.dataset.k2 = key;
        if (seenPreviewRound !== PV.game) { seenPreviewPlayers.clear(); seenPreviewRound = PV.game; }
        const isNew = p => LOCAL_POINTS_PREVIEW && !seenPreviewPlayers.has(String(p.uid ?? p.name));
        box.innerHTML = pl.map(p => `<div class="vrow2 ${isNew(p) ? 'v6-row-in' : ''} ${PV.winner === p && PV.phase === 'done' ? 'w' : ''}" style="--c:${p.c || '#8b5cf6'}">
          ${pvAv(p)}<div class="vi"><b>${esc(p.name)}${p.bot ? '<span class="bt2">BOT</span>' : ''}${p.me ? '<span class="bt2 you">YOU</span>' : ''}</b>
          <div class="vch">${stakeChips(p, p.gifts)}</div></div>
          <div class="vr"><b>${(p.amt / tot * 100).toFixed(1)}%</b><small>${fmt(p.amt)}${GEM}</small></div></div>`).join('')
          + (!pl.length ? `<div class="vwait pb">Place Bet</div>` : '');   // 409.mp4 10:18: bo'sh ro'yxatda faqat xira "Place Bet"; 1 o'yinchida qo'shimcha matn yo'q (9:36)
        if (LOCAL_POINTS_PREVIEW) pl.forEach(p => seenPreviewPlayers.add(String(p.uid ?? p.name)));
      }
    } catch (e) { console.warn('pv rows', e) }
    return r;
  };

  // ---------- TvT ----------
  const tv0 = window.tvRender;
  // The modern roster owns its DOM in preview. Avoid legacy redraw on every tick.
  if (LOCAL_POINTS_PREVIEW) window.TV_ROWS2 = true;
  window.tvRender = function () {
    const r = tv0.apply(this, arguments);
    try {
      const rows = [];
      ['ice', 'fire'].forEach(t => { if (TV.filter === 'all' || TV.filter === t) TV[t].forEach(p => rows.push([t, p])) });
      rows.sort((a, b) => (!!b[1].me - !!a[1].me) || b[1].amt - a[1].amt);   // 409.mp4 9:19: o'z qatori tepada, keyin summa bo'yicha
      const key = JSON.stringify([TV.filter,tvSum('ice'),tvSum('fire'),rows.map(([t,p]) => [t,p.uid,p.name,p.amt,p.me,p.bot,p.photo,p.ton,p.items,p.gifts])]);
      const box = $id('tvRows');
      if (box && (box.dataset.k2 !== key || (rows.length && !box.querySelector('.trow2')))) {
        box.dataset.k2 = key;
        box.innerHTML = rows.map(([t, p]) => {
          const ts = tvSum(t) || 1;
          return `<div class="trow2 t-${t} ${p.me ? 'me' : ''}"><span class="tav">${pvAv(p)}<i class="tb2 t-${t}">${ICO[t === 'ice' ? 'snow' : 'flame']}</i></span>
            <div class="ti"><b>${esc(p.name)}${p.bot ? '<span class="bt2">BOT</span>' : ''}${p.me ? '<span class="bt2 you">YOU</span>' : ''}</b><small>${+(p.amt / ts * 100).toFixed(1)}% of ${t === 'ice' ? 'Ice' : 'Fire'}</small></div>
            <div class="tch">${stakeChips(p, p.items || (p.gifts || []).map(g => ({ g, v: 0 })))}</div><span class="tt2">${g$(p.amt)}</span></div>`;
        }).join('') || '<div class="empty">Waiting for players</div>';
        box.classList.toggle('none', !rows.length);
      }
      // maydon burchaklari: jamoa avatarlari (3 ta + "+N")
      const stack = (arr, right) => {
        const a = [...arr].sort((x, y) => y.amt - x.amt), n = right ? 3 : 1;
        const more = a.length > n ? `<span class="mo2">+${a.length - n}</span>` : '';
        const av = a.slice(0, n).map(p => pvAv(p)).join('');
        return right ? more + av : av + more;
      };
      const ia = $id('tvIav'), fa = $id('tvFav');
      const updateStack=(el,markup)=>{if(el && el._pvtStack!==markup){el.innerHTML=markup;el._pvtStack=markup;}};
      updateStack(ia,stack(TV.ice,false));
      updateStack(fa,stack(TV.fire,true));
    } catch (e) { console.warn('tv rows', e) }
    return r;
  };
})();

// =====================================================================
//  PvP: "Winner" / "Game details" oynasi — Epic kabi:
//  g'olib, Rewards, Players (n), Provably Fair Verification (Verify Now)
// =====================================================================
(function () {
  const $id = id => document.getElementById(id);
  const CPY = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';
  const SHD = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>';
  const LCK = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
  const CHV = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>';
  const DL = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>';
  document.body.insertAdjacentHTML('beforeend', `<div class="modal sheet2" id="gdM"><div class="mbox gd2"><div class="gd2-h"><div><b id="gdT">Winner</b><small id="gdS"></small></div><button class="gd2-x" data-close>✕</button></div><div class="gd2-b" id="gdB"></div></div></div>`);
  const M = $id('gdM');
  M.addEventListener('click', e => { if (e.target === M || e.target.closest('[data-close]')) closeM('gdM') });

  const isMe = uid => String(uid) === String(TGU.id || 0);
  const item = x => { const g = GBS[x.sh] || GBN[x.n]; return g ? { g: g.i, v: +x.p || g.p, m: x.m || null, ms: x.ms || null } : null };
  const mono = (t, cls) => `<div class="gd2-mono ${cls || ''}"><span>${esc(t || '—')}</span><button class="gd2-cp" data-cp="${esc(t || '')}">${CPY}</button></div>`;
  async function sha(t) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  }
  async function verify(h) {
    const pl = h.pl || [], tot = pl.reduce((s, p) => s + (+p.amt || 0), 0) || 1;
    const okHash = (await sha(h.seed)) === h.hash;
    const hx = await sha(h.seed + ':' + pl.map(p => p.cs || '').join(','));
    const roll = parseInt(hx.slice(0, 13), 16) / Math.pow(16, 13) * 100;
    let r = roll, w = pl[pl.length - 1];
    for (const p of pl) { const sh = (+p.amt || 0) / tot * 100; if (r < sh) { w = p; break } r -= sh }
    return { okHash, roll, w, ok: okHash && w && w.uid === h.wuid };
  }

  window.pvGameSheet = function (h, title) {
    if (!h) return;
    const pl = h.pl || [], tot = h.tot || pl.reduce((s, p) => s + (+p.amt || 0), 0) || 1;
    const w = pl.find(p => p.uid === h.wuid) || { name: h.n, photo: h.photo, amt: tot * (h.ch || 0) / 100 };
    const items = pl.flatMap(p => (p.gifts || []).map(item).filter(Boolean)).sort((a, b) => b.v - a.v);
    const cards = (h.ton > 0 ? [`<div class="gd2-rw gram"><em>${fmt(h.ton)}${GEM}</em><div class="ic">${GEM.replace('class="gem"', 'class="gem" style="width:64px;height:64px"')}</div><div class="ft"><span class="lb t">${CFG.CUR || "GRAM"} Prize</span><b>${CFG.CUR || "GRAM"}</b></div></div>`] : [])
      .concat(items.map(it => `<div class="gd2-rw"><em>${fmt(it.v)}${GEM}</em><div class="ic">${GII(it)}</div><div class="ft"><span class="lb">${it.m ? esc(it.m) : 'Random'}</span><b>${esc(GIFTS[it.g].n)}</b></div></div>`));
    const sorted = [...pl].sort((a, b) => (b.uid === h.wuid) - (a.uid === h.wuid) || b.amt - a.amt);
    const rows = sorted.map(p => {
      const win = p.uid === h.wuid, its = (p.gifts || []).map(item).filter(Boolean);
      let ch = its.slice(0, 3).map(it => `<span class="nt2">${GII(it)}</span>`).join('') + (its.length > 3 ? `<span class="nt2 more">+${its.length - 3}</span>` : '');
      if ((+p.ton || 0) > 0 || !its.length) ch += `<span class="tc2">${g$(+p.ton || p.amt)}</span>`;
      return `<div class="vrow2 ${win ? 'win' : ''}" style="--c:${win ? '#f5b819' : '#f5b819'}">${pvAv({ name: p.name, photo: p.photo })}<div class="vi"><b>${esc(p.name)}${p.bot ? '<span class="bt2">BOT</span>' : ''}${win ? '<span class="wn2">🏆 WINNER</span>' : ''}${isMe(p.uid) ? '<span class="bt2 you">YOU</span>' : ''}</b><div class="vch">${ch}</div></div>
        <div class="vr"><b>${((+p.amt || 0) / tot * 100).toFixed(1)}%</b><small>${fmt(p.amt)}${GEM}</small></div></div>`;
    }).join('');
    const fair = h.seed ? `<div class="gd2-acc" id="gdPF"><button class="gd2-ah"><span class="gd2-ai g">${SHD}</span>Provably Fair Verification<span class="gd2-vf" id="gdVf">Verified ✓</span><i>${CHV}</i></button>
      <div class="gd2-ab">
        <small class="gd2-lb">${LCK}Server Hash (Pre-committed)</small>${mono(h.hash, 'p')}
        <small class="gd2-lb">${LCK}Server Seed (Revealed After Game)</small>${mono(h.seed, 'g')}
        <small class="gd2-lb">Client Seeds (${pl.length} players)</small><div class="gd2-mono c"><span>${pl.map(p => esc(p.cs || '—')).join(',<br>')}</span></div>
        <div class="gd2-how"><b>${SHD}How Verification Works</b><ol>
          <li>Server creates <b>random seed</b> and publishes <b>hash</b> before game starts</li>
          <li>Each player gets unique <b>client seed</b> when placing bet</li>
          <li>After game: combine server seed + all client seeds</li>
          <li>Result = cryptographic hash → determines winner</li>
          <li><b>No one can cheat:</b> Server can't predict (client seeds unknown), players can't manipulate (server seed unknown)</li></ol></div>
        <div class="gd2-vb"><button class="gd2-go" id="gdGo">✓ Verify Now</button><button class="gd2-dl" id="gdDl">${DL}</button></div>
        <div class="gd2-res" id="gdRes"></div>
      </div></div>` : '';
    $id('gdT').textContent = title || 'Game details';
    $id('gdS').textContent = 'Game #' + h.id;
    const wMe = (w.uid != null && isMe(w.uid)) || w.me, prize = (+h.ton || 0) + items.reduce((a, it) => a + (+it.v || 0), 0) || tot;   // 409.mp4 10:14: o'zi yutsa "You", summa = sovrin (403.58 → 402.92)
    $id('gdB').innerHTML = `<div class="gd2-win">${pvAv({ name: w.name, photo: w.photo })}<div class="n"><b>${wMe ? 'You' : esc(w.name)}</b><small>Winner</small></div><div class="r"><span>${g$(prize)}</span><small>${(h.ch != null ? +h.ch : (w.amt / tot * 100)).toFixed(1)}% chance</small></div></div>
      <div class="gd2-sec"><b>Rewards</b><small>${items.length + (h.ton > 0 ? 1 : 0)} items</small></div><div class="gd2-rws">${cards.join('') || '<div class="empty">—</div>'}</div>
      <div class="gd2-acc on" id="gdPl"><button class="gd2-ah"><span class="gd2-ai">${ICO.users}</span>Players (${pl.length})<i>${CHV}</i></button><div class="gd2-ab">${rows || '<div class="empty">No player data</div>'}</div></div>
      ${fair}`;
    $id('gdM').classList.toggle('wmode', title === 'Winner');   // 409.mp4 10:14: raund oxiridagi "Winner" oynasida faqat g'olib + Rewards
    $$('#gdB .gd2-ah').forEach(b => b.onclick = () => b.parentElement.classList.toggle('on'));
    $$('#gdB [data-cp]').forEach(b => b.onclick = e => { e.stopPropagation(); try { navigator.clipboard.writeText(b.dataset.cp); toast('Copied') } catch (er) {} });
    const go = $id('gdGo');
    if (go) {
      verify(h).then(v => { if (!v.ok) { const f = $id('gdVf'); f.textContent = 'Not verified'; f.classList.add('bad') } }).catch(() => {});
      go.onclick = async () => {
        go.disabled = true; go.textContent = 'Verifying…';
        try {
          const v = await verify(h);
          $id('gdRes').innerHTML = `<div class="gd2-rr"><small>Random Result</small><b>${v.roll.toFixed(4)}</b></div><div class="gd2-rr"><small>Winner</small><b>${esc(v.w ? v.w.name : '—')}</b></div>
            <div class="gd2-ok ${v.ok ? '' : 'bad'}">${v.ok ? '✓ Verified: the hash matches the server seed and the roll picks ' + esc(v.w.name) : '✕ Verification failed'}</div>`;
          go.textContent = v.ok ? '✓ Verified' : '✕ Failed'; go.classList.toggle('bad', !v.ok);
        } catch (e) { go.textContent = 'Verify Now'; go.disabled = false; toast('Verification is not available here') }
      };
      $id('gdDl').onclick = () => {
        const blob = new Blob([JSON.stringify({ game: h.id, hash: h.hash, seed: h.seed, players: pl.map(p => ({ name: p.name, amt: p.amt, clientSeed: p.cs })), roll: h.fr, winner: w.name }, null, 2)], { type: 'application/json' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `pvp-${h.id}.json`; a.click();
      };
    }
    ['pvWM', 'rdM'].forEach(id => { if ($id(id)) closeM(id) });
    openM('gdM');
  };

  // PvP tarixidagi qatorni bosish — shu oyna ("Game details")
  document.addEventListener('click', e => {
    const r = e.target.closest && e.target.closest('#pfB .lhr');
    if (!r || !/PvP/i.test(($id('pfT') || {}).textContent || '')) return;
    e.stopPropagation(); e.preventDefault();
    const h = (S.pvHist || [])[+r.dataset.i]; if (h) pvGameSheet(h, 'Game details');
  }, true);

  // Raund tugagach — PvP ekranida turganlarning hammasiga "Winner" oynasi
  let shown = 0;
  setInterval(() => {
    if (typeof cur === 'undefined' || cur !== 'pvp' || PV.phase === 'wait' || !PV.game || shown === PV.game) return;
    if (PV.spinEnd && Date.now() < PV.spinEnd) return;   // 409.mp4: oyna aylanish boshidan +10.1 s da (spinEnd)
    const h = (S.pvHist || []).find(x => x.id === PV.game);
    if (!h) return;
    shown = PV.game;
    const r = $id('resOv'); if (r) r.classList.remove('on');
    pvGameSheet(h, 'Winner');
  }, 300);
})();

// Anonymous mode oynasi: "Your secret identity" — hayvon avatari + nom
(function () {
  const nm = document.getElementById('anNm'); if (!nm) return;
  const card = nm.closest('.an-id'), ai = card && card.querySelector('.ai'), p = card && card.querySelector('p');
  const orig = ai ? ai.innerHTML : '';
  const upd = () => {
    const svg = window.anonAvatar && window.anonAvatar(nm.textContent.trim());
    if (svg) { ai.classList.add('anv2'); ai.innerHTML = svg + `<i class="spy">${window.ANON_SPY}</i>`; if (p) p.textContent = 'Other players see you under this name.' }
    else { ai.classList.remove('anv2'); ai.innerHTML = orig; if (p) p.textContent = 'Turn the mode on to get a secret name and avatar.' }
  };
  new MutationObserver(upd).observe(nm, { childList: true, characterData: true, subtree: true }); upd();
})();

// g'ildirak masshtabi: 390 px = 1
(function () { const f = () => document.documentElement.style.setProperty('--pvk', (1 + Math.max(0, Math.min(innerWidth, 600) - 390) / 390 * .66).toFixed(4)); f(); addEventListener('resize', f) })();

// =====================================================================
//  PvP g'ildiragi — 2026-12-03 yozuvi (72–94 s): 11 katak (32.7°), kutishda soat yo'nalishida 16.7°/s aylanadi,
//  LIVE boshlanganda ~0.5 s da sekinlashib to'xtaydi. O'yinchilar katakka qo'shilish tartibida, keyingisi oldingisidan
//  32.7° chapda (yuqoriroq); naqsh har max(6, N) katakda takrorlanadi (6 ta bo'sh/to'la katak, 78.0 → 80.0 s).
// =====================================================================
(function () {
  const STEP = 360 / 11, W = 16.7, R = 134.2;
  let th0 = 30, last = performance.now(), w = 0, sig = '', dirty = true, pl = [];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const ring = document.getElementById('pvRing'); if (!ring) return;
  const els = new Map();
  const tileHTML = p => {
    if (!p) return `<img class="tbg" src="assets/pvp/tile_empty.png" alt=""><span class="ph">${esc((CFG.BRAND || 'RIKI').toUpperCase())}<br>GIFT</span>`;
    const gf = p.gifts && p.gifts.length ? [...p.gifts].sort((x, y) => (y.p || y.v || 0) - (x.p || x.v || 0))[0] : null;
    return `<img class="tbg" src="assets/pvp/tile_empty.png" alt="">${gf ? GI(gf) : '<img class="gem pvt-gram-original" src="assets/epic2/gram.png" alt="" draggable="false">' }<b>${fmt(p.amt)}</b>`;
  };
  window.pvRingData = function () { dirty = true };   // app.js har chizishda ma'lumot yangilanganini bildiradi
  function frame(now) {
    const dt = Math.min(.1, (now - last) / 1000); last = now;
    if (document.hidden || !ring.closest('.screen.on')) { w = 0; requestAnimationFrame(frame); return; }
    const target = (!reducedMotion.matches && typeof PV !== 'undefined' && PV.phase === 'wait') ? W : 0;
    w += (target - w) * Math.min(1, dt / .17);   // ≈0.5 s da to'xtaydi (89.5→90.0 s)
    if (Math.abs(w) < .05 && !target) w = 0;
    th0 -= w * dt;
    if (Math.abs(th0) > 36000) { th0 %= 360; els.forEach(e=>e.remove()); els.clear(); }
    if (dirty) {
      dirty = false;
      pl = (typeof PV !== 'undefined' ? PV.pl : []) || [];
      const nextSig = JSON.stringify(pl.map(p => [p.name,p.amt,p.c,(p.gifts || []).map(g => [g.g,g.i,g.m,g.ms,g.v,g.p])]));
      if (nextSig !== sig) { sig = nextSig; els.forEach(e => e.remove()); els.clear(); }
    }
    const P = Math.max(6, pl.length);
    // ko'rinadigan oraliq: θ ∈ [-60°, 240°]
    const kMin = Math.ceil((-60 - th0) / STEP), kMax = Math.floor((240 - th0) / STEP);
    for (const [k, e] of els) if (k < kMin || k > kMax) { e.remove(); els.delete(k) }
    for (let k = kMin; k <= kMax; k++) {
      let e = els.get(k);
      const idx = ((k % P) + P) % P, p = pl[idx];
      if (!e) { e = document.createElement('div'); e.className = 'atile ' + (p ? 'f' : 'e'); if (p) e.style.setProperty('--c', p.c); e.innerHTML = tileHTML(p); ring.appendChild(e); els.set(k, e) }
      const th = th0 + k * STEP;
      e.style.transform = `rotate(${(90 - th).toFixed(2)}deg) translateY(-${R}px)`;
    }
    ring.classList.remove('idle');
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

// =====================================================================
//  PvP Hub kartasi: LIVE da o'yinchi plitkalari chapga oqadi — 2026-12-03 yozuvi 19.8–31.6 s:
//  tezlik 335 kadr px/s = 265 css px/s, oxirgi ≈1.6 s da sekinlashib g'olib markazda to'xtaydi;
//  32.6 s: qolganlar xiralashadi (≈0.3), yuqori o'ngda "🏆 <g'olib> won" (#1b1034).
// =====================================================================
(function () {
  const V = 265, DEC = 1600;
  let run = null;
  const slot = p => { const tot = pvTotal() || 1, pc = p.amt / tot * 100; return `<div class="slot p" style="--c:${p.c}">${pvAv(p)}<b>${esc(p.name)}</b><em>${pc < 1 ? pc.toFixed(1) : Math.round(pc)}%</em></div>` };
  const h0 = window.pvHub;
  window.pvHub = function () {
    const r = h0.apply(this, arguments);
    try {
      const sb = document.getElementById('phSlots'), st = document.getElementById('phStarts');
      if (PV.phase === 'wait' || !PV.winner || !PV.pl.length) { if (run) { run = null; sb.classList.remove('mq') } return r }
      if (!run || run.game !== PV.game) {
        const pl = PV.pl, W = 46.6, G = 6.7, pitch = W + G, T = Math.max(2000, PV.spinEnd - Date.now() - (PV_SHEET_MS - PV_SPIN_MS));
        const D = V * Math.max(0, T - DEC) / 1000 + V * DEC / 1000 / 3, mid = (sb.clientWidth || 300) / 2;
        const k = Math.ceil((D + mid - W / 2) / pitch) + 1, s0 = k * pitch + W / 2 - D - mid;
        const wi = pl.indexOf(PV.winner), list = []; for (let i = 0; i < k + 9; i++) list.push(pl[((i - k + wi) % pl.length + pl.length) % pl.length]);
        sb.dataset.k = 'mq'; sb.classList.add('mq');
        sb.innerHTML = `<div class="mqt">${list.map((p, i) => slot(p).replace('class="slot p"', `class="slot p${i === k ? ' win' : ''}"`)).join('')}</div>`;
        run = { game: PV.game, t0: performance.now(), T, D, s0, k, tr: sb.firstChild };
        const tr = run.tr;
        (function step(now) {
          if (!run || run.game !== PV.game) return;
          const t = now - run.t0, tc = Math.max(0, run.T - DEC);
          let x = t < tc ? V * t / 1000 : V * tc / 1000 + V * DEC / 1000 * (1 - Math.pow(1 - Math.min(1, (t - tc) / DEC), 3)) / 3;
          tr.style.transform = `translateX(${(-run.s0 - x).toFixed(1)}px)`;
          sb.classList.toggle('done', t >= run.T + 1000);
          if (t < run.T + 1100) requestAnimationFrame(step);
        })(run.t0);
      }
      if (sb.firstChild !== run.tr) { sb.innerHTML = ''; sb.appendChild(run.tr); sb.classList.add('mq'); sb.dataset.k = 'mq' }
      if (st) st.innerHTML = sb.classList.contains('done') ? `<img src="assets/hub2/ic_trophy.png" alt="">${esc(PV.winner.name)} won` : '<i class="ld"></i>Live';
      st && st.classList.toggle('won', sb.classList.contains('done'));
    } catch (e) { console.warn('hub mq', e) }
    return r;
  };
  setInterval(() => { if (typeof cur !== 'undefined' && cur === 'pvphub' && run) window.pvHub() }, 250);
})();


/* RIKI video reference layout controller. UI only. */
(function () {
  'use strict';
  const root = document.documentElement;
  const ids = ['pvp','tvt','pvphub'];
  const screens = ids.map(id => document.getElementById(id)).filter(Boolean);
  if (!screens.length) return;
  let frame = 0;
  let lastWidth = 0;
  let activeId = '';
  const nativeResize = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null;
  function layout() {
    frame = 0;
    const active = screens.find(el => el.classList.contains('on'));
    const id = active ? active.id : '';
    if (id !== activeId) {
      activeId = id;
      root.classList.toggle('riki-pvt-active', Boolean(id));
      if (id) root.dataset.pvtScreen = id;
      else delete root.dataset.pvtScreen;
    }
    if (id !== 'pvp') { lastWidth = 0; return; }
    const width = active.clientWidth;
    if (!width || width === lastWidth) return;
    lastWidth = width;
    const scale = Math.max(.68,Math.min(1.2,width/390));
    active.style.setProperty('--riki-arc-scale', String(Math.round(scale*10000)/10000));
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(layout); }
  const observer = new MutationObserver(schedule);
  for (const screen of screens) {
    observer.observe(screen,{attributes:true,attributeFilter:['class']});
    if (nativeResize) nativeResize.observe(screen);
  }
  window.addEventListener('resize',schedule,{passive:true});
  if (window.visualViewport) window.visualViewport.addEventListener('resize',schedule,{passive:true});
  schedule();
})();

/* RIKI PVT animation pass 2026-12-05. Real DOM values only. */
(function () {
  'use strict';
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const timers = ['pvTimer','tvTimer','pvPool','pvCnt','tvIt','tvFt','tvIx','tvFx','tvIp','tvFp','tcA','tcI','tcF','phPot','thI','thF','thIx','thFx'];
  const watches = [];
  function syncVisibility() {
    root.classList.toggle('pvt-motion-paused',document.hidden || reduce.matches);
  }
  function watchValue(id) {
    const el = document.getElementById(id);
    if (!el) return;
    let last = el.textContent.trim(), animation = null;
    const observer = new MutationObserver(function () {
      const next = el.textContent.trim();
      if (last === next) return;
      last = next;
      if (document.hidden || reduce.matches || !el.closest('.screen.on')) return;
      if (typeof el.animate !== 'function') return;
      if (animation) animation.cancel();
      animation = el.animate([{opacity:.72},{opacity:1}],{
        duration:140,easing:'cubic-bezier(.2,.8,.2,1)'
      });
    });
    observer.observe(el,{childList:true,characterData:true,subtree:true});
    watches.push(observer);
  }
  timers.forEach(watchValue);
  document.addEventListener('visibilitychange',syncVisibility);
  if (typeof reduce.addEventListener === 'function') reduce.addEventListener('change',syncVisibility);
  else if (typeof reduce.addListener === 'function') reduce.addListener(syncVisibility);
  syncVisibility();
})();

/* Numeric presentation and practice-only amount controls. No balance writes or
   round logic; the existing game controller is the sole source of actual state. */
(function () {
  'use strict';
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const selectors = {
    pvTrack: '.scard em',
    pvPl: '.vrow2 .vr b,.vrow2 .vr small,.vrow2 .tc2',
    tvRows: '.trow2 .ti small,.trow2 .tt2,.trow2 .tc2',
    phSlots: '.slot em',
    hPill: '.balv'
  };
  for (const [id,selector] of Object.entries(selectors)) {
    const container = document.getElementById(id);
    if (!container) continue;
    let previous = [];
    const scan = () => {
      const nodes = Array.from(container.querySelectorAll(selector));
      const current = nodes.map(el=>el.textContent.trim());
      const visible = Boolean(container.closest('.screen.on')) ||
        (id === 'hPill' && root.classList.contains('riki-pvt-active'));
      if (visible && !document.hidden && !reduce.matches) {
        nodes.forEach((el,i)=>{
          if (previous[i] === undefined || previous[i] === current[i] || !/\d/.test(current[i])) return;
          if (typeof el.animate === 'function') el.animate([{opacity:.74},{opacity:1}],{duration:140,easing:'ease-out'});
        });
      }
      previous=current;
    };
    new MutationObserver(scan).observe(container,{childList:true,characterData:true,subtree:true});
    scan();
  }
  const practiceOnly = typeof CFG !== 'undefined' &&
    /^(points?|practice points)$/i.test(String(CFG.CUR || '').trim()) &&
    (LOCAL_POINTS_PREVIEW || (!CFG.API_URL && !new URLSearchParams(location.search).has('api'))) &&
    (typeof NET === 'undefined' || !NET.on);
  const controls = Array.from(document.querySelectorAll('.pvt-amount-tools'));
  function refresh() {
    const allowed = practiceOnly && (typeof NET === 'undefined' || !NET.on);
    let any = false;
    controls.forEach(box=>{
      const key = box.dataset.pvtAmount;
      const input = document.getElementById(key+'Amt');
      const active = allowed && input && !input.readOnly && !input.disabled && Boolean(input.closest('.screen.on'));
      box.hidden = !active;
      if (active) {
        const slider = box.querySelector('input[type=range]');
        slider.value = String(Math.max(0,Math.min(100,Number(input.value)||0)));
        any = true;
      }
    });
    root.classList.toggle('pvt-practice-controls',any);
  }
  for (const box of controls) {
    const input = document.getElementById(box.dataset.pvtAmount+'Amt');
    const slider = box.querySelector('input[type=range]');
    if (!input || !slider) continue;
    function setPoints(value) {
      if (box.hidden || !practiceOnly || input.readOnly || input.disabled || (typeof NET !== 'undefined' && NET.on)) return;
      const amount = Math.max(0,Math.min(100,Math.round(value*100)/100));
      input.value = amount.toFixed(2);
      input.dispatchEvent(new Event('input',{bubbles:true}));
      refresh();
    }
    box.addEventListener('click',event=>{
      const btn=event.target.closest('[data-pvt-step]');
      if (btn) setPoints((Number(input.value)||0)+Number(btn.dataset.pvtStep));
    });
    slider.addEventListener('input',()=>setPoints(Number(slider.value)));
    input.addEventListener('input',refresh);
    new MutationObserver(refresh).observe(input,{attributes:true,attributeFilter:['readonly','disabled']});
  }
  ['pvp','tvt'].forEach(id=>{const screen=document.getElementById(id);if(screen)new MutationObserver(refresh).observe(screen,{attributes:true,attributeFilter:['class']});});
  refresh();
})();

/* Fit the authoritative team amounts to the actual header width, including
   long totals. Only presentation changes; values and formatting stay intact. */
(function () {
  'use strict';
  const root=document.documentElement;
  const arena=document.getElementById('tvArena');
  const amountIds=['tvIt','tvFt'];
  const amounts=amountIds.map(id=>document.getElementById(id)).filter(Boolean);
  if(!arena || amounts.length!==2) return;
  const canvas=document.createElement('canvas');
  const context=canvas.getContext('2d');
  if(!context) return;
  let frame=0;
  function fit() {
    frame=0;
    if(!arena.closest('.screen.on') || arena.classList.contains('play')) return;
    for(const amount of amounts) {
      const row=amount.closest('b');
      if(!row || row.clientWidth===0) continue;
      const style=getComputedStyle(amount);
      const siblings=Array.from(row.children).filter(el=>el!==amount);
      const gap=parseFloat(getComputedStyle(row).columnGap)||4;
      const occupied=siblings.reduce((total,el)=>total+el.getBoundingClientRect().width+gap,0);
      const available=Math.max(1,row.clientWidth-occupied);
      const value=amount.textContent.trim();
      let px=24;
      context.font=(style.fontWeight||'800')+' '+px+'px '+style.fontFamily;
      const measured=context.measureText(value).width;
      if(measured>available) px=Math.max(10,Math.floor(px*available/measured*10)/10);
      amount.style.setProperty('--pvt-amount-font',px+'px');
    }
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(fit);}
  for(const amount of amounts)new MutationObserver(schedule).observe(amount,{childList:true,characterData:true,subtree:true});
  new MutationObserver(schedule).observe(arena,{attributes:true,attributeFilter:['class']});
  const screen=document.getElementById('tvt');
  if(screen)new MutationObserver(schedule).observe(screen,{attributes:true,attributeFilter:['class']});
  if(typeof ResizeObserver==='function')new ResizeObserver(schedule).observe(arena);
  window.addEventListener('resize',schedule,{passive:true});
  if(document.fonts && document.fonts.ready)document.fonts.ready.then(schedule);
  schedule();
})();

/* Leaderboard layout state. */
(function () {
  const leader=document.getElementById('leader');
  if(!leader)return;
  const sync=()=>document.documentElement.classList.toggle('riki-pvt-leader',leader.classList.contains('on'));
  new MutationObserver(sync).observe(leader,{attributes:true,attributeFilter:['class']});
  sync();
})();


/* Reference presentation: adapt to the measured viewport and show real avatar
   labels. No changes to stake submission, rewards, odds or round selection. */
(function () {
  'use strict';
  const root=document.documentElement;
  const pvp=document.getElementById('pvp'), tvt=document.getElementById('tvt');
  const track=document.getElementById('pvTrack'), nav=document.querySelector('nav');
  const screens=[pvp,tvt].filter(Boolean);
  let frame=0;
  function layout() {
    frame=0;
    const active=screens.find(s=>s.classList.contains('on'));
    if (!active) return;
    const dock=active.querySelector('.dock');
    if(nav && nav.getBoundingClientRect().height>0)root.style.setProperty('--pvt-measured-footer',Math.round(nav.getBoundingClientRect().height)+'px');
    if(dock && dock.getBoundingClientRect().height>0)root.style.setProperty('--pvt-measured-dock',Math.ceil(dock.getBoundingClientRect().height)+'px');
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(layout);}
  const ro=typeof ResizeObserver==='function'?new ResizeObserver(schedule):null;
  for(const s of screens) {
    new MutationObserver(schedule).observe(s,{attributes:true,attributeFilter:['class']});
    if(ro){ro.observe(s);const dock=s.querySelector('.dock');if(dock)ro.observe(dock);}
  }
  if(ro&&nav)ro.observe(nav);
  window.addEventListener('resize',schedule,{passive:true});
  if(window.visualViewport)window.visualViewport.addEventListener('resize',schedule,{passive:true});
  schedule();
  if(!track)return;
  function badges() {
    if(typeof PV==='undefined'||!Array.isArray(PV.pl))return;
    const participants=PV.pl;
    Array.from(track.children).forEach((card,index)=>{
      if(!card.classList.contains('scard'))return;
      const avatar=card.querySelector('.av'),name=card.querySelector('b');
      if(!avatar||!name)return;
      const colour=card.style.getPropertyValue('--c').trim();
      const matches=participants.filter(p=>String(p.name)===name.textContent.trim()&&(!colour||String(p.c)===colour));
      const p=PV.phase==='wait'&&participants[index]&&String(participants[index].name)===name.textContent.trim()?participants[index]:matches.length===1?matches[0]:null;
      let badge=avatar.querySelector('.pvt-avatar-bot');
      if(p&&p.bot&&!p.me){
        if(!badge){badge=document.createElement('span');badge.className='pvt-avatar-bot';badge.textContent='BOT';avatar.appendChild(badge);}
      }else if(badge)badge.remove();
    });
  }
  new MutationObserver(badges).observe(track,{childList:true});
  badges();
})();
