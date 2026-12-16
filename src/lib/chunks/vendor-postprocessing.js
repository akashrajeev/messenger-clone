// vendor-postprocessing — reconstructed from messenger.abeto.co bundle (Vite chunk App3D-DwM1eiaC.js)
import { AlwaysDepth, BackSide, BasicDepthPacking, BufferAttribute, BufferGeometry, Camera, Clock, Color, DepthStencilFormat, DepthTexture, DoubleSide, EqualDepth, EventDispatcher, Float32BufferAttribute, FloatType, FrontSide, GreaterDepth, GreaterEqualDepth, HalfFloatType, LessDepth, LessEqualDepth, LinearFilter, LinearMipmapLinearFilter, LinearSRGBColorSpace, LoadingManager, Material, Matrix4, Mesh, MeshDepthMaterial, NearestFilter, NeverDepth, NoBlending, NoColorSpace, NotEqualDepth, OrthographicCamera, PerspectiveCamera, REVISION, RGBADepthPacking, SRGBColorSpace, Scene, ShaderMaterial, Spherical, Texture, Uniform, UniformsGroup, UniformsUtils, UnsignedByteType, UnsignedInt248Type, UnsignedIntType, Vector2, Vector3, Vector4, WebGLRenderTarget, WebGLRenderer } from './vendor-three-core.js';
import { Ee, L, Mr, Ye, oe, ze } from './vendor-svelte-runtime.js';
import { audiocontext, client$1, disposeAudioBuffers, events$1, gamepad$1, gui$1, math, miscutils, renderInfo, setAudioBuffersPath, touches$1, wheel$1 } from './app-core.js';
import { disposeGLTF, disposeGeometries, disposeGlyphs, disposeTextures, noises, planeInteraction, setGLTFPath, setGeometryPath, setGlyphsPath, setTexturesPath, triangle$2 } from './vendor-ktx2-gltf.js';

