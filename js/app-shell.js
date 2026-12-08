// Training app shell.
// One place owns the React roots for the screens that the migration has
// converted, and registers each root as the screen's enter handler so the
// router, the legacy `ENTER` map and React all agree on what is mounted.
import { r as React, c as Client, d as DOM } from './vendor/react-runtime.js';

const h = React.createElement;

export function createAppShell(options = {}) {
  const entries = new Map();
  const enter = options.enter || (typeof ENTER !== 'undefined' ? ENTER : {});
  const router = options.router || (typeof window !== 'undefined' ? window.RIKI_ROUTER : null);

  function makeDraw(id, entry) {
    return () => {
      entry.root.render(h(entry.Component, entry.props));
      return true;
    };
  }

  function mount(id, Component, props) {
    const host = document.getElementById(id);
    if (!host || !Component) return null;
    if (entries.has(id)) return entries.get(id).draw;
    host.dataset.reactMounted = '1';
    host.onclick = null;
    const entry = {
      id,
      Component,
      props: props || {},
      root: Client.createRoot(host)
    };
    entry.draw = makeDraw(id, entry);
    entries.set(id, entry);
    enter[id] = entry.draw;
    entry.draw();
    return entry.draw;
  }

  function refresh(id) {
    const entry = entries.get(id);
    if (!entry) return false;
    entry.draw();
    return true;
  }

  function update(id, props) {
    const entry = entries.get(id);
    if (!entry) return false;
    entry.props = Object.assign({}, entry.props, props || {});
    entry.draw();
    return true;
  }

  function has(id) { return entries.has(id); }

  function ids() { return Array.from(entries.keys()); }

  function mountAll(list) {
    DOM.flushSync(() => {
      list.forEach(({ id, Component, props }) => mount(id, Component, props));
    });
    return ids();
  }

  return { mount, mountAll, refresh, update, has, ids, router };
}

export default createAppShell;
