// RIKI workspace router.
// The app used to keep a private `stack` array inside js/app.js. This module
// owns route metadata, the browser history entry, back navigation and guards,
// so screens, the Telegram BackButton and deep links all agree on one route.
// Classic script on purpose: app.js and screens.js are classic scripts.
(function (global) {
  'use strict';

  var routes = new Map();
  var listeners = new Set();
  var renderer = null;
  var current = null;
  var depth = 0;
  var started = false;
  var MONEY = { topup: 1, withdraw: 1, transfer: 1 };

  function titleFor(id) {
    var labels = {
      home: 'Asosiy', playhub: 'Play', race: 'Race', rocket: 'Rocket',
      pvphub: 'PvP', pvp: 'PvP', tvt: 'TvT', upgrade: 'Upgrade',
      mines: 'Mines', spins: 'Spins', plinko: 'Plinko', dice: 'Dice',
      crafts: 'Crafts', backpack: 'Inventar', invite: 'Taklif',
      leader: 'Reyting', earn: 'Vazifalar', profile: 'Profil', settings: 'Sozlamalar'
    };
    return (labels[id] || id) + ' · RIKI Training';
  }

  function metaFor(id) {
    return routes.get(id) || {
      id: id,
      title: titleFor(id),
      tab: false,
      main: false,
      guard: null
    };
  }

  function readHash() {
    var raw = String(location.hash || '').replace(/^#\/?/, '');
    if (!raw) return null;
    try { return decodeURIComponent(raw.split('?')[0]) || null; } catch (e) { return null; }
  }

  function hashFor(id) { return '#/' + encodeURIComponent(id); }

  function screenExists(id) {
    var el = id ? document.getElementById(id) : null;
    return !!(el && el.classList.contains('screen'));
  }

  function register(id, meta) {
    if (!id) throw new Error('route id required');
    routes.set(id, Object.assign({ id: id, title: titleFor(id), tab: false, main: false, guard: null }, routes.get(id) || {}, meta || {}));
    return api;
  }

  function collectScreens() {
    var nodes = document.querySelectorAll('.screen[id]');
    for (var i = 0; i < nodes.length; i++) {
      var id = nodes[i].id;
      if (!routes.has(id)) register(id, {});
    }
  }

  function commit(id, reason, replaceHash) {
    var previous = current;
    current = id;
    document.title = metaFor(id).title;
    if (typeof renderer === 'function') renderer(id, metaFor(id));
    if (replaceHash || readHash() !== id) {
      try { history.replaceState({ route: id, depth: depth }, '', hashFor(id)); } catch (e) {}
    }
    listeners.forEach(function (fn) {
      try { fn({ id: id, meta: metaFor(id), previous: previous, reason: reason }); } catch (e) { console.warn('router listener:', e); }
    });
  }

  var api = {
    register: register,

    setRenderer: function (fn) {
      renderer = typeof fn === 'function' ? fn : null;
      return api;
    },

    current: function () { return current; },

    route: function (id) { return metaFor(id); },

    routes: function () { return Array.from(routes.values()); },

    subscribe: function (fn) {
      listeners.add(fn);
      return function () { listeners.delete(fn); };
    },

    navigate: function (id, options) {
      options = options || {};
      if (!id || !screenExists(id)) return false;
      var meta = metaFor(id);
      // Practice mode keeps the simulation marker in front of money routes.
      if (global.LOCAL_POINTS_PREVIEW && MONEY[id]) {
        if (typeof global.openDeposit === 'function') global.openDeposit();
        return false;
      }
      if (typeof meta.guard === 'function' && meta.guard(id, meta) === false) return false;
      if (id === current && options.rerender !== true) {
        if (typeof renderer === 'function') renderer(id, meta);
        return true;
      }
      var nextDepth = options.replace ? depth : depth + 1;
      try {
        history[options.replace ? 'replaceState' : 'pushState']({ route: id, depth: nextDepth }, '', hashFor(id));
      } catch (e) {}
      depth = nextDepth;
      commit(id, options.reason || 'navigate', true);
      return true;
    },

    back: function () {
      if (depth > 0) { history.back(); return true; }
      return api.navigate('home', { replace: true, reason: 'back' });
    },

    start: function () {
      if (started) return false;
      if (!renderer) return false;
      started = true;
      collectScreens();
      var on = document.querySelector('.screen.on[id]');
      var initial = (on && on.id) || 'home';
      current = initial;
      depth = 0;
      var deep = readHash();
      if (deep && deep !== initial && screenExists(deep)) {
        try { history.replaceState({ route: initial, depth: 0 }, '', hashFor(initial)); } catch (e) {}
        api.navigate(deep, { reason: 'deep-link' });
      } else {
        try { history.replaceState({ route: initial, depth: 0 }, '', hashFor(initial)); } catch (e) {}
        document.title = metaFor(initial).title;
      }
      listeners.forEach(function (fn) {
        try { fn({ id: current, meta: metaFor(current), previous: null, reason: 'start' }); } catch (e) {}
      });
      return true;
    }
  };

  window.addEventListener('popstate', function () {
    if (!started) return;
    var id = readHash();
    if (!id || !screenExists(id)) { id = 'home'; }
    depth = Math.max(0, (history.state && history.state.depth) || 0);
    commit(id, 'history', false);
  });

  window.addEventListener('hashchange', function () {
    if (!started) return;
    var id = readHash();
    if (!id || !screenExists(id) || id === current) return;
    commit(id, 'hash', false);
  });

  global.RIKI_ROUTER = api;
})(window);
