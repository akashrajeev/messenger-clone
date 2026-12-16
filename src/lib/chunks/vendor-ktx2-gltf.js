// vendor-ktx2-gltf — reconstructed from messenger.abeto.co bundle (Vite chunk App3D-DwM1eiaC.js)
import { AnimationClip, Bone, Box3, BoxGeometry, BufferAttribute, BufferGeometry, BufferGeometryLoader, ClampToEdgeWrapping, Color, ColorManagement, CompressedArrayTexture, CompressedCubeTexture, CompressedTexture, CurvePath, Data3DTexture, DataTexture, DirectionalLight, DoubleSide, EquirectangularReflectionMapping, EquirectangularRefractionMapping, FileLoader, FloatType, FrontSide, Group, HalfFloatType, ImageBitmapLoader, InstancedBufferAttribute, InstancedBufferGeometry, InstancedMesh, InterleavedBuffer, InterleavedBufferAttribute, Interpolant, InterpolateDiscrete, InterpolateLinear, Line, LineBasicMaterial, LineCurve3, LineLoop, LineSegments, LinearFilter, LinearMipmapLinearFilter, LinearMipmapNearestFilter, LinearSRGBColorSpace, Loader$1, LoaderUtils, Material, MathUtils, Matrix4, Mesh, MeshBasicMaterial, MeshNormalMaterial, MeshPhysicalMaterial, MeshStandardMaterial, MirroredRepeatWrapping, NearestFilter, NearestMipmapLinearFilter, NearestMipmapNearestFilter, NoColorSpace, NumberKeyframeTrack, Object3D, OrthographicCamera, PerspectiveCamera, Plane, PlaneGeometry, PointLight, Points, PointsMaterial, PropertyBinding, Quaternion, QuaternionKeyframeTrack, RED_GREEN_RGTC2_Format, RED_RGTC1_Format, RGBAFormat, RGBA_ASTC_4x4_Format, RGBA_ASTC_6x6_Format, RGBA_BPTC_Format, RGBA_ETC2_EAC_Format, RGBA_PVRTC_2BPPV1_Format, RGBA_PVRTC_4BPPV1_Format, RGBA_S3TC_DXT1_Format, RGBA_S3TC_DXT3_Format, RGBA_S3TC_DXT5_Format, RGBFormat, RGB_BPTC_UNSIGNED_Format, RGB_ETC1_Format, RGB_ETC2_Format, RGB_PVRTC_4BPPV1_Format, RGB_S3TC_DXT1_Format, RGFormat, RGIntegerFormat, RedFormat, RepeatWrapping, SIGNED_RED_GREEN_RGTC2_Format, SIGNED_RED_RGTC1_Format, SRGBColorSpace, Skeleton, SkinnedMesh, Sphere, SpotLight, Texture, TextureLoader, Triangle, TriangleFanDrawMode, TriangleStripDrawMode, TrianglesDrawMode, UnsignedByteType, UnsignedInt101111Type, UnsignedInt5999Type, UnsignedShortType, Vector2, Vector3, Vector4, VectorKeyframeTrack, VideoTexture } from './vendor-three-core.js';
import { DEFAULT_CONSTANT, _raycaster, _v1$f, _v2$4, client$1, createTween, math, miscutils, touches$1 } from './app-core.js';
import { Ee, L, Mr, Ye, oe, ze } from './vendor-svelte-runtime.js';

class planeInteraction {
  constructor({
    camera: e = null,
    normal: i = new Vector3(0, 0, -1),
    constant: s = DEFAULT_CONSTANT,
  } = {}) {
    ((this._camera = e), (this._plane = new Plane(i, s)));
  }
  _unproject(e) {
    return (
      _raycaster.setFromCamera(e, this._camera),
      _raycaster.ray.intersectPlane(this._plane, _v1$f),
      _v1$f
    );
  }
  getTouchPositionOnPlane(e = 0) {
    return this._unproject(touches$1.get(e).position11);
  }
  getPointPositionOnPlane(e) {
    return this._unproject(e);
  }
  getPointPositionOnScreen(e) {
    return (
      _v1$f.copy(e),
      _v1$f.project(this._camera),
      _v1$f.set(
        ((_v1$f.x + 1) / 2) * client$1.screen.w,
        (-(_v1$f.y - 1) / 2) * client$1.screen.h,
        _v1$f.z,
      ),
      _v1$f
    );
  }
  setPlaneFromPoint(e) {
    return (
      _v1$f.copy(this._camera.position).sub(e).normalize(),
      this._plane.setFromNormalAndCoplanarPoint(_v1$f, e),
      this
    );
  }
  setPlaneFromCameraTarget() {
    return this.setPlaneFromPoint(this._camera.target);
  }
  setPlaneFromCameraTargetAndDistance(e) {
    return (
      _v1$f.copy(this._camera.position).sub(this._camera.target).normalize(),
      _v2$4.copy(_v1$f).negate().multiplyScalar(e).add(this._camera.position),
      this._plane.setFromNormalAndCoplanarPoint(_v1$f, _v2$4),
      this
    );
  }
  setPlaneFromDirectionAndPoint(e, i) {
    return (
      _v1$f.copy(e).normalize(),
      this._plane.setFromNormalAndCoplanarPoint(_v1$f, i),
      this
    );
  }
  setDefaultPlane() {
    return (
      this._plane.normal.set(0, 0, -1),
      (this._plane.constant = DEFAULT_CONSTANT),
      this
    );
  }
  setCamera(e) {
    return ((this._camera = e), this);
  }
  unprojectFinger(e = 0) {
    return this.setPlaneFromCameraTarget().getTouchPositionOnPlane(e);
  }
  unprojectPoint(e) {
    return this.setPlaneFromCameraTarget().getPointPositionOnPlane(e);
  }
  unprojectDistance(e, i = 0) {
    return this.setPlaneFromCameraTargetAndDistance(e).getTouchPositionOnPlane(
      i,
    );
  }
  project(e) {
    return this.getPointPositionOnScreen(e);
  }
}
const _v0$l = new Vector3(),
  _v1$e = new Vector3();
function sineNoise1(r, e, i) {
  _v0$l.set(r, e, i);
  let s = 0;
  return (
    (s += Math.sin(_v0$l.dot(_v1$e.set(1.5, 3.4598, 1.234)))),
    (s += Math.sin(_v0$l.dot(_v1$e.set(3.12, -3.234, 4.221)))),
    (s += Math.sin(_v0$l.dot(_v1$e.set(0.355, 2.3, -1.375)))),
    (s += Math.sin(_v0$l.dot(_v1$e.set(-0.156, -3.34, -0.4566)))),
    (s += Math.sin(_v0$l.dot(_v1$e.set(-4.1235, -0.485, -1.45)))),
    (s += Math.sin(_v0$l.dot(_v1$e.set(2.54, -0.879, -2.123)))),
    s / 6
  );
}
const noises = { sineNoise1 };
var Pi, Qs, Li, Jr, Ws, hs, Nn, Ii, vo, Pr, La;
class workerTask {
  constructor() {
    oe(this, Ii);
    oe(this, Pi, null);
    oe(this, Qs, null);
    oe(this, Li, new Map());
    oe(this, Jr, 0);
    oe(this, Ws, null);
    oe(this, hs, 1 / 0);
    oe(this, Nn, null);
  }
  get pendingTasks() {
    return L(this, Li).size;
  }
  setWorkerCreator(e) {
    return (ze(this, Qs, e), this);
  }
  setCallback(e) {
    return (ze(this, Ws, e), this);
  }
  setDisposeTimeout(e = 1 / 0) {
    return (ze(this, hs, e), Ee(this, Ii, La).call(this), this);
  }
  postMessage(e, i) {
    if (typeof e != "object")
      throw new Error("workerTask: message must be an object");
    return (
      Ee(this, Ii, Pr).call(this),
      new Promise((s) => {
        const a = Mr(this, Jr)._++;
        (L(this, Li).set(a, s),
          L(this, Pi) ||
            (ze(this, Pi, L(this, Qs).call(this)),
            L(this, Pi).addEventListener(
              "message",
              Ee(this, Ii, vo).bind(this),
            )),
          (e.id = a),
          L(this, Pi).postMessage(e, i));
      })
    );
  }
  dispose() {
    var e;
    return (
      Ee(this, Ii, Pr).call(this),
      (e = L(this, Pi)) == null || e.terminate(),
      ze(this, Pi, null),
      L(this, Li).clear(),
      this
    );
  }
}
((Pi = new WeakMap()),
  (Qs = new WeakMap()),
  (Li = new WeakMap()),
  (Jr = new WeakMap()),
  (Ws = new WeakMap()),
  (hs = new WeakMap()),
  (Nn = new WeakMap()),
  (Ii = new WeakSet()),
  (vo = function (e) {
    var s;
    const i = e.data.id;
    if (typeof i > "u") throw new Error("workerTask: message must have an id");
    if ((delete e.data.id, L(this, Li).has(i))) {
      const a = L(this, Li).get(i);
      (L(this, Li).delete(i), a == null || a(e.data));
    }
    ((s = L(this, Ws)) == null || s.call(this, e.data),
      Ee(this, Ii, La).call(this));
  }),
  (Pr = function () {
    L(this, Nn) !== null && (clearTimeout(L(this, Nn)), ze(this, Nn, null));
  }),
  (La = function () {
    L(this, Pi) &&
      L(this, hs) < 1 / 0 &&
      L(this, Li).size === 0 &&
      (Ee(this, Ii, Pr).call(this),
      ze(
        this,
        Nn,
        setTimeout(
          () => {
            this.dispose();
          },
          L(this, hs) * 1e3,
        ),
      ));
  }));
function WorkerWrapper$7(r) {
  return new Worker(
    `${client$1.absolutePath}/assets/workers/glyphworker.js`,
    { name: r == null ? void 0 : r.name },
  );
}
const bufferLoader = new FileLoader();
bufferLoader.setResponseType("arraybuffer");
const worker = new workerTask().setWorkerCreator(() => new WorkerWrapper$7());
let pathFonts = "",
  pathIcons = "";
function getFilePath(r) {
  return `${r.endsWith(".font") ? pathFonts : pathIcons}${r}`;
}
const glyphLoader = {
  _glyphsBufferCache: new Map(),
  _glyphsTextureCache: new Map(),
  _loadBuffer(r) {
    if (this._glyphsBufferCache.has(r)) return this._glyphsBufferCache.get(r);
    const e = bufferLoader
      .loadAsync(r)
      .then((i) => new Uint8Array(i))
      .catch(
        (i) => (console.error("Glyph buffer loader", i), new Uint8Array(0)),
      );
    return (this._glyphsBufferCache.set(r, e), e);
  },
  loadTexture(r, e, i = !0) {
    if (e !== "curve" && e !== "band")
      throw new Error(
        'Invalid type for glyph texture. Must be either "curve" or "band".',
      );
    const s = `${r}_<>_curve`,
      a = `${r}_<>_band`,
      o = e === "curve" ? s : a;
    if (this._glyphsTextureCache.has(o)) return this._glyphsTextureCache.get(o);
    const l = miscutils.deferred(),
      c = miscutils.deferred();
    return (
      this._glyphsTextureCache.set(s, l),
      this._glyphsTextureCache.set(a, c),
      (async () => {
        const h = getFilePath(r),
          d = await this._loadBuffer(h),
          p = await worker.postMessage({
            action: "generateTextures",
            url: h,
            buffer: d,
          });
        let f = null,
          _ = null;
        (p.error
          ? (console.warn(p.error),
            (f = new DataTexture(null, 1, 1, RGBAFormat, HalfFloatType)),
            (_ = new DataTexture(
              null,
              1,
              1,
              RGIntegerFormat,
              UnsignedShortType,
            )))
          : ((f = new DataTexture(
              p.curveTextureData,
              p.curveTextureSize.width,
              p.curveTextureSize.height,
              RGBAFormat,
              p.curveTextureData.constructor.name === "Uint16Array"
                ? HalfFloatType
                : FloatType,
            )),
            (_ = new DataTexture(
              p.bandTextureData,
              p.bandTextureSize.width,
              p.bandTextureSize.height,
              RGIntegerFormat,
              UnsignedShortType,
            )),
            (f.needsUpdate = !0),
            (_.needsUpdate = !0)),
          (f._loaded = Promise.resolve()),
          (_._loaded = Promise.resolve()),
          l.resolve(f),
          c.resolve(_),
          i || deleteFromCache$2(h, s, a));
      })(),
      e === "curve" ? l : c
    );
  },
  loadGeometry(r, e = {}) {
    return new Promise(async (i) => {
      const s = getFilePath(r),
        a = await this._loadBuffer(s),
        o = r.endsWith(".font") ? "generateText" : "generatePicture",
        l = await worker.postMessage({
          action: o,
          url: s,
          buffer: a,
          options: e,
        }),
        c = new BufferGeometry();
      (l.error
        ? console.warn(l.error)
        : (c.setIndex(new BufferAttribute(l.index, 1)),
          c.setAttribute("position", new BufferAttribute(l.position, 3)),
          c.setAttribute("posnorm", new BufferAttribute(l.posnorm, 2)),
          c.setAttribute("texcoord", new BufferAttribute(l.texcoord, 4)),
          c.setAttribute("jacobian", new BufferAttribute(l.jacobian, 4)),
          c.setAttribute("banding", new BufferAttribute(l.banding, 4)),
          c.setAttribute("color", new BufferAttribute(l.color, 4)),
          c.setAttribute("uv", new BufferAttribute(l.uv, 2)),
          l.fontMetrics && (c._fontMetrics = l.fontMetrics),
          l.centr && c.setAttribute("centr", new BufferAttribute(l.centr, 3)),
          l.textWeights &&
            c.setAttribute(
              "textWeights",
              new BufferAttribute(l.textWeights, 2),
            ),
          l.lineWeights &&
            c.setAttribute(
              "lineWeights",
              new BufferAttribute(l.lineWeights, 3),
            ),
          (c.boundingBox = new Box3()),
          c.boundingBox.min.fromArray(l.boundingBox.min),
          c.boundingBox.max.fromArray(l.boundingBox.max),
          (c.boundingSphere = new Sphere()),
          c.boundingSphere.center.fromArray(l.boundingSphere.center),
          (c.boundingSphere.radius = l.boundingSphere.radius)),
        i(c));
    });
  },
};
function deleteFromCache$2(r, e, i) {
  (glyphLoader._glyphsBufferCache.delete(r),
    glyphLoader._glyphsTextureCache.delete(e),
    glyphLoader._glyphsTextureCache.delete(i));
}
function disposeGlyphs() {
  (worker.dispose(),
    glyphLoader._glyphsBufferCache.clear(),
    glyphLoader._glyphsTextureCache.clear());
}
function setGlyphsPath() {
  ((pathFonts = `${client$1.absolutePath}/assets/fonts/`),
    (pathIcons = `${client$1.absolutePath}/assets/images/`));
}
function WorkerWrapper$6(r) {
  return new Worker(
    `${client$1.absolutePath}/assets/workers/dracoworker.js`,
    { name: r == null ? void 0 : r.name },
  );
}
var ji, qs, $s, ds, Zr, Ao;
class CustomDRACOLoader {
  constructor() {
    oe(this, Zr);
    oe(this, ji, new Map());
    oe(this, qs, new FileLoader().setResponseType("arraybuffer"));
    oe(
      this,
      $s,
      new workerTask().setWorkerCreator(() => new WorkerWrapper$6()),
    );
    oe(this, ds, "");
  }
  setPath(e) {
    (ze(this, ds, e), L(this, qs).setPath(L(this, ds)));
  }
  loadAsync(e) {
    if (L(this, ji).has(e)) return L(this, ji).get(e);
    const i = new Promise((s, a) => {
      L(this, qs)
        .loadAsync(e)
        .then((o) =>
          L(this, $s).postMessage({ url: `${L(this, ds)}${e}`, buffer: o }, [
            o,
          ]),
        )
        .then((o) => {
          o.error
            ? a(new Error(`buffer "${e}" could not be decoded.`))
            : s(Ee(this, Zr, Ao).call(this, o.geometry));
        })
        .catch((o) => {
          a(new Error(o));
        });
    });
    return (L(this, ji).set(e, i), i);
  }
  deleteFromCache(e) {
    L(this, ji).delete(e);
  }
  dispose() {
    (L(this, $s).dispose(),
      L(this, ji).forEach((e) => e.then((i) => i.dispose())),
      L(this, ji).clear());
  }
}
((ji = new WeakMap()),
  (qs = new WeakMap()),
  ($s = new WeakMap()),
  (ds = new WeakMap()),
  (Zr = new WeakSet()),
  (Ao = function (e) {
    const i = new BufferGeometry();
    (e.userData && (i.userData = e.userData),
      e.index && i.setIndex(new BufferAttribute(e.index.array, 1)));
    for (let s = 0; s < e.attributes.length; s++) {
      const a = e.attributes[s],
        o = a.name,
        l = a.array,
        c = a.itemSize;
      i.setAttribute(o, new BufferAttribute(l, c));
    }
    return i;
  }));
function WorkerWrapper$5(r) {
  return new Worker(
    `${client$1.absolutePath}/assets/workers/geometryworker.js`,
    { name: r == null ? void 0 : r.name },
  );
}
var On, Kt, Yn, _o, Ua, Fa, io;
let geometryProcessor$1 =
  ((io = class {
    constructor() {
      oe(this, Kt);
      oe(
        this,
        On,
        new workerTask().setWorkerCreator(() => new WorkerWrapper$5()),
      );
    }
    batched(e) {
      if (!e.isBufferGeometry)
        throw new Error(
          "geometryProcessor.batched: geometry is not a BufferGeometry",
        );
      const { attribs: i, transfers: s } = Ee(this, Kt, Yn).call(this, e);
      return L(this, On)
        .postMessage({ action: "batched", attributes: i }, s)
        .then((a) => {
          const o = [];
          for (let l = 0; l < a.result.length; l++) {
            const c = a.result[l];
            o.push(Ee(this, Kt, _o).call(this, c));
          }
          return o;
        });
    }
    instanced(e, i) {
      if (!e.isBufferGeometry || !i.isBufferGeometry)
        throw new Error(
          "geometryProcessor.instanced: geometries are not a BufferGeometry",
        );
      const s = Ee(this, Kt, Yn).call(this, e),
        a = Ee(this, Kt, Yn).call(this, i);
      return L(this, On)
        .postMessage(
          {
            action: "instanced",
            attributes: s.attribs,
            attributesInstanced: a.attribs,
          },
          [...s.transfers, ...a.transfers],
        )
        .then((o) => {
          const l = o.result,
            c = Ee(this, Kt, Ua).call(this, l);
          return (Ee(this, Kt, Fa).call(this, e, c), c);
        });
    }
    instancedPatches(e, i) {
      if (!e.isBufferGeometry || !i.isBufferGeometry)
        throw new Error(
          "geometryProcessor.instanced: geometries are not a BufferGeometry",
        );
      const s = Ee(this, Kt, Yn).call(this, e),
        a = Ee(this, Kt, Yn).call(this, i);
      return L(this, On)
        .postMessage(
          {
            action: "instancedPatches",
            attributes: s.attribs,
            attributesInstanced: a.attribs,
          },
          [...s.transfers, ...a.transfers],
        )
        .then((o) => {
          const l = [];
          for (let c = 0; c < o.result.length; c++) {
            const h = o.result[c],
              d = Ee(this, Kt, Ua).call(this, h);
            (Ee(this, Kt, Fa).call(this, e, d), l.push(d));
          }
          return l;
        });
    }
    dispose() {
      L(this, On).dispose();
    }
  }),
  (On = new WeakMap()),
  (Kt = new WeakSet()),
  (Yn = function (e) {
    const i = {},
      s = [];
    if (e.getIndex()) {
      const a = e.getIndex();
      ((i.index = {
        array: a.array,
        itemSize: a.itemSize,
        normalized: a.normalized,
      }),
        s.push(a.array.buffer));
    }
    for (const a in e.attributes) {
      const o = e.getAttribute(a);
      ((i[a] = {
        array: o.array,
        itemSize: o.itemSize,
        normalized: o.normalized,
      }),
        s.push(i[a].array.buffer));
    }
    return { attribs: i, transfers: s, userData: e.userData };
  }),
  (_o = function (e) {
    const i = new BufferGeometry();
    for (const s in e)
      if (s === "userData") i.userData = e.userData;
      else {
        const a = e[s];
        s === "index"
          ? i.setIndex(new BufferAttribute(a.array, a.itemSize, a.normalized))
          : i.setAttribute(
              s,
              new BufferAttribute(a.array, a.itemSize, a.normalized),
            );
      }
    return i;
  }),
  (Ua = function (e) {
    const i = new InstancedBufferGeometry();
    for (const s in e)
      if (s === "userData") i.userData = e.userData;
      else if (s === "instanceCount") i.instanceCount = e.instanceCount;
      else if (s === "matrixArray") i._matrixArray = e[s];
      else {
        const a = e[s];
        s === "index"
          ? i.setIndex(new BufferAttribute(a.array, a.itemSize, a.normalized))
          : i.setAttribute(
              s,
              new (a.isInstanced ? InstancedBufferAttribute : BufferAttribute)(
                a.array,
                a.itemSize,
                a.normalized,
              ),
            );
      }
    return i;
  }),
  (Fa = function (e, i) {
    e.__vertexAnimationUniforms &&
      (i.__vertexAnimationUniforms = e.__vertexAnimationUniforms);
  }),
  io);
