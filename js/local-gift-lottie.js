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

const plush = doc('RIKI practice plush', [
  layer({
    ind: 1, name: 'shadow', position: [100, 156, 0], groups: [ellipse(92, 18, [0.15, 0.1, 0.25, 1], [0, 0])],
    scale: keyframes([[0, [100, 100, 100]], [30, [86, 100, 100]], [60, [100, 100, 100]]]),
    opacity: { a: 0, k: 55 }
  }),
  layer({
    ind: 2, name: 'body', position: [100, 112, 0],
    groups: [
      ellipse(96, 92, PURPLE, [0, 0]),
      ellipse(28, 28, LIGHT, [-46, -34]),
      ellipse(28, 28, LIGHT, [46, -34]),
      ellipse(10, 10, SILVER, [-18, -6]),
      ellipse(10, 10, SILVER, [18, -6])
    ],
    scale: keyframes([[0, [100, 100, 100]], [15, [114, 88, 100]], [30, [94, 106, 100]], [45, [104, 96, 100]], [60, [100, 100, 100]]])
  }),
  layer({
    ind: 3, name: 'sparkle', position: [152, 58, 0], groups: [ellipse(12, 12, GOLD, [0, 0])],
    scale: keyframes([[0, [30, 30, 100]], [22, [110, 110, 100]], [44, [30, 30, 100]], [60, [30, 30, 100]]])
  })
]);

const flame = doc('RIKI practice flame', [
  layer({
    ind: 1, name: 'halo', position: [100, 108, 0], groups: [ringShape()],
    opacity: keyframes([[0, [20]], [30, [55]], [60, [20]]]),
    scale: keyframes([[0, [80, 80, 100]], [30, [104, 104, 100]], [60, [80, 80, 100]]])
  }),
  layer({
    ind: 2, name: 'flame', position: [100, 120, 0],
    groups: [
      ellipse(74, 108, ORANGE, [0, 0]),
      ellipse(44, 70, GOLD, [0, 12]),
      ellipse(18, 30, LIGHT, [0, 24])
    ],
    rotation: keyframes([[0, [-3]], [20, [2]], [40, [-1]], [60, [-3]]]),
    scale: keyframes([[0, [96, 104, 100]], [18, [104, 94, 100]], [36, [98, 108, 100]], [60, [96, 104, 100]]])
  }),
  layer({
    ind: 3, name: 'ember', position: [140, 62, 0], groups: [ellipse(12, 12, GOLD, [0, 0])],
    scale: keyframes([[0, [40, 40, 100]], [26, [120, 120, 100]], [52, [40, 40, 100]], [60, [40, 40, 100]]]),
    opacity: keyframes([[0, [30]], [26, [100]], [52, [30]], [60, [30]]])
  })
]);

const hat = doc('RIKI practice hat', [
  layer({
    ind: 1, name: 'brim', position: [100, 142, 0], groups: [ellipse(104, 24, PURPLE, [0, 0]), ellipse(104, 10, LIGHT, [0, -6])],
    scale: keyframes([[0, [100, 100, 100]], [30, [106, 100, 100]], [60, [100, 100, 100]]])
  }),
  layer({
    ind: 2, name: 'dome', position: [100, 108, 0],
    groups: [
      ellipse(84, 78, PURPLE, [0, 0]),
      rect(88, 16, 8, GOLD, [0, 26]),
      ellipse(84, 30, LIGHT, [0, -18])
    ],
    rotation: keyframes([[0, [-6]], [30, [6]], [60, [-6]]])
  }),
  layer({
    ind: 3, name: 'sparkle', position: [148, 58, 0], groups: [ellipse(12, 12, GOLD, [0, 0])],
    scale: keyframes([[0, [30, 30, 100]], [24, [110, 110, 100]], [48, [30, 30, 100]], [60, [30, 30, 100]]])
  })
]);

const food = doc('RIKI practice treat', [
  layer({
    ind: 1, name: 'plate', position: [100, 150, 0], groups: [ellipse(116, 22, [0.25, 0.22, 0.35, 1], [0, 0])]
  }),
  layer({
    ind: 2, name: 'stack', position: [100, 118, 0],
    groups: [
      ellipse(96, 54, GOLD, [0, 12]),
      ellipse(90, 46, ORANGE, [0, -8]),
      rect(74, 14, 7, LIGHT, [0, 4]),
      ellipse(16, 16, PURPLE, [0, -34])
    ],
    rotation: keyframes([[0, [-3]], [24, [3]], [48, [-2]], [60, [-3]]]),
    scale: keyframes([[0, [100, 100, 100]], [30, [104, 98, 100]], [60, [100, 100, 100]]])
  })
]);

