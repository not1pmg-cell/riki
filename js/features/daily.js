// Daily Box screen, React-owned.
// The reel, its spin timing and the cooldown countdown live in React state.
// Gift art and the reward sheet are the existing local ones (assets/box/i/*),
// so the screen keeps the reference artwork without any remote request.
import { r as React } from '../vendor/react-runtime.js';

const h = React.createElement;

const uz = () => { try { return typeof LANG === 'function' && LANG() === 'uz'; } catch (e) { return false; } };
const t = (en, uzText) => (uz() ? uzText : en);

function appState() { try { return typeof S !== 'undefined' ? S : window.S; } catch (e) { return window.S; } }
function markup(html) { return { __html: html || '' }; }
function art() { try { return typeof GEM !== 'undefined' ? GEM : ''; } catch (e) { return ''; } }
function itemArt(gift) {
  try { return typeof GI === 'function' ? GI(gift) : ''; } catch (e) { return ''; }
}
function daily() { return (typeof window !== 'undefined' && window.RIKI_DAILY) || null; }
function odds() {
  const api = daily();
  try {
    if (api && api.odds) return api.odds();
    if (typeof dailyOdds === 'function') return dailyOdds();
  } catch (e) {}
  return [];
}
function showcase(outs) {
  if (!outs.length) return { none: true };
  const api = daily();
  try {
    if (api && api.showcase) return api.showcase(outs);
    if (typeof dShow === 'function') return dShow(outs);
  } catch (e) {}
  return outs[Math.floor(Math.random() * outs.length)];
}
function pickWin(outs) {
  if (!outs.length) return { bal: true, v: 0 };
  const api = daily();
  try {
    if (api && api.rollOut) return api.rollOut(outs);
    if (typeof rollOut === 'function') return rollOut(outs);
  } catch (e) {}
  return outs[0];
}
function pay(win) {
  const api = daily();
  try {
    if (api && api.pay) return api.pay(win, 'Daily Box', 0);
    if (typeof boxPay === 'function') return boxPay(win, 'Daily Box', 0);
  } catch (e) { console.warn('daily reward:', e); }
  return undefined;
}
function persist() {
  const api = daily();
  try {
    if (api && api.save) return api.save();
    if (typeof save === 'function') return save();
  } catch (e) {}
  return undefined;
}
function hourMin(ms) {
  try { if (typeof window.hms === 'function') return window.hms(ms); } catch (e) {}
  const left = Math.max(0, ms);
  return `${Math.floor(left / 36e5)}h ${Math.floor((left % 36e5) / 6e4)}m`;
}
function rewardsGrid(outs) {
  const api = daily();
  const cards = (() => {
    try {
      if (api && api.pools) return api.pools({ id: 'daily' }) || [];
      if (typeof bdOuts === 'function') return bdOuts({ id: 'daily' }) || [];
    } catch (e) {}
    return [];
  })();
  const source = cards.length ? cards : outs.filter((o) => !o.bal).sort((a, b) => b.v - a.v);
  const card = (api && api.card) || (typeof ocCard === 'function' ? ocCard : null);
  try {
    if (card) {
      return source.map((o) => (o.tag !== undefined || o.bal ? card(o)
        : `<div class="ocx"><div class="im">${itemArt(o.g)}<em>${Number(o.v).toLocaleString('en-US')} ${art()}</em></div><b>${o.g.n}</b><span class="md">${t('Random', 'Tasodifiy')}</span></div>`)).join('');
    }
  } catch (e) {}
  return '';
}
function topRowHtml() {
  const api = daily();
  try {
    if (api && api.topRow) return api.topRow();
    if (typeof topRow === 'function') return topRow();
  } catch (e) {}
  return '';
}

function Tile({ option }) {
  if (!option) return h('div', { className: 'tl none' });
  if (option.none) return h('div', { className: 'tl none' }, h('img', { src: 'assets/ui/box_tile_nothing.png', alt: '', draggable: false }));
  if (option.bal) return h('div', { className: 'tl bal', dangerouslySetInnerHTML: markup(art()) });
  return h('div', { className: 'tl gf', dangerouslySetInnerHTML: markup(itemArt(option.g)) });
}

