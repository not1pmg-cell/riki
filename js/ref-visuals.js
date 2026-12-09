// Dependency-free presentation helpers ported from the supplied reference modules.
(function () {
  'use strict';

  const started = new WeakMap();
  const reduceMotion = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  const escapeHtml = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const motionReduced = () =>
    document.documentElement.classList.contains('riki-reduced-motion') ||
    !!(reduceMotion && reduceMotion.matches);

  function variantData(variant) {
    const table = window.RIKI_ANIMATIONS || {};
    return table[variant] || table.gift || null;
  }

  function startOne(el) {
    if (!el || started.has(el) || el.dataset.rlottiePlayed === '1' || !window.lottie) return;
    const data = variantData(el.dataset.rlottie);
    if (!data) return;
    const reduced = motionReduced();
    try {
      const animation = window.lottie.loadAnimation({
        container: el,
        renderer: 'svg',
        loop: true,
        autoplay: !reduced,
        animationData: JSON.parse(JSON.stringify(data))
      });
      if (reduced) animation.goToAndStop(24, true);
      started.set(el, animation);
      el.dataset.rlottiePlayed = '1';
      el.classList.add('rl-on');
    } catch (error) {
      console.warn('Gift animation could not be loaded:', error);
    }
  }

  function scan(root) {
    const scope = root && root.querySelectorAll ? root : document;
    const nodes = Array.from(scope.querySelectorAll('[data-rlottie]:not([data-rlottie-played])'));
    if (!nodes.length) return;
    if (typeof IntersectionObserver !== 'function') {
      nodes.forEach(startOne);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        startOne(entry.target);
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '80px' });
    nodes.forEach(node => observer.observe(node));
  }

  function pause(el) {
    const animation = started.get(el);
    if (animation) animation.pause();
  }

  function play(el) {
    const animation = started.get(el);
    if (animation && !motionReduced()) animation.play();
  }

  function syncMotion() {
    document.querySelectorAll('[data-rlottie-played="1"]').forEach(el => {
      const animation = started.get(el);
      if (!animation) return;
      if (motionReduced()) {
        animation.goToAndStop(24, true);
      } else if (el.getBoundingClientRect().bottom >= 0 && el.getBoundingClientRect().top <= innerHeight) {
        animation.play();
      }
    });
  }

  window.refMountLottie = scan;
  window.refLottiePause = pause;
  window.refLottiePlay = play;
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncMotion();
    else document.querySelectorAll('[data-rlottie-played="1"]').forEach(el => pause(el));
  });
  document.addEventListener('riki:animations-ready', () => scan(document));
  if (reduceMotion) {
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', syncMotion);
    else if (reduceMotion.addListener) reduceMotion.addListener(syncMotion);
  }
  new MutationObserver(syncMotion).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class']
  });

  window.refRarityRing = value => {
    const amount = Number(value) || 0;
    if (amount >= 10) return 'rr rr-gold';
    if (amount >= 5) return 'rr rr-violet';
    if (amount >= 2) return 'rr rr-blue';
    return 'rr rr-emerald';
  };

  const medalBackground = {
    1: 'linear-gradient(135deg,#fde047,#b45309)',
    2: 'linear-gradient(135deg,#e5e7eb,#6b7280)',
    3: 'linear-gradient(135deg,#fdba74,#92400e)'
  };
  window.refRankMedal = rank => {
    const value = Number(rank) || 0;
    const background = medalBackground[value];
    return background
      ? `<span class="rkm rkm-${value}" style="background:${background}">${value}</span>`
      : `<span class="rkm rkm-n">${value}</span>`;
  };

  window.refInviteStat = (label, value, icon) =>
    `<div class="ref-stat"><span class="ref-stat-ic">${icon || window.refIcon('users', 16)}</span>` +
    `<div><small>${escapeHtml(label)}</small><b>${escapeHtml(value)}</b></div></div>`;

  window.refVipProgress = options => {
    const value = options || {};
    const percent = Math.max(0, Math.min(100, Number(value.pct) || 0));
    const remaining = value.left == null ? '' : value.left;
    return `<div class="ref-vip"><div class="ref-vip-top"><b>${escapeHtml(value.label || '')}</b>` +
      `<span>${escapeHtml(value.hint || '')}</span></div>` +
      `<div class="ref-vip-bar"><b style="width:${percent}%"></b></div>` +
      `<div class="ref-vip-ft"><span>${escapeHtml(value.leftLabel || 'Turnover')}</span>` +
      `<span>${escapeHtml(remaining)}</span></div></div>`;
  };
})();