let Pass$1 = class {
  constructor() {
    ((this.isPass = !0),
      (this.enabled = !0),
      (this.needsSwap = !0),
      (this.clear = !1),
      (this.renderToScreen = !1));
  }
  setSize() {}
  render() {
    console.error("THREE.Pass: .render() must be implemented in derived pass.");
  }
  dispose() {}
};
const _camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
class FullscreenTriangleGeometry extends BufferGeometry {
  constructor() {
    (super(),
      this.setAttribute(
        "position",
        new Float32BufferAttribute([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3),
      ),
      this.setAttribute(
        "uv",
        new Float32BufferAttribute([0, 2, 0, 0, 2, 0], 2),
      ));
  }
}
const _geometry = new FullscreenTriangleGeometry();
class FullScreenQuad {
  constructor(e) {
    this._mesh = new Mesh(_geometry, e);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(e) {
    e.render(this._mesh, _camera);
  }
  get material() {
    return this._mesh.material;
  }
  set material(e) {
    this._mesh.material = e;
  }
}
let RenderPass$1 = class extends Pass$1 {
  constructor(e, i, s = null, a = null, o = null) {
    (super(),
      (this.scene = e),
      (this.camera = i),
      (this.overrideMaterial = s),
      (this.clearColor = a),
      (this.clearAlpha = o),
      (this.clear = !0),
      (this.clearDepth = !1),
      (this.needsSwap = !1),
      (this._oldClearColor = new Color()));
  }
  render(e, i, s) {
    const a = e.autoClear;
    e.autoClear = !1;
    let o, l;
    (this.overrideMaterial !== null &&
      ((l = this.scene.overrideMaterial),
      (this.scene.overrideMaterial = this.overrideMaterial)),
      this.clearColor !== null &&
        (e.getClearColor(this._oldClearColor),
        e.setClearColor(this.clearColor, e.getClearAlpha())),
      this.clearAlpha !== null &&
        ((o = e.getClearAlpha()), e.setClearAlpha(this.clearAlpha)),
      this.clearDepth == !0 && e.clearDepth(),
      e.setRenderTarget(this.renderToScreen ? null : s),
      this.clear === !0 &&
        e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil),
      e.render(this.scene, this.camera),
      this.clearColor !== null && e.setClearColor(this._oldClearColor),
      this.clearAlpha !== null && e.setClearAlpha(o),
      this.overrideMaterial !== null && (this.scene.overrideMaterial = l),
      (e.autoClear = a));
  }
};
var As, xo, yo;
class keys {
  constructor() {
    oe(this, As);
    Ye(this, "boundKeyDown", Ee(this, As, xo).bind(this));
    Ye(this, "boundKeyUp", Ee(this, As, yo).bind(this));
  }
  init() {
    (window.addEventListener("keydown", this.boundKeyDown),
      window.addEventListener("keyup", this.boundKeyUp));
  }
  dispose() {
    (window.removeEventListener("keydown", this.boundKeyDown),
      window.removeEventListener("keyup", this.boundKeyUp));
  }
}
((As = new WeakSet()),
  (xo = function (e) {
    events$1.emit("keydown", e);
  }),
  (yo = function (e) {
    events$1.emit("keyup", e);
  }));
const keys$1 = new keys();
var Ks, ta, fs, ia, na, sa, ra, Js, Zs, aa, Ki, kn, ps, Fi, zn, hi, Na, bs, Oa;
class adaptiveDPR {
  constructor(e) {
    oe(this, hi);
    oe(this, Ks, null);
    oe(this, ta, 2);
    oe(this, fs, 0);
    oe(this, ia, 4);
    oe(this, na, 5);
    oe(this, sa, 30);
    oe(this, ra, 60);
    oe(this, Js, 0.1);
    oe(this, Zs, 0.6);
    oe(this, aa, 4);
    oe(this, Ki, []);
    oe(this, kn, 0);
    oe(this, ps, 0);
    oe(this, Fi, 1);
    oe(this, zn, 0);
    ze(this, Ks, e);
  }
  get hasRun() {
    return L(this, zn) !== 0;
  }
  get multiplier() {
    return L(this, Fi);
  }
  start() {
    (this.stop(),
      ze(this, fs, renderInfo.time + L(this, ta)),
      ze(this, zn, L(this, fs)),
      events$1.on("average_fps_update", Ee(this, hi, Na), this),
      events$1.on("adaptive_dpr_force", Ee(this, hi, bs), this),
      events$1.on("adaptive_dpr_renderinfo_report", Ee(this, hi, Oa), this));
  }
  stop() {
    ((L(this, Ki).length = 0),
      events$1.off("average_fps_update", Ee(this, hi, Na), this),
      events$1.off("adaptive_dpr_force", Ee(this, hi, bs), this),
      events$1.off("adaptive_dpr_renderinfo_report", Ee(this, hi, Oa), this));
  }
}
((Ks = new WeakMap()),
  (ta = new WeakMap()),
  (fs = new WeakMap()),
  (ia = new WeakMap()),
  (na = new WeakMap()),
  (sa = new WeakMap()),
  (ra = new WeakMap()),
  (Js = new WeakMap()),
  (Zs = new WeakMap()),
  (aa = new WeakMap()),
  (Ki = new WeakMap()),
  (kn = new WeakMap()),
  (ps = new WeakMap()),
  (Fi = new WeakMap()),
  (zn = new WeakMap()),
  (hi = new WeakSet()),
  (Na = function (e) {
    if (
      !(renderInfo.time < L(this, fs)) &&
      client$1.visible &&
      (L(this, Ki).push(e),
      renderInfo.time - L(this, zn) >= L(this, ia) &&
        L(this, Ki).length >= L(this, na))
    ) {
      const i = L(this, Ki).reduce((s, a) => s + a, 0) / L(this, Ki).length;
      (i < L(this, sa) && L(this, Fi) > L(this, Zs)
        ? (Ee(this, hi, bs).call(
            this,
            Math.max(L(this, Zs), L(this, Fi) - L(this, Js)),
          ),
          L(this, kn) === 1 && Mr(this, ps)._++,
          ze(this, kn, -1))
        : i >= L(this, ra) &&
          L(this, Fi) < 1 &&
          (Ee(this, hi, bs).call(this, Math.min(1, L(this, Fi) + L(this, Js))),
          L(this, kn) === -1 && Mr(this, ps)._++,
          ze(this, kn, 1)),
        (L(this, Ki).length = 0),
        ze(this, zn, renderInfo.time),
        L(this, ps) >= L(this, aa) &&
          (console.warn("Adaptive DPR stopped."), this.stop()));
    }
  }),
  (bs = function (e = 1) {
    (ze(this, Fi, e), L(this, Ks).setDPRMultiplier(e));
  }),
  (Oa = function (e = {}) {
    e.adaptiveDPR = L(this, Fi);
  }));
var oa, bo;
class globalBase {
  constructor() {
    oe(this, oa);
    Ye(this, "canvasCnt", null);
    Ye(this, "canvasNode", null);
    Ye(this, "interactionNode", null);
    Ye(this, "contextMenu", !1);
    Ye(this, "fingers", 1);
    Ye(this, "baseDPR", 1);
    Ye(this, "currentDPR", 1);
    Ye(this, "adaptiveDPR", null);
    Ye(this, "audioContext", audiocontext);
  }
  init({
    canvasCnt: e,
    relativePath: i,
    interactionNode: s,
    fingers: a = 1,
    contextMenu: o = !1,
    DPR: l = 1,
    adaptiveDPR: c = !0,
  } = {}) {
    var h;
    (Ee(this, oa, bo).call(this, i),
      (this.canvasCnt = e),
      (this.baseDPR = l),
      (this.adaptiveDPR = c ? new adaptiveDPR(this) : null),
      (this.currentDPR =
        this.baseDPR *
        (((h = this.adaptiveDPR) == null ? void 0 : h.multiplier) || 1)),
      (this.fingers = a),
      (this.interactionNode = s),
      (this.contextMenu = o),
      this.audioContext.init());
  }
  setDPRMultiplier(e = 1) {
    ((this.currentDPR = this.baseDPR * e),
      events$1.emit("resize", client$1.screen.w, client$1.screen.h));
  }
  initInteraction() {
    (touches$1.init({
      element: this.interactionNode,
      fingers: this.fingers,
      contextMenu: this.contextMenu,
    }),
      wheel$1.init({ element: this.interactionNode }),
      gamepad$1.init(),
      keys$1.init());
  }
  setDevScene(e) {}
  setRenderScene(e) {}
  dispose({
    audios: e = !0,
    fonts: i = !0,
    geometries: s = !0,
    textures: a = !0,
    gltf: o = !0,
    input: l = !1,
    renderer: c = !1,
    audioContext: h = !1,
  } = {}) {
    var d;
    (e && disposeAudioBuffers(),
      i && disposeGlyphs(),
      s && disposeGeometries(),
      a && disposeTextures(),
      o && disposeGLTF(),
      c && ((d = this.adaptiveDPR) == null || d.stop()),
      h && this.audioContext.dispose(),
      l &&
        (touches$1.dispose(),
        wheel$1.dispose(),
        keys$1.dispose(),
        gamepad$1.dispose(),
        (this.interactionNode = null)));
  }
}
((oa = new WeakSet()),
  (bo = function (e) {
    (client$1.setRelativePath(e || ""),
      setAudioBuffersPath(),
      setGlyphsPath(),
      setGeometryPath(),
      setTexturesPath(),
      setGLTFPath());
  }));
const _forward = new Vector3(),
  _right = new Vector3(),
  _up = new Vector3(),
  _v0$j = new Vector3(),
  _m0$4 = new Matrix4(),
  HALF_PI = Math.PI * 0.5,
  ZERO_V2 = new Vector2(),
  CAMERA_TYPE = { PERSPECTIVE: 1, ORTHOGRAPHIC: 2 },
  CAMERA_SIZING = { SCREEN: 1, CUSTOM: 2 },
  BASE_NEAR = 0.1,
  BASE_FAR = 1e3,
  BASE_Z = 6;
function baseCamera(r) {
  const e = CAMERA_TYPE[r.toUpperCase()],
    i = e === CAMERA_TYPE.PERSPECTIVE ? PerspectiveCamera : OrthographicCamera;
  return class extends i {
    constructor() {
      (e === CAMERA_TYPE.PERSPECTIVE
        ? super(45, client$1.screen.w / client$1.screen.h, BASE_NEAR, BASE_FAR)
        : super(
            client$1.screen.w * -0.5,
            client$1.screen.w * 0.5,
            client$1.screen.h * 0.5,
            client$1.screen.h * -0.5,
            BASE_NEAR,
            BASE_FAR,
          ),
        (this.isBaseCamera = !0),
        (this._sizing = CAMERA_SIZING.SCREEN),
        (this._size = new Vector2(client$1.screen.w, client$1.screen.h)),
        (this._prevSize = this._size.clone()),
        (this._prevPosition = new Vector3()),
        (this._prevTarget = new Vector3()),
        (this._prevUp = new Vector3()),
        (this._additionalSphericalPosition = new Spherical()),
        (this._additionalSphericalTarget = new Spherical()),
        (this._additionalRotationUp = 0),
        (this._touchPosition = new Vector2()),
        (this._touchVelocity = new Vector2()),
        (this.target = new Vector3()),
        (this.basePosition = new Vector3(0, 0, BASE_Z)),
        (this.baseTarget = new Vector3()),
        (this.baseUp = new Vector3(0, 1, 0)),
        (this.displacement = {
          position: new Vector2(),
          target: new Vector2(),
          rotation: 0,
        }),
        (this.lerpPosition = 0.05),
        (this.lerpTarget = 0.05),
        (this.lerpRotation = 0.05),
        (this.shake = new Vector3()),
        (this.shakeSpeed = new Vector3(1, 1, 1)),
        (this.touchAmount = 1),
        (this.resetOnTouch = !0));
    }
    _update(s = !1) {
      const a = touches$1.get(0),
        o = this.resetOnTouch && a.input === "touch" && a.touchID === !1,
        l = o ? 0.5 : 1,
        c = o ? 0 : math.fit(a.position11.x, -1, 1, -HALF_PI, HALF_PI),
        h = o ? 0 : math.fit(a.position11.y, 1, -1, -HALF_PI, HALF_PI),
        d = this._touchPosition.x,
        p = this._touchPosition.y,
        f = s ? 1 : math.lerpCoefFPS(0.1);
      ((this._touchPosition.x = math.lerp(this._touchPosition.x, c, f)),
        (this._touchPosition.y = math.lerp(this._touchPosition.y, h, f)),
        (this._touchVelocity.x += this._touchPosition.x - d),
        (this._touchVelocity.y += this._touchPosition.y - p),
        this._touchVelocity.multiplyScalar(math.frictionFPS(0.95)),
        (this._touchVelocity.lengthSq() < 1e-4 || s) &&
          this._touchVelocity.set(0, 0));
      const _ = math.lerp(0, this._touchPosition.x, this.touchAmount),
        x = math.lerp(0, this._touchPosition.y, this.touchAmount),
        b = math.lerp(0, this._touchVelocity.x, this.touchAmount);
      if (
        (_forward.subVectors(this.basePosition, this.baseTarget),
        _forward.lengthSq() === 0 && (_forward.z = 1),
        _forward.normalize(),
        _right.crossVectors(this.baseUp, _forward),
        _right.lengthSq() === 0 &&
          (Math.abs(this.baseUp.z) === 1
            ? (_forward.x += 1e-4)
            : (_forward.z += 1e-4),
          _forward.normalize(),
          _right.crossVectors(this.baseUp, _forward)),
        _right.normalize(),
        _up.crossVectors(_forward, _right),
        this.displacement.position.equals(ZERO_V2))
      )
        (this.position.copy(this.basePosition),
          this._additionalSphericalPosition.set(1, 0, 0));
      else {
        const T = s ? 1 : math.lerpCoefFPS(this.lerpPosition * l),
          M = _ * this.displacement.position.x,
          w = x * this.displacement.position.y;
        ((this._additionalSphericalPosition.theta = math.lerp(
          this._additionalSphericalPosition.theta,
          M,
          T,
        )),
          (this._additionalSphericalPosition.phi = math.lerp(
            this._additionalSphericalPosition.phi,
            w,
            T,
          )),
          _v0$j.subVectors(this.basePosition, this.baseTarget),
          _v0$j
            .applyAxisAngle(_right, this._additionalSphericalPosition.phi)
            .applyAxisAngle(_up, this._additionalSphericalPosition.theta),
          this.position.copy(this.baseTarget).add(_v0$j));
      }
      if (
        this.displacement.target.equals(ZERO_V2) &&
        this.shake.x === 0 &&
        this.shake.y === 0
      )
        (this.target.copy(this.baseTarget),
          this._additionalSphericalTarget.set(1, 0, 0));
      else {
        const T = s ? 1 : math.lerpCoefFPS(this.lerpTarget * l),
          M = _ * this.displacement.target.x,
          w = x * this.displacement.target.y;
        ((this._additionalSphericalTarget.theta = math.lerp(
          this._additionalSphericalTarget.theta,
          M,
          T,
        )),
          (this._additionalSphericalTarget.phi = math.lerp(
            this._additionalSphericalTarget.phi,
            w,
            T,
          )));
        const D =
            this.shake.x === 0
              ? 0
              : noises.sineNoise1(
                  12.23,
                  3.44,
                  -3.234 + renderInfo.time * this.shakeSpeed.x,
                ) *
                this.shake.x *
                this.touchAmount,
          R =
            this.shake.y === 0
              ? 0
              : noises.sineNoise1(
                  -2.45,
                  4.789,
                  7.343 + renderInfo.time * this.shakeSpeed.y,
                ) *
                this.shake.y *
                this.touchAmount;
        (_v0$j.subVectors(this.baseTarget, this.basePosition),
          _v0$j
            .applyAxisAngle(_right, this._additionalSphericalTarget.phi + R)
            .applyAxisAngle(_up, this._additionalSphericalTarget.theta + D),
          this.target.copy(this.basePosition).add(_v0$j));
      }
      if (this.displacement.rotation === 0 && this.shake.z === 0)
        (this.up.copy(this.baseUp), (this._additionalRotationUp = 0));
      else {
        const T = s ? 1 : math.lerpCoefFPS(this.lerpRotation * l),
          M = b * this.displacement.rotation * this.touchAmount;
        this._additionalRotationUp = math.lerp(
          this._additionalRotationUp,
          M,
          T,
        );
        const w =
          this.shake.z === 0
            ? 0
            : noises.sineNoise1(
                23.434,
                -1.565,
                8.454 + renderInfo.time * this.shakeSpeed.z,
              ) *
              this.shake.z *
              this.touchAmount;
        (_v0$j.subVectors(this.position, this.target).normalize(),
          this.up
            .copy(this.baseUp)
            .applyAxisAngle(_v0$j, this._additionalRotationUp + w));
      }
      (!this.position.equals(this._prevPosition) ||
        !this.target.equals(this._prevTarget) ||
        !this.up.equals(this._prevUp)) &&
        (this._prevPosition.copy(this.position),
        this._prevTarget.copy(this.target),
        this._prevUp.copy(this.up),
        this.quaternion.setFromRotationMatrix(
          _m0$4.lookAt(this.position, this.target, this.up),
        ));
    }
    _resize() {
      if (
        (this._sizing === CAMERA_SIZING.SCREEN &&
          this._size.set(client$1.screen.w, client$1.screen.h),
        !this._prevSize.equals(this._size))
      ) {
        if ((this._prevSize.copy(this._size), this.isPerspectiveCamera))
          this.aspect = this._size.x / this._size.y;
        else {
          const s = this._size.x * 0.5,
            a = this._size.y * 0.5;
          ((this.left = -s),
            (this.right = s),
            (this.top = a),
            (this.bottom = -a));
        }
        this.updateProjectionMatrix();
      }
    }
    setCustomSize(s, a) {
      ((this._sizing = CAMERA_SIZING.CUSTOM), this._size.set(s, a));
    }
  };
}
function baseCamera$1(r = "perspective") {
  const e = baseCamera(r);
  return new e();
}
const STATE = {
    NONE: -1,
    ROTATE: 0,
    ZOOM: 1,
    PAN: 2,
    ZOOM_PAN: 3,
    ZOOM_ROTATE: 4,
  },
  TOUCH_ACTIONS = { ROTATE: 0, PAN: 1, ZOOM_PAN: 2, ZOOM_ROTATE: 3 },
  MAGIC_NUMBER_ZOOM_MULTIPLIER = 0.02,
  EPS = 1e-6,
  _v1$c = new Vector2(),
  _v2$3 = new Vector2(),
  _v0$i = new Vector3(),
  _pi = new planeInteraction();
function orbitCamera(r) {
  return class extends r {
    constructor() {
      (super(),
        (this.isOrbitCamera = !0),
        this.displacement.position.setScalar(0),
        this.displacement.target.setScalar(0),
        (this.displacement.rotation = 0),
        (this.lerpPosition = 1),
        (this.lerpTarget = 1),
        (this.lerpRotation = 1),
        (this.buttons = { ROTATE: 0, ZOOM: 1, PAN: 2 }),
        (this.touches = {
          ONE: TOUCH_ACTIONS.ROTATE,
          TWO: TOUCH_ACTIONS.ZOOM_PAN,
        }),
        (this.lerpRotate = 0.075),
        (this.lerpZoom = 0.1),
        (this.lerpPan = 0.1),
        (this.enableRotate = !0),
        (this.rotateSpeed = 1),
        (this.enableZoom = !0),
        (this.enableMouseZoom = !1),
        (this.zoomToCursor = !1),
        (this.zoomSpeed = 1),
        (this.zoomSpeedWheel = 0.25),
        (this.enablePan = !0),
        (this.panSpeed = 1),
        (this.autoRotate = !1),
        (this.autoRotateSpeed = 1),
        (this.touchResetPan = !1),
        (this.minDistance = 0),
        (this.maxDistance = 1 / 0),
        (this.minZoom = 0),
        (this.maxZoom = 1 / 0),
        (this.minPolarAngle = 0),
        (this.maxPolarAngle = Math.PI),
        (this.minAzimuthAngle = -1 / 0),
        (this.maxAzimuthAngle = 1 / 0),
        (this.minPanPosition = new Vector3().setScalar(-1 / 0)),
        (this.maxPanPosition = new Vector3().setScalar(1 / 0)),
        (this._spherical = new Spherical()),
        (this._sphericalDelta = new Spherical()),
        (this._sphericalTarget = new Spherical()),
        (this._panDelta = new Vector3()),
        (this._panTarget = new Vector3()),
        (this._multiTouchDistance = 0),
        (this._multiTouchPosition = new Vector2()),
        (this._zoomCursorPosition = new Vector2()),
        (this._zoomDelta = 1),
        (this._zoomTarget = 1),
        (this._zoomPrev = 1),
        (this._state = STATE.NONE),
        (this._enabled = !1),
        (this._firstOrbitUpdate = !0),
        this.enable());
    }
    _fromPositionTarget() {
      this._sphericalTarget.setFromVector3(
        _v0$i.copy(this.basePosition).sub(this.baseTarget),
      );
    }
    _update(e = !1) {
      if (
        (this._firstOrbitUpdate && this._fromPositionTarget(),
        (e || this._firstOrbitUpdate) &&
          (this._spherical.copy(this._sphericalTarget),
          this._sphericalDelta.set(1, 0, 0),
          this._panTarget.copy(this.baseTarget),
          this._panDelta.setScalar(0),
          (this._zoomTarget = this.zoom),
          (this._zoomDelta = 1)),
        this.autoRotate &&
          (this._sphericalDelta.theta -=
            ((2 * Math.PI) / 60 / 60) *
            this.autoRotateSpeed *
            math.deltaRatio()),
        this.zoomToCursor)
      ) {
        const o = this.isOrthographicCamera
          ? this._zoomDelta - 1
          : 1 - this._sphericalDelta.radius;
        o !== 0 &&
          (_v1$c
            .set(
              this._zoomCursorPosition.x / client$1.screen.w,
              1 - this._zoomCursorPosition.y / client$1.screen.h,
            )
            .multiplyScalar(2)
            .subScalar(1),
          this._panDelta.add(
            _v0$i
              .subVectors(
                _pi.setCamera(this).unprojectPoint(_v1$c),
                this._panTarget,
              )
              .multiplyScalar(o),
          ));
      }
      ((this._sphericalTarget.theta += this._sphericalDelta.theta),
        (this._sphericalTarget.phi += this._sphericalDelta.phi),
        (this._sphericalTarget.radius *= this._sphericalDelta.radius),
        this._panTarget.add(this._panDelta),
        this._sphericalDelta.set(1, 0, 0),
        this._panDelta.setScalar(0),
        (this._sphericalTarget.theta = math.clamp(
          this._sphericalTarget.theta,
          this.minAzimuthAngle,
          this.maxAzimuthAngle,
        )),
        (this._sphericalTarget.phi = math.clamp(
          this._sphericalTarget.phi,
          this.minPolarAngle,
          this.maxPolarAngle,
        )),
        (this._sphericalTarget.phi = math.clamp(
          this._sphericalTarget.phi,
          EPS,
          Math.PI - EPS,
        )),
        (this._sphericalTarget.radius = math.clamp(
          this._sphericalTarget.radius,
          this.minDistance,
          this.maxDistance,
        )),
        this._panTarget.clamp(this.minPanPosition, this.maxPanPosition));
      const i = math.lerpCoefFPS(this.lerpRotate),
        s = math.lerpCoefFPS(this.lerpZoom),
        a = math.lerpCoefFPS(this.lerpPan);
      ((this._spherical.theta = math.lerp(
        this._spherical.theta,
        this._sphericalTarget.theta,
        i,
      )),
        (this._spherical.phi = math.lerp(
          this._spherical.phi,
          this._sphericalTarget.phi,
          i,
        )),
        (this._spherical.radius = math.lerp(
          this._spherical.radius,
          this._sphericalTarget.radius,
          s,
        )),
        this.baseTarget.lerp(this._panTarget, a),
        _v0$i.setFromSpherical(this._spherical),
        this.basePosition.copy(this.baseTarget).add(_v0$i),
        this.isOrthographicCamera &&
          ((this._zoomTarget *= this._zoomDelta),
          (this._zoomDelta = 1),
          (this._zoomTarget = math.clamp(
            this._zoomTarget,
            this.minZoom,
            this.maxZoom,
          )),
          (this.zoom = math.lerp(this.zoom, this._zoomTarget, s)),
          this.zoom !== this._zoomPrev &&
            ((this._zoomPrev = this.zoom), this.updateProjectionMatrix())),
        (this._firstOrbitUpdate = !1),
        super._update(e));
    }
    _handleRotateMove(e) {
      (_v1$c.copy(e.delta).multiplyScalar(this.rotateSpeed),
        (this._sphericalDelta.theta -=
          (2 * Math.PI * _v1$c.x) / client$1.screen.h),
        (this._sphericalDelta.phi -=
          (2 * Math.PI * _v1$c.y) / client$1.screen.h));
    }
    _handleZoomMove(e) {
      const i = e.isPinching !== void 0;
      this._zoomCursorPosition.copy(
        e.isMultiTouchZoom
          ? this._multiTouchPosition
          : touches$1.get(0).position,
      );
      let s = e.delta.y;
      i
        ? (s *=
            MAGIC_NUMBER_ZOOM_MULTIPLIER *
            this.zoomSpeedWheel *
            (e.isPinching ? 10 : 1))
        : (s /= MAGIC_NUMBER_ZOOM_MULTIPLIER * client$1.screen.h);
      const a = Math.pow(0.95, this.zoomSpeed * Math.abs(s));
      this.isPerspectiveCamera
        ? s < 0
          ? (this._sphericalDelta.radius *= a)
          : s > 0 && (this._sphericalDelta.radius /= a)
        : s < 0
          ? (this._zoomDelta /= a)
          : s > 0 && (this._zoomDelta *= a);
    }
    _handlePanMove(e) {
      if (
        (_v1$c.copy(e.delta).multiplyScalar(this.panSpeed),
        this.isPerspectiveCamera)
      ) {
        _v0$i.copy(this.basePosition).sub(this.baseTarget);
        let i = _v0$i.length();
        ((i *= Math.tan(((this.fov / 2) * Math.PI) / 180)),
          this._panLeft((2 * _v1$c.x * i) / client$1.screen.h, this.matrix),
          this._panUp((2 * _v1$c.y * i) / client$1.screen.h, this.matrix));
      } else
        (this._panLeft(
          (_v1$c.x * (this.right - this.left)) / this.zoom / client$1.screen.w,
          this.matrix,
        ),
          this._panUp(
            (_v1$c.y * (this.top - this.bottom)) /
              this.zoom /
              client$1.screen.h,
            this.matrix,
          ));
    }
    _panLeft(e, i) {
      (_v0$i.setFromMatrixColumn(i, 0),
        _v0$i.multiplyScalar(-e),
        this._panDelta.add(_v0$i));
    }
    _panUp(e, i) {
      (_v0$i.setFromMatrixColumn(i, 1),
        _v0$i.multiplyScalar(e),
        this._panDelta.add(_v0$i));
    }
    _getTouchesDistance() {
      return _v1$c
        .subVectors(touches$1.get(0).position, touches$1.get(1).position)
        .length();
    }
    _getTouchesMiddle() {
      return _v1$c
        .addVectors(touches$1.get(0).position, touches$1.get(1).position)
        .multiplyScalar(0.5);
    }
    _handleMultitouchMove() {
      if (!(touches$1.getActive().length < 2)) {
        if (
          (_v2$3.copy(this._multiTouchPosition),
          this._multiTouchPosition.copy(this._getTouchesMiddle()),
          this.enableZoom)
        ) {
          const i = this._multiTouchDistance;
          ((this._multiTouchDistance = this._getTouchesDistance()),
            this._handleZoomMove({
              delta: { y: i - this._multiTouchDistance },
              isMultiTouchZoom: !0,
            }));
        }
        this.enablePan && this._state === STATE.ZOOM_PAN
          ? this._handlePanMove({
              delta: _v1$c.subVectors(this._multiTouchPosition, _v2$3),
            })
          : this.enableRotate &&
            this._state === STATE.ZOOM_ROTATE &&
            this._handleRotateMove({
              delta: _v1$c.subVectors(this._multiTouchPosition, _v2$3),
            });
      }
    }
    _wheel(e) {
      this.enableZoom &&
        ((this._state !== STATE.NONE && this._state !== STATE.ROTATE) ||
          this._handleZoomMove(e));
    }
    _touchStart(e) {
      if (e.input === "mouse")
        switch (e.button) {
          case this.buttons.ROTATE:
            if (!this.enableRotate) return;
            this._state = STATE.ROTATE;
            break;
          case this.buttons.ZOOM:
          case this.buttons.PAN:
            if (!this.enablePan) return;
            this._state = STATE.PAN;
            break;
        }
      else
        switch (touches$1.getActive().length) {
          case 1:
            switch (this.touches.ONE) {
              case TOUCH_ACTIONS.ROTATE:
                if (!this.enableRotate) return;
                this._state = STATE.ROTATE;
                break;
              case TOUCH_ACTIONS.PAN:
                if (!this.enablePan) return;
                this._state = STATE.PAN;
                break;
              default:
                this._state = STATE.NONE;
            }
            break;
          case 2:
            switch (this.touches.TWO) {
              case TOUCH_ACTIONS.ZOOM_PAN:
                if (!this.enableZoom && !this.enablePan) return;
                ((this._state = STATE.ZOOM_PAN),
                  (this._multiTouchDistance = this._getTouchesDistance()),
                  this._multiTouchPosition.copy(this._getTouchesMiddle()));
                break;
              case TOUCH_ACTIONS.ZOOM_ROTATE:
                if (!this.enableZoom && !this.enableRotate) return;
                ((this._state = STATE.ZOOM_ROTATE),
                  (this._multiTouchDistance = this._getTouchesDistance()),
                  this._multiTouchPosition.copy(this._getTouchesMiddle()));
                break;
              default:
                this._state = STATE.NONE;
            }
            break;
          default:
            this._state = STATE.NONE;
        }
    }
    _touchDrag(e) {
      switch (this._state) {
        case STATE.ROTATE:
          if (!this.enableRotate) return;
          this._handleRotateMove(e);
          break;
        case STATE.ZOOM:
          if (!this.enableZoom) return;
          this._handleZoomMove(e);
          break;
        case STATE.PAN:
          if (!this.enablePan) return;
          this._handlePanMove(e);
          break;
        case STATE.ZOOM_PAN:
          if (!this.enableZoom && !this.enablePan) return;
          this._handleMultitouchMove();
          break;
        case STATE.ZOOM_ROTATE:
          if (!this.enableZoom && !this.enableRotate) return;
          this._handleMultitouchMove();
          break;
      }
    }
    _touchEnd(e) {
      this.touchResetPan
        ? (this._state = STATE.NONE)
        : e.input === "mouse"
          ? (this._state = STATE.NONE)
          : this._touchStart(e);
    }
    enable() {
      this._enabled ||
        ((this._enabled = !0),
        events$1.on("touch_start", this._touchStart, this),
        events$1.on("touch_drag", this._touchDrag, this),
        events$1.on("touch_end", this._touchEnd, this),
        events$1.on("touch2_start", this._touchStart, this),
        events$1.on("touch2_drag", this._touchDrag, this),
        events$1.on("touch2_end", this._touchEnd, this),
        events$1.on("wheel", this._wheel, this));
    }
    disable() {
      this._enabled &&
        ((this._enabled = !1),
        (this._state = STATE.NONE),
        events$1.off("touch_start", this._touchStart, this),
        events$1.off("touch_drag", this._touchDrag, this),
        events$1.off("touch_end", this._touchEnd, this),
        events$1.off("touch2_start", this._touchStart, this),
        events$1.off("touch2_drag", this._touchDrag, this),
        events$1.off("touch2_end", this._touchEnd, this),
        events$1.off("wheel", this._wheel, this));
    }
    dispose() {
      this.disable();
    }
  };
}
function orbitCamera$1(r = "perspective") {
  const e = baseCamera(r),
    i = orbitCamera(e);
  return new i();
}
class webglrenderer {
  constructor() {
    Ye(this, "active", !1);
    Ye(this, "webgl", null);
    Ye(this, "domElement", null);
    Ye(this, "info", null);
    Ye(this, "clearColor", new Color("#000000"));
    Ye(this, "clearAlpha", 1);
  }
  init({ shadowMap: e, shadowMapType: i } = {}) {
    ((this.webgl = new WebGLRenderer({
      alpha: !1,
      antialias: !1,
      stencil: !1,
      depth: !1,
    })),
      this.webgl.setClearColor(this.clearColor, this.clearAlpha),
      e === !0 &&
        ((this.webgl.shadowMap.enabled = !0),
        i && (this.webgl.shadowMap.type = i)),
      (this.domElement = this.webgl.domElement),
      (this.domElement.style.display = "block"),
      (this.domElement.style.position = "absolute"),
      (this.domElement.style.top = "0"),
      (this.domElement.style.left = "0"),
      (this.info = this.webgl.info),
      (this.webgl.debug.checkShaderErrors = !1),
      (this.webgl.capabilities.floatLinearFiltering = this.webgl.extensions.has(
        "OES_texture_float_linear",
      )),
      (this.webgl.capabilities.floatRenderTarget =
        this.checkFloatRenderTarget()));
  }
  checkFloatRenderTarget() {
    const e = new WebGLRenderTarget(1, 1, {
        minFilter: NearestFilter,
        magFilter: NearestFilter,
        type: FloatType,
      }),
      i = new Scene(),
      s = new ShaderMaterial({
        vertexShader: " void main() { gl_Position = vec4(position, 1.0); } ",
        fragmentShader:
          " void main() { gl_FragColor.rgb = vec3(0.0, 1.0 / 10.0, 1.0 / 20.0); gl_FragColor.a = 1.0; } ",
      });
    i.add(new Mesh(triangle$2, s));
    const a = this.webgl.getRenderTarget();
    (this.webgl.setRenderTarget(e),
      this.webgl.render(i, new OrthographicCamera(-1, 1, 1, -1, 0, 1)));
    const o = new Float32Array(4);
    return (
      this.webgl.readRenderTargetPixels(e, 0, 0, 1, 1, o),
      this.webgl.setRenderTarget(a),
      e.dispose(),
      s.dispose(),
      !(o[0] !== 0 || o[1] < 0.1 || o[2] < 0.05 || o[3] < 1)
    );
  }
  dispose() {
    (this.webgl.dispose(),
      (this.webgl = null),
      (this.domElement = null),
      (this.info = null));
  }
}
const webglRenderer = new webglrenderer(),
  uploadRT = new WebGLRenderTarget(1, 1, { type: HalfFloatType });
uploadRT.setSize = () => {};
uploadRT.dispose = () => {};
class scene extends Scene {
  constructor({
    customCamera: e = null,
    orbit: i = !1,
    cameraType: s = "perspective",
  } = {}) {
    super();
    const a = e || (i ? orbitCamera$1 : baseCamera$1);
    ((this.camera = a(s)),
      (this.composer = null),
      (this.matrixWorldAutoUpdate = !0),
      (this.matrixAutoUpdate = !1),
      (this.beforeRenderCbs = []),
      (this._textures = new Set()),
      (this.customUploadRT = null),
      (this.uploaded = new Promise((o) => {
        this._isUploaded = o;
      })),
      (this.ready = new Promise((o) => {
        this.isReady = o;
      }).then(() => {
        this._upload();
      })));
  }
  async _upload() {
    this.traverse((i) => {
      var s, a, o, l, c, h, d;
      i !== this &&
        ((i.__uploadVars = { cull: i.frustumCulled, visible: i.visible }),
        (i.frustumCulled = !1),
        (i.visible = !0),
        i.frustumCulled &&
          (i.boundingSphere === null
            ? (s = i.computeBoundingSphere) == null || s.call(i)
            : ((a = i.geometry) == null ? void 0 : a.boundingSphere) === null &&
              ((l = (o = i.geometry).computeBoundingSphere) == null ||
                l.call(o))),
        (c = i.material) != null &&
          c.isMaterial &&
          (i.material.uniforms &&
            Object.entries(i.material.uniforms).forEach(([p, f]) => {
              var _;
              (_ = f.value) != null &&
                _.isTexture &&
                f.value._loaded &&
                this._textures.add(f.value);
            }),
          Object.entries(i.material).forEach(([p, f]) => {
            f != null && f.isTexture && f._loaded && this._textures.add(f);
          }),
          (i.__uploadVars.materialVisible = i.material.visible),
          (i.__uploadVars.depthMaterialVisible =
            (h = i.customDepthMaterial) == null ? void 0 : h.visible),
          (i.__uploadVars.distanceMaterialVisible =
            (d = i.customDistanceMaterial) == null ? void 0 : d.visible),
          (i.material.visible = !0),
          i.customDepthMaterial && (i.customDepthMaterial.visible = !0),
          i.customDistanceMaterial && (i.customDistanceMaterial.visible = !0)));
    });
    const e = [];
    (webglRenderer.webgl.setRenderTarget(this.customUploadRT || uploadRT),
      webglRenderer.webgl.compile(this, this.camera),
      this._textures.size > 0 &&
        e.push(
          ...Array.from(this._textures).map((i) =>
            i._loaded.then(() => webglRenderer.webgl.initTexture(i)),
          ),
        ),
      await Promise.all(e),
      webglRenderer.webgl.setRenderTarget(this.customUploadRT || uploadRT),
      webglRenderer.webgl.render(this, this.camera),
      this.traverse((i) => {
        var s;
        i === this ||
          !i.__uploadVars ||
          ((i.frustumCulled = i.__uploadVars.cull),
          (i.visible = i.__uploadVars.visible),
          (s = i.material) != null &&
            s.isMaterial &&
            ((i.material.visible = i.__uploadVars.materialVisible),
            i.customDepthMaterial &&
              (i.customDepthMaterial.visible =
                i.__uploadVars.depthMaterialVisible),
            i.customDistanceMaterial &&
              (i.customDistanceMaterial.visible =
                i.__uploadVars.distanceMaterialVisible)),
          delete i.__uploadVars);
      }),
      this._isUploaded());
  }
  debug() {
    gui$1.add(this);
  }
  updateMatrixWorld(e) {
    (super.updateMatrixWorld(e),
      !miscutils.hasRunThisFrame(this) &&
        (this.camera._resize(),
        this.camera._update(),
        this.camera.updateMatrixWorld(),
        this.beforeRenderCbs.forEach((i) => i())));
  }
  dispose() {
    var e, i, s, a;
    ((this.composer = null),
      (this.beforeRenderCbs = []),
      this.camera &&
        ((i = (e = this.camera).dispose) == null || i.call(e),
        (this.camera = null)),
      this.customUploadRT &&
        ((a = (s = this.customUploadRT).dispose) == null || a.call(s),
        (this.customUploadRT = null)),
      this._textures &&
        (this._textures.forEach((o) => {
          var l;
          return (l = o == null ? void 0 : o.dispose) == null
            ? void 0
            : l.call(o);
        }),
        this._textures.clear(),
        (this._textures = null)),
      this.traverse((o) => {
        var l, c, h, d, p, f, _, x;
        ((c = (l = o.geometry) == null ? void 0 : l.dispose) == null ||
          c.call(l),
          (d = (h = o.skeleton) == null ? void 0 : h.dispose) == null ||
            d.call(h),
          (p = o.material) != null &&
            p.isMaterial &&
            (o.material.uniforms
              ? Object.entries(o.material.uniforms).forEach(([b, T]) => {
                  var M, w, D;
                  (M = T.value) != null &&
                    M.isTexture &&
                    ((D = (w = T.value).dispose) == null || D.call(w));
                })
              : Object.entries(o.material).forEach(([b, T]) => {
                  var M;
                  T != null &&
                    T.isTexture &&
                    ((M = T.dispose) == null || M.call(T));
                }),
            (_ = (f = o.material).dispose) == null || _.call(f)),
          o !== this && ((x = o.dispose) == null || x.call(o)));
      }),
      this.clear());
  }
}
const uniforms$1 = {
    resolution: { value: new Vector2(2, 2), global: !0 },
    resolutionUI: { value: new Vector2(2, 2), global: !0 },
    aspect: { value: 1, global: !0 },
    time: { value: 0, global: !0 },
    dtRatio: { value: 1, global: !0 },
  },
  UBO = new UniformsGroup();
UBO.setName("Global");
UBO.add(uniforms$1.resolution);
UBO.add(uniforms$1.resolutionUI);
UBO.add(uniforms$1.aspect);
UBO.add(uniforms$1.time);
UBO.add(uniforms$1.dtRatio);
const CopyShader = {
  name: "CopyShader",
  uniforms: { tDiffuse: { value: null }, opacity: { value: 1 } },
  vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`,
};
let ShaderPass$1 = class extends Pass$1 {
    constructor(e, i = "tDiffuse") {
      (super(),
        (this.textureID = i),
        (this.uniforms = null),
        (this.material = null),
        e instanceof ShaderMaterial
          ? ((this.uniforms = e.uniforms), (this.material = e))
          : e &&
            ((this.uniforms = UniformsUtils.clone(e.uniforms)),
            (this.material = new ShaderMaterial({
              name: e.name !== void 0 ? e.name : "unspecified",
              defines: Object.assign({}, e.defines),
              uniforms: this.uniforms,
              vertexShader: e.vertexShader,
              fragmentShader: e.fragmentShader,
            }))),
        (this._fsQuad = new FullScreenQuad(this.material)));
    }
    render(e, i, s) {
      (this.uniforms[this.textureID] &&
        (this.uniforms[this.textureID].value = s.texture),
        (this._fsQuad.material = this.material),
        this.renderToScreen
          ? (e.setRenderTarget(null), this._fsQuad.render(e))
          : (e.setRenderTarget(i),
            this.clear &&
              e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil),
            this._fsQuad.render(e)));
    }
    dispose() {
      (this.material.dispose(), this._fsQuad.dispose());
    }
  },
  MaskPass$1 = class extends Pass$1 {
    constructor(e, i) {
      (super(),
        (this.scene = e),
        (this.camera = i),
        (this.clear = !0),
        (this.needsSwap = !1),
        (this.inverse = !1));
    }
    render(e, i, s) {
      const a = e.getContext(),
        o = e.state;
      (o.buffers.color.setMask(!1),
        o.buffers.depth.setMask(!1),
        o.buffers.color.setLocked(!0),
        o.buffers.depth.setLocked(!0));
      let l, c;
      (this.inverse ? ((l = 0), (c = 1)) : ((l = 1), (c = 0)),
        o.buffers.stencil.setTest(!0),
        o.buffers.stencil.setOp(a.REPLACE, a.REPLACE, a.REPLACE),
        o.buffers.stencil.setFunc(a.ALWAYS, l, 4294967295),
        o.buffers.stencil.setClear(c),
        o.buffers.stencil.setLocked(!0),
        e.setRenderTarget(s),
        this.clear && e.clear(),
        e.render(this.scene, this.camera),
        e.setRenderTarget(i),
        this.clear && e.clear(),
        e.render(this.scene, this.camera),
        o.buffers.color.setLocked(!1),
        o.buffers.depth.setLocked(!1),
        o.buffers.color.setMask(!0),
        o.buffers.depth.setMask(!0),
        o.buffers.stencil.setLocked(!1),
        o.buffers.stencil.setFunc(a.EQUAL, 1, 4294967295),
        o.buffers.stencil.setOp(a.KEEP, a.KEEP, a.KEEP),
        o.buffers.stencil.setLocked(!0));
    }
  },
  ClearMaskPass$1 = class extends Pass$1 {
    constructor() {
      (super(), (this.needsSwap = !1));
    }
    render(e) {
      (e.state.buffers.stencil.setLocked(!1),
        e.state.buffers.stencil.setTest(!1));
    }
  },
  EffectComposer$1 = class {
    constructor(e, i) {
      if (
        ((this.renderer = e),
        (this._pixelRatio = e.getPixelRatio()),
        i === void 0)
      ) {
        const s = e.getSize(new Vector2());
        ((this._width = s.width),
          (this._height = s.height),
          (i = new WebGLRenderTarget(
            this._width * this._pixelRatio,
            this._height * this._pixelRatio,
            { type: HalfFloatType },
          )),
          (i.texture.name = "EffectComposer.rt1"));
      } else ((this._width = i.width), (this._height = i.height));
      ((this.renderTarget1 = i),
        (this.renderTarget2 = i.clone()),
        (this.renderTarget2.texture.name = "EffectComposer.rt2"),
        (this.writeBuffer = this.renderTarget1),
        (this.readBuffer = this.renderTarget2),
        (this.renderToScreen = !0),
        (this.passes = []),
        (this.copyPass = new ShaderPass$1(CopyShader)),
        (this.copyPass.material.blending = NoBlending),
        (this.clock = new Clock()));
    }
    swapBuffers() {
      const e = this.readBuffer;
      ((this.readBuffer = this.writeBuffer), (this.writeBuffer = e));
    }
    addPass(e) {
      (this.passes.push(e),
        e.setSize(
          this._width * this._pixelRatio,
          this._height * this._pixelRatio,
        ));
    }
    insertPass(e, i) {
      (this.passes.splice(i, 0, e),
        e.setSize(
          this._width * this._pixelRatio,
          this._height * this._pixelRatio,
        ));
    }
    removePass(e) {
      const i = this.passes.indexOf(e);
      i !== -1 && this.passes.splice(i, 1);
    }
    isLastEnabledPass(e) {
      for (let i = e + 1; i < this.passes.length; i++)
        if (this.passes[i].enabled) return !1;
      return !0;
    }
    render(e) {
      e === void 0 && (e = this.clock.getDelta());
      const i = this.renderer.getRenderTarget();
      let s = !1;
      for (let a = 0, o = this.passes.length; a < o; a++) {
        const l = this.passes[a];
        if (l.enabled !== !1) {
          if (
            ((l.renderToScreen =
              this.renderToScreen && this.isLastEnabledPass(a)),
            l.render(this.renderer, this.writeBuffer, this.readBuffer, e, s),
            l.needsSwap)
          ) {
            if (s) {
              const c = this.renderer.getContext(),
                h = this.renderer.state.buffers.stencil;
              (h.setFunc(c.NOTEQUAL, 1, 4294967295),
                this.copyPass.render(
                  this.renderer,
                  this.writeBuffer,
                  this.readBuffer,
                  e,
                ),
                h.setFunc(c.EQUAL, 1, 4294967295));
            }
            this.swapBuffers();
          }
          MaskPass$1 !== void 0 &&
            (l instanceof MaskPass$1
              ? (s = !0)
              : l instanceof ClearMaskPass$1 && (s = !1));
        }
      }
      this.renderer.setRenderTarget(i);
    }
    reset(e) {
      if (e === void 0) {
        const i = this.renderer.getSize(new Vector2());
        ((this._pixelRatio = this.renderer.getPixelRatio()),
          (this._width = i.width),
          (this._height = i.height),
          (e = this.renderTarget1.clone()),
          e.setSize(
            this._width * this._pixelRatio,
            this._height * this._pixelRatio,
          ));
      }
      (this.renderTarget1.dispose(),
        this.renderTarget2.dispose(),
        (this.renderTarget1 = e),
        (this.renderTarget2 = e.clone()),
        (this.writeBuffer = this.renderTarget1),
        (this.readBuffer = this.renderTarget2));
    }
    setSize(e, i) {
      ((this._width = e), (this._height = i));
      const s = this._width * this._pixelRatio,
        a = this._height * this._pixelRatio;
      (this.renderTarget1.setSize(s, a), this.renderTarget2.setSize(s, a));
      for (let o = 0; o < this.passes.length; o++) this.passes[o].setSize(s, a);
    }
    setPixelRatio(e) {
      ((this._pixelRatio = e), this.setSize(this._width, this._height));
    }
    dispose() {
      (this.renderTarget1.dispose(),
        this.renderTarget2.dispose(),
        this.copyPass.dispose());
    }
  };
class effectComposerExtended extends EffectComposer$1 {
  constructor({
    renderer: e = webglRenderer.webgl,
    renderTarget: i = void 0,
    autoResize: s = !0,
    renderToScreen: a = !1,
    depthTexture: o = !1,
    scene: l = null,
  } = {}) {
    (super(e, i),
      (this.renderToScreen = a),
      o &&
        ((this.writeBuffer.depthTexture = new DepthTexture()),
        (this.readBuffer.depthTexture = new DepthTexture())),
      webglRenderer.webgl.initRenderTarget(this.writeBuffer),
      webglRenderer.webgl.initRenderTarget(this.readBuffer),
      s && (this._autoResize(), events$1.on("resize", this._autoResize, this)),
      l != null &&
        l.camera &&
        (this.addPass(new RenderPass$1(l, l.camera)), (l.composer = this)));
  }
  _autoResize() {
    this.setSize(uniforms$1.resolution.value.x, uniforms$1.resolution.value.y);
  }
  addPass(e) {
    var i;
    (super.addPass(e),
      (i = e.scene) != null && i.camera && (e.scene.composer = this),
      this.passes.sort((s, a) => {
        const o = [s, a].map((l) => (l.isGammaCorrectionPass ? 1 : 0));
        return o[0] - o[1];
      }));
  }
  dispose() {
    (events$1.off("resize", this._autoResize, this),
      this.passes.forEach((e) => {
        var i, s, a;
        ((s = (i = e.scene) == null ? void 0 : i.dispose) == null || s.call(i),
          (a = e.dispose) == null || a.call(e));
      }),
      (this.passes = []),
      super.dispose());
  }
}
var MILLISECONDS_TO_SECONDS = 1 / 1e3,
  SECONDS_TO_MILLISECONDS = 1e3,
  Timer = class {
    constructor() {
      ((this.startTime = performance.now()),
        (this.previousTime = 0),
        (this.currentTime = 0),
        (this._delta = 0),
        (this._elapsed = 0),
        (this._fixedDelta = 1e3 / 60),
        (this.timescale = 1),
        (this.useFixedDelta = !1),
        (this._autoReset = !1));
    }
    get autoReset() {
      return this._autoReset;
    }
    set autoReset(r) {
      typeof document < "u" &&
        document.hidden !== void 0 &&
        (r
          ? document.addEventListener("visibilitychange", this)
          : document.removeEventListener("visibilitychange", this),
        (this._autoReset = r));
    }
    get delta() {
      return this._delta * MILLISECONDS_TO_SECONDS;
    }
    get fixedDelta() {
      return this._fixedDelta * MILLISECONDS_TO_SECONDS;
    }
    set fixedDelta(r) {
      this._fixedDelta = r * SECONDS_TO_MILLISECONDS;
    }
    get elapsed() {
      return this._elapsed * MILLISECONDS_TO_SECONDS;
    }
    update(r) {
      (this.useFixedDelta
        ? (this._delta = this.fixedDelta)
        : ((this.previousTime = this.currentTime),
          (this.currentTime =
            (r !== void 0 ? r : performance.now()) - this.startTime),
          (this._delta = this.currentTime - this.previousTime)),
        (this._delta *= this.timescale),
        (this._elapsed += this._delta));
    }
    reset() {
      ((this._delta = 0),
        (this._elapsed = 0),
        (this.currentTime = performance.now() - this.startTime));
    }
    getDelta() {
      return this.delta;
    }
    getElapsed() {
      return this.elapsed;
    }
    handleEvent(r) {
      document.hidden ||
        (this.currentTime = performance.now() - this.startTime);
    }
    dispose() {
      this.autoReset = !1;
    }
  },
  fullscreenGeometry = (() => {
    const r = new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]),
      e = new Float32Array([0, 0, 2, 0, 0, 2]),
      i = new BufferGeometry();
    return (
      i.setAttribute("position", new BufferAttribute(r, 3)),
      i.setAttribute("uv", new BufferAttribute(e, 2)),
      i
    );
  })(),
  Pass = class ka {
    static get fullscreenGeometry() {
      return fullscreenGeometry;
    }
    constructor(e = "Pass", i = new Scene(), s = new Camera()) {
      ((this.name = e),
        (this.renderer = null),
        (this.scene = i),
        (this.camera = s),
        (this.screen = null),
        (this.rtt = !0),
        (this.needsSwap = !0),
        (this.needsDepthTexture = !1),
        (this.enabled = !0));
    }
    get renderToScreen() {
      return !this.rtt;
    }
    set renderToScreen(e) {
      if (this.rtt === e) {
        const i = this.fullscreenMaterial;
        (i !== null && (i.needsUpdate = !0), (this.rtt = !e));
      }
    }
    set mainScene(e) {}
    set mainCamera(e) {}
    setRenderer(e) {
      this.renderer = e;
    }
    isEnabled() {
      return this.enabled;
    }
    setEnabled(e) {
      this.enabled = e;
    }
    get fullscreenMaterial() {
      return this.screen !== null ? this.screen.material : null;
    }
    set fullscreenMaterial(e) {
      let i = this.screen;
      i !== null
        ? (i.material = e)
        : ((i = new Mesh(ka.fullscreenGeometry, e)),
          (i.frustumCulled = !1),
          this.scene === null && (this.scene = new Scene()),
          this.scene.add(i),
          (this.screen = i));
    }
    getFullscreenMaterial() {
      return this.fullscreenMaterial;
    }
    setFullscreenMaterial(e) {
      this.fullscreenMaterial = e;
    }
    getDepthTexture() {
      return null;
    }
    setDepthTexture(e, i = BasicDepthPacking) {}
    render(e, i, s, a, o) {
      throw new Error("Render method not implemented!");
    }
    setSize(e, i) {}
    initialize(e, i, s) {}
    dispose() {
      for (const e of Object.keys(this)) {
        const i = this[e];
        (i instanceof WebGLRenderTarget ||
          i instanceof Material ||
          i instanceof Texture ||
          i instanceof ka) &&
          this[e].dispose();
      }
      this.fullscreenMaterial !== null && this.fullscreenMaterial.dispose();
    }
  },
  ClearMaskPass = class extends Pass {
    constructor() {
      (super("ClearMaskPass", null, null), (this.needsSwap = !1));
    }
    render(r, e, i, s, a) {
      const o = r.state.buffers.stencil;
      (o.setLocked(!1), o.setTest(!1));
    }
  },
  copy_default = `#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
uniform float opacity;varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);gl_FragColor=opacity*texel;
#include <colorspace_fragment>
#include <dithering_fragment>
}`,
  common_default =
    "varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}",
  CopyMaterial = class extends ShaderMaterial {
    constructor() {
      super({
        name: "CopyMaterial",
        uniforms: { inputBuffer: new Uniform(null), opacity: new Uniform(1) },
        blending: NoBlending,
        toneMapped: !1,
        depthWrite: !1,
        depthTest: !1,
        fragmentShader: copy_default,
        vertexShader: common_default,
      });
    }
    set inputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    setInputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    getOpacity(r) {
      return this.uniforms.opacity.value;
    }
    setOpacity(r) {
      this.uniforms.opacity.value = r;
    }
  },
  CopyPass = class extends Pass {
    constructor(r, e = !0) {
      (super("CopyPass"),
        (this.fullscreenMaterial = new CopyMaterial()),
        (this.needsSwap = !1),
        (this.renderTarget = r),
        r === void 0 &&
          ((this.renderTarget = new WebGLRenderTarget(1, 1, {
            minFilter: LinearFilter,
            magFilter: LinearFilter,
            stencilBuffer: !1,
            depthBuffer: !1,
          })),
          (this.renderTarget.texture.name = "CopyPass.Target")),
        (this.autoResize = e));
    }
    get resize() {
      return this.autoResize;
    }
    set resize(r) {
      this.autoResize = r;
    }
    get texture() {
      return this.renderTarget.texture;
    }
    getTexture() {
      return this.renderTarget.texture;
    }
    setAutoResizeEnabled(r) {
      this.autoResize = r;
    }
    render(r, e, i, s, a) {
      ((this.fullscreenMaterial.inputBuffer = e.texture),
        r.setRenderTarget(this.renderToScreen ? null : this.renderTarget),
        r.render(this.scene, this.camera));
    }
    setSize(r, e) {
      this.autoResize && this.renderTarget.setSize(r, e);
    }
    initialize(r, e, i) {
      i !== void 0 &&
        ((this.renderTarget.texture.type = i),
        i !== UnsignedByteType
          ? (this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1")
          : r !== null &&
            r.outputColorSpace === SRGBColorSpace &&
            (this.renderTarget.texture.colorSpace = SRGBColorSpace));
    }
  },
  color = new Color(),
  ClearPass = class extends Pass {
    constructor(r = !0, e = !0, i = !1) {
      (super("ClearPass", null, null),
        (this.needsSwap = !1),
        (this.color = r),
        (this.depth = e),
        (this.stencil = i),
        (this.overrideClearColor = null),
        (this.overrideClearAlpha = -1));
    }
    setClearFlags(r, e, i) {
      ((this.color = r), (this.depth = e), (this.stencil = i));
    }
    getOverrideClearColor() {
      return this.overrideClearColor;
    }
    setOverrideClearColor(r) {
      this.overrideClearColor = r;
    }
    getOverrideClearAlpha() {
      return this.overrideClearAlpha;
    }
    setOverrideClearAlpha(r) {
      this.overrideClearAlpha = r;
    }
    render(r, e, i, s, a) {
      const o = this.overrideClearColor,
        l = this.overrideClearAlpha,
        c = r.getClearAlpha(),
        h = o !== null,
        d = l >= 0;
      (h
        ? (r.getClearColor(color), r.setClearColor(o, d ? l : c))
        : d && r.setClearAlpha(l),
        r.setRenderTarget(this.renderToScreen ? null : e),
        r.clear(this.color, this.depth, this.stencil),
        h ? r.setClearColor(color, c) : d && r.setClearAlpha(c));
    }
  },
  MaskPass = class extends Pass {
    constructor(r, e) {
      (super("MaskPass", r, e),
        (this.needsSwap = !1),
        (this.clearPass = new ClearPass(!1, !1, !0)),
        (this.inverse = !1));
    }
    set mainScene(r) {
      this.scene = r;
    }
    set mainCamera(r) {
      this.camera = r;
    }
    get inverted() {
      return this.inverse;
    }
    set inverted(r) {
      this.inverse = r;
    }
    get clear() {
      return this.clearPass.enabled;
    }
    set clear(r) {
      this.clearPass.enabled = r;
    }
    getClearPass() {
      return this.clearPass;
    }
    isInverted() {
      return this.inverted;
    }
    setInverted(r) {
      this.inverted = r;
    }
    render(r, e, i, s, a) {
      const o = r.getContext(),
        l = r.state.buffers,
        c = this.scene,
        h = this.camera,
        d = this.clearPass,
        p = this.inverted ? 0 : 1,
        f = 1 - p;
      (l.color.setMask(!1),
        l.depth.setMask(!1),
        l.color.setLocked(!0),
        l.depth.setLocked(!0),
        l.stencil.setTest(!0),
        l.stencil.setOp(o.REPLACE, o.REPLACE, o.REPLACE),
        l.stencil.setFunc(o.ALWAYS, p, 4294967295),
        l.stencil.setClear(f),
        l.stencil.setLocked(!0),
        this.clearPass.enabled &&
          (this.renderToScreen
            ? d.render(r, null)
            : (d.render(r, e), d.render(r, i))),
        this.renderToScreen
          ? (r.setRenderTarget(null), r.render(c, h))
          : (r.setRenderTarget(e),
            r.render(c, h),
            r.setRenderTarget(i),
            r.render(c, h)),
        l.color.setLocked(!1),
        l.depth.setLocked(!1),
        l.stencil.setLocked(!1),
        l.stencil.setFunc(o.EQUAL, 1, 4294967295),
        l.stencil.setOp(o.KEEP, o.KEEP, o.KEEP),
        l.stencil.setLocked(!0));
    }
  },
  EffectComposer = class {
    constructor(
      r = null,
      {
        depthBuffer: e = !0,
        stencilBuffer: i = !1,
        multisampling: s = 0,
        frameBufferType: a,
      } = {},
    ) {
      ((this.renderer = null),
        (this.inputBuffer = this.createBuffer(e, i, a, s)),
        (this.outputBuffer = this.inputBuffer.clone()),
        (this.copyPass = new CopyPass()),
        (this.depthTexture = null),
        (this.passes = []),
        (this.timer = new Timer()),
        (this.autoRenderToScreen = !0),
        this.setRenderer(r));
    }
    get multisampling() {
      return this.inputBuffer.samples || 0;
    }
    set multisampling(r) {
      const e = this.inputBuffer,
        i = this.multisampling;
      i > 0 && r > 0
        ? ((this.inputBuffer.samples = r),
          (this.outputBuffer.samples = r),
          this.inputBuffer.dispose(),
          this.outputBuffer.dispose())
        : i !== r &&
          (this.inputBuffer.dispose(),
          this.outputBuffer.dispose(),
          (this.inputBuffer = this.createBuffer(
            e.depthBuffer,
            e.stencilBuffer,
            e.texture.type,
            r,
          )),
          (this.inputBuffer.depthTexture = this.depthTexture),
          (this.outputBuffer = this.inputBuffer.clone()));
    }
    getTimer() {
      return this.timer;
    }
    getRenderer() {
      return this.renderer;
    }
    setRenderer(r) {
      if (((this.renderer = r), r !== null)) {
        const e = r.getSize(new Vector2()),
          i = r.getContext().getContextAttributes().alpha,
          s = this.inputBuffer.texture.type;
        (s === UnsignedByteType &&
          r.outputColorSpace === SRGBColorSpace &&
          ((this.inputBuffer.texture.colorSpace = SRGBColorSpace),
          (this.outputBuffer.texture.colorSpace = SRGBColorSpace),
          this.inputBuffer.dispose(),
          this.outputBuffer.dispose()),
          (r.autoClear = !1),
          this.setSize(e.width, e.height));
        for (const a of this.passes) a.initialize(r, i, s);
      }
    }
    replaceRenderer(r, e = !0) {
      const i = this.renderer,
        s = i.domElement.parentNode;
      return (
        this.setRenderer(r),
        e &&
          s !== null &&
          (s.removeChild(i.domElement), s.appendChild(r.domElement)),
        i
      );
    }
    createDepthTexture() {
      const r = (this.depthTexture = new DepthTexture());
      return (
        (this.inputBuffer.depthTexture = r),
        this.inputBuffer.dispose(),
        this.inputBuffer.stencilBuffer
          ? ((r.format = DepthStencilFormat), (r.type = UnsignedInt248Type))
          : (r.type = UnsignedIntType),
        r
      );
    }
    deleteDepthTexture() {
      if (this.depthTexture !== null) {
        (this.depthTexture.dispose(),
          (this.depthTexture = null),
          (this.inputBuffer.depthTexture = null),
          this.inputBuffer.dispose());
        for (const r of this.passes) r.setDepthTexture(null);
      }
    }
    createBuffer(r, e, i, s) {
      const a = this.renderer,
        o = a === null ? new Vector2() : a.getDrawingBufferSize(new Vector2()),
        l = {
          minFilter: LinearFilter,
          magFilter: LinearFilter,
          stencilBuffer: e,
          depthBuffer: r,
          type: i,
        },
        c = new WebGLRenderTarget(o.width, o.height, l);
      return (
        s > 0 && ((c.ignoreDepthForMultisampleCopy = !1), (c.samples = s)),
        i === UnsignedByteType &&
          a !== null &&
          a.outputColorSpace === SRGBColorSpace &&
          (c.texture.colorSpace = SRGBColorSpace),
        (c.texture.name = "EffectComposer.Buffer"),
        (c.texture.generateMipmaps = !1),
        c
      );
    }
    setMainScene(r) {
      for (const e of this.passes) e.mainScene = r;
    }
    setMainCamera(r) {
      for (const e of this.passes) e.mainCamera = r;
    }
    addPass(r, e) {
      const i = this.passes,
        s = this.renderer,
        a = s.getDrawingBufferSize(new Vector2()),
        o = s.getContext().getContextAttributes().alpha,
        l = this.inputBuffer.texture.type;
      if (
        (r.setRenderer(s),
        r.setSize(a.width, a.height),
        r.initialize(s, o, l),
        this.autoRenderToScreen &&
          (i.length > 0 && (i[i.length - 1].renderToScreen = !1),
          r.renderToScreen && (this.autoRenderToScreen = !1)),
        e !== void 0 ? i.splice(e, 0, r) : i.push(r),
        this.autoRenderToScreen && (i[i.length - 1].renderToScreen = !0),
        r.needsDepthTexture || this.depthTexture !== null)
      )
        if (this.depthTexture === null) {
          const c = this.createDepthTexture();
          for (r of i) r.setDepthTexture(c);
        } else r.setDepthTexture(this.depthTexture);
    }
    removePass(r) {
      const e = this.passes,
        i = e.indexOf(r);
      if (i !== -1 && e.splice(i, 1).length > 0) {
        if (this.depthTexture !== null) {
          const o = (c, h) => c || h.needsDepthTexture;
          e.reduce(o, !1) ||
            (r.getDepthTexture() === this.depthTexture &&
              r.setDepthTexture(null),
            this.deleteDepthTexture());
        }
        this.autoRenderToScreen &&
          i === e.length &&
          ((r.renderToScreen = !1),
          e.length > 0 && (e[e.length - 1].renderToScreen = !0));
      }
    }
    removeAllPasses() {
      const r = this.passes;
      (this.deleteDepthTexture(),
        r.length > 0 &&
          (this.autoRenderToScreen && (r[r.length - 1].renderToScreen = !1),
          (this.passes = [])));
    }
    render(r) {
      const e = this.renderer,
        i = this.copyPass;
      let s = this.inputBuffer,
        a = this.outputBuffer,
        o = !1,
        l,
        c,
        h;
      r === void 0 && (this.timer.update(), (r = this.timer.getDelta()));
      for (const d of this.passes)
        d.enabled &&
          (d.render(e, s, a, r, o),
          d.needsSwap &&
            (o &&
              ((i.renderToScreen = d.renderToScreen),
              (l = e.getContext()),
              (c = e.state.buffers.stencil),
              c.setFunc(l.NOTEQUAL, 1, 4294967295),
              i.render(e, s, a, r, o),
              c.setFunc(l.EQUAL, 1, 4294967295)),
            (h = s),
            (s = a),
            (a = h)),
          d instanceof MaskPass
            ? (o = !0)
            : d instanceof ClearMaskPass && (o = !1));
    }
    setSize(r, e, i) {
      const s = this.renderer,
        a = s.getSize(new Vector2());
      ((r === void 0 || e === void 0) && ((r = a.width), (e = a.height)),
        (a.width !== r || a.height !== e) && s.setSize(r, e, i));
      const o = s.getDrawingBufferSize(new Vector2());
      (this.inputBuffer.setSize(o.width, o.height),
        this.outputBuffer.setSize(o.width, o.height));
      for (const l of this.passes) l.setSize(o.width, o.height);
    }
    reset() {
      (this.dispose(), (this.autoRenderToScreen = !0));
    }
    dispose() {
      for (const r of this.passes) r.dispose();
      ((this.passes = []),
        this.inputBuffer !== null && this.inputBuffer.dispose(),
        this.outputBuffer !== null && this.outputBuffer.dispose(),
        this.deleteDepthTexture(),
        this.copyPass.dispose(),
        this.timer.dispose(),
        Pass.fullscreenGeometry.dispose());
    }
  },
  EffectAttribute = { NONE: 0, DEPTH: 1, CONVOLUTION: 2 },
  EffectShaderSection = {
    FRAGMENT_HEAD: "FRAGMENT_HEAD",
    FRAGMENT_MAIN_UV: "FRAGMENT_MAIN_UV",
    FRAGMENT_MAIN_IMAGE: "FRAGMENT_MAIN_IMAGE",
    VERTEX_HEAD: "VERTEX_HEAD",
    VERTEX_MAIN_SUPPORT: "VERTEX_MAIN_SUPPORT",
  },
  EffectShaderData = class {
    constructor() {
      ((this.shaderParts = new Map([
        [EffectShaderSection.FRAGMENT_HEAD, null],
        [EffectShaderSection.FRAGMENT_MAIN_UV, null],
        [EffectShaderSection.FRAGMENT_MAIN_IMAGE, null],
        [EffectShaderSection.VERTEX_HEAD, null],
        [EffectShaderSection.VERTEX_MAIN_SUPPORT, null],
      ])),
        (this.defines = new Map()),
        (this.uniforms = new Map()),
        (this.blendModes = new Map()),
        (this.extensions = new Set()),
        (this.attributes = EffectAttribute.NONE),
        (this.varyings = new Set()),
        (this.uvTransformation = !1),
        (this.readDepth = !1),
        (this.colorSpace = LinearSRGBColorSpace));
    }
  };
function getCoefficients(r) {
  let e;
  if (r === 0) e = new Float64Array(0);
  else if (r === 1) e = new Float64Array([1]);
  else if (r > 1) {
    let i = new Float64Array(r),
      s = new Float64Array(r);
    for (let a = 1; a <= r; ++a) {
      for (let o = 0; o < a; ++o)
        s[o] = o === 0 || o === a - 1 ? 1 : i[o - 1] + i[o];
      ((e = s), (s = i), (i = e));
    }
  }
  return e;
}
var GaussKernel = class {
    constructor(r, e = 2) {
      ((this.weights = null),
        (this.offsets = null),
        (this.linearWeights = null),
        (this.linearOffsets = null),
        this.generate(r, e));
    }
    get steps() {
      return this.offsets === null ? 0 : this.offsets.length;
    }
    get linearSteps() {
      return this.linearOffsets === null ? 0 : this.linearOffsets.length;
    }
    generate(r, e) {
      if (r < 3 || r > 1020)
        throw new Error("The kernel size must be in the range [3, 1020]");
      const i = r + e * 2,
        s = e > 0 ? getCoefficients(i).slice(e, -e) : getCoefficients(i),
        a = Math.floor((s.length - 1) / 2),
        o = s.reduce((f, _) => f + _, 0),
        l = s.slice(a),
        c = [...Array(a + 1).keys()],
        h = new Float64Array(Math.floor(c.length / 2)),
        d = new Float64Array(h.length);
      h[0] = l[0] / o;
      for (let f = 1, _ = 1, x = c.length - 1; f < x; f += 2, ++_) {
        const b = c[f],
          T = c[f + 1],
          M = l[f],
          w = l[f + 1],
          D = M + w,
          R = (b * M + T * w) / D;
        ((h[_] = D / o), (d[_] = R));
      }
      for (let f = 0, _ = l.length, x = 1 / o; f < _; ++f) l[f] *= x;
      const p = (h.reduce((f, _) => f + _, 0) - h[0] * 0.5) * 2;
      if (p !== 0)
        for (let f = 0, _ = h.length, x = 1 / p; f < _; ++f) h[f] *= x;
      ((this.offsets = c),
        (this.weights = l),
        (this.linearOffsets = d),
        (this.linearWeights = h));
    }
  },
  workaroundEnabled = !1,
  OverrideMaterialManager = class {
    constructor(r = null) {
      ((this.originalMaterials = new Map()),
        (this.material = null),
        (this.materials = null),
        (this.materialsBackSide = null),
        (this.materialsDoubleSide = null),
        (this.materialsFlatShaded = null),
        (this.materialsFlatShadedBackSide = null),
        (this.materialsFlatShadedDoubleSide = null),
        this.setMaterial(r),
        (this.meshCount = 0),
        (this.replaceMaterial = (e) => {
          if (e.isMesh) {
            let i;
            if (e.material.flatShading)
              switch (e.material.side) {
                case DoubleSide:
                  i = this.materialsFlatShadedDoubleSide;
                  break;
                case BackSide:
                  i = this.materialsFlatShadedBackSide;
                  break;
                default:
                  i = this.materialsFlatShaded;
                  break;
              }
            else
              switch (e.material.side) {
                case DoubleSide:
                  i = this.materialsDoubleSide;
                  break;
                case BackSide:
                  i = this.materialsBackSide;
                  break;
                default:
                  i = this.materials;
                  break;
              }
            (this.originalMaterials.set(e, e.material),
              e.isSkinnedMesh
                ? (e.material = i[2])
                : e.isInstancedMesh
                  ? (e.material = i[1])
                  : (e.material = i[0]),
              ++this.meshCount);
          }
        }));
    }
    cloneMaterial(r) {
      if (!(r instanceof ShaderMaterial)) return r.clone();
      const e = r.uniforms,
        i = new Map();
      for (const a in e) {
        const o = e[a].value;
        o.isRenderTargetTexture && ((e[a].value = null), i.set(a, o));
      }
      const s = r.clone();
      for (const a of i)
        ((e[a[0]].value = a[1]), (s.uniforms[a[0]].value = a[1]));
      return s;
    }
    setMaterial(r) {
      if ((this.disposeMaterials(), (this.material = r), r !== null)) {
        const e = (this.materials = [
          this.cloneMaterial(r),
          this.cloneMaterial(r),
          this.cloneMaterial(r),
        ]);
        for (const i of e)
          ((i.uniforms = Object.assign({}, r.uniforms)), (i.side = FrontSide));
        ((e[2].skinning = !0),
          (this.materialsBackSide = e.map((i) => {
            const s = this.cloneMaterial(i);
            return (
              (s.uniforms = Object.assign({}, r.uniforms)),
              (s.side = BackSide),
              s
            );
          })),
          (this.materialsDoubleSide = e.map((i) => {
            const s = this.cloneMaterial(i);
            return (
              (s.uniforms = Object.assign({}, r.uniforms)),
              (s.side = DoubleSide),
              s
            );
          })),
          (this.materialsFlatShaded = e.map((i) => {
            const s = this.cloneMaterial(i);
            return (
              (s.uniforms = Object.assign({}, r.uniforms)),
              (s.flatShading = !0),
              s
            );
          })),
          (this.materialsFlatShadedBackSide = e.map((i) => {
            const s = this.cloneMaterial(i);
            return (
              (s.uniforms = Object.assign({}, r.uniforms)),
              (s.flatShading = !0),
              (s.side = BackSide),
              s
            );
          })),
          (this.materialsFlatShadedDoubleSide = e.map((i) => {
            const s = this.cloneMaterial(i);
            return (
              (s.uniforms = Object.assign({}, r.uniforms)),
              (s.flatShading = !0),
              (s.side = DoubleSide),
              s
            );
          })));
      }
    }
    render(r, e, i) {
      const s = r.shadowMap.enabled;
      if (((r.shadowMap.enabled = !1), workaroundEnabled)) {
        const a = this.originalMaterials;
        ((this.meshCount = 0),
          e.traverse(this.replaceMaterial),
          r.render(e, i));
        for (const o of a) o[0].material = o[1];
        this.meshCount !== a.size && a.clear();
      } else {
        const a = e.overrideMaterial;
        ((e.overrideMaterial = this.material),
          r.render(e, i),
          (e.overrideMaterial = a));
      }
      r.shadowMap.enabled = s;
    }
    disposeMaterials() {
      if (this.material !== null) {
        const r = this.materials
          .concat(this.materialsBackSide)
          .concat(this.materialsDoubleSide)
          .concat(this.materialsFlatShaded)
          .concat(this.materialsFlatShadedBackSide)
          .concat(this.materialsFlatShadedDoubleSide);
        for (const e of r) e.dispose();
      }
    }
    dispose() {
      (this.originalMaterials.clear(), this.disposeMaterials());
    }
    static get workaroundEnabled() {
      return workaroundEnabled;
    }
    static set workaroundEnabled(r) {
      workaroundEnabled = r;
    }
  },
  AUTO_SIZE = -1,
  Resolution = class extends EventDispatcher {
    constructor(r, e = AUTO_SIZE, i = AUTO_SIZE, s = 1) {
      (super(),
        (this.resizable = r),
        (this.baseSize = new Vector2(1, 1)),
        (this.preferredSize = new Vector2(e, i)),
        (this.target = this.preferredSize),
        (this.s = s),
        (this.effectiveSize = new Vector2()),
        this.addEventListener("change", () => this.updateEffectiveSize()),
        this.updateEffectiveSize());
    }
    updateEffectiveSize() {
      const r = this.baseSize,
        e = this.preferredSize,
        i = this.effectiveSize,
        s = this.scale;
      (e.width !== AUTO_SIZE
        ? (i.width = e.width)
        : e.height !== AUTO_SIZE
          ? (i.width = Math.round(e.height * (r.width / Math.max(r.height, 1))))
          : (i.width = Math.round(r.width * s)),
        e.height !== AUTO_SIZE
          ? (i.height = e.height)
          : e.width !== AUTO_SIZE
            ? (i.height = Math.round(
                e.width / Math.max(r.width / Math.max(r.height, 1), 1),
              ))
            : (i.height = Math.round(r.height * s)));
    }
    get width() {
      return this.effectiveSize.width;
    }
    set width(r) {
      this.preferredWidth = r;
    }
    get height() {
      return this.effectiveSize.height;
    }
    set height(r) {
      this.preferredHeight = r;
    }
    getWidth() {
      return this.width;
    }
    getHeight() {
      return this.height;
    }
    get scale() {
      return this.s;
    }
    set scale(r) {
      this.s !== r &&
        ((this.s = r),
        this.preferredSize.setScalar(AUTO_SIZE),
        this.dispatchEvent({ type: "change" }),
        this.resizable.setSize(this.baseSize.width, this.baseSize.height));
    }
    getScale() {
      return this.scale;
    }
    setScale(r) {
      this.scale = r;
    }
    get baseWidth() {
      return this.baseSize.width;
    }
    set baseWidth(r) {
      this.baseSize.width !== r &&
        ((this.baseSize.width = r),
        this.dispatchEvent({ type: "change" }),
        this.resizable.setSize(this.baseSize.width, this.baseSize.height));
    }
    getBaseWidth() {
      return this.baseWidth;
    }
    setBaseWidth(r) {
      this.baseWidth = r;
    }
    get baseHeight() {
      return this.baseSize.height;
    }
    set baseHeight(r) {
      this.baseSize.height !== r &&
        ((this.baseSize.height = r),
        this.dispatchEvent({ type: "change" }),
        this.resizable.setSize(this.baseSize.width, this.baseSize.height));
    }
    getBaseHeight() {
      return this.baseHeight;
    }
    setBaseHeight(r) {
      this.baseHeight = r;
    }
    setBaseSize(r, e) {
      (this.baseSize.width !== r || this.baseSize.height !== e) &&
        (this.baseSize.set(r, e),
        this.dispatchEvent({ type: "change" }),
        this.resizable.setSize(this.baseSize.width, this.baseSize.height));
    }
    get preferredWidth() {
      return this.preferredSize.width;
    }
    set preferredWidth(r) {
      this.preferredSize.width !== r &&
        ((this.preferredSize.width = r),
        this.dispatchEvent({ type: "change" }),
        this.resizable.setSize(this.baseSize.width, this.baseSize.height));
    }
    getPreferredWidth() {
      return this.preferredWidth;
    }
    setPreferredWidth(r) {
      this.preferredWidth = r;
    }
    get preferredHeight() {
      return this.preferredSize.height;
    }
    set preferredHeight(r) {
      this.preferredSize.height !== r &&
        ((this.preferredSize.height = r),
        this.dispatchEvent({ type: "change" }),
        this.resizable.setSize(this.baseSize.width, this.baseSize.height));
    }
    getPreferredHeight() {
      return this.preferredHeight;
    }
    setPreferredHeight(r) {
      this.preferredHeight = r;
    }
    setPreferredSize(r, e) {
      (this.preferredSize.width !== r || this.preferredSize.height !== e) &&
        (this.preferredSize.set(r, e),
        this.dispatchEvent({ type: "change" }),
        this.resizable.setSize(this.baseSize.width, this.baseSize.height));
    }
    copy(r) {
      ((this.s = r.scale),
        this.baseSize.set(r.baseWidth, r.baseHeight),
        this.preferredSize.set(r.preferredWidth, r.preferredHeight),
        this.dispatchEvent({ type: "change" }),
        this.resizable.setSize(this.baseSize.width, this.baseSize.height));
    }
    static get AUTO_SIZE() {
      return AUTO_SIZE;
    }
  },
  IdManager = class {
    constructor(r = 0) {
      this.nextId = r;
    }
    getNextId() {
      return this.nextId++;
    }
    reset(r = 0) {
      return ((this.nextId = r), this);
    }
  },
  idManager = new IdManager(2),
  Selection = class extends Set {
    constructor(r, e = idManager.getNextId()) {
      (super(),
        (this.exclusive = !1),
        (this._layer = e),
        (this._layer < 1 || this._layer > 31) &&
          (console.warn("Layer out of range, resetting to 2"),
          idManager.reset(2),
          (this._layer = idManager.getNextId())),
        r !== void 0 && this.set(r));
    }
    get layer() {
      return this._layer;
    }
    set layer(r) {
      const e = this._layer;
      for (const i of this) (i.layers.disable(e), i.layers.enable(r));
      this._layer = r;
    }
    getLayer() {
      return this.layer;
    }
    setLayer(r) {
      this.layer = r;
    }
    isExclusive() {
      return this.exclusive;
    }
    setExclusive(r) {
      this.exclusive = r;
    }
    clear() {
      const r = this.layer;
      for (const e of this) e.layers.disable(r);
      return super.clear();
    }
    set(r) {
      this.clear();
      for (const e of r) this.add(e);
      return this;
    }
    indexOf(r) {
      return this.has(r) ? 0 : -1;
    }
    add(r) {
      return (
        this.exclusive ? r.layers.set(this.layer) : r.layers.enable(this.layer),
        super.add(r)
      );
    }
    delete(r) {
      return (this.has(r) && r.layers.disable(this.layer), super.delete(r));
    }
    toggle(r) {
      let e;
      return (
        this.has(r) ? (this.delete(r), (e = !1)) : (this.add(r), (e = !0)),
        e
      );
    }
    setVisible(r) {
      for (const e of this) r ? e.layers.enable(0) : e.layers.disable(0);
      return this;
    }
  },
  BlendFunction = {
    ADD: 0,
    ALPHA: 1,
    AVERAGE: 2,
    COLOR: 3,
    COLOR_BURN: 4,
    COLOR_DODGE: 5,
    DARKEN: 6,
    DIFFERENCE: 7,
    DIVIDE: 8,
    DST: 9,
    EXCLUSION: 10,
    HARD_LIGHT: 11,
    HARD_MIX: 12,
    HUE: 13,
    INVERT: 14,
    INVERT_RGB: 15,
    LIGHTEN: 16,
    LINEAR_BURN: 17,
    LINEAR_DODGE: 18,
    LINEAR_LIGHT: 19,
    LUMINOSITY: 20,
    MULTIPLY: 21,
    NEGATION: 22,
    NORMAL: 23,
    OVERLAY: 24,
    PIN_LIGHT: 25,
    REFLECT: 26,
    SATURATION: 27,
    SCREEN: 28,
    SOFT_LIGHT: 29,
    SRC: 30,
    SUBTRACT: 31,
    VIVID_LIGHT: 32,
  },
  add_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,vec4(x.rgb+y.rgb,y.a),opacity);}",
  alpha_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,y,y.a*opacity);}",
  average_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,vec4((x.rgb+y.rgb)*0.5,y.a),opacity);}",
  color_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec3 xHSL=RGBToHSL(x.rgb);vec3 yHSL=RGBToHSL(y.rgb);vec3 z=HSLToRGB(vec3(yHSL.xy,xHSL.z));return mix(x,vec4(z,y.a),opacity);}",
  color_burn_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec3 a=x.rgb,b=y.rgb;vec3 z=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/b)),vec3(1.0),step(1.0,a));return mix(x,vec4(z,y.a),opacity);}",
  color_dodge_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec3 a=x.rgb,b=y.rgb;vec3 z=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(x,vec4(z,y.a),opacity);}",
  darken_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,vec4(min(x.rgb,y.rgb),y.a),opacity);}",
  difference_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,vec4(abs(x.rgb-y.rgb),y.a),opacity);}",
  divide_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,vec4(x.rgb/max(y.rgb,1e-12),y.a),opacity);}",
  exclusion_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,vec4((x.rgb+y.rgb-2.0*x.rgb*y.rgb),y.a),opacity);}",
  hard_light_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec3 a=min(x.rgb,1.0);vec3 b=min(y.rgb,1.0);vec3 z=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(x,vec4(z,y.a),opacity);}",
  hard_mix_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,vec4(step(1.0,x.rgb+y.rgb),y.a),opacity);}",
  hue_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec3 xHSL=RGBToHSL(x.rgb);vec3 yHSL=RGBToHSL(y.rgb);vec3 z=HSLToRGB(vec3(yHSL.x,xHSL.yz));return mix(x,vec4(z,y.a),opacity);}",
  invert_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,vec4(1.0-y.rgb,y.a),opacity);}",
  invert_rgb_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,vec4(y.rgb*(1.0-x.rgb),y.a),opacity);}",
  lighten_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,vec4(max(x.rgb,y.rgb),y.a),opacity);}",
  linear_burn_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,vec4(clamp(y.rgb+x.rgb-1.0,0.0,1.0),y.a),opacity);}",
  linear_dodge_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,vec4(min(x.rgb+y.rgb,1.0),y.a),opacity);}",
  linear_light_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,vec4(clamp(2.0*y.rgb+x.rgb-1.0,0.0,1.0),y.a),opacity);}",
  luminosity_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec3 xHSL=RGBToHSL(x.rgb);vec3 yHSL=RGBToHSL(y.rgb);vec3 z=HSLToRGB(vec3(xHSL.xy,yHSL.z));return mix(x,vec4(z,y.a),opacity);}",
  multiply_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,vec4(x.rgb*y.rgb,y.a),opacity);}",
  negation_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,vec4(1.0-abs(1.0-x.rgb-y.rgb),y.a),opacity);}",
  normal_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,y,opacity);}",
  overlay_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec3 z=mix(2.0*y.rgb*x.rgb,1.0-2.0*(1.0-y.rgb)*(1.0-x.rgb),step(0.5,x.rgb));return mix(x,vec4(z,y.a),opacity);}",
  pin_light_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec3 y2=2.0*y.rgb;vec3 z=mix(mix(y2,x.rgb,step(0.5*x.rgb,y.rgb)),max(y2-1.0,vec3(0.0)),step(x.rgb,y2-1.0));return mix(x,vec4(z,y.a),opacity);}",
  reflect_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec3 z=mix(min(x.rgb*x.rgb/max(1.0-y.rgb,1e-12),1.0),y.rgb,step(1.0,y.rgb));return mix(x,vec4(z,y.a),opacity);}",
  saturation_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec3 xHSL=RGBToHSL(x.rgb);vec3 yHSL=RGBToHSL(y.rgb);vec3 z=HSLToRGB(vec3(xHSL.x,yHSL.y,xHSL.z));return mix(x,vec4(z,y.a),opacity);}",
  screen_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,vec4(x.rgb+y.rgb-min(x.rgb*y.rgb,1.0),y.a),opacity);}",
  soft_light_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec3 a=x.rgb;vec3 b=y.rgb;vec3 y2=2.0*b;vec3 w=step(0.5,b);vec3 c=a-(1.0-y2)*a*(1.0-a);vec3 d=mix(a+(y2-1.0)*(sqrt(a)-a),a+(y2-1.0)*a*((16.0*a-12.0)*a+3.0),w*(1.0-step(0.25,a)));vec3 z=mix(c,d,w);return mix(x,vec4(z,y.a),opacity);}",
  src_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return y;}",
  subtract_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,vec4(max(x.rgb+y.rgb-1.0,0.0),y.a),opacity);}",
  vivid_light_default =
    "vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec3 z=mix(max(1.0-min((1.0-x.rgb)/(2.0*y.rgb),1.0),0.0),min(x.rgb/(2.0*(1.0-y.rgb)),1.0),step(0.5,y.rgb));return mix(x,vec4(z,y.a),opacity);}",
  blendFunctions = new Map([
    [BlendFunction.ADD, add_default],
    [BlendFunction.ALPHA, alpha_default],
    [BlendFunction.AVERAGE, average_default],
    [BlendFunction.COLOR, color_default],
    [BlendFunction.COLOR_BURN, color_burn_default],
    [BlendFunction.COLOR_DODGE, color_dodge_default],
    [BlendFunction.DARKEN, darken_default],
    [BlendFunction.DIFFERENCE, difference_default],
    [BlendFunction.DIVIDE, divide_default],
    [BlendFunction.DST, null],
    [BlendFunction.EXCLUSION, exclusion_default],
    [BlendFunction.HARD_LIGHT, hard_light_default],
    [BlendFunction.HARD_MIX, hard_mix_default],
    [BlendFunction.HUE, hue_default],
    [BlendFunction.INVERT, invert_default],
    [BlendFunction.INVERT_RGB, invert_rgb_default],
    [BlendFunction.LIGHTEN, lighten_default],
    [BlendFunction.LINEAR_BURN, linear_burn_default],
    [BlendFunction.LINEAR_DODGE, linear_dodge_default],
    [BlendFunction.LINEAR_LIGHT, linear_light_default],
    [BlendFunction.LUMINOSITY, luminosity_default],
    [BlendFunction.MULTIPLY, multiply_default],
    [BlendFunction.NEGATION, negation_default],
    [BlendFunction.NORMAL, normal_default],
    [BlendFunction.OVERLAY, overlay_default],
    [BlendFunction.PIN_LIGHT, pin_light_default],
    [BlendFunction.REFLECT, reflect_default],
    [BlendFunction.SATURATION, saturation_default],
    [BlendFunction.SCREEN, screen_default],
    [BlendFunction.SOFT_LIGHT, soft_light_default],
    [BlendFunction.SRC, src_default],
    [BlendFunction.SUBTRACT, subtract_default],
    [BlendFunction.VIVID_LIGHT, vivid_light_default],
  ]),
  BlendMode = class extends EventDispatcher {
    constructor(r, e = 1) {
      (super(), (this._blendFunction = r), (this.opacity = new Uniform(e)));
    }
    getOpacity() {
      return this.opacity.value;
    }
    setOpacity(r) {
      this.opacity.value = r;
    }
    get blendFunction() {
      return this._blendFunction;
    }
    set blendFunction(r) {
      ((this._blendFunction = r), this.dispatchEvent({ type: "change" }));
    }
    getBlendFunction() {
      return this.blendFunction;
    }
    setBlendFunction(r) {
      this.blendFunction = r;
    }
    getShaderCode() {
      return blendFunctions.get(this.blendFunction);
    }
  },
  Effect = class extends EventDispatcher {
    constructor(
      r,
      e,
      {
        attributes: i = EffectAttribute.NONE,
        blendFunction: s = BlendFunction.NORMAL,
        defines: a = new Map(),
        uniforms: o = new Map(),
        extensions: l = null,
        vertexShader: c = null,
      } = {},
    ) {
      (super(),
        (this.name = r),
        (this.renderer = null),
        (this.attributes = i),
        (this.fragmentShader = e),
        (this.vertexShader = c),
        (this.defines = a),
        (this.uniforms = o),
        (this.extensions = l),
        (this.blendMode = new BlendMode(s)),
        this.blendMode.addEventListener("change", (h) => this.setChanged()),
        (this._inputColorSpace = LinearSRGBColorSpace),
        (this._outputColorSpace = NoColorSpace));
    }
    get inputColorSpace() {
      return this._inputColorSpace;
    }
    set inputColorSpace(r) {
      ((this._inputColorSpace = r), this.setChanged());
    }
    get outputColorSpace() {
      return this._outputColorSpace;
    }
    set outputColorSpace(r) {
      ((this._outputColorSpace = r), this.setChanged());
    }
    set mainScene(r) {}
    set mainCamera(r) {}
    getName() {
      return this.name;
    }
    setRenderer(r) {
      this.renderer = r;
    }
    getDefines() {
      return this.defines;
    }
    getUniforms() {
      return this.uniforms;
    }
    getExtensions() {
      return this.extensions;
    }
    getBlendMode() {
      return this.blendMode;
    }
    getAttributes() {
      return this.attributes;
    }
    setAttributes(r) {
      ((this.attributes = r), this.setChanged());
    }
    getFragmentShader() {
      return this.fragmentShader;
    }
    setFragmentShader(r) {
      ((this.fragmentShader = r), this.setChanged());
    }
    getVertexShader() {
      return this.vertexShader;
    }
    setVertexShader(r) {
      ((this.vertexShader = r), this.setChanged());
    }
    setChanged() {
      this.dispatchEvent({ type: "change" });
    }
    setDepthTexture(r, e = BasicDepthPacking) {}
    update(r, e, i) {}
    setSize(r, e) {}
    initialize(r, e, i) {}
    dispose() {
      for (const r of Object.keys(this)) {
        const e = this[r];
        (e instanceof WebGLRenderTarget ||
          e instanceof Material ||
          e instanceof Texture ||
          e instanceof Pass) &&
          this[r].dispose();
      }
    }
  },
  KernelSize = { SMALL: 1, MEDIUM: 2, LARGE: 3 },
  convolution_kawase_default = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec4 sum=texture2D(inputBuffer,vUv0);sum+=texture2D(inputBuffer,vUv1);sum+=texture2D(inputBuffer,vUv2);sum+=texture2D(inputBuffer,vUv3);gl_FragColor=sum*0.25;
#include <colorspace_fragment>
}`,
  convolution_kawase_default2 =
    "uniform vec4 texelSize;uniform float kernel;uniform float scale;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vec2 dUv=(texelSize.xy*vec2(kernel)+texelSize.zw)*scale;vUv0=vec2(uv.x-dUv.x,uv.y+dUv.y);vUv1=vec2(uv.x+dUv.x,uv.y+dUv.y);vUv2=vec2(uv.x+dUv.x,uv.y-dUv.y);vUv3=vec2(uv.x-dUv.x,uv.y-dUv.y);gl_Position=vec4(position.xy,1.0,1.0);}",
  kernelPresets = [
    new Float32Array([0, 0]),
    new Float32Array([0, 1, 1]),
    new Float32Array([0, 1, 1, 2]),
    new Float32Array([0, 1, 2, 2, 3]),
    new Float32Array([0, 1, 2, 3, 4, 4, 5]),
    new Float32Array([0, 1, 2, 3, 4, 5, 7, 8, 9, 10]),
  ],
  KawaseBlurMaterial = class extends ShaderMaterial {
    constructor(r = new Vector4()) {
      (super({
        name: "KawaseBlurMaterial",
        uniforms: {
          inputBuffer: new Uniform(null),
          texelSize: new Uniform(new Vector4()),
          scale: new Uniform(1),
          kernel: new Uniform(0),
        },
        blending: NoBlending,
        toneMapped: !1,
        depthWrite: !1,
        depthTest: !1,
        fragmentShader: convolution_kawase_default,
        vertexShader: convolution_kawase_default2,
      }),
        this.setTexelSize(r.x, r.y),
        (this.kernelSize = KernelSize.MEDIUM));
    }
    set inputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    setInputBuffer(r) {
      this.inputBuffer = r;
    }
    get kernelSequence() {
      return kernelPresets[this.kernelSize];
    }
    get scale() {
      return this.uniforms.scale.value;
    }
    set scale(r) {
      this.uniforms.scale.value = r;
    }
    getScale() {
      return this.uniforms.scale.value;
    }
    setScale(r) {
      this.uniforms.scale.value = r;
    }
    getKernel() {
      return null;
    }
    get kernel() {
      return this.uniforms.kernel.value;
    }
    set kernel(r) {
      this.uniforms.kernel.value = r;
    }
    setKernel(r) {
      this.kernel = r;
    }
    setTexelSize(r, e) {
      this.uniforms.texelSize.value.set(r, e, r * 0.5, e * 0.5);
    }
    setSize(r, e) {
      const i = 1 / r,
        s = 1 / e;
      this.uniforms.texelSize.value.set(i, s, i * 0.5, s * 0.5);
    }
  },
  KawaseBlurPass = class extends Pass {
    constructor({
      kernelSize: r = KernelSize.MEDIUM,
      resolutionScale: e = 0.5,
      width: i = Resolution.AUTO_SIZE,
      height: s = Resolution.AUTO_SIZE,
      resolutionX: a = i,
      resolutionY: o = s,
    } = {}) {
      (super("KawaseBlurPass"),
        (this.renderTargetA = new WebGLRenderTarget(1, 1, { depthBuffer: !1 })),
        (this.renderTargetA.texture.name = "Blur.Target.A"),
        (this.renderTargetB = this.renderTargetA.clone()),
        (this.renderTargetB.texture.name = "Blur.Target.B"));
      const l = (this.resolution = new Resolution(this, a, o, e));
      (l.addEventListener("change", (c) =>
        this.setSize(l.baseWidth, l.baseHeight),
      ),
        (this._blurMaterial = new KawaseBlurMaterial()),
        (this._blurMaterial.kernelSize = r),
        (this.copyMaterial = new CopyMaterial()));
    }
    getResolution() {
      return this.resolution;
    }
    get blurMaterial() {
      return this._blurMaterial;
    }
    set blurMaterial(r) {
      this._blurMaterial = r;
    }
    get dithering() {
      return this.copyMaterial.dithering;
    }
    set dithering(r) {
      this.copyMaterial.dithering = r;
    }
    get kernelSize() {
      return this.blurMaterial.kernelSize;
    }
    set kernelSize(r) {
      this.blurMaterial.kernelSize = r;
    }
    get width() {
      return this.resolution.width;
    }
    set width(r) {
      this.resolution.preferredWidth = r;
    }
    get height() {
      return this.resolution.height;
    }
    set height(r) {
      this.resolution.preferredHeight = r;
    }
    get scale() {
      return this.blurMaterial.scale;
    }
    set scale(r) {
      this.blurMaterial.scale = r;
    }
    getScale() {
      return this.blurMaterial.scale;
    }
    setScale(r) {
      this.blurMaterial.scale = r;
    }
    getKernelSize() {
      return this.kernelSize;
    }
    setKernelSize(r) {
      this.kernelSize = r;
    }
    getResolutionScale() {
      return this.resolution.scale;
    }
    setResolutionScale(r) {
      this.resolution.scale = r;
    }
    render(r, e, i, s, a) {
      const o = this.scene,
        l = this.camera,
        c = this.renderTargetA,
        h = this.renderTargetB,
        d = this.blurMaterial,
        p = d.kernelSequence;
      let f = e;
      this.fullscreenMaterial = d;
      for (let _ = 0, x = p.length; _ < x; ++_) {
        const b = (_ & 1) === 0 ? c : h;
        ((d.kernel = p[_]),
          (d.inputBuffer = f.texture),
          r.setRenderTarget(b),
          r.render(o, l),
          (f = b));
      }
      ((this.fullscreenMaterial = this.copyMaterial),
        (this.copyMaterial.inputBuffer = f.texture),
        r.setRenderTarget(this.renderToScreen ? null : i),
        r.render(o, l));
    }
    setSize(r, e) {
      const i = this.resolution;
      i.setBaseSize(r, e);
      const s = i.width,
        a = i.height;
      (this.renderTargetA.setSize(s, a),
        this.renderTargetB.setSize(s, a),
        this.blurMaterial.setSize(r, e));
    }
    initialize(r, e, i) {
      i !== void 0 &&
        ((this.renderTargetA.texture.type = i),
        (this.renderTargetB.texture.type = i),
        i !== UnsignedByteType
          ? ((this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1"),
            (this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1"))
          : r !== null &&
            r.outputColorSpace === SRGBColorSpace &&
            ((this.renderTargetA.texture.colorSpace = SRGBColorSpace),
            (this.renderTargetB.texture.colorSpace = SRGBColorSpace)));
    }
    static get AUTO_SIZE() {
      return Resolution.AUTO_SIZE;
    }
  },
  luminance_default = `#include <common>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef RANGE
uniform vec2 range;
#elif defined(THRESHOLD)
uniform float threshold;uniform float smoothing;
#endif
varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);float l=luminance(texel.rgb);float mask=1.0;
#ifdef RANGE
float low=step(range.x,l);float high=step(l,range.y);mask=low*high;
#elif defined(THRESHOLD)
mask=smoothstep(threshold,threshold+smoothing,l);
#endif
#ifdef COLOR
gl_FragColor=texel*mask;
#else
gl_FragColor=vec4(l*mask);
#endif
}`,
  LuminanceMaterial = class extends ShaderMaterial {
    constructor(r = !1, e = null) {
      (super({
        name: "LuminanceMaterial",
        defines: { THREE_REVISION: REVISION.replace(/\D+/g, "") },
        uniforms: {
          inputBuffer: new Uniform(null),
          threshold: new Uniform(0),
          smoothing: new Uniform(1),
          range: new Uniform(null),
        },
        blending: NoBlending,
        toneMapped: !1,
        depthWrite: !1,
        depthTest: !1,
        fragmentShader: luminance_default,
        vertexShader: common_default,
      }),
        (this.colorOutput = r),
        (this.luminanceRange = e));
    }
    set inputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    setInputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    get threshold() {
      return this.uniforms.threshold.value;
    }
    set threshold(r) {
      (this.smoothing > 0 || r > 0
        ? (this.defines.THRESHOLD = "1")
        : delete this.defines.THRESHOLD,
        (this.uniforms.threshold.value = r));
    }
    getThreshold() {
      return this.threshold;
    }
    setThreshold(r) {
      this.threshold = r;
    }
    get smoothing() {
      return this.uniforms.smoothing.value;
    }
    set smoothing(r) {
      (this.threshold > 0 || r > 0
        ? (this.defines.THRESHOLD = "1")
        : delete this.defines.THRESHOLD,
        (this.uniforms.smoothing.value = r));
    }
    getSmoothingFactor() {
      return this.smoothing;
    }
    setSmoothingFactor(r) {
      this.smoothing = r;
    }
    get useThreshold() {
      return this.threshold > 0 || this.smoothing > 0;
    }
    set useThreshold(r) {}
    get colorOutput() {
      return this.defines.COLOR !== void 0;
    }
    set colorOutput(r) {
      (r ? (this.defines.COLOR = "1") : delete this.defines.COLOR,
        (this.needsUpdate = !0));
    }
    isColorOutputEnabled(r) {
      return this.colorOutput;
    }
    setColorOutputEnabled(r) {
      this.colorOutput = r;
    }
    get useRange() {
      return this.luminanceRange !== null;
    }
    set useRange(r) {
      this.luminanceRange = null;
    }
    get luminanceRange() {
      return this.uniforms.range.value;
    }
    set luminanceRange(r) {
      (r !== null ? (this.defines.RANGE = "1") : delete this.defines.RANGE,
        (this.uniforms.range.value = r),
        (this.needsUpdate = !0));
    }
    getLuminanceRange() {
      return this.luminanceRange;
    }
    setLuminanceRange(r) {
      this.luminanceRange = r;
    }
  },
  LuminancePass = class extends Pass {
    constructor({
      renderTarget: r,
      luminanceRange: e,
      colorOutput: i,
      resolutionScale: s = 1,
      width: a = Resolution.AUTO_SIZE,
      height: o = Resolution.AUTO_SIZE,
      resolutionX: l = a,
      resolutionY: c = o,
    } = {}) {
      (super("LuminancePass"),
        (this.fullscreenMaterial = new LuminanceMaterial(i, e)),
        (this.needsSwap = !1),
        (this.renderTarget = r),
        this.renderTarget === void 0 &&
          ((this.renderTarget = new WebGLRenderTarget(1, 1, {
            depthBuffer: !1,
          })),
          (this.renderTarget.texture.name = "LuminancePass.Target")));
      const h = (this.resolution = new Resolution(this, l, c, s));
      h.addEventListener("change", (d) =>
        this.setSize(h.baseWidth, h.baseHeight),
      );
    }
    get texture() {
      return this.renderTarget.texture;
    }
    getTexture() {
      return this.renderTarget.texture;
    }
    getResolution() {
      return this.resolution;
    }
    render(r, e, i, s, a) {
      const o = this.fullscreenMaterial;
      ((o.inputBuffer = e.texture),
        r.setRenderTarget(this.renderToScreen ? null : this.renderTarget),
        r.render(this.scene, this.camera));
    }
    setSize(r, e) {
      const i = this.resolution;
      (i.setBaseSize(r, e), this.renderTarget.setSize(i.width, i.height));
    }
    initialize(r, e, i) {
      i !== void 0 &&
        i !== UnsignedByteType &&
        ((this.renderTarget.texture.type = i),
        (this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1"));
    }
  },
  convolution_downsampling_default = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#define WEIGHT_INNER 0.125
#define WEIGHT_OUTER 0.0555555
varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;float clampToBorder(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void main(){vec4 c=vec4(0.0);vec4 w=WEIGHT_INNER*vec4(clampToBorder(vUv00),clampToBorder(vUv01),clampToBorder(vUv02),clampToBorder(vUv03));c+=w.x*texture2D(inputBuffer,vUv00);c+=w.y*texture2D(inputBuffer,vUv01);c+=w.z*texture2D(inputBuffer,vUv02);c+=w.w*texture2D(inputBuffer,vUv03);w=WEIGHT_OUTER*vec4(clampToBorder(vUv04),clampToBorder(vUv05),clampToBorder(vUv06),clampToBorder(vUv07));c+=w.x*texture2D(inputBuffer,vUv04);c+=w.y*texture2D(inputBuffer,vUv05);c+=w.z*texture2D(inputBuffer,vUv06);c+=w.w*texture2D(inputBuffer,vUv07);w=WEIGHT_OUTER*vec4(clampToBorder(vUv08),clampToBorder(vUv09),clampToBorder(vUv10),clampToBorder(vUv11));c+=w.x*texture2D(inputBuffer,vUv08);c+=w.y*texture2D(inputBuffer,vUv09);c+=w.z*texture2D(inputBuffer,vUv10);c+=w.w*texture2D(inputBuffer,vUv11);c+=WEIGHT_OUTER*texture2D(inputBuffer,vUv);gl_FragColor=c;
#include <colorspace_fragment>
}`,
  convolution_downsampling_default2 =
    "uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;void main(){vUv=position.xy*0.5+0.5;vUv00=vUv+texelSize*vec2(-1.0,1.0);vUv01=vUv+texelSize*vec2(1.0,1.0);vUv02=vUv+texelSize*vec2(-1.0,-1.0);vUv03=vUv+texelSize*vec2(1.0,-1.0);vUv04=vUv+texelSize*vec2(-2.0,2.0);vUv05=vUv+texelSize*vec2(0.0,2.0);vUv06=vUv+texelSize*vec2(2.0,2.0);vUv07=vUv+texelSize*vec2(-2.0,0.0);vUv08=vUv+texelSize*vec2(2.0,0.0);vUv09=vUv+texelSize*vec2(-2.0,-2.0);vUv10=vUv+texelSize*vec2(0.0,-2.0);vUv11=vUv+texelSize*vec2(2.0,-2.0);gl_Position=vec4(position.xy,1.0,1.0);}",
  DownsamplingMaterial = class extends ShaderMaterial {
    constructor() {
      super({
        name: "DownsamplingMaterial",
        uniforms: {
          inputBuffer: new Uniform(null),
          texelSize: new Uniform(new Vector2()),
        },
        blending: NoBlending,
        toneMapped: !1,
        depthWrite: !1,
        depthTest: !1,
        fragmentShader: convolution_downsampling_default,
        vertexShader: convolution_downsampling_default2,
      });
    }
    set inputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    setSize(r, e) {
      this.uniforms.texelSize.value.set(1 / r, 1 / e);
    }
  },
  convolution_upsampling_default = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;uniform mediump sampler2D supportBuffer;
#else
uniform lowp sampler2D inputBuffer;uniform lowp sampler2D supportBuffer;
#endif
uniform float radius;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vec4 c=vec4(0.0);c+=texture2D(inputBuffer,vUv0)*0.0625;c+=texture2D(inputBuffer,vUv1)*0.125;c+=texture2D(inputBuffer,vUv2)*0.0625;c+=texture2D(inputBuffer,vUv3)*0.125;c+=texture2D(inputBuffer,vUv)*0.25;c+=texture2D(inputBuffer,vUv4)*0.125;c+=texture2D(inputBuffer,vUv5)*0.0625;c+=texture2D(inputBuffer,vUv6)*0.125;c+=texture2D(inputBuffer,vUv7)*0.0625;vec4 baseColor=texture2D(supportBuffer,vUv);gl_FragColor=mix(baseColor,c,radius);
#include <colorspace_fragment>
}`,
  convolution_upsampling_default2 =
    "uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,1.0);vUv1=vUv+texelSize*vec2(0.0,1.0);vUv2=vUv+texelSize*vec2(1.0,1.0);vUv3=vUv+texelSize*vec2(-1.0,0.0);vUv4=vUv+texelSize*vec2(1.0,0.0);vUv5=vUv+texelSize*vec2(-1.0,-1.0);vUv6=vUv+texelSize*vec2(0.0,-1.0);vUv7=vUv+texelSize*vec2(1.0,-1.0);gl_Position=vec4(position.xy,1.0,1.0);}",
  UpsamplingMaterial = class extends ShaderMaterial {
    constructor() {
      super({
        name: "UpsamplingMaterial",
        uniforms: {
          inputBuffer: new Uniform(null),
          supportBuffer: new Uniform(null),
          texelSize: new Uniform(new Vector2()),
          radius: new Uniform(0.85),
        },
        blending: NoBlending,
        toneMapped: !1,
        depthWrite: !1,
        depthTest: !1,
        fragmentShader: convolution_upsampling_default,
        vertexShader: convolution_upsampling_default2,
      });
    }
    set inputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    set supportBuffer(r) {
      this.uniforms.supportBuffer.value = r;
    }
    get radius() {
      return this.uniforms.radius.value;
    }
    set radius(r) {
      this.uniforms.radius.value = r;
    }
    setSize(r, e) {
      this.uniforms.texelSize.value.set(1 / r, 1 / e);
    }
  },
  MipmapBlurPass = class extends Pass {
    constructor() {
      (super("MipmapBlurPass"),
        (this.needsSwap = !1),
        (this.renderTarget = new WebGLRenderTarget(1, 1, { depthBuffer: !1 })),
        (this.renderTarget.texture.name = "Upsampling.Mipmap0"),
        (this.downsamplingMipmaps = []),
        (this.upsamplingMipmaps = []),
        (this.downsamplingMaterial = new DownsamplingMaterial()),
        (this.upsamplingMaterial = new UpsamplingMaterial()),
        (this.resolution = new Vector2()));
    }
    get texture() {
      return this.renderTarget.texture;
    }
    get levels() {
      return this.downsamplingMipmaps.length;
    }
    set levels(r) {
      if (this.levels !== r) {
        const e = this.renderTarget;
        (this.dispose(),
          (this.downsamplingMipmaps = []),
          (this.upsamplingMipmaps = []));
        for (let i = 0; i < r; ++i) {
          const s = e.clone();
          ((s.texture.name = "Downsampling.Mipmap" + i),
            this.downsamplingMipmaps.push(s));
        }
        this.upsamplingMipmaps.push(e);
        for (let i = 1, s = r - 1; i < s; ++i) {
          const a = e.clone();
          ((a.texture.name = "Upsampling.Mipmap" + i),
            this.upsamplingMipmaps.push(a));
        }
        this.setSize(this.resolution.x, this.resolution.y);
      }
    }
    get radius() {
      return this.upsamplingMaterial.radius;
    }
    set radius(r) {
      this.upsamplingMaterial.radius = r;
    }
    render(r, e, i, s, a) {
      const { scene: o, camera: l } = this,
        { downsamplingMaterial: c, upsamplingMaterial: h } = this,
        { downsamplingMipmaps: d, upsamplingMipmaps: p } = this;
      let f = e;
      this.fullscreenMaterial = c;
      for (let _ = 0, x = d.length; _ < x; ++_) {
        const b = d[_];
        (c.setSize(f.width, f.height),
          (c.inputBuffer = f.texture),
          r.setRenderTarget(b),
          r.render(o, l),
          (f = b));
      }
      this.fullscreenMaterial = h;
      for (let _ = p.length - 1; _ >= 0; --_) {
        const x = p[_];
        (h.setSize(f.width, f.height),
          (h.inputBuffer = f.texture),
          (h.supportBuffer = d[_].texture),
          r.setRenderTarget(x),
          r.render(o, l),
          (f = x));
      }
    }
    setSize(r, e) {
      const i = this.resolution;
      i.set(r, e);
      let s = i.width,
        a = i.height;
      for (let o = 0, l = this.downsamplingMipmaps.length; o < l; ++o)
        ((s = Math.round(s * 0.5)),
          (a = Math.round(a * 0.5)),
          this.downsamplingMipmaps[o].setSize(s, a),
          o < this.upsamplingMipmaps.length &&
            this.upsamplingMipmaps[o].setSize(s, a));
    }
    initialize(r, e, i) {
      if (i !== void 0) {
        const s = this.downsamplingMipmaps.concat(this.upsamplingMipmaps);
        for (const a of s) a.texture.type = i;
        if (i !== UnsignedByteType)
          ((this.downsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1"),
            (this.upsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1"));
        else if (r !== null && r.outputColorSpace === SRGBColorSpace)
          for (const a of s) a.texture.colorSpace = SRGBColorSpace;
      }
    }
    dispose() {
      super.dispose();
      for (const r of this.downsamplingMipmaps.concat(this.upsamplingMipmaps))
        r.dispose();
    }
  },
  bloom_default = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
uniform float intensity;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){vec4 texel=texture2D(map,uv);outputColor=vec4(texel.rgb*intensity,max(inputColor.a,texel.a));}`,
  BloomEffect = class extends Effect {
    constructor({
      blendFunction: r = BlendFunction.SCREEN,
      luminanceThreshold: e = 1,
      luminanceSmoothing: i = 0.03,
      mipmapBlur: s = !0,
      intensity: a = 1,
      radius: o = 0.85,
      levels: l = 8,
      kernelSize: c = KernelSize.LARGE,
      resolutionScale: h = 0.5,
      width: d = Resolution.AUTO_SIZE,
      height: p = Resolution.AUTO_SIZE,
      resolutionX: f = d,
      resolutionY: _ = p,
    } = {}) {
      (super("BloomEffect", bloom_default, {
        blendFunction: r,
        uniforms: new Map([
          ["map", new Uniform(null)],
          ["intensity", new Uniform(a)],
        ]),
      }),
        (this.renderTarget = new WebGLRenderTarget(1, 1, { depthBuffer: !1 })),
        (this.renderTarget.texture.name = "Bloom.Target"),
        (this.blurPass = new KawaseBlurPass({ kernelSize: c })),
        (this.luminancePass = new LuminancePass({ colorOutput: !0 })),
        (this.luminanceMaterial.threshold = e),
        (this.luminanceMaterial.smoothing = i),
        (this.mipmapBlurPass = new MipmapBlurPass()),
        (this.mipmapBlurPass.enabled = s),
        (this.mipmapBlurPass.radius = o),
        (this.mipmapBlurPass.levels = l),
        (this.uniforms.get("map").value = s
          ? this.mipmapBlurPass.texture
          : this.renderTarget.texture));
      const x = (this.resolution = new Resolution(this, f, _, h));
      x.addEventListener("change", (b) =>
        this.setSize(x.baseWidth, x.baseHeight),
      );
    }
    get texture() {
      return this.mipmapBlurPass.enabled
        ? this.mipmapBlurPass.texture
        : this.renderTarget.texture;
    }
    getTexture() {
      return this.texture;
    }
    getResolution() {
      return this.resolution;
    }
    getBlurPass() {
      return this.blurPass;
    }
    getLuminancePass() {
      return this.luminancePass;
    }
    get luminanceMaterial() {
      return this.luminancePass.fullscreenMaterial;
    }
    getLuminanceMaterial() {
      return this.luminancePass.fullscreenMaterial;
    }
    get width() {
      return this.resolution.width;
    }
    set width(r) {
      this.resolution.preferredWidth = r;
    }
    get height() {
      return this.resolution.height;
    }
    set height(r) {
      this.resolution.preferredHeight = r;
    }
    get dithering() {
      return this.blurPass.dithering;
    }
    set dithering(r) {
      this.blurPass.dithering = r;
    }
    get kernelSize() {
      return this.blurPass.kernelSize;
    }
    set kernelSize(r) {
      this.blurPass.kernelSize = r;
    }
    get distinction() {
      return (console.warn(this.name, "distinction was removed"), 1);
    }
    set distinction(r) {
      console.warn(this.name, "distinction was removed");
    }
    get intensity() {
      return this.uniforms.get("intensity").value;
    }
    set intensity(r) {
      this.uniforms.get("intensity").value = r;
    }
    getIntensity() {
      return this.intensity;
    }
    setIntensity(r) {
      this.intensity = r;
    }
    getResolutionScale() {
      return this.resolution.scale;
    }
    setResolutionScale(r) {
      this.resolution.scale = r;
    }
    update(r, e, i) {
      const s = this.renderTarget,
        a = this.luminancePass;
      a.enabled
        ? (a.render(r, e),
          this.mipmapBlurPass.enabled
            ? this.mipmapBlurPass.render(r, a.renderTarget)
            : this.blurPass.render(r, a.renderTarget, s))
        : this.mipmapBlurPass.enabled
          ? this.mipmapBlurPass.render(r, e)
          : this.blurPass.render(r, e, s);
    }
    setSize(r, e) {
      const i = this.resolution;
      (i.setBaseSize(r, e),
        this.renderTarget.setSize(i.width, i.height),
        this.blurPass.resolution.copy(i),
        this.luminancePass.setSize(r, e),
        this.mipmapBlurPass.setSize(r, e));
    }
    initialize(r, e, i) {
      (this.blurPass.initialize(r, e, i),
        this.luminancePass.initialize(r, e, i),
        this.mipmapBlurPass.initialize(r, e, i),
        i !== void 0 &&
          ((this.renderTarget.texture.type = i),
          r !== null &&
            r.outputColorSpace === SRGBColorSpace &&
            (this.renderTarget.texture.colorSpace = SRGBColorSpace)));
    }
  },
  ColorChannel = { RED: 0, GREEN: 1 },
  MaskFunction = { DISCARD: 0, MULTIPLY_RGB: 3 },
  convolution_bokeh_default = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if PASS == 1
uniform vec4 kernel64[32];
#else
uniform vec4 kernel16[8];
#endif
uniform lowp sampler2D cocBuffer;uniform vec2 texelSize;uniform float scale;varying vec2 vUv;void main(){
#ifdef FOREGROUND
vec2 cocNearFar=texture2D(cocBuffer,vUv).rg*scale;float coc=cocNearFar.x;
#else
float coc=texture2D(cocBuffer,vUv).g*scale;
#endif
if(coc==0.0){gl_FragColor=texture2D(inputBuffer,vUv);}else{
#ifdef FOREGROUND
vec2 step=texelSize*max(cocNearFar.x,cocNearFar.y);
#else
vec2 step=texelSize*coc;
#endif
#if PASS == 1
vec4 acc=vec4(0.0);for(int i=0;i<32;++i){vec4 kernel=kernel64[i];vec2 uv=step*kernel.xy+vUv;acc+=texture2D(inputBuffer,uv);uv=step*kernel.zw+vUv;acc+=texture2D(inputBuffer,uv);}gl_FragColor=acc/64.0;
#else
vec4 maxValue=texture2D(inputBuffer,vUv);for(int i=0;i<8;++i){vec4 kernel=kernel16[i];vec2 uv=step*kernel.xy+vUv;maxValue=max(texture2D(inputBuffer,uv),maxValue);uv=step*kernel.zw+vUv;maxValue=max(texture2D(inputBuffer,uv),maxValue);}gl_FragColor=maxValue;
#endif
}}`,
  BokehMaterial = class extends ShaderMaterial {
    constructor(r = !1, e = !1) {
      (super({
        name: "BokehMaterial",
        defines: { PASS: r ? "2" : "1" },
        uniforms: {
          inputBuffer: new Uniform(null),
          cocBuffer: new Uniform(null),
          texelSize: new Uniform(new Vector2()),
          kernel64: new Uniform(null),
          kernel16: new Uniform(null),
          scale: new Uniform(1),
        },
        blending: NoBlending,
        toneMapped: !1,
        depthWrite: !1,
        depthTest: !1,
        fragmentShader: convolution_bokeh_default,
        vertexShader: common_default,
      }),
        e && (this.defines.FOREGROUND = "1"),
        this.generateKernel());
    }
    set inputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    setInputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    set cocBuffer(r) {
      this.uniforms.cocBuffer.value = r;
    }
    setCoCBuffer(r) {
      this.uniforms.cocBuffer.value = r;
    }
    get scale() {
      return this.uniforms.scale.value;
    }
    set scale(r) {
      this.uniforms.scale.value = r;
    }
    getScale(r) {
      return this.scale;
    }
    setScale(r) {
      this.scale = r;
    }
    generateKernel() {
      const r = 2.39996323,
        e = new Float64Array(128),
        i = new Float64Array(32);
      let s = 0,
        a = 0;
      for (let o = 0, l = Math.sqrt(80); o < 80; ++o) {
        const c = o * r,
          h = Math.sqrt(o) / l,
          d = h * Math.cos(c),
          p = h * Math.sin(c);
        o % 5 === 0
          ? ((i[a++] = d), (i[a++] = p))
          : ((e[s++] = d), (e[s++] = p));
      }
      ((this.uniforms.kernel64.value = e), (this.uniforms.kernel16.value = i));
    }
    setTexelSize(r, e) {
      this.uniforms.texelSize.value.set(r, e);
    }
    setSize(r, e) {
      this.uniforms.texelSize.value.set(1 / r, 1 / e);
    }
  };
function orthographicDepthToViewZ(r, e, i) {
  return r * (e - i) - e;
}
function viewZToOrthographicDepth(r, e, i) {
  return Math.min(Math.max((r + e) / (e - i), 0), 1);
}
var circle_of_confusion_default = `#include <common>
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform float focusDistance;uniform float focusRange;uniform float cameraNear;uniform float cameraFar;varying vec2 vUv;float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#ifdef LOG_DEPTH
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#endif
return depth;}void main(){float depth=readDepth(vUv);
#ifdef PERSPECTIVE_CAMERA
float viewZ=perspectiveDepthToViewZ(depth,cameraNear,cameraFar);float linearDepth=viewZToOrthographicDepth(viewZ,cameraNear,cameraFar);
#else
float linearDepth=depth;
#endif
float signedDistance=linearDepth-focusDistance;float magnitude=smoothstep(0.0,focusRange,abs(signedDistance));gl_FragColor.rg=magnitude*vec2(step(signedDistance,0.0),step(0.0,signedDistance));}`,
  CircleOfConfusionMaterial = class extends ShaderMaterial {
    constructor(r) {
      (super({
        name: "CircleOfConfusionMaterial",
        defines: { DEPTH_PACKING: "0" },
        uniforms: {
          depthBuffer: new Uniform(null),
          focusDistance: new Uniform(0),
          focusRange: new Uniform(0),
          cameraNear: new Uniform(0.3),
          cameraFar: new Uniform(1e3),
        },
        blending: NoBlending,
        toneMapped: !1,
        depthWrite: !1,
        depthTest: !1,
        fragmentShader: circle_of_confusion_default,
        vertexShader: common_default,
      }),
        (this.uniforms.focalLength = this.uniforms.focusRange),
        this.copyCameraSettings(r));
    }
    get near() {
      return this.uniforms.cameraNear.value;
    }
    get far() {
      return this.uniforms.cameraFar.value;
    }
    set depthBuffer(r) {
      this.uniforms.depthBuffer.value = r;
    }
    set depthPacking(r) {
      ((this.defines.DEPTH_PACKING = r.toFixed(0)), (this.needsUpdate = !0));
    }
    setDepthBuffer(r, e = BasicDepthPacking) {
      ((this.depthBuffer = r), (this.depthPacking = e));
    }
    get focusDistance() {
      return this.uniforms.focusDistance.value;
    }
    set focusDistance(r) {
      this.uniforms.focusDistance.value = r;
    }
    get worldFocusDistance() {
      return -orthographicDepthToViewZ(this.focusDistance, this.near, this.far);
    }
    set worldFocusDistance(r) {
      this.focusDistance = viewZToOrthographicDepth(-r, this.near, this.far);
    }
    getFocusDistance(r) {
      this.uniforms.focusDistance.value = r;
    }
    setFocusDistance(r) {
      this.uniforms.focusDistance.value = r;
    }
    get focalLength() {
      return this.focusRange;
    }
    set focalLength(r) {
      this.focusRange = r;
    }
    get focusRange() {
      return this.uniforms.focusRange.value;
    }
    set focusRange(r) {
      this.uniforms.focusRange.value = r;
    }
    get worldFocusRange() {
      return -orthographicDepthToViewZ(this.focusRange, this.near, this.far);
    }
    set worldFocusRange(r) {
      this.focusRange = viewZToOrthographicDepth(-r, this.near, this.far);
    }
    getFocalLength(r) {
      return this.focusRange;
    }
    setFocalLength(r) {
      this.focusRange = r;
    }
    adoptCameraSettings(r) {
      this.copyCameraSettings(r);
    }
    copyCameraSettings(r) {
      r &&
        ((this.uniforms.cameraNear.value = r.near),
        (this.uniforms.cameraFar.value = r.far),
        r instanceof PerspectiveCamera
          ? (this.defines.PERSPECTIVE_CAMERA = "1")
          : delete this.defines.PERSPECTIVE_CAMERA,
        (this.needsUpdate = !0));
    }
  },
  mask_default = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef MASK_PRECISION_HIGH
uniform mediump sampler2D maskTexture;
#else
uniform lowp sampler2D maskTexture;
#endif
#if MASK_FUNCTION != 0
uniform float strength;
#endif
varying vec2 vUv;void main(){
#if COLOR_CHANNEL == 0
float mask=texture2D(maskTexture,vUv).r;
#elif COLOR_CHANNEL == 1
float mask=texture2D(maskTexture,vUv).g;
#elif COLOR_CHANNEL == 2
float mask=texture2D(maskTexture,vUv).b;
#else
float mask=texture2D(maskTexture,vUv).a;
#endif
#if MASK_FUNCTION == 0
#ifdef INVERTED
mask=step(mask,0.0);
#else
mask=1.0-step(mask,0.0);
#endif
#else
mask=clamp(mask*strength,0.0,1.0);
#ifdef INVERTED
mask=1.0-mask;
#endif
#endif
#if MASK_FUNCTION == 3
vec4 texel=texture2D(inputBuffer,vUv);gl_FragColor=vec4(mask*texel.rgb,texel.a);
#elif MASK_FUNCTION == 2
gl_FragColor=vec4(mask*texture2D(inputBuffer,vUv).rgb,mask);
#else
gl_FragColor=mask*texture2D(inputBuffer,vUv);
#endif
}`,
  MaskMaterial = class extends ShaderMaterial {
    constructor(r = null) {
      (super({
        name: "MaskMaterial",
        uniforms: {
          maskTexture: new Uniform(r),
          inputBuffer: new Uniform(null),
          strength: new Uniform(1),
        },
        blending: NoBlending,
        toneMapped: !1,
        depthWrite: !1,
        depthTest: !1,
        fragmentShader: mask_default,
        vertexShader: common_default,
      }),
        (this.colorChannel = ColorChannel.RED),
        (this.maskFunction = MaskFunction.DISCARD));
    }
    set inputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    setInputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    set maskTexture(r) {
      ((this.uniforms.maskTexture.value = r),
        delete this.defines.MASK_PRECISION_HIGH,
        r.type !== UnsignedByteType && (this.defines.MASK_PRECISION_HIGH = "1"),
        (this.needsUpdate = !0));
    }
    setMaskTexture(r) {
      this.maskTexture = r;
    }
    set colorChannel(r) {
      ((this.defines.COLOR_CHANNEL = r.toFixed(0)), (this.needsUpdate = !0));
    }
    setColorChannel(r) {
      this.colorChannel = r;
    }
    set maskFunction(r) {
      ((this.defines.MASK_FUNCTION = r.toFixed(0)), (this.needsUpdate = !0));
    }
    setMaskFunction(r) {
      this.maskFunction = r;
    }
    get inverted() {
      return this.defines.INVERTED !== void 0;
    }
    set inverted(r) {
      (this.inverted && !r
        ? delete this.defines.INVERTED
        : r && (this.defines.INVERTED = "1"),
        (this.needsUpdate = !0));
    }
    isInverted() {
      return this.inverted;
    }
    setInverted(r) {
      this.inverted = r;
    }
    get strength() {
      return this.uniforms.strength.value;
    }
    set strength(r) {
      this.uniforms.strength.value = r;
    }
    getStrength() {
      return this.strength;
    }
    setStrength(r) {
      this.strength = r;
    }
  },
  ShaderPass = class extends Pass {
    constructor(r, e = "inputBuffer") {
      (super("ShaderPass"), (this.fullscreenMaterial = r), (this.input = e));
    }
    setInput(r) {
      this.input = r;
    }
    render(r, e, i, s, a) {
      const o = this.fullscreenMaterial.uniforms;
      (e !== null &&
        o !== void 0 &&
        o[this.input] !== void 0 &&
        (o[this.input].value = e.texture),
        r.setRenderTarget(this.renderToScreen ? null : i),
        r.render(this.scene, this.camera));
    }
    initialize(r, e, i) {
      i !== void 0 &&
        i !== UnsignedByteType &&
        (this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1");
    }
  },
  depth_of_field_default = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D nearColorBuffer;uniform mediump sampler2D farColorBuffer;
#else
uniform lowp sampler2D nearColorBuffer;uniform lowp sampler2D farColorBuffer;
#endif
uniform lowp sampler2D nearCoCBuffer;uniform lowp sampler2D farCoCBuffer;uniform float scale;void mainImage(const in vec4 inputColor,const in vec2 uv,const in float depth,out vec4 outputColor){vec4 colorNear=texture2D(nearColorBuffer,uv);vec4 colorFar=texture2D(farColorBuffer,uv);
#if MASK_FUNCTION == 1
vec2 cocNearFar=vec2(texture2D(nearCoCBuffer,uv).r,colorFar.a);cocNearFar.x=min(cocNearFar.x*scale,1.0);
#else
vec2 cocNearFar=vec2(texture2D(nearCoCBuffer,uv).r,texture2D(farCoCBuffer,uv).g);cocNearFar=min(cocNearFar*scale,1.0);
#endif
vec4 result=inputColor*(1.0-cocNearFar.y)+colorFar;result=mix(result,colorNear,cocNearFar.x);outputColor=result;}`,
  DepthOfFieldEffect = class extends Effect {
    constructor(
      r,
      {
        blendFunction: e,
        worldFocusDistance: i,
        worldFocusRange: s,
        focusDistance: a = 0,
        focalLength: o = 0.1,
        focusRange: l = o,
        bokehScale: c = 1,
        resolutionScale: h = 1,
        width: d = Resolution.AUTO_SIZE,
        height: p = Resolution.AUTO_SIZE,
        resolutionX: f = d,
        resolutionY: _ = p,
      } = {},
    ) {
      (super("DepthOfFieldEffect", depth_of_field_default, {
        blendFunction: e,
        attributes: EffectAttribute.DEPTH,
        uniforms: new Map([
          ["nearColorBuffer", new Uniform(null)],
          ["farColorBuffer", new Uniform(null)],
          ["nearCoCBuffer", new Uniform(null)],
          ["farCoCBuffer", new Uniform(null)],
          ["scale", new Uniform(1)],
        ]),
      }),
        (this.camera = r),
        (this.renderTarget = new WebGLRenderTarget(1, 1, { depthBuffer: !1 })),
        (this.renderTarget.texture.name = "DoF.Intermediate"),
        (this.renderTargetMasked = this.renderTarget.clone()),
        (this.renderTargetMasked.texture.name = "DoF.Masked.Far"),
        (this.renderTargetNear = this.renderTarget.clone()),
        (this.renderTargetNear.texture.name = "DoF.Bokeh.Near"),
        (this.uniforms.get("nearColorBuffer").value =
          this.renderTargetNear.texture),
        (this.renderTargetFar = this.renderTarget.clone()),
        (this.renderTargetFar.texture.name = "DoF.Bokeh.Far"),
        (this.uniforms.get("farColorBuffer").value =
          this.renderTargetFar.texture),
        (this.renderTargetCoC = this.renderTarget.clone()),
        (this.renderTargetCoC.texture.name = "DoF.CoC"),
        (this.uniforms.get("farCoCBuffer").value =
          this.renderTargetCoC.texture),
        (this.renderTargetCoCBlurred = this.renderTargetCoC.clone()),
        (this.renderTargetCoCBlurred.texture.name = "DoF.CoC.Blurred"),
        (this.uniforms.get("nearCoCBuffer").value =
          this.renderTargetCoCBlurred.texture),
        (this.cocPass = new ShaderPass(new CircleOfConfusionMaterial(r))));
      const x = this.cocMaterial;
      ((x.focusDistance = a),
        (x.focusRange = l),
        i !== void 0 && (x.worldFocusDistance = i),
        s !== void 0 && (x.worldFocusRange = s),
        (this.blurPass = new KawaseBlurPass({
          resolutionScale: h,
          resolutionX: f,
          resolutionY: _,
          kernelSize: KernelSize.MEDIUM,
        })),
        (this.maskPass = new ShaderPass(
          new MaskMaterial(this.renderTargetCoC.texture),
        )));
      const b = this.maskPass.fullscreenMaterial;
      ((b.colorChannel = ColorChannel.GREEN),
        (this.maskFunction = MaskFunction.MULTIPLY_RGB),
        (this.bokehNearBasePass = new ShaderPass(new BokehMaterial(!1, !0))),
        (this.bokehNearBasePass.fullscreenMaterial.cocBuffer =
          this.renderTargetCoCBlurred.texture),
        (this.bokehNearFillPass = new ShaderPass(new BokehMaterial(!0, !0))),
        (this.bokehNearFillPass.fullscreenMaterial.cocBuffer =
          this.renderTargetCoCBlurred.texture),
        (this.bokehFarBasePass = new ShaderPass(new BokehMaterial(!1, !1))),
        (this.bokehFarBasePass.fullscreenMaterial.cocBuffer =
          this.renderTargetCoC.texture),
        (this.bokehFarFillPass = new ShaderPass(new BokehMaterial(!0, !1))),
        (this.bokehFarFillPass.fullscreenMaterial.cocBuffer =
          this.renderTargetCoC.texture),
        (this.target = null));
      const T = (this.resolution = new Resolution(this, f, _, h));
      (T.addEventListener("change", (M) =>
        this.setSize(T.baseWidth, T.baseHeight),
      ),
        (this.bokehScale = c));
    }
    set mainCamera(r) {
      ((this.camera = r), this.cocMaterial.copyCameraSettings(r));
    }
    get cocTexture() {
      return this.renderTargetCoC.texture;
    }
    get maskFunction() {
      return this.maskPass.fullscreenMaterial.maskFunction;
    }
    set maskFunction(r) {
      this.maskFunction !== r &&
        (this.defines.set("MASK_FUNCTION", r.toFixed(0)),
        (this.maskPass.fullscreenMaterial.maskFunction = r),
        this.setChanged());
    }
    get cocMaterial() {
      return this.cocPass.fullscreenMaterial;
    }
    get circleOfConfusionMaterial() {
      return this.cocMaterial;
    }
    getCircleOfConfusionMaterial() {
      return this.cocMaterial;
    }
    getBlurPass() {
      return this.blurPass;
    }
    getResolution() {
      return this.resolution;
    }
    get bokehScale() {
      return this.uniforms.get("scale").value;
    }
    set bokehScale(r) {
      ((this.bokehNearBasePass.fullscreenMaterial.scale = r),
        (this.bokehNearFillPass.fullscreenMaterial.scale = r),
        (this.bokehFarBasePass.fullscreenMaterial.scale = r),
        (this.bokehFarFillPass.fullscreenMaterial.scale = r),
        (this.maskPass.fullscreenMaterial.strength = r),
        (this.uniforms.get("scale").value = r));
    }
    getBokehScale() {
      return this.bokehScale;
    }
    setBokehScale(r) {
      this.bokehScale = r;
    }
    getTarget() {
      return this.target;
    }
    setTarget(r) {
      this.target = r;
    }
    calculateFocusDistance(r) {
      const e = this.camera,
        i = e.position.distanceTo(r);
      return viewZToOrthographicDepth(-i, e.near, e.far);
    }
    setDepthTexture(r, e = BasicDepthPacking) {
      ((this.cocMaterial.depthBuffer = r), (this.cocMaterial.depthPacking = e));
    }
    update(r, e, i) {
      const s = this.renderTarget,
        a = this.renderTargetCoC,
        o = this.renderTargetCoCBlurred,
        l = this.renderTargetMasked;
      if (this.target !== null) {
        const c = this.calculateFocusDistance(this.target);
        this.cocMaterial.focusDistance = c;
      }
      (this.cocPass.render(r, null, a),
        this.blurPass.render(r, a, o),
        this.maskPass.render(r, e, l),
        this.bokehFarBasePass.render(r, l, s),
        this.bokehFarFillPass.render(r, s, this.renderTargetFar),
        this.bokehNearBasePass.render(r, e, s),
        this.bokehNearFillPass.render(r, s, this.renderTargetNear));
    }
    setSize(r, e) {
      const i = this.resolution;
      i.setBaseSize(r, e);
      const s = i.width,
        a = i.height;
      (this.cocPass.setSize(r, e),
        this.blurPass.setSize(r, e),
        this.maskPass.setSize(r, e),
        this.renderTargetFar.setSize(r, e),
        this.renderTargetCoC.setSize(r, e),
        this.renderTargetMasked.setSize(r, e),
        this.renderTarget.setSize(s, a),
        this.renderTargetNear.setSize(s, a),
        this.renderTargetCoCBlurred.setSize(s, a),
        this.bokehNearBasePass.fullscreenMaterial.setSize(r, e),
        this.bokehNearFillPass.fullscreenMaterial.setSize(r, e),
        this.bokehFarBasePass.fullscreenMaterial.setSize(r, e),
        this.bokehFarFillPass.fullscreenMaterial.setSize(r, e));
    }
    initialize(r, e, i) {
      (this.cocPass.initialize(r, e, i),
        this.maskPass.initialize(r, e, i),
        this.bokehNearBasePass.initialize(r, e, i),
        this.bokehNearFillPass.initialize(r, e, i),
        this.bokehFarBasePass.initialize(r, e, i),
        this.bokehFarFillPass.initialize(r, e, i),
        this.blurPass.initialize(r, e, UnsignedByteType),
        r.capabilities.logarithmicDepthBuffer &&
          (this.cocPass.fullscreenMaterial.defines.LOG_DEPTH = "1"),
        i !== void 0 &&
          ((this.renderTarget.texture.type = i),
          (this.renderTargetNear.texture.type = i),
          (this.renderTargetFar.texture.type = i),
          (this.renderTargetMasked.texture.type = i),
          r !== null &&
            r.outputColorSpace === SRGBColorSpace &&
            ((this.renderTarget.texture.colorSpace = SRGBColorSpace),
            (this.renderTargetNear.texture.colorSpace = SRGBColorSpace),
            (this.renderTargetFar.texture.colorSpace = SRGBColorSpace),
            (this.renderTargetMasked.texture.colorSpace = SRGBColorSpace))));
    }
  },
  fxaa_default = `#define QUALITY(q) ((q) < 5 ? 1.0 : ((q) > 5 ? ((q) < 10 ? 2.0 : ((q) < 11 ? 4.0 : 8.0)) : 1.5))
#define ONE_OVER_TWELVE 0.08333333333333333
varying vec2 vUvDown;varying vec2 vUvUp;varying vec2 vUvLeft;varying vec2 vUvRight;varying vec2 vUvDownLeft;varying vec2 vUvUpRight;varying vec2 vUvUpLeft;varying vec2 vUvDownRight;vec4 fxaa(const in vec4 inputColor,const in vec2 uv){float lumaCenter=luminance(inputColor.rgb);float lumaDown=luminance(texture2D(inputBuffer,vUvDown).rgb);float lumaUp=luminance(texture2D(inputBuffer,vUvUp).rgb);float lumaLeft=luminance(texture2D(inputBuffer,vUvLeft).rgb);float lumaRight=luminance(texture2D(inputBuffer,vUvRight).rgb);float lumaMin=min(lumaCenter,min(min(lumaDown,lumaUp),min(lumaLeft,lumaRight)));float lumaMax=max(lumaCenter,max(max(lumaDown,lumaUp),max(lumaLeft,lumaRight)));float lumaRange=lumaMax-lumaMin;if(lumaRange<max(EDGE_THRESHOLD_MIN,lumaMax*EDGE_THRESHOLD_MAX)){return inputColor;}float lumaDownLeft=luminance(texture2D(inputBuffer,vUvDownLeft).rgb);float lumaUpRight=luminance(texture2D(inputBuffer,vUvUpRight).rgb);float lumaUpLeft=luminance(texture2D(inputBuffer,vUvUpLeft).rgb);float lumaDownRight=luminance(texture2D(inputBuffer,vUvDownRight).rgb);float lumaDownUp=lumaDown+lumaUp;float lumaLeftRight=lumaLeft+lumaRight;float lumaLeftCorners=lumaDownLeft+lumaUpLeft;float lumaDownCorners=lumaDownLeft+lumaDownRight;float lumaRightCorners=lumaDownRight+lumaUpRight;float lumaUpCorners=lumaUpRight+lumaUpLeft;float edgeHorizontal=(abs(-2.0*lumaLeft+lumaLeftCorners)+abs(-2.0*lumaCenter+lumaDownUp)*2.0+abs(-2.0*lumaRight+lumaRightCorners));float edgeVertical=(abs(-2.0*lumaUp+lumaUpCorners)+abs(-2.0*lumaCenter+lumaLeftRight)*2.0+abs(-2.0*lumaDown+lumaDownCorners));bool isHorizontal=(edgeHorizontal>=edgeVertical);float stepLength=isHorizontal?texelSize.y:texelSize.x;float luma1=isHorizontal?lumaDown:lumaLeft;float luma2=isHorizontal?lumaUp:lumaRight;float gradient1=abs(luma1-lumaCenter);float gradient2=abs(luma2-lumaCenter);bool is1Steepest=gradient1>=gradient2;float gradientScaled=0.25*max(gradient1,gradient2);float lumaLocalAverage=0.0;if(is1Steepest){stepLength=-stepLength;lumaLocalAverage=0.5*(luma1+lumaCenter);}else{lumaLocalAverage=0.5*(luma2+lumaCenter);}vec2 currentUv=uv;if(isHorizontal){currentUv.y+=stepLength*0.5;}else{currentUv.x+=stepLength*0.5;}vec2 offset=isHorizontal?vec2(texelSize.x,0.0):vec2(0.0,texelSize.y);vec2 uv1=currentUv-offset*QUALITY(0);vec2 uv2=currentUv+offset*QUALITY(0);float lumaEnd1=luminance(texture2D(inputBuffer,uv1).rgb);float lumaEnd2=luminance(texture2D(inputBuffer,uv2).rgb);lumaEnd1-=lumaLocalAverage;lumaEnd2-=lumaLocalAverage;bool reached1=abs(lumaEnd1)>=gradientScaled;bool reached2=abs(lumaEnd2)>=gradientScaled;bool reachedBoth=reached1&&reached2;if(!reached1){uv1-=offset*QUALITY(1);}if(!reached2){uv2+=offset*QUALITY(1);}if(!reachedBoth){for(int i=2;i<SAMPLES;++i){if(!reached1){lumaEnd1=luminance(texture2D(inputBuffer,uv1).rgb);lumaEnd1=lumaEnd1-lumaLocalAverage;}if(!reached2){lumaEnd2=luminance(texture2D(inputBuffer,uv2).rgb);lumaEnd2=lumaEnd2-lumaLocalAverage;}reached1=abs(lumaEnd1)>=gradientScaled;reached2=abs(lumaEnd2)>=gradientScaled;reachedBoth=reached1&&reached2;if(!reached1){uv1-=offset*QUALITY(i);}if(!reached2){uv2+=offset*QUALITY(i);}if(reachedBoth){break;}}}float distance1=isHorizontal?(uv.x-uv1.x):(uv.y-uv1.y);float distance2=isHorizontal?(uv2.x-uv.x):(uv2.y-uv.y);bool isDirection1=distance1<distance2;float distanceFinal=min(distance1,distance2);float edgeThickness=(distance1+distance2);bool isLumaCenterSmaller=lumaCenter<lumaLocalAverage;bool correctVariation1=(lumaEnd1<0.0)!=isLumaCenterSmaller;bool correctVariation2=(lumaEnd2<0.0)!=isLumaCenterSmaller;bool correctVariation=isDirection1?correctVariation1:correctVariation2;float pixelOffset=-distanceFinal/edgeThickness+0.5;float finalOffset=correctVariation?pixelOffset:0.0;float lumaAverage=ONE_OVER_TWELVE*(2.0*(lumaDownUp+lumaLeftRight)+lumaLeftCorners+lumaRightCorners);float subPixelOffset1=clamp(abs(lumaAverage-lumaCenter)/lumaRange,0.0,1.0);float subPixelOffset2=(-2.0*subPixelOffset1+3.0)*subPixelOffset1*subPixelOffset1;float subPixelOffsetFinal=subPixelOffset2*subPixelOffset2*SUBPIXEL_QUALITY;finalOffset=max(finalOffset,subPixelOffsetFinal);vec2 finalUv=uv;if(isHorizontal){finalUv.y+=finalOffset*stepLength;}else{finalUv.x+=finalOffset*stepLength;}return texture2D(inputBuffer,finalUv);}void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=fxaa(inputColor,uv);}`,
  fxaa_default2 =
    "varying vec2 vUvDown;varying vec2 vUvUp;varying vec2 vUvLeft;varying vec2 vUvRight;varying vec2 vUvDownLeft;varying vec2 vUvUpRight;varying vec2 vUvUpLeft;varying vec2 vUvDownRight;void mainSupport(const in vec2 uv){vUvDown=uv+vec2(0.0,-1.0)*texelSize;vUvUp=uv+vec2(0.0,1.0)*texelSize;vUvRight=uv+vec2(1.0,0.0)*texelSize;vUvLeft=uv+vec2(-1.0,0.0)*texelSize;vUvDownLeft=uv+vec2(-1.0,-1.0)*texelSize;vUvUpRight=uv+vec2(1.0,1.0)*texelSize;vUvUpLeft=uv+vec2(-1.0,1.0)*texelSize;vUvDownRight=uv+vec2(1.0,-1.0)*texelSize;}",
  FXAAEffect = class extends Effect {
    constructor({ blendFunction: r = BlendFunction.SRC } = {}) {
      super("FXAAEffect", fxaa_default, {
        vertexShader: fxaa_default2,
        blendFunction: r,
        defines: new Map([
          ["EDGE_THRESHOLD_MIN", "0.0312"],
          ["EDGE_THRESHOLD_MAX", "0.125"],
          ["SUBPIXEL_QUALITY", "0.75"],
          ["SAMPLES", "12"],
        ]),
      });
    }
    get minEdgeThreshold() {
      return Number(this.defines.get("EDGE_THRESHOLD_MIN"));
    }
    set minEdgeThreshold(r) {
      (this.defines.set("EDGE_THRESHOLD_MIN", r.toFixed(12)),
        this.setChanged());
    }
    get maxEdgeThreshold() {
      return Number(this.defines.get("EDGE_THRESHOLD_MAX"));
    }
    set maxEdgeThreshold(r) {
      (this.defines.set("EDGE_THRESHOLD_MAX", r.toFixed(12)),
        this.setChanged());
    }
    get subpixelQuality() {
      return Number(this.defines.get("SUBPIXEL_QUALITY"));
    }
    set subpixelQuality(r) {
      (this.defines.set("SUBPIXEL_QUALITY", r.toFixed(12)), this.setChanged());
    }
    get samples() {
      return Number(this.defines.get("SAMPLES"));
    }
    set samples(r) {
      (this.defines.set("SAMPLES", r.toFixed(0)), this.setChanged());
    }
  },
  DepthTestStrategy = { KEEP_MAX_DEPTH: 1, DISCARD_MAX_DEPTH: 2 },
  depth_mask_default = `#include <common>
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer0;uniform highp sampler2D depthBuffer1;
#else
uniform mediump sampler2D depthBuffer0;uniform mediump sampler2D depthBuffer1;
#endif
uniform sampler2D inputBuffer;uniform vec2 cameraNearFar;float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNearFar.x,cameraNearFar.y);
#else
return orthographicDepthToViewZ(depth,cameraNearFar.x,cameraNearFar.y);
#endif
}varying vec2 vUv;void main(){vec2 depth;
#if DEPTH_PACKING_0 == 3201
depth.x=unpackRGBAToDepth(texture2D(depthBuffer0,vUv));
#else
depth.x=texture2D(depthBuffer0,vUv).r;
#ifdef LOG_DEPTH
float d=pow(2.0,depth.x*log2(cameraNearFar.y+1.0))-1.0;float a=cameraNearFar.y/(cameraNearFar.y-cameraNearFar.x);float b=cameraNearFar.y*cameraNearFar.x/(cameraNearFar.x-cameraNearFar.y);depth.x=a+b/d;
#endif
#endif
#if DEPTH_PACKING_1 == 3201
depth.y=unpackRGBAToDepth(texture2D(depthBuffer1,vUv));
#else
depth.y=texture2D(depthBuffer1,vUv).r;
#ifdef LOG_DEPTH
float d=pow(2.0,depth.y*log2(cameraNearFar.y+1.0))-1.0;float a=cameraNearFar.y/(cameraNearFar.y-cameraNearFar.x);float b=cameraNearFar.y*cameraNearFar.x/(cameraNearFar.x-cameraNearFar.y);depth.y=a+b/d;
#endif
#endif
bool isMaxDepth=(depth.x==1.0);
#ifdef PERSPECTIVE_CAMERA
depth.x=viewZToOrthographicDepth(getViewZ(depth.x),cameraNearFar.x,cameraNearFar.y);depth.y=viewZToOrthographicDepth(getViewZ(depth.y),cameraNearFar.x,cameraNearFar.y);
#endif
#if DEPTH_TEST_STRATEGY == 0
bool keep=depthTest(depth.x,depth.y);
#elif DEPTH_TEST_STRATEGY == 1
bool keep=isMaxDepth||depthTest(depth.x,depth.y);
#else
bool keep=!isMaxDepth&&depthTest(depth.x,depth.y);
#endif
if(keep){gl_FragColor=texture2D(inputBuffer,vUv);}else{discard;}}`,
  DepthMaskMaterial = class extends ShaderMaterial {
    constructor() {
      (super({
        name: "DepthMaskMaterial",
        defines: {
          DEPTH_EPSILON: "0.0001",
          DEPTH_PACKING_0: "0",
          DEPTH_PACKING_1: "0",
          DEPTH_TEST_STRATEGY: DepthTestStrategy.KEEP_MAX_DEPTH,
        },
        uniforms: {
          inputBuffer: new Uniform(null),
          depthBuffer0: new Uniform(null),
          depthBuffer1: new Uniform(null),
          cameraNearFar: new Uniform(new Vector2(1, 1)),
        },
        blending: NoBlending,
        toneMapped: !1,
        depthWrite: !1,
        depthTest: !1,
        fragmentShader: depth_mask_default,
        vertexShader: common_default,
      }),
        (this.depthMode = LessDepth));
    }
    set depthBuffer0(r) {
      this.uniforms.depthBuffer0.value = r;
    }
    set depthPacking0(r) {
      ((this.defines.DEPTH_PACKING_0 = r.toFixed(0)), (this.needsUpdate = !0));
    }
    setDepthBuffer0(r, e = BasicDepthPacking) {
      ((this.depthBuffer0 = r), (this.depthPacking0 = e));
    }
    set depthBuffer1(r) {
      this.uniforms.depthBuffer1.value = r;
    }
    set depthPacking1(r) {
      ((this.defines.DEPTH_PACKING_1 = r.toFixed(0)), (this.needsUpdate = !0));
    }
    setDepthBuffer1(r, e = BasicDepthPacking) {
      ((this.depthBuffer1 = r), (this.depthPacking1 = e));
    }
    get maxDepthStrategy() {
      return Number(this.defines.DEPTH_TEST_STRATEGY);
    }
    set maxDepthStrategy(r) {
      ((this.defines.DEPTH_TEST_STRATEGY = r.toFixed(0)),
        (this.needsUpdate = !0));
    }
    get keepFar() {
      return this.maxDepthStrategy;
    }
    set keepFar(r) {
      this.maxDepthStrategy = r
        ? DepthTestStrategy.KEEP_MAX_DEPTH
        : DepthTestStrategy.DISCARD_MAX_DEPTH;
    }
    getMaxDepthStrategy() {
      return this.maxDepthStrategy;
    }
    setMaxDepthStrategy(r) {
      this.maxDepthStrategy = r;
    }
    get epsilon() {
      return Number(this.defines.DEPTH_EPSILON);
    }
    set epsilon(r) {
      ((this.defines.DEPTH_EPSILON = r.toFixed(16)), (this.needsUpdate = !0));
    }
    getEpsilon() {
      return this.epsilon;
    }
    setEpsilon(r) {
      this.epsilon = r;
    }
    get depthMode() {
      return Number(this.defines.DEPTH_MODE);
    }
    set depthMode(r) {
      let e;
      switch (r) {
        case NeverDepth:
          e = "false";
          break;
        case AlwaysDepth:
          e = "true";
          break;
        case EqualDepth:
          e = "abs(d1 - d0) <= DEPTH_EPSILON";
          break;
        case NotEqualDepth:
          e = "abs(d1 - d0) > DEPTH_EPSILON";
          break;
        case LessDepth:
          e = "d0 > d1";
          break;
        case LessEqualDepth:
          e = "d0 >= d1";
          break;
        case GreaterEqualDepth:
          e = "d0 <= d1";
          break;
        case GreaterDepth:
        default:
          e = "d0 < d1";
          break;
      }
      ((this.defines.DEPTH_MODE = r.toFixed(0)),
        (this.defines["depthTest(d0, d1)"] = e),
        (this.needsUpdate = !0));
    }
    getDepthMode() {
      return this.depthMode;
    }
    setDepthMode(r) {
      this.depthMode = r;
    }
    adoptCameraSettings(r) {
      this.copyCameraSettings(r);
    }
    copyCameraSettings(r) {
      r &&
        (this.uniforms.cameraNearFar.value.set(r.near, r.far),
        r instanceof PerspectiveCamera
          ? (this.defines.PERSPECTIVE_CAMERA = "1")
          : delete this.defines.PERSPECTIVE_CAMERA,
        (this.needsUpdate = !0));
    }
  },
  convolution_god_rays_default = `#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
uniform vec2 lightPosition;uniform float exposure;uniform float decay;uniform float density;uniform float weight;uniform float clampMax;varying vec2 vUv;void main(){vec2 coord=vUv;vec2 delta=lightPosition-coord;delta*=1.0/SAMPLES_FLOAT*density;float illuminationDecay=1.0;vec4 color=vec4(0.0);for(int i=0;i<SAMPLES_INT;++i){coord+=delta;vec4 texel=texture2D(inputBuffer,coord);texel*=illuminationDecay*weight;color+=texel;illuminationDecay*=decay;}gl_FragColor=clamp(color*exposure,0.0,clampMax);
#include <dithering_fragment>
}`,
  GodRaysMaterial = class extends ShaderMaterial {
    constructor(r) {
      super({
        name: "GodRaysMaterial",
        defines: { SAMPLES_INT: "60", SAMPLES_FLOAT: "60.0" },
        uniforms: {
          inputBuffer: new Uniform(null),
          lightPosition: new Uniform(r),
          density: new Uniform(1),
          decay: new Uniform(1),
          weight: new Uniform(1),
          exposure: new Uniform(1),
          clampMax: new Uniform(1),
        },
        blending: NoBlending,
        toneMapped: !1,
        depthWrite: !1,
        depthTest: !1,
        fragmentShader: convolution_god_rays_default,
        vertexShader: common_default,
      });
    }
    set inputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    setInputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    get lightPosition() {
      return this.uniforms.lightPosition.value;
    }
    getLightPosition() {
      return this.uniforms.lightPosition.value;
    }
    setLightPosition(r) {
      this.uniforms.lightPosition.value = r;
    }
    get density() {
      return this.uniforms.density.value;
    }
    set density(r) {
      this.uniforms.density.value = r;
    }
    getDensity() {
      return this.uniforms.density.value;
    }
    setDensity(r) {
      this.uniforms.density.value = r;
    }
    get decay() {
      return this.uniforms.decay.value;
    }
    set decay(r) {
      this.uniforms.decay.value = r;
    }
    getDecay() {
      return this.uniforms.decay.value;
    }
    setDecay(r) {
      this.uniforms.decay.value = r;
    }
    get weight() {
      return this.uniforms.weight.value;
    }
    set weight(r) {
      this.uniforms.weight.value = r;
    }
    getWeight() {
      return this.uniforms.weight.value;
    }
    setWeight(r) {
      this.uniforms.weight.value = r;
    }
    get exposure() {
      return this.uniforms.exposure.value;
    }
    set exposure(r) {
      this.uniforms.exposure.value = r;
    }
    getExposure() {
      return this.uniforms.exposure.value;
    }
    setExposure(r) {
      this.uniforms.exposure.value = r;
    }
    get maxIntensity() {
      return this.uniforms.clampMax.value;
    }
    set maxIntensity(r) {
      this.uniforms.clampMax.value = r;
    }
    getMaxIntensity() {
      return this.uniforms.clampMax.value;
    }
    setMaxIntensity(r) {
      this.uniforms.clampMax.value = r;
    }
    get samples() {
      return Number(this.defines.SAMPLES_INT);
    }
    set samples(r) {
      const e = Math.floor(r);
      ((this.defines.SAMPLES_INT = e.toFixed(0)),
        (this.defines.SAMPLES_FLOAT = e.toFixed(1)),
        (this.needsUpdate = !0));
    }
    getSamples() {
      return this.samples;
    }
    setSamples(r) {
      this.samples = r;
    }
  },
  RenderPass = class extends Pass {
    constructor(r, e, i = null) {
      (super("RenderPass", r, e),
        (this.needsSwap = !1),
        (this.clearPass = new ClearPass()),
        (this.overrideMaterialManager =
          i === null ? null : new OverrideMaterialManager(i)),
        (this.ignoreBackground = !1),
        (this.skipShadowMapUpdate = !1),
        (this.selection = null));
    }
    set mainScene(r) {
      this.scene = r;
    }
    set mainCamera(r) {
      this.camera = r;
    }
    get renderToScreen() {
      return super.renderToScreen;
    }
    set renderToScreen(r) {
      ((super.renderToScreen = r), (this.clearPass.renderToScreen = r));
    }
    get overrideMaterial() {
      const r = this.overrideMaterialManager;
      return r !== null ? r.material : null;
    }
    set overrideMaterial(r) {
      const e = this.overrideMaterialManager;
      r !== null
        ? e !== null
          ? e.setMaterial(r)
          : (this.overrideMaterialManager = new OverrideMaterialManager(r))
        : e !== null && (e.dispose(), (this.overrideMaterialManager = null));
    }
    getOverrideMaterial() {
      return this.overrideMaterial;
    }
    setOverrideMaterial(r) {
      this.overrideMaterial = r;
    }
    get clear() {
      return this.clearPass.enabled;
    }
    set clear(r) {
      this.clearPass.enabled = r;
    }
    getSelection() {
      return this.selection;
    }
    setSelection(r) {
      this.selection = r;
    }
    isBackgroundDisabled() {
      return this.ignoreBackground;
    }
    setBackgroundDisabled(r) {
      this.ignoreBackground = r;
    }
    isShadowMapDisabled() {
      return this.skipShadowMapUpdate;
    }
    setShadowMapDisabled(r) {
      this.skipShadowMapUpdate = r;
    }
    getClearPass() {
      return this.clearPass;
    }
    render(r, e, i, s, a) {
      const o = this.scene,
        l = this.camera,
        c = this.selection,
        h = l.layers.mask,
        d = o.background,
        p = r.shadowMap.autoUpdate,
        f = this.renderToScreen ? null : e;
      (c !== null && l.layers.set(c.getLayer()),
        this.skipShadowMapUpdate && (r.shadowMap.autoUpdate = !1),
        (this.ignoreBackground || this.clearPass.overrideClearColor !== null) &&
          (o.background = null),
        this.clearPass.enabled && this.clearPass.render(r, e),
        r.setRenderTarget(f),
        this.overrideMaterialManager !== null
          ? this.overrideMaterialManager.render(r, o, l)
          : r.render(o, l),
        (l.layers.mask = h),
        (o.background = d),
        (r.shadowMap.autoUpdate = p));
    }
  },
  god_rays_default = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=texture2D(map,uv);}`,
  v = new Vector3(),
  m = new Matrix4(),
  GodRaysEffect = class extends Effect {
    constructor(
      r,
      e,
      {
        blendFunction: i = BlendFunction.SCREEN,
        samples: s = 60,
        density: a = 0.96,
        decay: o = 0.9,
        weight: l = 0.4,
        exposure: c = 0.6,
        clampMax: h = 1,
        blur: d = !0,
        kernelSize: p = KernelSize.SMALL,
        resolutionScale: f = 0.5,
        width: _ = Resolution.AUTO_SIZE,
        height: x = Resolution.AUTO_SIZE,
        resolutionX: b = _,
        resolutionY: T = x,
      } = {},
    ) {
      (super("GodRaysEffect", god_rays_default, {
        blendFunction: i,
        attributes: EffectAttribute.DEPTH,
        uniforms: new Map([["map", new Uniform(null)]]),
      }),
        (this.camera = r),
        (this._lightSource = e),
        (this.lightSource = e),
        (this.lightScene = new Scene()),
        (this.screenPosition = new Vector2()),
        (this.renderTargetA = new WebGLRenderTarget(1, 1, { depthBuffer: !1 })),
        (this.renderTargetA.texture.name = "GodRays.Target.A"),
        (this.renderTargetB = this.renderTargetA.clone()),
        (this.renderTargetB.texture.name = "GodRays.Target.B"),
        (this.uniforms.get("map").value = this.renderTargetB.texture),
        (this.renderTargetLight = new WebGLRenderTarget(1, 1)),
        (this.renderTargetLight.texture.name = "GodRays.Light"),
        (this.renderTargetLight.depthTexture = new DepthTexture()),
        (this.renderPassLight = new RenderPass(this.lightScene, r)),
        (this.renderPassLight.clearPass.overrideClearColor = new Color(0)),
        (this.clearPass = new ClearPass(!0, !1, !1)),
        (this.clearPass.overrideClearColor = new Color(0)),
        (this.blurPass = new KawaseBlurPass({ kernelSize: p })),
        (this.blurPass.enabled = d),
        (this.depthMaskPass = new ShaderPass(new DepthMaskMaterial())));
      const M = this.depthMaskMaterial;
      ((M.depthBuffer1 = this.renderTargetLight.depthTexture),
        M.copyCameraSettings(r),
        (this.godRaysPass = new ShaderPass(
          new GodRaysMaterial(this.screenPosition),
        )));
      const w = this.godRaysMaterial;
      ((w.density = a),
        (w.decay = o),
        (w.weight = l),
        (w.exposure = c),
        (w.maxIntensity = h),
        (w.samples = s));
      const D = (this.resolution = new Resolution(this, b, T, f));
      D.addEventListener("change", (R) =>
        this.setSize(D.baseWidth, D.baseHeight),
      );
    }
    set mainCamera(r) {
      ((this.camera = r),
        (this.renderPassLight.mainCamera = r),
        this.depthMaskMaterial.copyCameraSettings(r));
    }
    get lightSource() {
      return this._lightSource;
    }
    set lightSource(r) {
      ((this._lightSource = r),
        r !== null &&
          ((r.material.depthWrite = !1), (r.material.transparent = !0)));
    }
    getBlurPass() {
      return this.blurPass;
    }
    get texture() {
      return this.renderTargetB.texture;
    }
    getTexture() {
      return this.texture;
    }
    get depthMaskMaterial() {
      return this.depthMaskPass.fullscreenMaterial;
    }
    get godRaysMaterial() {
      return this.godRaysPass.fullscreenMaterial;
    }
    getGodRaysMaterial() {
      return this.godRaysMaterial;
    }
    getResolution() {
      return this.resolution;
    }
    get width() {
      return this.resolution.width;
    }
    set width(r) {
      this.resolution.preferredWidth = r;
    }
    get height() {
      return this.resolution.height;
    }
    set height(r) {
      this.resolution.preferredHeight = r;
    }
    get dithering() {
      return this.godRaysMaterial.dithering;
    }
    set dithering(r) {
      const e = this.godRaysMaterial;
      ((e.dithering = r), (e.needsUpdate = !0));
    }
    get blur() {
      return this.blurPass.enabled;
    }
    set blur(r) {
      this.blurPass.enabled = r;
    }
    get kernelSize() {
      return this.blurPass.kernelSize;
    }
    set kernelSize(r) {
      this.blurPass.kernelSize = r;
    }
    getResolutionScale() {
      return this.resolution.scale;
    }
    setResolutionScale(r) {
      this.resolution.scale = r;
    }
    get samples() {
      return this.godRaysMaterial.samples;
    }
    set samples(r) {
      this.godRaysMaterial.samples = r;
    }
    setDepthTexture(r, e = BasicDepthPacking) {
      ((this.depthMaskPass.fullscreenMaterial.depthBuffer0 = r),
        (this.depthMaskPass.fullscreenMaterial.depthPacking0 = e));
    }
    update(r, e, i) {
      const s = this.lightSource,
        a = s.parent,
        o = s.matrixAutoUpdate,
        l = this.renderTargetA,
        c = this.renderTargetLight;
      ((s.material.depthWrite = !0),
        (s.matrixAutoUpdate = !1),
        s.updateWorldMatrix(!0, !1),
        a !== null && (o || m.copy(s.matrix), s.matrix.copy(s.matrixWorld)),
        this.lightScene.add(s),
        this.renderPassLight.render(r, c),
        this.clearPass.render(r, l),
        this.depthMaskPass.render(r, c, l),
        (s.material.depthWrite = !1),
        (s.matrixAutoUpdate = o),
        a !== null && (o || s.matrix.copy(m), a.add(s)),
        v.setFromMatrixPosition(s.matrixWorld).project(this.camera),
        this.screenPosition.set(
          Math.min(Math.max((v.x + 1) * 0.5, -1), 2),
          Math.min(Math.max((v.y + 1) * 0.5, -1), 2),
        ),
        this.blurPass.enabled && this.blurPass.render(r, l, l),
        this.godRaysPass.render(r, l, this.renderTargetB));
    }
    setSize(r, e) {
      const i = this.resolution;
      i.setBaseSize(r, e);
      const s = i.width,
        a = i.height;
      (this.renderTargetA.setSize(s, a),
        this.renderTargetB.setSize(s, a),
        this.renderTargetLight.setSize(s, a),
        this.blurPass.resolution.copy(i));
    }
    initialize(r, e, i) {
      (this.blurPass.initialize(r, e, i),
        this.renderPassLight.initialize(r, e, i),
        this.depthMaskPass.initialize(r, e, i),
        this.godRaysPass.initialize(r, e, i),
        i !== void 0 &&
          ((this.renderTargetA.texture.type = i),
          (this.renderTargetB.texture.type = i),
          (this.renderTargetLight.texture.type = i),
          r !== null &&
            r.outputColorSpace === SRGBColorSpace &&
            ((this.renderTargetA.texture.colorSpace = SRGBColorSpace),
            (this.renderTargetB.texture.colorSpace = SRGBColorSpace),
            (this.renderTargetLight.texture.colorSpace = SRGBColorSpace))));
    }
  },
  EdgeDetectionMode = { COLOR: 2 },
  PredicationMode = { DISABLED: 0 },
  SMAAPreset = { LOW: 0, MEDIUM: 1, HIGH: 2, ULTRA: 3 },
  ToneMappingMode = {
    LINEAR: 0,
    REINHARD: 1,
    REINHARD2: 2,
    REINHARD2_ADAPTIVE: 3,
    OPTIMIZED_CINEON: 5,
    CINEON: 5,
    ACES_FILMIC: 6,
    AGX: 7,
    NEUTRAL: 8,
  },
  DepthPass = class extends Pass {
    constructor(
      r,
      e,
      {
        renderTarget: i,
        resolutionScale: s = 1,
        width: a = Resolution.AUTO_SIZE,
        height: o = Resolution.AUTO_SIZE,
        resolutionX: l = a,
        resolutionY: c = o,
      } = {},
    ) {
      (super("DepthPass"),
        (this.needsSwap = !1),
        (this.renderPass = new RenderPass(
          r,
          e,
          new MeshDepthMaterial({ depthPacking: RGBADepthPacking }),
        )));
      const h = this.renderPass;
      ((h.skipShadowMapUpdate = !0), (h.ignoreBackground = !0));
      const d = h.clearPass;
      ((d.overrideClearColor = new Color(16777215)),
        (d.overrideClearAlpha = 1),
        (this.renderTarget = i),
        this.renderTarget === void 0 &&
          ((this.renderTarget = new WebGLRenderTarget(1, 1, {
            minFilter: NearestFilter,
            magFilter: NearestFilter,
          })),
          (this.renderTarget.texture.name = "DepthPass.Target")));
      const p = (this.resolution = new Resolution(this, l, c, s));
      p.addEventListener("change", (f) =>
        this.setSize(p.baseWidth, p.baseHeight),
      );
    }
    set mainScene(r) {
      this.renderPass.mainScene = r;
    }
    set mainCamera(r) {
      this.renderPass.mainCamera = r;
    }
    get texture() {
      return this.renderTarget.texture;
    }
    getTexture() {
      return this.renderTarget.texture;
    }
    getResolution() {
      return this.resolution;
    }
    getResolutionScale() {
      return this.resolution.scale;
    }
    setResolutionScale(r) {
      this.resolution.scale = r;
    }
    render(r, e, i, s, a) {
      const o = this.renderToScreen ? null : this.renderTarget;
      this.renderPass.render(r, o);
    }
    setSize(r, e) {
      const i = this.resolution;
      (i.setBaseSize(r, e), this.renderTarget.setSize(i.width, i.height));
    }
  },
  SelectiveBloomEffect = class extends BloomEffect {
    constructor(r, e, i) {
      (super(i),
        this.setAttributes(this.getAttributes() | EffectAttribute.DEPTH),
        (this.camera = e),
        (this.depthPass = new DepthPass(r, e)),
        (this.clearPass = new ClearPass(!0, !1, !1)),
        (this.clearPass.overrideClearColor = new Color(0)),
        (this.depthMaskPass = new ShaderPass(new DepthMaskMaterial())));
      const s = this.depthMaskMaterial;
      (s.copyCameraSettings(e),
        (s.depthBuffer1 = this.depthPass.texture),
        (s.depthPacking1 = RGBADepthPacking),
        (s.depthMode = EqualDepth),
        (this.renderTargetMasked = new WebGLRenderTarget(1, 1, {
          depthBuffer: !1,
        })),
        (this.renderTargetMasked.texture.name = "Bloom.Masked"),
        (this.selection = new Selection()),
        (this._inverted = !1),
        (this._ignoreBackground = !1));
    }
    set mainScene(r) {
      this.depthPass.mainScene = r;
    }
    set mainCamera(r) {
      ((this.camera = r),
        (this.depthPass.mainCamera = r),
        this.depthMaskMaterial.copyCameraSettings(r));
    }
    getSelection() {
      return this.selection;
    }
    get depthMaskMaterial() {
      return this.depthMaskPass.fullscreenMaterial;
    }
    get inverted() {
      return this._inverted;
    }
    set inverted(r) {
      ((this._inverted = r),
        (this.depthMaskMaterial.depthMode = r ? NotEqualDepth : EqualDepth));
    }
    isInverted() {
      return this.inverted;
    }
    setInverted(r) {
      this.inverted = r;
    }
    get ignoreBackground() {
      return this._ignoreBackground;
    }
    set ignoreBackground(r) {
      ((this._ignoreBackground = r),
        (this.depthMaskMaterial.maxDepthStrategy = r
          ? DepthTestStrategy.DISCARD_MAX_DEPTH
          : DepthTestStrategy.KEEP_MAX_DEPTH));
    }
    isBackgroundDisabled() {
      return this.ignoreBackground;
    }
    setBackgroundDisabled(r) {
      this.ignoreBackground = r;
    }
    setDepthTexture(r, e = BasicDepthPacking) {
      ((this.depthMaskMaterial.depthBuffer0 = r),
        (this.depthMaskMaterial.depthPacking0 = e));
    }
    update(r, e, i) {
      const s = this.camera,
        a = this.selection,
        o = this.inverted;
      let l = e;
      if (this.ignoreBackground || !o || a.size > 0) {
        const c = s.layers.mask;
        (s.layers.set(a.layer),
          this.depthPass.render(r),
          (s.layers.mask = c),
          (l = this.renderTargetMasked),
          this.clearPass.render(r, l),
          this.depthMaskPass.render(r, e, l));
      }
      super.update(r, l, i);
    }
    setSize(r, e) {
      (super.setSize(r, e),
        this.renderTargetMasked.setSize(r, e),
        this.depthPass.setSize(r, e));
    }
    initialize(r, e, i) {
      (super.initialize(r, e, i),
        this.clearPass.initialize(r, e, i),
        this.depthPass.initialize(r, e, i),
        this.depthMaskPass.initialize(r, e, i),
        r !== null &&
          r.capabilities.logarithmicDepthBuffer &&
          (this.depthMaskPass.fullscreenMaterial.defines.LOG_DEPTH = "1"),
        i !== void 0 &&
          ((this.renderTargetMasked.texture.type = i),
          r !== null &&
            r.outputColorSpace === SRGBColorSpace &&
            (this.renderTargetMasked.texture.colorSpace = SRGBColorSpace)));
    }
  },
  edge_detection_default = `varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;
#if EDGE_DETECTION_MODE != 0
varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;
#endif
#if EDGE_DETECTION_MODE == 1
#include <common>
#endif
#if EDGE_DETECTION_MODE == 0 || PREDICATION_MODE == 1
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}vec3 gatherNeighbors(){float p=readDepth(vUv);float pLeft=readDepth(vUv0);float pTop=readDepth(vUv1);return vec3(p,pLeft,pTop);}
#elif PREDICATION_MODE == 2
uniform sampler2D predicationBuffer;vec3 gatherNeighbors(){float p=texture2D(predicationBuffer,vUv).r;float pLeft=texture2D(predicationBuffer,vUv0).r;float pTop=texture2D(predicationBuffer,vUv1).r;return vec3(p,pLeft,pTop);}
#endif
#if PREDICATION_MODE != 0
vec2 calculatePredicatedThreshold(){vec3 neighbours=gatherNeighbors();vec2 delta=abs(neighbours.xx-neighbours.yz);vec2 edges=step(PREDICATION_THRESHOLD,delta);return PREDICATION_SCALE*EDGE_THRESHOLD*(1.0-PREDICATION_STRENGTH*edges);}
#endif
#if EDGE_DETECTION_MODE != 0
uniform sampler2D inputBuffer;
#endif
void main(){
#if EDGE_DETECTION_MODE == 0
const vec2 threshold=vec2(DEPTH_THRESHOLD);
#elif PREDICATION_MODE != 0
vec2 threshold=calculatePredicatedThreshold();
#else
const vec2 threshold=vec2(EDGE_THRESHOLD);
#endif
#if EDGE_DETECTION_MODE == 0
vec3 neighbors=gatherNeighbors();vec2 delta=abs(neighbors.xx-vec2(neighbors.y,neighbors.z));vec2 edges=step(threshold,delta);if(dot(edges,vec2(1.0))==0.0){discard;}gl_FragColor=vec4(edges,0.0,1.0);
#elif EDGE_DETECTION_MODE == 1
float l=luminance(texture2D(inputBuffer,vUv).rgb);float lLeft=luminance(texture2D(inputBuffer,vUv0).rgb);float lTop=luminance(texture2D(inputBuffer,vUv1).rgb);vec4 delta;delta.xy=abs(l-vec2(lLeft,lTop));vec2 edges=step(threshold,delta.xy);if(dot(edges,vec2(1.0))==0.0){discard;}float lRight=luminance(texture2D(inputBuffer,vUv2).rgb);float lBottom=luminance(texture2D(inputBuffer,vUv3).rgb);delta.zw=abs(l-vec2(lRight,lBottom));vec2 maxDelta=max(delta.xy,delta.zw);float lLeftLeft=luminance(texture2D(inputBuffer,vUv4).rgb);float lTopTop=luminance(texture2D(inputBuffer,vUv5).rgb);delta.zw=abs(vec2(lLeft,lTop)-vec2(lLeftLeft,lTopTop));maxDelta=max(maxDelta.xy,delta.zw);float finalDelta=max(maxDelta.x,maxDelta.y);edges.xy*=step(finalDelta,LOCAL_CONTRAST_ADAPTATION_FACTOR*delta.xy);gl_FragColor=vec4(edges,0.0,1.0);
#elif EDGE_DETECTION_MODE == 2
vec4 delta;vec3 c=texture2D(inputBuffer,vUv).rgb;vec3 cLeft=texture2D(inputBuffer,vUv0).rgb;vec3 t=abs(c-cLeft);delta.x=max(max(t.r,t.g),t.b);vec3 cTop=texture2D(inputBuffer,vUv1).rgb;t=abs(c-cTop);delta.y=max(max(t.r,t.g),t.b);vec2 edges=step(threshold,delta.xy);if(dot(edges,vec2(1.0))==0.0){discard;}vec3 cRight=texture2D(inputBuffer,vUv2).rgb;t=abs(c-cRight);delta.z=max(max(t.r,t.g),t.b);vec3 cBottom=texture2D(inputBuffer,vUv3).rgb;t=abs(c-cBottom);delta.w=max(max(t.r,t.g),t.b);vec2 maxDelta=max(delta.xy,delta.zw);vec3 cLeftLeft=texture2D(inputBuffer,vUv4).rgb;t=abs(c-cLeftLeft);delta.z=max(max(t.r,t.g),t.b);vec3 cTopTop=texture2D(inputBuffer,vUv5).rgb;t=abs(c-cTopTop);delta.w=max(max(t.r,t.g),t.b);maxDelta=max(maxDelta.xy,delta.zw);float finalDelta=max(maxDelta.x,maxDelta.y);edges*=step(finalDelta,LOCAL_CONTRAST_ADAPTATION_FACTOR*delta.xy);gl_FragColor=vec4(edges,0.0,1.0);
#endif
}`,
  edge_detection_default2 = `uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;
#if EDGE_DETECTION_MODE != 0
varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;
#endif
void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,0.0);vUv1=vUv+texelSize*vec2(0.0,-1.0);
#if EDGE_DETECTION_MODE != 0
vUv2=vUv+texelSize*vec2(1.0,0.0);vUv3=vUv+texelSize*vec2(0.0,1.0);vUv4=vUv+texelSize*vec2(-2.0,0.0);vUv5=vUv+texelSize*vec2(0.0,-2.0);
#endif
gl_Position=vec4(position.xy,1.0,1.0);}`,
  EdgeDetectionMaterial = class extends ShaderMaterial {
    constructor(r = new Vector2(), e = EdgeDetectionMode.COLOR) {
      (super({
        name: "EdgeDetectionMaterial",
        defines: {
          THREE_REVISION: REVISION.replace(/\D+/g, ""),
          LOCAL_CONTRAST_ADAPTATION_FACTOR: "2.0",
          EDGE_THRESHOLD: "0.1",
          DEPTH_THRESHOLD: "0.01",
          PREDICATION_MODE: "0",
          PREDICATION_THRESHOLD: "0.01",
          PREDICATION_SCALE: "2.0",
          PREDICATION_STRENGTH: "1.0",
          DEPTH_PACKING: "0",
        },
        uniforms: {
          inputBuffer: new Uniform(null),
          depthBuffer: new Uniform(null),
          predicationBuffer: new Uniform(null),
          texelSize: new Uniform(r),
        },
        blending: NoBlending,
        toneMapped: !1,
        depthWrite: !1,
        depthTest: !1,
        fragmentShader: edge_detection_default,
        vertexShader: edge_detection_default2,
      }),
        (this.edgeDetectionMode = e));
    }
    set depthBuffer(r) {
      this.uniforms.depthBuffer.value = r;
    }
    set depthPacking(r) {
      ((this.defines.DEPTH_PACKING = r.toFixed(0)), (this.needsUpdate = !0));
    }
    setDepthBuffer(r, e = BasicDepthPacking) {
      ((this.depthBuffer = r), (this.depthPacking = e));
    }
    get edgeDetectionMode() {
      return Number(this.defines.EDGE_DETECTION_MODE);
    }
    set edgeDetectionMode(r) {
      ((this.defines.EDGE_DETECTION_MODE = r.toFixed(0)),
        (this.needsUpdate = !0));
    }
    getEdgeDetectionMode() {
      return this.edgeDetectionMode;
    }
    setEdgeDetectionMode(r) {
      this.edgeDetectionMode = r;
    }
    get localContrastAdaptationFactor() {
      return Number(this.defines.LOCAL_CONTRAST_ADAPTATION_FACTOR);
    }
    set localContrastAdaptationFactor(r) {
      ((this.defines.LOCAL_CONTRAST_ADAPTATION_FACTOR = r.toFixed("6")),
        (this.needsUpdate = !0));
    }
    getLocalContrastAdaptationFactor() {
      return this.localContrastAdaptationFactor;
    }
    setLocalContrastAdaptationFactor(r) {
      this.localContrastAdaptationFactor = r;
    }
    get edgeDetectionThreshold() {
      return Number(this.defines.EDGE_THRESHOLD);
    }
    set edgeDetectionThreshold(r) {
      ((this.defines.EDGE_THRESHOLD = r.toFixed("6")),
        (this.defines.DEPTH_THRESHOLD = (r * 0.1).toFixed("6")),
        (this.needsUpdate = !0));
    }
    getEdgeDetectionThreshold() {
      return this.edgeDetectionThreshold;
    }
    setEdgeDetectionThreshold(r) {
      this.edgeDetectionThreshold = r;
    }
    get predicationMode() {
      return Number(this.defines.PREDICATION_MODE);
    }
    set predicationMode(r) {
      ((this.defines.PREDICATION_MODE = r.toFixed(0)), (this.needsUpdate = !0));
    }
    getPredicationMode() {
      return this.predicationMode;
    }
    setPredicationMode(r) {
      this.predicationMode = r;
    }
    set predicationBuffer(r) {
      this.uniforms.predicationBuffer.value = r;
    }
    setPredicationBuffer(r) {
      this.uniforms.predicationBuffer.value = r;
    }
    get predicationThreshold() {
      return Number(this.defines.PREDICATION_THRESHOLD);
    }
    set predicationThreshold(r) {
      ((this.defines.PREDICATION_THRESHOLD = r.toFixed("6")),
        (this.needsUpdate = !0));
    }
    getPredicationThreshold() {
      return this.predicationThreshold;
    }
    setPredicationThreshold(r) {
      this.predicationThreshold = r;
    }
    get predicationScale() {
      return Number(this.defines.PREDICATION_SCALE);
    }
    set predicationScale(r) {
      ((this.defines.PREDICATION_SCALE = r.toFixed("6")),
        (this.needsUpdate = !0));
    }
    getPredicationScale() {
      return this.predicationScale;
    }
    setPredicationScale(r) {
      this.predicationScale = r;
    }
    get predicationStrength() {
      return Number(this.defines.PREDICATION_STRENGTH);
    }
    set predicationStrength(r) {
      ((this.defines.PREDICATION_STRENGTH = r.toFixed("6")),
        (this.needsUpdate = !0));
    }
    getPredicationStrength() {
      return this.predicationStrength;
    }
    setPredicationStrength(r) {
      this.predicationStrength = r;
    }
    setSize(r, e) {
      this.uniforms.texelSize.value.set(1 / r, 1 / e);
    }
  },
  smaa_weights_default = `#define sampleLevelZeroOffset(t, coord, offset) texture2D(t, coord + offset * texelSize)
#if __VERSION__ < 300
#define round(v) floor(v + 0.5)
#endif
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
uniform lowp sampler2D areaTexture;uniform lowp sampler2D searchTexture;uniform vec2 texelSize;uniform vec2 resolution;varying vec2 vUv;varying vec4 vOffset[3];varying vec2 vPixCoord;void movec(const in bvec2 c,inout vec2 variable,const in vec2 value){if(c.x){variable.x=value.x;}if(c.y){variable.y=value.y;}}void movec(const in bvec4 c,inout vec4 variable,const in vec4 value){movec(c.xy,variable.xy,value.xy);movec(c.zw,variable.zw,value.zw);}vec2 decodeDiagBilinearAccess(in vec2 e){e.r=e.r*abs(5.0*e.r-5.0*0.75);return round(e);}vec4 decodeDiagBilinearAccess(in vec4 e){e.rb=e.rb*abs(5.0*e.rb-5.0*0.75);return round(e);}vec2 searchDiag1(const in vec2 texCoord,const in vec2 dir,out vec2 e){vec4 coord=vec4(texCoord,-1.0,1.0);vec3 t=vec3(texelSize,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(coord.z<float(MAX_SEARCH_STEPS_DIAG_INT-1)&&coord.w>0.9)){break;}coord.xyz=t*vec3(dir,1.0)+coord.xyz;e=texture2D(inputBuffer,coord.xy).rg;coord.w=dot(e,vec2(0.5));}return coord.zw;}vec2 searchDiag2(const in vec2 texCoord,const in vec2 dir,out vec2 e){vec4 coord=vec4(texCoord,-1.0,1.0);coord.x+=0.25*texelSize.x;vec3 t=vec3(texelSize,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(coord.z<float(MAX_SEARCH_STEPS_DIAG_INT-1)&&coord.w>0.9)){break;}coord.xyz=t*vec3(dir,1.0)+coord.xyz;e=texture2D(inputBuffer,coord.xy).rg;e=decodeDiagBilinearAccess(e);coord.w=dot(e,vec2(0.5));}return coord.zw;}vec2 areaDiag(const in vec2 dist,const in vec2 e,const in float offset){vec2 texCoord=vec2(AREATEX_MAX_DISTANCE_DIAG,AREATEX_MAX_DISTANCE_DIAG)*e+dist;texCoord=AREATEX_PIXEL_SIZE*texCoord+0.5*AREATEX_PIXEL_SIZE;texCoord.x+=0.5;texCoord.y+=AREATEX_SUBTEX_SIZE*offset;return texture2D(areaTexture,texCoord).rg;}vec2 calculateDiagWeights(const in vec2 texCoord,const in vec2 e,const in vec4 subsampleIndices){vec2 weights=vec2(0.0);vec4 d;vec2 end;if(e.r>0.0){d.xz=searchDiag1(texCoord,vec2(-1.0,1.0),end);d.x+=float(end.y>0.9);}else{d.xz=vec2(0.0);}d.yw=searchDiag1(texCoord,vec2(1.0,-1.0),end);if(d.x+d.y>2.0){vec4 coords=vec4(-d.x+0.25,d.x,d.y,-d.y-0.25)*texelSize.xyxy+texCoord.xyxy;vec4 c;c.xy=sampleLevelZeroOffset(inputBuffer,coords.xy,vec2(-1,0)).rg;c.zw=sampleLevelZeroOffset(inputBuffer,coords.zw,vec2(1,0)).rg;c.yxwz=decodeDiagBilinearAccess(c.xyzw);vec2 cc=vec2(2.0)*c.xz+c.yw;movec(bvec2(step(0.9,d.zw)),cc,vec2(0.0));weights+=areaDiag(d.xy,cc,subsampleIndices.z);}d.xz=searchDiag2(texCoord,vec2(-1.0,-1.0),end);if(sampleLevelZeroOffset(inputBuffer,texCoord,vec2(1,0)).r>0.0){d.yw=searchDiag2(texCoord,vec2(1.0),end);d.y+=float(end.y>0.9);}else{d.yw=vec2(0.0);}if(d.x+d.y>2.0){vec4 coords=vec4(-d.x,-d.x,d.y,d.y)*texelSize.xyxy+texCoord.xyxy;vec4 c;c.x=sampleLevelZeroOffset(inputBuffer,coords.xy,vec2(-1,0)).g;c.y=sampleLevelZeroOffset(inputBuffer,coords.xy,vec2(0,-1)).r;c.zw=sampleLevelZeroOffset(inputBuffer,coords.zw,vec2(1,0)).gr;vec2 cc=vec2(2.0)*c.xz+c.yw;movec(bvec2(step(0.9,d.zw)),cc,vec2(0.0));weights+=areaDiag(d.xy,cc,subsampleIndices.w).gr;}return weights;}float searchLength(const in vec2 e,const in float offset){vec2 scale=SEARCHTEX_SIZE*vec2(0.5,-1.0);vec2 bias=SEARCHTEX_SIZE*vec2(offset,1.0);scale+=vec2(-1.0,1.0);bias+=vec2(0.5,-0.5);scale*=1.0/SEARCHTEX_PACKED_SIZE;bias*=1.0/SEARCHTEX_PACKED_SIZE;return texture2D(searchTexture,scale*e+bias).r;}float searchXLeft(in vec2 texCoord,const in float end){vec2 e=vec2(0.0,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(texCoord.x>end&&e.g>0.8281&&e.r==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=vec2(-2.0,0.0)*texelSize+texCoord;}float offset=-(255.0/127.0)*searchLength(e,0.0)+3.25;return texelSize.x*offset+texCoord.x;}float searchXRight(vec2 texCoord,const in float end){vec2 e=vec2(0.0,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(texCoord.x<end&&e.g>0.8281&&e.r==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=vec2(2.0,0.0)*texelSize.xy+texCoord;}float offset=-(255.0/127.0)*searchLength(e,0.5)+3.25;return-texelSize.x*offset+texCoord.x;}float searchYUp(vec2 texCoord,const in float end){vec2 e=vec2(1.0,0.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(texCoord.y>end&&e.r>0.8281&&e.g==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=-vec2(0.0,2.0)*texelSize.xy+texCoord;}float offset=-(255.0/127.0)*searchLength(e.gr,0.0)+3.25;return texelSize.y*offset+texCoord.y;}float searchYDown(vec2 texCoord,const in float end){vec2 e=vec2(1.0,0.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;i++){if(!(texCoord.y<end&&e.r>0.8281&&e.g==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=vec2(0.0,2.0)*texelSize.xy+texCoord;}float offset=-(255.0/127.0)*searchLength(e.gr,0.5)+3.25;return-texelSize.y*offset+texCoord.y;}vec2 area(const in vec2 dist,const in float e1,const in float e2,const in float offset){vec2 texCoord=vec2(AREATEX_MAX_DISTANCE)*round(4.0*vec2(e1,e2))+dist;texCoord=AREATEX_PIXEL_SIZE*texCoord+0.5*AREATEX_PIXEL_SIZE;texCoord.y=AREATEX_SUBTEX_SIZE*offset+texCoord.y;return texture2D(areaTexture,texCoord).rg;}void detectHorizontalCornerPattern(inout vec2 weights,const in vec4 texCoord,const in vec2 d){
#if !defined(DISABLE_CORNER_DETECTION)
vec2 leftRight=step(d.xy,d.yx);vec2 rounding=(1.0-CORNER_ROUNDING_NORM)*leftRight;rounding/=leftRight.x+leftRight.y;vec2 factor=vec2(1.0);factor.x-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(0,1)).r;factor.x-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(1,1)).r;factor.y-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(0,-2)).r;factor.y-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(1,-2)).r;weights*=clamp(factor,0.0,1.0);
#endif
}void detectVerticalCornerPattern(inout vec2 weights,const in vec4 texCoord,const in vec2 d){
#if !defined(DISABLE_CORNER_DETECTION)
vec2 leftRight=step(d.xy,d.yx);vec2 rounding=(1.0-CORNER_ROUNDING_NORM)*leftRight;rounding/=leftRight.x+leftRight.y;vec2 factor=vec2(1.0);factor.x-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(1,0)).g;factor.x-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(1,1)).g;factor.y-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(-2,0)).g;factor.y-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(-2,1)).g;weights*=clamp(factor,0.0,1.0);
#endif
}void main(){vec4 weights=vec4(0.0);vec4 subsampleIndices=vec4(0.0);vec2 e=texture2D(inputBuffer,vUv).rg;if(e.g>0.0){
#if !defined(DISABLE_DIAG_DETECTION)
weights.rg=calculateDiagWeights(vUv,e,subsampleIndices);if(weights.r==-weights.g){
#endif
vec2 d;vec3 coords;coords.x=searchXLeft(vOffset[0].xy,vOffset[2].x);coords.y=vOffset[1].y;d.x=coords.x;float e1=texture2D(inputBuffer,coords.xy).r;coords.z=searchXRight(vOffset[0].zw,vOffset[2].y);d.y=coords.z;d=round(resolution.xx*d+-vPixCoord.xx);vec2 sqrtD=sqrt(abs(d));float e2=sampleLevelZeroOffset(inputBuffer,coords.zy,vec2(1,0)).r;weights.rg=area(sqrtD,e1,e2,subsampleIndices.y);coords.y=vUv.y;detectHorizontalCornerPattern(weights.rg,coords.xyzy,d);
#if !defined(DISABLE_DIAG_DETECTION)
}else{e.r=0.0;}
#endif
}if(e.r>0.0){vec2 d;vec3 coords;coords.y=searchYUp(vOffset[1].xy,vOffset[2].z);coords.x=vOffset[0].x;d.x=coords.y;float e1=texture2D(inputBuffer,coords.xy).g;coords.z=searchYDown(vOffset[1].zw,vOffset[2].w);d.y=coords.z;d=round(resolution.yy*d-vPixCoord.yy);vec2 sqrtD=sqrt(abs(d));float e2=sampleLevelZeroOffset(inputBuffer,coords.xz,vec2(0,1)).g;weights.ba=area(sqrtD,e1,e2,subsampleIndices.x);coords.x=vUv.x;detectVerticalCornerPattern(weights.ba,coords.xyxz,d);}gl_FragColor=weights;}`,
  smaa_weights_default2 =
    "uniform vec2 texelSize;uniform vec2 resolution;varying vec2 vUv;varying vec4 vOffset[3];varying vec2 vPixCoord;void main(){vUv=position.xy*0.5+0.5;vPixCoord=vUv*resolution;vOffset[0]=vUv.xyxy+texelSize.xyxy*vec4(-0.25,-0.125,1.25,-0.125);vOffset[1]=vUv.xyxy+texelSize.xyxy*vec4(-0.125,-0.25,-0.125,1.25);vOffset[2]=vec4(vOffset[0].xz,vOffset[1].yw)+vec4(-2.0,2.0,-2.0,2.0)*texelSize.xxyy*MAX_SEARCH_STEPS_FLOAT;gl_Position=vec4(position.xy,1.0,1.0);}",
  SMAAWeightsMaterial = class extends ShaderMaterial {
    constructor(r = new Vector2(), e = new Vector2()) {
      super({
        name: "SMAAWeightsMaterial",
        defines: {
          MAX_SEARCH_STEPS_INT: "16",
          MAX_SEARCH_STEPS_FLOAT: "16.0",
          MAX_SEARCH_STEPS_DIAG_INT: "8",
          MAX_SEARCH_STEPS_DIAG_FLOAT: "8.0",
          CORNER_ROUNDING: "25",
          CORNER_ROUNDING_NORM: "0.25",
          AREATEX_MAX_DISTANCE: "16.0",
          AREATEX_MAX_DISTANCE_DIAG: "20.0",
          AREATEX_PIXEL_SIZE: "(1.0 / vec2(160.0, 560.0))",
          AREATEX_SUBTEX_SIZE: "(1.0 / 7.0)",
          SEARCHTEX_SIZE: "vec2(66.0, 33.0)",
          SEARCHTEX_PACKED_SIZE: "vec2(64.0, 16.0)",
        },
        uniforms: {
          inputBuffer: new Uniform(null),
          searchTexture: new Uniform(null),
          areaTexture: new Uniform(null),
          resolution: new Uniform(e),
          texelSize: new Uniform(r),
        },
        blending: NoBlending,
        toneMapped: !1,
        depthWrite: !1,
        depthTest: !1,
        fragmentShader: smaa_weights_default,
        vertexShader: smaa_weights_default2,
      });
    }
    set inputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    setInputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    get searchTexture() {
      return this.uniforms.searchTexture.value;
    }
    set searchTexture(r) {
      this.uniforms.searchTexture.value = r;
    }
    get areaTexture() {
      return this.uniforms.areaTexture.value;
    }
    set areaTexture(r) {
      this.uniforms.areaTexture.value = r;
    }
    setLookupTextures(r, e) {
      ((this.searchTexture = r), (this.areaTexture = e));
    }
    get orthogonalSearchSteps() {
      return Number(this.defines.MAX_SEARCH_STEPS_INT);
    }
    set orthogonalSearchSteps(r) {
      const e = Math.min(Math.max(r, 0), 112);
      ((this.defines.MAX_SEARCH_STEPS_INT = e.toFixed("0")),
        (this.defines.MAX_SEARCH_STEPS_FLOAT = e.toFixed("1")),
        (this.needsUpdate = !0));
    }
    setOrthogonalSearchSteps(r) {
      this.orthogonalSearchSteps = r;
    }
    get diagonalSearchSteps() {
      return Number(this.defines.MAX_SEARCH_STEPS_DIAG_INT);
    }
    set diagonalSearchSteps(r) {
      const e = Math.min(Math.max(r, 0), 20);
      ((this.defines.MAX_SEARCH_STEPS_DIAG_INT = e.toFixed("0")),
        (this.defines.MAX_SEARCH_STEPS_DIAG_FLOAT = e.toFixed("1")),
        (this.needsUpdate = !0));
    }
    setDiagonalSearchSteps(r) {
      this.diagonalSearchSteps = r;
    }
    get diagonalDetection() {
      return this.defines.DISABLE_DIAG_DETECTION === void 0;
    }
    set diagonalDetection(r) {
      (r
        ? delete this.defines.DISABLE_DIAG_DETECTION
        : (this.defines.DISABLE_DIAG_DETECTION = "1"),
        (this.needsUpdate = !0));
    }
    isDiagonalDetectionEnabled() {
      return this.diagonalDetection;
    }
    setDiagonalDetectionEnabled(r) {
      this.diagonalDetection = r;
    }
    get cornerRounding() {
      return Number(this.defines.CORNER_ROUNDING);
    }
    set cornerRounding(r) {
      const e = Math.min(Math.max(r, 0), 100);
      ((this.defines.CORNER_ROUNDING = e.toFixed("4")),
        (this.defines.CORNER_ROUNDING_NORM = (e / 100).toFixed("4")),
        (this.needsUpdate = !0));
    }
    setCornerRounding(r) {
      this.cornerRounding = r;
    }
    get cornerDetection() {
      return this.defines.DISABLE_CORNER_DETECTION === void 0;
    }
    set cornerDetection(r) {
      (r
        ? delete this.defines.DISABLE_CORNER_DETECTION
        : (this.defines.DISABLE_CORNER_DETECTION = "1"),
        (this.needsUpdate = !0));
    }
    isCornerRoundingEnabled() {
      return this.cornerDetection;
    }
    setCornerRoundingEnabled(r) {
      this.cornerDetection = r;
    }
    setSize(r, e) {
      const i = this.uniforms;
      (i.texelSize.value.set(1 / r, 1 / e), i.resolution.value.set(r, e));
    }
  },
  searchImageDataURL_default =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAQCAYAAACm53kpAAAAeElEQVRYR+2XSwqAMAxEJ168ePEqwRSKhIIiuHjJqiU0gWE+1CQdApcVAMUAuARaMGCX1MIL/Ow13++9lW2s3mW9MWvsnWc/2fvGygwPAN4E8QzAA4CXAB6AHjG4JTHYI1ey3pcx6FHnEfhLDOIBKAmUBK6/ANUDTlROXAHd9EC1AAAAAElFTkSuQmCC",
  areaImageDataURL_default =
    "data:image/png;base64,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",
  smaa_default =
    "uniform sampler2D weightMap;varying vec2 vOffset0;varying vec2 vOffset1;void movec(const in bvec2 c,inout vec2 variable,const in vec2 value){if(c.x){variable.x=value.x;}if(c.y){variable.y=value.y;}}void movec(const in bvec4 c,inout vec4 variable,const in vec4 value){movec(c.xy,variable.xy,value.xy);movec(c.zw,variable.zw,value.zw);}void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){vec4 a;a.x=texture2D(weightMap,vOffset0).a;a.y=texture2D(weightMap,vOffset1).g;a.wz=texture2D(weightMap,uv).rb;vec4 color=inputColor;if(dot(a,vec4(1.0))>=1e-5){bool h=max(a.x,a.z)>max(a.y,a.w);vec4 blendingOffset=vec4(0.0,a.y,0.0,a.w);vec2 blendingWeight=a.yw;movec(bvec4(h),blendingOffset,vec4(a.x,0.0,a.z,0.0));movec(bvec2(h),blendingWeight,a.xz);blendingWeight/=dot(blendingWeight,vec2(1.0));vec4 blendingCoord=blendingOffset*vec4(texelSize,-texelSize)+uv.xyxy;color=blendingWeight.x*texture2D(inputBuffer,blendingCoord.xy);color+=blendingWeight.y*texture2D(inputBuffer,blendingCoord.zw);}outputColor=color;}",
  smaa_default2 =
    "varying vec2 vOffset0;varying vec2 vOffset1;void mainSupport(const in vec2 uv){vOffset0=uv+texelSize*vec2(1.0,0.0);vOffset1=uv+texelSize*vec2(0.0,1.0);}",
  SMAAEffect = class extends Effect {
    constructor({
      blendFunction: r = BlendFunction.SRC,
      preset: e = SMAAPreset.MEDIUM,
      edgeDetectionMode: i = EdgeDetectionMode.COLOR,
      predicationMode: s = PredicationMode.DISABLED,
    } = {}) {
      super("SMAAEffect", smaa_default, {
        vertexShader: smaa_default2,
        blendFunction: r,
        attributes: EffectAttribute.CONVOLUTION | EffectAttribute.DEPTH,
        uniforms: new Map([["weightMap", new Uniform(null)]]),
      });
      let a, o;
      (arguments.length > 1 &&
        ((a = arguments[0]),
        (o = arguments[1]),
        arguments.length > 2 && (e = arguments[2]),
        arguments.length > 3 && (i = arguments[3])),
        (this.renderTargetEdges = new WebGLRenderTarget(1, 1, {
          depthBuffer: !1,
        })),
        (this.renderTargetEdges.texture.name = "SMAA.Edges"),
        (this.renderTargetWeights = this.renderTargetEdges.clone()),
        (this.renderTargetWeights.texture.name = "SMAA.Weights"),
        (this.uniforms.get("weightMap").value =
          this.renderTargetWeights.texture),
        (this.clearPass = new ClearPass(!0, !1, !1)),
        (this.clearPass.overrideClearColor = new Color(0)),
        (this.clearPass.overrideClearAlpha = 1),
        (this.edgeDetectionPass = new ShaderPass(new EdgeDetectionMaterial())),
        (this.edgeDetectionMaterial.edgeDetectionMode = i),
        (this.edgeDetectionMaterial.predicationMode = s),
        (this.weightsPass = new ShaderPass(new SMAAWeightsMaterial())));
      const l = new LoadingManager();
      ((l.onLoad = () => {
        const c = new Texture(a);
        ((c.name = "SMAA.Search"),
          (c.magFilter = NearestFilter),
          (c.minFilter = NearestFilter),
          (c.generateMipmaps = !1),
          (c.needsUpdate = !0),
          (c.flipY = !0),
          (this.weightsMaterial.searchTexture = c));
        const h = new Texture(o);
        ((h.name = "SMAA.Area"),
          (h.magFilter = LinearFilter),
          (h.minFilter = LinearFilter),
          (h.generateMipmaps = !1),
          (h.needsUpdate = !0),
          (h.flipY = !1),
          (this.weightsMaterial.areaTexture = h),
          this.dispatchEvent({ type: "load" }));
      }),
        l.itemStart("search"),
        l.itemStart("area"),
        a !== void 0 && o !== void 0
          ? (l.itemEnd("search"), l.itemEnd("area"))
          : typeof Image < "u" &&
            ((a = new Image()),
            (o = new Image()),
            a.addEventListener("load", () => l.itemEnd("search")),
            o.addEventListener("load", () => l.itemEnd("area")),
            (a.src = searchImageDataURL_default),
            (o.src = areaImageDataURL_default)),
        this.applyPreset(e));
    }
    get edgesTexture() {
      return this.renderTargetEdges.texture;
    }
    getEdgesTexture() {
      return this.edgesTexture;
    }
    get weightsTexture() {
      return this.renderTargetWeights.texture;
    }
    getWeightsTexture() {
      return this.weightsTexture;
    }
    get edgeDetectionMaterial() {
      return this.edgeDetectionPass.fullscreenMaterial;
    }
    get colorEdgesMaterial() {
      return this.edgeDetectionMaterial;
    }
    getEdgeDetectionMaterial() {
      return this.edgeDetectionMaterial;
    }
    get weightsMaterial() {
      return this.weightsPass.fullscreenMaterial;
    }
    getWeightsMaterial() {
      return this.weightsMaterial;
    }
    setEdgeDetectionThreshold(r) {
      this.edgeDetectionMaterial.edgeDetectionThreshold = r;
    }
    setOrthogonalSearchSteps(r) {
      this.weightsMaterial.orthogonalSearchSteps = r;
    }
    applyPreset(r) {
      const e = this.edgeDetectionMaterial,
        i = this.weightsMaterial;
      switch (r) {
        case SMAAPreset.LOW:
          ((e.edgeDetectionThreshold = 0.15),
            (i.orthogonalSearchSteps = 4),
            (i.diagonalDetection = !1),
            (i.cornerDetection = !1));
          break;
        case SMAAPreset.MEDIUM:
          ((e.edgeDetectionThreshold = 0.1),
            (i.orthogonalSearchSteps = 8),
            (i.diagonalDetection = !1),
            (i.cornerDetection = !1));
          break;
        case SMAAPreset.HIGH:
          ((e.edgeDetectionThreshold = 0.1),
            (i.orthogonalSearchSteps = 16),
            (i.diagonalSearchSteps = 8),
            (i.cornerRounding = 25),
            (i.diagonalDetection = !0),
            (i.cornerDetection = !0));
          break;
        case SMAAPreset.ULTRA:
          ((e.edgeDetectionThreshold = 0.05),
            (i.orthogonalSearchSteps = 32),
            (i.diagonalSearchSteps = 16),
            (i.cornerRounding = 25),
            (i.diagonalDetection = !0),
            (i.cornerDetection = !0));
          break;
      }
    }
    setDepthTexture(r, e = BasicDepthPacking) {
      ((this.edgeDetectionMaterial.depthBuffer = r),
        (this.edgeDetectionMaterial.depthPacking = e));
    }
    update(r, e, i) {
      (this.clearPass.render(r, this.renderTargetEdges),
        this.edgeDetectionPass.render(r, e, this.renderTargetEdges),
        this.weightsPass.render(
          r,
          this.renderTargetEdges,
          this.renderTargetWeights,
        ));
    }
    setSize(r, e) {
      (this.edgeDetectionMaterial.setSize(r, e),
        this.weightsMaterial.setSize(r, e),
        this.renderTargetEdges.setSize(r, e),
        this.renderTargetWeights.setSize(r, e));
    }
    dispose() {
      const { searchTexture: r, areaTexture: e } = this.weightsMaterial;
      (r !== null && e !== null && (r.dispose(), e.dispose()), super.dispose());
    }
    static get searchImageDataURL() {
      return searchImageDataURL_default;
    }
    static get areaImageDataURL() {
      return areaImageDataURL_default;
    }
  },
  adaptive_luminance_default = `#include <packing>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
