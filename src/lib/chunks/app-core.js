const __postInc = (g, s, d) => { const v = g(); s(v + d); return v; };
const __preInc = (g, s, d) => { const v = g() + d; s(v); return v; };
import { set_hasRequiredEventemitter3 } from './vendor-three-core.js';
// app-core — reconstructed from messenger.abeto.co bundle (Vite chunk App3D-DwM1eiaC.js)
import { Audio, AudioContext, AudioListener, Box3, FileLoader, PositionalAudio, Raycaster, SRGBColorSpace, Sphere, Vector2, Vector3, eventemitter3, getDefaultExportFromCjs, hasRequiredEventemitter3 } from './vendor-three-core.js';
import { Gr } from './vendor-tween.js';
import { Ee, L, Ye, oe, ze } from './vendor-svelte-runtime.js';
import { SVGLoader } from './vendor-svgloader.js';
import { FullScreenQuad$1, plane, planeInteraction, triangle$2 } from './vendor-ktx2-gltf.js';

function requireEventemitter3() {
  return (
    hasRequiredEventemitter3 ||
      ((set_hasRequiredEventemitter3(1)),
      (function (r) {
        var e = Object.prototype.hasOwnProperty,
          i = "~";
        function s() {}
        Object.create &&
          ((s.prototype = Object.create(null)), new s().__proto__ || (i = !1));
        function a(h, d, p) {
          ((this.fn = h), (this.context = d), (this.once = p || !1));
        }
        function o(h, d, p, f, _) {
          if (typeof p != "function")
            throw new TypeError("The listener must be a function");
          var x = new a(p, f || h, _),
            b = i ? i + d : d;
          return (
            h._events[b]
              ? h._events[b].fn
                ? (h._events[b] = [h._events[b], x])
                : h._events[b].push(x)
              : ((h._events[b] = x), h._eventsCount++),
            h
          );
        }
        function l(h, d) {
          --h._eventsCount === 0 ? (h._events = new s()) : delete h._events[d];
        }
        function c() {
          ((this._events = new s()), (this._eventsCount = 0));
        }
        ((c.prototype.eventNames = function () {
          var d = [],
            p,
            f;
          if (this._eventsCount === 0) return d;
          for (f in (p = this._events))
            e.call(p, f) && d.push(i ? f.slice(1) : f);
          return Object.getOwnPropertySymbols
            ? d.concat(Object.getOwnPropertySymbols(p))
            : d;
        }),
          (c.prototype.listeners = function (d) {
            var p = i ? i + d : d,
              f = this._events[p];
            if (!f) return [];
            if (f.fn) return [f.fn];
            for (var _ = 0, x = f.length, b = new Array(x); _ < x; _++)
              b[_] = f[_].fn;
            return b;
          }),
          (c.prototype.listenerCount = function (d) {
            var p = i ? i + d : d,
              f = this._events[p];
            return f ? (f.fn ? 1 : f.length) : 0;
          }),
          (c.prototype.emit = function (d, p, f, _, x, b) {
            var T = i ? i + d : d;
            if (!this._events[T]) return !1;
            var M = this._events[T],
              w = arguments.length,
              D,
              R;
            if (M.fn) {
              switch ((M.once && this.removeListener(d, M.fn, void 0, !0), w)) {
                case 1:
                  return (M.fn.call(M.context), !0);
                case 2:
                  return (M.fn.call(M.context, p), !0);
                case 3:
                  return (M.fn.call(M.context, p, f), !0);
                case 4:
                  return (M.fn.call(M.context, p, f, _), !0);
                case 5:
                  return (M.fn.call(M.context, p, f, _, x), !0);
                case 6:
                  return (M.fn.call(M.context, p, f, _, x, b), !0);
              }
              for (R = 1, D = new Array(w - 1); R < w; R++)
                D[R - 1] = arguments[R];
              M.fn.apply(M.context, D);
            } else {
              var P = M.length,
                U;
              for (R = 0; R < P; R++)
                switch (
                  (M[R].once && this.removeListener(d, M[R].fn, void 0, !0), w)
                ) {
                  case 1:
                    M[R].fn.call(M[R].context);
                    break;
                  case 2:
                    M[R].fn.call(M[R].context, p);
                    break;
                  case 3:
                    M[R].fn.call(M[R].context, p, f);
                    break;
                  case 4:
                    M[R].fn.call(M[R].context, p, f, _);
                    break;
                  default:
                    if (!D)
                      for (U = 1, D = new Array(w - 1); U < w; U++)
                        D[U - 1] = arguments[U];
                    M[R].fn.apply(M[R].context, D);
                }
            }
            return !0;
          }),
          (c.prototype.on = function (d, p, f) {
            return o(this, d, p, f, !1);
          }),
          (c.prototype.once = function (d, p, f) {
            return o(this, d, p, f, !0);
          }),
          (c.prototype.removeListener = function (d, p, f, _) {
            var x = i ? i + d : d;
            if (!this._events[x]) return this;
            if (!p) return (l(this, x), this);
            var b = this._events[x];
            if (b.fn)
              b.fn === p &&
                (!_ || b.once) &&
                (!f || b.context === f) &&
                l(this, x);
            else {
              for (var T = 0, M = [], w = b.length; T < w; T++)
                (b[T].fn !== p ||
                  (_ && !b[T].once) ||
                  (f && b[T].context !== f)) &&
                  M.push(b[T]);
              M.length
                ? (this._events[x] = M.length === 1 ? M[0] : M)
                : l(this, x);
            }
            return this;
          }),
          (c.prototype.removeAllListeners = function (d) {
            var p;
            return (
              d
                ? ((p = i ? i + d : d), this._events[p] && l(this, p))
                : ((this._events = new s()), (this._eventsCount = 0)),
              this
            );
          }),
          (c.prototype.off = c.prototype.removeListener),
          (c.prototype.addListener = c.prototype.on),
          (c.prefixed = i),
          (c.EventEmitter = c),
          (r.exports = c));
      })(eventemitter3)),
    eventemitter3.exports
  );
}
var eventemitter3Exports = requireEventemitter3();
const EventEmitter = getDefaultExportFromCjs(eventemitter3Exports);
let events = null;
window.__webgl && window.__webgl.events
  ? (events = window.__webgl.events)
  : (events = new EventEmitter());
const events$1 = events,
  math = {
    TWO_PI: Math.PI * 2,
    HALF_PI: Math.PI * 0.5,
    DEG2RAD: Math.PI / 180,
    RAD2DEG: 180 / Math.PI,
    degrees(r) {
      return r * this.RAD2DEG;
    },
    radians(r) {
      return r * this.DEG2RAD;
    },
    clamp(r, e = 0, i = 1) {
      return Math.max(e, Math.min(i, r));
    },
    lerp(r, e, i) {
      return (1 - i) * r + i * e;
    },
    mix(r, e, i) {
      return this.lerp(r, e, i);
    },
    deltaRatio() {
      return renderInfo.ratio;
    },
    lerpCoefFPS(r) {
      return this.damp(r, renderInfo.ratio);
    },
    lerpFPS(r, e, i) {
      return this.lerp(r, e, this.lerpCoefFPS(i));
    },
    lerpFPSLimited(r, e, i, s = 1 / 0) {
      const a = this.lerpFPS(r, e, i),
        o = s * renderInfo.ratio,
        l = this.clamp(a - r, -o, o);
      return r + l;
    },
    damp(r, e) {
      return 1 - Math.exp(Math.log(1 - r) * e);
    },
    frictionFPS(r) {
      return this.friction(r, renderInfo.ratio);
    },
    friction(r, e) {
      return Math.exp(Math.log(r) * e);
    },
    efit(r, e, i, s, a) {
      return s + ((r - e) * (a - s)) / (i - e);
    },
    fit(r, e, i, s, a) {
      return this.efit(
        this.clamp(r, Math.min(e, i), Math.max(e, i)),
        e,
        i,
        s,
        a,
      );
    },
    fit01(r, e, i) {
      return this.fit(r, 0, 1, e, i);
    },
    fit10(r, e, i) {
      return this.fit(r, 1, 0, e, i);
    },
    fit11(r, e, i) {
      return this.fit(r, -1, 1, e, i);
    },
    step(r, e) {
      return e < r ? 0 : 1;
    },
    linearstep(r, e, i) {
      return this.clamp((i - r) / (e - r), 0, 1);
    },
    smoothstep(r, e, i) {
      const s = this.linearstep(r, e, i);
      return s * s * (3 - 2 * s);
    },
    smootherstep(r, e, i) {
      const s = this.linearstep(r, e, i);
      return s * s * s * (s * (s * 6 - 15) + 10);
    },
    parabola(r, e) {
      return Math.pow(4 * r * (1 - r), e);
    },
    pcurve(r, e, i) {
      return (
        (Math.pow(e + i, e + i) / (Math.pow(e, e) * Math.pow(i, i))) *
        Math.pow(r, e) *
        Math.pow(1 - r, i)
      );
    },
    falloff(r, e, i, s, a) {
      const o = s * Math.sign(i - e),
        l = this.mix(e - o, i, a);
      return this.linearstep(l + o, l, r);
    },
    falloffsmooth(r, e, i, s, a) {
      const o = s * Math.sign(i - e),
        l = this.mix(e - o, i, a);
      return this.smoothstep(l + o, l, r);
    },
    round(r, e = 0) {
      const i = Math.pow(10, e);
      return Math.round(r * i) / i;
    },
    isPowerOfTwo(r) {
      return (r & (r - 1)) === 0 && r !== 0;
    },
    ceilPowerOfTwo(r) {
      return Math.pow(2, Math.ceil(Math.log(r) / Math.LN2));
    },
    floorPowerOfTwo(r) {
      return Math.pow(2, Math.floor(Math.log(r) / Math.LN2));
    },
    makeAnglePositive(r) {
      const e = r % this.TWO_PI;
      return e < 0 ? this.TWO_PI + e : e;
    },
    getShortestRotationAngle(r, e) {
      const i = this.makeAnglePositive(r);
      let s = this.makeAnglePositive(e);
      return (
        Math.abs(s - i) > Math.PI &&
          (s > i ? (s -= this.TWO_PI) : (s += this.TWO_PI)),
        r + s - i
      );
    },
    latLonTo3D(r, e, i) {
      const s = this.HALF_PI - this.radians(r),
        a = this.radians(e);
      return {
        x: i * Math.sin(s) * Math.sin(a),
        y: i * Math.cos(s),
        z: i * Math.sin(s) * Math.cos(a),
      };
    },
    getTextureSizeParticles(r = 4, e = 1) {
      return Math.max(Math.ceil(Math.sqrt(r * e) / e) * e, e);
    },
    uidAlphabet:
      "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict",
    uid(r = 21) {
      let e = "",
        i = r | 0;
      for (; i--;) e += this.uidAlphabet[(Math.random() * 64) | 0];
      return e;
    },
  };
