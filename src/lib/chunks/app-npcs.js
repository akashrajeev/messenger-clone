// app-npcs — reconstructed from messenger.abeto.co bundle (Vite chunk App3D-DwM1eiaC.js)
import { AnimationMixer, BackSide, BatchedMesh, BufferAttribute, BufferGeometry, Color, CustomBlending, DepthTexture, DirectionalLight, DoubleSide, FrontSide, Frustum, Group, HalfFloatType, InstancedMesh, Matrix4, Mesh, MeshDepthMaterial, Object3D, OneFactor, OrthographicCamera, PerspectiveCamera, PlaneGeometry, Quaternion, RGBADepthPacking, Scene, ShaderMaterial, SkinnedMesh, Sphere, SphereGeometry, Spherical, SrcAlphaFactor, UniformsLib, UniformsUtils, Vector2, Vector3, WebGLRenderTarget, ZeroFactor } from './vendor-three-core.js';
import { characters$1, clone } from './app-characters.js';
import { client$1, createDelayedCall, createTween, events$1, gui$1, math, meshInteraction, miscutils, renderInfo } from './app-core.js';
import { MultipleRenderPass, PlanetMesh, aastep_default, addPostProcessing$1, atmosphere, audioController, batchedGPU, birds, cables$1, characterBatchedSkinnedMesh, colorutils_default, custom_default, depth_default, encoding_default, falloff_default, fit_default, fogUniforms, fog_default, followCSM, followCamera$1, fragment, galaxies, getTerrainNoise, global$1, globalUBO_default, linearstep_default, lut_default, matrixutils_default, meshText, particles, planet$1, rotate_default, sinenoise_default, sky$1, slugfs_default, slugvs_default, title$1, uniforms, vertex, waterfall } from './app-world.js';
import { L, Ye, oe } from './vendor-svelte-runtime.js';
import { createInstancedGeometryPatches, geometryLoader, glyphLoader, mergeGeometries, textureLoader } from './vendor-ktx2-gltf.js';
import { RenderPass$1, scene } from './vendor-postprocessing.js';

class NPCSkinnedMesh extends SkinnedMesh {
  static createAction({
    mixer: e,
    animation: i,
    options: s = {},
    enabled: a = !1,
  } = {}) {
    const o = e.clipAction(i.clone());
    return (
      o.setEffectiveTimeScale(s.speed || 1),
      o.setEffectiveWeight(a ? 1 : 0),
      (o.weight = 1),
      a ? o.play() : (o.enabled = !1),
      o
    );
  }
  constructor({
    skin: e,
    material: i,
    depthMaterial: s,
    animations: a = [],
    animationsOptions: o = [],
  } = {}) {
    const l = clone(e);
    (super(l.geometry, i),
      (this.customDepthMaterial = s),
      (l.skeleton._originalUpdate = l.skeleton.update),
      (l.skeleton.update = () => {}),
      l.children.forEach((c) => this.add(c)),
      this.bind(l.skeleton),
      this.skeleton.computeBoneTexture(),
      (this._mixer = new AnimationMixer(this)),
      (this._mixerOffset = Math.random() * 100),
      (this._actions = {}),
      (this._activeAction = null),
      (this._lastUpdate = -Math.random()),
      ["idle", "talk", "idleTalk", "walk"].forEach((c, h) => {
        if (!a[h]) return;
        const d = !this._activeAction;
        ((this._actions[c] = NPCSkinnedMesh.createAction({
          mixer: this._mixer,
          animation: a[h],
          options: o[h] || {},
          enabled: d,
        })),
          d && (this._activeAction = this._actions[c]));
      }),
      this._mixer.setTime(renderInfo.time + this._mixerOffset),
      this.updateMatrixWorld());
  }
  updateMatrixWorld() {
    if (!this._actions.idle || !this._actions.talk) return;
    let e = this._activeAction;
    if (
      (this._talking
        ? this._talkAnimationPlaying
          ? (e = this._actions.talk)
          : (e = this._actions.idleTalk)
        : this._isClose &&
            (this._alwaysFaceCharacter ||
              this._characters.interactingElement === this)
          ? (e = this._actions.idle)
          : this._curve
            ? (e = this._actions.walk)
            : (e = this._actions.idle),
      this._activeAction !== e)
    ) {
      let i = 0.5;
      ((this._activeAction === this._actions.talk ||
        e === this._actions.talk) &&
        (i = 1),
        this._activeAction._scheduleFading(
          i * 2,
          this._activeAction.getEffectiveWeight(),
          0,
        ),
        (e.enabled = !0),
        e._scheduleFading(i, e.getEffectiveWeight(), 1).play(),
        (this._activeAction = e));
    }
    (this.updateMatrix(),
      this.matrixWorld.copy(this.matrix),
      this.children.forEach((i) => {
        i.isBone || i.updateMatrixWorld();
      }));
  }
  onBeforeRender() {
    if (miscutils.hasRunThisFrame(this.skeleton)) return;
    const e = math.fit(
      this._distanceToCharacter,
      characterBatchedSkinnedMesh.UPDATE_DISTANCE * 0.1,
      characterBatchedSkinnedMesh.UPDATE_DISTANCE,
      0,
      characterBatchedSkinnedMesh.UPDATE_DISTANCE_MULT,
    );
    renderInfo.time - this._lastUpdate < e ||
      ((this._lastUpdate = renderInfo.time),
      this._mixer.setTime(renderInfo.time + this._mixerOffset),
      this.children.forEach((i) => {
        i.isBone && i.updateMatrixWorld();
      }),
      this.bindMatrixInverse.copy(this.matrixWorld).invert(),
      this.skeleton._originalUpdate());
  }
}
function createMaterial$1(r) {
  return new ShaderMaterial({
    uniformsGroups: [global$1.UBO],
    uniforms: {
      uColor1: { value: new Color() },
      uColor2: { value: new Color() },
      tBand: { value: null },
      tCurve: { value: null },
      uShowDistance: { value: 1 },
      uScale: { value: 1 },
      uShow: { value: 1 },
      uPulse: { value: 0 },
      uWiggleDir: { value: new Vector3(0, 1, 0) },
    },
    vertexShader: `
            ${globalUBO_default}
            ${matrixutils_default}
            ${slugvs_default}

            varying vec2 vUv;
            varying vec2 vHighPrecisionZW;

            uniform float uShowDistance;
            uniform float uScale;
            uniform float uShow;
            uniform float uPulse;
            uniform vec3 uWiggleDir;

            void main() {
                vUv = uv;

                vec3 pos = SlugVS();
                vec3 wPos = (modelMatrix * vec4(pos, 1.0)).xyz;

                float scale = smoothstep(uShowDistance, uShowDistance * 0.8, distance(wPos, cameraPosition)) * uScale * uShow;
                scale = mix(scale, scale * 1.2, uPulse);

                pos *= scale;
                pos += uWiggleDir * (0.05 + 0.05 * sin(time * 4.0));

                gl_Position = projectionMatrix * viewMatrix * billboardModelMatrix() * vec4(pos, 1.0);
                vHighPrecisionZW = gl_Position.zw;
            }
        `,
    fragmentShader: `
            layout(location = 1) out highp vec4 gInfo;

            ${slugfs_default}

            varying vec2 vUv;
            varying vec2 vHighPrecisionZW;

            uniform sampler2D tCurve;
            uniform usampler2D tBand;
            uniform vec3 uColor1;
            uniform vec3 uColor2;

            void main() {
                vec4 color = RenderSlug(tCurve, tBand, vTexCoord, vColor, vBanding, vGlyph);
                if (color.w * vColor.w < 0.001) discard;

                gl_FragColor = vec4(color.rgb, 0.0);
                gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec3(0.0));
            }
        `,
  });
}
var Cr;
class topIcon extends Group {
  constructor({
    object: i = null,
    iconFiles: s = [],
    color1: a = "#f5fdff",
    color2: o = "#a7c3fb",
    colorHighlight: l = "#47ebcf",
    sizeActive: c = 0.35,
    sizeInactive: h = 0.35,
    center: d = "bottom",
    offset: p = [0, 0.1, 0],
    wiggleDirection: f = [0, 1, 0],
    materialGenerator: _ = createMaterial$1,
  } = {}) {
    super();
    oe(this, Cr, new Vector3());
    ((this.name = `icon - ${i.name}`),
      (this.visible = !1),
      (this.ready = miscutils.deferred()),
      (this._object = i),
      (this._iconFiles = s),
      (this._sizeActive = c),
      (this._sizeInactive = h),
      (this._center = d),
      (this._offset = new Vector3().fromArray(p)),
      (this._wiggleDirection = new Vector3().fromArray(f)),
      (this._materialGenerator = _),
      (this._color1 = new Color(a)),
      (this._color2 = new Color(o)),
      (this._colorHighlight = new Color(l)),
      (this._colorTarget = this._color2.clone()),
      (this._active = !0),
      (this._visibilityDistance = 20),
      (this._isClose = !1),
      (this._show = 1),
      (this._hasUpdatedOnce = !1),
      this._createIcons());
  }
  async _createIcons() {
    var o, l, c, h;
    const i = this._iconFiles.map((d) =>
        Promise.all([
          glyphLoader.loadTexture(d, "band"),
          glyphLoader.loadTexture(d, "curve"),
          glyphLoader.loadGeometry(d, { size: 1 }),
        ]),
      ),
      [s, a] = await Promise.all(i);
    ([s[2], a[2]].forEach((d, p) => {
      this._center === "bottom"
        ? d.translate(0, d.boundingBox.max.y, 0)
        : this._center === "up" && d.translate(0, d.boundingBox.min.y, 0);
      const f = p === 0 ? this._sizeInactive : this._sizeActive;
      d.scale(f, f, f);
    }),
      (this._inactiveIcon = new Mesh(
        s[2],
        this._materialGenerator("inactive"),
      )),
      (this._inactiveIcon.name = "inactive"),
      (this._inactiveIcon.originalScale = this._inactiveIcon.scale.clone()),
      (o = this._inactiveIcon.material.uniforms.uColor1) == null ||
        o.value.copy(this._color1),
      (l = this._inactiveIcon.material.uniforms.uColor2) == null ||
        l.value.copy(this._color2),
      (this._inactiveIcon.material.uniforms.tBand.value = s[0]),
      (this._inactiveIcon.material.uniforms.tCurve.value = s[1]),
      (this._inactiveIcon.material.uniforms.uShowDistance.value =
        this._visibilityDistance),
      this._inactiveIcon.material.uniforms.uWiggleDir.value.copy(
        this._wiggleDirection,
      ),
      this.add(this._inactiveIcon),
      (this._activeIcon = new Mesh(a[2], this._materialGenerator("active"))),
      (this._activeIcon.name = "active"),
      (this._activeIcon.visible = !1),
      (this._activeIcon.originalScale = this._activeIcon.scale.clone()),
      (c = this._activeIcon.material.uniforms.uColor1) == null ||
        c.value.copy(this._color1),
      (h = this._activeIcon.material.uniforms.uColor2) == null ||
        h.value.copy(this._color2),
      (this._activeIcon.material.uniforms.tBand.value = a[0]),
      (this._activeIcon.material.uniforms.tCurve.value = a[1]),
      (this._activeIcon.material.uniforms.uShowDistance.value =
        this._visibilityDistance),
      this._inactiveIcon.material.uniforms.uWiggleDir.value.copy(
        this._wiggleDirection,
      ),
      (this._activeIcon.material.uniforms.uScale.value = 0),
      this.add(this._activeIcon),
      this._object.add(this),
      this.ready.resolve());
  }
  pulse() {
    [this._activeIcon, this._inactiveIcon].forEach((i) => {
      i.material.uniforms.uPulse &&
        createTween(i.material.uniforms.uPulse, {
          to: { value: 1 },
          duration: 0.15,
          ease: "power2.out",
          onComplete: () => {
            createTween(i.material.uniforms.uPulse, {
              to: { value: 0 },
              duration: 0.2,
              ease: "power2.out",
            });
          },
        });
    });
  }
  updateMatrixWorld(i) {
    var o, l;
    if (miscutils.hasRunThisFrame(this)) return;
    if (!this._hasUpdatedOnce || !this._object.isWorldSecret) {
      this._hasUpdatedOnce = !0;
      const c = this._object.geometry || this._object._bboxMesh.geometry;
      (this.position
        .set(
          0,
          Math.abs(c.boundingBox.min.y) + Math.abs(c.boundingBox.max.y),
          0,
        )
        .add(this._offset),
        super.updateMatrixWorld(i),
        (this._object.isWorldSecret
          ? this._object._secretMesh
          : this._object
        ).getWorldPosition(L(this, Cr)));
    }
    if (
      ((this.visible =
        this._active &&
        this._object._scene.camera.position.distanceTo(L(this, Cr)) <
          this._visibilityDistance),
      this._isClose !== this._object._isClose)
    ) {
      this._isClose = this._object._isClose;
      const c = this._isClose ? "_inactiveIcon" : "_activeIcon",
        h = this._isClose ? "_activeIcon" : "_inactiveIcon";
      (createTween(this[h].material.uniforms.uScale, { to: { value: 0 } }),
        createTween(this[c].material.uniforms.uScale, {
          to: { value: 0 },
          duration: 0.2,
          ease: "power2.out",
          onComplete: () => {
            ((this[c].visible = !1),
              (this[h].visible = !0),
              createTween(this[h].material.uniforms.uScale, {
                to: { value: 1 },
                duration: 0.5,
                ease: "elastic.out(1, 0.75)",
              }));
          },
        }),
        events$1.emit("topicon_change", {
          object: this._object,
          visible: this.visible,
          isClose: this._isClose,
          questEnabled: !!this._object._questEnabled,
        }));
    }
    let s = !1;
    (this._object.isWorldNPC
      ? (this._object._talking || !this._object._textsObjectRef.length) &&
        (s = !0)
      : this._object.isWorldSecret
        ? (!this._object._canBeDiscovered || this._object._discovered) &&
          (s = !0)
        : typeof this._object._inactiveState == "boolean" &&
          (s = this._object._inactiveState),
      (this._show = math.lerpFPS(this._show, s ? 0 : 1, 0.2)),
      (this._inactiveIcon.material.uniforms.uShow.value = this._show),
      (this._activeIcon.material.uniforms.uShow.value = this._show));
    const a = math.lerpCoefFPS(0.05);
    ((o = this._inactiveIcon.material.uniforms.uColor2) == null ||
      o.value.lerp(this._colorTarget, a),
      (l = this._activeIcon.material.uniforms.uColor2) == null ||
        l.value.lerp(this._colorTarget, a));
  }
}
Cr = new WeakMap();
const bubbleGeo = new BufferGeometry();
bubbleGeo.setAttribute(
  "position",
  new BufferAttribute(
    new Float32Array([
      -0.5, 1, 0, 0.5, 1, 0, -0.5, 0, 0, 0.5, 0, 0, -0.07, 0, 0, 0, -0.07, 0,
      0.07, 0, 0,
    ]),
    3,
  ),
);
bubbleGeo.setAttribute(
  "uv",
  new BufferAttribute(
    new Float32Array([0, 1, 1, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0]),
    2,
  ),
);
bubbleGeo.setAttribute(
  "pointer",
  new BufferAttribute(new Float32Array([0, 0, 0, 0, 1, 1, 1]), 1),
);
bubbleGeo.setIndex([3, 1, 0, 4, 5, 6, 0, 2, 3]);
class bubble extends Group {
  constructor({
    npc: e = null,
    text: i = "placeholder text",
    index: s = 0,
    options: a = {},
  } = {}) {
    (super(),
      (this.name = `Bubble ${s}`),
      (this._npc = e),
      (this._text = i),
      (this._textLengthWithoutTags = meshText.getTextWithoutTags(i).length),
      (this._index = s),
      (this._options = a),
      (this._hiding = !1),
      (this.visible = !1),
      (this.frustumCulled = !1),
      this._createBubble());
  }
  _createBubble() {
    var o;
    const e =
        typeof this._options.bubbleMaterialGenerator == "function"
          ? this._options.bubbleMaterialGenerator
          : null,
      i = this._options.bubbleMaterialGeneratorArgs || void 0;
    ((this._bubble = new Mesh(
      bubbleGeo,
      (e == null ? void 0 : e(i)) ||
        new ShaderMaterial({
          uniforms: {
            uSize: { value: new Vector2(1, 1) },
            uColor: { value: new Color("#ffffff") },
          },
          vertexShader: `
                attribute float pointer;

                ${matrixutils_default}

                uniform vec2 uSize;

                varying vec2 vUv;
                flat varying float vPointer;
                varying vec2 vHighPrecisionZW;

                void main() {
                    vUv = uv;
                    vPointer = pointer;

                    vec3 pos = position;
                    if (pointer < 0.5) pos.xy *= uSize;
                    pos.y += 0.07; // compensate for pointer
                    pos.z -= 0.1; // move behind of texts

                    gl_Position = projectionMatrix * viewMatrix * billboardModelMatrix() * vec4(pos, 1.0);
                    vHighPrecisionZW = gl_Position.zw;
                }
            `,
          fragmentShader: `
                layout(location = 1) out highp vec4 gInfo;

                uniform vec2 uSize;
                uniform vec3 uColor;

                varying vec2 vUv;
                flat varying float vPointer;
                varying vec2 vHighPrecisionZW;

                float sdRoundedBox(vec2 p, vec2 b, float r) {
                    vec2 q = abs(p) - b + r;
                    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
                }

                void main() {
                    if (vPointer < 0.5) {
                        vec2 aspectMult = mix(vec2(uSize.x / uSize.y, 1.0), vec2(1.0, uSize.y / uSize.x), step(uSize.x, uSize.y));
                        float shape = sdRoundedBox((vUv - 0.5) * aspectMult, vec2(0.5) * aspectMult, 0.1 / min(uSize.x, uSize.y));
                        if (shape > 0.001) discard;
                    }

                    gl_FragColor = vec4(uColor, 0.0);
                    gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec3(0.0));
                }
            `,
        }),
    )),
      (this._bubble.name = "bubble background"),
      (this._bubble.frustumCulled = !1),
      this._bubble.scale.setScalar(0),
      this.add(this._bubble));
    const s =
        typeof this._options.textMaterialGenerator == "function"
          ? this._options.textMaterialGenerator
          : null,
      a = this._options.textMaterialGeneratorArgs || void 0;
    ((this._textMesh = new meshText(
      {
        font: "REM-Medium.font",
        text: this._text,
        size: 0.15,
        align: "left",
        width: 2,
        letterSpacing: 0,
        lineHeight: 0.85,
        ...(((o = this._options) == null ? void 0 : o.textOptions) || {}),
      },
      (s == null ? void 0 : s(a)) || void 0,
    )),
      (this._textMesh.name = "bubble text"),
      (this._textMesh.frustumCulled = !1),
      this.add(this._textMesh),
      this._textMesh.ready.then(() => this._updateBubbleSizes()));
  }
  _updateBubbleSizes() {
    var h, d, p, f, _, x;
    const e = this._options.marginX || 0.175,
      i = this._options.marginY || 0.1,
      s = this._textMesh.size.x,
      a = this._textMesh.size.y + this._textMesh.lineSize,
      o =
        (d = (h = this._bubble.material) == null ? void 0 : h.uniforms) == null
          ? void 0
          : d.uSize;
    o && (o.value.set(s, a), (o.value.x += e * 2), (o.value.y += i * 2));
    const l =
        (f = (p = this._textMesh.material) == null ? void 0 : p.uniforms) ==
        null
          ? void 0
          : f.uSize,
      c =
        (x = (_ = this._textMesh.material) == null ? void 0 : _.uniforms) ==
        null
          ? void 0
          : x.uMargins;
    (l && l.value.set(s, a), c && c.value.set(e, i));
  }
  show(e) {
    var s;
    if (this.visible) return;
    const i = (s = this._textMesh.material) == null ? void 0 : s.uniforms;
    (this._updateBubbleSizes(),
      (this._hiding = !1),
      (this.visible = !0),
      events$1.emit("npc_bubble_show", {
        object: this._npc,
        npc: this._npc._id,
        text: this._text,
        index: this._index,
      }),
      createTween(this._bubble.scale, {
        to: { x: 1, y: 1, z: 1 },
        duration: 0.65,
        ease: "elastic.out(1, 1)",
      }),
      i != null && i.uAlpha && createTween(i.uAlpha, { to: { value: 1 } }),
      i != null &&
        i.uAnimationProgress &&
        (createTween(i.uAnimationProgress, { to: { value: 0 } }),
        createTween(i.uAnimationProgress, {
          from: { value: 0 },
          to: { value: 1 },
          delay: 0.35,
          duration: Math.max(1, e * this._textLengthWithoutTags) * 0.3,
          overwrite: !1,
          ease: "none",
          onStart: () => {
            events$1.emit("npc_bubble_text_starts", {
              object: this._npc,
              npc: this._npc._id,
              text: this._text,
              index: this._index,
            });
          },
          onComplete: () => {
            events$1.emit("npc_bubble_text_ends", {
              object: this._npc,
              npc: this._npc._id,
              text: this._text,
              index: this._index,
            });
          },
        })));
  }
  hide(e = !1) {
    var a;
    const i = (a = this._textMesh.material) == null ? void 0 : a.uniforms;
    if (e) {
      ((this._hiding = !1),
        (this.visible = !1),
        i != null && i.uAlpha && createTween(i.uAlpha, { to: { value: 0 } }),
        createTween(this._bubble.scale, { to: { x: 0, y: 0, z: 0 } }));
      return;
    }
    if (this._hiding || !this.visible) return;
    ((this._hiding = !0), (this.visible = !0));
    const s = {
      object: this._npc,
      npc: this._npc._id,
      text: this._text,
      index: this._index,
    };
    (events$1.emit("npc_bubble_hide", s),
      i != null &&
        i.uAlpha &&
        createTween(i.uAlpha, {
          to: { value: 0 },
          duration: 0.075,
          ease: "none",
        }),
      createTween(this._bubble.scale, {
        to: { x: 0, y: 0, z: 0 },
        delay: 0.075,
        duration: 0.2,
        ease: "sine.in",
        onComplete: () => {
          ((this._hiding = !1),
            (this.visible = !1),
            events$1.emit("npc_bubble_hidden", s));
        },
      }));
  }
  dispose() {
    var e, i, s, a, o, l, c, h;
    (this._bubble.geometry.dispose(),
      this._bubble.material.dispose(),
      this._textMesh.geometry.dispose(),
      (a =
        (s =
          (i =
            (e = this._textMesh.material.uniforms) == null
              ? void 0
              : e.tCurve) == null
            ? void 0
            : i.value) == null
          ? void 0
          : s.dispose) == null || a.call(s),
      (h =
        (c =
          (l =
            (o = this._textMesh.material.uniforms) == null
              ? void 0
              : o.tBand) == null
            ? void 0
            : l.value) == null
          ? void 0
          : c.dispose) == null || h.call(c),
      this._textMesh.material.dispose());
  }
}
const _v0$d = new Vector3(),
  _v1$8 = new Vector3(),
  _m0$2 = new Matrix4(),
  Lt = class Lt extends NPCSkinnedMesh {
    static calculateDirection(e, i, s) {
      (Lt.vDir0.copy(i),
        Lt.vDir0.lengthSq() === 0 && (Lt.vDir0.z = 1),
        Lt.vDir0.normalize(),
        Lt.vDir1.crossVectors(e.up, Lt.vDir0),
        Lt.vDir1.lengthSq() === 0 &&
          (Math.abs(e.up.z) === 1 ? (Lt.vDir0.x += 1e-4) : (Lt.vDir0.z += 1e-4),
          Lt.vDir0.normalize(),
          Lt.vDir1.crossVectors(e.up, Lt.vDir0)),
        Lt.vDir0.crossVectors(Lt.vDir1, e.up),
        _m0$2.set(
          Lt.vDir1.x,
          e.up.x,
          Lt.vDir0.x,
          0,
          Lt.vDir1.y,
          e.up.y,
          Lt.vDir0.y,
          0,
          Lt.vDir1.z,
          e.up.z,
          Lt.vDir0.z,
          0,
          0,
          0,
          0,
          1,
        ),
        s.setFromRotationMatrix(_m0$2));
    }
    constructor({
      id: e = "npc_0",
      scene: i,
      skin: s,
      material: a,
      depthMaterial: o = new MeshDepthMaterial({
        depthPacking: RGBADepthPacking,
      }),
      animations: l = [],
      animationsOptions: c = [],
      visibilityThreshold: h = 50,
      talkEnabled: d = !0,
      talkDistance: p = 3,
      talkFacingPlayer: f = !0,
      alwaysFaceCharacter: _ = !1,
      texts: x = ["Hello, I am a NPC.", "I am talking to you right now."],
      textsBubbles: b = !1,
      textsBubblesOptions: T = {},
      textsBubblesOffset: M = [0, 0, 0],
      textsReset: w = !1,
      textsRepeatLast: D = !0,
      textsSpeed: R = 10,
      textsOpenTime: P = 0.75,
      textsCloseTime: U = 0.75,
      textsAutoClose: O = !0,
      clickInteraction: N = !1,
      hitboxOffset: H = 0.75,
      hoverCursor: F = !1,
      icon: k = !1,
      iconFiles: W = [],
      iconOptions: $ = {},
      curve: Z = null,
      curveSpeed: J = 1,
      curveProgress: se = 0,
      curveSpeedAnimationWeight: re = 1,
      extraData: he = {},
    } = {}) {
      var ee, Ie, Te;
      if (!i || !s || !a)
        throw new Error("NPCs require a scene, skin and material");
      if (
        (super({
          skin: s,
          material: a,
          depthMaterial: o,
          animations: l,
          animationsOptions: c,
        }),
        (this.isWorldNPC = !0),
        (this.name = `NPC-${e}`),
        (this._id = e),
        (this._scene = i),
        (this._characters = null),
        this._scene.uploaded.then(() => {
          this._scene.traverse((Ue) => {
            Ue.isWorldCharacters &&
              ((this._characters = Ue),
              this._originalQuaternion.copy(this.quaternion),
              this._targetQuaternion.copy(this.quaternion),
              this._targetPosition.copy(this.position));
          });
        }),
        (this._visibilityThreshold = h),
        (this._talkEnabled = d),
        (this._talkDistance = p),
        (this._talkFacingPlayer = f),
        (this._alwaysFaceCharacter = _),
        (this._talking = !1),
        (this._talkNeedsToStart = !0),
        (this._talkingDone = !1),
        (this._hasUpdatedOnce = !1),
        (this._talkAnimationPlaying = !1),
        (this._curve = Z && Z.length ? Z[0] : null),
        (this._curveProgress = se % 1),
        (this._curveProgressMultiplier =
          (1 /
            (((Te =
              (Ie = (ee = this._curve) == null ? void 0 : ee.curve) == null
                ? void 0
                : Ie.getLength) == null
              ? void 0
              : Te.call(Ie)) || 1)) *
          0.001575),
        (this._curveSpeed = J),
        (this._curveSpeedAnimationWeight = (1 / re) * 0.11),
        (this._targetPosition = new Vector3()),
        (this._distanceToCharacter = 1 / 0),
        (this._isClose = !1),
        (this._originalQuaternion = new Quaternion()),
        (this._targetQuaternion = new Quaternion()),
        this.geometry.computeBoundingBox(),
        this.geometry.computeBoundingSphere(),
        this.computeBoundingBox(),
        this.computeBoundingSphere(),
        (this.boundingSphere.radius += H),
        (this._texts = [...x]),
        (this._textsCurrent = 0),
        (this._textsObjectRef = this._texts),
        (this._extraData = he),
        (this._textsBubbles = b),
        (this._textsBubblesEnabled = this._textsBubbles),
        (this._textsBubblesShown = !1),
        (this._textsBubblesOptions = T),
        (this._textsBubbleGroup = new Group()),
        (this._textsBubbleGroup.name = "Text Bubbles Cnt"),
        (this._textsBubbleGroupOffset = new Vector3().fromArray(M)),
        this.add(this._textsBubbleGroup),
        (this._textsStart = -1),
        (this._textsEnd = -1),
        (this._textsSpeed = 1 / R),
        (this._textsOpenTime = P),
        (this._textsCloseTime = U),
        (this._textsCloseRequested = !1),
        (this._textsReset = w),
        (this._textsRepeatLast = D),
        (this._textsAutoClose = O),
        (this._questEnabled = !1),
        (this._questTextPreviousCurrent = 0),
        (this._questStepExtraData = {}),
        (this._icon = k
          ? new topIcon({ object: this, iconFiles: W, ...$ })
          : null),
        (this._clickInteractionEnabled = !1),
        (this._clickInteraction = null),
        (this._clickInteracted = !1),
        N)
      ) {
        const Ue = (nt) => {
          if (nt.event.input === "mouse") {
            if (nt.action !== "touch_start") return;
          } else if (nt.action !== "click") return;
          this._characters &&
            this._characters._canInteract &&
            ((this._characters._camera.isFollowCamera &&
              this._characters._camera.overwriteAmount > 0) ||
              ((this._clickInteracted = !0),
              this._characters._controls.cancelJump()));
        };
        ((this._clickInteraction = new meshInteraction({
          meshes: [this],
          camera: this._scene.camera,
          performant: !0,
          performantMode: "bounding_sphere",
          hoverCursor: F,
          onHover: (nt) => {
            !this._icon || nt.action !== "hover_in" || this._icon.pulse();
          },
          onTouch: Ue,
          onClick: Ue,
        })),
          (this._clickInteractionEnabled = !0));
      }
      ((this.ready = miscutils.deferred()),
        this.setTexts(this._texts, this._textsCurrent, !1, !0),
        events$1.on("quest_enable_id", this._onQuestEnable, this),
        events$1.on("quest_disable_id", this._onQuestDisable, this),
        events$1.on("npc_force_next_dialog", this._forceNextDialog, this),
        events$1.on("npc_force_close_dialog", this._forceCloseDialog, this));
    }
    updateMatrixWorld() {
      const e = this._characters,
        i = e == null ? void 0 : e._localObject;
      if (
        !(e != null && e._charactersUpdate) ||
        miscutils.hasRunThisFrame(this)
      )
        return;
      ((this._distanceToCharacter = i.position.distanceTo(this.position)),
        (this._isClose =
          this._distanceToCharacter < this._talkDistance &&
          this._textsObjectRef.length > 0),
        this._clickInteractionEnabled &&
          (this._isClose
            ? e._controls._enabled
              ? this._clickInteraction.enable()
              : this._clickInteraction.disable()
            : (this._clickInteraction.disable(), (this._clickInteracted = !1))),
        this._isClose &&
        (this._alwaysFaceCharacter || e.interactingElement === this)
          ? this._talkFacingPlayer &&
            Lt.calculateDirection(
              this,
              _v0$d.subVectors(i.position, this.position),
              this._targetQuaternion,
            )
          : this._curve
            ? (_v0$d.copy(this._targetPosition),
              (this._curveProgress =
                (this._curveProgress +
                  renderInfo.delta *
                    this._curveProgressMultiplier *
                    this._curveSpeed) %
                1),
              this._curve.curve.getPointAt(
                this._curveProgress,
                this._targetPosition,
              ),
              Lt.calculateDirection(
                this,
                _v1$8.subVectors(this._targetPosition, _v0$d),
                this._targetQuaternion,
              ))
            : this._targetQuaternion.copy(this._originalQuaternion),
        this._hasUpdatedOnce
          ? (this.position.lerp(this._targetPosition, math.lerpCoefFPS(0.1)),
            this.quaternion.slerp(
              this._targetQuaternion,
              math.lerpCoefFPS(0.04),
            ))
          : ((this._hasUpdatedOnce = !0),
            this.position.copy(this._targetPosition),
            this.quaternion.copy(this._targetQuaternion)),
        (this.visible = this._distanceToCharacter < this._visibilityThreshold),
        this._clickInteractionEnabled &&
          (this._talkingDone ||
            (e.interactingElement !== null && e.interactingElement !== this)) &&
          (this._clickInteracted = !1),
        this._resetTalkingDone());
      let s =
        this._talkEnabled &&
        this.visible &&
        this._isClose &&
        !this._talkingDone;
      if (
        (s &&
          this._clickInteractionEnabled &&
          !this._clickInteracted &&
          (s = !1),
        s
          ? e.interactingElement || (e.interactingElement = this)
          : e.interactingElement === this &&
            !this._textsBubblesShown &&
            (e.interactingElement = null),
        (this._talking = s && e.interactingElement === this),
        this._talking)
      )
        if (this._textsStart === -1)
          this._textsEnd === -1 &&
            (this._talkNeedsToStart &&
              ((this._talkNeedsToStart = !1),
              events$1.emit("quest_step_texts_check", this),
              (this._textsCurrent < this._textsObjectRef.length - 1 ||
                this._textsReset) &&
                (this._textsCurrent = 0)),
            (this._textsCloseRequested = !1),
            this._openText(),
            this._updateTalkAnimation(!0));
        else {
          const a = this._textsObjectRef[this._textsCurrent];
          let o = -1 / 0;
          typeof a == "string" &&
            ((o = meshText.getTextWithoutTags(a).length * this._textsSpeed),
            (o = Math.max(1, o)));
          const l = renderInfo.time - this._textsStart - this._textsOpenTime;
          l > o && this._updateTalkAnimation(!1);
          let c = 1 / 0;
          (this._textsCloseRequested
            ? (c = -1 / 0)
            : this._textsAutoClose && (c = o),
            l > c &&
              (this._textsEnd === -1
                ? (this._closeText(),
                  this._textsCurrent === this._textsObjectRef.length - 1
                    ? ((this._talkingDone = !0),
                      events$1.emit("npc_dialog_finished", this._id),
                      events$1.emit("quest_step_check", this))
                    : this._textsCurrent++)
                : this._textsEnd + this._textsCloseTime < renderInfo.time &&
                  ((this._textsStart = -1), (this._textsEnd = -1))));
        }
      else (this._closeTextIfNeeded(), (this._talkNeedsToStart = !0));
      (this._updateBubblesState(), this.visible && super.updateMatrixWorld());
    }
    _resetTalkingDone() {
      this._talkingDone &&
        ((!this._textsRepeatLast && !this._textsReset) ||
          ((!this._isClose || this._clickInteractionEnabled) &&
            (this._talkingDone = !1)));
    }
    _onQuestEnable(e) {
      e === this._id &&
        ((this._questEnabled = !0),
        this._texts === this._textsObjectRef &&
          (this._questTextPreviousCurrent = this._textsCurrent),
        this._textsObjectRef.length === 0 && this.setTexts(["-"]),
        this._icon && this._icon._colorTarget.copy(this._icon._colorHighlight));
    }
    _onQuestDisable(e) {
      e === this._id &&
        ((this._questEnabled = !1),
        this._textsObjectRef !== this._texts &&
          this.setTexts(this._texts, this._questTextPreviousCurrent),
        (this._questTextPreviousCurrent = 0),
        (this._questStepExtraData = {}),
        this._icon && this._icon._colorTarget.copy(this._icon._color2));
    }
    _forceNextDialog(e) {
      e !== this._id || !this._characters || (this._textsCloseRequested = !0);
    }
    _forceCloseDialog(e) {
      e !== this._id ||
        !this._characters ||
        (this._textsCurrent === this._textsObjectRef.length - 1
          ? this._forceNextDialog(e)
          : (this._talkingDone = !0));
    }
    _closeText() {
      ((this._textsCloseRequested = !0),
        (this._textsEnd = renderInfo.time),
        events$1.emit("npc_dialog_close", this._id),
        this._updateTalkAnimation(!1));
    }
    _closeTextIfNeeded() {
      this._textsStart !== -1 &&
        this._textsEnd === -1 &&
        (this._closeText(), events$1.emit("npc_dialog_interrupted", this._id));
    }
    _openText() {
      ((this._textsStart = renderInfo.time),
        events$1.emit(
          "npc_dialog_open",
          this._id,
          this._textsObjectRef[this._textsCurrent],
          this._extraData,
          {
            currentText: this._textsCurrent,
            totalTexts: this._textsObjectRef.length,
            bubblesEnabled: this._textsBubblesEnabled,
            stepExtraData: this._questStepExtraData,
          },
        ));
    }
    _updateTalkAnimation(e = !1) {
      this._talkAnimationPlaying !== e &&
        ((this._talkAnimationPlaying = e),
        events$1.emit("npc_talk_update", {
          id: this._id,
          object: this,
          talking: e,
        }));
    }
    _disposeTextsBubbles() {
      (this._textsBubbleGroup.children.forEach((e) => {
        var i;
        return (i = e.dispose) == null ? void 0 : i.call(e);
      }),
        this._textsBubbleGroup.clear(),
        (this._textsBubblesShown = !1));
    }
    _createBubbles() {
      if (!this._textsBubbles) return;
      const e = [];
      return (
        this._textsObjectRef.forEach((i, s) => {
          const a =
            typeof i == "string"
              ? new bubble({
                  npc: this,
                  text: i,
                  options: this._textsBubblesOptions,
                  index: s,
                })
              : new Group();
          ((a.visible = !1),
            this._textsBubbleGroup.add(a),
            e.push(a._textMesh.ready));
        }),
        Promise.all(e)
      );
    }
    _updateBubblesState() {
      !this._textsBubbles ||
        !this._textsBubblesEnabled ||
        (this._textsBubbleGroup.position
          .set(0, this.boundingSphere.radius + 0.2, 0)
          .add(this._textsBubbleGroupOffset),
        (this._textsBubblesShown = !1),
        this._textsBubbleGroup.children.forEach((e, i) => {
          var s, a;
          (i === this._textsCurrent &&
          this._textsStart !== -1 &&
          this._textsEnd === -1
            ? (s = e.show) == null || s.call(e, this._textsSpeed)
            : (a = e.hide) == null || a.call(e),
            e.visible && (this._textsBubblesShown = !0));
        }));
    }
    async setTexts(e, i = 0, s = !1, a = !1) {
      ((this._textsObjectRef = e),
        (this._textsCurrent = i),
        s && (this._texts = e));
      const o = [];
      (this._textsBubbles &&
        a &&
        (this._disposeTextsBubbles(), o.push(this._createBubbles())),
        this._icon && o.push(this._icon.ready),
        await Promise.all(o),
        this.ready.resolve());
    }
    disableBubbles() {
      if (!this._textsBubbles)
        throw new Error(
          "Create the NPC with bubbles to be able to disable them",
        );
      ((this._textsBubblesEnabled = !1),
        (this._textsBubblesShown = !1),
        this._textsBubbleGroup.children.forEach((e, i) => {
          var s;
          return (s = e.hide) == null ? void 0 : s.call(e, !0);
        }));
    }
    enableBubbles() {
      if (!this._textsBubbles)
        throw new Error(
          "Create the NPC with bubbles to be able to enable them",
        );
      this._textsBubblesEnabled = !0;
    }
    disableClickInteraction() {
      if (!this._clickInteraction)
        throw new Error(
          "Create the NPC with click interaction to be able to disable it",
        );
      (this._resetTalkingDone(),
        this._clickInteraction.disable(),
        (this._clickInteracted = !1),
        (this._clickInteractionEnabled = !1));
    }
    enableClickInteraction() {
      if (!this._clickInteraction)
        throw new Error(
          "Create the NPC with click interaction to be able to enable it",
        );
      (this._resetTalkingDone(),
        this._clickInteraction.enable(),
        (this._clickInteracted = !1),
        (this._clickInteractionEnabled = !0));
    }
    dispose() {
      var e, i, s, a, o;
      (events$1.off("quest_enable_id", this._onQuestEnable, this),
        events$1.off("quest_disable_id", this._onQuestDisable, this),
        events$1.off("npc_force_next_dialog", this._forceNextDialog, this),
        events$1.off("npc_force_close_dialog", this._forceCloseDialog, this),
        this._closeTextIfNeeded(),
        this._disposeTextsBubbles(),
        (i = (e = this._clickInteraction) == null ? void 0 : e.dispose) ==
          null || i.call(e),
        (o =
          (a = (s = this._curve) == null ? void 0 : s.geometry) == null
            ? void 0
            : a.dispose) == null || o.call(a),
        this.skeleton.dispose());
    }
  };