uniform lowp sampler2D luminanceBuffer0;uniform lowp sampler2D luminanceBuffer1;uniform float minLuminance;uniform float deltaTime;uniform float tau;varying vec2 vUv;void main(){float l0=unpackRGBAToFloat(texture2D(luminanceBuffer0,vUv));
#if __VERSION__ < 300
float l1=texture2DLodEXT(luminanceBuffer1,vUv,MIP_LEVEL_1X1).r;
#else
float l1=textureLod(luminanceBuffer1,vUv,MIP_LEVEL_1X1).r;
#endif
l0=max(minLuminance,l0);l1=max(minLuminance,l1);float adaptedLum=l0+(l1-l0)*(1.0-exp(-deltaTime*tau));gl_FragColor=(adaptedLum==1.0)?vec4(1.0):packFloatToRGBA(adaptedLum);}`,
  AdaptiveLuminanceMaterial = class extends ShaderMaterial {
    constructor() {
      super({
        name: "AdaptiveLuminanceMaterial",
        defines: { MIP_LEVEL_1X1: "0.0" },
        uniforms: {
          luminanceBuffer0: new Uniform(null),
          luminanceBuffer1: new Uniform(null),
          minLuminance: new Uniform(0.01),
          deltaTime: new Uniform(0),
          tau: new Uniform(1),
        },
        extensions: { shaderTextureLOD: !0 },
        blending: NoBlending,
        toneMapped: !1,
        depthWrite: !1,
        depthTest: !1,
        fragmentShader: adaptive_luminance_default,
        vertexShader: common_default,
      });
    }
    set luminanceBuffer0(r) {
      this.uniforms.luminanceBuffer0.value = r;
    }
    setLuminanceBuffer0(r) {
      this.uniforms.luminanceBuffer0.value = r;
    }
    set luminanceBuffer1(r) {
      this.uniforms.luminanceBuffer1.value = r;
    }
    setLuminanceBuffer1(r) {
      this.uniforms.luminanceBuffer1.value = r;
    }
    set mipLevel1x1(r) {
      ((this.defines.MIP_LEVEL_1X1 = r.toFixed(1)), (this.needsUpdate = !0));
    }
    setMipLevel1x1(r) {
      this.mipLevel1x1 = r;
    }
    set deltaTime(r) {
      this.uniforms.deltaTime.value = r;
    }
    setDeltaTime(r) {
      this.uniforms.deltaTime.value = r;
    }
    get minLuminance() {
      return this.uniforms.minLuminance.value;
    }
    set minLuminance(r) {
      this.uniforms.minLuminance.value = r;
    }
    getMinLuminance() {
      return this.uniforms.minLuminance.value;
    }
    setMinLuminance(r) {
      this.uniforms.minLuminance.value = r;
    }
    get adaptationRate() {
      return this.uniforms.tau.value;
    }
    set adaptationRate(r) {
      this.uniforms.tau.value = r;
    }
    getAdaptationRate() {
      return this.uniforms.tau.value;
    }
    setAdaptationRate(r) {
      this.uniforms.tau.value = r;
    }
  },
  AdaptiveLuminancePass = class extends Pass {
    constructor(r, { minLuminance: e = 0.01, adaptationRate: i = 1 } = {}) {
      (super("AdaptiveLuminancePass"),
        (this.fullscreenMaterial = new AdaptiveLuminanceMaterial()),
        (this.needsSwap = !1),
        (this.renderTargetPrevious = new WebGLRenderTarget(1, 1, {
          minFilter: NearestFilter,
          magFilter: NearestFilter,
          depthBuffer: !1,
        })),
        (this.renderTargetPrevious.texture.name = "Luminance.Previous"));
      const s = this.fullscreenMaterial;
      ((s.luminanceBuffer0 = this.renderTargetPrevious.texture),
        (s.luminanceBuffer1 = r),
        (s.minLuminance = e),
        (s.adaptationRate = i),
        (this.renderTargetAdapted = this.renderTargetPrevious.clone()),
        (this.renderTargetAdapted.texture.name = "Luminance.Adapted"),
        (this.copyPass = new CopyPass(this.renderTargetPrevious, !1)));
    }
    get texture() {
      return this.renderTargetAdapted.texture;
    }
    getTexture() {
      return this.renderTargetAdapted.texture;
    }
    set mipLevel1x1(r) {
      this.fullscreenMaterial.mipLevel1x1 = r;
    }
    get adaptationRate() {
      return this.fullscreenMaterial.adaptationRate;
    }
    set adaptationRate(r) {
      this.fullscreenMaterial.adaptationRate = r;
    }
    render(r, e, i, s, a) {
      ((this.fullscreenMaterial.deltaTime = s),
        r.setRenderTarget(
          this.renderToScreen ? null : this.renderTargetAdapted,
        ),
        r.render(this.scene, this.camera),
        this.copyPass.render(r, this.renderTargetAdapted));
    }
  },
  tone_mapping_default = `#include <tonemapping_pars_fragment>
