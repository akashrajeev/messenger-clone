// vendor-svelte-runtime — reconstructed from messenger.abeto.co bundle (Vite chunk App3D-DwM1eiaC.js)

var No = Object.defineProperty;
var Za = (r) => {
  throw TypeError(r);
};
var Oo = (r, e, i) =>
  e in r
    ? No(r, e, { enumerable: !0, configurable: !0, writable: !0, value: i })
    : (r[e] = i);
var Ye = (r, e, i) => Oo(r, typeof e != "symbol" ? e + "" : e, i),
  ma = (r, e, i) => e.has(r) || Za("Cannot " + i);
var L = (r, e, i) => (
    ma(r, e, "read from private field"),
    i ? i.call(r) : e.get(r)
  ),
  oe = (r, e, i) =>
    e.has(r)
      ? Za("Cannot add the same private member more than once")
      : e instanceof WeakSet
        ? e.add(r)
        : e.set(r, i),
  ze = (r, e, i, s) => (
    ma(r, e, "write to private field"),
    s ? s.call(r, i) : e.set(r, i),
    i
  ),
  Ee = (r, e, i) => (ma(r, e, "access private method"), i);
var Mr = (r, e, i, s) => ({
  set _(a) {
    ze(r, e, a, i);
  },
  get _() {
    return L(r, e, s);
  },
});
const DEV = !1;
var is_array = Array.isArray,
  index_of = Array.prototype.indexOf,
  array_from = Array.from,
  define_property = Object.defineProperty,
  get_descriptor = Object.getOwnPropertyDescriptor,
  object_prototype = Object.prototype,
  array_prototype = Array.prototype,
  get_prototype_of = Object.getPrototypeOf,
  is_extensible = Object.isExtensible;
function run_all(r) {
  for (var e = 0; e < r.length; e++) r[e]();
}
function deferred() {
  var r,
    e,
    i = new Promise((s, a) => {
      ((r = s), (e = a));
    });
  return { promise: i, resolve: r, reject: e };
}
const DERIVED = 2,
  EFFECT = 4,
  RENDER_EFFECT = 8,
  BLOCK_EFFECT = 16,
  BRANCH_EFFECT = 32,
  ROOT_EFFECT = 64,
  BOUNDARY_EFFECT = 128,
  UNOWNED = 256,
  DISCONNECTED = 512,
  CLEAN = 1024,
  DIRTY = 2048,
  MAYBE_DIRTY = 4096,
  INERT = 8192,
  DESTROYED = 16384,
  EFFECT_RAN = 32768,
  EFFECT_TRANSPARENT = 65536,
  INSPECT_EFFECT = 1 << 17,
  HEAD_EFFECT = 1 << 18,
  EFFECT_PRESERVED = 1 << 19,
  USER_EFFECT = 1 << 20,
  REACTION_IS_UPDATING = 1 << 21,
  ASYNC = 1 << 22,
  ERROR_VALUE = 1 << 23,
  STATE_SYMBOL = Symbol("$state"),
  STALE_REACTION = new (class extends Error {
    constructor() {
      super(...arguments);
      Ye(this, "name", "StaleReactionError");
      Ye(
        this,
        "message",
        "The reaction that called `getAbortSignal()` was re-run or destroyed",
      );
    }
  })();
function effect_in_teardown(r) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function effect_in_unowned_derived() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function effect_orphan(r) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function effect_update_depth_exceeded() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function state_descriptors_fixed() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function state_prototype_fixed() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function state_unsafe_mutation() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
const TEMPLATE_FRAGMENT = 1,
  TEMPLATE_USE_IMPORT_NODE = 2,
  UNINITIALIZED = Symbol();
function equals$1(r) {
  return r === this.v;
}
let legacy_mode_flag = !1,
  tracing_mode_flag = !1;
function enable_legacy_mode_flag() {
  legacy_mode_flag = !0;
}
let component_context = null;
function set_component_context(r) {
  component_context = r;
}
function push(r, e = !1, i) {
  component_context = {
    p: component_context,
    c: null,
    e: null,
    s: r,
    x: null,
    l: legacy_mode_flag && !e ? { s: null, u: null, $: [] } : null,
  };
}
function pop(r) {
  var e = component_context,
    i = e.e;
  if (i !== null) {
    e.e = null;
    for (var s of i) create_user_effect(s);
  }
  return (r !== void 0 && (e.x = r), (component_context = e.p), r ?? {});
}
function is_runes() {
  return (
    !legacy_mode_flag ||
    (component_context !== null && component_context.l === null)
  );
}
const adjustments = new WeakMap();
function handle_error(r) {
  var e = active_effect;
  if (e === null) return ((active_reaction.f |= ERROR_VALUE), r);
  if ((e.f & EFFECT_RAN) === 0) {
    if ((e.f & BOUNDARY_EFFECT) === 0)
      throw (!e.parent && r instanceof Error && apply_adjustments(r), r);
    e.b.error(r);
  } else invoke_error_boundary(r, e);
}
function invoke_error_boundary(r, e) {
  for (; e !== null;) {
    if ((e.f & BOUNDARY_EFFECT) !== 0)
      try {
        e.b.error(r);
        return;
      } catch (i) {
        r = i;
      }
    e = e.parent;
  }
  throw (r instanceof Error && apply_adjustments(r), r);
}
function apply_adjustments(r) {
  const e = adjustments.get(r);
  e &&
    (define_property(r, "message", { value: e.message }),
    define_property(r, "stack", { value: e.stack }));
}
let micro_tasks = [];
function run_micro_tasks() {
  var r = micro_tasks;
  ((micro_tasks = []), run_all(r));
}
function queue_micro_task(r) {
  (micro_tasks.length === 0 && queueMicrotask(run_micro_tasks),
    micro_tasks.push(r));
}
function destroy_derived_effects(r) {
  var e = r.effects;
  if (e !== null) {
    r.effects = null;
    for (var i = 0; i < e.length; i += 1) destroy_effect(e[i]);
  }
}
function get_derived_parent_effect(r) {
  for (var e = r.parent; e !== null;) {
    if ((e.f & DERIVED) === 0) return e;
    e = e.parent;
  }
  return null;
}
function execute_derived(r) {
  var e,
    i = active_effect;
  set_active_effect(get_derived_parent_effect(r));
  try {
    (destroy_derived_effects(r), (e = update_reaction(r)));
  } finally {
    set_active_effect(i);
  }
  return e;
}
function update_derived(r) {
  var e = execute_derived(r);
  if (
    (r.equals(e) || ((r.v = e), (r.wv = increment_write_version())),
    !is_destroying_effect)
  ) {
    var i =
      (skip_reaction || (r.f & UNOWNED) !== 0) && r.deps !== null
        ? MAYBE_DIRTY
        : CLEAN;
    set_signal_status(r, i);
  }
}
const batches = new Set();
let current_batch = null,
  effect_pending_updates = new Set(),
  tasks = [];