function capitalizeFirstLetter(r) {
  return r.charAt(0).toUpperCase() + r.slice(1);
}
function createVertexAnimation(r) {
  const e = r.userData,
    i = Object.keys(r.attributes),
    s = i
      .filter((c) => c.slice(-2) === "_1")
      .map((c) => c.substring(0, c.length - 2)),
    a = i
      .filter((c) => c.slice(-2) === "_2")
      .map((c) => c.substring(0, c.length - 2)),
    o = new BufferGeometry();
  (r.index && o.setIndex(r.index.clone()),
    s.forEach((c) => {
      o.setAttribute(c, r.attributes[`${c}_1`].clone());
    }));
  const l = {};
  if (a.length > 0) {
    const c = r.attributes[`${a[0]}_1`].count,
      h = c * e.frames,
      d = math.getTextureSizeParticles(h),
      p = d * d;
    l.uAnimInfo = { value: new Vector3(e.fps, e.frames, c), ignore: !0 };
    const f = new Float32Array(c);
    for (let _ = 0; _ < f.length; _++) f[_] = _;
    (o.setAttribute("vposition", new BufferAttribute(f, 1)),
      a.forEach((_) => {
        const x = new Float32Array(p * 4);
        for (let T = 0; T < e.frames; T++) {
          const M = r.attributes[`${_}_${T + 1}`].array;
          for (let w = 0; w < c; w++) {
            const D = T * c * 4 + w * 4,
              R = w * 3;
            ((x[D + 0] = M[R + 0]),
              (x[D + 1] = M[R + 1]),
              (x[D + 2] = M[R + 2]),
              (x[D + 3] = 1));
          }
        }
        const b = new DataTexture(x, d, d, RGBAFormat, FloatType);
        ((b.needsUpdate = !0),
          (l[`t${capitalizeFirstLetter(_)}`] = { value: b }));
      }));
  }
  return ((o.__vertexAnimationUniforms = l), o);
}
function createCurves(r, e, i) {
  const s = [];
  return (
    Object.values(r.attributes).forEach((o) => {
      const l = o.count,
        c = o.array,
        h = [];
      for (let f = 0; f < l; f++)
        h.push(new Vector3(c[f * 3 + 0], c[f * 3 + 1], c[f * 3 + 2]));
      const d = new CurvePath();
      for (let f = 0; f < h.length - 1; f++)
        d.add(new LineCurve3(h[f], h[f + 1]));
      i && (d.autoClose = !0);
      const p = d.getPoints(Math.round(d.getLength() * 10 * e));
      s.push({ curve: d, geometry: new BufferGeometry().setFromPoints(p) });
    }),
    s
  );
}
const defaultMaterial = new MeshNormalMaterial();
function createSkin(r, e) {
  const i = [];
  for (let l = 0; l < e.attributes.position.count; l++) {
    const c = new Bone();
    ((c.name = `bone_${l}`),
      c.position.fromArray(e.attributes.position.array, l * 3),
      c.quaternion.fromArray(e.attributes.quaternion.array, l * 4).normalize(),
      c.scale.fromArray(e.attributes.scale.array, l * 3),
      i.push(c));
  }
  const s = [];
  for (let l = 0; l < e.attributes.hierarchy.count; l++) {
    const c = e.attributes.hierarchy.array[l] - 1;
    c === -1 ? s.push(l) : i[c].add(i[l]);
  }
  const a = new Skeleton(i),
    o = new SkinnedMesh(r, defaultMaterial);
  return (
    s.forEach((l) => o.add(a.bones[l])),
    o.bind(a),
    o.normalizeSkinWeights(),
    o
  );
}
function WorkerWrapper$4(r) {
  return new Worker(
    `${client$1.absolutePath}/assets/workers/msdfworker.js`,
    { name: r == null ? void 0 : r.name },
  );
}
class MSDFLoader {
  constructor() {
    ((this.jsonLoader = new FileLoader()),
      (this.jsonCache = new Map()),
      (this.workerTask = new workerTask().setWorkerCreator(
        () => new WorkerWrapper$4(),
      )));
  }
  loadAsync(e) {
    return new Promise(async (i) => {
      if (!e.font) throw new Error("You must specify a MSDF font.");
      const s = e.font;
      this.jsonCache.has(s) ||
        this.jsonCache.set(
          s,
          new Promise(async (l) => {
            try {
              const c = JSON.parse(
                  await this.jsonLoader.loadAsync(`${e.font}.json`),
                ),
                h = c.glyphs;
              ((c.glyphs = {}),
                h.forEach((d) => {
                  const p = String.fromCharCode(d.unicode);
                  ((d.isWhitespace = /\s/.test(p)), (c.glyphs[p] = d));
                }),
                (c.placeholderChar = Object.keys(c.glyphs).sort()[0]),
                l(c));
            } catch (c) {
              (console.log("Error loading msdf json:", c), l(!1));
            }
          }),
        );
      const a = new BufferGeometry(),
        o = await this.jsonCache.get(s);
      if (o) {
        const l = (await this.workerTask.postMessage({ font: o, options: e }))
          .buffers;
        (a.setIndex(new BufferAttribute(l.index, 1)),
          a.setAttribute("position", new BufferAttribute(l.position, 3)),
          a.setAttribute("uv", new BufferAttribute(l.uv, 2)),
          a.setAttribute("uvMask", new BufferAttribute(l.uvMask, 4)),
          a.setAttribute("textWeights", new BufferAttribute(l.textWeights, 2)),
          a.setAttribute("lineWeights", new BufferAttribute(l.lineWeights, 3)),
          a.setAttribute("centr", new BufferAttribute(l.centr, 3)),
          (a._maxLineHeight = l.maxLineHeight),
          (a._maxUVDisp = l.maxUVDisp),
          (a._sizes = l.sizes));
      } else
        ((a._maxLineHeight = 0),
          (a._maxUVDisp = 0),
          (a._sizes = { width: 0, height: 0 }));
      i(a);
    });
  }
  setPath(e) {
    this.jsonLoader.setPath(e);
  }
  dispose() {
    (this.workerTask.dispose(), this.jsonCache.clear());
  }
}
const animationAttributes = ["scale", "quaternion", "position"],
  _v1$d = new Vector3(),
  _q1$1 = new Quaternion(),
  _q2 = new Quaternion(),
  _qCam = new Quaternion(),
  _qIdentity = new Quaternion();
class pointAnimation {
  constructor(e) {
    const i = e.userData;
    ((this._frames = i.frames),
      (this._fps = i.fps),
      (this._duration = this._frames / this._fps),
      (this._attribs = e.attributes),
      (this._camTargetDistance = 1),
      (this._object = null),
      (this._animationVar = 0),
      (this._animation = createTween(this, {
        to: { _animationVar: 1 },
        duration: this._duration,
        ease: "none",
        paused: !0,
        onUpdate: this._onUpdate.bind(this),
      })));
  }
  _onUpdate() {
    if (!this._object) return;
    const e = this._frames - 1,
      i = math.clamp(e * this._animationVar, 0, e),
      s = Math.floor(i),
      a = Math.ceil(i),
      o = Math.abs(i - s);
    (this._object.isCamera && _qCam.identity(),
      animationAttributes.forEach((l) => {
        const c = this._attribs[l];
        if (
          !(!c || !this._object[l]) &&
          !(this._object.isCamera && l === "scale")
        )
          switch (l) {
            case "scale":
              c.itemSize === 1
                ? this._object.scale.setScalar(
                    math.lerp(c.array[s], c.array[a], o),
                  )
                : this._object.scale
                    .fromArray(c.array, s * 3)
                    .lerp(_v1$d.fromArray(c.array, a * 3), o);
              break;
            case "quaternion":
              (_q1$1.fromArray(c.array, s * 4).normalize(),
                _q2.fromArray(c.array, a * 4).normalize(),
                _q1$1.slerp(_q2, o),
                this._object.isCamera
                  ? _qCam.copy(_q1$1)
                  : this._object.quaternion.copy(_q1$1));
              break;
            case "position":
              this._object[this._object.isCamera ? "basePosition" : "position"]
                .fromArray(c.array, s * 3)
                .lerp(_v1$d.fromArray(c.array, a * 3), o);
              break;
          }
      }),
      this._object.isCamera &&
        !_qCam.equals(_qIdentity) &&
        (this._object.baseTarget
          .set(0, 0, -this._camTargetDistance)
          .applyQuaternion(_qCam)
          .add(this._object.basePosition),
        this._object.baseUp.set(0, 1, 0).applyQuaternion(_qCam)));
  }
  use(e, i = !0) {
    return (
      (this._object = e),
      this._object.isCamera &&
        i &&
        (this._camTargetDistance = _v1$d
          .copy(this._object.baseTarget)
          .sub(this._object.basePosition)
          .length()),
      this.progress(0)
    );
  }
  play() {
    return this._animation.play();
  }
  pause() {
    return this._animation.pause();
  }
  progress(e = 0) {
    return this._animation.progress(e);
  }
  restart() {
    return this._animation.restart();
  }
  dispose() {
    (this._animation.kill(), (this._object = null));
  }
}
const _v0$k = new Vector3(),
  _q0$4 = new Quaternion();
function createSkinAnimation(r, e) {
  if (!Object.hasOwn(e.userData, "frames") || !Object.hasOwn(e.userData, "fps"))
    return new AnimationClip(r, 0, []);
  const i = e.userData,
    s = i.frames,
    a = e.attributes.position.count / s,
    o = s / i.fps,
    l = o / (s - 1),
    c = new Array(s).fill(0).map((f, _) => _ * l),
    h = {};
  ["position", "quaternion", "scale"].forEach((f) => {
    const _ = e.attributes[f].array,
      x = e.attributes[f].itemSize,
      b = x === 4 ? _q0$4 : _v0$k;
    for (let T = 0; T < a; T++) {
      const M = `bone_${T}.${f}`;
      h[M] = { size: x, arr: [] };
      const w = T * x;
      for (let D = 0; D < s; D++)
        (b.fromArray(_, D * a * x + w),
          x === 4 && b.normalize(),
          h[M].arr.push(...b.toArray()));
    }
  });
  const d = [];
  return (
    Object.keys(h).forEach((f) => {
      const _ = h[f].size === 4 ? QuaternionKeyframeTrack : VectorKeyframeTrack;
      d.push(new _(f, c, h[f].arr, InterpolateLinear));
    }),
    new AnimationClip(r, o, d)
  );
}
const bufferGeometryLoader = new BufferGeometryLoader(),
  customDracoLoader = new CustomDRACOLoader(),
  msdfLoader = new MSDFLoader(),
  geometryProcessor = new geometryProcessor$1(),
  fallbackGeometry = new BoxGeometry(0.5, 0.5, 0.5),
  geometryLoader = {
    _geometryCache: new Map(),
    _initLoad(r, e) {
      return (
        this._geometryCache.has(r) ||
          this._geometryCache.set(r, new Promise(e)),
        this._geometryCache.get(r)
      );
    },
    load(r, e = !1) {
      return this._initLoad(r, async (i) => {
        const s = r.split(".").pop();
        let a = null;
        try {
          (s.startsWith("drc") || s.startsWith("bin")
            ? (a = await customDracoLoader.loadAsync(r))
            : (a = await bufferGeometryLoader.loadAsync(r)),
            i(a));
        } catch (o) {
          (console.log("Geometry loader", o), i(fallbackGeometry));
        }
        e || (customDracoLoader.deleteFromCache(r), deleteFromCache$1(r));
      });
    },
    instanced(r, e, i = "load", s = !1) {
      const a = `instanced_<>_${r}-${e}`;
      return this._initLoad(a, async (o) => {
        const [l, c] = await Promise.all([this[i](r, !1), this.load(e, !1)]),
          h = await geometryProcessor.instanced(l, c);
        (o(h), s || deleteFromCache$1(a));
      });
    },
    instancedPatches(r, e, i = "load", s = !1) {
      const a = `instancedPatches_<>_${r}-${e}`;
      return this._initLoad(a, async (o) => {
        const [l, c] = await Promise.all([this[i](r, !1), this.load(e, !1)]),
          h = await geometryProcessor.instancedPatches(l, c);
        (o(h), s || deleteFromCache$1(a));
      });
    },
    batched(r, e = !1) {
      const i = `batched_<>_${r}`;
      return this._initLoad(i, async (s) => {
        const a = await this.load(r, !1),
          o = await geometryProcessor.batched(a);
        (s(o), e || deleteFromCache$1(i));
      });
    },
    vertexAnimation(r, e = !1) {
      const i = `vertexanimation_<>_${r}`;
      return this._initLoad(i, async (s) => {
        const a = await this.load(r, !1);
        (s(createVertexAnimation(a)), e || deleteFromCache$1(i));
      });
    },
    curves(r, e = !1, i = 1, s = !1) {
      const a = `curves_<>_${r}_${e}_${i}`;
      return this._initLoad(a, async (o) => {
        const l = await this.load(r, !1);
        (o(createCurves(l, i, e)), s || deleteFromCache$1(a));
      });
    },
    pointAnimation(r, e = !1) {
      const i = `pointanimation_<>_${r}`;
      return this._initLoad(i, async (s) => {
        const a = await this.load(r, !1);
        (s(new pointAnimation(a)), e || deleteFromCache$1(i));
      });
    },
    skin(r, e, i = !1) {
      const s = `skin_<>_${r}-${e}`;
      return this._initLoad(`skin_<>_${r}-${e}`, async (a) => {
        const [o, l] = await Promise.all([this.load(r, !1), this.load(e, !1)]);
        (a(createSkin(o, l)), i || deleteFromCache$1(s));
      });
    },
    skinAnimation(r, e = !1) {
      const i = `skinanimation_<>_${r}`;
      return this._initLoad(i, async (s) => {
        const a = await this.load(r, !1);
        (s(createSkinAnimation(r, a)), e || deleteFromCache$1(i));
      });
    },
    msdf(r) {
      return msdfLoader.loadAsync(r);
    },
  };
function deleteFromCache$1() {
  for (const r of arguments) geometryLoader._geometryCache.delete(r);
}
function createInstancedGeometryPatches(r, e) {
  return geometryProcessor.instancedPatches(r, e);
}
function setGeometryPath() {
  (bufferGeometryLoader.setPath(`${client$1.absolutePath}/assets/geometries/`),
    customDracoLoader.setPath(`${client$1.absolutePath}/assets/geometries/`),
    msdfLoader.setPath(`${client$1.absolutePath}/assets/fonts/`));
}
function disposeGeometries() {
  (customDracoLoader.dispose(),
    msdfLoader.dispose(),
    geometryProcessor.dispose(),
    geometryLoader._geometryCache.clear());
}
class WorkerPool {
  constructor(e = 4) {
    ((this.pool = e),
      (this.queue = []),
      (this.workers = []),
      (this.workersResolve = []),
      (this.workerStatus = 0),
      (this.workerCreator = null));
  }
  _initWorker(e) {
    if (!this.workers[e]) {
      const i = this.workerCreator();
      (i.addEventListener("message", this._onMessage.bind(this, e)),
        (this.workers[e] = i));
    }
  }
  _getIdleWorker() {
    for (let e = 0; e < this.pool; e++)
      if (!(this.workerStatus & (1 << e))) return e;
    return -1;
  }
  _onMessage(e, i) {
    const s = this.workersResolve[e];
    if ((s && s(i), this.queue.length)) {
      const { resolve: a, msg: o, transfer: l } = this.queue.shift();
      ((this.workersResolve[e] = a), this.workers[e].postMessage(o, l));
    } else this.workerStatus ^= 1 << e;
  }
  setWorkerCreator(e) {
    this.workerCreator = e;
  }
  setWorkerLimit(e) {
    this.pool = e;
  }
  postMessage(e, i) {
    return new Promise((s) => {
      const a = this._getIdleWorker();
      a !== -1
        ? (this._initWorker(a),
          (this.workerStatus |= 1 << a),
          (this.workersResolve[a] = s),
          this.workers[a].postMessage(e, i))
        : this.queue.push({ resolve: s, msg: e, transfer: i });
    });
  }
  dispose() {
    (this.workers.forEach((e) => e.terminate()),
      (this.workersResolve.length = 0),
      (this.workers.length = 0),
      (this.queue.length = 0),
      (this.workerStatus = 0));
  }
}
const t = 0,
  n = 2,
  u = 1,
  y = 2,
  S = 0,
  E = 1,
  X = 10,
  it = 0,
  ht = 9,
  gt = 15,
  xt = 16,
  dt = 22,
  Ft = 37,
  Et = 43,
  te = 76,
  ae = 83,
  ue = 97,
  ye = 100,
  de = 103,
  Ae = 109,
  We = 122,
  He = 123,
  qe = 131,
  Je = 132,
  Qe = 133,
  Ze = 134,
  en = 137,
  nn = 138,
  sn = 139,
  an = 140,
  rn = 141,
  on = 142,
  cn = 145,
  Un = 146,
  pn = 148,
  xn = 152,
  Dn = 157,
  wn = 158,
  Vn = 165,
  Cn = 166,
  ri = 1000054e3,
  oi = 1000054001,
  ci = 1000054004,
  Ui = 1000054005,
  _i = 1000066e3,
  yi = 1000066004;