window.requestIdleCallback ||
  ((window.requestIdleCallback = function (r) {
    return setTimeout(() => {
      const e = performance.now();
      r({
        didTimeout: !1,
        timeRemaining: () => Math.max(0, 5 - (performance.now() - e)),
      });
    }, 16);
  }),
  (window.cancelIdleCallback = function (r) {
    clearTimeout(r);
  }));
let _idle = null;
const idleCbs = [],
  idleTick = (r) => {
    idleCbs.length > 0
      ? (_idle = requestIdleCallback(idleTick))
      : (_idle = null);
    for (let e = idleCbs.length - 1; e > -1 && r.timeRemaining() > 0; e--)
      idleCbs[e](r);
  };
function addToIdle(r) {
  (idleCbs.push(r), _idle === null && (_idle = requestIdleCallback(idleTick)));
}
function removeFromIdle(r) {
  const e = idleCbs.indexOf(r);
  e > -1 && idleCbs.splice(e, 1);
}
const miscutils = {
  debounce(r, e) {
    let i = null;
    return (...s) => {
      (clearTimeout(i), (i = setTimeout(() => r(...s), e)));
    };
  },
  deferred() {
    let r = null,
      e = null;
    const i = new Promise((s, a) => {
      ((r = s), (e = a));
    });
    return ((i.resolve = r), (i.reject = e), i);
  },
  wait(r, e = !1) {
    return new Promise((i) => {
      const s = "prerender";
      if (typeof r == "number")
        if (e === !0) {
          const a = renderInfo.frame,
            o = () => {
              renderInfo.frame - a >= r && (events$1.off(s, o), i());
            };
          events$1.on(s, o);
        } else createDelayedCall(r, i);
      else if (r && typeof e == "string") {
        const a = () => {
          r[e] !== void 0 && (events$1.off(s, a), i());
        };
        events$1.on(s, a);
      } else (console.warn("invalid wait"), i());
    });
  },
  nextFrame(r) {
    return new Promise((e) => {
      createDelayedCall(0, () => {
        e(r == null ? void 0 : r());
      });
    });
  },
  nextIdle(r) {
    return new Promise((e) => {
      const i = () => {
        (removeFromIdle(i), e(r == null ? void 0 : r()));
      };
      addToIdle(i);
    });
  },
  taskIdle(r, e = 2, i = 10) {
    return new Promise((s) => {
      const a = performance.now();
      let o = !1;
      const l = () => {
          (removeFromIdle(c), (o = !0), s());
        },
        c = (h) => {
          const d = performance.now();
          let p = d,
            f = -1;
          for (; !o && f < e && h.timeRemaining() > 0;)
            (r == null || r(l), (p = performance.now()), (f = p - d));
          !o &&
            p - a > i * 1e3 &&
            (console.warn("An idle task took too long to complete, aborting."),
            l());
        };
      addToIdle(c);
    });
  },
  hasRunThisFrame(r) {
    if (!r) throw new Error("hasRunThisFrame requires an object");
    const e = r.___lastTimeFired;
    return (
      (r.___lastTimeFired = renderInfo.time),
      e ? e === renderInfo.time : !1
    );
  },
  loadJson(r) {
    return fetch(r)
      .then((e) => e.json())
      .catch(() => console.log(`Load of ${r} failed.`));
  },
  preload(r = [], e) {
    if (!(r && r.length)) return (e == null || e(1), Promise.resolve());
    const i = [...new Set(r)],
      s = i.length;
    let a = 0;
    const o = async (l) => {
      try {
        const h = await fetch(l);
        h.ok && (await h.blob());
      } catch (h) {
        console.warn(`${h} ${l}`);
      }
      const c = ++a / s;
      e == null || e(c);
    };
    return Promise.all(i.map((l) => o(l)));
  },
};
let ticker = Gr;
const t$1 = new ticker(),
  renderInfo = Object.defineProperties(
    {},
    {
      time: { get: () => t$1._time },
      delta: { get: () => t$1._delta },
      frame: { get: () => t$1._frame },
      averageFPS: { get: () => t$1._averageFPS },
      maxFPS: { get: () => t$1._maxFPS },
      ratio: { get: () => t$1._ratio },
    },
  ),
  noop$2 = () => {};
var Mn, mn, Ds, Rs, Ps, In, gn, Ri, Ls, Bn;
class animation {
  constructor({
    delay: e = 0,
    onStart: i = noop$2,
    onUpdate: s = noop$2,
    onComplete: a = noop$2,
    paused: o = !1,
    overwrite: l = !0,
  } = {}) {
    oe(this, Mn, !1);
    oe(this, mn, !1);
    oe(this, Ds, noop$2);
    oe(this, Rs, noop$2);
    oe(this, Ps, noop$2);
    oe(this, In, null);
    oe(this, gn, 0);
    oe(this, Ri, !1);
    oe(this, Ls, !0);
    oe(this, Bn, null);
    Ye(this, "_duration", 0);
    Ye(this, "_delay", 0);
    ((this._delay = Math.max(0, e)),
      ze(this, Ds, i),
      ze(this, Rs, s),
      ze(this, Ps, a),
      ze(this, Ri, o),
      ze(this, Ls, l));
  }
  _animationAutoPlay() {
    L(this, Ri) || (ze(this, Ri, !0), this.play());
  }
  _animationUpdate(e = 0) {
    var c;
    const i = e - this._delay;
    let s = 0;
    this._duration > 0
      ? ((s = i / this._duration),
        ze(this, gn, math.fit(i, -this._delay, this._duration, 0, 1)))
      : (i < 0 ? (s = -1) : i === 0 || !L(this, mn) ? (s = 1) : (s = 2),
        ze(this, gn, s < 0 ? 0 : 1));
    let a = !1,
      o = !1,
      l = !1;
    ((s <= 0 || (this._duration === 0 && s === 1)) && ze(this, Mn, !1),
      !L(this, Mn) && s >= 0 && (ze(this, Mn, !0), (a = !0), (o = !0)),
      s >= 0 && s <= 1 && (o = !0),
      s <= 1 && ze(this, mn, !1),
      !L(this, mn) && s >= 1 && (ze(this, mn, !0), (l = !0), (o = !0)),
      this._animationPerformUpdate(i, s, o),
      a && L(this, Ds).call(this),
      o && L(this, Rs).call(this),
      l && (L(this, Ps).call(this), (c = L(this, Bn)) == null || c.resolve()),
      this._animationAfterUpdate(i, s, o));
  }
  _animationPerformUpdate(e, i, s) {}
  _animationAfterUpdate(e, i, s) {}
  then(e, i) {
    return (
      L(this, Bn) || ze(this, Bn, miscutils.deferred()),
      L(this, Bn).then(e, i)
    );
  }
  play() {
    return L(this, Ri)
      ? (ze(this, Ri, !1), ze(this, In, null), t$1.add(this, L(this, Ls)), this)
      : this;
  }
  pause() {
    return L(this, Ri) ? this : (ze(this, Ri, !0), t$1.remove(this), this);
  }
  stop() {
    return (ze(this, gn, 0), ze(this, Mn, !1), ze(this, mn, !1), this.pause());
  }
  seek(e = 0) {
    return (
      this.pause(),
      this._animationUpdate(
        (this._duration + this._delay) * math.clamp(e, 0, 1),
      ),
      this
    );
  }
  tick(e) {
    return (
      L(this, In) === null &&
        ze(this, In, e - (this._duration + this._delay) * L(this, gn)),
      this._animationUpdate(e - L(this, In)),
      L(this, gn) === 1 && t$1.remove(this),
      this
    );
  }
}
((Mn = new WeakMap()),
  (mn = new WeakMap()),
  (Ds = new WeakMap()),
  (Rs = new WeakMap()),
  (Ps = new WeakMap()),
  (In = new WeakMap()),
  (gn = new WeakMap()),
  (Ri = new WeakMap()),
  (Ls = new WeakMap()),
  (Bn = new WeakMap()));
const COLOR_SPACE_SVG = SRGBColorSpace;
const parser = new SVGLoader(),
  customEasesCache = new Map();