uniform float whitePoint;
#if TONE_MAPPING_MODE == 2 || TONE_MAPPING_MODE == 3
uniform float middleGrey;
#if TONE_MAPPING_MODE == 3
uniform lowp sampler2D luminanceBuffer;
#else
uniform float averageLuminance;
#endif
vec3 Reinhard2ToneMapping(vec3 color){color*=toneMappingExposure;float l=luminance(color);
#if TONE_MAPPING_MODE == 3
float lumAvg=unpackRGBAToFloat(texture2D(luminanceBuffer,vec2(0.5)));
#else
float lumAvg=averageLuminance;
#endif
float lumScaled=(l*middleGrey)/max(lumAvg,1e-6);float lumCompressed=lumScaled*(1.0+lumScaled/(whitePoint*whitePoint));lumCompressed/=(1.0+lumScaled);return clamp(lumCompressed*color,0.0,1.0);}
#elif TONE_MAPPING_MODE == 4
#define A 0.15
#define B 0.50
#define C 0.10
#define D 0.20
#define E 0.02
#define F 0.30
vec3 Uncharted2Helper(const in vec3 x){return((x*(A*x+C*B)+D*E)/(x*(A*x+B)+D*F))-E/F;}vec3 Uncharted2ToneMapping(vec3 color){color*=toneMappingExposure;return clamp(Uncharted2Helper(color)/Uncharted2Helper(vec3(whitePoint)),0.0,1.0);}
#endif
void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){
#if TONE_MAPPING_MODE == 2 || TONE_MAPPING_MODE == 3
outputColor=vec4(Reinhard2ToneMapping(inputColor.rgb),inputColor.a);
#elif TONE_MAPPING_MODE == 4
outputColor=vec4(Uncharted2ToneMapping(inputColor.rgb),inputColor.a);
#else
outputColor=vec4(toneMapping(inputColor.rgb),inputColor.a);
#endif
}`,
  ToneMappingEffect = class extends Effect {
    constructor({
      blendFunction: r = BlendFunction.SRC,
      adaptive: e = !1,
      mode: i = e ? ToneMappingMode.REINHARD2_ADAPTIVE : ToneMappingMode.AGX,
      resolution: s = 256,
      maxLuminance: a = 4,
      whitePoint: o = a,
      middleGrey: l = 0.6,
      minLuminance: c = 0.01,
      averageLuminance: h = 1,
      adaptationRate: d = 1,
    } = {}) {
      (super("ToneMappingEffect", tone_mapping_default, {
        blendFunction: r,
        uniforms: new Map([
          ["luminanceBuffer", new Uniform(null)],
          ["maxLuminance", new Uniform(a)],
          ["whitePoint", new Uniform(o)],
          ["middleGrey", new Uniform(l)],
          ["averageLuminance", new Uniform(h)],
        ]),
      }),
        (this.renderTargetLuminance = new WebGLRenderTarget(1, 1, {
          minFilter: LinearMipmapLinearFilter,
          depthBuffer: !1,
        })),
        (this.renderTargetLuminance.texture.generateMipmaps = !0),
        (this.renderTargetLuminance.texture.name = "Luminance"),
        (this.luminancePass = new LuminancePass({
          renderTarget: this.renderTargetLuminance,
        })),
        (this.adaptiveLuminancePass = new AdaptiveLuminancePass(
          this.luminancePass.texture,
          { minLuminance: c, adaptationRate: d },
        )),
        (this.uniforms.get("luminanceBuffer").value =
          this.adaptiveLuminancePass.texture),
        (this.resolution = s),
        (this.mode = i));
    }
    get mode() {
      return Number(this.defines.get("TONE_MAPPING_MODE"));
    }
    set mode(r) {
      if (this.mode === r) return;
      const i =
        REVISION.replace(/\D+/g, "") >= 168
          ? "CineonToneMapping(texel)"
          : "OptimizedCineonToneMapping(texel)";
      switch (
        (this.defines.clear(),
        this.defines.set("TONE_MAPPING_MODE", r.toFixed(0)),
        r)
      ) {
        case ToneMappingMode.LINEAR:
          this.defines.set("toneMapping(texel)", "LinearToneMapping(texel)");
          break;
        case ToneMappingMode.REINHARD:
          this.defines.set("toneMapping(texel)", "ReinhardToneMapping(texel)");
          break;
        case ToneMappingMode.CINEON:
        case ToneMappingMode.OPTIMIZED_CINEON:
          this.defines.set("toneMapping(texel)", i);
          break;
        case ToneMappingMode.ACES_FILMIC:
          this.defines.set(
            "toneMapping(texel)",
            "ACESFilmicToneMapping(texel)",
          );
          break;
        case ToneMappingMode.AGX:
          this.defines.set("toneMapping(texel)", "AgXToneMapping(texel)");
          break;
        case ToneMappingMode.NEUTRAL:
          this.defines.set("toneMapping(texel)", "NeutralToneMapping(texel)");
          break;
        default:
          this.defines.set("toneMapping(texel)", "texel");
          break;
      }
      ((this.adaptiveLuminancePass.enabled =
        r === ToneMappingMode.REINHARD2_ADAPTIVE),
        this.setChanged());
    }
    getMode() {
      return this.mode;
    }
    setMode(r) {
      this.mode = r;
    }
    get whitePoint() {
      return this.uniforms.get("whitePoint").value;
    }
    set whitePoint(r) {
      this.uniforms.get("whitePoint").value = r;
    }
    get middleGrey() {
      return this.uniforms.get("middleGrey").value;
    }
    set middleGrey(r) {
      this.uniforms.get("middleGrey").value = r;
    }
    get averageLuminance() {
      return this.uniforms.get("averageLuminance").value;
    }
    set averageLuminance(r) {
      this.uniforms.get("averageLuminance").value = r;
    }
    get adaptiveLuminanceMaterial() {
      return this.adaptiveLuminancePass.fullscreenMaterial;
    }
    getAdaptiveLuminanceMaterial() {
      return this.adaptiveLuminanceMaterial;
    }
    get resolution() {
      return this.luminancePass.resolution.width;
    }
    set resolution(r) {
      const e = Math.max(0, Math.ceil(Math.log2(r))),
        i = Math.pow(2, e);
      (this.luminancePass.resolution.setPreferredSize(i, i),
        (this.adaptiveLuminanceMaterial.mipLevel1x1 = e));
    }
    getResolution() {
      return this.resolution;
    }
    setResolution(r) {
      this.resolution = r;
    }
    get adaptive() {
      return this.mode === ToneMappingMode.REINHARD2_ADAPTIVE;
    }
    set adaptive(r) {
      this.mode = r
        ? ToneMappingMode.REINHARD2_ADAPTIVE
        : ToneMappingMode.REINHARD2;
    }
    get adaptationRate() {
      return this.adaptiveLuminanceMaterial.adaptationRate;
    }
    set adaptationRate(r) {
      this.adaptiveLuminanceMaterial.adaptationRate = r;
    }
    get distinction() {
      return (console.warn(this.name, "distinction was removed."), 1);
    }
    set distinction(r) {
      console.warn(this.name, "distinction was removed.");
    }
    update(r, e, i) {
      this.adaptiveLuminancePass.enabled &&
        (this.luminancePass.render(r, e),
        this.adaptiveLuminancePass.render(r, null, null, i));
    }
    initialize(r, e, i) {
      this.adaptiveLuminancePass.initialize(r, e, i);
    }
  },
  effect_default = `#include <common>
