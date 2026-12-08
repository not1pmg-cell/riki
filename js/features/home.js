// Home screen, React-owned.
// Reference layout: a live-drop ticker above a stack of animated feature
// banners. Every asset is local (bundled posters/MP4s and box art); the header
// keeps the GRAM simulation marker. The Play hub banner keeps its captured
// composition, re-armed after mount because React replaced the static node.
import { r as React } from '../vendor/react-runtime.js';
import { LiveTicker } from './live-ticker.js';

const h = React.createElement;

const uz = () => { try { return typeof LANG === 'function' && LANG() === 'uz'; } catch (e) { return false; } };
const t = (en, uzText) => (uz() ? uzText : en);

const BANNERS = [
  {
    id: 'rocket',
    video: 'assets/home/v/ban_rocket.mp4?v=20261206-motion3',
    poster: 'assets/home/ban_rocket.png?v=20261206-motion3',
    kicker: t('Crash', 'Crash'),
    title: 'Rocket',
    note: t('Virtual GRAM only', 'Faqat virtual GRAM')
  },
  {
    id: 'pvphub',
    video: 'assets/home/v/ban_pvp.mp4?v=20261206-motion3',
    poster: 'assets/home/ban_pvp.png?v=20261206-motion3',
    kicker: t('Gift battles', 'Sovg‘a janglari'),
    title: 'PvP & TvT',
    note: t('Simulated opponents', 'Simulyatsiya raqiblar')
  },
  {
    id: 'playhub',
    video: 'assets/home/v/ban_playhub.mp4',
    poster: 'assets/home/v/ban_playhub.jpg',
    title: 'Play hub',
    capture: true
  }
];

function Banner({ banner }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!banner.capture || !ref.current) return;
    try { if (typeof window.RIKI_CAPTURE_PLAYHUB === 'function') window.RIKI_CAPTURE_PLAYHUB(ref.current); } catch (e) { console.warn('playhub banner:', e); }
  }, [banner.capture]);
  return h('button', {
    ref,
    className: 'epic-ban',
    type: 'button',
    'data-go': banner.id,
    'aria-label': banner.title || 'Play hub',
    onClick: () => { if (typeof window.go === 'function') window.go(banner.id); }
  },
    h('video', {
      className: 'bv', src: banner.video, poster: banner.poster,
      autoPlay: true, muted: true, loop: true, playsInline: true,
      preload: 'auto', 'aria-hidden': true
    }),
    null);
}

export function Home() {
  const boxes = React.useMemo(() => {
    try { return typeof window.RIKI_HOME_BOXES === 'function' ? window.RIKI_HOME_BOXES() : ''; } catch (e) { return ''; }
  }, []);
  return h(React.Fragment, null,
    h('div', { className: 'live' },
      h('div', { className: 'lbl' }, t('Live', 'Jonli')),
      h(LiveTicker)),
    h('div', { className: 'epic-home-banners' },
      ...BANNERS.map((banner) => h(Banner, { key: banner.id, banner }))),
    h('div', { className: 'boxes', id: 'boxGrid', dangerouslySetInnerHTML: { __html: boxes } }));
}
