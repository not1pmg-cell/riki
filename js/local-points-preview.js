/* RIKI virtual interface only. The existing isolation and financial guards must remain active. */
(function () {
  'use strict';
  if (!LOCAL_POINTS_PREVIEW) return;
  // Restore only the local accessibility preference, never account/game state.
  function restoreMotionPreference() {
    try {
      const prefs = JSON.parse(localStorage.getItem('riki_training_prefs') || '{}');
      document.documentElement.classList.toggle('riki-training-reduced', prefs?.reduced === true);
    } catch (_) {
      // Invalid/unavailable storage must not prevent the virtual UI from opening.
    }
  }
  restoreMotionPreference();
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
    html.riki-local-visual-20261206:has(#backpack.on),html.riki-local-visual-20261206:has(#backpack.on) body {background:#191919!important;}
    html.riki-local-visual-20261206 #backpack.on {background:#191919!important;box-sizing:border-box;}
    html.riki-local-visual-20261206 #backpack #bpGrid {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;}
    html.riki-local-visual-20261206 #backpack #bpGrid .gift {min-width:0;overflow:hidden;border-radius:24px;box-sizing:border-box;}
    html.riki-local-visual-20261206 #backpack .bpe {background:#2c2c2c;border-radius:16px;}
    html.riki-local-visual-20261206 #backpack .riki-local-empty {padding:16px 8px;text-align:center;line-height:1.5;color:#c5c5c5;overflow-wrap:anywhere;}
    html.riki-local-visual-20261206 #backpack .riki-local-empty h3 {color:#f4f4f5;font-size:18px;margin:0 0 8px;}
    html.riki-local-visual-20261206 #backpack .riki-local-empty p {margin:0;font-size:14px;}
    html.riki-local-visual-20261206 #profile #lgDd {max-width:calc(100vw - 32px);border:1px solid rgba(255,255,255,.1);border-radius:12px;backdrop-filter:blur(24px);}
    html.riki-local-visual-20261206 #profile #lgDd button {min-height:40px;transition:background-color 200ms ease;}
    html.riki-local-visual-20261206 #anM .mbox,html.riki-local-visual-20261206 #infoM .mbox {max-width:448px;border-radius:20px 20px 0 0;background:#1a1a20;}
    html.riki-local-visual-20261206 #anM .mbody,html.riki-local-visual-20261206 #infoM .mbody {overscroll-behavior:contain;overflow-wrap:anywhere;}
    /* Original RIKI navigation geometry comes from the restored stylesheet. */
    html.riki-local-visual-20261206 nav .in {min-width:0;}
    html.riki-local-visual-20261206 nav button[data-go] {min-width:0;touch-action:manipulation;}
    html.riki-local-visual-20261206 nav button[data-go]:focus-visible {outline:2px solid #b9aef8;outline-offset:-2px;}
    html.riki-local-visual-20261206 #leader #lbRows {min-width:0;}
    html.riki-local-visual-20261206 #leader :is(.lbme,.lbc .r,.tph > span)[hidden] {display:none!important;}
    html.riki-local-visual-20261206 #leader .lbc:has(.r[hidden]) {height:auto!important;min-height:0!important;}
    html.riki-local-visual-20261206 #leader .riki-ranking-unavailable {padding:24px 12px;text-align:center;overflow-wrap:anywhere;}
    html.riki-local-visual-20261206 #leader .lbc p {overflow-wrap:anywhere;}
    @media(max-width:699px){
      html.riki-local-visual-20261206 body.e-rk #hPill {box-sizing:border-box!important;min-width:0!important;max-width:100%!important;}
      html.riki-local-visual-20261206 body.e-rk #hPill .pill {box-sizing:border-box!important;min-width:0!important;max-width:100%!important;}
      html.riki-local-visual-20261206 body.e-rk #hPill .pill .balv {min-width:0;overflow-wrap:anywhere;}
      html.riki-local-visual-20261206 #rocket.on {box-sizing:border-box;min-width:0;max-width:100%;}
      html.riki-local-visual-20261206 #rocket.on #rkBtn {box-sizing:border-box!important;}
      html.riki-local-visual-20261206 #rocket.on #rkPl {min-width:0;width:auto;box-sizing:border-box!important;}
    }
    html.riki-local-visual-20261206 #leader .lbme {min-width:0;}
    html.riki-local-visual-20261206 #leader .lbme .lpt {min-width:0!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
    html.riki-local-visual-20261206 :is(#anM,#infoM) .mbox {max-height:calc(100dvh - 16px - env(safe-area-inset-top,0px));display:flex;flex-direction:column;}
    html.riki-local-visual-20261206 :is(#anM,#infoM) .mbody {min-height:0;overflow-y:auto;}
    html.riki-local-visual-20261206.riki-training-reduced :is(nav,#settings,#profile,#backpack,#anM,#infoM) *,html.riki-local-visual-20261206.riki-training-reduced :is(#anM,#infoM).on {animation:none!important;transition:none!important;scroll-behavior:auto!important;}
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
    if (empty && !empty.closest('[data-react-mounted="1"]') && !empty.querySelector('.riki-local-empty')) {
      const message = document.createElement('div');
      message.className = 'riki-local-empty';
      const heading = document.createElement('h3');
      heading.textContent = 'Your virtual collection is empty';
      const description = document.createElement('p');
      description.textContent = 'This collection is local to this device. Virtual items have no monetary value.';
      message.append(heading, description);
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
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const card = event.target.closest && event.target.closest('#bpGrid .gift[role="button"]');
    if (card && event.target === card) { event.preventDefault(); card.click(); }
  });


  // riki-reference-ui-motion: neutral interface transitions adapted from the
  // supplied CSS keyframes (fade-up-mobile, fade-in-mobile, slide-up, pop).
  // Prefix keyframes to avoid collisions with the existing application.
  visualStyle.textContent += `
    @keyframes riki-ref-fade-up {0%{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
    @keyframes riki-ref-fade-in {0%{opacity:0}to{opacity:1}}
    @keyframes riki-ref-slide-up {0%{opacity:0;transform:translateY(100%)}to{opacity:1;transform:translateY(0)}}
    @keyframes riki-ref-pop {0%{transform:scale(.8);opacity:0}50%{transform:scale(1.1)}to{transform:scale(1);opacity:1}}
    @keyframes riki-ref-dots {0%{content:"."}33%{content:".."}66%{content:"..."}to{content:"."}}
    html.riki-local-visual-20261206 #profile .pfhero {min-width:0;}
    html.riki-local-visual-20261206 #profile .pfhero > b {max-width:100%;overflow-wrap:anywhere;}
    html.riki-local-visual-20261206 #profile #lgDd.on {animation:riki-ref-fade-in 180ms ease both;}
    html.riki-local-visual-20261206 #profile #lgDd button {display:flex;align-items:center;justify-content:space-between;gap:8px;}
    html.riki-local-visual-20261206 #profile .pfhero .pfc {touch-action:manipulation;max-width:35%;}
    html.riki-local-visual-20261206 #backpack.on .bph {animation:riki-ref-fade-up 220ms ease both;}
    html.riki-local-visual-20261206 :is(#anM,#infoM).on {animation:riki-ref-fade-in 160ms ease both;}
    html.riki-local-visual-20261206 :is(#anM,#infoM).on .mbox {animation:riki-ref-slide-up 240ms cubic-bezier(.2,.7,.25,1) both;}
    html.riki-local-visual-20261206 #anM .an-id {min-width:0;overflow-wrap:anywhere;}
    html.riki-local-visual-20261206 :is(#profile,#backpack,#anM,#infoM) .dots:after {content:".";animation:riki-ref-dots 1.35s infinite steps(1,end);}
    @media(min-width:425px){
      html.riki-local-visual-20261206 :is(#profile,#backpack,#anM,#infoM) [class~="xsm:size-4"]{width:1rem;height:1rem;}
      html.riki-local-visual-20261206 :is(#profile,#backpack,#anM,#infoM) [class~="xsm:size-[18px]"]{width:18px;height:18px;}
      html.riki-local-visual-20261206 :is(#profile,#backpack,#anM,#infoM) [class~="xsm:w-auto"]{width:auto;}
      html.riki-local-visual-20261206 :is(#profile,#backpack,#anM,#infoM) [class~="xsm:flex-row"]{flex-direction:row;}
      html.riki-local-visual-20261206 :is(#profile,#backpack,#anM,#infoM) [class~="xsm:gap-1"]{gap:.25rem;}
      html.riki-local-visual-20261206 :is(#profile,#backpack,#anM,#infoM) [class~="xsm:px-2.5"]{padding-inline:.625rem;}
      html.riki-local-visual-20261206 :is(#profile,#backpack,#anM,#infoM) [class~="xsm:text-[13px]"]{font-size:13px;}
      html.riki-local-visual-20261206 :is(#profile,#backpack,#anM,#infoM) [class~="xsm:text-xs"]{font-size:.75rem;line-height:1rem;}
      html.riki-local-visual-20261206 #profile #lgDd button {padding-inline:10px;font-size:13px;}
    }
    @media(prefers-reduced-motion:reduce){
      html.riki-local-visual-20261206 :is(#anM,#infoM).on,
      html.riki-local-visual-20261206 :is(#anM,#infoM).on .mbox,
      html.riki-local-visual-20261206 #profile #lgDd.on,
      html.riki-local-visual-20261206 #backpack.on .bph,
      html.riki-local-visual-20261206 :is(#profile,#backpack,#anM,#infoM) .dots:after {animation:none!important;}
    }
  `;
  // Keep accessible menu state in sync with the existing navigation handler.
  const profileRoot = document.getElementById('profile');
  function syncProfileMenu() {
    const toggle = document.getElementById('pfLang');
    const menu = document.getElementById('lgDd');
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-controls','lgDd');
    toggle.setAttribute('aria-expanded',String(menu.classList.contains('on')));
    menu.querySelectorAll('button[data-l]').forEach(button => {
      button.setAttribute('aria-pressed',String(button.classList.contains('on')));
    });
  }
  if (profileRoot) {
    const profileObserver = new MutationObserver(syncProfileMenu);
    profileObserver.observe(profileRoot,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
    syncProfileMenu();
  }
  // Manage keyboard access for non-financial information/profile dialogs.
  const accessibleDialogs = ['infoM','anM'].map(id => document.getElementById(id)).filter(Boolean);
  const dialogOpeners = new WeakMap();
  let activeDialog = null;
  const visibleFocusable = dialog => Array.from(dialog.querySelectorAll(
    'button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),a[href],[tabindex]'
  )).filter(el => el.tabIndex >= 0 && el.getClientRects().length && !el.closest('[hidden],[inert]'));
  function syncAccessibleDialogs() {
    const open = accessibleDialogs.filter(dialog => dialog.classList.contains('on'));
    const previous = activeDialog;
    const newlyOpened = open.filter(dialog => dialog.getAttribute('aria-hidden') !== 'false');
    activeDialog = newlyOpened.at(-1) || (open.includes(previous) ? previous : open.at(-1)) || null;
    for (const dialog of accessibleDialogs) {
      const isOpen = open.includes(dialog);
      dialog.setAttribute('role','dialog');
      dialog.setAttribute('aria-hidden',String(!isOpen));
      if (dialog === activeDialog) dialog.setAttribute('aria-modal','true');
      else dialog.removeAttribute('aria-modal');
      if (dialog.id === 'infoM') dialog.setAttribute('aria-labelledby','infoT');
      else dialog.setAttribute('aria-label','Anonymous mode');
      const closer = dialog.querySelector('[data-close]');
      if (closer) closer.setAttribute('aria-label','Close dialog');
    }
    if (previous === activeDialog) return;
    if (activeDialog) {
      const opener = document.activeElement;
      if (opener && !activeDialog.contains(opener)) dialogOpeners.set(activeDialog, opener);
      const target = activeDialog.querySelector('[data-close]') || visibleFocusable(activeDialog)[0];
      if (target) target.focus({preventScroll:true});
      else { activeDialog.tabIndex = -1; activeDialog.focus({preventScroll:true}); }
    } else if (previous) {
      const opener = dialogOpeners.get(previous);
      if (opener?.isConnected && opener.getClientRects().length) opener.focus({preventScroll:true});
    }
  }
  const dialogObserver = new MutationObserver(syncAccessibleDialogs);
  accessibleDialogs.forEach(dialog => dialogObserver.observe(dialog,{attributes:true,attributeFilter:['class']}));
  syncAccessibleDialogs();
  document.addEventListener('keydown', event => {
    if (!activeDialog || !activeDialog.classList.contains('on')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopImmediatePropagation();
      closeM(activeDialog.id);
      return;
    }
    if (event.key !== 'Tab') return;
    const items = visibleFocusable(activeDialog);
    const first = items[0], last = items.at(-1);
    if (!first) { event.preventDefault(); activeDialog.focus({preventScroll:true}); return; }
    const outside = !activeDialog.contains(document.activeElement);
    if (outside || (event.shiftKey && document.activeElement === first) || (!event.shiftKey && document.activeElement === last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus({preventScroll:true});
    }
  }, true);

  // Explicit data provenance: a virtual-only screen is not an empty server account.
  const setLocalText = (element, value) => {
    if (element && element.textContent !== value) element.textContent = value;
  };
  function syncVirtualDataLabels() {
    setLocalText(document.querySelector('#hMain .bal small'), 'Virtual balance');
    const leader = document.getElementById('leader');
    if (!leader) return;
    setLocalText(leader.querySelector('.lbc p'), 'Local virtual scores only. Server rankings are not connected.');
    const rows = leader.querySelector('#lbRows');
    if (rows && !rows.querySelector('.riki-ranking-unavailable')) {
      const notice = document.createElement('div');
      notice.className = 'empty riki-ranking-unavailable';
      notice.textContent = 'Server rankings are unavailable in virtual mode.';
      rows.replaceChildren(notice);
    }
    // Do not present a device-only Guest score as a public rank or prize.
    // Preserve all underlying balances and stored records.
    leader.querySelector('.lbme')?.setAttribute('hidden','');
    leader.querySelector('.lbc .r')?.setAttribute('hidden','');
    leader.querySelector('.tph > span')?.setAttribute('hidden','');
    const heading = leader.querySelector('.tph');
    if (heading) heading.setAttribute('aria-label', 'Local virtual rankings, not server rankings');
  }
  const virtualLeader = document.getElementById('leader');
  if (virtualLeader) {
    const labelObserver = new MutationObserver(syncVirtualDataLabels);
    labelObserver.observe(virtualLeader, {childList:true,subtree:true});
  }
  syncVirtualDataLabels();
  document.addEventListener('click', event => {
    if (!event.target.closest?.('#leader #lbQ')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    info('Virtual rankings', '<div class="helpb">Only this device’s virtual scores are available. The server leaderboard, account balances and real rewards are not connected in this mode.</div>');
  }, true);

  document.head.appendChild(visualStyle);

  const explain = () => info('RIKI Training — simulation', '<div class="helpb">Virtual GRAM and virtual items in this training copy have no real value. Deposits, withdrawals, transfers, wallets and external links are disabled.</div>');
  // Support is informational only. Never grant points in response to payment.
  const showSupport = () => info('Support RIKI', '<div class="helpb">Supporting RIKI is optional. Donation checkout is not connected in this version. Donations never award game points or prizes. Free Bonus is available to everyone without payment. All game points are virtual and have no monetary value.</div>');
  const bonusKey = 'rikiFreeBonusV1';
  const bonusMin = 10000, bonusMax = 100000000;
  const bonusButton = document.createElement('button');
  bonusButton.type = 'button';
  bonusButton.id = 'rikiFreeBonus';
  bonusButton.className = 'riki-free-bonus';
  const validBonus = amount => Number.isInteger(amount) && amount >= bonusMin && amount <= bonusMax;
  function storedBonus() {
    const state = JSON.parse(localStorage.getItem(CFG.STORAGE_KEY) || '{}');
    return state && state[bonusKey];
  }
  function updateBonusButton() {
    let amount = S[bonusKey];
    try { amount = validBonus(amount) ? amount : storedBonus(); } catch (_) {}
    bonusButton.disabled = validBonus(amount);
    bonusButton.textContent = bonusButton.disabled ? 'Free Bonus claimed' : 'Free Bonus · 10K–100M virtual points';
  }
  function claimFreeBonus() {
    try {
      if (validBonus(S[bonusKey]) || validBonus(storedBonus())) { updateBonusButton(); return; }
      if (!Number.isFinite(S.bal) || S.bal < 0) throw new Error('Invalid local balance');
      const amount = bonusMin + Math.floor(Math.random() * (bonusMax - bonusMin + 1));
      const next = { ...S, bal: Math.round((S.bal + amount) * 100) / 100, [bonusKey]: amount };
      // Save the claim and balance together before changing the visible state.
      localStorage.setItem(CFG.STORAGE_KEY, JSON.stringify(next));
      S.bal = next.bal;
      S[bonusKey] = amount;
      renderBal();
      save();
      updateBonusButton();
      info('Free Bonus', '<div class="helpb">+' + amount.toLocaleString('en-US') + ' free virtual points (GRAM). No payment required. No cash value. This bonus is available once per local profile.</div>');
    } catch (_) {
      info('Free Bonus unavailable', '<div class="helpb">Local storage is unavailable. No points were charged. Please reopen RIKI.</div>');
    }
  }
  bonusButton.addEventListener('click', claimFreeBonus);
  const homeBanners = document.querySelector('#home .epic-home-banners');
  if (homeBanners) homeBanners.insertAdjacentElement('afterend', bonusButton);
  updateBonusButton();
  visualStyle.textContent += `
    .riki-free-bonus {display:block;box-sizing:border-box;width:100%;min-height:40px;margin:10px 0;padding:9px 10px;border:1px solid #3a354b;border-radius:12px;background:#2b2638;color:#e4dcff;font:600 13px/1.3 Roboto,Arial,sans-serif;white-space:normal;overflow-wrap:anywhere;cursor:pointer;}
    .riki-free-bonus:disabled {background:#252525;border-color:#383838;color:#aaa;cursor:default;}
    .riki-free-bonus:focus-visible {outline:2px solid #b9aef8;outline-offset:2px;}
  `;
  const pill = document.querySelector('#hPill .pill');
  if (pill) {
    const marker = document.createElement('small');
    marker.textContent = 'GRAM';
    marker.style.fontSize = '10px';
    pill.prepend(marker);
  }
  const originalGo = go;
  document.title = 'RIKI Training — virtual GRAM';
  const depositButton = document.querySelector('#hMain [data-dep]');
  if (depositButton) { depositButton.textContent = 'Support'; depositButton.setAttribute('aria-label','Support RIKI: optional support information'); }
  // One marker only: the header button, the settings panel and this title.
  // A second full-width banner pushed every screen down and broke the reference geometry.
  go = window.go = function (id, noPush) {
    if (['topup','withdraw','transfer'].includes(id)) { explain(); return; }
    return originalGo(id, noPush);
  };
  openDeposit = window.openDeposit = showSupport;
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
    event.preventDefault(); event.stopImmediatePropagation();
    if (a.hasAttribute('data-dep')) showSupport(); else explain();
  }, true);
})();