function dequeue() {
  const r = tasks.shift();
  (tasks.length > 0 && queueMicrotask(dequeue), r());
}
let queued_root_effects = [],
  last_scheduled_effect = null,
  is_flushing = !1;
var Ss, Kn, hn, Cs, Es, Sn, Jn, En, dn, Zn, Ts, Ms, Ti, no, Ir, ga;
const Fr = class Fr {
  constructor() {
    oe(this, Ti);
    Ye(this, "current", new Map());
    oe(this, Ss, new Map());
    oe(this, Kn, new Set());
    oe(this, hn, 0);
    oe(this, Cs, null);
    oe(this, Es, !1);
    oe(this, Sn, []);
    oe(this, Jn, []);
    oe(this, En, []);
    oe(this, dn, []);
    oe(this, Zn, []);
    oe(this, Ts, []);
    oe(this, Ms, []);
    Ye(this, "skipped_effects", new Set());
  }
  process(e) {
    var a;
    queued_root_effects = [];
    for (const o of e) Ee(this, Ti, no).call(this, o);
    if (L(this, Sn).length === 0 && L(this, hn) === 0) {
      Ee(this, Ti, ga).call(this);
      var i = L(this, En),
        s = L(this, dn);
      (ze(this, En, []),
        ze(this, dn, []),
        ze(this, Zn, []),
        (current_batch = null),
        flush_queued_effects(i),
        flush_queued_effects(s),
        current_batch === null ? (current_batch = this) : batches.delete(this),
        (a = L(this, Cs)) == null || a.resolve());
    } else
      (Ee(this, Ti, Ir).call(this, L(this, En)),
        Ee(this, Ti, Ir).call(this, L(this, dn)),
        Ee(this, Ti, Ir).call(this, L(this, Zn)));
    for (const o of L(this, Sn)) update_effect(o);
    for (const o of L(this, Jn)) update_effect(o);
    (ze(this, Sn, []), ze(this, Jn, []));
  }
  capture(e, i) {
    (L(this, Ss).has(e) || L(this, Ss).set(e, i), this.current.set(e, e.v));
  }
  activate() {
    current_batch = this;
  }
  deactivate() {
    current_batch = null;
    for (const e of effect_pending_updates)
      if ((effect_pending_updates.delete(e), e(), current_batch !== null))
        break;
  }
  neuter() {
    ze(this, Es, !0);
  }
  flush() {
    (queued_root_effects.length > 0
      ? flush_effects()
      : Ee(this, Ti, ga).call(this),
      current_batch === this &&
        (L(this, hn) === 0 && batches.delete(this), this.deactivate()));
  }
  increment() {
    ze(this, hn, L(this, hn) + 1);
  }
  decrement() {
    if ((ze(this, hn, L(this, hn) - 1), L(this, hn) === 0)) {
      for (const e of L(this, Ts))
        (set_signal_status(e, DIRTY), schedule_effect(e));
      for (const e of L(this, Ms))
        (set_signal_status(e, MAYBE_DIRTY), schedule_effect(e));
      (ze(this, En, []), ze(this, dn, []), this.flush());
    } else this.deactivate();
  }
  add_callback(e) {
    L(this, Kn).add(e);
  }
  settled() {
    return (L(this, Cs) ?? ze(this, Cs, deferred())).promise;
  }
  static ensure() {
    if (current_batch === null) {
      const e = (current_batch = new Fr());
      (batches.add(current_batch),
        Fr.enqueue(() => {
          current_batch === e && e.flush();
        }));
    }
    return current_batch;
  }
  static enqueue(e) {
    (tasks.length === 0 && queueMicrotask(dequeue), tasks.unshift(e));
  }
};
((Ss = new WeakMap()),
  (Kn = new WeakMap()),
  (hn = new WeakMap()),
  (Cs = new WeakMap()),
  (Es = new WeakMap()),
  (Sn = new WeakMap()),
  (Jn = new WeakMap()),
  (En = new WeakMap()),
  (dn = new WeakMap()),
  (Zn = new WeakMap()),
  (Ts = new WeakMap()),
  (Ms = new WeakMap()),
  (Ti = new WeakSet()),
  (no = function (e) {
    var p;
    e.f ^= CLEAN;
    for (var i = e.first; i !== null;) {
      var s = i.f,
        a = (s & (BRANCH_EFFECT | ROOT_EFFECT)) !== 0,
        o = a && (s & CLEAN) !== 0,
        l = o || (s & INERT) !== 0 || this.skipped_effects.has(i);
      if (!l && i.fn !== null) {
        if (a) i.f ^= CLEAN;
        else if ((s & EFFECT) !== 0) L(this, dn).push(i);
        else if ((s & CLEAN) === 0)
          if ((s & ASYNC) !== 0) {
            var c = (p = i.b) != null && p.pending ? L(this, Jn) : L(this, Sn);
            c.push(i);
          } else
            is_dirty(i) &&
              ((i.f & BLOCK_EFFECT) !== 0 && L(this, Zn).push(i),
              update_effect(i));
        var h = i.first;
        if (h !== null) {
          i = h;
          continue;
        }
      }
      var d = i.parent;
      for (i = i.next; i === null && d !== null;)
        ((i = d.next), (d = d.parent));
    }
  }),
  (Ir = function (e) {
    for (const i of e)
      (((i.f & DIRTY) !== 0 ? L(this, Ts) : L(this, Ms)).push(i),
        set_signal_status(i, CLEAN));
    e.length = 0;
  }),
  (ga = function () {
    if (!L(this, Es)) for (const e of L(this, Kn)) e();
    L(this, Kn).clear();
  }));
