// Shared live-drop ticker, React-owned.
// Practice runs never reach the server, so the ticker shows the bundled
// sample drops from the box catalog and marks them SIM. Real local wins
// (S.myFeed) replace the samples as soon as they exist.
import { r as React } from '../vendor/react-runtime.js';

const h = React.createElement;

const uz = () => { try { return typeof LANG === 'function' && LANG() === 'uz'; } catch (e) { return false; } };
const t = (en, uzText) => (uz() ? uzText : en);

function appState() { try { return typeof S !== 'undefined' ? S : window.S; } catch (e) { return window.S; } }
function markup(html) { return { __html: html || '' }; }

function sampleArt() {
  const data = (typeof window !== 'undefined' && window.BOXDATA) || null;
  if (!data) return [];
  const out = [];
  for (const key in data) {
    const rows = data[key];
    if (!Array.isArray(rows)) continue;
    for (const row of rows) {
      if (out.length >= 24) return out;
      if (!Array.isArray(row) || row[0] === 'bal' || row[0] === 'none' || !row[3]) continue;
      out.push({ hash: row[3], value: Number(row[1]) || 0 });
    }
  }
  return out;
}
function tier(value) {
  try { if (typeof tierOf === 'function') return tierOf(value); } catch (e) {}
  if (value >= 100) return 4;
  if (value >= 25) return 3;
  if (value >= 8) return 2;
  if (value >= 3) return 1;
  return 0;
}
function feedList() {
  const state = appState() || {};
  try { if (typeof NET !== 'undefined' && NET.on) return NET.feed || []; } catch (e) {}
  return state.myFeed || [];
}

export function LiveTicker({ id }) {
  const [, force] = React.useState(0);
  const samples = React.useMemo(() => sampleArt(), []);
  React.useEffect(() => {
    const onChange = () => force((n) => n + 1);
    window.addEventListener('riki:feed', onChange);
    return () => window.removeEventListener('riki:feed', onChange);
  }, []);

  const live = feedList();
  if (live.length) {
    return h('div', { className: 'feed', id, 'aria-label': t('Live drops', 'Jonli yutuqlar') },
      ...live.slice(0, 14).map((entry, i) => {
        const gift = (() => {
          try { return (typeof GBS !== 'undefined' && GBS[entry.sh]) || (typeof byName === 'function' ? byName(entry.n) : null); } catch (e) { return null; }
        })();
        if (!gift) return null;
        return h('div', {
          key: String(entry.t || i) + i,
          className: `fi tiers${tier(entry.v)}`,
          title: `${entry.name || ''} ${Number(entry.v || 0).toFixed(2)} GRAM`,
          dangerouslySetInnerHTML: markup(typeof GI === 'function' ? GI(gift) : '')
        });
      }));
  }

  return h('div', { className: 'feed', id, 'aria-label': t('Sample drops (simulation)', 'Namuna yutuqlar (simulyatsiya)') },
    h('div', { className: 'simfeed', 'aria-label': t('Sample drops, simulation only', 'Namuna yutuqlar, faqat simulyatsiya') },
      ...samples.slice(0, 10).map((item, i) => h('div', {
        key: i,
        className: `fi sim tiers${tier(item.value)}`,
        title: `${item.value.toFixed(2)} GRAM`
      }, h('img', { src: `assets/box/i/${item.hash}.webp`, alt: '', loading: 'lazy', decoding: 'async' }))),
      h('span', { className: 'simtag' }, 'SIM')));
}

export default LiveTicker;