(Ye(Lt, "vDir0", new Vector3()), Ye(Lt, "vDir1", new Vector3()));
let NPC = Lt;
class quest {
  constructor({
    id: e = "quest_0",
    steps: i = [],
    finalEvents: s = [],
    recreateNPCBubbles: a = !1,
  } = {}) {
    if (!i || !i.length) throw new Error("Quests must have at least one step");
    ((this._id = e),
      (this._steps = i.map((o, l) => ({
        id: o.id || `${this._id}_${l}`,
        optional: o.optional || !1,
        ordered: o.ordered || !1,
        minimumTimeSinceLastStep: o.minimumTimeSinceLastStep || -1,
        completed: o.completed || !1,
        text: o.text || !1,
        texts: o.texts || !1,
        extraData: o.extraData || {},
        _enabled: !1,
      }))),
      (this._finalEvents = s),
      (this._recreateNPCBubbles = a),
      (this._lastTimeUpdateStep = 0),
      this._isQuestCompleted()
        ? this._finishQuest(!1)
        : (this._ensureElementsEnabled(),
          events$1.on("quest_step_texts_check", this._onQuestTexts, this),
          events$1.on("quest_step_check", this._onQuestStep, this)),
      (this._initialized = !0));
  }
  _isQuestCompleted(e = this._steps.length) {
    const i = e === this._steps.length ? !0 : this._steps[e].ordered;
    let s = !0;
    for (let a = 0; a < e; a++)
      if (
        !(this._steps[a].completed || this._steps[a].optional) &&
        (this._steps[a].ordered || i)
      ) {
        s = !1;
        break;
      }
    return s;
  }
  _enableStep(e) {
    e._enabled ||
      ((e._enabled = !0), events$1.emit("quest_enable_id", e.id, e.extraData));
  }
  _ensureElementsEnabled() {
    let e = !1;
    for (let i = 0; i < this._steps.length; i++) {
      const s = this._steps[i];
      if (s.completed || (s.optional && !s.ordered)) {
        this._enableStep(s);
        continue;
      }
      if (!e && (this._enableStep(s), !s.optional)) {
        if (s.ordered) e = !0;
        else
          for (let a = i + 1; a < this._steps.length; a++)
            if (!this._steps[a].completed) {
              this._steps[a].ordered && (e = !0);
              break;
            }
      }
    }
  }
  _onQuestStep(e) {
    const i = typeof e == "string" ? e : e._id;
    for (let s = 0; s < this._steps.length; s++) {
      const a = this._steps[s];
      if (i === a.id && !a.completed) {
        renderInfo.time - this._lastTimeUpdateStep >
          a.minimumTimeSinceLastStep &&
          ((a.optional && !a.ordered) || this._isQuestCompleted(s)) &&
          ((this._lastTimeUpdateStep = renderInfo.time),
          (a.completed = !0),
          events$1.emit("quest_step_completed", this._id, i, s, a.extraData));
        break;
      }
    }
    this._isQuestCompleted()
      ? this._finishQuest()
      : this._ensureElementsEnabled();
  }
  _finishQuest(e = !0) {
    (this._steps.forEach((i) => {
      events$1.emit("quest_disable_id", i.id, i.extraData);
    }),
      this.dispose(),
      e && events$1.emit("quest_completed", this._id),
      this._finalEvents.forEach((i) => {
        i && events$1.emit(i);
      }));
  }
  _onQuestTexts(e) {
    for (let i = 0; i < this._steps.length; i++) {
      const s = this._steps[i];
      if (e._id === s.id && !s.completed) {
        this._isQuestCompleted(i) &&
          (e.isWorldSecret && s.text && s.text.length > 0
            ? (e._textRef = s.text)
            : e.isWorldNPC &&
              (s.texts &&
                s.texts.length > 0 &&
                e.setTexts(s.texts, 0, !1, this._recreateNPCBubbles),
              s.extraData && (e._questStepExtraData = s.extraData)));
        break;
      }
    }
  }
  dispose() {
    ((this._steps = []),
      events$1.off("quest_step_texts_check", this._onQuestTexts, this),
      events$1.off("quest_step_check", this._onQuestStep, this));
  }
}
const questData = {
    quests: [
      {
        id: "quest-employee",
        description: "Falling off the corporate ladder",
        steps: [
          {
            id: "office-worker-2",
            ordered: !0,
            optional: !1,
            texts: [
              "Thank god you're here! I sent a letter to my boss earlier, but I need to get it back before he sees it...",
              "He lives at the red cliff house. Do you think he's read it yet?",
            ],
            extraData: {
              uiTitle: "Next Up",
              uiIcon: "ui/quests/house.icon",
              uiText: "Find the red cliff house and get the letter back",
              uiColor: "#c25959",
            },
          },
          {
            id: "boss",
            ordered: !0,
            optional: !1,
            texts: [
              "One of my employees wrote this? I can't believe it... this... is...",
              "...hilarious. Wow, he's really roasting me. Maybe he's manager material after all...",
              "Can you take this note back to him? He works in the main square.",
            ],
            extraData: {
              uiTitle: "Package Received",
              uiIcon: "ui/quests/officeworker.icon",
              uiText:
                "TAKE THE BOSS'S NOTE TO THE OFFICE WORKER IN THE MAIN SQUARE",
              uiColor: "#c25959",
              receiveModel: "deliveries/note.drc",
            },
          },
          {
            id: "office-worker-2",
            ordered: !0,
            optional: !1,
            texts: [
              "I'm getting... promoted?",
              "Wow, who would have known that acting on my lowest instincts would help me advance in the corporate world.",
            ],
            extraData: {
              uiTitle: "Completed",
              uiIcon: "ui/quests/complete.icon",
              uiText: "CONGRATULATIONS! ANOTHER SUCCESSFUL DELIVERY COMPLETED",
              uiColor: "#c25959",
            },
          },
        ],
      },
      {
        id: "quest-caveman",
        description: "A man who's hiding from something",
        steps: [
          {
            id: "caveman",
            ordered: !0,
            optional: !1,
            texts: [
              "Hey there! Can you please take this postcard to my wife? She sells flowers in the main square.",
              "I'd give it to her myself but I... uh... have a bad knee at the moment...",
            ],
            extraData: {
              uiTitle: "Package Received",
              uiIcon: "ui/quests/flowerlady.icon",
              uiText:
                "TAKE THE CAVE MAN'S POSTCARD TO THE WOMAN IN THE MAIN SQUARE",
              uiColor: "#f3c258",
              receiveModel: "deliveries/postcard.drc",
            },
          },
          {
            id: "flower-lady",
            ordered: !0,
            optional: !1,
            texts: [
              "Oh, a postcard from my husband!",
              "He's on an overseas business trip at the moment, visiting all kinds of exotic places!",
              "Look, between you and me, I know he's living in a cave in the forest... I hope his midlife crisis passes soon...",
              "Would you mind bringing him these clean clothes? Don't say they're from me. Just tell him he won a prize.",
            ],
            extraData: {
              uiTitle: "Package Received",
              uiIcon: "ui/quests/cave.icon",
              uiText: "TAKE THE CLEAN CLOTHES TO THE MAN IN THE CAVE",
              uiColor: "#f3c258",
              receiveModel: "deliveries/clothes.drc",
            },
          },
          {
            id: "caveman",
            ordered: !0,
            optional: !1,
            texts: [
              "Wow, another prize?",
              "Just in time, too. I'm down to my last pair of underwear.",
            ],
            extraData: {
              uiTitle: "Completed",
              uiIcon: "ui/quests/complete.icon",
              uiText: "CONGRATULATIONS! ANOTHER SUCCESSFUL DELIVERY COMPLETED",
              uiColor: "#f3c258",
            },
          },
        ],
      },
      {
        id: "quest-scientists",
        description: "Scientists and mixed-up deliveries",
        steps: [
          {
            id: "factory-worker-a",
            ordered: !0,
            optional: !1,
            texts: [
              "Hey, can you help me with something? We're short on staff lately and, well, some of our mail went to the wrong address by mistake...",
              "Go find Doctor Frieb and see if he's received any packages lately. He lives at the base of the mountain temple.",
            ],
            extraData: {
              uiTitle: "Next Up",
              uiIcon: "ui/quests/frieb.icon",
              uiText: "FIND DOCTOR FRIEB AT THE BASE OF THE MOUNTAIN TEMPLE",
              uiColor: "#66BDE6",
            },
          },
          {
            id: "male-scientist",
            ordered: !0,
            optional: !1,
            texts: [
              'Hello! Yes, I opened some mail by mistake earlier. A "planet gravity data analysis", or something...',
              "They probably mixed me up with Doctor Frebi at Capital Corp...",
              "...wait, does that mean MY ORDER went to Dr Frebi? Oh no!!!",
              "I... uh... ordered the wrong thing anyway... Tell her I don't need it anymore...",
            ],
            extraData: {
              uiTitle: "Package Received",
              uiIcon: "ui/quests/frebi.icon",
              uiText:
                "TAKE THE GRAVITY DATA ANALYSIS TO DOCTOR FREBI, AT CAPITAL CORP",
              uiColor: "#66BDE6",
              receiveModel: "deliveries/samplebox.drc",
            },
          },
          {
            id: "female-scientist",
            ordered: !0,
            optional: !1,
            texts: [
              "Oh hey, you work for the delivery company? I've been meaning to talk to you guys...",
              "Do you know why I received 63 packets of instant noodles? Was that meant to go to the grocery store or something?",
              "You don't know anything about that? Oh well. Thanks for the package.",
            ],
            extraData: {
              uiTitle: "Completed",
              uiIcon: "ui/quests/complete.icon",
              uiText: "CONGRATULATIONS! ANOTHER SUCCESSFUL DELIVERY COMPLETED",
              uiColor: "#66BDE6",
            },
          },
        ],
      },
      {
        id: "quest-temple",
        description: "An offering to the mountain temple",
        steps: [
          {
            id: "oldwoman",
            ordered: !0,
            optional: !1,
            texts: [
              "Excuse me, could you please take this offering up to the mountain temple for me?",
              "I have trouble making it up the slope by myself these days.",
            ],
            extraData: {
              uiTitle: "Package Received",
              uiIcon: "ui/quests/temple.icon",
              uiText: "TAKE THE OLD WOMAN'S OFFERING TO THE MOUNTAIN TEMPLE",
              uiColor: "#8cc48c",
              receiveModel: "deliveries/offering.drc",
            },
          },
          {
            id: "mountainman",
            ordered: !0,
            optional: !1,
            texts: ["Oh, pastries and sake?", "My favourite."],
            extraData: {
              uiTitle: "Completed",
              uiIcon: "ui/quests/complete.icon",
              uiText: "CONGRATULATIONS! ANOTHER SUCCESSFUL DELIVERY COMPLETED",
              uiColor: "#8cc48c",
            },
          },
        ],
      },
      {
        id: "quest-musician",
        description: "A note lost at sea",
        steps: [
          {
            id: "diver",
            ordered: !0,
            optional: !1,
            texts: [
              "Check this out! I was diving for oysters earlier and found these old lock boxes buried in the sand.",
              "One of them had a letter inside. It's a bit wet, but I can make out the name Dave at the top.",
              "Pretty crazy huh? I know a guy called Dave. Do you think it could be the same one?",
              "He's probably down at smelly falls, if you want to take it to him.",
            ],
            extraData: {
              uiTitle: "Package Received",
              uiIcon: "ui/quests/musician.icon",
              uiText: "TAKE THE MYSTERY LETTER TO DAVE AT SMELLY FALLS",
              uiColor: "#de794e",
              receiveModel: "deliveries/letterwet.drc",
            },
          },
          {
            id: "musician",
            ordered: !0,
            optional: !1,
            texts: [
              "A letter for me? From under the sea? The one who wrote it... is me!",
              "Let's see what I wrote to myself all those years ago...",
              '"Dear Future Dave..."',
              '"Keep practicing every day..."',
              '"Get plenty of sunshine..."',
              '"Take care of your hair. Let it grow wild and free. Your hair is your soul and the most defining feature of your personality."',
              "Well...",
              "...two out of three ain't bad.",
            ],
            extraData: {
              uiTitle: "Completed",
              uiIcon: "ui/quests/complete.icon",
              uiText: "CONGRATULATIONS! ANOTHER SUCCESSFUL DELIVERY COMPLETED",
              uiColor: "#de794e",
            },
          },
        ],
      },
    ],
  },
  QUESTINFO = {};
questData.quests.forEach((r) => {
  QUESTINFO[r.id] = {
    text: r.description,
    steps: r.steps.map((e) => e.completed === !0),
  };
});
let progress = client$1.localStorage.questProgress || {};
const initialKeys = Object.keys(progress);
function reset() {
  ((progress = {}),
    Object.keys(QUESTINFO).forEach((r) => {
      progress[r] = QUESTINFO[r].steps.map(() => !1);
    }));
}
function save() {
  client$1.localStorage.questProgress = progress;
}
function areAllQuestsCompleted() {
  let r = !0;
  for (const e in progress) {
    for (let i = 0; i < progress[e].length; i++)
      if (!progress[e][i]) {
        r = !1;
        break;
      }
    if (!r) break;
  }
  return r;
}
if (initialKeys.length === 0) reset();
else {
  for (let r = 0; r < initialKeys.length; r++) {
    const e = initialKeys[r],
      i = progress[e],
      s = QUESTINFO[e];
    if (!Array.isArray(i) || !s || i.length !== s.steps.length) {
      (console.warn(
        `Quest ${e} state does not match the quest info state! Resetting quest progress.`,
      ),
        reset());
      break;
    }
  }
  (areAllQuestsCompleted() && reset(),
    Object.keys(QUESTINFO).forEach((r) => {
      if (!progress[r]) return;
      const e = progress[r];
      for (let i = 0; i < e.length; i++) {
        QUESTINFO[r].steps[i] = e[i];
        const s = questData.quests.find((a) => a.id === r);
        s.steps[i].completed = e[i];
      }
    }));
}
let anyStepInitiated = !1;
Object.keys(QUESTINFO).forEach((r) => {
  anyStepInitiated ||
    (QUESTINFO[r].steps.some((e) => e === !0) && (anyStepInitiated = !0));
});
save();
class questsController {
  constructor(e) {
    ((this.scene = e),
      (this.npcs = e.npcs),
      (this.secrets = e.secrets),
      events$1.on("quest_enable_id", this.onQuestEnable, this),
      events$1.on("quest_disable_id", this.onQuestDisable, this),
      events$1.on("quest_step_completed", this.onQuestStepCompleted, this),
      events$1.on("quest_completed", this.onQuestCompleted, this),
      this.init());
  }
  init() {
    ((this.quests = []),
      questData.quests.forEach((e, i) => {
        const s = new quest({ id: e.id, steps: e.steps });
        (this.quests.push(s),
          !s._isQuestCompleted() &&
            s._steps.forEach((a) => {
              var o, l;
              if (a.completed) {
                if (a.texts !== !1 && (o = this.npcs) != null && o.length) {
                  const c = this.npcs.find((h) => h.mesh._id === a.id);
                  c && c.mesh.setTexts(a.texts, a.texts.length - 1);
                } else if (
                  a.text !== !1 &&
                  (l = this.secrets) != null &&
                  l.length
                ) {
                  const c = this.secrets.find(
                    (h) => h._id === a.id && !h._discovered,
                  );
                  c && c._triggerDiscovery(!1);
                }
              }
            }));
      }));
  }
  onQuestEnable(e) {
    const i = this.npcs.find((s) => s.mesh._id === e);
    i && i.disableBubbles();
  }
  onQuestDisable(e) {
    const i = this.npcs.find((s) => s.mesh._id === e);
    i && i.enableBubbles();
  }
  onQuestStepCompleted(e, i, s, a) {
    if (!QUESTINFO[e]) return console.warn(`Quest ${e} not found!`);
    ((QUESTINFO[e].steps[s] = !0), (progress[e][s] = !0));
    const o = s === QUESTINFO[e].steps.length - 1,
      l = s === 0 || o,
      c = areAllQuestsCompleted();
    (events$1.emit("quest_info_checklist_update", l, c),
      save(),
      c
        ? miscutils.wait(1).then(() => {
            events$1.emit("end_screen_show");
          })
        : a &&
          a.uiTitle &&
          a.uiIcon &&
          a.uiText &&
          a.uiColor &&
          events$1.emit(
            "quest_box_display_after_step",
            a.uiTitle,
            a.uiIcon,
            a.uiText,
            a.uiColor,
            o,
          ),
      a &&
        a.receiveModel &&
        events$1.emit("quest_receive_model", a.receiveModel),
      o &&
        miscutils.wait(0.9).then(() => {
          events$1.emit("webgl_play_audio", "quest-complete");
        }));
  }
  onQuestCompleted(e) {}
}
function material(r = {}) {
  const e = UniformsUtils.merge([
    UniformsLib.common,
    UniformsLib.lights,
    {
      uColor: { value: new Color("#F6CF5F") },
      uColor2: { value: new Color("#BD8A42") },
      tNoise: { value: null },
      uSeed: { value: Math.random() },
      uHover: { value: 0 },
    },
  ]);
  return (
    (e.tNoise.value = textureLoader.load(
      "clouds_noise_64.ktx2",
      "srgb-repeat",
    )),
    new ShaderMaterial({
      userData: { hotReload: "button" },
      uniformsGroups: [global$1.UBO],
      uniforms: e,
      vertexShader: `
            ${globalUBO_default}
            ${rotate_default}

            attribute int vertid;
            varying vec3 vNormal;
            varying vec2 vUv;
            varying vec2 vHighPrecisionZW;

            uniform float uSeed;
            uniform float uHover;

            vec3 hash31(float p) {
                vec3 p3 = fract(vec3(p) * vec3(.1031, .1030, .0973));
                p3 += dot(p3, p3.yzx+33.33);
                return fract((p3.xxy+p3.yzz)*p3.zyx);
            }

            void main() {
                vUv = uv;
                vNormal = normalize(normalMatrix * normal);

                // random stepped rotation animation
                float t = floor(time * 3.0);
                vec3 axis = normalize(hash31(t) * 2.0 - 1.0);
                float angle = 0.02;

                vec4 pos = vec4(position, 1.0);
                float seed = fract((uSeed) * 54.32 + float(vertid) * 31.2344);
                vec3 dir = normalize(position.xyz);
                pos.xyz += dir * seed * 0.3;
                pos.xyz *= 1.0 + 0.05 * uHover;

                pos = rotation3D(axis, angle) * pos;

                // ignore view matrix to lock title in position
                gl_Position = projectionMatrix * modelViewMatrix * pos;
                vHighPrecisionZW = gl_Position.zw;
            }
        `,
      fragmentShader: `
            layout(location = 1) out highp vec4 gInfo;

            ${globalUBO_default}
            ${encoding_default}

            varying vec3 vNormal;
            varying vec2 vUv;
            varying vec2 vHighPrecisionZW;

            uniform sampler2D tNoise;
            uniform vec3 uColor;
            uniform vec3 uColor2;

            void main() {
                vec4 noise = texture(tNoise, vUv * 1.0);

                float outlineContribution = step(0.2, noise.r);
                float surfaceId = 0.34242;

                float facing = abs(dot(normalize(vNormal), normalize(vec3(0.0, 0.0, 1.0))));
                vec3 color = mix(uColor, uColor2, 1.0 - smoothstep(0.2, 0.8, facing));

                gl_FragColor = vec4(color, 1.0);
                gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), encodeNormalSpheremap(normalize(vNormal)), outlineContribution);
            }
        `,
    })
  );
}
var eases_default = `#ifndef PI
#define PI 3.141592653589793
#endif

#ifndef HALF_PI
#define HALF_PI 1.5707963267948966
#endif

float backIn(float t) {
    return pow(t, 3.) - t * sin(t * PI);
}

float backOut(float t) {
    return 1.0 - backIn(1.0 - t);
}

float backInOut(float t) {
    float f = t < 0.5
        ? 2.0 * t
        : 1.0 - (2.0 * t - 1.0);

    float g = backIn(f);

    return t < 0.5
        ? 0.5 * g
        : 0.5 * (1.0 - g) + 0.5;
}

float bounceOut(float t) {
    const float a = 4.0 / 11.0;
    const float b = 8.0 / 11.0;
    const float c = 9.0 / 10.0;

    const float ca = 4356.0 / 361.0;
    const float cb = 35442.0 / 1805.0;
    const float cc = 16061.0 / 1805.0;

    float t2 = t * t;

    return t < a
        ? 7.5625 * t2
        : t < b
            ? 9.075 * t2 - 9.9 * t + 3.4
            : t < c
            ? ca * t2 - cb * t + cc
            : 10.8 * t * t - 20.52 * t + 10.72;
}

float bounceIn(float t) {
    return 1.0 - bounceOut(1.0 - t);
}

float bounceInOut(float t) {
    return t < 0.5
        ? 0.5 * (1.0 - bounceOut(1.0 - t * 2.0))
        : 0.5 * bounceOut(t * 2.0 - 1.0) + 0.5;
}

float circularIn(float t) {
    return 1.0 - sqrt(1.0 - t * t);
}

float circularOut(float t) {
    return sqrt((2.0 - t) * t);
}

float circularInOut(float t) {
    return t < 0.5
        ? 0.5 * (1.0 - sqrt(1.0 - 4.0 * t * t))
        : 0.5 * (sqrt((3.0 - 2.0 * t) * (2.0 * t - 1.0)) + 1.0);
}

float cubicIn(float t) {
    return t * t * t;
}

float cubicOut(float t) {
    float f = t - 1.0;
    return f * f * f + 1.0;
}

float cubicInOut(float t) {
    return t < 0.5
        ? 4.0 * t * t * t
        : 0.5 * -pow(2.0 - 2.0 * t, 3.0) + 1.0;
}

float elasticIn(float t) {
    return sin(13.0 * t * HALF_PI) * pow(2.0, 10.0 * (t - 1.0));
}

float elasticOut(float t) {
    return sin(-13.0 * (t + 1.0) * HALF_PI) * pow(2.0, -10.0 * t) + 1.0;
}

float elasticInOut(float t) {
    return t < 0.5
        ? 0.5 * sin(+13.0 * HALF_PI * 2.0 * t) * pow(2.0, 10.0 * (2.0 * t - 1.0))
        : 0.5 * sin(-13.0 * HALF_PI * ((2.0 * t - 1.0) + 1.0)) * pow(2.0, -10.0 * (2.0 * t - 1.0)) + 1.0;
}

float expoIn(float t) {
    return t == 0.0 ? t : pow(2.0, 10.0 * (t - 1.0));
}

float expoOut(float t) {
    return t == 1.0 ? t : 1.0 - pow(2.0, -10.0 * t);
}

float expoInOut(float t) {
    return t == 0.0 || t == 1.0
        ? t
        : t < 0.5
            ? +0.5 * pow(2.0, (20.0 * t) - 10.0)
            : -0.5 * pow(2.0, 10.0 - (t * 20.0)) + 1.0;
}

float linear(float t) {
     return t;
}

float quadraticIn(float t) {
    return t * t;
}

float quadraticOut(float t) {
    return -t * (t - 2.0);
}

float quadraticInOut(float t) {
    float p = 2.0 * t * t;
    return t < 0.5 ? p : -p + (4.0 * t) - 1.0;
}

float quarticIn(float t) {
    return pow(t, 4.0);
}

float quarticOut(float t) {
    return pow(1.0 - t, 3.0) * (t - 1.0) + 1.0;
}

float quarticInOut(float t) {
    return t < 0.5
        ? +8.0 * pow(t, 4.0)
        : -8.0 * pow(1.0 - t, 4.0) + 1.0;
}

float quinticIn(float t) {
    return pow(t, 5.0);
}

float quinticOut(float t) {
    return 1.0 - pow(1.0 - t, 5.0);
}

float quinticInOut(float t) {
    return t < 0.5
        ? +16.0 * pow(t, 5.0)
        : -0.5 * pow(2.0 - 2.0 * t, 5.0) + 1.0;
}

float sineIn(float t) {
    return sin((t - 1.0) * HALF_PI) + 1.0;
}

float sineOut(float t) {
    return sin(t * HALF_PI);
}

float sineInOut(float t) {
    return -0.5 * (cos(PI * t) - 1.0);
}

#define power0(t) linear(t)
#define power1In(t) quadraticIn(t)
#define power1Out(t) quadraticOut(t)
#define power1InOut(t) quadraticInOut(t)
#define power2In(t) cubicIn(t)
#define power2Out(t) cubicOut(t)
#define power2InOut(t) cubicInOut(t)
#define power3In(t) quarticIn(t)
#define power3Out(t) quarticOut(t)
#define power3InOut(t) quarticInOut(t)
#define power4In(t) quinticIn(t)
#define power4Out(t) quinticOut(t)
#define power4InOut(t) quinticInOut(t)`,
  transformUV_default = `vec2 rotateUV(vec2 uv, float rotation, vec2 mid) {
    float c = cos(rotation);
    float s = sin(rotation);
    return vec2(
        c * (uv.x - mid.x) + s * (uv.y - mid.y) + mid.x,
        c * (uv.y - mid.y) - s * (uv.x - mid.x) + mid.y
    );
}

vec2 rotateUV(vec2 uv, float rotation, float mid) {
    return rotateUV(uv, rotation, vec2(mid));
}

vec2 rotateUV(vec2 uv, float rotation) {
    return rotateUV(uv, rotation, vec2(0.5));
}

vec2 scaleUV(vec2 uv, float scale, vec2 mid) {
    uv -= mid;
    uv *= 1.0 / scale;
    uv += mid;
    return uv;
}

vec2 scaleUV(vec2 uv, float scale, float mid) {
    return scaleUV(uv, scale, vec2(mid));
}

vec2 scaleUV(vec2 uv, float scale) {
    return scaleUV(uv, scale, vec2(0.5));
}

vec2 barrelDistortion(vec2 uv, vec2 center, float amt) {
    vec2 cc = uv - center;
    float dist = dot(cc, cc);
    return uv + cc * dist * amt;
}

vec2 barrelDistortion(vec2 uv, float amt) {
    return barrelDistortion(uv, vec2(0.5), amt);
}`;
function textMaterial(r = {}) {
  return new ShaderMaterial({
    userData: { hotReload: "button text" },
    uniformsGroups: [global$1.UBO],
    uniforms: {
      tCurve: { value: r.curveTexture },
      tBand: { value: r.bandTexture },
      uSeed: { value: Math.random() },
      uShow: { value: 1 },
      uHide: { value: 0 },
      uHover: { value: 0 },
    },
    vertexShader: `
            attribute vec3 centr;
            attribute vec2 textWeights;

            uniform float uShow;
            uniform float uHide;
            uniform float uHover;

            flat varying vec3 vCentr;
            varying vec2 vHighPrecisionZW;

            ${globalUBO_default}
            ${falloff_default}
            ${slugvs_default}
            ${eases_default}
            ${rotate_default}

            vec3 hash31(float p) {
                vec3 p3 = fract(vec3(p) * vec3(.1031, .1030, .0973));
                p3 += dot(p3, p3.yzx+33.33);
                return fract((p3.xxy+p3.yzz)*p3.zyx);
            }

            float hash13(vec3 p3) {
                p3  = fract(p3 * .1031);
                p3 += dot(p3, p3.zyx + 31.32);
                return fract((p3.x + p3.y) * p3.z);
            }

            vec2 hash23(vec3 p3) {
                p3 = fract(p3 * vec3(.1031, .1030, .0973));
                p3 += dot(p3, p3.yzx+33.33);
                return fract((p3.xx+p3.yz)*p3.zy);
            }

            void main() {
                vCentr = centr;
                vec3 pos = SlugVS();

                float seed = fract(hash13(centr));

                // animation
                if (uShow < 1.0 || uHide > 0.0) {
                    // show
                    float stepsShow = floor(3.0 + seed * 2.0);
                    float trShow = floor(falloff(textWeights.y, 0.0, 1.0, 1.5, uShow) * stepsShow) / stepsShow;
                    float trHide = floor(falloff(textWeights.y, 0.0, 1.0, 1.5, uHide) * stepsShow) / stepsShow;
                    vTexCoord += vec2(0.0, 1.0) * (1.0 - trShow);
                    vTexCoord -= vec2(0.0, 1.0) * trHide;
                }

                // random stepped rotation animation
                float t = floor(time * 3.0);
                vec3 axis = normalize(hash31(t) * 2.0 - 1.0);
                float angle = 0.02;

                vec4 pos2 = vec4(pos, 1.0);
                pos2.xyz *= 1.0 - 0.05 * uHover;
                pos2 = rotation3D(axis, angle) * pos2;

                gl_Position = projectionMatrix * modelViewMatrix * pos2;
                vHighPrecisionZW = gl_Position.zw;
            }
        `,
    fragmentShader: `
            layout(location = 1) out highp vec4 gInfo;

            uniform sampler2D tCurve;
            uniform usampler2D tBand;

            flat varying vec3 vCentr;
            varying vec2 vHighPrecisionZW;

            ${globalUBO_default}
            ${slugfs_default}
            ${transformUV_default}

            void main() {
                // animation

                vec2 uv = vTexCoord;
                vec4 color = RenderSlug(tCurve, tBand, uv, vColor, vBanding, vGlyph);

                if (color.w * vColor.w < 0.01) discard;

                // skip outline
                gl_FragColor = vec4(color.xyz, 0.34242);
                gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec2(0.0), 0.0);
            }
        `,
    depthWrite: !1,
  });
}
const _v0$c = new Vector3(),
  _v1$7 = new Vector3(),
  _v2$1 = new Vector3(),
  _m0$1 = new Matrix4();
