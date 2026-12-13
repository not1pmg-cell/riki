// Rocket renderer adapted from the supplied Vite client. RIKI handles accounts and rounds.
import {r as n, j as e, c as to} from "./vendor-react-CveKqH3L.js";
import {m as at, c as Gs, l as sr, u as ro, R as Ts, a as Rs, b as no, r as so, d as ar, L as ao, e as oo, o as io} from "./rocket-perf-CMDYrFnv.js";
import {M as St, d as Ss, c as lo} from "./bet-defaults-CVtDQcaU.js";
import {s as Es, a as As, t as Os} from "./amount-input-CiKshs4A.js";
import {u as Pn} from "./tap-only-LqgyptjY.js";
import "./denomination-B3KUcwAM.js";

import {useRocket} from "../js/rocket-session.js"
const Ga = "./assets", Br = () => performance.now(), ho = () => null
const fo = (count, total, visible) => Math.max(0, (count ?? total) - visible)
const Le = value => Number(value).toFixed(2), nr = value => Number(value).toFixed(3)
const Oa = value => String(value)
function He({size=20,className,style}) {
    return e.jsx("img",{src:Ga+"/images/gram_symbol.svg",alt:"TON",className,style:{width:size,height:size,objectFit:"contain",flexShrink:0,display:"inline-block",verticalAlign:"middle",...style}})
}
function _a({size=20}) {return e.jsx("img",{src:Ga+"/rocket-banner/rocket.png",width:size,height:size,alt:""})}
function mo(){return e.jsx("span",{children:"$"})}
const Fa = "#2c2c2c", Aa = name => name ? {borderColor:"#ffffff29",color:"#eee",circleBackground:Fa} : null
const ir = name => name ? Aa(name).circleBackground : null
const _n = (name,style) => name ? {background:ir(name)} : style
const Gr = (()=>{const s=e,i=Aa;
function m({name:o,size:d="md",variant:e="app",blur:c=!0,className:l=""}){const r=i(o);if(!r||!o)return null;const t=d==="sm",a=e==="crash"?"#1E1E1E":"#2C2C2C";return s.jsxs("div",{className:`inline-flex items-center gap-1.5 px-2 ${t?"py-0.5 text-[10px] font-semibold":"py-1 text-xs font-medium"} rounded-lg ${c?"backdrop-blur-sm":""} border shadow-sm ${l}`,style:{background:a,borderColor:r.borderColor,color:r.color},"data-testid":"gift-backdrop-chip",children:[s.jsx("div",{className:`${t?"w-3.5 h-3.5":"w-4 h-4"} rounded-full shadow-sm`,style:{background:r.circleBackground}}),s.jsx("span",{children:o})]})}
return m})()
const Mn = Math.log(22)
  , po = 14
  , zr = 44
  , Cn = 20
  , Fs = 6
  , Dr = 14435396
  , xo = 450
  , qr = 11
  , or = [{
    m: 1,
    c: 2278750
}, {
    m: 2,
    c: 3900150
}, {
    m: 5,
    c: 9133302
}, {
    m: 10,
    c: 16096779
}, {
    m: 20,
    c: 16111883
}]
  , qs = [16777215, 15135487, 16772044, 13426175, 16770815, 15125759, 16767436]
  , bo = qs.map(a => {
    const r = a >> 16 & 255
      , o = a >> 8 & 255
      , c = a & 255
      , u = [];
    for (let x = 0; x < qr; x++) {
        const y = .8 + x / (qr - 1) * .2;
        u.push(`rgba(${r}, ${o}, ${c}, ${y.toFixed(2)})`)
    }
    return u
}
)
  , st = a => a < 0 ? 0 : a > 1 ? 1 : a
  , lr = (a, r, o) => a < r ? r : a > o ? o : a
  , Tn = (a, r, o) => a + (r - a) * o
  , go = (a, r, o) => {
    const c = Math.round(Tn(a >> 16 & 255, r >> 16 & 255, o))
      , u = Math.round(Tn(a >> 8 & 255, r >> 8 & 255, o))
      , x = Math.round(Tn(a & 255, r & 255, o));
    return c << 16 | u << 8 | x
}
;
function _s(a) {
    const r = lr(a, 1, 50);
    for (let o = 0; o < or.length - 1; o++) {
        const c = or[o]
          , u = or[o + 1];
        if (r <= u.m)
            return go(c.c, u.c, st((r - c.m) / (u.m - c.m)))
    }
    return or[or.length - 1].c
}
const Te = (a, r) => `rgba(${a >> 16 & 255}, ${a >> 8 & 255}, ${a & 255}, ${r})`;
function Ps(a) {
    const r = st((a - 1) / 9)
      , o = (1 - Math.exp(-2 * r)) / (1 - Math.exp(-2));
    return Math.round((45 - 90 * o) * 2) / 2
}
function yo({phase: a, multiplierRef: r, crashPoint: o=0, lowFx: c=!1, hideRocket: u=!1, active: x=!0, children: y, className: g, style: l}) {
    const N = n.useRef(null)
      , M = n.useRef(null)
      , _ = n.useRef(null)
      , q = n.useRef(a)
      , j = n.useRef(c)
      , L = n.useRef(x)
      , ge = n.useRef(o)
      , ne = n.useRef(null)
      , h = n.useRef(null);
    return n.useLayoutEffect( () => {
        const I = j.current !== c;
        q.current = a,
        j.current = c,
        L.current = x,
        ge.current = o,
        I && h.current?.(),
        x && ne.current?.()
    }
    , [a, c, x, o]),
    n.useEffect( () => {
        const I = M.current
          , Y = N.current;
        if (!I || !Y)
            return;
        const w = I.getContext("2d", {
            alpha: !0
        });
        if (!w)
            return;
        let z = 0
          , P = 0
          , fe = []
          , se = 0
          , ye = 0
          , ie = 1;
        const Ue = () => {
            const m = getComputedStyle(document.documentElement);
            se = parseFloat(m.getPropertyValue("--safe-area-top")) || 0,
            ye = parseFloat(m.getPropertyValue("--header-extra-offset")) || 0,
            ie = Math.min(window.devicePixelRatio || 1, 2)
        }
        ;
        Ue();
        const Ie = () => {
            fe = [];
            const m = j.current ? 0 : at.current ? .5 : 1
              , f = Math.floor(z * P / 1e4 * m);
            for (let E = 0; E < f; E++) {
                const v = Math.pow(Math.random(), 1.8);
                fe.push({
                    x: Math.random() * z,
                    y: Math.random() * P,
                    z: v,
                    size: .3 + v * 1.5,
                    speed: .5 + v * 2.5,
                    alpha: .4 + v * .6,
                    tPhase: Math.random() * Math.PI * 2,
                    tSpeed: .5 + Math.random() * 1.5,
                    c: Math.floor(Math.random() * qs.length)
                })
            }
        }
        ;
        let pt = !1
          , k = 0
          , D = at.current;
        const he = () => {
            const m = Y.getBoundingClientRect();
            if (!m.width || !m.height)
                return;
            const f = Math.abs(m.width - z) > 1 || Math.abs(m.height - P) > 1;
            pt && !f && k === ie || (pt = !0,
            k = ie,
            z = m.width,
            P = m.height,
            I.width = Math.round(z * ie),
            I.height = Math.round(P * ie),
            I.style.width = `${z}px`,
            I.style.height = `${P}px`,
            w.setTransform(ie, 0, 0, ie, 0, 0),
            Ie())
        }
        ;
        he();
        let $ = null;
        typeof ResizeObserver < "u" ? ($ = new ResizeObserver(he),
        $.observe(Y)) : window.addEventListener("resize", he);
        let X = 0
          , C = 0
          , it = 0
          , le = 1
          , ae = 15
          , $e = 0
          , ve = 0
          , Ot = ""
          , Be = 999
          , xt = 0
          , bt = 0
          , ze = 0
          , cr = 0;
        const Dn = () => Math.max(50, (P - se - ye) * .25)
          , ur = () => Math.min(1, P / 400)
          , dr = (m, f) => {
            const E = Math.log(Math.max(1.000001, Math.min(m, 500)))
              , v = st(E / Mn)
              , A = .88
              , K = st(v / A)
              , F = st((v - A) / (1 - A))
              , W = v <= A ? Math.pow(K, 5) * A : A + (1 - A) * (1 - Math.pow(1 - F, 7))
              , Q = Math.max(0, E - Mn)
              , G = Math.min(Math.max(0, W + .9 * Q), 10)
              , U = cr * 1.2;
            let S = ze - U * Math.expm1(2 * G);
            if (S < zr) {
                const me = Math.max(0, zr - S)
                  , H = Math.min(20, me * .05)
                  , Ye = S + Math.sin(f * 8.5) * H * .6 + Math.sin(f * 3.2) * H * .3 + Math.sin(f * 1.1) * H * .1;
                return Math.max(-100, Ye)
            }
            return lr(S, zr, ze)
        }
          , Ft = (m, f) => {
            ze = P - Dn() - po,
            cr = Math.max(10, ze - zr);
            const E = []
              , v = Math.max(m, 1.01)
              , A = m >= 10
              , K = A ? f : 0
              , F = st(Math.log(Math.max(1.000001, Math.min(m, 50))) / Math.log(10))
              , W = .3 + (.8 - .3) * Math.pow(F, 1.1)
              , Q = .5 + Math.pow(F, 1.1)
              , G = A ? 6 : 0
              , U = A ? 4 : 0
              , S = -K * W * 2 * Math.PI
              , me = S * 1.3
              , H = 2 * Math.PI * Q
              , Ye = H * .8
              , hr = z - Cn + Fs
              , Ur = z + Fs;
            for (let mr = 0; mr <= 100; mr++) {
                const wt = mr / 100
                  , _t = 1 + (v - 1) * wt
                  , te = dr(_t, K)
                  , pe = st(Math.log(Math.max(1.000001, _t)) / Mn)
                  , Ve = Cn + pe * hr
                  , Kt = .3 + Math.pow(wt, 1.2) * .7
                  , J = G * Kt * Math.sin(S + H * wt)
                  , Z = U * Kt * Math.sin(me + Ye * wt);
                E.push({
                    x: lr(Ve + J, Cn, Ur),
                    y: te + Z
                })
            }
            return E
        }
          , fr = m => {
            const f = new Path2D;
            if (m.length < 2)
                return f;
            if (f.moveTo(m[0].x, m[0].y),
            m.length === 2)
                return f.lineTo(m[1].x, m[1].y),
                f;
            for (let v = 1; v < m.length - 1; v++)
                f.quadraticCurveTo(m[v].x, m[v].y, (m[v].x + m[v + 1].x) / 2, (m[v].y + m[v + 1].y) / 2);
            const E = m.length;
            return f.quadraticCurveTo(m[E - 2].x, m[E - 2].y, m[E - 1].x, m[E - 1].y),
            f
        }
          , gt = (m, f) => {
            if (m.length < 2)
                return;
            const E = _s(r.current || 1)
              , v = ur()
              , A = Math.max(4, 7 * v)
              , K = m[0]
              , F = m[m.length - 1]
              , W = S => {
                if (f <= 0)
                    return Te(E, S);
                if (f >= 1)
                    return Te(Dr, S);
                const me = w.createLinearGradient(K.x, K.y, F.x, F.y)
                  , H = Math.max(0, 1 - f)
                  , Ye = .12;
                return me.addColorStop(0, Te(E, S)),
                H > Ye && me.addColorStop(H - Ye, Te(E, S)),
                me.addColorStop(Math.min(1, H + Ye), Te(Dr, S)),
                me.addColorStop(1, Te(Dr, S)),
                me
            }
              , Q = fr(m);
            w.lineCap = "round",
            w.lineJoin = "round";
            const G = at.current ? [{
                extra: 10 * v,
                alpha: .14
            }, {
                extra: 4 * v,
                alpha: .2
            }] : [{
                extra: 16 * v,
                alpha: .08
            }, {
                extra: 10 * v,
                alpha: .12
            }, {
                extra: 6 * v,
                alpha: .16
            }, {
                extra: 3 * v,
                alpha: .22
            }];
            for (const S of G)
                w.strokeStyle = W(S.alpha),
                w.lineWidth = A + S.extra,
                w.stroke(Q);
            let U;
            if (f > 0)
                U = W(.95);
            else {
                const S = w.createLinearGradient(K.x, K.y, F.x, F.y);
                S.addColorStop(0, Te(E, .6)),
                S.addColorStop(.5, Te(E, .85)),
                S.addColorStop(1, Te(E, .95)),
                U = S
            }
            w.strokeStyle = U,
            w.lineWidth = A,
            w.stroke(Q),
            xt = F.x,
            bt = F.y
        }
          , Gt = (m="#fff", f) => {
            const E = f ?? _s(r.current || 1)
              , v = ur()
              , A = Math.max(12, 20 * v)
              , K = Math.max(3, 6 * v)
              , F = w.createRadialGradient(xt, bt, 0, xt, bt, A);
            F.addColorStop(0, Te(E, .8)),
            F.addColorStop(.5, Te(E, .3)),
            F.addColorStop(1, Te(E, 0)),
            w.beginPath(),
            w.arc(xt, bt, A, 0, Math.PI * 2),
            w.fillStyle = F,
            w.fill(),
            w.beginPath(),
            w.arc(xt, bt, K, 0, Math.PI * 2),
            w.fillStyle = m,
            w.fill()
        }
          , qt = (m, f, E, v) => {
            const A = st(Math.log(Math.max(1.000001, E)) / Math.log(8))
              , K = f ? 180 + 520 * Math.pow(A, 1.2) : 15 + 25 * A;
            ae += (K - ae) * .08;
            const F = f ? (v - 45) * Math.PI / 180 : 0;
            $e += (F - $e) * Math.min(1, 3 * m);
            const W = Math.cos($e)
              , Q = Math.sin($e);
            for (const G of fe) {
                const U = ae * G.speed * m;
                if (G.x -= U * W,
                G.y -= U * Q,
                G.x < -50 || G.x > z + 50 || G.y < -50 || G.y > P + 50) {
                    const S = Math.abs(W)
                      , me = Math.abs(Q);
                    Math.random() < S / (S + me + .001) ? (G.x = z + Math.random() * 30,
                    G.y = Math.random() * P) : (G.x = Math.random() * z,
                    G.y = -Math.random() * 30)
                }
                G.tPhase += G.tSpeed * m * 2
            }
        }
          , Ht = () => {
            const m = st((ae - 100) / 600);
            for (const f of fe) {
                const E = .9 + .1 * Math.sin(f.tPhase)
                  , v = Math.pow(1 - f.z, 1.2)
                  , A = f.size * (3 + v * 4)
                  , K = lr(f.alpha * (.7 + v * .3) * E, .8, 1)
                  , F = lr(Math.round((K - .8) * (qr - 1) / .2), 0, qr - 1);
                w.fillStyle = bo[f.c][F],
                w.beginPath(),
                m > .2 ? w.ellipse(f.x, f.y, A * (1 + m * (.8 + v * 1.2)), A * (1 - m * .15), $e, 0, Math.PI * 2) : w.arc(f.x, f.y, A, 0, Math.PI * 2),
                w.fill()
            }
        }
          , yt = m => {
            if (!L.current || typeof document < "u" && document.hidden) {
                X = 0,
                C = 0;
                return
            }
            if (X = requestAnimationFrame(yt),
            (!z || !P) && (he(),
            !z || !P))
                return;
            const f = q.current
              , E = j.current
              , v = f === "flying"
              , A = E ? v ? 30 : 15 : v ? 60 : 30;
            if (C && m - C < 1e3 / A - 1)
                return;
            const K = C ? Math.min(.1, (m - C) / 1e3) : .016;
            C = m,
            (it++ & 63) === 0 && (Ue(),
            he(),
            D !== at.current && (D = at.current,
            Ie())),
            f !== Ot && (f === "crashed" && (ve = m),
            f === "countdown" && (le = 1,
            ve = 0),
            Ot = f);
            const F = Math.max(1, r.current || 1)
              , W = m * .001;
            if (w.clearRect(0, 0, z, P),
            E) {
                we(f === "countdown" ? 1 : F);
                return
            }
            if (qt(K, v, F, Ps(F)),
            Ht(),
            v)
                le += (F - le) * (1 - Math.exp(-6 * K)),
                gt(Ft(le, W), 0),
                Gt();
            else if (f === "crashed") {
                const Q = ge.current || Math.max(1.01, le)
                  , G = ve ? Math.min(1, (m - ve) / xo) : 1
                  , U = 1 - Math.pow(1 - G, 3);
                gt(Ft(Q, W), U),
                Gt("#dc4444", Dr)
            } else
                le = 1;
            we(f === "countdown" ? 1 : F)
        }
        ;
        function we(m) {
            const f = Ps(m);
            f !== Be && (Be = f,
            N.current?.style.setProperty("--rkt-a", `${f}deg`),
            _.current && (_.current.style.transform = `rotate(${f}deg)`))
        }
        const vt = () => {
            X || !L.current || typeof document < "u" && document.hidden || (C = 0,
            X = requestAnimationFrame(yt))
        }
        ;
        ne.current = vt,
        h.current = () => {
            Ie()
        }
        ;
        const lt = () => vt();
        return document.addEventListener("visibilitychange", lt),
        X = requestAnimationFrame(yt),
        () => {
            document.removeEventListener("visibilitychange", lt),
            ne.current = null,
            h.current = null,
            X && cancelAnimationFrame(X),
            X = 0,
            $ ? $.disconnect() : window.removeEventListener("resize", he)
        }
    }
    , [r]),
    e.jsxs("div", {
        ref: N,
        className: g,
        style: {
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            ...l
        },
        children: [e.jsx("canvas", {
            ref: M,
            style: {
                position: "absolute",
                inset: 0,
                zIndex: 1,
                display: "block"
            }
        }), e.jsx("div", {
            style: {
                position: "absolute",
                left: 0,
                right: 0,
                top: "calc(var(--safe-area-top, 0px) + var(--header-extra-offset, 0px) + 50px)",
                bottom: 62,
                zIndex: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: "none",
                opacity: u ? 0 : 1,
                transition: u ? "none" : "opacity .18s linear"
            },
            children: e.jsx("div", {
                ref: _,
                style: {
                    transform: "rotate(45deg)",
                    willChange: "transform"
                },
                children: y
            })
        })]
    })
}
const Hs = [[0, 1], [.5, 1.012], [1, 1.04], [1.5, 1.09], [2, 1.16], [2.5, 1.25], [3, 1.36], [3.5, 1.48], [4, 1.62], [4.5, 1.78], [5, 1.95], [6, 2.35], [7, 2.8], [8, 3.32], [9, 3.88], [10, 4.5], [12, 5.85], [14, 7.3], [16, 8.85], [18, 10.4], [20, 12.3], [25, 17.2], [30, 22.5], [35, 27.8], [40, 33.8], [45, 39.2]]
  , Re = Hs.map(a => a[0])
  , ot = Hs.map(a => Math.log(a[1]))
  , be = Re.length
  , Ke = []
  , Wt = [];