class Ci {
  constructor(e, i, s, a) {
    ((this._dataView = void 0),
      (this._littleEndian = void 0),
      (this._offset = void 0),
      (this._dataView = new DataView(e.buffer, e.byteOffset + i, s)),
      (this._littleEndian = a),
      (this._offset = 0));
  }
  _nextUint8() {
    const e = this._dataView.getUint8(this._offset);
    return ((this._offset += 1), e);
  }
  _nextUint16() {
    const e = this._dataView.getUint16(this._offset, this._littleEndian);
    return ((this._offset += 2), e);
  }
  _nextUint32() {
    const e = this._dataView.getUint32(this._offset, this._littleEndian);
    return ((this._offset += 4), e);
  }
  _nextUint64() {
    const e =
      this._dataView.getUint32(this._offset, this._littleEndian) +
      4294967296 *
        this._dataView.getUint32(this._offset + 4, this._littleEndian);
    return ((this._offset += 8), e);
  }
  _nextInt32() {
    const e = this._dataView.getInt32(this._offset, this._littleEndian);
    return ((this._offset += 4), e);
  }
  _nextUint8Array(e) {
    const i = new Uint8Array(
      this._dataView.buffer,
      this._dataView.byteOffset + this._offset,
      e,
    );
    return ((this._offset += e), i);
  }
  _skip(e) {
    return ((this._offset += e), this);
  }
  _scan(e, i = 0) {
    const s = this._offset;
    let a = 0;
    for (; this._dataView.getUint8(this._offset) !== i && a < e;)
      (a++, this._offset++);
    return (
      a < e && this._offset++,
      new Uint8Array(this._dataView.buffer, this._dataView.byteOffset + s, a)
    );
  }
}
const Oi = [171, 75, 84, 88, 32, 50, 48, 187, 13, 10, 26, 10];
function Si(r) {
  return new TextDecoder().decode(r);
}
function Mi(r) {
  const e = new Uint8Array(r.buffer, r.byteOffset, Oi.length);
  if (
    e[0] !== Oi[0] ||
    e[1] !== Oi[1] ||
    e[2] !== Oi[2] ||
    e[3] !== Oi[3] ||
    e[4] !== Oi[4] ||
    e[5] !== Oi[5] ||
    e[6] !== Oi[6] ||
    e[7] !== Oi[7] ||
    e[8] !== Oi[8] ||
    e[9] !== Oi[9] ||
    e[10] !== Oi[10] ||
    e[11] !== Oi[11]
  )
    throw new Error("Missing KTX 2.0 identifier.");
  const i = {
      vkFormat: 0,
      typeSize: 1,
      pixelWidth: 0,
      pixelHeight: 0,
      pixelDepth: 0,
      layerCount: 0,
      faceCount: 1,
      levelCount: 0,
      supercompressionScheme: 0,
      levels: [],
      dataFormatDescriptor: [
        {
          vendorId: 0,
          descriptorType: 0,
          versionNumber: 2,
          colorModel: 0,
          colorPrimaries: 1,
          transferFunction: 2,
          flags: 0,
          texelBlockDimension: [0, 0, 0, 0],
          bytesPlane: [0, 0, 0, 0, 0, 0, 0, 0],
          samples: [],
        },
      ],
      keyValue: {},
      globalData: null,
    },
    s = 17 * Uint32Array.BYTES_PER_ELEMENT,
    a = new Ci(r, Oi.length, s, !0);
  ((i.vkFormat = a._nextUint32()),
    (i.typeSize = a._nextUint32()),
    (i.pixelWidth = a._nextUint32()),
    (i.pixelHeight = a._nextUint32()),
    (i.pixelDepth = a._nextUint32()),
    (i.layerCount = a._nextUint32()),
    (i.faceCount = a._nextUint32()),
    (i.levelCount = a._nextUint32()),
    (i.supercompressionScheme = a._nextUint32()));
  const o = a._nextUint32(),
    l = a._nextUint32(),
    c = a._nextUint32(),
    h = a._nextUint32(),
    d = a._nextUint64(),
    p = a._nextUint64(),
    f = 3 * Math.max(i.levelCount, 1) * 8,
    _ = new Ci(r, Oi.length + s, f, !0);
  for (let Ue = 0, nt = Math.max(i.levelCount, 1); Ue < nt; Ue++)
    i.levels.push({
      levelData: new Uint8Array(
        r.buffer,
        r.byteOffset + _._nextUint64(),
        _._nextUint64(),
      ),
      uncompressedByteLength: _._nextUint64(),
    });
  const x = new Ci(r, o, l, !0);
  x._skip(4);
  const b = x._nextUint16(),
    T = x._nextUint16(),
    M = x._nextUint16(),
    w = x._nextUint16(),
    D = {
      vendorId: b,
      descriptorType: T,
      versionNumber: M,
      colorModel: x._nextUint8(),
      colorPrimaries: x._nextUint8(),
      transferFunction: x._nextUint8(),
      flags: x._nextUint8(),
      texelBlockDimension: [
        x._nextUint8(),
        x._nextUint8(),
        x._nextUint8(),
        x._nextUint8(),
      ],
      bytesPlane: [
        x._nextUint8(),
        x._nextUint8(),
        x._nextUint8(),
        x._nextUint8(),
        x._nextUint8(),
        x._nextUint8(),
        x._nextUint8(),
        x._nextUint8(),
      ],
      samples: [],
    },
    R = (w / 4 - 6) / 4;
  for (let Ue = 0; Ue < R; Ue++) {
    const nt = {
      bitOffset: x._nextUint16(),
      bitLength: x._nextUint8(),
      channelType: x._nextUint8(),
      samplePosition: [
        x._nextUint8(),
        x._nextUint8(),
        x._nextUint8(),
        x._nextUint8(),
      ],
      sampleLower: Number.NEGATIVE_INFINITY,
      sampleUpper: Number.POSITIVE_INFINITY,
    };
    (64 & nt.channelType
      ? ((nt.sampleLower = x._nextInt32()), (nt.sampleUpper = x._nextInt32()))
      : ((nt.sampleLower = x._nextUint32()),
        (nt.sampleUpper = x._nextUint32())),
      (D.samples[Ue] = nt));
  }
  ((i.dataFormatDescriptor.length = 0), i.dataFormatDescriptor.push(D));
  const P = new Ci(r, c, h, !0);
  for (; P._offset < h;) {
    const Ue = P._nextUint32(),
      nt = P._scan(Ue),
      mt = Si(nt);
    if (
      ((i.keyValue[mt] = P._nextUint8Array(Ue - nt.byteLength - 1)),
      mt.match(/^ktx/i))
    ) {
      const ve = Si(i.keyValue[mt]);
      i.keyValue[mt] = ve.substring(0, ve.lastIndexOf("\0"));
    }
    P._skip(Ue % 4 ? 4 - (Ue % 4) : 0);
  }
  if (p <= 0) return i;
  const U = new Ci(r, d, p, !0),
    O = U._nextUint16(),
    N = U._nextUint16(),
    H = U._nextUint32(),
    F = U._nextUint32(),
    k = U._nextUint32(),
    W = U._nextUint32(),
    $ = [];
  for (let Ue = 0, nt = Math.max(i.levelCount, 1); Ue < nt; Ue++)
    $.push({
      imageFlags: U._nextUint32(),
      rgbSliceByteOffset: U._nextUint32(),
      rgbSliceByteLength: U._nextUint32(),
      alphaSliceByteOffset: U._nextUint32(),
      alphaSliceByteLength: U._nextUint32(),
    });
  const Z = d + U._offset,
    J = Z + H,
    se = J + F,
    re = se + k,
    he = new Uint8Array(r.buffer, r.byteOffset + Z, H),
    ee = new Uint8Array(r.buffer, r.byteOffset + J, F),
    Ie = new Uint8Array(r.buffer, r.byteOffset + se, k),
    Te = new Uint8Array(r.buffer, r.byteOffset + re, W);
  return (
    (i.globalData = {
      endpointCount: O,
      selectorCount: N,
      imageDescs: $,
      endpointsData: he,
      selectorsData: ee,
      tablesData: Ie,
      extendedData: Te,
    }),
    i
  );
}
let A, I, B;
const g = {
  env: {
    emscripten_notify_memory_growth: function (r) {
      B = new Uint8Array(I.exports.memory.buffer);
    },
  },
};
class Q {
  init() {
    return (
      A ||
      ((A =
        typeof fetch < "u"
          ? fetch("data:application/wasm;base64," + C)
              .then((e) => e.arrayBuffer())
              .then((e) => WebAssembly.instantiate(e, g))
              .then(this._init)
          : WebAssembly.instantiate(Buffer.from(C, "base64"), g).then(
              this._init,
            )),
      A)
    );
  }
  _init(e) {
    ((I = e.instance), g.env.emscripten_notify_memory_growth(0));
  }
  decode(e, i = 0) {
    if (!I) throw new Error("ZSTDDecoder: Await .init() before decoding.");
    const s = e.byteLength,
      a = I.exports.malloc(s);
    (B.set(e, a), (i = i || Number(I.exports.ZSTD_findDecompressedSize(a, s))));
    const o = I.exports.malloc(i),
      l = I.exports.ZSTD_decompress(o, i, a, s),
      c = B.slice(o, o + l);
    return (I.exports.free(a), I.exports.free(o), c);
  }
}
const C =
    "AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",
  DisplayP3ColorSpace = "display-p3",
  LinearDisplayP3ColorSpace = "display-p3-linear";
({ ...ColorManagement.spaces[SRGBColorSpace] });
const _taskCache = new WeakMap();
let _activeLoaders = 0,
  _zstd;
class KTX2Loader extends Loader$1 {
  constructor(e) {
    (super(e),
      (this.transcoderPath = ""),
      (this.transcoderBinary = null),
      (this.transcoderPending = null),
      (this.workerPool = new WorkerPool()),
      (this.workerSourceURL = ""),
      (this.workerConfig = null),
      typeof MSC_TRANSCODER < "u" &&
        console.warn(
          'THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.',
        ));
  }
  setTranscoderPath(e) {
    return ((this.transcoderPath = e), this);
  }
  setWorkerLimit(e) {
    return (this.workerPool.setWorkerLimit(e), this);
  }
  async detectSupportAsync(e) {
    return (
      (this.workerConfig = {
        astcSupported: await e.hasFeatureAsync("texture-compression-astc"),
        astcHDRSupported: !1,
        etc1Supported: await e.hasFeatureAsync("texture-compression-etc2"),
        etc2Supported: await e.hasFeatureAsync("texture-compression-etc2"),
        dxtSupported: await e.hasFeatureAsync("texture-compression-bc"),
        bptcSupported: await e.hasFeatureAsync("texture-compression-bc"),
        pvrtcSupported: await e.hasFeatureAsync("texture-compression-pvrtc"),
      }),
      this
    );
  }
  detectSupport(e) {
    return (
      e.isWebGPURenderer === !0
        ? (this.workerConfig = {
            astcSupported: e.hasFeature("texture-compression-astc"),
            astcHDRSupported: !1,
            etc1Supported: e.hasFeature("texture-compression-etc2"),
            etc2Supported: e.hasFeature("texture-compression-etc2"),
            dxtSupported: e.hasFeature("texture-compression-bc"),
            bptcSupported: e.hasFeature("texture-compression-bc"),
            pvrtcSupported: e.hasFeature("texture-compression-pvrtc"),
          })
        : (this.workerConfig = {
            astcSupported: e.extensions.has("WEBGL_compressed_texture_astc"),
            astcHDRSupported:
              e.extensions.has("WEBGL_compressed_texture_astc") &&
              e.extensions
                .get("WEBGL_compressed_texture_astc")
                .getSupportedProfiles()
                .includes("hdr"),
            etc1Supported: e.extensions.has("WEBGL_compressed_texture_etc1"),
            etc2Supported: e.extensions.has("WEBGL_compressed_texture_etc"),
            dxtSupported: e.extensions.has("WEBGL_compressed_texture_s3tc"),
            bptcSupported: e.extensions.has("EXT_texture_compression_bptc"),
            pvrtcSupported:
              e.extensions.has("WEBGL_compressed_texture_pvrtc") ||
              e.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc"),
          }),
      this
    );
  }
  init() {
    if (!this.transcoderPending) {
      const e = new FileLoader(this.manager);
      (e.setPath(this.transcoderPath),
        e.setWithCredentials(this.withCredentials));
      const i = e.loadAsync("basis_transcoder.js"),
        s = new FileLoader(this.manager);
      (s.setPath(this.transcoderPath),
        s.setResponseType("arraybuffer"),
        s.setWithCredentials(this.withCredentials));
      const a = s.loadAsync("basis_transcoder.wasm");
      ((this.transcoderPending = Promise.all([i, a]).then(([o, l]) => {
        const c = KTX2Loader.BasisWorker.toString(),
          h = [
            "/* constants */",
            "let _EngineFormat = " + JSON.stringify(KTX2Loader.EngineFormat),
            "let _EngineType = " + JSON.stringify(KTX2Loader.EngineType),
            "let _TranscoderFormat = " +
              JSON.stringify(KTX2Loader.TranscoderFormat),
            "let _BasisFormat = " + JSON.stringify(KTX2Loader.BasisFormat),
            "/* basis_transcoder.js */",
            o,
            "/* worker */",
            c.substring(c.indexOf("{") + 1, c.lastIndexOf("}")),
          ].join(`
`);
        ((this.workerSourceURL = URL.createObjectURL(new Blob([h]))),
          (this.transcoderBinary = l),
          this.workerPool.setWorkerCreator(() => {
            const d = new Worker(this.workerSourceURL),
              p = this.transcoderBinary.slice(0);
            return (
              d.postMessage(
                {
                  type: "init",
                  config: this.workerConfig,
                  transcoderBinary: p,
                },
                [p],
              ),
              d
            );
          }));
      })),
        _activeLoaders > 0 &&
          console.warn(
            "THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances.",
          ),
        _activeLoaders++);
    }
    return this.transcoderPending;
  }
  load(e, i, s, a) {
    if (this.workerConfig === null)
      throw new Error(
        "THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.",
      );
    const o = new FileLoader(this.manager);
    (o.setPath(this.path),
      o.setCrossOrigin(this.crossOrigin),
      o.setWithCredentials(this.withCredentials),
      o.setResponseType("arraybuffer"),
      o.load(
        e,
        (l) => {
          this.parse(l, i, a);
        },
        s,
        a,
      ));
  }
  parse(e, i, s) {
    if (this.workerConfig === null)
      throw new Error(
        "THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.",
      );
    if (_taskCache.has(e)) return _taskCache.get(e).promise.then(i).catch(s);
    this._createTexture(e)
      .then((a) => (i ? i(a) : null))
      .catch(s);
  }
  _createTextureFrom(e, i) {
    const {
      type: s,
      error: a,
      data: { faces: o, width: l, height: c, format: h, type: d, dfdFlags: p },
    } = e;
    if (s === "error") return Promise.reject(a);
    let f;
    if (i.faceCount === 6) f = new CompressedCubeTexture(o, h, d);
    else {
      const _ = o[0].mipmaps;
      f =
        i.layerCount > 1
          ? new CompressedArrayTexture(_, l, c, i.layerCount, h, d)
          : new CompressedTexture(_, l, c, h, d);
    }
    return (
      (f.minFilter =
        o[0].mipmaps.length === 1 ? LinearFilter : LinearMipmapLinearFilter),
      (f.magFilter = LinearFilter),
      (f.generateMipmaps = !1),
      (f.needsUpdate = !0),
      (f.colorSpace = parseColorSpace(i)),
      (f.premultiplyAlpha = !!(p & u)),
      f
    );
  }
  async _createTexture(e, i = {}) {
    const s = Mi(new Uint8Array(e)),
      a = s.vkFormat === _i && s.dataFormatDescriptor[0].colorModel === 167;
    if (!(s.vkFormat === it || (a && !this.workerConfig.astcHDRSupported)))
      return createRawTexture(s);
    const l = i,
      c = this.init()
        .then(() =>
          this.workerPool.postMessage(
            { type: "transcode", buffer: e, taskConfig: l },
            [e],
          ),
        )
        .then((h) => this._createTextureFrom(h.data, s));
    return (_taskCache.set(e, { promise: c }), c);
  }
  dispose() {
    (this.workerPool.dispose(),
      this.workerSourceURL && URL.revokeObjectURL(this.workerSourceURL),
      _activeLoaders--);
  }
}
KTX2Loader.BasisFormat = { ETC1S: 0, UASTC: 1, UASTC_HDR: 2 };
KTX2Loader.TranscoderFormat = {
  ETC1: 0,
  ETC2: 1,
  BC1: 2,
  BC3: 3,
  BC4: 4,
  BC5: 5,
  BC7_M6_OPAQUE_ONLY: 6,
  BC7_M5: 7,
  PVRTC1_4_RGB: 8,
  PVRTC1_4_RGBA: 9,
  ASTC_4x4: 10,
  ATC_RGB: 11,
  ATC_RGBA_INTERPOLATED_ALPHA: 12,
  RGBA32: 13,
  RGB565: 14,
  BGR565: 15,
  RGBA4444: 16,
  BC6H: 22,
  RGB_HALF: 24,
  RGBA_HALF: 25,
};
KTX2Loader.EngineFormat = {
  RGBAFormat,
  RGBA_ASTC_4x4_Format,
  RGB_BPTC_UNSIGNED_Format,
  RGBA_BPTC_Format,
  RGBA_ETC2_EAC_Format,
  RGBA_PVRTC_4BPPV1_Format,
  RGBA_S3TC_DXT5_Format,
  RGB_ETC1_Format,
  RGB_ETC2_Format,
  RGB_PVRTC_4BPPV1_Format,
  RGBA_S3TC_DXT1_Format,
};
KTX2Loader.EngineType = { UnsignedByteType, HalfFloatType, FloatType };
KTX2Loader.BasisWorker = function () {
  let r, e, i;
  const s = _EngineFormat,
    a = _EngineType,
    o = _TranscoderFormat,
    l = _BasisFormat;
  self.addEventListener("message", function (b) {
    const T = b.data;
    switch (T.type) {
      case "init":
        ((r = T.config), c(T.transcoderBinary));
        break;
      case "transcode":
        e.then(() => {
          try {
            const {
              faces: M,
              buffers: w,
              width: D,
              height: R,
              hasAlpha: P,
              format: U,
              type: O,
              dfdFlags: N,
            } = h(T.buffer);
            self.postMessage(
              {
                type: "transcode",
                id: T.id,
                data: {
                  faces: M,
                  width: D,
                  height: R,
                  hasAlpha: P,
                  format: U,
                  type: O,
                  dfdFlags: N,
                },
              },
              w,
            );
          } catch (M) {
            (console.error(M),
              self.postMessage({ type: "error", id: T.id, error: M.message }));
          }
        });
        break;
    }
  });
  function c(b) {
    e = new Promise((T) => {
      ((i = { wasmBinary: b, onRuntimeInitialized: T }), BASIS(i));
    }).then(() => {
      (i.initializeBasis(),
        i.KTX2File === void 0 &&
          console.warn(
            "THREE.KTX2Loader: Please update Basis Universal transcoder.",
          ));
    });
  }
  function h(b) {
    const T = new i.KTX2File(new Uint8Array(b));
    function M() {
      (T.close(), T.delete());
    }
    if (!T.isValid())
      throw (
        M(),
        new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file")
      );
    let w;
    if (T.isUASTC()) w = l.UASTC;
    else if (T.isETC1S()) w = l.ETC1S;
    else if (T.isHDR()) w = l.UASTC_HDR;
    else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");
    const D = T.getWidth(),
      R = T.getHeight(),
      P = T.getLayers() || 1,
      U = T.getLevels(),
      O = T.getFaces(),
      N = T.getHasAlpha(),
      H = T.getDFDFlags(),
      { transcoderFormat: F, engineFormat: k, engineType: W } = f(w, D, R, N);
    if (!D || !R || !U)
      throw (M(), new Error("THREE.KTX2Loader:	Invalid texture"));
    if (!T.startTranscoding())
      throw (M(), new Error("THREE.KTX2Loader: .startTranscoding failed"));
    const $ = [],
      Z = [];
    for (let J = 0; J < O; J++) {
      const se = [];
      for (let re = 0; re < U; re++) {
        const he = [];
        let ee, Ie;
        for (let Ue = 0; Ue < P; Ue++) {
          const nt = T.getImageLevelInfo(re, Ue, J);
          (J === 0 &&
            re === 0 &&
            Ue === 0 &&
            (nt.origWidth % 4 !== 0 || nt.origHeight % 4 !== 0) &&
            console.warn(
              "THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions.",
            ),
            U > 1
              ? ((ee = nt.origWidth), (Ie = nt.origHeight))
              : ((ee = nt.width), (Ie = nt.height)));
          let mt = new Uint8Array(
            T.getImageTranscodedSizeInBytes(re, Ue, 0, F),
          );
          const ve = T.transcodeImage(mt, re, Ue, J, F, 0, -1, -1);
          if (
            (W === a.HalfFloatType &&
              (mt = new Uint16Array(
                mt.buffer,
                mt.byteOffset,
                mt.byteLength / Uint16Array.BYTES_PER_ELEMENT,
              )),
            !ve)
          )
            throw (M(), new Error("THREE.KTX2Loader: .transcodeImage failed."));
          he.push(mt);
        }
        const Te = x(he);
        (se.push({ data: Te, width: ee, height: Ie }), Z.push(Te.buffer));
      }
      $.push({ mipmaps: se, width: D, height: R, format: k, type: W });
    }
    return (
      M(),
      {
        faces: $,
        buffers: Z,
        width: D,
        height: R,
        hasAlpha: N,
        dfdFlags: H,
        format: k,
        type: W,
      }
    );
  }
  const d = [
      {
        if: "astcSupported",
        basisFormat: [l.UASTC],
        transcoderFormat: [o.ASTC_4x4, o.ASTC_4x4],
        engineFormat: [s.RGBA_ASTC_4x4_Format, s.RGBA_ASTC_4x4_Format],
        engineType: [a.UnsignedByteType],
        priorityETC1S: 1 / 0,
        priorityUASTC: 1,
        needsPowerOfTwo: !1,
      },
      {
        if: "bptcSupported",
        basisFormat: [l.ETC1S, l.UASTC],
        transcoderFormat: [o.BC7_M5, o.BC7_M5],
        engineFormat: [s.RGBA_BPTC_Format, s.RGBA_BPTC_Format],
        engineType: [a.UnsignedByteType],
        priorityETC1S: 3,
        priorityUASTC: 2,
        needsPowerOfTwo: !1,
      },
      {
        if: "dxtSupported",
        basisFormat: [l.ETC1S, l.UASTC],
        transcoderFormat: [o.BC1, o.BC3],
        engineFormat: [s.RGBA_S3TC_DXT1_Format, s.RGBA_S3TC_DXT5_Format],
        engineType: [a.UnsignedByteType],
        priorityETC1S: 4,
        priorityUASTC: 5,
        needsPowerOfTwo: !1,
      },
      {
        if: "etc2Supported",
        basisFormat: [l.ETC1S, l.UASTC],
        transcoderFormat: [o.ETC1, o.ETC2],
        engineFormat: [s.RGB_ETC2_Format, s.RGBA_ETC2_EAC_Format],
        engineType: [a.UnsignedByteType],
        priorityETC1S: 1,
        priorityUASTC: 3,
        needsPowerOfTwo: !1,
      },
      {
        if: "etc1Supported",
        basisFormat: [l.ETC1S, l.UASTC],
        transcoderFormat: [o.ETC1],
        engineFormat: [s.RGB_ETC1_Format],
        engineType: [a.UnsignedByteType],
        priorityETC1S: 2,
        priorityUASTC: 4,
        needsPowerOfTwo: !1,
      },
      {
        if: "pvrtcSupported",
        basisFormat: [l.ETC1S, l.UASTC],
        transcoderFormat: [o.PVRTC1_4_RGB, o.PVRTC1_4_RGBA],
        engineFormat: [s.RGB_PVRTC_4BPPV1_Format, s.RGBA_PVRTC_4BPPV1_Format],
        engineType: [a.UnsignedByteType],
        priorityETC1S: 5,
        priorityUASTC: 6,
        needsPowerOfTwo: !0,
      },
      {
        if: "bptcSupported",
        basisFormat: [l.UASTC_HDR],
        transcoderFormat: [o.BC6H],
        engineFormat: [s.RGB_BPTC_UNSIGNED_Format],
        engineType: [a.HalfFloatType],
        priorityHDR: 1,
        needsPowerOfTwo: !1,
      },
      {
        basisFormat: [l.ETC1S, l.UASTC],
        transcoderFormat: [o.RGBA32, o.RGBA32],
        engineFormat: [s.RGBAFormat, s.RGBAFormat],
        engineType: [a.UnsignedByteType, a.UnsignedByteType],
        priorityETC1S: 100,
        priorityUASTC: 100,
        needsPowerOfTwo: !1,
      },
      {
        basisFormat: [l.UASTC_HDR],
        transcoderFormat: [o.RGBA_HALF],
        engineFormat: [s.RGBAFormat],
        engineType: [a.HalfFloatType],
        priorityHDR: 100,
        needsPowerOfTwo: !1,
      },
    ],
    p = {
      [l.ETC1S]: d
        .filter((b) => b.basisFormat.includes(l.ETC1S))
        .sort((b, T) => b.priorityUASTC - T.priorityUASTC),
      [l.UASTC]: d
        .filter((b) => b.basisFormat.includes(l.UASTC))
        .sort((b, T) => b.priorityUASTC - T.priorityUASTC),
      [l.UASTC_HDR]: d
        .filter((b) => b.basisFormat.includes(l.UASTC_HDR))
        .sort((b, T) => b.priorityHDR - T.priorityHDR),
    };
  function f(b, T, M, w) {
    const D = p[b];
    for (let R = 0; R < D.length; R++) {
      const P = D[R];
      if (
        (P.if && !r[P.if]) ||
        !P.basisFormat.includes(b) ||
        (w && P.transcoderFormat.length < 2) ||
        (P.needsPowerOfTwo && !(_(T) && _(M)))
      )
        continue;
      const U = P.transcoderFormat[w ? 1 : 0],
        O = P.engineFormat[w ? 1 : 0],
        N = P.engineType[0];
      return { transcoderFormat: U, engineFormat: O, engineType: N };
    }
    throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.");
  }
  function _(b) {
    return b <= 2 ? !0 : (b & (b - 1)) === 0 && b !== 0;
  }
  function x(b) {
    if (b.length === 1) return b[0];
    let T = 0;
    for (let D = 0; D < b.length; D++) {
      const R = b[D];
      T += R.byteLength;
    }
    const M = new Uint8Array(T);
    let w = 0;
    for (let D = 0; D < b.length; D++) {
      const R = b[D];
      (M.set(R, w), (w += R.byteLength));
    }
    return M;
  }
};
const UNCOMPRESSED_FORMATS = new Set([
    RGBAFormat,
    RGBFormat,
    RGFormat,
    RedFormat,
  ]),
  FORMAT_MAP = {
    [Ae]: RGBAFormat,
    [de]: RGFormat,
    [ye]: RedFormat,
    [ue]: RGBAFormat,
    [ae]: RGFormat,
    [te]: RedFormat,
    [Et]: RGBAFormat,
    [Ft]: RGBAFormat,
    [dt]: RGFormat,
    [xt]: RGFormat,
    [gt]: RedFormat,
    [ht]: RedFormat,
    [He]: RGBFormat,
    [We]: RGBFormat,
    [xn]: RGBA_ETC2_EAC_Format,
    [pn]: RGB_ETC2_Format,
    [_i]: RGBA_ASTC_4x4_Format,
    [wn]: RGBA_ASTC_4x4_Format,
    [Dn]: RGBA_ASTC_4x4_Format,
    [yi]: RGBA_ASTC_6x6_Format,
    [Cn]: RGBA_ASTC_6x6_Format,
    [Vn]: RGBA_ASTC_6x6_Format,
    [Ze]: RGBA_S3TC_DXT1_Format,
    [Qe]: RGBA_S3TC_DXT1_Format,
    [Je]: RGB_S3TC_DXT1_Format,
    [qe]: RGB_S3TC_DXT1_Format,
    [nn]: RGBA_S3TC_DXT3_Format,
    [en]: RGBA_S3TC_DXT3_Format,
    [an]: SIGNED_RED_RGTC1_Format,
    [sn]: RED_RGTC1_Format,
    [on]: SIGNED_RED_GREEN_RGTC2_Format,
    [rn]: RED_GREEN_RGTC2_Format,
    [Un]: RGBA_BPTC_Format,
    [cn]: RGBA_BPTC_Format,
    [Ui]: RGBA_PVRTC_4BPPV1_Format,
    [oi]: RGBA_PVRTC_4BPPV1_Format,
    [ci]: RGBA_PVRTC_2BPPV1_Format,
    [ri]: RGBA_PVRTC_2BPPV1_Format,
  },
  TYPE_MAP = {
    [Ae]: FloatType,
    [de]: FloatType,
    [ye]: FloatType,
    [ue]: HalfFloatType,
    [ae]: HalfFloatType,
    [te]: HalfFloatType,
    [Et]: UnsignedByteType,
    [Ft]: UnsignedByteType,
    [dt]: UnsignedByteType,
    [xt]: UnsignedByteType,
    [gt]: UnsignedByteType,
    [ht]: UnsignedByteType,
    [He]: UnsignedInt5999Type,
    [We]: UnsignedInt101111Type,
    [xn]: UnsignedByteType,
    [pn]: UnsignedByteType,
    [_i]: HalfFloatType,
    [wn]: UnsignedByteType,
    [Dn]: UnsignedByteType,
    [yi]: HalfFloatType,
    [Cn]: UnsignedByteType,
    [Vn]: UnsignedByteType,
    [Ze]: UnsignedByteType,
    [Qe]: UnsignedByteType,
    [Je]: UnsignedByteType,
    [qe]: UnsignedByteType,
    [nn]: UnsignedByteType,
    [en]: UnsignedByteType,
    [an]: UnsignedByteType,
    [sn]: UnsignedByteType,
    [on]: UnsignedByteType,
    [rn]: UnsignedByteType,
    [Un]: UnsignedByteType,
    [cn]: UnsignedByteType,
    [Ui]: UnsignedByteType,
    [oi]: UnsignedByteType,
    [ci]: UnsignedByteType,
    [ri]: UnsignedByteType,
  };