class button {
  constructor(e) {
    ((this.scene = e),
      (this.ready = miscutils.deferred()),
      (this.font = "heading.font"),
      (this.baseOffset = 0),
      (this.hoverRotation = 0),
      (this.rotation = { value: 0 }),
      (this.animRotation = { value: 0 }),
      (this.finalRotation = { value: 0 }),
      (this.baseScale = 1),
      (this.scaleMultiplier = { value: 1 }),
      (this.updateCamPosition = !0),
      (this.camPosition = new Vector3()),
      this.init());
  }
  async init() {
    const [e, i, s] = await Promise.all([
      geometryLoader.load("planets/present/intro/button.drc"),
      glyphLoader.loadTexture(this.font, "band"),
      glyphLoader.loadTexture(this.font, "curve"),
    ]);
    ((this.mesh = new Mesh(e, material({}))),
      (this.mesh.name = "Button"),
      (this.mesh.frustumCulled = !1),
      (this.text = new meshText(
        {
          font: this.font,
          small: !1,
          text: anyStepInitiated ? "ENTER " : "BEGIN",
          size: 1,
          width: 20,
          letterSpacing: 0.01,
          lineHeight: 1.1,
          color: "#F8F8F8",
          align: "center",
          shadow: !0,
          shadowX: 0.06,
          shadowY: 0.06,
          shadowColor: "#7A5E0D",
        },
        textMaterial({ bandTexture: i, curveTexture: s }),
      )),
      (this.text.name = "Button text"),
      (this.text.frustumCulled = !1),
      await this.text.ready,
      (this.groupAnim = new Group()),
      (this.groupAnim.name = "Button Animation Group"),
      this.groupAnim.add(this.mesh),
      this.groupAnim.add(this.text),
      (this.group = new Group()),
      (this.group.name = "Button Group"),
      this.group.add(this.groupAnim),
      this.scene.add(this.group),
      this.scene.beforeRenderCbs.push(this.update.bind(this)),
      (this.interaction = new meshInteraction({
        meshes: [this.mesh],
        camera: this.scene.camera,
        onHover: this.hover,
        onTouch: this.touch,
        onClick: this.click,
        hoverCursor: !0,
        ctx: this,
      })),
      this.ready.resolve());
  }
  hover(e) {
    if (e.action === "hover_in") {
      if (
        ((this.mesh.material.uniforms.uSeed.value = Math.random()),
        e.event.input !== "mouse")
      )
        return;
      (createTween(this.mesh.material.uniforms.uHover, {
        to: { value: 1 },
        duration: 0.07,
        ease: "none",
        onComplete: () => {
          ((this.mesh.material.uniforms.uSeed.value = Math.random()),
            createTween(this.mesh.material.uniforms.uHover, {
              to: { value: 0 },
            }));
        },
      }),
        createTween(this.text.material.uniforms.uHover, {
          to: { value: 1 },
          duration: 0.07,
          ease: "none",
          onComplete: () => {
            createTween(this.text.material.uniforms.uHover, {
              to: { value: 0 },
            });
          },
        }),
        events$1.emit("webgl_play_audio", "hover2"));
      return;
    }
    const i = Math.sign(e.event.delta11.y);
    i !== 0 &&
      ((this.hoverRotation -= Math.PI * 0.5 * i),
      createTween(this.rotation, {
        to: { value: this.hoverRotation },
        duration: 1.5,
        ease: "elastic.out(1, 0.9)",
      }),
      createTween(this.text.material.uniforms.uShow, { to: { value: 1 } }),
      createTween(this.text.material.uniforms.uHide, {
        to: { value: 1 },
        duration: 0.05,
        ease: "none",
        onComplete: () => {
          (createTween(this.text.material.uniforms.uHide, {
            to: { value: 0 },
            delay: 0.14,
          }),
            createTween(this.text.material.uniforms.uShow, {
              from: { value: 0 },
              to: { value: 1 },
              delay: 0.14,
              duration: 0.2,
              ease: "none",
            }));
        },
      }),
      events$1.emit("webgl_play_audio", "button-turn"));
  }
  touch(e) {
    const i = e.action === "touch_start";
    (i
      ? createTween(this.scaleMultiplier, {
          to: { value: 0.95 },
          duration: 0.02,
          ease: "none",
        })
      : createTween(this.scaleMultiplier, {
          to: { value: 1 },
          duration: 0.02,
          ease: "none",
        }),
      events$1.emit("webgl_play_audio", `click${i ? 2 : 3}`));
  }
  click(e) {
    events$1.emit("switch_to_present_scene");
  }
  update() {
    if (this.scene.___disposed) return;
    const e = this.scene.camera;
    (this.updateCamPosition && this.camPosition.copy(e.position),
      _v0$c.copy(e.target).sub(this.camPosition).normalize(),
      _v1$7.copy(this.camPosition).addScaledVector(_v0$c, 45),
      this.group.position.copy(_v1$7),
      _v0$c.subVectors(this.camPosition, e.target),
      _v0$c.lengthSq() === 0 && (_v0$c.z = 1),
      _v0$c.normalize(),
      _v1$7.crossVectors(e.up, _v0$c),
      _v1$7.lengthSq() === 0 &&
        (Math.abs(e.up.z) === 1 ? (_v0$c.x += 1e-4) : (_v0$c.z += 1e-4),
        _v0$c.normalize(),
        _v1$7.crossVectors(e.up, _v0$c)),
      _v1$7.normalize(),
      _v2$1.crossVectors(_v0$c, _v1$7),
      (this.finalRotation.value =
        this.rotation.value + this.animRotation.value),
      this.mesh.rotation.set(this.finalRotation.value, 0, 0));
    const i = this.baseScale * this.scaleMultiplier.value;
    (this.group.scale.setScalar(i),
      this.group.position.addScaledVector(_v2$1, this.baseOffset),
      this.group.quaternion.setFromRotationMatrix(
        _m0$1.lookAt(this.camPosition, e.target, _v0$c.set(0, 1, 0)),
      ),
      this.group.updateMatrixWorld());
  }
  playInAnimation(e = 0) {
    (this.groupAnim.scale.setScalar(0),
      createTween(this.groupAnim.scale, {
        to: { x: 1, y: 1, z: 1 },
        duration: 3.25,
        delay: e,
        ease: "elastic.out(1, 0.9)",
      }),
      (this.groupAnim.rotation.x = Math.PI * -1),
      createTween(this.groupAnim.rotation, {
        to: { x: 0 },
        duration: 3.25,
        delay: e,
        ease: "elastic.out(1, 0.5)",
      }));
  }
  spinOut() {
    (createTween(this.groupAnim.rotation, {
      to: { x: this.groupAnim.rotation.x + Math.PI * -2 },
      duration: 1.5,
      delay: 0,
      ease: "inOut1",
    }),
      createDelayedCall(0.3, () => {
        events$1.emit("webgl_play_audio", "button-out");
      }));
  }
  playOutAnimation(e = 0) {
    this.updateCamPosition = !1;
  }
  resize() {
    (this.text.scale.setScalar(1.4),
      this.text.position.set(0, -0.25 * 1.4, 1.2),
      (this.baseScale = this.scene.mobileLayout ? 1.5 : 1),
      (this.baseOffset = this.scene.mobileLayout ? -16 : -13.5));
  }
}
const _v0$b = new Vector3(),
  _m0 = new Matrix4(),
  _q0$3 = new Quaternion();
class introScene extends scene {
  constructor(e, i = {}) {
    (super({ orbit: !0 }),
      (this.mainController = e),
      (this.mobileLayout = !1),
      this._init());
  }
  async _init() {
    (await Promise.all([this.setupCamera(), this.setupPostProcessing()]),
      (this.planetGroup = new Group()),
      (this.planetGroup.name = "Planet Group"),
      this.add(this.planetGroup),
      await Promise.all(
        [
          { objClass: planet$1, name: "planet" },
          { objClass: sky$1, name: "sky" },
          {
            objClass: birds,
            name: "birds",
            options: {
              count: 15,
              groups: 5,
              curve: "birds/curve-1.drc",
              bird: "birds/1.drc",
            },
          },
          { objClass: cables$1, name: "cables" },
          { objClass: waterfall, name: "waterfall" },
          { objClass: atmosphere, name: "atmosphere" },
          { objClass: title$1, name: "title" },
          { objClass: particles, name: "particles" },
          { objClass: galaxies, name: "galaxies" },
          { objClass: button, name: "button" },
        ].map(
          ({ objClass: e, name: i, options: s = {} }) => (
            (this[i] = new e(this, s)),
            this[i].ready
          ),
        ),
      ),
      this.setupLights(),
      this._resize(),
      events$1.on("resize", this._resize, this),
      this.beforeRenderCbs.push(this.update.bind(this)),
      client$1.devScene &&
        (this.playInAnimation(),
        this.debug(),
        (window._scene = this),
        (window._camera = this.camera)),
      this.isReady());
  }
  setupCamera() {
    (this.camera.basePosition.set(0, 0, -120),
      this.camera.baseTarget.set(0, -2.5, 0),
      (this.camera.lerpRotate = 1),
      (this.camera.lerpZoom = 1),
      (this.camera.lerpPan = 1),
      (this._outRotation = { value: 0 }),
      this.camera.displacement.position.set(0, 0),
      this.camera.displacement.target.set(-0.01, -0.0075),
      (this.camera.displacement.rotation = 0.01),
      (this.camera.lerpPosition = 1),
      (this.camera.lerpTarget = 0.02),
      (this.camera.lerpRotation = 0.05),
      (this.camera.autoRotate = !0),
      client$1.devScene ||
        ((this.camera.enablePan = !1),
        (this.camera.enableZoom = !1),
        (this.camera.enableRotate = !1)),
      (this.camera.near = 2),
      (this.camera.far = 1e3),
      this.camera.updateProjectionMatrix());
  }
  setupPostProcessing() {
    return new Promise((e) => {
      setTimeout(() => {
        (addPostProcessing$1(this, this.composer), e());
      }, 0);
    });
  }
  setupLights() {
    ((this.light = new DirectionalLight(16777215, 1)),
      this.light.position.set(100, 100, 0),
      (this.light._originalPosition = this.light.position.clone()),
      (this.light.castShadow = !0),
      (this.light.shadow.mapSize.width = 1024),
      (this.light.shadow.mapSize.height = 1024),
      (this.light.shadow.camera.near = 50),
      (this.light.shadow.camera.far = 180),
      (this.light.shadow.bias = 0.002),
      (this.light.shadow.normalBias = 0.3));
    const e = 100;
    ((this.light.shadow.camera.left = -100),
      (this.light.shadow.camera.right = e),
      (this.light.shadow.camera.top = e),
      (this.light.shadow.camera.bottom = -100),
      (this.light.shadow.camera.zoom = 3.25),
      this.light.shadow.camera.updateProjectionMatrix(),
      this.add(this.light));
  }
  _resize() {
    this.___disposed ||
      ((this.mobileLayout =
        client$1.screen.w < client$1.screen.h && client$1.screen.w < 700),
      (this.camera.zoom = this.mobileLayout ? 0.8 : 1),
      this.camera.updateProjectionMatrix(),
      [this.button, this.title].forEach((e) => e.resize()));
  }
  update() {
    this.___disposed ||
      (this.camera.quaternion.setFromRotationMatrix(
        _m0.lookAt(this.camera.position, this.camera.target, this.camera.up),
      ),
      _q0$3.setFromAxisAngle(
        _v0$b.subVectors(this.camera.position, this.camera.target).normalize(),
        this._outRotation.value,
      ),
      this.camera.quaternion.premultiply(_q0$3),
      this.camera.updateMatrixWorld());
  }
  async playInAnimation() {
    ((this.planetGroup.position.y = -80),
      createTween(this.planetGroup.position, {
        to: { x: 0, y: 0, z: 0 },
        duration: 2.25,
        delay: 0.2,
        ease: "inOut1",
        onUpdate: () => {
          (this.light.position.copy(this.light._originalPosition),
            (this.light.position.y += this.planetGroup.position.y),
            (this.light.target.position.y = this.planetGroup.position.y),
            this.light.target.updateMatrixWorld());
        },
      }),
      this.planetGroup.scale.setScalar(0.3),
      createTween(this.planetGroup.scale, {
        to: { x: 1, y: 1, z: 1 },
        duration: 6.3,
        delay: 0.2,
        ease: "inOut3",
      }));
    const i = Math.PI * 0.35;
    ((this.planetGroup.rotation.y = i - Math.PI * 1.5),
      createTween(this.planetGroup.rotation, {
        to: { y: i },
        delay: 0.2 + 0.15,
        duration: 5.65,
        ease: "inOut3",
      }),
      createTween(this.planetGroup.rotation, {
        from: { x: -Math.PI * 1 },
        to: { x: 0 },
        delay: 0.2,
        duration: 2,
        ease: "inOut1",
      }),
      this.atmosphere.playInAnimation(0.2 + 1.25),
      this.birds.playInAnimation(0.2 + 2.5),
      this.title.playInAnimation(0.2 + 2.15),
      this.particles.playInAnimation(0.2 + 0.3),
      this.galaxies.playInAnimation(0.2 + 2),
      this.button.playInAnimation(0.2 + 3.1),
      createDelayedCall(0.16, () => {
        events$1.emit("webgl_play_audio", "whoosh");
      }),
      createDelayedCall(1.8, () => {
        events$1.emit("webgl_play_audio", "whoosh");
      }),
      createDelayedCall(2.5, () => {
        events$1.emit("webgl_play_audio", "intro-letters");
      }),
      createDelayedCall(3.45, () => {
        events$1.emit("webgl_play_audio", "button-turn");
      }),
      await miscutils.wait(3),
      this.title.interaction.enable(),
      (this.title.hoveredObj = null),
      this.button.interaction.enable());
  }
  async playOutAnimation() {
    (this.button.interaction.disable(),
      this.title.interaction.disable(),
      this.button.spinOut(0),
      await miscutils.wait(0.2),
      createTween(this.camera, {
        to: { autoRotateSpeed: 0 },
        duration: 1,
        ease: "power2.inOut",
        onUpdate: () => {
          this.___disposed ||
            (this.camera.touchAmount = this.camera.autoRotateSpeed);
        },
      }),
      createTween(this.camera._sphericalTarget, {
        to: {
          theta: this.camera._sphericalTarget.theta - Math.PI * 0.25,
          phi: 1.7,
        },
        duration: 2.5,
        ease: "tweaked",
      }),
      createTween(this.camera._sphericalTarget, {
        to: { radius: 40 },
        duration: 2.75,
        delay: 0.4,
        ease: "inOut1",
      }),
      createTween(this._outRotation, {
        to: { value: Math.PI * -0.25 },
        duration: 3.35,
        delay: 0.2,
        ease: "inOut1",
      }),
      this.button.playOutAnimation(0),
      this.title.playOutAnimation(0),
      createDelayedCall(1, () => {
        events$1.emit("webgl_play_audio", "whoosh");
      }));
  }
  dispose() {
    ((this.___disposed = !0),
      events$1.off("resize", this._resize, this),
      super.dispose());
  }
}
class waterPass {
  constructor({ scene: e } = {}) {
    ((this.originalScene = e),
      (this.scene = new Scene()),
      (this.camera = new PerspectiveCamera()),
      (this.rt = new WebGLRenderTarget(2, 2, { type: HalfFloatType })),
      global$1.renderer.webgl.initRenderTarget(this.rt),
      (this.multiplePass = null),
      this.resize(),
      events$1.on("resize", this.resize, this));
  }
  resize() {
    const e = global$1.uniforms.resolution.value;
    this.rt.setSize(e.x, e.y);
  }
  render() {
    const e = global$1.renderer.webgl,
      i = this.multiplePass.renderTarget.depthTexture;
    (this.scene.traverse((s) => {
      var a, o, l, c;
      s !== this.scene &&
        ((o =
          (a = s == null ? void 0 : s.material) == null
            ? void 0
            : a.uniforms) != null &&
          o.tScene &&
          (s.material.uniforms.tScene.value =
            this.multiplePass.renderTarget.textures[0]),
        (c =
          (l = s == null ? void 0 : s.material) == null
            ? void 0
            : l.uniforms) != null &&
          c.tSceneInfo &&
          (s.material.uniforms.tSceneInfo.value =
            this.multiplePass.renderTarget.textures[1]));
    }),
      (this.rt.depthTexture = null),
      e.setRenderTarget(this.rt),
      e.setClearAlpha(0),
      e.clear(),
      e.setRenderTarget(null),
      (this.rt.depthTexture = i),
      e.setRenderTarget(this.rt),
      this.camera.copy(this.originalScene.camera),
      this.camera.updateProjectionMatrix(),
      this.camera.updateMatrixWorld(),
      e.render(this.scene, this.camera, this.rt),
      (this.rt.depthTexture = null),
      (this.multiplePass.renderTarget.depthTexture = i));
  }
}
const customUniforms = {
  planet: {
    uOutlineFade: { value: new Vector2(5, 80) },
    uOutlineThickness: { value: 1 },
    uOutlineColor: { value: new Color("#363a3c") },
    uInfoRange: { value: new Vector3(1e-4, 2e-4, 0.1) },
    uInfoMinScale: { value: 0.6 },
    uDepthRange: { value: new Vector3(1e-4, 0.01001, 0.1) },
    uNormalRange: { value: new Vector3(0.4, 0.5, 0.3) },
    uOutlineScale: { value: 1 },
    uSmoothMargin: { value: 0.2 },
  },
};
class outlines extends ShaderMaterial {
  constructor(e) {
    super({
      uniformsGroups: [global$1.UBO],
      uniforms: {
        tDiffuse: { value: null },
        tInfo: { value: null },
        tWater: { value: null },
        uCameraNear: { value: e.camera.near, ignore: !0 },
        uCameraFar: { value: e.camera.far, ignore: !0 },
        tLUT: { value: textureLoader.load("lut.ktx2", "luttetrahedral") },
        uLUTIntensity: { value: 1 },
        uOutlineFade: { value: new Vector2() },
        uOutlineThickness: { value: 0 },
        uOutlineColor: { value: new Color(11406340) },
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
                uniform sampler2D tWater;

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

                    // get water information
                    vec4 water = texture2D(tWater, uv);
                    float isWater = max(0.0, sign(water.a));

                    // add the color of the water on top of the scene
                    sceneColor = mix(sceneColor, water.rgb, isWater);

                    // compensate outline scale with resolution
                    float resScale = min(1.0, resolution.y / 1300.0) * uOutlineScale;

                    // get outline value
                    float centerDepth = 0.0;
                    float nearestDepth = 0.0;
                    float outlineValue = outline(tDiffuse, tInfo, vUv, uOutlineThickness, resScale, uInfoRange, uDepthRange, uNormalRange, uSmoothMargin, uInfoMinScale, uOutlineFade, vec2(uCameraNear, uCameraFar), nearestDepth, centerDepth);

                    // get the pixels where the outline is under water
                    float waterDepth = getLinearDepth(1.0 - water.a, uCameraNear, uCameraFar);
                    float outlineUnderWater = isWater;
                    if (nearestDepth < waterDepth) outlineUnderWater = 0.0;

                    // calculate the outline color
                    vec3 aboveOutlineColor = uOutlineColor;
                    vec3 underwaterOutlineColor = sceneColor; // mix(sceneColor, uOutlineColor, 0.3);
                    vec3 outlineColor = mix(aboveOutlineColor, underwaterOutlineColor, outlineUnderWater);

                    // add the outline to the scene
                    sceneColor = mix(sceneColor, outlineColor, outlineValue);

                    // add color correction
                    sceneColor = apply3DLUTTetrahedral(sceneColor, tLUT, uLUTIntensity);


                    // fluid debug
                    // gl_FragColor = vec4(vec3(texture(tSim, vUv).rgb), 1.0);

                    // outline debug
                    // gl_FragColor = vec4(vec3(outlineValue), 1.0); // debug

                    gl_FragColor = vec4(sceneColor, 1.0);
                }
            `,
    });
  }
}
function adjustOutlinesUniforms(r, e) {
  const i = e.passes[0].finalPasses[0];
  ((i.uniforms.uCameraNear.value = r.camera.near),
    (i.uniforms.uCameraFar.value = r.camera.far));
  const s = customUniforms[r.name] || customUniforms.planet;
  Object.keys(s).forEach((a) => {
    typeof i.uniforms[a].value == "number"
      ? (i.uniforms[a].value = s[a].value)
      : i.uniforms[a].value.copy(s[a].value);
  });
}
function addPostProcessing(r, e) {
  const i = new waterPass({ scene: r });
  ((r.waterPass = i), (r.waterScene = i.scene), (r._subscenes = [i.scene]));
  const s = new MultipleRenderPass({
    scene: r,
    rtCount: 2,
    rtOptions: { depthBuffer: !0 },
    clearColor: new Color("#000000"),
    clearAlpha: global$1.renderer.clearAlpha,
    onAfterMultiRender: () => {
      i.render();
    },
    finalMaterials: [new outlines(r)],
  });
  ((s.renderTarget.depthTexture = new DepthTexture()),
    (i.multiplePass = s),
    e.passes.splice(0, 1),
    e.addPass(s),
    e === global$1.composer && (global$1.renderPass = s));
  const a = s.renderTarget.textures;
  ((a[0].name = "color"),
    (a[1].name = "info"),
    (s.finalPasses[0].uniforms.tInfo.value = a[1]),
    (s.finalPasses[0].uniforms.tWater.value = i.rt.texture),
    adjustOutlinesUniforms(r, e),
    e === global$1.composer &&
      ((s.finalPasses[0]._fsQuad._mesh.name = "Big Triangle"),
      gui$1.add(s.finalPasses[0]._fsQuad._mesh, "post-outline")));
  const o = new RenderPass$1(
    new Scene(),
    new OrthographicCamera(-1, 1, 1, -1, 0, 1),
  );
  ((o.clear = !1), (r.__controlsPass = o), e.insertPass(o, 1));
}
const introData = { name: "MESSENGER", color: "#66BDE6", voice: "quest" },
  introTexts = [
    "Looks like I slept in... I better start today's deliveries.",
    "I've got five on the list. Hopefully they're easy to find.",
    "Alright, I better get going.",
  ];
async function introDialogue() {
  for (let r = 0; r < introTexts.length; r++) {
    const e = miscutils.deferred();
    (events$1.once("npc_force_next_dialog", (i) => {
      e.resolve();
    }),
      events$1.emit(
        "npc_dialog_open",
        "intro_sequence",
        introTexts[r],
        introData,
        {},
      ),
      await e,
      events$1.emit("npc_dialog_close", "intro_sequence"),
      await miscutils.wait(0.3));
  }
  events$1.emit("npc_dialog_finished", "intro_sequence");
}
const _v0$a = new Vector3(),
  EMOJI_MAP = { 1: 2, 2: 0, 3: 1, 4: 8, 5: 5, 6: 6, 7: 7, 8: 9, 9: 3, 0: 4 };
let emojis$1 = class {
  constructor({ scene: e, characters: i } = {}) {
    ((this.scene = e),
      (this.characters = i),
      (this.ready = miscutils.deferred()),
      (this.numEmojis = 10),
      (this.maxDistance = 20),
      (this.rateLimit = 0.35),
      this.init());
  }
  async init() {
    ((this.mesh = new batchedGPU(
      {
        maxInstanceCount: 64,
        maxVertexCount: 300,
        maxIndexCount: 4,
        material: new ShaderMaterial({
          name: "emojis",
          lights: !0,
          userData: { hotReload: "emojis" },
          uniformsGroups: [global$1.UBO],
          uniforms: {
            ...UniformsUtils.clone(UniformsLib.common),
            ...UniformsUtils.clone(UniformsLib.lights),
            batchingTexture: { value: null },
            batchingIdTexture: { value: null },
            tTexture1: { value: null },
            tTexture2: { value: null },
            tTexture3: { value: null },
            tAtlas: { value: textureLoader.load("atlas.png", "srgb-nearest") },
            ...fogUniforms,
          },
          vertexShader: `
                /* BATCHING */
                #if ! defined(GL_ANGLE_multi_draw)
                    #define gl_DrawID _gl_DrawID
                    uniform int _gl_DrawID;
                #endif

                attribute int emoji;
                attribute float surfaceId;

                ${matrixutils_default}
                ${rotate_default}
                ${globalUBO_default}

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
                varying vec3 lPos;
                varying vec4 vPos;
                varying vec3 vNormal;
                flat varying vec3 vLightDir;
                flat varying float vScale;
                flat varying float vRand;
                flat varying float vSurfaceId;
                varying vec2 vHighPrecisionZW;

                // for light direction
                struct DirectionalLight {
                    vec3 direction;
                    vec3 color;
                };
                uniform DirectionalLight directionalLights[ 1 ];

                // for shadows
                #include <shadowmap_pars_vertex>
                vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
                    return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
                }

                void main() {
                    vUv = uv;
                    lPos = position;
                    vSurfaceId = surfaceId;

                    vLightDir = vec3(0.0);
                    #if NUM_DIR_LIGHTS > 0
                        vLightDir = normalize(directionalLights[0].direction);
                    #endif

                    int batchID = int(getIndirectIndex(gl_DrawID));
                    vec4 info1 = getInfo(tTexture1, batchID);
                    vec3 offset = info1.rgb;
                    float life = info1.a;

                    vec4 info2 = getInfo(tTexture2, batchID);
                    vRand = info2.a;

                    vec4 info3 = getInfo(tTexture3, batchID);
                    vec3 up = info3.rgb;

                    // tweak scale based on life
                    vScale = smoothstep(0.0, 0.15, life) * smoothstep(1.0, 0.7, life);

                    // rotate position according to the planet
                    mat4 planetRot = getMatrixRotation(viewMatrix);
                    vec3 pos = (vec4(position, 1.0) * planetRot).xyz;

                    // rotate around up vector
                    mat4 rot = rotation3D(up, time * 1.5 + (vRand + float(emoji)) * 32.2432);

                    // calculate world position and normal
                    vec3 wPos = offset + (rot * vec4(pos * vScale, 1.0)).xyz;
                    vNormal = normalize(normalMatrix * (rot * (vec4(normal, 0.0) * planetRot)).xyz);

                    vPos = viewMatrix * vec4(wPos, 1.0);

                    gl_Position = projectionMatrix * vPos;
                    vHighPrecisionZW = gl_Position.zw;

                    // this requires worldPosition and transformedNormal
                    vec3 transformedNormal = vNormal;
                    vec4 worldPosition = vec4(wPos, 1.0);
                    #include <shadowmap_vertex>
                }
            `,
          fragmentShader: `
                layout(location = 1) out highp vec4 gInfo;

                ${encoding_default}
                ${colorutils_default}
                ${sinenoise_default}
                ${fog_default}

                uniform sampler2D tEmojis;
                uniform sampler2D tAtlas;

                varying vec2 vUv;
                varying vec3 lPos;
                varying vec4 vPos;
                varying vec3 vNormal;
                flat varying vec3 vLightDir;
                flat varying float vScale;
                flat varying float vRand;
                flat varying float vSurfaceId;
                varying vec2 vHighPrecisionZW;

                // for shadows
                #include <packing>
                #include <shadowmap_pars_fragment>

                void main() {

                    vec3 geometryNormal = normalize(vNormal);
                    float light = dot(geometryNormal, normalize(vLightDir));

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

                    light = min(light, shadow);

                    // set color
                    vec3 color = texture2D(tAtlas, vUv).rgb;
                    vec3 colorShadow = rgb2hsv(color);
                    colorShadow.r -= 0.02;
                    colorShadow.b *= 0.5;
                    colorShadow = hsv2rgb(colorShadow);
                    float shadowCut = smoothstep(0.2, 0.4, light);
                    color = mix(colorShadow, color, shadowCut);

                    addFog(color, vPos.z);

                    gl_FragColor = vec4(color, vSurfaceId);

                    float outlineNoise = sinenoise1(lPos * 25.0 + vec3(3.324, 34.2, 56.343) * vRand) * 0.5 + 0.5;
                    float contribution = step(0.3, outlineNoise);
                    gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), encodeNormalSpheremap(geometryNormal), contribution);
                }
            `,
        }),
      },
      { textures: 3 },
    )),
      (this.mesh.customDepthMaterial = new ShaderMaterial({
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
                ${rotate_default}
                ${globalUBO_default}

                attribute int emoji;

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

                varying vec2 vHighPrecisionZW;

                void main() {
                    int batchID = int(getIndirectIndex(gl_DrawID));
                    vec4 info1 = getInfo(tTexture1, batchID);
                    vec3 offset = info1.rgb;
                    float life = info1.a;

                    vec4 info2 = getInfo(tTexture2, batchID);
                    float randd = info2.a;

                    vec4 info3 = getInfo(tTexture3, batchID);
                    vec3 up = info3.rgb;

                    // tweak scale based on life
                    float scale = smoothstep(0.0, 0.15, life) * smoothstep(1.0, 0.7, life);

                    // rotate position according to the planet
                    mat4 planetRot = getMatrixRotation(viewMatrix);
                    vec3 pos = (vec4(position, 1.0) * planetRot).xyz;

                    // rotate around up vector
                    mat4 rot = rotation3D(up, time * 1.5 + (randd + float(emoji)) * 32.2432);

                    // calculate world position and normal
                    vec3 wPos = offset + (rot * vec4(pos * scale, 1.0)).xyz;

                    gl_Position = projectionMatrix * viewMatrix * vec4(wPos, 1.0);
                    vHighPrecisionZW = gl_Position.zw;
                }
            `,
        fragmentShader: `
                #include <packing>
                varying vec2 vHighPrecisionZW;
                void main() {
                    float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
                    gl_FragColor = packDepthToRGBA( fragCoordZ );
                }
            `,
      })),
      (this.mesh.name = "Emojis"),
      (this.mesh.castShadow = !0),
      (this.mesh.receiveShadow = !0));
    const e = this.mesh.customDepthMaterial.uniforms,
      i = this.mesh.material.uniforms;
    (this.scene.beforeRenderCbs.push(() => {
      ((e.batchingTexture.value = i.batchingTexture.value),
        (e.batchingIdTexture.value = i.batchingIdTexture.value),
        (e.tTexture1.value = i.tTexture1.value),
        (e.tTexture2.value = i.tTexture2.value),
        (e.tTexture3.value = i.tTexture3.value));
    }),
      (
        await Promise.all(
          Array.from({ length: this.numEmojis }, (a, o) =>
            geometryLoader.load(`emojis/${o + 1}.drc`),
          ),
        )
      ).forEach((a, o) => {
        const l = a.clone();
        (l.setAttribute(
          "emoji",
          new BufferAttribute(
            new Int32Array(new Array(l.attributes.position.count).fill(o)),
            1,
          ),
        ),
          this.mesh.addGeometry(l));
      }),
      this.scene.add(this.mesh),
      events$1.on(
        "character_emoji_display",
        this.onCharacterEmojiDisplay,
        this,
      ),
      events$1.on(
        "character_network_event",
        this.onCharacterNetworkEvent,
        this,
      ),
      events$1.on("keydown", this.onKeyDown, this),
      this.ready.resolve());
  }
  onKeyDown(e) {
    const i = parseInt(e.key);
    isNaN(i) ||
      i < 0 ||
      i > this.numEmojis ||
      (typeof EMOJI_MAP[i] == "number" &&
        events$1.emit("character_emoji_display", EMOJI_MAP[i]));
  }
  onCharacterEmojiDisplay(e = 0) {
    typeof e != "number" ||
      e < 0 ||
      this.characters._emitNetworkEvent(`emoji:${e}`);
  }
  onCharacterNetworkEvent({ object: e, index: i, id: s, event: a }) {
    if (!a.startsWith("emoji")) return;
    const o = a.split(":");
    if (o.length !== 2) return;
    const l = parseInt(o[1]);
    if (
      typeof l != "number" ||
      l < 0 ||
      l >= this.numEmojis ||
      !e ||
      !e.position
    )
      return;
    const c = e.position.distanceTo(this.characters._localObject.position);
    if (
      c > this.maxDistance ||
      (e.__lastEmojiShown || (e.__lastEmojiShown = -1),
      renderInfo.time - e.__lastEmojiShown < this.rateLimit) ||
      ((e.__lastEmojiShown = renderInfo.time), e.scale.x < 1)
    )
      return;
    const h = math.mix(0.8, 1, Math.random()),
      d = _v0$a
        .copy(e.position)
        .addScaledVector(e.up, e.boundingSphere.radius * 1.05)
        .toArray();
    e === this.characters._localObject && this.characters._setActive();
    const p = 3;
    (c < p &&
      (events$1.emit(
        "webgl_play_audio",
        `emoji-starts${Math.floor(Math.random() * 3) + 1}`,
      ),
      createDelayedCall(1.4 * h, () => {
        _v0$a.fromArray(d).distanceTo(this.characters._localObject.position) <
          p &&
          events$1.emit(
            "webgl_play_audio",
            `emoji-ends${Math.floor(Math.random() * 3) + 1}`,
          );
      })),
      this.mesh.spawn({
        geometryID: l,
        expiration: 2,
        data: [
          d,
          h,
          _v0$a.copy(e.up).multiplyScalar(0.02).toArray(),
          Math.random(),
          e.up.toArray(),
        ],
      }));
  }
  dispose() {
    (events$1.off(
      "character_emoji_display",
      this.onCharacterEmojiDisplay,
      this,
    ),
      events$1.off(
        "character_network_event",
        this.onCharacterNetworkEvent,
        this,
      ));
  }
};
function baseMaterial(r = {}) {
  const e = {},
    i = new ShaderMaterial({
      name: "base",
      defines: e,
      uniformsGroups: [global$1.UBO],
      uniforms: UniformsUtils.clone(uniforms),
      vertexShader: vertex,
      fragmentShader: fragment,
      lights: !0,
    });
  return (
    (e.USE_UV = !0),
    (i.uniforms.tColors.value = textureLoader.load(
      "atlas.png",
      "srgb-nearest",
    )),
    (i.uniforms.tNoise.value = textureLoader.load(
      "noise-simplex-layered-pixellated-highq.ktx2",
      "linearfilter-repeat",
    )),
    (i.uniforms.tNoiseTerrain.value = textureLoader.load(
      "noises-terrain.ktx2",
      "linearfilter-repeat",
    )),
    (r.isTerrain || r.frontShadow) &&
      ((e.IS_TERRAIN = !0), (i.shadowSide = FrontSide)),
    r.isCharacters &&
      ((e.IS_CHARACTER = 1),
      (e.USE_SKINNING = 1),
      (e.HARD_CUT_SHADOW = !0),
      (i.shadowSide = FrontSide),
      (i.uniforms.boneTexture = { value: null }),
      (i.uniforms.batchingTexture = { value: null }),
      (i.uniforms.batchingIdTexture = { value: null }),
      (i.uniforms.uWetHeight = { value: 0 }),
      (i.uniforms.tEye = {
        value: textureLoader.load("mainchar-eye-highq.ktx2", "repeat"),
      })),
    r.isNPC &&
      ((e.IS_NPC = 1),
      (e.HARD_CUT_SHADOW = !0),
      (i.uniforms.tEye = {
        value: textureLoader.load("eye-highq.ktx2", "repeat"),
      }),
      (i.uniforms.uNPCSeed = { value: Math.random() }),
      (i.uniforms.tMouth = {
        value: textureLoader.load("mouth-highq.ktx2", "repeat"),
      }),
      (i.uniforms.uMouthColor = { value: new Color("#2f1013") }),
      (i.uniforms.uIsTalking = { value: 0 })),
    (r.isCharacters || r.isNPC) &&
      (i.uniforms.uSkinColor = { value: new Color("#ebced0") }),
    r.isGive && (e.IS_GIVE = 1),
    i
  );
}
const _v0$9 = new Vector3(),
  _v1$6 = new Vector3(),
  _v2 = new Vector3(),
  _q0$2 = new Quaternion();
