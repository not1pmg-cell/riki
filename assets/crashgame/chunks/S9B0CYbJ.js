import {
  q as zt,
  K as Pt,
  b as Ce,
  aV as fs,
  h as O,
  U as ct,
  aA as ps,
  a as xt,
  n as ut,
  Q as tn,
  R as en,
  T as Ue,
  V as nt,
  N as st,
  ah as sn,
  aO as nn,
  as as Le,
  G as rn,
  aW as Y,
  M as vt,
  P as on,
  ab as an,
  aX as ms,
  aM as ve,
  aY as cn,
  aZ as un,
  A as ln,
  $ as Pe,
  a_ as hn,
  H as gs,
  J as bs,
  a$ as ee,
  b0 as dn,
  aL as fn,
  I as Vt,
  aI as pn,
  E as Ne,
  _ as Wt,
  b1 as mn,
  aE as gn,
  e as Ie,
  u as he,
  b2 as bn,
  ac as yn,
  W as pt,
  az as ys,
  b3 as _n,
  b4 as En,
  b5 as Tn,
  b6 as An,
  Z as _s,
  b7 as Es,
  b8 as Cn,
  b9 as vn,
  ba as Nn,
  bb as In,
  bc as Rn,
  bd as Sn,
  be as On,
  bf as Bn,
  bg as wn,
  p as kn,
  c as Un,
  o as rt,
  d as Ln,
  s as Pn,
  r as Dn,
  f as Gn,
  F as Mn,
  bh as Fn,
  aT as jt,
  Y as J,
  aS as B,
} from "./CKaiJKcV.js";
import { B as Ts, l as De, p as ot } from "./Dsnyiu2v.js";
import {
  b as Hn,
  g as qn,
  i as xn,
  j as Rt,
  k as Vn,
  l as Wn,
  d as $n,
  n as Yn,
  o as Kn,
  a as Ge,
  p as Qn,
  c as zn,
} from "./DC3iYT2A.js";
import { i as jn } from "./Q8jml8EL.js";
function Jn(e, t) {
  if (t) {
    const s = document.body;
    (e.autofocus = !0),
      zt(() => {
        document.activeElement === s && e.focus();
      });
  }
}
let Me = !1;
function Xn() {
  Me ||
    ((Me = !0),
    document.addEventListener(
      "reset",
      (e) => {
        Promise.resolve().then(() => {
          if (!e.defaultPrevented) for (const t of e.target.elements) t.__on_r?.();
        });
      },
      { capture: !0 },
    ));
}
function Zn(e, t) {
  return t;
}
function ti(e, t, s) {
  for (var n = [], r = t.length, i, o = t.length, c = 0; c < r; c++) {
    let d = t[c];
    bs(
      d,
      () => {
        if (i) {
          if ((i.pending.delete(d), i.done.add(d), i.pending.size === 0)) {
            var l = e.outrogroups;
            de(ve(i.done)), l.delete(i), l.size === 0 && (e.outrogroups = null);
          }
        } else o -= 1;
      },
      !1,
    );
  }
  if (o === 0) {
    var a = n.length === 0 && s !== null;
    if (a) {
      var h = s,
        u = h.parentNode;
      fn(u), u.append(h), e.items.clear();
    }
    de(t, !a);
  } else (i = { pending: new Set(t), done: new Set() }), (e.outrogroups ??= new Set()).add(i);
}
function de(e, t = !0) {
  for (var s = 0; s < e.length; s++) Vt(e[s], t);
}
var Fe;
function ei(e, t, s, n, r, i = null) {
  var o = e,
    c = new Map(),
    a = (t & fs) !== 0;
  if (a) {
    var h = e;
    o = O ? ct(ps(h)) : h.appendChild(Pt());
  }
  O && xt();
  var u = null,
    d = an(() => {
      var g = s();
      return ms(g) ? g : g == null ? [] : ve(g);
    }),
    l,
    f = !0;
  function m() {
    (p.fallback = u),
      si(p, l, o, t, n),
      u !== null &&
        (l.length === 0
          ? (u.f & Y) === 0
            ? gs(u)
            : ((u.f ^= Y), yt(u, null, o))
          : bs(u, () => {
              u = null;
            }));
  }
  var y = Ce(() => {
      l = ut(d);
      var g = l.length;
      let E = !1;
      if (O) {
        var N = tn(o) === en;
        N !== (g === 0) && ((o = Ue()), ct(o), nt(!1), (E = !0));
      }
      for (var C = new Set(), T = rn, _ = on(), b = 0; b < g; b += 1) {
        O && st.nodeType === sn && st.data === nn && ((o = st), (E = !0), nt(!1));
        var v = l[b],
          R = n(v, b),
          A = f ? null : c.get(R);
        A
          ? (A.v && Le(A.v, v), A.i && Le(A.i, b), _ && T.skipped_effects.delete(A.e))
          : ((A = ni(c, f ? o : (Fe ??= Pt()), v, R, b, r, t, s)), f || (A.e.f |= Y), c.set(R, A)),
          C.add(R);
      }
      if (
        (g === 0 && i && !u && (f ? (u = vt(() => i(o))) : ((u = vt(() => i((Fe ??= Pt())))), (u.f |= Y))), O && g > 0 && ct(Ue()), !f)
      )
        if (_) {
          for (const [S, G] of c) C.has(S) || T.skipped_effects.add(G.e);
          T.oncommit(m), T.ondiscard(() => {});
        } else m();
      E && nt(!0), ut(d);
    }),
    p = { effect: y, items: c, outrogroups: null, fallback: u };
  (f = !1), O && (o = st);
}
function si(e, t, s, n, r) {
  var i = (n & dn) !== 0,
    o = t.length,
    c = e.items,
    a = e.effect.first,
    h,
    u = null,
    d,
    l = [],
    f = [],
    m,
    y,
    p,
    g;
  if (i)
    for (g = 0; g < o; g += 1)
      (m = t[g]), (y = r(m, g)), (p = c.get(y).e), (p.f & Y) === 0 && (p.nodes?.a?.measure(), (d ??= new Set()).add(p));
  for (g = 0; g < o; g += 1) {
    if (((m = t[g]), (y = r(m, g)), (p = c.get(y).e), e.outrogroups !== null))
      for (const A of e.outrogroups) A.pending.delete(p), A.done.delete(p);
    if ((p.f & Y) !== 0)
      if (((p.f ^= Y), p === a)) yt(p, null, s);
      else {
        var E = u ? u.next : a;
        p === e.effect.last && (e.effect.last = p.prev),
          p.prev && (p.prev.next = p.next),
          p.next && (p.next.prev = p.prev),
          Q(e, u, p),
          Q(e, p, E),
          yt(p, E, s),
          (u = p),
          (l = []),
          (f = []),
          (a = u.next);
        continue;
      }
    if (((p.f & ee) !== 0 && (gs(p), i && (p.nodes?.a?.unfix(), (d ??= new Set()).delete(p))), p !== a)) {
      if (h !== void 0 && h.has(p)) {
        if (l.length < f.length) {
          var N = f[0],
            C;
          u = N.prev;
          var T = l[0],
            _ = l[l.length - 1];
          for (C = 0; C < l.length; C += 1) yt(l[C], N, s);
          for (C = 0; C < f.length; C += 1) h.delete(f[C]);
          Q(e, T.prev, _.next), Q(e, u, T), Q(e, _, N), (a = N), (u = _), (g -= 1), (l = []), (f = []);
        } else h.delete(p), yt(p, a, s), Q(e, p.prev, p.next), Q(e, p, u === null ? e.effect.first : u.next), Q(e, u, p), (u = p);
        continue;
      }
      for (l = [], f = []; a !== null && a !== p; ) (h ??= new Set()).add(a), f.push(a), (a = a.next);
      if (a === null) continue;
    }
    (p.f & Y) === 0 && l.push(p), (u = p), (a = p.next);
  }
  if (e.outrogroups !== null) {
    for (const A of e.outrogroups) A.pending.size === 0 && (de(ve(A.done)), e.outrogroups?.delete(A));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (a !== null || h !== void 0) {
    var b = [];
    if (h !== void 0) for (p of h) (p.f & ee) === 0 && b.push(p);
    for (; a !== null; ) (a.f & ee) === 0 && a !== e.fallback && b.push(a), (a = a.next);
    var v = b.length;
    if (v > 0) {
      var R = (n & fs) !== 0 && o === 0 ? s : null;
      if (i) {
        for (g = 0; g < v; g += 1) b[g].nodes?.a?.measure();
        for (g = 0; g < v; g += 1) b[g].nodes?.a?.fix();
      }
      ti(e, b, R);
    }
  }
  i &&
    zt(() => {
      if (d !== void 0) for (p of d) p.nodes?.a?.apply();
    });
}
function ni(e, t, s, n, r, i, o, c) {
  var a = (o & cn) !== 0 ? ((o & un) === 0 ? ln(s, !1, !1) : Pe(s)) : null,
    h = (o & hn) !== 0 ? Pe(r) : null;
  return {
    v: a,
    i: h,
    e: vt(
      () => (
        i(t, a ?? s, h ?? r, c),
        () => {
          e.delete(n);
        }
      ),
    ),
  };
}
function yt(e, t, s) {
  if (e.nodes)
    for (var n = e.nodes.start, r = e.nodes.end, i = t && (t.f & Y) === 0 ? t.nodes.start : s; n !== null; ) {
      var o = pn(n);
      if ((i.before(n), n === r)) return;
      n = o;
    }
}
function Q(e, t, s) {
  t === null ? (e.effect.first = s) : (t.next = s), s === null ? (e.effect.last = t) : (s.prev = t);
}
function ii(e, t, s, n, r) {
  O && xt();
  var i = t.$$slots?.[s],
    o = !1;
  i === !0 && ((i = t.children), (o = !0)), i === void 0 || i(e, o ? () => n : n);
}
function $o(e, t, ...s) {
  var n = new Ts(e);
  Ce(() => {
    const r = t() ?? null;
    n.ensure(r, r && ((i) => r(i, ...s)));
  }, Ne);
}
const ri = () => performance.now(),
  $ = { tick: (e) => requestAnimationFrame(e), now: () => ri(), tasks: new Set() };
function As() {
  const e = $.now();
  $.tasks.forEach((t) => {
    t.c(e) || ($.tasks.delete(t), t.f());
  }),
    $.tasks.size !== 0 && $.tick(As);
}
function oi(e) {
  let t;
  return (
    $.tasks.size === 0 && $.tick(As),
    {
      promise: new Promise((s) => {
        $.tasks.add((t = { c: e, f: s }));
      }),
      abort() {
        $.tasks.delete(t);
      },
    }
  );
}
function St(e, t) {
  ys(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function ai(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1
    ? t[0]
    : t[0] +
        t
          .slice(1)
          .map((s) => s[0].toUpperCase() + s.slice(1))
          .join("");
}
function He(e) {
  const t = {},
    s = e.split(";");
  for (const n of s) {
    const [r, i] = n.split(":");
    if (!r || i === void 0) break;
    const o = ai(r.trim());
    t[o] = i.trim();
  }
  return t;
}
const ci = (e) => e;
let Cs = null;
function qe(e) {
  Cs = e;
}
function Yo(e, t, s) {
  var n = Cs ?? Wt,
    r = n.nodes,
    i,
    o,
    c,
    a = null;
  (r.a ??= {
    element: e,
    measure() {
      i = this.element.getBoundingClientRect();
    },
    apply() {
      if (
        (c?.abort(),
        (o = this.element.getBoundingClientRect()),
        i.left !== o.left || i.right !== o.right || i.top !== o.top || i.bottom !== o.bottom)
      ) {
        const h = t()(this.element, { from: i, to: o }, s?.());
        c = $t(this.element, h, void 0, 1, () => {
          c?.abort(), (c = void 0);
        });
      }
    },
    fix() {
      if (!e.getAnimations().length) {
        var { position: h, width: u, height: d } = getComputedStyle(e);
        if (h !== "absolute" && h !== "fixed") {
          var l = e.style;
          (a = { position: l.position, width: l.width, height: l.height, transform: l.transform }),
            (l.position = "absolute"),
            (l.width = u),
            (l.height = d);
          var f = e.getBoundingClientRect();
          if (i.left !== f.left || i.top !== f.top) {
            var m = `translate(${i.left - f.left}px, ${i.top - f.top}px)`;
            l.transform = l.transform ? `${l.transform} ${m}` : m;
          }
        }
      }
    },
    unfix() {
      if (a) {
        var h = e.style;
        (h.position = a.position), (h.width = a.width), (h.height = a.height), (h.transform = a.transform);
      }
    },
  }),
    (r.a.element = e);
}
function Ko(e, t, s, n) {
  var r = (e & _n) !== 0,
    i = (e & En) !== 0,
    o = r && i,
    c = (e & bn) !== 0,
    a = o ? "both" : r ? "in" : "out",
    h,
    u = t.inert,
    d = t.style.overflow,
    l,
    f;
  function m() {
    return ys(() => (h ??= s()(t, n?.() ?? {}, { direction: a })));
  }
  var y = {
      is_global: c,
      in() {
        if (((t.inert = u), !r)) {
          f?.abort(), f?.reset?.();
          return;
        }
        i || l?.abort(),
          St(t, "introstart"),
          (l = $t(t, m(), f, 1, () => {
            St(t, "introend"), l?.abort(), (l = h = void 0), (t.style.overflow = d);
          }));
      },
      out(N) {
        if (!i) {
          N?.(), (h = void 0);
          return;
        }
        (t.inert = !0),
          St(t, "outrostart"),
          (f = $t(t, m(), l, 0, () => {
            St(t, "outroend"), N?.();
          }));
      },
      stop: () => {
        l?.abort(), f?.abort();
      },
    },
    p = Wt;
  if (((p.nodes.t ??= []).push(y), r && Hn)) {
    var g = c;
    if (!g) {
      for (var E = p.parent; E && (E.f & Ne) !== 0; ) for (; (E = E.parent) && (E.f & mn) === 0; );
      g = !E || (E.f & gn) !== 0;
    }
    g &&
      Ie(() => {
        he(() => y.in());
      });
  }
}
function $t(e, t, s, n, r) {
  var i = n === 1;
  if (yn(t)) {
    var o,
      c = !1;
    return (
      zt(() => {
        if (!c) {
          var p = t({ direction: i ? "in" : "out" });
          o = $t(e, p, s, n, r);
        }
      }),
      {
        abort: () => {
          (c = !0), o?.abort();
        },
        deactivate: () => o.deactivate(),
        reset: () => o.reset(),
        t: () => o.t(),
      }
    );
  }
  if ((s?.deactivate(), !t?.duration)) return r(), { abort: pt, deactivate: pt, reset: pt, t: () => n };
  const { delay: a = 0, css: h, tick: u, easing: d = ci } = t;
  var l = [];
  if (i && s === void 0 && (u && u(0, 1), h)) {
    var f = He(h(0, 1));
    l.push(f, f);
  }
  var m = () => 1 - n,
    y = e.animate(l, { duration: a, fill: "forwards" });
  return (
    (y.onfinish = () => {
      y.cancel();
      var p = s?.t() ?? 1 - n;
      s?.abort();
      var g = n - p,
        E = t.duration * Math.abs(g),
        N = [];
      if (E > 0) {
        var C = !1;
        if (h)
          for (var T = Math.ceil(E / 16.666666666666668), _ = 0; _ <= T; _ += 1) {
            var b = p + g * d(_ / T),
              v = He(h(b, 1 - b));
            N.push(v), (C ||= v.overflow === "hidden");
          }
        C && (e.style.overflow = "hidden"),
          (m = () => {
            var R = y.currentTime;
            return p + g * d(R / E);
          }),
          u &&
            oi(() => {
              if (y.playState !== "running") return !1;
              var R = m();
              return u(R, 1 - R), !0;
            });
      }
      (y = e.animate(N, { duration: E, fill: "forwards" })),
        (y.onfinish = () => {
          (m = () => n), u?.(n, 1 - n), r();
        });
    }),
    {
      abort: () => {
        y && (y.cancel(), (y.effect = null), (y.onfinish = pt));
      },
      deactivate: () => {
        r = pt;
      },
      reset: () => {
        n === 0 && u?.(1, 0);
      },
      t: () => m(),
    }
  );
}
function ui(e, t, s, n, r, i) {
  let o = O;
  O && xt();
  var c = null;
  O && st.nodeType === Tn && ((c = st), xt());
  var a = O ? st : e,
    h = Wt,
    u = new Ts(a, !1);
  Ce(() => {
    const d = t() || null;
    var l = An;
    if (d === null) {
      u.ensure(null, null), Rt(!0);
      return;
    }
    return (
      u.ensure(d, (f) => {
        if (d) {
          if (((c = O ? c : document.createElementNS(l, d)), qn(c, c), n)) {
            O && xn(d) && c.append(document.createComment(""));
            var m = O ? ps(c) : c.appendChild(Pt());
            O && (m === null ? nt(!1) : ct(m)), qe(h), n(c, m), qe(null);
          }
          (Wt.nodes.end = c), f.before(c);
        }
        O && ct(f);
      }),
      Rt(!0),
      () => {
        d && Rt(!1);
      }
    );
  }, Ne),
    _s(() => {
      Rt(!0);
    }),
    o && (nt(!0), ct(a));
}
function li(e, t) {
  var s = void 0,
    n;
  Es(() => {
    s !== (s = t()) &&
      (n && (Vt(n), (n = null)),
      s &&
        (n = vt(() => {
          Ie(() => s(e));
        })));
  });
}
function vs(e) {
  var t,
    s,
    n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object")
    if (Array.isArray(e)) {
      var r = e.length;
      for (t = 0; t < r; t++) e[t] && (s = vs(e[t])) && (n && (n += " "), (n += s));
    } else for (s in e) e[s] && (n && (n += " "), (n += s));
  return n;
}
function hi() {
  for (var e, t, s = 0, n = "", r = arguments.length; s < r; s++) (e = arguments[s]) && (t = vs(e)) && (n && (n += " "), (n += t));
  return n;
}
function di(e) {
  return typeof e == "object" ? hi(e) : (e ?? "");
}
const xe = [
  ...` \t\n\r\f \v\uFEFF`,
];
function fi(e, t, s) {
  var n = e == null ? "" : "" + e;
  if ((t && (n = n ? n + " " + t : t), s)) {
    for (var r in s)
      if (s[r]) n = n ? n + " " + r : r;
      else if (n.length)
        for (var i = r.length, o = 0; (o = n.indexOf(r, o)) >= 0; ) {
          var c = o + i;
          (o === 0 || xe.includes(n[o - 1])) && (c === n.length || xe.includes(n[c]))
            ? (n = (o === 0 ? "" : n.substring(0, o)) + n.substring(c + 1))
            : (o = c);
        }
  }
  return n === "" ? null : n;
}
function Ve(e, t = !1) {
  var s = t ? " !important;" : ";",
    n = "";
  for (var r in e) {
    var i = e[r];
    i != null && i !== "" && (n += " " + r + ": " + i + s);
  }
  return n;
}
function se(e) {
  return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function pi(e, t) {
  if (t) {
    var s = "",
      n,
      r;
    if ((Array.isArray(t) ? ((n = t[0]), (r = t[1])) : (n = t), e)) {
      e = String(e)
        .replaceAll(/\s*\/\*.*?\*\/\s*/g, "")
        .trim();
      var i = !1,
        o = 0,
        c = !1,
        a = [];
      n && a.push(...Object.keys(n).map(se)), r && a.push(...Object.keys(r).map(se));
      var h = 0,
        u = -1;
      const y = e.length;
      for (var d = 0; d < y; d++) {
        var l = e[d];
        if (
          (c
            ? l === "/" && e[d - 1] === "*" && (c = !1)
            : i
              ? i === l && (i = !1)
              : l === "/" && e[d + 1] === "*"
                ? (c = !0)
                : l === '"' || l === "'"
                  ? (i = l)
                  : l === "("
                    ? o++
                    : l === ")" && o--,
          !c && i === !1 && o === 0)
        ) {
          if (l === ":" && u === -1) u = d;
          else if (l === ";" || d === y - 1) {
            if (u !== -1) {
              var f = se(e.substring(h, u).trim());
              if (!a.includes(f)) {
                l !== ";" && d++;
                var m = e.substring(h, d).trim();
                s += " " + m + ";";
              }
            }
            (h = d + 1), (u = -1);
          }
        }
      }
    }
    return n && (s += Ve(n)), r && (s += Ve(r, !0)), (s = s.trim()), s === "" ? null : s;
  }
  return e == null ? null : String(e);
}
function mi(e, t, s, n, r, i) {
  var o = e.__className;
  if (O || o !== s || o === void 0) {
    var c = fi(s, n, i);
    (!O || c !== e.getAttribute("class")) &&
      (c == null ? e.removeAttribute("class") : t ? (e.className = c) : e.setAttribute("class", c)),
      (e.__className = s);
  } else if (i && r !== i)
    for (var a in i) {
      var h = !!i[a];
      (r == null || h !== !!r[a]) && e.classList.toggle(a, h);
    }
  return i;
}
function ne(e, t = {}, s, n) {
  for (var r in s) {
    var i = s[r];
    t[r] !== i && (s[r] == null ? e.style.removeProperty(r) : e.style.setProperty(r, i, n));
  }
}
function gi(e, t, s, n) {
  var r = e.__style;
  if (O || r !== t) {
    var i = pi(t, n);
    (!O || i !== e.getAttribute("style")) && (i == null ? e.removeAttribute("style") : (e.style.cssText = i)), (e.__style = t);
  } else n && (Array.isArray(n) ? (ne(e, s?.[0], n[0]), ne(e, s?.[1], n[1], "important")) : ne(e, s, n));
  return n;
}
function fe(e, t, s = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!ms(t)) return Cn();
    for (var n of e.options) n.selected = t.includes(We(n));
    return;
  }
  for (n of e.options) {
    var r = We(n);
    if (vn(r, t)) {
      n.selected = !0;
      return;
    }
  }
  (!s || t !== void 0) && (e.selectedIndex = -1);
}
function bi(e) {
  var t = new MutationObserver(() => {
    fe(e, e.__value);
  });
  t.observe(e, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["value"] }),
    _s(() => {
      t.disconnect();
    });
}
function We(e) {
  return "__value" in e ? e.__value : e.value;
}
const mt = Symbol("class"),
  gt = Symbol("style"),
  Ns = Symbol("is custom element"),
  Is = Symbol("is html");
function yi(e) {
  if (O) {
    var t = !1,
      s = () => {
        if (!t) {
          if (((t = !0), e.hasAttribute("value"))) {
            var n = e.value;
            Yt(e, "value", null), (e.value = n);
          }
          if (e.hasAttribute("checked")) {
            var r = e.checked;
            Yt(e, "checked", null), (e.checked = r);
          }
        }
      };
    (e.__on_r = s), zt(s), Xn();
  }
}
function Qo(e, t) {
  var s = Jt(e);
  s.value === (s.value = t ?? void 0) || (e.value === t && (t !== 0 || e.nodeName !== "PROGRESS")) || (e.value = t ?? "");
}
function zo(e, t) {
  var s = Jt(e);
  s.checked !== (s.checked = t ?? void 0) && (e.checked = t);
}
function _i(e, t) {
  t ? e.hasAttribute("selected") || e.setAttribute("selected", "") : e.removeAttribute("selected");
}
function Yt(e, t, s, n) {
  var r = Jt(e);
  (O && ((r[t] = e.getAttribute(t)), t === "src" || t === "srcset" || (t === "href" && e.nodeName === "LINK"))) ||
    (r[t] !== (r[t] = s) &&
      (t === "loading" && (e[Bn] = s),
      s == null ? e.removeAttribute(t) : typeof s != "string" && Rs(e).includes(t) ? (e[t] = s) : e.setAttribute(t, s)));
}
function Ei(e, t, s, n, r = !1, i = !1) {
  if (O && r && e.tagName === "INPUT") {
    var o = e,
      c = o.type === "checkbox" ? "defaultChecked" : "defaultValue";
    c in s || yi(o);
  }
  var a = Jt(e),
    h = a[Ns],
    u = !a[Is];
  let d = O && h;
  d && nt(!1);
  var l = t || {},
    f = e.tagName === "OPTION";
  for (var m in t) m in s || (s[m] = null);
  s.class ? (s.class = di(s.class)) : s[mt] && (s.class = null), s[gt] && (s.style ??= null);
  var y = Rs(e);
  for (const _ in s) {
    let b = s[_];
    if (f && _ === "value" && b == null) {
      (e.value = e.__value = ""), (l[_] = b);
      continue;
    }
    if (_ === "class") {
      var p = e.namespaceURI === "http://www.w3.org/1999/xhtml";
      mi(e, p, b, n, t?.[mt], s[mt]), (l[_] = b), (l[mt] = s[mt]);
      continue;
    }
    if (_ === "style") {
      gi(e, b, t?.[gt], s[gt]), (l[_] = b), (l[gt] = s[gt]);
      continue;
    }
    var g = l[_];
    if (!(b === g && !(b === void 0 && e.hasAttribute(_)))) {
      l[_] = b;
      var E = _[0] + _[1];
      if (E !== "$$")
        if (E === "on") {
          const v = {},
            R = "$$" + _;
          let A = _.slice(2);
          var N = Kn(A);
          if ((Vn(A) && ((A = A.slice(0, -7)), (v.capture = !0)), !N && g)) {
            if (b != null) continue;
            e.removeEventListener(A, l[R], v), (l[R] = null);
          }
          if (b != null)
            if (N) (e[`__${A}`] = b), $n([A]);
            else {
              let S = function (G) {
                l[_].call(this, G);
              };
              l[R] = Wn(A, e, S, v);
            }
          else N && (e[`__${A}`] = void 0);
        } else if (_ === "style") Yt(e, _, b);
        else if (_ === "autofocus") Jn(e, !!b);
        else if (!h && (_ === "__value" || (_ === "value" && b != null))) e.value = e.__value = b;
        else if (_ === "selected" && f) _i(e, b);
        else {
          var C = _;
          u || (C = Yn(C));
          var T = C === "defaultValue" || C === "defaultChecked";
          if (b == null && !h && !T)
            if (((a[_] = null), C === "value" || C === "checked")) {
              let v = e;
              const R = t === void 0;
              if (C === "value") {
                let A = v.defaultValue;
                v.removeAttribute(C), (v.defaultValue = A), (v.value = v.__value = R ? A : null);
              } else {
                let A = v.defaultChecked;
                v.removeAttribute(C), (v.defaultChecked = A), (v.checked = R ? A : !1);
              }
            } else e.removeAttribute(_);
          else
            T || (y.includes(C) && (h || typeof b != "string"))
              ? ((e[C] = b), C in a && (a[C] = Rn))
              : typeof b != "function" && Yt(e, C, b);
        }
    }
  }
  return d && nt(!0), l;
}
function $e(e, t, s = [], n = [], r = [], i, o = !1, c = !1) {
  Nn(r, s, n, (a) => {
    var h = void 0,
      u = {},
      d = e.nodeName === "SELECT",
      l = !1;
    if (
      (Es(() => {
        var m = t(...a.map(ut)),
          y = Ei(e, h, m, i, o, c);
        l && d && "value" in m && fe(e, m.value);
        for (let g of Object.getOwnPropertySymbols(u)) m[g] || Vt(u[g]);
        for (let g of Object.getOwnPropertySymbols(m)) {
          var p = m[g];
          g.description === In && (!h || p !== h[g]) && (u[g] && Vt(u[g]), (u[g] = vt(() => li(e, () => p)))), (y[g] = p);
        }
        h = y;
      }),
      d)
    ) {
      var f = e;
      Ie(() => {
        fe(f, h.value, !0), bi(f);
      });
    }
    l = !0;
  });
}
function Jt(e) {
  return (e.__attributes ??= { [Ns]: e.nodeName.includes("-"), [Is]: e.namespaceURI === Sn });
}
var Ye = new Map();
function Rs(e) {
  var t = e.getAttribute("is") || e.nodeName,
    s = Ye.get(t);
  if (s) return s;
  Ye.set(t, (s = []));
  for (var n, r = e, i = Element.prototype; i !== r; ) {
    n = wn(r);
    for (var o in n) n[o].set && s.push(o);
    r = On(r);
  }
  return s;
}
const Ti = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
};
const Ai = (e) => {
  for (const t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
  return !1;
};
const Ke = (...e) =>
  e
    .filter((t, s, n) => !!t && t.trim() !== "" && n.indexOf(t) === s)
    .join(" ")
    .trim();
var Ci = Qn("<svg><!><!></svg>");
function jo(e, t) {
  const s = De(t, ["children", "$$slots", "$$events", "$$legacy"]),
    n = De(s, ["name", "color", "size", "strokeWidth", "absoluteStrokeWidth", "iconNode"]);
  kn(t, !1);
  let r = ot(t, "name", 8, void 0),
    i = ot(t, "color", 8, "currentColor"),
    o = ot(t, "size", 8, 24),
    c = ot(t, "strokeWidth", 8, 2),
    a = ot(t, "absoluteStrokeWidth", 8, !1),
    h = ot(t, "iconNode", 24, () => []);
  jn();
  var u = Ci();
  $e(u, (f, m, y) => ({ ...Ti, ...f, ...n, width: o(), height: o(), stroke: i(), "stroke-width": m, class: y }), [
    () => (Ai(n) ? void 0 : { "aria-hidden": "true" }),
    () => (rt(a()), rt(c()), rt(o()), he(() => (a() ? (Number(c()) * 24) / Number(o()) : c()))),
    () => (rt(Ke), rt(r()), rt(s), he(() => Ke("lucide-icon", "lucide", r() ? `lucide-${r()}` : "", s.class))),
  ]);
  var d = Ln(u);
  ei(d, 1, h, Zn, (f, m) => {
    var y = Mn(() => Fn(ut(m), 2));
    let p = () => ut(y)[0],
      g = () => ut(y)[1];
    var E = zn(),
      N = Gn(E);
    ui(N, p, !0, (C, T) => {
      $e(C, () => ({ ...g() }));
    }),
      Ge(f, E);
  });
  var l = Pn(d);
  ii(l, t, "default", {}), Dn(u), Ge(e, u), Un();
}
function Os() {
  return typeof window < "u" ? window.Telegram?.WebApp?.platform : void 0;
}
const ki = "Epic Gift",
  Ui = {
    PLACE_BET: "Place bet",
    PLACE_BET_IN_ROCKET: "Place Bet in Rocket",
    PLACE_TON_BET: "Place GRAM Bet",
    PLACE_TON_BET_AMOUNT: "Place {{amount}} GRAM Bet",
    CASHOUT: "Cash Out",
    CANCEL: "Cancel Bet",
    WAITING: "Waiting",
    SEND_GIFTS: "Send Gifts",
    SEND_GIFT: "Send Gift",
    OPEN_BOXES: "Open Boxes",
    CONTINUE: "Continue",
  },
  Li = {
    BET_AMOUNT: "Bet Amount",
    BALANCE: "Balance",
    AVAILABLE_BALANCE: "Available Balance",
    YOUR_BET: "Your Bet",
    CASHED_OUT_AT: "Cashed Out At",
    AUTO_CASHOUT: "Auto cashout",
    AUTO_MULTIPLIER: "Auto @{{value}}x",
    PLACING_BET: "Placing Bet...",
    SELLING: "Selling...",
    SELL: "Sell",
    KEEP: "Keep",
    ROCKET: "ROCKET",
    ROCKET_REWARD: "Rocket Reward!",
    BALANCE_REWARD: "Balance Reward",
    HOT: "HOT!",
    CHOOSE_DIFFERENT_GIFT: "Choose a different gift:",
    NO_GIFTS_AVAILABLE: "No Gifts Available",
    NO_GIFTS_DESCRIPTION: "Send gifts to your account to bet with them",
    AND_PLAY_CRASH: "and play Rocket",
    TO_USE_IN_CRASH: "to use them in Rocket",
    OPEN_BOXES_FOR_CRASH: "Open gift boxes to get gifts for Rocket",
    OR: "OR",
    VARIANT: "Variant",
    RANDOM: "Random",
    TOTAL_WIN: "Total win",
    GIFT_OF: "Gift {{current}} of {{total}}",
    BET: "BET",
    DEPOSITED: "Deposited",
    SEND_GIFTS_BOT_CTA: "Send gifts to @giftbackpack to use them in Rocket",
  },
  Pi = { GIFTS: "Gifts", TON: "GRAM" },
  Di = { BACKPACK: "Backpack", INVITE: "Invite", HOME: "Home", LEADERBOARD: "Leaderboard", EARN: "Earn" },
  Gi = {
    NO_PLAYERS_YET: "No Players Yet",
    WAITING: "Waiting for next round...",
    WAITING_SHORT: "Waiting...",
    RECONNECTING: "Reconnecting to game server…",
    CONNECTING: "Connecting to game server…",
    POOR_CONNECTION: "Poor connection, resyncing…",
  },
  Mi = { TON_AMOUNT: "GRAM amount", AUTO_CASHOUT_MULTIPLIER: "Auto cashout multiplier" },
  Fi = {
    CONNECTION_LOST: "Connection lost",
    FAILED_TO_CONNECT: "Failed to connect to game server",
    NOT_CONNECTED: "Not connected to game server",
    BETS_CLOSED: "Bets are closed for this round",
    GIFT_NOT_AVAILABLE: "Gift is not available",
    GIFT_LOCKED: "Gift is locked",
    FAILED_TO_PLACE_BET: "Failed to place bet",
    MINIMUM_BET: "Bet amount is below minimum",
    INSUFFICIENT_BALANCE: "Insufficient balance",
    MINIMUM_BET_AMOUNT: "Bet amount is below minimum",
    FAILED_TO_CASH_OUT: "Failed to cash out",
    NOT_LIVE: "Game is not live",
    NO_BET: "No active bet found",
    ALREADY_CASHED: "Already cashed out",
    FREEZE_WINDOW: "Too late to cash out",
    ROUND_ALREADY_CRASHED: "Round already crashed",
    NOT_CONNECTED_TO_GAME_SERVER: "Not connected to game server",
  },
  Hi = { NOT_CONNECTED: "Not connected to game server" },
  qi = { TITLE: "GRAPHICS", HIGH: "High", MEDIUM: "Medium", LOW: "Low" },
  xi = { APP_NAME: ki, ACTIONS: Ui, LABELS: Li, TABS: Pi, NAV: Di, STATUS: Gi, PLACEHOLDERS: Mi, ERROR: Fi, PVP: Hi, QUALITY: qi },
  Vi = "Epic Gift",
  Wi = {
    PLACE_BET: "Сделать ставку",
    PLACE_BET_IN_ROCKET: "Поставить в Ракетке",
    PLACE_TON_BET: "Поставить GRAM",
    PLACE_TON_BET_AMOUNT: "Поставить {{amount}} GRAM",
    CASHOUT: "Забрать",
    CANCEL: "Отменить ставку",
    WAITING: "Ожидание",
    SEND_GIFTS: "Отправить подарки",
    SEND_GIFT: "Отправить подарок",
    OPEN_BOXES: "Открыть кейсы",
    CONTINUE: "Продолжить",
  },
  $i = {
    BET_AMOUNT: "Сумма ставки",
    BALANCE: "Баланс",
    AVAILABLE_BALANCE: "Доступный баланс",
    YOUR_BET: "Ваша ставка",
    CASHED_OUT_AT: "Выведено на",
    AUTO_CASHOUT: "Авто вывод",
    AUTO_MULTIPLIER: "Авто @{{value}}x",
    PLACING_BET: "Размещение ставки...",
    SELLING: "Продажа...",
    SELL: "Продать",
    KEEP: "Оставить",
    ROCKET: "РАКЕТКА",
    ROCKET_REWARD: "Награда в Ракетке!",
    BALANCE_REWARD: "GRAM Баланс",
    HOT: "ХИТ!",
    CHOOSE_DIFFERENT_GIFT: "Выберите другой подарок:",
    NO_GIFTS_AVAILABLE: "Нет доступных подарков",
    NO_GIFTS_DESCRIPTION: "Отправьте подарки на свой аккаунт, чтобы делать ставки",
    AND_PLAY_CRASH: "и играй в Ракетку",
    TO_USE_IN_CRASH: "для игры в Ракетку",
    OPEN_BOXES_FOR_CRASH: "Откройте кейсы, чтобы получить подарки для Ракетки",
    OR: "ИЛИ",
    VARIANT: "Вариант",
    RANDOM: "Случайный",
    TOTAL_WIN: "Общий выигрыш",
    GIFT_OF: "Подарок {{current}} из {{total}}",
    BET: "BET",
    DEPOSITED: "Депозит",
    SEND_GIFTS_BOT_CTA: "Отправьте подарки на @giftbackpack для игры в Ракетку",
  },
  Yi = { GIFTS: "Подарки", TON: "GRAM" },
  Ki = { BACKPACK: "Инвентарь", INVITE: "Пригласить", HOME: "Главная", LEADERBOARD: "Рейтинг", EARN: "Награды" },
  Qi = {
    NO_PLAYERS_YET: "Игроков пока нет",
    WAITING: "Ожидание следующего раунда...",
    WAITING_SHORT: "Ожидание...",
    RECONNECTING: "Переподключение к серверу…",
    CONNECTING: "Подключение к серверу…",
    POOR_CONNECTION: "Плохое соединение, синхронизация…",
  },
  zi = { TON_AMOUNT: "Сумма GRAM", AUTO_CASHOUT_MULTIPLIER: "Множитель автовывода" },
  ji = {
    CONNECTION_LOST: "Соединение потеряно",
    FAILED_TO_CONNECT: "Не удалось подключиться к серверу",
    NOT_CONNECTED: "Нет подключения к серверу",
    BETS_CLOSED: "Ставки закрыты для этого раунда",
    GIFT_NOT_AVAILABLE: "Подарок недоступен",
    GIFT_LOCKED: "Подарок заблокирован",
    FAILED_TO_PLACE_BET: "Не удалось сделать ставку",
    MINIMUM_BET: "Сумма ставки ниже минимальной",
    INSUFFICIENT_BALANCE: "Недостаточно средств",
    MINIMUM_BET_AMOUNT: "Сумма ставки ниже минимальной",
    FAILED_TO_CASH_OUT: "Не удалось вывести",
    NOT_LIVE: "Игра не активна",
    NO_BET: "Активная ставка не найдена",
    ALREADY_CASHED: "Уже выведено",
    FREEZE_WINDOW: "Слишком поздно для вывода",
    ROUND_ALREADY_CRASHED: "Раунд уже завершён",
    NOT_CONNECTED_TO_GAME_SERVER: "Нет подключения к серверу",
  },
  Ji = { NOT_CONNECTED: "Нет подключения к серверу" },
  Xi = { TITLE: "ГРАФИКА", HIGH: "Высокая", MEDIUM: "Средняя", LOW: "Низкая" },
  Zi = { APP_NAME: Vi, ACTIONS: Wi, LABELS: $i, TABS: Yi, NAV: Ki, STATUS: Qi, PLACEHOLDERS: zi, ERROR: ji, PVP: Ji, QUALITY: Xi },
  tr = "Epic Gift",
  er = {
    PLACE_BET: "ثبت شرط",
    PLACE_BET_IN_ROCKET: "ثبت شرط در Rocket",
    PLACE_TON_BET: "ثبت شرط با GRAM",
    PLACE_TON_BET_AMOUNT: "ثبت شرط {{amount}} GRAM",
    CASHOUT: "برداشت",
    CANCEL: "لغو شرط",
    WAITING: "در انتظار",
    SEND_GIFTS: "ارسال هدایا",
    SEND_GIFT: "ارسال هدیه",
    OPEN_BOXES: "باز کردن جعبه‌ها",
    CONTINUE: "ادامه",
  },
  sr = {
    BET_AMOUNT: "مبلغ شرط",
    BALANCE: "موجودی",
    AVAILABLE_BALANCE: "موجودی قابل استفاده",
    YOUR_BET: "شرط شما",
    CASHED_OUT_AT: "ضریب برداشت",
    AUTO_CASHOUT: "برداشت خودکار",
    AUTO_MULTIPLIER: "خودکار @{{value}}x",
    PLACING_BET: "در حال ثبت شرط...",
    SELLING: "در حال فروش...",
    SELL: "فروش",
    KEEP: "نگه داشتن",
    ROCKET: "ROCKET",
    ROCKET_REWARD: "جایزهٔ Rocket!",
    BALANCE_REWARD: "جایزهٔ موجودی",
    HOT: "داغ!",
    CHOOSE_DIFFERENT_GIFT: "هدیهٔ دیگری انتخاب کنید:",
    NO_GIFTS_AVAILABLE: "هدیه‌ای موجود نیست",
    NO_GIFTS_DESCRIPTION: "برای شرط بستن با هدیه‌هایتان، آن‌ها را به حسابتان ارسال کنید",
    AND_PLAY_CRASH: "و Rocket بازی کنید",
    TO_USE_IN_CRASH: "برای استفاده در Rocket",
    OPEN_BOXES_FOR_CRASH: "برای دریافت هدیه جهت بازی Rocket، جعبه‌های هدیه را باز کنید",
    OR: "یا",
    VARIANT: "مدل",
    RANDOM: "تصادفی",
    TOTAL_WIN: "مجموع برد",
    GIFT_OF: "هدیهٔ {{current}} از {{total}}",
    BET: "شرط ببند",
    DEPOSITED: "واریزشده",
    SEND_GIFTS_BOT_CTA: "برای استفاده در Rocket، هدایا را به @giftbackpack ارسال کنید",
  },
  nr = { GIFTS: "هدایا", TON: "GRAM" },
  ir = { BACKPACK: "کوله‌پشتی", INVITE: "دعوت", HOME: "خانه", LEADERBOARD: "جدول رتبه‌بندی", EARN: "کسب درآمد" },
  rr = {
    NO_PLAYERS_YET: "هنوز بازیکنی نیست",
    WAITING: "در انتظار دور بعدی...",
    WAITING_SHORT: "در انتظار...",
    RECONNECTING: "اتصال مجدد به سرور بازی...",
    CONNECTING: "در حال اتصال به سرور بازی…",
    POOR_CONNECTION: "اتصال ضعیف است، همگام‌سازی مجدد...",
  },
  or = { TON_AMOUNT: "مقدار GRAM", AUTO_CASHOUT_MULTIPLIER: "ضریب برداشت خودکار" },
  ar = {
    CONNECTION_LOST: "اتصال قطع شد",
    FAILED_TO_CONNECT: "اتصال به سرور بازی ناموفق بود",
    NOT_CONNECTED: "به سرور بازی متصل نیستید",
    BETS_CLOSED: "شرط‌بندی برای این دور بسته شده است",
    GIFT_NOT_AVAILABLE: "هدیه در دسترس نیست",
    GIFT_LOCKED: "هدیه قفل شده است",
    FAILED_TO_PLACE_BET: "ثبت شرط ناموفق بود",
    MINIMUM_BET: "مبلغ شرط کمتر از حداقل است",
    INSUFFICIENT_BALANCE: "موجودی کافی نیست",
    MINIMUM_BET_AMOUNT: "مبلغ شرط کمتر از حداقل است",
    FAILED_TO_CASH_OUT: "برداشت وجه ناموفق بود",
    NOT_LIVE: "بازی در حال حاضر فعال نیست",
    NO_BET: "شرط فعالی پیدا نشد",
    ALREADY_CASHED: "قبلاً وجه را برداشت کرده‌اید",
    FREEZE_WINDOW: "برای برداشت وجه خیلی دیر شده است",
    ROUND_ALREADY_CRASHED: "راکت در این دور سقوط کرده است",
    NOT_CONNECTED_TO_GAME_SERVER: "به سرور بازی متصل نیستید",
  },
  cr = { NOT_CONNECTED: "به سرور بازی متصل نیستید" },
  ur = { TITLE: "گرافیک", HIGH: "زیاد", MEDIUM: "متوسط", LOW: "کم" },
  lr = { APP_NAME: tr, ACTIONS: er, LABELS: sr, TABS: nr, NAV: ir, STATUS: rr, PLACEHOLDERS: or, ERROR: ar, PVP: cr, QUALITY: ur },
  hr = "Epic Gift",
  dr = {
    PLACE_BET: "下注",
    PLACE_BET_IN_ROCKET: "在 Rocket 游戏中下注",
    PLACE_TON_BET: "使用 GRAM 下注",
    PLACE_TON_BET_AMOUNT: "下注 {{amount}} GRAM",
    CASHOUT: "兑现",
    CANCEL: "取消下注",
    WAITING: "等待中",
    SEND_GIFTS: "发送礼物",
    SEND_GIFT: "发送礼物",
    OPEN_BOXES: "开启宝箱",
    CONTINUE: "继续",
  },
  fr = {
    BET_AMOUNT: "下注金额",
    BALANCE: "余额",
    AVAILABLE_BALANCE: "可用余额",
    YOUR_BET: "你的下注",
    CASHED_OUT_AT: "兑现倍率",
    AUTO_CASHOUT: "自动兑现",
    AUTO_MULTIPLIER: "@{{value}}x 自动兑现",
    PLACING_BET: "下注中...",
    SELLING: "出售中...",
    SELL: "出售",
    KEEP: "保留",
    ROCKET: "ROCKET",
    ROCKET_REWARD: "Rocket 奖励！",
    BALANCE_REWARD: "余额奖励",
    HOT: "热门！",
    CHOOSE_DIFFERENT_GIFT: "选择其他礼物：",
    NO_GIFTS_AVAILABLE: "暂无可用礼物",
    NO_GIFTS_DESCRIPTION: "将礼物发送至你的账户，用于下注",
    AND_PLAY_CRASH: "并玩 Rocket 游戏",
    TO_USE_IN_CRASH: "用于 Rocket 游戏",
    OPEN_BOXES_FOR_CRASH: "开启宝箱，获取可用于 Rocket 游戏的礼物",
    OR: "或",
    VARIANT: "款式",
    RANDOM: "随机",
    TOTAL_WIN: "总赢取金额",
    GIFT_OF: "第 {{current}} 件礼物，共 {{total}} 件",
    BET: "下注",
    DEPOSITED: "已充值",
    SEND_GIFTS_BOT_CTA: "将礼物发送至 @giftbackpack，用于 Rocket 游戏",
  },
  pr = { GIFTS: "礼物", TON: "GRAM" },
  mr = { BACKPACK: "背包", INVITE: "邀请", HOME: "首页", LEADERBOARD: "排行榜", EARN: "任务" },
  gr = {
    NO_PLAYERS_YET: "暂无玩家",
    WAITING: "等待下一轮...",
    WAITING_SHORT: "等待中...",
    RECONNECTING: "正在重新连接游戏服务器…",
    CONNECTING: "正在连接游戏服务器…",
    POOR_CONNECTION: "连接不稳定，正在重新同步…",
  },
  br = { TON_AMOUNT: "GRAM 金额", AUTO_CASHOUT_MULTIPLIER: "自动兑现倍率" },
  yr = {
    CONNECTION_LOST: "连接已断开",
    FAILED_TO_CONNECT: "无法连接游戏服务器",
    NOT_CONNECTED: "未连接游戏服务器",
    BETS_CLOSED: "本轮下注已结束",
    GIFT_NOT_AVAILABLE: "礼物不可用",
    GIFT_LOCKED: "礼物已锁定",
    FAILED_TO_PLACE_BET: "下注失败",
    MINIMUM_BET: "下注金额低于最低限额",
    INSUFFICIENT_BALANCE: "余额不足",
    MINIMUM_BET_AMOUNT: "下注金额低于最低限额",
    FAILED_TO_CASH_OUT: "兑现失败",
    NOT_LIVE: "游戏尚未开始",
    NO_BET: "未找到有效下注",
    ALREADY_CASHED: "已兑现",
    FREEZE_WINDOW: "已错过兑现时机",
    ROUND_ALREADY_CRASHED: "本轮火箭已坠落",
    NOT_CONNECTED_TO_GAME_SERVER: "未连接游戏服务器",
  },
  _r = { NOT_CONNECTED: "未连接游戏服务器" },
  Er = { TITLE: "画质", HIGH: "高", MEDIUM: "中", LOW: "低" },
  Tr = { APP_NAME: hr, ACTIONS: dr, LABELS: fr, TABS: pr, NAV: mr, STATUS: gr, PLACEHOLDERS: br, ERROR: yr, PVP: _r, QUALITY: Er },
  Dt = { en: xi, ru: Zi, fa: lr, zh: Tr },
  me = Object.keys(Dt);
let Kt="en";
function Xe(e, t) {
  const s = t.split(".");
  let n = e;
  for (const r of s) {
    if (n == null || typeof n != "object") return;
    n = n[r];
  }
  return typeof n == "string" ? n : void 0;
}
function Cr(e, t) {
  const s = e.replace(/^(toasts|errors):/, ""),
    n = Dt[Kt] || Dt.en;
  let r = Xe(n, s);
  return (
    r === void 0 && Kt !== "en" && (r = Xe(Dt.en, s)),
    r === void 0
      ? s
          .replace(/[._]/g, " ")
          .toLowerCase()
          .replace(/^\w/, (o) => o.toUpperCase())
      : t
        ? r.replace(/\{\{(\w+)\}\}/g, (i, o) => {
            const c = t[o];
            return c != null ? String(c) : "";
          })
        : r
  );
}
const Io = Object.freeze({ collectionName: null, slug: null, num: null, model: null, backdrop: null, symbol: null, kind: "unknown" });
function te(e) {
  return typeof e == "object" && e !== null;
}
function U(e) {
  return typeof e == "string" && e.length > 0 ? e : null;
}
function qt(e) {
  if (typeof e == "number") return Number.isFinite(e) ? e : null;
  if (typeof e == "string" && e.trim() !== "") {
    const t = Number(e);
    return Number.isFinite(t) ? t : null;
  }
  return null;
}
function Lt(e, t) {
  return e ? (U(e[t]) ?? U(e[`${t}Name`])) : null;
}
function as(e) {
  return typeof e == "string" ? U(e) : te(e) ? U(e.name) : null;
}
function Et(e) {
  return te(e) ? e : null;
}
function $s(e, t) {
  return e === "deposited"
    ? "deposited"
    : e === "portals" || e === "portal"
      ? "portals"
      : e === "variant" || t
        ? "variant"
        : "unknown";
}
const cs = new WeakMap();
function Ro(e) {
  const t = U(e.kind);
  return {
    collectionName: U(e.collectionName),
    slug: U(e.slug),
    num: qt(e.num),
    model: U(e.model),
    backdrop: U(e.backdrop),
    symbol: U(e.symbol),
    kind: $s(t, !1),
  };
}
function So(e) {
  const t = Et(e.variant),
    s = Et(t?.attributes),
    n = Et(e.attributes),
    r = Et(e.giftAttributes),
    i = (h) => Lt(s, h) ?? Lt(n, h) ?? Lt(r, h) ?? Lt(e, h),
    o = qt(e.num),
    c = qt(n?.num) ?? qt(r?.num);
  let a = U(e.collectionName) ?? as(e.collection) ?? U(t?.collectionName) ?? as(t?.collection);
  return (
    !a && !("collectionName" in e) && !("collection" in e) && (a = U(e.name)),
    {
      collectionName: a,
      slug: U(e.slug) ?? (te(e.collection) ? U(e.collection.slug) : null),
      num: o ?? c,
      model: i("model"),
      backdrop: i("backdrop"),
      symbol: i("symbol"),
      kind: $s(U(e.giftType) ?? U(e.type), t !== null),
    }
  );
}
function Oo(e) {
  if (!te(e)) return Io;
  const t = cs.get(e);
  if (t) return t;
  const s = Et(e.visual),
    n = s ? Ro(s) : So(e);
  return cs.set(e, n), n;
}
const ke = B("OPEN"),
  Ys = B(1),
  Bo = B(void 0),
  wo = B(""),
  ko = B(void 0),
  Uo = B(void 0),
  Lo = B([]),
  lt = B(void 0),
  Ks = B(void 0),
  Po = B(0),
  Do = B(!1),
  Go = B([]),
  ue = B([]),
  us = B(!1),
  Qs = B("connecting"),
  At = B(!1),
  ls = B(void 0),
  zs = B([]),
  Mo = B(null);
jt([ke, lt], ([e, t]) => e === "OPEN" && (!t || t.status === "crashed" || t.status === "cashed_out"));
const ea = jt([ke, lt], ([e, t]) => e === "LIVE" && t?.status === "active");

let session
function Xo(){return session?.identity || {}}
function wi(){}
function Z(){return session}
function sa(){session.start()}
function na(){session?.stop()}
export function bindRocket(driver, locale) {
  Kt=Dt[locale]?locale:"en"
  session=driver
  const stores={phase:ke,multiplier:Ys,point:Bo,round:wo,open:ko,live:Uo,players:Lo,bet:lt,queued:Ks,balance:Po,loaded:Do,history:Go,catalog:zs,quality:Qs}
  for(const [store,value] of [[ke,"OPEN"],[Ys,1],[Bo,undefined],[wo,""],[ko,undefined],[Uo,undefined],[Lo,[]],[lt,undefined],[Ks,undefined],[Po,0],[Do,false],[Go,[]],[ue,[]],[us,false],[Qs,"connecting"],[At,false],[ls,undefined],[zs,[]],[Mo,null],[js,false],[Js,false],[Qt,[]],[Xs,0]])store.set(value)
  driver.publish = (values) => { if (session===driver) for (const [name,value] of Object.entries(values)) stores[name].set(value) }
  const visibility=()=>driver.overlay(J(js)||J(Js))
  const off=[js.subscribe(visibility),Js.subscribe(visibility)]
  return ()=>{ off.forEach(f=>f());driver.stop(); if(session===driver)session=null }
}
async function ia(e, t, s, n, r, i) {
  return Z().placeBet(e, t, s, n, r, i);
}
async function ra(e, t, s) {
  return Z().placeTonBet(e, t, s);
}
const Fo = 300;

async function oa(){
 const bet=J(lt)
 if(!bet?.betId||bet.status!=="active"||J(At))return
 const active=session
 ls.set(J(Ys));At.set(true)
 try{return await active.cashOut(bet.betId)}
 finally{if(session===active){At.set(false);ls.set(undefined)}}
}
async function aa() {
  return Z().cancelBet();
}
async function ca(e, t) {
  return Z().sellGift(e, t);
}
let le = !1;
async function ua() {
  if (le) return J(ue);
  (le = !0), us.set(!0);
  try {
    const t = await Z().getUserGifts();
    return ue.set(t), t;
  } catch (e) {
    return console.error("Failed to fetch user gifts:", e), ue.set([]), [];
  } finally {
    (le = !1), us.set(!1);
  }
}
const js = B(!1);
function la() {
  js.set(!0);
}
function ha() {
  js.set(!1);
}
const Js = B(!1),
  Qt = B([]),
  Xs = B(0);
function ds(e, t) {
  Qt.set(e), Xs.set(t), Js.set(!0);
}
function da(e) {
  const t = J(Qt).filter((s, n) => n !== e);
  if (t.length === 0) {
    Ho();
    return;
  }
  Qt.set(t);
}
function Ho() {
  Js.set(!1), Qt.set([]), Xs.set(0);
}
function fa() {
  const e = Z();
  return e.subscribeToCashout(async (t) => {
    if (!t.hasGiftReward) {
      ds([{ id: 0, name: "Balance Reward", slug: "grambalance01", price: t.winAmount, isBalanceReward: !0 }], t.winAmount);
      return;
    }
    if (!t.reward) return;
    const n = J(zs),
      i = [t.reward, ...(t.bonusReward ? [t.bonusReward] : [])].map((o) => {
        const c = o.slug;
        let a = n.find((u) => u?.slug === c);
        a || (a = n.find((u) => u?.collectionSlug === c));
        const h = a?.name || c.replace(/[-_]/g, " ").replace(/\b\w/g, (u) => u.toUpperCase());
        return {
          id: o.id,
          name: h,
          slug: c,
          collectionName: o.collectionName || a?.collectionName || null,
          price: o.priceTon,
          attributes: o.attributes || o.giftAttributes,
          visual: o.visual ? Oo(o) : null,
          isBalanceReward: !1,
          userGiftId: o.id || void 0,
          giftType: o.giftType || "unboxed",
          num: o.num || null,
        };
      });
    if (i.some((o) => !o.userGiftId))
      try {
        await new Promise((a) => setTimeout(a, 500));
        const o = await e.getUserGifts(),
          c = new Set(i.map((a) => a.userGiftId).filter(Boolean));
        for (const a of i) {
          if (a.userGiftId) continue;
          const h = o.filter((l) => l.slug === a.slug && !c.has(l.id));
          h.sort((l, f) => (f.id || 0) - (l.id || 0));
          const u = a.attributes;
          let d = h.find((l) => {
            if (!u) return !0;
            const f = l.attributes || l.variant?.attributes;
            return u.model !== null && u.model !== void 0 ? f?.model === u.model : !0;
          });
          !d && h.length > 0 && (d = h[0]), d?.id && ((a.userGiftId = d.id), c.add(d.id));
        }
      } catch (o) {
        console.error("Failed to fetch gift from inventory:", o);
      }
    ds(i, t.payoutAmountTon || t.winAmount);
  });
}
export {
  Uo as $,
  Qo as A,
  zo as B,
  ua as C,
  ue as D,
  us as E,
  ra as F,
  Po as G,
  ia as H,
  jo as I,
  Qt as J,
  Ho as K,
  Xs as L,
  da as M,
  ca as N,
  Xo as O,
  oa as P,
  aa as Q,
  la as R,
  ea as S,
  wo as T,
  sa as U,
  fa as V,
  na as W,
  ha as X,
  Do as Y,
  Bo as Z,
  Ys as _,
  gi as a,
  zs as a0,
  Lo as a1,
  Qs as a2,
  Go as a3,
  ls as a4,
  mi as b,
  wi as c,
  $o as d,
  ei as e,
  ke as f,
  Os as g,
  At as h,
  Zn as i,
  js as j,


  Yt as m,

  $ as o,
  oi as p,
  Ks as q,
  Js as r,
  ii as s,
  Cr as t,
  lt as u,
  Ko as v,
  Yo as w,
  Oo as x,
  Mo as y,
  yi as z,
};
