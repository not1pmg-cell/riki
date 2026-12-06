/* Local preview boundary. This is not server-side authorization. */
(function () {
  'use strict';
  if (typeof CFG === 'undefined' || !CFG.PRACTICE_ONLY) return;
  document.documentElement.classList.add('riki-practice');
  function explain() {
    info('Practice mode', '<div class="helpb">Points are free local test units with no cash value. Payments, deposits, withdrawals, transfers and wallet connections are disabled. No real gifts can be sent or received.</div>');
  }
  const originalGo = go;
  go = window.go = function (id, noPush) {
    if (id === 'topup' || id === 'transfer' || id === 'withdraw') { explain(); return; }
    return originalGo(id, noPush);
  };
  openDeposit = window.openDeposit = explain;
  const restricted = new Set(['depM','dtM','trM']);
  const originalOpen = openM;
  openM = function (id) {
    if (restricted.has(id)) { explain(); return; }
    return originalOpen(id);
  };
  document.addEventListener('click', function (event) {
    const control = event.target.closest('[data-dep], #bpSend, #bpSendB, a[href^="https://t.me/"]');
    if (!control) return;
    event.preventDefault(); event.stopImmediatePropagation(); explain();
  }, true);
})();