async function createRawTexture(r) {
  const { vkFormat: e } = r;
  if (FORMAT_MAP[e] === void 0)
    throw new Error("THREE.KTX2Loader: Unsupported vkFormat: " + e);
  TYPE_MAP[e] === void 0 &&
    console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: ' + e);
  let i;
  r.supercompressionScheme === n &&
    (_zstd ||
      (_zstd = new Promise(async (l) => {
        const c = new Q();
        (await c.init(), l(c));
      })),
    (i = await _zstd));
  const s = [];
  for (let l = 0; l < r.levels.length; l++) {
    const c = Math.max(1, r.pixelWidth >> l),
      h = Math.max(1, r.pixelHeight >> l),
      d = r.pixelDepth ? Math.max(1, r.pixelDepth >> l) : 0,
      p = r.levels[l];
    let f;
    if (r.supercompressionScheme === t) f = p.levelData;
    else if (r.supercompressionScheme === n)
      f = i.decode(p.levelData, p.uncompressedByteLength);
    else
      throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");
    let _;
    (TYPE_MAP[e] === FloatType
      ? (_ = new Float32Array(
          f.buffer,
          f.byteOffset,
          f.byteLength / Float32Array.BYTES_PER_ELEMENT,
        ))
      : TYPE_MAP[e] === HalfFloatType
        ? (_ = new Uint16Array(
            f.buffer,
            f.byteOffset,
            f.byteLength / Uint16Array.BYTES_PER_ELEMENT,
          ))
        : TYPE_MAP[e] === UnsignedInt5999Type ||
            TYPE_MAP[e] === UnsignedInt101111Type
          ? (_ = new Uint32Array(
              f.buffer,
              f.byteOffset,
              f.byteLength / Uint32Array.BYTES_PER_ELEMENT,
            ))
          : (_ = f),
      s.push({ data: _, width: c, height: h, depth: d }));
  }
  const a = r.levelCount === 0 || s.length > 1;
  let o;
  if (UNCOMPRESSED_FORMATS.has(FORMAT_MAP[e]))
    ((o =
      r.pixelDepth === 0
        ? new DataTexture(s[0].data, r.pixelWidth, r.pixelHeight)
        : new Data3DTexture(
            s[0].data,
            r.pixelWidth,
            r.pixelHeight,
            r.pixelDepth,
          )),
      (o.minFilter = a ? NearestMipmapNearestFilter : NearestFilter),
      (o.magFilter = NearestFilter),
      (o.generateMipmaps = r.levelCount === 0));
  else {
    if (r.pixelDepth > 0)
      throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");
    ((o = new CompressedTexture(s, r.pixelWidth, r.pixelHeight)),
      (o.minFilter = a ? LinearMipmapLinearFilter : LinearFilter),
      (o.magFilter = LinearFilter));
  }
  return (
    (o.mipmaps = s),
    (o.type = TYPE_MAP[e]),
    (o.format = FORMAT_MAP[e]),
    (o.colorSpace = parseColorSpace(r)),
    (o.needsUpdate = !0),
    Promise.resolve(o)
  );
}
function parseColorSpace(r) {
  const e = r.dataFormatDescriptor[0];
  return e.colorPrimaries === E
    ? e.transferFunction === y
      ? SRGBColorSpace
      : LinearSRGBColorSpace
    : e.colorPrimaries === X
      ? e.transferFunction === y
        ? DisplayP3ColorSpace
        : LinearDisplayP3ColorSpace
      : (e.colorPrimaries === S ||
          console.warn(
            `THREE.KTX2Loader: Unsupported color primaries, "${e.colorPrimaries}"`,
          ),
        NoColorSpace);
}
function WorkerWrapper$3(r) {
  return new Worker(
    `${client$1.absolutePath}/assets/workers/bitmapworker.js`,
    { name: r == null ? void 0 : r.name },
  );
}
var _n, Xs, Ys;
class BitmapLoader {
  constructor() {
    oe(this, _n, new Map());
    oe(this, Xs, "");
    oe(
      this,
      Ys,
      new workerTask().setWorkerCreator(() => new WorkerWrapper$3()),
    );
  }
  loadAsync(e, i = !0) {
    const s = `${e}-${i}`;
    if (L(this, _n).has(s)) return L(this, _n).get(s);
    const a = new Promise(async (o, l) => {
      const c = await L(this, Ys).postMessage({
        url: L(this, Xs) + e,
        flipY: i,
      });
      c.error
        ? l(new Error(`fetch for "${e}" responded with 404: Not Found.`))
        : o(new Texture(c.bitmap));
    });
    return (L(this, _n).set(s, a), a);
  }
  setPath(e) {
    ze(this, Xs, e);
  }
  deleteFromCache(e, i = !0) {
    const s = `${e}-${i}`;
    L(this, _n).delete(s);
  }
  dispose() {
    (L(this, Ys).dispose(), L(this, _n).clear());
  }
}
((_n = new WeakMap()), (Xs = new WeakMap()), (Ys = new WeakMap()));
function createCurvesTexture(r, e, i) {
  const s = new DataTexture(new Float32Array(16), 2, 2, RGBAFormat, FloatType);
  return (
    (s._curves = []),
    (s._url = r),
    (s._closed = e),
    (s._pointDensity = i),
    makeTextureAwaitable(s),
    setTimeout(async () => {
      const a = await geometryLoader.curves(r, e, i);
      s._curves = a;
      const o = math.ceilPowerOfTwo(Math.max(2, a.length));
      let l = 2,
        c = 0;
      (a.forEach((d) => {
        ((l = Math.max(l, d.geometry.attributes.position.count)),
          (c = Math.max(c, d.curve.getLength())));
      }),
        l > 2048 &&
          console.warn(`Curves texture will be clamped to 2048 from ${l}`),
        (l = math.clamp(l, 2, 2048)));
      const h = new Float32Array(o * l * 4);
      (a.forEach((d, p) => {
        const f = d.curve.getSpacedPoints(l),
          _ = l * p * 4,
          x = 1 / (f.length - 1);
        f.forEach((b, T) => {
          const M = T * 4;
          ((h[_ + M + 0] = b.x),
            (h[_ + M + 1] = b.y),
            (h[_ + M + 2] = b.z),
            (h[_ + M + 3] = x * T));
        });
      }),
        (s.image = { data: h, width: l, height: o }),
        (s.needsUpdate = !0),
        s._loaded.resolve(s));
    }, 0),
    s
  );
}
function WorkerWrapper$2(r) {
  return new Worker(`${client$1.absolutePath}/assets/workers/exrworker.js`, {
    name: r == null ? void 0 : r.name,
  });
}
class ExrLoader {
  constructor() {
    ((this.exrTextureCache = new Map()),
      (this.path = ""),
      (this.workerTask = new workerTask().setWorkerCreator(
        () => new WorkerWrapper$2(),
      )));
  }
  loadAsync(e) {
    if (this.exrTextureCache.has(e)) return this.exrTextureCache.get(e);
    const i = new Promise(async (s, a) => {
      const o = await this.workerTask.postMessage({ url: this.path + e });
      if (o.error)
        a(new Error(`fetch for "${e}" responded with 404: Not Found.`));
      else {
        const { texData: l } = o,
          c = new DataTexture();
        ((c.image.width = l.width),
          (c.image.height = l.height),
          (c.image.data = l.data),
          (c.colorSpace = l.colorSpace),
          (c.format = l.format),
          (c.type = l.type),
          (c.needsUpdate = !0),
          (c.minFilter = LinearFilter),
          (c.magFilter = LinearFilter),
          (c.generateMipmaps = !1),
          (c.flipY = !1),
          s(c));
      }
    });
    return (this.exrTextureCache.set(e, i), i);
  }
  setPath(e) {
    this.path = e;
  }
  deleteFromCache(e) {
    this.exrTextureCache.delete(e);
  }
  dispose() {
    (this.workerTask.dispose(), this.exrTextureCache.clear());
  }
}
class CustomVideoTexture extends VideoTexture {
  constructor(e, i = !1) {
    const s = document.createElement("video");
    (super(s),
      (s.loop = !0),
      (s.muted = !0),
      (s.preload = "auto"),
      (s.crossOrigin = "anonymous"),
      (s.playsInline = !0));
    const a = document.createElement("source");
    ((a.src = e),
      (a.type = `video/${e.split(".").pop().startsWith("mp4") ? "mp4" : "webm"}`),
      s.appendChild(a),
      s.load(),
      (this._autoplay = i),
      (this._videoLoadAsync = new Promise((o, l) => {
        const c = () => {
            (s.removeEventListener("canplaythrough", h),
              s.removeEventListener("error", d));
          },
          h = () => {
            (c(), o());
          },
          d = () => {
            (c(),
              l(new Error(`fetch for "${e}" responded with 404: Not Found.`)));
          };
        (s.addEventListener("canplaythrough", h),
          s.addEventListener("error", d),
          s.readyState > 3 && h());
      })));
  }
  update() {
    (this._autoplay && this.image.paused && this.image.play().catch(() => {}),
      super.update());
  }
  dispose() {
    (this.image.pause(), (this.image.currentTime = 0), super.dispose());
  }
}
const ktx2Loader = new KTX2Loader().setWorkerLimit(1),
  bitmapLoader = new BitmapLoader(),
  exrLoader = new ExrLoader(),
  basicLoader = new TextureLoader(),
  TEXTURE_FORMATS = { KTX2: 1, BITMAP: 2, IMAGE: 3, EXR: 4, VIDEO: 5 },
  BITMAP_EXTENSIONS = ["png", "jpg", "jpeg", "avif"],
  DEFAULT_TEXTURE = "uv/uvchecker-srgb.png",
  DEFAULT_TEXTURE_KTX2 = "uv/uvchecker-srgb.ktx2",
  textureLoader = {
    _texturesCache: new Map(),
    load(r = DEFAULT_TEXTURE, e = "default", i = !0) {
      const s = `${r}_<>_${e}`;
      if (this._texturesCache.has(s)) return this._texturesCache.get(s);
      const a = r.split(".").pop(),
        o = e.toLowerCase();
      let l = null,
        c = null;
      (a.startsWith("ktx2")
        ? ((l = TEXTURE_FORMATS.KTX2),
          o.includes("cubemap")
            ? (c = new CompressedCubeTexture())
            : o.includes("3d") || o.includes("lut")
              ? (c = new Data3DTexture())
              : o.includes("data")
                ? (c = new DataTexture())
                : (c = new CompressedTexture()))
        : a.startsWith("exr")
          ? ((l = TEXTURE_FORMATS.EXR), (c = new DataTexture()))
          : a.startsWith("mp4") || a.startsWith("webm")
            ? ((l = TEXTURE_FORMATS.VIDEO),
              (c = new CustomVideoTexture(
                `${client$1.absolutePath}/assets/${r}`,
                o.includes("autoplay"),
              )))
            : (client$1.capabilities.imageBitmap &&
              BITMAP_EXTENSIONS.some((f) => a.startsWith(f))
                ? (l = TEXTURE_FORMATS.BITMAP)
                : (l = TEXTURE_FORMATS.IMAGE),
              (c = new Texture())),
        (c._url = r),
        (c._loadMode = e),
        makeTextureAwaitable(c));
      const d =
        o.includes("srgb") || r === DEFAULT_TEXTURE
          ? SRGBColorSpace
          : c.colorSpace;
      c.colorSpace = d;
      const p = !o.includes("noflip");
      return (
        this._texturesCache.set(s, c),
        setTimeout(async () => {
          let f = null;
          try {
            l === TEXTURE_FORMATS.KTX2
              ? (f = await ktx2Loader.loadAsync(r))
              : l === TEXTURE_FORMATS.EXR
                ? (f = await exrLoader.loadAsync(r))
                : l === TEXTURE_FORMATS.VIDEO
                  ? (f = c) && (await c._videoLoadAsync)
                  : l === TEXTURE_FORMATS.BITMAP
                    ? (f = await bitmapLoader.loadAsync(r, p))
                    : (f = await basicLoader.loadAsync(r));
          } catch (_) {
            (console.warn("Texture load:", _, r),
              l !== TEXTURE_FORMATS.EXR &&
                l !== TEXTURE_FORMATS.VIDEO &&
                !c.isData3DTexture &&
                ((c.colorSpace = SRGBColorSpace),
                l === TEXTURE_FORMATS.KTX2
                  ? (f = await ktx2Loader.loadAsync(DEFAULT_TEXTURE_KTX2))
                  : l === TEXTURE_FORMATS.BITMAP
                    ? (f = await bitmapLoader.loadAsync(DEFAULT_TEXTURE))
                    : ((l = TEXTURE_FORMATS.IMAGE),
                      (f =
                        await basicLoader.loadAsync(DEFAULT_TEXTURE_KTX2)))));
          }
          (c !== f && (c.dispose(), c.copy(f)),
            o.includes("repeat") &&
              (o.includes("mirror")
                ? ((c.wrapS = MirroredRepeatWrapping),
                  (c.wrapT = MirroredRepeatWrapping))
                : ((c.wrapS = RepeatWrapping), (c.wrapT = RepeatWrapping))),
            o.includes("lut")
              ? o.includes("luttetrahedral")
                ? ((c.magFilter = NearestFilter), (c.minFilter = NearestFilter))
                : ((c.magFilter = LinearFilter), (c.minFilter = LinearFilter))
              : o.includes("data") || o.includes("linearfilter")
                ? ((c.magFilter = LinearFilter), (c.minFilter = LinearFilter))
                : o.includes("nearest") &&
                  ((c.magFilter = NearestFilter),
                  (c.minFilter = NearestFilter)),
            (o.includes("nearest") ||
              o.includes("data") ||
              o.includes("nomipmaps")) &&
              (c.generateMipmaps = !1),
            o.includes("pmrem") &&
              (o.includes("refraction")
                ? (c.mapping = EquirectangularRefractionMapping)
                : (c.mapping = EquirectangularReflectionMapping)),
            (c.colorSpace = d),
            (c.needsUpdate = !0),
            c._loaded.resolve(c),
            i || deleteFromCache(r, p, s));
        }, 0),
        c
      );
    },
    loadCurves(r, e = !1, i = 1, s = !0) {
      const a = `curves_${r}_<>_${e}_<>_${i}`;
      if (this._texturesCache.has(a)) return this._texturesCache.get(a);
      const o = createCurvesTexture(r, e, i);
      return (
        this._texturesCache.set(a, o),
        o._loaded.then(() => {
          s || this._texturesCache.delete(a);
        }),
        o
      );
    },
  };
