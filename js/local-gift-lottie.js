// Local Lottie gift animation used by the Backpack detail sheet.
// The animation data is declared inline, so nothing is fetched from cdn.changes.tg
// and the animation keeps working under the page's script/style restrictions.
import {r as React} from './vendor/react-runtime.js';

const h = React.createElement;

const PURPLE = [0.53, 0.45, 0.88, 1];
const LIGHT = [0.65, 0.55, 1, 1];
const GOLD = [1, 0.82, 0.4, 1];

// Lottie keyframes need an explicit end value, otherwise the parser hands the
// renderer NaN and every shape collapses into one oversized path.
const keyframes = stops => ({
  a: 1,
  k: stops.map(([t, value], index) => {
    const next = stops[index + 1];
    return next
      ? {t, s: value, e: next[1], i: {x: [0.5], y: [1]}, o: {x: [0.5], y: [0]}}
      : {t, s: value};
  })
});

const staticTransform = (extra = {}) => ({
  ty: 'tr',
  p: {a: 0, k: [0, 0, 0]},
  a: {a: 0, k: [0, 0, 0]},
  s: {a: 0, k: [100, 100, 100]},
  r: {a: 0, k: 0},
  o: {a: 0, k: 100},
  sk: {a: 0, k: 0},
  sa: {a: 0, k: 0},
  ...extra
});

const rect = (w, h, radius, color, position) => [
  {ty: 'rc', d: 1, p: {a: 0, k: position}, s: {a: 0, k: [w, h]}, r: {a: 0, k: radius}},
  {ty: 'fl', c: {a: 0, k: color}, o: {a: 0, k: 100}},
  staticTransform()
];

const ring = () => [
  {ty: 'el', d: 1, p: {a: 0, k: [0, 0]}, s: {a: 0, k: [148, 148]}},
  {ty: 'st', c: {a: 0, k: PURPLE}, o: {a: 1, k: [{t: 0, s: [55]}, {t: 30, s: [95]}, {t: 60, s: [55]}]}, w: {a: 0, k: 6}, lc: 2, lj: 2},
  staticTransform()
];

const layer = ({ind, name, position, groups, rotation, scale, opacity}) => ({
  ddd: 0,
  ind,
  ty: 4,
  nm: name,
  sr: 1,
  ks: {
    o: opacity || {a: 0, k: 100},
    r: rotation || {a: 0, k: 0},
    p: {a: 0, k: position},
    a: {a: 0, k: [0, 0, 0]},
    s: scale || {a: 0, k: [100, 100, 100]}
  },
  ao: 0,
  // Each shape group owns exactly one trailing transform; grouping them any
  // other way makes lottie-web render a single oversized shape.
  shapes: groups.map(items => ({ty: 'gr', it: items})),
  ip: 0,
  op: 60,
  st: 0,
  bm: 0
});

export const GIFT_ANIMATION = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 60,
  w: 200,
  h: 200,
  nm: 'RIKI practice gift',
  ddd: 0,
  assets: [],
  layers: [
    // Soft pulse ring behind the box.
    layer({
      ind: 1,
      name: 'ring',
      position: [100, 100, 0],
      groups: [ring()],
      rotation: keyframes([[0, [0]], [60, [360]]]),
      scale: keyframes([[0, [100, 100, 100]], [30, [114, 114, 100]], [60, [100, 100, 100]]]),
      opacity: keyframes([[0, [45]], [30, [85]], [60, [45]]])
    }),
    // Gift box body, lid and ribbon.
    layer({
      ind: 2,
      name: 'box',
      position: [100, 134, 0],
      groups: [
        rect(110, 86, 16, PURPLE, [0, 0]),
        rect(128, 24, 12, LIGHT, [0, -50]),
        rect(18, 86, 6, GOLD, [0, 6])
      ],
      scale: keyframes([[0, [100, 100, 100]], [15, [104, 96, 100]], [30, [100, 100, 100]], [60, [100, 100, 100]]])
    }),
    // Small sparkle that pops while the ring breathes.
    layer({
      ind: 3,
      name: 'sparkle',
      position: [152, 62, 0],
      groups: [[
        {ty: 'el', d: 1, p: {a: 0, k: [0, 0]}, s: {a: 0, k: [16, 16]}},
        {ty: 'fl', c: {a: 0, k: GOLD}, o: {a: 0, k: 100}},
        staticTransform()
      ]],
      scale: keyframes([[0, [40, 40, 100]], [20, [120, 120, 100]], [40, [40, 40, 100]], [60, [40, 40, 100]]]),
      opacity: keyframes([[0, [30]], [20, [100]], [40, [30]], [60, [30]]])
    })
  ]
};

const reducedMotion = () =>
  typeof document !== 'undefined' && document.documentElement.classList.contains('riki-training-reduced');

/** Renders the local gift animation with the bundled lottie runtime. */
export function LocalGift({className = 'rt-gift-lottie', label = 'Virtual gift animation'}) {
  const host = React.useRef(null);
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
        animationData: JSON.parse(JSON.stringify(GIFT_ANIMATION))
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
  }, []);

  return h('div', {ref: host, className, role: 'img', 'aria-label': label});
}

export default LocalGift;
