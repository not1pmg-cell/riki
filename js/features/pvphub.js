// PvP / TvT hub, React-owned.
// Reads the live practice engines (PV/TV from app.js) on a one-second tick and
// renders the same reference cards: the PvP slot row, the Ice/Fire split bar
// and the PvP leaderboard with prize tiles. Legacy pvHub() is skipped while
// this component owns the screen, so nothing repaints these nodes.
import { r as React } from '../vendor/react-runtime.js';
import { readLeaderboard } from './leaderboard.js';
import { Icon } from '../reference-components.js';

const h = React.createElement;

const uz = () => { try { return typeof LANG === 'function' && LANG() === 'uz'; } catch (e) { return false; } };
const t = (en, uzText) => (uz() ? uzText : en);

function markup(html) { return { __html: html || '' }; }
function engine(name) {
  try { return name === 'PV' ? PV : TV; } catch (e) { return (typeof window !== 'undefined' && window[name]) || null; }
}
function fmtNumber(value) {
  try { if (typeof fmt === 'function') return fmt(value); } catch (e) {}
  return (Math.round(Number(value || 0) * 100) / 100).toFixed(2);
}
function shortNumber(value) {
  try { if (typeof fmtK === 'function') return fmtK(value); } catch (e) {}
  return String(Math.round(Number(value || 0)));
}
function avatar(player) {
  try { if (typeof pvAv === 'function') return pvAv(player); } catch (e) {}
  return '<span class="av"></span>';
}
function gram() {
  try { return typeof GEM !== 'undefined' ? GEM : ''; } catch (e) { return ''; }
}
function prizeGift(index) {
  const names = (typeof window !== 'undefined' && window.RIKI_LB_PRIZE) || [];
  const name = names[Math.min(index, names.length - 1)];
  if (!name) return null;
  try { return (typeof GBN !== 'undefined' && GBN[name]) || (typeof byName === 'function' ? byName(name) : null); } catch (e) { return null; }
}
function prizeTile(index) {
  const gift = prizeGift(index);
  if (!gift) return '<img class="x" src="assets/hub2/ic_x.png" alt="">';
  try { return typeof GI === 'function' ? GI(gift) : ''; } catch (e) { return ''; }
}
function pvpTotal() {
  const pv = engine('PV') || { pl: [] };
  const sum = (pv.pl || []).reduce((total, player) => total + (Number(player.amt) || 0), 0);
  return Math.round(sum * 100) / 100;
}
function teamSums() {
  const tv = engine('TV') || { ice: [], fire: [] };
  const sum = (list) => (list || []).reduce((total, player) => total + (Number(player.amt) || 0), 0);
  return { ice: sum(tv.ice), fire: sum(tv.fire) };
}
function pvpStatus(pv) {
  if (pv.end && pv.phase === 'wait') return `<img src="assets/hub2/ic_timer.png" alt="">${t('Starts in', 'Boshlanishiga')} ${Math.max(0, Math.ceil((pv.end - Date.now()) / 1000))}s`;
  if (pv.phase === 'wait') return (pv.pl || []).length ? `${Math.max(1, 2 - pv.pl.length)} ${t('more to start', 'tanaffus')}` : t('Waiting for players', 'O‘yinchilar kutilmoqda');
  return `<i class="ld"></i>${t('Live', 'Jonli')}`;
}
function leaderboardEnd() {
  const now = new Date();
  const end = new Date(now);
  end.setDate(now.getDate() + ((8 - now.getDay()) % 7 || 7));
  end.setHours(0, 0, 0, 0);
  const left = end - now;
  return `${t('Ends in', 'Tugaydi')} ${Math.floor(left / 864e5)}d ${Math.floor((left % 864e5) / 36e5)}h`;
}
function tvtStatus(tv) {
  if (tv.end && tv.phase === 'wait') return `<img src="assets/hub2/ic_timer.png" alt="">${t('Starts in', 'Boshlanishiga')} ${Math.max(0, Math.ceil((tv.end - Date.now()) / 1000))}s`;
  if (tv.phase === 'wait') {
    if (!(tv.ice || []).length && !(tv.fire || []).length) return t('Waiting for players', 'O‘yinchilar kutilmoqda');
    return !(tv.ice || []).length ? t('Waiting for Ice', 'Ice kutilmoqda') : t('Waiting for Fire', 'Fire kutilmoqda');
  }
  return t('Live', 'Jonli');
}

