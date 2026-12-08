// Leaderboard screen, migrated from string-rendering in js/screens.js to a
// React component that reads through the local query client. Data still comes
// from the app's local state (lbData / practice inventory); nothing is fetched.
import { r as React } from '../vendor/react-runtime.js';
import { useQuery, queryClient } from '../query-client.js';
import { PlayerAvatar, Icon } from '../reference-components.js';

const h = React.createElement;

const TABS = [
  ['pvp', 'PvP'],
  ['rich', 'Boylar'],
  ['nft', 'NFT']
];

const WEEK_MS = 604800000;
const WEEK_START = (4 * 86400 + 14 * 3600) * 1000; // Monday 14:00 UTC, same as the server

function periodEnd() {
  return WEEK_START + (Math.floor((Date.now() - WEEK_START) / WEEK_MS) + 1) * WEEK_MS;
}

function remaining(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  return (days ? days + 'd ' : '') + hours + 'h ' + minutes + 'm';
}

function mask(name, mine) {
  const text = String(name || '');
  if (mine || text.length <= 5) return text;
  return text.slice(0, 2) + '***' + text.slice(-2);
}

function myName() {
  try { return (typeof window.pubName === 'function' && window.pubName()) || 'RIKI Training'; } catch (e) { return 'RIKI Training'; }
}

// app.js keeps its store in a `const S` global lexical binding, not on window.
function appState() {
  try { return typeof S !== 'undefined' ? S : window.S; } catch (e) { return window.S; }
}

function balanceFor(kind, state) {
  if (kind === 'pvp') return Number((state && state.pvpScore) || 0);
  if (kind === 'nft') return 0;
  return Number((state && state.bal) || 0);
}

// Reads the practice-mode store, never the network.
export function readLeaderboard(kind) {
  const name = myName();
  const state = appState();
  let board = null;
  try {
    if (kind === 'pvp' && typeof window.lbData === 'function') board = window.lbData('pvp');
    if (kind !== 'pvp' && kind !== 'nft' && typeof window.lbData === 'function') board = window.lbData('points');
  } catch (e) { board = null; }

  let rows = [];
  if (kind === 'nft') {
    const items = (state && Array.isArray(state.inv)) ? state.inv : [];
    const value = items.reduce((sum, item) => sum + (Number(item.v) || 0), 0);
    rows = [{ id: 'local-me', name: name, s: value, mine: true }];
  } else if (board && Array.isArray(board.l)) {
    rows = board.l.map((row) => ({
      id: String(row.id),
      name: row.name || 'Player',
      photo: row.photo,
      s: Number(row.s) || 0,
      mine: !!row.me || String(row.name) === name
    }));
  } else {
    rows = [{ id: 'local-me', name: name, s: balanceFor(kind, state), mine: true }];
  }

  rows = rows.filter((row) => row.s > 0).sort((a, b) => b.s - a.s);
  if (!rows.some((row) => row.mine)) {
    rows.push({ id: 'local-me', name: name, s: balanceFor(kind, state), mine: true });
  }
  const mineIndex = rows.findIndex((row) => row.mine);
  return {
    rows: rows.slice(0, 100),
    rank: mineIndex >= 0 ? mineIndex + 1 : 0,
    mine: mineIndex >= 0 ? rows[mineIndex].s : 0,
    total: rows.length,
    updatedAt: Date.now()
  };
}

function Avatar({ row }) {
  return h(PlayerAvatar, { src: row.photo, name: row.name, size: 35, className: 'av' });
}

function Row({ row, index }) {
  const tone = index < 3 ? ' t' + (index + 1) : '';
  return h('div', { className: 'lr' + tone + (row.mine ? ' me' : '') },
    h('span', { className: 'n' }, index + 1),
    h(Avatar, { row }),
    h('b', null, mask(row.name, row.mine), row.mine ? h('span', { className: 'you' }, 'YOU') : null),
    h('span', { className: 'pz' }, h(Icon, { kind: index < 3 ? 'trophy' : 'gift', size: 18 })),
    h('span', { className: 'lpt' }, Math.round(row.s).toLocaleString('en-US'))
  );
}