function customEase(r, e, i = 1) {
  let s = r,
    a = e;
  if (!a) {
    if (customEasesCache.has(r)) return customEasesCache.get(r);
    ((a = r), (s = math.uid()));
  }
  let o = null;
  try {
    const _ = `<svg xmlns="http://www.w3.org/2000/svg"><path d="${a.trim()}"/></svg>`;
    o = parser.parse(_).paths[0].subPaths[0];
  } catch {
    return (
      console.warn(`customEase: invalid curve path: ${a}`),
      customEasesCache.set(s, (x) => x),
      customEasesCache.get(s)
    );
  }
  const l = o.getPoints(Math.round(75 * o.getLength() * i));
  if (l[0].x !== 0 || l[l.length - 1].x !== 1)
    return (
      console.warn(
        `customEase: curve points must start at 0 and end at 1: ${a}`,
      ),
      customEasesCache.set(s, (_) => _),
      customEasesCache.get(s)
    );
  const c = [],
    h = l.length * 2,
    d = h - 1,
    p = 1 / d;
  for (let _ = 0; _ < h; _++) {
    const x = _ * p;
    let b = 0;
    for (let D = 0; D < l.length; D++) {
      if (x < l[0].x) {
        b = 0;
        break;
      }
      if (x > l[l.length - 1].x) {
        b = l.length - 1;
        break;
      }
      const R = l[D - 1] || l[D],
        P = l[D];
      if (R.x <= x && P.x >= x) {
        b = D;
        break;
      }
    }
    const T = l[b],
      M = l[b - 1] || T,
      w = T.x === M.x ? 0 : math.fit(x, M.x, T.x, 0, 1);
    c.push(math.lerp(M.y, T.y, w));
  }
  const f = (_) => {
    const x = math.clamp(_, 0, 1) * d,
      b = Math.ceil(x),
      T = Math.max(0, b - 1),
      M = x - T;
    return math.lerp(c[T], c[b], M);
  };
  return (customEasesCache.set(s, f), f);
}
customEase("inOut1", "M0,0 C0.5,0 0.1,1 1,1");
customEase("inOut2", "M0,0 C0.56,0 0,1 1,1");
customEase("inOut3", "M0,0 C0.6,0 0,1 1,1");
const easeInPower = (r) => (e) => Math.pow(e, r),
  easeIns = {
    power1: easeInPower(2),
    power2: easeInPower(3),
    power3: easeInPower(4),
    power4: easeInPower(5),
    sine: (r) => 1 - Math.cos(r * math.HALF_PI),
    circ: (r) => 1 - Math.sqrt(1 - r * r),
    expo: (r) => (r ? Math.pow(2, 10 * r - 10) : 0),
    bounce: (r) => {
      let e = 0,
        i = 4;
      for (; r < ((e = Math.pow(2, --i)) - 1) / 11;);
      return (
        1 / Math.pow(4, 3 - i) - 7.5625 * Math.pow((e * 3 - 2) / 22 - r, 2)
      );
    },
    back:
      (r = 1.70158) =>
      (e) =>
        (r + 1) * e * e * e - r * e * e,
    elastic: (r = 1, e = 0.3) => {
      const i = math.clamp(r, 1, 10),
        s = math.clamp(e, 1e-11, 2),
        a = (s / math.TWO_PI) * Math.asin(1 / i),
        o = math.TWO_PI / s;
      return (l) =>
        l === 0 || l === 1
          ? l
          : -i * Math.pow(2, -10 * (1 - l)) * Math.sin((1 - l - a) * o);
    },
  },
  easeTypes = {
    in: (r) => (e) => r(e),
    out: (r) => (e) => 1 - r(1 - e),
    inout: (r) => (e) => (e < 0.5 ? r(e * 2) / 2 : 1 - r(e * -2 + 2) / 2),
    outin: (r) => (e) =>
      e < 0.5 ? (1 - r(1 - e * 2)) / 2 : (r(e * 2 - 1) + 1) / 2,
  },
  easeMap = { linear: (r) => r, none: (r) => r };
for (const r in easeTypes)
  for (const e in easeIns) {
    const i = e === "back" || e === "elastic",
      s = easeIns[e],
      a = easeTypes[r],
      o = a(i ? s() : s),
      l = `${e}.${r}`,
      c = `${e}${r}`;
    if (((easeMap[l] = o), (easeMap[c] = o), i)) {
      const h = (d, p) => a(s(d, p));
      ((easeMap[`${l}_fn`] = h), (easeMap[`${c}_fn`] = h));
    }
  }
const functionStrRegexp = /([\w.]+)(\(([\d., ]+)\))?/;
function getEase(r = "linear") {
  if (typeof r == "function") return r;
  if (typeof r != "string") return easeMap.linear;
  const e = r.toLowerCase();
  if (easeMap[e]) return easeMap[e];
  if (customEasesCache.has(r)) return customEasesCache.get(r);
  if (customEasesCache.has(e)) return customEasesCache.get(e);
  const i = functionStrRegexp.exec(e),
    s = i[1],
    a = i[3];
  return s && easeMap[`${s}_fn`] && a
    ? easeMap[`${s}_fn`](...a.split(",").map(Number))
    : (console.warn(`Invalid ease "${r}". Using linear instead.`),
      easeMap.linear);
}
const noop$1 = () => {},
  numberUnitRegexp = /([\d.]+)([\d\D]*)$/;
var Qi, Rn, Zt, li, Pn, Ln, Us, Vr, so;
const Di = class Di extends animation {
  constructor(
    i,
    {
      from: s = {},
      to: a = {},
      duration: o = 0,
      delay: l = 0,
      ease: c = "power2.inOut",
      onStart: h = noop$1,
      onUpdate: d = noop$1,
      onComplete: p = noop$1,
      paused: f = !1,
      overwrite: _ = !0,
    } = {},
  ) {
    super({
      delay: l,
      onStart: h,
      onUpdate: d,
      onComplete: p,
      paused: f,
      overwrite: _,
    });
    oe(this, Vr);
    oe(this, Qi, null);
    oe(this, Rn, !1);
    oe(this, Zt, {});
    oe(this, li, {});
    oe(this, Pn, {});
    oe(this, Ln, {});
    oe(this, Us, (i) => i);
    Ye(this, "isTween", !0);
    Ye(this, "_isTimelineInitializer", !1);
    ((this._duration = Math.max(0, o)),
      ze(this, Qi, i),
      ze(this, Zt, s),
      ze(this, li, a),
      ze(this, Rn, i instanceof HTMLElement),
      ze(this, Us, getEase(c)),
      Ee(this, Vr, so).call(this),
      super._animationAutoPlay());
  }
  get _obj() {
    return L(this, Qi);
  }
  get _from() {
    return L(this, Zt);
  }
  _removeProp(i) {
    (delete L(this, Zt)[i],
      delete L(this, li)[i],
      delete L(this, Pn)[i],
      delete L(this, Ln)[i]);
  }
  _animationPerformUpdate(i, s, a) {
    const o = s >= 1;
    if (a || o) {
      const l = L(this, Us).call(this, math.clamp(s, 0, 1));
      for (const c in L(this, Zt)) {
        const h = L(this, Zt)[c],
          d = L(this, li)[c];
        let p =
          L(this, Pn)[c] === Di.TYPES.number
            ? math.lerp(h, d, l)
            : l < 0.5
              ? h
              : d;
        (L(this, Ln)[c] && (p = `${p}${L(this, Ln)[c]}`),
          L(this, Rn) ? (L(this, Qi).style[c] = p) : (L(this, Qi)[c] = p));
      }
    }
  }
  _animationAfterUpdate(i, s, a) {
    L(this, Rn) &&
      !t$1._ticking &&
      console.warn(
        "tween updating the DOM outside a rAF loop. This may cause performance issues.",
      );
  }
};
((Qi = new WeakMap()),
  (Rn = new WeakMap()),
  (Zt = new WeakMap()),
  (li = new WeakMap()),
  (Pn = new WeakMap()),
  (Ln = new WeakMap()),
  (Us = new WeakMap()),
  (Vr = new WeakSet()),
  (so = function () {
    for (const i in L(this, li))
      L(this, Zt)[i] === void 0 &&
        (L(this, Rn)
          ? (L(this, Zt)[i] = L(this, Qi).style[i])
          : (L(this, Zt)[i] = L(this, Qi)[i]));
    for (const i in L(this, Zt)) {
      L(this, li)[i] === void 0 && (L(this, li)[i] = L(this, Zt)[i]);
      const s = L(this, Zt)[i],
        a = typeof s;
      if (!Di.TYPES_STR.includes(a))
        throw new Error(`tween: invalid type "${a}" for property "${i}".`);
      if (
        (a !== typeof L(this, li)[i] &&
          (console.warn(
            `tween: "from" and "to" values for "${i}" must be of the same type. This property won't animate.`,
          ),
          (L(this, li)[i] = s)),
        a !== "string")
      ) {
        L(this, Pn)[i] = Di.TYPES[a];
        continue;
      }
      let o = numberUnitRegexp.exec(s);
      const l = o && !isNaN(o[1]);
      (l && (L(this, Zt)[i] = Number(o[1])),
        (L(this, Pn)[i] = l ? Di.TYPES.number : Di.TYPES.string),
        l && o[2] !== "" && (L(this, Ln)[i] = o[2]),
        l &&
          ((o = numberUnitRegexp.exec(L(this, li)[i])),
          (L(this, li)[i] = Number(o[1]))));
    }
  }),
  Ye(Di, "TYPES", { number: 0, boolean: 1, string: 2 }),
  Ye(Di, "TYPES_STR", Object.keys(Di.TYPES)));
let tween = Di;
function ease(r, e) {
  return getEase(r)(Math.max(0, Math.min(1, e)));
}
function addToTicker(r) {
  t$1.add({ tick: r });
}
function createTween(r, e) {
  return new tween(r, e);
}
function createDelayedCall(r = 0, e) {
  return new tween({}, { delay: r, duration: 0, onComplete: e });
}
t$1.onAverageFPS = (r) => events$1.emit("average_fps_update", r);
const renderEvents = [
  "internal_prerender",
  "prerender",
  "render",
  "postrender",
  "internal_postrender",
];
addToTicker((r, e, i) => {
  renderEvents.forEach((s) => events$1.emit(s, r, e));
});
class WebGL {
  static isWebGL2Available() {
    try {
      const e = document.createElement("canvas");
      return !!(window.WebGL2RenderingContext && e.getContext("webgl2"));
    } catch {
      return !1;
    }
  }
  static isColorSpaceAvailable(e) {
    try {
      const i = document.createElement("canvas"),
        s = window.WebGL2RenderingContext && i.getContext("webgl2");
      return ((s.drawingBufferColorSpace = e), s.drawingBufferColorSpace === e);
    } catch {
      return !1;
    }
  }
  static getWebGL2ErrorMessage() {
    return this._getErrorMessage(2);
  }
  static _getErrorMessage(e) {
    const i = { 1: "WebGL", 2: "WebGL 2" },
      s = { 1: window.WebGLRenderingContext, 2: window.WebGL2RenderingContext };
    let a =
      'Your $0 does not seem to support <a href="http://khronos.org/webgl/wiki/Getting_a_WebGL_Implementation" style="color:#000">$1</a>';
    const o = document.createElement("div");
    return (
      (o.id = "webglmessage"),
      (o.style.fontFamily = "monospace"),
      (o.style.fontSize = "13px"),
      (o.style.fontWeight = "normal"),
      (o.style.textAlign = "center"),
      (o.style.background = "#fff"),
      (o.style.color = "#000"),
      (o.style.padding = "1.5em"),
      (o.style.width = "400px"),
      (o.style.margin = "5em auto 0"),
      s[e]
        ? (a = a.replace("$0", "graphics card"))
        : (a = a.replace("$0", "browser")),
      (a = a.replace("$1", i[e])),
      (o.innerHTML = a),
      o
    );
  }
}
const key = "App3D_data";
let dataObject = null;
try {
  dataObject = JSON.parse(localStorage.getItem(key) || "{}");
} catch (r) {
  (console.warn(
    "Failed to parse localStorage data, resetting to empty object",
    r,
  ),
    (dataObject = {}));
}
const update = (r) => localStorage.setItem(key, JSON.stringify(r)),
  storage = new Proxy(dataObject, {
    set: (r, e, i) => ((r[e] = i), update(r), !0),
    deleteProperty: (r, e) =>
      e in r
        ? (delete r[e],
          Object.keys(r).length > 0 ? update(r) : localStorage.removeItem(key),
          !0)
        : !1,
  });