#include <packing>
#include <dithering_pars_fragment>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;
#ifdef ENCODE_OUTPUT
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
}`,
  effect_default2 =
    "uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}",
  EffectMaterial = class extends ShaderMaterial {
    constructor(r, e, i, s, a = !1) {
      (super({
        name: "EffectMaterial",
        defines: {
          THREE_REVISION: REVISION.replace(/\D+/g, ""),
          DEPTH_PACKING: "0",
          ENCODE_OUTPUT: "1",
        },
        uniforms: {
          inputBuffer: new Uniform(null),
          depthBuffer: new Uniform(null),
          resolution: new Uniform(new Vector2()),
          texelSize: new Uniform(new Vector2()),
          cameraNear: new Uniform(0.3),
          cameraFar: new Uniform(1e3),
          aspect: new Uniform(1),
          time: new Uniform(0),
        },
        blending: NoBlending,
        toneMapped: !1,
        depthWrite: !1,
        depthTest: !1,
        dithering: a,
      }),
        r && this.setShaderParts(r),
        e && this.setDefines(e),
        i && this.setUniforms(i),
        this.copyCameraSettings(s));
    }
    set inputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    setInputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    get depthBuffer() {
      return this.uniforms.depthBuffer.value;
    }
    set depthBuffer(r) {
      this.uniforms.depthBuffer.value = r;
    }
    get depthPacking() {
      return Number(this.defines.DEPTH_PACKING);
    }
    set depthPacking(r) {
      ((this.defines.DEPTH_PACKING = r.toFixed(0)), (this.needsUpdate = !0));
    }
    setDepthBuffer(r, e = BasicDepthPacking) {
      ((this.depthBuffer = r), (this.depthPacking = e));
    }
    setShaderData(r) {
      (this.setShaderParts(r.shaderParts),
        this.setDefines(r.defines),
        this.setUniforms(r.uniforms),
        this.setExtensions(r.extensions));
    }
    setShaderParts(r) {
      return (
        (this.fragmentShader = effect_default
          .replace(
            EffectShaderSection.FRAGMENT_HEAD,
            r.get(EffectShaderSection.FRAGMENT_HEAD) || "",
          )
          .replace(
            EffectShaderSection.FRAGMENT_MAIN_UV,
            r.get(EffectShaderSection.FRAGMENT_MAIN_UV) || "",
          )
          .replace(
            EffectShaderSection.FRAGMENT_MAIN_IMAGE,
            r.get(EffectShaderSection.FRAGMENT_MAIN_IMAGE) || "",
          )),
        (this.vertexShader = effect_default2
          .replace(
            EffectShaderSection.VERTEX_HEAD,
            r.get(EffectShaderSection.VERTEX_HEAD) || "",
          )
          .replace(
            EffectShaderSection.VERTEX_MAIN_SUPPORT,
            r.get(EffectShaderSection.VERTEX_MAIN_SUPPORT) || "",
          )),
        (this.needsUpdate = !0),
        this
      );
    }
    setDefines(r) {
      for (const e of r.entries()) this.defines[e[0]] = e[1];
      return ((this.needsUpdate = !0), this);
    }
    setUniforms(r) {
      for (const e of r.entries()) this.uniforms[e[0]] = e[1];
      return this;
    }
    setExtensions(r) {
      this.extensions = {};
      for (const e of r) this.extensions[e] = !0;
      return this;
    }
    get encodeOutput() {
      return this.defines.ENCODE_OUTPUT !== void 0;
    }
    set encodeOutput(r) {
      this.encodeOutput !== r &&
        (r
          ? (this.defines.ENCODE_OUTPUT = "1")
          : delete this.defines.ENCODE_OUTPUT,
        (this.needsUpdate = !0));
    }
    isOutputEncodingEnabled(r) {
      return this.encodeOutput;
    }
    setOutputEncodingEnabled(r) {
      this.encodeOutput = r;
    }
    get time() {
      return this.uniforms.time.value;
    }
    set time(r) {
      this.uniforms.time.value = r;
    }
    setDeltaTime(r) {
      this.uniforms.time.value += r;
    }
    adoptCameraSettings(r) {
      this.copyCameraSettings(r);
    }
    copyCameraSettings(r) {
      r &&
        ((this.uniforms.cameraNear.value = r.near),
        (this.uniforms.cameraFar.value = r.far),
        r instanceof PerspectiveCamera
          ? (this.defines.PERSPECTIVE_CAMERA = "1")
          : delete this.defines.PERSPECTIVE_CAMERA,
        (this.needsUpdate = !0));
    }
    setSize(r, e) {
      const i = this.uniforms;
      (i.resolution.value.set(r, e),
        i.texelSize.value.set(1 / r, 1 / e),
        (i.aspect.value = r / e));
    }
    static get Section() {
      return EffectShaderSection;
    }
  },
  convolution_gaussian_default = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
uniform vec2 kernel[STEPS];varying vec2 vOffset;varying vec2 vUv;void main(){vec4 result=texture2D(inputBuffer,vUv)*kernel[0].y;for(int i=1;i<STEPS;++i){vec2 offset=kernel[i].x*vOffset;vec4 c0=texture2D(inputBuffer,vUv+offset);vec4 c1=texture2D(inputBuffer,vUv-offset);result+=(c0+c1)*kernel[i].y;}gl_FragColor=result;
#include <colorspace_fragment>
}`,
  convolution_gaussian_default2 =
    "uniform vec2 texelSize;uniform vec2 direction;uniform float scale;varying vec2 vOffset;varying vec2 vUv;void main(){vOffset=direction*texelSize*scale;vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}",
  GaussianBlurMaterial = class extends ShaderMaterial {
    constructor({ kernelSize: r = 35 } = {}) {
      (super({
        name: "GaussianBlurMaterial",
        uniforms: {
          inputBuffer: new Uniform(null),
          texelSize: new Uniform(new Vector2()),
          direction: new Uniform(new Vector2()),
          kernel: new Uniform(null),
          scale: new Uniform(1),
        },
        blending: NoBlending,
        toneMapped: !1,
        depthWrite: !1,
        depthTest: !1,
        fragmentShader: convolution_gaussian_default,
        vertexShader: convolution_gaussian_default2,
      }),
        (this._kernelSize = 0),
        (this.kernelSize = r));
    }
    set inputBuffer(r) {
      this.uniforms.inputBuffer.value = r;
    }
    get kernelSize() {
      return this._kernelSize;
    }
    set kernelSize(r) {
      ((this._kernelSize = r), this.generateKernel(r));
    }
    get direction() {
      return this.uniforms.direction.value;
    }
    get scale() {
      return this.uniforms.scale.value;
    }
    set scale(r) {
      this.uniforms.scale.value = r;
    }
    generateKernel(r) {
      const e = new GaussKernel(r),
        i = e.linearSteps,
        s = new Float64Array(i * 2);
      for (let a = 0, o = 0; a < i; ++a)
        ((s[o++] = e.linearOffsets[a]), (s[o++] = e.linearWeights[a]));
      ((this.uniforms.kernel.value = s),
        (this.defines.STEPS = i.toFixed(0)),
        (this.needsUpdate = !0));
    }
    setSize(r, e) {
      this.uniforms.texelSize.value.set(1 / r, 1 / e);
    }
  };