export function Daily() {
  const [now, setNow] = React.useState(() => Date.now());
  const [spin, setSpin] = React.useState(null);
  const [offset, setOffset] = React.useState(0);
  const [animate, setAnimate] = React.useState(false);
  const [, force] = React.useState(0);
  const trackRef = React.useRef(null);
  const tileRefs = React.useRef([]);
  const outs = React.useMemo(() => odds(), []);
  const [idle, setIdle] = React.useState(() => Array.from({ length: 14 }, () => showcase(odds())));

  React.useEffect(() => {
    if (spin) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [spin]);

  React.useLayoutEffect(() => {
    if (!spin) return undefined;
    setAnimate(false);
    setOffset(0);
    const frame = requestAnimationFrame(() => {
      const track = trackRef.current;
      const tile = tileRefs.current[38];
      setAnimate(true);
      if (track && tile && track.parentElement) {
        const middle = track.parentElement.clientWidth / 2;
        setOffset(-(tile.offsetLeft + tile.offsetWidth / 2 - middle) + spin.jitter);
      } else {
        setOffset(-1400);
      }
    });
    const finish = setTimeout(() => {
      pay(spin.win);
      setSpin(null);
      setAnimate(false);
      setOffset(0);
      setIdle(Array.from({ length: 14 }, () => showcase(odds())));
      force((n) => n + 1);
    }, 1500);
    return () => { cancelAnimationFrame(frame); clearTimeout(finish); };
  }, [spin]);

  const state = appState() || {};
  const readyAt = (state.daily || 0) + 864e5;
  const left = Math.max(0, readyAt - now);
  const tiles = spin ? spin.items : idle;

  const open = () => {
    const current = appState();
    if (spin || (current.daily || 0) + 864e5 > Date.now()) return;
    const pool = odds();
    const win = pickWin(pool);
    const items = Array.from({ length: 46 }, () => showcase(pool));
    items[38] = win;
    current.daily = Date.now();
    persist();
    setNow(Date.now());
    setSpin({ items, win, jitter: Math.round((Math.random() - 0.5) * 60) });
  };

  return h(React.Fragment, null,
    h('div', { className: 'dbx' },
      h('div', { className: 'dbh' },
        h('span', { className: 'ic2', dangerouslySetInnerHTML: markup((typeof IC !== 'undefined' && IC.cal) || '') }),
        t('Daily Box', 'Kunlik quti'),
        h('small', null, t('Latest TOP drops', 'Eng yaxshi yutuqlar'), h('i'), h('i'))),
      h('div', { dangerouslySetInnerHTML: markup(topRowHtml()) }),
      h('div', { className: 'reel2', 'data-spinning': spin ? '1' : '0' },
        h('div', {
          className: 'tr',
          id: 'dbTr',
          ref: trackRef,
          style: {
            transform: `translateX(${offset}px)`,
            transition: animate ? 'transform .76s cubic-bezier(.08,.72,.12,1)' : 'none'
          }
        }, ...tiles.map((option, i) => h('div', { key: i, ref: (node) => { if (node) tileRefs.current[i] = node; } }, h(Tile, { option })))),
        h('div', { className: 'dim' }),
        h('div', { className: 'ln', style: { background: '#a78bfa' } })),
      left > 0 || spin
        ? h(React.Fragment, null,
          h('div', { className: 'cbin' }, t('Come back in', 'Qaytish vaqti')),
          h('div', { className: 'cdpill', id: 'dbCd' }, h('span', { dangerouslySetInnerHTML: markup((typeof IC !== 'undefined' && IC.clock) || '') }), hourMin(left)))
        : h('button', { className: 'btn-y', id: 'dbGo', type: 'button', style: { marginTop: 12 }, onClick: open },
          h('span', { dangerouslySetInnerHTML: markup((typeof IC !== 'undefined' && IC.gift) || '') }), t('Open Daily Box', 'Kunlik qutini ochish'))),
    h('div', { className: 'boxsec' }, h('span', { dangerouslySetInnerHTML: markup((typeof IC !== 'undefined' && IC.box) || '') }), t('Daily Rewards', 'Kunlik mukofotlar')),
    h('div', { className: 'oc', dangerouslySetInnerHTML: markup(rewardsGrid(outs)) }));
}