var to, tn, ys, ro, Hr, Wi, di, Aa, _a, xa, ao;
const un = class un {
  constructor() {
    oe(this, di);
    oe(this, Hr, document.querySelector("html"));
    Ye(this, "capabilities", {
      webgpu: navigator.gpu !== void 0,
      webgl2: WebGL.isWebGL2Available(),
      touch:
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0 ||
        navigator.msMaxTouchPoints > 0,
      offscreenCanvas: !!HTMLCanvasElement.prototype.transferControlToOffscreen,
      userMedia: !!(
        navigator.getUserMedia ||
        navigator.webkitGetUserMedia ||
        navigator.mozGetUserMedia ||
        navigator.msGetUserMedia
      ),
      matchMedia: !!window.matchMedia,
      colorScheme: !!(
        (to = window.matchMedia) != null &&
        to.call(window, "(prefers-color-scheme: dark)")
      ),
      fullScreen:
        document.fullscreenEnabled ||
        document.mozFullscreenEnabled ||
        document.webkitFullscreenEnabled ||
        document.msFullscreenEnabled,
      geo: typeof navigator.geolocation < "u",
      gamepad: !!navigator.getGamepads,
      opus: !0,
      imageBitmap: !0,
    });
    Ye(this, "relativePath", "");
    Ye(this, "absolutePath", window.location.origin);
    Ye(this, "https", window.location.protocol === "https:");
    Ye(this, "crossOriginIsolated", !!window.crossOriginIsolated);
    Ye(this, "userAgent", navigator.userAgent);
    Ye(
      this,
      "language",
      (navigator.language || navigator.userLanguage).substr(0, 2),
    );
    Ye(
      this,
      "darkMode",
      this.capabilities.colorScheme
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
        : !1,
    );
    Ye(this, "visible", !0);
    Ye(this, "focused", !0);
    Ye(this, "localStorage", storage);
    Ye(
      this,
      "electron",
      this.userAgent.toLowerCase().indexOf(" electron/") > -1,
    );
    Ye(this, "iOS", !1);
    Ye(this, "iOSVersion", 0);
    Ye(this, "oldIphone", !1);
    Ye(this, "iphone", !1);
    Ye(this, "lowMemoryDevice", !1);
    Ye(this, "browser", { name: "", version: 0 });
    Ye(this, "screen", {
      dpr: window.devicePixelRatio || 1,
      aspectRatio: 1,
      width: 0,
      height: 0,
      w: 0,
      h: 0,
    });
    oe(this, Wi, null);
    Ye(this, "boundVisibilityChange", Ee(this, di, _a).bind(this));
    Ye(this, "boundFocusChange", Ee(this, di, xa).bind(this));
    Ye(this, "boundDarkModeChange", Ee(this, di, ao).bind(this));
    Ye(
      this,
      "query",
      new Proxy(new URLSearchParams(window.location.search), {
        get: (e, i) => e.get(i),
      }),
    );
    Ye(this, "devScene", !1);
    var e, i, s, a;
    if (/firefox|iceweasel|fxios/i.test(this.userAgent) === !0) {
      this.browser.name = "firefox";
      const o = this.userAgent.match(
        /(?:firefox|iceweasel|fxios)[\s/](\d+(\.?_?\d+)+)/i,
      );
      this.browser.version = o ? Ee((e = un), tn, ys).call(e, o[1]) : 0;
    }
    if (/(ipod|iphone|ipad)/i.test(this.userAgent) === !0) {
      this.iOS = !0;
      const o = this.userAgent.match(/os (\d+([_\s]\d+)*) like mac os x/i);
      this.iOSVersion = o
        ? Ee((i = un), tn, ys).call(i, o[1].replace(/[_\s]/g, "."))
        : 0;
    }
    if (
      !this.browser.name &&
      /^((?!chrome|android).)*safari/i.test(this.userAgent) === !0
    ) {
      this.browser.name = "safari";
      const o = this.userAgent.match(/version\/(\d+(\.?_?\d+)+)/i);
      ((this.browser.version = o ? Ee((s = un), tn, ys).call(s, o[1]) : 0),
        this.browser.version === 0 &&
          this.iOS &&
          (this.browser.version = this.iOSVersion));
    }
    if (
      !this.browser.name &&
      /chrome|crios|crmo/i.test(this.userAgent) === !0
    ) {
      this.browser.name = "chrome";
      const o = this.userAgent.match(
        /(?:chrome|crios|crmo)\/(\d+(\.?_?\d+)+)/i,
      );
      this.browser.version = o ? Ee((a = un), tn, ys).call(a, o[1]) : 0;
    }
    (!this.iOS &&
      this.browser.name === "safari" &&
      this.capabilities.touch &&
      ((this.iOS = !0), (this.iOSVersion = this.browser.version)),
      this.iOS &&
        Math.min(window.screen.width, window.screen.height) /
          Math.max(window.screen.width, window.screen.height) <
          0.65 &&
        ((this.iphone = !0), (this.oldIphone = window.devicePixelRatio < 3)),
      (this.capabilities.opus = this.browser.name !== "safari"),
      (this.browser.name === "safari" ||
        (this.browser.name === "firefox" && this.browser.version < 100) ||
        (this.iOS && this.browser.name !== "safari")) &&
        (this.capabilities.imageBitmap = !1),
      (this.lowMemoryDevice = this.iphone),
      ze(
        this,
        Wi,
        miscutils.debounce(Ee(this, di, Aa).bind(this), this.iOS ? 500 : 50),
      ),
      this.init());
  }
  init() {
    (window.addEventListener("resize", L(this, Wi)),
      window.addEventListener("orientationchange", L(this, Wi)),
      Ee(this, di, Aa).call(this),
      L(this, Wi).call(this),
      document.addEventListener("visibilitychange", this.boundVisibilityChange),
      window.addEventListener("focus", this.boundFocusChange),
      window.addEventListener("blur", this.boundFocusChange),
      this.capabilities.colorScheme &&
        window
          .matchMedia("(prefers-color-scheme: dark)")
          .addEventListener("change", this.boundDarkModeChange),
      Ee(this, di, _a).call(this),
      Ee(this, di, xa).call(this));
  }
  setRelativePath(e) {
    var i;
    ((this.relativePath = Ee((i = un), tn, ro).call(i, e)),
      (this.absolutePath = `${window.location.origin}${this.relativePath !== "" ? `/${this.relativePath}` : ""}`));
  }
  dispose() {
    (window.removeEventListener("resize", L(this, Wi)),
      window.removeEventListener("orientationchange", L(this, Wi)),
      document.removeEventListener(
        "visibilitychange",
        this.boundVisibilityChange,
      ),
      window.removeEventListener("focus", this.boundFocusChange),
      window.removeEventListener("blur", this.boundFocusChange),
      this.capabilities.colorScheme &&
        window
          .matchMedia("(prefers-color-scheme: dark)")
          .removeEventListener("change", this.boundDarkModeChange));
  }
};
((tn = new WeakSet()),
  (ys = function (e) {
    return Number(e.match(/\d+.?\d*/)[0]);
  }),
  (ro = function (e) {
    return e.replace(/^\/+|\/+$/g, "");
  }),
  (Hr = new WeakMap()),
  (Wi = new WeakMap()),
  (di = new WeakSet()),
  (Aa = function () {
    const e = Math.max(2, window.innerWidth),
      i = Math.max(2, window.innerHeight);
    ((this.screen.width = e),
      (this.screen.height = i),
      (this.screen.w = e),
      (this.screen.h = i),
      (this.screen.aspectRatio = e / i),
      this.iOS &&
        Math.min(window.screen.width, window.screen.height) !== i &&
        (L(this, Hr).scrollTop = -1),
      events$1.emit("resize", e, i));
  }),
  (_a = function () {
    ((this.visible = document.visibilityState === "visible"),
      events$1.emit("visibility_change", this.visible));
  }),
  (xa = function () {
    ((this.focused = document.hasFocus()),
      events$1.emit("focus_change", this.focused));
  }),
  (ao = function (e) {
    ((this.darkMode = e.matches),
      events$1.emit("dark_mode_change", this.darkMode));
  }),
  oe(un, tn));