const flower = doc('RIKI practice bloom', [
  layer({
    ind: 1, name: 'stem', position: [100, 142, 0], groups: [rect(10, 66, 5, [0.4, 0.7, 0.42, 1], [0, 0])]
  }),
  layer({
    ind: 2, name: 'petals', position: [100, 88, 0],
    groups: [
      ellipse(44, 44, LIGHT, [0, -30]),
      ellipse(44, 44, LIGHT, [28, 14]),
      ellipse(44, 44, LIGHT, [18, 34]),
      ellipse(44, 44, LIGHT, [-18, 34]),
      ellipse(44, 44, LIGHT, [-28, 14]),
      ellipse(28, 28, GOLD, [0, 4])
    ],
    rotation: keyframes([[0, [0]], [30, [14]], [60, [0]]]),
    scale: keyframes([[0, [94, 94, 100]], [30, [104, 104, 100]], [60, [94, 94, 100]]])
  }),
  layer({
    ind: 3, name: 'pollen', position: [150, 66, 0], groups: [ellipse(10, 10, GOLD, [0, 0])],
    scale: keyframes([[0, [30, 30, 100]], [22, [110, 110, 100]], [44, [30, 30, 100]], [60, [30, 30, 100]]])
  })
]);

const vehicle = doc('RIKI practice ride', [
  layer({
    ind: 1, name: 'wheels', position: [100, 146, 0],
    groups: [ellipse(26, 26, [0.18, 0.18, 0.22, 1], [-32, 0]), ellipse(26, 26, [0.18, 0.18, 0.22, 1], [32, 0])],
    rotation: keyframes([[0, [0]], [60, [360]]])
  }),
  layer({
    ind: 2, name: 'body', position: [100, 118, 0],
    groups: [
      rect(104, 36, 14, PURPLE, [0, 0]),
      rect(52, 26, 10, LIGHT, [8, -28]),
      ellipse(12, 12, GOLD, [-26, -6]),
      rect(18, 12, 4, GOLD, [36, 2])
    ],
    rotation: keyframes([[0, [-2]], [30, [2]], [60, [-2]]]),
    scale: keyframes([[0, [100, 100, 100]], [30, [104, 100, 100]], [60, [100, 100, 100]]])
  })
]);

export const ANIMATIONS = { gift, rocket, dice, star, coin, plush, flame, hat, food, flower, vehicle };
export const VARIANTS = Object.keys(ANIMATIONS);

// Every item is bound to an animation by what the item is, not by a hash.
// Explicit entries cover the catalog's headline gifts; the ordered rules cover
// the rest of the 830 local items by name/material.
const VARIANT_OVERRIDES = {
  'durovs cap': 'hat',
  'heroic helmet': 'hat',
  'neko helmet': 'hat',
  'khabibs papakha': 'hat',
  'top hat': 'hat',
  'witch hat': 'hat',
  'santa hat': 'hat',
  'jester hat': 'hat',
  'stellar rocket': 'rocket',
  'astral shard': 'star',
  'ion gem': 'star',
  'heart locket': 'coin',
  'magic potion': 'coin',
  'nail bracelet': 'coin',
  'bonded ring': 'coin',
  'diamond ring': 'coin',
  'signet ring': 'coin',
  'cupid charm': 'coin',
  'plush pepe': 'plush',
  'scared cat': 'plush',
  'precious peach': 'plush',
  'chill flame': 'flame',
  'trojan horse': 'gift',
  'ghostface': 'gift'
};

const VARIANT_RULES = [
  [/rocket|raketa|ship|falcon|kosmos/, 'rocket'],
  [/dice|kubik|cube|zar/, 'dice'],
  [/flame|fire|burn|inferno|ember|blaze|candle|sparkler|cigar/, 'flame'],
  [/rose|flower|bouquet|posy|wreath|sakura|blossom|petal/, 'flower'],
  [/cake|cookie|brownie|ice cream|ramen|wine|drink|egg|candy|lollipop|lol pop|biscuit|mousse|chocolate|waffle/, 'food'],
  [/hat|cap\b|helmet|papakha|beanie|crown/, 'hat'],
  [/plush|pepe|cat\b|dog\b|bear|bunny|peach|pet\b|panda|toy|hamster|fox|owl|frog|chimp|snake|bird|horse/, 'plush'],
  [/low rider|surfboard|board\b|broom|sleigh|float|stiletto|heels|car\b/, 'vehicle'],
  [/ring|locket|coin|bracelet|charm|cup\b|watch|pendant|amulet|medal|bell|key|bottle|lamp/, 'coin'],
  [/star|yulduz|snow|pearl|diamond|gem|shard|crystal|astral|ion|eye\b/, 'star'],
  [/box|bag|bundle|pack|stocking|basket|brick|pot\b|jar\b/, 'gift']
];

const normaliseName = text => String(text || '').toLowerCase().replace(/[\u2018\u2019']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

/** The animation this item is bound to; deterministic and semantic. */
export function giftVariant(item = {}) {
  const name = normaliseName(item.name);
  if (VARIANT_OVERRIDES[name]) return VARIANT_OVERRIDES[name];
  const text = [item.name, item.m, item.g, item.slug].filter(Boolean).join(' ').toLowerCase();
  for (const [pattern, variant] of VARIANT_RULES) if (pattern.test(text)) return variant;
  return 'gift';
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