function prefixSubstrings(r, e, i) {
  for (const s of e) {
    const a = "$1" + r + s.charAt(0).toUpperCase() + s.slice(1),
      o = new RegExp("([^\\.])(\\b" + s + "\\b)", "g");
    for (const l of i.entries())
      l[1] !== null && i.set(l[0], l[1].replace(o, a));
  }
}
function integrateEffect(r, e, i) {
  let s = e.getFragmentShader(),
    a = e.getVertexShader();
  const o = s !== void 0 && /mainImage/.test(s),
    l = s !== void 0 && /mainUv/.test(s);
  if (((i.attributes |= e.getAttributes()), s === void 0))
    throw new Error(`Missing fragment shader (${e.name})`);
  if (l && (i.attributes & EffectAttribute.CONVOLUTION) !== 0)
    throw new Error(
      `Effects that transform UVs are incompatible with convolution effects (${e.name})`,
    );
  if (!o && !l)
    throw new Error(`Could not find mainImage or mainUv function (${e.name})`);
  {
    const c = /\w+\s+(\w+)\([\w\s,]*\)\s*{/g,
      h = i.shaderParts;
    let d = h.get(EffectShaderSection.FRAGMENT_HEAD) || "",
      p = h.get(EffectShaderSection.FRAGMENT_MAIN_UV) || "",
      f = h.get(EffectShaderSection.FRAGMENT_MAIN_IMAGE) || "",
      _ = h.get(EffectShaderSection.VERTEX_HEAD) || "",
      x = h.get(EffectShaderSection.VERTEX_MAIN_SUPPORT) || "";
    const b = new Set(),
      T = new Set();
    if (
      (l &&
        ((p += `	${r}MainUv(UV);
`),
        (i.uvTransformation = !0)),
      a !== null && /mainSupport/.test(a))
    ) {
      const D = /mainSupport *\([\w\s]*?uv\s*?\)/.test(a);
      ((x += `	${r}MainSupport(`),
        (x += D
          ? `vUv);
`
          : `);
`));
      for (const R of a.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g))
        for (const P of R[1].split(/\s*,\s*/))
          (i.varyings.add(P), b.add(P), T.add(P));
      for (const R of a.matchAll(c)) T.add(R[1]);
    }
    for (const D of s.matchAll(c)) T.add(D[1]);
    for (const D of e.defines.keys()) T.add(D.replace(/\([\w\s,]*\)/g, ""));
    for (const D of e.uniforms.keys()) T.add(D);
    (T.delete("while"),
      T.delete("for"),
      T.delete("if"),
      e.uniforms.forEach((D, R) =>
        i.uniforms.set(r + R.charAt(0).toUpperCase() + R.slice(1), D),
      ),
      e.defines.forEach((D, R) =>
        i.defines.set(r + R.charAt(0).toUpperCase() + R.slice(1), D),
      ));
    const M = new Map([
      ["fragment", s],
      ["vertex", a],
    ]);
    (prefixSubstrings(r, T, i.defines),
      prefixSubstrings(r, T, M),
      (s = M.get("fragment")),
      (a = M.get("vertex")));
    const w = e.blendMode;
    if ((i.blendModes.set(w.blendFunction, w), o)) {
      (e.inputColorSpace !== null &&
        e.inputColorSpace !== i.colorSpace &&
        (f +=
          e.inputColorSpace === SRGBColorSpace
            ? `color0 = sRGBTransferOETF(color0);
	`
            : `color0 = sRGBToLinear(color0);
	`),
        e.outputColorSpace !== NoColorSpace
          ? (i.colorSpace = e.outputColorSpace)
          : e.inputColorSpace !== null && (i.colorSpace = e.inputColorSpace));
      const D = /MainImage *\([\w\s,]*?depth[\w\s,]*?\)/;
      ((f += `${r}MainImage(color0, UV, `),
        (i.attributes & EffectAttribute.DEPTH) !== 0 &&
          D.test(s) &&
          ((f += "depth, "), (i.readDepth = !0)),
        (f += `color1);
	`));
      const R = r + "BlendOpacity";
      (i.uniforms.set(R, w.opacity),
        (f += `color0 = blend${w.blendFunction}(color0, color1, ${R});

	`),
        (d += `uniform float ${R};

`));
    }
    if (
      ((d +=
        s +
        `
`),
      a !== null &&
        (_ +=
          a +
          `
`),
      h.set(EffectShaderSection.FRAGMENT_HEAD, d),
      h.set(EffectShaderSection.FRAGMENT_MAIN_UV, p),
      h.set(EffectShaderSection.FRAGMENT_MAIN_IMAGE, f),
      h.set(EffectShaderSection.VERTEX_HEAD, _),
      h.set(EffectShaderSection.VERTEX_MAIN_SUPPORT, x),
      e.extensions !== null)
    )
      for (const D of e.extensions) i.extensions.add(D);
  }
}
var EffectPass = class extends Pass {
    constructor(r, ...e) {
      (super("EffectPass"),
        (this.fullscreenMaterial = new EffectMaterial(null, null, null, r)),
        (this.listener = (i) => this.handleEvent(i)),
        (this.effects = []),
        this.setEffects(e),
        (this.skipRendering = !1),
        (this.minTime = 1),
        (this.maxTime = Number.POSITIVE_INFINITY),
        (this.timeScale = 1));
    }
    set mainScene(r) {
      for (const e of this.effects) e.mainScene = r;
    }
    set mainCamera(r) {
      this.fullscreenMaterial.copyCameraSettings(r);
      for (const e of this.effects) e.mainCamera = r;
    }
    get encodeOutput() {
      return this.fullscreenMaterial.encodeOutput;
    }
    set encodeOutput(r) {
      this.fullscreenMaterial.encodeOutput = r;
    }
    get dithering() {
      return this.fullscreenMaterial.dithering;
    }
    set dithering(r) {
      const e = this.fullscreenMaterial;
      ((e.dithering = r), (e.needsUpdate = !0));
    }
    setEffects(r) {
      for (const e of this.effects)
        e.removeEventListener("change", this.listener);
      this.effects = r.sort((e, i) => i.attributes - e.attributes);
      for (const e of this.effects) e.addEventListener("change", this.listener);
    }
    updateMaterial() {
      const r = new EffectShaderData();
      let e = 0;
      for (const l of this.effects)
        if (l.blendMode.blendFunction === BlendFunction.DST)
          r.attributes |= l.getAttributes() & EffectAttribute.DEPTH;
        else {
          if (
            (r.attributes & l.getAttributes() & EffectAttribute.CONVOLUTION) !==
            0
          )
            throw new Error(`Convolution effects cannot be merged (${l.name})`);
          integrateEffect("e" + e++, l, r);
        }
      let i = r.shaderParts.get(EffectShaderSection.FRAGMENT_HEAD),
        s = r.shaderParts.get(EffectShaderSection.FRAGMENT_MAIN_IMAGE),
        a = r.shaderParts.get(EffectShaderSection.FRAGMENT_MAIN_UV);
      const o = /\bblend\b/g;
      for (const l of r.blendModes.values())
        i +=
          l.getShaderCode().replace(o, `blend${l.blendFunction}`) +
          `
`;
      ((r.attributes & EffectAttribute.DEPTH) !== 0
        ? (r.readDepth &&
            (s =
              `float depth = readDepth(UV);

	` + s),
          (this.needsDepthTexture = this.getDepthTexture() === null))
        : (this.needsDepthTexture = !1),
        r.colorSpace === SRGBColorSpace &&
          (s += `color0 = sRGBToLinear(color0);
	`),
        r.uvTransformation
          ? ((a =
              `vec2 transformedUv = vUv;
` + a),
            r.defines.set("UV", "transformedUv"))
          : r.defines.set("UV", "vUv"),
        r.shaderParts.set(EffectShaderSection.FRAGMENT_HEAD, i),
        r.shaderParts.set(EffectShaderSection.FRAGMENT_MAIN_IMAGE, s),
        r.shaderParts.set(EffectShaderSection.FRAGMENT_MAIN_UV, a));
      for (const [l, c] of r.shaderParts)
        c !== null &&
          r.shaderParts.set(
            l,
            c.trim().replace(
              /^#/,
              `
#`,
            ),
          );
      ((this.skipRendering = e === 0),
        (this.needsSwap = !this.skipRendering),
        this.fullscreenMaterial.setShaderData(r));
    }
    recompile() {
      this.updateMaterial();
    }
    getDepthTexture() {
      return this.fullscreenMaterial.depthBuffer;
    }
    setDepthTexture(r, e = BasicDepthPacking) {
      ((this.fullscreenMaterial.depthBuffer = r),
        (this.fullscreenMaterial.depthPacking = e));
      for (const i of this.effects) i.setDepthTexture(r, e);
    }
    render(r, e, i, s, a) {
      for (const o of this.effects) o.update(r, e, s);
      if (!this.skipRendering || this.renderToScreen) {
        const o = this.fullscreenMaterial;
        ((o.inputBuffer = e.texture),
          (o.time += s * this.timeScale),
          r.setRenderTarget(this.renderToScreen ? null : i),
          r.render(this.scene, this.camera));
      }
    }
    setSize(r, e) {
      this.fullscreenMaterial.setSize(r, e);
      for (const i of this.effects) i.setSize(r, e);
    }
    initialize(r, e, i) {
      this.renderer = r;
      for (const s of this.effects) s.initialize(r, e, i);
      (this.updateMaterial(),
        i !== void 0 &&
          i !== UnsignedByteType &&
          (this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1"));
    }
    dispose() {
      super.dispose();
      for (const r of this.effects)
        (r.removeEventListener("change", this.listener), r.dispose());
    }
    handleEvent(r) {
      switch (r.type) {
        case "change":
          this.recompile();
          break;
      }
    }
  },
  GaussianBlurPass = class extends Pass {
    constructor({
      kernelSize: r = 35,
      iterations: e = 1,
      resolutionScale: i = 1,
      resolutionX: s = Resolution.AUTO_SIZE,
      resolutionY: a = Resolution.AUTO_SIZE,
    } = {}) {
      (super("GaussianBlurPass"),
        (this.renderTargetA = new WebGLRenderTarget(1, 1, { depthBuffer: !1 })),
        (this.renderTargetA.texture.name = "Blur.Target.A"),
        (this.renderTargetB = this.renderTargetA.clone()),
        (this.renderTargetB.texture.name = "Blur.Target.B"),
        (this.blurMaterial = new GaussianBlurMaterial({ kernelSize: r })),
        (this.copyMaterial = new CopyMaterial()),
        (this.copyMaterial.inputBuffer = this.renderTargetB.texture));
      const o = (this.resolution = new Resolution(this, s, a, i));
      (o.addEventListener("change", (l) =>
        this.setSize(o.baseWidth, o.baseHeight),
      ),
        (this.iterations = e));
    }
    render(r, e, i, s, a) {
      const o = this.scene,
        l = this.camera,
        c = this.renderTargetA,
        h = this.renderTargetB,
        d = this.blurMaterial;
      this.fullscreenMaterial = d;
      let p = e;
      for (let f = 0, _ = Math.max(this.iterations, 1); f < _; ++f)
        (d.direction.set(1, 0),
          (d.inputBuffer = p.texture),
          r.setRenderTarget(c),
          r.render(o, l),
          d.direction.set(0, 1),
          (d.inputBuffer = c.texture),
          r.setRenderTarget(h),
          r.render(o, l),
          f === 0 && _ > 1 && (p = h));
      ((this.fullscreenMaterial = this.copyMaterial),
        r.setRenderTarget(this.renderToScreen ? null : i),
        r.render(o, l));
    }
    setSize(r, e) {
      const i = this.resolution;
      i.setBaseSize(r, e);
      const s = i.width,
        a = i.height;
      (this.renderTargetA.setSize(s, a),
        this.renderTargetB.setSize(s, a),
        this.blurMaterial.setSize(r, e));
    }
    initialize(r, e, i) {
      i !== void 0 &&
        ((this.renderTargetA.texture.type = i),
        (this.renderTargetB.texture.type = i),
        i !== UnsignedByteType
          ? ((this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1"),
            (this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1"))
          : r !== null &&
            r.outputColorSpace === SRGBColorSpace &&
            ((this.renderTargetA.texture.colorSpace = SRGBColorSpace),
            (this.renderTargetB.texture.colorSpace = SRGBColorSpace)));
    }
  };
const effectCamera = new OrthographicCamera(-1, 1, 1, -1, 0, 1),
  dummyRT = new WebGLRenderTarget(1, 1, { type: HalfFloatType });
dummyRT.setSize = () => {};
dummyRT.dispose = () => {};

export { AUTO_SIZE, AdaptiveLuminanceMaterial, AdaptiveLuminancePass, As, BASE_FAR, BASE_NEAR, BASE_Z, BlendFunction, BlendMode, BloomEffect, BokehMaterial, CAMERA_SIZING, CAMERA_TYPE, CircleOfConfusionMaterial, ClearMaskPass, ClearMaskPass$1, ClearPass, ColorChannel, CopyMaterial, CopyPass, CopyShader, DepthMaskMaterial, DepthOfFieldEffect, DepthPass, DepthTestStrategy, DownsamplingMaterial, EPS, EdgeDetectionMaterial, EdgeDetectionMode, Effect, EffectAttribute, EffectComposer, EffectComposer$1, EffectMaterial, EffectPass, EffectShaderData, EffectShaderSection, FXAAEffect, Fi, FullScreenQuad, FullscreenTriangleGeometry, GaussKernel, GaussianBlurMaterial, GaussianBlurPass, GodRaysEffect, GodRaysMaterial, HALF_PI, IdManager, Js, KawaseBlurMaterial, KawaseBlurPass, KernelSize, Ki, Ks, LuminanceMaterial, LuminancePass, MAGIC_NUMBER_ZOOM_MULTIPLIER, MILLISECONDS_TO_SECONDS, MaskFunction, MaskMaterial, MaskPass, MaskPass$1, MipmapBlurPass, Na, Oa, OverrideMaterialManager, Pass, Pass$1, PredicationMode, RenderPass, RenderPass$1, Resolution, SECONDS_TO_MILLISECONDS, SMAAEffect, SMAAPreset, SMAAWeightsMaterial, STATE, Selection, SelectiveBloomEffect, ShaderPass, ShaderPass$1, TOUCH_ACTIONS, Timer, ToneMappingEffect, ToneMappingMode, UBO, UpsamplingMaterial, ZERO_V2, Zs, _camera, _forward, _geometry, _m0$4, _pi, _right, _up, _v0$i, _v0$j, _v1$c, _v2$3, aa, adaptiveDPR, adaptive_luminance_default, add_default, alpha_default, areaImageDataURL_default, average_default, baseCamera, baseCamera$1, blendFunctions, bloom_default, bo, bs, circle_of_confusion_default, color, color_burn_default, color_default, color_dodge_default, common_default, convolution_bokeh_default, convolution_downsampling_default, convolution_downsampling_default2, convolution_gaussian_default, convolution_gaussian_default2, convolution_god_rays_default, convolution_kawase_default, convolution_kawase_default2, convolution_upsampling_default, convolution_upsampling_default2, copy_default, darken_default, depth_mask_default, depth_of_field_default, difference_default, divide_default, dummyRT, edge_detection_default, edge_detection_default2, effectCamera, effectComposerExtended, effect_default, effect_default2, exclusion_default, fs, fullscreenGeometry, fxaa_default, fxaa_default2, getCoefficients, globalBase, god_rays_default, hard_light_default, hard_mix_default, hi, hue_default, ia, idManager, integrateEffect, invert_default, invert_rgb_default, kernelPresets, keys, keys$1, kn, lighten_default, linear_burn_default, linear_dodge_default, linear_light_default, luminance_default, luminosity_default, m, mask_default, multiply_default, na, negation_default, normal_default, oa, orbitCamera, orbitCamera$1, orthographicDepthToViewZ, overlay_default, pin_light_default, prefixSubstrings, ps, ra, reflect_default, sa, saturation_default, scene, screen_default, searchImageDataURL_default, smaa_default, smaa_default2, smaa_weights_default, smaa_weights_default2, soft_light_default, src_default, subtract_default, ta, tone_mapping_default, uniforms$1, uploadRT, v, viewZToOrthographicDepth, vivid_light_default, webglRenderer, webglrenderer, workaroundEnabled, xo, yo, zn };