let client = un;
const client$1 = new client();
var Qr, Wr, ss, rs, as, os, Fs, Gt, ya, Br, ba, Dr, oo, Rr;
const jn = class jn {
  constructor(e = 0) {
    oe(this, Gt);
    oe(this, ss, new Vector2());
    oe(this, rs, new Vector2());
    oe(this, as, new Vector2());
    oe(this, os, new Vector2());
    oe(this, Fs, 0);
    ((this.finger = e),
      (this.touchID = !1),
      (this.eventID = this.finger === 0 ? "touch" : `touch${this.finger + 1}`),
      (this.input = this.finger === 0 ? "mouse" : "touch"),
      (this.button = 0),
      (this.position = new Vector2(
        client$1.screen.w * 0.5,
        client$1.screen.h * 0.5,
      )),
      (this.position01 = new Vector2(0.5, 0.5)),
      (this.position11 = new Vector2()),
      (this.delta = new Vector2()),
      (this.delta11 = new Vector2()),
      (this.dragged = new Vector2()),
      (this.dragged11 = new Vector2()),
      (this.swipeVelocity = new Vector2()),
      L(this, ss).copy(this.position),
      L(this, rs).copy(this.position01),
      L(this, as).copy(this.position),
      L(this, os).copy(this.position01));
  }
  onTouchStart(e) {
    (ze(this, Fs, renderInfo.time),
      Ee(this, Gt, ya).call(this, e),
      Ee(this, Gt, Br).call(this, e),
      Ee(this, Gt, ba).call(this),
      Ee(this, Gt, Dr).call(this),
      Ee(this, Gt, oo).call(this),
      Ee(this, Gt, Rr).call(this),
      events$1.emit(`${this.eventID}_start`, this));
  }
  onTouchMove(e) {
    (this.touchID === !1 && Ee(this, Gt, ya).call(this, e),
      Ee(this, Gt, Br).call(this, e),
      Ee(this, Gt, Dr).call(this),
      events$1.emit(`${this.eventID}_move`, this),
      this.touchID !== !1 &&
        (Ee(this, Gt, Rr).call(this),
        events$1.emit(`${this.eventID}_drag`, this)));
  }
  onTouchEnd(e) {
    (Ee(this, Gt, Br).call(this, e),
      Ee(this, Gt, Dr).call(this),
      Ee(this, Gt, Rr).call(this));
    const i = Math.max(0.001, renderInfo.time - L(this, Fs));
    (this.swipeVelocity.copy(this.dragged).divideScalar(i),
      events$1.emit(`${this.eventID}_end`, this),
      !(this.dragged.length() >= L(jn, Qr) || i >= L(jn, Wr)) &&
        ((this.input === "mouse" && this.button !== 0) ||
          (e.type !== "pointerout" &&
            events$1.emit(`${this.eventID}_click`, this))));
  }
  dispose() {}
};
((Qr = new WeakMap()),
  (Wr = new WeakMap()),
  (ss = new WeakMap()),
  (rs = new WeakMap()),
  (as = new WeakMap()),
  (os = new WeakMap()),
  (Fs = new WeakMap()),
  (Gt = new WeakSet()),
  (ya = function (e) {
    ((this.input = e.pointerType === "mouse" ? "mouse" : "touch"),
      (this.button = e.button));
  }),
  (Br = function (e) {
    const i = e,
      s = i.clientX,
      a = i.clientY;
    (this.position.set(s, a),
      this.position01.set(s / client$1.screen.w, 1 - a / client$1.screen.h),
      this.position11.copy(this.position01).multiplyScalar(2).subScalar(1));
  }),
  (ba = function () {
    (L(this, as).copy(this.position), L(this, os).copy(this.position01));
  }),
  (Dr = function () {
    (this.delta.copy(this.position).sub(L(this, as)),
      this.delta11.copy(this.position01).sub(L(this, os)),
      Ee(this, Gt, ba).call(this));
  }),
  (oo = function () {
    (L(this, ss).copy(this.position), L(this, rs).copy(this.position01));
  }),
  (Rr = function () {
    (this.dragged.copy(this.position).sub(L(this, ss)),
      this.dragged11.copy(this.position01).sub(L(this, rs)));
  }),
  oe(jn, Qr, 25),
  oe(jn, Wr, 0.5));
let touch = jn;
var Ai, Ht, vn, Wt, wa, Sa, lo, co, uo, ho, fo;
class touches {
  constructor() {
    oe(this, Wt);
    oe(this, Ai, []);
    oe(this, Ht, null);
    oe(this, vn, !0);
    Ye(this, "allowTouchStart", !1);
    Ye(this, "boundTouchesStart", Ee(this, Wt, lo).bind(this));
    Ye(this, "boundTouchesMove", Ee(this, Wt, co).bind(this));
    Ye(this, "boundTouchesEnd", Ee(this, Wt, uo).bind(this));
    Ye(this, "boundPreventTouchesStart", Ee(this, Wt, ho).bind(this));
    Ye(this, "boundPreventDefault", Ee(this, Wt, fo).bind(this));
  }
  get(e) {
    return L(this, Ai)[e];
  }
  getActive() {
    return L(this, Ai).filter((e) => e.touchID !== !1);
  }
  init({ element: e = window, fingers: i = 2, contextMenu: s = !1 } = {}) {
    (ze(this, Ht, e), ze(this, vn, L(this, Ht) instanceof HTMLCanvasElement));
    for (let a = 0; a < i; a++) L(this, Ai).push(new touch(a, L(this, Ai)));
    (e !== window &&
      ((e.style.touchAction = "none"),
      L(this, vn) && (e.style.userSelect = "none")),
      L(this, Ht).addEventListener("pointerdown", this.boundTouchesStart),
      L(this, Ht).addEventListener("pointermove", this.boundTouchesMove),
      L(this, Ht).addEventListener("pointerup", this.boundTouchesEnd),
      L(this, Ht).addEventListener("pointerout", this.boundTouchesEnd),
      L(this, Ht).addEventListener("pointercancel", this.boundTouchesEnd),
      s ||
        L(this, Ht).addEventListener("contextmenu", this.boundPreventDefault),
      e.addEventListener("touchstart", this.boundPreventTouchesStart, {
        passive: !1,
      }),
      document.addEventListener("dblclick", this.boundPreventDefault));
  }
  dispose() {
    (L(this, Ht).removeEventListener("pointerdown", this.boundTouchesStart),
      L(this, Ht).removeEventListener("pointermove", this.boundTouchesMove),
      L(this, Ht).removeEventListener("pointerup", this.boundTouchesEnd),
      L(this, Ht).removeEventListener("pointerout", this.boundTouchesEnd),
      L(this, Ht).removeEventListener("pointercancel", this.boundTouchesEnd),
      L(this, Ht).removeEventListener("contextmenu", this.boundPreventDefault),
      L(this, Ht).removeEventListener(
        "touchstart",
        this.boundPreventTouchStart,
      ),
      document.removeEventListener("dblclick", this.boundPreventDefault),
      L(this, Ai).forEach((e) => e.dispose()),
      (L(this, Ai).length = 0),
      ze(this, Ht, null),
      ze(this, vn, !0));
  }
}
((Ai = new WeakMap()),
  (Ht = new WeakMap()),
  (vn = new WeakMap()),
  (Wt = new WeakSet()),
  (wa = function () {
    return L(this, Ai).find((e) => e.touchID === !1);
  }),
  (Sa = function (e) {
    return L(this, Ai).find((i) => i.touchID === e.pointerId);
  }),
  (lo = function (e) {
    const i = Ee(this, Wt, wa).call(this);
    i &&
      (L(this, vn) &&
        this.getActive().length === 0 &&
        L(this, Ht).setPointerCapture(e.pointerId),
      (i.touchID = e.pointerId),
      i.onTouchStart(e));
  }),
  (co = function (e) {
    var i;
    (i = Ee(this, Wt, Sa).call(this, e) || Ee(this, Wt, wa).call(this)) ==
      null || i.onTouchMove(e);
  }),
  (uo = function (e) {
    const i = Ee(this, Wt, Sa).call(this, e);
    i &&
      (i.onTouchEnd(e),
      (i.touchID = !1),
      L(this, vn) &&
        this.getActive().length === 0 &&
        L(this, Ht).releasePointerCapture(e.pointerId));
  }),
  (ho = function (e) {
    this.allowTouchStart || e.preventDefault();
  }),
  (fo = function (e) {
    e.preventDefault();
  }));
const touches$1 = new touches(),
  STATES = { RUNNING: "running" };
var ls, qi, fi, po, Ca, Ea, Ta;
class audioContext {
  constructor() {
    oe(this, fi);
    oe(this, ls, null);
    oe(this, qi, Ee(this, fi, Ea).bind(this));
    Ye(this, "context", AudioContext.getContext());
    Ye(this, "contextReady", miscutils.deferred());
    Ye(this, "contextStarted", !1);
  }
  get isRunning() {
    return this.context.state === STATES.RUNNING;
  }
  init() {
    (this.isRunning ? Ee(this, fi, Ea).call(this) : Ee(this, fi, po).call(this),
      events$1.on("visibility_change", Ee(this, fi, Ta), this));
  }
  dispose() {
    (Ee(this, fi, Ca).call(this),
      clearTimeout(L(this, ls)),
      events$1.off("visibility_change", Ee(this, fi, Ta), this),
      this.contextReady.reject(),
      (this.contextReady = miscutils.deferred()),
      this.context.close(),
      (this.contextStarted = !1),
      AudioContext.setContext(void 0),
      (this.context = AudioContext.getContext()));
  }
}
((ls = new WeakMap()),
  (qi = new WeakMap()),
  (fi = new WeakSet()),
  (po = function () {
    ((touches$1.allowTouchStart = !0),
      document.body.addEventListener("click", L(this, qi)),
      events$1.on("touch_end", L(this, qi)),
      events$1.on("keydown", L(this, qi)));
  }),
  (Ca = function () {
    ((touches$1.allowTouchStart = !1),
      document.body.removeEventListener("click", L(this, qi)),
      events$1.off("touch_end", L(this, qi)),
      events$1.off("keydown", L(this, qi)));
  }),
  (Ea = async function () {
    try {
      if ((await this.context.resume(), this.contextStarted)) return;
      ((this.contextStarted = !0),
        Ee(this, fi, Ca).call(this),
        this.contextReady.resolve());
    } catch (e) {
      console.log("audio context error:", e);
    }
  }),
  (Ta = function (e) {
    this.contextStarted &&
      (clearTimeout(L(this, ls)),
      e &&
        !this.isRunning &&
        (client$1.iOS
          ? ze(
              this,
              ls,
              setTimeout(() => this.context.resume(), 500),
            )
          : this.context.resume()));
  }));
const audiocontext = new audioContext(),
  bufferLoader$1 = new FileLoader();
bufferLoader$1.setResponseType("arraybuffer");
const offlineAudioContext = new OfflineAudioContext(
    2,
    1,
    AudioContext.getContext().sampleRate,
  ),
  audiobufferLoader = {
    _audiobuffersCache: new Map(),
    _initLoad(r, e) {
      return (
        this._audiobuffersCache.has(r) ||
          this._audiobuffersCache.set(r, new Promise(e)),
        this._audiobuffersCache.get(r)
      );
    },
    load(r, e = !1) {
      return this._initLoad(r, async (i) => {
        try {
          const s =
              r.endsWith(".ogg") && !client$1.capabilities.opus
                ? `${r.slice(0, -3)}mp3`
                : r,
            a = await bufferLoader$1.loadAsync(s);
          offlineAudioContext.decodeAudioData(
            a,
            (o) => {
              i(o);
            },
            () => {
              throw new Error(`audio could not be decoded: ${r}`);
            },
          );
        } catch (s) {
          (console.log(`audio ${r} load error: ${s}`), i(!1));
        }
        e || deleteFromCache$3(r);
      });
    },
  };
