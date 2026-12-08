// Local Lottie animations for virtual items.
// The animation data is declared inline, so nothing is fetched from cdn.changes.tg
// and the animations keep working under the page's script/style restrictions.
// Each item is bound to one variant by a stable hash of its name/model, so two
// different gifts do not share the same animation.
import { r as React } from './vendor/react-runtime.js';

const h = React.createElement;

const PURPLE = [0.53, 0.45, 0.88, 1];
const LIGHT = [0.65, 0.55, 1, 1];
const GOLD = [1, 0.82, 0.4, 1];
const SILVER = [0.82, 0.86, 0.95, 1];
const ORANGE = [1, 0.55, 0.2, 1];

// Lottie keyframes need an explicit end value, otherwise the parser hands the
// renderer NaN and every shape collapses into one oversized path.
const keyframes = (stops) => ({
  a: 1,
  k: stops.map(([t, value], index) => {
    const next = stops[index + 1];
    return next
      ? { t, s: value, e: next[1], i: { x: [0.5], y: [1] }, o: { x: [0.5], y: [0] } }
      : { t, s: value };
  })
});

const staticTransform = (extra = {}) => ({
  ty: 'tr',
  p: { a: 0, k: [0, 0, 0] },
  a: { a: 0, k: [0, 0, 0] },
  s: { a: 0, k: [100, 100, 100] },
  r: { a: 0, k: 0 },
  o: { a: 0, k: 100 },
  sk: { a: 0, k: 0 },
  sa: { a: 0, k: 0 },
  ...extra
});

const fill = (color) => ({ ty: 'fl', c: { a: 0, k: color }, o: { a: 0, k: 100 } });
const stroke = (color, width = 6) => ({ ty: 'st', c: { a: 0, k: color }, o: { a: 0, k: 100 }, w: { a: 0, k: width }, lc: 2, lj: 2 });

const rect = (w, hgt, radius, color, position) => [
  { ty: 'rc', d: 1, p: { a: 0, k: position }, s: { a: 0, k: [w, hgt] }, r: { a: 0, k: radius } },
  fill(color),
  staticTransform()
];

const ellipse = (w, hgt, color, position) => [
  { ty: 'el', d: 1, p: { a: 0, k: position }, s: { a: 0, k: [w, hgt] } },
  fill(color),
  staticTransform()
];

const ringShape = () => [
  { ty: 'el', d: 1, p: { a: 0, k: [0, 0] }, s: { a: 0, k: [148, 148] } },
  stroke(PURPLE),
  staticTransform()
];

const starShape = (color = GOLD, outer = 44) => [
  { ty: 'sr', sy: 1, d: 1, pt: 5, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 0 }, ir: { a: 0, k: outer * 0.42 }, is: { a: 0, k: 0 }, or: { a: 0, k: outer }, os: { a: 0, k: 0 } },
  fill(color),
  stroke(LIGHT, 2),
  staticTransform()
];

const layer = ({ ind, name, position, groups, rotation, scale, opacity }) => ({
  ddd: 0,
  ind,
  ty: 4,
  nm: name,
  sr: 1,
  ks: {
    o: opacity || { a: 0, k: 100 },
    r: rotation || { a: 0, k: 0 },
    p: { a: 0, k: position },
    a: { a: 0, k: [0, 0, 0] },
    s: scale || { a: 0, k: [100, 100, 100] }
  },
  ao: 0,
  // Each shape group owns exactly one trailing transform; grouping them any
  // other way makes lottie-web render a single oversized shape.
  shapes: groups.map((items) => ({ ty: 'gr', it: items })),
  ip: 0,
  op: 60,
  st: 0,
  bm: 0
});

function doc(name, layers) {
  return {
    v: '5.7.4', fr: 30, ip: 0, op: 60, w: 200, h: 200, nm: name, ddd: 0,
    assets: [], layers
  };
}

/* ---------- variants ---------- */