function makeTextureAwaitable(r) {
  const e = miscutils.deferred(),
    i = e.resolve;
  ((e.resolve = (s) => {
    (delete r.then, i(s));
  }),
    (r._loaded = e),
    (r.then = (s, a) => r._loaded.then(s, a)));
}
function deleteFromCache(r, e, i) {
  (bitmapLoader.deleteFromCache(r, e),
    exrLoader.deleteFromCache(r),
    textureLoader._texturesCache.delete(i));
}
function setTexturesPath() {
  (ktx2Loader.setTranscoderPath(`${client$1.absolutePath}/assets/libs/basis/`),
    ktx2Loader.setPath(`${client$1.absolutePath}/assets/images/`),
    bitmapLoader.setPath(`${client$1.absolutePath}/assets/images/`),
    exrLoader.setPath(`${client$1.absolutePath}/assets/images/`),
    basicLoader.setPath(`${client$1.absolutePath}/assets/images/`));
}
function disposeTextures() {
  const r = ktx2Loader.workerSourceURL;
  ((ktx2Loader.workerSourceURL = ""),
    ktx2Loader.dispose(),
    (ktx2Loader.workerSourceURL = r),
    bitmapLoader.dispose(),
    exrLoader.dispose(),
    textureLoader._texturesCache.clear());
}
function mergeGeometries(r, e = !1) {
  const i = r[0].index !== null,
    s = new Set(Object.keys(r[0].attributes)),
    a = new Set(Object.keys(r[0].morphAttributes)),
    o = {},
    l = {},
    c = r[0].morphTargetsRelative,
    h = new BufferGeometry();
  let d = 0;
  for (let p = 0; p < r.length; ++p) {
    const f = r[p];
    let _ = 0;
    if (i !== (f.index !== null))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            p +
            ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
        ),
        null
      );
    for (const x in f.attributes) {
      if (!s.has(x))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              p +
              '. All geometries must have compatible attributes; make sure "' +
              x +
              '" attribute exists among all geometries, or in none of them.',
          ),
          null
        );
      (o[x] === void 0 && (o[x] = []), o[x].push(f.attributes[x]), _++);
    }
    if (_ !== s.size)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            p +
            ". Make sure all geometries have the same number of attributes.",
        ),
        null
      );
    if (c !== f.morphTargetsRelative)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            p +
            ". .morphTargetsRelative must be consistent throughout all geometries.",
        ),
        null
      );
    for (const x in f.morphAttributes) {
      if (!a.has(x))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              p +
              ".  .morphAttributes must be consistent throughout all geometries.",
          ),
          null
        );
      (l[x] === void 0 && (l[x] = []), l[x].push(f.morphAttributes[x]));
    }
    if (e) {
      let x;
      if (i) x = f.index.count;
      else if (f.attributes.position !== void 0)
        x = f.attributes.position.count;
      else
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              p +
              ". The geometry must have either an index or a position attribute",
          ),
          null
        );
      (h.addGroup(d, x, p), (d += x));
    }
  }
  if (i) {
    let p = 0;
    const f = [];
    for (let _ = 0; _ < r.length; ++_) {
      const x = r[_].index;
      for (let b = 0; b < x.count; ++b) f.push(x.getX(b) + p);
      p += r[_].attributes.position.count;
    }
    h.setIndex(f);
  }
  for (const p in o) {
    const f = mergeAttributes(o[p]);
    if (!f)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
            p +
            " attribute.",
        ),
        null
      );
    h.setAttribute(p, f);
  }
  for (const p in l) {
    const f = l[p][0].length;
    if (f === 0) break;
    ((h.morphAttributes = h.morphAttributes || {}),
      (h.morphAttributes[p] = []));
    for (let _ = 0; _ < f; ++_) {
      const x = [];
      for (let T = 0; T < l[p].length; ++T) x.push(l[p][T][_]);
      const b = mergeAttributes(x);
      if (!b)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
              p +
              " morphAttribute.",
          ),
          null
        );
      h.morphAttributes[p].push(b);
    }
  }
  return h;
}
function mergeAttributes(r) {
  let e,
    i,
    s,
    a = -1,
    o = 0;
  for (let d = 0; d < r.length; ++d) {
    const p = r[d];
    if ((e === void 0 && (e = p.array.constructor), e !== p.array.constructor))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
        ),
        null
      );
    if ((i === void 0 && (i = p.itemSize), i !== p.itemSize))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
        ),
        null
      );
    if ((s === void 0 && (s = p.normalized), s !== p.normalized))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
        ),
        null
      );
    if ((a === -1 && (a = p.gpuType), a !== p.gpuType))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.",
        ),
        null
      );
    o += p.count * i;
  }
  const l = new e(o),
    c = new BufferAttribute(l, i, s);
  let h = 0;
  for (let d = 0; d < r.length; ++d) {
    const p = r[d];
    if (p.isInterleavedBufferAttribute) {
      const f = h / i;
      for (let _ = 0, x = p.count; _ < x; _++)
        for (let b = 0; b < i; b++) {
          const T = p.getComponent(_, b);
          c.setComponent(_ + f, b, T);
        }
    } else l.set(p.array, h);
    h += p.count * i;
  }
  return (a !== void 0 && (c.gpuType = a), c);
}
function toTrianglesDrawMode(r, e) {
  if (e === TrianglesDrawMode)
    return (
      console.warn(
        "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.",
      ),
      r
    );
  if (e === TriangleFanDrawMode || e === TriangleStripDrawMode) {
    let i = r.getIndex();
    if (i === null) {
      const l = [],
        c = r.getAttribute("position");
      if (c !== void 0) {
        for (let h = 0; h < c.count; h++) l.push(h);
        (r.setIndex(l), (i = r.getIndex()));
      } else
        return (
          console.error(
            "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.",
          ),
          r
        );
    }
    const s = i.count - 2,
      a = [];
    if (e === TriangleFanDrawMode)
      for (let l = 1; l <= s; l++)
        (a.push(i.getX(0)), a.push(i.getX(l)), a.push(i.getX(l + 1)));
    else
      for (let l = 0; l < s; l++)
        l % 2 === 0
          ? (a.push(i.getX(l)), a.push(i.getX(l + 1)), a.push(i.getX(l + 2)))
          : (a.push(i.getX(l + 2)), a.push(i.getX(l + 1)), a.push(i.getX(l)));
    a.length / 3 !== s &&
      console.error(
        "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.",
      );
    const o = r.clone();
    return (o.setIndex(a), o.clearGroups(), o);
  } else
    return (
      console.error(
        "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",
        e,
      ),
      r
    );
}
class GLTFLoader extends Loader$1 {
  constructor(e) {
    (super(e),
      (this.dracoLoader = null),
      (this.ktx2Loader = null),
      (this.meshoptDecoder = null),
      (this.pluginCallbacks = []),
      this.register(function (i) {
        return new GLTFMaterialsClearcoatExtension(i);
      }),
      this.register(function (i) {
        return new GLTFMaterialsDispersionExtension(i);
      }),
      this.register(function (i) {
        return new GLTFTextureBasisUExtension(i);
      }),
      this.register(function (i) {
        return new GLTFTextureWebPExtension(i);
      }),
      this.register(function (i) {
        return new GLTFTextureAVIFExtension(i);
      }),
      this.register(function (i) {
        return new GLTFMaterialsSheenExtension(i);
      }),
      this.register(function (i) {
        return new GLTFMaterialsTransmissionExtension(i);
      }),
      this.register(function (i) {
        return new GLTFMaterialsVolumeExtension(i);
      }),
      this.register(function (i) {
        return new GLTFMaterialsIorExtension(i);
      }),
      this.register(function (i) {
        return new GLTFMaterialsEmissiveStrengthExtension(i);
      }),
      this.register(function (i) {
        return new GLTFMaterialsSpecularExtension(i);
      }),
      this.register(function (i) {
        return new GLTFMaterialsIridescenceExtension(i);
      }),
      this.register(function (i) {
        return new GLTFMaterialsAnisotropyExtension(i);
      }),
      this.register(function (i) {
        return new GLTFMaterialsBumpExtension(i);
      }),
      this.register(function (i) {
        return new GLTFLightsExtension(i);
      }),
      this.register(function (i) {
        return new GLTFMeshoptCompression(i);
      }),
      this.register(function (i) {
        return new GLTFMeshGpuInstancing(i);
      }));
  }
  load(e, i, s, a) {
    const o = this;
    let l;
    if (this.resourcePath !== "") l = this.resourcePath;
    else if (this.path !== "") {
      const d = LoaderUtils.extractUrlBase(e);
      l = LoaderUtils.resolveURL(d, this.path);
    } else l = LoaderUtils.extractUrlBase(e);
    this.manager.itemStart(e);
    const c = function (d) {
        (a ? a(d) : console.error(d),
          o.manager.itemError(e),
          o.manager.itemEnd(e));
      },
      h = new FileLoader(this.manager);
    (h.setPath(this.path),
      h.setResponseType("arraybuffer"),
      h.setRequestHeader(this.requestHeader),
      h.setWithCredentials(this.withCredentials),
      h.load(
        e,
        function (d) {
          try {
            o.parse(
              d,
              l,
              function (p) {
                (i(p), o.manager.itemEnd(e));
              },
              c,
            );
          } catch (p) {
            c(p);
          }
        },
        s,
        c,
      ));
  }
  setDRACOLoader(e) {
    return ((this.dracoLoader = e), this);
  }
  setKTX2Loader(e) {
    return ((this.ktx2Loader = e), this);
  }
  setMeshoptDecoder(e) {
    return ((this.meshoptDecoder = e), this);
  }
  register(e) {
    return (
      this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e),
      this
    );
  }
  unregister(e) {
    return (
      this.pluginCallbacks.indexOf(e) !== -1 &&
        this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1),
      this
    );
  }
  parse(e, i, s, a) {
    let o;
    const l = {},
      c = {},
      h = new TextDecoder();
    if (typeof e == "string") o = JSON.parse(e);
    else if (e instanceof ArrayBuffer)
      if (h.decode(new Uint8Array(e, 0, 4)) === BINARY_EXTENSION_HEADER_MAGIC) {
        try {
          l[EXTENSIONS.KHR_BINARY_GLTF] = new GLTFBinaryExtension(e);
        } catch (f) {
          a && a(f);
          return;
        }
        o = JSON.parse(l[EXTENSIONS.KHR_BINARY_GLTF].content);
      } else o = JSON.parse(h.decode(e));
    else o = e;
    if (o.asset === void 0 || o.asset.version[0] < 2) {
      a &&
        a(
          new Error(
            "THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.",
          ),
        );
      return;
    }
    const d = new GLTFParser(o, {
      path: i || this.resourcePath || "",
      crossOrigin: this.crossOrigin,
      requestHeader: this.requestHeader,
      manager: this.manager,
      ktx2Loader: this.ktx2Loader,
      meshoptDecoder: this.meshoptDecoder,
    });
    d.fileLoader.setRequestHeader(this.requestHeader);
    for (let p = 0; p < this.pluginCallbacks.length; p++) {
      const f = this.pluginCallbacks[p](d);
      (f.name ||
        console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),
        (c[f.name] = f),
        (l[f.name] = !0));
    }
    if (o.extensionsUsed)
      for (let p = 0; p < o.extensionsUsed.length; ++p) {
        const f = o.extensionsUsed[p],
          _ = o.extensionsRequired || [];
        switch (f) {
          case EXTENSIONS.KHR_MATERIALS_UNLIT:
            l[f] = new GLTFMaterialsUnlitExtension();
            break;
          case EXTENSIONS.KHR_DRACO_MESH_COMPRESSION:
            l[f] = new GLTFDracoMeshCompressionExtension(o, this.dracoLoader);
            break;
          case EXTENSIONS.KHR_TEXTURE_TRANSFORM:
            l[f] = new GLTFTextureTransformExtension();
            break;
          case EXTENSIONS.KHR_MESH_QUANTIZATION:
            l[f] = new GLTFMeshQuantizationExtension();
            break;
          default:
            _.indexOf(f) >= 0 &&
              c[f] === void 0 &&
              console.warn('THREE.GLTFLoader: Unknown extension "' + f + '".');
        }
      }
    (d.setExtensions(l), d.setPlugins(c), d.parse(s, a));
  }
  parseAsync(e, i) {
    const s = this;
    return new Promise(function (a, o) {
      s.parse(e, i, a, o);
    });
  }
}
function GLTFRegistry() {
  let r = {};
  return {
    get: function (e) {
      return r[e];
    },
    add: function (e, i) {
      r[e] = i;
    },
    remove: function (e) {
      delete r[e];
    },
    removeAll: function () {
      r = {};
    },
  };
}
const EXTENSIONS = {
  KHR_BINARY_GLTF: "KHR_binary_glTF",
  KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
  KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
  KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
  KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
  KHR_MATERIALS_IOR: "KHR_materials_ior",
  KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
  KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
  KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
  KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
  KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
  KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
  KHR_MATERIALS_VOLUME: "KHR_materials_volume",
  KHR_TEXTURE_BASISU: "KHR_texture_basisu",
  KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
  KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
  KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
  EXT_MATERIALS_BUMP: "EXT_materials_bump",
  EXT_TEXTURE_WEBP: "EXT_texture_webp",
  EXT_TEXTURE_AVIF: "EXT_texture_avif",
  EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
  EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing",
};
class GLTFLightsExtension {
  constructor(e) {
    ((this.parser = e),
      (this.name = EXTENSIONS.KHR_LIGHTS_PUNCTUAL),
      (this.cache = { refs: {}, uses: {} }));
  }
  _markDefs() {
    const e = this.parser,
      i = this.parser.json.nodes || [];
    for (let s = 0, a = i.length; s < a; s++) {
      const o = i[s];
      o.extensions &&
        o.extensions[this.name] &&
        o.extensions[this.name].light !== void 0 &&
        e._addNodeRef(this.cache, o.extensions[this.name].light);
    }
  }
  _loadLight(e) {
    const i = this.parser,
      s = "light:" + e;
    let a = i.cache.get(s);
    if (a) return a;
    const o = i.json,
      h = (((o.extensions && o.extensions[this.name]) || {}).lights || [])[e];
    let d;
    const p = new Color(16777215);
    h.color !== void 0 &&
      p.setRGB(h.color[0], h.color[1], h.color[2], LinearSRGBColorSpace);
    const f = h.range !== void 0 ? h.range : 0;
    switch (h.type) {
      case "directional":
        ((d = new DirectionalLight(p)),
          d.target.position.set(0, 0, -1),
          d.add(d.target));
        break;
      case "point":
        ((d = new PointLight(p)), (d.distance = f));
        break;
      case "spot":
        ((d = new SpotLight(p)),
          (d.distance = f),
          (h.spot = h.spot || {}),
          (h.spot.innerConeAngle =
            h.spot.innerConeAngle !== void 0 ? h.spot.innerConeAngle : 0),
          (h.spot.outerConeAngle =
            h.spot.outerConeAngle !== void 0
              ? h.spot.outerConeAngle
              : Math.PI / 4),
          (d.angle = h.spot.outerConeAngle),
          (d.penumbra = 1 - h.spot.innerConeAngle / h.spot.outerConeAngle),
          d.target.position.set(0, 0, -1),
          d.add(d.target));
        break;
      default:
        throw new Error("THREE.GLTFLoader: Unexpected light type: " + h.type);
    }
    return (
      d.position.set(0, 0, 0),
      assignExtrasToUserData(d, h),
      h.intensity !== void 0 && (d.intensity = h.intensity),
      (d.name = i.createUniqueName(h.name || "light_" + e)),
      (a = Promise.resolve(d)),
      i.cache.add(s, a),
      a
    );
  }
  getDependency(e, i) {
    if (e === "light") return this._loadLight(i);
  }
  createNodeAttachment(e) {
    const i = this,
      s = this.parser,
      o = s.json.nodes[e],
      c = ((o.extensions && o.extensions[this.name]) || {}).light;
    return c === void 0
      ? null
      : this._loadLight(c).then(function (h) {
          return s._getNodeRef(i.cache, c, h);
        });
  }
}
class GLTFMaterialsUnlitExtension {
  constructor() {
    this.name = EXTENSIONS.KHR_MATERIALS_UNLIT;
  }
  getMaterialType() {
    return MeshBasicMaterial;
  }
  extendParams(e, i, s) {
    const a = [];
    ((e.color = new Color(1, 1, 1)), (e.opacity = 1));
    const o = i.pbrMetallicRoughness;
    if (o) {
      if (Array.isArray(o.baseColorFactor)) {
        const l = o.baseColorFactor;
        (e.color.setRGB(l[0], l[1], l[2], LinearSRGBColorSpace),
          (e.opacity = l[3]));
      }
      o.baseColorTexture !== void 0 &&
        a.push(s.assignTexture(e, "map", o.baseColorTexture, SRGBColorSpace));
    }
    return Promise.all(a);
  }
}
class GLTFMaterialsEmissiveStrengthExtension {
  constructor(e) {
    ((this.parser = e),
      (this.name = EXTENSIONS.KHR_MATERIALS_EMISSIVE_STRENGTH));
  }
  extendMaterialParams(e, i) {
    const a = this.parser.json.materials[e];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const o = a.extensions[this.name].emissiveStrength;
    return (o !== void 0 && (i.emissiveIntensity = o), Promise.resolve());
  }
}
class GLTFMaterialsClearcoatExtension {
  constructor(e) {
    ((this.parser = e), (this.name = EXTENSIONS.KHR_MATERIALS_CLEARCOAT));
  }
  getMaterialType(e) {
    const s = this.parser.json.materials[e];
    return !s.extensions || !s.extensions[this.name]
      ? null
      : MeshPhysicalMaterial;
  }
  extendMaterialParams(e, i) {
    const s = this.parser,
      a = s.json.materials[e];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const o = [],
      l = a.extensions[this.name];
    if (
      (l.clearcoatFactor !== void 0 && (i.clearcoat = l.clearcoatFactor),
      l.clearcoatTexture !== void 0 &&
        o.push(s.assignTexture(i, "clearcoatMap", l.clearcoatTexture)),
      l.clearcoatRoughnessFactor !== void 0 &&
        (i.clearcoatRoughness = l.clearcoatRoughnessFactor),
      l.clearcoatRoughnessTexture !== void 0 &&
        o.push(
          s.assignTexture(
            i,
            "clearcoatRoughnessMap",
            l.clearcoatRoughnessTexture,
          ),
        ),
      l.clearcoatNormalTexture !== void 0 &&
        (o.push(
          s.assignTexture(i, "clearcoatNormalMap", l.clearcoatNormalTexture),
        ),
        l.clearcoatNormalTexture.scale !== void 0))
    ) {
      const c = l.clearcoatNormalTexture.scale;
      i.clearcoatNormalScale = new Vector2(c, c);
    }
    return Promise.all(o);
  }
}
class GLTFMaterialsDispersionExtension {
  constructor(e) {
    ((this.parser = e), (this.name = EXTENSIONS.KHR_MATERIALS_DISPERSION));
  }
  getMaterialType(e) {
    const s = this.parser.json.materials[e];
    return !s.extensions || !s.extensions[this.name]
      ? null
      : MeshPhysicalMaterial;
  }
  extendMaterialParams(e, i) {
    const a = this.parser.json.materials[e];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const o = a.extensions[this.name];
    return (
      (i.dispersion = o.dispersion !== void 0 ? o.dispersion : 0),
      Promise.resolve()
    );
  }
}
class GLTFMaterialsIridescenceExtension {
  constructor(e) {
    ((this.parser = e), (this.name = EXTENSIONS.KHR_MATERIALS_IRIDESCENCE));
  }
  getMaterialType(e) {
    const s = this.parser.json.materials[e];
    return !s.extensions || !s.extensions[this.name]
      ? null
      : MeshPhysicalMaterial;
  }
  extendMaterialParams(e, i) {
    const s = this.parser,
      a = s.json.materials[e];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const o = [],
      l = a.extensions[this.name];
    return (
      l.iridescenceFactor !== void 0 && (i.iridescence = l.iridescenceFactor),
      l.iridescenceTexture !== void 0 &&
        o.push(s.assignTexture(i, "iridescenceMap", l.iridescenceTexture)),
      l.iridescenceIor !== void 0 && (i.iridescenceIOR = l.iridescenceIor),
      i.iridescenceThicknessRange === void 0 &&
        (i.iridescenceThicknessRange = [100, 400]),
      l.iridescenceThicknessMinimum !== void 0 &&
        (i.iridescenceThicknessRange[0] = l.iridescenceThicknessMinimum),
      l.iridescenceThicknessMaximum !== void 0 &&
        (i.iridescenceThicknessRange[1] = l.iridescenceThicknessMaximum),
      l.iridescenceThicknessTexture !== void 0 &&
        o.push(
          s.assignTexture(
            i,
            "iridescenceThicknessMap",
            l.iridescenceThicknessTexture,
          ),
        ),
      Promise.all(o)
    );
  }
}
class GLTFMaterialsSheenExtension {
  constructor(e) {
    ((this.parser = e), (this.name = EXTENSIONS.KHR_MATERIALS_SHEEN));
  }
  getMaterialType(e) {
    const s = this.parser.json.materials[e];
    return !s.extensions || !s.extensions[this.name]
      ? null
      : MeshPhysicalMaterial;
  }
  extendMaterialParams(e, i) {
    const s = this.parser,
      a = s.json.materials[e];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const o = [];
    ((i.sheenColor = new Color(0, 0, 0)),
      (i.sheenRoughness = 0),
      (i.sheen = 1));
    const l = a.extensions[this.name];
    if (l.sheenColorFactor !== void 0) {
      const c = l.sheenColorFactor;
      i.sheenColor.setRGB(c[0], c[1], c[2], LinearSRGBColorSpace);
    }
    return (
      l.sheenRoughnessFactor !== void 0 &&
        (i.sheenRoughness = l.sheenRoughnessFactor),
      l.sheenColorTexture !== void 0 &&
        o.push(
          s.assignTexture(
            i,
            "sheenColorMap",
            l.sheenColorTexture,
            SRGBColorSpace,
          ),
        ),
      l.sheenRoughnessTexture !== void 0 &&
        o.push(
          s.assignTexture(i, "sheenRoughnessMap", l.sheenRoughnessTexture),
        ),
      Promise.all(o)
    );
  }
}
class GLTFMaterialsTransmissionExtension {
  constructor(e) {
    ((this.parser = e), (this.name = EXTENSIONS.KHR_MATERIALS_TRANSMISSION));
  }
  getMaterialType(e) {
    const s = this.parser.json.materials[e];
    return !s.extensions || !s.extensions[this.name]
      ? null
      : MeshPhysicalMaterial;
  }
  extendMaterialParams(e, i) {
    const s = this.parser,
      a = s.json.materials[e];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const o = [],
      l = a.extensions[this.name];
    return (
      l.transmissionFactor !== void 0 &&
        (i.transmission = l.transmissionFactor),
      l.transmissionTexture !== void 0 &&
        o.push(s.assignTexture(i, "transmissionMap", l.transmissionTexture)),
      Promise.all(o)
    );
  }
}
class GLTFMaterialsVolumeExtension {
  constructor(e) {
    ((this.parser = e), (this.name = EXTENSIONS.KHR_MATERIALS_VOLUME));
  }
  getMaterialType(e) {
    const s = this.parser.json.materials[e];
    return !s.extensions || !s.extensions[this.name]
      ? null
      : MeshPhysicalMaterial;
  }
  extendMaterialParams(e, i) {
    const s = this.parser,
      a = s.json.materials[e];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const o = [],
      l = a.extensions[this.name];
    ((i.thickness = l.thicknessFactor !== void 0 ? l.thicknessFactor : 0),
      l.thicknessTexture !== void 0 &&
        o.push(s.assignTexture(i, "thicknessMap", l.thicknessTexture)),
      (i.attenuationDistance = l.attenuationDistance || 1 / 0));
    const c = l.attenuationColor || [1, 1, 1];
    return (
      (i.attenuationColor = new Color().setRGB(
        c[0],
        c[1],
        c[2],
        LinearSRGBColorSpace,
      )),
      Promise.all(o)
    );
  }
}
class GLTFMaterialsIorExtension {
  constructor(e) {
    ((this.parser = e), (this.name = EXTENSIONS.KHR_MATERIALS_IOR));
  }
  getMaterialType(e) {
    const s = this.parser.json.materials[e];
    return !s.extensions || !s.extensions[this.name]
      ? null
      : MeshPhysicalMaterial;
  }
  extendMaterialParams(e, i) {
    const a = this.parser.json.materials[e];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const o = a.extensions[this.name];
    return ((i.ior = o.ior !== void 0 ? o.ior : 1.5), Promise.resolve());
  }
}
class GLTFMaterialsSpecularExtension {
  constructor(e) {
    ((this.parser = e), (this.name = EXTENSIONS.KHR_MATERIALS_SPECULAR));
  }
  getMaterialType(e) {
    const s = this.parser.json.materials[e];
    return !s.extensions || !s.extensions[this.name]
      ? null
      : MeshPhysicalMaterial;
  }
  extendMaterialParams(e, i) {
    const s = this.parser,
      a = s.json.materials[e];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const o = [],
      l = a.extensions[this.name];
    ((i.specularIntensity = l.specularFactor !== void 0 ? l.specularFactor : 1),
      l.specularTexture !== void 0 &&
        o.push(s.assignTexture(i, "specularIntensityMap", l.specularTexture)));
    const c = l.specularColorFactor || [1, 1, 1];
    return (
      (i.specularColor = new Color().setRGB(
        c[0],
        c[1],
        c[2],
        LinearSRGBColorSpace,
      )),
      l.specularColorTexture !== void 0 &&
        o.push(
          s.assignTexture(
            i,
            "specularColorMap",
            l.specularColorTexture,
            SRGBColorSpace,
          ),
        ),
      Promise.all(o)
    );
  }
}
class GLTFMaterialsBumpExtension {
  constructor(e) {
    ((this.parser = e), (this.name = EXTENSIONS.EXT_MATERIALS_BUMP));
  }
  getMaterialType(e) {
    const s = this.parser.json.materials[e];
    return !s.extensions || !s.extensions[this.name]
      ? null
      : MeshPhysicalMaterial;
  }
  extendMaterialParams(e, i) {
    const s = this.parser,
      a = s.json.materials[e];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const o = [],
      l = a.extensions[this.name];
    return (
      (i.bumpScale = l.bumpFactor !== void 0 ? l.bumpFactor : 1),
      l.bumpTexture !== void 0 &&
        o.push(s.assignTexture(i, "bumpMap", l.bumpTexture)),
      Promise.all(o)
    );
  }
}
class GLTFMaterialsAnisotropyExtension {
  constructor(e) {
    ((this.parser = e), (this.name = EXTENSIONS.KHR_MATERIALS_ANISOTROPY));
  }
  getMaterialType(e) {
    const s = this.parser.json.materials[e];
    return !s.extensions || !s.extensions[this.name]
      ? null
      : MeshPhysicalMaterial;
  }
  extendMaterialParams(e, i) {
    const s = this.parser,
      a = s.json.materials[e];
    if (!a.extensions || !a.extensions[this.name]) return Promise.resolve();
    const o = [],
      l = a.extensions[this.name];
    return (
      l.anisotropyStrength !== void 0 && (i.anisotropy = l.anisotropyStrength),
      l.anisotropyRotation !== void 0 &&
        (i.anisotropyRotation = l.anisotropyRotation),
      l.anisotropyTexture !== void 0 &&
        o.push(s.assignTexture(i, "anisotropyMap", l.anisotropyTexture)),
      Promise.all(o)
    );
  }
}
class GLTFTextureBasisUExtension {
  constructor(e) {
    ((this.parser = e), (this.name = EXTENSIONS.KHR_TEXTURE_BASISU));
  }
  loadTexture(e) {
    const i = this.parser,
      s = i.json,
      a = s.textures[e];
    if (!a.extensions || !a.extensions[this.name]) return null;
    const o = a.extensions[this.name],
      l = i.options.ktx2Loader;
    if (!l) {
      if (s.extensionsRequired && s.extensionsRequired.indexOf(this.name) >= 0)
        throw new Error(
          "THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures",
        );
      return null;
    }
    return i.loadTextureImage(e, o.source, l);
  }
}
class GLTFTextureWebPExtension {
  constructor(e) {
    ((this.parser = e), (this.name = EXTENSIONS.EXT_TEXTURE_WEBP));
  }
  loadTexture(e) {
    const i = this.name,
      s = this.parser,
      a = s.json,
      o = a.textures[e];
    if (!o.extensions || !o.extensions[i]) return null;
    const l = o.extensions[i],
      c = a.images[l.source];
    let h = s.textureLoader;
    if (c.uri) {
      const d = s.options.manager.getHandler(c.uri);
      d !== null && (h = d);
    }
    return s.loadTextureImage(e, l.source, h);
  }
}
class GLTFTextureAVIFExtension {
  constructor(e) {
    ((this.parser = e), (this.name = EXTENSIONS.EXT_TEXTURE_AVIF));
  }
  loadTexture(e) {
    const i = this.name,
      s = this.parser,
      a = s.json,
      o = a.textures[e];
    if (!o.extensions || !o.extensions[i]) return null;
    const l = o.extensions[i],
      c = a.images[l.source];
    let h = s.textureLoader;
    if (c.uri) {
      const d = s.options.manager.getHandler(c.uri);
      d !== null && (h = d);
    }
    return s.loadTextureImage(e, l.source, h);
  }
}
class GLTFMeshoptCompression {
  constructor(e) {
    ((this.name = EXTENSIONS.EXT_MESHOPT_COMPRESSION), (this.parser = e));
  }
  loadBufferView(e) {
    const i = this.parser.json,
      s = i.bufferViews[e];
    if (s.extensions && s.extensions[this.name]) {
      const a = s.extensions[this.name],
        o = this.parser.getDependency("buffer", a.buffer),
        l = this.parser.options.meshoptDecoder;
      if (!l || !l.supported) {
        if (
          i.extensionsRequired &&
          i.extensionsRequired.indexOf(this.name) >= 0
        )
          throw new Error(
            "THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files",
          );
        return null;
      }
      return o.then(function (c) {
        const h = a.byteOffset || 0,
          d = a.byteLength || 0,
          p = a.count,
          f = a.byteStride,
          _ = new Uint8Array(c, h, d);
        return l.decodeGltfBufferAsync
          ? l
              .decodeGltfBufferAsync(p, f, _, a.mode, a.filter)
              .then(function (x) {
                return x.buffer;
              })
          : l.ready.then(function () {
              const x = new ArrayBuffer(p * f);
              return (
                l.decodeGltfBuffer(
                  new Uint8Array(x),
                  p,
                  f,
                  _,
                  a.mode,
                  a.filter,
                ),
                x
              );
            });
      });
    } else return null;
  }
}
class GLTFMeshGpuInstancing {
  constructor(e) {
    ((this.name = EXTENSIONS.EXT_MESH_GPU_INSTANCING), (this.parser = e));
  }
  createNodeMesh(e) {
    const i = this.parser.json,
      s = i.nodes[e];
    if (!s.extensions || !s.extensions[this.name] || s.mesh === void 0)
      return null;
    const a = i.meshes[s.mesh];
    for (const d of a.primitives)
      if (
        d.mode !== WEBGL_CONSTANTS.TRIANGLES &&
        d.mode !== WEBGL_CONSTANTS.TRIANGLE_STRIP &&
        d.mode !== WEBGL_CONSTANTS.TRIANGLE_FAN &&
        d.mode !== void 0
      )
        return null;
    const l = s.extensions[this.name].attributes,
      c = [],
      h = {};
    for (const d in l)
      c.push(
        this.parser
          .getDependency("accessor", l[d])
          .then((p) => ((h[d] = p), h[d])),
      );
    return c.length < 1
      ? null
      : (c.push(this.parser.createNodeMesh(e)),
        Promise.all(c).then((d) => {
          const p = d.pop(),
            f = p.isGroup ? p.children : [p],
            _ = d[0].count,
            x = [];
          for (const b of f) {
            const T = new Matrix4(),
              M = new Vector3(),
              w = new Quaternion(),
              D = new Vector3(1, 1, 1),
              R = new InstancedMesh(b.geometry, b.material, _);
            for (let P = 0; P < _; P++)
              (h.TRANSLATION && M.fromBufferAttribute(h.TRANSLATION, P),
                h.ROTATION && w.fromBufferAttribute(h.ROTATION, P),
                h.SCALE && D.fromBufferAttribute(h.SCALE, P),
                R.setMatrixAt(P, T.compose(M, w, D)));
            for (const P in h)
              if (P === "_COLOR_0") {
                const U = h[P];
                R.instanceColor = new InstancedBufferAttribute(
                  U.array,
                  U.itemSize,
                  U.normalized,
                );
              } else
                P !== "TRANSLATION" &&
                  P !== "ROTATION" &&
                  P !== "SCALE" &&
                  b.geometry.setAttribute(P, h[P]);
            (Object3D.prototype.copy.call(R, b),
              this.parser.assignFinalMaterial(R),
              x.push(R));
          }
          return p.isGroup ? (p.clear(), p.add(...x), p) : x[0];
        }));
  }
}
const BINARY_EXTENSION_HEADER_MAGIC = "glTF",
  BINARY_EXTENSION_HEADER_LENGTH = 12,
  BINARY_EXTENSION_CHUNK_TYPES = { JSON: 1313821514, BIN: 5130562 };
