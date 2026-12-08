// Earn screen, React-owned.
// The legacy renderer painted the ticket tasks and giveaways with innerHTML and
// a per-button onclick map. This component owns the same markup and state
// machine: task progress is read from the practice store, claims go through a
// mutation, and the giveaway list is derived from the local giveaway store.
// All values stay virtual (GRAM, no cash value).
import { r as React } from '../vendor/react-runtime.js';
import { useMutation } from '../query-client.js';
import { Icon } from '../reference-components.js';

const h = React.createElement;

const uz = () => { try { return typeof LANG === 'function' && LANG() === 'uz'; } catch (e) { return false; } };
const t = (en, uzText) => (uz() ? uzText : en);

function appState() { try { return typeof S !== 'undefined' ? S : window.S; } catch (e) { return window.S; } }
function tasks() {
  try { if (typeof T5 !== 'undefined' && T5) return T5; } catch (e) {}
  return window.RIKI_TASKS || null;
}
function taskState(task, kind) {
  try {
    if (typeof tState === 'function') return tState(task, kind);
    if (typeof window.RIKI_TASK_STATE === 'function') return window.RIKI_TASK_STATE(task, kind);
  } catch (e) {}
  return { done: false, prog: 0, need: task.need || 0, ready: true };
}
function limitEnd() {
  try { if (typeof LIMEND === 'number') return LIMEND; } catch (e) {}
  return Number(window.RIKI_LIMEND) || Date.now();
}
function markup(html) { return { __html: html || '' }; }
function icon(key, fallback) {
  let set = (typeof IC !== 'undefined' && IC) || null;
  if (!set) set = (typeof window !== 'undefined' && window.RIKI_ICONS) || {};
  return set[key] || fallback || '';
}
function hms(ms) {
  try { if (typeof window.hms === 'function') return window.hms(ms); } catch (e) {}
  try { if (typeof window.RIKI_HMS === 'function') return window.RIKI_HMS(ms); } catch (e) {}
  const left = Math.max(0, ms);
  const hh = Math.floor(left / 36e5), mm = Math.floor((left % 36e5) / 6e4);
  return `${hh}h ${mm}m`;
}
function ticketMarkup(value) {
  try { if (typeof tk === 'function') return tk(value); } catch (e) {}
  try { if (typeof window.RIKI_TK === 'function') return window.RIKI_TK(value); } catch (e) {}
  return `<span class="tkic"></span>${value}`;
}
function listGiveaways() {
  try {
    if (typeof NET !== 'undefined' && NET.on) return NET.ga || [];
    const S = appState();
    return (S && S.gaLocal) || [];
  } catch (e) { return []; }
}
function myTickets(id) {
  try {
    if (typeof NET !== 'undefined' && NET.on) return 0;
    const S = appState();
    return (S && S.ga && S.ga[id]) || 0;
  } catch (e) { return 0; }
}
function duration(ms) {
  try { if (typeof window.dur === 'function') return window.dur(ms); } catch (e) {}
  const left = Math.max(0, ms);
  return `${Math.floor(left / 36e5)}h ${Math.floor((left % 36e5) / 6e4)}m`;
}

function finishTask(task, kind) {
  const S = appState();
  S.tasks5 = S.tasks5 || {};
  S.tasks5[task.id] = kind === 'day' ? { d: new Date().toDateString() } : { done: 1 };
  S.tix = (S.tix || 0) + (Number(task.r) || 0);
  if (kind === 'lim') S.limDone = (S.limDone || 0) + 1;
  if (kind === 'day') S.dayDone = (S.dayDone || 0) + 1;
  try { if (typeof save === 'function') save(); } catch (e) {}
  try { if (typeof toastG === 'function') toastG(`+${task.r} tickets`); } catch (e) {}
  return Number(task.r) || 0;
}

