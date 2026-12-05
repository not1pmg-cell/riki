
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
    const style = getComputedStyle(active);
    const available = width - parseFloat(style.paddingLeft || '0') - parseFloat(style.paddingRight || '0');
    const reference = document.querySelector('#tvt .tvcard') ? 360 : 430;
    const scale = Math.max(.68,Math.min(1.23,available/reference));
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