for (let a = 0; a < be - 1; a++)
    Ke.push(Re[a + 1] - Re[a]),
    Wt.push((ot[a + 1] - ot[a]) / (Re[a + 1] - Re[a]));
const At = new Array(be).fill(0);
for (let a = 1; a < be - 1; a++) {
    const r = Wt[a - 1]
      , o = Wt[a];
    if (r * o <= 0)
        At[a] = 0;
    else {
        const c = 2 * Ke[a] + Ke[a - 1]
          , u = Ke[a] + 2 * Ke[a - 1];
        At[a] = (c + u) / (c / r + u / o)
    }
}
function vo(a, r, o, c) {
    let u = ((2 * o + c) * a - o * r) / (o + c);
    return u * a <= 0 ? u = 0 : a * r <= 0 && Math.abs(u) > Math.abs(3 * a) && (u = 3 * a),
    u
}
At[0] = vo(Wt[0], Wt[1], Ke[0], Ke[1]);
At[be - 1] = Wt[be - 2];
const Ks = Math.max(.05, At[be - 1] * Re[be - 1]);
function Us(a, r) {
    const o = Ke[a]
      , c = r * r
      , u = c * r
      , x = 2 * u - 3 * c + 1
      , y = u - 2 * c + r
      , g = -2 * u + 3 * c
      , l = u - c;
    return x * ot[a] + y * o * At[a] + g * ot[a + 1] + l * o * At[a + 1]
}
function Ys(a, r) {
    let o = 0
      , c = be - 1;
    for (; c - o > 1; ) {
        const u = o + c >> 1;
        r < a[u] ? c = u : o = u
    }
    return o
}
function wo(a) {
    if (!Number.isFinite(a) || a <= 0)
        return 1;
    const r = Re[be - 1];
    if (a >= r)
        return Math.exp(ot[be - 1] + Ks * Math.log(a / r));
    const o = Ys(Re, a);
    return Math.exp(Us(o, (a - Re[o]) / Ke[o]))
}
function Ls(a) {
    if (!Number.isFinite(a) || a <= 1)
        return 0;
    const r = Math.log(a);
    if (r >= ot[be - 1])
        return Re[be - 1] * Math.exp((r - ot[be - 1]) / Ks);
    if (r <= ot[0])
        return Re[0];
    const o = Ys(ot, r);
    let c = 0
      , u = 1;
    for (let x = 0; x < 60; x++) {
        const y = (c + u) / 2;
        Us(o, y) < r ? c = y : u = y
    }
    return Re[o] + (c + u) / 2 * Ke[o]
}
const Rn = {
    5: {
        primary: "#60a5fa",
        glow: "rgba(96, 165, 250, 0.4)"
    },
    4: {
        primary: "#34d399",
        glow: "rgba(52, 211, 153, 0.4)"
    },
    3: {
        primary: "#fbbf24",
        glow: "rgba(251, 191, 36, 0.4)"
    },
    2: {
        primary: "#f97316",
        glow: "rgba(249, 115, 22, 0.4)"
    },
    1: {
        primary: "#ef4444",
        glow: "rgba(239, 68, 68, 0.5)"
    }
}
  , jo = a => a >= 5 ? Rn[5] : Rn[a] || Rn[1]
  , nt = 140
  , Ln = 6
  , In = (nt - Ln) / 2
  , Is = 2 * Math.PI * In;
function ko({liveAt: a, serverClockOffset: r=0}) {
    const [o,c] = n.useState(0)
      , [u,x] = n.useState(!1)
      , y = n.useRef(null);
    n.useRef(null);
    const g = n.useRef(r);
    if (n.useEffect( () => {
        g.current = r
    }
    , [r]),
    n.useEffect( () => {
        if (!a || !Number.isFinite(a)) {
            c(0);
            return
        }
        let M = 0
          , _ = null
          , q = null
          , j = -1;
        const L = () => {
            const ge = a - (Date.now() + g.current);
            if (ge <= 0) {
                c(0);
                return
            }
            const ne = ge / 1e3;
            if (ne > 5) {
                q && clearTimeout(q),
                q = setTimeout(L, Math.min(Math.max(ge - 5e3, 16), 1e3));
                return
            }
            const h = Math.max(0, Math.ceil(ne));
            if (h > 0 && h !== j) {
                j = h,
                c(h),
                x(!0),
                _ && clearTimeout(_),
                _ = setTimeout( () => x(!1), 300);
                try {
                    const I = window.Telegram?.WebApp?.HapticFeedback;
                    h === 1 ? I?.impactOccurred?.("medium") : h <= 5 && I?.selectionChanged?.()
                } catch {}
            }
            y.current && h > 0 && (y.current.style.strokeDashoffset = String(Is * (h - ne))),
            M = requestAnimationFrame(L)
        }
        ;
        return M = requestAnimationFrame(L),
        () => {
            M && cancelAnimationFrame(M),
            _ && clearTimeout(_),
            q && clearTimeout(q)
        }
    }
    , [a]),
    o <= 0)
        return null;
    const {primary: l, glow: N} = jo(o);
    return e.jsx("div", {
        className: "absolute z-30 pointer-events-none",
        style: {
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)"
        },
        "data-testid": "text-countdown",
        children: e.jsxs("div", {
            className: "relative flex items-center justify-center",
            style: {
                width: "min(140px, 18vh)",
                height: "min(140px, 18vh)"
            },
            children: [e.jsx("div", {
                className: "absolute inset-0 rounded-full transition-[transform,opacity] duration-300",
                style: {
                    background: `radial-gradient(circle, ${N} 0%, transparent 70%)`,
                    transform: u ? "scale(1.3)" : "scale(1)",
                    opacity: u ? .8 : .5
                }
            }), e.jsx("svg", {
                className: "absolute inset-0",
                viewBox: `0 0 ${nt} ${nt}`,
                style: {
                    transform: "rotate(-90deg)",
                    width: "100%",
                    height: "100%"
                },
                children: e.jsx("circle", {
                    cx: nt / 2,
                    cy: nt / 2,
                    r: In,
                    fill: "none",
                    stroke: "rgba(255, 255, 255, 0.1)",
                    strokeWidth: Ln
                })
            }), e.jsx("svg", {
                className: "absolute inset-0",
                viewBox: `0 0 ${nt} ${nt}`,
                style: {
                    transform: "rotate(-90deg)",
                    width: "100%",
                    height: "100%"
                },
                children: e.jsx("circle", {
                    ref: y,
                    cx: nt / 2,
                    cy: nt / 2,
                    r: In,
                    fill: "none",
                    stroke: l,
                    strokeWidth: Ln,
                    strokeLinecap: "round",
                    strokeDasharray: Is,
                    style: {
                        transition: "stroke 0.3s ease"
                    }
                })
            }), e.jsx("div", {
                className: `relative flex items-center justify-center ${u ? "rkt-pop" : ""}`,
                style: {
                    width: "100%",
                    height: "100%"
                },
                children: e.jsx("span", {
                    className: "font-black tabular-nums",
                    style: {
                        fontSize: "min(64px, 8vh)",
                        color: "#ffffff",
                        lineHeight: 1,
                        textShadow: `0 0 30px ${N}, 0 4px 20px rgba(0, 0, 0, 0.5)`
                    },
                    children: o
                })
            }), u && e.jsx("div", {
                className: "absolute inset-0 rounded-full rkt-pulse-ring",
                style: {
                    border: `2px solid ${l}`
                }
            })]
        })
    })
}
const No = n.memo(function({imageUrl: r, backdropName: o, faded: c=!1, blur: u=!0}) {
    const [x,y] = n.useState(r)
      , [g,l] = n.useState(null)
      , N = n.useRef(null);
    n.useEffect( () => {
        r !== x && (l(x),
        y(r),
        N.current && clearTimeout(N.current),
        N.current = setTimeout( () => l(null), 120))
    }
    , [r]),
    n.useEffect( () => () => {
        N.current && clearTimeout(N.current)
    }
    , []);
    const M = Aa(o);
    return e.jsx("div", {
        className: "rkt-gift-overlay pointer-events-none",
        style: {
            position: "relative",
            zIndex: 20,
            opacity: c ? .6 : 1
        },
        children: e.jsxs("div", {
            className: "rkt-gift-appear",
            style: {
                width: "min(112px, 15vh)",
                height: "min(112px, 15vh)"
            },
            children: [e.jsxs("div", {
                className: "w-full h-full rounded-xl transform-gpu relative overflow-hidden",
                style: {
                    filter: "drop-shadow(0 6px 14px rgba(0,0,0,0.35))"
                },
                children: [g && e.jsx("img", {
                    src: g,
                    alt: "Gift",
                    className: "absolute inset-0 w-full h-full object-contain rkt-gift-out"
                }, `prev-${g}`), e.jsx("img", {
                    src: x,
                    alt: "Gift",
                    className: "absolute inset-0 w-full h-full object-contain rkt-gift-in"
                }, `cur-${x}`)]
            }), M && e.jsx("div", {
                className: "absolute left-1/2 -translate-x-1/2 top-full mt-1 whitespace-nowrap",
                children: e.jsx(Gr, {
                    name: o,
                    size: "sm",
                    variant: "crash",
                    blur: u
                })
            })]
        })
    })
});
function $s(a, r) {
    return a.cashedOut ? 1 : r === "crashed" ? 2 : 0
}
function Mo(a, r, o) {
    return [...a].sort( (c, u) => {
        const x = c.chatId === r
          , y = u.chatId === r;
        if (x && !y)
            return -1;
        if (!x && y)
            return 1;
        const g = $s(c, o)
          , l = $s(u, o);
        return g !== l ? g - l : g === 1 ? (u.cashOutMultiplier || 0) - (c.cashOutMultiplier || 0) : 0
    }
    )
}
let Hr = null
  , Sn = null;
function Co() {
    return Sn || (Sn = import("./vendor-lottie-zFzcxRc5.js").then(a => a.l).then(a => (Hr = a.default ?? a,
    Hr))),
    Sn
}
const En = {
    position: "absolute",
    left: 0,
    right: 0,
    top: "calc(var(--safe-area-top, 0px) + var(--header-extra-offset, 0px) + 50px)",
    bottom: 62
}
  , To = {
    background: "rgba(42, 42, 42, 0.9)",
    border: "1px solid rgba(255, 255, 255, 0.12)"
}
  , Et = !1
  , Bs = a => `w-full py-4 rounded-2xl font-bold text-lg relative overflow-hidden border-0 outline-none ${a ? "bg-gray-600 cursor-not-allowed text-white/50" : "bg-gradient-to-r from-green-500 to-emerald-500 text-white"}`;
class Ro extends n.Component {
    constructor(r) {
        super(r),
        this.state = {
            hasError: !1
        }
    }
    static getDerivedStateFromError() {
        return {
            hasError: !0
        }
    }
    componentDidCatch(r, o) {}
    render() {
        return this.state.hasError ? this.props.fallback ?? null : this.props.children
    }
}
const So = () => Math.min(typeof window < "u" && window.devicePixelRatio || 1, 2)
  , Wr = "transform 300ms cubic-bezier(0.33, 1, 0.68, 1), opacity 300ms cubic-bezier(0.33, 1, 0.68, 1)"
  , An = "transform 200ms cubic-bezier(0.33, 1, 0.68, 1), opacity 200ms cubic-bezier(0.33, 1, 0.68, 1)"
  , Eo = n.memo( ({animationData: a, loop: r, speed: o=1, style: c, className: u, paused: x, capDpr: y}) => {
    const g = n.useRef(null)
      , l = n.useRef(null)
      , N = n.useRef(!!x);
    return N.current = !!x,
    n.useLayoutEffect( () => {
        if (!g.current || !a)
            return;
        let M = null
          , _ = !1;
        const q = j => {
            if (!(_ || !g.current))
                try {
                    M = j.loadAnimation({
                        container: g.current,
                        renderer: "canvas",
                        loop: r,
                        autoplay: !0,
                        animationData: a,
                        rendererSettings: y ? {
                            preserveAspectRatio: "xMidYMid meet",
                            clearCanvas: !0,
                            dpr: So()
                        } : {
                            preserveAspectRatio: "xMidYMid meet",
                            clearCanvas: !0
                        }
                    });
                    try {
                        M.setSpeed(o)
                    } catch {}
                    if (l.current = M,
                    N.current)
                        try {
                            M.pause()
                        } catch {}
                } catch {}
        }
        ;
        return Hr ? q(Hr) : Co().then(q).catch( () => {}
        ),
        () => {
            _ = !0;
            const j = l.current;
            l.current = null;
            try {
                j?.stop()
            } catch {}
            try {
                j?.destroy()
            } catch {}
        }
    }
    , [a]),
    n.useEffect( () => {
        const M = l.current;
        if (M)
            try {
                M.loop = r,
                r && !x && M.play()
            } catch {}
    }
    , [r, x]),
    n.useEffect( () => {
        const M = l.current;
        if (M)
            try {
                x ? M.pause() : M.play()
            } catch {}
    }
    , [x]),
    n.useEffect( () => {
        try {
            l.current?.setSpeed(o)
        } catch {}
    }
    , [o]),
    e.jsx("div", {
        ref: g,
        style: c,
        className: u
    })
}
)
  , Vs = a => e.jsx(Ro, {
    children: e.jsx(Eo, {
        ...a
    })
})
  , Ao = ["./assets/rockets/alienpizza.json", "./assets/rockets/astropeach.json", "./assets/rockets/babycarrot.json", "./assets/rockets/banana.json", "./assets/rockets/bitcoin.json", "./assets/rockets/blackwing.json", "./assets/rockets/cardboard.json", "./assets/rockets/checkered.json", "./assets/rockets/chrome.json", "./assets/rockets/cleverbird.json", "./assets/rockets/fishingcat.json", "./assets/rockets/flowerpower.json", "./assets/rockets/greenjelly.json", "./assets/rockets/gunship.json", "./assets/rockets/hornet.json", "./assets/rockets/jewels.json", "./assets/rockets/laika.json", "./assets/rockets/lavalamp.json", "./assets/rockets/littlejourney.json", "./assets/rockets/lollipop.json", "./assets/rockets/megadeath.json", "./assets/rockets/missionuranus.json", "./assets/rockets/neonfuel.json", "./assets/rockets/normandy.json", "./assets/rockets/nostromo.json", "./assets/rockets/pencil.json", "./assets/rockets/planetexpress.json", "./assets/rockets/popsicle.json", "./assets/rockets/rocketplush.json", "./assets/rockets/rubysparkle.json", "./assets/rockets/silverride.json", "./assets/rockets/skyghost.json", "./assets/rockets/soapbubbles.json", "./assets/rockets/spacebot.json", "./assets/rockets/squirrel.json", "./assets/rockets/telegram.json", "./assets/rockets/tothemoon.json", "./assets/rockets/unicorn.json", "./assets/rockets/vintagetoy.json", "./assets/rockets/wormgun.json"]
  , Oo = () => {
    const a = Ao.slice();
    for (let r = a.length - 1; r > 0; r--) {
        const o = Math.floor(Math.random() * (r + 1));
        [a[r],a[o]] = [a[o], a[r]]
    }
    return a
}
  , Fo = n.memo( ({filePath: a, size: r=100, preloadedData: o, paused: c, lowFx: u}) => {
    const [x,y] = n.useState(o || null);
    return n.useEffect( () => {
        if (o) {
            y(o);
            return
        }
        if (!a)
            return;
        let g = !1, l;
        const N = (M=0) => {
            fetch(a).then(_ => _.json()).then(_ => {
                !g && _?.v ? y(_) : !g && M < 6 && (l = setTimeout( () => N(M + 1), 2e3))
            }
            ).catch( () => {
                !g && M < 6 && (l = setTimeout( () => N(M + 1), 2e3))
            }
            )
        }
        ;
        return N(),
        () => {
            g = !0,
            clearTimeout(l)
        }
    }
    , [a, o]),
    x ? e.jsx(Vs, {
        animationData: x,
        loop: !0,
        style: {
            width: r,
            height: r
        },
        capDpr: !0,
        paused: c
    }) : e.jsx("div", {
        style: {
            width: r,
            height: r
        }
    })
}
)
  , Dt = a => a || undefined
  , Pe = [[1, [34, 197, 94]], [2, [59, 130, 246]], [5, [139, 92, 246]], [10, [245, 158, 11]], [20, [245, 217, 11]]];