function TaskCard({ task, kind, now, onClaim, busy }) {
  const state = taskState(task, kind);
  const limited = kind === 'lim';
  const action = task.act;
  const label = action === 'share' ? t('Share', 'Ulashish')
    : action === 'story' ? t('Share story', 'Story ulashish')
    : action === 'dep' ? t('Deposit', 'Depozit')
    : action === 'vip' ? 'VIP'
    : task.go ? t('Bet', 'Tikish') : t('Start', 'Boshlash');
  const taskIcon = action === 'share' ? icon('share')
    : action === 'story' ? icon('refresh')
    : action === 'dep' ? icon('wallet')
    : action === 'vip' ? icon('star')
    : task.go ? icon(task.go, icon('gift'))
    : icon('cal');

  let button;
  if (state.done) button = h('button', { className: 'dn', type: 'button', disabled: true }, '✓ ' + t('Done', 'Bajarildi'));
  else if (state.ready && (action === 'share' || action === 'story')) {
    button = h('button', { type: 'button', className: '', disabled: busy, onClick: () => onClaim(task, kind) }, h('span', { dangerouslySetInnerHTML: markup(icon('share')) }), label);
  } else if (state.ready) {
    button = h('button', { type: 'button', className: 'cl', disabled: busy, onClick: () => onClaim(task, kind) }, t('Claim', 'Olish'));
  } else if (task.go) {
    button = h('button', { type: 'button', onClick: () => { if (typeof window.go === 'function') window.go(task.go); } }, h('span', { dangerouslySetInnerHTML: markup(icon(task.go, icon('gift'))) }), t('Bet', 'Tikish'));
  } else if (action === 'dep') button = h('button', { type: 'button', onClick: () => { if (typeof window.openDeposit === 'function') window.openDeposit(); } }, t('Deposit', 'Depozit'));
  else if (action === 'vip') button = h('button', { type: 'button', 'data-go': 'profile' }, 'VIP');
  else button = h('button', { type: 'button', onClick: () => { if (typeof toast === 'function') toast(t('Complete the task — progress is tracked automatically', 'Vazifani bajaring — progress avtomatik hisoblanadi')); } }, t('Start', 'Boshlash'));

  return h('div', { className: 'tk' },
    limited ? h('span', { className: 'tm' }, h('span', { dangerouslySetInnerHTML: markup(icon('clock')) }), hms(limitEnd() - now).replace(/ \d+s$/, '')) : null,
    h('div', { className: 'hd' }, h('i', { 'aria-hidden': true, dangerouslySetInnerHTML: markup(taskIcon) }), h('b', null, task.n)),
    h('div', { className: 'rw' }, h('span', { dangerouslySetInnerHTML: markup(ticketMarkup(task.r)) }), button),
    state.need ? h(React.Fragment, null,
      h('div', { className: 'pg' }, h('b', { style: { width: `${Math.min(100, (state.prog / state.need) * 100)}%` } })),
      h('div', { className: 'pl' },
        h('span', null, `${t('Progress', 'Progress')}: ${state.prog}/${state.need}`),
        h('span', null, `${Math.max(0, state.need - state.prog)} ${t('remaining', 'qoldi')}`))) : null);
}

function GiveawayCard({ giveaway, now, onJoin, onWinners, busy }) {
  const ended = giveaway.endAt <= now || giveaway.status === 'ended';
  const mine = myTickets(giveaway.id);
  const gifts = giveaway.gifts || [];
  return h('div', { className: 'gac' },
    h('div', { className: 'hd' }, h('i', { dangerouslySetInnerHTML: markup(icon('gift')) }), giveaway.title || t('All Gifts', 'Barcha sovg‘alar'), h('em', null, gifts.length),
      giveaway.vip ? h('span', { className: 'vp' }, 'GRAM ', 'Bronze+') : null),
    h('div', { className: 'gs' }, ...gifts.slice(0, 3).map((gift, i) => {
      const art = (() => {
        try {
          const catalog = typeof GBS !== 'undefined' ? GBS[gift.sh] : null;
          const entry = catalog || (typeof byName === 'function' ? byName(gift.n) : null);
          return entry && typeof GI === 'function' ? GI(entry) : '';
        } catch (e) { return ''; }
      })();
      return h('div', { key: i },
        h('div', { className: 'im', style: { background: 'radial-gradient(circle,#3a3a3a55,#343434 70%)' }, dangerouslySetInnerHTML: markup(art) }),
        h('b', null, gift.n),
        h('small', null, `${Number(gift.p || 0).toLocaleString('en-US')} GRAM`));
    })),
    h('div', { className: 'st' },
      h('div', null, h('small', null, h('span', { dangerouslySetInnerHTML: markup(icon('box')) }), t('Ticket Pool', 'Tiket puli')), h('b', null, (mine || 0).toLocaleString('ru-RU'))),
      h('div', null, h('small', null, h('span', { dangerouslySetInnerHTML: markup(icon('clock')) }), ended ? t('Giveaway Ended', 'Yakunlangan') : t('Time Remaining', 'Qolgan vaqt')),
        h('b', { className: ended ? 'end' : '' }, ended ? t('Ended', 'Tugadi') : duration(giveaway.endAt - now).replace(/ \d+s$/, '')))),
    ended
      ? h('button', { className: 'btn-w win', type: 'button', onClick: () => onWinners(giveaway) }, h('span', { dangerouslySetInnerHTML: markup(icon('trophy')) }), t('Winners', 'G‘oliblar'))
      : h('button', { className: `btn-w ${mine ? 'jn' : ''} ${giveaway.vip ? 'vip' : ''}`.trim(), type: 'button', disabled: busy, onClick: () => onJoin(giveaway) },
        mine ? `✓ ${t('Joined', 'Qo‘shilgan')} · ${mine}` : (giveaway.vip ? t('Join VIP Giveaway', 'VIP giveawayga qo‘shilish') : t('Join Giveaway', 'Giveawayga qo‘shilish'))));
}

