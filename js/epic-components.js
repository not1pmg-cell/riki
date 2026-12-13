// Components from the supplementary capture. Inject the existing React instance
// so both sets of screens share hooks and the same rendering lifecycle.
const u = 'https://cdn.changes.tg/gifts'
function o(t) {
  return t.replace(/[\u2018\u2019\u201A\u201B]/g, "'").replace(/[\u201C\u201D\u201E\u201F]/g, '"')
}
function s(t, n) {
  const e = typeof t == 'string' ? t.trim() : ''
  if (!e) return null
  const i = typeof n == 'string' && n.trim() ? n.trim() : 'Original',
    r = encodeURIComponent(o(e)),
    c = encodeURIComponent(o(i))
  return `${u}/models/${r}/lottie/${c}.json`
}
export function createAnimatedGift(t, h) {
  const H = s
  const U = 24,
    o = new Map()
  function W(n, l) {
    try {
      return fetch(n, { signal: AbortSignal.timeout(l) })
    } catch {
      return fetch(n)
    }
  }
  function z(n) {
    const l = o.get(n)
    if (l) return l
    const a = W(n, 12e3)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
      .then((r) => (r || o.delete(n), r))
    if (o.size >= U) {
      const r = o.keys().next().value
      r !== void 0 && o.delete(r)
    }
    return o.set(n, a), a
  }
  let R = null
  function D() {
    if (!R)
      R = import('../assets/lottie-DOyqLiUt.js')
        .then((m) => m.l.default ?? m.l)
        .catch(() => {
          R = null
          return null
        })
    return R
  }
  const T = t.memo(
    ({ lottieWeb: n, animationData: l, loop: a, active: r, className: x, onReady: m, onFail: y }) => {
      const v = t.useRef(null),
        e = t.useRef(null),
        u = t.useRef(m),
        p = t.useRef(y)
      return (
        (u.current = m),
        (p.current = y),
        t.useLayoutEffect(() => {
          const s = v.current
          if (!s || !n || !l) return
          let c = null
          try {
            c = n.loadAnimation({
              container: s,
              renderer: 'canvas',
              loop: a,
              autoplay: !0,
              animationData: l,
              rendererSettings: { preserveAspectRatio: 'xMidYMid meet', clearCanvas: !0 },
            })
            try {
              c.setSubframe(!1)
            } catch {}
            ;(e.current = c), u.current()
          } catch {
            e.current = null
            try {
              c?.destroy()
            } catch {}
            try {
              s.innerHTML = ''
            } catch {}
            p.current()
            return
          }
          return () => {
            const i = e.current
            e.current = null
            try {
              i?.stop()
            } catch {}
            try {
              s.innerHTML = ''
            } catch {}
            try {
              i?.destroy()
            } catch {}
          }
        }, [n, l, a]),
        t.useEffect(() => {
          const s = e.current
          if (s)
            try {
              r ? s.play() : s.pause()
            } catch {}
        }, [r]),
        h.jsx('div', { ref: v, className: x })
      )
    },
  )
  T.displayName = 'GiftLottie'
  function X({
    name: n,
    model: l,
    src: a,
    alt: r,
    className: x,
    imgClassName: m = 'w-full h-full object-contain',
    loop: y = !0,
    'data-testid': v,
  }) {
    const e = matchMedia('(prefers-reduced-motion: reduce)').matches ? null : H(n, l),
      u = t.useRef(null),
      [p, s] = t.useState(!1),
      [c, i] = t.useState(!1),
      [S, G] = t.useState(null),
      [L, I] = t.useState(null),
      [_, j] = t.useState(null),
      [N, b] = t.useState(!1),
      A = S && S.url === e ? S.value : null,
      E = _ !== null && _ === e,
      w = !!e && !E && !!A && !!L
    t.useEffect(() => {
      if (!e) return
      const f = u.current
      if (!f) return
      if (typeof IntersectionObserver > 'u') {
        s(!0), i(!0)
        return
      }
      const d = new IntersectionObserver(
        (g) => {
          const C = g.some((k) => k.isIntersecting)
          s(C), C && i(!0)
        },
        { rootMargin: '150px' },
      )
      return d.observe(f), () => d.disconnect()
    }, [e]),
      t.useEffect(() => {
        if (!e || !c || E) return
        let f = !1
        return (
          Promise.all([z(e), D()]).then(([d, g]) => {
            if (!f) {
              if (!d || !g) {
                j(e)
                return
              }
              G({ url: e, value: d }), I(g)
            }
          }),
          () => {
            f = !0
          }
        )
      }, [e, c, E]),
      t.useEffect(() => {
        b(!1)
      }, [e])
    const O = t.useCallback(() => {
        b(!0)
      }, []),
      P = t.useCallback(() => {
        b(!1), j(e)
      }, [e]),
      M = a ? h.jsx('img', { src: a, alt: r ?? '', className: m, loading: 'lazy' }) : null
    return h.jsxs('div', {
      ref: u,
      className: `grid ${x ?? ''}`,
      'data-testid': v,
      children: [
        M && h.jsx('div', { className: `riki-layer w-full h-full ${N && w ? 'invisible' : ''}`, children: M }),
        w &&
          h.jsx(T, {
            lottieWeb: L,
            animationData: A,
            loop: y,
            active: p,
            className: 'riki-layer w-full h-full',
            onReady: O,
            onFail: P,
          }),
      ],
    })
  }
  return X
}