function deleteFromCache$3() {
  for (const r of arguments) audiobufferLoader._audiobuffersCache.delete(r);
}
function disposeAudioBuffers() {
  audiobufferLoader._audiobuffersCache.clear();
}
function setAudioBuffersPath() {
  bufferLoader$1.setPath(`${client$1.absolutePath}/assets/audio/`);
}
var $i, xi, Xi, bi, Yi, Yt, ei, qr, Ns, Os, Fn, Nt, ln, Ma, Ia, Ba, Da, Ra, cs;
let audioController$1 =
  ((cs = class {
    constructor({ camera: e = null, volume: i = 1, muted: s = !0 } = {}) {
      oe(this, Nt);
      oe(this, $i, null);
      oe(this, xi, 1);
      oe(this, Xi, 0);
      oe(this, bi, !0);
      oe(this, Yi, client$1.visible);
      oe(this, Yt, new AudioListener());
      oe(this, ei, new Map());
      oe(this, qr, 0.1);
      oe(this, Ns, 0);
      oe(this, Os, !0);
      oe(this, Fn, !1);
      (ze(this, $i, e),
        L(this, $i) && L(this, $i).add(L(this, Yt)),
        ze(this, xi, Math.max(0, i)),
        ze(this, bi, s),
        L(this, Yt).setMasterVolume(L(this, Xi)),
        events$1.on("visibility_change", Ee(this, Nt, Ma), this),
        events$1.on("audio_mute_toggle", Ee(this, Nt, Ia), this),
        events$1.on("audio_global_volume", Ee(this, Nt, Ba), this),
        events$1.on("prerender", Ee(this, Nt, Da), this),
        audiocontext.contextReady
          .then(() => {
            (L(this, bi) && events$1.emit("audio_mute_toggle"),
              Ee(this, Nt, ln).call(this, L(this, xi), 3));
          })
          .catch(() => {
            console.warn("audio failed to set volume");
          }));
    }
    static constantToTime(e = 0, i = 1, s = 0.01, a = 0.001) {
      const o =
        i !== 0 ? s * Math.log(Math.abs(i - e) / a / i) : s * Math.log(e / a);
      return Math.max(a, o);
    }
    static timeToConstant(e = 0, i = 1, s = 1, a = 0.001) {
      const o =
        i !== 0 ? s / Math.log(Math.abs(i - e) / a / i) : s / Math.log(e / a);
      return Math.max(a, o);
    }
    get listener() {
      return L(this, Yt);
    }
    get muted() {
      return L(this, bi);
    }
    addAudio({
      name: e = "default",
      url: i,
      volume: s = 1,
      autoPlay: a = !1,
      loop: o = !1,
      playbackRate: l = 1,
      offset: c = 0,
      sync: h = !1,
      syncOffset: d = 0,
      minTimeBetweenPlays: p = 0,
    } = {}) {
      return Ee(this, Nt, Ra).call(this, {
        name: e,
        url: i,
        volume: s,
        autoPlay: a,
        loop: o,
        playbackRate: l,
        offset: c,
        sync: h,
        syncOffset: d,
        minTimeBetweenPlays: p,
      });
    }
    addPositionalAudio({
      name: e = "default",
      url: i,
      volume: s = 1,
      autoPlay: a = !0,
      loop: o = !0,
      playbackRate: l = 1,
      offset: c = 0,
      sync: h = !1,
      syncOffset: d = 0,
      minTimeBetweenPlays: p = 0,
      refDistance: f = 1,
      rolloffFactor: _ = 1,
      distanceModel: x = "inverse",
      maxDistance: b = 1e4,
      directionalCone: T = [360, 0, 0],
    } = {}) {
      return Ee(this, Nt, Ra).call(this, {
        name: e,
        url: i,
        volume: s,
        autoPlay: a,
        loop: o,
        playbackRate: l,
        offset: c,
        sync: h,
        syncOffset: d,
        minTimeBetweenPlays: p,
        positional: {
          refDistance: f,
          rolloffFactor: _,
          distanceModel: x,
          maxDistance: b,
          directionalCone: T,
        },
      });
    }
    playAudio(e = "default", i = 0) {
      const s = L(this, ei).get(e);
      !s ||
        !audiocontext.isRunning ||
        (renderInfo.time - s._timeLastPlayed > s._minTimeBetweenPlays &&
          ((s._timeLastPlayed = renderInfo.time), s.stop().play(i)));
    }
    pauseAudio(e = "default") {
      const i = L(this, ei).get(e);
      !i || !audiocontext.isRunning || i.pause();
    }
    stopAudio(e = "default") {
      const i = L(this, ei).get(e);
      !i || !audiocontext.isRunning || i.stop();
    }
    setAudioVolume(e = "default", i = 1) {
      const s = L(this, ei).get(e);
      s &&
        ((s.individualVolume = Math.max(0, i)),
        s.setVolume(s.individualVolume));
    }
    setFilter(e) {
      L(this, Yt).setFilter(e);
    }
    getFilter() {
      return L(this, Yt).getFilter();
    }
    removeFilter() {
      L(this, Yt).removeFilter();
    }
    async dispose({ delay: e = 0, duration: i = 0.35 } = {}) {
      (events$1.off("audio_global_volume", Ee(this, Nt, Ba), this),
        e > 0 && (await miscutils.wait(e)),
        ze(this, xi, 0),
        Ee(this, Nt, ln).call(this, L(this, xi), i),
        i > 0 && (await miscutils.wait(i)),
        events$1.off("visibility_change", Ee(this, Nt, Ma), this),
        events$1.off("audio_mute_toggle", Ee(this, Nt, Ia), this),
        events$1.off("prerender", Ee(this, Nt, Da), this),
        L(this, ei) &&
          (L(this, ei).forEach((s) => {
            (s.stop(), s.disconnect(), (s.source = null), (s.buffer = null));
          }),
          L(this, ei).clear(),
          ze(this, ei, null)),
        L(this, Yt) &&
          (L(this, $i) && L(this, $i).remove(L(this, Yt)),
          L(this, Yt).gain.disconnect(audiocontext.context.destination)),
        ze(this, $i, null),
        ze(this, Yt, null),
        ze(this, Fn, !0));
    }
  }),
  ($i = new WeakMap()),
  (xi = new WeakMap()),
  (Xi = new WeakMap()),
  (bi = new WeakMap()),
  (Yi = new WeakMap()),
  (Yt = new WeakMap()),
  (ei = new WeakMap()),
  (qr = new WeakMap()),
  (Ns = new WeakMap()),
  (Os = new WeakMap()),
  (Fn = new WeakMap()),
  (Nt = new WeakSet()),
  (ln = function (e = 1, i = 1.5) {
    if (L(this, Fn)) return;
    let s = e;
    if (
      ((!audiocontext.contextStarted || !L(this, Yi) || L(this, bi)) && (s = 0),
      s === L(this, Xi))
    )
      return;
    ze(this, Xi, Math.max(0, s));
    const a = Math.max(0.1, audiocontext.context.currentTime),
      o = L(this, Os) && L(this, Xi) > 0;
    o && ze(this, Os, !1);
    const l = Math.max(0.01, o ? 3 : i),
      c = cs.timeToConstant(L(this, Yt).gain.gain.value, L(this, Xi), l);
    L(this, Yt).gain.gain.setTargetAtTime(L(this, Xi), a, c);
  }),
  (Ma = function (e) {
    e
      ? L(this, Yi) ||
        (ze(this, Yi, !0), Ee(this, Nt, ln).call(this, L(this, xi), 2))
      : L(this, Yi) && (ze(this, Yi, !1), Ee(this, Nt, ln).call(this, 0, 1.5));
  }),
  (Ia = function () {
    (ze(this, bi, !L(this, bi)),
      L(this, bi)
        ? Ee(this, Nt, ln).call(this, 0, 1)
        : Ee(this, Nt, ln).call(this, L(this, xi), 1),
      events$1.emit("audio_update_mute", L(this, bi)));
  }),
  (Ba = function (e = {}) {
    let i = 1,
      s = 0.2;
    (typeof e == "number"
      ? (i = e)
      : typeof e == "object" &&
        ((i = typeof e.volume == "number" ? e.volume : 1),
        (s = typeof e.time == "number" ? e.time : 0.2)),
      ze(this, xi, Math.max(0, i)),
      Ee(this, Nt, ln).call(this, L(this, xi), s));
  }),
  (Da = function () {
    if (!L(this, Yi) || !audiocontext.isRunning) return;
    const e = renderInfo.time - audiocontext.context.currentTime,
      i = Math.abs(e - L(this, Ns)) > L(this, qr);
    (L(this, ei).forEach((s) => {
      s &&
        i &&
        s._animationSync &&
        (s.pause(),
        (s._progress =
          ((renderInfo.time + s._animationSyncOffset) * s.playbackRate) %
          (s.duration || s.buffer.duration)),
        s.play());
    }),
      i && ze(this, Ns, e));
  }),
  (Ra = async function ({
    name: e,
    url: i,
    volume: s,
    autoPlay: a,
    loop: o,
    playbackRate: l,
    offset: c,
    sync: h,
    syncOffset: d,
    minTimeBetweenPlays: p,
    positional: f = null,
  } = {}) {
    if (L(this, ei).has(e)) throw new Error(`audio ${e} already exists`);
    L(this, ei).set(e, null);
    try {
      const _ = await audiobufferLoader.load(i);
      if (!_ || L(this, Fn)) return;
      const x = new (f ? PositionalAudio : Audio)(L(this, Yt));
      if (
        (x.setBuffer(_),
        x.setLoop(o),
        x.setPlaybackRate(l),
        (x.offset = c),
        (x._animationSync = h),
        (x._animationSyncOffset = d),
        (x._minTimeBetweenPlays = p),
        (x._timeLastPlayed = 0),
        f &&
          (x.setRefDistance(f.refDistance),
          x.setRolloffFactor(f.rolloffFactor),
          x.setDistanceModel(f.distanceModel),
          x.setMaxDistance(f.maxDistance),
          x.setDirectionalCone(...f.directionalCone)),
        (x.individualVolume = Math.max(0, s)),
        x.setVolume(x.individualVolume),
        await audiocontext.contextReady.then(() => miscutils.wait(0.5)),
        L(this, Fn))
      )
        throw new Error(
          `audio controller disposed during audio "${e}" creation.`,
        );
      return (
        a && audiocontext.isRunning && !x.isPlaying && x.play(),
        L(this, ei).set(e, x),
        x
      );
    } catch (_) {
      console.log(_);
    }
  }),
  cs);