let Batch = Fr;
function flush_effects() {
  var r = is_updating_effect;
  is_flushing = !0;
  try {
    var e = 0;
    for (set_is_updating_effect(!0); queued_root_effects.length > 0;) {
      var i = Batch.ensure();
      if (e++ > 1e3) {
        var s, a;
        infinite_loop_guard();
      }
      (i.process(queued_root_effects), old_values.clear());
    }
  } finally {
    ((is_flushing = !1),
      set_is_updating_effect(r),
      (last_scheduled_effect = null));
  }
}
function infinite_loop_guard() {
  try {
    effect_update_depth_exceeded();
  } catch (r) {
    invoke_error_boundary(r, last_scheduled_effect);
  }
}
let eager_block_effects = null;
function flush_queued_effects(r) {
  var e = r.length;
  if (e !== 0) {
    for (var i = 0; i < e;) {
      var s = r[i++];
      if (
        (s.f & (DESTROYED | INERT)) === 0 &&
        is_dirty(s) &&
        ((eager_block_effects = []),
        update_effect(s),
        s.deps === null &&
          s.first === null &&
          s.nodes_start === null &&
          (s.teardown === null && s.ac === null
            ? unlink_effect(s)
            : (s.fn = null)),
        (eager_block_effects == null ? void 0 : eager_block_effects.length) > 0)
      ) {
        old_values.clear();
        for (const a of eager_block_effects) update_effect(a);
        eager_block_effects = [];
      }
    }
    eager_block_effects = null;
  }
}
function schedule_effect(r) {
  for (var e = (last_scheduled_effect = r); e.parent !== null;) {
    e = e.parent;
    var i = e.f;
    if (is_flushing && e === active_effect && (i & BLOCK_EFFECT) !== 0) return;
    if ((i & (ROOT_EFFECT | BRANCH_EFFECT)) !== 0) {
      if ((i & CLEAN) === 0) return;
      e.f ^= CLEAN;
    }
  }
  queued_root_effects.push(e);
}
const old_values = new Map();
function source(r, e) {
  var i = { f: 0, v: r, reactions: null, equals: equals$1, rv: 0, wv: 0 };
  return i;
}
function state(r, e) {
  const i = source(r);
  return (push_reaction_value(i), i);
}
function set(r, e, i = !1) {
  active_reaction !== null &&
    (!untracking || (active_reaction.f & INSPECT_EFFECT) !== 0) &&
    is_runes() &&
    (active_reaction.f & (DERIVED | BLOCK_EFFECT | ASYNC | INSPECT_EFFECT)) !==
      0 &&
    !(current_sources != null && current_sources.includes(r)) &&
    state_unsafe_mutation();
  let s = i ? proxy(e) : e;
  return internal_set(r, s);
}
function internal_set(r, e) {
  if (!r.equals(e)) {
    var i = r.v;
    (is_destroying_effect ? old_values.set(r, e) : old_values.set(r, i),
      (r.v = e));
    var s = Batch.ensure();
    (s.capture(r, i),
      (r.f & DERIVED) !== 0 &&
        ((r.f & DIRTY) !== 0 && execute_derived(r),
        set_signal_status(r, (r.f & UNOWNED) === 0 ? CLEAN : MAYBE_DIRTY)),
      (r.wv = increment_write_version()),
      mark_reactions(r, DIRTY),
      is_runes() &&
        active_effect !== null &&
        (active_effect.f & CLEAN) !== 0 &&
        (active_effect.f & (BRANCH_EFFECT | ROOT_EFFECT)) === 0 &&
        (untracked_writes === null
          ? set_untracked_writes([r])
          : untracked_writes.push(r)));
  }
  return e;
}
function increment(r) {
  set(r, r.v + 1);
}
function mark_reactions(r, e) {
  var i = r.reactions;
  if (i !== null)
    for (var s = is_runes(), a = i.length, o = 0; o < a; o++) {
      var l = i[o],
        c = l.f;
      if (!(!s && l === active_effect)) {
        var h = (c & DIRTY) === 0;
        (h && set_signal_status(l, e),
          (c & DERIVED) !== 0
            ? mark_reactions(l, MAYBE_DIRTY)
            : h &&
              ((c & BLOCK_EFFECT) !== 0 &&
                eager_block_effects !== null &&
                eager_block_effects.push(l),
              schedule_effect(l)));
      }
    }
}
function proxy(r) {
  if (typeof r != "object" || r === null || STATE_SYMBOL in r) return r;
  const e = get_prototype_of(r);
  if (e !== object_prototype && e !== array_prototype) return r;
  var i = new Map(),
    s = is_array(r),
    a = state(0),
    o = update_version,
    l = (c) => {
      if (update_version === o) return c();
      var h = active_reaction,
        d = update_version;
      (set_active_reaction(null), set_update_version(o));
      var p = c();
      return (set_active_reaction(h), set_update_version(d), p);
    };
  return (
    s && i.set("length", state(r.length)),
    new Proxy(r, {
      defineProperty(c, h, d) {
        (!("value" in d) ||
          d.configurable === !1 ||
          d.enumerable === !1 ||
          d.writable === !1) &&
          state_descriptors_fixed();
        var p = i.get(h);
        return (
          p === void 0
            ? (p = l(() => {
                var f = state(d.value);
                return (i.set(h, f), f);
              }))
            : set(p, d.value, !0),
          !0
        );
      },
      deleteProperty(c, h) {
        var d = i.get(h);
        if (d === void 0) {
          if (h in c) {
            const p = l(() => state(UNINITIALIZED));
            (i.set(h, p), increment(a));
          }
        } else (set(d, UNINITIALIZED), increment(a));
        return !0;
      },
      get(c, h, d) {
        var x;
        if (h === STATE_SYMBOL) return r;
        var p = i.get(h),
          f = h in c;
        if (
          (p === void 0 &&
            (!f || ((x = get_descriptor(c, h)) != null && x.writable)) &&
            ((p = l(() => {
              var b = proxy(f ? c[h] : UNINITIALIZED),
                T = state(b);
              return T;
            })),
            i.set(h, p)),
          p !== void 0)
        ) {
          var _ = get(p);
          return _ === UNINITIALIZED ? void 0 : _;
        }
        return Reflect.get(c, h, d);
      },
      getOwnPropertyDescriptor(c, h) {
        var d = Reflect.getOwnPropertyDescriptor(c, h);
        if (d && "value" in d) {
          var p = i.get(h);
          p && (d.value = get(p));
        } else if (d === void 0) {
          var f = i.get(h),
            _ = f == null ? void 0 : f.v;
          if (f !== void 0 && _ !== UNINITIALIZED)
            return { enumerable: !0, configurable: !0, value: _, writable: !0 };
        }
        return d;
      },
      has(c, h) {
        var _;
        if (h === STATE_SYMBOL) return !0;
        var d = i.get(h),
          p = (d !== void 0 && d.v !== UNINITIALIZED) || Reflect.has(c, h);
        if (
          d !== void 0 ||
          (active_effect !== null &&
            (!p || ((_ = get_descriptor(c, h)) != null && _.writable)))
        ) {
          d === void 0 &&
            ((d = l(() => {
              var x = p ? proxy(c[h]) : UNINITIALIZED,
                b = state(x);
              return b;
            })),
            i.set(h, d));
          var f = get(d);
          if (f === UNINITIALIZED) return !1;
        }
        return p;
      },
      set(c, h, d, p) {
        var R;
        var f = i.get(h),
          _ = h in c;
        if (s && h === "length")
          for (var x = d; x < f.v; x += 1) {
            var b = i.get(x + "");
            b !== void 0
              ? set(b, UNINITIALIZED)
              : x in c &&
                ((b = l(() => state(UNINITIALIZED))), i.set(x + "", b));
          }
        if (f === void 0)
          (!_ || ((R = get_descriptor(c, h)) != null && R.writable)) &&
            ((f = l(() => state(void 0))), set(f, proxy(d)), i.set(h, f));
        else {
          _ = f.v !== UNINITIALIZED;
          var T = l(() => proxy(d));
          set(f, T);
        }
        var M = Reflect.getOwnPropertyDescriptor(c, h);
        if ((M != null && M.set && M.set.call(p, d), !_)) {
          if (s && typeof h == "string") {
            var w = i.get("length"),
              D = Number(h);
            Number.isInteger(D) && D >= w.v && set(w, D + 1);
          }
          increment(a);
        }
        return !0;
      },
      ownKeys(c) {
        get(a);
        var h = Reflect.ownKeys(c).filter((f) => {
          var _ = i.get(f);
          return _ === void 0 || _.v !== UNINITIALIZED;
        });
        for (var [d, p] of i) p.v !== UNINITIALIZED && !(d in c) && h.push(d);
        return h;
      },
      setPrototypeOf() {
        state_prototype_fixed();
      },
    })
  );
}
var $window, is_firefox, first_child_getter, next_sibling_getter;
function init_operations() {
  if ($window === void 0) {
    (($window = window), (is_firefox = /Firefox/.test(navigator.userAgent)));
    var r = Element.prototype,
      e = Node.prototype,
      i = Text.prototype;
    ((first_child_getter = get_descriptor(e, "firstChild").get),
      (next_sibling_getter = get_descriptor(e, "nextSibling").get),
      is_extensible(r) &&
        ((r.__click = void 0),
        (r.__className = void 0),
        (r.__attributes = null),
        (r.__style = void 0),
        (r.__e = void 0)),
      is_extensible(i) && (i.__t = void 0));
  }
}
function create_text(r = "") {
  return document.createTextNode(r);
}
function get_first_child(r) {
  return first_child_getter.call(r);
}
function get_next_sibling(r) {
  return next_sibling_getter.call(r);
}
function child(r, e) {
  return get_first_child(r);
}
function first_child(r, e) {
  {
    var i = get_first_child(r);
    return i instanceof Comment && i.data === "" ? get_next_sibling(i) : i;
  }
}
function sibling(r, e = 1, i = !1) {
  let s = r;
  for (; e--;) s = get_next_sibling(s);
  return s;
}
function should_defer_append() {
  return !1;
}
function without_reactive_context(r) {
  var e = active_reaction,
    i = active_effect;
  (set_active_reaction(null), set_active_effect(null));
  try {
    return r();
  } finally {
    (set_active_reaction(e), set_active_effect(i));
  }
}
function validate_effect(r) {
  (active_effect === null && active_reaction === null && effect_orphan(),
    active_reaction !== null &&
      (active_reaction.f & UNOWNED) !== 0 &&
      active_effect === null &&
      effect_in_unowned_derived(),
    is_destroying_effect && effect_in_teardown());
}
function push_effect(r, e) {
  var i = e.last;
  i === null
    ? (e.last = e.first = r)
    : ((i.next = r), (r.prev = i), (e.last = r));
}
function create_effect(r, e, i, s = !0) {
  var a = active_effect;
  a !== null && (a.f & INERT) !== 0 && (r |= INERT);
  var o = {
    ctx: component_context,
    deps: null,
    nodes_start: null,
    nodes_end: null,
    f: r | DIRTY,
    first: null,
    fn: e,
    last: null,
    next: null,
    parent: a,
    b: a && a.b,
    prev: null,
    teardown: null,
    transitions: null,
    wv: 0,
    ac: null,
  };
  if (i)
    try {
      (update_effect(o), (o.f |= EFFECT_RAN));
    } catch (h) {
      throw (destroy_effect(o), h);
    }
  else e !== null && schedule_effect(o);
  if (s) {
    var l = o;
    if (
      (i &&
        l.deps === null &&
        l.teardown === null &&
        l.nodes_start === null &&
        l.first === l.last &&
        (l.f & EFFECT_PRESERVED) === 0 &&
        (l = l.first),
      l !== null &&
        ((l.parent = a),
        a !== null && push_effect(l, a),
        active_reaction !== null &&
          (active_reaction.f & DERIVED) !== 0 &&
          (r & ROOT_EFFECT) === 0))
    ) {
      var c = active_reaction;
      (c.effects ?? (c.effects = [])).push(l);
    }
  }
  return o;
}
function user_effect(r) {
  validate_effect();
  var e = active_effect.f,
    i = !active_reaction && (e & BRANCH_EFFECT) !== 0 && (e & EFFECT_RAN) === 0;
  if (i) {
    var s = component_context;
    (s.e ?? (s.e = [])).push(r);
  } else return create_user_effect(r);
}
function create_user_effect(r) {
  return create_effect(EFFECT | USER_EFFECT, r, !1);
}
function component_root(r) {
  Batch.ensure();
  const e = create_effect(ROOT_EFFECT | EFFECT_PRESERVED, r, !0);
  return (i = {}) =>
    new Promise((s) => {
      i.outro
        ? pause_effect(e, () => {
            (destroy_effect(e), s(void 0));
          })
        : (destroy_effect(e), s(void 0));
    });
}
function effect(r) {
  return create_effect(EFFECT, r, !1);
}
function render_effect(r, e = 0) {
  return create_effect(RENDER_EFFECT | e, r, !0);
}
function block(r, e = 0) {
  var i = create_effect(BLOCK_EFFECT | e, r, !0);
  return i;
}
function branch(r, e = !0) {
  return create_effect(BRANCH_EFFECT | EFFECT_PRESERVED, r, !0, e);
}
function execute_effect_teardown(r) {
  var e = r.teardown;
  if (e !== null) {
    const i = is_destroying_effect,
      s = active_reaction;
    (set_is_destroying_effect(!0), set_active_reaction(null));
    try {
      e.call(null);
    } finally {
      (set_is_destroying_effect(i), set_active_reaction(s));
    }
  }
}
function destroy_effect_children(r, e = !1) {
  var i = r.first;
  for (r.first = r.last = null; i !== null;) {
    const a = i.ac;
    a !== null &&
      without_reactive_context(() => {
        a.abort(STALE_REACTION);
      });
    var s = i.next;
    ((i.f & ROOT_EFFECT) !== 0 ? (i.parent = null) : destroy_effect(i, e),
      (i = s));
  }
}
function destroy_block_effect_children(r) {
  for (var e = r.first; e !== null;) {
    var i = e.next;
    ((e.f & BRANCH_EFFECT) === 0 && destroy_effect(e), (e = i));
  }
}
function destroy_effect(r, e = !0) {
  var i = !1;
  ((e || (r.f & HEAD_EFFECT) !== 0) &&
    r.nodes_start !== null &&
    r.nodes_end !== null &&
    (remove_effect_dom(r.nodes_start, r.nodes_end), (i = !0)),
    destroy_effect_children(r, e && !i),
    remove_reactions(r, 0),
    set_signal_status(r, DESTROYED));
  var s = r.transitions;
  if (s !== null) for (const o of s) o.stop();
  execute_effect_teardown(r);
  var a = r.parent;
  (a !== null && a.first !== null && unlink_effect(r),
    (r.next =
      r.prev =
      r.teardown =
      r.ctx =
      r.deps =
      r.fn =
      r.nodes_start =
      r.nodes_end =
      r.ac =
        null));
}
function remove_effect_dom(r, e) {
  for (; r !== null;) {
    var i = r === e ? null : get_next_sibling(r);
    (r.remove(), (r = i));
  }
}
function unlink_effect(r) {
  var e = r.parent,
    i = r.prev,
    s = r.next;
  (i !== null && (i.next = s),
    s !== null && (s.prev = i),
    e !== null &&
      (e.first === r && (e.first = s), e.last === r && (e.last = i)));
}
function pause_effect(r, e) {
  var i = [];
  (pause_children(r, i, !0),
    run_out_transitions(i, () => {
      (destroy_effect(r), e && e());
    }));
}
function run_out_transitions(r, e) {
  var i = r.length;
  if (i > 0) {
    var s = () => --i || e();
    for (var a of r) a.out(s);
  } else e();
}
function pause_children(r, e, i) {
  if ((r.f & INERT) === 0) {
    if (((r.f ^= INERT), r.transitions !== null))
      for (const l of r.transitions) (l.is_global || i) && e.push(l);
    for (var s = r.first; s !== null;) {
      var a = s.next,
        o = (s.f & EFFECT_TRANSPARENT) !== 0 || (s.f & BRANCH_EFFECT) !== 0;
      (pause_children(s, e, o ? i : !1), (s = a));
    }
  }
}
function resume_effect(r) {
  resume_children(r, !0);
}
function resume_children(r, e) {
  if ((r.f & INERT) !== 0) {
    ((r.f ^= INERT),
      (r.f & CLEAN) === 0 && (set_signal_status(r, DIRTY), schedule_effect(r)));
    for (var i = r.first; i !== null;) {
      var s = i.next,
        a = (i.f & EFFECT_TRANSPARENT) !== 0 || (i.f & BRANCH_EFFECT) !== 0;
      (resume_children(i, a ? e : !1), (i = s));
    }
    if (r.transitions !== null)
      for (const o of r.transitions) (o.is_global || e) && o.in();
  }
}
let is_updating_effect = !1;
function set_is_updating_effect(r) {
  is_updating_effect = r;
}
let is_destroying_effect = !1;
function set_is_destroying_effect(r) {
  is_destroying_effect = r;
}
let active_reaction = null,
  untracking = !1;