export function Pvphub() {
  const [, force] = React.useState(0);
  React.useEffect(() => {
    const timer = setInterval(() => force((n) => n + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const pv = engine('PV') || { pl: [], phase: 'wait' };
  const tv = engine('TV') || { ice: [], fire: [], phase: 'wait' };
  const total = pvpTotal();
  const players = [...(pv.pl || [])].sort((a, b) => (Number(b.amt) || 0) - (Number(a.amt) || 0));
  const { ice, fire } = teamSums();
  const share = ice + fire ? ice / (ice + fire) : 0.5;
  const split = !(tv.ice || []).length && (tv.fire || []).length ? 0
    : !(tv.fire || []).length && (tv.ice || []).length ? 100
    : Number((8 + share * 84).toFixed(1));
  const board = (() => { try { return readLeaderboard('pvp'); } catch (e) { return { rows: [], rank: 0, mine: 0 }; } })();
  const trio = players.slice(0, 3);

  return h(React.Fragment, null,
    h('div', { className: 'e-pv', 'data-go': 'pvp', onClick: () => { if (typeof window.go === 'function') window.go('pvp'); } },
      h('div', { className: 'h' },
        h('img', { src: 'assets/hub2/ic_pvp_swords.png', alt: '' }),
        h('b', null, 'PvP'),
        h('span', { className: 'st', dangerouslySetInnerHTML: markup(pvpStatus(pv)) })),
      h('small', null, t('Winner takes all', 'G‘olib hammasini oladi')),
      h('div', { className: 'slots' },
        ...players.map((player, i) => {
          const percent = (Number(player.amt) || 0) / (total || 1) * 100;
          return h('div', { key: `p${i}`, className: 'slot p', style: { '--c': player.c } },
            h('span', { dangerouslySetInnerHTML: markup(avatar(player)) }),
            h('b', null, player.name),
            h('em', null, percent < 10 ? percent.toFixed(1) + '%' : Math.round(percent) + '%'));
        }),
        ...Array.from({ length: Math.max(0, 6 - players.length) }, (_, i) => h('div', { key: `e${i}`, className: 'slot e' }, '+'))),
      h('div', { className: 'f' },
        h('span', null, t('Total pot', 'Umumiy pot')),
        h('span', { className: 'gm', dangerouslySetInnerHTML: markup(gram()) }),
        h('b', null, fmtNumber(total)),
        h('span', { className: 'phavs' },
          ...trio.map((player, i) => h('span', { key: i, dangerouslySetInnerHTML: markup(avatar(player)) })),
          ...Array.from({ length: Math.max(0, 3 - trio.length) }, (_, i) => h('span', { key: 'x' + i, className: 'av' }))),
        h('button', { className: 'joinb', type: 'button', onClick: (event) => { event.stopPropagation(); if (typeof window.go === 'function') window.go('pvp'); } }, t('Join', 'Kirish'), h('i', null, '›')))),
    h('div', { className: 'e-tv dyn', 'data-go': 'tvt', style: { '--s': split + '%' }, onClick: () => { if (typeof window.go === 'function') window.go('tvt'); } },
      h('div', { className: 'tvbg' },
        h('i', { className: 'bi' }),
        h('i', { className: 'bf' }),
        h('svg', { className: 'bz', viewBox: '0 0 20 100', preserveAspectRatio: 'none' },
          h('polyline', { points: '10,0 4,12 14,24 5,37 15,50 6,63 14,76 4,88 11,100', fill: 'none' }))),
      h('div', { className: 'h' },
        h('img', { src: 'assets/hub2/ic_tvt_shield.png', alt: '' }),
        h('b', null, 'TvT'),
        h('span', { className: 'livep st', dangerouslySetInnerHTML: markup(tvtStatus(tv)) })),
      h('small', null, t('Winning team splits the pot', 'G‘olib jamoa potni bo‘ladi')),
      h('div', { className: 'r' },
        h('div', { className: 'l' },
          h('img', { src: 'assets/hub2/ic_snow.png', alt: '' }), 'Ice ',
          h('i', { className: 'c' }, h('img', { src: 'assets/hub2/ic_people.png', alt: '' }), h('span', null, String((tv.ice || []).length))),
          h('i', { className: 'c' }, `x${ice ? ((ice + fire) / ice).toFixed(2) : '0'}`)),
        h('div', { className: 'rr' },
          h('i', { className: 'c' }, `x${fire ? ((ice + fire) / fire).toFixed(2) : '0'}`),
          h('i', { className: 'c' }, h('img', { src: 'assets/hub2/ic_people.png', alt: '' }), h('span', null, String((tv.fire || []).length))),
          'Fire ', h('img', { src: 'assets/hub2/ic_flame.png', alt: '' }))),
      h('div', { className: 'v' },
        h('b', null, h('span', { className: 'gm', dangerouslySetInnerHTML: markup(gram()) }), h('span', null, fmtNumber(ice))),
        h('b', null, h('span', null, fmtNumber(fire)), h('span', { className: 'gm', dangerouslySetInnerHTML: markup(gram()) }))),
      h('button', { className: 'joinw', type: 'button', onClick: (event) => { event.stopPropagation(); if (typeof window.go === 'function') window.go('tvt'); } }, t('Join', 'Kirish'), h('i', null, '›'))),
    h('div', { className: 'e-lb' },
      h('div', { className: 'h' },
        h('img', { className: 'ti', src: 'assets/hub2/ic_lb.png', alt: '' }),
        h('b', null, t('PvP leaderboard', 'PvP reytingi')),
        h('img', { className: 'q', src: 'assets/hub2/ic_q_badge.png', alt: '' }),
        h('span', { className: 'ends', id: 'lbEnds' }, leaderboardEnd())),
      h('div', { className: 'pz' },
        ...[1, 0, 2].map((index) => h('div', { key: index, className: `p p${index + 1}` },
          h('em', null, ['1st', '2nd', '3rd'][index]),
          h('i', { 'data-pz': index, dangerouslySetInnerHTML: markup(prizeTile(index)) })))),
      h('div', { id: 'phLb' },
        board.rows.slice(0, 10).map((row, i) => h('div', { key: row.id + i, className: `r${i < 3 ? ' t' + (i + 1) : ''}${row.mine ? ' me' : ''}` },
          h('span', { className: 'rk' }, String(i + 1)),
          h('span', { dangerouslySetInnerHTML: markup(avatar({ name: row.name, photo: row.photo })) }),
          h('b', null, row.name),
          h('span', { className: 'g', dangerouslySetInnerHTML: markup(prizeTile(i)) }),
          h('span', { className: 'sc' }, h(Icon, { kind: 'swords', size: 13 }), shortNumber(row.s)))))
    ));
}