class GLTFBinaryExtension {
  constructor(e) {
    ((this.name = EXTENSIONS.KHR_BINARY_GLTF),
      (this.content = null),
      (this.body = null));
    const i = new DataView(e, 0, BINARY_EXTENSION_HEADER_LENGTH),
      s = new TextDecoder();
    if (
      ((this.header = {
        magic: s.decode(new Uint8Array(e.slice(0, 4))),
        version: i.getUint32(4, !0),
        length: i.getUint32(8, !0),
      }),
      this.header.magic !== BINARY_EXTENSION_HEADER_MAGIC)
    )
      throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
    if (this.header.version < 2)
      throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
    const a = this.header.length - BINARY_EXTENSION_HEADER_LENGTH,
      o = new DataView(e, BINARY_EXTENSION_HEADER_LENGTH);
    let l = 0;
    for (; l < a;) {
      const c = o.getUint32(l, !0);
      l += 4;
      const h = o.getUint32(l, !0);
      if (((l += 4), h === BINARY_EXTENSION_CHUNK_TYPES.JSON)) {
        const d = new Uint8Array(e, BINARY_EXTENSION_HEADER_LENGTH + l, c);
        this.content = s.decode(d);
      } else if (h === BINARY_EXTENSION_CHUNK_TYPES.BIN) {
        const d = BINARY_EXTENSION_HEADER_LENGTH + l;
        this.body = e.slice(d, d + c);
      }
      l += c;
    }
    if (this.content === null)
      throw new Error("THREE.GLTFLoader: JSON content not found.");
  }
}
class GLTFDracoMeshCompressionExtension {
  constructor(e, i) {
    if (!i)
      throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
    ((this.name = EXTENSIONS.KHR_DRACO_MESH_COMPRESSION),
      (this.json = e),
      (this.dracoLoader = i),
      this.dracoLoader.preload());
  }
  decodePrimitive(e, i) {
    const s = this.json,
      a = this.dracoLoader,
      o = e.extensions[this.name].bufferView,
      l = e.extensions[this.name].attributes,
      c = {},
      h = {},
      d = {};
    for (const p in l) {
      const f = ATTRIBUTES[p] || p.toLowerCase();
      c[f] = l[p];
    }
    for (const p in e.attributes) {
      const f = ATTRIBUTES[p] || p.toLowerCase();
      if (l[p] !== void 0) {
        const _ = s.accessors[e.attributes[p]],
          x = WEBGL_COMPONENT_TYPES[_.componentType];
        ((d[f] = x.name), (h[f] = _.normalized === !0));
      }
    }
    return i.getDependency("bufferView", o).then(function (p) {
      return new Promise(function (f, _) {
        a.decodeDracoFile(
          p,
          function (x) {
            for (const b in x.attributes) {
              const T = x.attributes[b],
                M = h[b];
              M !== void 0 && (T.normalized = M);
            }
            f(x);
          },
          c,
          d,
          LinearSRGBColorSpace,
          _,
        );
      });
    });
  }
}
class GLTFTextureTransformExtension {
  constructor() {
    this.name = EXTENSIONS.KHR_TEXTURE_TRANSFORM;
  }
  extendTexture(e, i) {
    return (
      ((i.texCoord === void 0 || i.texCoord === e.channel) &&
        i.offset === void 0 &&
        i.rotation === void 0 &&
        i.scale === void 0) ||
        ((e = e.clone()),
        i.texCoord !== void 0 && (e.channel = i.texCoord),
        i.offset !== void 0 && e.offset.fromArray(i.offset),
        i.rotation !== void 0 && (e.rotation = i.rotation),
        i.scale !== void 0 && e.repeat.fromArray(i.scale),
        (e.needsUpdate = !0)),
      e
    );
  }
}
class GLTFMeshQuantizationExtension {
  constructor() {
    this.name = EXTENSIONS.KHR_MESH_QUANTIZATION;
  }
}
class GLTFCubicSplineInterpolant extends Interpolant {
  constructor(e, i, s, a) {
    super(e, i, s, a);
  }
  copySampleValue_(e) {
    const i = this.resultBuffer,
      s = this.sampleValues,
      a = this.valueSize,
      o = e * a * 3 + a;
    for (let l = 0; l !== a; l++) i[l] = s[o + l];
    return i;
  }
  interpolate_(e, i, s, a) {
    const o = this.resultBuffer,
      l = this.sampleValues,
      c = this.valueSize,
      h = c * 2,
      d = c * 3,
      p = a - i,
      f = (s - i) / p,
      _ = f * f,
      x = _ * f,
      b = e * d,
      T = b - d,
      M = -2 * x + 3 * _,
      w = x - _,
      D = 1 - M,
      R = w - _ + f;
    for (let P = 0; P !== c; P++) {
      const U = l[T + P + c],
        O = l[T + P + h] * p,
        N = l[b + P + c],
        H = l[b + P] * p;
      o[P] = D * U + R * O + M * N + w * H;
    }
    return o;
  }
}
const _quaternion = new Quaternion();
class GLTFCubicSplineQuaternionInterpolant extends GLTFCubicSplineInterpolant {
  interpolate_(e, i, s, a) {
    const o = super.interpolate_(e, i, s, a);
    return (_quaternion.fromArray(o).normalize().toArray(o), o);
  }
}
const WEBGL_CONSTANTS = {
    POINTS: 0,
    LINES: 1,
    LINE_LOOP: 2,
    LINE_STRIP: 3,
    TRIANGLES: 4,
    TRIANGLE_STRIP: 5,
    TRIANGLE_FAN: 6,
  },
  WEBGL_COMPONENT_TYPES = {
    5120: Int8Array,
    5121: Uint8Array,
    5122: Int16Array,
    5123: Uint16Array,
    5125: Uint32Array,
    5126: Float32Array,
  },
  WEBGL_FILTERS = {
    9728: NearestFilter,
    9729: LinearFilter,
    9984: NearestMipmapNearestFilter,
    9985: LinearMipmapNearestFilter,
    9986: NearestMipmapLinearFilter,
    9987: LinearMipmapLinearFilter,
  },
  WEBGL_WRAPPINGS = {
    33071: ClampToEdgeWrapping,
    33648: MirroredRepeatWrapping,
    10497: RepeatWrapping,
  },
  WEBGL_TYPE_SIZES = {
    SCALAR: 1,
    VEC2: 2,
    VEC3: 3,
    VEC4: 4,
    MAT2: 4,
    MAT3: 9,
    MAT4: 16,
  },
  ATTRIBUTES = {
    POSITION: "position",
    NORMAL: "normal",
    TANGENT: "tangent",
    TEXCOORD_0: "uv",
    TEXCOORD_1: "uv1",
    TEXCOORD_2: "uv2",
    TEXCOORD_3: "uv3",
    COLOR_0: "color",
    WEIGHTS_0: "skinWeight",
    JOINTS_0: "skinIndex",
  },
  PATH_PROPERTIES = {
    scale: "scale",
    translation: "position",
    rotation: "quaternion",
    weights: "morphTargetInfluences",
  },
  INTERPOLATION = {
    CUBICSPLINE: void 0,
    LINEAR: InterpolateLinear,
    STEP: InterpolateDiscrete,
  },
  ALPHA_MODES = { OPAQUE: "OPAQUE", MASK: "MASK", BLEND: "BLEND" };
