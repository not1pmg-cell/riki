// Local, dependency-free equivalents of the reference presentation modules.
// Source: reference_files/assets/*.js (Epic production bundles).
// Only visual behaviour is ported: no API, wallet, account or payment calls.
(function () {
  'use strict';

  /* ---------------- animated-gift-yIYwdcBz.js ----------------
     The reference GiftLottie starts the animation only when the tile is on
     screen (IntersectionObserver), supports play/pause, and never crashes when
     the animation data is missing. The same behaviour is applied here with the
     bundled local animation data (window.RIKI_ANIMATIONS). */
  var started = new WeakMap();

  function variantData(variant) {
    var table = window.RIKI_ANIMATIONS || {};
    return table[variant] || table.gift || null;
  }

  function startOne(el) {
    if (!el || started.has(el) || el.dataset.rlottiePlayed === '1') return;
    if (!window.lottie) return;
    var data = variantData(el.dataset.rlottie);
    if (!data) return;
    var reduced = document.documentElement.classList.contains('riki-training-reduced');
    var anim = null;
    try {
      anim = window.lottie.loadAnimation({
        container: el,
        renderer: 'svg',
        loop: true,
        autoplay: !reduced,
        animationData: JSON.parse(JSON.stringify(data))
      });
      if (reduced) anim.goToAndStop(24, true);
    } catch (e) { return; }
    started.set(el, anim);
    el.dataset.rlottiePlayed = '1';
    el.classList.add('rl-on');
  }

  function scan(root) {
    var scope = root && root.querySelectorAll ? root : document;
    var nodes = scope.querySelectorAll('[data-rlottie]:not([data-rlottie-played])');
    if (typeof IntersectionObserver !== 'function') {
      nodes.forEach(startOne);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { startOne(entry.target); io.unobserve(entry.target); }
      });
    }, { rootMargin: '80px' });
    nodes.forEach(function (node) { io.observe(node); });
  }

  function pause(el) { var a = started.get(el); if (a) { try { a.pause(); } catch (e) {} } }
  function play(el) { var a = started.get(el); if (a) { try { a.play(); } catch (e) {} } }

  window.refMountLottie = scan;
  window.refLottiePause = pause;
  window.refLottiePlay = play;

  /* ---------------- epic-upgrade-CT4_XlrI.js ----------------
     The reference marks a gift tile with a rarity ring:
     >=10 gold, >=5 violet, >=2 blue, otherwise emerald. */
  window.refRarityRing = function (value) {
    var v = Number(value) || 0;
    if (v >= 10) return 'rr rr-gold';
    if (v >= 5) return 'rr rr-violet';
    if (v >= 2) return 'rr rr-blue';
    return 'rr rr-emerald';
  };

  /* ---------------- epic-leaderboard-BZj2EGgj.js ----------------
     Top three rows get a metallic rank medal instead of a plain number. */
  var MEDAL = {
    1: 'linear-gradient(135deg,#fde047,#b45309)',
    2: 'linear-gradient(135deg,#e5e7eb,#6b7280)',
    3: 'linear-gradient(135deg,#fdba74,#92400e)'
  };
  window.refRankMedal = function (rank) {
    var n = Number(rank) || 0;
    var bg = MEDAL[n];
    if (!bg) return '<span class="rkm rkm-n">' + n + '</span>';
    return '<span class="rkm rkm-' + n + '" style="background:' + bg + '">' + n + '</span>';
  };

  /* ---------------- epic-invite-CJop0GuI.js ----------------
     Small labelled statistic card used on the invite screen. */
  window.refInviteStat = function (label, value, icon) {
    return '<div class="ref-stat"><span class="ref-stat-ic">' + (icon || window.refIcon('users', 16)) + '</span>' +
      '<div><small>' + label + '</small><b>' + value + '</b></div></div>';
  };

  /* ---------------- profile-BWJypYu8.js ----------------
     VIP progress block: current turnover, next level and a fill bar. */
  window.refVipProgress = function (opts) {
    var o = opts || {};
    var pct = Math.max(0, Math.min(100, Number(o.pct) || 0));
    var left = o.left != null ? o.left : '';
    return '<div class="ref-vip">' +
      '<div class="ref-vip-top"><b>' + (o.label || '') + '</b><span>' + (o.hint || '') + '</span></div>' +
      '<div class="ref-vip-bar"><b style="width:' + pct + '%"></b></div>' +
      '<div class="ref-vip-ft"><span>' + (o.leftLabel || 'Turnover') + '</span><span>' + left + '</span></div>' +
      '</div>';
  };
})();