class emojis {
  constructor({ scene: e, characters: i } = {}) {
    ((this.scene = e),
      (this.characters = i),
      (this.giveModels = {}),
      (this.animation = { value: 0 }),
      (this.ready = miscutils.deferred()),
      this.init());
  }
  async init() {
    const e = new Set();
    (questData.quests.forEach((i) => {
      i.steps.forEach((s) => {
        var a, o, l, c;
        ((a = s.extraData) != null &&
          a.giveModel &&
          e.add((o = s.extraData) == null ? void 0 : o.giveModel),
          (l = s.extraData) != null &&
            l.receiveModel &&
            e.add((c = s.extraData) == null ? void 0 : c.receiveModel));
      });
    }),
      await Promise.all(
        Array.from(e).map((i) =>
          geometryLoader.load(i).then((s) => {
            this.giveModels[i] = s;
          }),
        ),
      ),
      (this.mesh = new Mesh(
        this.giveModels[Object.keys(this.giveModels)[0]],
        new baseMaterial({ isGive: !0 }),
      )),
      (this.mesh.frustumCulled = !1),
      (this.mesh.name = "Give Object"),
      (this.mesh.visible = !1),
      (this.mesh.castShadow = !0),
      (this.mesh.receiveShadow = !0),
      (this.mesh.matrixAutoUpdate = !1),
      events$1.on("quest_receive_model", this.receive, this),
      events$1.on("quest_give_model", this.give, this),
      this.scene.add(this.mesh),
      this.ready.resolve());
  }
  receive(e) {
    this.show(e, "receive");
  }
  give(e) {
    this.show(e, "give");
  }
  show(e, i = "receive") {
    if (!this.giveModels[e]) return;
    this.mesh.geometry = this.giveModels[e];
    const s = this.characters._localObject;
    (_v1$6.copy(s.position),
      _v1$6.addScaledVector(s.up, 1),
      _v1$6.add(_v2.set(-0.1, 0, 0.9).applyQuaternion(s.quaternion)));
    const a = _v1$6.toArray();
    createTween(this.animation, {
      from: { value: 0 },
      to: { value: 1 },
      duration: i === "give" ? 0.5 : 1.15,
      ease: "sine.inOut",
      onStart: () => {
        this.mesh.visible = !0;
      },
      onUpdate: () => {
        (_v0$9.copy(s.position),
          _v0$9.addScaledVector(s.up, 0.8),
          _v0$9.add(_v1$6.set(-0.1, 0, 0.1).applyQuaternion(s.quaternion)),
          _v1$6.fromArray(a),
          i === "receive"
            ? this.mesh.position.lerpVectors(_v1$6, _v0$9, this.animation.value)
            : this.mesh.position.lerpVectors(
                _v0$9,
                _v1$6,
                this.animation.value,
              ));
        const o = math.parabola(this.animation.value, 1) * 0.15;
        this.mesh.position.addScaledVector(s.up, o);
        const l =
          math.fit(this.animation.value, 0, 0.1, 0, 1) *
          math.fit(this.animation.value, 0.9, 1, 1, 0);
        (this.mesh.scale.setScalar(l),
          this.mesh.quaternion.copy(s.quaternion),
          this.mesh.quaternion.premultiply(
            _q0$2.setFromAxisAngle(s.up, renderInfo.time * 3),
          ),
          this.mesh.updateMatrix());
      },
      onComplete: () => {
        this.mesh.visible = !1;
      },
    });
  }
  dispose() {
    (events$1.off("quest_receive_model", this.receive, this),
      events$1.off("quest_give_model", this.give, this));
  }
}
class audio {
  constructor({ scene: e, characters: i } = {}) {
    ((this.scene = e),
      (this.characters = i),
      (this.ambianceSpheres = {
        forest: {
          sphere: new Sphere(new Vector3(-13.4694, -14.7504, 1.36152), 15.4),
          margin: 4,
        },
        city: {
          sphere: new Sphere(new Vector3(27.6687, 13.6836, 8.14707), 27.5),
          margin: 10,
        },
        beach: {
          sphere: new Sphere(new Vector3(-11.8381, 12.2255, -1.87004), 12),
          margin: 3.5,
        },
        factory: {
          sphere: new Sphere(new Vector3(-2.06543, 2.01072, -32.7937), 22.5),
          margin: 5,
        },
        waterfalls: {
          sphere: new Sphere(new Vector3(11.2153, -18.8393, -9.09714), 12),
          margin: 2,
        },
        temple: {
          sphere: new Sphere(new Vector3(-7.21651, 34.6679, -5.4496), 10),
          margin: 3,
        },
      }),
      (this.volumes = {
        walk: 0,
        walkWater: 0,
        ambiances: {
          forest: 0,
          city: 0,
          beach: 0,
          factory: 0,
          waterfalls: 0,
          temple: 0,
        },
      }),
      this.scene.beforeRenderCbs.push(this.update.bind(this)),
      events$1.on("character_physics_jump", this._playJump, this),
      events$1.on("character_physics_land", this._playLand, this));
  }
  update() {
    const e = this.characters._localObject,
      i = e.userData.medium === this.characters.MEDIUMS.GROUND ? 1 : 0,
      a =
        math.clamp(
          e.animationProps.weights[1] + e.animationProps.weights[2],
          0,
          1,
        ) *
          i >
        0.5
          ? 1
          : 0;
    this.volumes.walk = math.lerpFPS(this.volumes.walk, a, 0.25);
    const l = e.position.length() < 22 ? 1 : 0;
    this.volumes.walkWater = math.lerpFPS(this.volumes.walkWater, a * l, 0.25);
    const c = Math.max(0, this.volumes.walk - this.volumes.walkWater),
      h = this.volumes.walkWater;
    (events$1.emit("webgl_set_audio_volume", "footsteps", c * 0.2),
      events$1.emit("webgl_set_audio_volume", "footsteps-water", h * 0.2));
    const d = Object.keys(this.ambianceSpheres);
    let p = "",
      f = 0;
    for (let x = 0; x < d.length; x++) {
      const b = d[x],
        T = this.ambianceSpheres[b].sphere,
        M = e.position.distanceTo(T.center),
        w = math.fit(
          M,
          T.radius,
          Math.max(0, T.radius - this.ambianceSpheres[b].margin),
          0,
          1,
        );
      if (w > 0) {
        ((p = b), (f = w));
        break;
      }
    }
    const _ = Object.keys(this.volumes.ambiances);
    (_.forEach((x) => {
      this.volumes.ambiances[x] = 0;
    }),
      p && (this.volumes.ambiances[p] = f),
      events$1.emit("webgl_set_audio_volume", "ambiance-base", 0.5),
      _.forEach((x) => {
        events$1.emit(
          "webgl_set_audio_volume",
          `ambiance-${x}`,
          this.volumes.ambiances[x] * 0.5,
        );
      }));
  }
  _playJump() {
    events$1.emit("webgl_play_audio", "jump");
  }
  _playLand() {
    events$1.emit("webgl_play_audio", "land");
  }
  dispose() {
    (events$1.off("character_physics_jump", this._playJump, this),
      events$1.off("character_physics_land", this._playLand, this));
  }
}
function depthCharsMaterial(r = {}) {
  const e = new MeshDepthMaterial({ depthPacking: RGBADepthPacking });
  return (
    (e.onBeforeCompile = (i, s) => {
      ((e.uniforms = i.uniforms),
        (i.uniforms.boneTexture = { value: null }),
        (i.uniforms.batchingTexture = { value: null }),
        (i.uniforms.batchingIdTexture = { value: null }),
        (i.uniforms.uShowChars = { value: 1 }),
        (i.vertexShader = i.vertexShader.replace(
          "#include <skinning_pars_vertex>",
          `
            varying vec3 wPos;

            #define USE_SKINNING 1

            #ifdef USE_SKINNING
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
            #endif
        `,
        )),
        (i.vertexShader = i.vertexShader.replace(
          "#include <batching_vertex>",
          `
            #ifdef USE_BATCHING
                float batchID = getIndirectIndex(gl_DrawID);
                mat4 batchingMatrix = getBatchingMatrix(batchID);
            #endif
        `,
        )),
        (i.vertexShader = i.vertexShader.replace(
          "#include <skinbase_vertex>",
          `
            #ifdef USE_SKINNING
                mat4 boneMatX = getBoneMatrix(skinIndex.x, batchID);
                mat4 boneMatY = getBoneMatrix(skinIndex.y, batchID);
                mat4 boneMatZ = getBoneMatrix(skinIndex.z, batchID);
                mat4 boneMatW = getBoneMatrix(skinIndex.w, batchID);
            #endif
        `,
        )),
        (i.vertexShader = i.vertexShader.replace(
          "#include <project_vertex>",
          `
            wPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
            #include <project_vertex>
        `,
        )),
        (i.fragmentShader = i.fragmentShader.replace(
          "#include <clipping_planes_pars_fragment>",
          `
            #include <clipping_planes_pars_fragment>
            varying vec3 wPos;
            uniform float uShowChars;

            float sphereFade(vec3 p, float size, float amount) {
                float h = size * 0.5;
                return clamp(1.0 - step(amount * 1.85, length(mod(p, size) - h) / h), 0.0, 1.0);
            }
        `,
        )),
        (i.fragmentShader = i.fragmentShader.replace(
          "#include <clipping_planes_fragment>",
          `
            #include <clipping_planes_fragment>
            if (uShowChars < 1.0) {
                float showAmount = sphereFade(wPos, 0.15, uShowChars);
                if (showAmount < 0.001) discard;
            }
        `,
        )));
    }),
    e
  );
}
const _v0$8 = new Vector3(),
  _v1$5 = new Vector3(),
  _q0$1 = new Quaternion(),
  _s0 = new Spherical(),
  _o0 = new Object3D(),
  DEFAULT_FILES = {
    bonesFile: "avatar/avatar-bones",
    modelFiles: ["avatar/accessories/base"],
    animationFiles: [
      "avatar/avatar-idle",
      "avatar/avatar-run",
      "avatar/avatar-sprint",
      "avatar/avatar-air",
      "avatar/avatar-afk1",
      "avatar/avatar-afk2",
      "avatar/avatar-afk3",
    ],
  },
  ACCESSORIES = {
    base: ["base"],
    hair: ["hair1", "hair2", "hair3", "hair4", "hair5", "hair6", "hair7"],
    top: [
      "top1",
      "top2",
      "top3",
      "top4",
      "top5",
      "top6",
      "top7",
      "top8",
      "top9",
    ],
    bottom: [
      "bottom1",
      "bottom2",
      "bottom3",
      "bottom4",
      "bottom5",
      "bottom6",
      "bottom7",
    ],
    shoes: [
      "shoes1",
      "shoes2",
      "shoes3",
      "shoes4",
      "shoes5",
      "shoes6",
      "shoes7",
    ],
  };
function getRandomAccessories() {
  return Object.keys(ACCESSORIES).map((e) => {
    const i = ACCESSORIES[e],
      s = Math.floor(Math.random() * i.length);
    return i[s];
  });
}
function validateAndSaveAccessories(r) {
  const e = Object.keys(ACCESSORIES),
    i = new Array(e.length).fill(!1);
  for (let a = 0; a < r.length; a++) {
    const o = r[a];
    if (o)
      for (let l = 0; l < e.length; l++) {
        const c = e[l];
        if (ACCESSORIES[c].includes(o) && a === l) {
          i[l] = !0;
          break;
        }
      }
  }
  let s = r;
  return (
    i.some((a) => !a) && (s = getRandomAccessories()),
    (client$1.localStorage.modelFiles = s),
    s.map((a) => `accessories/${a}`)
  );
}
class characters {
  constructor(e, i) {
    ((this.scene = e),
      (this.options = i),
      (this.ready = new Promise((s) => {
        this.isReady = s;
      })),
      (this.isCameraLocked = !1),
      this.init());
  }
  async init() {
    var a, o, l, c;
    this.maintainUnlockRotation = !0;
    const e =
        ((o = (a = this.scene.mainController) == null ? void 0 : a.state) ==
        null
          ? void 0
          : o.control) === "manual",
      i = "";
    ((DEFAULT_FILES.modelFiles = validateAndSaveAccessories(
      client$1.localStorage.modelFiles || getRandomAccessories(),
    ).map((h) => `avatar/${h}`)),
      (this.mesh = new characters$1({
        scene: this.scene,
        material: baseMaterial({ isCharacters: !0 }),
        customDepthMaterial: depthCharsMaterial(),
        initialData: {
          ...DEFAULT_FILES,
          tag:
            ((c = (l = this.scene.mainController) == null ? void 0 : l.state) ==
            null
              ? void 0
              : c.tag) || "Unnamed",
        },
        initialDataTypes: {},
        animationOptions: [
          { speed: 1 },
          { speed: 1.1 },
          { speed: 1.1 },
          { speed: 1 },
          { speed: 1 },
        ],
        animationSprintLerp: 0.05,
        inactiveAnimations: [4, 5, 6],
        inactiveTime: 30,
        colliderGeometry: this.scene.characterInitialOptions.collider,
        capsuleRadiusPercentage: 0.2,
        floorDetectInclination: 0.7,
        jumpForce: 0.15,
        positionForce: 0.005,
        gravity: -0.00981,
        damp: 0.92,
        dampIdle: 0.65,
        autoStep: !0,
        sprintEnabled: !0,
        sprintSpeed: 1.3,
        interactKeyEnabled: !1,
        initialPosition: this.scene.characterInitialOptions.initialPosition,
        initialRotation: this.scene.characterInitialOptions.initialRotation,
        initialRadius: this.scene.characterInitialOptions.initialRadius,
        initialUp: _v0$8
          .fromArray(this.scene.characterInitialOptions.initialPosition)
          .normalize()
          .toArray(),
        controlMode: e ? "manual" : "automatic",
        relativeCameraPosition:
          this.scene.characterInitialOptions.relativeCameraPosition,
        relativeCameraOffset:
          this.scene.characterInitialOptions.relativeCameraOffset,
        offline: !1,
        autoConnect: !1,
        servers: ["wss://multiplayer-server-76608060529.us-central1.run.app"],
        roomPrefix: this.scene.characterInitialOptions.roomPrefix,
        roomRequested: i,
        tags: !1,
        tagsFont: "REM-Medium",
        trails: !0,
        trailsFootSpacing: 0.1,
        customAttribUpdate: ({
          object: h,
          index: d,
          id: p,
          lerp: f,
        } = {}) => {},
        onRoomJoined: (h) => {},
        onConnect: () => {},
        onDisconnect: () => {},
        onData: (h) => {
          console.log("data received:", h);
        },
      })));
    const s = [];
    (Object.keys(ACCESSORIES).forEach((h) => {
      ACCESSORIES[h].forEach((p) =>
        s.push(geometryLoader.load(`avatar/accessories/${p}.drc`, !0)),
      );
    }),
      await Promise.all([this.mesh.ready, Promise.all(s)]),
      (this.give = new emojis({ scene: this.scene, characters: this.mesh })),
      (this.emojis = new emojis$1({
        scene: this.scene,
        characters: this.mesh,
      })),
      await Promise.all([this.give.ready, this.emojis.ready]),
      this.scene.beforeRenderCbs.push(() => {
        (this.mesh._localObject.position.lengthSq() < 1e-4
          ? this.mesh._localObject.up.set(0, 1, 0)
          : this.mesh._localObject.up
              .copy(this.mesh._localObject.position)
              .normalize(),
          this.mesh._interactingElementChanged &&
            (this.isCameraLockingInteractingElement()
              ? this.lockCameraObject()
              : this.unlockCamera()),
          this.mesh._update(),
          events$1.emit(
            "character_broadcast_position",
            this.mesh._localObject.position.toArray(),
          ));
        const h = this.mesh._localObject.position.length(),
          d = Math.max(0, 22 - h),
          p = this.mesh.material.uniforms.uWetHeight;
        p.value < d
          ? (p.value = d)
          : (p.value = Math.max(0, p.value - 2e-4 * renderInfo.ratio));
      }),
      (this.audio = new audio({ scene: this.scene, characters: this.mesh })),
      this.scene.add(this.mesh),
      this.scene.ready.then(() => {
        var h;
        (h = this.scene.__controlsPass) == null ||
          h.scene.add(this.mesh._controls._circles);
      }),
      events$1.on("character_accessories_set", this.setAccessories, this),
      this.isReady());
  }
  isCameraLockingInteractingElement() {
    const e = this.mesh.interactingElement;
    let i = !1;
    return (
      e &&
        (e === "intro" ||
          e === "self" ||
          (e.isWorldNPC && !e._textsBubblesEnabled)) &&
        (i = !0),
      i
    );
  }
  setAccessories(e = []) {
    if (!e.length) throw new Error("No files provided to set accessories");
    const i = validateAndSaveAccessories(["base", ...e]);
    (this.mesh.setModels({ modelFiles: i }),
      events$1.emit("webgl_play_audio", "clothes"));
  }
  enableControls(e) {
    (e ? this.mesh._controls.enable() : this.mesh._controls.disable(),
      (this.mesh._localObject.userData.animation = 0));
  }
  enable() {
    this.isCameraLockingInteractingElement() || this.enableControls(!0);
  }
  disable() {
    this.enableControls(!1);
  }
  lockCameraObject() {
    if (!this.mesh._camera.isFollowCamera) return;
    ((this.isCameraLocked = !0),
      (this.maintainUnlockRotation = !0),
      this.enableControls(!1));
    const e = this.mesh.interactingElement === "intro",
      i = this.mesh.interactingElement === "self",
      s = this.mesh.interactingElement.isWorldNPC,
      a = e || i ? this.mesh._localObject : this.mesh.interactingElement,
      o = this.mesh._localObject.position.toArray(),
      l = this.mesh._localObject.rotationHorizontal,
      c = this.mesh._localObject.up.toArray();
    this.mesh._collisionPhysics._snap(o, l, c, !0);
    let h = [0, 0, 0],
      d = 2,
      p = Math.PI / 2,
      f = 0,
      _ = l;
    const x = this.mesh._camera.touchAmount;
    if (e) {
      ((this.maintainUnlockRotation = !1),
        a.getWorldPosition(_v0$8),
        _v0$8.addScaledVector(a.up, 1.15),
        (h = _v0$8.toArray()),
        (d = 2.5),
        (p = Math.PI * 0.475),
        (f = math.getShortestRotationAngle(l, l - Math.PI * 0.9)));
      const b = 0.15;
      (this.mesh._camera.setFollowOverwrite({
        target: h,
        radius: d,
        phi: p,
        theta: f,
      }),
        createTween(this.mesh._camera, {
          to: { overwriteAmount: 1 },
          duration: 2.5,
          ease: "inOut1",
          onUpdate: () => {
            this.mesh.interactingElement &&
              ((this.mesh._camera.touchAmount = math.lerp(
                x,
                b,
                this.mesh._camera.overwriteAmount,
              )),
              this.mesh._collisionPhysics._snap(o, l, c, !0));
          },
        }));
    } else if (i) {
      (a.getWorldPosition(_v0$8),
        _v0$8.addScaledVector(this.mesh._localObject.up, 1),
        (h = _v0$8.toArray()),
        (d = 3.5),
        (p = Math.PI * 0.5));
      const b = 8,
        T = (Math.PI * 2) / b,
        M = d * 1.25,
        w = 0.15;
      let D = 0;
      for (let P = 0; P < b; P++) {
        const U = P * T - Math.PI * w;
        (_v1$5.set(0, 0, 1).applyQuaternion(this.mesh._localObject.quaternion),
          _v1$5.applyAxisAngle(this.mesh._localObject.up, U),
          this.mesh._collisionPhysics._rayCaster.set(_v0$8, _v1$5));
        const O = this.mesh._collisionPhysics._rayCaster.intersectObject(
          this.mesh._collisionPhysics._collider,
        );
        if (O.length === 0 || O[0].distance > M) {
          D = U;
          break;
        }
      }
      D > 0
        ? ((f = math.getShortestRotationAngle(l, l + Math.PI + D)),
          (_ = math.getShortestRotationAngle(_, f - Math.PI * (1 - w))))
        : ((f = math.getShortestRotationAngle(l, l + Math.PI * (1 - w))),
          (_ = l));
      const R = 0.35;
      (this.mesh._camera.setFollowOverwrite({
        target: h,
        radius: d,
        phi: p,
        theta: f,
      }),
        createTween(this.mesh._camera, {
          to: { overwriteAmount: 1 },
          duration: 1.5,
          ease: "inOut1",
          onUpdate: () => {
            this.mesh.interactingElement &&
              ((this.mesh._camera.touchAmount = math.lerp(
                x,
                R,
                this.mesh._camera.overwriteAmount,
              )),
              this.mesh._collisionPhysics._snap(
                o,
                math.lerp(l, _, this.mesh._camera.overwriteAmount),
                c,
                !0,
              ));
          },
        }));
    } else if (s) {
      (_v0$8.copy(a._targetPosition),
        _v0$8.addScaledVector(a.up, a.geometry.boundingSphere.radius * 2 - 0.5),
        _v1$5.fromArray(a.__wrapper.options.lookatOffset),
        _v1$5.applyQuaternion(a._targetQuaternion),
        _v0$8.add(_v1$5),
        (h = _v0$8.toArray()),
        (d = 2.5),
        (p = Math.PI * 0.45),
        _v0$8.subVectors(a._targetPosition, this.mesh._localObject.position));
      const b = _v0$8.length();
      _v0$8.normalize();
      const T = this.mesh._collisionPhysics._charactersCapsule.radius * 1.1,
        M = 0.7 + T,
        w = Math.max(M, 1.25 - T);
      let D = o;
      if (b < M || b > w) {
        (_v0$8.negate(),
          _v1$5.fromArray(h),
          this.mesh._collisionPhysics._rayCaster.set(_v1$5, _v0$8));
        const O = this.mesh._collisionPhysics._rayCaster.intersectObject(
          this.mesh._collisionPhysics._collider,
        );
        if (O.length > 0 && O[0].distance < w) {
          const H = _v0$8.copy(O[0].point).sub(_v1$5).length();
          _v1$5.addScaledVector(_v0$8.normalize(), Math.max(0, H - T));
        } else _v1$5.addScaledVector(_v0$8, math.clamp(b, M, w));
        this.mesh._collisionPhysics._rayCaster.set(
          _v1$5,
          _v0$8.copy(_v1$5).normalize().negate(),
        );
        const N = this.mesh._collisionPhysics._rayCaster.intersectObject(
          this.mesh._collisionPhysics._collider,
        );
        N.length > 0 &&
          ((D = N[0].point.toArray()),
          _v0$8.subVectors(a._targetPosition, N[0].point).normalize());
      }
      (_v0$8.applyAxisAngle(
        this.mesh._localObject.up,
        this.mesh._localObject.rotationHorizontal,
      ),
        _v0$8.applyQuaternion(
          _q0$1.copy(this.mesh._localObject.quaternion).invert(),
        ));
      const R = _s0.setFromVector3(_v0$8).theta;
      _ = math.getShortestRotationAngle(l, R);
      const P = 0.4;
      if (a._talkFacingPlayer)
        f = math.getShortestRotationAngle(
          this.mesh._camera._sphericalTarget.theta,
          R + P,
        );
      else {
        (_v0$8.set(0, 0, -1).applyQuaternion(a._targetQuaternion),
          _v0$8.applyAxisAngle(
            this.mesh._localObject.up,
            this.mesh._localObject.rotationHorizontal,
          ),
          _v0$8.applyQuaternion(
            _q0$1.copy(this.mesh._localObject.quaternion).invert(),
          ));
        const O = _s0.setFromVector3(_v0$8).theta;
        f = math.getShortestRotationAngle(
          this.mesh._camera._sphericalTarget.theta,
          O + P,
        );
        const N = math.makeAnglePositive(_),
          H = math.getShortestRotationAngle(N, f);
        Math.abs(N - H) < 0.6 &&
          (f = math.getShortestRotationAngle(f, f - P * 2));
      }
      const U = 0.1;
      (this.mesh._camera.setFollowOverwrite({
        target: h,
        radius: d,
        phi: p,
        theta: f,
      }),
        createTween(this.mesh._camera, {
          duration: 1.3,
          ease: "inOut1",
          to: { overwriteAmount: 1 },
          onStart: () => {},
          onUpdate: () => {
            if (!this.mesh.interactingElement) return;
            this.mesh._camera.touchAmount = math.lerp(
              x,
              U,
              this.mesh._camera.overwriteAmount,
            );
            const O = _v0$8
                .fromArray(o)
                .lerp(_v1$5.fromArray(D), this.mesh._camera.overwriteAmount)
                .toArray(),
              N = _v0$8.fromArray(O).normalize().toArray(),
              H = math.lerp(l, _, this.mesh._camera.overwriteAmount);
            (this.mesh._collisionPhysics._snap(O, H, N, !0),
              _o0.position.copy(this.mesh._localObject.position),
              _o0.quaternion.copy(this.mesh._localObject.quaternion),
              _o0.scale.copy(this.mesh._localObject.scale),
              _o0.up.copy(this.mesh._localObject.up));
            for (let F = 0, k = 2; F < k; F++)
              this.mesh._collisionPhysics._performShapecast(_o0, 1 / k);
            this.mesh._collisionPhysics._snap(
              _o0.position.toArray(),
              H,
              _v0$8.copy(_o0.position).normalize().toArray(),
              !0,
            );
          },
        }));
    }
    events$1.emit("webgl_play_audio", "zoom-in");
  }
  unlockCamera() {
    if (!this.mesh._camera.isFollowCamera || !this.isCameraLocked) return;
    ((this.isCameraLocked = !1),
      (this.mesh.visible = !0),
      this.maintainUnlockRotation &&
        this.mesh._camera.overwriteAmount === 1 &&
        ((this.scene.camera._sphericalTarget.theta =
          this.scene.camera.overwriteSpherical.theta),
        (this.scene.camera._spherical.theta =
          this.scene.camera._sphericalTarget.theta)),
      this.enableControls(!0));
    const e = this.maintainUnlockRotation ? 1.25 : 2.25;
    (createTween(this.mesh._camera, {
      to: { overwriteAmount: 0, touchAmount: 1 },
      duration: e,
      ease: "inOut1",
    }),
      events$1.emit("webgl_play_audio", "zoom-off"));
  }
  dispose() {
    var e, i;
    (this.disable(),
      (e = this.give) == null || e.dispose(),
      (i = this.emojis) == null || i.dispose(),
      events$1.off("character_accessories_set", this.setAccessories, this));
  }
}
const _v0$7 = new Vector3(),
  _v1$4 = new Vector3(),
  _s$4 = new Sphere(),
  _matrix = new Matrix4(),
  _frustum = new Frustum();