const gift = doc('RIKI practice gift', [
  layer({
    ind: 1, name: 'ring', position: [100, 100, 0], groups: [ringShape()],
    rotation: keyframes([[0, [0]], [60, [360]]]),
    scale: keyframes([[0, [100, 100, 100]], [30, [114, 114, 100]], [60, [100, 100, 100]]]),
    opacity: keyframes([[0, [45]], [30, [85]], [60, [45]]])
  }),
  layer({
    ind: 2, name: 'box', position: [100, 134, 0],
    groups: [
      rect(110, 86, 16, PURPLE, [0, 0]),
      rect(128, 24, 12, LIGHT, [0, -50]),
      rect(18, 86, 6, GOLD, [0, 6])
    ],
    scale: keyframes([[0, [100, 100, 100]], [15, [104, 96, 100]], [30, [100, 100, 100]], [60, [100, 100, 100]]])
  }),
  layer({
    ind: 3, name: 'sparkle', position: [152, 62, 0],
    groups: [ellipse(16, 16, GOLD, [0, 0])],
    scale: keyframes([[0, [40, 40, 100]], [20, [120, 120, 100]], [40, [40, 40, 100]], [60, [40, 40, 100]]]),
    opacity: keyframes([[0, [30]], [20, [100]], [40, [30]], [60, [30]]])
  })
]);

const rocket = doc('RIKI practice rocket', [
  layer({
    ind: 1, name: 'trail', position: [100, 158, 0], groups: [ellipse(42, 26, ORANGE, [0, 0])],
    scale: keyframes([[0, [60, 60, 100]], [15, [100, 130, 100]], [30, [60, 60, 100]], [45, [100, 130, 100]], [60, [60, 60, 100]]]),
    opacity: keyframes([[0, [70]], [30, [100]], [60, [70]]])
  }),
  layer({
    ind: 2, name: 'body', position: [100, 104, 0],
    groups: [
      ellipse(58, 96, SILVER, [0, 0]),
      ellipse(26, 26, PURPLE, [0, -12]),
      rect(14, 34, 7, ORANGE, [0, 62])
    ],
    rotation: keyframes([[0, [-4]], [30, [4]], [60, [-4]]]),
    scale: keyframes([[0, [96, 96, 100]], [30, [104, 104, 100]], [60, [96, 96, 100]]])
  }),
  layer({
    ind: 3, name: 'fins', position: [100, 128, 0],
    groups: [
      rect(14, 44, 6, PURPLE, [-32, 8]),
      rect(14, 44, 6, PURPLE, [32, 8])
    ],
    scale: keyframes([[0, [100, 100, 100]], [30, [112, 100, 100]], [60, [100, 100, 100]]])
  })
]);

const dice = doc('RIKI practice dice', [
  layer({
    ind: 1, name: 'ring', position: [100, 100, 0], groups: [ringShape()],
    opacity: keyframes([[0, [30]], [30, [70]], [60, [30]]])
  }),
  layer({
    ind: 2, name: 'cube', position: [100, 100, 0],
    groups: [
      rect(108, 108, 24, LIGHT, [0, 0]),
      ellipse(18, 18, PURPLE, [-26, -26]),
      ellipse(18, 18, PURPLE, [26, 26]),
      ellipse(18, 18, PURPLE, [0, 0])
    ],
    rotation: keyframes([[0, [0]], [30, [12]], [60, [0]]]),
    scale: keyframes([[0, [94, 94, 100]], [30, [104, 104, 100]], [60, [94, 94, 100]]])
  })
]);