function set_active_reaction(r) {
  active_reaction = r;
}
let active_effect = null;
function set_active_effect(r) {
  active_effect = r;
}
let current_sources = null;
function push_reaction_value(r) {
  active_reaction !== null &&
    (current_sources === null
      ? (current_sources = [r])
      : current_sources.push(r));
}
let new_deps = null,
  skipped_deps = 0,
  untracked_writes = null;
function set_untracked_writes(r) {
  untracked_writes = r;
}
let write_version = 1,
  read_version = 0,
  update_version = read_version;
function set_update_version(r) {
  update_version = r;
}
let skip_reaction = !1;
function increment_write_version() {
  return ++write_version;
}
function is_dirty(r) {
  var f;
  var e = r.f;
  if ((e & DIRTY) !== 0) return !0;
  if ((e & MAYBE_DIRTY) !== 0) {
    var i = r.deps,
      s = (e & UNOWNED) !== 0;
    if (i !== null) {
      var a,
        o,
        l = (e & DISCONNECTED) !== 0,
        c = s && active_effect !== null && !skip_reaction,
        h = i.length;
      if (
        (l || c) &&
        (active_effect === null || (active_effect.f & DESTROYED) === 0)
      ) {
        var d = r,
          p = d.parent;
        for (a = 0; a < h; a++)
          ((o = i[a]),
            (l ||
              !(
                (f = o == null ? void 0 : o.reactions) != null && f.includes(d)
              )) &&
              (o.reactions ?? (o.reactions = [])).push(d));
        (l && (d.f ^= DISCONNECTED),
          c && p !== null && (p.f & UNOWNED) === 0 && (d.f ^= UNOWNED));
      }
      for (a = 0; a < h; a++)
        if (((o = i[a]), is_dirty(o) && update_derived(o), o.wv > r.wv))
          return !0;
    }
    (!s || (active_effect !== null && !skip_reaction)) &&
      set_signal_status(r, CLEAN);
  }
  return !1;
}
function schedule_possible_effect_self_invalidation(r, e, i = !0) {
  var s = r.reactions;
  if (s !== null && !(current_sources != null && current_sources.includes(r)))
    for (var a = 0; a < s.length; a++) {
      var o = s[a];
      (o.f & DERIVED) !== 0
        ? schedule_possible_effect_self_invalidation(o, e, !1)
        : e === o &&
          (i
            ? set_signal_status(o, DIRTY)
            : (o.f & CLEAN) !== 0 && set_signal_status(o, MAYBE_DIRTY),
          schedule_effect(o));
    }
}
function update_reaction(r) {
  var T;
  var e = new_deps,
    i = skipped_deps,
    s = untracked_writes,
    a = active_reaction,
    o = skip_reaction,
    l = current_sources,
    c = component_context,
    h = untracking,
    d = update_version,
    p = r.f;
  ((new_deps = null),
    (skipped_deps = 0),
    (untracked_writes = null),
    (skip_reaction =
      (p & UNOWNED) !== 0 &&
      (untracking || !is_updating_effect || active_reaction === null)),
    (active_reaction = (p & (BRANCH_EFFECT | ROOT_EFFECT)) === 0 ? r : null),
    (current_sources = null),
    set_component_context(r.ctx),
    (untracking = !1),
    (update_version = ++read_version),
    r.ac !== null &&
      (without_reactive_context(() => {
        r.ac.abort(STALE_REACTION);
      }),
      (r.ac = null)));
  try {
    r.f |= REACTION_IS_UPDATING;
    var f = r.fn,
      _ = f(),
      x = r.deps;
    if (new_deps !== null) {
      var b;
      if ((remove_reactions(r, skipped_deps), x !== null && skipped_deps > 0))
        for (
          x.length = skipped_deps + new_deps.length, b = 0;
          b < new_deps.length;
          b++
        )
          x[skipped_deps + b] = new_deps[b];
      else r.deps = x = new_deps;
      if (!skip_reaction || ((p & DERIVED) !== 0 && r.reactions !== null))
        for (b = skipped_deps; b < x.length; b++)
          ((T = x[b]).reactions ?? (T.reactions = [])).push(r);
    } else
      x !== null &&
        skipped_deps < x.length &&
        (remove_reactions(r, skipped_deps), (x.length = skipped_deps));
    if (
      is_runes() &&
      untracked_writes !== null &&
      !untracking &&
      x !== null &&
      (r.f & (DERIVED | MAYBE_DIRTY | DIRTY)) === 0
    )
      for (b = 0; b < untracked_writes.length; b++)
        schedule_possible_effect_self_invalidation(untracked_writes[b], r);
    return (
      a !== null &&
        a !== r &&
        (read_version++,
        untracked_writes !== null &&
          (s === null ? (s = untracked_writes) : s.push(...untracked_writes))),
      (r.f & ERROR_VALUE) !== 0 && (r.f ^= ERROR_VALUE),
      _
    );
  } catch (M) {
    return handle_error(M);
  } finally {
    ((r.f ^= REACTION_IS_UPDATING),
      (new_deps = e),
      (skipped_deps = i),
      (untracked_writes = s),
      (active_reaction = a),
      (skip_reaction = o),
      (current_sources = l),
      set_component_context(c),
      (untracking = h),
      (update_version = d));
  }
}
function remove_reaction(r, e) {
  let i = e.reactions;
  if (i !== null) {
    var s = index_of.call(i, r);
    if (s !== -1) {
      var a = i.length - 1;
      a === 0 ? (i = e.reactions = null) : ((i[s] = i[a]), i.pop());
    }
  }
  i === null &&
    (e.f & DERIVED) !== 0 &&
    (new_deps === null || !new_deps.includes(e)) &&
    (set_signal_status(e, MAYBE_DIRTY),
    (e.f & (UNOWNED | DISCONNECTED)) === 0 && (e.f ^= DISCONNECTED),
    destroy_derived_effects(e),
    remove_reactions(e, 0));
}
function remove_reactions(r, e) {
  var i = r.deps;
  if (i !== null) for (var s = e; s < i.length; s++) remove_reaction(r, i[s]);
}
function update_effect(r) {
  var e = r.f;
  if ((e & DESTROYED) === 0) {
    set_signal_status(r, CLEAN);
    var i = active_effect,
      s = is_updating_effect;
    ((active_effect = r), (is_updating_effect = !0));
    try {
      ((e & BLOCK_EFFECT) !== 0
        ? destroy_block_effect_children(r)
        : destroy_effect_children(r),
        execute_effect_teardown(r));
      var a = update_reaction(r);
      ((r.teardown = typeof a == "function" ? a : null),
        (r.wv = write_version));
      var o;
    } finally {
      ((is_updating_effect = s), (active_effect = i));
    }
  }
}
function get(r) {
  var e = r.f,
    i = (e & DERIVED) !== 0;
  if (active_reaction !== null && !untracking) {
    var s = active_effect !== null && (active_effect.f & DESTROYED) !== 0;
    if (!s && !(current_sources != null && current_sources.includes(r))) {
      var a = active_reaction.deps;
      if ((active_reaction.f & REACTION_IS_UPDATING) !== 0)
        r.rv < read_version &&
          ((r.rv = read_version),
          new_deps === null && a !== null && a[skipped_deps] === r
            ? skipped_deps++
            : new_deps === null
              ? (new_deps = [r])
              : (!skip_reaction || !new_deps.includes(r)) && new_deps.push(r));
      else {
        (active_reaction.deps ?? (active_reaction.deps = [])).push(r);
        var o = r.reactions;
        o === null
          ? (r.reactions = [active_reaction])
          : o.includes(active_reaction) || o.push(active_reaction);
      }
    }
  } else if (i && r.deps === null && r.effects === null) {
    var l = r,
      c = l.parent;
    c !== null && (c.f & UNOWNED) === 0 && (l.f ^= UNOWNED);
  }
  if (is_destroying_effect) {
    if (old_values.has(r)) return old_values.get(r);
    if (i) {
      l = r;
      var h = l.v;
      return (
        (((l.f & CLEAN) === 0 && l.reactions !== null) ||
          depends_on_old_values(l)) &&
          (h = execute_derived(l)),
        old_values.set(l, h),
        h
      );
    }
  } else i && ((l = r), is_dirty(l) && update_derived(l));
  if ((r.f & ERROR_VALUE) !== 0) throw r.v;
  return r.v;
}
function depends_on_old_values(r) {
  if (r.v === UNINITIALIZED) return !0;
  if (r.deps === null) return !1;
  for (const e of r.deps)
    if (
      old_values.has(e) ||
      ((e.f & DERIVED) !== 0 && depends_on_old_values(e))
    )
      return !0;
  return !1;
}
function untrack(r) {
  var e = untracking;
  try {
    return ((untracking = !0), r());
  } finally {
    untracking = e;
  }
}
const STATUS_MASK = -7169;
function set_signal_status(r, e) {
  r.f = (r.f & STATUS_MASK) | e;
}
function create_fragment_from_html(r) {
  var e = document.createElement("template");
  return ((e.innerHTML = r.replaceAll("<!>", "<!---->")), e.content);
}
function assign_nodes(r, e) {
  var i = active_effect;
  i.nodes_start === null && ((i.nodes_start = r), (i.nodes_end = e));
}
function from_html(r, e) {
  var i = (e & TEMPLATE_FRAGMENT) !== 0,
    s = (e & TEMPLATE_USE_IMPORT_NODE) !== 0,
    a,
    o = !r.startsWith("<!>");
  return () => {
    a === void 0 &&
      ((a = create_fragment_from_html(o ? r : "<!>" + r)),
      i || (a = get_first_child(a)));
    var l = s || is_firefox ? document.importNode(a, !0) : a.cloneNode(!0);
    if (i) {
      var c = get_first_child(l),
        h = l.lastChild;
      assign_nodes(c, h);
    } else assign_nodes(l, l);
    return l;
  };
}
function comment() {
  var r = document.createDocumentFragment(),
    e = document.createComment(""),
    i = create_text();
  return (r.append(e, i), assign_nodes(e, i), r);
}
function append(r, e) {
  r !== null && r.before(e);
}
function if_block(r, e, i = !1) {
  var s = r,
    a = null,
    o = null,
    l = UNINITIALIZED,
    c = i ? EFFECT_TRANSPARENT : 0,
    h = !1;
  const d = (x, b = !0) => {
    ((h = !0), _(b, x));
  };
  var p = null;
  function f() {
    p !== null && (p.lastChild.remove(), s.before(p), (p = null));
    var x = l ? a : o,
      b = l ? o : a;
    (x && resume_effect(x),
      b &&
        pause_effect(b, () => {
          l ? (o = null) : (a = null);
        }));
  }
  const _ = (x, b) => {
    if (l !== (l = x)) {
      var T = should_defer_append(),
        M = s;
      if (
        (T &&
          ((p = document.createDocumentFragment()),
          p.append((M = create_text()))),
        l
          ? (a ?? (a = b && branch(() => b(M))))
          : (o ?? (o = b && branch(() => b(M)))),
        T)
      ) {
        var w = current_batch,
          D = l ? a : o,
          R = l ? o : a;
        (D && w.skipped_effects.delete(D),
          R && w.skipped_effects.add(R),
          w.add_callback(f));
      } else f();
    }
  };
  block(() => {
    ((h = !1), e(d), h || _(null, null));
  }, c);
}
function is_bound_this(r, e) {
  return r === e || (r == null ? void 0 : r[STATE_SYMBOL]) === e;
}
function bind_this(r = {}, e, i, s) {
  return (
    effect(() => {
      var a, o;
      return (
        render_effect(() => {
          ((a = o),
            (o = []),
            untrack(() => {
              r !== i(...o) &&
                (e(r, ...o), a && is_bound_this(i(...a), r) && e(null, ...a));
            }));
        }),
        () => {
          queue_micro_task(() => {
            o && is_bound_this(i(...o), r) && e(null, ...o);
          });
        }
      );
    }),
    r
  );
}
function prop(r, e, i, s) {
  var a = s,
    o = !0,
    l = () => (o && ((o = !1), (a = s)), a),
    c;
  ((c = r[e]), c === void 0 && s !== void 0 && (c = l()));
  var h;
  return (
    (h = () => {
      var d = r[e];
      return d === void 0 ? l() : ((o = !0), d);
    }),
    h
  );
}
const PUBLIC_VERSION = "5";
var eo;
typeof window < "u" &&
  (
    (eo = window.__svelte ?? (window.__svelte = {})).v ?? (eo.v = new Set())
  ).add(PUBLIC_VERSION);

