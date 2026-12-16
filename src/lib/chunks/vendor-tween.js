// vendor-tween — reconstructed from messenger.abeto.co bundle (Vite chunk App3D-DwM1eiaC.js)
import { Ee, L, Ye, oe, ze } from './vendor-svelte-runtime.js';

var Tn, ai, Hi, es, Nr, Or, ts, Is, kr, zr, fn, is, Bs, va, ns;
const Gr = class Gr {
  constructor() {
    oe(this, Bs);
    oe(this, Tn, 0);
    oe(this, ai, []);
    oe(this, Hi, 0);
    oe(this, es, 0);
    oe(this, Nr, 100);
    oe(this, Or, 1e3 / 60);
    oe(this, ts, () => {});
    oe(this, Is, 0);
    oe(this, kr, 0.5);
    oe(this, zr, 5);
    oe(this, fn, []);
    oe(this, is, 1 / 0);
    Ye(this, "_timeScale", 1);
    Ye(this, "_time", 0);
    Ye(this, "_delta", 0);
    Ye(this, "_ratio", 1);
    Ye(this, "_averageFPS", 60);
    Ye(this, "_maxFPS", 0);
    Ye(this, "_frame", 0);
    Ye(this, "_ticking", !1);
    oe(this, ns, () => {
      L(this, ai).length > 0
        ? ze(this, Tn, requestAnimationFrame(L(this, ns)))
        : ze(this, Tn, 0);
      const e = Gr.getTime();
      if (L(this, is) < 1 / 0 && e - L(this, Hi) < 1e3 / L(this, is)) return;
      if (
        ((this._ticking = !0),
        ze(this, es, L(this, Hi)),
        ze(this, Hi, e),
        (this._delta =
          Math.min(L(this, Nr), L(this, Hi) - L(this, es)) * this._timeScale),
        (this._time += this._delta / 1e3),
        (this._ratio = this._delta / L(this, Or)),
        this._frame++,
        L(this, fn).push(this._delta),
        this._time - L(this, Is) >= L(this, kr) &&
          L(this, fn).length >= L(this, zr))
      ) {
        const s = Math.round(
          1e3 / (L(this, fn).reduce((a, o) => a + o, 0) / L(this, fn).length),
        );
        ((this._maxFPS = Math.max(this._maxFPS, s)),
          (this._averageFPS = s),
          L(this, ts).call(this, s),
          (L(this, fn).length = 0),
          ze(this, Is, this._time));
      }
      const i = L(this, ai).slice();
      for (; i.length > 0;)
        i.shift().tick(this._time, this._delta, this._frame);
      this._ticking = !1;
    });
    (ze(this, Hi, Gr.getTime()),
      ze(this, es, L(this, Hi)),
      L(this, ns).call(this));
  }
  static getTime() {
    return performance.now();
  }
  set onAverageFPS(e) {
    ze(this, ts, e);
  }
  get onAverageFPS() {
    return L(this, ts);
  }
  add(e, i = !1) {
    if (!e.tick)
      throw new Error(
        'Elements added to the ticker must have a "tick()" method',
      );
    (i && Ee(this, Bs, va).call(this, e),
      L(this, ai).push(e),
      L(this, Tn) === 0 && ze(this, Tn, requestAnimationFrame(L(this, ns))));
  }
  remove(e) {
    ze(
      this,
      ai,
      L(this, ai).filter((i) => i !== e),
    );
  }
  removeCb(e) {
    ze(
      this,
      ai,
      L(this, ai).filter((i) => i.tick !== e),
    );
  }
  removeAll() {
    ze(this, ai, []);
  }
  limitFPS(e = 1 / 0) {
    ze(this, is, e);
  }
};
((Tn = new WeakMap()),
  (ai = new WeakMap()),
  (Hi = new WeakMap()),
  (es = new WeakMap()),
  (Nr = new WeakMap()),
  (Or = new WeakMap()),
  (ts = new WeakMap()),
  (Is = new WeakMap()),
  (kr = new WeakMap()),
  (zr = new WeakMap()),
  (fn = new WeakMap()),
  (is = new WeakMap()),
  (Bs = new WeakSet()),
  (va = function (e) {
    e.isTween
      ? ze(
          this,
          ai,
          L(this, ai).filter((i) =>
            !i.isTween && !i.isTimeline
              ? !0
              : (i.isTween ? [i] : i._tweens.slice()).every((s) =>
                  s._obj !== e._obj
                    ? !0
                    : (Object.keys(s._from).forEach((a) => {
                        a in e._from && s._removeProp(a);
                      }),
                      !(
                        Object.keys(s._from).length === 0 &&
                        (i.isTween ||
                          ((i._tweens = i._tweens.filter((a) => a !== s)),
                          i._tweens.length === 0))
                      )),
                ),
          ),
        )
      : e.isTimeline &&
        e._tweens.forEach((i) => Ee(this, Bs, va).call(this, i));
  }),
  (ns = new WeakMap()));

export { Bs, Gr, Hi, Is, Nr, Or, Tn, ai, es, fn, is, kr, ns, ts, va, zr };
