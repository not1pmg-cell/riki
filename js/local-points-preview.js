/* The real Mini App is unchanged unless explicitly opened in loopback practice mode. */
(function () {
  'use strict';
  if (!LOCAL_POINTS_PREVIEW) return;
  // Visual refinements are limited to the existing non-monetary practice mode.
  document.documentElement.classList.add('riki-local-visual-20261206');
  const visualStyle = document.createElement('style');
  visualStyle.id = 'riki-local-visual-20261206';
  visualStyle.textContent = `
    html.riki-local-visual-20261206 :is(#home,#pvphub,#pvp,#tvt,#rocket,#leader,#earn,#mines) {
      font-family:Roboto,Arial,sans-serif;
    }
    html.riki-local-visual-20261206 #home .epic-ban > video.bv {
      position:absolute!important;inset:0!important;width:100%!important;height:100%!important;
      object-fit:fill!important;transform:none!important;
    }
    html.riki-local-visual-20261206 #home #boxGrid {
      display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;
    }
    html.riki-local-visual-20261206 #home #boxGrid .bx {min-width:0;overflow:hidden;}
    html.riki-local-visual-20261206 #home #boxGrid .bx .art.cover {
      width:100%;aspect-ratio:1;overflow:hidden;
    }
    html.riki-local-visual-20261206 #home #boxGrid .bx .art.cover > img {
      display:block;width:100%;height:100%;object-fit:contain!important;image-rendering:auto;
    }
    html.riki-local-visual-20261206 #home #boxGrid .bx .ft {min-width:0;}
    html.riki-local-visual-20261206 #home #boxGrid .bx .ft b {min-width:0;overflow:hidden;text-overflow:ellipsis;}
    html.riki-local-visual-20261206 #mines .mx-t {
      transition:transform 220ms cubic-bezier(.2,.7,.25,1),filter 220ms ease!important;
      transform-origin:center;touch-action:manipulation;
    }
    html.riki-local-visual-20261206 #mines .mx-t:not(.rv):active {
      transform:scale(.96)!important;filter:brightness(.94);
    }
    html.riki-local-visual-20261206 #mines .mx-t > img.c {
      transition:opacity 180ms ease,filter 220ms ease!important;
    }
    html.riki-local-visual-20261206 #mines .mx-t > img.o {
      transition:opacity 180ms ease!important;
    }
    html.riki-local-visual-20261206 #mines .mx-t:focus-visible {
      outline:2px solid #9180d7;outline-offset:1px;
    }
    html.riki-local-visual-20261206 #leader #lbRows {
      overscroll-behavior-y:contain;
    }
    html.riki-local-visual-20261206 #earn :is(.tk,.et,.tkc,.tix) {min-width:0;box-sizing:border-box;}
    html.riki-local-visual-20261206 #earn :is(.tk .hd,.et-h) {min-width:0;}
    html.riki-local-visual-20261206 #earn :is(.tk .hd b,.et-h b) {overflow-wrap:anywhere;}
    @media(max-width:699px){
      html.riki-local-visual-20261206 #home #boxGrid {gap:3.2vw!important;}
      html.riki-local-visual-20261206 #earn.on {padding-inline:4.23vw!important;}
    }
    /* profile-reference-660: geometry of the reference, using real local state. */
    html.riki-local-visual-20261206 #profile.on {
      background:#191919!important;font-family:Roboto,Arial,sans-serif!important;
      box-sizing:border-box;
    }
    html.riki-local-visual-20261206 #profile .pbc,
    html.riki-local-visual-20261206 #profile .vl {
      box-sizing:border-box;background:#202020!important;box-shadow:none!important;border:0!important;
    }
    html.riki-local-visual-20261206 #profile .pbc .hd {color:#fff!important;}
    html.riki-local-visual-20261206 #profile .pbc .hd span {display:flex;align-items:center;}
    html.riki-local-visual-20261206 #profile .pbc .hd svg {color:#929292!important;flex:none;}
    html.riki-local-visual-20261206 #profile .pbc .v {color:white;letter-spacing:-.025em;font-variant-numeric:tabular-nums;}
    html.riki-local-visual-20261206 #profile #pbC {width:100%!important;max-width:none!important;box-sizing:border-box;}
    html.riki-local-visual-20261206 #profile #pbC.btn-d {
      background:#353535!important;color:#777!important;box-shadow:none!important;border:0!important;
    }
    html.riki-local-visual-20261206 #profile .vl .dm {flex:none;object-fit:contain;}
    html.riki-local-visual-20261206 #profile .vl:not(.got) .dm {filter:brightness(.43) saturate(.55)!important;}
    html.riki-local-visual-20261206 #profile .vl:not(.got) b,
    html.riki-local-visual-20261206 #profile .vl:not(.got) small {color:#737373!important;}
    html.riki-local-visual-20261206 #profile .vl .ch {transition:transform 180ms ease;}
    html.riki-local-visual-20261206 #profile .vl.open .bd2 {min-width:0;}
    html.riki-local-visual-20261206 #home #boxGrid .bx .art.cover {padding:0!important;}
    html.riki-local-visual-20261206 #home #boxGrid .bx .ft {position:relative!important;flex:none;box-sizing:border-box;}
    html.riki-local-visual-20261206 #home #boxGrid .bx .ft em {flex:none;}
    @media(max-width:699px){
      html.riki-local-visual-20261206 #profile.on {padding-inline:4.23vw!important;}
      html.riki-local-visual-20261206 #profile .pbc {
        min-height:58vw!important;margin:3.1vw 0 0!important;padding:4.1vw!important;border-radius:3.3vw!important;
        display:flex;flex-direction:column;justify-content:space-between;
      }
      html.riki-local-visual-20261206 #profile .pbc .hd {font-size:4.2vw!important;line-height:5.3vw;}
      html.riki-local-visual-20261206 #profile .pbc .hd svg {width:4.8vw!important;height:4.8vw!important;}
      html.riki-local-visual-20261206 #profile .pbc .hd span {gap:1.5vw!important;}
      html.riki-local-visual-20261206 #profile .pbc .v {font-size:10.2vw!important;line-height:1.1!important;gap:2vw!important;margin:4vw 0!important;}
      html.riki-local-visual-20261206 #profile .pbc .v .gem {width:8vw!important;height:7.3vw!important;object-fit:contain;}
      html.riki-local-visual-20261206 #profile #pbC {height:14.9vw!important;border-radius:4vw!important;font-size:4.2vw!important;line-height:1.15!important;}
      html.riki-local-visual-20261206 #profile #pbC svg {width:4vw!important;height:4vw!important;}
      html.riki-local-visual-20261206 #profile .pbc p {font-size:3.12vw!important;color:#929292!important;line-height:1.28!important;margin:3vw 0 0!important;font-weight:600!important;}
      html.riki-local-visual-20261206 #profile .vipl {margin:5.1vw 0 0!important;padding:0!important;}
      html.riki-local-visual-20261206 #profile .vipl .hd {font-size:4.2vw!important;line-height:5vw!important;margin:0 1vw 4vw!important;}
      html.riki-local-visual-20261206 #profile .vipl .hd small {font-size:3vw!important;color:#8b8b8b!important;}
      html.riki-local-visual-20261206 #profile .vl {min-height:21.4vw!important;margin-bottom:3.1vw!important;border-radius:3.2vw!important;padding:3.1vw 5.4vw 3.1vw 4.2vw!important;}
      html.riki-local-visual-20261206 #profile .vl .dm {width:13vw!important;height:13vw!important;margin-right:3.1vw!important;}
      html.riki-local-visual-20261206 #profile .vl b {font-size:4.5vw!important;line-height:1.15!important;gap:1.1vw!important;}
      html.riki-local-visual-20261206 #profile .vl b svg {width:3.3vw!important;height:3.3vw!important;}
      html.riki-local-visual-20261206 #profile .vl small {font-size:3.5vw!important;margin-top:1.7vw!important;gap:1.2vw!important;}
      html.riki-local-visual-20261206 #profile .vl small img {width:4vw!important;height:3.6vw!important;}
      html.riki-local-visual-20261206 #profile .vl .ch svg {width:3.7vw!important;height:3.7vw!important;}
      html.riki-local-visual-20261206 #home #boxGrid .bx {border-radius:5.5vw!important;}
      html.riki-local-visual-20261206 #home #boxGrid .bx .ft {height:auto!important;min-height:12vw;padding:2vw 1.7vw!important;gap:1vw;}
      html.riki-local-visual-20261206 #home #boxGrid .bx .ft b {font-size:3.7vw!important;}
      html.riki-local-visual-20261206 #home #boxGrid .bx .ft em {font-size:3.1vw!important;padding-inline:1.7vw!important;}
    }
    @media(prefers-reduced-motion:reduce){
      html.riki-local-visual-20261206 #mines .mx-t,
      html.riki-local-visual-20261206 #mines .mx-t > img {transition:none!important;}
    }
  `;

  // Shared presentation patterns from the supplied profile, inventory and icon modules.
  // Deliberately independent of external APIs, React runtime and payment integrations.
  visualStyle.textContent += `
    html.riki-local-visual-20261206 #backpack.on {background:linear-gradient(180deg,#1a1a1a,#121212);box-sizing:border-box;}
    html.riki-local-visual-20261206 #backpack #bpGrid {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;}
    html.riki-local-visual-20261206 #backpack #bpGrid .gift {min-width:0;overflow:hidden;border-radius:24px;box-sizing:border-box;}
    html.riki-local-visual-20261206 #backpack .bpe {background:#2c2c2c;border-radius:16px;}
    html.riki-local-visual-20261206 #backpack .riki-local-empty {padding:24px 16px;text-align:center;line-height:1.5;color:#c5c5c5;}
    html.riki-local-visual-20261206 #profile #lgDd {max-width:calc(100vw - 32px);border:1px solid rgba(255,255,255,.1);border-radius:12px;backdrop-filter:blur(24px);}
    html.riki-local-visual-20261206 #profile #lgDd button {min-height:40px;transition:background-color 200ms ease;}
    html.riki-local-visual-20261206 #anM .mbox,html.riki-local-visual-20261206 #infoM .mbox {max-width:448px;border-radius:20px 20px 0 0;background:#1a1a20;}
    html.riki-local-visual-20261206 #anM .mbody,html.riki-local-visual-20261206 #infoM .mbody {overscroll-behavior:contain;overflow-wrap:anywhere;}
    html.riki-local-visual-20261206 nav .in {min-width:0;}
    html.riki-local-visual-20261206 nav button {min-width:0;touch-action:manipulation;}
    html.riki-local-visual-20261206 :is(nav button,#profile button,#backpack button,#anM button,#infoM button):focus-visible {outline:2px solid #b9aef8;outline-offset:2px;}
    html.riki-local-visual-20261206 .riki-local-avatar-fallback {display:grid;place-items:center;background:#363636;color:#ddd;border-radius:50%;font-weight:600;}
    @media(max-width:359px){html.riki-local-visual-20261206 nav button {font-size:10px;}html.riki-local-visual-20261206 #backpack #bpGrid {gap:8px;}}
    @media(prefers-reduced-motion:reduce){html.riki-local-visual-20261206 :is(nav,#profile,#backpack,#anM,#infoM) * {animation:none!important;transition:none!important;scroll-behavior:auto!important;}}
  `;
  function syncLocalNavigation() {
    document.querySelectorAll('nav button[data-go]').forEach(button => {
      if (button.classList.contains('on')) button.setAttribute('aria-current','page');
      else button.removeAttribute('aria-current');
    });
    const grid = document.getElementById('bpGrid');
    if (grid) grid.querySelectorAll('.gift[data-id]').forEach(card => {
      if (card.tagName !== 'BUTTON') { card.tabIndex = 0; card.setAttribute('role','button'); }
    });
    const empty = document.querySelector('#backpack .bpe');
    if (empty && !empty.querySelector('.riki-local-empty')) {
      const message = document.createElement('div');
      message.className = 'riki-local-empty';
      message.textContent = 'Your local collection is empty. Virtual items have no monetary value.';
      empty.replaceChildren(message);
    }
  }
  const localNav = document.querySelector('nav');
  const localInventory = document.getElementById('backpack');
  const localObserver = new MutationObserver(syncLocalNavigation);
  if (localNav) localObserver.observe(localNav,{subtree:true,attributes:true,attributeFilter:['class']});
  if (localInventory) localObserver.observe(localInventory,{childList:true,subtree:true});
  syncLocalNavigation();
  document.addEventListener('keydown',event => {
    if (event.key === 'Escape') {
      const modal = document.querySelector('#anM.on,#infoM.on');
      if (modal) { event.preventDefault(); closeM(modal.id); }
    }
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const card = event.target.closest && event.target.closest('#bpGrid .gift[role="button"]');
    if (card && event.target === card) { event.preventDefault(); card.click(); }
  });

  document.head.appendChild(visualStyle);

  const explain = () => info('Local Points preview', '<div class="helpb">Free local test Points and virtual items have no real value. Deposits, withdrawals, transfers, wallets and external links are disabled.</div>');
  const label = document.querySelector('#hMain .bal small');
  if (label) label.textContent = 'Local Points · no cash value';
  const pill = document.querySelector('#hPill .pill');
  if (pill) {
    const marker = document.createElement('small');
    marker.textContent = 'Points';
    marker.style.fontSize = '10px';
    pill.prepend(marker);
  }
  const originalGo = go;
  go = window.go = function (id, noPush) {
    if (['topup','withdraw','transfer'].includes(id)) { explain(); return; }
    return originalGo(id, noPush);
  };
  openDeposit = window.openDeposit = explain;
  const originalOpen = openM;
  openM = function (id) {
    if (['depM','dtM','trM'].includes(id)) { explain(); return; }
    return originalOpen(id);
  };
  window.open = function () { explain(); return null; };
  document.addEventListener('click', event => {
    if (!event.target.closest) return;
    const a = event.target.closest('a[href], [data-dep], #bpSend, #bpSendB');
    if (!a) return;
    if (a.tagName === 'A' && !a.hasAttribute('data-dep')) {
      try { if (new URL(a.href, location.href).origin === location.origin && !a.href.startsWith('javascript:')) return; } catch (_) {}
    }
    event.preventDefault(); event.stopImmediatePropagation(); explain();
  }, true);
})();