export { $window, ASYNC, BLOCK_EFFECT, BOUNDARY_EFFECT, BRANCH_EFFECT, Batch, CLEAN, Cs, DERIVED, DESTROYED, DEV, DIRTY, DISCONNECTED, EFFECT, EFFECT_PRESERVED, EFFECT_RAN, EFFECT_TRANSPARENT, ERROR_VALUE, Ee, En, Es, Fr, HEAD_EFFECT, INERT, INSPECT_EFFECT, Ir, Jn, Kn, L, MAYBE_DIRTY, Mr, Ms, No, Oo, PUBLIC_VERSION, REACTION_IS_UPDATING, RENDER_EFFECT, ROOT_EFFECT, STALE_REACTION, STATE_SYMBOL, STATUS_MASK, Sn, Ss, TEMPLATE_FRAGMENT, TEMPLATE_USE_IMPORT_NODE, Ti, Ts, UNINITIALIZED, UNOWNED, USER_EFFECT, Ye, Za, Zn, active_effect, active_reaction, adjustments, append, apply_adjustments, array_from, array_prototype, assign_nodes, batches, bind_this, block, branch, child, comment, component_context, component_root, create_effect, create_fragment_from_html, create_text, create_user_effect, current_batch, current_sources, deferred, define_property, depends_on_old_values, dequeue, destroy_block_effect_children, destroy_derived_effects, destroy_effect, destroy_effect_children, dn, eager_block_effects, effect, effect_in_teardown, effect_in_unowned_derived, effect_orphan, effect_pending_updates, effect_update_depth_exceeded, enable_legacy_mode_flag, eo, equals$1, execute_derived, execute_effect_teardown, first_child, first_child_getter, flush_effects, flush_queued_effects, from_html, ga, get, get_derived_parent_effect, get_descriptor, get_first_child, get_next_sibling, get_prototype_of, handle_error, hn, if_block, increment, increment_write_version, index_of, infinite_loop_guard, init_operations, internal_set, invoke_error_boundary, is_array, is_bound_this, is_destroying_effect, is_dirty, is_extensible, is_firefox, is_flushing, is_runes, is_updating_effect, last_scheduled_effect, legacy_mode_flag, ma, mark_reactions, micro_tasks, new_deps, next_sibling_getter, no, object_prototype, oe, old_values, pause_children, pause_effect, pop, prop, proxy, push, push_effect, push_reaction_value, queue_micro_task, queued_root_effects, read_version, remove_effect_dom, remove_reaction, remove_reactions, render_effect, resume_children, resume_effect, run_all, run_micro_tasks, run_out_transitions, schedule_effect, schedule_possible_effect_self_invalidation, set, set_active_effect, set_active_reaction, set_component_context, set_is_destroying_effect, set_is_updating_effect, set_signal_status, set_untracked_writes, set_update_version, should_defer_append, sibling, skip_reaction, skipped_deps, source, state, state_descriptors_fixed, state_prototype_fixed, state_unsafe_mutation, tasks, tracing_mode_flag, unlink_effect, untrack, untracked_writes, untracking, update_derived, update_effect, update_reaction, update_version, user_effect, validate_effect, without_reactive_context, write_version, ze };