export function Leaderboard() {
  const [kind, setKind] = React.useState('pvp');
  const query = useQuery({
    key: ['leaderboard', kind],
    queryFn: () => readLeaderboard(kind),
    staleTime: 15000,
    refetchInterval: 60000
  });

  const data = query.data || { rows: [], rank: 0, mine: 0, total: 0 };
  const refresh = () => {
    queryClient.invalidate('["leaderboard"');
    query.refetch().catch(() => {});
  };
  const help = () => {
    const lines = [
      ['Virtual GRAM only', 'This training copy ranks local practice points. No real balances or prizes are involved.'],
      ['PvP', 'Weekly practice points earned in PvP rounds.'],
      ['Boylar (Rich)', 'Players ranked by their virtual GRAM balance.'],
      ['NFT', 'Value of the virtual items stored on this device.']
    ];
    if (typeof window.howModal === 'function') {
      window.howModal('Leaderboard', lines);
    } else if (typeof window.info === 'function') {
      window.info('Leaderboard', '<div class="helpb">' + lines.map((line) => '<b>' + line[0] + '</b><p>' + line[1] + '</p>').join('') + '</div>');
    }
  };

  return h(React.Fragment, null,
    h('div', { className: 'rt-leagues' },
      h('span', { className: 'rt-league-pill', 'data-league': 'bronze' }, h(Icon, { kind: 'trophy', size: 12 }), 'Bronze'),
      h('span', { className: 'rt-league-pill', 'data-league': 'silver' }, h(Icon, { kind: 'trophy', size: 12 }), 'Silver'),
      h('span', { className: 'rt-league-pill', 'data-league': 'vip' }, h(Icon, { kind: 'trophy', size: 12 }), 'VIP')
    ),
    h('div', { className: 'lbc' },
      h('div', { className: 't' },
        h('img', { className: 'lbti', src: 'assets/lb/tile_trophy.png', alt: '' }),
        'Leaderboard',
        h('button', { id: 'lbQ', type: 'button', onClick: help, 'aria-label': 'Leaderboard help' },
          h('img', { src: 'assets/lb/btn_help.png', alt: '' }))
      ),
      h('div', { className: 'r' },
        h('div', null,
          h('small', null, 'Ends in'),
          h('div', { className: 'ends' }, h('img', { src: 'assets/lb/ic_clock.png', alt: '' }), remaining(periodEnd() - Date.now()))
        ),
        h('div', { className: 'pw' },
          h('small', null, 'Players'),
          h('b', null, h('img', { src: 'assets/lb/ic_users.png', alt: '' }), Math.max(data.total, 1))
        )
      ),
      h('p', null, 'Compete with others in practice rounds.')
    ),
    h('div', { className: 'rt-lb-tabs', role: 'tablist', 'aria-label': 'Leaderboard category' },
      ...TABS.map(([id, label]) => h('button', {
        key: id,
        type: 'button',
        role: 'tab',
        'aria-selected': kind === id,
        className: kind === id ? 'on' : '',
        onClick: () => setKind(id)
      }, label))
    ),
    h('div', { className: 'tph' },
      h('img', { className: 'tpi', src: 'assets/lb/ic_trophy_sm.png', alt: '' }),
      'Top Players',
      h('button', { className: 'rf', id: 'lbR', type: 'button', onClick: refresh, 'aria-label': 'Refresh leaderboard', disabled: query.isFetching },
        h('img', { src: 'assets/lb/ic_refresh.png', alt: '' })),
      h('span', null, h('em', { style: { fontStyle: 'normal' } }, 'Points'))
    ),
    h('div', { id: 'lbRows', 'aria-busy': query.isFetching ? 'true' : 'false' },
      data.rows.length
        ? data.rows.map((row, index) => h(Row, { key: row.id + '-' + index, row, index }))
        : h('div', { className: 'empty' }, 'No players yet — play a practice round and be the first!')
    ),
    h('div', { className: 'lbme' },
      h('span', { className: 'r9' }, data.rank || '999+'),
      h(PlayerAvatar, { name: myName(), size: 31, className: 'av' }),
      h('span', { className: 'you' }, 'YOU'),
      h('span', { className: 'x' }, '\u00d7'),
      h('span', { className: 'lpt' }, Math.round(data.mine).toLocaleString('en-US'))
    )
  );
}

export default Leaderboard;