function createDefaultMaterial(r) {
  return (
    r.DefaultMaterial === void 0 &&
      (r.DefaultMaterial = new MeshStandardMaterial({
        color: 16777215,
        emissive: 0,
        metalness: 1,
        roughness: 1,
        transparent: !1,
        depthTest: !0,
        side: FrontSide,
      })),
    r.DefaultMaterial
  );
}
function addUnknownExtensionsToUserData(r, e, i) {
  for (const s in i.extensions)
    r[s] === void 0 &&
      ((e.userData.gltfExtensions = e.userData.gltfExtensions || {}),
      (e.userData.gltfExtensions[s] = i.extensions[s]));
}
function assignExtrasToUserData(r, e) {
  e.extras !== void 0 &&
    (typeof e.extras == "object"
      ? Object.assign(r.userData, e.extras)
      : console.warn(
          "THREE.GLTFLoader: Ignoring primitive type .extras, " + e.extras,
        ));
}
function addMorphTargets(r, e, i) {
  let s = !1,
    a = !1,
    o = !1;
  for (let d = 0, p = e.length; d < p; d++) {
    const f = e[d];
    if (
      (f.POSITION !== void 0 && (s = !0),
      f.NORMAL !== void 0 && (a = !0),
      f.COLOR_0 !== void 0 && (o = !0),
      s && a && o)
    )
      break;
  }
  if (!s && !a && !o) return Promise.resolve(r);
  const l = [],
    c = [],
    h = [];
  for (let d = 0, p = e.length; d < p; d++) {
    const f = e[d];
    if (s) {
      const _ =
        f.POSITION !== void 0
          ? i.getDependency("accessor", f.POSITION)
          : r.attributes.position;
      l.push(_);
    }
    if (a) {
      const _ =
        f.NORMAL !== void 0
          ? i.getDependency("accessor", f.NORMAL)
          : r.attributes.normal;
      c.push(_);
    }
    if (o) {
      const _ =
        f.COLOR_0 !== void 0
          ? i.getDependency("accessor", f.COLOR_0)
          : r.attributes.color;
      h.push(_);
    }
  }
  return Promise.all([Promise.all(l), Promise.all(c), Promise.all(h)]).then(
    function (d) {
      const p = d[0],
        f = d[1],
        _ = d[2];
      return (
        s && (r.morphAttributes.position = p),
        a && (r.morphAttributes.normal = f),
        o && (r.morphAttributes.color = _),
        (r.morphTargetsRelative = !0),
        r
      );
    },
  );
}
function updateMorphTargets(r, e) {
  if ((r.updateMorphTargets(), e.weights !== void 0))
    for (let i = 0, s = e.weights.length; i < s; i++)
      r.morphTargetInfluences[i] = e.weights[i];
  if (e.extras && Array.isArray(e.extras.targetNames)) {
    const i = e.extras.targetNames;
    if (r.morphTargetInfluences.length === i.length) {
      r.morphTargetDictionary = {};
      for (let s = 0, a = i.length; s < a; s++)
        r.morphTargetDictionary[i[s]] = s;
    } else
      console.warn(
        "THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.",
      );
  }
}
function createPrimitiveKey(r) {
  let e;
  const i = r.extensions && r.extensions[EXTENSIONS.KHR_DRACO_MESH_COMPRESSION];
  if (
    (i
      ? (e =
          "draco:" +
          i.bufferView +
          ":" +
          i.indices +
          ":" +
          createAttributesKey(i.attributes))
      : (e =
          r.indices + ":" + createAttributesKey(r.attributes) + ":" + r.mode),
    r.targets !== void 0)
  )
    for (let s = 0, a = r.targets.length; s < a; s++)
      e += ":" + createAttributesKey(r.targets[s]);
  return e;
}
function createAttributesKey(r) {
  let e = "";
  const i = Object.keys(r).sort();
  for (let s = 0, a = i.length; s < a; s++) e += i[s] + ":" + r[i[s]] + ";";
  return e;
}
function getNormalizedComponentScale(r) {
  switch (r) {
    case Int8Array:
      return 1 / 127;
    case Uint8Array:
      return 1 / 255;
    case Int16Array:
      return 1 / 32767;
    case Uint16Array:
      return 1 / 65535;
    default:
      throw new Error(
        "THREE.GLTFLoader: Unsupported normalized accessor component type.",
      );
  }
}
function getImageURIMimeType(r) {
  return r.search(/\.jpe?g($|\?)/i) > 0 || r.search(/^data\:image\/jpeg/) === 0
    ? "image/jpeg"
    : r.search(/\.webp($|\?)/i) > 0 || r.search(/^data\:image\/webp/) === 0
      ? "image/webp"
      : r.search(/\.ktx2($|\?)/i) > 0 || r.search(/^data\:image\/ktx2/) === 0
        ? "image/ktx2"
        : "image/png";
}
const _identityMatrix = new Matrix4();
class GLTFParser {
  constructor(e = {}, i = {}) {
    ((this.json = e),
      (this.extensions = {}),
      (this.plugins = {}),
      (this.options = i),
      (this.cache = new GLTFRegistry()),
      (this.associations = new Map()),
      (this.primitiveCache = {}),
      (this.nodeCache = {}),
      (this.meshCache = { refs: {}, uses: {} }),
      (this.cameraCache = { refs: {}, uses: {} }),
      (this.lightCache = { refs: {}, uses: {} }),
      (this.sourceCache = {}),
      (this.textureCache = {}),
      (this.nodeNamesUsed = {}));
    let s = !1,
      a = -1,
      o = !1,
      l = -1;
    if (typeof navigator < "u") {
      const c = navigator.userAgent;
      s = /^((?!chrome|android).)*safari/i.test(c) === !0;
      const h = c.match(/Version\/(\d+)/);
      ((a = s && h ? parseInt(h[1], 10) : -1),
        (o = c.indexOf("Firefox") > -1),
        (l = o ? c.match(/Firefox\/([0-9]+)\./)[1] : -1));
    }
    (typeof createImageBitmap > "u" || (s && a < 17) || (o && l < 98)
      ? (this.textureLoader = new TextureLoader(this.options.manager))
      : (this.textureLoader = new ImageBitmapLoader(this.options.manager)),
      this.textureLoader.setCrossOrigin(this.options.crossOrigin),
      this.textureLoader.setRequestHeader(this.options.requestHeader),
      (this.fileLoader = new FileLoader(this.options.manager)),
      this.fileLoader.setResponseType("arraybuffer"),
      this.options.crossOrigin === "use-credentials" &&
        this.fileLoader.setWithCredentials(!0));
  }
  setExtensions(e) {
    this.extensions = e;
  }
  setPlugins(e) {
    this.plugins = e;
  }
  parse(e, i) {
    const s = this,
      a = this.json,
      o = this.extensions;
    (this.cache.removeAll(),
      (this.nodeCache = {}),
      this._invokeAll(function (l) {
        return l._markDefs && l._markDefs();
      }),
      Promise.all(
        this._invokeAll(function (l) {
          return l.beforeRoot && l.beforeRoot();
        }),
      )
        .then(function () {
          return Promise.all([
            s.getDependencies("scene"),
            s.getDependencies("animation"),
            s.getDependencies("camera"),
          ]);
        })
        .then(function (l) {
          const c = {
            scene: l[0][a.scene || 0],
            scenes: l[0],
            animations: l[1],
            cameras: l[2],
            asset: a.asset,
            parser: s,
            userData: {},
          };
          return (
            addUnknownExtensionsToUserData(o, c, a),
            assignExtrasToUserData(c, a),
            Promise.all(
              s._invokeAll(function (h) {
                return h.afterRoot && h.afterRoot(c);
              }),
            ).then(function () {
              for (const h of c.scenes) h.updateMatrixWorld();
              e(c);
            })
          );
        })
        .catch(i));
  }
  _markDefs() {
    const e = this.json.nodes || [],
      i = this.json.skins || [],
      s = this.json.meshes || [];
    for (let a = 0, o = i.length; a < o; a++) {
      const l = i[a].joints;
      for (let c = 0, h = l.length; c < h; c++) e[l[c]].isBone = !0;
    }
    for (let a = 0, o = e.length; a < o; a++) {
      const l = e[a];
      (l.mesh !== void 0 &&
        (this._addNodeRef(this.meshCache, l.mesh),
        l.skin !== void 0 && (s[l.mesh].isSkinnedMesh = !0)),
        l.camera !== void 0 && this._addNodeRef(this.cameraCache, l.camera));
    }
  }
  _addNodeRef(e, i) {
    i !== void 0 &&
      (e.refs[i] === void 0 && (e.refs[i] = e.uses[i] = 0), e.refs[i]++);
  }
  _getNodeRef(e, i, s) {
    if (e.refs[i] <= 1) return s;
    const a = s.clone(),
      o = (l, c) => {
        const h = this.associations.get(l);
        h != null && this.associations.set(c, h);
        for (const [d, p] of l.children.entries()) o(p, c.children[d]);
      };
    return (o(s, a), (a.name += "_instance_" + e.uses[i]++), a);
  }
  _invokeOne(e) {
    const i = Object.values(this.plugins);
    i.push(this);
    for (let s = 0; s < i.length; s++) {
      const a = e(i[s]);
      if (a) return a;
    }
    return null;
  }
  _invokeAll(e) {
    const i = Object.values(this.plugins);
    i.unshift(this);
    const s = [];
    for (let a = 0; a < i.length; a++) {
      const o = e(i[a]);
      o && s.push(o);
    }
    return s;
  }
  getDependency(e, i) {
    const s = e + ":" + i;
    let a = this.cache.get(s);
    if (!a) {
      switch (e) {
        case "scene":
          a = this.loadScene(i);
          break;
        case "node":
          a = this._invokeOne(function (o) {
            return o.loadNode && o.loadNode(i);
          });
          break;
        case "mesh":
          a = this._invokeOne(function (o) {
            return o.loadMesh && o.loadMesh(i);
          });
          break;
        case "accessor":
          a = this.loadAccessor(i);
          break;
        case "bufferView":
          a = this._invokeOne(function (o) {
            return o.loadBufferView && o.loadBufferView(i);
          });
          break;
        case "buffer":
          a = this.loadBuffer(i);
          break;
        case "material":
          a = this._invokeOne(function (o) {
            return o.loadMaterial && o.loadMaterial(i);
          });
          break;
        case "texture":
          a = this._invokeOne(function (o) {
            return o.loadTexture && o.loadTexture(i);
          });
          break;
        case "skin":
          a = this.loadSkin(i);
          break;
        case "animation":
          a = this._invokeOne(function (o) {
            return o.loadAnimation && o.loadAnimation(i);
          });
          break;
        case "camera":
          a = this.loadCamera(i);
          break;
        default:
          if (
            ((a = this._invokeOne(function (o) {
              return o != this && o.getDependency && o.getDependency(e, i);
            })),
            !a)
          )
            throw new Error("Unknown type: " + e);
          break;
      }
      this.cache.add(s, a);
    }
    return a;
  }
  getDependencies(e) {
    let i = this.cache.get(e);
    if (!i) {
      const s = this,
        a = this.json[e + (e === "mesh" ? "es" : "s")] || [];
      ((i = Promise.all(
        a.map(function (o, l) {
          return s.getDependency(e, l);
        }),
      )),
        this.cache.add(e, i));
    }
    return i;
  }
  loadBuffer(e) {
    const i = this.json.buffers[e],
      s = this.fileLoader;
    if (i.type && i.type !== "arraybuffer")
      throw new Error(
        "THREE.GLTFLoader: " + i.type + " buffer type is not supported.",
      );
    if (i.uri === void 0 && e === 0)
      return Promise.resolve(this.extensions[EXTENSIONS.KHR_BINARY_GLTF].body);
    const a = this.options;
    return new Promise(function (o, l) {
      s.load(LoaderUtils.resolveURL(i.uri, a.path), o, void 0, function () {
        l(
          new Error('THREE.GLTFLoader: Failed to load buffer "' + i.uri + '".'),
        );
      });
    });
  }
  loadBufferView(e) {
    const i = this.json.bufferViews[e];
    return this.getDependency("buffer", i.buffer).then(function (s) {
      const a = i.byteLength || 0,
        o = i.byteOffset || 0;
      return s.slice(o, o + a);
    });
  }
  loadAccessor(e) {
    const i = this,
      s = this.json,
      a = this.json.accessors[e];
    if (a.bufferView === void 0 && a.sparse === void 0) {
      const l = WEBGL_TYPE_SIZES[a.type],
        c = WEBGL_COMPONENT_TYPES[a.componentType],
        h = a.normalized === !0,
        d = new c(a.count * l);
      return Promise.resolve(new BufferAttribute(d, l, h));
    }
    const o = [];
    return (
      a.bufferView !== void 0
        ? o.push(this.getDependency("bufferView", a.bufferView))
        : o.push(null),
      a.sparse !== void 0 &&
        (o.push(this.getDependency("bufferView", a.sparse.indices.bufferView)),
        o.push(this.getDependency("bufferView", a.sparse.values.bufferView))),
      Promise.all(o).then(function (l) {
        const c = l[0],
          h = WEBGL_TYPE_SIZES[a.type],
          d = WEBGL_COMPONENT_TYPES[a.componentType],
          p = d.BYTES_PER_ELEMENT,
          f = p * h,
          _ = a.byteOffset || 0,
          x =
            a.bufferView !== void 0
              ? s.bufferViews[a.bufferView].byteStride
              : void 0,
          b = a.normalized === !0;
        let T, M;
        if (x && x !== f) {
          const w = Math.floor(_ / x),
            D =
              "InterleavedBuffer:" +
              a.bufferView +
              ":" +
              a.componentType +
              ":" +
              w +
              ":" +
              a.count;
          let R = i.cache.get(D);
          (R ||
            ((T = new d(c, w * x, (a.count * x) / p)),
            (R = new InterleavedBuffer(T, x / p)),
            i.cache.add(D, R)),
            (M = new InterleavedBufferAttribute(R, h, (_ % x) / p, b)));
        } else
          (c === null
            ? (T = new d(a.count * h))
            : (T = new d(c, _, a.count * h)),
            (M = new BufferAttribute(T, h, b)));
        if (a.sparse !== void 0) {
          const w = WEBGL_TYPE_SIZES.SCALAR,
            D = WEBGL_COMPONENT_TYPES[a.sparse.indices.componentType],
            R = a.sparse.indices.byteOffset || 0,
            P = a.sparse.values.byteOffset || 0,
            U = new D(l[1], R, a.sparse.count * w),
            O = new d(l[2], P, a.sparse.count * h);
          (c !== null &&
            (M = new BufferAttribute(
              M.array.slice(),
              M.itemSize,
              M.normalized,
            )),
            (M.normalized = !1));
          for (let N = 0, H = U.length; N < H; N++) {
            const F = U[N];
            if (
              (M.setX(F, O[N * h]),
              h >= 2 && M.setY(F, O[N * h + 1]),
              h >= 3 && M.setZ(F, O[N * h + 2]),
              h >= 4 && M.setW(F, O[N * h + 3]),
              h >= 5)
            )
              throw new Error(
                "THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.",
              );
          }
          M.normalized = b;
        }
        return M;
      })
    );
  }
  loadTexture(e) {
    const i = this.json,
      s = this.options,
      o = i.textures[e].source,
      l = i.images[o];
    let c = this.textureLoader;
    if (l.uri) {
      const h = s.manager.getHandler(l.uri);
      h !== null && (c = h);
    }
    return this.loadTextureImage(e, o, c);
  }
  loadTextureImage(e, i, s) {
    const a = this,
      o = this.json,
      l = o.textures[e],
      c = o.images[i],
      h = (c.uri || c.bufferView) + ":" + l.sampler;
    if (this.textureCache[h]) return this.textureCache[h];
    const d = this.loadImageSource(i, s)
      .then(function (p) {
        ((p.flipY = !1),
          (p.name = l.name || c.name || ""),
          p.name === "" &&
            typeof c.uri == "string" &&
            c.uri.startsWith("data:image/") === !1 &&
            (p.name = c.uri));
        const _ = (o.samplers || {})[l.sampler] || {};
        return (
          (p.magFilter = WEBGL_FILTERS[_.magFilter] || LinearFilter),
          (p.minFilter =
            WEBGL_FILTERS[_.minFilter] || LinearMipmapLinearFilter),
          (p.wrapS = WEBGL_WRAPPINGS[_.wrapS] || RepeatWrapping),
          (p.wrapT = WEBGL_WRAPPINGS[_.wrapT] || RepeatWrapping),
          (p.generateMipmaps =
            !p.isCompressedTexture &&
            p.minFilter !== NearestFilter &&
            p.minFilter !== LinearFilter),
          a.associations.set(p, { textures: e }),
          p
        );
      })
      .catch(function () {
        return null;
      });
    return ((this.textureCache[h] = d), d);
  }
  loadImageSource(e, i) {
    const s = this,
      a = this.json,
      o = this.options;
    if (this.sourceCache[e] !== void 0)
      return this.sourceCache[e].then((f) => f.clone());
    const l = a.images[e],
      c = self.URL || self.webkitURL;
    let h = l.uri || "",
      d = !1;
    if (l.bufferView !== void 0)
      h = s.getDependency("bufferView", l.bufferView).then(function (f) {
        d = !0;
        const _ = new Blob([f], { type: l.mimeType });
        return ((h = c.createObjectURL(_)), h);
      });
    else if (l.uri === void 0)
      throw new Error(
        "THREE.GLTFLoader: Image " + e + " is missing URI and bufferView",
      );
    const p = Promise.resolve(h)
      .then(function (f) {
        return new Promise(function (_, x) {
          let b = _;
          (i.isImageBitmapLoader === !0 &&
            (b = function (T) {
              const M = new Texture(T);
              ((M.needsUpdate = !0), _(M));
            }),
            i.load(LoaderUtils.resolveURL(f, o.path), b, void 0, x));
        });
      })
      .then(function (f) {
        return (
          d === !0 && c.revokeObjectURL(h),
          assignExtrasToUserData(f, l),
          (f.userData.mimeType = l.mimeType || getImageURIMimeType(l.uri)),
          f
        );
      })
      .catch(function (f) {
        throw (console.error("THREE.GLTFLoader: Couldn't load texture", h), f);
      });
    return ((this.sourceCache[e] = p), p);
  }
  assignTexture(e, i, s, a) {
    const o = this;
    return this.getDependency("texture", s.index).then(function (l) {
      if (!l) return null;
      if (
        (s.texCoord !== void 0 &&
          s.texCoord > 0 &&
          ((l = l.clone()), (l.channel = s.texCoord)),
        o.extensions[EXTENSIONS.KHR_TEXTURE_TRANSFORM])
      ) {
        const c =
          s.extensions !== void 0
            ? s.extensions[EXTENSIONS.KHR_TEXTURE_TRANSFORM]
            : void 0;
        if (c) {
          const h = o.associations.get(l);
          ((l = o.extensions[EXTENSIONS.KHR_TEXTURE_TRANSFORM].extendTexture(
            l,
            c,
          )),
            o.associations.set(l, h));
        }
      }
      return (a !== void 0 && (l.colorSpace = a), (e[i] = l), l);
    });
  }
  assignFinalMaterial(e) {
    const i = e.geometry;
    let s = e.material;
    const a = i.attributes.tangent === void 0,
      o = i.attributes.color !== void 0,
      l = i.attributes.normal === void 0;
    if (e.isPoints) {
      const c = "PointsMaterial:" + s.uuid;
      let h = this.cache.get(c);
      (h ||
        ((h = new PointsMaterial()),
        Material.prototype.copy.call(h, s),
        h.color.copy(s.color),
        (h.map = s.map),
        (h.sizeAttenuation = !1),
        this.cache.add(c, h)),
        (s = h));
    } else if (e.isLine) {
      const c = "LineBasicMaterial:" + s.uuid;
      let h = this.cache.get(c);
      (h ||
        ((h = new LineBasicMaterial()),
        Material.prototype.copy.call(h, s),
        h.color.copy(s.color),
        (h.map = s.map),
        this.cache.add(c, h)),
        (s = h));
    }
    if (a || o || l) {
      let c = "ClonedMaterial:" + s.uuid + ":";
      (a && (c += "derivative-tangents:"),
        o && (c += "vertex-colors:"),
        l && (c += "flat-shading:"));
      let h = this.cache.get(c);
      (h ||
        ((h = s.clone()),
        o && (h.vertexColors = !0),
        l && (h.flatShading = !0),
        a &&
          (h.normalScale && (h.normalScale.y *= -1),
          h.clearcoatNormalScale && (h.clearcoatNormalScale.y *= -1)),
        this.cache.add(c, h),
        this.associations.set(h, this.associations.get(s))),
        (s = h));
    }
    e.material = s;
  }
  getMaterialType() {
    return MeshStandardMaterial;
  }
  loadMaterial(e) {
    const i = this,
      s = this.json,
      a = this.extensions,
      o = s.materials[e];
    let l;
    const c = {},
      h = o.extensions || {},
      d = [];
    if (h[EXTENSIONS.KHR_MATERIALS_UNLIT]) {
      const f = a[EXTENSIONS.KHR_MATERIALS_UNLIT];
      ((l = f.getMaterialType()), d.push(f.extendParams(c, o, i)));
    } else {
      const f = o.pbrMetallicRoughness || {};
      if (
        ((c.color = new Color(1, 1, 1)),
        (c.opacity = 1),
        Array.isArray(f.baseColorFactor))
      ) {
        const _ = f.baseColorFactor;
        (c.color.setRGB(_[0], _[1], _[2], LinearSRGBColorSpace),
          (c.opacity = _[3]));
      }
      (f.baseColorTexture !== void 0 &&
        d.push(i.assignTexture(c, "map", f.baseColorTexture, SRGBColorSpace)),
        (c.metalness = f.metallicFactor !== void 0 ? f.metallicFactor : 1),
        (c.roughness = f.roughnessFactor !== void 0 ? f.roughnessFactor : 1),
        f.metallicRoughnessTexture !== void 0 &&
          (d.push(
            i.assignTexture(c, "metalnessMap", f.metallicRoughnessTexture),
          ),
          d.push(
            i.assignTexture(c, "roughnessMap", f.metallicRoughnessTexture),
          )),
        (l = this._invokeOne(function (_) {
          return _.getMaterialType && _.getMaterialType(e);
        })),
        d.push(
          Promise.all(
            this._invokeAll(function (_) {
              return _.extendMaterialParams && _.extendMaterialParams(e, c);
            }),
          ),
        ));
    }
    o.doubleSided === !0 && (c.side = DoubleSide);
    const p = o.alphaMode || ALPHA_MODES.OPAQUE;
    if (
      (p === ALPHA_MODES.BLEND
        ? ((c.transparent = !0), (c.depthWrite = !1))
        : ((c.transparent = !1),
          p === ALPHA_MODES.MASK &&
            (c.alphaTest = o.alphaCutoff !== void 0 ? o.alphaCutoff : 0.5)),
      o.normalTexture !== void 0 &&
        l !== MeshBasicMaterial &&
        (d.push(i.assignTexture(c, "normalMap", o.normalTexture)),
        (c.normalScale = new Vector2(1, 1)),
        o.normalTexture.scale !== void 0))
    ) {
      const f = o.normalTexture.scale;
      c.normalScale.set(f, f);
    }
    if (
      (o.occlusionTexture !== void 0 &&
        l !== MeshBasicMaterial &&
        (d.push(i.assignTexture(c, "aoMap", o.occlusionTexture)),
        o.occlusionTexture.strength !== void 0 &&
          (c.aoMapIntensity = o.occlusionTexture.strength)),
      o.emissiveFactor !== void 0 && l !== MeshBasicMaterial)
    ) {
      const f = o.emissiveFactor;
      c.emissive = new Color().setRGB(f[0], f[1], f[2], LinearSRGBColorSpace);
    }
    return (
      o.emissiveTexture !== void 0 &&
        l !== MeshBasicMaterial &&
        d.push(
          i.assignTexture(c, "emissiveMap", o.emissiveTexture, SRGBColorSpace),
        ),
      Promise.all(d).then(function () {
        const f = new l(c);
        return (
          o.name && (f.name = o.name),
          assignExtrasToUserData(f, o),
          i.associations.set(f, { materials: e }),
          o.extensions && addUnknownExtensionsToUserData(a, f, o),
          f
        );
      })
    );
  }
  createUniqueName(e) {
    const i = PropertyBinding.sanitizeNodeName(e || "");
    return i in this.nodeNamesUsed
      ? i + "_" + ++this.nodeNamesUsed[i]
      : ((this.nodeNamesUsed[i] = 0), i);
  }
  loadGeometries(e) {
    const i = this,
      s = this.extensions,
      a = this.primitiveCache;
    function o(c) {
      return s[EXTENSIONS.KHR_DRACO_MESH_COMPRESSION]
        .decodePrimitive(c, i)
        .then(function (h) {
          return addPrimitiveAttributes(h, c, i);
        });
    }
    const l = [];
    for (let c = 0, h = e.length; c < h; c++) {
      const d = e[c],
        p = createPrimitiveKey(d),
        f = a[p];
      if (f) l.push(f.promise);
      else {
        let _;
        (d.extensions && d.extensions[EXTENSIONS.KHR_DRACO_MESH_COMPRESSION]
          ? (_ = o(d))
          : (_ = addPrimitiveAttributes(new BufferGeometry(), d, i)),
          (a[p] = { primitive: d, promise: _ }),
          l.push(_));
      }
    }
    return Promise.all(l);
  }
  loadMesh(e) {
    const i = this,
      s = this.json,
      a = this.extensions,
      o = s.meshes[e],
      l = o.primitives,
      c = [];
    for (let h = 0, d = l.length; h < d; h++) {
      const p =
        l[h].material === void 0
          ? createDefaultMaterial(this.cache)
          : this.getDependency("material", l[h].material);
      c.push(p);
    }
    return (
      c.push(i.loadGeometries(l)),
      Promise.all(c).then(function (h) {
        const d = h.slice(0, h.length - 1),
          p = h[h.length - 1],
          f = [];
        for (let x = 0, b = p.length; x < b; x++) {
          const T = p[x],
            M = l[x];
          let w;
          const D = d[x];
          if (
            M.mode === WEBGL_CONSTANTS.TRIANGLES ||
            M.mode === WEBGL_CONSTANTS.TRIANGLE_STRIP ||
            M.mode === WEBGL_CONSTANTS.TRIANGLE_FAN ||
            M.mode === void 0
          )
            ((w =
              o.isSkinnedMesh === !0 ? new SkinnedMesh(T, D) : new Mesh(T, D)),
              w.isSkinnedMesh === !0 && w.normalizeSkinWeights(),
              M.mode === WEBGL_CONSTANTS.TRIANGLE_STRIP
                ? (w.geometry = toTrianglesDrawMode(
                    w.geometry,
                    TriangleStripDrawMode,
                  ))
                : M.mode === WEBGL_CONSTANTS.TRIANGLE_FAN &&
                  (w.geometry = toTrianglesDrawMode(
                    w.geometry,
                    TriangleFanDrawMode,
                  )));
          else if (M.mode === WEBGL_CONSTANTS.LINES) w = new LineSegments(T, D);
          else if (M.mode === WEBGL_CONSTANTS.LINE_STRIP) w = new Line(T, D);
          else if (M.mode === WEBGL_CONSTANTS.LINE_LOOP) w = new LineLoop(T, D);
          else if (M.mode === WEBGL_CONSTANTS.POINTS) w = new Points(T, D);
          else
            throw new Error(
              "THREE.GLTFLoader: Primitive mode unsupported: " + M.mode,
            );
          (Object.keys(w.geometry.morphAttributes).length > 0 &&
            updateMorphTargets(w, o),
            (w.name = i.createUniqueName(o.name || "mesh_" + e)),
            assignExtrasToUserData(w, o),
            M.extensions && addUnknownExtensionsToUserData(a, w, M),
            i.assignFinalMaterial(w),
            f.push(w));
        }
        for (let x = 0, b = f.length; x < b; x++)
          i.associations.set(f[x], { meshes: e, primitives: x });
        if (f.length === 1)
          return (
            o.extensions && addUnknownExtensionsToUserData(a, f[0], o),
            f[0]
          );
        const _ = new Group();
        (o.extensions && addUnknownExtensionsToUserData(a, _, o),
          i.associations.set(_, { meshes: e }));
        for (let x = 0, b = f.length; x < b; x++) _.add(f[x]);
        return _;
      })
    );
  }
  loadCamera(e) {
    let i;
    const s = this.json.cameras[e],
      a = s[s.type];
    if (!a) {
      console.warn("THREE.GLTFLoader: Missing camera parameters.");
      return;
    }
    return (
      s.type === "perspective"
        ? (i = new PerspectiveCamera(
            MathUtils.radToDeg(a.yfov),
            a.aspectRatio || 1,
            a.znear || 1,
            a.zfar || 2e6,
          ))
        : s.type === "orthographic" &&
          (i = new OrthographicCamera(
            -a.xmag,
            a.xmag,
            a.ymag,
            -a.ymag,
            a.znear,
            a.zfar,
          )),
      s.name && (i.name = this.createUniqueName(s.name)),
      assignExtrasToUserData(i, s),
      Promise.resolve(i)
    );
  }
  loadSkin(e) {
    const i = this.json.skins[e],
      s = [];
    for (let a = 0, o = i.joints.length; a < o; a++)
      s.push(this._loadNodeShallow(i.joints[a]));
    return (
      i.inverseBindMatrices !== void 0
        ? s.push(this.getDependency("accessor", i.inverseBindMatrices))
        : s.push(null),
      Promise.all(s).then(function (a) {
        const o = a.pop(),
          l = a,
          c = [],
          h = [];
        for (let d = 0, p = l.length; d < p; d++) {
          const f = l[d];
          if (f) {
            c.push(f);
            const _ = new Matrix4();
            (o !== null && _.fromArray(o.array, d * 16), h.push(_));
          } else
            console.warn(
              'THREE.GLTFLoader: Joint "%s" could not be found.',
              i.joints[d],
            );
        }
        return new Skeleton(c, h);
      })
    );
  }
  loadAnimation(e) {
    const i = this.json,
      s = this,
      a = i.animations[e],
      o = a.name ? a.name : "animation_" + e,
      l = [],
      c = [],
      h = [],
      d = [],
      p = [];
    for (let f = 0, _ = a.channels.length; f < _; f++) {
      const x = a.channels[f],
        b = a.samplers[x.sampler],
        T = x.target,
        M = T.node,
        w = a.parameters !== void 0 ? a.parameters[b.input] : b.input,
        D = a.parameters !== void 0 ? a.parameters[b.output] : b.output;
      T.node !== void 0 &&
        (l.push(this.getDependency("node", M)),
        c.push(this.getDependency("accessor", w)),
        h.push(this.getDependency("accessor", D)),
        d.push(b),
        p.push(T));
    }
    return Promise.all([
      Promise.all(l),
      Promise.all(c),
      Promise.all(h),
      Promise.all(d),
      Promise.all(p),
    ]).then(function (f) {
      const _ = f[0],
        x = f[1],
        b = f[2],
        T = f[3],
        M = f[4],
        w = [];
      for (let R = 0, P = _.length; R < P; R++) {
        const U = _[R],
          O = x[R],
          N = b[R],
          H = T[R],
          F = M[R];
        if (U === void 0) continue;
        U.updateMatrix && U.updateMatrix();
        const k = s._createAnimationTracks(U, O, N, H, F);
        if (k) for (let W = 0; W < k.length; W++) w.push(k[W]);
      }
      const D = new AnimationClip(o, void 0, w);
      return (assignExtrasToUserData(D, a), D);
    });
  }
  createNodeMesh(e) {
    const i = this.json,
      s = this,
      a = i.nodes[e];
    return a.mesh === void 0
      ? null
      : s.getDependency("mesh", a.mesh).then(function (o) {
          const l = s._getNodeRef(s.meshCache, a.mesh, o);
          return (
            a.weights !== void 0 &&
              l.traverse(function (c) {
                if (c.isMesh)
                  for (let h = 0, d = a.weights.length; h < d; h++)
                    c.morphTargetInfluences[h] = a.weights[h];
              }),
            l
          );
        });
  }
  loadNode(e) {
    const i = this.json,
      s = this,
      a = i.nodes[e],
      o = s._loadNodeShallow(e),
      l = [],
      c = a.children || [];
    for (let d = 0, p = c.length; d < p; d++)
      l.push(s.getDependency("node", c[d]));
    const h =
      a.skin === void 0
        ? Promise.resolve(null)
        : s.getDependency("skin", a.skin);
    return Promise.all([o, Promise.all(l), h]).then(function (d) {
      const p = d[0],
        f = d[1],
        _ = d[2];
      _ !== null &&
        p.traverse(function (x) {
          x.isSkinnedMesh && x.bind(_, _identityMatrix);
        });
      for (let x = 0, b = f.length; x < b; x++) p.add(f[x]);
      return p;
    });
  }
  _loadNodeShallow(e) {
    const i = this.json,
      s = this.extensions,
      a = this;
    if (this.nodeCache[e] !== void 0) return this.nodeCache[e];
    const o = i.nodes[e],
      l = o.name ? a.createUniqueName(o.name) : "",
      c = [],
      h = a._invokeOne(function (d) {
        return d.createNodeMesh && d.createNodeMesh(e);
      });
    return (
      h && c.push(h),
      o.camera !== void 0 &&
        c.push(
          a.getDependency("camera", o.camera).then(function (d) {
            return a._getNodeRef(a.cameraCache, o.camera, d);
          }),
        ),
      a
        ._invokeAll(function (d) {
          return d.createNodeAttachment && d.createNodeAttachment(e);
        })
        .forEach(function (d) {
          c.push(d);
        }),
      (this.nodeCache[e] = Promise.all(c).then(function (d) {
        let p;
        if (
          (o.isBone === !0
            ? (p = new Bone())
            : d.length > 1
              ? (p = new Group())
              : d.length === 1
                ? (p = d[0])
                : (p = new Object3D()),
          p !== d[0])
        )
          for (let f = 0, _ = d.length; f < _; f++) p.add(d[f]);
        if (
          (o.name && ((p.userData.name = o.name), (p.name = l)),
          assignExtrasToUserData(p, o),
          o.extensions && addUnknownExtensionsToUserData(s, p, o),
          o.matrix !== void 0)
        ) {
          const f = new Matrix4();
          (f.fromArray(o.matrix), p.applyMatrix4(f));
        } else
          (o.translation !== void 0 && p.position.fromArray(o.translation),
            o.rotation !== void 0 && p.quaternion.fromArray(o.rotation),
            o.scale !== void 0 && p.scale.fromArray(o.scale));
        if (!a.associations.has(p)) a.associations.set(p, {});
        else if (o.mesh !== void 0 && a.meshCache.refs[o.mesh] > 1) {
          const f = a.associations.get(p);
          a.associations.set(p, { ...f });
        }
        return ((a.associations.get(p).nodes = e), p);
      })),
      this.nodeCache[e]
    );
  }
  loadScene(e) {
    const i = this.extensions,
      s = this.json.scenes[e],
      a = this,
      o = new Group();
    (s.name && (o.name = a.createUniqueName(s.name)),
      assignExtrasToUserData(o, s),
      s.extensions && addUnknownExtensionsToUserData(i, o, s));
    const l = s.nodes || [],
      c = [];
    for (let h = 0, d = l.length; h < d; h++)
      c.push(a.getDependency("node", l[h]));
    return Promise.all(c).then(function (h) {
      for (let p = 0, f = h.length; p < f; p++) o.add(h[p]);
      const d = (p) => {
        const f = new Map();
        for (const [_, x] of a.associations)
          (_ instanceof Material || _ instanceof Texture) && f.set(_, x);
        return (
          p.traverse((_) => {
            const x = a.associations.get(_);
            x != null && f.set(_, x);
          }),
          f
        );
      };
      return ((a.associations = d(o)), o);
    });
  }
  _createAnimationTracks(e, i, s, a, o) {
    const l = [],
      c = e.name ? e.name : e.uuid,
      h = [];
    PATH_PROPERTIES[o.path] === PATH_PROPERTIES.weights
      ? e.traverse(function (_) {
          _.morphTargetInfluences && h.push(_.name ? _.name : _.uuid);
        })
      : h.push(c);
    let d;
    switch (PATH_PROPERTIES[o.path]) {
      case PATH_PROPERTIES.weights:
        d = NumberKeyframeTrack;
        break;
      case PATH_PROPERTIES.rotation:
        d = QuaternionKeyframeTrack;
        break;
      case PATH_PROPERTIES.translation:
      case PATH_PROPERTIES.scale:
        d = VectorKeyframeTrack;
        break;
      default:
        switch (s.itemSize) {
          case 1:
            d = NumberKeyframeTrack;
            break;
          case 2:
          case 3:
          default:
            d = VectorKeyframeTrack;
            break;
        }
        break;
    }
    const p =
        a.interpolation !== void 0
          ? INTERPOLATION[a.interpolation]
          : InterpolateLinear,
      f = this._getArrayFromAccessor(s);
    for (let _ = 0, x = h.length; _ < x; _++) {
      const b = new d(h[_] + "." + PATH_PROPERTIES[o.path], i.array, f, p);
      (a.interpolation === "CUBICSPLINE" &&
        this._createCubicSplineTrackInterpolant(b),
        l.push(b));
    }
    return l;
  }
  _getArrayFromAccessor(e) {
    let i = e.array;
    if (e.normalized) {
      const s = getNormalizedComponentScale(i.constructor),
        a = new Float32Array(i.length);
      for (let o = 0, l = i.length; o < l; o++) a[o] = i[o] * s;
      i = a;
    }
    return i;
  }
  _createCubicSplineTrackInterpolant(e) {
    ((e.createInterpolant = function (s) {
      const a =
        this instanceof QuaternionKeyframeTrack
          ? GLTFCubicSplineQuaternionInterpolant
          : GLTFCubicSplineInterpolant;
      return new a(this.times, this.values, this.getValueSize() / 3, s);
    }),
      (e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0));
  }
}
function computeBounds(r, e, i) {
  const s = e.attributes,
    a = new Box3();
  if (s.POSITION !== void 0) {
    const c = i.json.accessors[s.POSITION],
      h = c.min,
      d = c.max;
    if (h !== void 0 && d !== void 0) {
      if (
        (a.set(new Vector3(h[0], h[1], h[2]), new Vector3(d[0], d[1], d[2])),
        c.normalized)
      ) {
        const p = getNormalizedComponentScale(
          WEBGL_COMPONENT_TYPES[c.componentType],
        );
        (a.min.multiplyScalar(p), a.max.multiplyScalar(p));
      }
    } else {
      console.warn(
        "THREE.GLTFLoader: Missing min/max properties for accessor POSITION.",
      );
      return;
    }
  } else return;
  const o = e.targets;
  if (o !== void 0) {
    const c = new Vector3(),
      h = new Vector3();
    for (let d = 0, p = o.length; d < p; d++) {
      const f = o[d];
      if (f.POSITION !== void 0) {
        const _ = i.json.accessors[f.POSITION],
          x = _.min,
          b = _.max;
        if (x !== void 0 && b !== void 0) {
          if (
            (h.setX(Math.max(Math.abs(x[0]), Math.abs(b[0]))),
            h.setY(Math.max(Math.abs(x[1]), Math.abs(b[1]))),
            h.setZ(Math.max(Math.abs(x[2]), Math.abs(b[2]))),
            _.normalized)
          ) {
            const T = getNormalizedComponentScale(
              WEBGL_COMPONENT_TYPES[_.componentType],
            );
            h.multiplyScalar(T);
          }
          c.max(h);
        } else
          console.warn(
            "THREE.GLTFLoader: Missing min/max properties for accessor POSITION.",
          );
      }
    }
    a.expandByVector(c);
  }
  r.boundingBox = a;
  const l = new Sphere();
  (a.getCenter(l.center),
    (l.radius = a.min.distanceTo(a.max) / 2),
    (r.boundingSphere = l));
}
function addPrimitiveAttributes(r, e, i) {
  const s = e.attributes,
    a = [];
  function o(l, c) {
    return i.getDependency("accessor", l).then(function (h) {
      r.setAttribute(c, h);
    });
  }
  for (const l in s) {
    const c = ATTRIBUTES[l] || l.toLowerCase();
    c in r.attributes || a.push(o(s[l], c));
  }
  if (e.indices !== void 0 && !r.index) {
    const l = i.getDependency("accessor", e.indices).then(function (c) {
      r.setIndex(c);
    });
    a.push(l);
  }
  return (
    ColorManagement.workingColorSpace !== LinearSRGBColorSpace &&
      "COLOR_0" in s &&
      console.warn(
        `THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ColorManagement.workingColorSpace}" not supported.`,
      ),
    assignExtrasToUserData(r, e),
    computeBounds(r, e, i),
    Promise.all(a).then(function () {
      return e.targets !== void 0 ? addMorphTargets(r, e.targets, i) : r;
    })
  );
}
const loader = new GLTFLoader(),
  gltfLoader = { _gltfCache: new Map() };
