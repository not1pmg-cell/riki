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

  /* Virtual collection animations: bounded lifecycle, no external assets,
     no game, wallet, inventory or account mutations. */
  var virtualRecords = new Map();
  var virtualObserver = null;
  var collectionWatcher = null;
  var preferenceWatcher = null;
  var motionPreference = null;
  var virtualCollection = null;

  function isVirtualCollection(el) {
    return typeof LOCAL_POINTS_PREVIEW !== 'undefined' && LOCAL_POINTS_PREVIEW &&
      el && typeof el.closest === 'function' && !!el.closest('#backpack');
  }
  function shouldReduceMotion() {
    return document.documentElement.classList.contains('riki-training-reduced') ||
      !!(motionPreference && motionPreference.matches);
  }
  function synchronizeAnimation(record) {
    if (!record.anim) return;
    var reduced = shouldReduceMotion();
    var play = record.visible && !document.hidden && !record.manuallyPaused && !reduced;
    if (reduced) {
      if (record.mode !== 'reduced') record.anim.goToAndStop(0, true);
      record.mode = 'reduced';
    } else if (play) {
      if (record.mode !== 'playing') record.anim.play();
      record.mode = 'playing';
    } else {
      if (record.mode !== 'paused') record.anim.pause();
      record.mode = 'paused';
    }
  }
  function destroyVirtual(el, record) {
    if (virtualObserver) virtualObserver.unobserve(el);
    if (record.anim) {
      try { record.anim.stop(); } catch (_) {}
      try { record.anim.destroy(); } catch (_) {}
    }
    record.anim = null;
    virtualRecords.delete(el);
    delete el.dataset.rlottiePlayed;
    el.classList.remove('rl-on');
  }
  function updateVirtual(el, record) {
    if (!el.isConnected || !isVirtualCollection(el)) { destroyVirtual(el, record); return; }
    if (!record.anim && record.visible && !document.hidden && window.lottie) {
      var data = variantData(el.dataset.rlottie);
      if (data) {
        try {
          record.anim = window.lottie.loadAnimation({
            container: el, renderer: 'canvas', loop: true, autoplay: false,
            rendererSettings: {preserveAspectRatio: 'xMidYMid meet', clearCanvas: true},
            animationData: JSON.parse(JSON.stringify(data))
          });
          try { if (record.anim.setSubframe) record.anim.setSubframe(false); } catch (_) {}
          el.dataset.rlottiePlayed = '1';
          el.classList.add('rl-on');
          // Some renderers emit DOMLoaded after the initial visibility check.
          if (record.anim.addEventListener) record.anim.addEventListener('DOMLoaded', function () {
            if (!virtualRecords.has(el)) return;
            record.mode = null;
            synchronizeAnimation(record);
          });
        } catch (_) {
          try { if (record.anim) record.anim.destroy(); } catch (_) {}
          record.anim = null;
          el.replaceChildren();
          delete el.dataset.rlottiePlayed;
          el.classList.remove('rl-on');
          return;
        }
      }
    }
    synchronizeAnimation(record);
  }
  function refreshVirtual() {
    virtualRecords.forEach(function (record, el) { updateVirtual(el, record); });
  }
  function installVirtualLifecycle() {
    if (virtualCollection) return;
    virtualCollection = document.getElementById('backpack');
    if (!virtualCollection) return;
    if (typeof window.matchMedia === 'function') {
      motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (motionPreference.addEventListener) motionPreference.addEventListener('change', refreshVirtual);
      else if (motionPreference.addListener) motionPreference.addListener(refreshVirtual);
    }
    if (typeof IntersectionObserver === 'function') {
      virtualObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var record = virtualRecords.get(entry.target);
          if (!record) return;
          record.visible = entry.isIntersecting;
          updateVirtual(entry.target, record);
        });
      }, {rootMargin:'0px'});
    }
    if (typeof MutationObserver === 'function') {
      collectionWatcher = new MutationObserver(refreshVirtual);
      collectionWatcher.observe(virtualCollection, {childList:true,subtree:true,attributes:true,attributeFilter:['class']});
      preferenceWatcher = new MutationObserver(refreshVirtual);
      preferenceWatcher.observe(document.documentElement, {attributes:true,attributeFilter:['class']});
    }
    document.addEventListener('visibilitychange', refreshVirtual);
    document.addEventListener('riki:animations-ready', refreshVirtual);
  }
  function mountVirtual(el) {
    installVirtualLifecycle();
    if (!virtualCollection || virtualRecords.has(el)) return;
    var record = {anim:null,visible:!virtualObserver,manuallyPaused:false,mode:null};
    virtualRecords.set(el, record);
    if (virtualObserver) virtualObserver.observe(el);
    else updateVirtual(el, record);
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
    var nodes = Array.from(scope.querySelectorAll('[data-rlottie]:not([data-rlottie-played])')).filter(function (el) {
      if (isVirtualCollection(el)) { mountVirtual(el); return false; }
      return true;
    });
    if (!nodes.length) return;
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

  function pause(el) {
    var record = virtualRecords.get(el);
    if (record) { record.manuallyPaused = true; synchronizeAnimation(record); return; }
    var a = started.get(el); if (a) { try { a.pause(); } catch (e) {} }
  }
  function play(el) {
    var record = virtualRecords.get(el);
    if (record) { record.manuallyPaused = false; updateVirtual(el, record); return; }
    var a = started.get(el); if (a) { try { a.play(); } catch (e) {} }
  }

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
