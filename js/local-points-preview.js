/* The real Mini App is unchanged unless explicitly opened in loopback practice mode. */
(function () {
  'use strict';
  if (!LOCAL_POINTS_PREVIEW) return;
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
