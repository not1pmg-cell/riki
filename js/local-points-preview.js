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
    @media(prefers-reduced-motion:reduce){
      html.riki-local-visual-20261206 #mines .mx-t,
      html.riki-local-visual-20261206 #mines .mx-t > img {transition:none!important;}
    }
  `;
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
