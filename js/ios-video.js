// iPhone: autoplay bloklangan videolarni (Low Power Mode, birinchi ochilish) birinchi teginishda / ekranga qaytganda qayta ishga tushirish
(function () {
  // Isolated virtual Home and Play Hub only. Preserve the existing source
  // videos and navigation; avoid autoplay in hidden or reduced-motion views.
  if (typeof LOCAL_POINTS_PREVIEW !== 'undefined' && LOCAL_POINTS_PREVIEW) {
    const selector = '#home video[autoplay], #playhub video[autoplay]';
    const known = new Set();
    const intersecting = new WeakMap();
    const pending = new WeakSet();
    const motion = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const reduced = () => !!motion?.matches || document.documentElement.classList.contains('riki-training-reduced');
    const canPlay = v => {
      const screen = v.closest('.screen');
      return v.isConnected && !document.hidden && !reduced() &&
        !!screen?.classList.contains('on') &&
        !v.closest('.capture-ready') && intersecting.get(v) !== false &&
        v.getClientRects().length > 0;
    };
    function sync(v) {
      if (!canPlay(v)) { if (!v.paused) v.pause(); return; }
      v.muted = true;
      v.playsInline = true;
      if (!v.paused || pending.has(v)) return;
      pending.add(v);
      try {
        Promise.resolve(v.play()).catch(() => {}).finally(() => {
          pending.delete(v);
          if (!canPlay(v) && !v.paused) v.pause();
        });
      } catch (_) { pending.delete(v); }
    }
    const io = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        intersecting.set(entry.target, entry.isIntersecting);
        sync(entry.target);
      });
    }) : null;
    function refresh() {
      known.forEach(v => {
        if (!v.isConnected) { v.pause(); io?.unobserve(v); known.delete(v); }
      });
      document.querySelectorAll(selector).forEach(v => {
        if (!known.has(v)) { known.add(v); io?.observe(v); }
        sync(v);
      });
    }
    window.RIKI_VIRTUAL_VIDEO_REFRESH = refresh;
    if (typeof MutationObserver === 'function') {
      const observer = new MutationObserver(refresh);
      ['home','playhub'].forEach(id => {
        const screen = document.getElementById(id);
        if (screen) observer.observe(screen,{attributes:true,attributeFilter:['class'],childList:true,subtree:true});
      });
      observer.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
    }
    if (motion?.addEventListener) motion.addEventListener('change', refresh);
    else if (motion?.addListener) motion.addListener(refresh);
    ['touchstart','pointerdown','click'].forEach(event => document.addEventListener(event,refresh,{passive:true,capture:true}));
    document.addEventListener('visibilitychange',refresh);
    window.addEventListener('pageshow',refresh);
    refresh();
    return;
  }
  const all = () => document.querySelectorAll('video[autoplay]');
  function kick() { all().forEach(v => { v.muted = true; v.setAttribute('muted', ''); v.playsInline = true; if (v.paused) { const p = v.play(); p && p.catch(() => {}) } }) }
  ['touchstart', 'pointerdown', 'click'].forEach(e => document.addEventListener(e, kick, { passive: true, capture: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kick() });
  window.addEventListener('pageshow', kick);
  if (document.readyState !== 'loading') kick(); else document.addEventListener('DOMContentLoaded', kick);
  setTimeout(kick, 1200);
})();