export function Earn() {
  const [tab, setTab] = React.useState('earn');
  const [now, setNow] = React.useState(() => Date.now());
  const [, force] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  React.useEffect(() => {
    const refresh = () => force((n) => n + 1);
    window.addEventListener('riki:storechange', refresh);
    return () => window.removeEventListener('riki:storechange', refresh);
  }, []);

  const claim = useMutation({
    mutationFn: async ({ task, kind }) => {
      const wait = task.act === 'share' ? 3000 : task.act === 'story' ? 2000 : 0;
      if (task.act === 'share' || task.act === 'story') {
        try { if (typeof refLink === 'function' && typeof openLink === 'function') openLink(`https://t.me/share/url?url=${encodeURIComponent(refLink())}`); } catch (e) {}
      }
      if (wait) await new Promise((resolve) => setTimeout(resolve, wait));
      return finishTask(task, kind);
    },
    onSuccess: () => {
      force((n) => n + 1);
      try { if (typeof renderTasks === 'function') renderTasks(); } catch (e) {}
    }
  });

  const join = useMutation({
    mutationFn: async (giveaway) => {
      const S = appState();
      S.ga = S.ga || {};
      if (giveaway.vip && (S.wag || 0) < 5000) throw new Error(t('VIP Bronze requires 5 000 GRAM turnover', 'VIP Bronze uchun 5 000 GRAM aylanma kerak'));
      if ((S.tix || 0) < 1) throw new Error(t('Not enough tickets — complete tasks', 'Tiket yetarli emas — vazifalarni bajaring'));
      S.ga[giveaway.id] = (S.ga[giveaway.id] || 0) + 1;
      S.tix = (S.tix || 0) - 1;
      try { if (typeof save === 'function') save(); } catch (e) {}
      return giveaway.id;
    },
    onSuccess: () => {
      force((n) => n + 1);
      try { if (typeof toastG === 'function') toastG(t('Joined with 1 ticket', '1 tiket bilan qo‘shildi')); } catch (e) {}
    },
    onError: (error) => { try { if (typeof toast === 'function') toast(error.message); } catch (e) {} }
  });

  const showWinners = (giveaway) => {
    const winners = giveaway.winners || [];
    const body = winners.length
      ? `<div class="grid">${winners.map((w, i) => `<div class="lr"><span class="n">${i + 1}</span><b>${w.name || '—'}</b><span class="lpt">${Number(w.p || 0)}</span></div>`).join('')}</div>`
      : `<div class="empty">${t('Selecting winners…', 'G‘oliblar tanlanmoqda…')}</div>`;
    try { if (typeof info === 'function') info(t('Winners', 'G‘oliblar'), body); } catch (e) {}
  };

  const S = appState() || {};
  const groups = tasks();
  const badge = (() => {
    if (!groups) return 0;
    const all = [].concat(groups.lim || [], groups.day || []);
    return all.filter((task) => {
      const state = taskState(task, (groups.day || []).includes(task) ? 'day' : 'lim');
      return !state.done && state.ready && !task.go;
    }).length;
  })();
  const active = listGiveaways().filter((g) => !(g.endAt <= now || g.status === 'ended'));
  const finished = listGiveaways().filter((g) => g.endAt <= now || g.status === 'ended');

  return h(React.Fragment, null,
    h('div', { className: 'etabs' },
      h('button', { type: 'button', 'data-e': 'earn', className: tab === 'earn' ? 'on' : '', onClick: () => setTab('earn') },
        h('span', { dangerouslySetInnerHTML: markup(icon('trophy')) }), t('Earn', 'Vazifalar')),
      h('button', { type: 'button', 'data-e': 'ga', className: tab === 'ga' ? 'on' : '', onClick: () => setTab('ga') },
        h('span', { dangerouslySetInnerHTML: markup(icon('gift')) }), t('Giveaways', 'Giveawaylar'),
        active.length ? h('span', { className: 'bd' }, active.length) : null)),
    tab === 'earn'
      ? h(React.Fragment, null,
        h('div', { className: 'tix' },
          h('i', null, h('span', { className: 'tkic' })),
          h('div', null, h('small', null, t('Your Tickets', 'Sizning tiketlaringiz')), h('b', null, String(S.tix || 0), h('em', null, t('available', 'mavjud')))),
          h('button', { id: 'tixQ', type: 'button', 'aria-label': t('About tickets', 'Tiketlar haqida'), onClick: () => {
            try {
              if (typeof howModal === 'function') howModal(t('Tickets', 'Tiketlar'), [
                [t('Complete tasks', 'Vazifalarni bajaring'), t('Each task gives you tickets.', 'Har bir vazifa tiket beradi.')],
                [t('Join giveaways', 'Giveawaylarga qo‘shiling'), t('Spend tickets to join giveaways and win virtual gifts.', 'Tiketlarni sarflab virtual sovg‘alar yuting.')],
                [t('More tickets — more chances', 'Ko‘proq tiket — ko‘proq imkoniyat'), t('Every ticket is one entry in the draw.', 'Har bir tiket — bitta qatnashish.')]
              ]);
            } catch (e) {}
          } }, h('span', { dangerouslySetInnerHTML: markup(icon('info')) }))),
        groups && groups.lim && groups.lim.length
          ? h('div', { className: 'tkc' }, h('small', null, h('span', { dangerouslySetInnerHTML: markup(icon('clock')) }), t('LIMITED TASKS', 'CHEKLANGAN VAZIFALAR')),
            ...groups.lim.map((task) => h(TaskCard, { key: task.id, task, kind: 'lim', now, busy: claim.isPending, onClaim: (task, kind) => claim.mutate({ task, kind }).catch(() => {}) })))
          : null,
        groups ? h('div', { className: 'tkc' }, h('small', null, h('span', { dangerouslySetInnerHTML: markup(icon('cal')) }), t('DAILY TASKS', 'KUNLIK VAZIFALAR')),
          ...groups.day.map((task) => h(TaskCard, { key: task.id, task, kind: 'day', now, busy: claim.isPending, onClaim: (task, kind) => claim.mutate({ task, kind }).catch(() => {}) }))) : null,
        groups ? h('div', { className: 'tkc' }, h('small', null, h('span', { dangerouslySetInnerHTML: markup(icon('spark')) }), t('EXTRA TASKS', 'QO‘SHIMCHA VAZIFALAR')),
          ...groups.extra.map((task) => h(TaskCard, { key: task.id, task, kind: 'extra', now, busy: claim.isPending, onClaim: (task, kind) => claim.mutate({ task, kind }).catch(() => {}) }))) : null,
        groups ? h('div', { className: 'tkc' }, h('small', null, h(Icon, { kind: 'target', size: 14 }), t('ONE-TIME TASKS', 'BIR MARTALIK VAZIFALAR')),
          ...groups.one.map((task) => h(TaskCard, { key: task.id, task, kind: 'one', now, busy: claim.isPending, onClaim: (task, kind) => claim.mutate({ task, kind }).catch(() => {}) }))) : null)
      : h(React.Fragment, null,
        h('div', { className: 'gtabs' },
          h('button', { type: 'button', className: 'on', 'data-g': 'active' }, t('Active', 'Faol'), h('em', null, active.length)),
          h('button', { type: 'button', 'data-g': 'fin' }, t('Finished', 'Yakunlangan'), h('em', null, finished.length))),
        ...(active.length ? active : []).map((giveaway) => h(GiveawayCard, {
          key: giveaway.id, giveaway, now, busy: join.isPending,
          onJoin: (g) => join.mutate(g).catch(() => {}), onWinners: showWinners
        })),
        !active.length ? h('div', { className: 'empty' }, t('No active giveaways', 'Faol giveawaylar yo‘q')) : null,
        ...finished.map((giveaway) => h(GiveawayCard, {
          key: giveaway.id, giveaway, now, busy: join.isPending,
          onJoin: (g) => join.mutate(g).catch(() => {}), onWinners: showWinners
        }))));
}