function setGLTFPath() {
  loader.setPath(`${client$1.absolutePath}/assets/gltf/`);
}
function disposeGLTF() {
  gltfLoader._gltfCache.clear();
}
const plane = new PlaneGeometry(),
  triangle$2 = new BufferGeometry();
triangle$2.setAttribute(
  "position",
  new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3),
);
triangle$2.setAttribute(
  "uv",
  new BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2),
);
new Vector3();
new Vector3();
new Triangle();
new Vector3();
new Vector3();
new Vector3();
new Triangle();
new Vector2();
new Vector3();
new Vector4();
let FullScreenQuad$1 = class {
  constructor(e = null) {
    Ye(this, "camera", new OrthographicCamera(-1, 1, 1, -1, 0, 1));
    Ye(this, "mesh", null);
    ((this.mesh = new Mesh(triangle$2, e)), (this.mesh.frustumCulled = !1));
  }
  get material() {
    return this.mesh.material;
  }
  set material(e) {
    this.mesh.material = e;
  }
  render(e) {
    e.render(this.mesh, this.camera);
  }
  dispose() {
    if (
      (this.mesh.geometry.dispose(),
      this.mesh.material.dispose(),
      !!this.mesh.material.uniforms)
    )
      for (const e in this.mesh.material.uniforms) {
        const i = this.mesh.material.uniforms[e];
        i.value && i.value.dispose && i.value.dispose();
      }
  }
};
new Vector3();
new Vector2();
new Vector3();

export { $s, A, ALPHA_MODES, ATTRIBUTES, Ae, Ao, B, BINARY_EXTENSION_CHUNK_TYPES, BINARY_EXTENSION_HEADER_LENGTH, BINARY_EXTENSION_HEADER_MAGIC, BITMAP_EXTENSIONS, BitmapLoader, C, Ci, Cn, CustomDRACOLoader, CustomVideoTexture, DEFAULT_TEXTURE, DEFAULT_TEXTURE_KTX2, DisplayP3ColorSpace, Dn, E, EXTENSIONS, Et, ExrLoader, FORMAT_MAP, Fa, Ft, FullScreenQuad$1, GLTFBinaryExtension, GLTFCubicSplineInterpolant, GLTFCubicSplineQuaternionInterpolant, GLTFDracoMeshCompressionExtension, GLTFLightsExtension, GLTFLoader, GLTFMaterialsAnisotropyExtension, GLTFMaterialsBumpExtension, GLTFMaterialsClearcoatExtension, GLTFMaterialsDispersionExtension, GLTFMaterialsEmissiveStrengthExtension, GLTFMaterialsIorExtension, GLTFMaterialsIridescenceExtension, GLTFMaterialsSheenExtension, GLTFMaterialsSpecularExtension, GLTFMaterialsTransmissionExtension, GLTFMaterialsUnlitExtension, GLTFMaterialsVolumeExtension, GLTFMeshGpuInstancing, GLTFMeshQuantizationExtension, GLTFMeshoptCompression, GLTFParser, GLTFRegistry, GLTFTextureAVIFExtension, GLTFTextureBasisUExtension, GLTFTextureTransformExtension, GLTFTextureWebPExtension, He, I, INTERPOLATION, Ii, Je, Jr, KTX2Loader, Kt, La, Li, LinearDisplayP3ColorSpace, MSDFLoader, Mi, Nn, Oi, On, PATH_PROPERTIES, Pi, Pr, Q, Qe, Qs, S, Si, TEXTURE_FORMATS, TYPE_MAP, UNCOMPRESSED_FORMATS, Ua, Ui, Un, Vn, WEBGL_COMPONENT_TYPES, WEBGL_CONSTANTS, WEBGL_FILTERS, WEBGL_TYPE_SIZES, WEBGL_WRAPPINGS, We, WorkerPool, WorkerWrapper$2, WorkerWrapper$3, WorkerWrapper$4, WorkerWrapper$5, WorkerWrapper$6, WorkerWrapper$7, Ws, X, Xs, Yn, Ys, Ze, Zr, _activeLoaders, _i, _identityMatrix, _n, _o, _q0$4, _q1$1, _q2, _qCam, _qIdentity, _quaternion, _taskCache, _v0$k, _v0$l, _v1$d, _v1$e, _zstd, addMorphTargets, addPrimitiveAttributes, addUnknownExtensionsToUserData, ae, an, animationAttributes, assignExtrasToUserData, basicLoader, bitmapLoader, bufferGeometryLoader, bufferLoader, capitalizeFirstLetter, ci, cn, computeBounds, createAttributesKey, createCurves, createCurvesTexture, createDefaultMaterial, createInstancedGeometryPatches, createPrimitiveKey, createRawTexture, createSkin, createSkinAnimation, createVertexAnimation, customDracoLoader, de, defaultMaterial, deleteFromCache, deleteFromCache$1, deleteFromCache$2, disposeGLTF, disposeGeometries, disposeGlyphs, disposeTextures, ds, dt, en, exrLoader, fallbackGeometry, g, geometryLoader, geometryProcessor, geometryProcessor$1, getFilePath, getImageURIMimeType, getNormalizedComponentScale, gltfLoader, glyphLoader, gt, hs, ht, io, it, ji, ktx2Loader, loader, makeTextureAwaitable, mergeAttributes, mergeGeometries, msdfLoader, n, nn, noises, oi, on, parseColorSpace, pathFonts, pathIcons, plane, planeInteraction, pn, pointAnimation, qe, qs, ri, rn, setGLTFPath, setGeometryPath, setGlyphsPath, setTexturesPath, sineNoise1, sn, t, te, textureLoader, toTrianglesDrawMode, triangle$2, u, ue, updateMorphTargets, vo, wn, worker, workerTask, xn, xt, y, ye, yi };
