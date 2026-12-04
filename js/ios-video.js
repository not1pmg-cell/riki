// iPhone: autoplay bloklangan videolarni (Low Power Mode, birinchi ochilish) birinchi teginishda / ekranga qaytganda qayta ishga tushirish
(function () {
  const all = () => document.querySelectorAll('video[autoplay]');
  function kick() { all().forEach(v => { v.muted = true; v.setAttribute('muted', ''); v.playsInline = true; if (v.paused) { const p = v.play(); p && p.catch(() => {}) } }) }
  ['touchstart', 'pointerdown', 'click'].forEach(e => document.addEventListener(e, kick, { passive: true, capture: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kick() });
  window.addEventListener('pageshow', kick);
  if (document.readyState !== 'loading') kick(); else document.addEventListener('DOMContentLoaded', kick);
  setTimeout(kick, 1200);
})();