const _v20 = new Vector2();
var qn, Pa, mo;
const Vi = class Vi {
  constructor() {
    oe(this, qn);
    Ye(this, "stick1", new Vector2());
    Ye(this, "stick2", new Vector2());
    Ye(this, "buttons", Array(4).fill(!1));
    Ye(this, "boundUpdate", Ee(this, qn, mo).bind(this));
  }
  static controlDeadZone(e = 0) {
    return e * math.smoothstep(Vi.DEADZONE[0], Vi.DEADZONE[1], Math.abs(e));
  }
  init() {
    client$1.capabilities.gamepad && events$1.on("prerender", this.boundUpdate);
  }
  dispose() {
    (events$1.off("prerender", this.boundUpdate), Ee(this, qn, Pa).call(this));
  }
};
((qn = new WeakSet()),
  (Pa = function () {
    (this.stick1.set(0, 0), this.stick2.set(0, 0), this.buttons.fill(!1));
  }),
  (mo = function () {
    const e = this.stick1.toArray(),
      i = this.stick2.toArray(),
      s = this.buttons.slice();
    Ee(this, qn, Pa).call(this);
    const o = navigator
      .getGamepads()
      .find((l) => (l == null ? void 0 : l.connected));
    if (
      o &&
      (o.axes.length >= 2 &&
        ((this.stick1.x = Vi.controlDeadZone(o.axes[0])),
        (this.stick1.y = Vi.controlDeadZone(o.axes[1])),
        this.stick1.multiplyScalar(-1),
        o.axes.length >= 4 &&
          ((this.stick2.x = Vi.controlDeadZone(o.axes[2])),
          (this.stick2.y = Vi.controlDeadZone(o.axes[3])),
          this.stick1.multiplyScalar(-1))),
      o.buttons.length > 0)
    ) {
      const l = Math.min(this.buttons.length, o.buttons.length);
      for (let c = 0; c < l; c++) this.buttons[c] = o.buttons[c].pressed;
    }
    (!this.stick1.equals(_v20.fromArray(e)) ||
      !this.stick2.equals(_v20.fromArray(i)) ||
      !this.buttons.every((l, c) => l === s[c])) &&
      events$1.emit("gamepad_update", this);
  }),
  Ye(Vi, "DEADZONE", [0.15, 0.25]));
let gamepad = Vi;
const gamepad$1 = new gamepad();
var $r, us, An, ks, zs, Gs, Xr, go;
const Yr = class Yr {
  constructor() {
    oe(this, Xr);
    oe(this, us, new Vector2());
    oe(this, An, null);
    oe(this, ks, !0);
    oe(this, zs, !1);
    oe(this, Gs, new Vector2());
    Ye(this, "boundWheel", Ee(this, Xr, go).bind(this));
    Ye(this, "position", new Vector2());
    Ye(this, "delta", new Vector2());
    Ye(this, "isPinching", !1);
  }
  init({ element: e = window } = {}) {
    (ze(this, An, e),
      ze(this, ks, L(this, An) instanceof HTMLCanvasElement),
      ze(this, zs, client$1.browser.name === "firefox"),
      L(this, An).addEventListener("wheel", this.boundWheel, { passive: !1 }));
  }
  dispose() {
    (L(this, An).removeEventListener("wheel", this.boundWheel),
      ze(this, An, null));
  }
};
(($r = new WeakMap()),
  (us = new WeakMap()),
  (An = new WeakMap()),
  (ks = new WeakMap()),
  (zs = new WeakMap()),
  (Gs = new WeakMap()),
  (Xr = new WeakSet()),
  (go = function (e) {
    (L(this, ks) && (e.preventDefault(), e.stopPropagation()),
      (this.isPinching = e.ctrlKey),
      L(this, us).set(e.deltaX, e.deltaY),
      L(this, zs) && e.deltaMode === 1 && L(this, us).multiplyScalar(L(Yr, $r)),
      this.position.add(L(this, us)),
      this.delta.copy(this.position).sub(L(this, Gs)),
      L(this, Gs).copy(this.position),
      events$1.emit("wheel", this));
  }),
  oe(Yr, $r, 33));
let wheel = Yr;
const wheel$1 = new wheel();
var gi, jr, Kr, Vs;
const Xt = class Xt {
  constructor({
    nodes: e = [],
    onHover: i = null,
    onTouch: s = null,
    onMove: a = null,
    onDrag: o = null,
    onClick: l = null,
    ctx: c = null,
    disablePointerEvents: h = !0,
    hoverCursor: d = !1,
    grabCursor: p = !1,
  } = {}) {
    oe(this, Vs, (e) => !touches$1.allowTouchStart && e.preventDefault());
    ((this._enabled = !1),
      (this._nodes = Array.isArray(e) ? e : [e]),
      (this._onHover = i),
      (this._onTouch = s),
      (this._onMove = a),
      (this._onDrag = o),
      (this._onClick = l),
      (this._ctx = c),
      (this._touchStartCbs = this._nodes.map(
        (f, _) => (x) => this._handleEvent(x, L(Xt, gi).TOUCH_START, f, _),
      )),
      (this._touchMoveCbs = this._nodes.map(
        (f, _) => (x) => this._handleEvent(x, L(Xt, gi).TOUCH_MOVE, f, _),
      )),
      (this._touchEndCbs = this._nodes.map(
        (f, _) => (x) => this._handleEvent(x, L(Xt, gi).TOUCH_END, f, _),
      )),
      (this._disablePointerEvents = h),
      this._disablePointerEvents &&
        this._nodes.forEach((f) => (f.style.pointerEvents = "none")),
      (this._hoverCursor = d),
      (this._grabCursor = p && !d),
      (this.starts = this._nodes.map(() => ({
        position: { x: 0, y: 0 },
        time: 0,
      }))),
      (this.hovering = this._nodes.map(() => !1)),
      (this.touching = this._nodes.map(() => !1)),
      (this.dragging = this._nodes.map(() => !1)));
  }
  _performHover(e, i, s, a) {
    ((this.hovering[a] = i === "hover_in"),
      this._callBack(this._onHover, i, s, a, e),
      this._hoverCursor && (s.style.cursor = this.hovering[a] ? "pointer" : ""),
      this._grabCursor &&
        !this.dragging[a] &&
        (s.style.cursor = this.hovering[a] ? "grab" : ""));
  }
  _performTouch(e, i, s, a) {
    const o = i === "touch_start";
    if (
      ((this.touching[a] = o),
      this._callBack(this._onTouch, i, s, a, e),
      this._grabCursor &&
        (s.style.cursor = this.touching[a]
          ? "grabbing"
          : this.hovering[a]
            ? "grab"
            : ""),
      o)
    )
      ((this.starts[a].position.x = (e == null ? void 0 : e.clientX) || 0),
        (this.starts[a].position.y = (e == null ? void 0 : e.clientY) || 0),
        (this.starts[a].time = renderInfo.time));
    else {
      const l = (e == null ? void 0 : e.clientX) || 0,
        c = (e == null ? void 0 : e.clientY) || 0,
        h = Math.sqrt(
          Math.pow(l - this.starts[a].position.x, 2) +
            Math.pow(c - this.starts[a].position.y, 2),
        ),
        d = renderInfo.time - this.starts[a].time;
      if (
        h >= L(Xt, jr) ||
        d >= L(Xt, Kr) ||
        (e.pointerType === "mouse" && e.button !== 0) ||
        e.type === "pointerout"
      )
        return;
      this._callBack(this._onClick, "click", s, a, e);
    }
  }
  _handleEvent(e, i, s, a) {
    (i === L(Xt, gi).TOUCH_START || i === L(Xt, gi).TOUCH_MOVE
      ? (this.hovering[a] || this._performHover(e, "hover_in", s, a),
        i === L(Xt, gi).TOUCH_START
          ? this.touching[a] ||
            (this._performTouch(e, "touch_start", s, a),
            (this.dragging[a] = !0))
          : this._callBack(this._onMove, "move", s, a, e))
      : i === L(Xt, gi).TOUCH_END &&
        (this.hovering[a] &&
          (e.type !== "pointerup" || e.pointerType !== "mouse") &&
          this._performHover(e, "hover_out", s, a),
        this.touching[a] && this._performTouch(e, "touch_end", s, a),
        (this.dragging[a] = !1)),
      i === L(Xt, gi).TOUCH_MOVE &&
        this.dragging[a] &&
        this._callBack(this._onDrag, "drag", s, a, e));
  }
  _callBack(e, i, s, a, o) {
    e && e.call(this._ctx, { action: i, node: s, nodeIndex: a, event: o });
  }
  enable() {
    this._enabled ||
      ((this._enabled = !0),
      (this._onTouch || this._onHover || this._onDrag || this._onClick) &&
        this._nodes.forEach((e, i) =>
          e.addEventListener("pointerdown", this._touchStartCbs[i]),
        ),
      (this._onHover || this._onMove || this._onDrag) &&
        (this._nodes.forEach((e, i) =>
          e.addEventListener("pointerover", this._touchMoveCbs[i]),
        ),
        this._nodes.forEach((e, i) =>
          e.addEventListener("pointermove", this._touchMoveCbs[i]),
        )),
      (this._onTouch || this._onHover || this._onDrag || this._onClick) &&
        this._nodes.forEach((e, i) => {
          (e.addEventListener("pointerup", this._touchEndCbs[i]),
            e.addEventListener("pointerout", this._touchEndCbs[i]),
            e.addEventListener("pointercancel", this._touchEndCbs[i]));
        }),
      this._nodes.forEach((e, i) =>
        e.addEventListener("touchstart", L(this, Vs), { passive: !1 }),
      ),
      this._disablePointerEvents &&
        this._nodes.forEach((e) => (e.style.pointerEvents = "")));
  }
  disable() {
    this._enabled &&
      ((this._enabled = !1),
      this._nodes.forEach((e, i) =>
        e.removeEventListener("pointerdown", this._touchStartCbs[i]),
      ),
      this._nodes.forEach((e, i) =>
        e.removeEventListener("pointerover", this._touchMoveCbs[i]),
      ),
      this._nodes.forEach((e, i) =>
        e.removeEventListener("pointermove", this._touchMoveCbs[i]),
      ),
      this._nodes.forEach((e, i) => {
        (e.removeEventListener("pointerup", this._touchEndCbs[i]),
          e.removeEventListener("pointerout", this._touchEndCbs[i]),
          e.removeEventListener("pointercancel", this._touchEndCbs[i]));
      }),
      this._nodes.forEach((e, i) =>
        e.removeEventListener("touchstart", L(this, Vs)),
      ),
      this._nodes.forEach((e, i) =>
        this._handleEvent({}, L(Xt, gi).TOUCH_END, e, i),
      ),
      this._disablePointerEvents &&
        this._nodes.forEach((e) => (e.style.pointerEvents = "none")));
  }
};
((gi = new WeakMap()),
  (jr = new WeakMap()),
  (Kr = new WeakMap()),
  (Vs = new WeakMap()),
  oe(Xt, gi, { TOUCH_START: 1, TOUCH_MOVE: 2, TOUCH_END: 3, CLICK: 4 }),
  oe(Xt, jr, 25),
  oe(Xt, Kr, 0.5));