function fillEmptyLODs(r, e) {
  const i = r[0],
    s = new BufferGeometry();
  for (const o in i.attributes) {
    const l = i.getAttribute(o),
      { array: c, itemSize: h, normalized: d } = l,
      p = new l.constructor(new c.constructor(0), h, d);
    s.setAttribute(o, p);
  }
  const a = i.getIndex();
  for (
    s.setIndex(new a.constructor(new a.array.constructor(0), 1));
    r.length < e;
  )
    for (let o = 0; o < r.length; o++)
      if (r[o].userData.batchId !== o) {
        const l = s.clone();
        ((l.userData = { batchId: o }), r.splice(o, 0, l));
        break;
      }
}
class terrain {
  constructor(e, i) {
    ((this.scene = e),
      (this.options = i),
      (this.extraLODs = 0),
      (this.lowMemory = !!client$1.lowMemoryDevice),
      (this.DOT_THRESHOLD = 0.45),
      (this.LOD1_THRESHOLD = 6),
      (this.LOD2_THRESHOLD = 12),
      (this.LOD3_THRESHOLD = this.lowMemory ? 1 / 0 : 20),
      (this.ready = new Promise((s) => {
        this.isReady = s;
      })),
      this.init());
  }
  async init() {
    const e = Array.from({ length: this.options.chunks }, (_, x) => x);
    let i = null,
      s = null,
      a = null,
      o = null,
      l = null;
    this.lowMemory
      ? ((i = await Promise.all([
          await Promise.all(
            e.map((_) =>
              geometryLoader.batched(
                `planets/${this.scene.terrainOptions.terrain}/low/full_${_}.drc`,
              ),
            ),
          ),
          await Promise.all(
            e.map((_) =>
              geometryLoader.batched(
                `planets/${this.scene.terrainOptions.terrain}/low/full-lod-1_${_}.drc`,
              ),
            ),
          ),
          await Promise.all(
            e.map((_) =>
              geometryLoader.batched(
                `planets/${this.scene.terrainOptions.terrain}/low/full-lod-3_${_}.drc`,
              ),
            ),
          ),
        ])),
        (s = i[0].flat()),
        (a = i[1].flat()),
        (o = i[2].flat()))
      : ((i = await Promise.all([
          await Promise.all(
            e.map((_) =>
              geometryLoader.batched(
                `planets/${this.scene.terrainOptions.terrain}/full_${_}.drc`,
              ),
            ),
          ),
          await Promise.all(
            e.map((_) =>
              geometryLoader.batched(
                `planets/${this.scene.terrainOptions.terrain}/full-lod-1_${_}.drc`,
              ),
            ),
          ),
          await Promise.all(
            e.map((_) =>
              geometryLoader.batched(
                `planets/${this.scene.terrainOptions.terrain}/full-lod-2_${_}.drc`,
              ),
            ),
          ),
          await Promise.all(
            e.map((_) =>
              geometryLoader.batched(
                `planets/${this.scene.terrainOptions.terrain}/full-lod-3_${_}.drc`,
              ),
            ),
          ),
        ])),
        (s = i[0].flat()),
        (a = i[1].flat()),
        (o = i[2].flat()),
        (l = i[3].flat()));
    const c = Math.max(
      (s == null ? void 0 : s.length) || 0,
      (a == null ? void 0 : a.length) || 0,
      (o == null ? void 0 : o.length) || 0,
      (l == null ? void 0 : l.length) || 0,
    );
    (s && s.length < c && fillEmptyLODs(s, c),
      a && a.length < c && fillEmptyLODs(a, c),
      o && o.length < c && fillEmptyLODs(o, c),
      l && l.length < c && fillEmptyLODs(l, c));
    const h = s.length,
      d = s.reduce((_, x) => _ + x.attributes.position.count, 0),
      p = s.reduce((_, x) => _ + x.index.count, 0);
    ((this.mesh = new BatchedMesh(
      h,
      d,
      p,
      new baseMaterial({ isTerrain: !0, ...this.options.materialArgs }),
    )),
      (this.mesh.name = "planet-chunks-LOD-0"),
      (this.mesh.sortObjects = !1),
      (this.mesh.receiveShadow = !0),
      (this.mesh.castShadow = !0),
      (this.mesh.frustumCulled = !1),
      (this.mesh.perObjectFrustumCulled = !1),
      s.forEach((_, x) => {
        this.mesh.addInstance(this.mesh.addGeometry(_));
      }),
      (this.mesh.__onBeforeRender = this.mesh.onBeforeRender),
      (this.mesh.onBeforeRender = () => {}),
      this.scene.add(this.mesh),
      (this.mesh.onBeforeRender = this.update.bind(this)));
    const f = [a, o];
    (l && f.push(l),
      f.forEach((_, x) => {
        this.extraLODs++;
        const b = _.length,
          T = _.reduce((D, R) => D + R.attributes.position.count, 0),
          M = _.reduce((D, R) => D + R.index.count, 0);
        this[`mesh${x + 1}`] = new BatchedMesh(
          b,
          T,
          M,
          new baseMaterial({ isTerrain: !0, ...this.options.materialArgs }),
        );
        const w = this[`mesh${x + 1}`];
        ((w.name = `planet-chunks-LOD-${x + 1}`),
          (w.sortObjects = !1),
          (w.receiveShadow = !0),
          (w.castShadow = !0),
          (w.frustumCulled = !1),
          (w.perObjectFrustumCulled = !1),
          _.forEach((D, R) => {
            w.addInstance(w.addGeometry(D));
          }),
          (w.__onBeforeRender = w.onBeforeRender),
          (w.onBeforeRender = () => {}),
          this.scene.add(w));
      }),
      this.isReady());
  }
  update(e, i, s, a, o) {
    var h;
    if (!((h = this.scene.characters) != null && h.mesh)) return;
    (_matrix
      .multiplyMatrices(s.projectionMatrix, s.matrixWorldInverse)
      .multiply(this.mesh.matrixWorld),
      _frustum.setFromProjectionMatrix(_matrix, e.coordinateSystem));
    const l = this.scene.characters.mesh._localObject,
      c = l.position.length();
    for (let d = 0; d < this.mesh._instanceInfo.length; d++) {
      this.mesh._instanceInfo[d].visible = !1;
      for (let b = 0; b < this.extraLODs; b++)
        this[`mesh${b + 1}`]._instanceInfo[d].visible = !1;
      (this.mesh.getBoundingSphereAt(d, _s$4),
        (this.mesh._instanceInfo[d].__culled =
          !_frustum.intersectsSphere(_s$4)),
        _v0$7.copy(l.position).sub(_s$4.center).normalize());
      const p = _s$4.center.distanceTo(l.position),
        f = Math.min(p, _s$4.radius);
      (_v1$4.copy(_s$4.center).addScaledVector(_v0$7, f),
        (this.mesh._instanceInfo[d].__distanceToCharacter =
          l.position.distanceTo(_v1$4)));
      const _ = Math.abs(_s$4.center.length() - c),
        x = Math.min(p, _s$4.radius + _);
      (_v1$4.copy(_s$4.center).addScaledVector(_v0$7, x),
        _v0$7.copy(l.position).divideScalar(c || 1),
        (this.mesh._instanceInfo[d].__dotCharacter = _v0$7.dot(
          _v1$4.normalize(),
        )));
    }
    for (let d = 0; d < this.mesh._instanceInfo.length; d++)
      if (
        this.mesh._instanceInfo[d].__dotCharacter < this.DOT_THRESHOLD ||
        this.mesh._instanceInfo[d].__culled
      ) {
        this.mesh._instanceInfo[d].visible = !1;
        for (let f = 0; f < this.extraLODs; f++)
          this[`mesh${f + 1}`]._instanceInfo[d].visible = !1;
      } else {
        const f =
            this.mesh._instanceInfo[d].__distanceToCharacter <=
            this.LOD1_THRESHOLD,
          _ =
            !f &&
            this.mesh._instanceInfo[d].__distanceToCharacter <=
              this.LOD2_THRESHOLD,
          x =
            !f &&
            !_ &&
            this.mesh._instanceInfo[d].__distanceToCharacter <=
              this.LOD3_THRESHOLD,
          b = !f && !_ && !x;
        ((this.mesh._instanceInfo[d].visible = f),
          [_, x, b].forEach((T, M) => {
            M < this.extraLODs &&
              (this[`mesh${M + 1}`]._instanceInfo[d].visible = T);
          }));
      }
    ((this.mesh._visibilityChanged = !0),
      this.mesh.__onBeforeRender(
        e,
        i,
        s,
        this.mesh.geometry,
        this.mesh.material,
      ));
    for (let d = 0; d < this.extraLODs; d++) {
      const p = this[`mesh${d + 1}`];
      ((p._visibilityChanged = !0),
        p.__onBeforeRender(e, i, s, p.geometry, p.material));
    }
  }
}
const _v0$6 = new Vector3();
class planet extends scene {
  constructor(e, i = {}) {
    (super({ customCamera: followCamera$1 }),
      (this.mainController = e),
      (this.terrainOptions = { terrain: i.terrain || "present", chunks: 10 }),
      (this.characterInitialOptions = {
        initialPosition: i.charPosition || [-10, 36, 14],
        initialRotation: i.charRotation || 0,
        initialRadius: i.charRadius || 2,
        relativeCameraPosition: new Vector3(0, 1, 5),
        relativeCameraOffset: new Vector3(-0.65, 0, 1),
        collider: null,
        roomPrefix: i.roomPrefix || "planets-default",
      }),
      (this.lightOptions = {
        cmsOptions: i.cmsOptions || ["#ffffff", 3],
        csmPositionOffset:
          i.csmPositionOffset ||
          new Spherical(100, Math.PI * 0.2, Math.PI * -0.25),
        csmForwardOffset: i.csmForwardOffset || 6,
      }),
      (this._planetID = i.planet),
      (this.quests = []),
      this._init());
  }
  async _init() {
    await Promise.all([
      this.loadHitMesh(),
      this.setupCamera(),
      this.setupPostProcessing(),
    ]);
    const e = [
      ["characters", characters, this.characterInitialOptions],
      ["terrain", terrain, this.terrainOptions],
    ];
    (await Promise.all(
      e.map((i) => ((this[i[0]] = new i[1](this, i[2])), this[i[0]].ready)),
    ),
      await Promise.all([
        this.init(),
        this.camera.isFollowCamera
          ? await miscutils.wait(this.camera, "_followedMesh")
          : Promise.resolve(),
      ]),
      this.setupLights(),
      this.waterScene &&
        global$1.renderer.webgl.compileAsync(
          this.waterScene,
          this.waterScene.camera,
        ),
      this._resize(),
      events$1.on("resize", this._resize, this),
      events$1.on("topicon_change", this.playIconSound, this),
      events$1.on("npc_bubble_text_starts", this.npcBubbleStarts, this),
      events$1.on("npc_bubble_text_ends", this.npcBubbleEnds, this),
      events$1.on("npc_bubble_show", this.npcBubbleShow, this),
      events$1.on("npc_bubble_hide", this.npcBubbleHide, this),
      this.initQuests(),
      client$1.devScene &&
        (this.playInAnimation(),
        this.debug(),
        (window._scene = this),
        (window._camera = this.camera),
        (window._characters = this.characters)),
      this.isReady());
  }
  async loadHitMesh() {
    const i = Array.from({ length: 5 }, (a, o) => o),
      s = await Promise.all(
        i.map((a) => geometryLoader.load(`planets/present/hitmesh_${a}.drc`)),
      );
    this.characterInitialOptions.collider = mergeGeometries(s);
  }
  setupCamera() {
    (this.camera.shake.set(0.07, 0.07, 0.02),
      this.camera.shakeSpeed.setScalar(0.2),
      (this.camera.near = 0.2),
      (this.camera.far = 175),
      this.camera.updateProjectionMatrix());
  }
  setupPostProcessing() {
    return new Promise((e) => {
      setTimeout(() => {
        (addPostProcessing(this, this.composer), e());
      }, 0);
    });
  }
  setupLights() {
    const e = new followCSM({
      csm: !1,
      scene: this,
      castShadow: !0,
      shadowMapSize: client$1.iphone ? 1024 : 2400,
      shadowSize: 24,
      color: this.lightOptions.cmsOptions[0],
      intensity: this.lightOptions.cmsOptions[1],
      positionOffset: this.lightOptions.csmPositionOffset,
      forwardOffset: this.lightOptions.csmForwardOffset,
    });
    ((e.shadow.normalBias = 0.07),
      (e.shadow.bias = -1e-4),
      (this.directionalLight = e),
      this.add(e));
  }
  async init() {}
  async initQuests() {}
  async playInAnimation() {
    if (this.camera.isFollowCamera) {
      const e = this.camera._cameraCollisions,
        i = this.camera.touchAmount;
      ((this.camera._cameraCollisions = !1),
        (this.camera.touchAmount = 0),
        this.birds && (this.birds.mesh.material.uniforms.uShow.value = 0),
        this.birds2 && (this.birds2.mesh.material.uniforms.uShow.value = 0));
      const s = !this.anyStepInitiated,
        a = { value: 1 },
        c = createTween(a, {
          to: { value: 0 },
          ease: s ? "power1.out" : "inOut1",
          duration: s ? 2 : 3.25,
          onStart: () => {
            this.camera.overwriteAmount = 1;
          },
          onUpdate: () => {
            (_v0$6.copy(this.camera._followedMeshTarget).normalize(),
              this.camera.overwriteTarget
                .copy(this.camera._followedMeshTarget)
                .addScaledVector(_v0$6, 2 * a.value),
              (this.camera.overwriteSpherical.radius = math.mix(
                this.camera._spherical.radius,
                12,
                a.value,
              )),
              (this.camera.overwriteSpherical.phi = this.camera._spherical.phi),
              (this.camera.overwriteSpherical.theta =
                this.camera._spherical.theta));
          },
          onComplete: () => {
            ((this.camera.overwriteAmount = 0),
              (this.camera._cameraCollisions = e),
              this.birds &&
                createTween(this.birds.mesh.material.uniforms.uShow, {
                  to: { value: 1 },
                  duration: 2,
                }),
              this.birds2 &&
                createTween(this.birds2.mesh.material.uniforms.uShow, {
                  to: { value: 1 },
                  duration: 2,
                }));
          },
        });
      (createDelayedCall(0.3, () => {
        events$1.emit("webgl_play_audio", "whoosh");
      }),
        s && !client$1.devScene
          ? (await c,
            (this.characters.mesh.interactingElement = "intro"),
            await miscutils.wait(1),
            await introDialogue(),
            (this.characters.mesh.interactingElement = null),
            this.characters.mesh._connection._createSocket())
          : (createTween(this.camera, { to: { touchAmount: i }, duration: 4 }),
            this.characters.mesh._connection._createSocket(),
            await createDelayedCall(2, () => {
              this.characters.enable();
            }),
            events$1.emit("ui_show_sideicons")));
    }
  }
  _resize() {
    this.camera._followedMesh &&
      (client$1.screen.w > client$1.screen.h
        ? (this.camera.setOffset([-0.65, 0, 1], !1),
          (this.camera._cameraTargetLocalLerp = 0.0125),
          this.camera.displacement.position.set(-0.075, -0.05),
          (this.camera.zoom = client$1.iphone
            ? client$1.screen.aspectRatio
            : 1))
        : (this.camera.setOffset([-0.25, 0, 0.5], !1),
          (this.camera._cameraTargetLocalLerp = 0.03),
          this.camera.displacement.position.set(0, 0),
          (this.camera.zoom = 1)),
      this.camera.updateProjectionMatrix());
  }
  playIconSound({ object: e, visible: i, isClose: s }) {
    !(e != null && e.isWorldNPC) ||
      !i ||
      (s
        ? events$1.emit(
            "webgl_play_positional",
            "bubble-starts",
            e,
            0.1,
            0.2,
            !0,
          )
        : events$1.emit(
            "webgl_play_positional",
            "bubble-ends",
            e,
            0.1,
            0.1,
            !0,
          ));
  }
  npcBubbleShow({ object: e }) {
    e != null &&
      e.isWorldNPC &&
      events$1.emit("webgl_play_positional", "bubble-starts", e, 0.1, 0, !0);
  }
  npcBubbleHide({ object: e }) {
    e != null &&
      e.isWorldNPC &&
      (events$1.emit("webgl_play_positional", "bubble-ends", e, 0.1, 0.1, !0),
      this.npcBubbleEnds({ object: e }));
  }
  npcBubbleStarts({ object: e }) {
    var o;
    if (!(e != null && e.isWorldNPC) || !e.__wrapper) return;
    const i = e.__wrapper,
      a = `dialogue-${((o = i.options.extraData) == null ? void 0 : o.voice) || "male1"}`;
    events$1.emit("webgl_play_positional", a, i.mesh);
  }
  npcBubbleEnds({ object: e }) {
    var o;
    if (!(e != null && e.isWorldNPC) || !e.__wrapper) return;
    const i = e.__wrapper,
      a = `dialogue-${((o = i.options.extraData) == null ? void 0 : o.voice) || "male1"}`;
    events$1.emit("webgl_stop_positional", a, i.mesh);
  }
  playOutAnimation() {
    this.characters.dispose();
  }
}
function bubbleMaterialGenerator() {
  const r = new ShaderMaterial({
    uniforms: {
      uSize: { value: new Vector2(1, 1) },
      uColor: { value: new Color("#ffffff") },
      uRand: { value: Math.random() },
    },
    vertexShader: `
            attribute float pointer;

            ${matrixutils_default}

            uniform vec2 uSize;

            varying vec2 vUv;
            varying vec3 vLocalPos;
            flat varying float vPointer;
            varying vec2 vHighPrecisionZW;

            void main() {
                vUv = uv;
                vPointer = pointer;

                vec3 pos = position;
                if (pointer < 0.5) pos.xy *= uSize; // big part
                else pos.xy *= 0.7; // smaller pointer

                pos.y += 0.04; // compensate for pointer
                pos.z -= 0.005; // move behind of texts

                vLocalPos = pos;

                gl_Position = projectionMatrix * viewMatrix * billboardModelMatrix() * vec4(pos, 1.0);
                vHighPrecisionZW = gl_Position.zw;
            }
        `,
    fragmentShader: `
            layout(location = 1) out highp vec4 gInfo;

            uniform vec2 uSize;
            uniform vec3 uColor;
            uniform float uRand;

            ${sinenoise_default}

            varying vec2 vUv;
            varying vec3 vLocalPos;
            flat varying float vPointer;
            varying vec2 vHighPrecisionZW;

            float sdRoundedBox(vec2 p, vec2 b, float r) {
                vec2 q = abs(p) - b + r;
                return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
            }

            void main() {
                if (vPointer < 0.5) {
                    vec2 aspectMult = mix(vec2(uSize.x / uSize.y, 1.0), vec2(1.0, uSize.y / uSize.x), step(uSize.x, uSize.y));
                    float shape = sdRoundedBox((vUv - 0.5) * aspectMult, vec2(0.5) * aspectMult, 0.025 / min(uSize.x, uSize.y));
                    if (shape > 0.001) discard;
                }

                float noise = sinenoise1(vec3(vLocalPos.xy * 15.0 + uRand * vec2(2.43, 4.453), uRand * 15.342));
                float onlineContribution = step(-0.3, noise);

                gl_FragColor = vec4(uColor, uRand);
                gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec2(0.0), onlineContribution);
            }
        `,
  });
  return () => r;
}
function textMaterialGenerator() {
  const r = new ShaderMaterial({
    defines: { ANIMATION_MASK: 1 },
    uniformsGroups: [global$1.UBO],
    uniforms: {
      tCurve: { value: null },
      tBand: { value: null },
      uAnimationOrder: { value: 0 },
      uAnimationDirection: { value: new Vector2(0, 1) },
      uAnimationMargin: { value: 0.5 },
      uAnimationProgress: { value: 0 },
      uSize: { value: new Vector2() },
      uMargins: { value: new Vector2() },
      uSeed: { value: Math.random() },
      uAlpha: { value: 1 },
    },
    vertexShader: `
            attribute vec3 centr;
            attribute vec2 textWeights;

            uniform float uAnimationProgress;

            uniform vec2 uSize;
            uniform vec2 uMargins;
            uniform float uAlpha;

            flat varying vec3 vCentr;
            varying vec2 vHighPrecisionZW;

            ${falloff_default}
            ${matrixutils_default}
            ${globalUBO_default}
            ${slugvs_default}
            ${eases_default}

            float hash13(vec3 p3) {
                p3  = fract(p3 * .1031);
                p3 += dot(p3, p3.zyx + 31.32);
                return fract((p3.x + p3.y) * p3.z);
            }

            vec2 hash23(vec3 p3) {
                p3 = fract(p3 * vec3(.1031, .1030, .0973));
                p3 += dot(p3, p3.yzx+33.33);
                return fract((p3.xx+p3.yz)*p3.zy);
            }

            void main() {
                vCentr = centr;

                vec3 pos = SlugVS();
                float seed = fract(hash13(centr));

                // animation
                float show = uAnimationProgress;
                float hide = 1.0 - uAlpha;

                if (show < 1.0 || hide > 0.0) {
                    // show
                    float stepsShow = floor(3.0 + seed * 2.0);
                    float trShow = floor(falloff(textWeights.y, 0.0, 1.0, 0.1, show) * stepsShow) / stepsShow;
                    vTexCoord += vec2(0.0, 1.0) * (1.0 - trShow);

                    // hide
                    float stepsHide = floor(1.0 + seed * 2.0);
                    float trHide = 1.0 - floor(hide * (stepsHide + 1.0)) / (stepsHide + 1.0);
                    pos -= centr;
                    pos *= trHide;
                    pos += centr;
                }

                // wiggle
                float steppedTime = floor(time * 1.6 * mix(fract(seed), 0.8, 1.0) + seed * 15.3423) / 7.0;
                vec2 offset = (hash23(centr + vec3(steppedTime, 0.0, 0.0)) * 2.0 - 1.0) * 0.0025;
                pos.xy += offset;

                // offset text to center it
                pos.x -= uSize.x * 0.5;
                pos.y -= 0.055; // compensate for pointer
                pos.y += uSize.y + uMargins.y; // compensate for font size and bottom margin

                gl_Position = projectionMatrix * viewMatrix * billboardModelMatrix() * vec4(pos, 1.0);
                vHighPrecisionZW = gl_Position.zw;
            }
        `,
    fragmentShader: `
            layout(location = 1) out highp vec4 gInfo;

            uniform sampler2D tCurve;
            uniform usampler2D tBand;

            ${slugfs_default}
            ${globalUBO_default}

            varying vec2 vHighPrecisionZW;
            flat varying vec3 vCentr;

            void main() {
                vec2 uv = vTexCoord;
                vec4 color = RenderSlug(tCurve, tBand, uv, vColor, vBanding, vGlyph);

                gl_FragColor = vec4(color.xyz, color.w * vColor.w);

                gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec3(0.0));
            }
        `,
    transparent: !0,
    depthWrite: !0,
    blending: CustomBlending,
    blendSrc: SrcAlphaFactor,
    blendSrcAlpha: ZeroFactor,
    blendDstAlpha: OneFactor,
  });
  return ({ bandTexture: e = null, curveTexture: i = null } = {}) => (
    (r.uniforms.tBand.value = e),
    (r.uniforms.tCurve.value = i),
    r
  );
}
var parabolas_default = `float parabola(float x, float k) {
    return pow(4.0 * x * (1.0 - x), k);
}

float pcurve(float x, float a, float b) {
    float k = pow(a + b, a + b) / (pow(a, a) * pow(b, b));
    return k * pow(x, a) * pow(1.0 - x, b);
}`;
function createIconMaterial(r) {
  return new ShaderMaterial({
    userData: { hotReload: "npc-icon" },
    uniformsGroups: [global$1.UBO],
    uniforms: {
      uColor1: { value: new Color() },
      uColor2: { value: new Color() },
      tBand: { value: null },
      tCurve: { value: null },
      uShowDistance: { value: 1 },
      uScale: { value: 1 },
      uShow: { value: 1 },
      uPulse: { value: 0 },
      uActive: { value: r === "active" ? 1 : 0 },
      uWiggleDir: { value: new Vector3(0, 1, 0) },
      uRand: { value: Math.random() },
    },
    vertexShader: `
            ${globalUBO_default}
            ${matrixutils_default}
            ${slugvs_default}

            varying vec2 vUv;
            varying vec3 vLocalPos;
            varying vec2 vHighPrecisionZW;

            uniform float uShowDistance;
            uniform float uScale;
            uniform float uShow;
            uniform float uPulse;
            uniform vec3 uWiggleDir;

            void main() {
                vUv = uv;

                vec3 pos = SlugVS();
                vLocalPos = pos;
                vec3 wPos = (modelMatrix * vec4(pos, 1.0)).xyz;

                float scale = smoothstep(uShowDistance, uShowDistance * 0.8, distance(wPos, cameraPosition)) * uScale * uShow;
                scale = mix(scale, scale * 1.2, uPulse);

                pos *= scale;
                pos += uWiggleDir * (0.05 + 0.05 * sin(time * 4.0));

                gl_Position = projectionMatrix * viewMatrix * billboardModelMatrix() * vec4(pos, 1.0);
                vHighPrecisionZW = gl_Position.zw;
            }
        `,
    fragmentShader: `
            layout(location = 1) out highp vec4 gInfo;

            ${slugfs_default}
            ${sinenoise_default}
            ${globalUBO_default}
            ${parabolas_default}
            ${fit_default}

            varying vec2 vUv;
            varying vec3 vLocalPos;
            varying vec2 vHighPrecisionZW;

            uniform sampler2D tCurve;
            uniform usampler2D tBand;
            uniform vec3 uColor1;
            uniform vec3 uColor2;
            uniform float uRand;

            uniform int uActive;

            void main() {
                vec4 color = RenderSlug(tCurve, tBand, vTexCoord, vColor, vBanding, vGlyph);
                if (color.w * vColor.w < 0.001) discard;

                float onlineContribution = 1.0;
                float rand = uRand;

                if (uActive == 1) {
                    // draw the 3 dots
                    vec2 uv = vUv;

                    uv -= 0.5;
                    uv *= vec2(1.217, 1.0); // fix aspect

                    // add noise in the outline only if active
                    float noise = sinenoise1(vec3(vLocalPos.xy * 15.0 + uRand * vec2(2.43, 4.453), uRand * 15.342));
                    onlineContribution = step(-0.3, noise);

                    // dots
                    const float offsetDist = 0.285;
                    const vec2 offsets[3] = vec2[3](vec2(0.0, 0.0), vec2(-offsetDist, 0.0), vec2(offsetDist, 0.0));
                    vec2 offset;
                    vec2 pos1;
                    float dist1;
                    float cut1;
                    #pragma unroll_loop_start
                    for (int i = 0; i < 3; i++) {
                        offset = offsets[i];
                        pos1 = uv + offset;
                        pos1.y -= parabola(fit(fract(time * 0.5 + uRand + offset.x * 0.15), 0.7, 1.0, 0.0, 1.0), 3.0) * 0.15;
                        dist1 = length(pos1);
                        cut1 = step(0.085, dist1);
                        color.rgb = mix(uColor2, color.rgb, cut1);
                        rand = mix(fract(rand + 2.4235), rand, cut1);
                        onlineContribution = mix(1.0, onlineContribution, cut1);
                    }
                    #pragma unroll_loop_end
                }

                gl_FragColor = vec4(color.rgb, rand);
                gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec2(0.0), onlineContribution);
            }
        `,
  });
}
class npc {
  constructor(e, i = {}) {
    var s, a;
    ((this.scene = e),
      (this.ready = miscutils.deferred()),
      (this.options = {
        id: `${math.uid()}`,
        modelURL: null,
        bonesURL: null,
        animations: [],
        curve: null,
        curveSpeed: 1,
        curveProgress: 0,
        curveSpeedAnimationWeight: 1,
        alwaysFaceCharacter: !0,
        talkEnabled: !0,
        talkFacingPlayer: !0,
        talkDistance: 2.5,
        position: [0, 0, 0],
        rotation: [0, 0, 0],
        visibilityThreshold: 30,
        texts: ["hello there", "how are you?"],
        textsBubbles: !0,
        textsBubblesOffset: [0, 0, 0],
        textsBubblesOptions: {
          bubbleMaterialGenerator: bubbleMaterialGenerator(),
          textMaterialGenerator: textMaterialGenerator(),
          textMaterialGeneratorArgs: {},
          textOptions: {
            font: "UglyDave-Alternates-optimized.font",
            size: 0.12,
            color: "#1f1f1f",
            align: "left",
            width: 1.25,
            letterSpacing: -0.02,
            lineHeight: 1,
          },
          marginX: 0.125,
          marginY: 0.09,
        },
        textsRepeatLast: !0,
        textsReset: !0,
        textsAutoClose: !0,
        textsSpeed: 35,
        textsCloseTime: 0.3,
        clickInteraction: !0,
        hoverCursor: !0,
        hitboxOffset: 0.2,
        icon: !1,
        iconFiles: ["ui/npc-icons/inactive.icon", "ui/npc-icons/active.icon"],
        iconOptions: {
          sizeActive: 0.28,
          sizeInactive: 0.12,
          color2: ((s = i.extraData) == null ? void 0 : s.color) || "#75B9B5",
          colorHighlight:
            ((a = i.extraData) == null ? void 0 : a.color) || "#75B9B5",
          materialGenerator: createIconMaterial,
        },
        iconOffset: [0, 0.1, 0],
        extraData: { name: "Unnamed NPC" },
        lookatOffset: [0, 0, 0],
        ...i,
      }),
      this.options.talkEnabled ||
        ((this.options.talkFacingPlayer = !1),
        (this.options.alwaysFaceCharacter = !1),
        (this.options.texts = [""]),
        (this.options.textsBubbles = !1),
        (this.options.clickInteraction = !1)),
      this.init());
  }
  async init() {
    const [e, i, s, a, o] = await Promise.all([
      geometryLoader.skin(this.options.modelURL, this.options.bonesURL),
      Promise.all(
        this.options.animations.map((h) => geometryLoader.skinAnimation(h)),
      ),
      this.options.curve ? geometryLoader.curves(this.options.curve) : null,
      glyphLoader.loadTexture(
        this.options.textsBubblesOptions.textOptions.font,
        "curve",
      ),
      glyphLoader.loadTexture(
        this.options.textsBubblesOptions.textOptions.font,
        "band",
      ),
    ]);
    ((this.options.textsBubblesOptions.textMaterialGeneratorArgs.curveTexture =
      a),
      (this.options.textsBubblesOptions.textMaterialGeneratorArgs.bandTexture =
        o));
    const l = baseMaterial({
      isNPC: !0,
      NPC_DISTANCE: this.options.visibilityThreshold,
    });
    ((this.mesh = new NPC({
      id: this.options.id,
      skin: e,
      material: l,
      scene: this.scene,
      talkEnabled: this.options.talkEnabled,
      talkDistance: this.options.talkDistance,
      talkFacingPlayer: this.options.talkFacingPlayer,
      animations: i,
      animationsOptions: this.options.animationsOptions,
      curve: s || null,
      curveSpeed: this.options.curveSpeed,
      curveProgress: this.options.curveProgress,
      curveSpeedAnimationWeight: this.options.curveSpeedAnimationWeight,
      visibilityThreshold: this.options.visibilityThreshold,
      textsBubbles: this.options.textsBubbles,
      textsBubblesOffset: this.options.textsBubblesOffset,
      textsBubblesOptions: this.options.textsBubblesOptions,
      texts: this.options.texts.map((h) => h.toUpperCase()),
      textsRepeatLast: this.options.textsRepeatLast,
      textsReset: this.options.textsReset,
      textsAutoClose: this.options.textsAutoClose,
      textsSpeed: this.options.textsSpeed,
      textsCloseTime: this.options.textsCloseTime,
      alwaysFaceCharacter: this.options.alwaysFaceCharacter,
      clickInteraction: this.options.clickInteraction,
      clickInteractionCamera: this.scene.camera,
      hoverCursor: this.options.hoverCursor,
      hitboxOffset: this.options.hitboxOffset,
      extraData: this.options.extraData,
      icon: this.options.icon,
      iconFiles: this.options.iconFiles,
      iconOptions: {
        ...this.options.iconOptions,
        offset: this.options.iconOffset,
      },
    })),
      this.mesh.position.fromArray(this.options.position),
      this.mesh.rotation.fromArray(this.options.rotation),
      (this.mesh.castShadow = !0),
      (this.mesh.receiveShadow = !0),
      (this.mesh.__wrapper = this));
    const c = () => {
      this.mesh.up.copy(this.mesh.position).normalize();
    };
    (c(),
      this.scene.beforeRenderCbs.push(c),
      this.enableBubbles(),
      events$1.on("npc_talk_update", this.talkUpdate, this),
      this.scene.add(this.mesh),
      await this.mesh.ready,
      this.ready.resolve());
  }
  enableBubbles() {
    this.mesh &&
      (this.mesh._textsBubbles && this.mesh.enableBubbles(),
      this.mesh._clickInteraction && this.mesh.disableClickInteraction(),
      this.mesh._forceCloseDialog(this.mesh._id),
      (this.mesh._textsAutoClose = !0),
      (this.mesh._textsReset = !0),
      (this.mesh._talkingDone = !0),
      this.scene.characters.mesh.interactingElement === this.mesh &&
        ((this.scene.characters.mesh.interactingElement = null),
        this.scene.characters.unlockCamera()),
      (this.mesh._textsSpeed = 1 / 15),
      (this.mesh._textsCloseTime = 0.4),
      this.mesh._icon && (this.mesh._icon._active = !1));
  }
  disableBubbles() {
    this.mesh &&
      (this.mesh._textsBubbles && this.mesh.disableBubbles(),
      this.mesh._clickInteraction && this.mesh.enableClickInteraction(),
      this.mesh._forceCloseDialog(this.mesh._id),
      (this.mesh._textsAutoClose = !1),
      (this.mesh._textsReset = !1),
      (this.mesh._talkingDone = !0),
      (this.mesh._textsSpeed = 1 / 35),
      (this.mesh._textsCloseTime = 0.3),
      this.mesh._icon && (this.mesh._icon._active = !0));
  }
  talkUpdate({ id: e, talking: i }) {
    this.mesh._id === e &&
      (this.mesh.material.uniforms.uIsTalking.value = i ? 1 : 0);
  }
}
const _q0 = new Quaternion(),
  _q1 = new Quaternion(),
  _v0$5 = new Vector3();
