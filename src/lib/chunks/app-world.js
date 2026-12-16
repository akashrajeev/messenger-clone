// app-world — reconstructed from messenger.abeto.co bundle (Vite chunk App3D-DwM1eiaC.js)
import { BloomEffect, DepthOfFieldEffect, EffectComposer, EffectPass, FXAAEffect, GaussianBlurPass, GodRaysEffect, KawaseBlurPass, KernelSize, Pass$1, RenderPass$1, SMAAEffect, SMAAPreset, SelectiveBloomEffect, ShaderPass$1, ToneMappingEffect, UBO, baseCamera, dummyRT, effectCamera, effectComposerExtended, globalBase, scene, uniforms$1, webglRenderer } from './vendor-postprocessing.js';
import { AnimationMixer, BackSide, BatchedMesh, Box3, BoxGeometry, BufferAttribute, BufferGeometry, ClampToEdgeWrapping, Color, CustomBlending, DataTexture, DirectionalLight, DoubleSide, DynamicDrawUsage, FloatType, FrontSide, Group, HalfFloatType, InstancedBufferGeometry, InstancedMesh, Line3, Matrix4, Mesh, MeshDepthMaterial, NearestFilter, Object3D, OneFactor, OrthographicCamera, Plane, PlaneGeometry, Points, Quaternion, REVISION, RGBADepthPacking, RGBAFormat, Ray, Raycaster, RedIntegerFormat, ShaderMaterial, Sphere, SphereGeometry, Spherical, SrcAlphaFactor, Triangle, UniformsLib, UniformsUtils, UnsignedIntType, Vector2, Vector3, WebGLRenderTarget, ZeroFactor } from './vendor-three-core.js';
import { audioController$1, client$1, createTween, events$1, gui$1, math, meshInteraction, miscutils, renderInfo, touches$1, utils } from './app-core.js';
import { Ee, L, Ye, oe, ze } from './vendor-svelte-runtime.js';
import { createSkin, geometryLoader, glyphLoader, ktx2Loader, textureLoader } from './vendor-ktx2-gltf.js';

class postprocessing extends Pass$1 {
  constructor() {
    (super(),
      (this.isPostprocessingPass = !0),
      (this._effectComposer = new EffectComposer(webglRenderer.webgl, {
        frameBufferType: HalfFloatType,
      })),
      this._effectComposer.inputBuffer.dispose(),
      this._effectComposer.outputBuffer.dispose(),
      (this._effectComposer.inputBuffer = dummyRT),
      (this._effectComposer.outputBuffer = dummyRT),
      (this._effectComposer.autoRenderToScreen = !1));
  }
  setSize(e, i) {
    for (const s of this._effectComposer.passes) s.setSize(e, i);
  }
  render(e, i, s, a) {
    ((this._effectComposer.inputBuffer = s),
      (this._effectComposer.outputBuffer = i),
      this._effectComposer.render(a));
  }
  addGammaCorrection() {
    const e = new EffectPass(effectCamera);
    return (
      (e.renderToScreen = !0),
      (e.fullscreenMaterial.encodeOutput = !0),
      this._effectComposer.addPass(e),
      this
    );
  }
  addFXAA() {
    const e = new EffectPass(effectCamera, new FXAAEffect());
    return (
      (e.renderToScreen = !0),
      (e.fullscreenMaterial.encodeOutput = !0),
      this._effectComposer.addPass(e),
      this
    );
  }
  addSMAA(e = {}) {
    var s;
    const i = new EffectPass(
      effectCamera,
      new SMAAEffect({
        preset:
          SMAAPreset[
            ((s = e.quality) == null ? void 0 : s.toUpperCase()) || "HIGH"
          ],
      }),
    );
    return (
      (i.renderToScreen = !0),
      (i.fullscreenMaterial.encodeOutput = !0),
      this._effectComposer.addPass(i),
      this
    );
  }
  addKawaseBlur(e = {}) {
    const i = new KawaseBlurPass(e);
    return (
      (i.blurMaterial.kernelSize =
        typeof e.kernelSize == "number" ? e.kernelSize : KernelSize.MEDIUM),
      this._effectComposer.addPass(i),
      e.debug && gui$1.add(i, "🌫️ Kawase Blur"),
      this
    );
  }
  addGaussianBlur(e = {}) {
    const i = new GaussianBlurPass(e);
    return (
      this._effectComposer.addPass(i),
      e.debug && gui$1.add(i, "🌫️ Gaussian Blur"),
      this
    );
  }
  addBloom(e = {}) {
    const i = new EffectPass(
      effectCamera,
      new BloomEffect({ ...e, mipmapBlur: !0 }),
    );
    return (
      (i.fullscreenMaterial.encodeOutput = !1),
      this._effectComposer.addPass(i),
      e.debug && gui$1.add(i, "✨ Bloom"),
      this
    );
  }
  addToneMapping(e = {}) {
    const i = new EffectPass(effectCamera, new ToneMappingEffect({ ...e }));
    return (this._effectComposer.addPass(i), this);
  }
  addSelectiveBloom({
    scene: e,
    objects: i,
    sceneDepthTexture: s,
    options: a = {},
  } = {}) {
    if (!e || !i || !s)
      throw new Error(
        "Selective Bloom requires scene, objects and depth texture.",
      );
    const o = new SelectiveBloomEffect(e, e.camera, { ...a, mipmapBlur: !0 });
    o.selection.set(i.length ? i : [i]);
    const l = new EffectPass(effectCamera, o);
    return (
      (l.needsDepthTexture = !1),
      l.setDepthTexture(s),
      (l.fullscreenMaterial.encodeOutput = !1),
      this._effectComposer.addPass(l),
      a.debug && gui$1.add(l, "✨ Selective Bloom"),
      this
    );
  }
  addGodRays({
    camera: e,
    lightSource: i,
    sceneDepthTexture: s,
    options: a = {},
  } = {}) {
    if (!e || !i || !s)
      throw new Error(
        "Godrays requires scene camera, light source and depth texture.",
      );
    const o = new EffectPass(
      e,
      new GodRaysEffect(e, i, { kernelSize: KernelSize.SMALL, ...a }),
    );
    return (
      (o.needsDepthTexture = !1),
      o.setDepthTexture(s),
      (o.effects[0].blurPass.kernelSize = a.kernelSize || KernelSize.SMALL),
      (o.fullscreenMaterial.encodeOutput = !1),
      this._effectComposer.addPass(o),
      a.debug && gui$1.add(o, "⛅ Godrays"),
      this
    );
  }
  addDOF(e, i, s = {}) {
    if (!e || !i)
      throw new Error("DOF requires scene camera and depth texture.");
    const a = new EffectPass(
      e,
      new DepthOfFieldEffect(e, {
        resolutionScale: 0.5,
        worldFocusDistance: 4,
        worldFocusRange: 10,
        bokehScale: 5,
        ...s,
      }),
    );
    return (
      s.cameraTarget && (a.effects[0].target = e.target),
      (a.needsDepthTexture = !1),
      a.setDepthTexture(i),
      (a.fullscreenMaterial.encodeOutput = !1),
      this._effectComposer.addPass(a),
      s.debug && gui$1.add(a, "👁️ DOF"),
      this
    );
  }
  dispose() {
    const e = { depthTexture: null, dispose: () => {} };
    ((this._effectComposer.inputBuffer = e),
      (this._effectComposer.outputBuffer = e),
      this._effectComposer.dispose());
  }
}
var Vt, wo, So, Lr, za, Ga, Ur, Co;
class globalWebGL extends globalBase {
  constructor() {
    super(...arguments);
    oe(this, Vt);
    Ye(this, "renderer", webglRenderer);
    Ye(this, "uniforms", uniforms$1);
    Ye(this, "UBO", UBO);
    Ye(this, "composer", null);
    Ye(this, "renderPass", null);
  }
  async init(i = {}) {
    (super.init(i), await gui$1.init());
    const { shadowMap: s, shadowMapType: a } = i;
    (Ee(this, Vt, wo).call(this, { shadowMap: s, shadowMapType: a }),
      client$1.query.renderinfo !== null &&
        gui$1.showRenderInfo(this.canvasCnt),
      Ee(this, Vt, So).call(this),
      this.initInteraction(),
      Ee(this, Vt, Co).call(this));
  }
  setDevScene(i) {
    (this.setRenderScene(i), Ee(this, Vt, Ur).call(this, !0));
  }
  setRenderScene(i) {
    ((this.renderPass.scene = i),
      (this.renderPass.camera = i.camera),
      (i.composer = this.composer));
  }
  dispose(i = {}) {
    (i.renderer &&
      (gui$1.hideRenderInfo(),
      (this.renderer.active = !1),
      events$1.off("resize", Ee(this, Vt, Lr), this),
      events$1.off("prerender", Ee(this, Vt, za), this),
      events$1.off("render", Ee(this, Vt, Ga), this),
      events$1.off("render_active", Ee(this, Vt, Ur), this),
      this.composer.dispose(),
      (this.composer = null),
      (this.renderPass = null),
      this.canvasCnt.removeChild(this.canvasNode),
      (this.canvasCnt = null),
      (this.canvasNode = null),
      this.renderer.dispose()),
      super.dispose(i));
  }
}
((Vt = new WeakSet()),
  (wo = function ({ shadowMap: i, shadowMapType: s } = {}) {
    (this.renderer.init({ shadowMap: i, shadowMapType: s }),
      (this.renderer.info.autoReset = !1));
    {
      const a = document.createElement("div");
      (a.attachShadow({ mode: "closed" }).append(this.renderer.domElement),
        (this.canvasNode = a));
    }
    (this.canvasCnt.prepend(this.canvasNode),
      this.interactionNode || (this.interactionNode = this.renderer.domElement),
      ktx2Loader.detectSupport(this.renderer.webgl));
  }),
  (So = function () {
    (Ee(this, Vt, Lr).call(this, client$1.screen.w, client$1.screen.h),
      events$1.on("resize", Ee(this, Vt, Lr), this),
      events$1.on("prerender", Ee(this, Vt, za), this),
      events$1.on("render", Ee(this, Vt, Ga), this),
      events$1.on("render_active", Ee(this, Vt, Ur), this));
  }),
  (Lr = function (i, s) {
    (uniforms$1.resolution.value
      .set(i, s)
      .multiplyScalar(this.currentDPR)
      .floor(),
      (uniforms$1.aspect.value =
        uniforms$1.resolution.value.x / uniforms$1.resolution.value.y),
      uniforms$1.resolutionUI.value.set(i, s),
      this.renderer.webgl.setSize(
        uniforms$1.resolution.value.x,
        uniforms$1.resolution.value.y,
        !1,
      ),
      (this.renderer.domElement.style.width = `${i}px`),
      (this.renderer.domElement.style.height = `${s}px`));
  }),
  (za = function (i) {
    ((uniforms$1.time.value = i),
      (uniforms$1.dtRatio.value = math.deltaRatio()));
  }),
  (Ga = function (i, s) {
    var a, o;
    this.renderer.active &&
      ((a = this.renderer.info) == null || a.reset(),
      (o = this.composer) == null || o.render(s));
  }),
  (Ur = function (i) {
    (i &&
      this.adaptiveDPR &&
      !this.adaptiveDPR.hasRun &&
      this.adaptiveDPR.start(),
      (this.renderer.active = i));
  }),
  (Co = function () {
    this.composer = new effectComposerExtended({ renderToScreen: !0 });
    const i = new scene();
    ((this.renderPass = new RenderPass$1(
      i,
      i.camera,
      void 0,
      this.renderer.clearColor,
      this.renderer.clearAlpha,
    )),
      this.composer.addPass(this.renderPass));
    const s = new postprocessing().addSMAA({ quality: "high" });
    ((s.isGammaCorrectionPass = !0), this.composer.addPass(s));
  }));
const global$1 = new globalWebGL();
class MultipleRenderPass extends Pass$1 {
  constructor({
    scene: e = null,
    finalMaterials: i = [],
    rtCount: s = 2,
    rtOptions: a = {},
    clearColor: o = null,
    clearAlpha: l = null,
    onBeforeMultiRender: c = null,
    onAfterMultiRender: h = null,
  } = {}) {
    if (!e) throw new Error("MultipleRenderPass requires a scene.");
    (super(),
      (this.scene = e),
      (this.camera = e.camera),
      (this.clearColor = o),
      (this.clearAlpha = l),
      (this.clear = !0),
      (this.clearDepth = !1),
      (this.needsSwap = !1),
      (this._oldClearColor = new Color()),
      (this._oldClearAlpha = null),
      (this.renderTarget = new WebGLRenderTarget(2, 2, {
        count: s,
        type: HalfFloatType,
        ...a,
      })),
      (this.scene.customUploadRT = this.renderTarget.clone()),
      (this.onBeforeMultiRender = c),
      (this.onAfterMultiRender = h),
      (this.finalPasses = i.map(
        (d) => new ShaderPass$1(d, "__textureAssignDisabled__"),
      )));
  }
  render(e, i, s) {
    const a = e.autoClear;
    ((e.autoClear = !1),
      this.clearColor !== null &&
        (e.getClearColor(this._oldClearColor),
        e.setClearColor(this.clearColor, this.clearAlpha)),
      this.clearAlpha !== null &&
        ((this._oldClearAlpha = e.getClearAlpha()),
        e.setClearAlpha(this.clearAlpha)),
      e.setRenderTarget(this.renderTarget),
      this.clearDepth && e.clearDepth(),
      this.clear === !0 &&
        e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil),
      this.onBeforeMultiRender && this.onBeforeMultiRender(),
      e.render(this.scene, this.camera),
      this.onAfterMultiRender && this.onAfterMultiRender(),
      this.clearColor !== null &&
        e.setClearColor(this._oldClearColor, this._oldClearAlpha),
      this.clearAlpha !== null && e.setClearAlpha(this._oldClearAlpha),
      (e.autoClear = a));
    const o = this.finalPasses.length % 2 === 1;
    let l = o ? s : i,
      c = o ? i : s,
      h = null;
    this.finalPasses.forEach((d, p) => {
      (d.uniforms.tDiffuse &&
        (d.uniforms.tDiffuse.value =
          p === 0 ? this.renderTarget.textures[0] : c.texture),
        (d.clear = p === 0),
        d.render(e, l),
        (h = c),
        (c = l),
        (l = h));
    });
  }
  setSize(e, i) {
    (this.renderTarget.setSize(e, i),
      this.finalPasses.forEach((s) => s.setSize(e, i)));
  }
  dispose() {
    (this.renderTarget.dispose(), this.finalPasses.forEach((e) => e.dispose()));
  }
}
const _c0$3 = new Color(),
  _clearColor = new Color("#000000");
class GPUSim {
  constructor({
    count: e = 4,
    width: i = null,
    height: s = null,
    textures: a = 1,
    initialTextures: o = [],
    material: l = null,
    afterCompute: c = null,
  } = {}) {
    var p;
    const h = i || math.getTextureSizeParticles(e),
      d = s || h;
    ((this.rt1 = new WebGLRenderTarget(h, d, {
      count: a || 1,
      wrapS: ClampToEdgeWrapping,
      wrapT: ClampToEdgeWrapping,
      minFilter: NearestFilter,
      magFilter: NearestFilter,
      format: RGBAFormat,
      type: webglRenderer.webgl.capabilities.floatRenderTarget
        ? FloatType
        : HalfFloatType,
      depthBuffer: !1,
    })),
      (this.rt2 = this.rt1.clone()),
      (this.rtCurrent = 0),
      webglRenderer.webgl.initRenderTarget(this.rt1),
      webglRenderer.webgl.initRenderTarget(this.rt2),
      (this.initialTextures = o),
      ((p = this.initialTextures) == null ? void 0 : p.length) > 0 &&
        this.initialTextures.forEach((f, _) => {
          (webglRenderer.webgl.copyTextureToTexture(f, this.rt1.textures[_]),
            webglRenderer.webgl.copyTextureToTexture(f, this.rt2.textures[_]));
        }),
      (this.computationMaterial = l),
      (this.computationMaterial.name = "particlesGPU"),
      (this.fsQuad = new utils.fsQuad(this.computationMaterial)),
      webglRenderer.webgl.compile(this.fsQuad.mesh, this.fsQuad.camera),
      (this.afterCompute = c));
  }
  compute({ mesh: e = null, camera: i = null } = {}) {
    var f, _;
    const s = this.computationMaterial.uniforms.uModelMatrix,
      a = this.computationMaterial.uniforms.uViewMatrix,
      o = this.computationMaterial.uniforms.uProjMatrix;
    (e && s && s.value.copy(e.matrixWorld),
      i && a && a.value.copy(i.matrixWorldInverse),
      i && o && o.value.copy(i.projectionMatrix));
    const l = this.rtCurrent === 0 ? this.rt1 : this.rt2,
      c = this.rtCurrent === 0 ? this.rt2 : this.rt1;
    this.rtCurrent = (this.rtCurrent + 1) % 2;
    for (let x = 0; x < c.textures.length; x++) {
      const b = this.computationMaterial.uniforms[`tTexture${x + 1}`];
      b && (b.value = c.textures[x]);
    }
    const h = webglRenderer.webgl.autoClear;
    webglRenderer.webgl.autoClear = !1;
    const d = webglRenderer.webgl.getRenderTarget();
    (webglRenderer.webgl.setRenderTarget(l),
      webglRenderer.webgl.getClearColor(_c0$3));
    const p = webglRenderer.webgl.getClearAlpha();
    if (
      (webglRenderer.webgl.setClearColor(_clearColor, 0),
      webglRenderer.webgl.clear(!0, !1, !1),
      this.fsQuad.render(webglRenderer.webgl),
      (webglRenderer.webgl.autoClear = h),
      webglRenderer.webgl.setRenderTarget(d),
      webglRenderer.webgl.setClearColor(_c0$3, p),
      (f = e == null ? void 0 : e.material) != null && f.uniforms)
    ) {
      const x = e.material.uniforms;
      for (let b = 0; b < l.textures.length; b++) {
        const T = x[`tTexture${b + 1}`];
        T && (T.value = l.textures[b]);
        const M = x[`tTexture${b + 1}Prev`];
        M && (M.value = c.textures[b]);
      }
    }
    (_ = this.afterCompute) == null || _.call(this, { mesh: e, camera: i });
  }
  dispose() {
    (this.fsQuad.dispose(),
      this.computationMaterial.dispose(),
      this.rt1.dispose(),
      this.rt2.dispose());
  }
}
var encoding_default = `vec2 encodeNormal(vec3 n) {
    n /= (abs(n.x) + abs(n.y) + abs(n.z));
    return (n.z >= 0.0) ? n.xy : (1.0 - abs(n.yx)) * sign(n.xy);
}

vec3 decodeNormal(vec2 f) {
    vec3 n = vec3(f, 1.0 - abs(f.x) - abs(f.y));
    float t = max(-n.z, 0.0);
    n.x += (n.x > 0.0) ? -t : t;
    n.y += (n.y > 0.0) ? -t : t;
    return normalize(n);
}

vec2 encodeNormalUint8(vec3 n) {
    return encodeNormal(n) * 0.5 + 0.5;
}

vec3 deodeNormalUint8(vec2 n) {
    return decodeNormal(n * 2.0 - 1.0);
}

vec2 encodeNormalSpheremap(vec3 n) {
    float f = sqrt(8.0 * n.z + 8.0);
    return n.xy / f * 2.0;
}

vec3 decodeNormalSpheremap(vec2 n) {
    vec4 nn = vec4(n.xy, 1.0, -1.0);
    float l = dot(nn.xyz, -nn.xyw);
    nn.z = l;
    nn.xy *= sqrt(l);
    return nn.xyz * 2.0 + vec3(0.0, 0.0, -1.0);
}

vec2 encodeNormalSpheremapUint8(vec3 n) {
    return encodeNormalSpheremap(n) * 0.5 + 0.5;
}

vec3 deodeNormalSimpleUint8(vec2 n) {
    return decodeNormalSpheremap(n * 2.0 - 1.0);
}`,
  matrixutils_default = `vec3 getMatrixTranslation(mat4 mat) {
    return vec3(mat[3]);
}

void setMatrixTranslation(inout mat4 mat, vec3 translation) {
    mat[3].xyz = translation;
}

vec3 getMatrixScale(mat4 mat) {
    vec3 scale = vec3(length(mat[0].xyz), length(mat[1].xyz), length(mat[2].xyz));
    return determinant(mat) < 0.0 ? vec3(-scale.x, scale.yz) : scale;
}

void setMatrixScale(inout mat4 mat, vec3 scale) {
    vec3 invScale = 1.0 / getMatrixScale(mat);
    mat[0] *= invScale.x * scale.x;
    mat[1] *= invScale.y * scale.y;
    mat[2] *= invScale.z * scale.z;
}

mat4 getMatrixRotation(mat4 mat) {
    mat4 m = mat4(1.0);
    vec3 scale = getMatrixScale(mat);
    m[0] = mat[0] / scale.x;
    m[1] = mat[1] / scale.y;
    m[2] = mat[2] / scale.z;
    return m;
}

void setMatrixRotation(inout mat4 mat, vec3 rotation) {
    vec3 scale = getMatrixScale(mat);

    float x = rotation.x, y = rotation.y, z = rotation.z;
    float a = cos(x), b = sin(x);
    float c = cos(y), d = sin(y);
    float e = cos(z), f = sin(z);

    
    float ae = a * e, af = a * f, be = b * e, bf = b * f;
    mat[0].xyz = vec3(c * e, -c * f, d) * scale.x;
    mat[1].xyz = vec3(af + be * d, ae - bf * d, -b * c) * scale.y;
    mat[2].xyz = vec3(bf - ae * d, be + af * d, a * c) * scale.z;
}

void matrixCompose(inout mat4 mat, vec3 translation, vec4 quaternion, vec3 scale) {
    float x = quaternion.x; float y = quaternion.y; float z = quaternion.z; float w = quaternion.w;
    float x2 = x + x; float y2 = y + y; float z2 = z + z;
    float xx = x * x2; float xy = x * y2; float xz = x * z2;
    float yy = y * y2; float yz = y * z2; float zz = z * z2;
    float wx = w * x2; float wy = w * y2; float wz = w * z2;
    float sx = scale.x; float sy = scale.y; float sz = scale.z;
    mat[0] = vec4((1.0 - (yy + zz)) * sx, (xy + wz) * sx, (xz - wy) * sx, 0.0);
    mat[1] = vec4((xy - wz) * sy, (1.0 - (xx + zz)) * sy, (yz + wx) * sy, 0.0);
    mat[2] = vec4((xz + wy) * sz, (yz - wx) * sz, (1.0 - (xx + yy)) * sz, 0.0);
    mat[3] = vec4(translation.xyz, 1.0);
}

vec3 getViewRight() {
    return vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
}

vec3 getViewLeft() {
    return -getViewRight();
}

vec3 getViewUp() {
    return vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
}

vec3 getViewDown() {
    return -getViewUp();
}

vec3 getViewBack() {
    return vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
}

vec3 getViewForward() {
    return -getViewBack();
}

mat4 billBoardMatrix(mat4 mat) {
    mat4 m = mat4(1.0);
    vec3 scale = getMatrixScale(mat);
    m[0].xyz = getViewRight() * scale.x;
    m[1].xyz = getViewUp() * scale.y;
    m[2].xyz = getViewBack() * scale.z;
    m[3].xyz = getMatrixTranslation(mat);
    return m;
}

mat4 billboardModelMatrix(vec3 offset) {
    mat4 m = billBoardMatrix(modelMatrix);
    setMatrixTranslation(m, offset);
    return m;
}

mat4 billboardModelMatrix() {
    return billBoardMatrix(modelMatrix);
}`,
  globalUBO_default = `uniform Global {
    vec2 resolution;
    vec2 resolutionUI;
    float aspect;
    float time;
    float dtRatio;
};`,
  lerpfriction_default = `float lerpCoefFPS(float t, float dt) {
    return 1.0 - exp2(log2(1.0 - t) * dt);
}

float frictionFPS(float t, float dt) {
    return exp2(log2(t) * dt);
}

float lerpFPS(float x, float y, float t, float dt) {
    return mix(x, y, lerpCoefFPS(t, dt));
}`,
  base_default = `uvec2 _pcg3d16(uvec3 p)
{
	uvec3 v = p * 1664525u + 1013904223u;
	v.x += v.y*v.z; v.y += v.z*v.x; v.z += v.x*v.y;
	v.x += v.y*v.z; v.y += v.z*v.x;
	return v.xy;
}
uvec2 _pcg4d16(uvec4 p)
{
	uvec4 v = p * 1664525u + 1013904223u;
	v.x += v.y*v.w; v.y += v.z*v.x; v.z += v.x*v.y; v.w += v.y*v.z;
	v.x += v.y*v.w; v.y += v.z*v.x;
	return v.xy;
}

vec3 _gradient3d(uint hash)
{
	vec3 g = vec3(uvec3(hash) & uvec3(0x80000, 0x40000, 0x20000));
	return g * (1.0 / vec3(0x40000, 0x20000, 0x10000)) - 1.0;
}
vec4 _gradient4d(uint hash)
{
	vec4 g = vec4(uvec4(hash) & uvec4(0x80000, 0x40000, 0x20000, 0x10000));
	return g * (1.0 / vec4(0x40000, 0x20000, 0x10000, 0x8000)) - 1.0;
}

vec3 BitangentNoise3D(vec3 p)
{
	const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
	const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

	
	vec3 i = floor(p + dot(p, C.yyy));
	vec3 x0 = p - i + dot(i, C.xxx);

	
	vec3 g = step(x0.yzx, x0.xyz);
	vec3 l = 1.0 - g;
	vec3 i1 = min(g.xyz, l.zxy);
	vec3 i2 = max(g.xyz, l.zxy);

	
	
	
	
	vec3 x1 = x0 - i1 + C.xxx;
	vec3 x2 = x0 - i2 + C.yyy; 
	vec3 x3 = x0 - D.yyy;      

	i = i + 32768.5;
	uvec2 hash0 = _pcg3d16(uvec3(i));
	uvec2 hash1 = _pcg3d16(uvec3(i + i1));
	uvec2 hash2 = _pcg3d16(uvec3(i + i2));
	uvec2 hash3 = _pcg3d16(uvec3(i + 1.0 ));

	vec3 p00 = _gradient3d(hash0.x); vec3 p01 = _gradient3d(hash0.y);
	vec3 p10 = _gradient3d(hash1.x); vec3 p11 = _gradient3d(hash1.y);
	vec3 p20 = _gradient3d(hash2.x); vec3 p21 = _gradient3d(hash2.y);
	vec3 p30 = _gradient3d(hash3.x); vec3 p31 = _gradient3d(hash3.y);

	
	vec4 m = clamp(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0, 1.0);
	vec4 mt = m * m;
	vec4 m4 = mt * mt;

	mt = mt * m;
	vec4 pdotx = vec4(dot(p00, x0), dot(p10, x1), dot(p20, x2), dot(p30, x3));
	vec4 temp = mt * pdotx;
	vec3 gradient0 = -8.0 * (temp.x * x0 + temp.y * x1 + temp.z * x2 + temp.w * x3);
	gradient0 += m4.x * p00 + m4.y * p10 + m4.z * p20 + m4.w * p30;

	pdotx = vec4(dot(p01, x0), dot(p11, x1), dot(p21, x2), dot(p31, x3));
	temp = mt * pdotx;
	vec3 gradient1 = -8.0 * (temp.x * x0 + temp.y * x1 + temp.z * x2 + temp.w * x3);
	gradient1 += m4.x * p01 + m4.y * p11 + m4.z * p21 + m4.w * p31;

	
	return cross(gradient0, gradient1) * 3918.76;
}

vec3 BitangentNoise4D(vec4 p)
{
	const vec4 F4 = vec4( 0.309016994374947451 );
	const vec4  C = vec4( 0.138196601125011,  
	                      0.276393202250021,  
	                      0.414589803375032,  
	                     -0.447213595499958 ); 

	
	vec4 i  = floor(p + dot(p, F4) );
	vec4 x0 = p -   i + dot(i, C.xxxx);

	

	
	vec4 i0;
	vec3 isX = step( x0.yzw, x0.xxx );
	vec3 isYZ = step( x0.zww, x0.yyz );
	
	i0.x = isX.x + isX.y + isX.z;
	i0.yzw = 1.0 - isX;
	
	i0.y += isYZ.x + isYZ.y;
	i0.zw += 1.0 - isYZ.xy;
	i0.z += isYZ.z;
	i0.w += 1.0 - isYZ.z;

	
	vec4 i3 = clamp( i0, 0.0, 1.0 );
	vec4 i2 = clamp( i0 - 1.0, 0.0, 1.0 );
	vec4 i1 = clamp( i0 - 2.0, 0.0, 1.0 );

	
	
	
	
	
	vec4 x1 = x0 - i1 + C.xxxx;
	vec4 x2 = x0 - i2 + C.yyyy;
	vec4 x3 = x0 - i3 + C.zzzz;
	vec4 x4 = x0 + C.wwww;

	i = i + 32768.5;
	uvec2 hash0 = _pcg4d16(uvec4(i));
	uvec2 hash1 = _pcg4d16(uvec4(i + i1));
	uvec2 hash2 = _pcg4d16(uvec4(i + i2));
	uvec2 hash3 = _pcg4d16(uvec4(i + i3));
	uvec2 hash4 = _pcg4d16(uvec4(i + 1.0 ));

	vec4 p00 = _gradient4d(hash0.x); vec4 p01 = _gradient4d(hash0.y);
	vec4 p10 = _gradient4d(hash1.x); vec4 p11 = _gradient4d(hash1.y);
	vec4 p20 = _gradient4d(hash2.x); vec4 p21 = _gradient4d(hash2.y);
	vec4 p30 = _gradient4d(hash3.x); vec4 p31 = _gradient4d(hash3.y);
	vec4 p40 = _gradient4d(hash4.x); vec4 p41 = _gradient4d(hash4.y);

	
	vec3 m0 = clamp(0.6 - vec3(dot(x0, x0), dot(x1, x1), dot(x2, x2)), 0.0, 1.0);
	vec2 m1 = clamp(0.6 - vec2(dot(x3, x3), dot(x4, x4)             ), 0.0, 1.0);
	vec3 m02 = m0 * m0; vec3 m03 = m02 * m0;
	vec2 m12 = m1 * m1; vec2 m13 = m12 * m1;

	vec3 temp0 = m02 * vec3(dot(p00, x0), dot(p10, x1), dot(p20, x2));
	vec2 temp1 = m12 * vec2(dot(p30, x3), dot(p40, x4));
	vec4 grad0 = -6.0 * (temp0.x * x0 + temp0.y * x1 + temp0.z * x2 + temp1.x * x3 + temp1.y * x4);
	grad0 += m03.x * p00 + m03.y * p10 + m03.z * p20 + m13.x * p30 + m13.y * p40;

	temp0 = m02 * vec3(dot(p01, x0), dot(p11, x1), dot(p21, x2));
	temp1 = m12 * vec2(dot(p31, x3), dot(p41, x4));
	vec4 grad1 = -6.0 * (temp0.x * x0 + temp0.y * x1 + temp0.z * x2 + temp1.x * x3 + temp1.y * x4);
	grad1 += m03.x * p01 + m03.y * p11 + m03.z * p21 + m13.x * p31 + m13.y * p41;

	
	return cross(grad0.xyz, grad1.xyz) * 81.0;
}`;
class batchedGPU extends BatchedMesh {
  constructor(e = {}, i = {}) {
    const s = e.maxInstanceCount || 256,
      a = e.maxVertexCount || 4,
      o = e.maxIndexCount || 2,
      l = e.material;
    (super(
      s,
      s * a,
      s * a * o,
      l ||
        new ShaderMaterial({
          uniforms: {
            batchingTexture: { value: null },
            batchingIdTexture: { value: null },
            tTexture1: { value: null },
            tTexture2: { value: null },
            tTexture3: { value: null },
          },
          vertexShader: `
                    /* BATCHING */
                    #if ! defined(GL_ANGLE_multi_draw)
                        #define gl_DrawID _gl_DrawID
                        uniform int _gl_DrawID;
                    #endif

                    ${matrixutils_default}

                    uniform sampler2D tTexture1;
                    uniform sampler2D tTexture2;
                    uniform sampler2D tTexture3;

                    uniform highp usampler2D batchingIdTexture;

                    vec4 getInfo(const in sampler2D map, const in int i) {
                        int size = textureSize(map, 0).x;
                        return texelFetch(map, ivec2(i % size, i / size), 0);
                    }

                    float getIndirectIndex(const in int i) {
                        int size = textureSize(batchingIdTexture, 0).x;
                        return float(texelFetch(batchingIdTexture, ivec2(i % size, i / size), 0).r);
                    }

                    varying vec2 vUv;
                    flat varying float vScale;
                    flat varying float vRand;
                    varying vec2 vHighPrecisionZW;

                    void main() {
                        vUv = uv;

                        int batchID = int(getIndirectIndex(gl_DrawID));
                        vec4 info1 = getInfo(tTexture1, batchID);
                        vec3 offset = info1.rgb;
                        float life = info1.a;

                        vScale = smoothstep(0.0, 0.15, life) * smoothstep(1.0, 0.7, life);

                        vec4 wPos = billboardModelMatrix(offset) * vec4(position * vScale, 1.0);

                        gl_Position = projectionMatrix * viewMatrix * wPos;
                        vHighPrecisionZW = gl_Position.zw;

                        vec4 info2 = getInfo(tTexture2, batchID);
                        vRand = info2.a;
                    }
                `,
          fragmentShader: `
                    layout(location = 1) out highp vec4 gInfo;

                    ${encoding_default}

                    varying vec2 vUv;
                    flat varying float vScale;
                    flat varying float vRand;
                    varying vec2 vHighPrecisionZW;

                    void main() {
                        if (vScale < 0.001) discard;

                        gl_FragColor = vec4(vec3(1.0), vRand);
                        gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec2(0.0), 1.0);
                    }
                `,
        }),
    ),
      this.material.uniforms.batchingTexture &&
        (this.material.uniforms.batchingTexture.value = this._matricesTexture),
      this.material.uniforms.batchingIdTexture &&
        (this.material.uniforms.batchingIdTexture.value =
          this._indirectTexture),
      (this.isBatchedGPU = !0),
      (this.name = "BatchedGPU"),
      (this.visible = !1),
      (this.frustumCulled = !1),
      (this.perObjectFrustumCulled = !1),
      (this.sortObjects = !1),
      (this._onSpawn = e.onSpawn || null),
      (this._onDeath = e.onDeath || null),
      (this._pixelsPerInstance = i.pixelsPerInstance || 3));
    const c = math.getTextureSizeParticles(s, this._pixelsPerInstance),
      h = new Float32Array(c * c * 4);
    if (
      ((this._simInitTexture = new DataTexture(h, c, c, RGBAFormat, FloatType)),
      (this._resetSimTexture = i.resetSimTexture !== !1),
      (this.simulation = new GPUSim({
        count: s,
        textures: i.textures || 1,
        initialTextures: i.initialTextures,
        material:
          i.material ||
          new ShaderMaterial({
            uniformsGroups: [global$1.UBO],
            uniforms: {
              tSimInit: { value: null },
              tTexture1: { value: null },
              tTexture2: { value: null },
              tTexture3: { value: null },
            },
            vertexShader: `
                    void main() {
                        gl_Position = vec4(position, 1.0);
                    }
                `,
            fragmentShader: `
                    #define outPos pc_fragColor
                    uniform sampler2D tTexture1;

                    layout(location = 1) out highp vec4 outVel;
                    uniform sampler2D tTexture2;

                    layout(location = 2) out highp vec4 outData;
                    uniform sampler2D tTexture3;

                    uniform sampler2D tSimInit;

                    ${globalUBO_default}
                    ${lerpfriction_default}
                    ${base_default}

                    void main() {
                        ivec2 uv = ivec2(gl_FragCoord.xy);

                        vec4 data1 = texelFetch(tTexture1, uv, 0);
                        vec4 data2 = texelFetch(tTexture2, uv, 0);
                        vec4 data3 = texelFetch(tTexture3, uv, 0);

                        vec3 position = data1.xyz;
                        float life = data1.w;
                        vec3 velocity = data2.xyz;
                        float random = data2.w;
                        vec3 up = data3.xyz;

                        // get particle id and index on emitting texture
                        int tsize = textureSize(tTexture1, 0).x;
                        int particleid = uv.y * tsize + uv.x;
                        int emitSize = textureSize(tSimInit, 0).x;
                        int indexEmitting = particleid * 3;
                        ivec2 emittinguv = ivec2(indexEmitting % emitSize, indexEmitting / emitSize);
                        vec4 simInit1 = texelFetch(tSimInit, emittinguv, 0);

                        if (simInit1.w > 0.0) {
                            // particle needs to spawn. get all info from spawn
                            vec4 simInit2 = texelFetch(tSimInit, emittinguv + ivec2(1, 0), 0);
                            vec4 simInit3 = texelFetch(tSimInit, emittinguv + ivec2(2, 0), 0);

                            position = simInit1.xyz;
                            life = simInit1.w;
                            velocity = simInit2.xyz;
                            random = simInit2.w;
                            data3 = simInit3;
                        } else if (life > 0.0) {
                            // substract life
                            life -= 0.01 * dtRatio;

                            // add upward force to velocity
                            velocity += up * 0.00075 * dtRatio;

                            // add curl noise
                            vec3 curl = BitangentNoise4D(vec4(vec3(position * 1.15 + random * 20.23), time * 0.2));
                            velocity += curl * 0.0005 * dtRatio;

                            // add friction
                            velocity *= frictionFPS(0.9, dtRatio);

                            // add to position
                            position += velocity * dtRatio;
                        }

                        outPos = vec4(position, life);
                        outVel = vec4(velocity, random);
                        outData = data3;
                    }
                `,
          }),
        afterCompute: i.afterCompute,
      })),
      this.simulation.computationMaterial.uniforms.tSimInit
        ? (this.simulation.computationMaterial.uniforms.tSimInit.value =
            this._simInitTexture)
        : (this.visible = !0),
      i.autoCompute !== !1)
    ) {
      const d = this.onBeforeRender.bind(this);
      this.onBeforeRender = (p, f, _, x, b, T) => {
        var w;
        if (
          (d(p, f, _, x, b, T),
          miscutils.hasRunThisFrame(this) ||
            (this.simulation.compute({ mesh: this, camera: _ }),
            !this.simulation.computationMaterial.uniforms.tSimInit))
        )
          return;
        this._resetSimTexture &&
          (this._simInitTexture.image.data.fill(0, 0),
          (this._simInitTexture.needsUpdate = !0));
        let M = !1;
        for (let D = 0; D < this._instanceInfo.length; D++) {
          const R = this._instanceInfo[D];
          R.active &&
            (R.expiration && R.expiration < renderInfo.time
              ? (this.deleteInstance(D),
                (w = this._onDeath) == null || w.call(this, D))
              : (M = !0));
        }
        M || (this.visible = !1);
      };
    }
    this.simulation.compute();
  }
  spawn(e = {}) {
    var a, o;
    if (this._instanceInfo.length >= this.maxInstanceCount) return -1;
    const i = this.addInstance(e.geometryID || 0);
    this._instanceInfo[i].expiration = renderInfo.time + (e.expiration || 1);
    const s = [];
    return (
      (a = e.data) == null ||
        a.forEach((l) => {
          typeof l == "number" ? s.push(l) : Array.isArray(l) && s.push(...l);
        }),
      this._simInitTexture.image.data.set(s, i * this._pixelsPerInstance * 4),
      (this._simInitTexture.needsUpdate = !0),
      (this.visible = !0),
      (o = this._onSpawn) == null || o.call(this, i),
      i
    );
  }
  dispose() {
    (super.dispose(),
      this._simInitTexture.dispose(),
      (this._simInitTexture = null),
      this.simulation.dispose(),
      (this.simulation = null));
  }
}
function createParticlesGeometry({
  geometry: r,
  createPoints: e,
  count: i,
} = {}) {
  let s = null;
  if (e)
    ((s = new BufferGeometry()),
      s.setAttribute(
        "position",
        new BufferAttribute(new Float32Array(i * 3), 3),
      ));
  else {
    ((s = new InstancedBufferGeometry()), (s.instanceCount = i));
    const a = r.clone();
    a.index && s.setIndex(a.index);
    for (const o in a.attributes) s.setAttribute(o, a.attributes[o]);
  }
  return s;
}
function particlesGPU(r) {
  var e, Eo, Va, To, Mo, Io, c;
  return (
    (c = class extends r {
      constructor(d = {}, p = {}) {
        super(
          d.geometry,
          d.material ||
            new ShaderMaterial({
              uniforms: {
                instancingIdTexture: { value: null },
                tTexture1: { value: null },
                tTexture2: { value: null },
                tTexture3: { value: null },
              },
              vertexShader: `
                        #if !defined(USE_INSTANCING)
                            #define gl_InstanceID _gl_InstanceID
                            attribute int _gl_InstanceID;
                        #endif

                        ${matrixutils_default}

                        uniform sampler2D tTexture1;
                        uniform sampler2D tTexture2;
                        uniform sampler2D tTexture3;

                        uniform highp usampler2D instancingIdTexture;

                        vec4 getInfo(const in sampler2D map, const in int i) {
                            int size = textureSize(map, 0).x;
                            return texelFetch(map, ivec2(i % size, i / size), 0);
                        }

                        float getIndirectIndex(const in int i) {
                            int size = textureSize(instancingIdTexture, 0).x;
                            return float(texelFetch(instancingIdTexture, ivec2(i % size, i / size), 0).r);
                        }

                        varying vec2 vUv;
                        flat varying float vScale;
                        flat varying float vRand;
                        varying vec2 vHighPrecisionZW;

                        void main() {
                            vUv = uv;

                            int instanceID = int(getIndirectIndex(gl_InstanceID));
                            vec4 info1 = getInfo(tTexture1, instanceID);
                            vec3 offset = info1.rgb;
                            float life = info1.a;

                            vScale = smoothstep(0.0, 0.15, life) * smoothstep(1.0, 0.7, life);

                            vec4 wPos = billboardModelMatrix(offset) * vec4(position * vScale, 1.0);

                            gl_Position = projectionMatrix * viewMatrix * wPos;
                            vHighPrecisionZW = gl_Position.zw;

                            vec4 info2 = getInfo(tTexture2, instanceID);
                            vRand = info2.a;
                        }
                    `,
              fragmentShader: `
                        layout(location = 1) out highp vec4 gInfo;

                        ${encoding_default}

                        varying vec2 vUv;
                        flat varying float vScale;
                        flat varying float vRand;
                        varying vec2 vHighPrecisionZW;

                        void main() {
                            if (vScale < 0.001) discard;

                            gl_FragColor = vec4(vec3(1.0), vRand);
                            gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec2(0.0), 1.0);
                        }
                    `,
            }),
          d.count,
        );
        oe(this, e);
        ((this.isParticlesGPU = !0),
          (this.name = "ParticlesGPU"),
          (this.visible = !1),
          (this.particlesCount = d.count),
          (this.frustumCulled = !1),
          (this._onSpawn = d.onSpawn || null),
          (this._onDeath = d.onDeath || null),
          (this._instanceInfo = []),
          (this._availableInstanceIds = []),
          (this._pixelsPerInstance = p.pixelsPerInstance || 1));
        const f = math.getTextureSizeParticles(this.particlesCount, 1),
          _ = new Uint32Array(f * f);
        ((this._indirectTexture = new DataTexture(
          _,
          f,
          f,
          RedIntegerFormat,
          UnsignedIntType,
        )),
          this.material.uniforms.instancingIdTexture &&
            (this.material.uniforms.instancingIdTexture.value =
              this._indirectTexture));
        const x = math.getTextureSizeParticles(
            this.particlesCount,
            this._pixelsPerInstance,
          ),
          b = new Float32Array(x * x * 4);
        if (
          ((this._simInitTexture = new DataTexture(
            b,
            x,
            x,
            RGBAFormat,
            FloatType,
          )),
          (this._resetSimTexture = p.resetSimTexture !== !1),
          (this.simulation = new GPUSim({
            count: this.particlesCount,
            textures: p.textures || 1,
            initialTextures: p.initialTextures,
            material:
              p.material ||
              new ShaderMaterial({
                uniformsGroups: [global$1.UBO],
                uniforms: {
                  tSimInit: { value: null },
                  tTexture1: { value: null },
                  tTexture2: { value: null },
                  tTexture3: { value: null },
                },
                vertexShader: `
                        void main() {
                            gl_Position = vec4(position, 1.0);
                        }
                    `,
                fragmentShader: `
                        #define outPos pc_fragColor
                        uniform sampler2D tTexture1;

                        layout(location = 1) out highp vec4 outVel;
                        uniform sampler2D tTexture2;

                        layout(location = 2) out highp vec4 outData;
                        uniform sampler2D tTexture3;

                        uniform sampler2D tSimInit;

                        ${globalUBO_default}
                        ${lerpfriction_default}
                        ${base_default}

                        void main() {
                            ivec2 uv = ivec2(gl_FragCoord.xy);

                            vec4 data1 = texelFetch(tTexture1, uv, 0);
                            vec4 data2 = texelFetch(tTexture2, uv, 0);
                            vec4 data3 = texelFetch(tTexture3, uv, 0);

                            vec3 position = data1.xyz;
                            float life = data1.w;
                            vec3 velocity = data2.xyz;
                            float random = data2.w;
                            vec3 up = data3.xyz;

                            // get particle id and index on emitting texture
                            int tsize = textureSize(tTexture1, 0).x;
                            int particleid = uv.y * tsize + uv.x;
                            int emitSize = textureSize(tSimInit, 0).x;
                            int indexEmitting = particleid * 3;
                            ivec2 emittinguv = ivec2(indexEmitting % emitSize, indexEmitting / emitSize);
                            vec4 simInit1 = texelFetch(tSimInit, emittinguv, 0);

                            if (simInit1.w > 0.0) {
                                // particle needs to spawn. get all info from spawn
                                vec4 simInit2 = texelFetch(tSimInit, emittinguv + ivec2(1, 0), 0);
                                vec4 simInit3 = texelFetch(tSimInit, emittinguv + ivec2(2, 0), 0);

                                position = simInit1.xyz;
                                life = simInit1.w;
                                velocity = simInit2.xyz;
                                random = simInit2.w;
                                data3 = simInit3;
                            } else if (life > 0.0) {
                                // substract life
                                life -= 0.01 * dtRatio;

                                // add upward force to velocity
                                velocity += up * 0.00075 * dtRatio;

                                // add curl noise
                                vec3 curl = BitangentNoise4D(vec4(vec3(position * 1.15 + random * 20.23), time * 0.2));
                                velocity += curl * 0.0005 * dtRatio;

                                // add friction
                                velocity *= frictionFPS(0.9, dtRatio);

                                // add to position
                                position += velocity * dtRatio;
                            }

                            outPos = vec4(position, life);
                            outVel = vec4(velocity, random);
                            outData = data3;
                        }
                    `,
              }),
            afterCompute: p.afterCompute,
          })),
          this.simulation.computationMaterial.uniforms.tSimInit
            ? ((this.simulation.computationMaterial.uniforms.tSimInit.value =
                this._simInitTexture),
              this.isPoints &&
                d.geometry.setAttribute(
                  "_gl_InstanceID",
                  new BufferAttribute(
                    new Int32Array(
                      Array.from({ length: this.particlesCount }, (T, M) => M),
                    ),
                    1,
                  ),
                ))
            : (this.visible = !0),
          p.autoCompute !== !1)
        ) {
          const T = this.onBeforeRender.bind(this);
          this.onBeforeRender = (M, w, D, R, P, U) => {
            var N;
            if (
              (T(M, w, D, R, P, U),
              miscutils.hasRunThisFrame(this) ||
                (this.simulation.compute({ mesh: this, camera: D }),
                !this.simulation.computationMaterial.uniforms.tSimInit))
            )
              return;
            this._resetSimTexture &&
              (this._simInitTexture.image.data.fill(0, 0),
              (this._simInitTexture.needsUpdate = !0));
            let O = !1;
            for (let H = 0; H < this._instanceInfo.length; H++) {
              const F = this._instanceInfo[H];
              F.active &&
                (F.expiration && F.expiration < renderInfo.time
                  ? (Ee(this, e, Mo).call(this, H),
                    (N = this._onDeath) == null || N.call(this, H))
                  : (O = !0));
            }
            (O || (this.visible = !1), Ee(this, e, Io).call(this));
          };
        }
        this.simulation.compute();
      }
      spawn(d = {}) {
        var _, x;
        if (this._instanceInfo.length >= this.particlesCount) return -1;
        const p = Ee(this, e, To).call(
            this,
            renderInfo.time + (d.expiration || 1),
          ),
          f = [];
        return (
          (_ = d.data) == null ||
            _.forEach((b) => {
              typeof b == "number"
                ? f.push(b)
                : Array.isArray(b) && f.push(...b);
            }),
          this._simInitTexture.image.data.set(
            f,
            p * this._pixelsPerInstance * 4,
          ),
          (this._simInitTexture.needsUpdate = !0),
          (this.visible = !0),
          (x = this._onSpawn) == null || x.call(this, p),
          p
        );
      }
      setVisibleAt(d, p) {
        (Ee(this, e, Va).call(this, d), (this._instanceInfo[d].visible = p));
      }
      dispose() {
        var d;
        (this._indirectTexture.dispose(),
          (this._indirectTexture = null),
          this._simInitTexture.dispose(),
          (this._simInitTexture = null),
          this.simulation.dispose(),
          (this.simulation = null),
          (d = super.dispose) == null || d.call(this));
      }
    }),
    (e = new WeakSet()),
    (Eo = function (d, p) {
      return d - p;
    }),
    (Va = function (d) {
      if (
        d < 0 ||
        d >= this._instanceInfo.length ||
        this._instanceInfo[d].active === !1
      )
        throw new Error(
          `particlesGPU: Invalid instanceId ${d}. Instance is either out of range or has been deleted.`,
        );
    }),
    (To = function (d = 1 / 0) {
      if (
        this._instanceInfo.length >= this.particlesCount &&
        this._availableInstanceIds.length === 0
      )
        throw new Error("particlesGPU: Maximum item count reached.");
      const f = { visible: !0, active: !0, expiration: d };
      let _ = null;
      return (
        this._availableInstanceIds.length > 0
          ? (this._availableInstanceIds.sort(Ee(this, e, Eo)),
            (_ = this._availableInstanceIds.shift()),
            (this._instanceInfo[_] = f))
          : ((_ = this._instanceInfo.length), this._instanceInfo.push(f)),
        _
      );
    }),
    (Mo = function (d) {
      (Ee(this, e, Va).call(this, d),
        (this._instanceInfo[d].active = !1),
        this._availableInstanceIds.push(d));
    }),
    (Io = function () {
      let d = 0;
      for (let p = 0; p < this._instanceInfo.length; p++) {
        const f = this._instanceInfo[p];
        !f.active ||
          !f.visible ||
          ((this._indirectTexture.image.data[d] = p), d++);
      }
      ((this._indirectTexture.needsUpdate = !0),
        (d = Math.max(1, d)),
        this.isPoints ? this.geometry.setDrawRange(0, d) : (this.count = d));
    }),
    c
  );
}
function particlesGPU$1(r = {}, e = {}) {
  const i = !r.geometry || r.geometry === "points",
    s = r.count || 128,
    a = createParticlesGeometry({
      geometry: r.geometry,
      createPoints: i,
      count: s,
    }),
    o = particlesGPU(i ? Points : InstancedMesh);
  return new o(
    {
      geometry: a,
      material: r.material,
      count: s,
      onSpawn: r.onSpath,
      onDeath: r.onDeath,
    },
    e,
  );
}
var slugvs_default = `attribute vec2 posnorm;
attribute vec4 texcoord;
attribute vec4 jacobian;
attribute vec4 banding;
attribute vec4 color;

varying vec2 vTexCoord;
varying vec4 vColor;
flat varying vec4 vBanding;
flat varying ivec4 vGlyph;

void GlyphUnpack(vec4 tex, vec4 bnd) {
    uvec2 g = floatBitsToUint(tex.zw);
    vGlyph = ivec4(g.x & 0xFFFFU, g.x >> 16U, g.y & 0xFFFFU, g.y >> 16U);
    vBanding = bnd;
}

vec3 SlugVS(vec4 color, vec2 dim, mat4 mvpMatrix) {
    
    mat4 mvp = mvpMatrix; 
    mat4 mvp_row = transpose(mvp);
    vec4 m0 = mvp_row[0];
    vec4 m1 = mvp_row[1];
    vec4 m3 = mvp_row[3];
    vec4 pos = vec4(position.xy, posnorm.xy);
    vec4 tex = texcoord;
    vec4 jac = jacobian;
    GlyphUnpack(texcoord, banding);
    vColor = color;

    
    vec2 n = normalize(pos.zw);
    float s = dot(m3.xy, pos.xy) + m3.w;
    float t = dot(m3.xy, n);

    float u = (s * dot(m0.xy, n) - t * (dot(m0.xy, pos.xy) + m0.w)) * dim.x;
    float v = (s * dot(m1.xy, n) - t * (dot(m1.xy, pos.xy) + m1.w)) * dim.y;

    float s2 = s * s;
    float st = s * t;
    float uv = u * u + v * v;
    vec2 d = pos.zw * (s2 * (st + sqrt(uv)) / (uv - st * st));

    vTexCoord = (vec2(tex.x + dot(d, jac.xy), tex.y + dot(d, jac.zw)));

    return vec3(pos.xy + d, 0.0);
}

vec3 SlugVS(mat4 mvpMatrix) {
    return SlugVS(color, resolution.xy, mvpMatrix);
}

vec3 SlugVS(vec2 dim) {
    return SlugVS(color, dim, projectionMatrix * modelViewMatrix);
}

vec3 SlugVS() {
    return SlugVS(resolution.xy);
}`,
  slugfs_default = `#define kLogBandTextureWidth 12
#define saturate(x) clamp(x, 0.0, 1.0)

varying vec2 vTexCoord;
varying vec4 vColor;
flat varying vec4 vBanding;
flat varying ivec4 vGlyph;

uint CalcRootCode(float y1, float y2, float y3) {
    uint i1 = floatBitsToUint(y1) >> 31U;
    uint i2 = floatBitsToUint(y2) >> 30U;
    uint i3 = floatBitsToUint(y3) >> 29U;

    uint shift = (i2 & 2U) | (i1 & ~2U);
    shift = (i3 & 4U) | (shift & ~4U);

    return ((0x2E74U >> shift) & 0x0101U);
}

bool TestCurve(uint code) {return (code != 0U);}
bool TestRoot1(uint code) {return ((code & 1U) != 0U);}
bool TestRoot2(uint code) {return (code > 1U);}

vec2 SolveHorizPoly(vec4 p12, vec2 p3) {
    vec2 a = p12.xy - p12.zw * 2.0 + p3;
    vec2 b = p12.xy - p12.zw;
    float ra = 1.0 / a.y;
    float rb = 0.5 / b.y;

    float d = sqrt(max(b.y * b.y - a.y * p12.y, 0.0));
    float t1 = (b.y - d) * ra;
    float t2 = (b.y + d) * ra;

    if (abs(a.y) < 1.0 / 65536.0) t1 = t2 = p12.y * rb;

    return (vec2((a.x * t1 - b.x * 2.0) * t1 + p12.x, (a.x * t2 - b.x * 2.0) * t2 + p12.x));
}

vec2 SolveVertPoly(vec4 p12, vec2 p3) {
    vec2 a = p12.xy - p12.zw * 2.0 + p3;
    vec2 b = p12.xy - p12.zw;
    float ra = 1.0 / a.x;
    float rb = 0.5 / b.x;

    float d = sqrt(max(b.x * b.x - a.x * p12.x, 0.0));
    float t1 = (b.x - d) * ra;
    float t2 = (b.x + d) * ra;

    if (abs(a.x) < 1.0 / 65536.0) t1 = t2 = p12.x * rb;

    return (vec2((a.y * t1 - b.y * 2.0) * t1 + p12.y, (a.y * t2 - b.y * 2.0) * t2 + p12.y));
}

ivec2 CalcBandLoc(ivec2 glyphLoc, uint offset) {
    ivec2 bandLoc = ivec2(glyphLoc.x + int(offset), glyphLoc.y);
    bandLoc.y += bandLoc.x >> kLogBandTextureWidth;
    bandLoc.x &= (1 << kLogBandTextureWidth) - 1;
    return (bandLoc);
}

float CalcCoverage(float xcov, float ycov, float xwgt, float ywgt, int flags) {
    float coverage = max(abs(xcov * xwgt + ycov * ywgt) / max(xwgt + ywgt, 1.0 / 65536.0), min(abs(xcov), abs(ycov)));

    coverage = saturate(coverage);

    #if defined(SLUG_WEIGHT)
        coverage = sqrt(coverage);
    #endif

    return (coverage);
}

vec4 RenderSlug(sampler2D curveData, usampler2D bandData, vec2 pixelPosition, vec4 vertexColor, vec4 bandTransform, ivec4 glyphData) {
    int curveIndex;

    vec2 renderCoord = pixelPosition;
    vec2 emsPerPixel = fwidth(renderCoord);
    vec2 pixelsPerEm = 1.0 / emsPerPixel;

    ivec2 bandMax = glyphData.zw;
    bandMax.y &= 0x00FF;

    ivec2 bandIndex = clamp(ivec2(renderCoord * bandTransform.xy + bandTransform.zw), ivec2(0, 0), bandMax);

    ivec2 glyphLoc = glyphData.xy;

    float xcov = 0.0;
    float xwgt = 0.0;

    uvec4 hbandData = texelFetch(bandData, ivec2(glyphLoc.x + bandIndex.y, glyphLoc.y), 0);
    ivec2 hbandLoc = CalcBandLoc(glyphLoc, hbandData.y);

    for (curveIndex = 0; curveIndex < int(hbandData.x); curveIndex++) {
        ivec2 curveLoc = ivec2(texelFetch(bandData, ivec2(hbandLoc.x + curveIndex, hbandLoc.y), 0).xy);
        vec4 p12 = texelFetch(curveData, curveLoc, 0) - vec4(renderCoord, renderCoord);
        vec2 p3 = texelFetch(curveData, ivec2(curveLoc.x + 1, curveLoc.y), 0).xy - renderCoord;

        if (max(max(p12.x, p12.z), p3.x) * pixelsPerEm.x < -0.5) break;

        uint code = CalcRootCode(p12.y, p12.w, p3.y);
        if (TestCurve(code)) {
            vec2 r = SolveHorizPoly(p12, p3) * pixelsPerEm.x;

            if (TestRoot1(code)) {
                xcov += saturate(r.x + 0.5);
                xwgt = max(xwgt, saturate(1.0 - abs(r.x) * 2.0));
            }

            if (TestRoot2(code)) {
                xcov -= saturate(r.y + 0.5);
                xwgt = max(xwgt, saturate(1.0 - abs(r.y) * 2.0));
            }
        }
    }

    float ycov = 0.0;
    float ywgt = 0.0;

    uvec4 vbandData = texelFetch(bandData, ivec2(glyphLoc.x + bandMax.y + 1 + bandIndex.x, glyphLoc.y), 0);
    ivec2 vbandLoc = CalcBandLoc(glyphLoc, vbandData.y);

    for (curveIndex = 0; curveIndex < int(vbandData.x); curveIndex++) {
        ivec2 curveLoc = ivec2(texelFetch(bandData, ivec2(vbandLoc.x + curveIndex, vbandLoc.y), 0).xy);
        vec4 p12 = texelFetch(curveData, curveLoc, 0) - vec4(renderCoord, renderCoord);
        vec2 p3 = texelFetch(curveData, ivec2(curveLoc.x + 1, curveLoc.y), 0).xy - renderCoord;

        if (max(max(p12.y, p12.w), p3.y) * pixelsPerEm.y < -0.5) break;

        uint code = CalcRootCode(p12.x, p12.z, p3.x);
        if (TestCurve(code)) {
            vec2 r = SolveVertPoly(p12, p3) * pixelsPerEm.y;

            if (TestRoot1(code)) {
                ycov -= saturate(r.x + 0.5);
                ywgt = max(ywgt, saturate(1.0 - abs(r.x) * 2.0));
            }

            if (TestRoot2(code)) {
                ycov += saturate(r.y + 0.5);
                ywgt = max(ywgt, saturate(1.0 - abs(r.y) * 2.0));
            }
        }
    }

    float coverage = CalcCoverage(xcov, ycov, xwgt, ywgt, glyphData.w);

    return vec4(vertexColor.xyz, coverage);
}

vec4 SlugFS(sampler2D curveData, usampler2D bandData) {
    vec4 color = RenderSlug(curveData, bandData, vTexCoord, vColor, vBanding, vGlyph);
    return vec4(color.xyz, color.w * vColor.w);
}`,
  falloff_default = `float _linstep(float begin, float end, float t) {
    return clamp((t - begin) / (end - begin), 0.0, 1.0);
}

float _pl(vec2 _input, vec2 start, vec2 end, float margin, float progress) {
    vec2 v = end - start;
    float dist = length(v);
    vec2 dir = v / dist;
    return dot(dir, _input - start - dir * (dist + margin) * progress);
}

float _pl(vec3 _input, vec3 start, vec3 end, float margin, float progress) {
    vec3 v = end - start;
    float dist = length(v);
    vec3 dir = v / dist;
    return dot(dir, _input - start - dir * (dist + margin) * progress);
}

float falloff(float _input, float start, float end, float margin, float progress) {
    float m = margin * sign(end - start);
    float p = mix(start - m, end, progress);
    return _linstep(p + m, p, _input);
}

float falloffsmooth(float _input, float start, float end, float margin, float progress) {
    float m = margin * sign(end - start);
    float p = mix(start - m, end, progress);
    return smoothstep(p + m, p, _input);
}

float falloff(vec2 _input, vec2 start, vec2 end, float margin, float progress) {
    return _linstep(0.0, -margin, _pl(_input, start, end, margin, progress));
}

float falloffsmooth(vec2 _input, vec2 start, vec2 end, float margin, float progress) {
    return smoothstep(0.0, -margin, _pl(_input, start, end, margin, progress));
}

float falloff(vec3 _input, vec3 start, vec3 end, float margin, float progress) {
    return _linstep(0.0, -margin, _pl(_input, start, end, margin, progress));
}

float falloffsmooth(vec3 _input, vec3 start, vec3 end, float margin, float progress) {
    return smoothstep(0.0, -margin, _pl(_input, start, end, margin, progress));
}`;
const ANIMATIONS = {
  letter: 1,
  word: 2,
  line_letter: 3,
  line_word: 4,
  line: 5,
};
async function createFontMaterial({
  font: r,
  animationMask: e,
  animationTranslate: i,
  small: s,
} = {}) {
  const [a, o] = await Promise.all([
    glyphLoader.loadTexture(r, "curve"),
    glyphLoader.loadTexture(r, "band"),
  ]);
  return new ShaderMaterial({
    defines: {
      ...(i ? { ANIMATION_TRANSLATE: ANIMATIONS[i] } : {}),
      ...(e ? { ANIMATION_MASK: ANIMATIONS[e] } : {}),
      ...(s ? { SLUG_WEIGHT: 1 } : {}),
    },
    uniformsGroups: [global$1.UBO],
    uniforms: {
      tCurve: { value: a },
      tBand: { value: o },
      uAnimationOrder: { value: 0 },
      uAnimationDirection: { value: new Vector2(0, 1) },
      uAnimationMargin: { value: 0.5 },
      uAnimationProgress: { value: 0 },
    },
    vertexShader: `
            #if defined(ANIMATION_TRANSLATE) || defined(ANIMATION_MASK)
                attribute vec2 textWeights;
                attribute vec3 lineWeights;
                uniform vec2 uAnimationDirection;
                uniform float uAnimationOrder;
                uniform float uAnimationMargin;
                uniform float uAnimationProgress;
                varying float vAlpha;
                ${falloff_default}
            #endif

            ${globalUBO_default}
            ${slugvs_default}

            void main() {
                vec3 pos = SlugVS();

                #if defined(ANIMATION_TRANSLATE) || defined(ANIMATION_MASK)
                float weight = 0.0;
                #endif

                #if defined(ANIMATION_TRANSLATE)
                    #if ANIMATION_TRANSLATE == 1
                        weight = textWeights.x;
                    #elif ANIMATION_TRANSLATE == 2
                        weight = textWeights.y;
                    #elif ANIMATION_TRANSLATE == 3
                        weight = lineWeights.x;
                    #elif ANIMATION_TRANSLATE == 4
                        weight = lineWeights.y;
                    #elif ANIMATION_TRANSLATE == 5
                        weight = lineWeights.z;
                    #endif
                #endif

                #if defined(ANIMATION_MASK)
                    #if ANIMATION_MASK == 1
                        weight = textWeights.x;
                    #elif ANIMATION_MASK == 2
                        weight = textWeights.y;
                    #elif ANIMATION_MASK == 3
                        weight = lineWeights.x;
                    #elif ANIMATION_MASK == 4
                        weight = lineWeights.y;
                    #elif ANIMATION_MASK == 5
                        weight = lineWeights.z;
                    #endif
                #endif

                #if defined(ANIMATION_TRANSLATE) || defined(ANIMATION_MASK)
                    float a = falloffsmooth(abs(uAnimationOrder - weight), 0.0, 1.0, uAnimationMargin, clamp(uAnimationProgress, 0.0, 1.0));
                #endif

                #ifdef ANIMATION_TRANSLATE
                    vAlpha = a;
                    pos += vec3(uAnimationDirection, 0.0) * (1.0 - vAlpha);
                #endif

                #ifdef ANIMATION_MASK
                    vAlpha = 1.0;
                    vTexCoord += uAnimationDirection * (1.0 - a);
                #endif

                gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
            }
        `,
    fragmentShader: `
            uniform sampler2D tCurve;
            uniform usampler2D tBand;

            ${slugfs_default}

            #if defined(ANIMATION_TRANSLATE) || defined(ANIMATION_MASK)
                varying float vAlpha;
            #endif

            void main() {
                vec4 color = SlugFS(tCurve, tBand);

                #if defined(ANIMATION_TRANSLATE) || defined(ANIMATION_MASK)
                    color.a *= vAlpha;
                #endif

                gl_FragColor = color;
            }
        `,
    transparent: !0,
    depthWrite: !1,
  });
}
const startGeo = new PlaneGeometry().scale(1e-10, 1e-10, 1e-10),
  tagsRegex = /({#[\s\S]*?})/g;
var Ni, er, tr;
class meshText extends Mesh {
  constructor(i = {}, s = null) {
    if (!i.font) throw new Error("You must specify a .font file.");
    super(startGeo);
    oe(this, Ni, {});
    oe(this, er, !1);
    oe(this, tr, !1);
    (ze(this, Ni, i),
      ze(this, er, i.animationMask || !1),
      ze(this, tr, i.animationTranslate || !1),
      (this.name = "Text (Font)"),
      (this.bboxSize = new Vector2()),
      (this.size = new Vector2()),
      (this.topAlign = 0),
      (this.ready = miscutils.deferred()),
      this.update()
        .then(
          () =>
            s ||
            createFontMaterial({
              font: L(this, Ni).font,
              animationMask: L(this, er),
              animationTranslate: L(this, tr),
              small: i.small || !1,
            }),
        )
        .then((a) => {
          ((this.material = a), this.ready.resolve());
        }));
  }
  static getTextWithoutTags(i = "") {
    return i.replace(tagsRegex, "");
  }
  _updateSize() {
    const i = this.geometry._fontMetrics;
    ((this.topAlign = i.size * Math.abs(i.ascent - i.descent)),
      (this.lineSize = i.size * i.lineHeight),
      this.bboxSize.set(
        Math.abs(
          this.geometry.boundingBox.min.x - this.geometry.boundingBox.max.x,
        ),
        Math.abs(
          this.geometry.boundingBox.min.y - this.geometry.boundingBox.max.y,
        ),
      ),
      this.size.set(this.bboxSize.x, this.lineSize * Math.max(0, i.lines - 1)));
  }
  setText(i = "", s = !0) {
    ((L(this, Ni).text = i), s && this.update());
  }
  async update(i = {}) {
    try {
      const s = this.geometry;
      (ze(this, Ni, { ...L(this, Ni), ...i }),
        (this.geometry = await glyphLoader.loadGeometry(
          L(this, Ni).font,
          L(this, Ni),
        )),
        this._updateSize(),
        s.dispose());
    } catch (s) {
      console.log("Error updating meshText geometry:", s);
    }
  }
}
((Ni = new WeakMap()), (er = new WeakMap()), (tr = new WeakMap()));
var msdf_default = `float screenPxRange(float pxRange, sampler2D tMap, vec2 uv) {
    vec2 unitRange = pxRange / vec2(textureSize(tMap, 0));
    vec2 screenTexSize = 1.0 / fwidth(uv);
    return max(0.5 * dot(unitRange, screenTexSize), 1.0);
}

float median(sampler2D tMap, vec2 uv) {
    vec3 tex = texture2D(tMap, uv).rgb;
    return max(min(tex.r, tex.g), min(max(tex.r, tex.g), tex.b));
}

float msdf(sampler2D tMap, vec2 uv, float pxRange) {
    float signedDist = median(tMap, uv);
    float screenPxDistance = screenPxRange(pxRange, tMap, uv) * (signedDist - 0.5);
    return clamp(screenPxDistance + 0.5, 0.0, 1.0);
}

const float DEFAULT_PXRANGE = 6.0;

float msdf(sampler2D tMap, vec2 uv) {
    return msdf(tMap, uv, DEFAULT_PXRANGE);
}`;
new Vector3();
new Vector3();
new Vector3();
new Vector3();
console.log("🌎🌍🌏 by https://abeto.co");
const _v0$h = new Vector3(),
  _v1$b = new Vector3();
class audioController {
  constructor(e) {
    ((this.mainController = e),
      (this.camera = null),
      (this._controller = new audioController$1({ volume: 1, muted: !0 })),
      events$1.on("prerender", this.updateCamera, this),
      this.init());
  }
  get muted() {
    return this._controller.muted;
  }
  updateCamera() {
    if (!this.camera) return;
    (_v0$h.set(0, 0, -1).applyQuaternion(this.camera.quaternion),
      _v1$b.set(0, 1, 0).applyQuaternion(this.camera.quaternion));
    const e = this._controller.listener.context,
      i = e.listener,
      s = e.currentTime,
      a = renderInfo.delta / 1e3,
      o = s + a;
    i.positionX
      ? (i.positionX.linearRampToValueAtTime(this.camera.position.x, o),
        i.positionY.linearRampToValueAtTime(this.camera.position.y, o),
        i.positionZ.linearRampToValueAtTime(this.camera.position.z, o),
        i.forwardX.linearRampToValueAtTime(_v0$h.x, o),
        i.forwardY.linearRampToValueAtTime(_v0$h.y, o),
        i.forwardZ.linearRampToValueAtTime(_v0$h.z, o),
        i.upX.linearRampToValueAtTime(_v1$b.x, o),
        i.upY.linearRampToValueAtTime(_v1$b.y, o),
        i.upZ.linearRampToValueAtTime(_v1$b.z, o))
      : (i.setPosition(
          this.camera.position.x,
          this.camera.position.y,
          this.camera.position.z,
        ),
        i.setOrientation(_v0$h.x, _v0$h.y, _v0$h.z, _v1$b.x, _v1$b.y, _v1$b.z));
  }
  init() {
    ((this.positionals = {}),
      events$1.on("webgl_set_audio_volume", this.setAudioVolume, this),
      events$1.on("webgl_play_audio", this.playAudio, this),
      events$1.on("webgl_stop_audio", this.stopAudio, this),
      events$1.on("webgl_play_positional", this.playPositional, this),
      events$1.on("webgl_stop_positional", this.stopPositional, this));
    const e = client$1.lowMemoryDevice
      ? "music/bgmusic-mobile.ogg"
      : "music/bgmusic-highq.ogg";
    if (
      (this._controller.addAudio({
        name: "bgmusic",
        url: e,
        volume: 0.1,
        autoPlay: !0,
        loop: !0,
      }),
      client$1.lowMemoryDevice)
    ) {
      this._controller.addAudio({
        name: "quest-complete",
        url: "ui/quest-complete.ogg",
        volume: 0.25,
      });
      return;
    }
    (this._controller.addAudio({
      name: "intro-letters",
      url: "intro/letters.ogg",
      volume: 0.1,
    }),
      this._controller.addAudio({
        name: "button-turn",
        url: "intro/button-turn.ogg",
        volume: 0.1,
        minTimeBetweenPlays: 0.2,
      }),
      this._controller.addAudio({
        name: "button-out",
        url: "intro/button-out.ogg",
        volume: 0.075,
      }),
      this._controller.addAudio({
        name: "rune1",
        url: "intro/rune1.ogg",
        volume: 0.1,
        minTimeBetweenPlays: 0.2,
      }),
      this._controller.addAudio({
        name: "rune2",
        url: "intro/rune2.ogg",
        volume: 0.1,
        minTimeBetweenPlays: 0.2,
      }),
      this._controller.addAudio({
        name: "rune3",
        url: "intro/rune3.ogg",
        volume: 0.1,
        minTimeBetweenPlays: 0.2,
      }),
      this._controller.addAudio({
        name: "rune4",
        url: "intro/rune4.ogg",
        volume: 0.1,
        minTimeBetweenPlays: 0.2,
      }),
      this._controller.addAudio({
        name: "ambiance-base",
        url: "ambiances/base.ogg",
        volume: 0,
        autoPlay: !0,
        loop: !0,
      }),
      this._controller.addAudio({
        name: "ambiance-forest",
        url: "ambiances/forest.ogg",
        volume: 0,
        autoPlay: !0,
        loop: !0,
      }),
      this._controller.addAudio({
        name: "ambiance-city",
        url: "ambiances/city.ogg",
        volume: 0,
        autoPlay: !0,
        loop: !0,
      }),
      this._controller.addAudio({
        name: "ambiance-factory",
        url: "ambiances/factory.ogg",
        volume: 0,
        autoPlay: !0,
        loop: !0,
      }),
      this._controller.addAudio({
        name: "ambiance-beach",
        url: "ambiances/beach.ogg",
        volume: 0,
        autoPlay: !0,
        loop: !0,
      }),
      this._controller.addAudio({
        name: "ambiance-waterfalls",
        url: "ambiances/waterfalls.ogg",
        volume: 0,
        autoPlay: !0,
        loop: !0,
      }),
      this._controller.addAudio({
        name: "ambiance-temple",
        url: "ambiances/temple.ogg",
        volume: 0,
        autoPlay: !0,
        loop: !0,
      }),
      this._controller.addAudio({
        name: "footsteps",
        url: "character/footsteps4.ogg",
        volume: 0,
        autoPlay: !0,
        loop: !0,
        sync: !0,
      }),
      this._controller.addAudio({
        name: "footsteps-water",
        url: "character/footsteps-water.ogg",
        volume: 0,
        autoPlay: !0,
        loop: !0,
        sync: !0,
      }),
      this._controller.addAudio({
        name: "jump",
        url: "character/jump-start.ogg",
        volume: 0.1,
      }),
      this._controller.addAudio({
        name: "land",
        url: "character/jump-land.ogg",
        volume: 0.125,
      }),
      this._controller.addAudio({
        name: "emoji-starts1",
        url: "character/emoji-starts1.ogg",
        volume: 0.15,
      }),
      this._controller.addAudio({
        name: "emoji-starts2",
        url: "character/emoji-starts2.ogg",
        volume: 0.15,
      }),
      this._controller.addAudio({
        name: "emoji-starts3",
        url: "character/emoji-starts3.ogg",
        volume: 0.15,
      }),
      this._controller.addAudio({
        name: "emoji-ends1",
        url: "character/emoji-ends1.ogg",
        volume: 0.1,
      }),
      this._controller.addAudio({
        name: "emoji-ends2",
        url: "character/emoji-ends2.ogg",
        volume: 0.1,
      }),
      this._controller.addAudio({
        name: "emoji-ends3",
        url: "character/emoji-ends3.ogg",
        volume: 0.1,
      }),
      this._controller.addAudio({
        name: "clothes",
        url: "character/clothes.ogg",
        volume: 0.2,
      }),
      this._controller.addAudio({
        name: "zoom-off",
        url: "camera/zoom-off-5.ogg",
        volume: 0.1,
      }),
      this._controller.addAudio({
        name: "zoom-in",
        url: "camera/zoom-in-5.ogg",
        volume: 0.1,
      }),
      this._controller.addAudio({
        name: "whoosh",
        url: "camera/whoosh2.ogg",
        volume: 0.2,
      }),
      this._controller.addAudio({
        name: "title",
        url: "ui/title.ogg",
        volume: 0.25,
      }),
      this._controller.addAudio({
        name: "buttons",
        url: "ui/buttons2.ogg",
        volume: 0.05,
      }),
      this._controller.addAudio({
        name: "hover2",
        url: "ui/hover2.ogg",
        volume: 0.2,
      }),
      this._controller.addAudio({
        name: "click2",
        url: "ui/click2.ogg",
        volume: 0.15,
      }),
      this._controller.addAudio({
        name: "click3",
        url: "ui/click3.ogg",
        volume: 0.05,
      }),
      this._controller.addAudio({
        name: "open-box1",
        url: "ui/openbox1.ogg",
        volume: 0.1,
      }),
      this._controller.addAudio({
        name: "open-box2",
        url: "ui/openbox2.ogg",
        volume: 0.15,
      }),
      this._controller.addAudio({
        name: "open-box-emote",
        url: "ui/openbox-emote.ogg",
        volume: 0.15,
      }),
      this._controller.addAudio({
        name: "open-box-checklist",
        url: "ui/openbox-checklist.ogg",
        volume: 0.6,
      }),
      this._controller.addAudio({
        name: "paper1",
        url: "ui/paper1.ogg",
        volume: 0,
        autoPlay: !0,
        loop: !0,
        sync: !1,
      }),
      this._controller.addAudio({
        name: "paper4",
        url: "ui/paper4.ogg",
        volume: 0,
        autoPlay: !0,
        loop: !0,
        sync: !1,
        offset: 3,
      }),
      this._controller.addAudio({
        name: "customize",
        url: "ui/customize.ogg",
        volume: 0.06,
      }),
      this._controller.addAudio({
        name: "quest-complete",
        url: "ui/quest-complete.ogg",
        volume: 0.25,
      }),
      this._controller.addAudio({
        name: "dialogue-quest",
        url: "dialogues/quest.ogg",
        volume: 0,
        autoPlay: !0,
        loop: !0,
        sync: !1,
      }));
    const i = 2,
      s = 1;
    (this._controller
      .addPositionalAudio({
        name: "dialogue-male1",
        url: "dialogues/male1.ogg",
        volume: 0,
        autoPlay: !1,
        refDistance: i,
        rolloffFactor: s,
      })
      .then((a) => (this.positionals["dialogue-male1"] = a)),
      this._controller
        .addPositionalAudio({
          name: "dialogue-male2",
          url: "dialogues/male2.ogg",
          volume: 0,
          autoPlay: !1,
          refDistance: i,
          rolloffFactor: s,
        })
        .then((a) => (this.positionals["dialogue-male2"] = a)),
      this._controller
        .addPositionalAudio({
          name: "dialogue-male3",
          url: "dialogues/male3.ogg",
          volume: 0,
          autoPlay: !1,
          refDistance: i,
          rolloffFactor: s,
        })
        .then((a) => (this.positionals["dialogue-male3"] = a)),
      this._controller
        .addPositionalAudio({
          name: "dialogue-female1",
          url: "dialogues/female1.ogg",
          volume: 0,
          autoPlay: !1,
          refDistance: i,
          rolloffFactor: s,
        })
        .then((a) => (this.positionals["dialogue-female1"] = a)),
      this._controller
        .addPositionalAudio({
          name: "dialogue-female2",
          url: "dialogues/female2.ogg",
          volume: 0,
          autoPlay: !1,
          refDistance: i,
          rolloffFactor: s,
        })
        .then((a) => (this.positionals["dialogue-female2"] = a)),
      this._controller
        .addPositionalAudio({
          name: "dialogue-female3",
          url: "dialogues/female3.ogg",
          volume: 0,
          autoPlay: !1,
          refDistance: i,
          rolloffFactor: s,
        })
        .then((a) => (this.positionals["dialogue-female3"] = a)),
      this._controller
        .addPositionalAudio({
          name: "dialogue-wtf",
          url: "dialogues/wtf.ogg",
          volume: 0,
          autoPlay: !1,
          refDistance: i,
          rolloffFactor: s,
        })
        .then((a) => (this.positionals["dialogue-wtf"] = a)),
      this._controller
        .addPositionalAudio({
          name: "bubble-starts",
          url: "character/bubble-starts.ogg",
          volume: 0,
          autoPlay: !1,
          loop: !1,
          refDistance: 2,
          rolloffFactor: 0.3,
        })
        .then((a) => (this.positionals["bubble-starts"] = a)),
      this._controller
        .addPositionalAudio({
          name: "bubble-ends",
          url: "character/bubble-ends.ogg",
          volume: 0,
          autoPlay: !1,
          loop: !1,
          refDistance: 2,
          rolloffFactor: 0.3,
        })
        .then((a) => (this.positionals["bubble-ends"] = a)),
      this._controller
        .addPositionalAudio({
          name: "dialogue-music-dave",
          url: "music/musician.ogg",
          volume: 0,
          autoPlay: !1,
          loop: !0,
          distanceModel: "linear",
          refDistance: 2.5,
          rolloffFactor: 1,
          maxDistance: 12,
        })
        .then((a) => (this.positionals["dialogue-music-dave"] = a)));
  }
  setAudioVolume(e, i = 1) {
    this._controller.setAudioVolume(e, i);
  }
  playAudio(e) {
    this._controller.playAudio(e);
  }
  stopAudio(e) {
    this._controller.stopAudio(e);
  }
  ensurePositionalVolume(e) {
    e.__animVol === void 0 && (e.__animVol = { value: 0 });
  }
  playPositional(e, i, s = 0.5, a = 0, o = !1) {
    this.positionals[e] &&
      (i.isWorldNPC && e.startsWith("dialogue")
        ? (this.ensurePositionalVolume(this.positionals[e]),
          this._controller.setAudioVolume(e, 0),
          createTween(this.positionals[e].__animVol, {
            to: { value: s },
            duration: 0.2,
            onStart: () => {
              (i.add(this.positionals[e]),
                (this.positionals[e].offset =
                  Math.random() * this.positionals[e].buffer.duration),
                this._controller.playAudio(e, a));
            },
            onUpdate: () => {
              this._controller.setAudioVolume(
                e,
                this.positionals[e].__animVol.value,
              );
            },
          }))
        : o &&
          (i.add(this.positionals[e]),
          this._controller.setAudioVolume(e, s),
          this._controller.playAudio(e, a)));
  }
  stopPositional(e, i) {
    this.positionals[e] &&
      (this.ensurePositionalVolume(this.positionals[e]),
      createTween(this.positionals[e].__animVol, {
        to: { value: 0 },
        duration: 0.2,
        onUpdate: () => {
          this._controller.setAudioVolume(
            e,
            this.positionals[e].__animVol.value,
          );
        },
        onComplete: () => {
          (this.positionals[e].removeFromParent(),
            this._controller.stopAudio(e));
        },
      }));
  }
}
var colorutils_default = `float luma(float color) {
    return color;
}

float luma(vec3 color) {
    return dot(color, vec3(0.299, 0.587, 0.114));
}

float luma(vec4 color) {
    return dot(color.rgb, vec3(0.299, 0.587, 0.114));
}

vec3 rgb2hsv(vec3 c) {
    vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
    vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
    vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
    float d = q.x - min(q.w, q.y);
    float e = 1.0e-10;
    return vec3(abs(q.z + (q.w - q.y) / (6. * d + e)), d / (q.x + e), q.x);
}

vec4 rgb2hsv(vec4 c) {
    return vec4(rgb2hsv(c.rgb), c.a);
}

vec3 hsv2rgb(vec3 c) {
    vec3 rgb = clamp(abs(mod(c.x * 6. + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.);
    return c.z * mix(vec3(1.), rgb, c.y);
}

vec4 hsv2rgb(vec4 c) {
    return vec4(hsv2rgb(c.rgb), c.a);
}

vec3 colorpalette(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
    return a + b * cos(6.28318 * (c * t + d));
}

vec4 colorpalette(float t, vec4 a, vec4 b, vec4 c, vec4 d) {
    return a + b * cos(6.28318 * (c * t + d));
}

float brightnessContrast(float color, float brightness, float contrast) {
    return (color - 0.5) * contrast + 0.5 + brightness;
}

vec3 brightnessContrast(vec3 color, float brightness, float contrast) {
    return (color - 0.5) * contrast + 0.5 + brightness;
}

vec4 brightnessContrast(vec4 color, float brightness, float contrast) {
    return vec4(brightnessContrast(color.rgb, brightness, contrast), color.a);
}

vec3 saturation(vec3 color, float adjustment) {
    const vec3 W = vec3(0.2125, 0.7154, 0.0721);
    vec3 intensity = vec3(dot(color, W));
    return mix(intensity, color, adjustment);
}

vec4 saturation(vec4 color, float adjustment) {
    return vec4(saturation(color.rgb, adjustment), color.a);
}

vec3 vibrance(vec3 color, float v) {
    float average = (color.r + color.g + color.b) / 3.0;
    float mx = max(color.r, max(color.g, color.b));
    float amt = (mx - average) * (-v * 3.0);
    return mix(color.rgb, vec3(mx), amt);
}

vec4 vibrance(vec4 color, float v) {
    return vec4(vibrance(color.rgb, v), color.a);
}`;
class baseShader extends ShaderMaterial {
  constructor() {
    super({
      uniformsGroups: [global$1.UBO],
      uniforms: {
        tScene: { value: null },
        uWipe1: { value: 1 },
        uWipe2: { value: 0 },
        uWipeColor: { value: new Color("#ffffff") },
        uFlash: { value: 0 },
        uOverlay: { value: 0 },
        uOverlayColor: { value: new Color("#283436") },
      },
      vertexShader: `
                varying vec2 vUv;

                void main() {
                    vUv = uv;
                    gl_Position = vec4(position, 1.0);
                }
            `,
      fragmentShader: `
                ${globalUBO_default}
                ${falloff_default}
                ${colorutils_default}

                uniform sampler2D tScene;
                uniform float uWipe1;
                uniform float uWipe2;
                uniform vec3 uWipeColor;
                uniform float uOverlay;
                uniform vec3 uOverlayColor;
                uniform float uFlash;

                varying vec2 vUv;

                void main() {
                    vec4 scene = texture2D(tScene, vUv);
                    vec3 color = scene.rgb;

                    // overlay
                    color = mix(color, uOverlayColor, clamp(uOverlay, 0.0, 1.0) * 0.9);

                    // wipes
                    if (uFlash > 0.0) {
                        color = vibrance(color, uFlash * 1.0);
                        color = brightnessContrast(color, uFlash, 1.0);
                    }

                    float inclination1 = 0.3 * uWipe1;
                    float uv1 = vUv.y - (1.0 - vUv.x) * inclination1;
                    float wipe1 = falloff(uv1, 1.0, -inclination1, 1e-6, uWipe1);

                    float inclination2 = 0.3 * (1.0 - uWipe2);
                    float uv2 = vUv.y - vUv.x * inclination2;
                    float wipe2 = falloff(uv2, -inclination2, 1.0, 1e-6, uWipe2);

                    color = mix(color, uWipeColor, wipe1);
                    color = mix(color, uWipeColor, wipe2);

                    gl_FragColor = vec4(color, 1.0);
                }
            `,
      depthTest: !1,
      depthWrite: !1,
    });
  }
}
var depth_default = `float getDepth(sampler2D depth, vec2 uv) {
    return texture(depth, uv).x;
}

float linearizeDepthLog(float depth, float near, float far) {
    float d = pow(2.0, depth * log2(far + 1.0)) - 1.0;
    float a = far / (far - near);
    float b = far * near / (near - far);
    return a + b / d;
}

float perspectiveDepthToViewZ(float depth, float near, float far) {
    return (near * far) / ((far - near) * depth - far);
}

float orthographicDepthToViewZ(float depth, float near, float far) {
    return depth * (near - far) - near;
}

float viewZToPerspectiveDepth(float viewZ, float near, float far) {
	return ((near + viewZ) * far) / ((far - near) * viewZ);
}

float viewZToOrthographicDepth(float viewZ, float near, float far) {
	return (viewZ + near) / (near - far);
}

float getViewZ(float depth, float near, float far) {
    float fragCoordZ = depth;

    #ifdef ORTHOGRAPHIC_CAMERA
        return orthographicDepthToViewZ(fragCoordZ, near, far);
    #else
        #ifdef LOGDEPTH
            fragCoordZ = linearizeDepthLog(fragCoordZ, near, far);
        #endif
        return perspectiveDepthToViewZ(fragCoordZ, near, far);
    #endif
}

float getViewZ(sampler2D depth, vec2 uv, float near, float far) {
    return getViewZ(getDepth(depth, uv), near, far);
}

float getLinearDepth(float depth, float near, float far) {
    float fragCoordZ = depth;

    #ifdef ORTHOGRAPHIC_CAMERA
        return fragCoordZ;
    #else
        #ifdef LOGDEPTH
            fragCoordZ = linearizeDepthLog(fragCoordZ, near, far);
        #endif
        float viewZ = perspectiveDepthToViewZ(fragCoordZ, near, far);
        return viewZToOrthographicDepth(viewZ, near, far);
    #endif
}

float getLinearDepth(sampler2D depth, vec2 uv, float near, float far) {
    return getLinearDepth(getDepth(depth, uv), near, far);
}

vec3 getViewPosition(float depth, vec2 uv, float near, float far, mat4 projMat) {
    float viewZ = getViewZ(depth, near, far);

    #ifdef LOGDEPTH
        float d = linearizeDepthLog(depth, near, far);
    #else
        float d = depth;
    #endif

    float clipW = projMat[2][3] * viewZ + projMat[3][3];
    vec4 clipPosition = vec4((vec3(uv, d) - 0.5) * 2.0, 1.0);
    clipPosition *= clipW; 
    return (inverse(projMat) * clipPosition).xyz;
}

vec3 getViewPosition(sampler2D depth, vec2 uv, float near, float far, mat4 projMat) {
    return getViewPosition(getDepth(depth, uv), uv, near, far, projMat);
}

vec3 getWorldPosition(float depth, vec2 uv, float near, float far, mat4 projMat, mat4 worldMat) {
    return (worldMat * vec4(getViewPosition(depth, uv, near, far, projMat), 1.0)).xyz;
}

vec3 getWorldPosition(sampler2D depth, vec2 uv, float near, float far, mat4 projMat, mat4 worldMat) {
    return (worldMat * vec4(getViewPosition(getDepth(depth, uv), uv, near, far, projMat), 1.0)).xyz;
}

vec3 getViewNormal(sampler2D depth, vec2 uv, float near, float far, mat4 projMat) {
    vec2 depthres = vec2(textureSize(depth, 0));
    ivec2 p = ivec2(uv * depthres);
    float c0 = texelFetch(depth, p, 0).x;
    float l2 = texelFetch(depth, p - ivec2(2, 0), 0).x;
    float l1 = texelFetch(depth, p - ivec2(1, 0), 0).x;
    float r1 = texelFetch(depth, p + ivec2(1, 0), 0).x;
    float r2 = texelFetch(depth, p + ivec2(2, 0), 0).x;
    float b2 = texelFetch(depth, p - ivec2(0, 2), 0).x;
    float b1 = texelFetch(depth, p - ivec2(0, 1), 0).x;
    float t1 = texelFetch(depth, p + ivec2(0, 1), 0).x;
    float t2 = texelFetch(depth, p + ivec2(0, 2), 0).x;

    float dl = abs((2.0 * l1 - l2) - c0);
    float dr = abs((2.0 * r1 - r2) - c0);
    float db = abs((2.0 * b1 - b2) - c0);
    float dt = abs((2.0 * t1 - t2) - c0);

    vec3 ce = getViewPosition(c0, uv, near, far, projMat).xyz;

    vec3 dpdx = (dl < dr) ? ce - getViewPosition(l1, (uv - vec2(1.0 / depthres.x, 0.0)), near, far, projMat).xyz
                          : -ce + getViewPosition(r1, (uv + vec2(1.0 / depthres.x, 0.0)), near, far, projMat).xyz;
    vec3 dpdy = (db < dt) ? ce - getViewPosition(b1, (uv - vec2(0.0, 1.0 / depthres.y)), near, far, projMat).xyz
                          : -ce + getViewPosition(t1, (uv + vec2(0.0, 1.0 / depthres.y)), near, far, projMat).xyz;
    return normalize(cross(dpdx, dpdy));
}

vec3 getWorldNormal(sampler2D depth, vec2 uv, float near, float far, mat4 projMat, mat4 worldMat) {
    vec2 depthres = vec2(textureSize(depth, 0));
    ivec2 p = ivec2(uv * depthres);
    float c0 = texelFetch(depth, p, 0).x;
    float l2 = texelFetch(depth, p - ivec2(2, 0), 0).x;
    float l1 = texelFetch(depth, p - ivec2(1, 0), 0).x;
    float r1 = texelFetch(depth, p + ivec2(1, 0), 0).x;
    float r2 = texelFetch(depth, p + ivec2(2, 0), 0).x;
    float b2 = texelFetch(depth, p - ivec2(0, 2), 0).x;
    float b1 = texelFetch(depth, p - ivec2(0, 1), 0).x;
    float t1 = texelFetch(depth, p + ivec2(0, 1), 0).x;
    float t2 = texelFetch(depth, p + ivec2(0, 2), 0).x;

    float dl = abs((2.0 * l1 - l2) - c0);
    float dr = abs((2.0 * r1 - r2) - c0);
    float db = abs((2.0 * b1 - b2) - c0);
    float dt = abs((2.0 * t1 - t2) - c0);

    vec3 ce = getWorldPosition(c0, uv, near, far, projMat, worldMat).xyz;

    vec3 dpdx = (dl < dr) ? ce - getWorldPosition(l1, (uv - vec2(1.0 / depthres.x, 0.0)), near, far, projMat, worldMat).xyz
                          : -ce + getWorldPosition(r1, (uv + vec2(1.0 / depthres.x, 0.0)), near, far, projMat, worldMat).xyz;
    vec3 dpdy = (db < dt) ? ce - getWorldPosition(b1, (uv - vec2(0.0, 1.0 / depthres.y)), near, far, projMat, worldMat).xyz
                          : -ce + getWorldPosition(t1, (uv + vec2(0.0, 1.0 / depthres.y)), near, far, projMat, worldMat).xyz;
    return normalize(cross(dpdx, dpdy));
}`,
  fit_default = `float efit(float x, float a1, float a2, float b1, float b2) {
    return b1 + ((x - a1) * (b2 - b1)) / (a2 - a1);
}

float fit(float x, float a1, float a2, float b1, float b2) {
    return clamp(efit(x, a1, a2, b1, b2), min(b1, b2), max(b1, b2));
}

float fit01(float x, float a1, float a2) {
    return fit(x, 0.0, 1.0, a1, a2);
}

float fit10(float x, float a1, float a2) {
    return fit(x, 1.0, 0.0, a1, a2);
}

float fit11(float x, float a1, float a2) {
    return fit(x, -1.0, 1.0, a1, a2);
}

vec3 efit(vec3 x, vec3 a1, vec3 a2, vec3 b1, vec3 b2) {
    return b1 + ((x - a1) * (b2 - b1)) / (a2 - a1);
}

vec3 fit(vec3 x, vec3 a1, vec3 a2, vec3 b1, vec3 b2) {
    return clamp(efit(x, a1, a2, b1, b2), min(b1, b2), max(b1, b2));
}

vec3 fit01(vec3 x, vec3 a1, vec3 a2) {
    return fit(x, vec3(0.0), vec3(1.0), a1, a2);
}

vec3 fit10(vec3 x, vec3 a1, vec3 a2) {
    return fit(x, vec3(1.0), vec3(0.0), a1, a2);
}

vec3 fit11(vec3 x, vec3 a1, vec3 a2) {
    return fit(x, vec3(-1.0), vec3(1.0), a1, a2);
}`,
  lut_default = `#ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp sampler3D;
#else
    precision mediump sampler3D;
#endif

vec3 LUTLinearTosRGB(in vec3 value) {
	return mix(pow(value.rgb, vec3(0.41666)) * 1.055 - vec3(0.055), value.rgb * 12.92, vec3(lessThanEqual(value.rgb, vec3(0.0031308))));
}
vec3 LUTsRGBToLinear(in vec3 value) {
    return mix(pow(value.rgb * 0.9478672986 + vec3(0.0521327014), vec3(2.4)), value.rgb * 0.0773993808, vec3(lessThanEqual(value.rgb, vec3(0.04045))));
}

vec3 apply3DLUT(vec3 color, sampler3D lutTexture, float lutIntensity) {
    float lutSize = float(textureSize(lutTexture, 0).x);
    float scale = (lutSize - 1.0) / lutSize;
    float offset = 1.0 / (2.0 * lutSize);

    vec3 col = LUTLinearTosRGB(color);
    vec3 rgb = col * scale + offset;
    vec4 lutColor = texture(lutTexture, rgb);
    return LUTsRGBToLinear(mix(col, lutColor.rgb, lutIntensity));
}

vec3 apply3DLUTTetrahedral(vec3 color, sampler3D lutTexture, float lutIntensity) {
    float lutSize = float(textureSize(lutTexture, 0).x);
    float scale = lutSize - 1.0;
    float offset = 0.0;
    float texelSize = 1.0 / lutSize;

    vec3 col = LUTLinearTosRGB(color);
    vec3 rgb = clamp(col, 0.0, 1.0) * scale + offset;
    vec3 p = floor(rgb);
    vec3 f = rgb - p;

    vec3 v1 = (p + 0.5) * texelSize;
    vec3 v4 = (p + 1.5) * texelSize;
    vec3 v2, v3;
    vec3 frac;

    if(f.r >= f.g) {
        if(f.g > f.b) {
            
            frac = f.rgb;
            v2 = vec3(v4.x, v1.y, v1.z);
            v3 = vec3(v4.x, v4.y, v1.z);
        } else if(f.r >= f.b) {
            
            frac = f.rbg;
            v2 = vec3(v4.x, v1.y, v1.z);
            v3 = vec3(v4.x, v1.y, v4.z);
        } else {
            
            frac = f.brg;
            v2 = vec3(v1.x, v1.y, v4.z);
            v3 = vec3(v4.x, v1.y, v4.z);
        }
    } else {
        if(f.b > f.g) {
            
            frac = f.bgr;
            v2 = vec3(v1.x, v1.y, v4.z);
            v3 = vec3(v1.x, v4.y, v4.z);
        } else if(f.r >= f.b) {
            
            frac = f.grb;
            v2 = vec3(v1.x, v4.y, v1.z);
            v3 = vec3(v4.x, v4.y, v1.z);
        } else {
            
            frac = f.gbr;
            v2 = vec3(v1.x, v4.y, v1.z);
            v3 = vec3(v1.x, v4.y, v4.z);
        }
    }

    vec4 n1 = texture(lutTexture, v1);
    vec4 n2 = texture(lutTexture, v2);
    vec4 n3 = texture(lutTexture, v3);
    vec4 n4 = texture(lutTexture, v4);

    vec4 weights = vec4(
        1.0 - frac.x,
        frac.x - frac.y,
        frac.y - frac.z,
        frac.z
    );

    vec4 result = weights * mat4(
        vec4(n1.r, n2.r, n3.r, n4.r),
        vec4(n1.g, n2.g, n3.g, n4.g),
        vec4(n1.b, n2.b, n3.b, n4.b),
        vec4(1.0)
    );

    return LUTsRGBToLinear(mix(col, result.rgb, lutIntensity));
}`,
  custom_default = `float outline(
    sampler2D tColor, 
    sampler2D tInfo, 
    vec2 uv, 
    float outlineWidth, 
    float scale, 
    vec3 idRange, 
    vec3 depthRange, 
    vec3 normalRange, 
    float rangeSmoothMargin, 
    float idMinScale, 
    vec2 distanceFadeRange, 
    vec2 nearFar, 

    
    inout float nearestDepth,
    inout float centDepth)
{
    vec2 offset = 1.0 / vec2(textureSize(tInfo, 0)) * outlineWidth * scale;

    
    
    float contributions[5];
    float faceIds[5];
    float depths[5];
    vec3 normals[5];

    vec2 dirs[5] = vec2[5](vec2(0, 0), vec2(-1, 0), vec2(1, 0), vec2(0, -1), vec2(0, 1)); 
    vec4 n; vec2 dir;
    #pragma unroll_loop_start
    for (int i = 0; i < 5; i++) {
        dir = dirs[i];
        n = texture(tInfo, uv + offset * dir); 
        contributions[i] = n.a; 
        depths[i] = getLinearDepth(1.0 - n.r, nearFar.x, nearFar.y);
        normals[i] = decodeNormalSpheremap(n.gb);
        faceIds[i] = texture(tColor, uv + offset * dir).a;
    }
    #pragma unroll_loop_end

    
    float centerId = faceIds[0];
    float centerDepth = depths[0];
    float centerContribution = contributions[0];
    vec3 centerNormal = normals[0];

    centDepth = centerDepth;

    vec2 idVariation = vec2((faceIds[1] - centerId) - (faceIds[2] - centerId), (faceIds[3] - centerId) - (faceIds[4] - centerId));
    vec2 depthVariation = vec2((depths[1] - centerDepth) - (depths[2] - centerDepth), (depths[3] - centerDepth) - (depths[4] - centerDepth));
    vec2 normalVariation = vec2(distance(normals[1], centerNormal) - distance(normals[2], centerNormal), distance(normals[3], centerNormal) - distance(normals[4], centerNormal));

    float idVariationTotal = sqrt((idVariation.x * idVariation.x) + (idVariation.y * idVariation.y));
    float depthVariationTotal = sqrt((depthVariation.x * depthVariation.x) + (depthVariation.y * depthVariation.y));
    float normalVariationTotal = sqrt((normalVariation.x * normalVariation.x) + (normalVariation.y * normalVariation.y));

    
    float idContribution = fit(fit(idVariationTotal, idRange.x, idRange.y, 0.0, 1.0), idRange.z, idRange.z + rangeSmoothMargin, 0.0, 1.0);
    idContribution = mix(idContribution * idMinScale, idContribution, clamp(scale, 0.0, 1.0));

    
    float normalContribution = fit(fit(normalVariationTotal, normalRange.x, normalRange.y, 0.0, 1.0), normalRange.z, normalRange.z + rangeSmoothMargin, 0.0, 1.0);

    
    float depthLimit = depthRange.z + 1.0 - centerNormal.z;
    float depthContribution = fit(fit(depthVariationTotal, depthRange.x, depthRange.y, 0.0, 1.0), depthLimit, depthLimit + rangeSmoothMargin, 0.0, 1.0);

    
    float minDepth = centerDepth;
    float minContrib = centerContribution;

    #pragma unroll_loop_start
    for (int i = 1; i < 5; i++) {
        if (depths[i] < minDepth) {
            minDepth = depths[i];
            minContrib = contributions[i];
        }
    }
    #pragma unroll_loop_end

    
    nearestDepth = minDepth;

    
    if (minDepth < centerDepth) {
        
        
        if (minContrib > centerContribution) centerContribution = max(centerContribution, ceil(minContrib));
        else centerContribution = min(centerContribution, floor(minContrib));
    }

    
    float viewZ = -orthographicDepthToViewZ(minDepth, nearFar.x, nearFar.y);
    centerContribution *= fit(viewZ, distanceFadeRange.x, distanceFadeRange.y, 1.0, 0.0);

    return clamp(idContribution + normalContribution + depthContribution, 0.0, 1.0) * centerContribution;
}`;
const customUniforms$1 = {
  planet: {
    uOutlineFade: { value: new Vector2(50, 300) },
    uOutlineThickness: { value: 1 },
    uOutlineColor: { value: new Color("#373f42") },
    uInfoRange: { value: new Vector3(1e-4, 2e-4, 0.1) },
    uInfoMinScale: { value: 0.6 },
    uDepthRange: { value: new Vector3(1e-4, 0.01001, 0.25) },
    uNormalRange: { value: new Vector3(0.4, 0.5, 0.3) },
    uOutlineScale: { value: 1 },
    uSmoothMargin: { value: 0.2 },
  },
};
let outlines$1 = class extends ShaderMaterial {
  constructor(e) {
    super({
      uniformsGroups: [global$1.UBO],
      uniforms: {
        tDiffuse: { value: null },
        tInfo: { value: null },
        uCameraNear: { value: e.camera.near, ignore: !0 },
        uCameraFar: { value: e.camera.far, ignore: !0 },
        tLUT: { value: textureLoader.load("lut.ktx2", "luttetrahedral") },
        uLUTIntensity: { value: 1 },
        uOutlineFade: { value: new Vector2() },
        uOutlineThickness: { value: 0 },
        uOutlineColor: { value: new Color("#ff0000") },
        uInfoRange: { value: new Vector3() },
        uInfoMinScale: { value: 0 },
        uDepthRange: { value: new Vector3() },
        uNormalRange: { value: new Vector3() },
        uOutlineScale: { value: 0 },
        uSmoothMargin: { value: 0 },
      },
      vertexShader: `
                ${globalUBO_default}

                varying vec2 vUv;

                void main() {
                    vUv = uv;
                    gl_Position = vec4(position, 1.0);
                }
            `,
      fragmentShader: `
                ${globalUBO_default}

                uniform sampler2D tDiffuse;
                uniform sampler2D tInfo;

                uniform float uCameraNear;
                uniform float uCameraFar;

                uniform vec2 uOutlineDepth;

                uniform vec2 uOutlineFade;
                uniform float uOutlineThickness;
                uniform vec3 uOutlineColor;
                uniform float uOutlineScale;

                uniform vec3 uInfoRange;
                uniform vec3 uDepthRange;
                uniform vec3 uNormalRange;
                uniform float uSmoothMargin;
                uniform float uInfoMinScale;

                ${lut_default}
                uniform sampler3D tLUT;
                uniform float uLUTIntensity;

                varying vec2 vUv;

                ${fit_default}
                ${depth_default}
                ${encoding_default}
                ${custom_default}

                void main() {
                    vec2 uv = vUv;
                    float aspect = resolution.x / resolution.y;

                    // get scene color
                    vec4 scene = texture2D(tDiffuse, vUv);
                    vec3 sceneColor = scene.rgb;

                    // compensate outline scale with resolution
                    float resScale = min(1.0, resolution.y / 1300.0) * uOutlineScale;

                    // get outline value
                    float centerDepth = 0.0;
                    float nearestDepth = 0.0;
                    float outlineValue = outline(tDiffuse, tInfo, vUv, uOutlineThickness, resScale, uInfoRange, uDepthRange, uNormalRange, uSmoothMargin, uInfoMinScale, uOutlineFade, vec2(uCameraNear, uCameraFar), nearestDepth, centerDepth);

                    // add the outline to the scene
                    sceneColor = mix(sceneColor, uOutlineColor, outlineValue);

                    // add color correction
                    sceneColor = apply3DLUTTetrahedral(sceneColor, tLUT, uLUTIntensity);

                    // outline debug
                    // gl_FragColor = vec4(vec3(outlineValue), 1.0); // debug

                    gl_FragColor = vec4(sceneColor, 1.0);
                }
            `,
    });
  }
};
function adjustOutlinesUniforms$1(r, e) {
  const i = e.passes[0].finalPasses[0];
  ((i.uniforms.uCameraNear.value = r.camera.near),
    (i.uniforms.uCameraFar.value = r.camera.far));
  const s = customUniforms$1[r.name] || customUniforms$1.planet;
  Object.keys(s).forEach((a) => {
    typeof i.uniforms[a].value == "number"
      ? (i.uniforms[a].value = s[a].value)
      : i.uniforms[a].value.copy(s[a].value);
  });
}
function addPostProcessing$1(r, e) {
  const i = new MultipleRenderPass({
    scene: r,
    rtCount: 2,
    rtOptions: { depthBuffer: !0 },
    clearColor: new Color("#000000"),
    clearAlpha: global$1.renderer.clearAlpha,
    onAfterMultiRender: () => {},
    finalMaterials: [new outlines$1(r)],
  });
  (e.passes.splice(0, 1),
    e.addPass(i),
    e === global$1.composer && (global$1.renderPass = i));
  const s = i.renderTarget.textures;
  ((s[0].name = "color"),
    (s[1].name = "info"),
    (i.finalPasses[0].uniforms.tInfo.value = s[1]),
    adjustOutlinesUniforms$1(r, e),
    e === global$1.composer &&
      ((i.finalPasses[0]._fsQuad._mesh.name = "Big Triangle"),
      gui$1.add(i.finalPasses[0]._fsQuad._mesh, "post-outline")));
}
var rotate_default = `mat2 rotation2D(float angle) {
    float s = sin(angle);
	float c = cos(angle);
	return mat2(c, s, -s, c);
}

vec2 rotate2D(vec2 v, float angle) {
	return rotation2D(angle) * v;
}

mat3 rotateX(float angle) {
    float s = sin(angle);
	float c = cos(angle);

	return mat3(
		1.0, 0.0, 0.0,
		0.0, c, s,
		0.0, -s, c
	);
}

mat3 rotateY(float angle) {
    float c = cos(angle);
    float s = sin(angle);

    return mat3(
		c, 0.0, -s,
		0.0, 1.0, 0.0,
		s, 0.0, c
	);
}

mat3 rotateZ(float angle) {
    float c = cos(angle);
    float s = sin(angle);

    return mat3(
		c, s, 0.0,
		-s, c, 0.0,
		0.0, 0.0, 1.0
	);
}

mat4 rotation3D(vec3 axis, float angle) {
    axis = normalize(axis);
    float s = sin(angle);
    float c = cos(angle);
    float oc = 1.0 - c;

    return mat4(oc * axis.x * axis.x + c, oc * axis.x * axis.y - axis.z * s,  oc * axis.z * axis.x + axis.y * s,  0.0,
                oc * axis.x * axis.y + axis.z * s,  oc * axis.y * axis.y + c, oc * axis.y * axis.z - axis.x * s,  0.0,
                oc * axis.z * axis.x - axis.y * s,  oc * axis.y * axis.z + axis.x * s,  oc * axis.z * axis.z + c,  0.0,
                0.0, 0.0, 0.0, 1.0);
}

vec3 rotate3D(vec3 v, vec3 axis, float angle) {
	mat4 m = rotation3D(axis, angle);
	return (m * vec4(v, 1.0)).xyz;
}

vec3 applyQuat(vec3 vec, vec4 quat) {
    vec3 t = 2.0 * cross(quat.xyz, vec);
    return vec + quat.w * t + cross(quat.xyz, t);
}

vec4 quatNormalize(vec4 q) {
    float len = length(q);
    if (len == 0.0) return vec4(vec3(0.0), 1.0);
    return q / len;
}

vec4 quatFromAxisAngle(vec3 axis, float angle) {
	float sn = sin(angle * 0.5);
	float cs = cos(angle * 0.5);
	return vec4(axis * sn, cs);
}

vec4 quatFromUnitVectors(vec3 v1, vec3 v2) {
    float r = dot(v1, v2) + 1.0;
    if (r < 1e-6) return quatNormalize(abs(v1.x) > abs(v1.z) ? vec4(-v1.y, v1.x, 0.0, 0.0) : vec4(0.0, -v1.z, v1.y, 0.0));
    
    vec4 q = vec4(cross(v1, v2), r);
    return q / length(q);
}`,
  sinenoise_default = `#define sinlayer(frX, frY, frZ) val += sin(dot(p, vec3(frX, frY, frZ)));

float sinenoise1(vec3 p) {
    float val = 0.0;
    sinlayer(1.5, 3.4598, 1.234);
    sinlayer(3.12, -3.234, 4.221);
    sinlayer(0.355, 2.3, -1.375);
    sinlayer(-0.156, -3.34, -0.4566);
    sinlayer(-4.1235, -0.485, -1.45);
    sinlayer(2.54, -0.879, -2.123);
    return val / 6.0;
}`;
const lightsFragmentBegin = `
/**
 * This is a template that can be used to light a material, it uses pluggable
 * RenderEquations (RE)for specific lighting scenarios.
 *
 * Instructions for use:
 * - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
 * - Create a material parameter that is to be passed as the third parameter to your lighting functions.
 *
 * TODO:
 * - Add area light support.
 * - Add sphere light support.
 * - Add diffuse light probe (irradiance cubemap) support.
 */

vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

vec3 geometryClearcoatNormal = vec3( 0.0 );

#ifdef USE_CLEARCOAT

	geometryClearcoatNormal = clearcoatNormal;

#endif

#ifdef USE_IRIDESCENCE

	float dotNVi = saturate( dot( normal, geometryViewDir ) );

	if ( material.iridescenceThickness == 0.0 ) {

		material.iridescence = 0.0;

	} else {

		material.iridescence = saturate( material.iridescence );

	}

	if ( material.iridescence > 0.0 ) {

		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );

		// Iridescence F0 approximation
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );

	}

#endif

IncidentLight directLight;

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		getPointLightInfo( pointLight, geometryPosition, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;

	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotLightInfo( spotLight, geometryPosition, directLight );

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif

		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif

		#undef SPOT_LIGHT_MAP_INDEX

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if defined( RE_IndirectDiffuse )

	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	#if defined( USE_LIGHT_PROBES )

		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );

	#endif

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );

		}
		#pragma unroll_loop_end

	#endif

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`;
var linearstep_default = `float linearstep(float begin, float end, float t) {
    return clamp((t - begin) / (end - begin), 0.0, 1.0);
}`,
  triplanar_default = `vec4 triplanar(sampler2D tex, vec3 wNorm, vec3 wPos, float scale) {
    
    vec3 bf = normalize(abs(wNorm));
    bf /= dot(bf, vec3(1.0));

    
    vec2 tx = wPos.yz * scale;
    vec2 ty = wPos.zx * scale;
    vec2 tz = wPos.xy * scale;

    
    vec4 cx = texture(tex, tx) * bf.x;
    vec4 cy = texture(tex, ty) * bf.y;
    vec4 cz = texture(tex, tz) * bf.z;
    return cx + cy + cz;
}`,
  fog_default = `uniform vec3 uFogColorNear;
uniform vec3 uFogColorFar;
uniform float uFogDistance;
uniform float uFogDensity;

void addFog(inout vec3 outcolor, float lenCam) {
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * lenCam * lenCam);
    float range1 = smoothstep(0.0, uFogDistance, fogFactor);
    float range2 = 1.0 - range1;
    vec3 fogColor = uFogColorNear * range2 + uFogColorFar * range1;
    outcolor = mix(outcolor, fogColor, fogFactor);
}`,
  aastep_default = `float aastep(float threshold, float value) {
    float afwidth = length(vec2(dFdx(value), dFdy(value))) * 0.70710678118654757;
    return smoothstep(threshold - afwidth, threshold + afwidth, value);
}`;
const fogUniforms = {
    uFogColorNear: { value: new Color("#93a2bf") },
    uFogColorFar: { value: new Color("#9ea7b8") },
    uFogDistance: { value: 0.8 },
    uFogDensity: { value: 0.011 },
  },
  uniforms = UniformsUtils.merge([
    UniformsLib.common,
    UniformsLib.lights,
    {
      emissive: { value: new Color(0) },
      specular: { value: new Color(1118481) },
      shininess: { value: 1 },
      uShowChars: { value: 1 },
      tColors: { value: null },
      tNoise: { value: null },
      tNoiseTerrain: { value: null },
      ...fogUniforms,
      uFadeDistance: { value: 100 },
    },
  ]);
function getTweakedLightsFragment() {
  let r = lightsFragmentBegin;
  return (
    (r = r.replace(
      "DirectionalLight directionalLight;",
      `
        DirectionalLight directionalLight;
        float _dirShadow = 1.0;
    `,
    )),
    (r = r.replace(
      "directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;",
      `

        float shadow = ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
        _dirShadow *= shadow; // accumulate shadow
        directLight.color *= shadow; // same as three.js

    `,
    )),
    r
  );
}
function getTerrainNoise() {
  return `
        ${triplanar_default}

        vec3 applyTerrainColor(vec3 norm, vec3 pos, vec3 color) {
            vec4 triplanarGrass = triplanar(tNoiseTerrain, norm, pos.xyz, 0.035);
            color = rgb2hsv(color);
            color.b -= step(0.7, triplanarGrass.r) * 0.03;

            float grassLight = step(triplanarGrass.g, 0.8);
            color.b += grassLight * 0.05;

            color = hsv2rgb(color);
            return color;
        }
    `;
}
const vertex = `
    ${globalUBO_default}
    ${fit_default}

    #ifdef IS_TERRAIN
        attribute int surfaceId;
        attribute int elementId;
        flat varying int vElementId;
        varying vec3 vLocalNormal;
    #else
        attribute float surfaceId;
    #endif

    #if defined (IS_CHARACTER) || defined(IS_NPC)
        varying vec3 lPos;
    #endif

    #ifdef IS_CHARACTER
        flat varying int vIsLocal;
        flat varying float vBatchID;
    #endif

    varying vec3 vViewPosition;

    varying vec2 vUv;
    varying vec3 wPos;
    varying vec3 wNormal;
    varying vec3 vReflect;
    varying vec2 vHighPrecisionZW;
    flat varying float vSurfaceId;

    #include <common>
    #include <batching_pars_vertex>
    #include <normal_pars_vertex>

    // custom skinning_pars_vertex
    #ifdef USE_SKINNING
        uniform sampler2D boneTexture;

        #ifdef IS_CHARACTER
            mat4 bindMatrix = mat4(1.0);
            mat4 bindMatrixInverse = mat4(1.0);
            mat4 getBoneMatrix(const in float i, const in float id) {
                int x = int(i) * 4;
                int y = int(id);
                vec4 v1 = texelFetch(boneTexture, ivec2(x, y), 0);
                vec4 v2 = texelFetch(boneTexture, ivec2(x + 1, y), 0);
                vec4 v3 = texelFetch(boneTexture, ivec2(x + 2, y), 0);
                vec4 v4 = texelFetch(boneTexture, ivec2(x + 3, y), 0);
                return mat4(v1, v2, v3, v4);
            }
        #else
            uniform mat4 bindMatrix;
            uniform mat4 bindMatrixInverse;
            mat4 getBoneMatrix(const in float i) {
                int size = textureSize(boneTexture, 0).x;
                int j = int(i) * 4;
                int x = j % size;
                int y = j / size;
                vec4 v1 = texelFetch(boneTexture, ivec2(x, y), 0);
                vec4 v2 = texelFetch(boneTexture, ivec2(x + 1, y), 0);
                vec4 v3 = texelFetch(boneTexture, ivec2(x + 2, y), 0);
                vec4 v4 = texelFetch(boneTexture, ivec2(x + 3, y), 0);
                return mat4(v1, v2, v3, v4);
            }
        #endif
    #endif

    #include <shadowmap_pars_vertex>

    void main() {
        #ifdef IS_TERRAIN
            vElementId = elementId;
            vLocalNormal = normal;
            vSurfaceId = fract(float(surfaceId) / 10e5);
        #else
            vSurfaceId = surfaceId;
        #endif

        #include <uv_vertex>

        #if defined(USE_BATCHING) && !defined(IS_TERRAIN) // terrain is static, not moved by batched texture
            float batchID = getIndirectIndex(gl_DrawID);
            mat4 batchingMatrix = getBatchingMatrix(batchID);

            #ifdef IS_CHARACTER
                vBatchID = batchID;
                vSurfaceId += 0.02535 * batchID;
                vIsLocal = batchID == 0.0 ? 1 : 0;
            #endif
        #endif

        #if defined (IS_CHARACTER) || defined(IS_NPC)
            lPos = position;
        #endif

        #include <beginnormal_vertex>

        #ifdef USE_SKINNING
            #ifdef IS_CHARACTER
                mat4 boneMatX = getBoneMatrix(skinIndex.x, batchID);
                mat4 boneMatY = getBoneMatrix(skinIndex.y, batchID);
                mat4 boneMatZ = getBoneMatrix(skinIndex.z, batchID);
                mat4 boneMatW = getBoneMatrix(skinIndex.w, batchID);
            #else
                mat4 boneMatX = getBoneMatrix(skinIndex.x);
                mat4 boneMatY = getBoneMatrix(skinIndex.y);
                mat4 boneMatZ = getBoneMatrix(skinIndex.z);
                mat4 boneMatW = getBoneMatrix(skinIndex.w);
            #endif
        #endif

        #include <skinnormal_vertex>

        // custom defaultnormal_vertex
        vec3 transformedNormal = objectNormal;
        #if defined(USE_BATCHING) && !defined(IS_TERRAIN) // terrain is static, not moved by batched texture
            mat3 bm = mat3( batchingMatrix );
            transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
            transformedNormal = bm * transformedNormal;
        #endif
        #ifdef USE_INSTANCING
            mat3 im = mat3( instanceMatrix );
            transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
            transformedNormal = im * transformedNormal;
        #endif
        transformedNormal = normalMatrix * transformedNormal;
        #ifdef FLIP_SIDED
            transformedNormal = - transformedNormal;
        #endif

        #include <normal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>

        // custom project_vertex
        vec4 mvPosition = vec4(transformed, 1.0);

        #if defined(USE_BATCHING) && !defined(IS_TERRAIN)
            mvPosition = batchingMatrix * mvPosition;
        #endif
        #ifdef USE_INSTANCING
            mvPosition = instanceMatrix * mvPosition;
        #endif

        vec4 worldPosition = modelMatrix * mvPosition;

        // shake, anything custom...

        wPos = worldPosition.xyz;
        vec4 viewPosition = viewMatrix * worldPosition;
        gl_Position = projectionMatrix * viewPosition;

        vViewPosition = -viewPosition.xyz;

        #include <shadowmap_vertex>

        wNormal = inverseTransformDirection(transformedNormal, viewMatrix);
        vReflect = reflect(wNormal, normalize(worldPosition.xyz - cameraPosition.xyz));
        vHighPrecisionZW = gl_Position.zw;
    }
`,
  fragment = `
    layout(location = 1) out highp vec4 gInfo;

    ${globalUBO_default}
    ${fit_default}
    ${encoding_default}
    ${linearstep_default}
    ${sinenoise_default}
    ${colorutils_default}
    ${aastep_default}

    uniform sampler2D tColors;
    uniform sampler2D tNoise;
    uniform sampler2D tNoiseTerrain;

    #ifdef IS_TERRAIN
        flat varying int vElementId;
        varying vec3 vLocalNormal;
    #endif

    #if defined(IS_TERRAIN)
        ${getTerrainNoise()}
    #endif

    varying vec3 wPos;
    varying vec3 wNormal;
    varying vec3 vReflect;
    varying vec2 vHighPrecisionZW;
    flat varying float vSurfaceId;

    // fog
    ${fog_default}

    uniform float uFadeDistance;

    #if defined (IS_CHARACTER) || defined(IS_NPC)
        varying vec3 lPos;

        // face animation (blinking, talking)
        uniform sampler2D tEye;
        uniform vec3 uSkinColor;

        float hash11(float p) {
            p = fract(p * .1031);
            p *= p + 33.33;
            p *= p + p;
            return fract(p);
        }
    #endif

    #ifdef IS_CHARACTER
        uniform float uShowChars;
        uniform float uWetHeight;
        flat varying int vIsLocal;
        flat varying float vBatchID;
    #endif

    #ifdef IS_NPC
        uniform sampler2D tMouth;
        uniform vec3 uMouthColor;
        uniform float uIsTalking;
        uniform float uNPCSeed;
    #endif

    float lineFade(vec3 p, float size, float amount) {
        float h = size * 0.5;
        return 1.0 - step(amount * 1.01, (abs(mod(p.y, size) - h) / h));
    }

    float sphereFade(vec3 p, float size, float amount) {
        float h = size * 0.5;
        return clamp(1.0 - step(amount * 1.85, length(mod(p, size) - h) / h), 0.0, 1.0);
    }

    uniform vec3 diffuse;
    uniform vec3 emissive;
    uniform vec3 specular;
    uniform float shininess;
    uniform float opacity;

    #include <common>
    #include <packing>

    // custom uv_pars_fragment
    varying vec2 vUv;

    #include <bsdfs>
    #include <lights_pars_begin>
    #include <normal_pars_fragment>
    #include <lights_phong_pars_fragment>
    #include <shadowmap_pars_fragment>

    void main() {
        #ifdef IS_TERRAIN

            // triplanar texture used for adding detail
            vec4 triplanarNoise = triplanar(tNoise, wNormal, wPos.xyz * 0.4, 1.0);
            float height = length(wPos);
            float grassMask = 0.0;
            float wetMask = 0.0;

            if (vElementId == 1) { // mountain
                grassMask = step(0.15, max(0.0, -triplanarNoise.r * 1.5 + dot(wNormal, normalize(wPos))) - triplanarNoise.g * 0.35 + 0.1 - triplanarNoise.b * 0.05);
                wetMask = 1.0 - step(0.334, height * 0.015 + triplanarNoise.g * 0.006);
            }

        #endif

        // disappear part for nearby and far away elements
        float showAmount = 1.0;
        float dist = length(wPos - cameraPosition);

        #ifndef IS_CHARACTER
            showAmount = lineFade(wPos, 0.015, linearstep(0.1, 0.5, dist));
        #else
            if (uShowChars < 1.0) showAmount *= sphereFade(wPos, 0.15, uShowChars); // local char disappear var
        #endif

        #ifdef FADE_AWAY
            showAmount *= sphereFade(wPos, 0.3, smoothstep(uFadeDistance, uFadeDistance - 3.0, dist));
        #endif

        if (showAmount < 0.001) discard;

        vec4 diffuseColor = vec4(diffuse, opacity);
        ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
        vec3 totalEmissiveRadiance = emissive;
        float specularStrength = 1.0;

        #include <normal_fragment_begin>
        vec3 wNorm = normalize(wNormal);

        // accumulation
        #include <lights_phong_fragment>
        ${getTweakedLightsFragment()} // include lights_fragment_begin
        #include <lights_fragment_end>

        vec3 diffuseSpecular = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular;
        vec3 outgoingLight = diffuseSpecular + totalEmissiveRadiance;

        float shadowContribution = 1.0;
        float outlineContribution = 1.0;

        #if NUM_DIR_LIGHTS > 0
            float specularAmount = 0.075;

            #if defined(IS_CHARACTER) || defined(IS_NPC)
                specularAmount = 0.0;
            #endif

            #if defined(IS_DISABLED)
                outlineContribution = 0.0;
            #endif

            vec3 baseColor = diffuseColor.rgb;

            #ifdef IS_TERRAIN
                if (vElementId == 1) {
                    vec2 colorUV = vUv;

                    // apply grass color
                    if (grassMask > 0.5) colorUV = vec2(0.15, 0.95);

                    // apply wet color
                    if (wetMask > 0.5) colorUV = vec2(0.21, 0.54);

                    // get color and add noise
                    baseColor = applyTerrainColor(wNorm, wPos, texture2D(tColors, colorUV).rgb);
                } else {
                    baseColor = texture2D(tColors, vUv).rgb;

                    // TODO: add noise to manmade elements?
                }


            #elif defined(IS_CHARACTER) || defined(IS_NPC)

                baseColor = texture2D(tColors, vUv).rgb;

                // eyes
                if (vUv.y > 1.0) {
                    // a blink consists of three sprites: closed eye, almost-open eye, and open eye
                    vec2 eyeUv = vUv;

                    #ifdef IS_CHARACTER
                        float blinkTimeOffset = vBatchID;
                    #else
                        float blinkTimeOffset = uNPCSeed;
                    #endif

                    // create a "random" occuring blink by overlapping multiple 0...1 values with different intervals
                    float eyeTime = time * 3.0 + blinkTimeOffset * 23.73464;
                    float interval1 = 22.0;
                    float interval2 = 34.0;
                    float interval3 = 57.0;
                    float line1 = fract(eyeTime * (1.0 / interval1)) * interval1 - interval1 + 1.0;
                    float line2 = fract(eyeTime * (1.0 / interval2)) * interval2 - interval2 + 1.0;
                    float line3 = fract(eyeTime * (1.0 / interval3)) * interval3 - interval3 + 1.0;
                    float eyeProgress = max(0.0, max(max(line1, line2), line3));

                    // start with the first sprite
                    float spriteWidth = 0.25;
                    eyeUv.x *= spriteWidth;

                    // play through other sprites each time a blink occurs
                    float offset = floor(eyeProgress * 3.0);
                    eyeUv.x += offset * spriteWidth;

                    float mask = texture2D(tEye, eyeUv).r;
                    mask = aastep(0.5, mask);

                    baseColor = vec3(0.0);
                    baseColor += uSkinColor * (1.0 - mask);
                }

                #ifdef IS_NPC
                    // mouth
                    if (vUv.y < 0.0) {
                        // the mouth consists of three color channels
                        // r: mouth
                        // g: teeth
                        // b: tongue

                        // start with the first sprite
                        float spriteWidth = 0.25;
                        vec2 mouthUv = vUv;
                        mouthUv.x *= spriteWidth;

                        // default to first sprite (closed mouth)
                        float offset = 0.0;

                        // randomly choose a mouth sprite while speaking
                        if (uIsTalking > 0.5) {
                            offset = floor(hash11(floor(time * 8.0)) * 3.0);
                        }

                        mouthUv.x += offset * spriteWidth;
                        vec3 mask = texture2D(tMouth, mouthUv).rgb;
                        mask.r = aastep(0.5, mask.r);
                        mask.g = aastep(0.5, mask.g);
                        mask.b = aastep(0.5, mask.b);
                        float mouthMask = min(1.0, mask.r + mask.g + mask.b);
                        float skinMask = 1.0 - mouthMask;

                        // composite colors
                        vec3 teethColor = vec3(1.0);
                        vec3 skinColor = uSkinColor;
                        vec3 mouthColor = uMouthColor;

                        baseColor = vec3(0.0);
                        baseColor += teethColor * mask.g;
                        baseColor += mouthColor * mask.r;
                        baseColor += mix(mouthColor, skinColor, 0.1) * mask.b;
                        baseColor += skinColor * skinMask;

                        // add outline
                        // outlineContribution += mouthMask;
                    }
                #endif

            #elif defined(IS_GIVE)
                baseColor = texture2D(tColors, vUv).rgb;
            #endif

            vec3 colorhsv = rgb2hsv(baseColor);
            vec3 colorShadow = colorhsv;
            colorShadow.r -= 0.02;
            colorShadow.b *= 0.5;
            colorShadow = hsv2rgb(colorShadow);

            const float shadowLimit = 0.15;
            float totalShadow = reflectedLight.directDiffuse.r * _dirShadow * shadowContribution;

            // shadow "CUT". soft for everything so changes in shadows are smooth, and hard for characters
            #ifdef HARD_CUT_SHADOW
                float shadowCut = smoothstep(0.1, 0.15, totalShadow);
            #else
                float shadowCut = smoothstep(0.2, 0.4, totalShadow);
            #endif

            // set color
            outgoingLight = mix(colorShadow, baseColor, shadowCut);

            // add highlights on things that are not facing directly up
            outgoingLight += smoothstep(0.01, 0.011, reflectedLight.directSpecular) * specularAmount * fit(dot(wNorm, vec3(0.0, 1.0, 0.0)), 0.95, 0.9, 0.0, 1.0);

            // add indirect light
            outgoingLight += reflectedLight.indirectDiffuse;
        #endif

        float surfaceId = vSurfaceId;

        #ifdef IS_TERRAIN
            if (vElementId == 1) {
                // apply rock striations
                float n1 = sin(height * 0.1 + (vLocalNormal.x + vLocalNormal.y + vLocalNormal.z) * 0.5 + (wPos.x + wPos.y + wPos.z) * 2.0);
                float striations = texture2D(tNoise, vec2(n1 * 0.01, height * 0.07 - n1 * 0.02)).g;
                striations = step(0.47, striations + triplanarNoise.r * 0.2 + triplanarNoise.g * 0.05);
                outlineContribution *= step(0.3, triplanarNoise.r);

                surfaceId += striations * (1.0 - grassMask);
                surfaceId += grassMask * 0.1;
                surfaceId += wetMask * 0.12;
            }

            // break up outlines
            outlineContribution *= step(0.13, triplanarNoise.g * triplanarNoise.b);
        #endif

        #if defined (IS_CHARACTER) || defined(IS_NPC)
            float outlineNoise = sinenoise1(lPos * 12.0 + vec3(3.324, 34.2, 56.343) * surfaceId) * 0.5 + 0.5;
            outlineContribution = step(0.3, outlineNoise);

            #ifdef IS_CHARACTER
                // add wetness
                if (vIsLocal == 1) {
                    vec3 colorwet = rgb2hsv(outgoingLight);
                    colorwet.b = max(colorwet.b - 0.1, colorwet.b * 0.75);
                    colorwet = hsv2rgb(colorwet);
                    outgoingLight = mix(outgoingLight, colorwet, step(lPos.y, uWetHeight + (sin(lPos.x * 30.0) - 1.0) * 0.012));
                }
            #endif
        #endif

        #ifndef NO_FOG
            addFog(outgoingLight, vViewPosition.z);
        #endif

        gl_FragColor = vec4(outgoingLight, surfaceId);
        gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), encodeNormalSpheremap(geometryNormal), outlineContribution);
    }
`;
class birds {
  constructor(e, i) {
    ((this.scene = e),
      (this.ready = miscutils.deferred()),
      (this.options = {
        count: 23,
        groups: 6,
        curve: "birds/curve-1.drc",
        bird: "birds/1.drc",
        noise: 0.4,
        speed: 1.5,
        multiplier: 1,
        direction: 1,
        ...i,
      }),
      this.init());
  }
  async init() {
    const e = textureLoader.loadCurves(this.options.curve, !0, 1),
      [i] = await Promise.all([geometryLoader.load(this.options.bird)]),
      s = this.options.count,
      a = math.getTextureSizeParticles(s),
      o = new Float32Array(a * a * 4);
    for (let d = 3; d <= o.length; d += 4) o[d] = Math.random();
    const l = new DataTexture(o, a, a, RGBAFormat, FloatType);
    l.needsUpdate = !0;
    const c = new Float32Array(a * a * 4);
    for (let d = 3; d <= c.length; d += 4) c[d] = Math.random();
    const h = new DataTexture(c, a, a, RGBAFormat, FloatType);
    ((h.needsUpdate = !0),
      (this.mesh = new particlesGPU$1(
        {
          count: s,
          geometry: i,
          material: new ShaderMaterial({
            userData: { hotReload: "birds" },
            uniformsGroups: [global$1.UBO],
            uniforms: {
              tTexture1: { value: null },
              tTexture1Prev: { value: null },
              tAtlas: { value: textureLoader.load("atlas.png") },
              uLightPos: { value: new Vector3() },
              uMultiplier: { value: this.options.multiplier },
              uShow: { value: 1 },
              ...fogUniforms,
            },
            vertexShader: `
                    attribute float surfaceId;

                    ${globalUBO_default}
                    ${rotate_default}

                    uniform sampler2D tPosition;
                    uniform sampler2D tNormal;

                    uniform sampler2D tTexture1;
                    uniform sampler2D tTexture1Prev;

                    uniform vec3 uLightPos;
                    uniform float uMultiplier;
                    uniform float uShow;

                    varying vec2 vUv;
                    varying vec4 vPos;
                    varying vec3 vLDir;
                    varying vec3 vNormal;
                    varying vec2 vHighPrecisionZW;
                    flat varying float vSurfaceId;

                    mat2 rotate(float a) {
                        float s = sin(a);
                        float c = cos(a);
                        return mat2(c, s, -s, c);
                    }
                    vec3 hash31(float p) {
                        vec3 p3 = fract(vec3(p) * vec3(.1031, .1030, .0973));
                        p3 += dot(p3, p3.yzx+33.33);
                        return fract((p3.xxy+p3.yzz)*p3.zyx);
                        }

                    void main() {
                        vUv = uv;
                        vSurfaceId = fract(surfaceId + float(gl_InstanceID) * 5.435435);

                        int texWidth = textureSize(tTexture1, 0).x;
                        ivec2 texuv = ivec2(gl_InstanceID % texWidth, gl_InstanceID / texWidth);

                        vec4 currentOffset = texelFetch(tTexture1, texuv, 0);
                        vec4 prevOffset = texelFetch(tTexture1Prev, texuv, 0);

                        vec3 rand = hash31(float(gl_InstanceID));

                        vec3 pos = position * uShow;
                        float multiplier = uMultiplier;
                        float wingLength = abs(position.z);
                        float flapAnimation = sin(position.x * 5.0 + wingLength * 5.0 * multiplier - time * mix(10.0 * multiplier, 17.0, rand.x) * multiplier);
                        pos.y += flapAnimation * wingLength * 0.7;
                        pos *= mix(0.7, 1.2, rand.y);
                        pos.y -= 0.5;
                        pos.zy = rotate(0.6 * sin(time * multiplier + rand.z * 100.0 - pos.x)) * pos.zy;

                        vec3 forward = normalize(currentOffset.xyz - prevOffset.xyz);
                        vec3 up = normalize(currentOffset.xyz);
                        vec3 right = cross(forward, up);
                        mat3 TBN = mat3(forward, up, right);

                        pos = TBN * pos;
                        vec3 n = TBN * normal;

                        vNormal = normalize(normalMatrix * n);
                        vec3 wPos = pos + currentOffset.xyz;
                        vPos = viewMatrix * vec4(wPos, 1.0);

                        vLDir = (viewMatrix * vec4(normalize(uLightPos - wPos), 0.0)).xyz;

                        gl_Position = projectionMatrix * vPos;
                        vHighPrecisionZW = gl_Position.zw;
                    }
                `,
            fragmentShader: `
                    layout(location = 1) out highp vec4 gInfo;

                    uniform sampler2D tAtlas;


                    varying vec2 vUv;
                    varying vec3 vNormal;
                    varying vec4 vPos;
                    varying vec3 vLDir;
                    varying vec2 vHighPrecisionZW;
                    flat varying float vSurfaceId;

                    ${colorutils_default}
                    ${fit_default}
                    ${encoding_default}
                    ${fog_default}

                    void main() {
                        vec3 baseColor = texture(tAtlas, vUv).rgb;
                        vec3 colorShadow = rgb2hsv(baseColor);
                        colorShadow.b *= 0.5;
                        colorShadow = hsv2rgb(colorShadow);

                        vec3 nvNormal = normalize(vNormal);
                        float sh = max(0.0, dot(nvNormal, normalize(vLDir)));
                        sh = 1.0 - step(0.4, sh);

                        vec3 col = mix(baseColor, colorShadow, sh);

                        addFog(col, vPos.z);

                        gl_FragColor = vec4(col, vSurfaceId);
                        gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), encodeNormalSpheremap(nvNormal), 1.0);
                    }
                `,
          }),
        },
        {
          textures: 2,
          initialTextures: [l, h],
          material: new ShaderMaterial({
            uniformsGroups: [global$1.UBO],
            uniforms: {
              uSeed: { value: Math.random() },
              uGroups: { value: this.options.groups },
              uNoise: { value: this.options.noise },
              tTexture1: { value: null },
              tTexture2: { value: null },
              tCurve: { value: e },
              uSnap: { value: 0 },
              uSpeed: { value: this.options.speed },
              uDirection: { value: this.options.direction },
            },
            vertexShader: `
                    varying vec2 vUv;

                    void main() {
                        vUv = uv;
                        gl_Position = vec4(position, 1.0);
                    }
                `,
            fragmentShader: `
                    #define outPos pc_fragColor
                    uniform sampler2D tTexture1;

                    layout(location = 1) out highp vec4 outVel;
                    uniform sampler2D tTexture2;

                    uniform float uNoise;
                    uniform float uGroups;
                    uniform float uSnap;
                    uniform float uSpeed;
                    uniform float uSeed;
                    uniform float uDirection;
                    uniform sampler2D tCurve;

                    varying vec2 vUv;

                    ${globalUBO_default}
                    ${lerpfriction_default}
                    ${sinenoise_default}
                    ${fit_default}

                    float hash11(float p) {
                        p = fract(p * .1031);
                        p *= p + 33.33;
                        p *= p + p;
                        return fract(p);
                    }

                    void main() {
                        ivec2 uv = ivec2(gl_FragCoord.xy);
                        vec4 prevPos = texelFetch(tTexture1, uv, 0);
                        vec4 prevVel = texelFetch(tTexture2, uv, 0);

                        float hashFlock = hash11(prevPos.w * 8.54534);
                        float hashVel = hash11(vUv.x);

                        // randomize the flock
                        float offset = floor(hashFlock / (1.0 / uGroups));
                        float direction = uDirection; // mix(-1.0, 1.0, step(0.5, hashFlock));
                        float speed = 2.0 * direction * uSpeed * mix(0.75, 1.0, step(0.3, hashVel));
                        float curveWidth = float(textureSize(tCurve, 0).x);
                        float progress = time * speed + (curveWidth / uGroups) * offset + uSeed * 12.4234;

                        vec3 c1 = texelFetch(tCurve, ivec2(mod(progress, curveWidth), 0), 0).rgb;
                        vec3 c2 = texelFetch(tCurve, ivec2(mod(progress + 1.0, curveWidth), 0), 0).rgb;
                        vec3 target = mix(c1, c2, fract(abs(progress)));

                        if (uSnap > 0.9) {
                            prevPos.xyz = target;
                            prevVel.xyz = vec3(0.0);
                        } else {
                            // add some noise
                            float nAmount = 0.005 * uNoise * dtRatio;
                            prevVel.x += sinenoise1(prevPos.xyz + prevVel.w * 53.5645 + time * 0.05) * nAmount;
                            prevVel.y += sinenoise1(prevPos.xyz + prevVel.w * 653.8667 + time * 0.1) * nAmount;
                            prevVel.z += sinenoise1(prevPos.xyz + prevVel.w * 21.65465 + time * 0.025) * nAmount;

                            // towards target
                            vec3 delta = (target - prevPos.xyz) * 0.0003;
                            prevVel.xyz += delta * dtRatio;

                            // friction
                            prevVel.xyz *= frictionFPS(0.99, dtRatio);

                            // add to position
                            prevPos.xyz += prevVel.xyz * dtRatio;
                        }

                        outVel = prevVel;
                        outPos = prevPos;
                    }
                `,
          }),
        },
      )),
      this.scene.add(this.mesh),
      (this.mesh.name = "birds"),
      (this.mesh.frustumCulled = !1),
      (this.mesh.matrixAutoUpdate = !1),
      this.scene.uploaded.then(() => {
        ((this.mesh.simulation.computationMaterial.uniforms.uSnap.value = 1),
          this.mesh.simulation.compute(),
          this.mesh.simulation.compute(),
          (this.mesh.simulation.computationMaterial.uniforms.uSnap.value = 0));
      }),
      this.scene.beforeRenderCbs.push(() => {
        this.scene.directionalLight &&
          this.mesh.material.uniforms.uLightPos.value.copy(
            this.scene.directionalLight.position,
          );
      }),
      (this.mesh.receiveShadow = !1),
      (this.mesh.castShadow = !1),
      this.scene.add(this.mesh),
      this.ready.resolve());
  }
  playInAnimation(e = 0) {
    ((this.mesh.material.uniforms.uShow.value = 0),
      createTween(this.mesh.material.uniforms.uShow, {
        to: { value: 1 },
        delay: e,
        duration: 2,
        ease: "none",
      }));
  }
}
function introMaterial(r = {}) {
  const e = UniformsUtils.merge([
    UniformsLib.common,
    UniformsLib.lights,
    {
      tColors: { value: null },
      tNoiseTerrain: { value: null },
      tNoise: { value: null },
    },
  ]);
  return (
    (e.tColors.value = textureLoader.load("atlas.png", "srgb-nearest")),
    (e.tNoiseTerrain.value = textureLoader.load(
      "noises-terrain.ktx2",
      "linearfilter-repeat",
    )),
    (e.tNoise.value = textureLoader.load(
      "noise-simplex-layered-pixellated-highq.ktx2",
      "linearfilter-repeat",
    )),
    new ShaderMaterial({
      lights: !0,
      uniformsGroups: [global$1.UBO],
      uniforms: e,
      vertexShader: `
            ${globalUBO_default}

            attribute float surfaceId;
            attribute int elementId;

            varying vec2 vUv;
            varying vec2 vHighPrecisionZW;

            varying vec3 wNormal;
            varying vec3 wPos;
            varying vec4 vPos;
            varying vec3 vNormal;
            varying float vSurfaceId;
            flat varying int vElementId;

            // for shadows
            #include <shadowmap_pars_vertex>
            vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
                return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
            }

            void main() {
                vUv = uv;
                vElementId = elementId;
                vSurfaceId = surfaceId;

                // get world position
                vec4 worldPosition = modelMatrix * vec4(position, 1.0);

                wNormal = normal;
                wPos = position.xyz;
                vNormal = normalize(normalMatrix * normal);

                // this requires worldPosition and transformedNormal
                vec3 transformedNormal = vNormal;
                #include <shadowmap_vertex>

                vPos = viewMatrix * worldPosition;

                gl_Position = projectionMatrix * vPos;
                vHighPrecisionZW = gl_Position.zw;
            }
        `,
      fragmentShader: `
            layout(location = 1) out highp vec4 gInfo;

            ${globalUBO_default}
            ${fit_default}
            ${encoding_default}
            ${linearstep_default}
            ${colorutils_default}
            ${triplanar_default}

            varying vec3 wPos;
            varying vec3 wNormal;
            varying vec3 vNormal;
            varying vec4 vPos;
            varying float vSurfaceId;
            flat varying int vElementId;

            uniform sampler2D tColors;
            uniform sampler2D tNoiseTerrain;
            uniform sampler2D tNoise;

            varying vec2 vUv;
            varying vec2 vHighPrecisionZW;

            // for shadows
            #include <packing>
            #include <shadowmap_pars_fragment>

            void main() {
                float shadowContribution = 1.0;
                float outlineContribution = 1.0;
                float surfaceId = vSurfaceId;

                // triplanar texture used for adding detail
                vec4 triplanarNoise = triplanar(tNoise, wNormal, wPos.xyz * 0.07, 1.0);
                float height = length(wPos);
                float grassMask = 0.0;
                float wetMask = 0.0;

                if (vElementId == 1) { // mountain
                    grassMask = step(0.15, max(0.0, -triplanarNoise.r * 1.5 + dot(wNormal, normalize(wPos))) - triplanarNoise.g * 0.35 + 0.1 - triplanarNoise.b * 0.05);

                    // apply rock striations
                    float n1 = sin(height * 0.025 + (wNormal.x + wNormal.y + wNormal.z) * 0.05 + (wPos.x + wPos.y + wPos.z) * 1.5);
                    float striations = texture2D(tNoise, vec2(n1 * 0.01, height * 0.07 - n1 * 0.02)).g;
                    striations = step(0.47, striations + triplanarNoise.r * 0.2 + triplanarNoise.g * 0.05);

                    surfaceId += striations * (1.0 - grassMask) * step(0.25, triplanarNoise.r);
                }

                vec2 colorUV = vUv;
                if (grassMask > 0.5) colorUV = vec2(0.15, 0.95);

                vec3 color = texture2D(tColors, colorUV).rgb;

                #if NUM_DIR_LIGHTS > 0

                    // color shadow
                    vec3 colorShadow = rgb2hsv(color);
                    colorShadow.r -= 0.02;
                    colorShadow.b *= 0.5;
                    colorShadow = hsv2rgb(colorShadow);

                    // shadow
                    float shadow = 0.0;
                    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
                        DirectionalLightShadow directionalLightShadow;
                        directionalLightShadow = directionalLightShadows[0];
                        shadow = getShadow(
                            directionalShadowMap[0],
                            directionalLightShadow.shadowMapSize,
                            directionalLightShadow.shadowIntensity,
                            directionalLightShadow.shadowBias,
                            directionalLightShadow.shadowRadius,
                            vDirectionalShadowCoord[0]
                        );
                    #endif

                    // set color
                    float shadowCut = smoothstep(0.2, 0.4, shadow);
                    color = mix(colorShadow, color, shadowCut);
                #endif

                // break up outlines
                outlineContribution *= step(0.17, triplanarNoise.g * triplanarNoise.b);
                outlineContribution = step(0.5, outlineContribution);

                surfaceId += grassMask * 0.1;

                gl_FragColor = vec4(color, surfaceId);
                // gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), encodeNormalSpheremap(normalize(vNormal)), outlineContribution);
                gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec2(0.0), outlineContribution);
            }
        `,
    })
  );
}
function waterMaterial(r = {}) {
  const e = UniformsUtils.merge([
    UniformsLib.common,
    UniformsLib.lights,
    {
      tColors: { value: null },
      tNoiseTerrain: { value: null },
      tNoise: { value: null },
    },
  ]);
  return (
    (e.tColors.value = textureLoader.load("atlas.png", "srgb-nearest")),
    (e.tNoise.value = textureLoader.load(
      "noise-simplex-layered-pixellated-highq.ktx2",
      "linearfilter-repeat",
    )),
    new ShaderMaterial({
      lights: !0,
      uniformsGroups: [global$1.UBO],
      uniforms: e,
      vertexShader: `
            ${globalUBO_default}

            attribute float dist;
            attribute float surfaceId;
            attribute int elementId;

            varying vec2 vUv;
            varying vec2 vHighPrecisionZW;

            varying vec3 wNormal;
            varying vec3 wPos;
            varying vec4 vPos;
            varying vec3 vNormal;
            varying float vSurfaceId;
            varying float vDist;
            flat varying int vElementId;

            // for shadows
            #include <shadowmap_pars_vertex>
            vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
                return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
            }

            void main() {
                vUv = uv;
                vElementId = elementId;
                vSurfaceId = surfaceId;
                vDist = dist;

                // get world position
                vec4 worldPosition = modelMatrix * vec4(position, 1.0);

                wNormal = normal;
                wPos = position.xyz;
                vNormal = normalize(normalMatrix * normal);

                // this requires worldPosition and transformedNormal
                vec3 transformedNormal = vNormal;
                #include <shadowmap_vertex>

                vPos = viewMatrix * worldPosition;

                gl_Position = projectionMatrix * vPos;
                vHighPrecisionZW = gl_Position.zw;
            }
        `,
      fragmentShader: `
            layout(location = 1) out highp vec4 gInfo;

            ${globalUBO_default}
            ${fit_default}
            ${encoding_default}
            ${linearstep_default}
            ${colorutils_default}
            ${triplanar_default}

            varying vec3 wPos;
            varying vec3 wNormal;
            varying vec3 vNormal;
            varying vec4 vPos;
            varying float vSurfaceId;
            varying float vDist;
            flat varying int vElementId;

            uniform sampler2D tColors;
            uniform sampler2D tNoise;

            varying vec2 vUv;
            varying vec2 vHighPrecisionZW;

            // for shadows
            #include <packing>
            #include <shadowmap_pars_fragment>

            void main() {
                float shadowContribution = 1.0;
                float outlineContribution = 1.0;
                float surfaceId = vSurfaceId;

                // triplanar texture used for adding detail
                vec4 triplanarNoise = triplanar(tNoise, wNormal, wPos.xyz * 0.07 + time * 0.05, 1.0);

                vec2 colorUV = vUv;
                vec3 color = texture2D(tColors, colorUV).rgb;

                // add waves using baked distance attribute
                float waves = fract(triplanarNoise.r * 0.7 + vDist * 3.0 + time * 0.1);
                waves *= 1.0 - step(0.7, vDist);
                waves *= step(0.3, vDist);
                waves *= triplanarNoise.r;
                waves = step(0.3, waves);

                color = mix(color, vec3(1.0), waves);

                #if NUM_DIR_LIGHTS > 0

                    // color shadow
                    vec3 colorShadow = rgb2hsv(color);
                    colorShadow.r -= 0.02;
                    colorShadow.b *= 0.5;
                    colorShadow = hsv2rgb(colorShadow);

                    // shadow
                    float shadow = 0.0;
                    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
                        DirectionalLightShadow directionalLightShadow;
                        directionalLightShadow = directionalLightShadows[0];
                        shadow = getShadow(
                            directionalShadowMap[0],
                            directionalLightShadow.shadowMapSize,
                            directionalLightShadow.shadowIntensity,
                            directionalLightShadow.shadowBias,
                            directionalLightShadow.shadowRadius,
                            vDirectionalShadowCoord[0]
                        );
                    #endif

                    // set color
                    float shadowCut = smoothstep(0.2, 0.4, shadow);
                    color = mix(colorShadow, color, shadowCut);
                #endif

                // add stepped gradients
                color += smoothstep(0.3, 0.0, step(0.2, vDist  - triplanarNoise.r * 1.5)) * vec3(0.2, 0.8, 1.0) * 0.035;
                color += smoothstep(0.3, 0.0, step(1.15, vDist - triplanarNoise.b * 1.5)) * vec3(0.2, 0.8, 1.0) * 0.01;

                // break up outlines
                outlineContribution *= step(0.17, triplanarNoise.g * triplanarNoise.b);
                outlineContribution = step(0.5, outlineContribution);

                gl_FragColor = vec4(color, surfaceId);
                gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec2(0.0), outlineContribution);
            }
        `,
    })
  );
}
function cloudMaterial(r = {}) {
  const e = UniformsUtils.merge([
    UniformsLib.common,
    UniformsLib.lights,
    {
      tNoiseTerrain: { value: null },
      tNoise: { value: null },
      uColor: { value: new Color("#F8F8F8") },
    },
  ]);
  return (
    (e.tNoise.value = textureLoader.load(
      "noise-simplex-layered-pixellated-highq.ktx2",
      "linearfilter-repeat",
    )),
    new ShaderMaterial({
      lights: !0,
      uniformsGroups: [global$1.UBO],
      uniforms: e,
      vertexShader: `
            ${globalUBO_default}
            ${triplanar_default}

            attribute float surfaceId;
            attribute int elementId;

            uniform sampler2D tNoise;

            varying vec2 vUv;
            varying vec2 vHighPrecisionZW;

            varying vec3 wNormal;
            varying vec3 wPos;
            varying vec4 vPos;
            varying vec3 vNormal;
            varying float vSurfaceId;
            flat varying int vElementId;

            // for shadows
            #include <shadowmap_pars_vertex>
            vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
                return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
            }

            void main() {
                vUv = uv;
                vElementId = elementId;
                vSurfaceId = surfaceId;

                // get world position
                vec3 pos = position;

                vec4 triplanarNoise = triplanar(tNoise, normal, pos.xyz * 0.07, 1.0);
                vec3 displacement = sin(triplanarNoise.r * 180.0 + floor(time * 6.0) * 0.25) * normalize(pos) * 0.5;
                pos.xyz += displacement.xyz;

                vec4 worldPosition = modelMatrix * vec4(pos, 1.0);

                wNormal = normal;
                wPos = position.xyz;
                vNormal = normalize(normalMatrix * normal);

                // this requires worldPosition and transformedNormal
                vec3 transformedNormal = vNormal;
                #include <shadowmap_vertex>

                vPos = viewMatrix * worldPosition;

                gl_Position = projectionMatrix * vPos;
                vHighPrecisionZW = gl_Position.zw;
            }
        `,
      fragmentShader: `
            layout(location = 1) out highp vec4 gInfo;

            ${globalUBO_default}
            ${fit_default}
            ${encoding_default}
            ${linearstep_default}
            ${colorutils_default}
            ${triplanar_default}

            varying vec2 vUv;
            varying vec3 wPos;
            varying vec3 wNormal;
            varying vec3 vNormal;
            varying vec4 vPos;
            varying float vSurfaceId;
            flat varying int vElementId;

            varying vec2 vHighPrecisionZW;

            uniform vec3 uColor;
            uniform sampler2D tNoise;

            // for shadows
            #include <packing>
            #include <shadowmap_pars_fragment>

            void main() {

                float outlineContribution = 1.0;
                vec3 color = uColor;
                vec4 triplanarNoise = triplanar(tNoise, wNormal, wPos.xyz * 0.07, 1.0);

                #if NUM_DIR_LIGHTS > 0

                    // color shadow
                    vec3 colorShadow = rgb2hsv(color);
                    colorShadow.r -= 0.02;
                    colorShadow.b *= 0.5;
                    colorShadow = hsv2rgb(colorShadow);

                    // shadow
                    float shadow = 0.0;
                    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
                        DirectionalLightShadow directionalLightShadow;
                        directionalLightShadow = directionalLightShadows[0];
                        shadow = getShadow(
                            directionalShadowMap[0],
                            directionalLightShadow.shadowMapSize,
                            directionalLightShadow.shadowIntensity,
                            directionalLightShadow.shadowBias,
                            directionalLightShadow.shadowRadius,
                            vDirectionalShadowCoord[0]
                        );
                    #endif

                    // set color
                    float shadowCut = smoothstep(0.2, 0.4, shadow);
                    color = mix(colorShadow, color, shadowCut);
                #endif

                // break up outlines
                outlineContribution *= step(0.17, triplanarNoise.g * triplanarNoise.b);
                outlineContribution = step(0.5, outlineContribution);

                gl_FragColor = vec4(color, vSurfaceId);
                gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), encodeNormalSpheremap(normalize(vNormal)), outlineContribution);
            }
        `,
    })
  );
}
class planet$1 {
  constructor(e) {
    ((this.scene = e), (this.ready = miscutils.deferred()), this.init());
  }
  async init() {
    const [e, i, s, a] = await Promise.all([
      geometryLoader.load(
        `planets/present/intro/${client$1.lowMemoryDevice ? "low/" : ""}planet.drc`,
      ),
      geometryLoader.load("planets/present/intro/water.drc"),
      geometryLoader.load("planets/present/intro/trees.drc"),
      geometryLoader.load("planets/present/intro/clouds.drc"),
    ]);
    ((this.planetMesh = new Mesh(e, introMaterial({}))),
      (this.planetMesh.name = "Planet"),
      (this.waterMesh = new Mesh(i, waterMaterial({}))),
      (this.waterMesh.name = "Water"),
      (this.treeMesh = new Mesh(s, introMaterial({}))),
      (this.treeMesh.name = "Trees"),
      (this.cloudMesh = new Mesh(a, cloudMaterial({}))),
      (this.cloudMesh.name = "Clouds"),
      (this.planetMesh.receiveShadow = !0),
      (this.planetMesh.castShadow = !0),
      (this.waterMesh.castShadow = !1),
      (this.waterMesh.receiveShadow = !0),
      (this.treeMesh.castShadow = !0),
      (this.treeMesh.receiveShadow = !0),
      (this.cloudMesh.castShadow = !1),
      (this.cloudMesh.receiveShadow = !1),
      (this.mesh = new Group()),
      this.scene.planetGroup.add(this.planetMesh),
      this.scene.planetGroup.add(this.waterMesh),
      this.scene.planetGroup.add(this.treeMesh),
      this.scene.planetGroup.add(this.cloudMesh),
      this.ready.resolve());
  }
}
function skyMaterial(r = {}) {
  const e = UniformsUtils.merge([
    UniformsLib.common,
    UniformsLib.lights,
    { uColor: { value: new Color("#75bdc3") } },
  ]);
  return new ShaderMaterial({
    uniformsGroups: [global$1.UBO],
    uniforms: e,
    vertexShader: `
            ${globalUBO_default}

            void main() {
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,
    fragmentShader: `
            layout(location = 1) out highp vec4 gInfo;

            ${globalUBO_default}

            uniform vec3 uColor;

            void main() {

                float outlineContribution = 1.0;
                float surfaceId = 1.0;
                vec3 color = uColor;
                gl_FragColor = vec4(color, surfaceId);
                gInfo = vec4(0.0, vec2(0.0), outlineContribution);

            }
        `,
  });
}
class sky$1 {
  constructor(e) {
    ((this.scene = e), (this.ready = miscutils.deferred()), this.init());
  }
  init() {
    ((this.mesh = new Mesh(new SphereGeometry(150, 32, 16), skyMaterial({}))),
      (this.mesh.name = "Sky"),
      (this.mesh.material.side = BackSide),
      this.mesh.scale.setScalar(4),
      this.scene.add(this.mesh),
      this.ready.resolve());
  }
}
const _v0$g = new Vector3(),
  _v1$a = new Vector3(),
  _s$5 = new Sphere();
class PlanetMesh extends Mesh {
  constructor(e, i, s, a = 15) {
    (super(e, i),
      (this._scene = s),
      (this._visThreshold = a),
      events$1.on("internal_prerender", this.__checkVisibility, this));
  }
  __checkVisibility() {
    var a;
    if (!this._scene || !((a = this._scene.characters) != null && a.mesh))
      return;
    const e = this._scene.characters.mesh._localObject;
    (this.geometry.boundingSphere === null &&
      this.geometry.computeBoundingSphere(),
      _s$5.copy(this.geometry.boundingSphere),
      _v0$g.copy(e.position).sub(_s$5.center).normalize());
    const i = _s$5.center.distanceTo(e.position),
      s = Math.min(i, _s$5.radius);
    (_v1$a.copy(_s$5.center).addScaledVector(_v0$g, s),
      (this.visible = e.position.distanceTo(_v1$a) < this._visThreshold));
  }
  dispose() {
    var e;
    (events$1.off("internal_prerender", this.__checkVisibility, this),
      (e = super.dispose) == null || e.call(this));
  }
}
class cables$1 {
  constructor(e, i = {}) {
    ((this.scene = e),
      (this.options = i),
      (this.ready = miscutils.deferred()),
      (this.mesh = new Group()),
      (this.mesh.name = "Cables"),
      this.scene.planetGroup.add(this.mesh),
      this.init());
  }
  async init() {
    const e = ["cables-1", "cables-2"],
      i = await Promise.all(
        e.map((a) => geometryLoader.load(`planets/present/${a}.drc`)),
      ),
      s = new ShaderMaterial({
        uniformsGroups: [global$1.UBO],
        uniforms: {
          tNoise: {
            value: textureLoader.load("clouds_noise_512.ktx2", "srgb-repeat"),
          },
          uColor: { value: new Color("#4d5457") },
          uWidth: { value: 1 },
          ...fogUniforms,
        },
        vertexShader: `
                attribute float randomm;
                attribute vec3 nextpos;
                attribute vec3 prevpos;
                attribute vec3 curvepos;

                ${globalUBO_default}
                ${fit_default}

                uniform float uWidth;
                uniform sampler2D tNoise;

                varying vec2 vHighPrecisionZW;
                varying vec2 vUv;
                varying vec4 vPos;
                varying float vRandom;

                void main() {
                    vUv = uv;
                    vRandom = randomm;

                    vec4 worldPos = modelMatrix * vec4(curvepos, 1.0);
                    vec4 worldPrevPos = modelMatrix * vec4(prevpos, 1.0);
                    vec4 worldNextPos = modelMatrix * vec4(nextpos, 1.0);

                    vec4 viewPos = viewMatrix * worldPos;
                    vPos = viewPos;

                    mat4 projView = projectionMatrix * viewMatrix;
                    vec4 finalPos = projView * worldPos;
                    vec4 finalPrevPos = projView * worldPrevPos;
                    vec4 finalNextPos = projView * worldNextPos;

                    float aspect = resolution.x / resolution.y;
                    vec2 aspectVec = vec2(aspect, 1.0);
                    vec2 posScreen = finalPos.xy / finalPos.w * aspectVec;
                    vec2 prevPosScreen = finalPrevPos.xy / finalPrevPos.w * aspectVec;
                    vec2 nextPosScreen = finalNextPos.xy / finalNextPos.w * aspectVec;

                    // calculate screen space line normal, so we can extrude it to give it thickness
                    vec2 dirA = normalize((posScreen - prevPosScreen));
                    vec2 dirB = normalize((nextPosScreen - posScreen));
                    vec2 tangent = normalize(dirA + dirB);
                    vec2 normal = normalize(vec2(-tangent.y, tangent.x));

                    // choose which direction to extrude
                    if (uv.x > 0.5) {
                        normal = -normal;
                    }
                    normal.x /= aspect;

                    // extrude line in screen space
                    // set thickness based on camera distance, so that far away lines don't appear too thin
                    float width = viewPos.z * 0.0009 * aspect;
                    normal *= width;
                    vec4 thicknessOffset = vec4(normal.xy, 0.0, 0.0);

                    gl_Position = finalPos + thicknessOffset;

                    vHighPrecisionZW = gl_Position.zw;
                }
            `,
        fragmentShader: `
                layout(location = 1) out highp vec4 gInfo;

                ${globalUBO_default}
                ${fog_default}

                uniform vec3 uColor;
                uniform sampler2D tNoise;

                varying float vRandom;
                varying vec2 vUv;
                varying vec4 vPos;
                varying vec2 vHighPrecisionZW;

                void main() {

                    float n = texture2D(tNoise, vec2(0.5 + vRandom, vUv.y * 0.02)).r;
                    if (n < 0.4) discard;

                    vec3 color = uColor;

                    gl_FragColor = vec4(color, 1.0);
                    gInfo = vec4(1.0, vec2(0.0), 0.0);
                }
            `,
        side: DoubleSide,
      });
    (i.forEach((a, o) => {
      const l = new PlanetMesh(a, s, this.scene, 25);
      this.mesh.add(l);
    }),
      this.ready.resolve());
  }
}
class waterfall {
  constructor(e, i = {}) {
    ((this.scene = e),
      (this.options = i),
      (this.ready = new Promise((s) => {
        this.isReady = s;
      })),
      this.init());
  }
  async init() {
    const [e, i, s] = await Promise.all([
      geometryLoader.load("./planets/present/waterfall_vfx.drc"),
      geometryLoader.load("./planets/present/waterfallsplash_vfx.drc"),
      geometryLoader.load("./planets/present/waterfall_inlet_vfx.drc"),
    ]);
    ((this.mesh = new PlanetMesh(
      e,
      new ShaderMaterial({
        userData: { hotReload: "waterfallvfx" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          uColor1: { value: new Color("#739fb1") },
          uColor2: { value: new Color("#376f74") },
          uColor3: { value: new Color("#afe7eb") },
          tNoise: {
            value: textureLoader.load(
              "water-noises-highq.ktx2",
              "linearfilter-repeat",
            ),
          },
          tNoise2: {
            value: textureLoader.load(
              "noise-simplex-layered-blur-highq.ktx2",
              "linearfilter-repeat",
            ),
          },
          tNoise3: {
            value: textureLoader.load(
              "clouds_noise_64.ktx2",
              "linearfilter-repeat",
            ),
          },
          ...fogUniforms,
        },
        vertexShader: `
                ${globalUBO_default}


                attribute float scalefactor;

                varying vec2 vHighPrecisionZW;
                varying vec2 vUv;
                varying vec2 vUv2;
                varying float vScaleFactor;
                varying vec3 vLocalPos;
                varying vec4 vPos;

                uniform sampler2D tNoise;

                void main() {
                    vLocalPos = position;

                    // vec2 displacementUv = uv;
                    // displacementUv.y *= 0.08;
                    // displacementUv * vec2(1.0, 0.5 + displacementUv.y * 0.5);
                    // displacementUv.y += time * 0.085;

                    // float n1 = texture2D(tNoise, displacementUv).r;

                    // float grad = 1.0 - abs(n1 - 0.5) * 2.0;
                    // grad = step(0.95, grad);

                    // vec3 pos = position + normal * grad * 0.03 * (1.0 - scalefactor * 1.75);
                    vec3 pos = position;

                    vPos = modelViewMatrix * vec4(pos, 1.0);

                    gl_Position = projectionMatrix * vPos;
                    vHighPrecisionZW = gl_Position.zw;
                    vUv = uv;
                    vUv2 = uv;
                    vScaleFactor = scalefactor;
                }
            `,
        fragmentShader: `
                ${globalUBO_default}
                ${aastep_default}
                ${fog_default}

                layout(location = 1) out highp vec4 gInfo;

                varying vec2 vHighPrecisionZW;
                varying vec2 vUv;
                varying vec2 vUv2;
                varying float vScaleFactor;
                varying vec3 vLocalPos;
                varying vec4 vPos;

                uniform sampler2D tNoise;
                uniform sampler2D tNoise2;
                uniform sampler2D tNoise3;
                uniform vec3 uColor1;
                uniform vec3 uColor2;
                uniform vec3 uColor3;

                void main() {

                    vec3 off = vLocalPos * 0.025;

                    vec2 uv = vUv;
                    uv.y *= 0.08;

                    uv.y += time * 0.04;

                    float n1 = texture2D(tNoise, vec2(uv.x * (0.5 - vScaleFactor * 0.3) + time * 0.01, uv.y + vScaleFactor * 0.25)).r; // foam
                    float n2 = texture2D(tNoise2, vUv * vec2(0.5, 0.1) + vec2(off.x, time * 0.05)).g;
                    n2 -= texture2D(tNoise2, vUv * vec2(2.0 - vScaleFactor * 2.0, 0.15) + vec2(off.z, time * 0.031)).g;
                    float n3 = texture2D(tNoise2, vUv * vec2(0.5, 0.5 + vUv.y * 0.25) + vec2(-off.x, time * 0.3)).r;

                    float n4 = 1.0 - texture2D(tNoise3, vUv * vec2(0.5, 0.5) - vec2(time * 0.02 - off.z, time * 0.11)).r;
                    n4 = 1.0 - pow(1.0 - n4, 2.0);

                    float edgegrad = 1.0 - abs(vUv.x - 0.5) * 2.0;
                    edgegrad -= n3 * 0.2;

                    float edgemask = 1.0 - aastep(0.125 + vScaleFactor * 0.25, edgegrad);

                    // streaks
                    float streaks = 1.0 - abs(n1 - 0.5) * 2.0;
                    streaks = streaks * streaks * streaks;
                    streaks = aastep(0.5, streaks);

                    // foam near ground
                    float foam = vUv.y - n4 * 0.04;
                    float foammask = 1.0 - step(0.002, foam);

                    if (edgegrad < 0.05) discard;

                    // stylized specular shine
                    float shine1 = 1.0 - clamp(abs(vUv.y - 0.6) * 4.0, 0.0, 1.0);
                    shine1 = 1.0 - pow(1.0 - shine1, 2.0);
                    shine1 -= n2 * 0.06;
                    shine1 = aastep(0.97, shine1);

                    // another specular shine
                    float shine2 = 1.0 - clamp(abs(vUv.y - 0.3) * 4.0, 0.0, 1.0);
                    shine2 = 1.0 - pow(1.0 - shine2, 2.0);
                    shine2 -= n2 * 0.2;
                    shine2 = aastep(0.91, shine2 - 0.05);

                    // darker color near base of waterfall
                    float shadow = vUv.y - n2 * 0.25;
                    shadow = 1.0 - aastep(0.275, shadow);

                    // composite all effects together
                    vec3 color = uColor1;
                    color = mix(color, uColor3, max(shine1, shine2));
                    color = mix(color, uColor2, shadow);
                    color = mix(color, vec3(1.0), max(streaks, edgemask));
                    color = mix(color, vec3(1.0), foammask);

                    gl_FragColor = vec4(color, 1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5));
                    gInfo = vec4(1.0, vec2(0.0), 0.0);

                }
            `,
        side: DoubleSide,
      }),
      this.scene,
      25,
    )),
      (this.mesh.name = "waterfallvfx"),
      this.scene.planetGroup.add(this.mesh),
      (this.mesh2 = new PlanetMesh(
        i,
        new ShaderMaterial({
          userData: { hotReload: "waterfallsplashvfx" },
          uniformsGroups: [global$1.UBO],
          uniforms: {
            uColor1: { value: new Color("#79adbd") },
            uColor2: { value: new Color("#4a7683") },
            uColor3: { value: new Color("#afe7eb") },
            tNoise: {
              value: textureLoader.load(
                "water-noises-highq.ktx2",
                "linearfilter-repeat",
              ),
            },
            tNoise2: {
              value: textureLoader.load(
                "noise-simplex-layered-pixellated-highq.ktx2",
                "linearfilter-repeat",
              ),
            },
            tNoise3: {
              value: textureLoader.load(
                "clouds_noise_64.ktx2",
                "linearfilter-repeat",
              ),
            },
            ...fogUniforms,
          },
          vertexShader: `
                ${globalUBO_default}

                varying vec2 vHighPrecisionZW;
                varying vec2 vUv;
                varying vec4 vPos;

                void main() {
                    vPos = modelViewMatrix * vec4(position, 1.0);

                    gl_Position = projectionMatrix * vPos;
                    vHighPrecisionZW = gl_Position.zw;
                    vUv = uv;
                }
            `,
          fragmentShader: `
                ${globalUBO_default}
                ${aastep_default}
                ${fog_default}

                layout(location = 1) out highp vec4 gInfo;

                varying vec2 vHighPrecisionZW;
                varying vec2 vUv;
                varying vec4 vPos;

                uniform sampler2D tNoise;
                uniform sampler2D tNoise2;
                uniform sampler2D tNoise3;
                uniform vec3 uColor1;
                uniform vec3 uColor2;
                uniform vec3 uColor3;

                void main() {

                    vec2 uv = vUv * vec2(1.0, 5.0);
                    uv.x = pow(uv.x, 2.0);

                    // animated texture
                    float mask1 = texture2D(tNoise, uv + vec2(-time * 0.2, 0.0)).r;

                    // concentric rings that animate outwards
                    float concentric = sin(uv.x * 25.0 - time * 5.0) * 0.5 + 0.5;

                    // foam pattern that animates outwards
                    float foam = mask1 * 0.65;
                    foam += 0.3 * (pow(concentric, 20.0));
                    foam += pow(1.0 - vUv.x, 3.0);
                    foam *= 1.0 - pow(smoothstep(0.2, 1.0, vUv.x), 3.0);

                    float alpha = step(0.5, foam);
                    if (alpha < 0.5) discard;

                    vec3 color = vec3(1.0);

                    gl_FragColor = vec4(color, 1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5));
                    gInfo = vec4(1.0, vec2(0.0), 0.0);

                }
            `,
        }),
        this.scene,
        25,
      )),
      (this.mesh2.name = "waterfallsplashvfx"),
      this.scene.planetGroup.add(this.mesh2),
      (this.mesh3 = new PlanetMesh(
        s,
        new ShaderMaterial({
          userData: { hotReload: "waterfallinletvfx" },
          uniformsGroups: [global$1.UBO],
          uniforms: {
            uColor1: { value: new Color("#6695a7") },
            uColor2: { value: new Color("#486c81") },
            uColor3: { value: new Color("#afe7eb") },
            tNoise: {
              value: textureLoader.load(
                "water-noises-highq.ktx2",
                "linearfilter-repeat",
              ),
            },
            tNoise2: {
              value: textureLoader.load(
                "noise-simplex-layered-pixellated-highq.ktx2",
                "linearfilter-repeat",
              ),
            },
            tNoise3: {
              value: textureLoader.load(
                "clouds_noise_64.ktx2",
                "linearfilter-repeat",
              ),
            },
            ...fogUniforms,
          },
          vertexShader: `
                ${globalUBO_default}

                attribute vec2 uv2;
                attribute float extrafoam;

                varying vec2 vHighPrecisionZW;
                varying vec2 vUv;
                varying vec2 vUv2;
                varying float vExtraFoam;
                varying vec4 vPos;

                void main() {
                    vPos = modelViewMatrix * vec4(position, 1.0);
                    gl_Position = projectionMatrix * vPos;
                    vHighPrecisionZW = gl_Position.zw;
                    vUv = uv;
                    vUv2 = uv2;
                    vExtraFoam = extrafoam;
                }
            `,
          fragmentShader: `
                ${globalUBO_default}
                ${aastep_default}
                ${fog_default}

                layout(location = 1) out highp vec4 gInfo;

                varying vec2 vHighPrecisionZW;
                varying vec2 vUv;
                varying vec2 vUv2;
                varying float vExtraFoam;
                varying vec4 vPos;

                uniform sampler2D tNoise;
                uniform sampler2D tNoise2;
                uniform sampler2D tNoise3;
                uniform vec3 uColor1;
                uniform vec3 uColor2;
                uniform vec3 uColor3;

                void main() {

                    // vec2 uv = vUv * vec2(1.0, 5.0);
                    // uv.x = pow(uv.x, 2.0);

                    float foam = texture2D(tNoise, vUv * vec2(0.5, 2.0) + vec2(0.5, time * 0.1)).r;
                    float foam2 = texture2D(tNoise, vUv * vec2(0.5, 2.0) * 2.0 + vec2(0.0, time * 0.09)).r;
                    float edges = smoothstep(0.3, 0.0, vUv.x) + smoothstep(0.8, 1.0, vUv.x);

                    // // concentric rings that animate outwards
                    // float concentric = sin(uv.x * 25.0 - time * 3.0) * 0.5 + 0.5;

                    // // foam pattern that animates outwards
                    // float foam = mask1 * 0.65;
                    // foam += 0.3 * (pow(concentric, 20.0));
                    // foam += pow(1.0 - vUv.x, 3.0);
                    // foam *= 1.0 - pow(smoothstep(0.2, 1.0, vUv.x), 3.0);

                    // float alpha = step(0.5, foam);
                    // if (alpha < 0.5) discard;

                    float value = max(foam, edges);
                    value = max(value, smoothstep(0.2, 0.0, vUv.y) - foam2 * 0.1 + vExtraFoam * foam2 * 1.5);
                    value = step(0.7, value);

                    // composite all effects together
                    vec3 color = uColor1;
                    color = mix(uColor1, uColor2, step(0.4, smoothstep(0.425, 0.6, vUv.y) - foam2 * 0.1));
                    color = mix(color, vec3(1.0), value);

                    float n2 = texture2D(tNoise2, vUv * vec2(0.55, 1.0) + vec2(0.0, time * 0.04)).g;
                    float alpha = smoothstep(0.0, 0.05, vUv.y) - foam2 * 0.4;
                    if (alpha < 0.05) discard;

                    gl_FragColor = vec4(color, 1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5));
                    gInfo = vec4(1.0, vec2(0.0), 0.0);

                }
            `,
        }),
        this.scene,
        25,
      )),
      (this.mesh3.name = "waterfallinletvfx"),
      this.scene.planetGroup.add(this.mesh3),
      this.isReady());
  }
}
class atmosphere {
  constructor(e, i = {}) {
    ((this.scene = e),
      (this.options = i),
      (this.ready = new Promise((s) => {
        this.isReady = s;
      })),
      this.init());
  }
  init() {
    ((this.mesh = new Mesh(
      new SphereGeometry(38, 32, 32),
      new ShaderMaterial({
        userData: { hotReload: "Atmosphere" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          uColor1: { value: new Color("#568f66") },
          tCloudNoise: {
            value: textureLoader.load("clouds_noise_64.ktx2", "srgb-repeat"),
          },
          uShow: { value: 0 },
        },
        vertexShader: `
                varying vec2 vHighPrecisionZW;
                varying vec3 vNormal;
                varying vec3 vPos;
                varying vec3 vMvPos;

                void main() {
                    vPos = position;
                    vMvPos = vec3(modelViewMatrix * vec4(position, 1.0));
                    gl_Position = projectionMatrix * vec4(vMvPos, 1.0);
                    vHighPrecisionZW = gl_Position.zw;
                    vNormal = normalize(normalMatrix * normal);
                }
            `,
        fragmentShader: `
                ${globalUBO_default}
                ${triplanar_default}

                layout(location = 1) out highp vec4 gInfo;

                varying vec2 vHighPrecisionZW;
                varying vec3 vNormal;
                varying vec3 vMvPos;
                varying vec3 vPos;

                uniform sampler2D tCloudNoise;
                uniform vec3 uColor1;
                uniform float uShow;

                void main() {
                    float fresnel = dot(normalize(vNormal), normalize(vMvPos.xyz));
                    fresnel = abs(fresnel);

                    // main cloud shape
                    float noise = triplanar(tCloudNoise, vNormal, vPos, 0.015).x;
                    noise *= 1.0 - pow(1.0 - fresnel, 2.0);
                    noise *= uShow;

                    if (noise < 0.3) discard;

                    gl_FragColor = vec4(uColor1, 0.434532);
                    gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec2(0.0), 0.0);
                }
            `,
        side: BackSide,
        transparent: !0,
        blending: CustomBlending,
        blendSrc: SrcAlphaFactor,
        blendSrcAlpha: ZeroFactor,
        blendDst: OneFactor,
        blendDstAlpha: OneFactor,
      }),
    )),
      (this.mesh.name = "Atmosphere"),
      (this.mesh.renderOrder = 5),
      this.scene.add(this.mesh),
      this.isReady());
  }
  playInAnimation(e = 0) {
    createTween(this.mesh.material.uniforms.uShow, {
      from: { value: 0 },
      to: { value: 1 },
      duration: 2.5,
      delay: e,
      ease: "sine.out",
    });
  }
}
function material$1(r = {}) {
  const e = UniformsUtils.merge([
    UniformsLib.common,
    UniformsLib.lights,
    {
      uColor: { value: new Color("#F8F8F8") },
      uColor2: { value: new Color("#a0a8a6") },
      tNoise: { value: null },
    },
  ]);
  return (
    (e.tNoise.value = textureLoader.load(
      "clouds_noise_64.ktx2",
      "srgb-repeat",
    )),
    new ShaderMaterial({
      userData: { hotReload: "title" },
      uniformsGroups: [global$1.UBO],
      uniforms: e,
      vertexShader: `
            ${globalUBO_default}
            ${matrixutils_default}

            /* BATCHING */
            #if ! defined(GL_ANGLE_multi_draw)
                #define gl_DrawID _gl_DrawID
                uniform int _gl_DrawID;
            #endif
            uniform highp sampler2D batchingTexture;
            uniform highp usampler2D batchingIdTexture;

            mat4 getBatchingMatrix(const in int i) {
                int size = textureSize(batchingTexture, 0).x;
                int j = i * 4;
                int x = j % size;
                int y = j / size;
                vec4 v1 = texelFetch(batchingTexture, ivec2(x, y), 0);
                vec4 v2 = texelFetch(batchingTexture, ivec2(x + 1, y), 0);
                vec4 v3 = texelFetch(batchingTexture, ivec2(x + 2, y), 0);
                vec4 v4 = texelFetch(batchingTexture, ivec2(x + 3, y), 0);
                return mat4(v1, v2, v3, v4);
            }

            float getIndirectIndex(const in int i) {
                int size = textureSize(batchingIdTexture, 0).x;
                int x = i % size;
                int y = i / size;
                return float(texelFetch(batchingIdTexture, ivec2(x, y), 0).r);
            }

            attribute float surfaceId;

            varying float vSurfaceId;
            varying vec2 vUv;
            varying vec3 vNormal;
            varying vec2 vHighPrecisionZW;

            vec3 hash31(float p) {
                vec3 p3 = fract(vec3(p) * vec3(.1031, .1030, .0973));
                p3 += dot(p3, p3.yzx+33.33);
                return fract((p3.xxy+p3.yzz)*p3.zyx);
            }

            mat4 rotation3D(vec3 axis, float angle) {
                axis = normalize(axis);
                float s = sin(angle);
                float c = cos(angle);
                float oc = 1.0 - c;

                return mat4(oc * axis.x * axis.x + c, oc * axis.x * axis.y - axis.z * s,  oc * axis.z * axis.x + axis.y * s,  0.0,
                            oc * axis.x * axis.y + axis.z * s,  oc * axis.y * axis.y + c, oc * axis.y * axis.z - axis.x * s,  0.0,
                            oc * axis.z * axis.x - axis.y * s,  oc * axis.y * axis.z + axis.x * s,  oc * axis.z * axis.z + c,  0.0,
                            0.0, 0.0, 0.0, 1.0);
            }

            void main() {
                vSurfaceId = surfaceId;
                vUv = uv;

                float batchID = getIndirectIndex(gl_DrawID);
                mat4 batchingMatrix = getBatchingMatrix(int(batchID));

                vec3 norm = normal;
                mat3 bm = mat3(batchingMatrix);
                norm /= vec3(dot(bm[0], bm[0]), dot(bm[1], bm[1]), dot(bm[2], bm[2]));
                norm = bm * norm;
                vNormal = normalize(normalMatrix * norm);

                // random stepped rotation animation
                float t = floor(time * 3.0);
                vec3 axis = normalize(hash31(batchID + t) * 2.0 - 1.0);
                float angle = 0.03;

                vec4 pos = vec4(position, 1.0);
                pos = rotation3D(axis, angle) * pos;

                gl_Position = projectionMatrix * modelViewMatrix * batchingMatrix * pos;
                vHighPrecisionZW = gl_Position.zw;
            }
        `,
      fragmentShader: `
            layout(location = 1) out highp vec4 gInfo;

            ${globalUBO_default}
            ${encoding_default}

            varying float vSurfaceId;
            varying vec2 vHighPrecisionZW;
            varying vec3 vNormal;
            varying vec2 vUv;

            uniform sampler2D tNoise;
            uniform vec3 uColor;
            uniform vec3 uColor2;

            void main() {
                float noise = texture(tNoise, vUv * 6.0).r;

                float outlineContribution = step(0.25, noise);
                float surfaceId = vSurfaceId;

                vec3 norm = normalize(vNormal);
                float facing = abs(dot(norm, normalize(vec3(0.0, 0.0, 1.0))));
                vec3 color = mix(uColor, uColor2, 1.0 - smoothstep(0.2, 0.8, facing));


                gl_FragColor = vec4(color, surfaceId);
                gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), encodeNormalSpheremap(norm), outlineContribution);
            }
        `,
    })
  );
}
const _v0$f = new Vector3(),
  _v1$9 = new Vector3(),
  _v2$2 = new Vector3(),
  _m0$3 = new Matrix4();
class title$1 {
  constructor(e) {
    ((this.scene = e),
      (this.ready = miscutils.deferred()),
      (this.baseOffset = 2),
      (this.objs = []),
      (this.hovering = !1),
      (this.hoveredObj = null),
      (this.lastPosition = { x: 0, y: 0 }),
      (this.deltaAccum = { x: 0, y: 0 }),
      (this.updateCamPosition = !0),
      (this.camPosition = new Vector3()),
      this.init());
  }
  async init() {
    const e = await geometryLoader.batched(
      "planets/present/intro/title_vertical.drc",
    );
    ((this.group = new Group()),
      (this.group.name = "Title Group"),
      (this.groupHit = new Group()));
    let i = e.length,
      s = e.reduce((l, c) => l + c.attributes.position.count, 0),
      a = e.reduce((l, c) => l + c.index.count, 0);
    ((this.mesh = new BatchedMesh(i, s, a, material$1({}))),
      (this.mesh.name = "Title"),
      (this.mesh.frustumCulled = !1),
      (this.mesh.sortObjects = !1),
      (this.mesh.receiveShadow = !1),
      (this.mesh.castShadow = !1),
      (this.mesh.perObjectFrustumCulled = !1),
      e.forEach((l, c) => {
        this.mesh.addInstance(this.mesh.addGeometry(l));
        const h = new Group();
        ((h.__finalPosition = { x: 0, y: 0, z: 0 }),
          (h.__position = { x: 0, y: 0, z: 0 }),
          (h.__finalRotation = { x: 0, y: 0 }),
          (h.__rotation = { x: 0, y: 0 }),
          (h.__scale = { value: 1 }),
          (h.__animRotation = { x: 0, y: 0 }),
          (h.__animScale = { value: 1 }));
        const d = 5.35;
        ((h.__position.x = ((c % 3) - 1) * d),
          (h.__position.y = (Math.floor(c / 3) - 1) * -6.9),
          (h.__position.z = 0),
          (h.__finalPosition.x = h.__position.x),
          (h.__finalPosition.y = h.__position.y),
          (h.__finalPosition.z = h.__position.z),
          h.position.copy(h.__finalPosition),
          h.updateMatrix(),
          this.objs.push(h));
      }),
      this.group.add(this.mesh),
      this.scene.add(this.group));
    const o = e.map(() => new BoxGeometry(4.05, 5.35, 4.25));
    ((i = o.length),
      (s = o.reduce((l, c) => l + c.attributes.position.count, 0)),
      (a = o.reduce((l, c) => l + c.index.count, 0)),
      (this.hitMesh = new BatchedMesh(i, s, a, material$1({}))),
      (this.hitMesh.name = "Title Hitmesh"),
      (this.hitMesh.frustumCulled = !1),
      (this.hitMesh.sortObjects = !1),
      (this.hitMesh.receiveShadow = !1),
      (this.hitMesh.castShadow = !1),
      (this.hitMesh.perObjectFrustumCulled = !1),
      this.groupHit.add(this.hitMesh),
      o.forEach((l, c) => {
        (this.hitMesh.addInstance(this.hitMesh.addGeometry(l)),
          this.hitMesh.setMatrixAt(c, this.objs[c].matrix));
      }),
      this.scene.beforeRenderCbs.push(this.update.bind(this)),
      (this.interaction = new meshInteraction({
        meshes: [this.hitMesh],
        camera: this.scene.camera,
        interactWhileTouching: !0,
        onMove: this.move,
        onHover: this.hover,
        onTouch: this.touch,
        ctx: this,
      })),
      this.ready.resolve());
  }
  update() {
    if (this.scene.___disposed) return;
    const e = this.scene.camera;
    (this.updateCamPosition && this.camPosition.copy(e.position),
      _v0$f.copy(e.target).sub(this.camPosition).normalize(),
      _v1$9.copy(this.camPosition).addScaledVector(_v0$f, 45),
      this.group.position.copy(_v1$9),
      _v0$f.subVectors(this.camPosition, e.target),
      _v0$f.lengthSq() === 0 && (_v0$f.z = 1),
      _v0$f.normalize(),
      _v1$9.crossVectors(e.up, _v0$f),
      _v1$9.lengthSq() === 0 &&
        (Math.abs(e.up.z) === 1 ? (_v0$f.x += 1e-4) : (_v0$f.z += 1e-4),
        _v0$f.normalize(),
        _v1$9.crossVectors(e.up, _v0$f)),
      _v1$9.normalize(),
      _v2$2.crossVectors(_v0$f, _v1$9),
      this.group.position.addScaledVector(_v2$2, this.baseOffset),
      this.group.quaternion.setFromRotationMatrix(
        _m0$3.lookAt(this.camPosition, e.target, _v0$f.set(0, 1, 0)),
      ),
      this.group.updateMatrixWorld(),
      this.groupHit.position.copy(this.group.position),
      this.groupHit.quaternion.copy(this.group.quaternion),
      this.groupHit.scale.copy(this.group.scale),
      this.groupHit.updateMatrix(),
      this.groupHit.updateMatrixWorld(),
      this.objs.forEach((i, s) => {
        (i.position.copy(i.__finalPosition),
          i.rotation.set(
            i.__finalRotation.x + i.__animRotation.x,
            i.__finalRotation.y + i.__animRotation.y,
            0,
          ),
          i.scale.setScalar(i.__scale.value * i.__animScale.value),
          i.updateMatrix(),
          this.mesh.setMatrixAt(s, i.matrix));
      }),
      this.updateDelta());
  }
  updateDelta() {
    const e = touches$1.get(0),
      i = e.position.x - this.lastPosition.x,
      s = -(e.position.y - this.lastPosition.y);
    ((this.deltaAccum.x += i),
      (this.deltaAccum.y += s),
      (this.lastPosition.x = e.position.x),
      (this.lastPosition.y = e.position.y));
    const a = math.frictionFPS(0.4);
    ((this.deltaAccum.x *= a), (this.deltaAccum.y *= a));
  }
  touch(e) {
    e.action === "touch_start"
      ? ((this.lastPosition.x = e.event.position.x),
        (this.lastPosition.y = e.event.position.y),
        (this.deltaAccum.x = 0),
        (this.deltaAccum.y = 0),
        this.move(e))
      : (this.updateDelta(),
        this.hovering && this.hover({ action: "hover_out" }));
  }
  move(e) {
    ((this.hovering = !0), (this.hoveredObj = e.interactions[0].batchId));
  }
  hover(e) {
    if (e.action === "hover_in") {
      ((this.hovering = !0), (this.hoveredObj = e.interactions[0].batchId));
      const i = this.objs[this.hoveredObj];
      createTween(i.__scale, {
        to: { value: 1.05 },
        duration: 0.2,
        ease: "power2.out",
        onComplete: () => {
          createTween(i.__scale, {
            to: { value: 1 },
            duration: 0.75,
            ease: "elastic.out(1, 0.6)",
          });
        },
      });
    } else {
      this.hovering = !1;
      const i =
          Math.abs(this.deltaAccum.x) > Math.abs(this.deltaAccum.y) ? "x" : "y",
        s = Math.sign(this.deltaAccum[i] * (i === "y" ? -1 : 1));
      if (s === 0 || this.hoveredObj === null) return;
      const a = this.objs[this.hoveredObj];
      let o = 1;
      i === "x" && (o = math.makeAnglePositive(a.__rotation.x) > 0.1 ? -1 : 1);
      const l = i === "x" ? "y" : "x";
      a.__rotation[l] += Math.PI * s * o;
      const c = a.__rotation[l] - a.rotation[l];
      ((a.__finalRotation[l] = math.makeAnglePositive(a.rotation[l])),
        (a.__rotation[l] = a.__finalRotation[l] + c),
        (a.__rotation[l] = Math.round(a.__rotation[l] / Math.PI) * Math.PI),
        createTween(a.__finalRotation, {
          to: l === "x" ? { x: a.__rotation[l] } : { y: a.__rotation[l] },
          duration: 2.5,
          ease: `elastic.out(1,${(0.5 + Math.random() * 0.3).toFixed(2)})`,
        }),
        createTween(a.__scale, {
          to: { value: 0.9 },
          duration: 0.4,
          ease: "power2.out",
          onComplete: () => {
            createTween(a.__scale, {
              to: { value: 1 },
              duration: 1,
              ease: "elastic.out(1, 0.6)",
            });
          },
        }),
        events$1.emit(
          "webgl_play_audio",
          `rune${Math.floor(Math.random() * 3 + 1)}`,
        ));
    }
  }
  playInAnimation(e = 0) {
    for (let i = 0; i < this.objs.length; i++) {
      const s = this.objs[i];
      s.__animScale.value = 0;
      const a = e + 0.075 * i;
      (createTween(s.__animScale, {
        from: { value: 0 },
        to: { value: 1 },
        duration: 3,
        delay: a,
        ease: "elastic.out(1, 0.75)",
      }),
        createTween(s.__animRotation, {
          from: {
            x: (Math.random() - 0.5) * Math.PI * 2,
            y: (Math.random() - 0.5) * Math.PI * 2,
          },
          to: { x: 0, y: 0 },
          duration: 3,
          delay: a,
          ease: "elastic.out(1, 0.75)",
        }));
      const o = this.objs[4].__position;
      createTween(s.__finalPosition, {
        from: { x: o.x, y: o.y, z: o.z },
        to: { x: s.__position.x, y: s.__position.y, z: s.__position.z },
        duration: 3,
        delay: a,
        ease: "elastic.out(1, 0.75)",
      });
    }
  }
  playOutAnimation(e = 0) {
    this.updateCamPosition = !1;
  }
  resize() {
    const e = this.scene.mobileLayout ? 1.2 : 1;
    (this.mesh.scale.setScalar(e), this.hitMesh.scale.setScalar(e));
  }
}
class particles {
  constructor(e) {
    ((this.scene = e),
      (this.ready = new Promise((i) => {
        this.isReady = i;
      })),
      this.init());
  }
  async init() {
    const e = await geometryLoader.load("/planets/intro/points.drc"),
      i = new ShaderMaterial({
        uniformsGroups: [global$1.UBO],
        uniforms: {
          tSprites: {
            value: textureLoader.load("particle_sprites.ktx2", "srgb-repeat"),
          },
          uColor: { value: new Color("#6a8f89") },
          uShow1: { value: 0 },
        },
        vertexShader: `
                ${globalUBO_default}
                ${fit_default}
                ${rotate_default}
                ${falloff_default}

                attribute vec3 color;

                uniform float uShow1;

                varying vec3 vNoise;
                varying float vProgress;
                varying float vRotation;
                varying float vSize;
                varying vec2 vHighPrecisionZW;

                void main() {
                    vNoise = color;

                    float steppedTime = floor(time * 2.0) / 2.0;
                    vec3 pos = position;

                    vRotation = sin(steppedTime + vNoise.r * 20.0) * 3.14 * vNoise.g;
                    pos.y += vRotation * 0.1;

                    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);

                    vProgress = fract(vNoise.g * 20.0);
                    vProgress = floor(vProgress * 16.0) / 16.0;
                    vProgress = clamp(vProgress, 0.0, 1.0);

                    vSize = vNoise.b;
                    if (vSize > 0.5) {
                        vSize *= 2.0;
                    }

                    gl_Position = projectionMatrix * mvPos;
                    vHighPrecisionZW = gl_Position.zw;

                    gl_PointSize = (resolution.y / mix(70.0, 50.0, vSize)) * uShow1;
                }
            `,
        fragmentShader: `
                layout(location = 1) out highp vec4 gInfo;

                ${globalUBO_default}
                ${falloff_default}

                varying vec3 vNoise;
                varying float vProgress;
                varying float vRotation;
                varying float vSize;
                varying vec2 vHighPrecisionZW;

                uniform sampler2D tSprites;
                uniform vec3 uColor;
                uniform float uShow1;

                mat2 rotate(float a) {
                    float s = sin(a);
                    float c = cos(a);
                    mat2 m = mat2(c, s, -s, c);
                    return m;
                }

                void main() {
                    vec2 uv = gl_PointCoord.xy;

                    // randomize sprite rotation
                    uv -= 0.5;
                    uv = rotate(vRotation) * uv;
                    uv += 0.5;

                    // scale uvs to match a single character of the spritesheet
                    uv.y = 1.0 - uv.y;
                    uv.x /= 16.0;
                    uv.x += 1.0 / 16.0;

                    // choose random sprite from spritesheet
                    uv.x += vProgress;

                    float sprite = texture2D(tSprites, uv).r;
                    float alpha = sprite;
                    if (alpha < 0.5) discard;

                    alpha *= smoothstep(0.0, 0.1, uShow1);

                    vec3 color = mix(uColor + uColor * 0.5, uColor * uColor, vNoise.r);

                    float outlineContribution = 0.0;
                    float depth = 1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5);

                    if (vSize > 1.5) {
                        outlineContribution = 0.1;
                        depth = 0.1; // overwrite to ignore outline fading on distance
                    }

                    gl_FragColor = vec4(color, alpha);
                    gInfo = vec4(depth, 0.0, 0.0, outlineContribution);
                }
            `,
        transparent: !0,
        blending: CustomBlending,
        blendSrc: SrcAlphaFactor,
        blendSrcAlpha: ZeroFactor,
        blendDst: OneFactor,
        blendDstAlpha: OneFactor,
      });
    ((this.mesh = new Points(e, i)),
      (this.mesh.name = "stars"),
      (this.mesh.renderOrder = 1),
      (this.mesh.receiveShadow = !1),
      (this.mesh.castShadow = !1),
      (this.mesh.frustumCulled = !1),
      this.scene.add(this.mesh),
      this.isReady());
  }
  playInAnimation(e = 0) {
    (createTween(this.mesh.material.uniforms.uShow1, {
      from: { value: 0 },
      to: { value: 1 },
      duration: 2,
      delay: e,
      ease: "sine.inOut",
    }),
      (this.mesh.rotation.y = -Math.PI * 0.75),
      createTween(this.mesh.rotation, {
        to: { y: 0 },
        duration: 4,
        delay: e + 0.5,
        ease: "inOut3",
      }));
  }
}
class galaxies {
  constructor(e, i = {}) {
    ((this.scene = e),
      (this.options = i),
      (this.ready = new Promise((s) => {
        this.isReady = s;
      })),
      this.init());
  }
  async init() {
    const e = await geometryLoader.load("planets/present/intro/galaxies.drc");
    ((this.mesh = new Mesh(
      e,
      new ShaderMaterial({
        userData: { hotReload: "Galaxies" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          uColor1: { value: new Color("#4f755a") },
          uColor2: { value: new Color("#3a726b") },
          uColor3: { value: new Color("#4b5766") },
          tCloudNoise: {
            value: textureLoader.load("clouds_noise_64.ktx2", "srgb-repeat"),
          },
          tGalaxy: { value: textureLoader.load("galaxy.ktx2", "srgb-repeat") },
          uShow: { value: 0 },
        },
        vertexShader: `
                attribute float surfaceId;

                varying vec2 vHighPrecisionZW;
                varying vec2 vUv;
                varying float vSurfaceId;

                void main() {
                    vSurfaceId = surfaceId;
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                    vHighPrecisionZW = gl_Position.zw;
                }
            `,
        fragmentShader: `
                ${globalUBO_default}
                ${triplanar_default}
                ${colorutils_default}

                layout(location = 1) out highp vec4 gInfo;

                varying vec2 vHighPrecisionZW;
                varying vec2 vUv;
                varying float vSurfaceId;

                uniform sampler2D tCloudNoise;
                uniform sampler2D tGalaxy;
                uniform vec3 uColor1;
                uniform vec3 uColor2;
                uniform vec3 uColor3;
                uniform float uShow;

                mat2 rotation2D(float angle) {
                    float s = sin(angle);
                    float c = cos(angle);
                    return mat2(c, s, -s, c);
                }

                void main() {
                    float spinDir = vSurfaceId > 0.5 ? 1.0 : -1.0;
                    vec2 uv = vUv;
                    uv -= 0.5;
                    uv = rotation2D(floor(time * 2.0 + vSurfaceId * 100.0) * 0.06 * spinDir) * uv;
                    uv *= 1.5;
                    uv += 0.5;

                    float noise = texture2D(tCloudNoise, uv).x;

                    vec2 galaxyUv = vUv;

                    if (fract(vSurfaceId + 0.75) > 0.5) {
                        galaxyUv.x = 1.0 - galaxyUv.x;
                    }

                    float value = texture2D(tGalaxy, galaxyUv).r;
                    value = 1.0 - pow(1.0 - value, 5.0);

                    // make some planet shaped
                    if (fract(vSurfaceId + 0.2) > 0.5) {
                        value = 1.0 - clamp(length(vUv - 0.5) * 8.0, 0.0, 1.0);
                    }

                    value -= noise * mix(0.1, 0.95, fract(vSurfaceId + 0.873));

                    float alpha = step(0.25, value * uShow);

                    if (alpha < 0.9) discard;

                    float colorid = floor(vSurfaceId * 3.0);
                    vec3 color = mix(uColor1, uColor2, clamp(colorid, 0.0, 1.0));
                    color = mix(color, uColor3, clamp(colorid - 1.0, 0.0, 1.0));

                    gl_FragColor = vec4(color, alpha * mix(0.3, 0.4, vSurfaceId));
                    gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec2(0.0), 0.0);
                }
            `,
        transparent: !0,
        blending: CustomBlending,
        blendSrc: SrcAlphaFactor,
        blendSrcAlpha: ZeroFactor,
        blendDst: OneFactor,
        blendDstAlpha: OneFactor,
      }),
    )),
      (this.mesh.name = "Galaxies"),
      (this.mesh.renderOrder = 5),
      this.scene.add(this.mesh),
      this.mesh.scale.setScalar(3),
      this.isReady());
  }
  playInAnimation(e = 0) {
    createTween(this.mesh.material.uniforms.uShow, {
      from: { value: 0 },
      to: { value: 1 },
      duration: 3,
      delay: e,
      ease: "none",
    });
  }
}
const _v0$e = new Vector3(),
  depthMaterial = new MeshDepthMaterial({ depthPacking: RGBADepthPacking });
class followCSM extends DirectionalLight {
  static setOrthographicFrustum(e, i) {
    ((e.left = -i),
      (e.right = i),
      (e.top = i),
      (e.bottom = -i),
      e.updateProjectionMatrix());
  }
  constructor({
    color: e = "#ffffff",
    intensity: i = 1,
    scene: s = null,
    positionOffset: a = new Spherical(2, Math.PI * 0.2, 0),
    forwardOffset: o = 5,
    castShadow: l = !0,
    shadowMapSize: c = 2048,
    shadowSize: h = 12,
    csm: d = !0,
    csmMapSize: p = Math.min(
      Math.min(client$1.screen.w, client$1.screen.h) < 640 ? 4096 : 8192,
      webglRenderer.webgl.capabilities.maxTextureSize,
    ),
    csmBoundingSphere: f = new Sphere(new Vector3(), 1),
    csmNear: _ = 1,
    csmLODLevel: x = 1,
    cameraLayer: b = 30,
    skipCSMMeshes: T = [],
  } = {}) {
    var M;
    if ((super(e, i), !s)) throw new Error("Follow CSM light requires a scene");
    if (
      ((this.name = "followCSM"),
      (this._scene = s),
      (this._camera = this._scene.camera),
      (this._offset = new Vector3().setFromSpherical(a)),
      (this._forwardOffset = o),
      (this._shadowMapSize = c),
      (this.castShadow = l),
      (this.shadow.mapSize.width = this._shadowMapSize),
      (this.shadow.mapSize.height = this._shadowMapSize),
      followCSM.setOrthographicFrustum(this.shadow.camera, h),
      d)
    ) {
      this.csmMaps = new Array(x)
        .fill(null)
        .map(
          () =>
            new WebGLRenderTarget(p, p, {
              minFilter: NearestFilter,
              magFilter: NearestFilter,
            }),
        );
      const w = new OrthographicCamera(),
        D = new Spherical().copy(a);
      if (
        ((D.radius = Math.max(D.radius, f.radius)),
        _v0$e.setFromSpherical(D),
        (M = this._camera._followedMesh) != null && M.isWorldCharacters)
      ) {
        const N = this._camera._followedMesh._localObject;
        (_v0$e.applyQuaternion(N.quaternion),
          _v0$e.applyAxisAngle(N.up, Math.PI - N.rotationHorizontal));
      }
      (w.position.copy(f.center).add(_v0$e),
        w.lookAt(f.center),
        (w.near = _),
        (w.far = D.radius * 2 - _),
        followCSM.setOrthographicFrustum(w, D.radius),
        w.updateMatrixWorld(),
        w.layers.set(b),
        (this.csmMatrix = new Matrix4()),
        this.csmMatrix.set(
          0.5,
          0,
          0,
          0.5,
          0,
          0.5,
          0,
          0.5,
          0,
          0,
          0.5,
          0.5,
          0,
          0,
          0,
          1,
        ),
        this.csmMatrix.multiply(w.projectionMatrix),
        this.csmMatrix.multiply(w.matrixWorldInverse),
        this._scene.traverse((N) => {
          var H, F;
          ((H = N.material) != null &&
            H.isMaterial &&
            (N.visible || ((F = N.parent) != null && F.isLOD)) &&
            N.castShadow &&
            !N.isSkinnedMesh &&
            !T.some((k) => k === N) &&
            ((N.__prevMaterial = N.material),
            (N.material = N.customDepthMaterial || depthMaterial),
            N.layers.enable(b)),
            N.isLOD &&
              ((N.__prevAutoUpdate = N.autoUpdate), (N.autoUpdate = !1)));
        }));
      const R = webglRenderer.webgl.getRenderTarget(),
        P = webglRenderer.webgl.autoClear,
        U = new Color();
      webglRenderer.webgl.getClearColor(U);
      const O = webglRenderer.webgl.getClearAlpha();
      for (let N = 0; N < this.csmMaps.length; N++)
        (this._scene.traverse((H) => {
          H.isLOD && H.levels.forEach((F, k) => (F.object.visible = k === N));
        }),
          webglRenderer.webgl.setRenderTarget(this.csmMaps[N]),
          (webglRenderer.webgl.autoClear = !1),
          webglRenderer.webgl.setClearColor("#ffffff", 1),
          webglRenderer.webgl.clear(!0, !0, !1),
          webglRenderer.webgl.render(this._scene, w));
      (webglRenderer.webgl.setClearColor(U, O),
        (webglRenderer.webgl.autoClear = P),
        webglRenderer.webgl.setRenderTarget(R),
        this._scene.traverse((N) => {
          var H, F, k, W, $, Z, J, se, re, he, ee, Ie;
          if (
            (N.isLOD &&
              ((N.autoUpdate = N.__prevAutoUpdate), delete N.__prevAutoUpdate),
            !!((H = N.material) != null && H.isMaterial))
          ) {
            if (
              (N.__prevMaterial &&
                ((N.material = N.__prevMaterial), delete N.__prevMaterial),
              N.layers.test(b) && N.layers.disable(b),
              (k = (F = N.material) == null ? void 0 : F.uniforms) != null &&
                k.csmMap)
            )
              if (N.parent.isLOD) {
                const Te = N.parent.levels.findIndex((Ue) => Ue.object === N);
                Te > -1 &&
                  (N.material.uniforms.csmMap.value =
                    this.csmMaps[this.csmMaps.length > Te ? Te : 0].texture);
              } else N.material.uniforms.csmMap.value = this.csmMaps[0].texture;
            ((Z =
              ($ = (W = N.material) == null ? void 0 : W.uniforms) == null
                ? void 0
                : $.csmMatrix) != null &&
              Z.value &&
              N.material.uniforms.csmMatrix.value.copy(this.csmMatrix),
              (re =
                (se = (J = N.material) == null ? void 0 : J.uniforms) == null
                  ? void 0
                  : se.csmOptions) != null &&
                re.value &&
                N.material.uniforms.csmOptions.value.set(p, 1, h * 0.75, h),
              (Ie =
                (ee = (he = N.material) == null ? void 0 : he.uniforms) == null
                  ? void 0
                  : ee.csmTarget) != null &&
                Ie.value &&
                (N.material.uniforms.csmTarget.value = this.target.position));
          }
        }));
    }
  }
  updateMatrixWorld(e) {
    var i, s, a, o, l;
    if (!miscutils.hasRunThisFrame(this)) {
      if (
        (this.target.position.copy(this._camera.target),
        this.target.position.addScaledVector(
          _v0$e
            .copy(this._camera.target)
            .sub(this._camera.position)
            .normalize(),
          this._forwardOffset,
        ),
        this.target.updateMatrixWorld(),
        (i = this._camera._followedMesh) != null && i.isWorldCharacters)
      ) {
        const c = this._camera._followedMesh._localObject;
        (_v0$e.copy(this._offset).applyQuaternion(c.quaternion),
          _v0$e.applyAxisAngle(c.up, Math.PI - c.rotationHorizontal),
          this.position.copy(this.target.position).add(_v0$e),
          this.up.copy(c.up),
          this.shadow.camera.up.copy(c.up));
      } else this.position.copy(this.target.position).add(this._offset);
      global$1.adaptiveDPR &&
        (global$1.adaptiveDPR.multiplier < 0.9
          ? this.shadow.mapSize.width > this._shadowMapSize * 0.5 &&
            ((this.shadow.mapSize.width = this._shadowMapSize * 0.5),
            (this.shadow.mapSize.height = this._shadowMapSize * 0.5),
            (a = (s = this.shadow.map) == null ? void 0 : s.dispose) == null ||
              a.call(s),
            (this.shadow.map = null))
          : this.shadow.mapSize.width < this._shadowMapSize &&
            ((this.shadow.mapSize.width = this._shadowMapSize),
            (this.shadow.mapSize.height = this._shadowMapSize),
            (l = (o = this.shadow.map) == null ? void 0 : o.dispose) == null ||
              l.call(o),
            (this.shadow.map = null)));
    }
    super.updateMatrixWorld(e);
  }
  dispose() {
    var e;
    ((e = this.csmMaps) == null || e.forEach((i) => i.dispose()),
      super.dispose());
  }
}
function followCamera(r) {
  var e, i, s, a, o, l, ws, Ha, Qa, p;
  return (
    (p = class extends r {
      constructor() {
        super();
        oe(this, l);
        oe(this, e, new Vector3());
        oe(this, i, new Vector3());
        oe(this, s, new Vector3());
        oe(this, a, new Spherical());
        oe(this, o, new Spherical());
        ((this.isFollowCamera = !0),
          this.displacement.position.set(-0.075, -0.05),
          (this._sphericalCameraPosition = new Spherical()),
          (this._spherical = new Spherical()),
          (this._sphericalTarget = new Spherical()),
          (this._sphericalVerticalMinLimit = Math.PI * 0.25),
          (this._sphericalVerticalMaxLimit = Math.PI * 0.75),
          (this._followedMesh = void 0),
          (this._followedMeshPhi = Math.PI * 0.5),
          (this._followedMeshDistance = 1),
          (this._followedMeshOffset = new Vector3()),
          (this._followedMeshOffsetDistance = 0),
          (this._followedMeshOffsetTarget = new Vector3()),
          (this._followedMeshTarget = new Vector3()),
          (this._cameraCollisions = !0),
          (this._cameraCollisionsMinDistance = 0.75),
          (this._cameraCollisionsIncrement = 0.05),
          (this._cameraCollisionsMaxIterations = 10),
          (this._cameraTargetLocalLerp = 0.0125),
          (this._cameraTargetWorldLerp = 0.175),
          (this._cameraRotationLerp = 0.03),
          (this._cameraSphericalRotationLerp = 0.075),
          (this._cameraSphericalRotationFastLerp = 0.3),
          (this._cameraSphericalRadiusLerp = 0.035),
          (this._cameraSphericalRadiusCollisionsLerp = 0.35),
          (this._cameraAutomaticCenteringActiveLerp = 0.1),
          (this._cameraAutomaticCenteringInactiveLerp = 0.0125),
          (this._disableAutomaticCentering = !1),
          (this._automaticCenteringAmount = 1),
          (this._cameraInactiveMultiplier = 0.025),
          (this.additionalSpherical = new Spherical(0, 0, 0)),
          (this.overwriteSpherical = new Spherical(1, Math.PI * 0.5, 0)),
          (this.overwriteTarget = new Vector3()),
          (this.overwriteAmount = 0));
      }
      follow({
        mesh: _ = null,
        relativeCameraPosition: x = new Vector3(0, 2, 5.75),
        relativeCameraOffset: b = new Vector3(0, 1, 0.5),
      } = {}) {
        if (!_ || !_._localObject)
          throw new Error("follow camera needs a mesh character");
        ((this._followedMesh = _),
          this.setOffset(b.toArray()),
          L(this, a).setFromVector3(x),
          (L(this, a).phi = math.clamp(
            L(this, a).phi,
            this._sphericalVerticalMinLimit,
            this._sphericalVerticalMaxLimit,
          )),
          (this._followedMeshPhi = L(this, a).phi),
          (this._followedMeshDistance = L(this, a).radius),
          this._spherical.copy(L(this, a)),
          (this._spherical.theta = math.getShortestRotationAngle(
            this._spherical.theta,
            this._followedMesh._localObject.rotationHorizontal,
          )),
          this._sphericalTarget.copy(this._spherical),
          Ee(this, l, ws).call(this, {
            local: this._followedMesh._localObject,
            spherical: this._spherical,
            position: this.baseTarget,
            temp: L(this, e),
            target: this.basePosition,
          }),
          this.baseUp.copy(this._followedMesh._localObject.up));
      }
      _update() {
        if (this._followedMesh) {
          const _ = this._followedMesh._localObject,
            x = this._followedMesh._collisionPhysics,
            b = math.lerpCoefFPS(this._cameraTargetLocalLerp),
            T = math.lerpCoefFPS(this._cameraTargetWorldLerp);
          (Ee(this, l, Ha).call(this, L(this, e)),
            L(this, e).add(_.position),
            L(this, i)
              .copy(this._followedMeshOffset)
              .applyQuaternion(_.quaternion),
            x._rayCaster.set(
              L(this, e),
              L(this, s).copy(L(this, i)).normalize(),
            ));
          const M = x._rayCaster.intersectObject(x._collider)[0];
          (M &&
            M.distance < this._followedMeshOffsetDistance &&
            L(this, i).set(0, 0, 0),
            this._sphericalTarget.radius < this._followedMeshDistance * 0.75 &&
              L(this, i).set(0, 0, 0),
            this._followedMeshOffsetTarget.lerp(L(this, i), b),
            this._followedMeshTarget.lerp(
              L(this, e).add(this._followedMeshOffsetTarget),
              T,
            ),
            this.baseTarget.lerpVectors(
              this._followedMeshTarget,
              this.overwriteTarget,
              this.overwriteAmount,
            ),
            L(this, e).setFromSpherical(this._spherical).setY(0).normalize(),
            L(this, i)
              .set(0, 0, -1)
              .applyAxisAngle(L(this, s).set(0, 1, 0), _.rotationHorizontal));
          const w = math.fit(L(this, e).dot(L(this, i)), 1, 0, 0, 1),
            D = x._isMoving ? w : this._cameraInactiveMultiplier,
            R = math.getShortestRotationAngle(
              this._sphericalTarget.theta,
              _.rotationHorizontal,
            );
          let P = 1,
            U = 1;
          if (this._followedMesh._controlMode !== "automatic") {
            const F = this._followedMesh._controls,
              k =
                F._isLeftMousePressed === !1 &&
                F._touchCameraFinger === -1 &&
                F._gamepadMovingCamera === !1;
            ((P = k ? this._followedMesh._controlAutomaticInfluence : 0),
              (U = k
                ? this._cameraAutomaticCenteringInactiveLerp
                : this._cameraAutomaticCenteringActiveLerp));
          }
          ((this._automaticCenteringAmount = this._disableAutomaticCentering
            ? 0
            : math.lerp(
                this._automaticCenteringAmount,
                P,
                math.lerpCoefFPS(U),
              )),
            (this._sphericalTarget.theta = math.lerp(
              this._sphericalTarget.theta,
              R,
              math.lerpCoefFPS(
                this._cameraRotationLerp * D * this._automaticCenteringAmount,
              ),
            )),
            (this._sphericalTarget.phi = math.lerp(
              this._sphericalTarget.phi,
              this._followedMeshPhi,
              math.lerpCoefFPS(
                this._cameraRotationLerp * this._automaticCenteringAmount,
              ),
            )));
          let O = this._sphericalTarget.radius;
          if (this._cameraCollisions && x._collider) {
            let F = !1;
            Ee(this, l, ws).call(this, {
              local: _,
              spherical: this._sphericalTarget,
              position: this.baseTarget,
              temp: L(this, e),
              target: L(this, i),
            });
            const k =
              this._sphericalTarget.radius - L(this, i).distanceTo(_.position);
            (L(this, a).copy(this._sphericalTarget),
              x._rayCaster.set(
                this.baseTarget,
                L(this, s).subVectors(L(this, i), this.baseTarget).normalize(),
              ));
            const W = x._rayCaster.intersectObject(x._collider);
            W.length > 0 &&
              W[0].distance < this._followedMeshDistance &&
              W[0].distance > k &&
              !Ee(this, l, Qa).call(this, W[0]) &&
              ((L(this, a).radius = Math.max(
                this._followedMeshOffsetDistance,
                W[0].distance * 0.9,
              )),
              (F = !0));
            const $ =
              this._followedMeshDistance * this._cameraCollisionsIncrement;
            let Z = 0;
            for (
              ;
              L(this, a).radius > this._followedMeshOffsetDistance &&
              Z < this._cameraCollisionsMaxIterations;
            ) {
              Ee(this, l, ws).call(this, {
                local: _,
                spherical: L(this, a),
                position: this.baseTarget,
                temp: L(this, e),
                target: L(this, i),
              });
              const J = x._geometry.boundsTree.closestPointToPoint(
                L(this, i),
                void 0,
                0,
                this._cameraCollisionsMinDistance,
              );
              if (
                J &&
                J.distance < this._cameraCollisionsMinDistance &&
                !Ee(this, l, Qa).call(this, J)
              )
                ((L(this, a).radius = Math.max(
                  this._followedMeshOffsetDistance,
                  L(this, a).radius - $,
                )),
                  Z++,
                  (F = !0));
              else break;
            }
            F
              ? (O = L(this, a).radius)
              : (O = Math.min(
                  this._followedMeshDistance,
                  L(this, a).radius + $ * renderInfo.ratio,
                ));
          } else O = this._followedMeshDistance;
          ((this._sphericalTarget.radius = math.lerpFPS(
            this._sphericalTarget.radius,
            O,
            this._cameraSphericalRadiusCollisionsLerp,
          )),
            (L(this, a).radius =
              this._sphericalTarget.radius + this.additionalSpherical.radius),
            (L(this, a).phi =
              this._sphericalTarget.phi + this.additionalSpherical.phi),
            (L(this, a).theta =
              this._sphericalTarget.theta + this.additionalSpherical.theta),
            L(this, a).makeSafe());
          const N = math.lerpCoefFPS(
              this._followedMesh._controlMode === "automatic"
                ? this._cameraSphericalRotationLerp
                : this._cameraSphericalRotationFastLerp,
            ),
            H = math.lerpCoefFPS(this._cameraSphericalRadiusLerp);
          ((this._spherical.phi = math.lerp(
            this._spherical.phi,
            L(this, a).phi,
            N,
          )),
            (this._spherical.theta = math.lerp(
              this._spherical.theta,
              L(this, a).theta,
              N,
            )),
            (this._spherical.radius = math.lerp(
              this._spherical.radius,
              L(this, a).radius,
              H,
            )),
            (L(this, o).radius = math.lerp(
              this._spherical.radius,
              this.overwriteSpherical.radius,
              this.overwriteAmount,
            )),
            (L(this, o).phi = math.lerp(
              this._spherical.phi,
              this.overwriteSpherical.phi,
              this.overwriteAmount,
            )),
            (L(this, o).theta = math.lerp(
              this._spherical.theta,
              this.overwriteSpherical.theta,
              this.overwriteAmount,
            )),
            L(this, o).makeSafe(),
            Ee(this, l, ws).call(this, {
              local: _,
              spherical: L(this, o),
              position: this.baseTarget,
              temp: L(this, e),
              target: this.basePosition,
            }),
            this.baseUp.copy(_.up));
        }
        super._update();
      }
      setOffset(_ = [0, 0, 0], x = !0) {
        (Ee(this, l, Ha).call(this, L(this, e)),
          L(this, e).add(this._followedMesh._localObject.position),
          this._followedMeshOffset.fromArray(_),
          (this._followedMeshOffsetDistance =
            this._followedMeshOffset.length()),
          x &&
            (this._followedMeshOffsetTarget
              .copy(this._followedMeshOffset)
              .applyQuaternion(this._followedMesh._localObject.quaternion),
            this._followedMeshTarget
              .copy(this._followedMeshOffsetTarget)
              .add(L(this, e)),
            this.baseTarget.copy(this._followedMeshTarget)));
      }
      setFollowOverwrite({
        phi: _ = Math.PI * 0.5,
        theta: x = 0,
        radius: b = 1,
        target: T = [0, 0, 0],
      } = {}) {
        (this.overwriteSpherical.set(
          b,
          _,
          math.getShortestRotationAngle(this._spherical.theta, x),
        ),
          this.overwriteTarget.fromArray(T));
      }
    }),
    (e = new WeakMap()),
    (i = new WeakMap()),
    (s = new WeakMap()),
    (a = new WeakMap()),
    (o = new WeakMap()),
    (l = new WeakSet()),
    (ws = function ({
      local: _,
      spherical: x,
      position: b,
      temp: T,
      target: M,
    } = {}) {
      (T.setFromSpherical(x).applyQuaternion(_.quaternion),
        T.applyAxisAngle(_.up, Math.PI - _.rotationHorizontal),
        M.copy(b).add(T));
    }),
    (Ha = function (_) {
      (_.copy(
        this._followedMesh._collisionPhysics._charactersCapsule.segment.end,
      ),
        (_.y += this._followedMesh._collisionPhysics._charactersCapsule.radius),
        _.applyQuaternion(this._followedMesh._localObject.quaternion));
    }),
    (Qa = function (_) {
      var D;
      if (!_ || typeof _.faceIndex != "number") return !1;
      const x = (D = this._followedMesh) == null ? void 0 : D._collisionPhysics;
      if (!x || !x._collider || !x._colliderMesh) return !1;
      const b = x._collider.geometry,
        T = x._colliderMesh.geometry;
      if (!T.attributes.skipcollision) return !1;
      const M = b.getIndex(),
        w = M ? M.array[_.faceIndex * 3] : _.faceIndex * 3;
      return T.attributes.skipcollision.array[w] > 0;
    }),
    p
  );
}
function followCamera$1(r = "perspective") {
  const e = baseCamera(r),
    i = followCamera(e);
  return new i();
}
const CENTER = 0,
  AVERAGE = 1,
  SAH = 2,
  CONTAINED = 2,
  TRIANGLE_INTERSECT_COST = 1.25,
  TRAVERSAL_COST = 1,
  BYTES_PER_NODE = 6 * 4 + 4 + 4,
  IS_LEAFNODE_FLAG = 65535,
  FLOAT32_EPSILON = Math.pow(2, -24),
  SKIP_GENERATION = Symbol("SKIP_GENERATION");
function getVertexCount(r) {
  return r.index ? r.index.count : r.attributes.position.count;
}
function getTriCount(r) {
  return getVertexCount(r) / 3;
}
function getIndexArray(r, e = ArrayBuffer) {
  return r > 65535
    ? new Uint32Array(new e(4 * r))
    : new Uint16Array(new e(2 * r));
}
function ensureIndex(r, e) {
  if (!r.index) {
    const i = r.attributes.position.count,
      s = e.useSharedArrayBuffer ? SharedArrayBuffer : ArrayBuffer,
      a = getIndexArray(i, s);
    r.setIndex(new BufferAttribute(a, 1));
    for (let o = 0; o < i; o++) a[o] = o;
  }
}
function getFullGeometryRange(r, e) {
  const i = getTriCount(r),
    s = e || r.drawRange,
    a = s.start / 3,
    o = (s.start + s.count) / 3,
    l = Math.max(0, a),
    c = Math.min(i, o) - l;
  return [{ offset: Math.floor(l), count: Math.floor(c) }];
}
function getRootIndexRanges(r, e) {
  if (!r.groups || !r.groups.length) return getFullGeometryRange(r, e);
  const i = [],
    s = new Set(),
    a = e || r.drawRange,
    o = a.start / 3,
    l = (a.start + a.count) / 3;
  for (const h of r.groups) {
    const d = h.start / 3,
      p = (h.start + h.count) / 3;
    (s.add(Math.max(o, d)), s.add(Math.min(l, p)));
  }
  const c = Array.from(s.values()).sort((h, d) => h - d);
  for (let h = 0; h < c.length - 1; h++) {
    const d = c[h],
      p = c[h + 1];
    i.push({ offset: Math.floor(d), count: Math.floor(p - d) });
  }
  return i;
}
function hasGroupGaps(r, e) {
  const i = getTriCount(r),
    s = getRootIndexRanges(r, e).sort((l, c) => l.offset - c.offset),
    a = s[s.length - 1];
  a.count = Math.min(i - a.offset, a.count);
  let o = 0;
  return (s.forEach(({ count: l }) => (o += l)), i !== o);
}
function getBounds(r, e, i, s, a) {
  let o = 1 / 0,
    l = 1 / 0,
    c = 1 / 0,
    h = -1 / 0,
    d = -1 / 0,
    p = -1 / 0,
    f = 1 / 0,
    _ = 1 / 0,
    x = 1 / 0,
    b = -1 / 0,
    T = -1 / 0,
    M = -1 / 0;
  for (let w = e * 6, D = (e + i) * 6; w < D; w += 6) {
    const R = r[w + 0],
      P = r[w + 1],
      U = R - P,
      O = R + P;
    (U < o && (o = U), O > h && (h = O), R < f && (f = R), R > b && (b = R));
    const N = r[w + 2],
      H = r[w + 3],
      F = N - H,
      k = N + H;
    (F < l && (l = F), k > d && (d = k), N < _ && (_ = N), N > T && (T = N));
    const W = r[w + 4],
      $ = r[w + 5],
      Z = W - $,
      J = W + $;
    (Z < c && (c = Z), J > p && (p = J), W < x && (x = W), W > M && (M = W));
  }
  ((s[0] = o),
    (s[1] = l),
    (s[2] = c),
    (s[3] = h),
    (s[4] = d),
    (s[5] = p),
    (a[0] = f),
    (a[1] = _),
    (a[2] = x),
    (a[3] = b),
    (a[4] = T),
    (a[5] = M));
}
function computeTriangleBounds(r, e = null, i = null, s = null) {
  const a = r.attributes.position,
    o = r.index ? r.index.array : null,
    l = getTriCount(r),
    c = a.normalized;
  let h;
  e === null
    ? ((h = new Float32Array(l * 6)), (i = 0), (s = l))
    : ((h = e), (i = i || 0), (s = s || l));
  const d = a.array,
    p = a.offset || 0;
  let f = 3;
  a.isInterleavedBufferAttribute && (f = a.data.stride);
  const _ = ["getX", "getY", "getZ"];
  for (let x = i; x < i + s; x++) {
    const b = x * 3,
      T = x * 6;
    let M = b + 0,
      w = b + 1,
      D = b + 2;
    (o && ((M = o[M]), (w = o[w]), (D = o[D])),
      c || ((M = M * f + p), (w = w * f + p), (D = D * f + p)));
    for (let R = 0; R < 3; R++) {
      let P, U, O;
      c
        ? ((P = a[_[R]](M)), (U = a[_[R]](w)), (O = a[_[R]](D)))
        : ((P = d[M + R]), (U = d[w + R]), (O = d[D + R]));
      let N = P;
      (U < N && (N = U), O < N && (N = O));
      let H = P;
      (U > H && (H = U), O > H && (H = O));
      const F = (H - N) / 2,
        k = R * 2;
      ((h[T + k + 0] = N + F),
        (h[T + k + 1] = F + (Math.abs(N) + F) * FLOAT32_EPSILON));
    }
  }
  return h;
}
function arrayToBox(r, e, i) {
  return (
    (i.min.x = e[r]),
    (i.min.y = e[r + 1]),
    (i.min.z = e[r + 2]),
    (i.max.x = e[r + 3]),
    (i.max.y = e[r + 4]),
    (i.max.z = e[r + 5]),
    i
  );
}
function getLongestEdgeIndex(r) {
  let e = -1,
    i = -1 / 0;
  for (let s = 0; s < 3; s++) {
    const a = r[s + 3] - r[s];
    a > i && ((i = a), (e = s));
  }
  return e;
}
function copyBounds(r, e) {
  e.set(r);
}
function unionBounds(r, e, i) {
  let s, a;
  for (let o = 0; o < 3; o++) {
    const l = o + 3;
    ((s = r[o]),
      (a = e[o]),
      (i[o] = s < a ? s : a),
      (s = r[l]),
      (a = e[l]),
      (i[l] = s > a ? s : a));
  }
}
function expandByTriangleBounds(r, e, i) {
  for (let s = 0; s < 3; s++) {
    const a = e[r + 2 * s],
      o = e[r + 2 * s + 1],
      l = a - o,
      c = a + o;
    (l < i[s] && (i[s] = l), c > i[s + 3] && (i[s + 3] = c));
  }
}
function computeSurfaceArea(r) {
  const e = r[3] - r[0],
    i = r[4] - r[1],
    s = r[5] - r[2];
  return 2 * (e * i + i * s + s * e);
}
const BIN_COUNT = 32,
  binsSort = (r, e) => r.candidate - e.candidate,
  sahBins = new Array(BIN_COUNT)
    .fill()
    .map(() => ({
      count: 0,
      bounds: new Float32Array(6),
      rightCacheBounds: new Float32Array(6),
      leftCacheBounds: new Float32Array(6),
      candidate: 0,
    })),
  leftBounds = new Float32Array(6);
function getOptimalSplit(r, e, i, s, a, o) {
  let l = -1,
    c = 0;
  if (o === CENTER)
    ((l = getLongestEdgeIndex(e)), l !== -1 && (c = (e[l] + e[l + 3]) / 2));
  else if (o === AVERAGE)
    ((l = getLongestEdgeIndex(r)), l !== -1 && (c = getAverage(i, s, a, l)));
  else if (o === SAH) {
    const h = computeSurfaceArea(r);
    let d = TRIANGLE_INTERSECT_COST * a;
    const p = s * 6,
      f = (s + a) * 6;
    for (let _ = 0; _ < 3; _++) {
      const x = e[_],
        M = (e[_ + 3] - x) / BIN_COUNT;
      if (a < BIN_COUNT / 4) {
        const w = [...sahBins];
        w.length = a;
        let D = 0;
        for (let P = p; P < f; P += 6, D++) {
          const U = w[D];
          ((U.candidate = i[P + 2 * _]), (U.count = 0));
          const { bounds: O, leftCacheBounds: N, rightCacheBounds: H } = U;
          for (let F = 0; F < 3; F++)
            ((H[F] = 1 / 0),
              (H[F + 3] = -1 / 0),
              (N[F] = 1 / 0),
              (N[F + 3] = -1 / 0),
              (O[F] = 1 / 0),
              (O[F + 3] = -1 / 0));
          expandByTriangleBounds(P, i, O);
        }
        w.sort(binsSort);
        let R = a;
        for (let P = 0; P < R; P++) {
          const U = w[P];
          for (; P + 1 < R && w[P + 1].candidate === U.candidate;)
            (w.splice(P + 1, 1), R--);
        }
        for (let P = p; P < f; P += 6) {
          const U = i[P + 2 * _];
          for (let O = 0; O < R; O++) {
            const N = w[O];
            U >= N.candidate
              ? expandByTriangleBounds(P, i, N.rightCacheBounds)
              : (expandByTriangleBounds(P, i, N.leftCacheBounds), N.count++);
          }
        }
        for (let P = 0; P < R; P++) {
          const U = w[P],
            O = U.count,
            N = a - U.count,
            H = U.leftCacheBounds,
            F = U.rightCacheBounds;
          let k = 0;
          O !== 0 && (k = computeSurfaceArea(H) / h);
          let W = 0;
          N !== 0 && (W = computeSurfaceArea(F) / h);
          const $ = TRAVERSAL_COST + TRIANGLE_INTERSECT_COST * (k * O + W * N);
          $ < d && ((l = _), (d = $), (c = U.candidate));
        }
      } else {
        for (let R = 0; R < BIN_COUNT; R++) {
          const P = sahBins[R];
          ((P.count = 0), (P.candidate = x + M + R * M));
          const U = P.bounds;
          for (let O = 0; O < 3; O++) ((U[O] = 1 / 0), (U[O + 3] = -1 / 0));
        }
        for (let R = p; R < f; R += 6) {
          let O = ~~((i[R + 2 * _] - x) / M);
          O >= BIN_COUNT && (O = BIN_COUNT - 1);
          const N = sahBins[O];
          (N.count++, expandByTriangleBounds(R, i, N.bounds));
        }
        const w = sahBins[BIN_COUNT - 1];
        copyBounds(w.bounds, w.rightCacheBounds);
        for (let R = BIN_COUNT - 2; R >= 0; R--) {
          const P = sahBins[R],
            U = sahBins[R + 1];
          unionBounds(P.bounds, U.rightCacheBounds, P.rightCacheBounds);
        }
        let D = 0;
        for (let R = 0; R < BIN_COUNT - 1; R++) {
          const P = sahBins[R],
            U = P.count,
            O = P.bounds,
            H = sahBins[R + 1].rightCacheBounds;
          (U !== 0 &&
            (D === 0
              ? copyBounds(O, leftBounds)
              : unionBounds(O, leftBounds, leftBounds)),
            (D += U));
          let F = 0,
            k = 0;
          D !== 0 && (F = computeSurfaceArea(leftBounds) / h);
          const W = a - D;
          W !== 0 && (k = computeSurfaceArea(H) / h);
          const $ = TRAVERSAL_COST + TRIANGLE_INTERSECT_COST * (F * D + k * W);
          $ < d && ((l = _), (d = $), (c = P.candidate));
        }
      }
    }
  } else console.warn(`MeshBVH: Invalid build strategy value ${o} used.`);
  return { axis: l, pos: c };
}
function getAverage(r, e, i, s) {
  let a = 0;
  for (let o = e, l = e + i; o < l; o++) a += r[o * 6 + s * 2];
  return a / i;
}
class MeshBVHNode {
  constructor() {
    this.boundingData = new Float32Array(6);
  }
}
function partition(r, e, i, s, a, o) {
  let l = s,
    c = s + a - 1;
  const h = o.pos,
    d = o.axis * 2;
  for (;;) {
    for (; l <= c && i[l * 6 + d] < h;) l++;
    for (; l <= c && i[c * 6 + d] >= h;) c--;
    if (l < c) {
      for (let p = 0; p < 3; p++) {
        let f = e[l * 3 + p];
        ((e[l * 3 + p] = e[c * 3 + p]), (e[c * 3 + p] = f));
      }
      for (let p = 0; p < 6; p++) {
        let f = i[l * 6 + p];
        ((i[l * 6 + p] = i[c * 6 + p]), (i[c * 6 + p] = f));
      }
      (l++, c--);
    } else return l;
  }
}
function partition_indirect(r, e, i, s, a, o) {
  let l = s,
    c = s + a - 1;
  const h = o.pos,
    d = o.axis * 2;
  for (;;) {
    for (; l <= c && i[l * 6 + d] < h;) l++;
    for (; l <= c && i[c * 6 + d] >= h;) c--;
    if (l < c) {
      let p = r[l];
      ((r[l] = r[c]), (r[c] = p));
      for (let f = 0; f < 6; f++) {
        let _ = i[l * 6 + f];
        ((i[l * 6 + f] = i[c * 6 + f]), (i[c * 6 + f] = _));
      }
      (l++, c--);
    } else return l;
  }
}
function IS_LEAF(r, e) {
  return e[r + 15] === 65535;
}
function OFFSET(r, e) {
  return e[r + 6];
}
function COUNT(r, e) {
  return e[r + 14];
}
function LEFT_NODE(r) {
  return r + 8;
}
function RIGHT_NODE(r, e) {
  return e[r + 6];
}
function SPLIT_AXIS(r, e) {
  return e[r + 7];
}
function BOUNDING_DATA_INDEX(r) {
  return r;
}
let float32Array, uint32Array, uint16Array, uint8Array;
const MAX_POINTER = Math.pow(2, 32);
function countNodes(r) {
  return "count" in r ? 1 : 1 + countNodes(r.left) + countNodes(r.right);
}
function populateBuffer(r, e, i) {
  return (
    (float32Array = new Float32Array(i)),
    (uint32Array = new Uint32Array(i)),
    (uint16Array = new Uint16Array(i)),
    (uint8Array = new Uint8Array(i)),
    _populateBuffer(r, e)
  );
}
function _populateBuffer(r, e) {
  const i = r / 4,
    s = r / 2,
    a = "count" in e,
    o = e.boundingData;
  for (let l = 0; l < 6; l++) float32Array[i + l] = o[l];
  if (a)
    if (e.buffer) {
      const l = e.buffer;
      uint8Array.set(new Uint8Array(l), r);
      for (let c = r, h = r + l.byteLength; c < h; c += BYTES_PER_NODE) {
        const d = c / 2;
        IS_LEAF(d, uint16Array) || (uint32Array[c / 4 + 6] += i);
      }
      return r + l.byteLength;
    } else {
      const l = e.offset,
        c = e.count;
      return (
        (uint32Array[i + 6] = l),
        (uint16Array[s + 14] = c),
        (uint16Array[s + 15] = IS_LEAFNODE_FLAG),
        r + BYTES_PER_NODE
      );
    }
  else {
    const l = e.left,
      c = e.right,
      h = e.splitAxis;
    let d;
    if (((d = _populateBuffer(r + BYTES_PER_NODE, l)), d / 4 > MAX_POINTER))
      throw new Error(
        "MeshBVH: Cannot store child pointer greater than 32 bits.",
      );
    return (
      (uint32Array[i + 6] = d / 4),
      (d = _populateBuffer(d, c)),
      (uint32Array[i + 7] = h),
      d
    );
  }
}
function generateIndirectBuffer(r, e) {
  const i = (r.index ? r.index.count : r.attributes.position.count) / 3,
    s = i > 2 ** 16,
    a = s ? 4 : 2,
    o = e ? new SharedArrayBuffer(i * a) : new ArrayBuffer(i * a),
    l = s ? new Uint32Array(o) : new Uint16Array(o);
  for (let c = 0, h = l.length; c < h; c++) l[c] = c;
  return l;
}
function buildTree(r, e, i, s, a) {
  const {
      maxDepth: o,
      verbose: l,
      maxLeafTris: c,
      strategy: h,
      onProgress: d,
      indirect: p,
    } = a,
    f = r._indirectBuffer,
    _ = r.geometry,
    x = _.index ? _.index.array : null,
    b = p ? partition_indirect : partition,
    T = getTriCount(_),
    M = new Float32Array(6);
  let w = !1;
  const D = new MeshBVHNode();
  return (getBounds(e, i, s, D.boundingData, M), P(D, i, s, M), D);
  function R(U) {
    d && d(U / T);
  }
  function P(U, O, N, H = null, F = 0) {
    if (
      (!w &&
        F >= o &&
        ((w = !0),
        l &&
          (console.warn(
            `MeshBVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`,
          ),
          console.warn(_))),
      N <= c || F >= o)
    )
      return (R(O + N), (U.offset = O), (U.count = N), U);
    const k = getOptimalSplit(U.boundingData, H, e, O, N, h);
    if (k.axis === -1) return (R(O + N), (U.offset = O), (U.count = N), U);
    const W = b(f, x, e, O, N, k);
    if (W === O || W === O + N) (R(O + N), (U.offset = O), (U.count = N));
    else {
      U.splitAxis = k.axis;
      const $ = new MeshBVHNode(),
        Z = O,
        J = W - O;
      ((U.left = $),
        getBounds(e, Z, J, $.boundingData, M),
        P($, Z, J, M, F + 1));
      const se = new MeshBVHNode(),
        re = W,
        he = N - J;
      ((U.right = se),
        getBounds(e, re, he, se.boundingData, M),
        P(se, re, he, M, F + 1));
    }
    return U;
  }
}
function buildPackedTree(r, e) {
  const i = r.geometry;
  (e.indirect &&
    ((r._indirectBuffer = generateIndirectBuffer(i, e.useSharedArrayBuffer)),
    hasGroupGaps(i, e.range) &&
      !e.verbose &&
      console.warn(
        'MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.',
      )),
    r._indirectBuffer || ensureIndex(i, e));
  const s = e.useSharedArrayBuffer ? SharedArrayBuffer : ArrayBuffer,
    a = computeTriangleBounds(i),
    o = e.indirect
      ? getFullGeometryRange(i, e.range)
      : getRootIndexRanges(i, e.range);
  r._roots = o.map((l) => {
    const c = buildTree(r, a, l.offset, l.count, e),
      h = countNodes(c),
      d = new s(BYTES_PER_NODE * h);
    return (populateBuffer(0, c, d), d);
  });
}
class SeparatingAxisBounds {
  constructor() {
    ((this.min = 1 / 0), (this.max = -1 / 0));
  }
  setFromPointsField(e, i) {
    let s = 1 / 0,
      a = -1 / 0;
    for (let o = 0, l = e.length; o < l; o++) {
      const h = e[o][i];
      ((s = h < s ? h : s), (a = h > a ? h : a));
    }
    ((this.min = s), (this.max = a));
  }
  setFromPoints(e, i) {
    let s = 1 / 0,
      a = -1 / 0;
    for (let o = 0, l = i.length; o < l; o++) {
      const c = i[o],
        h = e.dot(c);
      ((s = h < s ? h : s), (a = h > a ? h : a));
    }
    ((this.min = s), (this.max = a));
  }
  isSeparated(e) {
    return this.min > e.max || e.min > this.max;
  }
}
SeparatingAxisBounds.prototype.setFromBox = (function () {
  const r = new Vector3();
  return function (i, s) {
    const a = s.min,
      o = s.max;
    let l = 1 / 0,
      c = -1 / 0;
    for (let h = 0; h <= 1; h++)
      for (let d = 0; d <= 1; d++)
        for (let p = 0; p <= 1; p++) {
          ((r.x = a.x * h + o.x * (1 - h)),
            (r.y = a.y * d + o.y * (1 - d)),
            (r.z = a.z * p + o.z * (1 - p)));
          const f = i.dot(r);
          ((l = Math.min(f, l)), (c = Math.max(f, c)));
        }
    ((this.min = l), (this.max = c));
  };
})();
const closestPointLineToLine = (function () {
    const r = new Vector3(),
      e = new Vector3(),
      i = new Vector3();
    return function (a, o, l) {
      const c = a.start,
        h = r,
        d = o.start,
        p = e;
      (i.subVectors(c, d),
        r.subVectors(a.end, a.start),
        e.subVectors(o.end, o.start));
      const f = i.dot(p),
        _ = p.dot(h),
        x = p.dot(p),
        b = i.dot(h),
        M = h.dot(h) * x - _ * _;
      let w, D;
      (M !== 0 ? (w = (f * _ - b * x) / M) : (w = 0),
        (D = (f + w * _) / x),
        (l.x = w),
        (l.y = D));
    };
  })(),
  closestPointsSegmentToSegment = (function () {
    const r = new Vector2(),
      e = new Vector3(),
      i = new Vector3();
    return function (a, o, l, c) {
      closestPointLineToLine(a, o, r);
      let h = r.x,
        d = r.y;
      if (h >= 0 && h <= 1 && d >= 0 && d <= 1) {
        (a.at(h, l), o.at(d, c));
        return;
      } else if (h >= 0 && h <= 1) {
        (d < 0 ? o.at(0, c) : o.at(1, c), a.closestPointToPoint(c, !0, l));
        return;
      } else if (d >= 0 && d <= 1) {
        (h < 0 ? a.at(0, l) : a.at(1, l), o.closestPointToPoint(l, !0, c));
        return;
      } else {
        let p;
        h < 0 ? (p = a.start) : (p = a.end);
        let f;
        d < 0 ? (f = o.start) : (f = o.end);
        const _ = e,
          x = i;
        if (
          (a.closestPointToPoint(f, !0, e),
          o.closestPointToPoint(p, !0, i),
          _.distanceToSquared(f) <= x.distanceToSquared(p))
        ) {
          (l.copy(_), c.copy(f));
          return;
        } else {
          (l.copy(p), c.copy(x));
          return;
        }
      }
    };
  })(),
  sphereIntersectTriangle = (function () {
    const r = new Vector3(),
      e = new Vector3(),
      i = new Plane(),
      s = new Line3();
    return function (o, l) {
      const { radius: c, center: h } = o,
        { a: d, b: p, c: f } = l;
      if (
        ((s.start = d),
        (s.end = p),
        s.closestPointToPoint(h, !0, r).distanceTo(h) <= c ||
          ((s.start = d),
          (s.end = f),
          s.closestPointToPoint(h, !0, r).distanceTo(h) <= c) ||
          ((s.start = p),
          (s.end = f),
          s.closestPointToPoint(h, !0, r).distanceTo(h) <= c))
      )
        return !0;
      const T = l.getPlane(i);
      if (Math.abs(T.distanceToPoint(h)) <= c) {
        const w = T.projectPoint(h, e);
        if (l.containsPoint(w)) return !0;
      }
      return !1;
    };
  })(),
  ZERO_EPSILON = 1e-15;
function isNearZero(r) {
  return Math.abs(r) < ZERO_EPSILON;
}
class ExtendedTriangle extends Triangle {
  constructor(...e) {
    (super(...e),
      (this.isExtendedTriangle = !0),
      (this.satAxes = new Array(4).fill().map(() => new Vector3())),
      (this.satBounds = new Array(4)
        .fill()
        .map(() => new SeparatingAxisBounds())),
      (this.points = [this.a, this.b, this.c]),
      (this.sphere = new Sphere()),
      (this.plane = new Plane()),
      (this.needsUpdate = !0));
  }
  intersectsSphere(e) {
    return sphereIntersectTriangle(e, this);
  }
  update() {
    const e = this.a,
      i = this.b,
      s = this.c,
      a = this.points,
      o = this.satAxes,
      l = this.satBounds,
      c = o[0],
      h = l[0];
    (this.getNormal(c), h.setFromPoints(c, a));
    const d = o[1],
      p = l[1];
    (d.subVectors(e, i), p.setFromPoints(d, a));
    const f = o[2],
      _ = l[2];
    (f.subVectors(i, s), _.setFromPoints(f, a));
    const x = o[3],
      b = l[3];
    (x.subVectors(s, e),
      b.setFromPoints(x, a),
      this.sphere.setFromPoints(this.points),
      this.plane.setFromNormalAndCoplanarPoint(c, e),
      (this.needsUpdate = !1));
  }
}
ExtendedTriangle.prototype.closestPointToSegment = (function () {
  const r = new Vector3(),
    e = new Vector3(),
    i = new Line3();
  return function (a, o = null, l = null) {
    const { start: c, end: h } = a,
      d = this.points;
    let p,
      f = 1 / 0;
    for (let _ = 0; _ < 3; _++) {
      const x = (_ + 1) % 3;
      (i.start.copy(d[_]),
        i.end.copy(d[x]),
        closestPointsSegmentToSegment(i, a, r, e),
        (p = r.distanceToSquared(e)),
        p < f && ((f = p), o && o.copy(r), l && l.copy(e)));
    }
    return (
      this.closestPointToPoint(c, r),
      (p = c.distanceToSquared(r)),
      p < f && ((f = p), o && o.copy(r), l && l.copy(c)),
      this.closestPointToPoint(h, r),
      (p = h.distanceToSquared(r)),
      p < f && ((f = p), o && o.copy(r), l && l.copy(h)),
      Math.sqrt(f)
    );
  };
})();
ExtendedTriangle.prototype.intersectsTriangle = (function () {
  const r = new ExtendedTriangle(),
    e = new Array(3),
    i = new Array(3),
    s = new SeparatingAxisBounds(),
    a = new SeparatingAxisBounds(),
    o = new Vector3(),
    l = new Vector3(),
    c = new Vector3(),
    h = new Vector3(),
    d = new Vector3(),
    p = new Line3(),
    f = new Line3(),
    _ = new Line3(),
    x = new Vector3();
  function b(T, M, w) {
    const D = T.points;
    let R = 0,
      P = -1;
    for (let U = 0; U < 3; U++) {
      const { start: O, end: N } = p;
      (O.copy(D[U]), N.copy(D[(U + 1) % 3]), p.delta(l));
      const H = isNearZero(M.distanceToPoint(O));
      if (isNearZero(M.normal.dot(l)) && H) {
        (w.copy(p), (R = 2));
        break;
      }
      const F = M.intersectLine(p, x);
      if ((!F && H && x.copy(O), (F || H) && !isNearZero(x.distanceTo(N)))) {
        if (R <= 1) ((R === 1 ? w.start : w.end).copy(x), H && (P = R));
        else if (R >= 2) {
          ((P === 1 ? w.start : w.end).copy(x), (R = 2));
          break;
        }
        if ((R++, R === 2 && P === -1)) break;
      }
    }
    return R;
  }
  return function (M, w = null, D = !1) {
    (this.needsUpdate && this.update(),
      M.isExtendedTriangle
        ? M.needsUpdate && M.update()
        : (r.copy(M), r.update(), (M = r)));
    const R = this.plane,
      P = M.plane;
    if (Math.abs(R.normal.dot(P.normal)) > 1 - 1e-10) {
      const U = this.satBounds,
        O = this.satAxes;
      ((i[0] = M.a), (i[1] = M.b), (i[2] = M.c));
      for (let F = 0; F < 4; F++) {
        const k = U[F],
          W = O[F];
        if ((s.setFromPoints(W, i), k.isSeparated(s))) return !1;
      }
      const N = M.satBounds,
        H = M.satAxes;
      ((e[0] = this.a), (e[1] = this.b), (e[2] = this.c));
      for (let F = 0; F < 4; F++) {
        const k = N[F],
          W = H[F];
        if ((s.setFromPoints(W, e), k.isSeparated(s))) return !1;
      }
      for (let F = 0; F < 4; F++) {
        const k = O[F];
        for (let W = 0; W < 4; W++) {
          const $ = H[W];
          if (
            (o.crossVectors(k, $),
            s.setFromPoints(o, e),
            a.setFromPoints(o, i),
            s.isSeparated(a))
          )
            return !1;
        }
      }
      return (
        w &&
          (D ||
            console.warn(
              "ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.",
            ),
          w.start.set(0, 0, 0),
          w.end.set(0, 0, 0)),
        !0
      );
    } else {
      const U = b(this, P, f);
      if (U === 1 && M.containsPoint(f.end))
        return (w && (w.start.copy(f.end), w.end.copy(f.end)), !0);
      if (U !== 2) return !1;
      const O = b(M, R, _);
      if (O === 1 && this.containsPoint(_.end))
        return (w && (w.start.copy(_.end), w.end.copy(_.end)), !0);
      if (O !== 2) return !1;
      if ((f.delta(c), _.delta(h), c.dot(h) < 0)) {
        let Z = _.start;
        ((_.start = _.end), (_.end = Z));
      }
      const N = f.start.dot(c),
        H = f.end.dot(c),
        F = _.start.dot(c),
        k = _.end.dot(c),
        W = H < F,
        $ = N < k;
      return N !== k && F !== H && W === $
        ? !1
        : (w &&
            (d.subVectors(f.start, _.start),
            d.dot(c) > 0 ? w.start.copy(f.start) : w.start.copy(_.start),
            d.subVectors(f.end, _.end),
            d.dot(c) < 0 ? w.end.copy(f.end) : w.end.copy(_.end)),
          !0);
    }
  };
})();
ExtendedTriangle.prototype.distanceToPoint = (function () {
  const r = new Vector3();
  return function (i) {
    return (this.closestPointToPoint(i, r), i.distanceTo(r));
  };
})();
ExtendedTriangle.prototype.distanceToTriangle = (function () {
  const r = new Vector3(),
    e = new Vector3(),
    i = ["a", "b", "c"],
    s = new Line3(),
    a = new Line3();
  return function (l, c = null, h = null) {
    const d = c || h ? s : null;
    if (this.intersectsTriangle(l, d))
      return ((c || h) && (c && d.getCenter(c), h && d.getCenter(h)), 0);
    let p = 1 / 0;
    for (let f = 0; f < 3; f++) {
      let _;
      const x = i[f],
        b = l[x];
      (this.closestPointToPoint(b, r),
        (_ = b.distanceToSquared(r)),
        _ < p && ((p = _), c && c.copy(r), h && h.copy(b)));
      const T = this[x];
      (l.closestPointToPoint(T, r),
        (_ = T.distanceToSquared(r)),
        _ < p && ((p = _), c && c.copy(T), h && h.copy(r)));
    }
    for (let f = 0; f < 3; f++) {
      const _ = i[f],
        x = i[(f + 1) % 3];
      s.set(this[_], this[x]);
      for (let b = 0; b < 3; b++) {
        const T = i[b],
          M = i[(b + 1) % 3];
        (a.set(l[T], l[M]), closestPointsSegmentToSegment(s, a, r, e));
        const w = r.distanceToSquared(e);
        w < p && ((p = w), c && c.copy(r), h && h.copy(e));
      }
    }
    return Math.sqrt(p);
  };
})();
class OrientedBox {
  constructor(e, i, s) {
    ((this.isOrientedBox = !0),
      (this.min = new Vector3()),
      (this.max = new Vector3()),
      (this.matrix = new Matrix4()),
      (this.invMatrix = new Matrix4()),
      (this.points = new Array(8).fill().map(() => new Vector3())),
      (this.satAxes = new Array(3).fill().map(() => new Vector3())),
      (this.satBounds = new Array(3)
        .fill()
        .map(() => new SeparatingAxisBounds())),
      (this.alignedSatBounds = new Array(3)
        .fill()
        .map(() => new SeparatingAxisBounds())),
      (this.needsUpdate = !1),
      e && this.min.copy(e),
      i && this.max.copy(i),
      s && this.matrix.copy(s));
  }
  set(e, i, s) {
    (this.min.copy(e),
      this.max.copy(i),
      this.matrix.copy(s),
      (this.needsUpdate = !0));
  }
  copy(e) {
    (this.min.copy(e.min),
      this.max.copy(e.max),
      this.matrix.copy(e.matrix),
      (this.needsUpdate = !0));
  }
}
OrientedBox.prototype.update = (function () {
  return function () {
    const e = this.matrix,
      i = this.min,
      s = this.max,
      a = this.points;
    for (let d = 0; d <= 1; d++)
      for (let p = 0; p <= 1; p++)
        for (let f = 0; f <= 1; f++) {
          const _ = (1 * d) | (2 * p) | (4 * f),
            x = a[_];
          ((x.x = d ? s.x : i.x),
            (x.y = p ? s.y : i.y),
            (x.z = f ? s.z : i.z),
            x.applyMatrix4(e));
        }
    const o = this.satBounds,
      l = this.satAxes,
      c = a[0];
    for (let d = 0; d < 3; d++) {
      const p = l[d],
        f = o[d],
        _ = 1 << d,
        x = a[_];
      (p.subVectors(c, x), f.setFromPoints(p, a));
    }
    const h = this.alignedSatBounds;
    (h[0].setFromPointsField(a, "x"),
      h[1].setFromPointsField(a, "y"),
      h[2].setFromPointsField(a, "z"),
      this.invMatrix.copy(this.matrix).invert(),
      (this.needsUpdate = !1));
  };
})();
OrientedBox.prototype.intersectsBox = (function () {
  const r = new SeparatingAxisBounds();
  return function (i) {
    this.needsUpdate && this.update();
    const s = i.min,
      a = i.max,
      o = this.satBounds,
      l = this.satAxes,
      c = this.alignedSatBounds;
    if (
      ((r.min = s.x),
      (r.max = a.x),
      c[0].isSeparated(r) ||
        ((r.min = s.y), (r.max = a.y), c[1].isSeparated(r)) ||
        ((r.min = s.z), (r.max = a.z), c[2].isSeparated(r)))
    )
      return !1;
    for (let h = 0; h < 3; h++) {
      const d = l[h],
        p = o[h];
      if ((r.setFromBox(d, i), p.isSeparated(r))) return !1;
    }
    return !0;
  };
})();
OrientedBox.prototype.intersectsTriangle = (function () {
  const r = new ExtendedTriangle(),
    e = new Array(3),
    i = new SeparatingAxisBounds(),
    s = new SeparatingAxisBounds(),
    a = new Vector3();
  return function (l) {
    (this.needsUpdate && this.update(),
      l.isExtendedTriangle
        ? l.needsUpdate && l.update()
        : (r.copy(l), r.update(), (l = r)));
    const c = this.satBounds,
      h = this.satAxes;
    ((e[0] = l.a), (e[1] = l.b), (e[2] = l.c));
    for (let _ = 0; _ < 3; _++) {
      const x = c[_],
        b = h[_];
      if ((i.setFromPoints(b, e), x.isSeparated(i))) return !1;
    }
    const d = l.satBounds,
      p = l.satAxes,
      f = this.points;
    for (let _ = 0; _ < 3; _++) {
      const x = d[_],
        b = p[_];
      if ((i.setFromPoints(b, f), x.isSeparated(i))) return !1;
    }
    for (let _ = 0; _ < 3; _++) {
      const x = h[_];
      for (let b = 0; b < 4; b++) {
        const T = p[b];
        if (
          (a.crossVectors(x, T),
          i.setFromPoints(a, e),
          s.setFromPoints(a, f),
          i.isSeparated(s))
        )
          return !1;
      }
    }
    return !0;
  };
})();
OrientedBox.prototype.closestPointToPoint = (function () {
  return function (e, i) {
    return (
      this.needsUpdate && this.update(),
      i
        .copy(e)
        .applyMatrix4(this.invMatrix)
        .clamp(this.min, this.max)
        .applyMatrix4(this.matrix),
      i
    );
  };
})();
OrientedBox.prototype.distanceToPoint = (function () {
  const r = new Vector3();
  return function (i) {
    return (this.closestPointToPoint(i, r), i.distanceTo(r));
  };
})();
OrientedBox.prototype.distanceToBox = (function () {
  const r = ["x", "y", "z"],
    e = new Array(12).fill().map(() => new Line3()),
    i = new Array(12).fill().map(() => new Line3()),
    s = new Vector3(),
    a = new Vector3();
  return function (l, c = 0, h = null, d = null) {
    if ((this.needsUpdate && this.update(), this.intersectsBox(l)))
      return (
        (h || d) &&
          (l.getCenter(a),
          this.closestPointToPoint(a, s),
          l.closestPointToPoint(s, a),
          h && h.copy(s),
          d && d.copy(a)),
        0
      );
    const p = c * c,
      f = l.min,
      _ = l.max,
      x = this.points;
    let b = 1 / 0;
    for (let M = 0; M < 8; M++) {
      const w = x[M];
      a.copy(w).clamp(f, _);
      const D = w.distanceToSquared(a);
      if (D < b && ((b = D), h && h.copy(w), d && d.copy(a), D < p))
        return Math.sqrt(D);
    }
    let T = 0;
    for (let M = 0; M < 3; M++)
      for (let w = 0; w <= 1; w++)
        for (let D = 0; D <= 1; D++) {
          const R = (M + 1) % 3,
            P = (M + 2) % 3,
            U = (w << R) | (D << P),
            O = (1 << M) | (w << R) | (D << P),
            N = x[U],
            H = x[O];
          e[T].set(N, H);
          const k = r[M],
            W = r[R],
            $ = r[P],
            Z = i[T],
            J = Z.start,
            se = Z.end;
          ((J[k] = f[k]),
            (J[W] = w ? f[W] : _[W]),
            (J[$] = D ? f[$] : _[W]),
            (se[k] = _[k]),
            (se[W] = w ? f[W] : _[W]),
            (se[$] = D ? f[$] : _[W]),
            T++);
        }
    for (let M = 0; M <= 1; M++)
      for (let w = 0; w <= 1; w++)
        for (let D = 0; D <= 1; D++) {
          ((a.x = M ? _.x : f.x),
            (a.y = w ? _.y : f.y),
            (a.z = D ? _.z : f.z),
            this.closestPointToPoint(a, s));
          const R = a.distanceToSquared(s);
          if (R < b && ((b = R), h && h.copy(s), d && d.copy(a), R < p))
            return Math.sqrt(R);
        }
    for (let M = 0; M < 12; M++) {
      const w = e[M];
      for (let D = 0; D < 12; D++) {
        const R = i[D];
        closestPointsSegmentToSegment(w, R, s, a);
        const P = s.distanceToSquared(a);
        if (P < b && ((b = P), h && h.copy(s), d && d.copy(a), P < p))
          return Math.sqrt(P);
      }
    }
    return Math.sqrt(b);
  };
})();
class PrimitivePool {
  constructor(e) {
    ((this._getNewPrimitive = e), (this._primitives = []));
  }
  getPrimitive() {
    const e = this._primitives;
    return e.length === 0 ? this._getNewPrimitive() : e.pop();
  }
  releasePrimitive(e) {
    this._primitives.push(e);
  }
}
class ExtendedTrianglePoolBase extends PrimitivePool {
  constructor() {
    super(() => new ExtendedTriangle());
  }
}
const ExtendedTrianglePool = new ExtendedTrianglePoolBase();
class _BufferStack {
  constructor() {
    ((this.float32Array = null),
      (this.uint16Array = null),
      (this.uint32Array = null));
    const e = [];
    let i = null;
    ((this.setBuffer = (s) => {
      (i && e.push(i),
        (i = s),
        (this.float32Array = new Float32Array(s)),
        (this.uint16Array = new Uint16Array(s)),
        (this.uint32Array = new Uint32Array(s)));
    }),
      (this.clearBuffer = () => {
        ((i = null),
          (this.float32Array = null),
          (this.uint16Array = null),
          (this.uint32Array = null),
          e.length !== 0 && this.setBuffer(e.pop()));
      }));
  }
}
const BufferStack = new _BufferStack();
let _box1, _box2;
const boxStack = [],
  boxPool = new PrimitivePool(() => new Box3());
function shapecast(r, e, i, s, a, o) {
  ((_box1 = boxPool.getPrimitive()),
    (_box2 = boxPool.getPrimitive()),
    boxStack.push(_box1, _box2),
    BufferStack.setBuffer(r._roots[e]));
  const l = shapecastTraverse(0, r.geometry, i, s, a, o);
  (BufferStack.clearBuffer(),
    boxPool.releasePrimitive(_box1),
    boxPool.releasePrimitive(_box2),
    boxStack.pop(),
    boxStack.pop());
  const c = boxStack.length;
  return (c > 0 && ((_box2 = boxStack[c - 1]), (_box1 = boxStack[c - 2])), l);
}
function shapecastTraverse(r, e, i, s, a = null, o = 0, l = 0) {
  const { float32Array: c, uint16Array: h, uint32Array: d } = BufferStack;
  let p = r * 2;
  if (IS_LEAF(p, h)) {
    const _ = OFFSET(r, d),
      x = COUNT(p, h);
    return (arrayToBox(r, c, _box1), s(_, x, !1, l, o + r, _box1));
  } else {
    let k = function ($) {
        const { uint16Array: Z, uint32Array: J } = BufferStack;
        let se = $ * 2;
        for (; !IS_LEAF(se, Z);) (($ = LEFT_NODE($)), (se = $ * 2));
        return OFFSET($, J);
      },
      W = function ($) {
        const { uint16Array: Z, uint32Array: J } = BufferStack;
        let se = $ * 2;
        for (; !IS_LEAF(se, Z);) (($ = RIGHT_NODE($, J)), (se = $ * 2));
        return OFFSET($, J) + COUNT(se, Z);
      };
    const _ = LEFT_NODE(r),
      x = RIGHT_NODE(r, d);
    let b = _,
      T = x,
      M,
      w,
      D,
      R;
    if (
      a &&
      ((D = _box1),
      (R = _box2),
      arrayToBox(b, c, D),
      arrayToBox(T, c, R),
      (M = a(D)),
      (w = a(R)),
      w < M)
    ) {
      ((b = x), (T = _));
      const $ = M;
      ((M = w), (w = $), (D = R));
    }
    D || ((D = _box1), arrayToBox(b, c, D));
    const P = IS_LEAF(b * 2, h),
      U = i(D, P, M, l + 1, o + b);
    let O;
    if (U === CONTAINED) {
      const $ = k(b),
        J = W(b) - $;
      O = s($, J, !0, l + 1, o + b, D);
    } else O = U && shapecastTraverse(b, e, i, s, a, o, l + 1);
    if (O) return !0;
    ((R = _box2), arrayToBox(T, c, R));
    const N = IS_LEAF(T * 2, h),
      H = i(R, N, w, l + 1, o + T);
    let F;
    if (H === CONTAINED) {
      const $ = k(T),
        J = W(T) - $;
      F = s($, J, !0, l + 1, o + T, R);
    } else F = H && shapecastTraverse(T, e, i, s, a, o, l + 1);
    return !!F;
  }
}
const temp = new Vector3(),
  temp1$2 = new Vector3();
function closestPointToPoint(r, e, i = {}, s = 0, a = 1 / 0) {
  const o = s * s,
    l = a * a;
  let c = 1 / 0,
    h = null;
  if (
    (r.shapecast({
      boundsTraverseOrder: (p) => (
        temp.copy(e).clamp(p.min, p.max),
        temp.distanceToSquared(e)
      ),
      intersectsBounds: (p, f, _) => _ < c && _ < l,
      intersectsTriangle: (p, f) => {
        p.closestPointToPoint(e, temp);
        const _ = e.distanceToSquared(temp);
        return (_ < c && (temp1$2.copy(temp), (c = _), (h = f)), _ < o);
      },
    }),
    c === 1 / 0)
  )
    return null;
  const d = Math.sqrt(c);
  return (
    i.point ? i.point.copy(temp1$2) : (i.point = temp1$2.clone()),
    (i.distance = d),
    (i.faceIndex = h),
    i
  );
}
const IS_GT_REVISION_169 = parseInt(REVISION) >= 169,
  _vA = new Vector3(),
  _vB = new Vector3(),
  _vC = new Vector3(),
  _uvA = new Vector2(),
  _uvB = new Vector2(),
  _uvC = new Vector2(),
  _normalA = new Vector3(),
  _normalB = new Vector3(),
  _normalC = new Vector3(),
  _intersectionPoint = new Vector3();
function checkIntersection(r, e, i, s, a, o, l, c) {
  let h;
  if (
    (o === BackSide
      ? (h = r.intersectTriangle(s, i, e, !0, a))
      : (h = r.intersectTriangle(e, i, s, o !== DoubleSide, a)),
    h === null)
  )
    return null;
  const d = r.origin.distanceTo(a);
  return d < l || d > c ? null : { distance: d, point: a.clone() };
}
function checkBufferGeometryIntersection(r, e, i, s, a, o, l, c, h, d, p) {
  (_vA.fromBufferAttribute(e, o),
    _vB.fromBufferAttribute(e, l),
    _vC.fromBufferAttribute(e, c));
  const f = checkIntersection(r, _vA, _vB, _vC, _intersectionPoint, h, d, p);
  if (f) {
    const _ = new Vector3();
    (Triangle.getBarycoord(_intersectionPoint, _vA, _vB, _vC, _),
      s &&
        (_uvA.fromBufferAttribute(s, o),
        _uvB.fromBufferAttribute(s, l),
        _uvC.fromBufferAttribute(s, c),
        (f.uv = Triangle.getInterpolation(
          _intersectionPoint,
          _vA,
          _vB,
          _vC,
          _uvA,
          _uvB,
          _uvC,
          new Vector2(),
        ))),
      a &&
        (_uvA.fromBufferAttribute(a, o),
        _uvB.fromBufferAttribute(a, l),
        _uvC.fromBufferAttribute(a, c),
        (f.uv1 = Triangle.getInterpolation(
          _intersectionPoint,
          _vA,
          _vB,
          _vC,
          _uvA,
          _uvB,
          _uvC,
          new Vector2(),
        ))),
      i &&
        (_normalA.fromBufferAttribute(i, o),
        _normalB.fromBufferAttribute(i, l),
        _normalC.fromBufferAttribute(i, c),
        (f.normal = Triangle.getInterpolation(
          _intersectionPoint,
          _vA,
          _vB,
          _vC,
          _normalA,
          _normalB,
          _normalC,
          new Vector3(),
        )),
        f.normal.dot(r.direction) > 0 && f.normal.multiplyScalar(-1)));
    const x = { a: o, b: l, c, normal: new Vector3(), materialIndex: 0 };
    (Triangle.getNormal(_vA, _vB, _vC, x.normal),
      (f.face = x),
      (f.faceIndex = o),
      IS_GT_REVISION_169 && (f.barycoord = _));
  }
  return f;
}
function intersectTri(r, e, i, s, a, o, l) {
  const c = s * 3;
  let h = c + 0,
    d = c + 1,
    p = c + 2;
  const f = r.index;
  r.index && ((h = f.getX(h)), (d = f.getX(d)), (p = f.getX(p)));
  const { position: _, normal: x, uv: b, uv1: T } = r.attributes,
    M = checkBufferGeometryIntersection(i, _, x, b, T, h, d, p, e, o, l);
  return M ? ((M.faceIndex = s), a && a.push(M), M) : null;
}
function setTriangle(r, e, i, s) {
  const a = r.a,
    o = r.b,
    l = r.c;
  let c = e,
    h = e + 1,
    d = e + 2;
  (i && ((c = i.getX(c)), (h = i.getX(h)), (d = i.getX(d))),
    (a.x = s.getX(c)),
    (a.y = s.getY(c)),
    (a.z = s.getZ(c)),
    (o.x = s.getX(h)),
    (o.y = s.getY(h)),
    (o.z = s.getZ(h)),
    (l.x = s.getX(d)),
    (l.y = s.getY(d)),
    (l.z = s.getZ(d)));
}
function intersectTris(r, e, i, s, a, o, l, c) {
  const { geometry: h, _indirectBuffer: d } = r;
  for (let p = s, f = s + a; p < f; p++) intersectTri(h, e, i, p, o, l, c);
}
function intersectClosestTri(r, e, i, s, a, o, l) {
  const { geometry: c, _indirectBuffer: h } = r;
  let d = 1 / 0,
    p = null;
  for (let f = s, _ = s + a; f < _; f++) {
    let x;
    ((x = intersectTri(c, e, i, f, null, o, l)),
      x && x.distance < d && ((p = x), (d = x.distance)));
  }
  return p;
}
function iterateOverTriangles(r, e, i, s, a, o, l) {
  const { geometry: c } = i,
    { index: h } = c,
    d = c.attributes.position;
  for (let p = r, f = e + r; p < f; p++) {
    let _;
    if (
      ((_ = p),
      setTriangle(l, _ * 3, h, d),
      (l.needsUpdate = !0),
      s(l, _, a, o))
    )
      return !0;
  }
  return !1;
}
function refit(r, e = null) {
  e && Array.isArray(e) && (e = new Set(e));
  const i = r.geometry,
    s = i.index ? i.index.array : null,
    a = i.attributes.position;
  let o,
    l,
    c,
    h,
    d = 0;
  const p = r._roots;
  for (let _ = 0, x = p.length; _ < x; _++)
    ((o = p[_]),
      (l = new Uint32Array(o)),
      (c = new Uint16Array(o)),
      (h = new Float32Array(o)),
      f(0, d),
      (d += o.byteLength));
  function f(_, x, b = !1) {
    const T = _ * 2;
    if (c[T + 15] === IS_LEAFNODE_FLAG) {
      const w = l[_ + 6],
        D = c[T + 14];
      let R = 1 / 0,
        P = 1 / 0,
        U = 1 / 0,
        O = -1 / 0,
        N = -1 / 0,
        H = -1 / 0;
      for (let F = 3 * w, k = 3 * (w + D); F < k; F++) {
        let W = s[F];
        const $ = a.getX(W),
          Z = a.getY(W),
          J = a.getZ(W);
        ($ < R && (R = $),
          $ > O && (O = $),
          Z < P && (P = Z),
          Z > N && (N = Z),
          J < U && (U = J),
          J > H && (H = J));
      }
      return h[_ + 0] !== R ||
        h[_ + 1] !== P ||
        h[_ + 2] !== U ||
        h[_ + 3] !== O ||
        h[_ + 4] !== N ||
        h[_ + 5] !== H
        ? ((h[_ + 0] = R),
          (h[_ + 1] = P),
          (h[_ + 2] = U),
          (h[_ + 3] = O),
          (h[_ + 4] = N),
          (h[_ + 5] = H),
          !0)
        : !1;
    } else {
      const w = _ + 8,
        D = l[_ + 6],
        R = w + x,
        P = D + x;
      let U = b,
        O = !1,
        N = !1;
      e
        ? U || ((O = e.has(R)), (N = e.has(P)), (U = !O && !N))
        : ((O = !0), (N = !0));
      const H = U || O,
        F = U || N;
      let k = !1;
      H && (k = f(w, x, U));
      let W = !1;
      F && (W = f(D, x, U));
      const $ = k || W;
      if ($)
        for (let Z = 0; Z < 3; Z++) {
          const J = w + Z,
            se = D + Z,
            re = h[J],
            he = h[J + 3],
            ee = h[se],
            Ie = h[se + 3];
          ((h[_ + Z] = re < ee ? re : ee), (h[_ + Z + 3] = he > Ie ? he : Ie));
        }
      return $;
    }
  }
}
function intersectRay(r, e, i, s, a) {
  let o, l, c, h, d, p;
  const f = 1 / i.direction.x,
    _ = 1 / i.direction.y,
    x = 1 / i.direction.z,
    b = i.origin.x,
    T = i.origin.y,
    M = i.origin.z;
  let w = e[r],
    D = e[r + 3],
    R = e[r + 1],
    P = e[r + 3 + 1],
    U = e[r + 2],
    O = e[r + 3 + 2];
  return (
    f >= 0
      ? ((o = (w - b) * f), (l = (D - b) * f))
      : ((o = (D - b) * f), (l = (w - b) * f)),
    _ >= 0
      ? ((c = (R - T) * _), (h = (P - T) * _))
      : ((c = (P - T) * _), (h = (R - T) * _)),
    o > h ||
    c > l ||
    ((c > o || isNaN(o)) && (o = c),
    (h < l || isNaN(l)) && (l = h),
    x >= 0
      ? ((d = (U - M) * x), (p = (O - M) * x))
      : ((d = (O - M) * x), (p = (U - M) * x)),
    o > p || d > l)
      ? !1
      : ((d > o || o !== o) && (o = d),
        (p < l || l !== l) && (l = p),
        o <= a && l >= s)
  );
}
function intersectTris_indirect(r, e, i, s, a, o, l, c) {
  const { geometry: h, _indirectBuffer: d } = r;
  for (let p = s, f = s + a; p < f; p++) {
    let _ = d ? d[p] : p;
    intersectTri(h, e, i, _, o, l, c);
  }
}
function intersectClosestTri_indirect(r, e, i, s, a, o, l) {
  const { geometry: c, _indirectBuffer: h } = r;
  let d = 1 / 0,
    p = null;
  for (let f = s, _ = s + a; f < _; f++) {
    let x;
    ((x = intersectTri(c, e, i, h ? h[f] : f, null, o, l)),
      x && x.distance < d && ((p = x), (d = x.distance)));
  }
  return p;
}
function iterateOverTriangles_indirect(r, e, i, s, a, o, l) {
  const { geometry: c } = i,
    { index: h } = c,
    d = c.attributes.position;
  for (let p = r, f = e + r; p < f; p++) {
    let _;
    if (
      ((_ = i.resolveTriangleIndex(p)),
      setTriangle(l, _ * 3, h, d),
      (l.needsUpdate = !0),
      s(l, _, a, o))
    )
      return !0;
  }
  return !1;
}
function raycast(r, e, i, s, a, o, l) {
  (BufferStack.setBuffer(r._roots[e]),
    _raycast$1(0, r, i, s, a, o, l),
    BufferStack.clearBuffer());
}
function _raycast$1(r, e, i, s, a, o, l) {
  const { float32Array: c, uint16Array: h, uint32Array: d } = BufferStack,
    p = r * 2;
  if (IS_LEAF(p, h)) {
    const _ = OFFSET(r, d),
      x = COUNT(p, h);
    intersectTris(e, i, s, _, x, a, o, l);
  } else {
    const _ = LEFT_NODE(r);
    intersectRay(_, c, s, o, l) && _raycast$1(_, e, i, s, a, o, l);
    const x = RIGHT_NODE(r, d);
    intersectRay(x, c, s, o, l) && _raycast$1(x, e, i, s, a, o, l);
  }
}
const _xyzFields$1 = ["x", "y", "z"];
function raycastFirst(r, e, i, s, a, o) {
  BufferStack.setBuffer(r._roots[e]);
  const l = _raycastFirst$1(0, r, i, s, a, o);
  return (BufferStack.clearBuffer(), l);
}
function _raycastFirst$1(r, e, i, s, a, o) {
  const { float32Array: l, uint16Array: c, uint32Array: h } = BufferStack;
  let d = r * 2;
  if (IS_LEAF(d, c)) {
    const f = OFFSET(r, h),
      _ = COUNT(d, c);
    return intersectClosestTri(e, i, s, f, _, a, o);
  } else {
    const f = SPLIT_AXIS(r, h),
      _ = _xyzFields$1[f],
      b = s.direction[_] >= 0;
    let T, M;
    b
      ? ((T = LEFT_NODE(r)), (M = RIGHT_NODE(r, h)))
      : ((T = RIGHT_NODE(r, h)), (M = LEFT_NODE(r)));
    const D = intersectRay(T, l, s, a, o)
      ? _raycastFirst$1(T, e, i, s, a, o)
      : null;
    if (D) {
      const U = D.point[_];
      if (b ? U <= l[M + f] : U >= l[M + f + 3]) return D;
    }
    const P = intersectRay(M, l, s, a, o)
      ? _raycastFirst$1(M, e, i, s, a, o)
      : null;
    return D && P ? (D.distance <= P.distance ? D : P) : D || P || null;
  }
}
const boundingBox$1 = new Box3(),
  triangle$1 = new ExtendedTriangle(),
  triangle2$1 = new ExtendedTriangle(),
  invertedMat$1 = new Matrix4(),
  obb$4 = new OrientedBox(),
  obb2$3 = new OrientedBox();
function intersectsGeometry(r, e, i, s) {
  BufferStack.setBuffer(r._roots[e]);
  const a = _intersectsGeometry$1(0, r, i, s);
  return (BufferStack.clearBuffer(), a);
}
function _intersectsGeometry$1(r, e, i, s, a = null) {
  const { float32Array: o, uint16Array: l, uint32Array: c } = BufferStack;
  let h = r * 2;
  if (
    (a === null &&
      (i.boundingBox || i.computeBoundingBox(),
      obb$4.set(i.boundingBox.min, i.boundingBox.max, s),
      (a = obb$4)),
    IS_LEAF(h, l))
  ) {
    const p = e.geometry,
      f = p.index,
      _ = p.attributes.position,
      x = i.index,
      b = i.attributes.position,
      T = OFFSET(r, c),
      M = COUNT(h, l);
    if ((invertedMat$1.copy(s).invert(), i.boundsTree))
      return (
        arrayToBox(r, o, obb2$3),
        obb2$3.matrix.copy(invertedMat$1),
        (obb2$3.needsUpdate = !0),
        i.boundsTree.shapecast({
          intersectsBounds: (D) => obb2$3.intersectsBox(D),
          intersectsTriangle: (D) => {
            (D.a.applyMatrix4(s),
              D.b.applyMatrix4(s),
              D.c.applyMatrix4(s),
              (D.needsUpdate = !0));
            for (let R = T * 3, P = (M + T) * 3; R < P; R += 3)
              if (
                (setTriangle(triangle2$1, R, f, _),
                (triangle2$1.needsUpdate = !0),
                D.intersectsTriangle(triangle2$1))
              )
                return !0;
            return !1;
          },
        })
      );
    for (let w = T * 3, D = (M + T) * 3; w < D; w += 3) {
      (setTriangle(triangle$1, w, f, _),
        triangle$1.a.applyMatrix4(invertedMat$1),
        triangle$1.b.applyMatrix4(invertedMat$1),
        triangle$1.c.applyMatrix4(invertedMat$1),
        (triangle$1.needsUpdate = !0));
      for (let R = 0, P = x.count; R < P; R += 3)
        if (
          (setTriangle(triangle2$1, R, x, b),
          (triangle2$1.needsUpdate = !0),
          triangle$1.intersectsTriangle(triangle2$1))
        )
          return !0;
    }
  } else {
    const p = r + 8,
      f = c[r + 6];
    return (
      arrayToBox(p, o, boundingBox$1),
      !!(
        (a.intersectsBox(boundingBox$1) &&
          _intersectsGeometry$1(p, e, i, s, a)) ||
        (arrayToBox(f, o, boundingBox$1),
        a.intersectsBox(boundingBox$1) && _intersectsGeometry$1(f, e, i, s, a))
      )
    );
  }
}
const tempMatrix$1 = new Matrix4(),
  obb$3 = new OrientedBox(),
  obb2$2 = new OrientedBox(),
  temp1$1 = new Vector3(),
  temp2$1 = new Vector3(),
  temp3$1 = new Vector3(),
  temp4$1 = new Vector3();
function closestPointToGeometry(r, e, i, s = {}, a = {}, o = 0, l = 1 / 0) {
  (e.boundingBox || e.computeBoundingBox(),
    obb$3.set(e.boundingBox.min, e.boundingBox.max, i),
    (obb$3.needsUpdate = !0));
  const c = r.geometry,
    h = c.attributes.position,
    d = c.index,
    p = e.attributes.position,
    f = e.index,
    _ = ExtendedTrianglePool.getPrimitive(),
    x = ExtendedTrianglePool.getPrimitive();
  let b = temp1$1,
    T = temp2$1,
    M = null,
    w = null;
  a && ((M = temp3$1), (w = temp4$1));
  let D = 1 / 0,
    R = null,
    P = null;
  return (
    tempMatrix$1.copy(i).invert(),
    obb2$2.matrix.copy(tempMatrix$1),
    r.shapecast({
      boundsTraverseOrder: (U) => obb$3.distanceToBox(U),
      intersectsBounds: (U, O, N) =>
        N < D && N < l
          ? (O &&
              (obb2$2.min.copy(U.min),
              obb2$2.max.copy(U.max),
              (obb2$2.needsUpdate = !0)),
            !0)
          : !1,
      intersectsRange: (U, O) => {
        if (e.boundsTree)
          return e.boundsTree.shapecast({
            boundsTraverseOrder: (H) => obb2$2.distanceToBox(H),
            intersectsBounds: (H, F, k) => k < D && k < l,
            intersectsRange: (H, F) => {
              for (let k = H, W = H + F; k < W; k++) {
                (setTriangle(x, 3 * k, f, p),
                  x.a.applyMatrix4(i),
                  x.b.applyMatrix4(i),
                  x.c.applyMatrix4(i),
                  (x.needsUpdate = !0));
                for (let $ = U, Z = U + O; $ < Z; $++) {
                  (setTriangle(_, 3 * $, d, h), (_.needsUpdate = !0));
                  const J = _.distanceToTriangle(x, b, M);
                  if (
                    (J < D &&
                      (T.copy(b), w && w.copy(M), (D = J), (R = $), (P = k)),
                    J < o)
                  )
                    return !0;
                }
              }
            },
          });
        {
          const N = getTriCount(e);
          for (let H = 0, F = N; H < F; H++) {
            (setTriangle(x, 3 * H, f, p),
              x.a.applyMatrix4(i),
              x.b.applyMatrix4(i),
              x.c.applyMatrix4(i),
              (x.needsUpdate = !0));
            for (let k = U, W = U + O; k < W; k++) {
              (setTriangle(_, 3 * k, d, h), (_.needsUpdate = !0));
              const $ = _.distanceToTriangle(x, b, M);
              if (
                ($ < D &&
                  (T.copy(b), w && w.copy(M), (D = $), (R = k), (P = H)),
                $ < o)
              )
                return !0;
            }
          }
        }
      },
    }),
    ExtendedTrianglePool.releasePrimitive(_),
    ExtendedTrianglePool.releasePrimitive(x),
    D === 1 / 0
      ? null
      : (s.point ? s.point.copy(T) : (s.point = T.clone()),
        (s.distance = D),
        (s.faceIndex = R),
        a &&
          (a.point ? a.point.copy(w) : (a.point = w.clone()),
          a.point.applyMatrix4(tempMatrix$1),
          T.applyMatrix4(tempMatrix$1),
          (a.distance = T.sub(a.point).length()),
          (a.faceIndex = P)),
        s)
  );
}
function refit_indirect(r, e = null) {
  e && Array.isArray(e) && (e = new Set(e));
  const i = r.geometry,
    s = i.index ? i.index.array : null,
    a = i.attributes.position;
  let o,
    l,
    c,
    h,
    d = 0;
  const p = r._roots;
  for (let _ = 0, x = p.length; _ < x; _++)
    ((o = p[_]),
      (l = new Uint32Array(o)),
      (c = new Uint16Array(o)),
      (h = new Float32Array(o)),
      f(0, d),
      (d += o.byteLength));
  function f(_, x, b = !1) {
    const T = _ * 2;
    if (c[T + 15] === IS_LEAFNODE_FLAG) {
      const w = l[_ + 6],
        D = c[T + 14];
      let R = 1 / 0,
        P = 1 / 0,
        U = 1 / 0,
        O = -1 / 0,
        N = -1 / 0,
        H = -1 / 0;
      for (let F = w, k = w + D; F < k; F++) {
        const W = 3 * r.resolveTriangleIndex(F);
        for (let $ = 0; $ < 3; $++) {
          let Z = W + $;
          Z = s ? s[Z] : Z;
          const J = a.getX(Z),
            se = a.getY(Z),
            re = a.getZ(Z);
          (J < R && (R = J),
            J > O && (O = J),
            se < P && (P = se),
            se > N && (N = se),
            re < U && (U = re),
            re > H && (H = re));
        }
      }
      return h[_ + 0] !== R ||
        h[_ + 1] !== P ||
        h[_ + 2] !== U ||
        h[_ + 3] !== O ||
        h[_ + 4] !== N ||
        h[_ + 5] !== H
        ? ((h[_ + 0] = R),
          (h[_ + 1] = P),
          (h[_ + 2] = U),
          (h[_ + 3] = O),
          (h[_ + 4] = N),
          (h[_ + 5] = H),
          !0)
        : !1;
    } else {
      const w = _ + 8,
        D = l[_ + 6],
        R = w + x,
        P = D + x;
      let U = b,
        O = !1,
        N = !1;
      e
        ? U || ((O = e.has(R)), (N = e.has(P)), (U = !O && !N))
        : ((O = !0), (N = !0));
      const H = U || O,
        F = U || N;
      let k = !1;
      H && (k = f(w, x, U));
      let W = !1;
      F && (W = f(D, x, U));
      const $ = k || W;
      if ($)
        for (let Z = 0; Z < 3; Z++) {
          const J = w + Z,
            se = D + Z,
            re = h[J],
            he = h[J + 3],
            ee = h[se],
            Ie = h[se + 3];
          ((h[_ + Z] = re < ee ? re : ee), (h[_ + Z + 3] = he > Ie ? he : Ie));
        }
      return $;
    }
  }
}
function raycast_indirect(r, e, i, s, a, o, l) {
  (BufferStack.setBuffer(r._roots[e]),
    _raycast(0, r, i, s, a, o, l),
    BufferStack.clearBuffer());
}
function _raycast(r, e, i, s, a, o, l) {
  const { float32Array: c, uint16Array: h, uint32Array: d } = BufferStack,
    p = r * 2;
  if (IS_LEAF(p, h)) {
    const _ = OFFSET(r, d),
      x = COUNT(p, h);
    intersectTris_indirect(e, i, s, _, x, a, o, l);
  } else {
    const _ = LEFT_NODE(r);
    intersectRay(_, c, s, o, l) && _raycast(_, e, i, s, a, o, l);
    const x = RIGHT_NODE(r, d);
    intersectRay(x, c, s, o, l) && _raycast(x, e, i, s, a, o, l);
  }
}
const _xyzFields = ["x", "y", "z"];
function raycastFirst_indirect(r, e, i, s, a, o) {
  BufferStack.setBuffer(r._roots[e]);
  const l = _raycastFirst(0, r, i, s, a, o);
  return (BufferStack.clearBuffer(), l);
}
function _raycastFirst(r, e, i, s, a, o) {
  const { float32Array: l, uint16Array: c, uint32Array: h } = BufferStack;
  let d = r * 2;
  if (IS_LEAF(d, c)) {
    const f = OFFSET(r, h),
      _ = COUNT(d, c);
    return intersectClosestTri_indirect(e, i, s, f, _, a, o);
  } else {
    const f = SPLIT_AXIS(r, h),
      _ = _xyzFields[f],
      b = s.direction[_] >= 0;
    let T, M;
    b
      ? ((T = LEFT_NODE(r)), (M = RIGHT_NODE(r, h)))
      : ((T = RIGHT_NODE(r, h)), (M = LEFT_NODE(r)));
    const D = intersectRay(T, l, s, a, o)
      ? _raycastFirst(T, e, i, s, a, o)
      : null;
    if (D) {
      const U = D.point[_];
      if (b ? U <= l[M + f] : U >= l[M + f + 3]) return D;
    }
    const P = intersectRay(M, l, s, a, o)
      ? _raycastFirst(M, e, i, s, a, o)
      : null;
    return D && P ? (D.distance <= P.distance ? D : P) : D || P || null;
  }
}
const boundingBox = new Box3(),
  triangle = new ExtendedTriangle(),
  triangle2 = new ExtendedTriangle(),
  invertedMat = new Matrix4(),
  obb$2 = new OrientedBox(),
  obb2$1 = new OrientedBox();
function intersectsGeometry_indirect(r, e, i, s) {
  BufferStack.setBuffer(r._roots[e]);
  const a = _intersectsGeometry(0, r, i, s);
  return (BufferStack.clearBuffer(), a);
}
function _intersectsGeometry(r, e, i, s, a = null) {
  const { float32Array: o, uint16Array: l, uint32Array: c } = BufferStack;
  let h = r * 2;
  if (
    (a === null &&
      (i.boundingBox || i.computeBoundingBox(),
      obb$2.set(i.boundingBox.min, i.boundingBox.max, s),
      (a = obb$2)),
    IS_LEAF(h, l))
  ) {
    const p = e.geometry,
      f = p.index,
      _ = p.attributes.position,
      x = i.index,
      b = i.attributes.position,
      T = OFFSET(r, c),
      M = COUNT(h, l);
    if ((invertedMat.copy(s).invert(), i.boundsTree))
      return (
        arrayToBox(r, o, obb2$1),
        obb2$1.matrix.copy(invertedMat),
        (obb2$1.needsUpdate = !0),
        i.boundsTree.shapecast({
          intersectsBounds: (D) => obb2$1.intersectsBox(D),
          intersectsTriangle: (D) => {
            (D.a.applyMatrix4(s),
              D.b.applyMatrix4(s),
              D.c.applyMatrix4(s),
              (D.needsUpdate = !0));
            for (let R = T, P = M + T; R < P; R++)
              if (
                (setTriangle(triangle2, 3 * e.resolveTriangleIndex(R), f, _),
                (triangle2.needsUpdate = !0),
                D.intersectsTriangle(triangle2))
              )
                return !0;
            return !1;
          },
        })
      );
    for (let w = T, D = M + T; w < D; w++) {
      const R = e.resolveTriangleIndex(w);
      (setTriangle(triangle, 3 * R, f, _),
        triangle.a.applyMatrix4(invertedMat),
        triangle.b.applyMatrix4(invertedMat),
        triangle.c.applyMatrix4(invertedMat),
        (triangle.needsUpdate = !0));
      for (let P = 0, U = x.count; P < U; P += 3)
        if (
          (setTriangle(triangle2, P, x, b),
          (triangle2.needsUpdate = !0),
          triangle.intersectsTriangle(triangle2))
        )
          return !0;
    }
  } else {
    const p = r + 8,
      f = c[r + 6];
    return (
      arrayToBox(p, o, boundingBox),
      !!(
        (a.intersectsBox(boundingBox) && _intersectsGeometry(p, e, i, s, a)) ||
        (arrayToBox(f, o, boundingBox),
        a.intersectsBox(boundingBox) && _intersectsGeometry(f, e, i, s, a))
      )
    );
  }
}
const tempMatrix = new Matrix4(),
  obb$1 = new OrientedBox(),
  obb2 = new OrientedBox(),
  temp1 = new Vector3(),
  temp2 = new Vector3(),
  temp3 = new Vector3(),
  temp4 = new Vector3();
function closestPointToGeometry_indirect(
  r,
  e,
  i,
  s = {},
  a = {},
  o = 0,
  l = 1 / 0,
) {
  (e.boundingBox || e.computeBoundingBox(),
    obb$1.set(e.boundingBox.min, e.boundingBox.max, i),
    (obb$1.needsUpdate = !0));
  const c = r.geometry,
    h = c.attributes.position,
    d = c.index,
    p = e.attributes.position,
    f = e.index,
    _ = ExtendedTrianglePool.getPrimitive(),
    x = ExtendedTrianglePool.getPrimitive();
  let b = temp1,
    T = temp2,
    M = null,
    w = null;
  a && ((M = temp3), (w = temp4));
  let D = 1 / 0,
    R = null,
    P = null;
  return (
    tempMatrix.copy(i).invert(),
    obb2.matrix.copy(tempMatrix),
    r.shapecast({
      boundsTraverseOrder: (U) => obb$1.distanceToBox(U),
      intersectsBounds: (U, O, N) =>
        N < D && N < l
          ? (O &&
              (obb2.min.copy(U.min),
              obb2.max.copy(U.max),
              (obb2.needsUpdate = !0)),
            !0)
          : !1,
      intersectsRange: (U, O) => {
        if (e.boundsTree) {
          const N = e.boundsTree;
          return N.shapecast({
            boundsTraverseOrder: (H) => obb2.distanceToBox(H),
            intersectsBounds: (H, F, k) => k < D && k < l,
            intersectsRange: (H, F) => {
              for (let k = H, W = H + F; k < W; k++) {
                const $ = N.resolveTriangleIndex(k);
                (setTriangle(x, 3 * $, f, p),
                  x.a.applyMatrix4(i),
                  x.b.applyMatrix4(i),
                  x.c.applyMatrix4(i),
                  (x.needsUpdate = !0));
                for (let Z = U, J = U + O; Z < J; Z++) {
                  const se = r.resolveTriangleIndex(Z);
                  (setTriangle(_, 3 * se, d, h), (_.needsUpdate = !0));
                  const re = _.distanceToTriangle(x, b, M);
                  if (
                    (re < D &&
                      (T.copy(b), w && w.copy(M), (D = re), (R = Z), (P = k)),
                    re < o)
                  )
                    return !0;
                }
              }
            },
          });
        } else {
          const N = getTriCount(e);
          for (let H = 0, F = N; H < F; H++) {
            (setTriangle(x, 3 * H, f, p),
              x.a.applyMatrix4(i),
              x.b.applyMatrix4(i),
              x.c.applyMatrix4(i),
              (x.needsUpdate = !0));
            for (let k = U, W = U + O; k < W; k++) {
              const $ = r.resolveTriangleIndex(k);
              (setTriangle(_, 3 * $, d, h), (_.needsUpdate = !0));
              const Z = _.distanceToTriangle(x, b, M);
              if (
                (Z < D &&
                  (T.copy(b), w && w.copy(M), (D = Z), (R = k), (P = H)),
                Z < o)
              )
                return !0;
            }
          }
        }
      },
    }),
    ExtendedTrianglePool.releasePrimitive(_),
    ExtendedTrianglePool.releasePrimitive(x),
    D === 1 / 0
      ? null
      : (s.point ? s.point.copy(T) : (s.point = T.clone()),
        (s.distance = D),
        (s.faceIndex = R),
        a &&
          (a.point ? a.point.copy(w) : (a.point = w.clone()),
          a.point.applyMatrix4(tempMatrix),
          T.applyMatrix4(tempMatrix),
          (a.distance = T.sub(a.point).length()),
          (a.faceIndex = P)),
        s)
  );
}
function isSharedArrayBufferSupported() {
  return typeof SharedArrayBuffer < "u";
}
const _bufferStack1 = new BufferStack.constructor(),
  _bufferStack2 = new BufferStack.constructor(),
  _boxPool = new PrimitivePool(() => new Box3()),
  _leftBox1 = new Box3(),
  _rightBox1 = new Box3(),
  _leftBox2 = new Box3(),
  _rightBox2 = new Box3();
let _active = !1;
function bvhcast(r, e, i, s) {
  if (_active)
    throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");
  _active = !0;
  const a = r._roots,
    o = e._roots;
  let l,
    c = 0,
    h = 0;
  const d = new Matrix4().copy(i).invert();
  for (let p = 0, f = a.length; p < f; p++) {
    (_bufferStack1.setBuffer(a[p]), (h = 0));
    const _ = _boxPool.getPrimitive();
    (arrayToBox(0, _bufferStack1.float32Array, _), _.applyMatrix4(d));
    for (
      let x = 0, b = o.length;
      x < b &&
      (_bufferStack2.setBuffer(o[x]),
      (l = _traverse(0, 0, i, d, s, c, h, 0, 0, _)),
      _bufferStack2.clearBuffer(),
      (h += o[x].length),
      !l);
      x++
    );
    if (
      (_boxPool.releasePrimitive(_),
      _bufferStack1.clearBuffer(),
      (c += a[p].length),
      l)
    )
      break;
  }
  return ((_active = !1), l);
}
function _traverse(
  r,
  e,
  i,
  s,
  a,
  o = 0,
  l = 0,
  c = 0,
  h = 0,
  d = null,
  p = !1,
) {
  let f, _;
  p
    ? ((f = _bufferStack2), (_ = _bufferStack1))
    : ((f = _bufferStack1), (_ = _bufferStack2));
  const x = f.float32Array,
    b = f.uint32Array,
    T = f.uint16Array,
    M = _.float32Array,
    w = _.uint32Array,
    D = _.uint16Array,
    R = r * 2,
    P = e * 2,
    U = IS_LEAF(R, T),
    O = IS_LEAF(P, D);
  let N = !1;
  if (O && U)
    p
      ? (N = a(
          OFFSET(e, w),
          COUNT(e * 2, D),
          OFFSET(r, b),
          COUNT(r * 2, T),
          h,
          l + e,
          c,
          o + r,
        ))
      : (N = a(
          OFFSET(r, b),
          COUNT(r * 2, T),
          OFFSET(e, w),
          COUNT(e * 2, D),
          c,
          o + r,
          h,
          l + e,
        ));
  else if (O) {
    const H = _boxPool.getPrimitive();
    (arrayToBox(e, M, H), H.applyMatrix4(i));
    const F = LEFT_NODE(r),
      k = RIGHT_NODE(r, b);
    (arrayToBox(F, x, _leftBox1), arrayToBox(k, x, _rightBox1));
    const W = H.intersectsBox(_leftBox1),
      $ = H.intersectsBox(_rightBox1);
    ((N =
      (W && _traverse(e, F, s, i, a, l, o, h, c + 1, H, !p)) ||
      ($ && _traverse(e, k, s, i, a, l, o, h, c + 1, H, !p))),
      _boxPool.releasePrimitive(H));
  } else {
    const H = LEFT_NODE(e),
      F = RIGHT_NODE(e, w);
    (arrayToBox(H, M, _leftBox2), arrayToBox(F, M, _rightBox2));
    const k = d.intersectsBox(_leftBox2),
      W = d.intersectsBox(_rightBox2);
    if (k && W)
      N =
        _traverse(r, H, i, s, a, o, l, c, h + 1, d, p) ||
        _traverse(r, F, i, s, a, o, l, c, h + 1, d, p);
    else if (k)
      if (U) N = _traverse(r, H, i, s, a, o, l, c, h + 1, d, p);
      else {
        const $ = _boxPool.getPrimitive();
        $.copy(_leftBox2).applyMatrix4(i);
        const Z = LEFT_NODE(r),
          J = RIGHT_NODE(r, b);
        (arrayToBox(Z, x, _leftBox1), arrayToBox(J, x, _rightBox1));
        const se = $.intersectsBox(_leftBox1),
          re = $.intersectsBox(_rightBox1);
        ((N =
          (se && _traverse(H, Z, s, i, a, l, o, h, c + 1, $, !p)) ||
          (re && _traverse(H, J, s, i, a, l, o, h, c + 1, $, !p))),
          _boxPool.releasePrimitive($));
      }
    else if (W)
      if (U) N = _traverse(r, F, i, s, a, o, l, c, h + 1, d, p);
      else {
        const $ = _boxPool.getPrimitive();
        $.copy(_rightBox2).applyMatrix4(i);
        const Z = LEFT_NODE(r),
          J = RIGHT_NODE(r, b);
        (arrayToBox(Z, x, _leftBox1), arrayToBox(J, x, _rightBox1));
        const se = $.intersectsBox(_leftBox1),
          re = $.intersectsBox(_rightBox1);
        ((N =
          (se && _traverse(F, Z, s, i, a, l, o, h, c + 1, $, !p)) ||
          (re && _traverse(F, J, s, i, a, l, o, h, c + 1, $, !p))),
          _boxPool.releasePrimitive($));
      }
  }
  return N;
}
const obb = new OrientedBox(),
  tempBox = new Box3(),
  DEFAULT_OPTIONS = {
    strategy: CENTER,
    maxDepth: 40,
    maxLeafTris: 10,
    useSharedArrayBuffer: !1,
    setBoundingBox: !0,
    onProgress: null,
    indirect: !1,
    verbose: !0,
    range: null,
  };
class MeshBVH {
  static serialize(e, i = {}) {
    i = { cloneBuffers: !0, ...i };
    const s = e.geometry,
      a = e._roots,
      o = e._indirectBuffer,
      l = s.getIndex();
    let c;
    return (
      i.cloneBuffers
        ? (c = {
            roots: a.map((h) => h.slice()),
            index: l ? l.array.slice() : null,
            indirectBuffer: o ? o.slice() : null,
          })
        : (c = { roots: a, index: l ? l.array : null, indirectBuffer: o }),
      c
    );
  }
  static deserialize(e, i, s = {}) {
    s = { setIndex: !0, indirect: !!e.indirectBuffer, ...s };
    const { index: a, roots: o, indirectBuffer: l } = e,
      c = new MeshBVH(i, { ...s, [SKIP_GENERATION]: !0 });
    if (((c._roots = o), (c._indirectBuffer = l || null), s.setIndex)) {
      const h = i.getIndex();
      if (h === null) {
        const d = new BufferAttribute(e.index, 1, !1);
        i.setIndex(d);
      } else h.array !== a && (h.array.set(a), (h.needsUpdate = !0));
    }
    return c;
  }
  get indirect() {
    return !!this._indirectBuffer;
  }
  constructor(e, i = {}) {
    if (e.isBufferGeometry) {
      if (e.index && e.index.isInterleavedBufferAttribute)
        throw new Error(
          "MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.",
        );
    } else throw new Error("MeshBVH: Only BufferGeometries are supported.");
    if (
      ((i = Object.assign({ ...DEFAULT_OPTIONS, [SKIP_GENERATION]: !1 }, i)),
      i.useSharedArrayBuffer && !isSharedArrayBufferSupported())
    )
      throw new Error("MeshBVH: SharedArrayBuffer is not available.");
    ((this.geometry = e),
      (this._roots = null),
      (this._indirectBuffer = null),
      i[SKIP_GENERATION] ||
        (buildPackedTree(this, i),
        !e.boundingBox &&
          i.setBoundingBox &&
          (e.boundingBox = this.getBoundingBox(new Box3()))),
      (this.resolveTriangleIndex = i.indirect
        ? (s) => this._indirectBuffer[s]
        : (s) => s));
  }
  refit(e = null) {
    return (this.indirect ? refit_indirect : refit)(this, e);
  }
  traverse(e, i = 0) {
    const s = this._roots[i],
      a = new Uint32Array(s),
      o = new Uint16Array(s);
    l(0);
    function l(c, h = 0) {
      const d = c * 2,
        p = o[d + 15] === IS_LEAFNODE_FLAG;
      if (p) {
        const f = a[c + 6],
          _ = o[d + 14];
        e(h, p, new Float32Array(s, c * 4, 6), f, _);
      } else {
        const f = c + BYTES_PER_NODE / 4,
          _ = a[c + 6],
          x = a[c + 7];
        e(h, p, new Float32Array(s, c * 4, 6), x) || (l(f, h + 1), l(_, h + 1));
      }
    }
  }
  raycast(e, i = FrontSide, s = 0, a = 1 / 0) {
    const o = this._roots,
      l = this.geometry,
      c = [],
      h = i.isMaterial,
      d = Array.isArray(i),
      p = l.groups,
      f = h ? i.side : i,
      _ = this.indirect ? raycast_indirect : raycast;
    for (let x = 0, b = o.length; x < b; x++) {
      const T = d ? i[p[x].materialIndex].side : f,
        M = c.length;
      if ((_(this, x, T, e, c, s, a), d)) {
        const w = p[x].materialIndex;
        for (let D = M, R = c.length; D < R; D++) c[D].face.materialIndex = w;
      }
    }
    return c;
  }
  raycastFirst(e, i = FrontSide, s = 0, a = 1 / 0) {
    const o = this._roots,
      l = this.geometry,
      c = i.isMaterial,
      h = Array.isArray(i);
    let d = null;
    const p = l.groups,
      f = c ? i.side : i,
      _ = this.indirect ? raycastFirst_indirect : raycastFirst;
    for (let x = 0, b = o.length; x < b; x++) {
      const T = h ? i[p[x].materialIndex].side : f,
        M = _(this, x, T, e, s, a);
      M != null &&
        (d == null || M.distance < d.distance) &&
        ((d = M), h && (M.face.materialIndex = p[x].materialIndex));
    }
    return d;
  }
  intersectsGeometry(e, i) {
    let s = !1;
    const a = this._roots,
      o = this.indirect ? intersectsGeometry_indirect : intersectsGeometry;
    for (let l = 0, c = a.length; l < c && ((s = o(this, l, e, i)), !s); l++);
    return s;
  }
  shapecast(e) {
    const i = ExtendedTrianglePool.getPrimitive(),
      s = this.indirect ? iterateOverTriangles_indirect : iterateOverTriangles;
    let {
      boundsTraverseOrder: a,
      intersectsBounds: o,
      intersectsRange: l,
      intersectsTriangle: c,
    } = e;
    if (l && c) {
      const f = l;
      l = (_, x, b, T, M) =>
        f(_, x, b, T, M) ? !0 : s(_, x, this, c, b, T, i);
    } else
      l ||
        (c
          ? (l = (f, _, x, b) => s(f, _, this, c, x, b, i))
          : (l = (f, _, x) => x));
    let h = !1,
      d = 0;
    const p = this._roots;
    for (let f = 0, _ = p.length; f < _; f++) {
      const x = p[f];
      if (((h = shapecast(this, f, o, l, a, d)), h)) break;
      d += x.byteLength;
    }
    return (ExtendedTrianglePool.releasePrimitive(i), h);
  }
  bvhcast(e, i, s) {
    let { intersectsRanges: a, intersectsTriangles: o } = s;
    const l = ExtendedTrianglePool.getPrimitive(),
      c = this.geometry.index,
      h = this.geometry.attributes.position,
      d = this.indirect
        ? (b) => {
            const T = this.resolveTriangleIndex(b);
            setTriangle(l, T * 3, c, h);
          }
        : (b) => {
            setTriangle(l, b * 3, c, h);
          },
      p = ExtendedTrianglePool.getPrimitive(),
      f = e.geometry.index,
      _ = e.geometry.attributes.position,
      x = e.indirect
        ? (b) => {
            const T = e.resolveTriangleIndex(b);
            setTriangle(p, T * 3, f, _);
          }
        : (b) => {
            setTriangle(p, b * 3, f, _);
          };
    if (o) {
      const b = (T, M, w, D, R, P, U, O) => {
        for (let N = w, H = w + D; N < H; N++) {
          (x(N),
            p.a.applyMatrix4(i),
            p.b.applyMatrix4(i),
            p.c.applyMatrix4(i),
            (p.needsUpdate = !0));
          for (let F = T, k = T + M; F < k; F++)
            if ((d(F), (l.needsUpdate = !0), o(l, p, F, N, R, P, U, O)))
              return !0;
        }
        return !1;
      };
      if (a) {
        const T = a;
        a = function (M, w, D, R, P, U, O, N) {
          return T(M, w, D, R, P, U, O, N) ? !0 : b(M, w, D, R, P, U, O, N);
        };
      } else a = b;
    }
    return bvhcast(this, e, i, a);
  }
  intersectsBox(e, i) {
    return (
      obb.set(e.min, e.max, i),
      (obb.needsUpdate = !0),
      this.shapecast({
        intersectsBounds: (s) => obb.intersectsBox(s),
        intersectsTriangle: (s) => obb.intersectsTriangle(s),
      })
    );
  }
  intersectsSphere(e) {
    return this.shapecast({
      intersectsBounds: (i) => e.intersectsBox(i),
      intersectsTriangle: (i) => i.intersectsSphere(e),
    });
  }
  closestPointToGeometry(e, i, s = {}, a = {}, o = 0, l = 1 / 0) {
    return (
      this.indirect ? closestPointToGeometry_indirect : closestPointToGeometry
    )(this, e, i, s, a, o, l);
  }
  closestPointToPoint(e, i = {}, s = 0, a = 1 / 0) {
    return closestPointToPoint(this, e, i, s, a);
  }
  getBoundingBox(e) {
    return (
      e.makeEmpty(),
      this._roots.forEach((s) => {
        (arrayToBox(0, new Float32Array(s), tempBox), e.union(tempBox));
      }),
      e
    );
  }
}
function convertRaycastIntersect(r, e, i) {
  return r === null
    ? null
    : (r.point.applyMatrix4(e.matrixWorld),
      (r.distance = r.point.distanceTo(i.ray.origin)),
      (r.object = e),
      r);
}
const ray = new Ray(),
  direction = new Vector3(),
  tmpInverseMatrix = new Matrix4(),
  origMeshRaycastFunc = Mesh.prototype.raycast,
  origBatchedRaycastFunc = BatchedMesh.prototype.raycast,
  _worldScale = new Vector3(),
  _mesh = new Mesh(),
  _batchIntersects = [];
function acceleratedRaycast(r, e) {
  this.isBatchedMesh
    ? acceleratedBatchedMeshRaycast.call(this, r, e)
    : acceleratedMeshRaycast.call(this, r, e);
}
function acceleratedBatchedMeshRaycast(r, e) {
  if (this.boundsTrees) {
    const i = this.boundsTrees,
      s = this._drawInfo || this._instanceInfo,
      a = this._drawRanges || this._geometryInfo,
      o = this.matrixWorld;
    ((_mesh.material = this.material), (_mesh.geometry = this.geometry));
    const l = _mesh.geometry.boundsTree,
      c = _mesh.geometry.drawRange;
    _mesh.geometry.boundingSphere === null &&
      (_mesh.geometry.boundingSphere = new Sphere());
    for (let h = 0, d = s.length; h < d; h++) {
      if (!this.getVisibleAt(h)) continue;
      const p = s[h].geometryIndex;
      if (
        ((_mesh.geometry.boundsTree = i[p]),
        this.getMatrixAt(h, _mesh.matrixWorld).premultiply(o),
        !_mesh.geometry.boundsTree)
      ) {
        (this.getBoundingBoxAt(p, _mesh.geometry.boundingBox),
          this.getBoundingSphereAt(p, _mesh.geometry.boundingSphere));
        const f = a[p];
        _mesh.geometry.setDrawRange(f.start, f.count);
      }
      _mesh.raycast(r, _batchIntersects);
      for (let f = 0, _ = _batchIntersects.length; f < _; f++) {
        const x = _batchIntersects[f];
        ((x.object = this), (x.batchId = h), e.push(x));
      }
      _batchIntersects.length = 0;
    }
    ((_mesh.geometry.boundsTree = l),
      (_mesh.geometry.drawRange = c),
      (_mesh.material = null),
      (_mesh.geometry = null));
  } else origBatchedRaycastFunc.call(this, r, e);
}
function acceleratedMeshRaycast(r, e) {
  if (this.geometry.boundsTree) {
    if (this.material === void 0) return;
    (tmpInverseMatrix.copy(this.matrixWorld).invert(),
      ray.copy(r.ray).applyMatrix4(tmpInverseMatrix),
      _worldScale.setFromMatrixScale(this.matrixWorld),
      direction.copy(ray.direction).multiply(_worldScale));
    const i = direction.length(),
      s = r.near / i,
      a = r.far / i,
      o = this.geometry.boundsTree;
    if (r.firstHitOnly === !0) {
      const l = convertRaycastIntersect(
        o.raycastFirst(ray, this.material, s, a),
        this,
        r,
      );
      l && e.push(l);
    } else {
      const l = o.raycast(ray, this.material, s, a);
      for (let c = 0, h = l.length; c < h; c++) {
        const d = convertRaycastIntersect(l[c], this, r);
        d && e.push(d);
      }
    }
  } else origMeshRaycastFunc.call(this, r, e);
}
function WorkerWrapper$1(r) {
  return new Worker(
    `${client$1.absolutePath}/assets/workers/collisionworker.js`,
    { name: r == null ? void 0 : r.name },
  );
}
class collider extends Mesh {}
collider.prototype.raycast = acceleratedRaycast;
var ir, ms, gs, Gn, Rt, Qt, ui, Ji, jt, nr, Zi, sr;
const la = class la {
  constructor(e, i) {
    oe(this, ir, new Vector3());
    oe(this, ms, new Spherical());
    oe(this, gs, new Quaternion());
    oe(this, Gn, new Matrix4());
    oe(this, Rt, new Vector3());
    oe(this, Qt, new Vector3());
    oe(this, ui, new Vector3());
    oe(this, Ji, new Object3D());
    oe(this, jt, new Line3());
    oe(this, nr, new Line3());
    oe(this, Zi, new Box3());
    oe(this, sr, new Plane());
    ((this._characters = e),
      (this._camera = this._characters._camera),
      (this.ready = new Promise((s) => {
        this.isReady = s;
      })),
      (this._colliderMesh = null),
      (this._geometry = null),
      (this._collider = null),
      (this._deltaRatioAccumulator = 0),
      (this._deltaRatioAccumulatorSteps = 0),
      (this._positionPrevPhysics = new Vector3()),
      (this._positionNextPhysics = new Vector3()),
      (this._accelerationPhysics = new Vector3()),
      (this._velocityPhysics = new Vector3()),
      (this._velocityVariation = 0),
      (this._rotationPrevPhysics = 0),
      (this._rotationNextPhysics = 0),
      (this._substeps = typeof i.substeps == "number" ? i.substeps : 3),
      (this._positionForce =
        typeof i.positionForce == "number" ? i.positionForce : 0.0045),
      (this._jumpForce = typeof i.jumpForce == "number" ? i.jumpForce : 0.2),
      (this._gravity = typeof i.gravity == "number" ? i.gravity : -0.00981),
      (this._directionLerp =
        typeof i.directionLerp == "number" ? i.directionLerp : 0.075),
      (this._velPhysicsDamp = typeof i.damp == "number" ? i.damp : 0.92),
      (this._velPhysicsIdleDamp =
        typeof i.dampIdle == "number" ? i.dampIdle : 0.92),
      (this._velPhysicsDampInterpolation = 0),
      (this._rotVelocityMin =
        typeof i.rotVelocityMin == "number" ? i.rotVelocityMin : 0.0035),
      (this._rotVelocityMax =
        typeof i.rotVelocityMax == "number" ? i.rotVelocityMax : 0.02),
      (this._needsToLand = !1),
      (this._lastFloorPosition = new Vector3()),
      (this._isMoving = !1),
      (this._jumpRequested = !1),
      (this._moveTowardsCameraTarget = i.moveTowardsCameraTarget !== !1),
      (this._autoStep = i.autoStep !== !1),
      (this._isAutoStepping = !1),
      (this._checkFalling = i.checkFalling !== !1),
      (this._rayCaster = new Raycaster()),
      (this._rayCaster.firstHitOnly = !0),
      (this._nearestVerticalPoint = -1),
      (this._capsuleRadiusPercentage =
        typeof i.capsuleRadiusPercentage == "number"
          ? Math.min(i.capsuleRadiusPercentage, 0.45)
          : 0.2),
      (this._charactersCapsule = {
        radius: 0.5,
        segment: new Line3(new Vector3(0, 0, 0), new Vector3(0, 1, 0)),
      }),
      (this._floorDetectInclination =
        typeof i.floorDetectInclination == "number"
          ? Math.min(1, i.floorDetectInclination)
          : 0.8),
      (this._fallLimitDistance =
        typeof i.fallLimitDistance == "number"
          ? Math.min(1, i.fallLimitDistance)
          : 10),
      (this._isOnFloor = !0),
      (this._prevIsOnFloor = this._isOnFloor),
      (this._prevIsOnFloorTime = -1),
      (this._shapecastFuncs = {
        intersectsBounds: (s) => s.intersectsBox(L(this, Zi)),
        intersectsTriangle: (s) => {
          const a = L(this, Rt),
            o = L(this, Qt),
            l = s.closestPointToSegment(L(this, jt), a, o);
          if (l < this._charactersCapsule.radius) {
            const c = o.equals(L(this, jt).start),
              h = this._charactersCapsule.radius - l,
              d = o.sub(a).normalize();
            (L(this, jt).start.addScaledVector(d, h),
              L(this, jt).end.addScaledVector(d, h),
              c &&
                d.dot(this._characters._localObject.up) > 0 &&
                (s.getNormal(L(this, ui)),
                L(this, ui).dot(this._characters._localObject.up) >
                  this._floorDetectInclination && (this._isOnFloor = !0)));
          }
          return !1;
        },
      }),
      this._initializeBVH(i));
  }
  static ensureRightVector(e, i, s) {
    s.lengthSq() === 0 &&
      (Math.abs(e.z) === 1 ? (i.x += 1e-4) : (i.z += 1e-4),
      i.normalize(),
      s.crossVectors(e, i));
  }
  _updateCapsule(e) {
    const i = Math.abs(e.max.y - e.min.y),
      s = i * this._capsuleRadiusPercentage,
      a = i - s * 2;
    ((this._charactersCapsule.radius = s),
      (this._charactersCapsule.segment.end.y = a));
  }
  async _initializeBVH(e) {
    const i = new WorkerWrapper$1();
    if (
      ((i.onmessage = (a) => {
        const { serialized: o, position: l } = a.data;
        ((this._geometry = new BufferGeometry()),
          this._geometry.setAttribute("position", new BufferAttribute(l, 3)),
          this._geometry.setIndex(new BufferAttribute(o.index, 1)),
          this._geometry.computeBoundingBox(),
          this._geometry.computeBoundingSphere(),
          (this._geometry.boundsTree = MeshBVH.deserialize(o, this._geometry, {
            setIndex: !1,
          })),
          (this._collider = new collider(this._geometry)),
          i.terminate(),
          this.isReady());
      }),
      !e.colliderGeometry)
    )
      throw new Error("Collider geometry not provided");
    const s =
      typeof e.colliderGeometry == "string"
        ? await geometryLoader.load(e.colliderGeometry)
        : e.colliderGeometry;
    ((this._colliderMesh = new Mesh(s)),
      this._colliderMesh.geometry.computeBoundingBox(),
      this._colliderMesh.geometry.computeBoundingSphere(),
      this._colliderMesh.updateMatrixWorld(!0),
      i.postMessage({
        position: this._colliderMesh.geometry.attributes.position.array,
        index: this._colliderMesh.geometry.index
          ? this._colliderMesh.geometry.index.array
          : null,
        matrixWorld: this._colliderMesh.matrixWorld.elements,
      }));
  }
  _update(e = 0, i = 1) {
    const s = this._characters._localObject;
    for (
      this._isMoving = e.length() > 1e-5,
        this._deltaRatioAccumulator += i,
        this._deltaRatioAccumulatorSteps = 0;
      this._deltaRatioAccumulator >= 1;
    ) {
      if (
        ((this._deltaRatioAccumulator = Math.max(
          0,
          this._deltaRatioAccumulator - 1,
        )),
        this._deltaRatioAccumulatorSteps++,
        this._positionPrevPhysics.copy(this._positionNextPhysics),
        (this._rotationPrevPhysics = this._rotationNextPhysics),
        (this._isAutoStepping = !1),
        this._isMoving)
      ) {
        const h = this._moveTowardsCameraTarget
          ? this._camera.baseTarget
          : this._positionPrevPhysics;
        if (
          (L(this, Rt).copy(this._camera.basePosition).sub(h).normalize(),
          L(this, Qt).crossVectors(s.up, L(this, Rt)),
          la.ensureRightVector(s.up, L(this, Rt), L(this, Qt)),
          L(this, ui).crossVectors(L(this, Qt), s.up),
          L(this, Gn).lookAt(L(this, ir), L(this, ui), s.up),
          L(this, gs).setFromRotationMatrix(L(this, Gn)),
          this._accelerationPhysics
            .copy(e)
            .multiplyScalar(this._positionForce)
            .applyQuaternion(L(this, gs)),
          this._autoStep && this._isOnFloor)
        ) {
          L(this, Rt).copy(this._accelerationPhysics).normalize();
          const p = 3,
            f = this._charactersCapsule.radius * 2;
          for (let _ = 0; _ < p; _++) {
            const x = ((_ + 1) / p) * f;
            (L(this, Qt)
              .copy(this._positionPrevPhysics)
              .addScaledVector(L(this, Rt), x),
              L(this, ui)
                .copy(L(this, Qt))
                .addScaledVector(s.up, this._charactersCapsule.radius * 2),
              this._rayCaster.set(
                L(this, ui),
                L(this, Qt).copy(s.up).negate(),
              ));
            const b = this._rayCaster.intersectObject(this._collider)[0];
            if (b) {
              const T = L(this, sr)
                  .setFromNormalAndCoplanarPoint(
                    s.up,
                    this._positionPrevPhysics,
                  )
                  .distanceToPoint(b.point),
                M = this._charactersCapsule.radius * 0.1,
                w = this._charactersCapsule.radius * 1.5;
              if (
                T > M &&
                T < w &&
                b.face.normal.dot(s.up) > this._floorDetectInclination
              ) {
                ((this._isAutoStepping = !0),
                  L(this, Qt)
                    .copy(b.point)
                    .addScaledVector(s.up, T * 0.5));
                const D = this._accelerationPhysics.length(),
                  R = this._positionForce * 0.05;
                this._accelerationPhysics
                  .copy(
                    L(this, Rt)
                      .subVectors(L(this, Qt), this._positionPrevPhysics)
                      .normalize(),
                  )
                  .multiplyScalar(D + R);
                break;
              }
            }
          }
        }
        const d = this._camera.isFollowCamera
          ? this._camera._spherical.theta
          : 0;
        this._rotationNextPhysics = math.lerp(
          this._rotationNextPhysics,
          math.getShortestRotationAngle(
            this._rotationNextPhysics,
            L(this, ms).setFromVector3(e).theta + d,
          ),
          this._directionLerp,
        );
      }
      (this._isOnFloor ||
        this._accelerationPhysics.add(
          L(this, Rt).copy(s.up).multiplyScalar(this._gravity),
        ),
        this._velocityPhysics.add(this._accelerationPhysics),
        this._accelerationPhysics.setScalar(0));
      const a =
        !this._isMoving &&
        s.userData.medium === this._characters.MEDIUMS.GROUND &&
        !this._needsToLand;
      ((this._velPhysicsDampInterpolation = a
        ? math.lerp(this._velPhysicsDampInterpolation, 0, 0.05)
        : 1),
        this._velocityPhysics.multiplyScalar(
          math.lerp(
            this._velPhysicsIdleDamp,
            this._velPhysicsDamp,
            this._velPhysicsDampInterpolation,
          ),
        ),
        this._velocityPhysics.clampLength(
          0,
          this._charactersCapsule.radius * 0.9 * this._substeps,
        ),
        this._isAutoStepping || (this._isOnFloor = !1),
        L(this, Ji).position.copy(this._positionPrevPhysics),
        L(this, Ji).quaternion.copy(s.quaternion),
        L(this, Ji).scale.copy(s.scale));
      for (let h = 0; h < this._substeps; h++) this._substep();
      (this._positionNextPhysics.copy(L(this, Ji).position),
        s.velocity.add(
          L(this, ui).subVectors(
            this._positionNextPhysics,
            this._positionPrevPhysics,
          ),
        ),
        s.velocity.multiplyScalar(this._characters._velocityCharDamp),
        (this._velocityVariation += L(this, ui).length()),
        (this._velocityVariation *= this._characters._velocityCharDamp));
      const o = s.velocity.length(),
        l =
          o < 0.001
            ? 1
            : 1 - Math.abs(L(this, Rt).copy(s.velocity).normalize().dot(s.up));
      ((s.velocityHorizontal = o * l),
        s.velocityHorizontal > this._rotVelocityMin &&
          (L(this, Rt)
            .copy(s.velocity)
            .applyAxisAngle(s.up, this._rotationPrevPhysics),
          L(this, ms).setFromVector3(
            L(this, Rt).applyQuaternion(
              L(this, gs).copy(s.quaternion).invert(),
            ),
          ),
          (this._rotationNextPhysics = math.lerp(
            this._rotationNextPhysics,
            math.getShortestRotationAngle(
              this._rotationNextPhysics,
              L(this, ms).theta,
            ),
            this._directionLerp *
              math.fit(
                s.velocityHorizontal,
                this._rotVelocityMin,
                this._rotVelocityMax,
                0,
                1,
              ),
          ))));
      const c = this._detectJump(s);
      (this._updateNearestVerticalPoint(c),
        this._checkFalling &&
          this._positionNextPhysics.y + this._fallLimitDistance <
            this._geometry.boundingBox.min.y &&
          this._snap(
            this._characters._initialPosition.toArray(),
            this._characters._initialRotation,
            this._characters._initialUp.toArray(),
          ));
    }
    (this._updatePosition(this._deltaRatioAccumulator),
      this._updateRotation(this._deltaRatioAccumulator));
  }
  _updatePosition(e = 1) {
    this._characters._localObject.position.lerpVectors(
      this._positionPrevPhysics,
      this._positionNextPhysics,
      e,
    );
  }
  _updateRotation(e = 1) {
    const i = this._characters._localObject,
      s = math.lerp(this._rotationPrevPhysics, this._rotationNextPhysics, e),
      a = s - i.rotationHorizontal;
    ((i.rotationHorizontal = s),
      L(this, Rt).set(0, 0, -1).applyQuaternion(i.quaternion),
      L(this, Rt).applyAxisAngle(i.up, a),
      L(this, Qt).crossVectors(i.up, L(this, Rt)),
      la.ensureRightVector(i.up, L(this, Rt), L(this, Qt)),
      L(this, ui).crossVectors(L(this, Qt), i.up),
      L(this, Gn).lookAt(L(this, ir), L(this, ui), i.up),
      i.quaternion.setFromRotationMatrix(L(this, Gn)));
  }
  _setFloorState(e = !1) {
    ((this._isOnFloor = e),
      (this._prevIsOnFloor = e),
      (this._characters._localObject.userData.medium = e
        ? this._characters.MEDIUMS.GROUND
        : this._characters.MEDIUMS.AIR),
      (this._needsToLand = !e));
  }
  _resetPhysics(e = !1) {
    (this._accelerationPhysics.setScalar(0),
      this._velocityPhysics.setScalar(0),
      (this._velocityVariation = 0),
      this._characters._localObject.velocity.setScalar(0),
      (this._characters._localObject.velocityHorizontal = 0),
      this._setFloorState(e));
  }
  _snap(e = [0, 0, 0], i = 0, s = [0, 1, 0], a = !1) {
    (this._positionPrevPhysics.fromArray(e),
      this._positionNextPhysics.fromArray(e),
      this._updatePosition(0),
      this._characters._localObject.up.fromArray(s).normalize(),
      (this._rotationPrevPhysics = i),
      (this._rotationNextPhysics = i),
      this._updateRotation(0),
      this._resetPhysics(a));
  }
  _substep() {
    const e = 1 / this._substeps;
    (L(this, Rt).copy(this._velocityPhysics).multiplyScalar(e),
      L(this, Ji).position.add(L(this, Rt)));
    const i = this._performShapecast(L(this, Ji), e);
    this._isAutoStepping ||
      this._velocityPhysics.addScaledVector(i, -i.dot(this._velocityPhysics));
  }
  _performShapecast(e, i) {
    (e.updateMatrix(),
      L(this, jt).copy(this._charactersCapsule.segment),
      (L(this, jt).start.y += this._charactersCapsule.radius),
      (L(this, jt).end.y += this._charactersCapsule.radius),
      L(this, jt).start.applyMatrix4(e.matrix),
      L(this, jt).end.applyMatrix4(e.matrix),
      L(this, nr).copy(L(this, jt)),
      L(this, Zi).makeEmpty(),
      L(this, Zi).expandByPoint(L(this, jt).start),
      L(this, Zi).expandByPoint(L(this, jt).end),
      L(this, Zi).min.addScalar(-this._charactersCapsule.radius),
      L(this, Zi).max.addScalar(this._charactersCapsule.radius),
      this._geometry.boundsTree.shapecast(this._shapecastFuncs));
    const s = L(this, Rt);
    s.subVectors(L(this, jt).start, L(this, nr).start);
    const a = Math.max(0, s.length() - 1e-5 * i);
    return (s.normalize(), e.position.addScaledVector(s, a), s);
  }
  _detectJump(e) {
    (L(this, Rt)
      .copy(this._positionNextPhysics)
      .add(L(this, Qt).copy(e.up).multiplyScalar(0.005)),
      L(this, Qt).copy(e.up).negate(),
      this._rayCaster.set(L(this, Rt), L(this, Qt)));
    const i = this._rayCaster.intersectObject(this._collider)[0],
      a = (i && typeof i.distance == "number" ? i.distance : 1 / 0) > 0.25,
      o = this._velocityVariation > 0.01;
    if (
      (!this._isOnFloor && !o && (this._isOnFloor = !0),
      this._prevIsOnFloor !== this._isOnFloor)
    )
      if (this._prevIsOnFloor) {
        const l = renderInfo.time;
        this._prevIsOnFloorTime === -1
          ? (this._prevIsOnFloorTime = l)
          : l - this._prevIsOnFloorTime > 0.045 &&
            a &&
            ((this._prevIsOnFloor = !1),
            (this._prevIsOnFloorTime = -1),
            (e.userData.medium = this._characters.MEDIUMS.AIR));
      } else {
        ((this._prevIsOnFloor = !0),
          (e.userData.medium = this._characters.MEDIUMS.GROUND));
        const l = L(this, sr)
          .setFromNormalAndCoplanarPoint(e.up, this._positionNextPhysics)
          .distanceToPoint(this._lastFloorPosition);
        (((this._needsToLand && l > -0.3) || l > 0.3) &&
          events$1.emit("character_physics_land"),
          (this._needsToLand = !1));
      }
    else this._prevIsOnFloorTime = -1;
    return (
      this._prevIsOnFloor ||
        (!a &&
          e.userData.medium === this._characters.MEDIUMS.AIR &&
          (e.userData.medium = this._characters.MEDIUMS.GROUND),
        a &&
          e.userData.medium !== this._characters.MEDIUMS.AIR &&
          (e.userData.medium = this._characters.MEDIUMS.AIR)),
      this._isOnFloor &&
        (this._jumpRequested &&
          ((this._jumpRequested = !1),
          this._velocityPhysics.add(
            L(this, Rt).copy(e.up).multiplyScalar(this._jumpForce),
          ),
          (this._needsToLand = !0),
          events$1.emit("character_physics_jump")),
        this._lastFloorPosition.copy(this._positionNextPhysics)),
      i
    );
  }
  _updateNearestVerticalPoint(e) {
    if (!e) {
      this._nearestVerticalPoint = -1;
      return;
    }
    const i = e.face,
      s = this._geometry.attributes.position,
      a = L(this, Rt).fromBufferAttribute(s, i.a).distanceToSquared(e.point),
      o = L(this, Rt).fromBufferAttribute(s, i.b).distanceToSquared(e.point),
      l = L(this, Rt).fromBufferAttribute(s, i.c).distanceToSquared(e.point);
    let c = i.a;
    (o < a && o < l && (c = i.b),
      l < a && l < o && (c = i.c),
      (this._nearestVerticalPoint = c));
  }
};
((ir = new WeakMap()),
  (ms = new WeakMap()),
  (gs = new WeakMap()),
  (Gn = new WeakMap()),
  (Rt = new WeakMap()),
  (Qt = new WeakMap()),
  (ui = new WeakMap()),
  (Ji = new WeakMap()),
  (jt = new WeakMap()),
  (nr = new WeakMap()),
  (Zi = new WeakMap()),
  (sr = new WeakMap()));
let collisionPhysics = la;
function WorkerWrapper(r) {
  return new Worker(
    `${client$1.absolutePath}/assets/workers/charactergeoworker.js`,
    { name: r == null ? void 0 : r.name },
  );
}
var rr;
const Mt = class Mt extends BatchedMesh {
  constructor(i) {
    super(
      Mt.MAX_CHARS,
      Mt.MAX_CHARS * Mt.MAX_VERTICES_PER_CHAR,
      Mt.MAX_CHARS * Mt.MAX_VERTICES_PER_CHAR * Mt.MAX_INDICES_PER_VERTEX,
      i.material ||
        new ShaderMaterial({
          uniforms: {
            batchingTexture: { value: null },
            batchingIdTexture: { value: null },
          },
          vertexShader: `

                    /* BATCHING */
                    #if ! defined(GL_ANGLE_multi_draw)
                        #define gl_DrawID _gl_DrawID
                        uniform int _gl_DrawID;
                    #endif
                    uniform highp sampler2D batchingTexture;
                    uniform highp usampler2D batchingIdTexture;

                    mat4 getBatchingMatrix(const in int i) {
                        int size = textureSize(batchingTexture, 0).x;
                        int j = i * 4;
                        int x = j % size;
                        int y = j / size;
                        vec4 v1 = texelFetch(batchingTexture, ivec2(x, y), 0);
                        vec4 v2 = texelFetch(batchingTexture, ivec2(x + 1, y), 0);
                        vec4 v3 = texelFetch(batchingTexture, ivec2(x + 2, y), 0);
                        vec4 v4 = texelFetch(batchingTexture, ivec2(x + 3, y), 0);
                        return mat4(v1, v2, v3, v4);
                    }

                    float getIndirectIndex(const in int i) {
                        int size = textureSize(batchingIdTexture, 0).x;
                        int x = i % size;
                        int y = i / size;
                        return float(texelFetch(batchingIdTexture, ivec2(x, y), 0).r);
                    }

                    /* SKINNING */
                    attribute vec4 skinIndex;
                    attribute vec4 skinWeight;
                    uniform sampler2D boneTexture;
                    mat4 bindMatrix = mat4(1.0);
                    mat4 bindMatrixInverse = mat4(1.0);
                    mat4 getBoneMatrix(const in float i, const in float id) {
                        int x = int(i) * 4;
                        int y = int(id);
                        vec4 v1 = texelFetch(boneTexture, ivec2(x, y), 0);
                        vec4 v2 = texelFetch(boneTexture, ivec2(x + 1, y), 0);
                        vec4 v3 = texelFetch(boneTexture, ivec2(x + 2, y), 0);
                        vec4 v4 = texelFetch(boneTexture, ivec2(x + 3, y), 0);
                        return mat4(v1, v2, v3, v4);
                    }

                    varying vec2 vUv;

                    void main() {
                        vUv = uv;

                        float batchID = getIndirectIndex(gl_DrawID);
                        mat4 batchingMatrix = getBatchingMatrix(batchID);
                        mat4 boneMatX = getBoneMatrix(skinIndex.x, batchID);
                        mat4 boneMatY = getBoneMatrix(skinIndex.y, batchID);
                        mat4 boneMatZ = getBoneMatrix(skinIndex.z, batchID);
                        mat4 boneMatW = getBoneMatrix(skinIndex.w, batchID);

                        mat4 skinMatrix = mat4(0.0);
                        skinMatrix += skinWeight.x * boneMatX;
                        skinMatrix += skinWeight.y * boneMatY;
                        skinMatrix += skinWeight.z * boneMatZ;
                        skinMatrix += skinWeight.w * boneMatW;

                        // normal
                        vec3 objectNormal = vec4(skinMatrix * vec4(normal, 0.0)).xyz;
                        mat3 bm = mat3(batchingMatrix);
                        vec3 transformedNormal = objectNormal;
                        transformedNormal /= vec3(dot(bm[0], bm[0]), dot(bm[1], bm[1]), dot(bm[2], bm[2]));
                        transformedNormal = bm * transformedNormal;
                        transformedNormal = normalMatrix * transformedNormal;
                        vNormal = normalize(transformedNormal);

                        // position
                        vec4 skinVertex = vec4(position, 1.0);
                        vec4 skinned = vec4(0.0);
                        skinned += boneMatX * skinVertex * skinWeight.x;
                        skinned += boneMatY * skinVertex * skinWeight.y;
                        skinned += boneMatZ * skinVertex * skinWeight.z;
                        skinned += boneMatW * skinVertex * skinWeight.w;
                        vec4 mvPosition = vec4(skinned.xyz, 1.0);
                        mvPosition = batchingMatrix * mvPosition;

                        mvPosition = modelViewMatrix * mvPosition;
                        gl_Position = projectionMatrix * mvPosition;
                    }
                `,
          fragmentShader: `
                    varying vec2 vUv;

                    void main() {
                        gl_FragColor = vec4(vUv, 0.0, 1.0);
                    }
                `,
        }),
    );
    oe(this, rr, new Matrix4());
    ((this._matricesTexture.needsUpdate = !0),
      (this._indirectTexture.needsUpdate = !0),
      this.material.uniforms.batchingTexture &&
        (this.material.uniforms.batchingTexture.value = this._matricesTexture),
      this.material.uniforms.batchingIdTexture &&
        (this.material.uniforms.batchingIdTexture.value =
          this._indirectTexture),
      i.customDepthMaterial &&
        (this.customDepthMaterial = i.customDepthMaterial),
      i.customDistanceMaterial &&
        (this.customDistanceMaterial = i.customDistanceMaterial),
      (this.frustumCulled = !1),
      (this.matrixWorldAutoUpdate = !0),
      (this.perObjectFrustumCulled = !1),
      (this.sortObjects = !1),
      (this.onBeforeShadow = () => {}),
      (this.onBeforeRender = () => {}),
      (this._animationOptions = i.animationOptions || []),
      (this._animationsWhileInAir = i.animationsWhileInAir || !1),
      (this._inactiveAnimations = Array.isArray(i.inactiveAnimations)
        ? i.inactiveAnimations
        : [i.inactiveAnimations || 4]),
      (this._skipBoundingVolumeModels = i.skipBoundingVolumeModels || []),
      (this._inactiveAnimation = this._inactiveAnimations[0]),
      (this.boundingBox = new Box3()),
      (this.boundingSphere = new Sphere()),
      (this.receiveShadow = i.skinShadows !== !1),
      (this.castShadow = this.receiveShadow));
    const s = math.ceilPowerOfTwo(Mt.MAX_BONES * 4),
      a = math.ceilPowerOfTwo(Mt.MAX_CHARS),
      o = new Float32Array(s * a * 4);
    ((this._boneTexture = new DataTexture(o, s, a, RGBAFormat, FloatType)),
      (this._boneTexture.needsUpdate = !0),
      (this._geoWorker = new WorkerWrapper()),
      (this._geoWorker.id = 0),
      (this._geoWorker.onmessage = this._receiveMergedGeo.bind(this)),
      (this._geoWorker.storage = {}),
      (this._localModelReady = new Promise((l) => {
        this._isLocalModelReady = l;
      })),
      (this._buffersToUpload = []));
  }
  static ensureAvatarUrl(i) {
    let s = i.replace(".", "");
    return (s.indexOf("avatar") !== 0 && (s = `avatar/${s}`), s);
  }
  static secureLerp(i) {
    return i > 0.9999 ? 1 : i < 1e-4 ? 0 : i;
  }
  get MAX_CHARS() {
    return Mt.MAX_CHARS;
  }
  async _initBatchedMeshes() {
    const { skin: i } = await this._loadModels(this._localObject);
    if (!i)
      throw new Error(
        "Initial character geometry could not be loaded/created.",
      );
    const s = new BufferGeometry();
    for (const o in i.geometry.attributes) {
      const l = i.geometry.getAttribute(o),
        { array: c, itemSize: h, normalized: d } = l,
        p = new c.constructor(Mt.MAX_VERTICES_PER_CHAR * h),
        f = new l.constructor(p, h, d);
      (f.setUsage(DynamicDrawUsage), s.setAttribute(o, f));
    }
    const a = this._maxVertexCount >= 65535 ? Uint32Array : Uint16Array;
    (s.setIndex(
      new BufferAttribute(
        new a(Mt.MAX_VERTICES_PER_CHAR * Mt.MAX_INDICES_PER_VERTEX),
        1,
      ).setUsage(DynamicDrawUsage),
    ),
      (s.boundingBox = new Box3()),
      (s.boundingSphere = new Sphere()),
      this._initializeGeometry(s));
    for (const o in this.geometry.attributes)
      (this.geometry.attributes[o].setUsage(DynamicDrawUsage),
        (this.geometry.attributes[o].needsUpdate = !0));
    (this.geometry.getIndex().setUsage(DynamicDrawUsage),
      (this.geometry.getIndex().needsUpdate = !0));
    for (let o = 0; o < this.maxInstanceCount; o++) {
      const l = this.addGeometry(s),
        c = this.addInstance(l);
      ((this._instanceInfo[c].active = !1),
        (this._instanceInfo[c].visible = !1));
    }
    (await this._loadBatchedGeometries(this._localObject),
      this._isLocalModelReady());
  }
  async _loadModels(i) {
    const s = i.userData;
    if (!s.modelFiles || !s.bonesFile || !s.animationFiles)
      throw new Error("Character geometry data is missing.");
    let a = null,
      o = null,
      l = null;
    if (
      (([a, o, l] = await Promise.all([
        Promise.all(
          s.modelFiles.map((p) =>
            geometryLoader.load(`${Mt.ensureAvatarUrl(p)}.drc`, !0),
          ),
        ),
        geometryLoader.load(`${Mt.ensureAvatarUrl(s.bonesFile)}.drc`, !0),
        Promise.all(
          s.animationFiles.map((p) =>
            geometryLoader.skinAnimation(`${Mt.ensureAvatarUrl(p)}.drc`, !0),
          ),
        ),
      ])),
      a.some((p) => p.type === "BoxGeometry") ||
        o.type === "BoxGeometry" ||
        l.some((p) => p.tracks.length === 0))
    )
      return !1;
    const c = [];
    s.modelFiles.forEach((p, f) => {
      for (let _ = 0; _ < this._skipBoundingVolumeModels.length; _++)
        if (p.match(this._skipBoundingVolumeModels[_])) {
          c.push(f);
          break;
        }
    });
    const h = this._geoWorker.id++;
    ((this._geoWorker.storage[h] = {}),
      (this._geoWorker.storage[h].promise = new Promise((p) => {
        this._geoWorker.storage[h].resolve = p;
      })),
      this._geoWorker.postMessage({
        id: h,
        models: a.map((p) => {
          const f = {};
          for (const _ in p.attributes)
            f[_] = {
              array: p.attributes[_].array,
              itemSize: p.attributes[_].itemSize,
            };
          return ((f.index = { array: p.getIndex().array, itemSize: 1 }), f);
        }),
        skipFromBounds: c,
      }));
    const d = await this._geoWorker.storage[h].promise;
    return (
      delete this._geoWorker.storage[h],
      { skin: createSkin(d, o), animations: l }
    );
  }
  _receiveMergedGeo(i) {
    const { id: s, arrays: a, volumes: o } = i.data,
      l = new BufferGeometry();
    for (const c in a)
      c === "index"
        ? l.setIndex(new BufferAttribute(a[c].array, a[c].itemSize))
        : l.setAttribute(c, new BufferAttribute(a[c].array, a[c].itemSize));
    ((l.boundingBox = new Box3()),
      l.boundingBox.min.fromArray(o.box.min),
      l.boundingBox.max.fromArray(o.box.max),
      (l.boundingSphere = new Sphere()),
      l.boundingSphere.center.fromArray(o.sphere.center),
      (l.boundingSphere.radius = o.sphere.radius * 2),
      this._geoWorker.storage[s].resolve(l));
  }
  async _loadBatchedGeometries(i) {
    const s = this.getModelsID(i),
      a = !!i.__loadingModels;
    if (((i.__loadingModels = s), a || i.isBeingRemoved)) return;
    i.modelsID = s;
    const o = i === this._localObject;
    o ||
      createTween(i.scale, {
        to: { x: 0, y: 0, z: 0 },
        ease: "power2.out",
        duration: 0.15,
      });
    const { skin: l, animations: c } = await this._loadModels(i);
    if (l && c && !i.isBeingRemoved) {
      const d = l.geometry;
      (o && this._collisionPhysics._updateCapsule(d.boundingBox),
        this.setGeometryAt(i.batchedIndex, d));
      const p = [i, []];
      for (const f in this.geometry.attributes) {
        if (!d.attributes[f]) continue;
        const _ = this.geometry.attributes[f].itemSize;
        p[1].push([
          f,
          this._geometryInfo[i.batchedIndex].vertexStart * _,
          d.attributes[f].count * _,
        ]);
      }
      p[1].push([
        "index",
        this._geometryInfo[i.batchedIndex].indexStart,
        d.getIndex().count,
      ]);
      for (let f = this._buffersToUpload.length - 1; f >= 0; f--)
        this._buffersToUpload[f][0].batchedIndex === i.batchedIndex &&
          this._buffersToUpload.splice(f, 1);
      (o ? this._buffersToUpload.unshift(p) : this._buffersToUpload.push(p),
        (i.animationProps.weights = new Array(i.animationProps.weights.length)
          .fill(0)
          .map((f, _) => i.animationProps.weights[_] || 0)),
        (i.animationProps.mixer = new AnimationMixer(l)),
        (i.animationProps.actions = c.map((f, _) => {
          var b;
          const x = i.animationProps.mixer.clipAction(f.clone());
          return (
            x.setEffectiveTimeScale(
              ((b = this._animationOptions[_]) == null ? void 0 : b.speed) || 1,
            ),
            x.play(),
            (x.enabled = !1),
            x
          );
        })));
    }
    const h = i.__loadingModels;
    if ((delete i.__loadingModels, i.modelsID !== h))
      return this._loadBatchedGeometries(i);
  }
  _uploadBuffersPerFrame() {
    if (this._buffersToUpload.length === 0) return;
    const i = this._buffersToUpload[0],
      s = i[0],
      a = s === this._localObject,
      o = i[1],
      l = o[0],
      h =
        l[0] === "index"
          ? this.geometry.getIndex()
          : this.geometry.getAttribute(l[0]),
      d = a ? 1 / 0 : 512,
      p = Math.min(l[2], d);
    if (
      (h.addUpdateRange(l[1], p), (h.needsUpdate = !0), (l[2] -= p), l[2] <= 0)
    )
      if ((o.shift(), o.length === 0)) {
        const f = this._buffersToUpload.indexOf(i);
        (f !== -1 && this._buffersToUpload.splice(f, 1),
          !a &&
            !s.isBeingRemoved &&
            createTween(s.scale, {
              to: { x: 1, y: 1, z: 1 },
              ease: "power2.out",
              duration: 0.35,
            }));
      } else a && this._uploadBuffersPerFrame();
    else l[1] += p;
  }
  _updateAnimations(i, s = 1, a = 1) {
    const o = i.animationProps.weights,
      l = math.efit(i.velocityHorizontal, 0.001, 0.075, 0, 1);
    ((o[0] = Mt.secureLerp(math.lerp(o[0], math.fit(l, 0, 1, 1, 0), s))),
      (o[2] = Mt.secureLerp(math.lerp(o[2], math.fit(l, 1.8, 2.1, 0, 1), a))),
      (o[1] = 1 - o[2]));
    const c = 1 - o[0];
    ((o[1] *= c), (o[2] *= c));
    const h = i.userData.medium === this.MEDIUMS.AIR;
    o[3] = Mt.secureLerp(math.lerp(o[3], h ? 1 : 0, s));
    const d = this._animationsWhileInAir ? !0 : !h;
    for (let x = 4; x < o.length; x++) {
      const b = d && i.userData.animation === x;
      o[x] = Mt.secureLerp(math.lerp(o[x], b ? 1 : 0, a));
    }
    if (
      !i._inFrustumOfLocalCharacter ||
      i._distanceToLocalCharacter > Mt.UPDATE_DISTANCE
    )
      return;
    const p = math.fit(
      i._distanceToLocalCharacter,
      Mt.UPDATE_DISTANCE * 0.1,
      Mt.UPDATE_DISTANCE,
      0,
      Mt.UPDATE_DISTANCE_MULT,
    );
    if (
      renderInfo.time - i.animationProps.lastUpdate < p ||
      ((i.animationProps.lastUpdate = renderInfo.time), !i.animationProps.mixer)
    )
      return;
    (i.animationProps.actions.forEach((x, b) => {
      let T = 0;
      for (let D = o.length - 1; D > Math.max(2, b); D--) T += o[D];
      const M = 1 - math.clamp(T, 0, 1),
        w = o[b] * M;
      ((x.enabled = w > 0), x.setEffectiveWeight(w));
    }),
      i.animationProps.mixer.setTime(
        renderInfo.time + i.animationProps.offset,
      ));
    const f = i.animationProps.mixer._root;
    f.children.forEach((x) => x.updateMatrixWorld());
    const _ = i.batchedIndex * this._boneTexture.image.width * 4;
    for (let x = 0; x < f.skeleton.bones.length; x++)
      (L(this, rr).multiplyMatrices(
        f.skeleton.bones[x].matrixWorld,
        f.skeleton.boneInverses[x],
      ),
        L(this, rr).toArray(this._boneTexture.image.data, _ + x * 16));
  }
  _updateMultiDrawAndTextures() {
    const i = this.geometry.getIndex().array.BYTES_PER_ELEMENT;
    let s = 0;
    for (let a = 0; a < this._instanceInfo.length; a++)
      if (this._instanceInfo[a].visible && this._instanceInfo[a].active) {
        const o = this._instanceInfo[a].geometryIndex,
          l = this._geometryInfo[o];
        ((this._multiDrawStarts[s] = l.start * i),
          (this._multiDrawCounts[s] = l.count),
          (this._indirectTexture.image.data[s] = a),
          s++);
      }
    ((this._multiDrawCount = s),
      (this._indirectTexture.needsUpdate = !0),
      (this._matricesTexture.needsUpdate = !0),
      (this._boneTexture.needsUpdate = !0));
  }
  setGeometryAt(i, s) {
    const a = s.getIndex(),
      o = this._geometryInfo[i];
    if (
      a.count > o.reservedIndexCount ||
      s.attributes.position.count > o.reservedVertexCount
    )
      throw new Error(
        "BatchedMesh: Reserved space not large enough for provided geometry.",
      );
    const l = o.vertexStart;
    o.vertexCount = s.getAttribute("position").count;
    for (const d in this.geometry.attributes) {
      const p = s.getAttribute(d),
        f = this.geometry.getAttribute(d);
      f.array.set(p.array, l * f.itemSize);
    }
    const c = this.geometry.getIndex(),
      h = o.indexStart;
    o.indexCount = s.getIndex().count;
    for (let d = 0; d < a.count; d++) c.setX(h + d, l + a.getX(d));
    return (
      (o.start = o.indexStart),
      (o.count = o.indexCount),
      o.boundingBox === null && (o.boundingBox = new Box3()),
      o.boundingSphere === null && (o.boundingSphere = new Sphere()),
      o.boundingBox.copy(s.boundingBox),
      o.boundingSphere.copy(s.boundingSphere),
      i
    );
  }
  dispose() {
    (super.dispose(),
      this._geoWorker.terminate(),
      this._boneTexture.dispose(),
      (this._boneTexture = null));
  }
};
((rr = new WeakMap()),
  Ye(Mt, "MAX_CHARS", 15),
  Ye(Mt, "MAX_VERTICES_PER_CHAR", 5 * 1e3),
  Ye(Mt, "MAX_INDICES_PER_VERTEX", 5),
  Ye(Mt, "MAX_BONES", 32),
  Ye(Mt, "UPDATE_DISTANCE", 75),
  Ye(Mt, "UPDATE_DISTANCE_MULT", 0.3));
let characterBatchedSkinnedMesh = Mt;
var blendmodes_default = `float blendAdd(in float base, in float blend) {
    return min(base + blend, 1.);
}

vec3 blendAdd(in vec3 base, in vec3 blend) {
    return min(base + blend, vec3(1.));
}

vec3 blendAdd(in vec3 base, in vec3 blend, float opacity) {
    return (blendAdd(base, blend) * opacity + base * (1. - opacity));
}

float blendAverage(in float base, in float blend) {
    return (base + blend) * .5;
}

vec3 blendAverage(in vec3 base, in vec3 blend) {
    return (base + blend) * .5;
}

vec3 blendAverage(in vec3 base, in vec3 blend, float opacity) {
    return (blendAverage(base, blend) * opacity + base * (1. - opacity));
}

float blendColorBurn(in float base, in float blend) {
    return (blend == 0.)? blend: max((1. - ((1. - base ) / blend)), 0.);
}

vec3 blendColorBurn(in vec3 base, in vec3 blend) {
    return vec3(blendColorBurn(base.r, blend.r),
                blendColorBurn(base.g, blend.g),
                blendColorBurn(base.b, blend.b));
}

vec3 blendColorBurn(in vec3 base, in vec3 blend, in float opacity) {
    return (blendColorBurn(base, blend) * opacity + base * (1. - opacity));
}

float blendColorDodge(in float base, in float blend) {
    return (blend == 1.)? blend: min( base / (1. - blend), 1.);
}

vec3 blendColorDodge(in vec3 base, in vec3 blend) {
    return vec3(blendColorDodge(base.r, blend.r),
                blendColorDodge(base.g, blend.g),
                blendColorDodge(base.b, blend.b));
}

vec3 blendColorDodge(in vec3 base, in vec3 blend, in float opacity) {
    return (blendColorDodge(base, blend) * opacity + base * (1. - opacity));
}

float blendDarken(in float base, in float blend) {
    return min(blend,base);
}

vec3 blendDarken(in vec3 base, in vec3 blend) {
    return vec3(blendDarken(base.r, blend.r),
                blendDarken(base.g, blend.g),
                blendDarken(base.b, blend.b));
}

vec3 blendDarken(in vec3 base, in vec3 blend, in float opacity) {
    return (blendDarken(base, blend) * opacity + base * (1. - opacity));
}

float blendDifference(in float base, in float blend) {
    return abs(base-blend);
}

vec3 blendDifference(in vec3 base, in vec3 blend) {
    return abs(base-blend);
}

vec3 blendDifference(in vec3 base, in vec3 blend, in float opacity) {
    return (blendDifference(base, blend) * opacity + base * (1. - opacity));
}

float blendExclusion(in float base, in float blend) {
    return base + blend - 2. * base * blend;
}

vec3 blendExclusion(in vec3 base, in vec3 blend) {
    return base + blend - 2. * base * blend;
}

vec3 blendExclusion(in vec3 base, in vec3 blend, in float opacity) {
    return (blendExclusion(base, blend) * opacity + base * (1. - opacity));
}

float blendVividLight(in float base, in float blend) {
    return (blend < .5)? blendColorBurn(base, (2.*blend)): blendColorDodge(base, (2. * (blend - .5)));
}

vec3 blendVividLight(in vec3 base, in vec3 blend) {
    return vec3(blendVividLight(base.r, blend.r),
                            blendVividLight(base.g, blend.g),
                            blendVividLight(base.b, blend.b));
}

vec3 blendVividLight(in vec3 base, in vec3 blend, in float opacity) {
    return (blendVividLight(base, blend) * opacity + base * (1. - opacity));
}

float blendHardMix(in float base, in float blend) {
    return (blendVividLight(base, blend) < .5)? 0.: 1.;
}

vec3 blendHardMix(in vec3 base, in vec3 blend) {
    return vec3(blendHardMix(base.r, blend.r),
                blendHardMix(base.g, blend.g),
                blendHardMix(base.b, blend.b));
}

vec3 blendHardMix(in vec3 base, in vec3 blend, in float opacity) {
    return (blendHardMix(base, blend) * opacity + base * (1. - opacity));
}

float blendLighten(in float base, in float blend) {
    return max(blend, base);
}

vec3 blendLighten(in vec3 base, in vec3 blend) {
    return vec3(blendLighten(base.r, blend.r),
                blendLighten(base.g, blend.g),
                blendLighten(base.b, blend.b));
}

vec3 blendLighten(in vec3 base, in vec3 blend, in float opacity) {
    return (blendLighten(base, blend) * opacity + base * (1. - opacity));
}

float blendLinearBurn(in float base, in float blend) {
  
    return max(base + blend - 1., 0.);
}

vec3 blendLinearBurn(in vec3 base, in vec3 blend) {
  
    return max(base + blend - vec3(1.), vec3(0.));
}

vec3 blendLinearBurn(in vec3 base, in vec3 blend, in float opacity) {
    return (blendLinearBurn(base, blend) * opacity + base * (1. - opacity));
}

float blendLinearDodge(in float base, in float blend) {
  
    return min(base + blend, 1.);
}

vec3 blendLinearDodge(in vec3 base, in vec3 blend) {
  
    return min(base + blend, vec3(1.));
}

vec3 blendLinearDodge(in vec3 base, in vec3 blend, in float opacity) {
    return (blendLinearDodge(base, blend) * opacity + base * (1. - opacity));
}

float blendLinearLight(in float base, in float blend) {
  return blend < .5? blendLinearBurn(base, (2. * blend)): blendLinearDodge(base, (2. * (blend- .5)));
}

vec3 blendLinearLight(in vec3 base, in vec3 blend) {
  return vec3(blendLinearLight(base.r, blend.r),
              blendLinearLight(base.g, blend.g),
              blendLinearLight(base.b, blend.b));
}

vec3 blendLinearLight(in vec3 base, in vec3 blend, in float opacity) {
    return (blendLinearLight(base, blend) * opacity + base * (1. - opacity));
}

float blendMultiply(in float base, in float blend) {
    return base * blend;
}

vec3 blendMultiply(in vec3 base, in vec3 blend) {
    return base * blend;
}

vec3 blendMultiply(in vec3 base, in vec3 blend, float opacity) {
    return (blendMultiply(base, blend) * opacity + base * (1. - opacity));
}

float blendNegation(in float base, in float blend) {
    return 1. - abs(1. - base - blend);
}

vec3 blendNegation(in vec3 base, in vec3 blend) {
    return vec3(1.) - abs(vec3(1.) - base - blend);
}

vec3 blendNegation(in vec3 base, in vec3 blend, in float opacity) {
    return (blendNegation(base, blend) * opacity + base * (1. - opacity));
}

float blendOverlay(in float base, in float blend) {
    return (base < .5)? (2.*base*blend): (1. - 2. * (1. - base) * (1. - blend));
}

vec3 blendOverlay(in vec3 base, in vec3 blend) {
    return vec3(blendOverlay(base.r, blend.r),
                blendOverlay(base.g, blend.g),
                blendOverlay(base.b, blend.b));
}

vec3 blendOverlay(in vec3 base, in vec3 blend, in float opacity) {
    return (blendOverlay(base, blend) * opacity + base * (1. - opacity));
}

float blendHardLight(in float base, in float blend) {
    return blendOverlay(blend, base);
}

vec3 blendHardLight(in vec3 base, in vec3 blend) {
    return blendOverlay(blend, base);
}

vec3 blendHardLight(in vec3 base, in vec3 blend, in float opacity) {
    return (blendHardLight(base, blend) * opacity + base * (1. - opacity));
}

float blendPhoenix(in float base, in float blend) {
    return min(base, blend) - max(base, blend) + 1.;
}

vec3 blendPhoenix(in vec3 base, in vec3 blend) {
    return min(base, blend) - max(base, blend) + vec3(1.);
}

vec3 blendPhoenix(in vec3 base, in vec3 blend, in float opacity) {
    return (blendPhoenix(base, blend) * opacity + base * (1. - opacity));
}

float blendPinLight(in float base, in float blend) {
    return (blend < .5)? blendDarken(base, (2.*blend)): blendLighten(base, (2. * (blend - .5)));
}

vec3 blendPinLight(in vec3 base, in vec3 blend) {
    return vec3(blendPinLight(base.r, blend.r),
                blendPinLight(base.g, blend.g),
                blendPinLight(base.b, blend.b));
}

vec3 blendPinLight(in vec3 base, in vec3 blend, in float opacity) {
    return (blendPinLight(base, blend) * opacity + base * (1. - opacity));
}

float blendReflect(in float base, in float blend) {
    return (blend == 1.)? blend : min(base * base / (1. - blend), 1.);
}

vec3 blendReflect(in vec3 base, in vec3 blend) {
    return vec3(blendReflect(base.r, blend.r),
                blendReflect(base.g, blend.g),
                blendReflect(base.b, blend.b));
}

vec3 blendReflect(in vec3 base, in vec3 blend, in float opacity) {
    return (blendReflect(base, blend) * opacity + base * (1. - opacity));
}

float blendGlow(in float base, in float blend) {
    return blendReflect(blend, base);
}

vec3 blendGlow(in vec3 base, in vec3 blend) {
    return blendReflect(blend, base);
}

vec3 blendGlow(in vec3 base, in vec3 blend, in float opacity) {
    return (blendGlow(base, blend) * opacity + base * (1. - opacity));
}

float blendScreen(in float base, in float blend) {
    return 1. - ((1. - base) * (1. - blend));
}

vec3 blendScreen(in vec3 base, in vec3 blend) {
    return vec3(blendScreen(base.r, blend.r),
                blendScreen(base.g, blend.g),
                blendScreen(base.b, blend.b));
}

vec3 blendScreen(in vec3 base, in vec3 blend, float opacity) {
    return (blendScreen(base, blend) * opacity + base * (1. - opacity));
}

float blendSoftLight(in float base, in float blend) {
    return (blend < .5)? (2. * base * blend + base * base * (1. - 2.*blend)): (sqrt(base) * (2. * blend - 1.) + 2. * base * (1. - blend));
}

vec3 blendSoftLight(in vec3 base, in vec3 blend) {
    return vec3(blendSoftLight(base.r, blend.r),
                blendSoftLight(base.g, blend.g),
                blendSoftLight(base.b, blend.b));
}

vec4 blendSoftLight(in vec4 base, in vec4 blend) {
    return vec4(blendSoftLight( base.r, blend.r ),
                blendSoftLight( base.g, blend.g ),
                blendSoftLight( base.b, blend.b ),
                blendSoftLight( base.a, blend.a )
    );
}

vec3 blendSoftLight(in vec3 base, in vec3 blend, in float opacity) {
    return (blendSoftLight(base, blend) * opacity + base * (1. - opacity));
}

float blendSubtract(in float base, in float blend) {
    return max(base + blend - 1., 0.);
}

vec3 blendSubtract(in vec3 base, in vec3 blend) {
    return max(base + blend - vec3(1.), vec3(0.));
}

vec3 blendSubtract(in vec3 base, in vec3 blend, in float opacity) {
    return (blendSubtract(base, blend) * opacity + base * (1. - opacity));
}`;

export { ANIMATIONS, AVERAGE, BIN_COUNT, BOUNDING_DATA_INDEX, BYTES_PER_NODE, BufferStack, CENTER, CONTAINED, COUNT, Co, DEFAULT_OPTIONS, ExtendedTriangle, ExtendedTrianglePool, ExtendedTrianglePoolBase, FLOAT32_EPSILON, GPUSim, Ga, Gn, IS_GT_REVISION_169, IS_LEAF, IS_LEAFNODE_FLAG, Ji, LEFT_NODE, Lr, MAX_POINTER, MeshBVH, MeshBVHNode, Mt, MultipleRenderPass, Ni, OFFSET, OrientedBox, PlanetMesh, PrimitivePool, Qt, RIGHT_NODE, Rt, SAH, SKIP_GENERATION, SPLIT_AXIS, SeparatingAxisBounds, So, TRAVERSAL_COST, TRIANGLE_INTERSECT_COST, Ur, Vt, WorkerWrapper, WorkerWrapper$1, ZERO_EPSILON, Zi, _BufferStack, _active, _batchIntersects, _box1, _box2, _boxPool, _bufferStack1, _bufferStack2, _c0$3, _clearColor, _intersectionPoint, _intersectsGeometry, _intersectsGeometry$1, _leftBox1, _leftBox2, _m0$3, _mesh, _normalA, _normalB, _normalC, _populateBuffer, _raycast, _raycast$1, _raycastFirst, _raycastFirst$1, _rightBox1, _rightBox2, _s$5, _traverse, _uvA, _uvB, _uvC, _v0$e, _v0$f, _v0$g, _v0$h, _v1$9, _v1$a, _v1$b, _v2$2, _vA, _vB, _vC, _worldScale, _xyzFields, _xyzFields$1, aastep_default, acceleratedBatchedMeshRaycast, acceleratedMeshRaycast, acceleratedRaycast, addPostProcessing$1, adjustOutlinesUniforms$1, arrayToBox, atmosphere, audioController, baseShader, base_default, batchedGPU, binsSort, birds, blendmodes_default, boundingBox, boundingBox$1, boxPool, boxStack, buildPackedTree, buildTree, bvhcast, cables$1, characterBatchedSkinnedMesh, checkBufferGeometryIntersection, checkIntersection, closestPointLineToLine, closestPointToGeometry, closestPointToGeometry_indirect, closestPointToPoint, closestPointsSegmentToSegment, cloudMaterial, collider, collisionPhysics, colorutils_default, computeSurfaceArea, computeTriangleBounds, convertRaycastIntersect, copyBounds, countNodes, createFontMaterial, createParticlesGeometry, customUniforms$1, custom_default, depthMaterial, depth_default, direction, encoding_default, ensureIndex, er, expandByTriangleBounds, falloff_default, fit_default, float32Array, fogUniforms, fog_default, followCSM, followCamera, followCamera$1, fragment, galaxies, generateIndirectBuffer, getAverage, getBounds, getFullGeometryRange, getIndexArray, getLongestEdgeIndex, getOptimalSplit, getRootIndexRanges, getTerrainNoise, getTriCount, getTweakedLightsFragment, getVertexCount, global$1, globalUBO_default, globalWebGL, gs, hasGroupGaps, intersectClosestTri, intersectClosestTri_indirect, intersectRay, intersectTri, intersectTris, intersectTris_indirect, intersectsGeometry, intersectsGeometry_indirect, introMaterial, invertedMat, invertedMat$1, ir, isNearZero, isSharedArrayBufferSupported, iterateOverTriangles, iterateOverTriangles_indirect, jt, la, leftBounds, lerpfriction_default, lightsFragmentBegin, linearstep_default, lut_default, material$1, matrixutils_default, meshText, ms, msdf_default, nr, obb, obb$1, obb$2, obb$3, obb$4, obb2, obb2$1, obb2$2, obb2$3, origBatchedRaycastFunc, origMeshRaycastFunc, outlines$1, particles, particlesGPU, particlesGPU$1, partition, partition_indirect, planet$1, populateBuffer, postprocessing, ray, raycast, raycastFirst, raycastFirst_indirect, raycast_indirect, refit, refit_indirect, rotate_default, rr, sahBins, setTriangle, shapecast, shapecastTraverse, sinenoise_default, sky$1, skyMaterial, slugfs_default, slugvs_default, sphereIntersectTriangle, sr, startGeo, tagsRegex, temp, temp1, temp1$1, temp1$2, temp2, temp2$1, temp3, temp3$1, temp4, temp4$1, tempBox, tempMatrix, tempMatrix$1, title$1, tmpInverseMatrix, tr, triangle, triangle$1, triangle2, triangle2$1, triplanar_default, ui, uint16Array, uint32Array, uint8Array, uniforms, unionBounds, vertex, waterMaterial, waterfall, wo, za };