const star = doc('RIKI practice star', [
  layer({
    ind: 1, name: 'halo', position: [100, 100, 0], groups: [ringShape()],
    scale: keyframes([[0, [86, 86, 100]], [30, [116, 116, 100]], [60, [86, 86, 100]]]),
    opacity: keyframes([[0, [25]], [30, [70]], [60, [25]]])
  }),
  layer({
    ind: 2, name: 'star', position: [100, 104, 0], groups: [starShape(GOLD, 56)],
    rotation: keyframes([[0, [-8]], [30, [8]], [60, [-8]]]),
    scale: keyframes([[0, [92, 92, 100]], [30, [108, 108, 100]], [60, [92, 92, 100]]])
  }),
  layer({
    ind: 3, name: 'spark', position: [148, 58, 0], groups: [ellipse(14, 14, LIGHT, [0, 0])],
    scale: keyframes([[0, [30, 30, 100]], [22, [110, 110, 100]], [44, [30, 30, 100]], [60, [30, 30, 100]]])
  })
]);

const coin = doc('RIKI practice coin', [
  layer({
    ind: 1, name: 'coin', position: [100, 100, 0],
    groups: [
      [ellipse(112, 112, GOLD, [0, 0])[0], stroke(ORANGE, 5), staticTransform()],
      ellipse(86, 86, ORANGE, [0, 0]),
      ellipse(62, 62, GOLD, [0, 0]),
      ellipse(16, 42, LIGHT, [-18, -18])
    ],
    scale: keyframes([[0, [100, 100, 100]], [30, [56, 100, 100]], [60, [100, 100, 100]]]),
    rotation: keyframes([[0, [0]], [60, [360]]])
  }),
  layer({
    ind: 2, name: 'sparkle', position: [150, 60, 0], groups: [ellipse(14, 14, SILVER, [0, 0])],
    scale: keyframes([[0, [40, 40, 100]], [24, [120, 120, 100]], [48, [40, 40, 100]], [60, [40, 40, 100]]]),
    opacity: keyframes([[0, [40]], [24, [100]], [48, [40]], [60, [40]]])
  })
]);

export const ANIMATIONS = { gift, rocket, dice, star, coin };
export const VARIANTS = Object.keys(ANIMATIONS);

function hashText(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  return hash;
}

/** Stable per-item variant: the same gift always animates the same way. */
export function giftVariant(item = {}) {
  const text = [item.name, item.m, item.g, item.id].filter(Boolean).join(' ').toLowerCase();
  if (/rocket|raketa|ship|falcon|kosmos/.test(text)) return 'rocket';
  if (/dice|kubik|cube|zar/.test(text)) return 'dice';
  if (/star|yulduz|snow|pearl|diamond|gem|shard|crystal|astral|ion/.test(text)) return 'star';
  if (/coin|tang|gold|gram|ring|locket|ton/.test(text)) return 'coin';
  return VARIANTS[hashText(text || 'riki-gift') % VARIANTS.length];
}

const reducedMotion = () =>
  typeof document !== 'undefined' && document.documentElement.classList.contains('riki-training-reduced');

/** Renders a local item animation with the bundled lottie runtime. */
export function LocalGift({ variant = 'gift', className = 'rt-gift-lottie', label = 'Virtual item animation' }) {
  const host = React.useRef(null);
  const data = ANIMATIONS[variant] || ANIMATIONS.gift;

  React.useEffect(() => {
    const el = host.current;
    if (!el) return undefined;
    let animation = null;
    let timer = 0;
    let stopped = false;

    const start = () => {
      if (stopped || !el.isConnected || !window.lottie) return;
      animation = window.lottie.loadAnimation({
        container: el,
        renderer: 'svg',
        loop: true,
        autoplay: !reducedMotion(),
        animationData: JSON.parse(JSON.stringify(data))
      });
      if (reducedMotion()) animation.goToAndStop(24, true);
    };

    if (window.lottie) start();
    else {
      // lottie.min.js is a classic script; it can still be evaluating on slow devices.
      timer = window.setInterval(() => {
        if (window.lottie) {
          window.clearInterval(timer);
          timer = 0;
          start();
        }
      }, 120);
    }

    return () => {
      stopped = true;
      if (timer) window.clearInterval(timer);
      if (animation) animation.destroy();
    };
  }, [data]);

  return h('div', { ref: host, className, role: 'img', 'aria-label': label, 'data-variant': variant });
}

export default LocalGift;