class sky {
  constructor(e, i = {}) {
    ((this.scene = e),
      (this.options = i),
      (this.lastRotation = new Quaternion()),
      (this.currentRotation = new Quaternion().setFromAxisAngle(
        _v0$5.set(0, 0, 1),
        Math.PI * 0.5,
      )),
      (this.PARALLAX_AMOUNT = 0.9),
      (this.ready = new Promise((s) => {
        this.isReady = s;
      })),
      this.init());
  }
  init() {
    ((this.mesh = new Mesh(
      new SphereGeometry(55, 32, 32),
      new ShaderMaterial({
        userData: { hotReload: "sky" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          uColor1: { value: new Color("#75bdc3") },
          uColor2: { value: new Color("#9fe2e0") },
          uColor3: { value: new Color("#b9ebea") },
          tCloudNoise: {
            value: textureLoader.load("clouds_noise_512.ktx2", "srgb-repeat"),
          },
        },
        vertexShader: `
                varying vec2 vHighPrecisionZW;
                varying vec2 vUv;
                void main() {
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                    vHighPrecisionZW = gl_Position.zw;
                    vUv = uv;
                }
            `,
        fragmentShader: `
                ${globalUBO_default}

                layout(location = 1) out highp vec4 gInfo;

                varying vec2 vHighPrecisionZW;
                varying vec2 vUv;
                uniform sampler2D tCloudNoise;
                uniform vec3 uColor1;
                uniform vec3 uColor2;
                uniform vec3 uColor3;

                void main() {
                    vec2 screenUv = gl_FragCoord.xy / resolution;

                    float t = time * 0.0005;

                    vec2 uv = vUv * 1.0;

                    // main cloud shape
                    float noise = texture2D(tCloudNoise, uv * vec2(1.0, 2.0) + vec2(t)).r;
                    noise *= texture2D(tCloudNoise, uv * vec2(1.0, 2.0)).r;

                    // hide weirdness at poles
                    noise *= smoothstep(0.1, 0.2, 1.0 - abs(vUv.y - 0.5) * 2.0);

                    // if (noise < 0.15) discard;

                    float blend = step(0.27, noise);
                    float id = mix(0.01, 1.0, blend);
                    vec3 cloudColor = mix(uColor3, uColor2, screenUv.y);
                    vec3 color = mix(uColor1, cloudColor, blend);

                    gl_FragColor = vec4(color, id);
                    gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec2(0.0), 1.0);
                }
            `,
        side: BackSide,
      }),
    )),
      (this.mesh.name = "sky"),
      (this.mesh.rotation.x = 1),
      this.scene.add(this.mesh),
      this.isReady());
  }
  update() {
    const e = this.scene.characters.mesh._localObject;
    (_q0
      .copy(e.quaternion)
      .premultiply(_q1.setFromAxisAngle(e.up, Math.PI - e.rotationHorizontal)),
      this.mesh.quaternion.copy(_q0),
      _q1.copy(_q0).invert().multiply(this.lastRotation),
      this.lastRotation.copy(_q0),
      _q0.copy(this.currentRotation).premultiply(_q1),
      this.currentRotation.slerp(_q0, this.PARALLAX_AMOUNT),
      this.mesh.quaternion.multiply(this.currentRotation));
  }
}
var bicubic_default = `float w0(float a) { return (1.0 / 6.0) * (a * (a * (-a + 3.0) - 3.0) + 1.0); }
float w1(float a) { return (1.0 / 6.0) * (a * a * (3.0 * a - 6.0) + 4.0); }
float w2(float a) { return (1.0 / 6.0) * (a * (a * (-3.0 * a + 3.0) + 3.0) + 1.0); }
float w3(float a) { return (1.0 / 6.0) * (a * a * a); }
float g0(float a) { return w0(a) + w1(a); }
float g1(float a) { return w2(a) + w3(a); }
float h0(float a) { return -1.0 + w1(a) / (w0(a) + w1(a)); }
float h1(float a) { return 1.0 + w3(a) / (w2(a) + w3(a)); }

vec4 bicubic(sampler2D tex, vec2 uv, vec4 texelSize) {
	uv = uv * texelSize.zw + 0.5;
	vec2 iuv = floor(uv);
	vec2 fuv = fract(uv);
    float g0x = g0(fuv.x);
    float g1x = g1(fuv.x);
    float h0x = h0(fuv.x);
    float h1x = h1(fuv.x);
    float h0y = h0(fuv.y);
    float h1y = h1(fuv.y);
	vec2 p0 = (vec2(iuv.x + h0x, iuv.y + h0y) - 0.5) * texelSize.xy;
	vec2 p1 = (vec2(iuv.x + h1x, iuv.y + h0y) - 0.5) * texelSize.xy;
	vec2 p2 = (vec2(iuv.x + h0x, iuv.y + h1y) - 0.5) * texelSize.xy;
	vec2 p3 = (vec2(iuv.x + h1x, iuv.y + h1y) - 0.5) * texelSize.xy;

    return g0(fuv.y) * (g0x * texture(tex, p0) + g1x * texture(tex, p1)) +
           g1(fuv.y) * (g0x * texture(tex, p2) + g1x * texture(tex, p3));
}

vec4 bicubic(sampler2D tex, vec2 uv, vec4 texelSize, float lod) {
	uv = uv * texelSize.zw + 0.5;
	vec2 iuv = floor(uv);
    vec2 fuv = fract(uv);
    float g0x = g0(fuv.x);
    float g1x = g1(fuv.x);
    float h0x = h0(fuv.x);
    float h1x = h1(fuv.x);
    float h0y = h0(fuv.y);
    float h1y = h1(fuv.y);
    vec2 p0 = (vec2(iuv.x + h0x, iuv.y + h0y) - 0.5) * texelSize.xy;
    vec2 p1 = (vec2(iuv.x + h1x, iuv.y + h0y) - 0.5) * texelSize.xy;
    vec2 p2 = (vec2(iuv.x + h0x, iuv.y + h1y) - 0.5) * texelSize.xy;
    vec2 p3 = (vec2(iuv.x + h1x, iuv.y + h1y) - 0.5) * texelSize.xy;
	return g0(fuv.y) * (g0x * textureLod(tex, p0, lod) + g1x * textureLod(tex, p1, lod)) +
		   g1(fuv.y) * (g0x * textureLod(tex, p2, lod) + g1x * textureLod(tex, p3, lod));
}

vec4 textureBicubic(sampler2D map, vec2 uv) {
	vec2 fullSize = vec2(textureSize(map, 0));
    vec2 fullSizeInv = 1.0 / fullSize;
	return bicubic(map, uv, vec4(fullSizeInv, fullSize));
}

vec4 textureBicubic(sampler2D map, vec2 uv, float lod) {
	vec2 fLodSize = vec2(textureSize(map, int(lod)));
	vec2 cLodSize = vec2(textureSize(map, int(lod + 1.0)));
	vec2 fLodSizeInv = 1.0 / fLodSize;
	vec2 cLodSizeInv = 1.0 / cLodSize;
	vec4 fSample = bicubic(map, uv, vec4(fLodSizeInv, fLodSize), floor(lod));
	vec4 cSample = bicubic(map, uv, vec4(cLodSizeInv, cLodSize), ceil(lod));
	return mix(fSample, cSample, fract(lod));
}`;
const _v0$4 = new Vector3(),
  _v1$3 = new Vector3(),
  _s$3 = new Sphere(),
  DOT_THRESHOLD = 0.4;
class water {
  constructor(e, i = {}) {
    ((this.scene = e),
      (this.options = i),
      (this.ready = new Promise((s) => {
        this.isReady = s;
      })),
      this.init());
  }
  async init() {
    const e = await geometryLoader.batched("planets/present/water.drc"),
      i = e.length,
      s = e.reduce((o, l) => o + l.attributes.position.count, 0),
      a = e.reduce((o, l) => o + l.index.count, 0);
    ((this.mesh = new BatchedMesh(
      i,
      s,
      a,
      new ShaderMaterial({
        name: "water",
        userData: { hotReload: "water" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          uColor1: { value: new Color("#4c868c") },
          uColor2: { value: new Color("#437a7f") },
          uColorWaves1: { value: new Color("#366a6f") },
          uColorWaves2: { value: new Color("#6facb2") },
          uDepthRange: { value: new Vector2(0.001, 0.013) },
          tNoise: {
            value: textureLoader.load(
              "water-noises-highq.ktx2",
              "linearfilter-repeat",
            ),
          },
          uCameraNear: { value: this.scene.camera.near },
          uCameraFar: { value: this.scene.camera.far },
          uProjMat: { value: new Matrix4() },
          uWorldMat: { value: new Matrix4() },
          tScene: { value: null },
          tSceneInfo: { value: null },
          ...fogUniforms,
        },
        vertexShader: `
                varying vec4 vMvPos;
                varying vec2 vHighPrecisionZW;
                varying vec2 vUv;

                void main() {
                    vMvPos = modelViewMatrix * vec4(position, 1.0);
                    vUv = uv;

                    gl_Position = projectionMatrix * vMvPos;
                    vHighPrecisionZW = gl_Position.zw;
                }
            `,
        fragmentShader: `
                varying vec4 vMvPos;
                varying vec2 vHighPrecisionZW;
                varying vec2 vUv;

                uniform vec3 uColor1;
                uniform vec3 uColor2;
                uniform vec3 uColorWaves1;
                uniform vec3 uColorWaves2;
                uniform vec2 uDepthRange;

                uniform sampler2D tNoise;

                uniform mat4 uProjMat;
                uniform mat4 uWorldMat;

                uniform sampler2D tScene;
                uniform sampler2D tSceneInfo;

                uniform float uCameraNear;
                uniform float uCameraFar;

                ${globalUBO_default}
                ${fit_default}
                ${depth_default}
                ${bicubic_default}
                ${parabolas_default}
                ${sinenoise_default}
                ${eases_default}
                ${fog_default}

                void main() {
                    // calc positions in world space
                    vec2 uv = gl_FragCoord.xy / resolution.xy;

                    vec2 meshUV = vUv * 1.25;

                    // get depths. sample bicubic on scene info to get a more defined depth
                    float sceneDepth = 1.0 - textureBicubic(tSceneInfo, uv).r;
                    float waterSurfaceDepth = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;

                    // calculate height and depth differences
                    vec3 sceneViewPos = getViewPosition(sceneDepth, uv, uCameraNear, uCameraFar, uProjMat);
                    vec3 sceneWorldPos = (uWorldMat * vec4(sceneViewPos, 1.0)).xyz;
                    float sceneDist = length(sceneViewPos);
                    float sceneHeight = length(sceneWorldPos);
                    vec3 waterViewPos = getViewPosition(waterSurfaceDepth, uv, uCameraNear, uCameraFar, uProjMat);
                    vec3 waterWorldPos = (uWorldMat * vec4(waterViewPos, 1.0)).xyz;
                    float waterDist = length(waterViewPos);
                    float waterHeight = length(waterWorldPos);

                    float viewDistDiff = sceneDist - waterDist;
                    float worldHeightDiff = waterHeight - sceneHeight;

                    float depthGradient = fit(viewDistDiff, 0.0, 2.5, 0.0, 1.0);

                    float timeOffset = sinenoise1(vec3(meshUV * 50.0, 0.0)) * 0.5 + 0.5;

                    // calculate foam
                    float foam = 0.0;
                    float foamMargin = fit(worldHeightDiff, 0.0, 0.3, 1.0, 0.0);
                    if (foamMargin > 0.0) {

                        // bands
                        float foamBands = foamMargin * 4.0 - time * 0.35 + timeOffset * 2.0;
                        foam = parabola(fract(foamBands), 5.0);

                        // add shapes
                        float foamNoise = texture2D(tNoise, meshUV * 15.0 - (time + floor(foamBands) * 50.342) * 0.001).r;
                        foam *= foamMargin * foamNoise;

                        // set threshold
                        foam = step(0.42, foam);

                        // limit it to places where the depth is visible
                        float foamVisibility = fit(viewDistDiff, 0.0, 1.0, 0.0, 1.0);
                        foam *= 1.0 - step(0.99, pow(foamVisibility, 2.0));
                    }

                    float seaTime = time + timeOffset * 10.0;

                    // calculate water color
                    vec2 offsetSea1 = vec2(cos(seaTime * 1.0 + 3.432), sin(seaTime * 2.0 + 3.234)) * 0.01;
                    float noiseSea1 = texture2D(tNoise, meshUV * 8.0 - seaTime * 0.01 + offsetSea1).r;
                    vec2 offsetSea2 = vec2(sin(seaTime * 1.5 + 6.54353), cos(seaTime * 0.5 + 43.342)) * 0.0085;
                    float noiseSea2 = texture2D(tNoise, meshUV * 10.0 + 34.54 + seaTime * 0.015 + offsetSea2).r;
                    float noiseSea = noiseSea1 * noiseSea2;

                    float wavesN = step(0.1, pow(noiseSea, 2.0));
                    vec3 seaColor = mix(uColorWaves1, uColor2, wavesN);

                    vec2 offsetSea3 = vec2(sin(seaTime * 2.0 + 12.435), cos(seaTime * 2.75 + 34.3)) * 0.011;
                    float noiseSea3 = texture2D(tNoise, meshUV * 20.0 - seaTime * 0.01 + offsetSea3 - 3.525).r;
                    vec2 offsetSea4 = vec2(cos(seaTime * 1.25 + 3.345), sin(seaTime * 2.5 + 97.798)) * 0.0095;
                    float noiseSea4 = texture2D(tNoise, meshUV * 10.0 + 4.5434 + seaTime * 0.02 + offsetSea4 + 2.34).r;
                    float additionaNoiseSea = noiseSea3 * noiseSea4;

                    float wavesN2 = step(0.45, additionaNoiseSea);
                    seaColor = mix(seaColor, uColorWaves2, wavesN2);

                    // shore water color
                    float colorShore = max(fit(worldHeightDiff, 0.0, 0.15, 0.0, 1.0), depthGradient);
                    vec3 colorWater = mix(uColor1, seaColor, colorShore);

                    // add scene color
                    float gradientScene = 1.0 - max(fit(worldHeightDiff, 0.0, 0.75, 0.0, 1.0), depthGradient);
                    colorWater = mix(colorWater, uColorWaves2, gradientScene * 0.1);

                    // add foam
                    colorWater = mix(colorWater, vec3(1.0), foam);

                    addFog(colorWater, vMvPos.z);

                    gl_FragColor = vec4(colorWater, 1.0 - waterSurfaceDepth);
                }
            `,
      }),
    )),
      (this.mesh.name = "water"),
      (this.mesh.sortObjects = !1),
      (this.mesh.receiveShadow = !1),
      (this.mesh.castShadow = !1),
      (this.mesh.frustumCulled = !0),
      (this.mesh.perObjectFrustumCulled = !0),
      e.forEach((o, l) => {
        this.mesh.addInstance(this.mesh.addGeometry(o));
      }),
      this.scene.beforeRenderCbs.push(this.update.bind(this)),
      this.isReady());
  }
  update() {
    var e;
    if (
      (this.mesh.material.uniforms.uProjMat.value.copy(
        this.scene.camera.projectionMatrix,
      ),
      this.mesh.material.uniforms.uWorldMat.value.copy(
        this.scene.camera.matrixWorld,
      ),
      !!((e = this.scene.characters) != null && e.mesh))
    ) {
      for (let i = 0; i < this.mesh._instanceInfo.length; i++) {
        this.mesh.getBoundingSphereAt(i, _s$3);
        const a = this.scene.characters.mesh._localObject.position;
        (_v0$4.copy(_s$3.center).normalize(), _v1$3.copy(a).normalize());
        const o = _v0$4.dot(_v1$3);
        this.mesh._instanceInfo[i].visible = o > DOT_THRESHOLD;
      }
      this.mesh._visibilityChanged = !0;
    }
  }
}
class waterfallvfx {
  constructor(e, i = {}) {
    ((this.scene = e),
      (this.options = i),
      (this.ready = new Promise((s) => {
        this.isReady = s;
      })),
      this.init());
  }
  async init() {
    const e = await geometryLoader.load("./planets/present/waterfall_vfx.drc"),
      i = await geometryLoader.load(
        "./planets/present/waterfallsplash_vfx.drc",
      ),
      s = await geometryLoader.load(
        "./planets/present/waterfall_inlet_vfx.drc",
      );
    ((this.mesh = new PlanetMesh(
      e,
      new ShaderMaterial({
        userData: { hotReload: "waterfallvfx" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          uColor1: { value: new Color("#66acb2") },
          uColor2: { value: new Color("#216c72") },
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
              "clouds_noise_512.ktx2",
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

                    uv.y += time * 0.06;

                    float n1 = texture2D(tNoise, vec2(uv.x * (0.5 - vScaleFactor * 0.3) + time * 0.01, uv.y + vScaleFactor * 0.25)).r; // foam
                    float n2 = texture2D(tNoise2, vUv * vec2(0.5, 0.1) + vec2(off.x, time * 0.07)).g;
                    n2 -= texture2D(tNoise2, vUv * vec2(2.0 - vScaleFactor * 2.0, 0.15) + vec2(off.z, time * 0.051)).g;
                    float n3 = texture2D(tNoise2, vUv * vec2(0.5, 0.5 + vUv.y * 0.25) + vec2(-off.x, time * 0.5)).r;

                    float n4 = 1.0 - texture2D(tNoise3, vUv * vec2(0.5, 0.5) - vec2(time * 0.02 - off.z, time * 0.125)).r;
                    n4 = 1.0 - pow(1.0 - n4, 2.0);

                    float edgegrad = 1.0 - abs(vUv.x - 0.5) * 2.0;
                    edgegrad -= n3 * 0.2;

                    float edgemask = 1.0 - aastep(0.125 + vScaleFactor * 0.25, edgegrad);

                    // streaks
                    float streaks = 1.0 - abs(n1 - 0.5) * 2.0;
                    streaks = streaks * streaks * streaks;
                    streaks = aastep(0.8, streaks);

                    // foam near ground
                    float foam = vUv.y - n4 * 0.04;
                    float foammask = 1.0 - step(0.002, foam);

                    if (edgegrad < 0.05) discard;

                    // stylized specular shine
                    float shine1 = 1.0 - clamp(abs(vUv.y - 0.6) * 4.0, 0.0, 1.0);
                    shine1 = 1.0 - pow(1.0 - shine1, 2.0);
                    shine1 -= n2 * 0.06;
                    shine1 = aastep(0.99, shine1);

                    // another specular shine
                    float shine2 = 1.0 - clamp(abs(vUv.y - 0.3) * 4.0, 0.0, 1.0);
                    shine2 = 1.0 - pow(1.0 - shine2, 2.0);
                    shine2 -= n2 * 0.2;
                    shine2 = aastep(0.95, shine2 - 0.05);

                    // darker color near base of waterfall
                    float shadow = vUv.y - n2 * 0.25;
                    shadow = 1.0 - aastep(0.175, shadow);

                    // composite all effects together
                    vec3 color = uColor1;
                    color = mix(color, uColor3, max(shine1, shine2));
                    color = mix(color, uColor2, shadow);
                    color = mix(color, vec3(1.0), max(streaks, edgemask));
                    color = mix(color, vec3(1.0), foammask);

                    addFog(color, vPos.z);

                    gl_FragColor = vec4(color, 1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5));
                }
            `,
        side: DoubleSide,
      }),
      this.scene,
      25,
    )),
      (this.mesh.name = "waterfallvfx"),
      this.mesh.updateMatrixWorld(),
      (this.mesh.matrixAutoUpdate = !1),
      (this.mesh.matrixWorldAutoUpdate = !1),
      this.scene.add(this.mesh),
      (this.mesh2 = new PlanetMesh(
        i,
        new ShaderMaterial({
          userData: { hotReload: "waterfallsplashvfx" },
          uniformsGroups: [global$1.UBO],
          uniforms: {
            uColor1: { value: new Color("#75bdc3") },
            uColor2: { value: new Color("#468c92") },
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
                "clouds_noise_512.ktx2",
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
                    addFog(color, vPos.z);

                    gl_FragColor = vec4(color, 1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5));
                }
            `,
        }),
        this.scene,
        25,
      )),
      (this.mesh2.name = "waterfallsplashvfx"),
      this.mesh2.updateMatrixWorld(),
      (this.mesh2.matrixAutoUpdate = !1),
      (this.mesh2.matrixWorldAutoUpdate = !1),
      this.scene.add(this.mesh2),
      (this.mesh3 = new PlanetMesh(
        s,
        new ShaderMaterial({
          userData: { hotReload: "waterfallinletvfx" },
          uniformsGroups: [global$1.UBO],
          uniforms: {
            uColor1: { value: new Color("#62acb2") },
            uColor2: { value: new Color("#468c92") },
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
                "clouds_noise_512.ktx2",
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

                    float foam = texture2D(tNoise, vUv * vec2(0.5, 2.0) + vec2(0.5, time * 0.15)).r;
                    float foam2 = texture2D(tNoise, vUv * vec2(0.5, 2.0) * 2.0 + vec2(0.0, time * 0.13)).r;
                    float edges = smoothstep(0.3, 0.0, vUv.x) + smoothstep(0.8, 1.0, vUv.x);

                    // // concentric rings that animate outwards
                    // float concentric = sin(uv.x * 25.0 - time * 5.0) * 0.5 + 0.5;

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

                    float n2 = texture2D(tNoise2, vUv * vec2(0.55, 1.0) + vec2(0.0, time * 0.07)).g;
                    float alpha = smoothstep(0.0, 0.05, vUv.y) - foam2 * 0.4;
                    if (alpha < 0.05) discard;

                    addFog(color, vPos.z);

                    gl_FragColor = vec4(color, 1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5));
                }
            `,
        }),
        this.scene,
        25,
      )),
      (this.mesh3.name = "waterfallinletvfx"),
      this.mesh3.updateMatrixWorld(),
      (this.mesh3.matrixAutoUpdate = !1),
      (this.mesh3.matrixWorldAutoUpdate = !1),
      this.scene.add(this.mesh3),
      this.isReady());
  }
}
class beachwavevfx {
  constructor(e, i = {}) {
    ((this.scene = e),
      (this.options = i),
      (this.ready = miscutils.deferred()),
      this.init());
  }
  async init() {
    const e = await geometryLoader.load("./planets/present/beachfoam_vfx.drc");
    ((this.mesh = new PlanetMesh(
      e,
      new ShaderMaterial({
        userData: { hotReload: "beachfoamvfx" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          uColor1: { value: new Color("#376b6f") },
          uColor2: { value: new Color("#467d7f") },
          uColor3: { value: new Color("#bcb1a4") },
          uColorWaves2: { value: new Color("#6facb2") },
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
              "clouds_noise_512.ktx2",
              "linearfilter-repeat",
            ),
          },
          tScene: { value: null },
          tSceneInfo: { value: null },
          uDepthRange: { value: new Vector2(0.001, 0.013) },
          uCameraNear: { value: this.scene.camera.near },
          uCameraFar: { value: this.scene.camera.far },
          uProjMat: { value: new Matrix4() },
          uWorldMat: { value: new Matrix4() },
          ...fogUniforms,
        },
        vertexShader: `
                ${globalUBO_default}

                varying vec2 vHighPrecisionZW;
                varying vec2 vUv;
                varying vec4 vPos;

                void main() {
                    vec3 pos = position;

                    // push closer to ground so you can't see under it
                    pos -= normal * 0.0175;

                    vPos =  modelViewMatrix * vec4(pos, 1.0);

                    gl_Position = projectionMatrix * vPos;
                    vHighPrecisionZW = gl_Position.zw;
                    vUv = uv;
                }
            `,
        fragmentShader: `
                ${globalUBO_default}
                ${fit_default}
                ${depth_default}
                ${bicubic_default}
                ${parabolas_default}
                ${sinenoise_default}
                ${eases_default}
                ${fog_default}

                varying vec2 vHighPrecisionZW;
                varying vec2 vUv;
                varying vec3 vLPos;
                varying vec4 vPos;

                uniform sampler2D tNoise;
                uniform sampler2D tNoise2;
                uniform sampler2D tNoise3;
                uniform vec3 uColor1;
                uniform vec3 uColor2;
                uniform vec3 uColor3;
                uniform vec3 uColorWaves2;

                uniform vec2 uDepthRange;

                uniform mat4 uProjMat;
                uniform mat4 uWorldMat;

                uniform sampler2D tScene;
                uniform sampler2D tSceneInfo;

                uniform float uCameraNear;
                uniform float uCameraFar;

                vec4 getWave(float t) {

                    float w1 = sin(t) * 0.5 + 0.5;
                    float w2 = sin(t + 3.14159) * 0.5 + 0.5;
                    float looptime = fract(t / 6.283 + 3.14159 * 5.0);

                    float n1 = 1.0 - texture2D(tNoise2, vUv * vec2(1.5, 2.5) + vec2(w1 * 1.0, - w1 * 0.1)).r;
                    float n2 = texture2D(tNoise, vUv * vec2(2.0, 4.0) + vec2(w1 * 1.0, -t * 0.24)).r;
                    float n3 = texture2D(tNoise, vUv * vec2(2.0, 2.0) + vec2(w1 * 0.1, -t * 0.065)).r;

                    float og1 = vUv.x + w1;
                    og1 += n1 * 0.2 - 0.1;
                    float base1 = fract(og1);
                    base1 *= 1.0 - step(1.0, og1);

                    float foamfront1 = smoothstep(0.9, 1.0, base1);
                    float foamwide1 = base1 * n2 * smoothstep(0.0, 0.5, base1);
                    float rearfade = smoothstep(0.0, 0.3, vUv.x);
                    foamwide1 *= rearfade;
                    foamfront1 *= rearfade;

                    float value = foamfront1 + foamwide1;
                    value *= smoothstep(1.0, 0.3, looptime);

                    float alpha = base1;

                    value = step(0.45, value);

                    vec4 color = vec4(mix(mix(uColor1, uColor2, step(0.7, n3)), vec3(1.0), value), alpha);

                    return color;
                }

                float getWetSand(float t) {

                    float wetsand_w1 = sin(t) * 0.5 + 0.5;
                    float wetsand_looptime = fract(t / 6.283 + 3.14159 * 5.0 + 0.018);

                    float wetsand_og1 = vUv.x + wetsand_w1;
                    float wetsand_n1 = 1.0 - texture2D(tNoise2, vUv * vec2(1.5, 2.5) + vec2(wetsand_w1 * 1.0, -wetsand_w1 * 0.1)).r;
                    wetsand_og1 += wetsand_n1 * 0.2 - 0.1;
                    float wetsand_base1 = fract(wetsand_og1);
                    wetsand_base1 *= 1.0 - step(0.99, wetsand_og1);
                    wetsand_base1 *= 1.0 - wetsand_looptime;

                    return wetsand_base1;
                }

                void main() {
                    float t = time * 0.66;

                    vec4 wave = getWave(t);
                    float wetsand = getWetSand(t - 0.3);

                    vec4 wave2 = getWave(t + 3.14159);
                    float wetsand2 = getWetSand(t + 3.14159 - 0.3);

                    wave = max(wave, wave2);
                    wetsand = max(wetsand, wetsand2);

                    float wetsandmask = step(0.01, wetsand) - step(0.01, wave.a);
                    wetsandmask = max(0.0, wetsandmask);

                    vec3 color = mix(wave.rgb, uColor3, wetsandmask);

                    if (wave.a + wetsandmask < 0.01) discard;

                    // calc positions in world space
                    vec2 screenUv = gl_FragCoord.xy / resolution.xy;

                    float sceneDepth = 1.0 - texture2D(tSceneInfo, screenUv).r;
                    float waterSurfaceDepth = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;

                    // calculate height and depth differences
                    vec3 sceneViewPos = getViewPosition(sceneDepth, screenUv, uCameraNear, uCameraFar, uProjMat);
                    vec3 sceneWorldPos = (uWorldMat * vec4(sceneViewPos, 1.0)).xyz;
                    float sceneDist = length(sceneViewPos);
                    float sceneHeight = length(sceneWorldPos);
                    vec3 waterViewPos = getViewPosition(waterSurfaceDepth, screenUv, uCameraNear, uCameraFar, uProjMat);
                    vec3 waterWorldPos = (uWorldMat * vec4(waterViewPos, 1.0)).xyz;
                    float waterDist = length(waterViewPos);
                    float waterHeight = length(waterWorldPos);

                    float viewDistDiff = sceneDist - waterDist;
                    float worldHeightDiff = waterHeight - sceneHeight;

                    float depthGradient = fit(viewDistDiff, 0.0, 2.5, 0.0, 1.0);

                    float outlinecontribution = 0.0;

                    // add scene color
                    float gradientScene = 1.0 - max(fit(worldHeightDiff, 0.0, 0.2, 0.0, 1.0), depthGradient);
                    float gradientSceneSmall = 1.0 - max(fit(worldHeightDiff, 0.0, 0.06, 0.0, 1.0), depthGradient);
                    color = mix(color, mix(color + color, color * color, wetsandmask), gradientScene * 0.5);
                    color = mix(color, mix(color + color, color * color, wetsandmask), pow(gradientSceneSmall, 5.0));
                    color = clamp(color, vec3(0.0), vec3(1.0));

                    // add character shadow
                    color = mix(color, color * (step(0.5, texture2D(tScene, screenUv).r) * 0.3 + 0.7), smoothstep(0.3, 0.65, vUv.x));

                    // float timeOffset = sinenoise1(vec3(vUv * 50.0, 0.0)) * 0.5 + 0.5;

                    // // calculate foam
                    // float foam = 0.0;
                    // float foamMargin = fit(worldHeightDiff, 0.0, 0.3, 1.0, 0.0);
                    // if (foamMargin > 0.0) {

                    //     // bands
                    //     float foamBands = foamMargin * 4.0 - time * 0.35 + timeOffset * 2.0;
                    //     foam = parabola(fract(foamBands), 5.0);

                    //     // add shapes
                    //     // float foamNoise = texture2D(tNoise, vUv * 15.0 - (time + floor(foamBands) * 50.342) * 0.001).r;
                    //     // foam *= foamMargin * foamNoise;
                    //     foam *= foamMargin;

                    //     // set threshold
                    //     foam = step(0.42, foam);

                    //     // limit it to places where the depth is visible
                    //     float foamVisibility = fit(viewDistDiff, 0.0, 1.0, 0.0, 1.0);
                    //     foam *= 1.0 - step(0.99, pow(foamVisibility, 2.0));
                    // }
                    // color = max(color, vec3(foam));

                    // add fog
                    addFog(color, vPos.z);


                    gl_FragColor = vec4(color, 1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5));
                }
            `,
      }),
      this.scene,
    )),
      this.scene.beforeRenderCbs.push(() => {
        (this.mesh.material.uniforms.uProjMat.value.copy(
          this.scene.camera.projectionMatrix,
        ),
          this.mesh.material.uniforms.uWorldMat.value.copy(
            this.scene.camera.matrixWorld,
          ));
      }),
      (this.mesh.name = "beachwavevfx"),
      this.scene.add(this.mesh),
      this.ready.resolve());
  }
}
class smokevfx {
  constructor(e, i = {}) {
    ((this.scene = e),
      (this.options = i),
      (this.ready = miscutils.deferred()),
      this.init());
  }
  async init() {
    const e = await geometryLoader.load("planets/present/smoke-1.drc"),
      i = new ShaderMaterial({
        userData: { hotReload: "smoke" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          tNoise: {
            value: textureLoader.load("clouds_noise_512.ktx2", "srgb-repeat"),
          },
          tNoise2: {
            value: textureLoader.load("water-noises-highq.ktx2", "srgb-repeat"),
          },
          uColor: { value: new Color("#565c5f") },
          uWidth: { value: 1 },
          ...fogUniforms,
        },
        vertexShader: `
                attribute float randomm;
                attribute float thickness;
                attribute vec3 nextpos;
                attribute vec3 prevpos;
                attribute vec3 curvepos;
                attribute vec2 uv2;

                ${globalUBO_default}
                ${fit_default}

                uniform float uWidth;
                uniform sampler2D tNoise;

                varying vec2 vHighPrecisionZW;
                varying vec2 vUv;
                varying vec2 vUv2;
                varying vec3 vWorldPos;
                varying vec4 vPos;
                varying float vRandom;
                varying float vFresnel;
                varying float vThickness;

                void main() {
                    vUv = uv;
                    vUv2 = uv2;
                    vRandom = randomm;
                    vThickness = thickness;

                    vec4 worldPos = modelMatrix * vec4(curvepos, 1.0);
                    vec4 worldPrevPos = modelMatrix * vec4(prevpos, 1.0);
                    vec4 worldNextPos = modelMatrix * vec4(nextpos, 1.0);

                    // for animation offset in fragment shader
                    vWorldPos = curvepos.xyz;

                    vPos = viewMatrix * worldPos;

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

                    // calculate fresnel so we can fade the smoke at harsh corners
                    // bias it to one side, as broken geometry only appears when
                    // lines are moving away from camera
                    // vFresnel = 1.0 - dot(normalize(finalPrevPos.xyz - finalPos.xyz), vec3(0.0, 0.0, -1.0));
                    // vFresnel = smoothstep(0.15, 1.0, vFresnel);

                    // extrude line in screen space
                    float width = 0.35;
                    width = width * thickness * mix(0.25, 3.0, vUv2.y);
                    // width = width * mix(0.1, 1.0, smoothstep(1.0, 0.2, vUv2.y));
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
                uniform sampler2D tNoise2;

                varying float vRandom;
                varying vec2 vUv;
                varying vec2 vUv2;
                varying vec2 vHighPrecisionZW;
                varying vec3 vWorldPos;
                varying vec4 vPos;
                varying float vFresnel;
                varying float vThickness;

                void main() {
                    float n1 = texture2D(tNoise, vUv2 * vec2(0.25, 1.0) - vec2(vRandom, time * 0.05)).r;
                    float n2 = 1.0 - texture2D(tNoise2, vec2(vUv2 * vec2(0.7, 1.5) - vec2(vRandom, time * 0.15))).r;
                    n2 -= n1 * 0.4;
                    n2 = pow(n2, 2.0);
                    // n += (1.0 - abs(vUv.x - 0.5) * 2.0) * 0.25;
                    // if (n < 0.5) discard;

                    float grad = 1.0 - abs(vUv.x - 0.5) * 2.0;
                    float mask = grad * n2;
                    // mask -= vUv.y * 0.15;
                    mask -= (sin(vUv.y * 2.0 - time + vRandom * 10.0) * 0.5 + 0.5) * 0.15;
                    mask *= smoothstep(0.0, 0.15, vUv2.y);
                    mask *= smoothstep(1.0, 0.5, vUv2.y);
                    if (mask < 0.05) discard;
                    vec3 color = vec3(1.0);

                    addFog(color, vPos.z);

                    gl_FragColor.rgb = color;
                    gl_FragColor.a = 0.35;

                    gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec2(0.0), 0.0);
                }
            `,
        transparent: !0,
        blending: CustomBlending,
        blendSrcAlpha: ZeroFactor,
        blendDstAlpha: OneFactor,
      });
    ((this.mesh = new PlanetMesh(e, i, this.scene, 25)),
      (this.mesh.name = "smoke"),
      this.mesh.updateMatrixWorld(),
      (this.mesh.matrixAutoUpdate = !1),
      (this.mesh.matrixWorldAutoUpdate = !1),
      this.scene.add(this.mesh),
      this.ready.resolve());
  }
}
class cables {
  constructor(e, i = {}) {
    ((this.scene = e),
      (this.options = i),
      (this.ready = miscutils.deferred()),
      (this.mesh = new Group()),
      this.scene.add(this.mesh),
      (this.mesh.name = "cables"),
      this.mesh.updateMatrixWorld(),
      (this.mesh.matrixAutoUpdate = !1),
      (this.mesh.matrixWorldAutoUpdate = !1),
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
          uColor: { value: new Color("#565c5f") },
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

                    float n = texture2D(tNoise, vec2(0.5 + vRandom, vUv.y * 0.2)).r;
                    if (n < 0.25) discard;

                    vec3 color = uColor;
                    addFog(color, vPos.z);

                    gl_FragColor = vec4(color, 1.0);
                    gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec2(0.0), 0.0);
                }
            `,
        side: DoubleSide,
      });
    (i.forEach((a, o) => {
      const l = new PlanetMesh(a, s, this.scene, 25);
      (this.mesh.add(l),
        l.updateMatrixWorld(),
        (l.matrixAutoUpdate = !1),
        (l.matrixWorldAutoUpdate = !1));
    }),
      this.ready.resolve());
  }
}
const _v0$3 = new Vector3(),
  _v1$2 = new Vector3(),
  _s$2 = new Sphere(),
  VISIBILITY_THRESHOLD$2 = 25;