let domInteraction = Xt;
const _sphere = new Sphere(),
  _box = new Box3();
var ii, Hs;
const qt = class qt {
  constructor({
    meshes: e = [],
    camera: i = null,
    onHover: s = null,
    onTouch: a = null,
    onMove: o = null,
    onDrag: l = null,
    onClick: c = null,
    ctx: h = null,
    performant: d = !1,
    performantMode: p = "bounding_sphere",
    finger: f = 0,
    interactWhileTouching: _ = !1,
    domNodeCursor: x = document.body,
    hoverCursor: b = !1,
    grabCursor: T = !1,
  } = {}) {
    if (!i) throw new Error("mesh interaction needs a camera");
    ((this._meshes = Array.isArray(e) ? e : [e]),
      (this._camera = i),
      (this._onHover = s),
      (this._onTouch = a),
      (this._onMove = o),
      (this._onDrag = l),
      (this._onClick = c),
      (this._ctx = h),
      (this._performant = d),
      (this._performantMode = L(qt, Hs)[p.toUpperCase()]),
      (this._finger = f),
      (this._eventsID =
        this._finger === 0 ? "touch" : `touch${this._finger + 1}`),
      (this._interactWhileTouching = _),
      (this._touchPressed = !1),
      (this._hoverCursor = b),
      (this._grabCursor = T && !b),
      (this._domNodeCursor = x),
      (this._raycaster = new Raycaster()),
      (this._enabled = !1),
      (this.hovering = !1),
      (this.hoveringElement = -1),
      (this.hoveringSubelement = -1),
      (this.touching = !1),
      (this.touchingElement = -1),
      (this.touchingSubelement = -1),
      (this.dragging = !1));
  }
  _castRay(e, i) {
    if (
      (this._raycaster.setFromCamera(e.position11, this._camera),
      !this._performant)
    )
      return this._checkIntersections(
        i,
        this._raycaster.intersectObjects(this._meshes, !1),
      );
    const s = [],
      a = this._performantMode === L(qt, Hs).BOUNDING_SPHERE,
      o = a ? _sphere : _box,
      l = a ? "Sphere" : "Box",
      c = `bounding${l}`,
      h = `computeBounding${l}`,
      d = `intersects${l}`;
    (this._meshes.forEach((p) => {
      if (
        (!p.isMesh && !p.isSpecialCaseemptyMesh) ||
        !p.layers.test(this._raycaster.layers)
      )
        return;
      const f = p[c] !== void 0 ? p : p.geometry;
      (f[c] === null && f[h](),
        this._raycaster.ray[d](o.copy(f[c]).applyMatrix4(p.matrixWorld)) &&
          s.push({ object: p }));
    }),
      this._checkIntersections(i, s));
  }
  _performHover(e = [], i = "hover_out", s = null, a = -1) {
    ((this.hovering = i === "hover_in"),
      (this.hoveringElement = s),
      (this.hoveringSubelement = a),
      this._callBack(this._onHover, i, e),
      this._hoverCursor &&
        (this._domNodeCursor.style.cursor = this.hovering ? "pointer" : ""),
      this._grabCursor &&
        !this.dragging &&
        (this._domNodeCursor.style.cursor = this.hovering ? "grab" : ""));
  }
  _performTouch(e = [], i = "touch_end", s = null, a = -1) {
    ((this.touching = i === "touch_start"),
      (this.touchingElement = s),
      (this.touchingSubelement = a),
      this._callBack(this._onTouch, i, e),
      this._grabCursor &&
        (this._domNodeCursor.style.cursor = this.touching
          ? "grabbing"
          : this.hovering
            ? "grab"
            : ""));
  }
  _checkIntersections(e, i) {
    if (i.length > 0)
      if (e === L(qt, ii).TOUCH_START || e === L(qt, ii).TOUCH_MOVE) {
        const s = this._meshes.indexOf(i[0].object);
        let a = -1;
        (typeof i[0].instanceId == "number"
          ? (a = i[0].instanceId)
          : typeof i[0].batchId == "number" && (a = i[0].batchId),
          this.hovering &&
            (this.hoveringElement !== s || this.hoveringSubelement !== a) &&
            this._performHover(),
          !this.hovering &&
            (this._interactWhileTouching || !this._touchPressed) &&
            this._performHover(i, "hover_in", s, a),
          e === L(qt, ii).TOUCH_START
            ? (this.touching &&
                (this.touchingElement !== s || this.touchingSubelement !== a) &&
                this._performTouch(),
              !this.touching &&
                (this._interactWhileTouching || !this._touchPressed) &&
                (this._performTouch(i, "touch_start", s, a),
                (this.dragging = !0)))
            : this._callBack(this._onMove, "move", i));
      } else e === L(qt, ii).CLICK && this._callBack(this._onClick, "click", i);
    else this.hovering && this._performHover();
    (e === L(qt, ii).TOUCH_END &&
      (this.hovering &&
        touches$1.get(this._finger).input === "touch" &&
        this._performHover(),
      this.touching && this._performTouch(),
      (this.dragging = !1)),
      e === L(qt, ii).TOUCH_MOVE &&
        this.dragging &&
        this._callBack(this._onDrag, "drag", i));
  }
  _callBack(e, i, s) {
    e &&
      e.call(this._ctx, {
        action: i,
        finger: this._finger,
        interactions: s,
        event: touches$1.get(this._finger),
      });
  }
  _onTouchStart(e) {
    (this._castRay(e, L(qt, ii).TOUCH_START), (this._touchPressed = !0));
  }
  _onTouchMove(e) {
    this._castRay(e, L(qt, ii).TOUCH_MOVE);
  }
  _onTouchEnd(e) {
    ((this._touchPressed = !1), this._castRay(e, L(qt, ii).TOUCH_END));
  }
  _onTouchClick(e) {
    this._castRay(e, L(qt, ii).CLICK);
  }
  enable() {
    this._enabled ||
      ((this._enabled = !0),
      (this._onTouch || this._onHover || this._onDrag) &&
        events$1.on(`${this._eventsID}_start`, this._onTouchStart, this),
      (this._onHover || this._onMove || this._onDrag) &&
        events$1.on(`${this._eventsID}_move`, this._onTouchMove, this),
      (this._onTouch || this._onHover || this._onDrag) &&
        events$1.on(`${this._eventsID}_end`, this._onTouchEnd, this),
      this._onClick &&
        events$1.on(`${this._eventsID}_click`, this._onTouchClick, this),
      this._onTouchMove(touches$1.get(this._finger)));
  }
  disable() {
    this._enabled &&
      ((this._enabled = !1),
      (this._touchPressed = !1),
      events$1.off(`${this._eventsID}_start`, this._onTouchStart, this),
      events$1.off(`${this._eventsID}_move`, this._onTouchMove, this),
      events$1.off(`${this._eventsID}_end`, this._onTouchEnd, this),
      events$1.off(`${this._eventsID}_click`, this._onTouchClick, this),
      this._checkIntersections(L(qt, ii).TOUCH_END, []));
  }
  dispose() {
    this.disable();
  }
};
((ii = new WeakMap()),
  (Hs = new WeakMap()),
  oe(qt, ii, { TOUCH_START: 1, TOUCH_MOVE: 2, TOUCH_END: 3, CLICK: 4 }),
  oe(qt, Hs, { BOUNDING_SPHERE: 1, BOUNDING_BOX: 2 }));
let meshInteraction = qt;
const DEFAULT_CONSTANT = 0,
  _raycaster = new Raycaster(),
  _v1$f = new Vector3(),
  _v2$4 = new Vector3();
const utils = {
  plane,
  triangle: triangle$2,
  fsQuad: FullScreenQuad$1,
  planeInteraction: new planeInteraction(),
};
var ea, js, qa;
class gui {
  constructor() {
    oe(this, ea, null);
    oe(this, js, null);
    oe(this, qa, !1);
  }
  async init() {}
  add(e, i, s) {
    var a;
    (a = L(this, ea)) == null || a.add(e, i, s);
  }
  showRenderInfo(e) {
    var i;
    (i = L(this, js)) == null || i.add(e);
  }
  hideRenderInfo() {
    var e;
    (e = L(this, js)) == null || e.remove();
  }
}
((ea = new WeakMap()), (js = new WeakMap()), (qa = new WeakMap()));
const gui$1 = new gui();

export { $i, $r, Aa, Ai, An, Ba, Bn, Br, COLOR_SPACE_SVG, Ca, DEFAULT_CONSTANT, Da, Di, Dr, Ds, Ea, EventEmitter, Fn, Fs, Gs, Gt, Hr, Hs, Ht, Ia, In, Kr, Ln, Ls, Ma, Mn, Ns, Nt, Os, Pa, Pn, Ps, Qi, Qr, Ra, Ri, Rn, Rr, Rs, STATES, Sa, Ta, Us, Vi, Vr, Vs, WebGL, Wi, Wr, Wt, Xi, Xr, Xt, Yi, Yr, Yt, Zt, _a, _box, _idle, _raycaster, _sphere, _v1$f, _v2$4, _v20, addToIdle, addToTicker, animation, ao, as, audioContext, audioController$1, audiobufferLoader, audiocontext, ba, bi, bufferLoader$1, client, client$1, co, createDelayedCall, createTween, cs, customEase, customEasesCache, dataObject, deleteFromCache$3, di, disposeAudioBuffers, domInteraction, ea, ease, easeInPower, easeIns, easeMap, easeTypes, ei, eventemitter3Exports, events, events$1, fi, fo, functionStrRegexp, gamepad, gamepad$1, getEase, gi, gn, go, gui, gui$1, ho, idleCbs, idleTick, ii, jn, jr, js, key, ks, li, ln, lo, ls, math, meshInteraction, miscutils, mn, mo, noop$1, noop$2, numberUnitRegexp, offlineAudioContext, oo, os, parser, po, qa, qi, qn, qr, qt, removeFromIdle, renderEvents, renderInfo, requireEventemitter3, ro, rs, setAudioBuffersPath, so, ss, storage, t$1, ticker, tn, to, touch, touches, touches$1, tween, un, uo, update, us, utils, vn, wa, wheel, wheel$1, xa, xi, ya, ys, zs };
