// Thin React owner for a screen whose game logic still runs in the legacy
// engine. React owns the host element (so app-shell tracks it and the legacy
// renderer no longer wipes it), while the legacy render/init function is
// re-invoked on mount and on every navigation to keep dynamic state fresh.
import { r as React } from '../vendor/react-runtime.js';
const h = React.createElement;

export function LegacyScreen({ id }) {
  const shells = (typeof window !== 'undefined' && window.RIKI_SHELLS) || {};
  const legacy = (typeof window !== 'undefined' && window.RIKI_LEGACY_ENTER) || {};
  const shell = shells[id] || '';
  React.useEffect(() => {
    const run = () => { try { const fn = legacy[id]; if (typeof fn === 'function') fn(); } catch (e) { console.warn('legacy init', id, e); } };
    run();
  });
  return h('div', { className: 'rt-legacy-screen', 'data-legacy-screen': id, dangerouslySetInnerHTML: { __html: shell } });
}
export default LegacyScreen;