function createGrassMaterial() {
  const r = {
    ...UniformsUtils.clone(uniforms),
    charPos: { value: new Vector3() },
    charSpeed: { value: 0 },
    tGrass: {
      value: textureLoader.load("grass-blades-highq.ktx2", "linearfilter"),
    },
    tColors: { value: textureLoader.load("atlas.png", "srgb-nearest") },
    tNoiseTerrain: {
      value: textureLoader.load("noises-terrain.ktx2", "linearfilter-repeat"),
    },
    ...fogUniforms,
  };
  return new ShaderMaterial({
    name: "grass",
    lights: !0,
    uniformsGroups: [global$1.UBO],
    uniforms: r,
    vertexShader: `
            ${globalUBO_default}
            ${fit_default}
            ${sinenoise_default}

            attribute vec3 up;
            attribute vec4 randomm;
            uniform vec3 charPos;
            uniform float charSpeed;

            varying vec2 vUv;
            varying vec4 vRand;
            varying vec2 vHighPrecisionZW;

            varying vec3 wNormal;
            varying vec3 wPos;
            varying vec4 vPos;
            varying vec3 vNormal;

            // for shadows
            #include <shadowmap_pars_vertex>
            vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
                return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
            }

            void main() {
                vRand = randomm;
                vUv = uv;

                // get world position
                vec4 instancePos = instanceMatrix * vec4(position, 1.0);
                vec4 worldPosition = modelMatrix * instancePos;

                vec3 grassBottomPos = vec3(instanceMatrix[3]);
                vec3 grassDir = grassBottomPos - charPos;
                float grassDist = length(grassDir);

                // move up when looking in the up direction to prevent bottom outlines
                vec3 grassUp = normalize(up);
                vec3 grassCamDir = normalize(cameraPosition - grassBottomPos);
                float grassUpDisplacement = fit(max(0.0, dot(grassUp, grassCamDir)), 0.05, 0.3, 0.0, 1.0);

                vec3 grassOffset = grassBottomPos + grassUp * grassUpDisplacement * 0.02;
                vec3 camToGrass = normalize(grassOffset - cameraPosition);
                vec3 grassRight = cross(grassUp, camToGrass);
                vec3 grassForward = cross(grassRight, grassUp);
                mat3 grassTBN = mat3(grassRight, grassForward, grassUp);
                float grassScale = fit(fract(randomm.x + randomm.w * 2.0), 0.0, 1.0, 0.8, 1.3);

                vec3 grassPosition = position.xyz * grassScale;
                worldPosition = vec4(grassTBN * grassPosition + grassOffset, 1.0);

                // add noise
                float upMult = step(0.5, uv.y);
                float grassdisp = 0.1 + 0.2 * randomm.x;
                float grassspeed = 0.25 + 0.3 * randomm.y;
                worldPosition.xyz += grassRight * sinenoise1(vec3(grassBottomPos.x, 0.0, grassBottomPos.z) * vec3(0.05) + time * grassspeed) * grassdisp * upMult;
                worldPosition.xyz += grassRight * sinenoise1(vec3(grassBottomPos.x, 0.0, grassBottomPos.z) * vec3(0.1) + vec3(313.123) + time * grassspeed) * grassdisp * upMult;

                // repel by player movement
                vec3 grassDisp = normalize(grassDir) * fit(grassDist, 0.0, fit(charSpeed, 0.0, 0.01, 0.0, 1.25), 1.0, 0.0) * upMult * fit(charSpeed, 0.0, 0.15, 0.0, 0.3);
                if (length(grassDisp) > 0.001) {
                    grassDisp *= 1.0 - abs(dot(normalize(grassDisp), grassUp)); // displace mostly horizontally
                    worldPosition.xyz += grassDisp;
                }

                wNormal = grassUp;
                wPos = worldPosition.xyz;
                vNormal = normalize((viewMatrix * vec4(grassUp, 0.0)).xyz);

                // this requires worldPosition and transformedNormal
                vec3 transformedNormal = normalize(normalMatrix * normal);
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
            ${sinenoise_default}
            ${fog_default}

            varying vec3 wPos;
            varying vec3 wNormal;
            varying vec3 vNormal;
            varying vec4 vPos;

            uniform sampler2D tColors;
            uniform sampler2D tNoiseTerrain;
            uniform sampler2D tGrass;

            ${getTerrainNoise()}

            varying vec2 vUv;
            varying vec4 vRand;
            varying vec2 vHighPrecisionZW;

            // for shadows
            #include <packing>
            #include <shadowmap_pars_fragment>

            void main() {
                float shadowContribution = 1.0;
                float outlineContribution = 1.0;

                vec3 color = vec3(0.0);

                #if NUM_DIR_LIGHTS > 0
                    float grassUVAmount = 10.0;
                    float grassUVX = mix(vUv.x, 1.0 - vUv.x, step(0.5, vRand.w));
                    vec2 grassUV = vec2(fract(grassUVX / grassUVAmount + 1.0 / grassUVAmount * floor(vRand.y * grassUVAmount)), vUv.y * 0.5 + 0.5 * floor(mod(vRand.z * 2.0 + vRand.x * 3.32, 2.0)));
                    float shape = texture2D(tGrass, grassUV).r;
                    if (shape > 0.1) discard;

                    // get color and add noise
                    vec3 wNorm = normalize(wNormal);
                    vec3 baseColor = applyTerrainColor(wNorm, wPos, texture2D(tColors, vec2(0.15, 0.95)).rgb);
                    vec3 colorhsv = rgb2hsv(baseColor);

                    vec3 baseColor2 = hsv2rgb(colorhsv - vec3(0.0, 0.0, 0.075));
                    vec3 baseColor3 = hsv2rgb(colorhsv + vec3(0.0, 0.0, 0.075));

                    // decide which color to use
                    vec3 grassColor = mix(baseColor, baseColor2, step(0.5, fract(vRand.x * 34.324 + vRand.y * 21.231)));
                    grassColor = mix(grassColor, baseColor3, step(0.5, fract(vRand.z * 5.53 + vRand.w * 4.423)));

                    // add noise to the outline, if the grass color is different than the baseColor, add a chance to remove the outline
                    outlineContribution *= step(0.4, sinenoise1(vec3((vUv + vec2(vRand.x * 3.34, vRand.y * 3.1)) * 7.0, vRand.z * 12.312312)) * 0.5 + 0.5);

                    // color shadow
                    vec3 colorShadow = rgb2hsv(grassColor);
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
                    color = mix(colorShadow, grassColor, shadowCut);
                #endif

                // remove outline from the bottom
                outlineContribution *= step(0.015, vUv.y) /* step(0.5, vRand.y)*/;

                float surfaceId = vRand.x;

                // fog
                // addFog(color, vPos.z);

                gl_FragColor = vec4(color, surfaceId);
                gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), encodeNormalSpheremap(normalize(vNormal)), outlineContribution);
            }
        `,
  });
}
let grass$1 = class {
  constructor(e, i) {
    ((this.scene = e),
      (this.options = i),
      (this.meshes = []),
      (this.ready = miscutils.deferred()),
      this.init());
  }
  async init() {
    const e = new PlaneGeometry();
    (e.rotateZ(Math.PI),
      e.translate(0, -0.5, 0),
      e.rotateX(Math.PI * -0.5),
      e.scale(0.7, 0.7, 0.7));
    const i = await geometryLoader.load(
      `planets/${this.scene.terrainOptions.terrain}/grass.drc`,
    );
    ((await createInstancedGeometryPatches(e, i)).forEach((a, o) => {
      const l = new InstancedMesh(a, createGrassMaterial(), a.instanceCount);
      ((l.instanceMatrix.array = a._matrixArray),
        a._colors && (l.instanceColor = a._colors),
        (l.name = "grass"),
        (l.frustumCulled = !0),
        l.computeBoundingSphere(),
        (l.boundingSphere.radius += 1),
        l.updateMatrixWorld(!0),
        (l.matrixAutoUpdate = !1),
        (l.matrixWorldAutoUpdate = !1),
        (l.receiveShadow = !0),
        (l.castShadow = !1),
        (l.ignore = o !== 0),
        this.meshes.push(l),
        this.scene.add(l));
    }),
      this.scene.beforeRenderCbs.push(this.update.bind(this)),
      this.ready.resolve());
  }
  update() {
    var i;
    if (!((i = this.scene.characters) != null && i.mesh)) return;
    const e = this.scene.characters.mesh._localObject;
    this.meshes.forEach((s) => {
      (s.material.uniforms.charPos.value.copy(e.position),
        (s.material.uniforms.charSpeed.value = e.velocityHorizontal),
        _s$2.copy(s.boundingSphere),
        _v0$3.copy(e.position).sub(_s$2.center).normalize());
      const a = _s$2.center.distanceTo(e.position),
        o = Math.min(a, _s$2.radius);
      (_v1$2.copy(_s$2.center).addScaledVector(_v0$3, o),
        (s.visible = e.position.distanceTo(_v1$2) < VISIBILITY_THRESHOLD$2));
    });
  }
};
const _v0$2 = new Vector3(),
  _v1$1 = new Vector3(),
  _s$1 = new Sphere(),
  VISIBILITY_THRESHOLD$1 = 25;
function createButterflyMaterial() {
  const r = {
    ...UniformsUtils.clone(uniforms),
    charPos: { value: new Vector3() },
    charSpeed: { value: 0 },
    tButterfly: {
      value: textureLoader.load("butterfly-highq.ktx2", "linearfilter"),
    },
    tButterflyFront: {
      value: textureLoader.load("butterfly-front-highq.ktx2", "linearfilter"),
    },
    uColor1: { value: new Color("#ffffff") },
    uColor2: { value: new Color("#f5ba53") },
    uColor3: { value: new Color("#ffd998") },
    uColor4: { value: new Color("#9dbfe6") },
    uColor5: { value: new Color("#ade3d0") },
    ...fogUniforms,
  };
  return new ShaderMaterial({
    name: "butterflies",
    lights: !0,
    uniformsGroups: [global$1.UBO],
    uniforms: r,
    vertexShader: `
            ${globalUBO_default}
            ${fit_default}
            ${sinenoise_default}

            attribute vec3 up;
            attribute vec4 randomm;
            uniform vec3 charPos;
            uniform float charSpeed;

            varying vec2 vUv;
            varying vec4 vRand;
            varying vec2 vHighPrecisionZW;

            varying vec3 wNormal;
            varying vec3 wPos;
            varying vec4 vPos;
            varying vec3 vNormal;
            varying vec3 vAnimationOffset;

            // for shadows
            #include <shadowmap_pars_vertex>
            vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
                return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
            }

            mat2 rotate2d(float a) {
                float s = sin(a);
                float c = cos(a);
                return mat2(c, s, -s, c);
            }

            void main() {
                vRand = randomm;
                vUv = uv;

                // get world position
                vec4 instancePos = instanceMatrix * vec4(position, 1.0);
                vec4 worldPosition = modelMatrix * instancePos;

                vec3 butterflyBottomPos = vec3(instanceMatrix[3]);

                // flap animation
                float flapTimeline = fract(time * mix(1.0, 1.5, randomm.w) + randomm.x);
                float flapDisplacement = smoothstep(0.0, 0.4, flapTimeline) * 0.15;
                flapDisplacement *= smoothstep(1.0, 0.4, flapTimeline);
                flapDisplacement *= sin(time * mix(1.0, 4.0, randomm.x)) * 0.5 + 0.5;
                vAnimationOffset = vec3(sin(time * 2.21312 + randomm.y * 5.0 + randomm.z * 6.0) , sin(time * 1.421 + 0.314159 + randomm.y * 10.0), sin(time * 1.79 + 0.27143 + randomm.z * 10.0));
                vAnimationOffset += vec3(sin(time * 1.31412 + randomm.x * 5.0 + randomm.w * 4.0) , sin(time * 2.421 + 0.314159 + randomm.w * 10.0), sin(time *2.69 + 1.32143 + randomm.y * 10.0));
                vAnimationOffset *= 0.5;
                vec3 posAnimation = vec3(0.0);
                posAnimation += normalize(instancePos.xyz) * flapDisplacement;
                posAnimation += 0.5 * vAnimationOffset;

                // billboard
                vec3 butterflyUp = normalize(up);
                vec3 butterflyOffset = butterflyBottomPos + posAnimation;
                vec3 camToButterfly = normalize(butterflyOffset - cameraPosition);
                vec3 butterflyRight = cross(butterflyUp, camToButterfly);
                vec3 butterflyForward = cross(butterflyRight, butterflyUp);
                mat3 butterflyTBN = mat3(butterflyRight, butterflyForward, butterflyUp);
                float butterflyScale = fit(fract(randomm.x + randomm.w * 2.0), 0.0, 1.0, 0.8, 1.3);

                vec3 butterflyPosition = position.xyz * butterflyScale;
                worldPosition = vec4(butterflyTBN * butterflyPosition + butterflyOffset, 1.0);

                wNormal = butterflyUp;
                wPos = worldPosition.xyz;
                vNormal = normalize((viewMatrix * vec4(butterflyUp, 0.0)).xyz);

                // this requires worldPosition and transformedNormal
                vec3 transformedNormal = normalize(normalMatrix * normal);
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
            ${sinenoise_default}
            ${fog_default}

            varying vec3 wPos;
            varying vec4 vPos;
            varying vec3 wNormal;
            varying vec3 vNormal;
            varying vec3 vAnimationOffset;

            varying vec2 vUv;
            varying vec4 vRand;
            varying vec2 vHighPrecisionZW;

            uniform sampler2D tButterfly;
            uniform sampler2D tButterflyFront;
            uniform vec3 uColor1;
            uniform vec3 uColor2;
            uniform vec3 uColor3;
            uniform vec3 uColor4;
            uniform vec3 uColor5;

            // for shadows
            #include <packing>
            #include <shadowmap_pars_fragment>

            mat2 rotate2d(float a) {
                float s = sin(a);
                float c = cos(a);
                return mat2(c, s, -s, c);
            }

            void main() {
                float shadowContribution = 1.0;
                float outlineContribution = 1.0;

                // butterfly 'front' view
                vec2 flapUvFront = vUv;
                flapUvFront -= 0.5;

                // butterfly 'top' view
                vec2 flapUvTop = flapUvFront;

                // flap value to drive animation
                float flapTimeline = fract(time * mix(4.0, 5.5, vRand.w) + vRand.x - 0.4 - abs(flapUvFront.x) * 0.25 + vUv.y * 0.5);
                float flapDisplacement = smoothstep(0.0, 0.4, flapTimeline);
                flapDisplacement *= smoothstep(1.0, 0.4, flapTimeline);

                // front animation
                flapUvFront.y += flapDisplacement * abs(flapUvFront.x) * 1.4;
                flapUvFront = rotate2d((vAnimationOffset.x + vAnimationOffset.y + vAnimationOffset.z) * 0.4) * flapUvFront;
                flapUvFront += 0.5;
                float front = texture2D(tButterflyFront, flapUvFront).r;

                // top animation
                flapUvTop.x *= mix(0.5, 2.0, flapDisplacement);
                flapUvTop = rotate2d((vAnimationOffset.x + vAnimationOffset.y + vAnimationOffset.z) * 0.4) * flapUvTop;
                flapUvTop.y *= 1.25;
                flapUvTop += 0.5;
                float top = texture2D(tButterfly, flapUvTop).r;

                // blend between front texture and top texture for different shapes
                float mask = mix(front * 2.0, top * 2.0, sin(time * mix(0.5, 2.0, vRand.z) + vRand.x * 10.0) * 0.5 + 0.5);
                if (mask < 0.5) discard;

                // decide which color to use
                vec3 baseColor = uColor1;
                vec3 baseColor2 = uColor2;
                vec3 baseColor3 = uColor3;
                vec3 baseColor4 = uColor4;
                vec3 baseColor5 = uColor5;

                // vec3 color = mix(baseColor, baseColor2, step(0.5, fract(vRand.x * 34.324 + vRand.y * 21.231)));
                // color = mix(color, baseColor3, step(0.5, fract(vRand.z * 5.53 + vRand.w * 4.423)));
                // color = mix(color, baseColor4, step(0.5, fract(vRand.y * 3.14 + vRand.z * 14.117)));
                // color = mix(color, baseColor5, step(0.5, fract(vRand.x * 22.14 + vRand.z * 107.98)));
                float seed = fract(vRand.x * 34.327 + vRand.y * 21.231);
                vec3 color = mix(baseColor, baseColor2, step(0.2, seed));
                color = mix(color, baseColor3, step(0.4, seed));
                color = mix(color, baseColor4, step(0.6, seed));
                color = mix(color, baseColor5, step(0.8, seed));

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
                color = mix(color * 0.5, color, shadowCut);

                addFog(color, vPos.z);

                float surfaceId = vRand.x;

                gl_FragColor = vec4(color, surfaceId);
                gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), encodeNormalSpheremap(normalize(vNormal)), outlineContribution);
            }
        `,
  });
}
class butterflies {
  constructor(e, i) {
    ((this.scene = e),
      (this.options = i),
      (this.meshes = []),
      (this.ready = miscutils.deferred()),
      this.init());
  }
  async init() {
    const e = new PlaneGeometry();
    (e.rotateZ(Math.PI),
      e.translate(0, -0.5, 0),
      e.rotateX(Math.PI * -0.5),
      e.scale(0.1, 0.125, 0.125),
      e.scale(0.8, 0.8, 0.8));
    const i = await geometryLoader.load(
      `planets/${this.scene.terrainOptions.terrain}/butterflies.drc`,
    );
    ((await createInstancedGeometryPatches(e, i)).forEach((a, o) => {
      const l = new InstancedMesh(
        a,
        createButterflyMaterial(),
        a.instanceCount,
      );
      ((l.instanceMatrix.array = a._matrixArray),
        a._colors && (l.instanceColor = a._colors),
        (l.name = "butterflies"),
        l.updateMatrixWorld(),
        (l.matrixAutoUpdate = !1),
        (l.matrixWorldAutoUpdate = !1),
        (l.frustumCulled = !0),
        l.computeBoundingSphere(),
        (l.boundingSphere.radius += 1),
        l.updateMatrixWorld(!0),
        (l.matrixAutoUpdate = !1),
        (l.matrixWorldAutoUpdate = !1),
        (l.receiveShadow = !0),
        (l.castShadow = !1),
        (l.ignore = o !== 0),
        this.meshes.push(l),
        this.scene.add(l));
    }),
      this.scene.beforeRenderCbs.push(this.update.bind(this)),
      this.ready.resolve());
  }
  update() {
    var i;
    if (!((i = this.scene.characters) != null && i.mesh)) return;
    const e = this.scene.characters.mesh._localObject;
    this.meshes.forEach((s) => {
      (s.material.uniforms.charPos.value.copy(e.position),
        (s.material.uniforms.charSpeed.value = e.velocityHorizontal),
        _s$1.copy(s.boundingSphere),
        _v0$2.copy(e.position).sub(_s$1.center).normalize());
      const a = _s$1.center.distanceTo(e.position),
        o = Math.min(a, _s$1.radius);
      (_v1$1.copy(_s$1.center).addScaledVector(_v0$2, o),
        (s.visible = e.position.distanceTo(_v1$1) < VISIBILITY_THRESHOLD$1));
    });
  }
}
const _v0$1 = new Vector3(),
  _v1 = new Vector3(),
  _s = new Sphere(),
  VISIBILITY_THRESHOLD = 35;
