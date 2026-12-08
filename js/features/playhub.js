// Play hub screen, React-owned.
// The same local animated card material as the reference: each card plays its
// bundled MP4 over its poster. Nothing is fetched off-device.
import { r as React } from '../vendor/react-runtime.js';
import { LiveTicker } from './live-ticker.js';

const h = React.createElement;

const uz = () => { try { return typeof LANG === 'function' && LANG() === 'uz'; } catch (e) { return false; } };
const t = (en, uzText) => (uz() ? uzText : en);

const GAMES = [
  { id: 'upgrade', label: 'Upgrade', hint: t('x1.5 – x10', 'x1.5 – x10'), wide: true },
  { id: 'race', label: t('Race', 'Poyga'), hint: t('Live track', 'Jonli trek') },
  { id: 'mines', label: 'Mines', hint: t('1 – 24 mines', '1 – 24 mina') },
  { id: 'spins', label: 'Spins', hint: t('Wheel', 'G‘ildirak') },
  { id: 'plinko', label: 'Plinko', hint: t('Risk levels', 'Risk darajalari') },
  { id: 'dice', label: 'Dice', hint: t('Over / under', 'Yuqori / past') },
  { id: 'crafts', label: 'Crafts', hint: t('Combine gifts', 'Sovg‘alarni birlashtirish') }
];

function Card({ game }) {
  return h('button', {
    className: `hubimg hv${game.wide ? ' wide' : ''}`,
    type: 'button',
    'data-go': game.id,
    'aria-label': game.label,
    onClick: () => { if (typeof window.go === 'function') window.go(game.id); }
  },
    h('video', {
      src: `assets/playhub/v/${game.id}.mp4?v=20261204x`,
      poster: `assets/playhub/v/${game.id}.jpg?v=20261204x`,
      autoPlay: true, muted: true, loop: true, playsInline: true,
      preload: 'auto', 'aria-hidden': true
    }));
}

export function Playhub() {
  return h(React.Fragment, null,
    h('div', { className: 'live' },
      h('div', { className: 'lbl' }, t('Live', 'Jonli')),
      h(LiveTicker, { id: 'feed2' })),
    h(Card, { game: GAMES[0] }),
    h('div', { className: 'hubg' }, ...GAMES.slice(1).map((game) => h(Card, { key: game.id, game }))));
}