function zs(a) {
    const r = Math.min(Math.max(a, 1), 50);
    if (r <= Pe[0][0])
        return Pe[0][1];
    if (r >= Pe[Pe.length - 1][0])
        return Pe[Pe.length - 1][1];
    for (let o = 0; o < Pe.length - 1; o++) {
        const [c,u] = Pe[o]
          , [x,y] = Pe[o + 1];
        if (r >= c && r <= x) {
            const g = (r - c) / (x - c);
            return [Math.round(u[0] + (y[0] - u[0]) * g), Math.round(u[1] + (y[1] - u[1]) * g), Math.round(u[2] + (y[2] - u[2]) * g)]
        }
    }
    return Pe[Pe.length - 1][1]
}
const _o = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
function $n(a) {
    return Le(a)
}
const Po = n.memo(function({player: r, isSelf: o, selfCashedOut: c, selfCashOutMult: u, selfCashoutPending: x, autoCashHit: y, gameState: g, crashPoint: l, giftTiers: N, listAnimated: M, autoCashoutEnabled: _, autoCashoutMultiplier: q, initMult: j, blurCls: L, waitingLabel: ge, pendingLabel: ne}) {
    const h = c || r.cashedOut
      , I = h ? r.cashOutMultiplier || (c ? u : 1) : 1
      , Y = (x || o && y) && !h
      , w = h
      , z = g === "crashed" && !h && !Y
      , P = r.betAmount / 1e9
      , fe = r.betType === "stars" && r.starsAmount != null;
    let se = 0;
    h && r.winAmount !== void 0 ? se = r.winAmount : h ? se = parseFloat((P * I).toFixed(2)) : Y ? se = parseFloat((P * (u || 1)).toFixed(2)) : g === "crashed" ? se = parseFloat((P * l).toFixed(2)) : g === "countdown" ? se = P : se = parseFloat((P * j).toFixed(2));
    const ye = r.isWaiting || !1
      , ie = g === "flying" && !h && !Y
      , Ue = ye ? "⏳" : w ? `×${(r.cashOutMultiplier || 1).toFixed(2)}` : Y ? `×${(u || 1).toFixed(2)}` : z ? `×${l.toFixed(2)}` : `×${j.toFixed(2)}`
      , Ie = (r.chatId?.charCodeAt(0) || 0) * 37 % 360
      , pt = w ? r.winAmount ?? se : se
      , k = N.length > 0 ? [...N].reverse().find(C => C.priceTon <= pt + 1e-9 && C.priceTon + 1e-9 >= P) ?? null : null
      , D = w ? {
        bg: "rgba(74, 222, 128, 0.18)",
        bd: "rgba(74, 222, 128, 0.7)",
        chip: "bg-green-400/10",
        txt: "text-green-300",
        gift: "rgba(74, 222, 128, 0.7)"
    } : Y ? {
        bg: "rgba(245, 158, 11, 0.16)",
        bd: "rgba(251, 191, 36, 0.45)",
        chip: "bg-amber-500/10",
        txt: "text-amber-200",
        gift: "rgba(251, 191, 36, 0.3)"
    } : z ? {
        bg: "rgba(248, 113, 113, 0.18)",
        bd: "rgba(248, 113, 113, 0.7)",
        chip: "bg-red-400/10",
        txt: "text-red-300",
        gift: "rgba(248, 113, 113, 0.7)"
    } : ye ? {
        bg: "rgba(245, 158, 11, 0.16)",
        bd: "rgba(251, 191, 36, 0.25)",
        chip: "bg-amber-500/10",
        txt: "text-amber-200",
        gift: "rgba(251, 191, 36, 0.3)"
    } : {
        bg: "rgba(6, 182, 212, 0.07)",
        bd: "rgba(34, 211, 238, 0.2)",
        chip: "bg-cyan-500/10",
        txt: "text-cyan-300",
        gift: "rgba(34, 211, 238, 0.25)"
    }
      , he = r.name && r.name.length > 0 ? r.name : "Player"
      , $ = he.length > 12 ? `${he.slice(0, 9)}...` : he
      , X = n.useRef(null);
    return n.useLayoutEffect( () => {
        const C = X.current;
        if (!C || !M || g === "flying")
            return;
        const it = o ? "rkt-card-in-self" : "rkt-card-in";
        C.classList.add(it);
        const le = () => C.classList.remove(it)
          , ae = Be => {
            Be.target === C && (C.removeEventListener("animationend", ae),
            le())
        }
        ;
        C.addEventListener("animationend", ae);
        let $e = 0;
        const ve = Be => {
            Be.target === C && ($e++,
            $e > 1 && le())
        }
        ;
        C.addEventListener("animationstart", ve);
        const Ot = setTimeout(le, 700);
        return () => {
            clearTimeout(Ot),
            C.removeEventListener("animationend", ae),
            C.removeEventListener("animationstart", ve),
            le()
        }
    }
    , []),
    e.jsxs("div", {
        ref: X,
        className: "relative rounded-2xl p-3 border",
        style: {
            backgroundColor: D.bg,
            borderColor: D.bd,
            transition: "background-color 300ms, border-color 300ms",
            contain: "layout style paint"
        },
        "data-testid": `player-${r.chatId}`,
        "data-rkt-card": r.chatId,
        "data-rkt-state": w ? "win" : Y ? "pend" : z ? "lose" : ye ? "wait" : "active",
        "data-rkt-self": o ? "1" : void 0,
        children: [Et, e.jsxs("div", {
            className: "flex items-center justify-between",
            children: [e.jsxs("div", {
                className: "flex items-center gap-2.5 flex-1 min-w-0",
                children: [e.jsxs("div", {
                    className: "relative w-10 h-10 rounded-xl overflow-hidden flex-shrink-0",
                    style: {
                        borderRadius: 12
                    },
                    children: [e.jsx("div", {
                        className: `absolute inset-0 ${L} border border-white/10 rounded-xl`,
                        style: {
                            backgroundColor: `hsl(${Ie}, 40%, 26%)`,
                            borderRadius: 12
                        }
                    }), e.jsx("div", {
                        className: "absolute inset-0 z-[5] flex items-center justify-center",
                        children: e.jsx("span", {
                            className: "text-white/80 text-sm font-medium",
                            children: (he || "P").charAt(0).toUpperCase()
                        })
                    }), r.photoUrl && e.jsx("img", {
                        src: r.photoUrl,
                        alt: "",
                        loading: "lazy",
                        decoding: "async",
                        className: "relative z-10 w-full h-full object-cover",
                        style: {
                            borderRadius: 12
                        },
                        onError: C => {
                            C.currentTarget.style.display = "none"
                        }
                    })]
                }), e.jsxs("div", {
                    className: "flex-1 min-w-0",
                    children: [e.jsx("p", {
                        className: "text-white/95 font-medium text-sm leading-tight truncate mb-1",
                        "data-testid": `text-player-name-${r.chatId}`,
                        children: $
                    }), e.jsxs("div", {
                        className: "inline-flex flex-col gap-2 min-w-0",
                        children: [ye ? e.jsx("div", {
                            className: `rkt-card-pill inline-flex items-center gap-1 px-2 py-0.5 rounded-lg ${L} ${D.chip}`,
                            children: e.jsx("span", {
                                className: `${D.txt} text-xs font-medium`,
                                children: ge
                            })
                        }) : e.jsxs("div", {
                            className: `rkt-card-pill rkt-card-pill-delay inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg whitespace-nowrap max-w-full overflow-hidden ${L} ${D.chip}`,
                            children: [e.jsx("span", {
                                className: "flex-shrink-0 inline-flex",
                                children: fe ? e.jsx("span", {
                                    className: "text-xs",
                                    children: "⭐"
                                }) : e.jsx(He, {
                                    size: 12
                                })
                            }), e.jsx("span", {
                                className: `${D.txt} text-xs font-medium whitespace-nowrap`,
                                "data-testid": `text-player-bet-${r.chatId}`,
                                children: fe ? Oa(r.starsAmount) : $n(P)
                            }), e.jsx("span", {
                                className: `${D.txt} text-xs font-medium whitespace-nowrap`,
                                ...ie ? {
                                    "data-rkt-mult": o ? "me" : "1"
                                } : {},
                                children: Ue
                            })]
                        }), o && _ && !h && !Y && !z && !ye && e.jsx("div", {
                            className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-lg ${L} bg-blue-500/10 border border-blue-400/20`,
                            children: e.jsxs("span", {
                                className: "text-blue-400 text-[10px] font-medium",
                                children: ["Auto @", parseFloat(q).toFixed(2), "x"]
                            })
                        }), o && h && !!r.autoCashOut && Math.abs((r.cashOutMultiplier || I) - r.autoCashOut) < .01 && e.jsx("div", {
                            className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-lg ${L} bg-green-500/10 border border-green-400/20`,
                            children: e.jsx("span", {
                                className: "text-green-400 text-[10px] font-medium",
                                children: "Auto cashout"
                            })
                        }), o && Y && e.jsx("div", {
                            className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-lg ${L} bg-amber-500/10 border border-amber-400/25`,
                            "data-testid": "pill-cashout-pending",
                            children: e.jsx("span", {
                                className: "text-amber-200 text-[10px] font-medium",
                                children: ne
                            })
                        })]
                    })]
                })]
            }), e.jsxs("div", {
                className: "flex items-center gap-2.5 flex-shrink-0",
                children: [e.jsxs("div", {
                    className: `flex items-center gap-1 px-2.5 py-1.5 rounded-xl min-w-[60px] justify-center ${L} ${D.chip}`,
                    "data-testid": `text-player-${w ? "cashout" : Y ? "pending" : z ? "loss" : "current"}-${r.chatId}`,
                    children: [e.jsx(He, {
                        size: 12
                    }), e.jsx("span", {
                        className: `${D.txt} font-medium text-sm`,
                        style: {
                            fontVariantNumeric: "tabular-nums"
                        },
                        ...ie ? {
                            "data-rkt-win": o ? "me" : "1",
                            "data-bet": String(P)
                        } : {},
                        children: $n(w && r.winAmount !== void 0 ? r.winAmount : se)
                    })]
                }), ie && N.length > 0 ? e.jsx("div", {
                    "data-rkt-giftbox": "1",
                    className: `relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 ${L} bg-white/5 border`,
                    style: {
                        borderColor: D.gift,
                        transition: "border-color 300ms ease",
                        display: k?.imageUrl ? void 0 : "none",
                        ...ir(k?.backdropName) ? {
                            background: ir(k?.backdropName)
                        } : {}
                    },
                    children: e.jsx("img", {
                        "data-rkt-gift": "1",
                        "data-bet": String(P),
                        "data-slug": k?.slug || "",
                        src: k?.imageUrl ? Dt(k.imageUrl) : _o,
                        alt: k?.name || "",
                        loading: "lazy",
                        decoding: "async",
                        className: "absolute inset-0 w-full h-full object-contain p-1.5",
                        style: {
                            animation: "giftCycleFade 0.42s ease forwards"
                        },
                        onAnimationEnd: C => {
                            C.animationName === "giftCycleFade" && (C.currentTarget.style.animation = "none")
                        }
                        ,
                        onError: C => {
                            C.currentTarget.style.display = "none"
                        }
                    })
                }) : k?.imageUrl ? e.jsx("div", {
                    className: `relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 ${L} bg-white/5 border`,
                    style: {
                        borderColor: D.gift,
                        transition: "border-color 300ms ease",
                        ...ir(k.backdropName) ? {
                            background: ir(k.backdropName)
                        } : {}
                    },
                    children: e.jsx("img", {
                        src: Dt(k.imageUrl),
                        alt: k.name,
                        loading: "lazy",
                        decoding: "async",
                        className: "absolute inset-0 w-full h-full object-contain p-1.5",
                        style: {
                            animation: "giftCycleFade 0.42s ease forwards"
                        },
                        onAnimationEnd: C => {
                            C.animationName === "giftCycleFade" && (C.currentTarget.style.animation = "none")
                        }
                        ,
                        onError: C => {
                            C.currentTarget.style.display = "none"
                        }
                    })
                }, k.slug) : null]
            })]
        })]
    })
}, (a, r) => {
    const o = a.player
      , c = r.player;
    return o.chatId === c.chatId && o.name === c.name && o.photoUrl === c.photoUrl && o.betAmount === c.betAmount && o.betType === c.betType && o.starsAmount === c.starsAmount && o.cashedOut === c.cashedOut && o.cashOutMultiplier === c.cashOutMultiplier && o.winAmount === c.winAmount && o.autoCashOut === c.autoCashOut && o.isWaiting === c.isWaiting && a.isSelf === r.isSelf && a.selfCashedOut === r.selfCashedOut && a.selfCashOutMult === r.selfCashOutMult && a.selfCashoutPending === r.selfCashoutPending && a.autoCashHit === r.autoCashHit && a.gameState === r.gameState && a.crashPoint === r.crashPoint && a.giftTiers === r.giftTiers && a.listAnimated === r.listAnimated && a.autoCashoutEnabled === r.autoCashoutEnabled && a.autoCashoutMultiplier === r.autoCashoutMultiplier && a.blurCls === r.blurCls && a.waitingLabel === r.waitingLabel && a.pendingLabel === r.pendingLabel
}
)
  , Lo = ["#0ea5e9", "#06b6d4", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899"];
let Kr = null
  , On = null
  , Fn = !1;
function Io() {
    Gs() && (typeof requestIdleCallback < "u" ? requestIdleCallback( () => {
        Bn().catch( () => {}
        )
    }
    , {
        timeout: 3e3
    }) : setTimeout( () => {
        Bn().catch( () => {}
        )
    }
    , 600))
}
function $o() {
    n.useEffect( () => {
        if (!Gs())
            return;
        let a = !1;
        const r = setTimeout(async () => {
            try {
                if (await Bn(),
                a || !Kr || Fn)
                    return;
                Fn = !0;
                const o = () => {
                    Fn = !1
                }
                  , c = setTimeout(o, 4e3)
                  , u = navigator
                  , x = (u.hardwareConcurrency || 8) <= 4 || (u.deviceMemory || 8) <= 4;
                Promise.resolve(Kr({
                    particleCount: x ? 8 : 12,
                    spread: 70,
                    origin: {
                        y: .6
                    },
                    startVelocity: 20,
                    gravity: 1.2,
                    ticks: x ? 50 : 80,
                    decay: .96,
                    colors: Lo,
                    disableForReducedMotion: !0,
                    zIndex: 2e3
                })).catch( () => {}
                ).finally( () => {
                    clearTimeout(c),
                    o()
                }
                )
            } catch {}
        }
        , 100);
        return () => {
            a = !0,
            clearTimeout(r)
        }
    }
    , [])
}
function Ds(a) {
    const r = a >= 10 ? 1 : 2
      , o = r === 1 ? 10 : 100;
    return `${(Math.floor(a * o + 1e-9) / o).toFixed(r)}x`
}
function Ws({title: a, isBalance: r, imageUrl: o, emoji: c, name: u, priceText: x, backdrop: y, actionLabel: g, randomLabel: l, onClose: N, testIdAmount: M, testIdClose: _, testIdAction: q, giftActions: j}) {
    $o();
    const [L,ge] = n.useState(!1);
    n.useEffect( () => {
        const Y = setTimeout( () => ge(!0), 900);
        return () => clearTimeout(Y)
    }
    , []);
    const ne = n.useCallback( () => {
        L && N()
    }
    , [L, N])
      , h = Pn( () => {
        L && j?.onBet()
    }
    )
      , I = Pn( () => {
        L && j?.onSell()
    }
    );
    return e.jsxs(e.Fragment, {
        children: [e.jsx("div", {
            className: "fixed inset-0 bg-black/60 z-[1000] rkt-fade-in",
            onClick: () => {
                L && !j?.busy && N()
            }
        }), e.jsxs("div", {
            className: "fixed bottom-0 left-0 right-0 mx-auto w-full max-w-md bg-[#1E1E1E] rounded-t-3xl shadow-2xl border-t border-white/10 overflow-hidden z-[1001] rkt-sheet-in",
            style: {
                paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 16px)",
                willChange: "transform"
            },
            onClick: Y => Y.stopPropagation(),
            children: [e.jsx("div", {
                className: "relative z-10 flex justify-center pt-3 pb-2",
                children: e.jsx("div", {
                    className: "w-12 h-1 bg-white/20 rounded-full"
                })
            }), e.jsx("div", {
                className: "relative z-10 px-6 pb-4",
                children: e.jsxs("div", {
                    className: "flex items-center justify-between",
                    children: [e.jsx("h2", {
                        className: "text-white text-xl font-bold",
                        children: a
                    }), e.jsx("button", {
                        onClick: ne,
                        disabled: j?.busy != null,
                        className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center flex-shrink-0 disabled:opacity-50",
                        "data-testid": _,
                        children: e.jsx("svg", {
                            width: "16",
                            height: "16",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "#fff",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            children: e.jsx("path", {
                                d: "M18 6L6 18M6 6l12 12"
                            })
                        })
                    })]
                })
            }), e.jsxs("div", {
                className: "relative z-10 px-6 pb-6",
                children: [e.jsx("div", {
                    className: "relative mb-6",
                    children: e.jsxs("div", {
                        className: "relative mx-auto w-32 h-32 overflow-hidden rounded-2xl",
                        children: [e.jsx("div", {
                            className: "absolute inset-0 bg-gradient-to-br from-sky-500 to-blue-500 opacity-20 rounded-2xl blur-2xl animate-pulse z-[5] pointer-events-none"
                        }), e.jsx("div", {
                            className: "absolute -inset-4 bg-gradient-to-br from-sky-500 to-blue-500 opacity-10 rounded-[2rem] blur-3xl animate-pulse delay-75 z-[5] pointer-events-none"
                        }), r ? e.jsx("div", {
                            className: "relative z-20 w-full h-full rounded-2xl shadow-2xl overflow-hidden bg-gradient-to-br from-[#363636] to-[#2C2C2C] flex items-center justify-center",
                            children: e.jsx(He, {
                                size: 64
                            })
                        }) : e.jsxs("div", {
                            className: "relative z-20 w-full h-full rounded-2xl shadow-2xl overflow-hidden flex items-center justify-center",
                            style: _n(y, {
                                background: Fa
                            }),
                            children: [o ? e.jsx("img", {
                                src: Dt(o),
                                alt: u,
                                className: "w-full h-full object-contain p-2"
                            }) : e.jsx("span", {
                                style: {
                                    fontSize: 64,
                                    lineHeight: 1
                                },
                                children: c || "🎁"
                            }), e.jsx("div", {
                                className: "absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 pointer-events-none",
                                style: {
                                    animation: "shine 2.5s ease-in-out infinite"
                                }
                            })]
                        })]
                    })
                }), e.jsxs("div", {
                    className: "text-center mb-6",
                    children: [e.jsx("h3", {
                        className: "text-white text-2xl font-bold mb-3 px-2",
                        children: u
                    }), !r && e.jsx("div", {
                        className: "mb-3",
                        children: y ? e.jsx(Gr, {
                            name: y,
                            variant: "crash"
                        }) : e.jsx("div", {
                            className: "inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-sky-500/20 to-blue-500/20 border border-sky-500/30 text-sm font-medium",
                            children: e.jsx("span", {
                                className: "text-sky-400",
                                children: l
                            })
                        })
                    }), e.jsxs("div", {
                        className: "inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-2xl border border-white/10",
                        children: [e.jsx("span", {
                            className: "text-white font-bold text-lg",
                            "data-testid": M,
                            children: x
                        }), e.jsx(He, {
                            size: 20
                        })]
                    })]
                }), j ? e.jsxs("div", {
                    className: "space-y-3",
                    children: [e.jsxs("button", {
                        ...h,
                        disabled: !L || !j.ready || j.busy !== null,
                        className: "w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white px-6 py-4 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-[0_0_30px_rgba(14,165,233,0.4)] disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group",
                        "data-testid": "button-rebet-gift",
                        children: [j.busy === "bet" ? e.jsxs(e.Fragment, {
                            children: [e.jsx("span", {
                                className: "w-6 h-6 rounded-full border-2 border-white/40 border-t-white animate-spin"
                            }), e.jsx("span", {
                                children: j.betBusyLabel
                            })]
                        }) : e.jsxs(e.Fragment, {
                            children: [e.jsx(_a, {
                                size: 24
                            }), e.jsx("span", {
                                children: j.betLabel
                            })]
                        }), j.busy === null && e.jsx("div", {
                            className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"
                        })]
                    }), e.jsxs("div", {
                        className: "grid grid-cols-2 gap-3",
                        children: [e.jsxs("button", {
                            ...I,
                            disabled: !L || !j.ready || j.busy !== null,
                            className: "bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white px-4 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group",
                            "data-testid": "button-sell-gift",
                            children: [j.busy === "sell" ? e.jsxs(e.Fragment, {
                                children: [e.jsx("span", {
                                    className: "w-[18px] h-[18px] rounded-full border-2 border-white/40 border-t-white animate-spin"
                                }), e.jsx("span", {
                                    children: j.sellBusyLabel
                                })]
                            }) : e.jsxs(e.Fragment, {
                                children: [e.jsx(mo, {
                                    size: 18
                                }), e.jsx("span", {
                                    children: j.sellLabel
                                })]
                            }), j.busy === null && e.jsx("div", {
                                className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-500"
                            })]
                        }), e.jsx("button", {
                            onClick: ne,
                            disabled: !L || j.busy !== null,
                            className: "bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed border border-white/10 hover:border-white/20",
                            "data-testid": q,
                            children: j.keepLabel
                        })]
                    })]
                }) : e.jsxs("button", {
                    onClick: ne,
                    disabled: !L,
                    className: "w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white px-6 py-4 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-[0_0_30px_rgba(14,165,233,0.4)] relative overflow-hidden group",
                    "data-testid": q,
                    children: [e.jsx("span", {
                        children: g
                    }), e.jsx("div", {
                        className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"
                    })]
                })]
            })]
        })]
    })
}
const Bo = n.memo(function({wonCash: r, wonRocketGift: o, language: c, onClearCash: u, onClearGift: x, onSellGift: y, onBetGift: g, giftBusy: l}) {
    const N = c === "ar" ? "متابعة" : c === "ru" ? "Продолжить" : "Continue"
      , M = c === "ar" ? "جائزة الصاروخ!" : c === "ru" ? "Награда ракеты!" : "Rocket Reward!"
      , _ = c === "ar" ? "عشوائي" : c === "ru" ? "Случайный" : "Random"
      , q = j => Le(j);
    return e.jsxs(e.Fragment, {
        children: [r && e.jsx(Ws, {
            title: M,
            isBalance: !0,
            name: c === "ar" ? "جائزة الرصيد" : c === "ru" ? "Награда на баланс" : "Balance Reward",
            priceText: q(parseFloat(r.amountTON)),
            actionLabel: N,
            randomLabel: _,
            onClose: u,
            testIdAmount: "text-cash-amount",
            testIdClose: "button-close-cash-dialog",
            testIdAction: "button-claim-cash"
        }, "reward-cash"), o && e.jsx(Ws, {
            title: M,
            isBalance: !1,
            imageUrl: o.giftImageUrl,
            emoji: o.giftEmoji,
            name: o.giftName,
            priceText: q(parseFloat(o.giftPriceTon || "0")),
            backdrop: o.giftBackdrop,
            actionLabel: N,
            randomLabel: _,
            onClose: x,
            testIdClose: "button-close-gift-dialog",
            testIdAction: "button-claim-gift",
            giftActions: {
                ready: !!o.userGiftId,
                busy: l,
                onBet: g,
                onSell: y,
                betLabel: c === "ar" ? "راهن بالصاروخ" : c === "ru" ? "Ставка в ракете" : "Place bet in rocket",
                betBusyLabel: c === "ar" ? "جاري الرهان…" : c === "ru" ? "Ставка…" : "Placing bet…",
                sellLabel: c === "ar" ? "بيع" : c === "ru" ? "Продать" : "Sell",
                sellBusyLabel: c === "ar" ? "جاري البيع…" : c === "ru" ? "Продажа…" : "Selling…",
                keepLabel: c === "ar" ? "احتفظ" : c === "ru" ? "Оставить" : "Keep"
            }
        }, "reward-gift")]
    })
});
function zo({language: a}) {
    const [r,o] = n.useState(!1);
    n.useEffect( () => {
        const y = setTimeout( () => o(!0), 8e3);
        return () => clearTimeout(y)
    }
    , []);
    const c = a === "ar" ? "تعذّر تحميل اللعبة" : a === "ru" ? "Не удалось загрузить игру" : "Couldn't load the game"
      , u = a === "ar" ? "تأكد من الاتصال وحاول مرة ثانية. إذا تكرر، سكّر تليجرام بالكامل وافتحه من جديد." : a === "ru" ? "Проверьте соединение и попробуйте снова. Если повторится — полностью закройте Telegram и откройте заново." : "Check your connection and try again. If it keeps happening, fully close Telegram and reopen."
      , x = a === "ar" ? "إعادة التحميل" : a === "ru" ? "Перезагрузить" : "Reload";
    return e.jsx("div", {
        className: "fixed inset-0 z-[99999] flex flex-col items-center justify-center",
        style: {
            background: "linear-gradient(to bottom, #1a1a1a, #121212)"
        },
        "data-testid": "rocket-splash",
        children: r ? e.jsxs("div", {
            className: "max-w-[300px] px-6 text-center text-white",
            style: {
                fontFamily: "-apple-system, system-ui, sans-serif"
            },
            children: [e.jsx("div", {
                className: "text-[44px] mb-4",
                children: "🚀"
            }), e.jsx("div", {
                className: "text-base font-semibold mb-2",
                children: c
            }), e.jsx("div", {
                className: "text-[13px] text-[#9a9a9a] mb-5",
                children: u
            }), e.jsx("button", {
                onClick: () => window.location.reload(),
                className: "bg-[#8774E1] text-white border-0 px-6 py-3 rounded-xl text-sm font-semibold",
                children: x
            })]
        }) : e.jsxs(e.Fragment, {
            children: [e.jsxs("svg", {
                className: "rkt-splash-icon",
                width: "80",
                height: "80",
                viewBox: "0 0 24 24",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                children: [e.jsx("path", {
                    d: "M12 2C12 2 8 6 8 12C8 14.5 9 16.5 10 18L8 22H16L14 18C15 16.5 16 14.5 16 12C16 6 12 2 12 2Z",
                    fill: "url(#rkt-splash-grad)",
                    stroke: "#8774E1",
                    strokeWidth: "1"
                }), e.jsx("circle", {
                    cx: "12",
                    cy: "10",
                    r: "2",
                    fill: "#1a1a1a"
                }), e.jsx("path", {
                    d: "M8 12C6 12 4 14 4 14L6 16C6 16 7 14 8 14",
                    fill: "#8774E1",
                    opacity: "0.8"
                }), e.jsx("path", {
                    d: "M16 12C18 12 20 14 20 14L18 16C18 16 17 14 16 14",
                    fill: "#8774E1",
                    opacity: "0.8"
                }), e.jsx("path", {
                    d: "M10 22L9 24H15L14 22",
                    fill: "#FF6B35"
                }), e.jsx("path", {
                    d: "M11 22L10.5 25H13.5L13 22",
                    fill: "#FFD700"
                }), e.jsx("defs", {
                    children: e.jsxs("linearGradient", {
                        id: "rkt-splash-grad",
                        x1: "12",
                        y1: "2",
                        x2: "12",
                        y2: "22",
                        gradientUnits: "userSpaceOnUse",
                        children: [e.jsx("stop", {
                            offset: "0%",
                            stopColor: "#a594f9"
                        }), e.jsx("stop", {
                            offset: "100%",
                            stopColor: "#8774E1"
                        })]
                    })
                })]
            }), e.jsx("div", {
                className: "rkt-splash-spinner"
            })]
        })
    })
}

function Do({client,host,setBalance,rikiImage,locale,giftBot}) {
    const a = true, r = ["ar","ru"].includes(locale) ? locale : "en", o = r === "ar" ? "rtl" : "ltr"
    const c = n.useRef(r), l = String(client.id), N = client.playerDetails().name || "You"
    const x = path => { location.hash = "#" + path }
    const openGiftBot = () => {
        const url = "https://t.me/" + giftBot
        const app = window.Telegram?.WebApp
        if (app?.initData && app.openTelegramLink) app.openTelegramLink(url)
        else window.open(url, "_blank", "noopener,noreferrer")
    }
    const rocket = useRocket(client,setBalance,rikiImage,wo)
    const {balance,gifts:G,notify:y,refresh:U} = rocket
    const {gameState: h, connected: I, onlineCount: Y, placeBet: w, cashOut: z, cancelBet: P, clearPendingBet: fe, restorePendingBet: se, cancelConfirmedRef: ye, optimisticCashOut: ie, revertOptimisticCashOut: Ue, betResponse: Ie, clearBetResponse: pt, pendingBet: k, wonCash: D, clearWonCash: he, wonRocketGift: $, clearWonRocketGift: X, attachWonGiftId: C, serverNotice: it, clearServerNotice: le, currentMultiplierRef: ae, currentMultiplierTimeRef: $e, lastCrashPointRef: ve, liveCrashAtRef: Ot, liveCrashEvent: Be, clearLiveCrashEvent: xt, clearBlackGiftMilestones: bt, serverClockOffset: ze, confirmedCashedOutRef: cr} = rocket
    const [Ft,fr] = n.useState(!1)
      , gt = n.useRef(0);
    n.useEffect( () => {
        if (!a) {
            fr(!1),
            gt.current = 0;
            return
        }
        gt.current || (gt.current = Date.now())
    }
    , [a]),
    n.useEffect( () => {
        if (!a || !I || Ft)
            return;
        const t = Math.max(0, 700 - (Date.now() - (gt.current || Date.now())))
          , s = setTimeout( () => {
            fr(!0)
        }
        , t);
        return () => clearTimeout(s)
    }
    , [a, I, Ft]);
    const [Gt,qt] = n.useState(!1)
      , [Ht,yt] = n.useState(!1)
      , [we,vt] = n.useState( () => {
        const t = sessionStorage.getItem("rocket_bet_amount");
        if (!t)
            return "";
        const s = parseFloat(t);
        return isNaN(s) || s < St ? "" : t
    }
    )
      , [lt,m] = n.useState(null)
      , [f,E] = n.useState( () => (sessionStorage.removeItem("rocket_bet_open"),
    !1))
      , v = n.useCallback(t => {
        E(t)
    }
    , [])
      , [A,K] = n.useState("gift")
      , F = n.useCallback(t => {
        K(t)
    }
    , [])
      , [W,Q] = n.useState(null)
      , [S,me] = n.useState( () => sessionStorage.getItem("rocket_auto_cashout_enabled") === "1")
      , [H,Ye] = n.useState( () => sessionStorage.getItem("rocket_auto_cashout") || "1.50")
      , hr = n.useRef(!1)
      , Ur = n.useRef( () => {}
    )
      , [mr,wt] = n.useState(!1)
      , [_t,te] = n.useState(!1)
      , pe = n.useRef(null)
      , Ve = n.useRef("countdown")
      , Kt = n.useRef(null)
      , J = n.useRef(!1)
      , Z = n.useRef(!1)
      , Xe = n.useRef(!1)
      , Ut = n.useRef(!1)
      , Pt = n.useRef(!1)
      , Xs = n.useRef(0)
      , je = n.useRef(!1)
      , [Yr,Se] = n.useState(!1)
      , ct = n.useRef(0)
      , ke = n.useRef(null)
      , Ee = n.useRef(0)
      , oe = n.useRef(!1);
    n.useEffect( () => {
        if (l && h.phase === "flying") {
            const t = h.activePlayers.find(s => s.chatId === l);
            t?.cashedOut && t?.cashOutMultiplier && (je.current = !0,
            Ee.current = t.cashOutMultiplier)
        }
    }
    , []);
    const Wn = n.useRef(!0);
    n.useEffect( () => {
        Wn.current = a
    }
    , [a]);
    const Vr = n.useRef(null)
      , Xr = n.useRef(null)
      , jt = n.useRef(null)
      , ut = n.useRef(null)
      , Gn = n.useRef(null)
      , qn = n.useRef([])
      , Qs = n.useRef(0)
      , Qr = n.useRef(0)
      , Js = n.useRef({
        v: -1,
        mult: [],
        win: [],
        gift: []
    });
    n.useLayoutEffect( () => {
        Qr.current++
    }
    );
    const [De] = n.useState(Oo)
      , [Lt,Zs] = n.useState(0)
      , pr = n.useRef(!1)
      , xr = n.useRef(!1)
      , [ea,Hn] = n.useState({})
      , Kn = n.useRef("")
      , [Un,ta] = n.useState(null)
      , Yn = n.useRef(null)
      , [Qe,ra] = n.useState(sr.current)
      , [na,br] = n.useState(!1)
      , sa = n.useCallback(t => {
        sr.current = t,
        ro.current = t,
        t || (at.current = !1);
        try {
            t ? sessionStorage.setItem(Ts, "1") : sessionStorage.removeItem(Ts),
            t ? localStorage.setItem(Rs, "1") : localStorage.removeItem(Rs),
            t || localStorage.removeItem(no)
        } catch {}
        ra(t)
    }
    , [])
      , gr = To
      , aa = ""
      , Vn = n.useCallback( () => {
        at.current || sr.current || (at.current = !0,
        so())
    }
    , [])
      , [We,oa] = n.useState([]);
    n.useLayoutEffect(() => {
        host.classList.toggle("rk-open",!!(f || D || $))
    }, [host, f, D, $])
    n.useEffect(() => {
        let active = true
        client.giftTiers().then(tiers => { if (active) oa(tiers) }).catch(() => {})
        return () => { active = false }
    }, [client])
    n.useEffect( () => {
        qn.current = [...We].sort( (t, s) => s.priceTon - t.priceTon)
    }
    , [We]);

    const dt = {availableTON:String(balance)},ia = dt.availableTON, It = ia
      , Qn = n.useRef(!1);
    n.useEffect( () => {
        const t = dt?.availableTON;
        Qn.current || t === void 0 || (Qn.current = !0,
        vt(s => String(s) === "" ? String(Ss(t)) : s))
    }
    , [dt?.availableTON]);
    const Jn = ia
      , Yt = G;
    n.useEffect( () => {
        D && l && (oe.current = !0,
        Z.current = !0,
        J.current = !1,
        te(!1))
    }
    , [D, l]),
    n.useEffect( () => {
        $ && l && (oe.current = !0,
        Z.current = !0,
        J.current = !1,
        te(!1))
    }
    , [$, l]),
    n.useEffect( () => {
        it && (y({
            title: it,
            variant: "destructive"
        }),
        le())
    }
    , [it, y, le]);
    const Zn = n.useRef("")
      , es = n.useRef("");
    n.useEffect( () => {
        if (!D)
            return;
        const t = `${D.amountTON}|${D.amountStars ?? 0}|${D.wonAtMultiplier}`;
        if (Zn.current !== t) {
            Zn.current = t;
            try {
                window.Telegram?.WebApp?.HapticFeedback?.notificationOccurred("success")
            } catch {}
            try {
                navigator.vibrate?.([150, 80, 150, 80, 250])
            } catch {}
        }
    }
    , [D]),
    n.useEffect( () => {
        if (!$)
            return;
        const t = `${$.awardId || ""}|${$.giftName}|${$.winAmountTon}`;
        if (es.current !== t) {
            es.current = t;
            try {
                window.Telegram?.WebApp?.HapticFeedback?.notificationOccurred("success")
            } catch {}
            try {
                navigator.vibrate?.([100, 50, 100, 50, 200, 100, 300])
            } catch {}
        }
    }
    , [$]);
    const yr = n.useRef(1)
      , en = n.useRef(!1)
      , ft = n.useRef(1)
      , [ts,tn] = n.useState(1)
      , Ne = n.useRef(null)
      , la = n.useRef(Date.now());
    n.useRef(0);
    const rs = n.useRef(ze);
    rs.current = ze;
    const T = h.phase
      , rn = h.countdown
      , Vt = n.useRef(null)
      , [ca,nn] = n.useState(null);
    n.useEffect( () => {
        if (h.phase !== "countdown") {
            Vt.current = null,
            nn(null);
            return
        }
        const t = h.liftoffAtMs;
        if (typeof t == "number" && Number.isFinite(t) && t > 0) {
            const d = Vt.current;
            (d === null || Math.abs(t - d) > 50) && (Vt.current = t,
            nn(t));
            return
        }
        const s = Date.now() + ze + rn * 1e3
          , i = Vt.current;
        (i === null || s < i - 250 || s > i + 2e3) && (Vt.current = s,
        nn(s))
    }
    , [h.phase, h.liftoffAtMs, rn, ze]);
    const kt = h.crashPoint
      , ns = h.crashHistory
      , ua = n.useRef({
        vals: [],
        keys: [],
        seq: 0
    })
      , ss = n.useRef(null)
      , as = n.useRef(new Map)
      , da = n.useMemo( () => {
        const t = ua.current
          , s = (ns || []).slice(0, 20)
          , i = s.length === t.keys.length && s.every( (p, R) => p === t.vals[R]);
        let d = i ? 0 : -1;
        if (!i)
            for (let p = 1; p <= s.length; p++) {
                let R = !0;
                for (let B = 0; B + p < s.length && B < t.vals.length; B++)
                    if (s[B + p] !== t.vals[B]) {
                        R = !1;
                        break
                    }
                if (R) {
                    d = p;
                    break
                }
            }
        const b = d >= 0 ? [...Array.from({
            length: d
        }, () => ++t.seq), ...t.keys].slice(0, s.length) : s.map( () => ++t.seq);
        for (; b.length < s.length; )
            b.push(++t.seq);
        return t.vals = s,
        t.keys = b,
        s.map( (p, R) => ({
            k: b[R],
            mult: p
        }))
    }
    , [ns]);
    n.useLayoutEffect( () => {
        const t = ss.current;
        if (!t)
            return;
        const s = as.current
          , i = new Map
          , d = Array.from(t.children);
        for (const b of d) {
            const p = b.dataset.k;
            if (!p)
                continue;
            const R = b.offsetLeft;
            i.set(p, R);
            const B = s.get(p);
            B !== void 0 && B !== R && !ar() && typeof b.animate == "function" && b.animate([{
                transform: `translateX(${B - R}px)`
            }, {
                transform: "translateX(0)"
            }], {
                duration: 300,
                easing: "cubic-bezier(0,0,0.2,1)"
            })
        }
        as.current = i
    }
    );
    const sn = h.multiplier;
    n.useEffect( () => {
        T === "flying" && sn >= 1 && !en.current && (yr.current = sn,
        la.current = Date.now())
    }
    , [sn, T]),
    n.useEffect( () => {
        Ie && (Xe.current = !1,
        Ie.success && l ? (Ut.current && (Ut.current = !1,
        X())) : !Ie.success && Ut.current && (Ut.current = !1),
        pt())
    }
    , [Ie, pt, l, X]),
    n.useEffect( () => {
        Ve.current = T,
        Kt.current = k,
        T === "crashed" && setTimeout( () => {
            oe.current || (Z.current = !0,
            J.current = !1,
            te(!1))
        }
        , 600),
        T === "countdown" && (m(null),
        pe.current = null,
        je.current = !1,
        Ee.current = 0,
        ct.current += 1,
        ke.current && (clearTimeout(ke.current),
        ke.current = null),
        Se(!1),
        hr.current = !1,
        oe.current = !1,
        Z.current = !1,
        J.current = !1,
        Pt.current = !1,
        te(!1),
        Xe.current = !1)
    }
    , [T, k]);
    const vr = n.useRef(0);
    n.useEffect( () => {
        const t = h.startTime || 0;
        if (!t || t === vr.current)
            return;
        const s = vr.current === 0;
        if (vr.current = t,
        !s && (je.current = !1,
        Ee.current = 0,
        oe.current = !1,
        hr.current = !1,
        ct.current += 1,
        ke.current && (clearTimeout(ke.current),
        ke.current = null),
        Se(!1),
        Z.current = !1,
        J.current = !1,
        Pt.current = !1,
        Xe.current = !1,
        te(!1),
        l)) {
            const i = h.activePlayers.find(d => d.chatId === l);
            i?.cashedOut && i.cashOutMultiplier && (je.current = !0,
            Ee.current = i.cashOutMultiplier,
            oe.current = !0)
        }
    }
    , [h.startTime, h.activePlayers, l]),
    n.useEffect( () => () => {
        ke.current && clearTimeout(ke.current)
    }
    , []),
    n.useEffect( () => {
        if (!Yr || !cr.current.has(l))
            return;
        oe.current = !0,
        je.current = !0;
        const t = h.activePlayers.find(s => s.chatId === l);
        t?.cashedOut && t.cashOutMultiplier && (Ee.current = t.cashOutMultiplier),
        Se(!1)
    }
    , [Yr, h.activePlayers, l]),
    n.useEffect( () => {
        const t = h.activePlayers.find(s => s.chatId === l);
        if (t && !t.isPending && !t.cashedOut && h.phase === "flying") {
            const s = t.betAmount / 1e9;
            m(s),
            pe.current = s,
            fe()
        } else
            t && !t.isPending && !t.cashedOut && (h.phase === "countdown" || h.phase === "flying") ? fe() : t && t.cashedOut ? m(null) : h.phase === "crashed" && t && !t.cashedOut && (m(null),
            pe.current = null)
    }
    , [h.activePlayers, h.phase, l, fe]);
    const os = Math.floor(ts * 20) / 20
      , an = h.activePlayers.some(t => t.chatId === l && !t.isPending)
      , fa = h.activePlayers.some(t => t.chatId === l && t.cashedOut)
      , wr = n.useMemo( () => {
        if (!We.length || T !== "flying" || !an)
            return null;
        const t = lt ?? pe.current;
        if (!t || t <= 0)
            return null;
        let s = null;
        for (const i of We)
            i.priceTon / t <= os && i.priceTon + 1e-9 >= t && (!s || i.priceTon > s.priceTon) && (s = i);
        return s
    }
    , [We, T, an, lt, os])
      , is = n.useRef([]);
    {
        const t = []
          , s = h.activePlayers.find(i => i.chatId === l && !i.isPending);
        if (s) {
            !s.cashedOut && s.autoCashOut && s.autoCashOut > 1 && t.push(Math.ceil(s.autoCashOut * 20) / 20);
            const i = lt ?? pe.current;
            if (i && i > 0)
                for (const d of We) {
                    if (d.priceTon + 1e-9 < i)
                        continue;
                    const b = Math.ceil(d.priceTon / i * 20) / 20;
                    b > 1 && t.push(b)
                }
        }
        t.sort( (i, d) => i - d),
        is.current = t
    }
    const jr = n.useMemo( () => Mo(h.activePlayers, l, T), [h.activePlayers, l, T])
      , {visiblePlayers: ls, hiddenPlayersCount: cs} = n.useMemo( () => {
        const t = jr.filter(i => !(k && i.chatId === k.chatId))
          , s = t;
        return {
            visiblePlayers: s,
            hiddenPlayersCount: fo(h.playersTotal, t.length, s.length)
        }
    }
    , [jr, k, h.playersTotal])
      , on = !ao
      , us = 160
      , ds = 200
      , ha = 24
      , ln = n.useRef(0)
      , ma = n.useCallback( () => {
        ln.current = performance.now()
    }
    , [])
      , cn = n.useRef(new Map);
    n.useLayoutEffect( () => {
        const t = Xr.current;
        if (!t) {
            cn.current = new Map;
            return
        }
        const s = t.querySelectorAll("[data-rkt-card]")
          , i = cn.current
          , d = new Map;
        for (let ee = 0; ee < s.length; ee++) {
            const re = s[ee].dataset.rktCard;
            re && d.set(re, s[ee].offsetTop)
        }
        const b = performance.now() - ln.current < us
          , p = t.scrollTop - ds
          , R = t.scrollTop + t.clientHeight + ds;
        let B = 0;
        if (on && !b && typeof Element.prototype.animate == "function")
            for (let ee = 0; ee < s.length && !(B >= ha); ee++) {
                const re = s[ee]
                  , Je = re.dataset.rktCard;
                if (!Je || re.classList.contains("rkt-card-in") || re.classList.contains("rkt-card-in-self"))
                    continue;
                const Ae = i.get(Je)
                  , Oe = d.get(Je);
                if (Ae == null || Oe == null || Oe < p || Oe > R)
                    continue;
                const Ze = Ae - Oe;
                if (Math.abs(Ze) < 1 || Math.abs(Ze) > 4e3)
                    continue;
                B++;
                const $t = re._rktFlip;
                $t && $t.cancel();
                const et = re.animate([{
                    transform: `translateY(${Ze}px)`
                }, {
                    transform: "translateY(0)"
                }], {
                    duration: 300,
                    easing: "cubic-bezier(0.33, 1, 0.68, 1)"
                });
                re._rktFlip = et,
                et.onfinish = () => {
                    const O = re;
                    O._rktFlip === et && (O._rktFlip = void 0)
                }
            }
        cn.current = d
    }
    , [ls, on]);
    const fs = n.useRef(0);
    fs.current = jr.length,
    h.botsCount,
    Math.max(15, h.viewersCount || 15),
    n.useEffect( () => {
        T === "flying" ? Gt || (yt(!1),
        qt(!0)) : T === "crashed" ? Ht || (yt(!0),
        setTimeout( () => {
            yt(!1),
            qt(!1)
        }
        , 350)) : T === "countdown" && (Ht || qt(!1))
    }
    , [T, Gt, Ht]);
    const un = n.useRef(new Set)
      , hs = n.useRef([]);
    n.useEffect( () => {
        const t = De.length;
        if (t === 0)
            return;
        const s = [De[(Lt - 1 + t) % t], De[Lt % t], De[(Lt + 1) % t]];
        hs.current = s,
        Hn(i => {
            if (Object.keys(i).every(p => s.includes(p)))
                return i;
            const b = {};
            return s.forEach(p => {
                i[p] && (b[p] = i[p])
            }
            ),
            b
        }
        ),
        s.slice(1).forEach(i => {
            !i || un.current.has(i) || (un.current.add(i),
            fetch(i).then(d => d.json()).then(d => {
                d?.v && hs.current.includes(i) && Hn(b => b[i] ? b : {
                    ...b,
                    [i]: d
                })
            }
            ).catch( () => {}
            ).finally( () => {
                un.current.delete(i)
            }
            ))
        }
        )
    }
    , [De, Lt]),
    n.useEffect( () => {
        fetch("./assets/rockets/explosion.json").then(t => t.json()).then(t => {
            Yn.current = t,
            ta(t)
        }
        ).catch( () => {
            Yn.current = null
        }
        )
    }
    , []);
    const ms = 1200
      , [dn,Xt] = n.useState(!1)
      , xe = n.useRef(null);
    n.useEffect( () => () => {
        xe.current && (clearTimeout(xe.current),
        xe.current = null)
    }
    , []);
    const [fn,Qt] = n.useState(!1)
      , [kr,hn] = n.useState(0);
    n.useEffect( () => {
        Be && (hn(Be.crashPoint),
        xt())
    }
    , [Be]),
    n.useEffect( () => {
        T === "countdown" && Kn.current !== "countdown" && (Zs(t => t + 1),
        xe.current && (clearTimeout(xe.current),
        xe.current = null),
        Xt(!1),
        Qt(!1),
        hn(0),
        bt(),
        Io()),
        Kn.current = T
    }
    , [T]),
    n.useLayoutEffect( () => {
        if (Ve.current = T,
        T === "flying") {
            xe.current && (clearTimeout(xe.current),
            xe.current = null),
            Xt(!1),
            Qt(!1);
            let t, s = 0, i = 0, d = null, b = null, p = null, R = Br();
            const B = 450
              , ee = 250
              , re = 650
              , Je = 8
              , Ae = [];
            let Oe = null
              , Ze = ee;
            const $t = 1400;
            let et = Br()
              , O = 0
              , Bt = -1
              , Er = 0
              , Ar = !1
              , Or = 0
              , zt = 0
              , Nt = 0
              , Zt = 0;
            const wa = .25
              , Fr = Br()
              , ja = Date.now()
              , pn = typeof ae.current == "number" && Number.isFinite(ae.current) && ae.current > 1.0001 ? ae.current : 1
              , xn = h.startTime
              , bn = xn != null && xn > 0 ? xn - rs.current : null
              , _r = ho()
              , bs = _r ? _r.wallMs : ja
              , ka = _r ? _r.monoMs : Fr
              , Na = bn != null && bn < bs - 200 ? ka - (bs - bn) : pn > 1.0001 ? Fr - Ls(pn) * 1e3 : Fr
              , Ma = 300
              , Ca = 2e3;
            let Pr = null
              , Lr = null;
            const gn = () => {
                if (Ve.current !== "flying")
                    return;
                if (!Wn.current) {
                    zt = 0,
                    Nt = 0,
                    Zt = 0,
                    t = requestAnimationFrame(gn);
                    return
                }
                const ce = Br()
                  , er = ce - R
                  , gs = Math.max(0, Math.min(er, 100));
                if (R = ce,
                !sr.current && !at.current)
                    if (er > 250)
                        Or = 0,
                        zt = 0,
                        Nt = 0,
                        Zt = 0;
                    else {
                        const Ce = gs > 40;
                        Ce ? Or += 1 : Or = 0,
                        Or >= 8 && Vn(),
                        zt === 0 && (zt = ce),
                        Nt += 1,
                        Ce && (Zt += 1);
                        const qe = ce - zt;
                        if (qe >= 3e3) {
                            const ue = qe / Math.max(1, Nt);
                            Nt >= 60 && (ue > 20 || Zt > Nt * .15) && Vn(),
                            zt = ce,
                            Nt = 0,
                            Zt = 0
                        }
                    }
                const Mt = ae.current
                  , Ge = $e.current;
                if (Ge != null && Ge !== p && typeof Mt == "number" && Number.isFinite(Mt) && Mt >= 1) {
                    if (p = Ge,
                    et = Ge,
                    Lr = Mt,
                    Oe !== null) {
                        const ue = Math.max(0, Math.min(Ge - Oe, 1200));
                        Ae.push(ue),
                        Ae.length > Je && Ae.shift();
                        let V = 0;
                        for (let Fe = 0; Fe < Ae.length; Fe++)
                            Ae[Fe] > V && (V = Ae[Fe]);
                        Ze = Math.min(re, Math.max(ee, V + 60))
                    }
                    Oe = Ge,
                    Ar && (Ar = !1,
                    jt.current && (jt.current.style.display = "none"));
                    const Ce = Mt > 1.0001 ? Ge - Ls(Mt) * 1e3 : Ge;
                    Pr === null && Mt <= 1.0001 && (Pr = Ge);
                    const qe = Ge - Fr <= Ma ? Math.max(Ce, Na, Pr !== null ? Pr : -1 / 0) : Ce;
                    b = b === null ? qe : Math.min(b, qe),
                    d === null && (d = b)
                }
                {
                    const Ce = ce - et > $t;
                    Ce !== Ar && (Ar = Ce,
                    jt.current && (jt.current.style.display = Ce ? "" : "none"))
                }
                d !== null && b !== null && d > b && (d = d - b > Ca ? b : Math.max(b, d - wa * gs));
                const Ta = Math.min(ce - Ze, et + B);
                let yn = client.online ? rocket.liveValue(xn,rs.current,Mt,Ge,ce) : d === null ? 1 : wo((Ta - d) / 1e3);
                !client.online && Lr !== null && yn > Lr && (yn = Lr);
                const Me = Math.max(1, yn, s);
                if (Math.abs(Me - s) >= 1e-4) {
                    s = Me,
                    yr.current = Math.floor(Me * 100) / 100,
                    en.current = !0,
                    ft.current = Me;
                    const Ce = !ar() || ce - Er >= (sr.current ? 100 : 50);
                    if (Ce && (Er = ce),
                    Ce && Ne.current) {
                        const V = `${(Math.floor(Me * 100) / 100).toFixed(2)}x`;
                        Ne.current.textContent !== V && (Ne.current.textContent = V)
                    }
                    if (ce - O >= oo()) {
                        O = ce;
                        const [ue,V,Fe] = zs(Me)
                          , ys = ue << 16 | V << 8 | Fe
                          , vn = ys !== Bt;
                        if (vn && (Bt = ys),
                        vn && Vr.current) {
                            const Ct = Vr.current;
                            Ct.style.background = `rgba(${ue},${V},${Fe},0.25)`,
                            Ct.style.borderColor = `rgba(${ue},${V},${Fe},0.85)`,
                            Ct.style.setProperty("--glow-color", `rgba(${ue},${V},${Fe},0.6)`),
                            Ct.style.setProperty("--glow-soft", `rgba(${ue},${V},${Fe},0.35)`)
                        }
                        vn && Ne.current && (Ne.current.style.color = "#ffffff",
                        !ar() && !Et && (Ne.current.style.textShadow = `0 0 8px rgba(${ue},${V},${Fe},0.6)`));
                        const Ir = Xr.current;
                        if (Ir) {
                            const Ct = Math.floor(Me * 100) / 100
                              , vs = 1 / io(fs.current)
                              , ws = Math.floor(Me * vs) / vs
                              , Ra = `×${Ct.toFixed(2)}`
                              , Sa = `×${ws.toFixed(2)}`
                              , ht = Js.current;
                            ht.v !== Qr.current && (ht.v = Qr.current,
                            ht.mult = Array.from(Ir.querySelectorAll("[data-rkt-mult]")),
                            ht.win = Array.from(Ir.querySelectorAll("[data-rkt-win]")),
                            ht.gift = Array.from(Ir.querySelectorAll("[data-rkt-gift]")));
                            const wn = performance.now() - ln.current < us
                              , js = ht.mult;
                            for (let tt = 0; tt < js.length; tt++) {
                                const de = js[tt]
                                  , mt = de.dataset.rktMult === "me";
                                if (wn && !mt)
                                    continue;
                                const rt = mt ? Ra : Sa;
                                de.dataset.v !== rt && (de.dataset.v = rt,
                                de.textContent = rt)
                            }
                            const ks = ht.win;
                            for (let tt = 0; tt < ks.length; tt++) {
                                const de = ks[tt];
                                if (wn && de.dataset.rktWin !== "me")
                                    continue;
                                const mt = parseFloat(de.dataset.bet || "0");
                                if (!(mt > 0))
                                    continue;
                                const rt = $n(mt * (de.dataset.rktWin === "me" ? Ct : ws));
                                de.dataset.v !== rt && (de.dataset.v = rt,
                                de.textContent = rt)
                            }
                            const Ns = qn.current;
                            if (Ns.length > 0 && !wn) {
                                const tt = Math.floor(Me * 20) / 20
                                  , de = ht.gift;
                                let mt = 0;
                                const rt = 10;
                                for (let jn = 0; jn < de.length; jn++) {
                                    const _e = de[jn]
                                      , kn = parseFloat(_e.dataset.bet || "0");
                                    if (!(kn > 0))
                                        continue;
                                    const Ea = parseFloat((kn * tt).toFixed(2));
                                    let Tt = null;
                                    for (const Rt of Ns)
                                        if (Rt.priceTon <= Ea + 1e-9 && Rt.priceTon + 1e-9 >= kn) {
                                            Tt = Rt;
                                            break
                                        }
                                    const Ms = Tt ? Tt.slug : "";
                                    if (_e.dataset.slug === Ms)
                                        continue;
                                    _e.dataset.slug = Ms;
                                    const tr = _e.parentElement;
                                    if (!Tt || !Tt.imageUrl) {
                                        tr ? tr.style.display = "none" : _e.style.display = "none";
                                        continue
                                    }
                                    _e.src = Dt(Tt.imageUrl) || "",
                                    _e.style.display = "",
                                    tr && (tr.style.display = "",
                                    tr.style.background = ir(Tt.backdropName) ?? ""),
                                    _e.style.animation = "none";
                                    const rr = _e;
                                    if (rr._rktGiftFade && rr._rktGiftFade.cancel(),
                                    typeof _e.animate == "function" && mt < rt) {
                                        mt++;
                                        const Rt = _e.animate([{
                                            opacity: 0,
                                            transform: "scale(0.6)"
                                        }, {
                                            opacity: 1,
                                            transform: "scale(1.12)",
                                            offset: .4
                                        }, {
                                            opacity: 1,
                                            transform: "scale(1)"
                                        }], {
                                            duration: 420,
                                            easing: "ease"
                                        });
                                        rr._rktGiftFade = Rt,
                                        Rt.onfinish = () => {
                                            rr._rktGiftFade === Rt && (rr._rktGiftFade = void 0)
                                        }
                                    }
                                }
                            }
                        }
                    }
                    const qe = is.current;
                    if (qe.length) {
                        let ue = !1;
                        for (let V = 0; V < qe.length; V++)
                            if (qe[V] > i) {
                                qe[V] <= Me && (ue = !0);
                                break
                            }
                        ue && tn(Math.floor(Me * 20) / 20)
                    }
                    i = Me
                }
                t = requestAnimationFrame(gn)
            }
            ;
            {
                const ce = Math.max(1, pn);
                ft.current = ce;
                const er = `${(Math.floor(ce * 100) / 100).toFixed(2)}x`;
                Ne.current && Ne.current.textContent !== er && (Ne.current.textContent = er)
            }
            return t = requestAnimationFrame(gn),
            () => {
                t && cancelAnimationFrame(t),
                en.current = !1,
                jt.current && (jt.current.style.display = "none")
            }
        } else if (T === "crashed") {
            const t = kt >= 1 ? kt : ve.current >= 1 ? ve.current : 1;
            ft.current = t,
            tn(t),
            Ne.current && (Ne.current.textContent = Ds(t)),
            xe.current && clearTimeout(xe.current),
            hn(t);
            const s = Ot.current
              , i = s == null ? Number.POSITIVE_INFINITY : Math.max(0, Date.now() - s);
            i >= ms ? (Xt(!1),
            Qt(!0)) : (Xt(!0),
            Qt(!1),
            xe.current = setTimeout( () => {
                Xt(!1),
                Qt(!0),
                xe.current = null
            }
            , ms - i))
        } else
            T === "countdown" && (yr.current = 1,
            ft.current = 1,
            tn(1))
    }
    , [T, kt, h.startTime]),
    n.useEffect( () => {
        if (T === "crashed") {
            Qs.current = Date.now(),
            Xs.current = Date.now();
            const t = window.Telegram?.WebApp;
            if (t?.HapticFeedback && (t.HapticFeedback.notificationOccurred("error"),
            setTimeout( () => t.HapticFeedback?.impactOccurred("heavy"), 150),
            setTimeout( () => t.HapticFeedback?.impactOccurred("heavy"), 300)),
            J.current = !1,
            te(!1),
            oe.current)
                Se(!1);
            else {
                ke.current && clearTimeout(ke.current);
                const s = ct.current;
                ke.current = setTimeout( () => {
                    ke.current = null,
                    ct.current === s && Se(!1)
                }
                , 1400)
            }
            if (je.current && !oe.current) {
                const s = h.activePlayers.find(i => i.chatId === l);
                (!s || !s.cashedOut) && (je.current = !1,
                Ee.current = 0,
                Ue(l))
            }
        }
        T === "countdown" && wt(!1)
    }
    , [T, rn]),
    n.useEffect( () => {
        if (T === "crashed") {
            const t = setTimeout( () => {
                wt(!0)
            }
            , 3e3);
            return () => clearTimeout(t)
        }
    }
    , [T]),
    n.useEffect(() => { if (f && client.online) U() }, [f, client, U]);
    const pa = Pn( () => {
        const t = h.activePlayers.find(d => d.chatId === l)
          , s = !!t?.cashedOut;
        h.phase !== "crashed" && (t && !s || lt !== null && !s || k) || v(!0)
    }
    )
      , xa = () => {
        if (!Xe.current) {
            if (!I) {
                y({
                    title: r === "ar" ? "غير متصل بالخادم" : r === "ru" ? "Не подключен к серверу" : "Not connected to server",
                    description: r === "ar" ? "يرجى الانتظار قليلاً" : r === "ru" ? "Пожалуйста, подождите" : "Please wait a moment",
                    variant: "destructive"
                });
                return
            }
            {
                const t = typeof we == "string" ? parseFloat(we) : we;
                if (!Number.isFinite(t) || t < St) {
                    const R = String(Ss(It));
                    vt(R),
                    sessionStorage.setItem("rocket_bet_amount", R),
                    y({
                        title: r === "ar" ? `أقل رهان ${Le(St)}` : r === "ru" ? `Мин. ставка ${Le(St)}` : `Minimum bet is ${Le(St)}`,
                        description: r === "ar" ? "رجّعنا المبلغ للحد الافتراضي — اضغط راهن مرة ثانية" : r === "ru" ? "Сумма возвращена к минимуму — нажмите ещё раз" : "Amount reset to the default — tap bet again",
                        variant: "destructive"
                    });
                    return
                }
                const s = parseFloat(It);
                if (s <= 0) {
                    y({
                        title: r === "ar" ? "رصيد غير كافٍ" : r === "ru" ? "Недостаточно средств" : "Insufficient balance",
                        description: r === "ar" ? "يرجى إيداع المزيد للمتابعة" : r === "ru" ? "Пополните баланс" : "Please deposit more to continue",
                        variant: "destructive"
                    });
                    return
                }
                if (t > s) {
                    y({
                        title: r === "ar" ? "الرهان أكبر من رصيدك" : r === "ru" ? "Ставка превышает баланс" : "Bet exceeds balance",
                        description: r === "ar" ? `رصيدك المتاح: ${nr(s)} TON` : r === "ru" ? `Доступно: ${nr(s)} TON` : `Available: ${nr(s)} TON`,
                        variant: "destructive"
                    });
                    return
                }
                pe.current = t;
                const i = /^(\d+)(?:\.(\d{0,9}))?$/.exec(String(we).trim())
                  , d = i ? BigInt(i[1] + (i[2] ?? "").padEnd(9, "0")) : null
                  , b = d && d > BigInt(0) ? d.toString() : Math.round(t * 1e9)
                  , p = S ? parseFloat(H) : void 0;
                Xe.current = !0,
                w(l, N, b, void 0, void 0, p),
                v(!1)
            }
        }
    }
      , ba = n.useCallback( () => {
        if (Xe.current)
            return;
        if (!I) {
            y({
                title: r === "ar" ? "غير متصل" : "Not connected",
                variant: "destructive"
            });
            return
        }
        if (!W) {
            y({
                title: r === "ar" ? "اختر هدية" : "Select a gift",
                variant: "destructive"
            });
            return
        }
        const t = Yt.find(d => d.id === W);
        if (!t)
            return;
        const s = Math.round(parseFloat(t.priceTON || "0") * 1e9)
          , i = S ? parseFloat(H) : void 0;
        pe.current = parseFloat(t.priceTON || "0"),
        Xe.current = !0,
        w(l, N, s, void 0, W, i),
        Q(null),
        v(!1)
    }
    , [I, W, Yt, S, H, l, N, w, y, r, U])

    const Jt = rocket.selling ? "sell" : null, ga = rocket.sellReward
    const ya = () => {
        Q($.userGiftId)
        X()
        F("gift")
        v(true)
    }
    const Mr = rocket.cashOut, va = rocket.cancelBet
    const mn = t => {
        const s = {
            placeBet: {
                ar: "ضع مبلغك",
                ru: "Сделать ставку",
                en: "Place bet"
            },
            cashOut: {
                ar: "اسحب الأرباح",
                ru: "Забрать",
                en: "Cash Out"
            },
            crashed: {
                ar: "انفجر!",
                ru: "Взорвался!",
                en: "Crashed!"
            },
            nextRound: {
                ar: "الجولة القادمة في",
                ru: "Следующий раунд через",
                en: "Next round in"
            },
            back: {
                ar: "رجوع",
                ru: "Назад",
                en: "Back"
            },
            waitNextRound: {
                ar: "انتظر الجولة القادمة",
                ru: "Ждите следующий раунд",
                en: "Wait for next round"
            },
            alreadyBet: {
                ar: "لديك مبلغ بالفعل",
                ru: "У вас уже есть ставка",
                en: "You already have a bet"
            },
            closed: {
                ar: "مغلق",
                ru: "Закрыто",
                en: "Closed"
            },
            betAmount: {
                ar: "المبلغ",
                ru: "Сумма ставки",
                en: "Bet Amount"
            },
            confirmBet: {
                ar: "تأكيد المبلغ",
                ru: "Подтвердить ставку",
                en: "Confirm Bet"
            },
            previousMultipliers: {
                ar: "المضاعفات السابقة",
                ru: "Предыдущие множители",
                en: "Previous Multipliers"
            },
            activePlayers: {
                ar: "اللاعبون النشطون",
                ru: "Активные игроки",
                en: "Active Players"
            },
            enterAmount: {
                ar: "أدخل المبلغ",
                ru: "Введите сумму",
                en: "Enter Amount"
            },
            startBet: {
                ar: "ابدأ",
                ru: "Сделать ставку",
                en: "Start Bet"
            },
            enterValidAmount: {
                ar: "أدخل مبلغ صحيح",
                ru: "Введите правильную сумму",
                en: "Enter valid amount"
            },
            waitingNextRound: {
                ar: "في انتظار الجولة",
                ru: "Ожидание раунда",
                en: "Waiting for round"
            }
        };
        return s[t]?.[r] || s[t]?.en || ""
    }
      , Cr = T === "crashed"
      , Tr = T === "countdown";
    n.useEffect( () => {
        f && ut.current && (ut.current.scrollTop = 0)
    }
    , [f]),
    n.useEffect( () => {
        const t = ut.current;
        t && (t.style.transition = f ? Wr : An,
        t.style.transform = f ? "translateY(0)" : "translateY(300px)",
        t.style.opacity = f ? "1" : "0")
    }
    , [f]),
    n.useEffect( () => {
        if (!f || A !== "gift")
            return;
        const t = Yt.filter(i => i.status !== "used_in_bet");
        W && t.some(i => i.id === W) || (t.length > 0 ? Q(t[0].id) : W && Q(null))
    }
    , [f, A, W, Yt]);
    const Rr = t => {
        Ye(t),
        sessionStorage.setItem("rocket_auto_cashout", t)
    }
      , ps = t => {
        const s = parseFloat(H) || 1.5
          , i = t === 1 ? Math.min(300, parseFloat((s + .1).toFixed(2))) : Math.max(1.1, parseFloat((s - .1).toFixed(2)));
        Rr(i.toFixed(2))
    }
      , Sr = parseFloat(H) || 1.5
      , xs = e.jsxs("div", {
        className: "space-y-3",
        children: [e.jsxs("div", {
            className: "flex items-center justify-between",
            children: [e.jsx("span", {
                className: "text-white/60 text-sm font-medium",
                children: r === "ar" ? "سحب تلقائي" : r === "ru" ? "Авто-вывод" : "Auto cashout"
            }), e.jsxs("label", {
                className: "relative cursor-pointer",
                onMouseDown: t => t.preventDefault(),
                children: [e.jsx("input", {
                    type: "checkbox",
                    className: "sr-only peer",
                    checked: S,
                    onChange: t => {
                        const s = t.target.checked;
                        me(s),
                        sessionStorage.setItem("rocket_auto_cashout_enabled", s ? "1" : "0")
                    }
                    ,
                    "data-testid": "button-auto-cashout-toggle"
                }), e.jsx("div", {
                    className: "w-11 h-6 bg-[#363636] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0098EA]"
                })]
            })]
        }), S && e.jsx("div", {
            className: "flex flex-1 items-center gap-2",
            children: e.jsxs("div", {
                className: "flex items-center gap-2 w-full",
                children: [e.jsx("button", {
                    type: "button",
                    onClick: () => ps(-1),
                    disabled: Sr <= 1.1,
                    className: `w-12 h-12 rounded-xl bg-[#363636] flex items-center justify-center transition-colors border border-[#444444]/30 ${Sr <= 1.1 ? "opacity-50 cursor-not-allowed" : "hover:bg-[#404040]"}`,
                    "data-testid": "button-auto-cashout-minus",
                    children: e.jsx("span", {
                        className: "text-white text-xl font-bold leading-none",
                        children: "−"
                    })
                }), e.jsxs("div", {
                    className: "flex-1 relative",
                    children: [e.jsx("input", {
                        type: "text",
                        inputMode: "decimal",
                        value: H,
                        onChange: t => {
                            const s = As(Os(t, xr.current), 4, 2);
                            xr.current = !1,
                            Rr(s)
                        }
                        ,
                        onFocus: t => {
                            xr.current = !0,
                            Es(t.currentTarget)
                        }
                        ,
                        onBlur: () => {
                            xr.current = !1;
                            const t = parseFloat(H);
                            isNaN(t) ? Rr("1.10") : Rr(Math.max(1.1, Math.min(300, t)).toFixed(2))
                        }
                        ,
                        placeholder: r === "ar" ? "مضاعف السحب التلقائي" : "Auto cashout multiplier",
                        className: "w-full bg-[#2A2A2A] text-white text-center py-3 px-4 rounded-xl border border-[#444444]/40 focus:border-[#0098EA] focus:outline-none text-lg font-bold pr-8",
                        "data-testid": "input-auto-cashout-multiplier"
                    }), e.jsx("div", {
                        className: "absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/60",
                        children: e.jsx("span", {
                            className: "text-white font-medium",
                            children: "x"
                        })
                    })]
                }), e.jsx("button", {
                    type: "button",
                    onClick: () => ps(1),
                    disabled: Sr >= 300,
                    className: `w-12 h-12 rounded-xl bg-[#363636] flex items-center justify-center transition-colors border border-[#444444]/30 ${Sr >= 300 ? "opacity-50 cursor-not-allowed" : "hover:bg-[#404040]"}`,
                    "data-testid": "button-auto-cashout-plus",
                    children: e.jsx("span", {
                        className: "text-white text-xl font-bold leading-none",
                        children: "+"
                    })
                })]
            })
        })]
    });
    return e.jsxs("div", {
        className: `h-[100dvh] relative overflow-hidden${Qe ? " rkt-lowfx" : ""}`,
        style: {
            background: "#1A1A1A",
            fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            WebkitFontSmoothing: "antialiased",
            MozOsxFontSmoothing: "grayscale",
            "--canvas-max-h": "max(min(290px, 43dvh), calc(40dvh + var(--safe-area-top, 0px) + var(--header-extra-offset, 0px)))"
        },
        dir: o,
        children: [rocket.notice && e.jsx("div",{role:"status",className:"rk-notice",children:rocket.notice}), e.jsx("div", {
            className: "fixed left-0 right-0 z-30 px-4",
            style: {
                top: "calc(var(--safe-area-top, 0px) + var(--header-extra-offset, 0px) + 16px)"
            },
            dir: "ltr",
            children: e.jsxs("div", {
                className: "flex items-center justify-between gap-3 max-w-md mx-auto",
                children: [e.jsxs("div", {
                    className: "relative flex items-center gap-2",
                    children: [e.jsxs("div", {
                        className: "flex items-center justify-center gap-2 px-3 h-10 rounded-xl transition-all active:scale-95",
                        style: {
                            ...gr
                        },
                        "data-testid": "pill-connection",
                        children: [e.jsx("div", {
                            className: "relative",
                            children: I ? e.jsx("div", {
                                className: "w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.4)]",
                                children: e.jsx("div", {
                                    className: "absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75"
                                })
                            }) : e.jsx("div", {
                                className: "w-2 h-2 rounded-full bg-red-400 shadow-[0_0_6px_rgba(248,113,113,0.4)]"
                            })
                        }), I ? e.jsxs("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            className: "w-5 h-5 text-white/90",
                            children: [e.jsx("path", {
                                d: "M12 20h.01"
                            }), e.jsx("path", {
                                d: "M2 8.82a15 15 0 0 1 20 0"
                            }), e.jsx("path", {
                                d: "M5 12.859a10 10 0 0 1 14 0"
                            }), e.jsx("path", {
                                d: "M8.5 16.429a5 5 0 0 1 7 0"
                            })]
                        }) : e.jsxs("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            className: "w-5 h-5 text-white/70",
                            children: [e.jsx("path", {
                                d: "M12 20h.01"
                            }), e.jsx("path", {
                                d: "M8.5 16.429a5 5 0 0 1 7 0"
                            }), e.jsx("path", {
                                d: "M5 12.859a10 10 0 0 1 5.17-3.66"
                            }), e.jsx("path", {
                                d: "M19.71 15.71a10 10 0 0 0-2.29-1.6"
                            }), e.jsx("path", {
                                d: "M2 8.82a15 15 0 0 1 4.17-2.65"
                            }), e.jsx("path", {
                                d: "M10.66 5c4.01-.36 8.14.9 11.34 3.76"
                            }), e.jsx("path", {
                                d: "m2 2 20 20"
                            })]
                        })]
                    }), e.jsxs("button", {
                        onClick: () => br(t => !t),
                        className: "relative flex items-center justify-center w-10 h-10 rounded-xl transition-all active:scale-95",
                        style: gr,
                        "aria-label": "Quality",
                        "data-testid": "button-quality",
                        children: [Et, e.jsxs("svg", {
                            width: "20",
                            height: "20",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            className: "w-5 h-5 text-white/80",
                            children: [e.jsx("path", {
                                d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"
                            }), e.jsx("circle", {
                                cx: "12",
                                cy: "12",
                                r: "3"
                            })]
                        })]
                    }), na && e.jsxs(e.Fragment, {
                        children: [e.jsx("button", {
                            className: "fixed inset-0 z-40 cursor-default",
                            "aria-label": "Close",
                            onClick: () => br(!1)
                        }), e.jsxs("div", {
                            className: "absolute left-0 top-full mt-2 z-50 rounded-xl overflow-hidden min-w-[140px] shadow-[0_8px_24px_rgba(0,0,0,0.5)]",
                            style: {
                                background: "rgba(38, 38, 38, 0.97)",
                                border: "1px solid rgba(255, 255, 255, 0.12)"
                            },
                            children: [e.jsx("div", {
                                className: "px-3 pt-2 pb-1 text-white/50 text-[11px] font-medium uppercase tracking-wide",
                                children: r === "ar" ? "الجودة" : r === "ru" ? "Качество" : "Quality"
                            }), [!1, !0].map(t => e.jsxs("button", {
                                onClick: () => {
                                    sa(t),
                                    br(!1)
                                }
                                ,
                                className: `w-full text-left px-3 py-2 text-sm flex items-center justify-between gap-3 ${Qe === t ? "text-white bg-white/10" : "text-white/75"} active:bg-white/15`,
                                children: [e.jsx("span", {
                                    children: t ? r === "ar" ? "منخفضة" : r === "ru" ? "Низкое" : "Low" : r === "ar" ? "عالية" : r === "ru" ? "Высокое" : "High"
                                }), Qe === t && e.jsx("svg", {
                                    width: "14",
                                    height: "14",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "3",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    children: e.jsx("path", {
                                        d: "M20 6 9 17l-5-5"
                                    })
                                })]
                            }, String(t)))]
                        })]
                    })]
                }), e.jsxs("div", {
                    className: "flex items-center justify-center gap-2 px-3 h-10 rounded-xl transition-all active:scale-95",
                    style: gr,
                    "data-testid": "pill-balance",
                    children: [e.jsx("div", {
                        className: "w-6 h-6 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center",
                        children: e.jsx("img", {
                            src: `${Ga}/images/gram_symbol.svg`,
                            alt: "TON",
                            className: "w-4 h-4 opacity-90"
                        })
                    }), e.jsx("span", {
                        className: "text-white/95 font-semibold text-base",
                        "data-testid": "text-ton-balance",
                        children: nr(Number(Jn || 0))
                    }), e.jsx("button", {
                        onClick: () => x("/topup"),
                        className: "relative w-6 h-6 rounded-xl bg-white/[0.06] border border-white/[0.08] transition-all duration-200 hover:bg-white/[0.1] active:scale-95",
                        style: void 0,
                        "aria-label": "Top up",
                        "data-testid": "button-topup",
                        children: e.jsx("div", {
                            className: "flex items-center justify-center w-full h-full",
                            children: e.jsx("svg", {
                                width: 14,
                                height: 14,
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: 2.5,
                                strokeLinecap: "round",
                                className: "text-white/90",
                                children: e.jsx("path", {
                                    d: "M12 5v14M5 12h14"
                                })
                            })
                        })
                    })]
                })]
            })
        }), e.jsxs("div", {
            className: "absolute left-0 right-0 top-0 z-0 overflow-hidden",
            "data-rkt": "sky",
            style: {
                bottom: "calc(100% - var(--canvas-max-h))",
                background: "#1A1A1A"
            },
            children: [e.jsx(yo, {
                className: "absolute inset-0",
                phase: T,
                multiplierRef: ft,
                crashPoint: kr > 0 ? kr : kt,
                lowFx: Qe,
                hideRocket: Cr || Tr,
                active: a,
                children: e.jsx("div", {
                    style: {
                        pointerEvents: "none"
                    },
                    children: wr ? wr.imageUrl ? e.jsx("div", {
                        className: "rkt-center-in",
                        children: e.jsx("div", {
                            style: {
                                transform: "rotate(calc(-1 * var(--rkt-a, 45deg)))",
                                transformOrigin: "50% 50%"
                            },
                            children: e.jsx(No, {
                                imageUrl: Dt(wr.imageUrl) || "",
                                backdropName: wr.backdropName,
                                faded: fa,
                                blur: !1
                            })
                        })
                    }) : e.jsx("span", {
                        style: {
                            fontSize: 72,
                            lineHeight: 1,
                            display: "block",
                            transform: "rotate(calc(-1 * var(--rkt-a, 45deg)))"
                        },
                        children: "🎁"
                    }) : De.length > 0 ? e.jsx("div", {
                        className: "rkt-center-in",
                        children: e.jsx("div", {
                            className: "rkt-shake",
                            children: e.jsx(Fo, {
                                filePath: De[Lt % De.length],
                                preloadedData: ea[De[Lt % De.length]],
                                size: "min(112px, 15vh)",
                                paused: Cr || Tr,
                                lowFx: Qe
                            })
                        })
                    }) : null
                })
            }), e.jsx("div", {
                ref: jt,
                className: "absolute pointer-events-none flex justify-center",
                style: {
                    display: "none",
                    left: 0,
                    right: 0,
                    top: 12,
                    zIndex: 35
                },
                children: e.jsxs("div", {
                    style: {
                        background: "#181818",
                        border: "1px solid rgba(255,255,255,0.14)",
                        borderRadius: 20,
                        padding: "5px 14px",
                        fontSize: 12,
                        fontWeight: 600,
                        color: "rgba(255,255,255,0.85)",
                        display: "flex",
                        alignItems: "center",
                        gap: 6
                    },
                    children: [e.jsx("span", {
                        style: {
                            color: "#f59e0b",
                            fontSize: 13,
                            lineHeight: 1
                        },
                        children: "⚠"
                    }), r === "ar" ? "ضعف بالاتصال، جاري المزامنة…" : r === "ru" ? "Слабое соединение, синхронизация…" : "Poor connection, resyncing…"]
                })
            }), Cr && dn && Un && e.jsx("div", {
                className: "absolute pointer-events-none flex items-center justify-center",
                style: {
                    ...En,
                    zIndex: 30
                },
                children: e.jsx(Vs, {
                    animationData: Un,
                    loop: !1,
                    speed: 1,
                    style: {
                        width: "min(128px, 17vh)",
                        height: "min(128px, 17vh)"
                    }
                }, `explosion-${kt}`)
            }), Cr && fn && e.jsx("div", {
                className: "absolute pointer-events-none flex items-center justify-center",
                style: {
                    ...En,
                    zIndex: 30
                },
                children: ( () => {
                    const t = kr > 0 ? kr : ve.current >= 1 ? ve.current : kt
                      , s = t >= 10 ? "#f59e0b" : t >= 5 ? "#8b5cf6" : t >= 2 ? "#22c55e" : t < 1.2 ? "#ef4444" : "#3b82f6";
                    return e.jsx("span", {
                        style: {
                            fontFamily: "inherit",
                            fontWeight: 900,
                            fontSize: "min(16vw, 84px)",
                            letterSpacing: "-0.02em",
                            color: s,
                            textShadow: "0 4px 18px rgba(0,0,0,0.8)",
                            lineHeight: 1
                        },
                        children: `${(Math.floor(t * 100 + 1e-9) / 100).toFixed(2)}x`
                    })
                }
                )()
            }), Tr && !dn && !fn && e.jsx("div", {
                className: "absolute pointer-events-none",
                style: {
                    ...En,
                    zIndex: 30
                },
                children: e.jsx(ko, {
                    liveAt: ca,
                    serverClockOffset: ze
                })
            })]
        }), e.jsxs("div", {
            className: "absolute left-0 right-0 bottom-0 z-40 px-4 flex flex-col",
            style: {
                top: "calc(var(--canvas-max-h) - 62px)",
                paddingBottom: "calc(72px + var(--safe-area-bottom, 0px))"
            },
            dir: "ltr",
            children: [e.jsx("div", {
                className: "mb-2 pointer-events-none",
                children: e.jsxs("div", {
                    ref: ss,
                    "data-rkt": "hist",
                    className: "w-full isolate flex items-center gap-1.5",
                    style: {
                        minHeight: 32,
                        clipPath: "inset(-20px 0px -20px -20px)"
                    },
                    children: [Tr && !dn && !fn && e.jsx("div", {
                        className: `flex-shrink-0 flex items-center justify-center${Qe || Et ? "" : " rkt-bet-card rocket-pill"}`,
                        "data-testid": "pill-bet-open",
                        "data-k": "bet",
                        style: {
                            width: 56,
                            height: 32,
                            borderRadius: 12,
                            background: "rgba(59, 130, 246, 0.2)",
                            border: "2px solid rgba(96, 165, 250, 0.6)",
                            color: "rgb(191, 219, 254)",
                            fontSize: 12,
                            fontWeight: 900,
                            letterSpacing: "-0.025em"
                        },
                        children: "BET"
                    }), T === "flying" && ( () => {
                        const t = ft.current
                          , [s,i,d] = zs(t)
                          , b = Math.floor(t * 100) / 100;
                        return e.jsx("div", {
                            ref: Vr,
                            className: `flex-shrink-0 flex items-center justify-center${!ar() && !Et ? " rkt-live-card" : ""}`,
                            "data-testid": "text-multiplier",
                            "data-k": "live",
                            style: {
                                width: 56,
                                height: 32,
                                borderRadius: 12,
                                background: `rgba(${s},${i},${d},0.25)`,
                                border: `2px solid rgba(${s},${i},${d},0.85)`,
                                transition: "background 300ms ease, border-color 300ms ease",
                                "--glow-color": `rgba(${s},${i},${d},0.6)`,
                                "--glow-soft": `rgba(${s},${i},${d},0.35)`
                            },
                            children: e.jsx("span", {
                                ref: Ne,
                                className: "font-black leading-none",
                                style: {
                                    fontSize: 12,
                                    fontVariantNumeric: "tabular-nums",
                                    color: "#ffffff",
                                    textShadow: Qe || Et ? void 0 : `0 0 8px rgba(${s},${i},${d},0.6)`,
                                    letterSpacing: "-0.025em",
                                    textAlign: "center",
                                    transition: "color 300ms ease"
                                },
                                children: `${b.toFixed(2)}x`
                            })
                        })
                    }
                    )(), da.map( ({k: t, mult: s}, i) => {
                        const d = s >= 10 ? {
                            bg: "rgba(245, 158, 11, 0.2)",
                            bd: "rgba(251, 191, 36, 0.6)",
                            fg: "rgb(253, 230, 138)"
                        } : s >= 5 ? {
                            bg: "rgba(168, 85, 247, 0.2)",
                            bd: "rgba(192, 132, 252, 0.6)",
                            fg: "rgb(233, 213, 255)"
                        } : s >= 2 ? {
                            bg: "rgba(59, 130, 246, 0.2)",
                            bd: "rgba(96, 165, 250, 0.6)",
                            fg: "rgb(191, 219, 254)"
                        } : s < 1.2 ? {
                            bg: "rgba(239, 68, 68, 0.2)",
                            bd: "rgba(248, 113, 113, 0.6)",
                            fg: "rgb(254, 202, 202)"
                        } : {
                            bg: "rgba(34, 197, 94, 0.2)",
                            bd: "rgba(74, 222, 128, 0.6)",
                            fg: "rgb(187, 247, 208)"
                        };
                        return e.jsx("div", {
                            "data-k": `h${t}`,
                            className: `flex-shrink-0 flex items-center justify-center${Qe || Et ? "" : " rocket-pill"}`,
                            "data-testid": `text-previous-multiplier-${i}`,
                            style: {
                                width: 56,
                                height: 32,
                                background: d.bg,
                                border: `2px solid ${d.bd}`,
                                color: d.fg,
                                borderRadius: 12,
                                fontSize: 12,
                                fontWeight: 900,
                                letterSpacing: "-0.025em",
                                whiteSpace: "nowrap",
                                transform: "translateZ(0)",
                                transition: "background 300ms ease, border-color 300ms ease"
                            },
                            children: Ds(s)
                        }, t)
                    }
                    )]
                })
            }), e.jsx("div", {
                className: "pb-2",
                children: lt !== null && T === "flying" ? e.jsxs("button", {
                    ref: Gn,
                    onPointerDown: t => {
                        t.isPrimary && (t.preventDefault(),
                        Mr())
                    }
                    ,
                    onClick: t => { if (!t.detail) Mr() },
                    disabled: _t || rocket.busy,
                    "data-testid": "button-cash-out",
                    className: Bs(_t),
                    children: [!_t && e.jsx("div", {
                        "data-rkt-shimmer": !0,
                        className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-200%] hover:translate-x-[200%] transition-transform duration-700"
                    }), e.jsx("span", {
                        children: mn("cashOut")
                    })]
                }, "cash-out") : an && T === "countdown" && !rocket.canCancel ? e.jsx("button", {
                    disabled: !0,
                    "data-testid": "button-waiting",
                    className: "w-full py-4 rounded-2xl font-bold text-lg relative overflow-hidden bg-gray-600 text-white/50 cursor-not-allowed border-0 outline-none",
                    children: e.jsx("span", {
                        children: r === "ar" ? "بالانتظار" : r === "ru" ? "Ожидание" : "Waiting"
                    })
                }, "waiting") : rocket.canCancel ? e.jsxs("button", {
                    onClick: va,
                    "data-testid": "button-cancel-bet",
                    className: "w-full py-4 rounded-2xl font-bold text-lg relative overflow-hidden text-white bg-gray-600 border-0 outline-none",
                    children: [e.jsx("div", {
                        className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-200%] hover:translate-x-[200%] transition-transform duration-700"
                    }), e.jsx("span", {
                        children: r === "ar" ? "إلغاء الرهان" : r === "ru" ? "Отменить ставку" : "Cancel Bet"
                    })]
                }, "cancel-bet") : e.jsxs("button", {
                    ...pa,
                    "data-testid": "button-place-bet",
                    className: "w-full py-4 rounded-2xl font-bold text-lg relative overflow-hidden text-white bg-gradient-to-r from-sky-500 to-blue-600 border-0 outline-none",
                    children: [e.jsx("div", {
                        className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-200%] hover:translate-x-[200%] transition-transform duration-700"
                    }), e.jsx("span", {
                        children: mn("placeBet")
                    })]
                }, "place-bet")
            }), e.jsx("div", {
                className: "flex-1 min-h-0 overflow-hidden",
                children: e.jsxs("div", {
                    className: "relative h-full flex flex-col rounded-t-3xl overflow-hidden border-t border-white/10",
                    "data-rkt": "board",
                    style: {
                        background: "rgba(42,42,42,0.95)",
                        boxShadow: "0 -4px 16px rgba(0,0,0,0.12)"
                    },
                    children: [e.jsx("div", {
                        className: "pointer-events-none absolute bottom-0 left-0 right-0 h-2 z-0 bg-gradient-to-t from-white/5 to-transparent"
                    }), e.jsx("div", {
                        ref: Xr,
                        onScroll: ma,
                        className: `relative z-10 flex-1 min-h-0 overflow-y-auto rkt-rows px-3 pt-3 pb-3${Qe ? " rkt-nofx" : ""}`,
                        style: {
                            WebkitOverflowScrolling: "touch",
                            touchAction: "pan-y",
                            overscrollBehavior: "contain"
                        },
                        children: jr.length > 0 || k ? e.jsxs("div", {
                            className: "space-y-2",
                            children: [k && e.jsx("div", {
                                className: "relative rounded-2xl p-3 border",
                                style: {
                                    backgroundColor: "rgba(245, 158, 11, 0.16)",
                                    borderColor: "rgba(251, 191, 36, 0.25)",
                                    animation: ar() ? "none" : "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite"
                                },
                                "data-testid": `pending-bet-${k.chatId}`,
                                children: e.jsxs("div", {
                                    className: "flex items-center justify-between",
                                    children: [e.jsxs("div", {
                                        className: "flex items-center gap-2.5 flex-1 min-w-0",
                                        children: [e.jsxs("div", {
                                            className: "relative w-10 h-10 rounded-xl overflow-hidden flex-shrink-0",
                                            children: [e.jsx("div", {
                                                className: "absolute inset-0 bg-white/5 border border-white/10 rounded-xl"
                                            }), k.photoUrl ? e.jsx("img", {
                                                src: k.photoUrl,
                                                alt: k.name,
                                                className: "relative z-10 w-full h-full object-cover rounded-xl",
                                                onError: t => {
                                                    t.currentTarget.style.display = "none"
                                                }
                                            }) : e.jsx("div", {
                                                className: "relative z-10 w-full h-full flex items-center justify-center rounded-xl",
                                                children: e.jsx("span", {
                                                    className: "text-white/80 text-sm font-medium",
                                                    children: k.name?.charAt(0)?.toUpperCase() || "P"
                                                })
                                            })]
                                        }), e.jsxs("div", {
                                            className: "flex-1 min-w-0",
                                            children: [e.jsx("p", {
                                                className: "text-white/95 font-medium text-sm leading-tight truncate mb-1",
                                                children: k.name
                                            }), e.jsxs("div", {
                                                className: "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-amber-500/10",
                                                children: [e.jsx(He, {
                                                    size: 12
                                                }), e.jsx("span", {
                                                    className: "text-amber-200 text-xs font-medium",
                                                    children: Le(k.betAmount / 1e9)
                                                }), e.jsx("span", {
                                                    className: "text-amber-200 text-xs font-medium",
                                                    children: "⏳"
                                                })]
                                            })]
                                        })]
                                    }), e.jsxs("div", {
                                        className: "flex items-center gap-1 px-2.5 py-1.5 rounded-xl min-w-[60px] justify-center bg-amber-500/10 flex-shrink-0",
                                        children: [e.jsx(He, {
                                            size: 12
                                        }), e.jsx("span", {
                                            className: "text-amber-200 font-medium text-sm",
                                            children: Le(k.betAmount / 1e9)
                                        })]
                                    })]
                                })
                            }), ls.map( (t, s) => {
                                const i = t.chatId === l
                                  , d = i && je.current
                                  , b = i && Yr && !je.current
                                  , p = !!(!t.cashedOut && !d && t.autoCashOut && T === "flying" && ts >= t.autoCashOut);
                                return e.jsx(Po, {
                                    player: t,
                                    isSelf: i,
                                    selfCashedOut: d,
                                    selfCashOutMult: Ee.current,
                                    selfCashoutPending: b,
                                    pendingLabel: r === "ar" ? "قيد التأكيد" : r === "ru" ? "Подтверждение" : "Confirming",
                                    autoCashHit: p,
                                    gameState: T,
                                    crashPoint: kt,
                                    giftTiers: We,
                                    listAnimated: on,
                                    autoCashoutEnabled: S,
                                    autoCashoutMultiplier: H,
                                    initMult: ft.current,
                                    blurCls: aa,
                                    waitingLabel: r === "ar" ? "بالانتظار" : r === "ru" ? "Ожидание" : "Waiting"
                                }, t.chatId)
                            }
                            ), cs > 0 && e.jsx("div", {
                                className: "flex items-center justify-center py-2",
                                style: {
                                    borderRadius: "12px"
                                },
                                "data-testid": "hidden-players-count",
                                children: e.jsxs("span", {
                                    className: "text-white/35 text-[12px] font-bold",
                                    children: ["+", cs, " ", r === "ar" ? "لاعب آخر" : r === "ru" ? "ещё игроков" : "more players"]
                                })
                            })]
                        }) : e.jsx("div", {
                            className: "flex items-center justify-center py-8",
                            children: e.jsxs("div", {
                                className: "text-center",
                                children: [e.jsx("div", {
                                    className: "relative w-12 h-12 mx-auto mb-4",
                                    children: e.jsx("div", {
                                        className: "w-full h-full rounded-xl bg-white/5 border border-white/10 flex items-center justify-center",
                                        children: e.jsxs("svg", {
                                            width: "24",
                                            height: "24",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "2",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            className: "text-gray-500",
                                            children: [e.jsx("path", {
                                                d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
                                            }), e.jsx("circle", {
                                                cx: "9",
                                                cy: "7",
                                                r: "4"
                                            }), e.jsx("path", {
                                                d: "M22 21v-2a4 4 0 0 0-3-3.87"
                                            }), e.jsx("path", {
                                                d: "M16 3.13a4 4 0 0 1 0 7.75"
                                            })]
                                        })
                                    })
                                }), e.jsx("h3", {
                                    className: "text-white/80 text-base font-medium mb-1",
                                    children: r === "ar" ? "لا لاعبين بعد" : r === "ru" ? "Пока нет игроков" : "No players yet"
                                }), e.jsx("p", {
                                    className: "text-white/50 text-sm",
                                    children: mn("waitNextRound")
                                }), e.jsxs("div", {
                                    className: "flex items-center justify-center gap-1 mt-3",
                                    children: [e.jsx("div", {
                                        className: "w-1 h-1 rounded-full bg-white/30 animate-pulse"
                                    }), e.jsx("div", {
                                        className: "w-1 h-1 rounded-full bg-white/25 animate-pulse",
                                        style: {
                                            animationDelay: "150ms"
                                        }
                                    }), e.jsx("div", {
                                        className: "w-1 h-1 rounded-full bg-white/20 animate-pulse",
                                        style: {
                                            animationDelay: "300ms"
                                        }
                                    })]
                                })]
                            })
                        })
                    })]
                })
            })]
        }), e.jsxs(e.Fragment, {
            children: [e.jsx("div", {
                onClick: () => v(!1),
                "data-testid": "overlay-bet-panel",
                style: {
                    position: "fixed",
                    inset: 0,
                    zIndex: 199,
                    backgroundColor: "rgba(0,0,0,0.6)",
                    opacity: f ? 1 : 0,
                    pointerEvents: f ? "auto" : "none",
                    transition: f ? "opacity 300ms cubic-bezier(0.33, 1, 0.68, 1)" : "opacity 200ms cubic-bezier(0.33, 1, 0.68, 1)"
                }
            }), e.jsxs("div", {
                ref: ut,
                "aria-hidden": !f,
                className: "rkt-sheet-scroll",
                style: {
                    position: "fixed",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    zIndex: 200,
                    marginLeft: "auto",
                    marginRight: "auto",
                    width: "100%",
                    maxHeight: "calc(100dvh - var(--safe-area-top,0px) - 8px)",
                    maxWidth: "28rem",
                    backgroundColor: "#1E1E1E",
                    borderRadius: "16px 16px 0 0",
                    borderTop: void 0,
                    overflowY: "auto",
                    overscrollBehavior: "contain",
                    WebkitOverflowScrolling: "touch",
                    paddingBottom: "env(safe-area-inset-bottom, 0px)",
                    contain: "layout",
                    touchAction: "pan-y",
                    transform: f ? "translateY(0)" : "translateY(300px)",
                    opacity: f ? 1 : 0,
                    pointerEvents: f ? "auto" : "none",
                    transition: f ? Wr : An
                },
                dir: "ltr",
                children: [e.jsx("div", {
                    className: "p-4 border-b border-[#444444]",
                    style: {
                        touchAction: "none",
                        WebkitUserSelect: "none",
                        userSelect: "none"
                    },
                    onTouchStart: t => {
                        const s = ut.current;
                        s && (s._startY = t.touches[0].clientY,
                        s._startTime = Date.now())
                    }
                    ,
                    onTouchMove: t => {
                        const s = ut.current;
                        if (!s)
                            return;
                        const i = t.touches[0].clientY - (s._startY || 0);
                        i > 0 && (s.style.transition = "none",
                        s.style.transform = `translateY(${i}px)`,
                        s.style.opacity = "1")
                    }
                    ,
                    onTouchEnd: t => {
                        const s = ut.current;
                        if (!s)
                            return;
                        const i = t.changedTouches[0].clientY - (s._startY || 0)
                          , d = Date.now() - (s._startTime || 0);
                        i > 80 || i > 30 && d < 200 ? (s.style.transition = An,
                        s.style.transform = "translateY(300px)",
                        s.style.opacity = "0",
                        v(!1)) : (s.style.transition = Wr,
                        s.style.transform = "translateY(0)",
                        s.style.opacity = "1")
                    }
                    ,
                    onTouchCancel: () => {
                        const t = ut.current;
                        t && (t.style.transition = Wr,
                        t.style.transform = "translateY(0)",
                        t.style.opacity = "1")
                    }
                    ,
                    children: e.jsxs("div", {
                        className: "flex items-center justify-between",
                        children: [e.jsx("h3", {
                            className: "text-white font-medium text-lg",
                            children: r === "ar" ? "ضع رهانك" : r === "ru" ? "Сделать ставку" : "Place bet"
                        }), e.jsx("button", {
                            type: "button",
                            onClick: () => v(!1),
                            "data-testid": "button-close-bet-drawer",
                            className: "w-8 h-8 rounded-full bg-[#363636] hover:bg-[#404040] transition-colors flex items-center justify-center flex-shrink-0",
                            children: e.jsx("svg", {
                                className: "w-4 h-4 text-white",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24",
                                children: e.jsx("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: 2,
                                    d: "M6 18L18 6M6 6l12 12"
                                })
                            })
                        })]
                    })
                }), e.jsx("div", {
                    className: "px-4 pt-4",
                    children: e.jsx("div", {
                        className: "bg-[#2A2A2A] p-1 rounded-2xl",
                        children: e.jsxs("div", {
                            className: "grid grid-cols-2 gap-1",
                            children: [e.jsx("button", {
                                type: "button",
                                onClick: () => {
                                    F("gift"),
                                    client.online && U()
                                }
                                ,
                                className: `py-3 px-4 rounded-xl font-bold text-base transition-all ${A === "gift" ? "bg-purple-500 text-white shadow-lg" : "text-white/60 hover:text-white"}`,
                                "data-testid": "tab-bet-gifts",
                                children: r === "ar" ? "هدايا" : r === "ru" ? "Подарки" : "Gifts"
                            }), e.jsx("button", {
                                type: "button",
                                onClick: () => {
                                    F("ton"),
                                    Q(null)
                                }
                                ,
                                className: `py-3 px-4 rounded-xl font-bold text-base transition-all ${A === "ton" ? "bg-purple-500 text-white shadow-lg" : "text-white/60 hover:text-white"}`,
                                "data-testid": "tab-bet-ton",
                                children: "TON"
                            })]
                        })
                    })
                }), e.jsx("div", {
                    className: "px-4 pt-2",
                    children: A === "ton" ? e.jsx("div", {
                        className: "mb-16",
                        children: e.jsxs("div", {
                            className: "bg-[#2A2A2A] rounded-2xl p-4 border border-[#444444]/40",
                            children: [e.jsxs("div", {
                                className: "flex items-center justify-between mb-4",
                                children: [e.jsx("span", {
                                    className: "text-white text-sm font-medium",
                                    children: r === "ar" ? "الرصيد المتاح" : r === "ru" ? "Доступный баланс" : "Available balance"
                                }), e.jsxs("div", {
                                    className: "flex items-center gap-2",
                                    children: [e.jsx("span", {
                                        className: "text-white font-bold text-lg",
                                        children: nr(parseFloat(Jn || "0"))
                                    }), e.jsx(He, {
                                        size: 20
                                    })]
                                })]
                            }), e.jsxs("div", {
                                className: "mb-4",
                                children: [e.jsx("span", {
                                    className: "flex items-center text-sm mb-2 text-white",
                                    children: r === "ar" ? "مبلغ الرهان" : r === "ru" ? "Сумма ставки" : "Bet amount"
                                }), e.jsxs("div", {
                                    className: "flex-1 relative",
                                    children: [e.jsx("input", {
                                        type: "text",
                                        inputMode: "decimal",
                                        value: we,
                                        onChange: t => {
                                            const s = As(Os(t, pr.current));
                                            pr.current = !1,
                                            vt(s),
                                            s && sessionStorage.setItem("rocket_bet_amount", s)
                                        }
                                        ,
                                        onFocus: t => {
                                            pr.current = !0,
                                            Es(t.currentTarget)
                                        }
                                        ,
                                        onBlur: () => {
                                            pr.current = !1;
                                            const t = String(we)
                                              , s = lo(t, It);
                                            s !== t && (vt(s),
                                            sessionStorage.setItem("rocket_bet_amount", s))
                                        }
                                        ,
                                        placeholder: r === "ar" ? "مبلغ TON" : "TON amount",
                                        "aria-invalid": ( () => {
                                            const t = parseFloat(String(we));
                                            return String(we).length > 0 && (!Number.isFinite(t) || t < St || t > parseFloat(It || "0"))
                                        }
                                        )(),
                                        className: "w-full bg-[#2A2A2A] text-white text-center py-3 px-4 rounded-xl border border-[#444444]/40 focus:border-[#0098EA] focus:outline-none text-lg font-bold pr-8 aria-[invalid=true]:border-red-500 aria-[invalid=true]:focus:border-red-500",
                                        "data-testid": "input-bet-amount-dialog"
                                    }), e.jsx("div", {
                                        className: "absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none",
                                        children: e.jsx(He, {
                                            size: 12
                                        })
                                    })]
                                })]
                            }), e.jsx("div", {
                                className: "mb-8 mt-6",
                                children: xs
                            }), ( () => {
                                const t = parseFloat(String(we))
                                  , s = parseFloat(It) <= 0 || !Number.isFinite(t) || t < St || t > parseFloat(It)
                                  , i = Le(t)
                                  , d = Number.isFinite(t) && t > 0 ? r === "ar" ? `راهن بـ ${i} TON` : r === "ru" ? `Ставка ${i} TON` : `Place ${i} TON Bet` : r === "ar" ? "راهن بـ TON" : r === "ru" ? "Ставка TON" : "Place TON Bet";
                                return e.jsxs("button", {
                                    type: "button",
                                    onClick: xa,
                                    disabled: s,
                                    className: `w-full py-3 rounded-xl font-bold text-base text-white transition-all disabled:opacity-100 relative overflow-hidden group flex items-center justify-center gap-2 ${s ? "bg-gradient-to-r from-gray-600 to-gray-700 cursor-not-allowed" : "bg-gradient-to-r from-[#0098EA] to-[#00D4FF] hover:from-[#0087D1] hover:to-[#00BFEA]"}`,
                                    "data-testid": "button-confirm-bet",
                                    children: [e.jsx("span", {
                                        children: d
                                    }), !s && e.jsx("div", {
                                        className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"
                                    })]
                                })
                            }
                            )()]
                        })
                    }) : ( () => {
                        const t = Yt.filter(p => p.status !== "used_in_bet")
                          , s = t.find(p => p.id === W) || null
                          , i = r === "ar" ? "راهن بالصاروخ" : r === "ru" ? "Ставка в ракете" : "Place bet in rocket"
                          , d = p => p.modelName || p.symbolEmoji || "Gift"
                          , b = e.jsx("div", {
                            className: "mt-4 pt-4 pb-8",
                            style: {
                                borderTop: "1px solid rgba(59, 130, 246, 0.2)"
                            },
                            children: e.jsxs("div", {
                                className: "text-center",
                                children: [e.jsxs("p", {
                                    className: "text-white/80 text-sm mb-3",
                                    children: [r === "ar" ? "ما عندك هدايا؟ سوّي إيداع عن طريق " : r === "ru" ? "Нет подарков? Пополните через " : "No gifts? Deposit them through ", e.jsx("button", {
                                        type: "button",
                                        onClick: openGiftBot,
                                        className: "text-blue-400 font-bold",
                                        children: r === "ar" ? "بوت الهدايا" : r === "ru" ? "бота подарков" : "our gift bot"
                                    })]
                                }), e.jsxs("button", {
                                    type: "button",
                                    onClick: openGiftBot,
                                    className: "text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 relative overflow-hidden group text-sm",
                                    style: {
                                        background: "linear-gradient(to right, #3b82f6, #06b6d4)"
                                    },
                                    "data-testid": "button-gift-deposit-bot",
                                    children: [e.jsxs("div", {
                                        className: "flex items-center justify-center gap-2",
                                        children: [e.jsx("svg", {
                                            className: "w-4 h-4",
                                            fill: "none",
                                            stroke: "currentColor",
                                            viewBox: "0 0 24 24",
                                            children: e.jsx("path", {
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                strokeWidth: 2,
                                                d: "M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                                            })
                                        }), e.jsx("span", {
                                            children: r === "ar" ? "افتح البوت" : r === "ru" ? "Открыть бота" : "Open bot"
                                        })]
                                    }), e.jsx("div", {
                                        className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-500"
                                    })]
                                })]
                            })
                        });
                        return t.length === 0 ? e.jsxs("div", {
                            className: "space-y-3",
                            children: [e.jsxs("div", {
                                style: {
                                    textAlign: "center",
                                    padding: "8px 0 0"
                                },
                                children: [e.jsx("div", {
                                    style: {
                                        color: "rgba(255,255,255,0.4)",
                                        fontSize: 13,
                                        marginBottom: 4
                                    },
                                    children: r === "ar" ? "لا توجد هدايا" : r === "ru" ? "Нет подарков" : "No gifts available"
                                }), e.jsx("div", {
                                    style: {
                                        color: "rgba(255,255,255,0.2)",
                                        fontSize: 11
                                    },
                                    children: r === "ar" ? "أرسل هدايا NFT للمراهنة بها" : r === "ru" ? "Отправьте NFT подарки для ставки" : "Send NFT gifts to bet with them"
                                })]
                            }), b]
                        }) : e.jsxs("div", {
                            className: "space-y-4",
                            children: [s && ( () => {
                                const p = s.backdropName || s.backdrop_name;
                                return e.jsxs("div", {
                                    className: "bg-[#2A2A2A] rounded-2xl p-4 border border-[#444444]/40 mb-2",
                                    children: [e.jsxs("div", {
                                        className: "flex items-center gap-4",
                                        children: [e.jsx("div", {
                                            className: "w-20 h-20 rounded-2xl flex-shrink-0 flex items-center justify-center overflow-hidden",
                                            style: _n(p, {
                                                background: "rgba(255,255,255,0.04)"
                                            }),
                                            children: s.imageData || s.image_data ? e.jsx("img", {
                                                src: s.imageData || s.image_data,
                                                alt: s.modelName || "",
                                                className: "w-full h-full object-contain"
                                            }) : e.jsx("span", {
                                                style: {
                                                    fontSize: 40,
                                                    lineHeight: 1
                                                },
                                                children: s.symbolEmoji || "🎁"
                                            })
                                        }), e.jsxs("div", {
                                            className: "flex-1 min-w-0",
                                            children: [e.jsx("h3", {
                                                className: "text-white font-medium text-base leading-tight break-words mb-1",
                                                children: d(s)
                                            }), p && e.jsx("div", {
                                                className: "mb-1",
                                                children: e.jsx(Gr, {
                                                    name: p,
                                                    size: "sm",
                                                    variant: "crash"
                                                })
                                            }), e.jsxs("div", {
                                                className: "flex items-center gap-2",
                                                children: [e.jsx("div", {
                                                    className: "w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center",
                                                    children: e.jsx(He, {
                                                        size: 16
                                                    })
                                                }), e.jsx("span", {
                                                    className: "text-blue-400 font-bold text-base",
                                                    children: Le(s.priceTON)
                                                })]
                                            })]
                                        })]
                                    }), e.jsx("div", {
                                        className: "mt-4",
                                        children: xs
                                    }), e.jsx("div", {
                                        className: "mt-3",
                                        children: e.jsxs("button", {
                                            type: "button",
                                            onClick: ba,
                                            className: "w-full py-3 rounded-xl font-bold text-base text-white transition-all relative overflow-hidden group flex items-center justify-center gap-2 bg-gradient-to-r from-[#0098EA] to-[#00D4FF] hover:from-[#0087D1] hover:to-[#00BFEA]",
                                            "data-testid": "button-confirm-bet",
                                            children: [e.jsx("span", {
                                                children: i
                                            }), e.jsx("div", {
                                                className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"
                                            })]
                                        })
                                    })]
                                })
                            }
                            )(), t.length > 1 && e.jsxs("div", {
                                className: "space-y-3",
                                children: [e.jsx("h4", {
                                    className: "text-white/60 text-sm font-medium",
                                    children: s ? r === "ar" ? "اختر هدية ثانية:" : r === "ru" ? "Выберите другой подарок:" : "Choose a different gift:" : r === "ar" ? "اختر هدية" : r === "ru" ? "Выберите подарок" : "Choose a gift"
                                }), e.jsx("div", {
                                    className: "overflow-y-auto overscroll-contain",
                                    style: {
                                        maxHeight: "35vh",
                                        touchAction: "pan-y",
                                        WebkitOverflowScrolling: "touch",
                                        paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 24px)"
                                    },
                                    children: e.jsx("div", {
                                        className: "grid grid-cols-3 gap-3",
                                        children: t.map(p => {
                                            const R = W === p.id
                                              , B = p.backdropName || p.backdrop_name;
                                            return e.jsxs("button", {
                                                type: "button",
                                                onClick: () => Q(p.id),
                                                className: `bg-[#2A2A2A] rounded-xl p-3 transition-all duration-300 border relative ${R ? "border-blue-500/60 bg-blue-500/10" : "border-[#444444]/40 hover:border-[#666666]"}`,
                                                children: [e.jsx("div", {
                                                    className: "absolute top-2 right-2 z-10",
                                                    children: e.jsxs("div", {
                                                        className: "flex items-center gap-1.5 px-2 py-1 rounded-lg bg-black/60 border border-white/10",
                                                        children: [e.jsx("span", {
                                                            className: "font-bold text-xs text-white",
                                                            children: Le(p.priceTON)
                                                        }), e.jsx(He, {
                                                            size: 12
                                                        })]
                                                    })
                                                }), e.jsx("div", {
                                                    className: "w-full aspect-square rounded-2xl mb-2 flex items-center justify-center overflow-hidden",
                                                    style: _n(B),
                                                    children: p.imageData || p.image_data ? e.jsx("img", {
                                                        src: p.imageData || p.image_data,
                                                        alt: p.modelName || "",
                                                        className: "w-full h-full object-contain"
                                                    }) : e.jsx("span", {
                                                        style: {
                                                            fontSize: 32,
                                                            lineHeight: 1
                                                        },
                                                        children: p.symbolEmoji || "🎁"
                                                    })
                                                }), e.jsx("p", {
                                                    className: "text-white text-xs font-medium leading-tight break-words text-center",
                                                    children: d(p)
                                                }), e.jsx("div", {
                                                    className: "mt-1 min-h-[22px] flex items-center justify-center",
                                                    children: B ? e.jsx(Gr, {
                                                        name: B,
                                                        size: "sm",
                                                        variant: "crash"
                                                    }) : null
                                                })]
                                            }, p.id)
                                        }
                                        )
                                    })
                                })]
                            })]
                        })
                    }
                    )()
                })]
            }, "bet-panel-stable")]
        }), e.jsx(Bo, {
            wonCash: D,
            wonRocketGift: $,
            language: r,
            onClearCash: he,
            onClearGift: X,
            onSellGift: ga,
            onBetGift: ya,
            giftBusy: Jt
        }), !Ft && e.jsx(zo, {
            language: r
        })]
    })
}
function Bn() {
    return Kr ? Promise.resolve() : (On || (On = (async () => {
        try {
            Kr = (await import("./confetti.module-C94ZD2ww.js")).default.create(void 0, {
                resize: !0,
                useWorker: !0
            })
        } catch {}
    }
    )()),
    On)
}

export function mount(node, props) {
    const root = to.createRoot(node)
    root.render(e.jsx(Do, props))
    return () => root.unmount()
}