function createLeavesMaterial(r) {
  const e = {
    ...UniformsUtils.clone(uniforms),
    uScale: { value: 0.28 },
    uLeavesShake: { value: 0.25 },
    uShakeSpeed: { value: 0.75 },
    uNearFar: { value: new Vector2(r.near, r.far) },
    tTrees: { value: textureLoader.load("tree-leaves.ktx2") },
    tTreeDetail: { value: textureLoader.load("tree-leaves-detail.ktx2") },
    uColor1: { value: new Color("#5b9f7b") },
    uColor2: { value: new Color("#649c75") },
    uColor3: { value: new Color("#4e8c6d") },
    charPos: { value: new Vector3() },
    charSpeed: { value: 0 },
    ...fogUniforms,
  };
  return new ShaderMaterial({
    userData: { hotReload: "trees-leaves" },
    name: "trees-leaves",
    lights: !0,
    uniformsGroups: [global$1.UBO],
    uniforms: e,
    shadowSide: FrontSide,
    vertexShader: `
            #define PI2 6.283185307179586

            // for light direction
            struct DirectionalLight {
                vec3 direction;
                vec3 color;
            };
            uniform DirectionalLight directionalLights[ 1 ];

            // for shadows
            #include <shadowmap_pars_vertex>
            vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
                return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
            }

            ${globalUBO_default}
            ${matrixutils_default}
            ${fit_default}
            ${rotate_default}
            ${sinenoise_default}

            attribute vec3 centr;
            attribute vec3 centr_tree;
            attribute vec4 rand;
            attribute int detail;
            attribute int leavescolor;

            varying vec2 vUv;
            varying vec4 vRand;
            varying vec4 vPos;
            varying vec2 vHighPrecisionZW;
            flat varying vec3 vCentrTree;

            flat varying vec3 vNormal;
            flat varying vec3 vLightDir;
            flat varying int vDetail;
            flat varying float vColor;

            uniform float uLeavesShake;
            uniform float uShakeSpeed;
            uniform float uScale;

            uniform vec3 charPos;
            uniform float charSpeed;

            void main() {
                vUv = mix(uv, vec2(1.0 - uv.x, uv.y), step(0.5, rand.x));
                vRand = rand;
                vDetail = detail;
                vCentrTree = centr_tree;
                vLightDir = vec3(0.0);
                vColor = float(leavescolor);

                #if NUM_DIR_LIGHTS > 0
                    vLightDir = normalize(directionalLights[0].direction);
                #endif

                float scale = mix(0.5, 1.0, vRand.w) * uScale;
                float shake = sinenoise1(vec3(centr * 2.0) + vec3(-time * 0.1 * uShakeSpeed, 0.0, time * 0.15 * uShakeSpeed)) * PI2 * uLeavesShake * mix(0.25, 1.0, vRand.y);

                mat3 rot = mat3(1.0);

                if (detail == 1) {
                    vec2 aspectVec = vec2(resolution.x / resolution.y, 1.0);

                    // get screen position of the quad and the center of the bush
                    vec4 quadPos = projectionMatrix * modelViewMatrix * vec4(centr, 1.0);
                    vec4 bushPos = projectionMatrix * modelViewMatrix * vec4(centr_tree, 1.0);
                    vec2 quad2D = quadPos.xy / quadPos.w * aspectVec;
                    vec2 bush2D = bushPos.xy / bushPos.w * aspectVec;

                    // rotate towards the center of the bush
                    vec2 dir = normalize(quad2D - bush2D);
                    float angle = atan(dir.y, dir.x);
                    rot = rotateZ(angle - PI2 * 0.25);

                } else {
                    rot = rotateZ(fit(vRand.z, 0.0, 1.0, -PI2, PI2) + shake);
                }

                // shake with player movement
                float distToPlayer = length(charPos - centr);
                float disp = fit(distToPlayer, 0.0, fit(charSpeed, 0.0, 0.001, 0.0, 0.85), 1.0, 0.0) * fit(charSpeed, 0.0, 0.15, 0.0, 10.0);
                if (length(disp) > 0.001) rot = rotateZ(sin(disp) * 0.15 * sign(rand.w - 0.5)) * rot;

                vec3 posLeaf = rot * vec3(uv * 2.0 - 1.0, 0.0) * scale;

                vec3 pos = centr;
                vec3 right = getViewRight();
                vec3 up = getViewUp();
                vec3 back = getViewBack();
                pos += right * posLeaf.x;
                pos += up * posLeaf.y;
                pos += back * posLeaf.z;

                // shake a bit
                float shakePosMult = 2.0;
                float shakeDisp = 0.025;
                float shakeSpeed = 1.1;
                vec3 shakeX = right * sin((centr.x + centr.y) * shakePosMult + 534.35 + time * shakeSpeed) * shakeDisp;
                vec3 shakeZ = back * sin((centr.z + centr.y) * shakePosMult + 543.55 + time * shakeSpeed * 0.5) * shakeDisp;
                pos -= centr;
                pos += shakeX + shakeZ;
                pos += centr;

                vNormal = normalize(normalMatrix * normal);

                // for shadows
                vec3 transformedNormal = vNormal;
                vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
                #include <shadowmap_vertex>

                vPos = viewMatrix * worldPosition;

                gl_Position = projectionMatrix * vPos;

                // save same depth for all leaves
                vec4 centrPos = projectionMatrix * modelViewMatrix * vec4(centr_tree, 1.0);
                vHighPrecisionZW = centrPos.zw;
            }
        `,
    fragmentShader: `
            layout(location = 1) out highp vec4 gInfo;

            // for shadows
            #include <packing>
            #include <shadowmap_pars_fragment>

            ${globalUBO_default}
            ${encoding_default}
            ${sinenoise_default}
            ${colorutils_default}
            ${fog_default}

            varying vec2 vUv;
            varying vec4 vPos;
            varying vec4 vRand;
            varying vec2 vHighPrecisionZW;
            flat varying vec3 vCentrTree;
            flat varying int vDetail;
            flat varying vec3 vNormal;
            flat varying vec3 vLightDir;
            flat varying float vColor;

            uniform sampler2D tTrees;
            uniform sampler2D tTreeDetail;
            uniform vec3 uColor1;
            uniform vec3 uColor2;
            uniform vec3 uColor3;
            uniform vec2 uNearFar;

            void main() {
                float surfaceId = fract((vCentrTree.x + vCentrTree.y + vCentrTree.z) * 3.424);
                float negativeDistance = perspectiveDepthToViewZ(gl_FragCoord.z, uNearFar.x, uNearFar.y);

                if (vDetail == 1) {
                    float shapes = 5.0;
                    float shapesStep = 1.0 / shapes;
                    float offset = floor(mod((vRand.z * 4.35 + vRand.w * 43.5) * shapes, shapes));
                    vec2 uv = vec2(vUv.x * shapesStep + offset * shapesStep, vUv.y);
                    float shape = texture2D(tTreeDetail, uv).r;
                    if (shape > 0.9) discard;

                    surfaceId = fract(vRand.x * 32.234);

                    // move details nearest to the camera
                    gl_FragDepth = viewZToPerspectiveDepth(negativeDistance + 0.2, uNearFar.x, uNearFar.y);
                } else {
                    float shape = texture2D(tTrees, vUv).r;
                    if (shape > 0.9) discard;

                    float noise = sinenoise1(vec3(vUv * mix(0.8, 1.0, vRand.z) * 5.0, time * 0.1));
                    gl_FragDepth = viewZToPerspectiveDepth(negativeDistance + noise * 0.1, uNearFar.x, uNearFar.y);
                }

                float outlineContribution = step(sinenoise1(vec3(vUv * 2.0, vRand.x + vRand.w * 34.32)), 0.35);

                // light
                vec3 geometryNormal = normalize(vNormal);
                float light = dot(geometryNormal, normalize(vLightDir));

                // shadow
                float shadow = 0.0;
                #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHTS > 0 && NUM_DIR_LIGHT_SHADOWS > 0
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

                light = min(light, shadow);

                vec3 grassColor = mix(uColor1, uColor2, clamp(vColor, 0.0, 1.0));
                grassColor = mix(grassColor, uColor3, clamp(vColor - 1.0, 0.0, 1.0));

                vec3 colorhsv = rgb2hsv(grassColor);
                vec3 colorShadow = colorhsv;
                colorShadow.r -= 0.02;
                colorShadow.b *= 0.5;
                colorShadow = hsv2rgb(colorShadow);

                vec3 color = mix(colorShadow, grassColor, smoothstep(0.0, 0.1, light));

                addFog(color, vPos.z);

                gl_FragColor = vec4(color, surfaceId);
                gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec2(0.0), outlineContribution);
            }
        `,
  });
}
class grass {
  constructor(e, i) {
    ((this.scene = e),
      (this.options = i),
      (this.ready = miscutils.deferred()),
      (this.lowMemory = !!client$1.lowMemoryDevice),
      this.init());
  }
  async init() {
    const i = Array.from({ length: 5 }, (h, d) => d),
      a = (
        await Promise.all(
          i.map((h) =>
            geometryLoader.batched(
              `planets/present/${this.lowMemory ? "low/" : ""}tree-leaves_${h}.drc`,
            ),
          ),
        )
      ).flat(),
      o = a.length,
      l = a.reduce((h, d) => h + d.attributes.position.count, 0),
      c = a.reduce((h, d) => h + d.index.count, 0);
    ((this.mesh = new BatchedMesh(
      o,
      l,
      c,
      createLeavesMaterial(this.scene.camera),
    )),
      (this.mesh.name = "tree-leaves"),
      (this.mesh.sortObjects = !1),
      (this.mesh.receiveShadow = !0),
      (this.mesh.castShadow = !0),
      a.forEach((h, d) => {
        this.mesh.addInstance(this.mesh.addGeometry(h));
      }),
      this.mesh.updateMatrixWorld(!0),
      (this.mesh.matrixAutoUpdate = !1),
      (this.mesh.matrixWorldAutoUpdate = !1),
      this.scene.beforeRenderCbs.push(this.update.bind(this)),
      this.scene.add(this.mesh),
      this.ready.resolve());
  }
  update() {
    var i;
    if (!((i = this.scene.characters) != null && i.mesh)) return;
    const e = this.scene.characters.mesh._localObject;
    (this.mesh.material.uniforms.charPos.value
      .copy(e.position)
      .add(_v0$1.copy(e.position).normalize()),
      (this.mesh.material.uniforms.charSpeed.value = e.velocity.length()));
    for (let s = 0; s < this.mesh._instanceInfo.length; s++) {
      (this.mesh.getBoundingSphereAt(s, _s),
        _v0$1.copy(e.position).sub(_s.center).normalize());
      const a = _s.center.distanceTo(e.position),
        o = Math.min(a, _s.radius);
      (_v1.copy(_s.center).addScaledVector(_v0$1, o),
        (this.mesh._instanceInfo[s].visible =
          e.position.distanceTo(_v1) < VISIBILITY_THRESHOLD));
    }
    this.mesh._visibilityChanged = !0;
  }
}
class presentScene extends planet {
  constructor(e) {
    const i = [
        [5.81095, 5.80205, 25.7794],
        [13.9316, 19.3062, 8.38147],
      ],
      s = [Math.PI * 0.625, Math.PI * 0.55],
      a = [1.15, 1.15],
      o = Math.floor(Math.random() * i.length);
    super(e, {
      terrain: "present",
      charPosition: i[o],
      charRotation: s[o],
      charRadius: a[o],
      roomPrefix: "planet-present",
      hemisphereOptions: ["#25577c", "#2f2f2f", 0.7],
      cmsOptions: ["#ffffff", 3],
    });
  }
  async init() {
    (client$1.devScene &&
      ((this._devAudioController = new audioController(this.mainController)),
      (this._devAudioController.camera = this.camera)),
      await Promise.all([
        ...[
          { objClass: water, name: "water" },
          { objClass: waterfallvfx, name: "waterfallvfx" },
          { objClass: beachwavevfx, name: "beachwavevfx" },
          { objClass: cables, name: "cables" },
          { objClass: smokevfx, name: "smokevfx" },
          { objClass: sky, name: "sky" },
          { objClass: grass$1, name: "grass" },
          { objClass: butterflies, name: "butterflies" },
          { objClass: grass, name: "treeleaves" },
          {
            objClass: birds,
            name: "birds",
            options: {
              count: 15,
              groups: 5,
              curve: "birds/curve-1.drc",
              bird: "birds/1.drc",
            },
          },
          {
            objClass: birds,
            name: "birds2",
            options: {
              count: 20,
              groups: 5,
              curve: "birds/curve-2.drc",
              bird: "birds/2.drc",
              multiplier: 1.25,
              speed: 0.7,
              direction: -1,
            },
          },
        ].map(
          ({ objClass: e, name: i, options: s = {} }) => (
            (this[i] = new e(this, s)),
            this[i].ready
          ),
        ),
        this.createNPCS(),
      ]),
      client$1.devScene
        ? (console.warn(
            "ignore webgl errors on dev, they come from the water being added to the GUI.",
          ),
          this.add(this.water.mesh),
          this.add(this.beachwavevfx.mesh),
          this.ready.then(() => this.addWateryElements()))
        : (this.addWateryElements(),
          (this.anyStepInitiated = anyStepInitiated)));
  }
  addWateryElements() {
    (this.waterScene.add(this.water.mesh),
      this.waterScene.add(this.waterfallvfx.mesh),
      this.waterScene.add(this.waterfallvfx.mesh2),
      this.waterScene.add(this.waterfallvfx.mesh3),
      this.waterScene.add(this.beachwavevfx.mesh));
  }
  async createNPCS() {
    ((this.npcs = []),
      this.npcs.push(
        new npc(this, {
          id: "office-worker",
          modelURL: "npcs/present/office-worker/office-worker-alt.drc",
          bonesURL: "npcs/present/office-worker/office-worker-bones.drc",
          animations: [
            "npcs/present/office-worker/office-worker-idle.drc",
            "npcs/present/office-worker/office-worker-talk.drc",
            "npcs/present/office-worker/office-worker-idle.drc",
            "npcs/present/office-worker/office-worker-walk-alt.drc",
          ],
          animationsOptions: [
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
          ],
          curve: "npcs/present/tall-man-curve.drc",
          curveSpeed: 0.52,
          curveProgress: 0,
          curveSpeedAnimationWeight: 1,
          texts: ["Sorry, I'm on my lunch break."],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [27.9744, 1.40907, 0.538691],
          rotation: [0, 0, math.radians(-88.6297)],
          textsBubblesOffset: [0, 0.6, 0.05],
          visibilityThreshold: 20,
          extraData: { name: "Walking Man", color: "#66BDE6" },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "office-worker-2",
          modelURL: "npcs/present/office-worker/office-worker.drc",
          bonesURL: "npcs/present/office-worker/office-worker-bones.drc",
          animations: [
            "npcs/present/office-worker/office-worker-idle.drc",
            "npcs/present/office-worker/office-worker-talk.drc",
            "npcs/present/office-worker/office-worker-idle-talk.drc",
            "npcs/present/office-worker/office-worker-walk.drc",
          ],
          animationsOptions: [
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
          ],
          texts: [
            "Senior associate executive chief vice director...",
            "It has a nice ring to it, don't you think?",
          ],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !0,
          position: [26.2539, 9.70977, 1.39919],
          rotation: [
            math.radians(3.52382),
            math.radians(-0.260877),
            math.radians(-69.5392),
          ],
          textsBubblesOffset: [0, 0.65, 0.1],
          visibilityThreshold: 20,
          icon: !0,
          iconOffset: [0, 0.1, 0.1],
          extraData: {
            name: "Office Worker",
            color: "#c25959",
            voice: "male3",
          },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "chef",
          modelURL: "npcs/present/chef/chef.drc",
          bonesURL: "npcs/present/chef/chef-bones.drc",
          animations: [
            "npcs/present/chef/chef-idle.drc",
            "npcs/present/chef/chef-idle.drc",
            "npcs/present/chef/chef-idle.drc",
            "npcs/present/chef/chef-idle.drc",
          ],
          animationsOptions: [
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
          ],
          texts: [
            "Have you seen my daughter? I thought she'd be home by now...",
          ],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [20.3565, 19.1747, 2.20046],
          rotation: [
            math.radians(63.916),
            math.radians(41.5698),
            math.radians(-67.6105),
          ],
          textsBubblesOffset: [0.2, 0.25, 0.3],
          lookatOffset: [0, -0.2, 0],
          visibilityThreshold: 20,
          extraData: { name: "Shop Keeper", color: "#66BDE6", voice: "male2" },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "caveman",
          modelURL: "npcs/present/caveman/caveman.drc",
          bonesURL: "npcs/present/caveman/caveman-bones.drc",
          animations: [
            "npcs/present/caveman/caveman-idle.drc",
            "npcs/present/caveman/caveman-idle.drc",
            "npcs/present/caveman/caveman-idle.drc",
            "npcs/present/caveman/caveman-idle.drc",
          ],
          animationsOptions: [
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
          ],
          texts: ["Maybe I should just call in sick..."],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [-22.9825, -3.72729, 4.71889],
          rotation: [
            math.radians(44.1775),
            math.radians(26.6551),
            math.radians(93.4536),
          ],
          textsBubblesOffset: [0, 0.25, 0],
          lookatOffset: [0, -0.3, 0],
          visibilityThreshold: 20,
          icon: !0,
          iconOffset: [0, -0.35, 0],
          extraData: { name: "Cave Man", color: "#f3c258", voice: "male3" },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "boss",
          modelURL: "npcs/present/boss/boss.drc",
          bonesURL: "npcs/present/boss/boss-bones.drc",
          animations: [
            "npcs/present/boss/boss-idle.drc",
            "npcs/present/boss/boss-idle.drc",
            "npcs/present/boss/boss-idle.drc",
            "npcs/present/boss/boss-idle.drc",
          ],
          animationsOptions: [
            { speed: 0.9 },
            { speed: 0.9 },
            { speed: 0.9 },
            { speed: 0.9 },
          ],
          texts: ["Oh my..."],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [-4.04907, 1.05824, 25.4517],
          rotation: [
            math.radians(223.52),
            math.radians(-619.507),
            math.radians(-132.333),
          ],
          textsBubblesOffset: [0, 0.5, 0],
          lookatOffset: [0, -0.1, 0],
          visibilityThreshold: 30,
          talkDistance: 2.2,
          icon: !0,
          iconOffset: [0, 0, 0],
          extraData: { name: "Boss", color: "#c25959", voice: "male1" },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "flower-lady",
          modelURL: "npcs/present/young-lady/young-lady.drc",
          bonesURL: "npcs/present/young-lady/young-lady-bones.drc",
          animations: [
            "npcs/present/young-lady/young-lady-idle.drc",
            "npcs/present/young-lady/young-lady-talk.drc",
            "npcs/present/young-lady/young-lady-talk-idle.drc",
            "npcs/present/young-lady/young-lady-idle.drc",
          ],
          animationsOptions: [
            { speed: 0.75 },
            { speed: 1.1 },
            { speed: 1 },
            { speed: 1 },
          ],
          texts: ["Tulips can take a while to bloom."],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [27.4269, 4.65974, 3.58217],
          rotation: [
            math.radians(283.815),
            math.radians(-192.997),
            math.radians(-266.012),
          ],
          textsBubblesOffset: [0, 0, -0.2],
          lookatOffset: [0, -0.5, 0],
          visibilityThreshold: 20,
          icon: !0,
          iconOffset: [0.1, -0.6, 0.1],
          extraData: {
            name: "Flower Lady",
            color: "#f3c258",
            voice: "female2",
          },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "scout",
          modelURL: "npcs/present/scout/scout.drc",
          bonesURL: "npcs/present/scout/scout-bones.drc",
          animations: [
            "npcs/present/scout/scout-idle.drc",
            "npcs/present/scout/scout-idle.drc",
            "npcs/present/scout/scout-idle.drc",
            "npcs/present/scout/scout-idle.drc",
          ],
          animationsOptions: [
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
          ],
          texts: ["I think I hear my dad calling..."],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [-8.91062, -21.1061, 0.906382],
          rotation: [
            math.radians(62.3308),
            math.radians(62.6945),
            math.radians(119.524),
          ],
          textsBubblesOffset: [-0.15, 0.5, 0],
          visibilityThreshold: 20,
          extraData: { name: "Young Kid", color: "#66BDE6", voice: "female3" },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "threekid",
          modelURL: "npcs/present/threekid/threekid.drc",
          bonesURL: "npcs/present/threekid/threekid-bones.drc",
          animations: [
            "npcs/present/threekid/threekid-idle.drc",
            "npcs/present/threekid/threekid-idle.drc",
            "npcs/present/threekid/threekid-idle.drc",
            "npcs/present/threekid/threekid-idle.drc",
          ],
          animationsOptions: [
            { speed: 0.9 },
            { speed: 0.9 },
            { speed: 0.9 },
            { speed: 0.9 },
          ],
          texts: [
            "Hello.",
            "Have you heard of a thing called three.js?",
            "Well... I suppose most people don't know about 3D experiences.",
            "They're an art form that combines creativity and technology.",
            "It's like painting, but with code!",
          ],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [30.0128, 18.6118, -4.71063],
          rotation: [
            math.radians(-194.873),
            math.radians(-5.41632),
            math.radians(241.095),
          ],
          textsBubblesOffset: [0, 0.4, 0],
          visibilityThreshold: 20,
          extraData: {
            name: "Hacker Girl",
            color: "#66BDE6",
            voice: "female3",
          },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "factory-worker-a",
          modelURL: "npcs/present/factory-worker-a/factory-worker-a.drc",
          bonesURL: "npcs/present/factory-worker-a/factory-worker-a-bones.drc",
          animations: [
            "npcs/present/factory-worker-a/factory-worker-a-idle.drc",
            "npcs/present/factory-worker-a/factory-worker-a-idle.drc",
            "npcs/present/factory-worker-a/factory-worker-a-idle.drc",
            "npcs/present/factory-worker-a/factory-worker-a-idle.drc",
          ],
          animationsOptions: [
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
          ],
          texts: ["Shipments in... shipments out..."],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !0,
          position: [4.16546, 4.2699, -23.5919],
          rotation: [
            math.radians(-108.186),
            math.radians(-253.3),
            math.radians(27.7728),
          ],
          textsBubblesOffset: [0, 0.6, 0],
          visibilityThreshold: 20,
          icon: !0,
          iconOffset: [0, 0.1, 0],
          extraData: {
            name: "Factory Worker",
            color: "#66BDE6",
            voice: "male1",
          },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "factory-worker-b",
          modelURL: "npcs/present/factory-worker-b/factory-worker-b.drc",
          bonesURL: "npcs/present/factory-worker-b/factory-worker-b-bones.drc",
          animations: [
            "npcs/present/factory-worker-b/factory-worker-b-walk.drc",
            "npcs/present/factory-worker-b/factory-worker-b-talk.drc",
            "npcs/present/factory-worker-b/factory-worker-b-walk.drc",
            "npcs/present/factory-worker-b/factory-worker-b-walk.drc",
          ],
          animationsOptions: [
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
          ],
          curve: "npcs/present/factory-worker-b/curve-1.drc",
          curveSpeed: 0.52,
          curveProgress: 0,
          curveSpeedAnimationWeight: 1,
          texts: ["The new guy is late again."],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [27.9744, 1.40907, 0.538691],
          rotation: [0, 0, math.radians(-88.6297)],
          textsBubblesOffset: [0, 0.6, 0.1],
          visibilityThreshold: 20,
          extraData: { name: "Tengo", color: "#66BDE6", voice: "male1" },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "female-scientist",
          modelURL: "npcs/present/female-scientist/female-scientist.drc",
          bonesURL: "npcs/present/female-scientist/female-scientist-bones.drc",
          animations: [
            "npcs/present/female-scientist/female-scientist-idle.drc",
            "npcs/present/female-scientist/female-scientist-idle.drc",
            "npcs/present/female-scientist/female-scientist-idle.drc",
            "npcs/present/female-scientist/female-scientist-idle.drc",
          ],
          animationsOptions: [
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
          ],
          texts: ["We'll need to build here... here... and also here..."],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [-7.46008, -7.60516, -19.6894],
          rotation: [
            math.radians(-181.522),
            math.radians(-289.583),
            math.radians(72.0513),
          ],
          textsBubblesOffset: [0, 0.6, 0],
          visibilityThreshold: 20,
          icon: !0,
          iconOffset: [0, 0.1, 0],
          extraData: {
            name: "Doctor Frebi",
            color: "#66BDE6",
            voice: "female1",
          },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "factory-worker-c",
          modelURL: "npcs/present/factory-worker-c/factory-worker-c.drc",
          bonesURL: "npcs/present/factory-worker-c/factory-worker-c-bones.drc",
          animations: [
            "npcs/present/factory-worker-c/factory-worker-c-idle.drc",
            "npcs/present/factory-worker-c/factory-worker-c-idle.drc",
            "npcs/present/factory-worker-c/factory-worker-c-idle.drc",
            "npcs/present/factory-worker-c/factory-worker-c-idle.drc",
          ],
          animationsOptions: [
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
          ],
          talkEnabled: !1,
          texts: [""],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [-7.33081, -8.43986, -19.3465],
          rotation: [
            math.radians(-214.607),
            math.radians(-292.8),
            math.radians(99.0508),
          ],
          textsBubblesOffset: [0, 0.6, 0],
          visibilityThreshold: 20,
          extraData: { name: "Getave", color: "#66BDE6", voice: "male1" },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "alien",
          modelURL: "npcs/present/alien/alien.drc",
          bonesURL: "npcs/present/alien/alien-bones.drc",
          animations: [
            "npcs/present/alien/alien-idle.drc",
            "npcs/present/alien/alien-idle.drc",
            "npcs/present/alien/alien-idle.drc",
            "npcs/present/alien/alien-idle.drc",
          ],
          animationsOptions: [
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
          ],
          texts: ["I think I've seen you somewhere before..."],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [-12.6363, 17.6926, -5.86315],
          rotation: [
            math.radians(-240.935),
            math.radians(-412.19),
            math.radians(125.999),
          ],
          textsBubblesOffset: [0, -0.35, -0.7],
          visibilityThreshold: 15,
          extraData: { name: "Pale Man", color: "#66BDE6", voice: "wtf" },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "male-scientist",
          modelURL: "npcs/present/male-scientist/male-scientist.drc",
          bonesURL: "npcs/present/male-scientist/male-scientist-bones.drc",
          animations: [
            "npcs/present/male-scientist/male-scientist-idle.drc",
            "npcs/present/male-scientist/male-scientist-idle.drc",
            "npcs/present/male-scientist/male-scientist-idle.drc",
            "npcs/present/male-scientist/male-scientist-idle.drc",
          ],
          animationsOptions: [
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
          ],
          texts: [
            "Let's see... First I'll need to calculate the radius of the bike tire...",
          ],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [10.8494, 23.3367, -7.73384],
          rotation: [
            math.radians(-26.3333),
            math.radians(-568.175),
            math.radians(25.2803),
          ],
          textsBubblesOffset: [0, 0.65, 0.2],
          visibilityThreshold: 20,
          icon: !0,
          iconOffset: [0, 0.05, 0.1],
          extraData: { name: "Doctor Frieb", color: "#66BDE6", voice: "male3" },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "diver",
          modelURL: "npcs/present/diver/diver.drc",
          bonesURL: "npcs/present/diver/diver-bones.drc",
          animations: [
            "npcs/present/diver/diver-idle.drc",
            "npcs/present/diver/diver-talk.drc",
            "npcs/present/diver/diver-talk-idle.drc",
            "npcs/present/diver/diver-idle.drc",
          ],
          animationsOptions: [
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
          ],
          texts: ["Come on... open up..."],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [15.8793, 16.9006, 11.2543],
          rotation: [
            math.radians(27.0449),
            math.radians(-548.584),
            math.radians(36.7925),
          ],
          textsBubblesOffset: [0, -0.2, 0.4],
          lookatOffset: [0, -0.5, 0],
          visibilityThreshold: 20,
          icon: !0,
          iconOffset: [0, -0.65, 0.3],
          talkDistance: 2.2,
          extraData: {
            name: "Captain Steve",
            color: "#de794e",
            voice: "male3",
          },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "mountainman",
          modelURL: "npcs/present/mountainman/mountainman.drc",
          bonesURL: "npcs/present/mountainman/mountainman-bones.drc",
          animations: [
            "npcs/present/mountainman/mountainman-idle.drc",
            "npcs/present/mountainman/mountainman-idle.drc",
            "npcs/present/mountainman/mountainman-idle.drc",
            "npcs/present/mountainman/mountainman-idle.drc",
          ],
          animationsOptions: [
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
          ],
          texts: [
            "Do you hear that sound? Silence...",
            "I mean, there's the wind chimes too, but it's mostly silence...",
          ],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [-8.17226, 32.3472, -1.76941],
          rotation: [
            math.radians(22.0663),
            math.radians(-603.63),
            math.radians(-31.9016),
          ],
          textsBubblesOffset: [0, -0.2, 0],
          lookatOffset: [0, -0.5, 0],
          visibilityThreshold: 20,
          icon: !0,
          iconOffset: [0, -0.8, 0],
          extraData: { name: "Mountain Guy", color: "#8cc48c", voice: "male3" },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "oldwoman",
          modelURL: "npcs/present/oldwoman/oldwoman.drc",
          bonesURL: "npcs/present/oldwoman/oldwoman-bones.drc",
          animations: [
            "npcs/present/oldwoman/oldwoman-idle.drc",
            "npcs/present/oldwoman/oldwoman-idle.drc",
            "npcs/present/oldwoman/oldwoman-idle.drc",
            "npcs/present/oldwoman/oldwoman-idle.drc",
          ],
          animationsOptions: [
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
          ],
          texts: ["Thank you for delivering my offering."],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [23.3711, -16.514, 12.462],
          rotation: [
            math.radians(100.498),
            math.radians(-564.362),
            math.radians(62.4696),
          ],
          textsBubblesOffset: [0, 0.3, 0],
          lookatOffset: [0, 0, 0],
          visibilityThreshold: 20,
          icon: !0,
          iconOffset: [0, 0.2, 0],
          extraData: { name: "Old Woman", color: "#8cc48c", voice: "female1" },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "musician",
          modelURL: "npcs/present/musician/musician.drc",
          bonesURL: "npcs/present/musician/musician-bones.drc",
          animations: [
            "npcs/present/musician/musician-idle.drc",
            "npcs/present/musician/musician-talk.drc",
            "npcs/present/musician/musician-idle.drc",
            "npcs/present/musician/musician-idle.drc",
          ],
          animationsOptions: [
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
          ],
          texts: ["Have you heard this one before?"],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [15.0288, -14.7864, -7.09569],
          rotation: [
            math.radians(-194.842),
            math.radians(-580.277),
            math.radians(55.2642),
          ],
          textsBubblesOffset: [0, 0.4, 0],
          lookatOffset: [0, -0.5, 0],
          visibilityThreshold: 20,
          icon: !0,
          iconOffset: [0, -0.1, 0],
          extraData: {
            name: "Dave the Musician",
            color: "#de794e",
            voice: "male2",
          },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "fox",
          modelURL: "npcs/present/fox/fox.drc",
          bonesURL: "npcs/present/fox/fox-bones.drc",
          animations: [
            "npcs/present/fox/fox-idle.drc",
            "npcs/present/fox/fox-idle.drc",
            "npcs/present/fox/fox-idle.drc",
            "npcs/present/fox/fox-idle.drc",
          ],
          animationsOptions: [
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
          ],
          talkEnabled: !1,
          texts: [""],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [-8.36976, -20.368, 10.0339],
          rotation: [
            math.radians(224.014),
            math.radians(-796.511),
            math.radians(56.1696),
          ],
          textsBubblesOffset: [0, 0.6, 0],
          visibilityThreshold: 20,
          extraData: { name: "Fox", color: "#66BDE6", voice: "male1" },
        }),
      ),
      this.npcs.push(
        new npc(this, {
          id: "owl",
          modelURL: "npcs/present/owl/owl.drc",
          bonesURL: "npcs/present/owl/owl-bones.drc",
          animations: [
            "npcs/present/owl/owl-idle.drc",
            "npcs/present/owl/owl-idle.drc",
            "npcs/present/owl/owl-idle.drc",
            "npcs/present/owl/owl-idle.drc",
          ],
          animationsOptions: [
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
            { speed: 1 },
          ],
          talkEnabled: !1,
          texts: [""],
          alwaysFaceCharacter: !1,
          talkFacingPlayer: !1,
          position: [-12.6002, -22.7506, -2.19052],
          rotation: [
            math.radians(544.177),
            math.radians(-551.047),
            math.radians(-23.0782),
          ],
          textsBubblesOffset: [0, 0.6, 0],
          visibilityThreshold: 20,
          extraData: { name: "Owl", color: "#66BDE6", voice: "male1" },
        }),
      ),
      await Promise.all(this.npcs.map((e) => e.ready)));
  }
  initQuests() {
    this.questsController = new questsController(this);
  }
  playInAnimation() {
    const e = this.npcs.find((i) => {
      var s;
      return ((s = i.mesh) == null ? void 0 : s._id) === "musician";
    });
    return (
      e &&
        events$1.emit(
          "webgl_play_positional",
          "dialogue-music-dave",
          e.mesh,
          0.1,
          0,
          !1,
        ),
      events$1.on("npc_talk_update", ({ id: i, object: s, talking: a }) => {
        i === "musician" &&
          (a
            ? events$1.emit("webgl_stop_positional", "dialogue-music-dave")
            : events$1.emit(
                "webgl_play_positional",
                "dialogue-music-dave",
                s,
                0.1,
                0,
                !1,
              ));
      }),
      super.playInAnimation()
    );
  }
}
const _obj$1 = new Object3D(),
  _obj2 = new Object3D(),
  mapping = [
    { accessory: "shoes", action: -1 },
    { accessory: "shoes", action: 1 },
    { accessory: "bottom", action: -1 },
    { accessory: "bottom", action: 1 },
    { accessory: "top", action: -1 },
    { accessory: "top", action: 1 },
    { accessory: "hair", action: -1 },
    { accessory: "hair", action: 1 },
  ],
  size = 0.175,
  baseGeo1 = new PlaneGeometry(size, size),
  baseGeo2 = new PlaneGeometry(size, size),
  baseGeo = mergeGeometries([baseGeo1, baseGeo2]);
baseGeo.setAttribute(
  "side",
  new BufferAttribute(new Int32Array([1, 1, 1, 1, 0, 0, 0, 0]), 1),
);
baseGeo.setAttribute(
  "vertid",
  new BufferAttribute(new Int32Array([1, 2, 3, 4, 1, 2, 3, 4]), 1),
);

export { ACCESSORIES, Cr, DEFAULT_FILES, DOT_THRESHOLD, EMOJI_MAP, Lt, NPC, NPCSkinnedMesh, QUESTINFO, VISIBILITY_THRESHOLD, VISIBILITY_THRESHOLD$1, VISIBILITY_THRESHOLD$2, _frustum, _m0, _m0$1, _m0$2, _matrix, _o0, _obj$1, _obj2, _q0, _q0$1, _q0$2, _q0$3, _q1, _s, _s$1, _s$2, _s$3, _s$4, _s0, _v0$1, _v0$2, _v0$3, _v0$4, _v0$5, _v0$6, _v0$7, _v0$8, _v0$9, _v0$a, _v0$b, _v0$c, _v0$d, _v1, _v1$1, _v1$2, _v1$3, _v1$4, _v1$5, _v1$6, _v1$7, _v1$8, _v2, _v2$1, addPostProcessing, adjustOutlinesUniforms, anyStepInitiated, areAllQuestsCompleted, audio, baseGeo, baseGeo1, baseGeo2, baseMaterial, beachwavevfx, bicubic_default, bubble, bubbleGeo, bubbleMaterialGenerator, butterflies, button, cables, characters, createButterflyMaterial, createGrassMaterial, createIconMaterial, createLeavesMaterial, createMaterial$1, customUniforms, depthCharsMaterial, eases_default, emojis, emojis$1, fillEmptyLODs, getRandomAccessories, grass, grass$1, initialKeys, introData, introDialogue, introScene, introTexts, mapping, material, npc, outlines, parabolas_default, planet, presentScene, progress, quest, questData, questsController, reset, save, size, sky, smokevfx, terrain, textMaterial, textMaterialGenerator, topIcon, transformUV_default, validateAndSaveAccessories, water, waterPass, waterfallvfx };
