// Local, dependency-free equivalents of the permitted reference components.
// Source: reference_files/assets/*.js (Epic production bundles).
// Allowed: presentational primitives, icon shapes and pure math with no API,
// wallet, account or payment behaviour. Not ported: app shell, routes and any
// module that talks to /api (see reference_files/INVENTORY.md).
import { r as React } from './vendor/react-runtime.js';
const h = React.createElement;

/* ---------- icons: lucide shapes (ISC) re-drawn as plain SVG ---------- */
const PATHS = {
  gift: [['rect', { x: 3, y: 8, width: 18, height: 4, rx: 1 }], ['path', { d: 'M12 8v13' }], ['path', { d: 'M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7' }], ['path', { d: 'M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5' }]],
  check: [['path', { d: 'M20 6 9 17l-5-5' }]],
  chevronRight: [['path', { d: 'm9 18 6-6-6-6' }]],
  chevronDown: [['path', { d: 'm6 9 6 6 6-6' }]],
  chevronUp: [['path', { d: 'm18 15-6-6-6 6' }]],
  arrowRight: [['path', { d: 'M5 12h14' }], ['path', { d: 'm12 5 7 7-7 7' }]],
  arrowUp: [['path', { d: 'm5 12 7-7 7 7' }], ['path', { d: 'M12 19V5' }]],
  trophy: [['path', { d: 'M6 9H4.5a2.5 2.5 0 0 1 0-5H6' }], ['path', { d: 'M18 9h1.5a2.5 2.5 0 0 0 0-5H18' }], ['path', { d: 'M4 22h16' }], ['path', { d: 'M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22' }], ['path', { d: 'M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22' }], ['path', { d: 'M18 2H6v7a6 6 0 0 0 12 0V2Z' }]],
  shield: [['path', { d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z' }]],
  shieldCheck: [['path', { d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z' }], ['path', { d: 'm9 12 2 2 4-4' }]],
  timer: [['path', { d: 'M10 2h4' }], ['path', { d: 'M12 14v-4' }], ['circle', { cx: 12, cy: 14, r: 8 }]],
  users: [['path', { d: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' }], ['circle', { cx: 9, cy: 7, r: 4 }], ['path', { d: 'M22 21v-2a4 4 0 0 0-3-3.87' }], ['path', { d: 'M16 3.13a4 4 0 0 1 0 7.75' }]],
  user: [['path', { d: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2' }], ['circle', { cx: 12, cy: 7, r: 4 }]],
  lock: [['rect', { width: 18, height: 11, x: 3, y: 11, rx: 2, ry: 2 }], ['path', { d: 'M7 11V7a5 5 0 0 1 10 0v4' }]],
  search: [['circle', { cx: 11, cy: 11, r: 8 }], ['path', { d: 'm21 21-4.3-4.3' }]],
  target: [['circle', { cx: 12, cy: 12, r: 10 }], ['circle', { cx: 12, cy: 12, r: 6 }], ['circle', { cx: 12, cy: 12, r: 2 }]],
  swords: [['path', { d: 'M14.5 17.5 3 6V3h3l11.5 11.5' }], ['path', { d: 'm13 19 6-6' }], ['path', { d: 'm16 16 4 4' }], ['path', { d: 'm19 21 2-2' }], ['path', { d: 'M9.5 6.5 21 18v3h-3L6.5 9.5' }], ['path', { d: 'm5 14 6 6' }], ['path', { d: 'm4 17 3-3' }]],
  flame: [['path', { d: 'M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z' }]],
  snowflake: [['path', { d: 'm10 20-1.25-2.5L6 18' }], ['path', { d: 'M10 4 8.75 6.5 6 6' }], ['path', { d: 'm14 20 1.25-2.5L18 18' }], ['path', { d: 'm14 4 1.25 2.5L18 6' }], ['path', { d: 'm17 21-3-6h-4' }], ['path', { d: 'm17 3-3 6 1.5 3' }], ['path', { d: 'M2 12h6.5L10 9' }], ['path', { d: 'm20 10-1.5 2 1.5 2' }], ['path', { d: 'M22 12h-6.5L14 15' }], ['path', { d: 'm4 10 1.5 2L4 14' }]],
  info: [['circle', { cx: 12, cy: 12, r: 10 }], ['path', { d: 'M12 16v-4' }], ['path', { d: 'M12 8h.01' }]],
  download: [['path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }], ['path', { d: 'M7 10l5 5 5-5' }], ['path', { d: 'M12 15V3' }]],
  bot: [['path', { d: 'M12 8V4H8' }], ['rect', { width: 16, height: 12, x: 4, y: 8, rx: 2 }], ['path', { d: 'M2 14h2' }], ['path', { d: 'M20 14h2' }], ['path', { d: 'M15 13v2' }], ['path', { d: 'M9 13v2' }]],
  coins: [['circle', { cx: 8, cy: 8, r: 6 }], ['path', { d: 'M18.09 10.37A6 6 0 1 1 10.34 18' }], ['path', { d: 'M7 6h1v4' }], ['path', { d: 'm16.71 13.88.7.71-2.82 2.82' }]]
};

export function Icon({ kind, size = 21, strokeWidth = 2, className, style, title }) {
  const nodes = PATHS[kind];
  if (!nodes) return null;
  return h('svg', {
    viewBox: '0 0 24 24', width: size, height: size, fill: 'none', stroke: 'currentColor',
    strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round',
    className, style, focusable: 'false', 'aria-hidden': title ? undefined : true, role: title ? 'img' : undefined
  }, ...(title ? [h('title', { key: 't' }, title)] : []), ...nodes.map(([tag, props], i) => h(tag, { ...props, key: i })));
}

/* ---------- denomination-B3KUcwAM.js: base unit = 100 000 ---------- */
export const DENOMINATION = 1e5;
export const units = value => (Number(value) || 0) * DENOMINATION;

/* ---------- bet-defaults-CVtDQcaU.js ---------- */
export const MIN_BET = units(0.1);
export const MAX_BET = units(10);
export const BET_STEPS = [5e4, 1e4, 5e3, 1e3, 500, 100, 50, 10, 5, 1, 0.5, 0.1].map(units);
export const toBetNumber = value => (typeof value === 'string' ? parseFloat(value) : value ?? NaN);

export function halfStep(value, minimum = MIN_BET) {
  const number = toBetNumber(value);
  const floor = Number.isFinite(minimum) && minimum > 0 ? minimum : MIN_BET;
  if (!Number.isFinite(number) || number >= MAX_BET) return Math.max(MAX_BET, floor);
  const target = number / 2;
  for (const step of BET_STEPS) if (step <= target) return Math.max(step, floor);
  return floor;
}

export function normaliseBetAmount(value, current, minimum = MIN_BET) {
  const parsed = parseFloat(String(value ?? '').trim());
  return Number.isFinite(parsed) && parsed >= minimum ? String(value).trim() : String(halfStep(current, minimum));
}

/* ---------- gift-lottie-CWMW07M3.js: URL builder only, nothing is fetched ---------- */
const GIFT_MODELS = 'https://cdn.changes.tg/gifts';
const straighten = text => text.replace(/[\u2018\u2019\u201A\u201B]/g, "'").replace(/[\u201C\u201D\u201E\u201F]/g, '"');
export function giftLottieUrl(name, model) {
  const gift = typeof name === 'string' ? name.trim() : '';
  if (!gift) return null;
  const variant = typeof model === 'string' && model.trim() ? model.trim() : 'Original';
  return `${GIFT_MODELS}/models/${encodeURIComponent(straighten(gift))}/lottie/${encodeURIComponent(straighten(variant))}.json`;
}

/* ---------- TonIcon-C-A2sgnX.js: local GRAM mark ---------- */
export function GramIcon({ size = 20, className, style, alt = '' }) {
  return h('img', { src: 'assets/epic2/gram.svg', alt, className, style: { width: size, height: size, objectFit: 'contain', flexShrink: 0, display: 'inline-block', verticalAlign: 'middle', ...style } });
}

/* ---------- player-avatar-D9ES2lxc.js: image, initial fallback, lazy ---------- */
export function PlayerAvatar({ src, name, size = 72, className = 'rt-avatar', alt, fallback }) {
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => setFailed(false), [src]);
  const initial = String(name ?? '').trim().charAt(0).toUpperCase() || '?';
  if (src && !failed) {
    return h('img', {
      className, src, alt: alt ?? name ?? '', width: size, height: size,
      loading: 'lazy', decoding: 'async', draggable: false,
      style: { width: size, height: size, objectFit: 'cover' },
      onError: () => setFailed(true)
    });
  }
  if (fallback !== undefined) return fallback;
  return h('span', { className, style: { width: size, height: size }, 'aria-hidden': true }, initial);
}

/* ---------- gift-backdrop-chip-C0QwNkSv.js: neutral colour derived locally ---------- */
function chipColour(name) {
  let hash = 0;
  const text = String(name ?? '');
  for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  const hue = hash % 360;
  return { borderColor: `hsl(${hue} 45% 42%)`, color: `hsl(${hue} 70% 80%)`, dot: `hsl(${hue} 65% 55%)` };
}

export function GiftChip({ name, size = 'md', variant = 'app', blur = true, className = '' }) {
  if (!name) return null;
  const small = size === 'sm';
  const palette = chipColour(name);
  return h('span', {
    className: `rt-gift-chip${className ? ' ' + className : ''}`,
    'data-testid': 'gift-backdrop-chip',
    style: {
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: small ? '2px 8px' : '4px 8px',
      fontSize: small ? 10 : 12, fontWeight: small ? 600 : 500,
      borderRadius: 8, border: `1px solid ${palette.borderColor}`,
      background: variant === 'crash' ? '#1E1E1E' : '#2C2C2C',
      color: palette.color,
      backdropFilter: blur ? 'blur(4px)' : undefined,
      maxWidth: '100%', minWidth: 0
    }
  },
    h('span', { 'aria-hidden': true, style: { width: small ? 14 : 16, height: small ? 14 : 16, borderRadius: '50%', background: palette.dot, flex: 'none' } }),
    h('span', { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, name));
}

/* ---------- LeagueRoomPills-DaSnOKdd.js: presentational export only (the
   reference implementation's interactive export returns null) ---------- */
export const LEAGUES = ['bronze', 'silver', 'vip'];
export function LeaguePill({ league = 'bronze', label }) {
  const tone = { bronze: '#c08457', silver: '#c9ccd3', vip: '#d4b24a' }[league] || '#c08457';
  return h('span', {
    className: 'rt-league-pill', 'data-league': league,
    style: { display: 'inline-flex', alignItems: 'center', gap: 6, padding: '3px 9px', borderRadius: 999, background: '#232323', border: `1px solid ${tone}`, color: tone, fontSize: 11, fontWeight: 700, textTransform: 'capitalize' }
  }, h(Icon, { kind: 'trophy', size: 12 }), label ?? league);
}

/* ---------- use-anonymous-mode-D-WtRAVx.js: local flag, no PATCH call ---------- */
const ANON_KEY = 'riki_training_anonymous';
export function useAnonymousMode(initial) {
  const [enabled, setEnabled] = React.useState(() => {
    try {
      const stored = localStorage.getItem(ANON_KEY);
      return stored === null ? !!initial : stored === '1';
    } catch { return !!initial; }
  });
  const change = React.useCallback(value => {
    setEnabled(value);
    try { localStorage.setItem(ANON_KEY, value ? '1' : '0'); } catch {}
  }, []);
  return [enabled, change];
}

/* ---------- use-telegram-back-DcztL9Hg.js: guarded, no-ops without Telegram ---------- */
export function useTelegramBack(enabled, onBack) {
  React.useEffect(() => {
    const button = typeof window !== 'undefined' && window.Telegram?.WebApp?.BackButton;
    if (!button) return;
    if (!enabled) {
      try { button.hide(); } catch {}
      return;
    }
    const handler = () => onBack();
    try { button.onClick(handler); button.show(); } catch { return; }
    return () => { try { button.offClick(handler); } catch {} try { button.hide(); } catch {} };
  }, [enabled, onBack]);
}
