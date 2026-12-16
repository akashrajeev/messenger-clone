// app-ui — reconstructed from messenger.abeto.co bundle (Vite chunk App3D-DwM1eiaC.js)
import { client$1, createDelayedCall, createTween, domInteraction, events$1, math, meshInteraction, miscutils, utils } from './app-core.js';
import { BatchedMesh, BufferAttribute, Color, DataTexture, FloatType, Group, InstancedBufferAttribute, InstancedBufferGeometry, InstancedMesh, Mesh, Object3D, PlaneGeometry, RGBAFormat, ShaderMaterial, Sphere, Vector3, Vector4 } from './vendor-three-core.js';
import { ACCESSORIES, EMOJI_MAP, QUESTINFO, _obj$1, _obj2, baseGeo, eases_default, introScene, mapping, presentScene, transformUV_default } from './app-npcs.js';
import { audioController, baseShader, falloff_default, fit_default, global$1, globalUBO_default, matrixutils_default, meshText, rotate_default, slugfs_default, slugvs_default } from './app-world.js';
import { glyphLoader, mergeGeometries, textureLoader } from './vendor-ktx2-gltf.js';
import { RenderPass$1, effectComposerExtended, scene } from './vendor-postprocessing.js';
import { from_html } from './vendor-svelte-runtime.js';

class traitarrows {
  constructor(e) {
    ((this.scene = e),
      (this.shown = !1),
      (this.lastTouched = 0),
      (this.offsetX = 0.5),
      (this.offsetXArrow = 0.5075),
      (this.baseY = 0.1),
      (this.offsetY = 0.46),
      (this.closeY = 1.9),
      (this.ready = miscutils.deferred()),
      this.init());
  }
  async init() {
    const e = new InstancedBufferGeometry();
    e.instanceCount = 9;
    for (const _ in baseGeo.attributes)
      e.setAttribute(_, baseGeo.attributes[_]);
    (e.setIndex(baseGeo.index),
      e.setAttribute(
        "hover",
        new InstancedBufferAttribute(
          new Float32Array(e.instanceCount).fill(0),
          1,
        ),
      ),
      e.setAttribute(
        "scaleHover",
        new InstancedBufferAttribute(
          new Float32Array(e.instanceCount).fill(1),
          1,
        ),
      ),
      (e._animObjs = []));
    for (let _ = 0; _ < e.instanceCount; _++)
      e._animObjs.push({ hover: 0, scaleHover: 1 });
    const i = new ShaderMaterial({
      uniformsGroups: [global$1.UBO],
      uniforms: {
        uColor: { value: new Color("#F8F8F8") },
        uColorShadow: { value: new Color("#647A87") },
        uSeed: { value: Math.random() },
        uShow: { value: 0 },
        uShadowOffset: { value: 0.01175 },
      },
      vertexShader: `
                attribute float hover;
                attribute float scaleHover;
                attribute int side;
                attribute int vertid;

                ${globalUBO_default}
                ${matrixutils_default}
                ${falloff_default}

                uniform float uSeed;
                uniform float uShow;
                uniform float uShadowOffset;
                uniform vec3 uColor;
                uniform vec3 uColorShadow;

                varying vec2 vUv;
                flat varying vec3 vColor;

                void main() {
                    vUv = uv;
                    vColor = uColor;

                    vec3 localPos = position;

                    float insID = float(gl_InstanceID);
                    float instanceSeed = fract((uSeed + hover) * 54.32 + insID * 45.54352 + float(vertid) * 31.2344);
                    float offset = (instanceSeed * 2.0 - 1.0) * 0.0125;
                    vec3 dir = normalize(vec3(position.xy, 0.0));
                    localPos += dir * offset;

                    float scaleShow = falloff(insID, 0.0, ${e.instanceCount.toFixed(1)}, 5.0, uShow);
                    float steps = floor(2.0 + fract(uSeed * 4.35452 + insID * 23.546) * 3.0);
                    float scaleShowStepped = floor(scaleShow * steps) / steps;

                    localPos.xy *= scaleHover * scaleShowStepped;

                    if (side == 1) {
                        float offsetScale = scaleHover == 1.0 ? 1.0 : 0.4;
                        localPos.xy += uShadowOffset * vec2(1.0, -1.0) * offsetScale;
                        vColor = uColorShadow;
                    }

                    vec4 pos = instanceMatrix * vec4(localPos, 1.0);
                    gl_Position = projectionMatrix * modelViewMatrix * pos;
                }
            `,
      fragmentShader: `
                varying vec2 vUv;
                flat varying vec3 vColor;

                void main() {
                    gl_FragColor = vec4(vColor, 1.0);
                }
            `,
      depthWrite: !1,
      depthTest: !1,
    });
    ((this.geo = e),
      (this.mesh = new InstancedMesh(e, i, e.instanceCount)),
      (this.mesh.name = "trait squares"),
      (this.mesh.frustumCulled = !1),
      (this.mesh.visible = !1),
      (this.mesh.renderOrder = -10));
    const [s, a, o, l, c, h] = await Promise.all([
        glyphLoader.loadTexture("ui/cross.icon", "band"),
        glyphLoader.loadTexture("ui/cross.icon", "curve"),
        glyphLoader.loadTexture("ui/arrow.icon", "band"),
        glyphLoader.loadTexture("ui/arrow.icon", "curve"),
        glyphLoader.loadGeometry("ui/cross.icon", { size: 0.115 }),
        glyphLoader.loadGeometry("ui/arrow.icon", { size: 0.115 }),
      ]),
      d = new ShaderMaterial({
        uniformsGroups: [global$1.UBO],
        uniforms: {
          tCurve: { value: a },
          tBand: { value: s },
          uPosY: { value: this.closeY },
          uScale: { value: 1 },
          uHover: { value: 1 },
          uShow: { value: 0 },
        },
        vertexShader: `
                uniform float uHover;
                uniform float uPosY;
                uniform float uShow;
                uniform float uScale;

                ${globalUBO_default}
                ${falloff_default}
                ${slugvs_default}

                varying vec2 vUv;

                void main() {
                    vUv = uv;

                    float last = ${e.instanceCount.toFixed(1)};
                    float scaleShow = falloff(last, 0.0, last, 5.0, uShow);
                    float scaleShowStepped = floor(scaleShow * 3.0) / 3.0;

                    vec3 pos = SlugVS() * 0.95 * uScale * vec3(vec2(uHover), 1.0) * scaleShowStepped + vec3(0.0, uPosY, 0.0);

                    // apply scale and
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);;
                }
            `,
        fragmentShader: `
                varying vec2 vUv;

                ${slugfs_default}

                uniform sampler2D tCurve;
                uniform usampler2D tBand;

                void main() {
                    vec4 color = RenderSlug(tCurve, tBand, vTexCoord, vColor, vBanding, vGlyph);

                    if (color.w * vColor.w < 0.001) discard;
                    gl_FragColor = vec4(color.xyz, 1.0);
                }
            `,
        depthWrite: !1,
        depthTest: !1,
      });
    ((this.meshClose = new Mesh(c, d)),
      (this.meshClose.name = "trait close"),
      (this.meshClose.frustumCulled = !1),
      (this.meshClose.visible = !1),
      (this.meshClose.renderOrder = -5));
    const p = new InstancedBufferGeometry();
    p.instanceCount = 8;
    for (const _ in h.attributes) p.setAttribute(_, h.attributes[_]);
    (p.setIndex(h.index),
      p.setAttribute(
        "hover",
        new InstancedBufferAttribute(
          new Float32Array(e.instanceCount).fill(1),
          1,
        ),
      ),
      (this.arrowGeo = p));
    const f = new ShaderMaterial({
      uniformsGroups: [global$1.UBO],
      uniforms: {
        tCurve: { value: l },
        tBand: { value: o },
        uSeed: { value: Math.random() },
        uShow: { value: 0 },
      },
      vertexShader: `
                attribute float hover;

                uniform float uSeed;
                uniform float uShow;

                ${globalUBO_default}
                ${rotate_default}
                ${falloff_default}
                ${slugvs_default}

                varying vec2 vUv;

                void main() {
                    vUv = uv;

                    mat4 imvpMatrix = projectionMatrix * modelViewMatrix * instanceMatrix;
                    vec3 pos = SlugVS(imvpMatrix) * vec3(vec2(hover), 1.0);
                    if (gl_InstanceID % 2 == 0) pos *= rotateZ(3.1416);

                    float insID = float(gl_InstanceID);
                    float scaleShow = falloff(insID, 0.0, ${e.instanceCount.toFixed(1)}, 5.0, uShow);
                    float steps = floor(2.0 + fract(uSeed * 45.35452 + insID * 2.546) * 3.0);
                    float scaleShowStepped = floor(scaleShow * steps) / steps;
                    pos *= scaleShowStepped;

                    gl_Position = imvpMatrix * vec4(pos, 1.0);;
                }
            `,
      fragmentShader: `
                varying vec2 vUv;

                ${slugfs_default}

                uniform sampler2D tCurve;
                uniform usampler2D tBand;

                void main() {
                    vec4 color = RenderSlug(tCurve, tBand, vTexCoord, vColor, vBanding, vGlyph);

                    if (color.w * vColor.w < 0.001) discard;
                    gl_FragColor = vec4(color.xyz, 1.0);
                }
            `,
      depthWrite: !1,
      depthTest: !1,
    });
    ((this.meshArrow = new InstancedMesh(p, f, p.instanceCount)),
      (this.meshArrow.name = "trait arrows"),
      (this.meshArrow.frustumCulled = !1),
      (this.meshArrow.visible = !1),
      (this.meshArrow.renderOrder = -5),
      this.resize(),
      this.scene.beforeRenderCbs.push(() => {
        var x, b, T;
        const _ =
          (T =
            (b =
              (x = this.scene.controller) == null ? void 0 : x.planetScene) ==
            null
              ? void 0
              : b.characters) == null
            ? void 0
            : T.mesh;
        _ &&
          (this.mesh.position.copy(_._localObject.position),
          this.mesh.quaternion.copy(this.scene.camera.quaternion),
          this.meshArrow.position.copy(_._localObject.position),
          this.meshArrow.quaternion.copy(this.scene.camera.quaternion),
          this.meshClose.position.copy(_._localObject.position),
          this.meshClose.quaternion.copy(this.scene.camera.quaternion));
      }),
      (this.interaction = new meshInteraction({
        camera: this.scene.camera,
        meshes: [this.mesh],
        hoverCursor: !0,
        onHover: this.hover.bind(this),
        onTouch: this.touch.bind(this),
        onClick: this.click.bind(this),
      })),
      events$1.on("character_change_traits_show", this.show, this),
      events$1.on("character_change_traits_hide", this.hide, this),
      events$1.on("end_screen_show", () => {
        this.hide(!1);
      }),
      events$1.on("keydown", this.onKey, this),
      this.scene.add(this.mesh),
      this.scene.add(this.meshClose),
      this.scene.add(this.meshArrow),
      this.ready.resolve());
  }
  show() {
    var e, i, s;
    this.shown ||
      !(
        (s =
          (i = (e = this.scene.controller) == null ? void 0 : e.planetScene) ==
          null
            ? void 0
            : i.characters) != null && s.mesh
      ) ||
      this.scene.controller.planetScene.characters.isCameraLockingInteractingElement() ||
      this.scene.controller.planetScene.characters.mesh._collisionPhysics
        ._isOnFloor === !1 ||
      this.scene.controller.planetScene.camera.overwriteAmount > 0 ||
      ((this.shown = !0),
      (this.scene.controller.planetScene.characters.mesh.interactingElement =
        "self"),
      (this.mesh.material.uniforms.uSeed.value = Math.random()),
      createTween(this.mesh.material.uniforms.uShow, {
        to: { value: 1 },
        duration: 0.55,
        delay: 0.25,
        ease: "none",
        onStart: () => {
          ((this.mesh.visible = !0),
            (this.meshClose.visible = !0),
            (this.meshArrow.visible = !0));
        },
        onUpdate: () => {
          ((this.meshClose.material.uniforms.uShow.value =
            this.mesh.material.uniforms.uShow.value),
            (this.meshArrow.material.uniforms.uShow.value =
              this.mesh.material.uniforms.uShow.value));
        },
      }),
      this.interaction.enable(),
      events$1.emit("webgl_play_audio", "customize"),
      events$1.emit("character_change_traits_shown"));
  }
  hide(e = !0) {
    this.shown &&
      ((this.shown = !1),
      (this.scene.controller.planetScene.characters.mesh.interactingElement =
        null),
      createTween(this.mesh.material.uniforms.uShow, {
        to: { value: 0 },
        duration: 0.5,
        delay: 0,
        ease: "none",
        onUpdate: () => {
          ((this.meshClose.material.uniforms.uShow.value =
            this.mesh.material.uniforms.uShow.value),
            (this.meshArrow.material.uniforms.uShow.value =
              this.mesh.material.uniforms.uShow.value));
        },
        onComplete: () => {
          ((this.mesh.visible = !1),
            (this.meshClose.visible = !1),
            (this.meshArrow.visible = !1));
        },
      }),
      this.interaction.disable(),
      events$1.emit("webgl_stop_audio", "customize"),
      e && events$1.emit("character_change_traits_hiddden"));
  }
  hover(e) {
    if (e.action !== "hover_in") return;
    const i = e.interactions[0].instanceId,
      s = this.mesh.geometry._animObjs[i],
      a = Math.random() * 22.34,
      o = Math.random() * 3.34;
    (createTween(s, {
      from: { hover: 0 },
      to: { hover: 1 },
      duration: 0.07,
      ease: "none",
      onStart: () => {
        (this.mesh.geometry.attributes.hover.setX(i, a),
          (this.mesh.geometry.attributes.hover.needsUpdate = !0),
          i === this.geo.instanceCount - 1
            ? (this.meshClose.material.uniforms.uHover.value = 0.935)
            : (this.meshArrow.geometry.attributes.hover.setX(i, 0.935),
              (this.meshArrow.geometry.attributes.hover.needsUpdate = !0)));
      },
      onComplete: () => {
        (this.mesh.geometry.attributes.hover.setX(i, o),
          (this.mesh.geometry.attributes.hover.needsUpdate = !0),
          i === this.geo.instanceCount - 1
            ? (this.meshClose.material.uniforms.uHover.value = 1)
            : (this.meshArrow.geometry.attributes.hover.setX(i, 1),
              (this.meshArrow.geometry.attributes.hover.needsUpdate = !0)));
      },
    }),
      createTween(s, {
        from: { scaleHover: 0 },
        to: { scaleHover: 1 },
        duration: 0.07,
        ease: "none",
        onStart: () => {
          (this.mesh.geometry.attributes.scaleHover.setX(i, 1.1),
            (this.mesh.geometry.attributes.scaleHover.needsUpdate = !0));
        },
        onComplete: () => {
          (this.mesh.geometry.attributes.scaleHover.setX(i, 1),
            (this.mesh.geometry.attributes.scaleHover.needsUpdate = !0));
        },
      }),
      events$1.emit("webgl_play_audio", "hover2"));
  }
  touch(e) {
    var a;
    (a = e.interactions) != null &&
      a.length &&
      (this.lastTouched = e.interactions[0].instanceId);
    const i = e.action === "touch_start",
      s = this.mesh.geometry._animObjs[this.lastTouched];
    (createTween(s, {
      to: { scaleHover: 1 },
      duration: 0,
      ease: "none",
      onComplete: () => {
        (this.mesh.geometry.attributes.scaleHover.setX(
          this.lastTouched,
          i ? 0.925 : 1,
        ),
          (this.mesh.geometry.attributes.scaleHover.needsUpdate = !0),
          this.lastTouched === this.geo.instanceCount - 1
            ? (this.meshClose.material.uniforms.uHover.value = i ? 0.9 : 1)
            : (this.meshArrow.geometry.attributes.hover.setX(
                this.lastTouched,
                i ? 0.9 : 1,
              ),
              (this.meshArrow.geometry.attributes.hover.needsUpdate = !0)));
      },
    }),
      createTween(s, {
        to: { hover: 1 },
        duration: 0,
        ease: "none",
        onComplete: () => {
          (this.mesh.geometry.attributes.hover.setX(
            this.lastTouched,
            Math.random() * 43.23,
          ),
            (this.mesh.geometry.attributes.hover.needsUpdate = !0));
        },
      }),
      events$1.emit("webgl_play_audio", `click${i ? 2 : 3}`));
  }
  click(e) {
    const i = e.interactions[0].instanceId;
    if (i === this.geo.instanceCount - 1) return this.hide();
    const { accessory: s, action: a } = mapping[i],
      o = Object.keys(ACCESSORIES),
      l = [...client$1.localStorage.modelFiles],
      c = o.indexOf(s),
      h = l[c],
      d = ACCESSORIES[s].indexOf(h);
    if (d === -1) return;
    let p = d + a;
    (p < 0 ? (p = ACCESSORIES[s].length - 1) : (p = p % ACCESSORIES[s].length),
      (l[c] = ACCESSORIES[s][p]),
      this.scene.controller.planetScene.characters.setAccessories(
        l.filter((f) => f !== "base"),
      ));
  }
  onKey(e) {
    e.code === "KeyL"
      ? this[this.shown ? "hide" : "show"]()
      : e.code === "Escape" && this.hide();
  }
  resize() {
    const e = this.scene.aspect > 1,
      i = e ? this.offsetX : this.offsetX * 0.875,
      s = e ? this.offsetXArrow : this.offsetXArrow * 0.875,
      a = math.lerp(1, 1300 / client$1.screen.h, 0.3),
      o = 9;
    for (let l = 0; l < o; l++)
      (l === o - 1
        ? (_obj$1.position.set(0, this.closeY, 0),
          _obj$1.scale.setScalar(1.15 * a))
        : (_obj$1.position.set(
            i * (l % 2 === 0 ? -1 : 1),
            this.baseY + Math.floor(l / 2) * this.offsetY,
            0,
          ),
          _obj$1.scale.setScalar(1 * a),
          _obj2.position.set(
            s * (l % 2 === 0 ? -1 : 1),
            this.baseY + Math.floor(l / 2) * this.offsetY,
            0,
          ),
          _obj2.scale.setScalar(1 * a)),
        _obj$1.updateMatrix(),
        _obj2.updateMatrix(),
        this.mesh.setMatrixAt(l, _obj$1.matrix),
        l < o - 1 && this.meshArrow.setMatrixAt(l, _obj2.matrix));
    ((this.meshClose.material.uniforms.uScale.value = a),
      (this.mesh.material.uniforms.uShadowOffset.value = 0.01175 * a),
      this.mesh.computeBoundingBox(),
      this.mesh.computeBoundingSphere(),
      (this.mesh.instanceMatrix.needsUpdate = !0),
      (this.meshArrow.instanceMatrix.needsUpdate = !0));
  }
}
class scene3D extends scene {
  constructor(e = {}) {
    (super(),
      (this.controller = e.mainController),
      (this.globalUI = e.globalUI),
      (this.aspect = 1),
      this.controller ? this.init() : this.isReady());
  }
  async init() {
    (this.cameraOptions(),
      await Promise.all([this.createTraitArrows()]),
      this.resize(),
      events$1.on("resize", this.resize, this),
      client$1.devScene && this.debug(),
      this.isReady());
  }
  cameraOptions() {
    ((this.camera.lerpPosition = 0),
      (this.camera.lerpTarget = 0),
      (this.camera.lerpRotation = 0),
      this.beforeRenderCbs.push(() => {
        var e;
        (e = this.controller) != null &&
          e.planetScene &&
          (this.camera.copy(this.controller.planetScene.camera, !1),
          this.camera.updateMatrixWorld(),
          this.camera.updateProjectionMatrix());
      }));
  }
  async createTraitArrows() {
    ((this.traitArrows = new traitarrows(this)), await this.traitArrows.ready);
  }
  resize() {
    ((this.aspect = client$1.screen.w / client$1.screen.h),
      [this.traitArrows].forEach((e) => {
        e.resize();
      }));
  }
}
const _obj = new Object3D();
class sideButtons {
  constructor(e) {
    ((this.scene = e),
      (this.ready = miscutils.deferred()),
      (this.lastSize = 2),
      (this.sizeIcons = [0.475, 0.675, 0.675, 0.525, 0.65]),
      (this.shown = !1),
      this.init());
  }
  async init() {
    const e = this.scene.squareGeo2.clone(),
      i = new InstancedBufferGeometry();
    i.instanceCount = 4;
    for (const T in e.attributes) i.setAttribute(T, e.attributes[T]);
    (i.setIndex(e.index),
      i.setAttribute(
        "hover",
        new InstancedBufferAttribute(
          new Float32Array(i.instanceCount).fill(0),
          1,
        ),
      ),
      i.setAttribute(
        "scaleHover",
        new InstancedBufferAttribute(
          new Float32Array(i.instanceCount).fill(1),
          1,
        ),
      ),
      (i._animObjs = []));
    for (let T = 0; T < i.instanceCount; T++)
      i._animObjs.push({ hover: 0, scaleHover: 1 });
    const s = new DataTexture(
      new Float32Array(4 * 4),
      4,
      1,
      RGBAFormat,
      FloatType,
    );
    s.needsUpdate = !0;
    const a = new ShaderMaterial({
      uniformsGroups: [global$1.UBO],
      uniforms: {
        uColor: { value: new Color("#F8F8F8") },
        uColorShadow: { value: new Color("#647A87") },
        tBatchedInfo: { value: s },
        uSeed: { value: Math.random() },
        uShow: { value: client$1.devScene ? 1 : 0 },
        uShadowOffset: { value: 5.5 },
      },
      vertexShader: `
                attribute float hover;
                attribute float scaleHover;
                attribute int side;
                attribute int vertid;

                ${globalUBO_default}
                ${matrixutils_default}
                ${falloff_default}

                uniform float uSeed;
                uniform float uShow;
                uniform float uShadowOffset;
                uniform vec3 uColor;
                uniform vec3 uColorShadow;

                varying vec2 vUv;
                flat varying vec3 vColor;

                void main() {
                    vUv = uv;
                    vColor = uColor;

                    vec3 localPos = position;

                    float insID = float(gl_InstanceID);
                    float instanceSeed = fract((uSeed + hover) * 54.32 + insID * 45.54352 + float(vertid) * 31.2344);
                    float offset = (instanceSeed * 2.0 - 1.0) * 0.065;
                    vec3 dir = normalize(vec3(position.xy, 0.0));
                    localPos += dir * offset;

                    float scaleShow = falloff(insID, 0.0, ${i.instanceCount.toFixed(1)}, 1.0, uShow);
                    float steps = floor(2.0 + fract(uSeed * 4.35452 + insID * 23.546) * 3.0);
                    float scaleShowStepped = floor(scaleShow * steps) / steps;

                    localPos.xy *= scaleHover * scaleShowStepped;

                    if (side == 1) {
                        vec3 scale = getMatrixScale(instanceMatrix);
                        float offsetScale = scaleHover == 1.0 ? 1.0 : 0.4;
                        localPos.xy += (uShadowOffset / scale.x) * vec2(1.0, -1.0) * offsetScale;
                        vColor = uColorShadow;
                    }

                    vec4 pos = instanceMatrix * vec4(localPos, 1.0);
                    gl_Position = projectionMatrix * modelViewMatrix * pos;
                }
            `,
      fragmentShader: `
                varying vec2 vUv;
                flat varying vec3 vColor;

                void main() {
                    gl_FragColor = vec4(vColor, 1.0);
                }
            `,
      depthWrite: !1,
      depthTest: !1,
    });
    ((this.geo = i),
      (this.mesh = new InstancedMesh(i, a, i.instanceCount)),
      (this.mesh.name = "sidebutton squares"),
      (this.mesh.frustumCulled = !1),
      (this.mesh.visible = !!client$1.devScene),
      (this.mesh.renderOrder = 0),
      (this.mesh.matrixAutoUpdate = !1));
    const o = [];
    ["list", "sound", "sound-muted", "t-shirt", "poo"].forEach((T, M) => {
      o.push(
        Promise.all([
          glyphLoader.loadTexture(`ui/sidebuttons/${T}.icon`, "band"),
          glyphLoader.loadTexture(`ui/sidebuttons/${T}.icon`, "curve"),
          glyphLoader.loadGeometry(`ui/sidebuttons/${T}.icon`, { size: 1 }),
        ]),
      );
    });
    const [c, h, d, p, f] = await Promise.all(o),
      _ = [c[2], h[2], d[2], p[2], f[2]],
      x = _.reduce((T, M) => T + M.attributes.position.count, 0),
      b = _.reduce((T, M) => T + M.index.count, 0);
    ((this.meshIcons = new BatchedMesh(
      _.length,
      x,
      b,
      new ShaderMaterial({
        name: "side-icons",
        userData: { hotReload: "side-icons" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          uShow: { value: client$1.devScene ? 1 : 0 },
          uSeed: { value: Math.random() },
          tBands1: { value: c[0] },
          tCurves1: { value: c[1] },
          tBands2: { value: h[0] },
          tCurves2: { value: h[1] },
          tBands3: { value: d[0] },
          tCurves3: { value: d[1] },
          tBands4: { value: p[0] },
          tCurves4: { value: p[1] },
          tBands5: { value: f[0] },
          tCurves5: { value: f[1] },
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

                uniform float uShow;
                uniform float uSeed;

                varying vec2 vUv;
                flat varying int vBatchID;

                ${globalUBO_default}
                ${slugvs_default}
                ${falloff_default}

                void main() {
                    vUv = uv;

                    float batchID = getIndirectIndex(gl_DrawID);
                    vBatchID = int(batchID);
                    mat4 batchingMatrix = getBatchingMatrix(vBatchID);

                    mat4 bmvpMatrix = projectionMatrix * modelViewMatrix * batchingMatrix;
                    vec3 pos = SlugVS(bmvpMatrix);

                    float scaleShow = falloff(batchID, 0.0, ${_.length.toFixed(1)}, 5.0, uShow);
                    float steps = floor(2.0 + fract(uSeed * 45.35452 + batchID * 2.546) * 3.0);
                    float scaleShowStepped = floor(scaleShow * steps) / steps;
                    pos *= scaleShowStepped;

                    gl_Position = bmvpMatrix * vec4(pos, 1.0);
                }
            `,
        fragmentShader: `

                // thanks android
                uniform sampler2D tCurves1;
                uniform usampler2D tBands1;
                uniform sampler2D tCurves2;
                uniform usampler2D tBands2;
                uniform sampler2D tCurves3;
                uniform usampler2D tBands3;
                uniform sampler2D tCurves4;
                uniform usampler2D tBands4;
                uniform sampler2D tCurves5;
                uniform usampler2D tBands5;

                ${slugfs_default}

                varying vec2 vUv;
                flat varying int vBatchID;

                void main() {
                    vec4 color;

                    if (vBatchID == 0) {
                        color = RenderSlug(tCurves1, tBands1, vTexCoord, vColor, vBanding, vGlyph);
                    } else if (vBatchID == 1) {
                        color = RenderSlug(tCurves2, tBands2, vTexCoord, vColor, vBanding, vGlyph);
                    } else if (vBatchID == 2) {
                        color = RenderSlug(tCurves3, tBands3, vTexCoord, vColor, vBanding, vGlyph);
                    } else if (vBatchID == 3) {
                        color = RenderSlug(tCurves4, tBands4, vTexCoord, vColor, vBanding, vGlyph);
                    } else if (vBatchID == 4) {
                        color = RenderSlug(tCurves5, tBands5, vTexCoord, vColor, vBanding, vGlyph);
                    }

                    if (color.w * vColor.w < 0.001) discard;

                    gl_FragColor = vec4(color.rgb, 1.0);
                }
            `,
      }),
    )),
      (this.meshIcons.name = "sidebutton icons"),
      (this.meshIcons.sortObjects = !1),
      (this.meshIcons.receiveShadow = !1),
      (this.meshIcons.castShadow = !1),
      (this.meshIcons.frustumCulled = !1),
      (this.meshIcons.perObjectFrustumCulled = !1),
      (this.meshIcons.visible = !!client$1.devScene),
      (this.meshIcons.renderOrder = 1),
      (this.meshIcons.matrixAutoUpdate = !1),
      (this.meshIcons.__objs = []),
      _.forEach((T, M) => {
        (this.meshIcons.addInstance(this.meshIcons.addGeometry(T)),
          this.meshIcons.__objs.push(new Object3D()));
      }),
      (this.domEls = [
        document.createElement("div"),
        document.createElement("div"),
        document.createElement("div"),
        document.createElement("div"),
      ]),
      this.domEls.forEach((T, M) => {
        ((T.className = "side-button"),
          (T.style.cssText =
            "position: absolute;user-select: none;touch-action: none;"),
          this.scene.globalUI.domContainer.appendChild(T));
      }),
      this.scene.add(this.mesh),
      this.scene.add(this.meshIcons),
      this.resize(),
      (this.interaction = new domInteraction({
        nodes: [...this.domEls],
        onHover: this.hover,
        onTouch: this.touch,
        onClick: this.click,
        ctx: this,
        hoverCursor: !0,
      })),
      events$1.on("ui_show_sideicons", this.show, this),
      events$1.on("ui_hide_sideicons", this.hide, this),
      events$1.on("character_change_traits_shown", this.hide, this),
      events$1.on("character_change_traits_hiddden", () => {
        this.show(0.2);
      }),
      events$1.on(
        "npc_dialog_shown",
        () => {
          this.hide();
        },
        this,
      ),
      events$1.on("npc_dialog_hidden", () => {
        this.show(0.2);
      }),
      events$1.on("end_screen_show", this.hide, this),
      events$1.on("end_screen_hide", () => {
        this.show(0.2);
      }),
      events$1.on("audio_update_mute", this.setMuteState, this),
      this.setMuteState(),
      this.ready.resolve());
  }
  setMuteState(e) {
    (typeof e == "boolean" ? e : this.scene.controller.audioController.muted)
      ? (this.meshIcons.setVisibleAt(1, !1), this.meshIcons.setVisibleAt(2, !0))
      : (this.meshIcons.setVisibleAt(1, !0),
        this.meshIcons.setVisibleAt(2, !1));
  }
  show(e = 0) {
    if (this.shown) return;
    ((this.shown = !0),
      (this.mesh.material.uniforms.uSeed.value = Math.random()),
      (this.meshIcons.material.uniforms.uSeed.value = Math.random()));
    let i = !1;
    (createTween(this.mesh.material.uniforms.uShow, {
      to: { value: 1 },
      duration: 0.5,
      delay: e,
      ease: "none",
      onStart: () => {
        this.mesh.visible = !0;
      },
      onUpdate: () => {
        !i &&
          this.mesh.material.uniforms.uShow.value > 0.2 &&
          ((i = !0), events$1.emit("webgl_play_audio", "buttons"));
      },
      onComplete: () => {
        this.interaction.enable();
      },
    }),
      createTween(this.meshIcons.material.uniforms.uShow, {
        to: { value: 1 },
        duration: 0.55,
        delay: e,
        ease: "none",
        onStart: () => {
          this.meshIcons.visible = !0;
        },
      }),
      events$1.emit("ui_sideicons_shown"));
  }
  hide(e = 0) {
    this.shown &&
      ((this.shown = !1),
      this.interaction.disable(),
      createTween(this.meshIcons.material.uniforms.uShow, {
        to: { value: 0 },
        duration: 0.3,
        delay: e,
        ease: "none",
        onComplete: () => {
          this.meshIcons.visible = !1;
        },
      }),
      createTween(this.mesh.material.uniforms.uShow, {
        to: { value: 0 },
        duration: 0.35,
        delay: e,
        ease: "none",
        onComplete: () => {
          this.mesh.visible = !1;
        },
      }),
      events$1.emit("ui_sideicons_hidden"));
  }
  hover(e) {
    if (e.action === "hover_out") return;
    const i = e.nodeIndex,
      s = this.mesh.geometry._animObjs[i],
      a = Math.random() * 22.34,
      o = Math.random() * 3.34,
      l = [];
    (i === 0 ? l.push(0) : i === 1 ? l.push(1, 2) : l.push(i + 1),
      createTween(s, {
        from: { hover: 0 },
        to: { hover: 1 },
        duration: 0.07,
        ease: "none",
        onStart: () => {
          (this.mesh.geometry.attributes.hover.setX(i, a),
            (this.mesh.geometry.attributes.hover.needsUpdate = !0),
            l.forEach((c) => {
              (this.meshIcons.__objs[c].scale
                .set(this.lastSize, this.lastSize, 1)
                .multiplyScalar(this.sizeIcons[c])
                .multiplyScalar(0.935),
                this.meshIcons.__objs[c].updateMatrix(),
                this.meshIcons.setMatrixAt(c, this.meshIcons.__objs[c].matrix));
            }));
        },
        onComplete: () => {
          (this.mesh.geometry.attributes.hover.setX(i, o),
            (this.mesh.geometry.attributes.hover.needsUpdate = !0),
            l.forEach((c) => {
              (this.meshIcons.__objs[c].scale
                .set(this.lastSize, this.lastSize, 1)
                .multiplyScalar(this.sizeIcons[c]),
                this.meshIcons.__objs[c].updateMatrix(),
                this.meshIcons.setMatrixAt(c, this.meshIcons.__objs[c].matrix));
            }));
        },
      }),
      createTween(s, {
        from: { scaleHover: 0 },
        to: { scaleHover: 1 },
        duration: 0.07,
        ease: "none",
        onStart: () => {
          (this.mesh.geometry.attributes.scaleHover.setX(i, 1.1),
            (this.mesh.geometry.attributes.scaleHover.needsUpdate = !0));
        },
        onComplete: () => {
          (this.mesh.geometry.attributes.scaleHover.setX(i, 1),
            (this.mesh.geometry.attributes.scaleHover.needsUpdate = !0));
        },
      }),
      events$1.emit("webgl_play_audio", "hover2"));
  }
  touch(e) {
    const i = e.nodeIndex,
      s = e.action === "touch_start",
      a = [];
    i === 0 ? a.push(0) : i === 1 ? a.push(1, 2) : a.push(i + 1);
    const o = this.mesh.geometry._animObjs[i];
    (createTween(o, {
      to: { scaleHover: 1 },
      duration: 0,
      ease: "none",
      onComplete: () => {
        const l = s;
        (this.mesh.geometry.attributes.scaleHover.setX(i, l ? 0.925 : 1),
          (this.mesh.geometry.attributes.scaleHover.needsUpdate = !0),
          a.forEach((c) => {
            (this.meshIcons.__objs[c].scale
              .set(this.lastSize, this.lastSize, 1)
              .multiplyScalar(this.sizeIcons[c])
              .multiplyScalar(l ? 0.9 : 1),
              this.meshIcons.__objs[c].updateMatrix(),
              this.meshIcons.setMatrixAt(c, this.meshIcons.__objs[c].matrix));
          }));
      },
    }),
      createTween(o, {
        to: { hover: 1 },
        duration: 0,
        ease: "none",
        onComplete: () => {
          (this.mesh.geometry.attributes.hover.setX(i, Math.random() * 43.23),
            (this.mesh.geometry.attributes.hover.needsUpdate = !0));
        },
      }),
      events$1.emit("webgl_play_audio", `click${s ? 2 : 3}`));
  }
  click(e) {
    const i = e.nodeIndex;
    i === 0
      ? events$1.emit("ui_quest_log_toggle")
      : i === 1
        ? events$1.emit("audio_mute_toggle")
        : i === 2
          ? events$1.emit("character_change_traits_show")
          : i === 3 && events$1.emit("ui_emojis_toggle");
  }
  resize() {
    const e = this.scene.mobile ? 45 : this.scene.small ? 65 : 70,
      i = client$1.screen.w - this.scene.marginLeft - 0.5 * e,
      s = this.scene.mobile ? 40 : this.scene.small ? 50 : 60;
    ((this.lastSize = e),
      _obj.position.set(i, -this.scene.marginTop - e * 0.5, 0),
      _obj.scale.set(e, e, 1),
      _obj.updateMatrix(),
      this.mesh.setMatrixAt(0, _obj.matrix));
    let a = this.domEls[0].style;
    ((a.width = `${_obj.scale.x}px`),
      (a.height = `${_obj.scale.y}px`),
      (a.left = `${_obj.position.x - 0.5 * _obj.scale.x}px`),
      (a.top = `${Math.abs(_obj.position.y) - 0.5 * _obj.scale.y}px`),
      this.meshIcons.__objs[0].position.copy(_obj.position),
      this.meshIcons.__objs[0].scale
        .copy(_obj.scale)
        .multiplyScalar(this.sizeIcons[0]),
      this.meshIcons.__objs[0].updateMatrix(),
      this.meshIcons.setMatrixAt(0, this.meshIcons.__objs[0].matrix));
    const o = -client$1.screen.h + this.scene.marginTop;
    for (let l = 1; l < this.geo.instanceCount; l++) {
      const c = 3 - l;
      (_obj.position.set(i, o + e * 0.5 + (e * 0.5 + s) * c, 0),
        _obj.scale.set(e, e, 1),
        _obj.updateMatrix(),
        this.mesh.setMatrixAt(l, _obj.matrix),
        (a = this.domEls[l].style),
        (a.left = `${_obj.position.x - 0.5 * _obj.scale.x}px`),
        (a.top = `${Math.abs(_obj.position.y) - 0.5 * _obj.scale.y}px`),
        (a.width = `${_obj.scale.x}px`),
        (a.height = `${_obj.scale.y}px`));
    }
    for (let l = 1; l < this.meshIcons._instanceInfo.length; l++) {
      const c = Math.min(2, 4 - l);
      (this.meshIcons.__objs[l].position.set(
        i,
        o + e * 0.5 + (e * 0.5 + s) * c,
        0,
      ),
        this.meshIcons.__objs[l].scale
          .set(e, e, 1)
          .multiplyScalar(this.sizeIcons[l]),
        this.meshIcons.__objs[l].updateMatrix(),
        this.meshIcons.setMatrixAt(l, this.meshIcons.__objs[l].matrix));
    }
    ((this.mesh.instanceMatrix.needsUpdate = !0),
      (this.meshIcons._matricesTexture.needsUpdate = !0),
      this.mesh.updateMatrix(),
      this.mesh.computeBoundingBox(),
      this.mesh.computeBoundingSphere(),
      this.meshIcons.updateMatrix());
  }
}
class title {
  constructor(e, i) {
    ((this.titles = e),
      (this.scene = e.scene),
      (this.globalUI = e.globalUI),
      (this.data = i),
      (this.font = "planet.font"),
      (this.ready = miscutils.deferred()),
      (this.shown = !1),
      this.init());
  }
  async init() {
    const [e, i] = await Promise.all([
      glyphLoader.loadTexture(this.font, "band"),
      glyphLoader.loadTexture(this.font, "curve"),
    ]);
    ((this.mesh = new meshText(
      {
        font: this.font,
        small: !1,
        text: this.data.text.toUpperCase(),
        size: 1,
        width: 5,
        letterSpacing: -0.05,
        lineHeight: 0.8,
        color: "#F8F8F8",
        align: "left",
        shadow: !0,
        shadowX: 0.04,
        shadowY: 0.04,
        shadowColor: "#647A87",
      },
      new ShaderMaterial({
        name: "zone",
        defines: {},
        userData: { hotReload: "titles" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          tCurve: { value: i },
          tBand: { value: e },
          uSeed: { value: Math.random() },
          tNoise: {
            value: textureLoader.load(
              "noise-simplex-layered-pixellated-highq.ktx2",
              "linearfilter-repeat",
            ),
          },
          uShow: { value: client$1.devScene ? 1 : 0 },
          uHide: { value: 0 },
        },
        vertexShader: `
                attribute vec3 centr;
                attribute vec2 textWeights;

                uniform float uShow;
                uniform float uHide;

                flat varying vec3 vCentr;

                ${globalUBO_default}
                ${falloff_default}
                ${rotate_default}
                ${slugvs_default}

                float hash11(float p) {
                    p = fract(p * .1031);
                    p *= p + 33.33;
                    p *= p + p;
                    return fract(p);
                }

                float hash13(vec3 p3) {
                    p3  = fract(p3 * .1031);
                    p3 += dot(p3, p3.zyx + 31.32);
                    return fract((p3.x + p3.y) * p3.z);
                }

                void main() {
                    vCentr = centr;
                    vec3 pos = SlugVS();

                    pos -= centr;
                    float rotSeed = hash11(centr.x + centr.y);
                    pos = rotateZ((rotSeed * 2.0 - 1.0) * 0.075) * pos;
                    pos += centr;

                    // animation
                    if (uShow < 1.0 || uHide > 0.0) {
                        float seed = fract(hash13(centr));
                        float steps = floor(2.0 + seed * 2.0);
                        pos -= centr;

                        // scale
                        float trShow = floor(pow(falloff(textWeights.x, 0.0, 1.0, 0.5, uShow), 2.0) * steps) / steps;
                        float trHide = 1.0 - floor(uHide * (steps + 1.0)) / (steps + 1.0);
                        pos *= trShow;
                        pos *= trHide;

                        // rotate doesn't fit very well the style

                        pos += centr;
                    }

                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                }
            `,
        fragmentShader: `
                uniform sampler2D tCurve;
                uniform usampler2D tBand;
                uniform sampler2D tNoise;
                uniform float uSeed;

                flat varying vec3 vCentr;

                ${globalUBO_default}
                ${slugfs_default}
                ${transformUV_default}

                void main() {
                    // animation
                    float seed = uSeed + vCentr.x;

                    vec2 uv = vTexCoord;

                    float steppedTime = floor(time * 7.0 * 0.45 * mix(fract(seed), 0.8, 1.0) + seed * 15.3423) / 7.0;
                    vec2 noiseUv = rotateUV(uv * 0.15, steppedTime);
                    vec2 n0 = texture(tNoise, noiseUv).rg * 2.0 - 1.0;
                    uv += n0 * 0.02;

                    vec4 color = RenderSlug(tCurve, tBand, uv, vColor, vBanding, vGlyph);

                    if (color.w * vColor.w < 0.0001) discard;

                    gl_FragColor = vec4(color.xyz, 1.0);
                }
            `,
        depthWrite: !1,
      }),
    )),
      (this.mesh.name = `Title: ${this.data.text}`),
      (this.mesh.frustumCulled = !1),
      (this.mesh.visible = !1),
      (this.mesh.renderOrder = -50),
      (this.mesh.matrixAutoUpdate = !1),
      (this.mesh.rotation.z = 0.05),
      await this.mesh.ready,
      this.titles.titlesCnt.add(this.mesh),
      this.ready.resolve());
  }
  show(e = 0) {
    ((this.shown = !0),
      createTween(this.mesh.material.uniforms.uHide, { to: { value: 0 } }),
      createTween(this.mesh.material.uniforms.uShow, {
        from: { value: 0 },
        to: { value: 1 },
        duration: 1.5,
        ease: "none",
        delay: e,
        onStart: () => {
          (events$1.emit("webgl_play_audio", "title"),
            (this.mesh.visible = !0));
        },
        onComplete: () => {
          this.hide(4);
        },
      }));
  }
  hide(e = 0) {
    this.shown &&
      (createTween(this.mesh.material.uniforms.uShow, { to: { value: 1 } }),
      createTween(this.mesh.material.uniforms.uHide, {
        to: { value: 1 },
        duration: 0.35,
        ease: "none",
        delay: e,
        onStart: () => {},
        onComplete: () => {
          ((this.shown = !1), (this.mesh.visible = !1));
        },
      }));
  }
  async resize() {
    const e = this.scene.mobile ? 55 : this.scene.small ? 85 : 110,
      i = this.scene.mobile ? 45 : this.scene.small ? 65 : 70,
      s = this.scene.mobile ? 20 : 40,
      a = this.scene.mobile ? 375 : this.scene.small ? 600 : 750,
      o = Math.min(client$1.screen.w, a) - this.scene.marginLeft * 2 - i - s;
    (await this.mesh.update({ size: e, width: o }),
      this.mesh.position.set(
        this.scene.marginLeft,
        -client$1.screen.height + this.mesh.size.y + this.scene.marginTop * 1.5,
        0,
      ),
      this.mesh.updateMatrix());
  }
}
const _v0 = new Vector3();
class zoneTitles {
  constructor(e) {
    ((this.scene = e),
      (this.globalUI = e.globalUI),
      (this.ready = miscutils.deferred()),
      (this.titles = []),
      (this.titlesData = {
        square: {
          text: "Main Square",
          sphere: new Sphere(new Vector3(25.1548, 11.1266, 2.25704), 8.75),
        },
        factory: {
          text: "Capital Corp.",
          sphere: new Sphere(new Vector3(-7.82486, 4.19171, -29.304), 18.45),
        },
        falls: {
          text: "Smelly Falls",
          sphere: new Sphere(new Vector3(8.09011, -13.7658, -12.4145), 10),
        },
        redhouse: {
          text: "Red Cliff House",
          sphere: new Sphere(new Vector3(-14.4395, -6.11889, 27.0498), 9),
        },
        forest: {
          text: "The Forest",
          sphere: new Sphere(new Vector3(-8.84153, -19.1808, 2.54687), 13),
        },
        graveyard: {
          text: "Lucero Graveyard",
          sphere: new Sphere(new Vector3(27.7006, -14.1946, 13.4392), 8),
        },
        cave: {
          text: "Man's Cave",
          sphere: new Sphere(new Vector3(-21.7063, -6.80204, 6.28998), 5),
        },
        temple: {
          text: "Mountain Temple",
          sphere: new Sphere(new Vector3(-10.1549, 34.7748, -3.82302), 8),
        },
        beach: {
          text: "Scully's Beach",
          sphere: new Sphere(new Vector3(-13.1445, 15.572, -1.75282), 8),
        },
      }),
      (this.prevZone = null),
      (this.currentZone = null),
      this.init());
  }
  async init() {
    ((this.titlesCnt = new Group()),
      (this.titlesCnt.name = "zone titles"),
      (this.titlesCnt.matrixAutoUpdate = !1),
      this.scene.add(this.titlesCnt));
    const e = [];
    (Object.keys(this.titlesData).forEach((i) => {
      const s = new title(this, { name: i, ...this.titlesData[i] });
      (this.titles.push(s), e.push(s.ready));
    }),
      await Promise.all(e),
      this.resize(),
      events$1.on(
        "character_broadcast_position",
        this.checkPlayerPosition,
        this,
      ),
      events$1.on("character_change_traits_shown", this.hideAll, this),
      events$1.on("npc_dialog_shown", this.hideAll, this),
      events$1.on("ui_emojis_toggle", this.hideAll, this),
      events$1.on("end_screen_show", this.hideAll, this),
      this.ready.resolve());
  }
  checkPlayerPosition(e) {
    _v0.fromArray(e);
    let i = null,
      s = -1;
    const a = Object.keys(this.titlesData);
    for (let o = 0; o < a.length; o++) {
      const l = a[o],
        c = this.titlesData[l].sphere;
      if (c.center.distanceTo(_v0) < c.radius) {
        ((i = l), (s = o));
        break;
      }
    }
    if (i !== this.currentZone) {
      const o = i !== this.prevZone;
      if (((this.prevZone = this.currentZone), (this.currentZone = i), o)) {
        const l = this.hideAll() ? 0.25 : 0;
        (events$1.emit("ui_zone_title_show"), this.titles[s].show(l));
      }
    }
  }
  hideAll() {
    let e = !1;
    return (
      this.titles.forEach((i) => {
        i.shown && (i.hide(), (e = !0));
      }),
      e
    );
  }
  resize() {
    this.titles.forEach((e) => e.resize());
  }
}
class textbox$1 {
  constructor(e) {
    ((this.dialog = e),
      (this.ready = miscutils.deferred()),
      (this.lastVoice = "male1"),
      (this.questVolume = { value: 0 }),
      (this.font = "UglyDave-Alternates-optimized.font"),
      this.init());
  }
  async init() {
    const e = this.dialog.scene.squareGeo3;
    ((this.bg = new Mesh(
      e,
      new ShaderMaterial({
        userData: { hotReload: "textbox-bg" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          uColor: { value: new Color("#F8F8F8") },
          uColorShadow: { value: new Color("#647A87") },
          uSeed: { value: Math.random() },
          uShow: { value: client$1.devScene ? 1 : 0 },
          uShadowOffset: { value: 5.5 },
        },
        vertexShader: `
                attribute int side;
                attribute int vertid;

                ${globalUBO_default}
                ${matrixutils_default}
                ${falloff_default}

                uniform float uSeed;
                uniform float uShow;
                uniform float uShadowOffset;
                uniform vec3 uColor;
                uniform vec3 uColorShadow;

                varying vec2 vUv;
                flat varying vec3 vColor;

                void main() {
                    vec3 localPos = position;

                    float steps = 4.0;
                    float scaleShowStepped = floor(uShow * steps) / steps;

                    float vertSeed = fract(uSeed * 533.32 + float(vertid) * 210.67644 + scaleShowStepped * 34.5435);
                    float offset = (vertSeed * 2.0 - 1.0) * 0.02;
                    vec3 dir = normalize(vec3(position.xy, 0.0));
                    localPos += dir * offset;

                    vec4 pos = vec4(localPos * scaleShowStepped, 1.0);
                    vec4 wPos = modelMatrix * pos;

                    vUv = uv;
                    vColor = uColor;

                    if (scaleShowStepped > 0.0) {
                        if (side == 1) { // backdrop shadow
                            wPos.xy += uShadowOffset * vec2(1.0, -1.0);
                            vColor = uColorShadow;
                        } else if (side == 2) { // inside to prevent outlines due to color changes
                            wPos.xy -= (uv * 2.0 - 1.0) * step(0.01, uShow) * vec2(9.0, 20.0) + vec2(0.0, 5.0); // px inward
                            vColor = -uColor;
                            // vColor = uColor * 0.3; // debug
                        }
                    }

                    gl_Position = projectionMatrix * viewMatrix * wPos;
                }
            `,
        fragmentShader: `
                varying vec2 vUv;
                flat varying vec3 vColor;

                void main() {
                    gl_FragColor = vec4(vColor, 1.0);
                }
            `,
        depthWrite: !1,
        depthTest: !1,
      }),
    )),
      (this.bg.name = "text bg"),
      (this.bg.frustumCulled = !1),
      (this.bg.renderOrder = -10),
      (this.bg.visible = !1),
      (this.bg.matrixAutoUpdate = !1));
    const [i, s] = await Promise.all([
      glyphLoader.loadTexture(this.font, "band"),
      glyphLoader.loadTexture(this.font, "curve"),
    ]);
    ((this.text = new meshText(
      {
        font: this.font,
        small: !1,
        text: "hi, how are you doing? i was wondering if you would mind delivering this letter to my brother.".toUpperCase(),
        size: 1,
        width: 27,
        letterSpacing: -0.05,
        lineHeight: 1.1,
        color: "#0f0f0f",
        align: "left",
      },
      new ShaderMaterial({
        name: "textbox text",
        defines: { SLUG_WEIGHT: 1 },
        userData: { hotReload: "texbox text" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          tCurve: { value: s },
          tBand: { value: i },
          uSeed: { value: Math.random() },
          uShow: { value: 1 },
          uHide: { value: 0 },
        },
        vertexShader: `
                attribute vec3 centr;
                attribute vec2 textWeights;

                uniform float uShow;
                uniform float uHide;

                flat varying vec3 vCentr;

                ${globalUBO_default}
                ${falloff_default}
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
                    if (uShow < 1.0 || uHide > 0.0) {
                        // show
                        float stepsShow = floor(3.0 + seed * 2.0);
                        float trShow = floor(falloff(textWeights.y, 0.0, 1.0, 0.1, uShow) * stepsShow) / stepsShow;
                        vTexCoord += vec2(0.0, 1.0) * (1.0 - trShow);

                        // hide
                        float stepsHide = floor(2.0 + seed * 2.0);
                        float trHide = 1.0 - floor(uHide * (stepsHide + 1.0)) / (stepsHide + 1.0);
                        pos -= centr;
                        pos *= trHide;
                        pos += centr;
                    }

                    // wiggle
                    float steppedTime = floor(time * 1.6 * mix(fract(seed), 0.8, 1.0) + seed * 15.3423) / 7.0;
                    vec2 offset = (hash23(centr + vec3(steppedTime, 0.0, 0.0)) * 2.0 - 1.0) * 0.5;
                    pos.xy += offset;

                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                }
            `,
        fragmentShader: `
                uniform sampler2D tCurve;
                uniform usampler2D tBand;

                flat varying vec3 vCentr;

                ${globalUBO_default}
                ${slugfs_default}
                ${transformUV_default}

                void main() {

                    vec2 uv = vTexCoord;
                    vec4 color = RenderSlug(tCurve, tBand, uv, vColor, vBanding, vGlyph);

                    // skip outline
                    gl_FragColor = vec4(-color.xyz, color.w * vColor.w);
                }
            `,
        transparent: !0,
        depthWrite: !1,
      }),
    )),
      (this.text.name = "Textbox Text"),
      (this.text.frustumCulled = !1),
      (this.text.rederOrder = -5),
      (this.text.visible = !1),
      (this.text.matrixAutoUpdate = !1),
      await this.text.ready,
      this.dialog.dialogCnt.add(this.bg),
      this.dialog.dialogCnt.add(this.text),
      this.ready.resolve());
  }
  show(e = 0, i = "#ffffff", s, a = "male1") {
    ((this.lastVoice = a),
      (this.bg.visible = !1),
      (this.text.visible = !1),
      (this.bg.material.uniforms.uSeed.value = Math.random()),
      createTween(this.bg.material.uniforms.uShow, {
        from: { value: 0 },
        to: { value: 1 },
        duration: 0.35,
        ease: "none",
        delay: e,
        onStart: () => {
          this.bg.visible = !0;
        },
      }));
    const o = meshText.getTextWithoutTags(s).length * (1 / 35);
    (createTween(this.text.material.uniforms.uHide, { to: { value: 0 } }),
      createTween(this.text.material.uniforms.uShow, {
        from: { value: 0 },
        to: { value: 1 },
        duration: o,
        ease: "none",
        delay: e + 0.35,
        onStart: () => {
          ((this.text.visible = !0), this.playDialogue(!0));
        },
        onComplete: () => {
          this.playDialogue(!1);
        },
      }));
  }
  hide(e = 0) {
    (createTween(this.text.material.uniforms.uHide, {
      to: { value: 1 },
      duration: 0.05,
      ease: "none",
      delay: e,
      onComplete: () => {
        this.text.visible = !1;
      },
    }),
      createTween(this.bg.material.uniforms.uShow, {
        from: { value: 1 },
        to: { value: 0 },
        duration: 0.15,
        ease: "none",
        delay: e + 0.05,
        onComplete: () => {
          this.bg.visible = !1;
        },
      }),
      this.playDialogue(!1));
  }
  playDialogue(e = !0) {
    var i, s;
    if (this.lastVoice === "quest")
      createTween(this.questVolume, {
        to: { value: e ? 1 : 0 },
        duration: 0.25,
        onUpdate: () => {
          events$1.emit(
            "webgl_set_audio_volume",
            "dialogue-quest",
            this.questVolume.value * 0.075,
          );
        },
      });
    else {
      const a = `dialogue-${this.lastVoice}`,
        o =
          (i = this.dialog.globalUI.controller) == null
            ? void 0
            : i.planetScene;
      if (!o || !o.npcs) return;
      const l = this.dialog.npcIDShowing;
      if (!l) return;
      const c = o.npcs.find((h) => h.mesh._id === l);
      if (!c || !((s = c.mesh) != null && s.isWorldNPC)) return;
      e
        ? events$1.emit("webgl_play_positional", a, c.mesh)
        : events$1.emit("webgl_stop_positional", a, c.mesh);
    }
  }
  async update(e = "placeholder text") {
    (this.text.setText(e.toUpperCase(), !1), await this.resize());
  }
  async resize() {
    const e = this.dialog.scene,
      i = e.marginTop * 1.35,
      s = e.mobile ? 50 : 60,
      a = e.mobile ? 20 : 45,
      o = e.mobile ? 46 : 60,
      l = e.mobile ? 30 : 40,
      c = e.mobile ? 18 : e.small ? 24 : 26,
      h = Math.min(client$1.screen.w, 820) - a * 2 - s * 2,
      d = e.mobile ? -0.02 : -0.05;
    await this.text.update({ size: c, width: h, letterSpacing: d });
    const p = this.text.size.x,
      f = this.text.size.y,
      _ = h + a * 2,
      x = f + o + l,
      b = -client$1.screen.height + i,
      T = e.mobile ? 30 : e.small ? 25 : 20;
    (this.bg.scale.set(_, x, 1),
      this.bg.position.set(client$1.screen.width * 0.5, b + x * 0.5 + T, 0),
      this.text.position.set(
        client$1.screen.width * 0.5 - p * 0.5,
        b + f + l + T,
        0,
      ),
      this.bg.updateMatrix(),
      this.text.updateMatrix());
  }
}
const _c0$2 = new Color();
class titlebox$1 {
  constructor(e) {
    ((this.dialog = e),
      (this.ready = miscutils.deferred()),
      (this.defaultColor = new Color("#66BDE6")),
      (this.color = this.defaultColor.clone()),
      (this.font = "heading.font"),
      this.init());
  }
  async init() {
    const e = this.dialog.scene.squareGeo3;
    ((this.bg = new Mesh(
      e,
      new ShaderMaterial({
        userData: { hotReload: "titlebox-bg" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          uColor: { value: new Color("#66BDE6") },
          uColorShadow: { value: new Color("#488BAA") },
          uSeed: { value: Math.random() },
          uShow: { value: client$1.devScene ? 1 : 0 },
          uShadowOffset: { value: 5.5 },
        },
        vertexShader: `
                attribute int side;
                attribute int vertid;

                ${globalUBO_default}
                ${matrixutils_default}
                ${falloff_default}

                uniform float uSeed;
                uniform float uShow;
                uniform float uShadowOffset;
                uniform vec3 uColor;
                uniform vec3 uColorShadow;

                varying vec2 vUv;
                flat varying vec3 vColor;

                void main() {
                    vec3 localPos = position;

                    float steps = 4.0;
                    float scaleShowStepped = floor(uShow * steps) / steps;

                    float vertSeed = fract(uSeed * 72.32 + float(vertid) * 36.223 + scaleShowStepped * 62.543);
                    float offset = (vertSeed * 2.0 - 1.0) * 0.02;
                    vec3 dir = normalize(vec3(position.xy, 0.0));
                    localPos += dir * offset;

                    vec4 pos = vec4(localPos * scaleShowStepped, 1.0);
                    vec4 wPos = modelMatrix * pos;

                    vUv = uv;
                    vColor = uColor;

                    if (scaleShowStepped > 0.0) {
                        if (side == 1) { // backdrop shadow
                            wPos.xy += uShadowOffset * vec2(1.0, -1.0);
                            vColor = uColorShadow;
                        } else if (side == 2) { // inside to prevent outlines due to color changes
                            wPos.xy -= (uv * 2.0 - 1.0) * step(0.01, uShow) * 5.0; // px inward
                            vColor = -uColor;
                            //vColor = uColor * 0.3; // debug
                        }
                    }

                    gl_Position = projectionMatrix * viewMatrix * wPos;
                }
            `,
        fragmentShader: `
                varying vec2 vUv;
                flat varying vec3 vColor;

                void main() {
                    gl_FragColor = vec4(vColor, 1.0);
                }
            `,
        depthWrite: !1,
        depthTest: !1,
      }),
    )),
      (this.bg.name = "title bg"),
      (this.bg.frustumCulled = !1),
      (this.bg.renderOrder = -2),
      (this.bg.visible = !1),
      (this.bg.matrixAutoUpdate = !1));
    const [i, s] = await Promise.all([
      glyphLoader.loadTexture(this.font, "band"),
      glyphLoader.loadTexture(this.font, "curve"),
    ]);
    ((this.text = new meshText(
      {
        font: this.font,
        small: !1,
        text: "office worker".toUpperCase(),
        size: 1,
        width: 20,
        letterSpacing: 0,
        lineHeight: 1.1,
        color: "#ffffff",
        align: "left",
        shadow: !0,
        shadowX: 0.08,
        shadowY: 0.08,
        shadowColor: "#0f0f0f",
      },
      new ShaderMaterial({
        name: "title text",
        defines: {},
        userData: { hotReload: "title text" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          tCurve: { value: s },
          tBand: { value: i },
          uSeed: { value: Math.random() },
          uShow: { value: 1 },
          uHide: { value: 0 },
        },
        vertexShader: `
                attribute vec3 centr;
                attribute vec2 textWeights;

                uniform float uShow;
                uniform float uHide;

                flat varying vec3 vCentr;

                ${globalUBO_default}
                ${falloff_default}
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
                    if (uShow < 1.0 || uHide > 0.0) {
                        // show
                        float stepsShow = floor(3.0 + seed * 2.0);
                        float trShow = floor(falloff(textWeights.y, 0.0, 1.0, 1.5, uShow) * stepsShow) / stepsShow;
                        vTexCoord += vec2(0.0, 1.0) * (1.0 - trShow);

                        // hide
                        float stepsHide = floor(2.0 + seed * 2.0);
                        float trHide = 1.0 - floor(uHide * (stepsHide + 1.0)) / (stepsHide + 1.0);
                        pos -= centr;
                        pos *= trShow;
                        pos *= trHide;
                        pos += centr;
                    }

                    // wiggle
                    float steppedTime = floor(time * 1.6 * mix(fract(seed), 0.8, 1.0) + seed * 15.3423) / 7.0;
                    vec2 offset = (hash23(centr + vec3(steppedTime, 0.0, 0.0)) * 2.0 - 1.0) * 0.5;
                    pos.xy += offset;

                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                }
            `,
        fragmentShader: `
                uniform sampler2D tCurve;
                uniform usampler2D tBand;

                flat varying vec3 vCentr;

                ${globalUBO_default}
                ${slugfs_default}
                ${transformUV_default}

                void main() {
                    // animation

                    vec2 uv = vTexCoord;
                    vec4 color = RenderSlug(tCurve, tBand, uv, vColor, vBanding, vGlyph);

                    // skip outline
                    gl_FragColor = vec4(-color.xyz, color.w * vColor.w);
                }
            `,
        transparent: !0,
        depthWrite: !1,
      }),
    )),
      (this.text.name = "title text"),
      (this.text.frustumCulled = !1),
      (this.text.rederOrder = -1),
      (this.text.visible = !1),
      (this.text.matrixAutoUpdate = !1),
      await this.text.ready,
      this.dialog.dialogCnt.add(this.bg),
      this.dialog.dialogCnt.add(this.text),
      this.updateColors(),
      this.ready.resolve());
  }
  updateColors(e = null) {
    (e ? this.color.setStyle(e) : this.color.copy(this.defaultColor),
      _c0$2.copy(this.color).offsetHSL(0, -0.3, -0.2),
      this.bg.material.uniforms.uColor.value.copy(this.color),
      this.bg.material.uniforms.uColorShadow.value.copy(_c0$2));
  }
  show(e = 0, i = null, s) {
    ((this.bg.visible = !1),
      (this.text.visible = !1),
      this.updateColors(i),
      (this.bg.material.uniforms.uSeed.value = Math.random()),
      createTween(this.bg.material.uniforms.uShow, {
        from: { value: 0 },
        to: { value: 1 },
        duration: 0.35,
        ease: "none",
        delay: e,
        onStart: () => {
          this.bg.visible = !0;
        },
      }),
      createTween(this.text.material.uniforms.uHide, { to: { value: 0 } }),
      createTween(this.text.material.uniforms.uShow, {
        from: { value: 0 },
        to: { value: 1 },
        duration: 0.35,
        ease: "none",
        delay: e + 0.25,
        onStart: () => {
          this.text.visible = !0;
        },
      }));
  }
  hide(e = 0) {
    (createTween(this.text.material.uniforms.uHide, {
      to: { value: 1 },
      duration: 0.05,
      ease: "none",
      delay: e,
      onComplete: () => {
        this.text.visible = !1;
      },
    }),
      createTween(this.bg.material.uniforms.uShow, {
        from: { value: 1 },
        to: { value: 0 },
        duration: 0.1,
        ease: "none",
        delay: e + 0.05,
        onComplete: () => {
          this.bg.visible = !1;
        },
      }));
  }
  async update(e = "placeholder title") {
    (this.text.setText(e.toUpperCase(), !1), await this.resize());
  }
  async resize() {
    const e = this.dialog.scene,
      i = this.dialog.textBox,
      s = e.mobile ? 15 : 25,
      a = e.mobile ? 20 : 30,
      o = e.mobile ? 18 : 22,
      l = e.mobile ? 20 : 25,
      c = e.mobile ? 25 : e.small ? 30 : 35,
      h = i.bg.scale.x - a * 2 + s,
      d = e.mobile ? -0.005 : -0.01;
    await this.text.update({ size: c, width: h, letterSpacing: d });
    const p = this.text.size.x + a * 2,
      f = this.text.size.y + this.text.topAlign + o + l;
    (this.bg.scale.set(p, f, 1),
      this.bg.position.set(
        i.bg.position.x - i.bg.scale.x * 0.5 + p * 0.5 - s,
        i.bg.position.y + i.bg.scale.y * 0.5 + f * 0.5 - 10,
        0,
      ),
      this.text.position.set(
        this.bg.position.x - this.bg.scale.x * 0.5 + a,
        this.bg.position.y - this.bg.scale.y * 0.5 + this.text.size.y + l,
        0,
      ),
      this.bg.updateMatrix(),
      this.text.updateMatrix());
  }
}
const _c0$1 = new Color();
class arrowbox {
  constructor(e) {
    ((this.dialog = e),
      (this.ready = miscutils.deferred()),
      (this.defaultColor = new Color("#66BDE6")),
      (this.color = this.defaultColor.clone()),
      (this.anims = { hover: 0, scaleHover: 0 }),
      (this.font = "UglyDave-Alternates-optimized.font"),
      this.init());
  }
  async init() {
    const e = this.dialog.scene.squareGeo2;
    ((this.bg = new Mesh(
      e,
      new ShaderMaterial({
        userData: { hotReload: "arrowbox-bg" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          uColor: { value: new Color("#F8F8F8") },
          uColorShadow: { value: new Color("#647A87") },
          uSeed: { value: Math.random() },
          uShow: { value: client$1.devScene ? 1 : 0 },
          uShadowOffset: { value: 5.5 },
          uScaleHover: { value: 1 },
        },
        vertexShader: `
                attribute int side;
                attribute int vertid;

                ${globalUBO_default}
                ${matrixutils_default}
                ${falloff_default}

                uniform float uSeed;
                uniform float uShow;
                uniform float uShadowOffset;
                uniform vec3 uColor;
                uniform vec3 uColorShadow;
                uniform float uScaleHover;

                varying vec2 vUv;
                flat varying vec3 vColor;

                void main() {
                    vUv = uv;
                    vColor = uColor;

                    vec3 localPos = position;

                    float steps = 4.0;
                    float scaleShowStepped = floor(uShow * steps) / steps;

                    float vertSeed = fract(uSeed * 533.32 + float(vertid) * 210.67644 + scaleShowStepped * 34.5435);
                    float offset = (vertSeed * 2.0 - 1.0) * 0.065;
                    vec3 dir = normalize(vec3(position.xy, 0.0));
                    localPos += dir * offset;

                    localPos.xy *= uScaleHover * scaleShowStepped;
                    localPos = (modelMatrix * vec4(localPos, 1.0)).xyz;

                    if (scaleShowStepped > 0.0) {
                        if (side == 1) { // backdrop shadow
                            float offsetScale = uScaleHover == 1.0 ? 1.0 : 0.4;
                            localPos.xy += uShadowOffset * vec2(1.0, -1.0) * offsetScale;
                            vColor = uColorShadow;
                        }
                    }

                    gl_Position = projectionMatrix * viewMatrix * vec4(localPos, 1.0);
                }
            `,
        fragmentShader: `
                varying vec2 vUv;
                flat varying vec3 vColor;

                void main() {
                    gl_FragColor = vec4(vColor, 2.0);
                }
            `,
        depthWrite: !1,
        depthTest: !1,
      }),
    )),
      (this.bg.name = "arrow bg"),
      (this.bg.frustumCulled = !1),
      (this.bg.renderOrder = -10),
      (this.bg.visible = !1),
      (this.bg.matrixAutoUpdate = !1));
    const [i, s, a] = await Promise.all([
      glyphLoader.loadTexture("ui/arrow.icon", "band"),
      glyphLoader.loadTexture("ui/arrow.icon", "curve"),
      glyphLoader.loadGeometry("ui/arrow.icon", { size: 1 }),
    ]);
    ((this.arrow = new Mesh(
      a,
      new ShaderMaterial({
        uniformsGroups: [global$1.UBO],
        uniforms: {
          tCurve: { value: s },
          tBand: { value: i },
          uHover: { value: 1 },
          uShow: { value: client$1.devScene ? 1 : 0 },
          uColor: { value: this.defaultColor.clone() },
        },
        vertexShader: `
                uniform float uHover;
                uniform float uShow;

                ${globalUBO_default}
                ${falloff_default}
                ${slugvs_default}

                varying vec2 vUv;

                void main() {
                    vUv = uv;

                    float showStepped = floor(uShow * 2.0) / 2.0;
                    vec3 pos = SlugVS() * vec3(vec2(uHover), 1.0) * showStepped;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                }
            `,
        fragmentShader: `
                varying vec2 vUv;

                ${slugfs_default}

                uniform sampler2D tCurve;
                uniform usampler2D tBand;
                uniform vec3 uColor;

                void main() {
                    vec4 color = RenderSlug(tCurve, tBand, vTexCoord, vColor, vBanding, vGlyph);

                    if (color.w * vColor.w < 0.001) discard;

                    gl_FragColor = vec4(uColor, 1.0);
                }
            `,
        depthWrite: !1,
        depthTest: !1,
        transparent: !1,
      }),
    )),
      (this.arrow.name = "arrow icon"),
      (this.arrow.frustumCulled = !1),
      (this.arrow.renderOrder = -5),
      (this.arrow.visible = !1),
      (this.arrow.matrixAutoUpdate = !1),
      (this.domEl = document.createElement("div")),
      (this.domEl.className = "dialog-button"),
      (this.domEl.style.cssText =
        "position: absolute;user-select: none;touch-action: none;"),
      this.dialog.scene.globalUI.domContainer.appendChild(this.domEl),
      (this.interaction = new domInteraction({
        nodes: [this.domEl],
        hoverCursor: !0,
        onHover: this.hover.bind(this),
        onTouch: this.touch.bind(this),
        onClick: this.click.bind(this),
      })),
      this.dialog.dialogCnt.add(this.bg),
      this.dialog.dialogCnt.add(this.arrow),
      this.updateColors(),
      this.ready.resolve());
  }
  updateColors(e = null) {
    (e ? this.color.setStyle(e) : this.color.copy(this.defaultColor),
      _c0$1.copy(this.color).offsetHSL(0, -0.3, -0.2),
      this.arrow.material.uniforms.uColor.value.copy(this.color));
  }
  hover(e) {
    if (e.action !== "hover_in") return;
    const i = Math.random() * 22.34,
      s = Math.random() * 3.34;
    (createTween(this.anims, {
      from: { hover: 0 },
      to: { hover: 1 },
      duration: 0.07,
      ease: "none",
      onStart: () => {
        ((this.bg.material.uniforms.uSeed.value = i),
          (this.arrow.material.uniforms.uHover.value = 0.935));
      },
      onComplete: () => {
        ((this.bg.material.uniforms.uSeed.value = s),
          (this.arrow.material.uniforms.uHover.value = 1));
      },
    }),
      createTween(this.anims, {
        from: { scaleHover: 0 },
        to: { scaleHover: 1 },
        duration: 0.07,
        ease: "none",
        onStart: () => {
          this.bg.material.uniforms.uScaleHover.value = 1.1;
        },
        onComplete: () => {
          this.bg.material.uniforms.uScaleHover.value = 1;
        },
      }),
      events$1.emit("webgl_play_audio", "hover2"));
  }
  touch(e) {
    const i = e.action === "touch_start";
    (createTween(this.anims, {
      to: { scaleHover: 1 },
      duration: 0,
      ease: "none",
      onComplete: () => {
        ((this.bg.material.uniforms.uScaleHover.value = i ? 0.925 : 1),
          (this.arrow.material.uniforms.uHover.value = i ? 0.9 : 1));
      },
    }),
      createTween(this.anims, {
        to: { hover: 1 },
        duration: 0,
        ease: "none",
        onComplete: () => {
          this.bg.material.uniforms.uSeed.value = Math.random() * 43.23;
        },
      }),
      events$1.emit("webgl_play_audio", `click${i ? 2 : 3}`));
  }
  click() {
    this.dialog.npcIDShowing !== null && this.dialog.clickArrow();
  }
  show(e = 0, i = null) {
    ((this.bg.visible = !1),
      (this.arrow.visible = !1),
      this.updateColors(i),
      (this.bg.material.uniforms.uScaleHover.value = 1),
      (this.arrow.material.uniforms.uHover.value = 1),
      (this.bg.material.uniforms.uSeed.value = Math.random()),
      createTween(this.bg.material.uniforms.uShow, {
        from: { value: 0 },
        to: { value: 1 },
        duration: 0.3,
        ease: "none",
        delay: e,
        onStart: () => {
          this.bg.visible = !0;
        },
        onComplete: () => {
          this.interaction.enable();
        },
      }),
      createTween(this.arrow.material.uniforms.uShow, {
        from: { value: 0 },
        to: { value: 1 },
        duration: 0.2,
        ease: "none",
        delay: e + 0.05,
        onStart: () => {
          this.arrow.visible = !0;
        },
      }));
  }
  hide(e = 0) {
    (this.interaction.disable(),
      createTween(this.arrow.material.uniforms.uShow, {
        to: { value: 0 },
        duration: 0.05,
        ease: "none",
        delay: e,
        onComplete: () => {
          this.arrow.visible = !1;
        },
      }),
      createTween(this.bg.material.uniforms.uShow, {
        from: { value: 1 },
        to: { value: 0 },
        duration: 0.1,
        ease: "none",
        delay: e,
        onComplete: () => {
          this.bg.visible = !1;
        },
      }));
  }
  update() {
    this.resize();
  }
  resize() {
    const e = this.dialog.scene,
      i = this.dialog.textBox,
      s = e.mobile ? 25 : e.small ? 20 : 30,
      a = e.mobile ? 30 : e.small ? 40 : 50,
      o = e.mobile ? 50 : e.small ? 65 : 80;
    (this.bg.scale.set(o, o, 1),
      this.bg.position.set(
        i.bg.position.x + i.bg.scale.x * 0.5 - o * 0.5 + s,
        i.bg.position.y - i.bg.scale.y * 0.5 + o * 0.5 - a,
        0,
      ));
    const l = this.domEl.style;
    ((l.width = `${this.bg.scale.x}px`),
      (l.height = `${this.bg.scale.y}px`),
      (l.left = `${this.bg.position.x - 0.5 * this.bg.scale.x}px`),
      (l.top = `${Math.abs(this.bg.position.y) - 0.5 * this.bg.scale.y}px`),
      this.arrow.scale.set(o * 0.6, o * 0.6, 1),
      this.arrow.position.copy(this.bg.position),
      (this.arrow.position.x += this.arrow.scale.x * 0.075),
      this.bg.updateMatrix(),
      this.arrow.updateMatrix());
  }
}
class dialogBox {
  constructor(e) {
    ((this.scene = e),
      (this.globalUI = e.globalUI),
      (this.ready = miscutils.deferred()),
      (this.shown = !1),
      (this.displayed = !1),
      (this.npcIDShowing = null),
      (this.npcIDLast = null),
      (this.isKeyTouching = !1),
      this.init());
  }
  async init() {
    ((this.dialogCnt = new Group()),
      (this.dialogCnt.name = "dialog box"),
      (this.dialogCnt.matrixAutoUpdate = !1),
      this.scene.add(this.dialogCnt),
      (this.textBox = new textbox$1(this)),
      (this.titleBox = new titlebox$1(this)),
      (this.arrowBox = new arrowbox(this)),
      await Promise.all([
        this.textBox.ready,
        this.titleBox.ready,
        this.arrowBox.ready,
      ]),
      this.generateTexts(),
      events$1.on("npc_dialog_open", this.show, this),
      events$1.on("npc_dialog_close", this.hide, this),
      events$1.on("keydown", this.onKey, this),
      events$1.on("keyup", this.onKey, this),
      events$1.on("npc_dialog_finished", this.hideFinal, this),
      events$1.on("npc_dialog_interrupted", this.hideFinal, this),
      this.ready.resolve());
  }
  show(e, i, s, a) {
    if (a.bubblesEnabled) return;
    ((this.shown = !0), (this.npcIDShowing = e), (this.npcIDLast = e));
    const o = `${(s == null ? void 0 : s.name) || "Unnamed NPC"}`,
      l = i || "No dialog text provided",
      c = (s == null ? void 0 : s.color) || "#ffffff",
      h = (s == null ? void 0 : s.voice) || "male1";
    (this.generateTexts(o, l).then(() => {
      this.shown &&
        ((this.displayed = !0),
        this.titleBox.show(0, c, o),
        this.textBox.show(0.1, c, l, h),
        this.arrowBox.show(0.3, c, l),
        this.globalUI.playBoxAudio(0.3));
    }),
      events$1.emit("npc_dialog_shown", e));
  }
  hide(e) {
    !this.shown ||
      this.npcIDShowing !== e ||
      (this.arrowBox.hide(0),
      this.textBox.hide(0),
      this.titleBox.hide(0),
      this.globalUI.playBoxAudio(0.1),
      (this.shown = !1),
      (this.displayed = !1),
      (this.npcIDShowing = null),
      (this.isKeyTouching = !1));
  }
  hideFinal(e) {
    this.npcIDLast === e &&
      ((this.npcIDLast = null), events$1.emit("npc_dialog_hidden", e));
  }
  async generateTexts(
    e = "placeholder title",
    i = "hi, how are you doing? i was wondering if you would mind delivering this letter to my brother.",
  ) {
    (await this.textBox.update(i),
      await Promise.all([this.titleBox.update(e), this.arrowBox.update()]));
  }
  onKey(e) {
    if (!this.displayed || !this.shown || this.npcIDShowing === null) return;
    const i = e.code === "Escape",
      s = e.code === "Space" || e.code === "KeyE";
    if (!(!i && !s))
      if (e.type === "keydown") {
        if (i) events$1.emit("npc_force_close_dialog", this.npcIDShowing);
        else if (s) {
          if (
            this.textBox.bg.material.uniforms.uShow.value < 0.8 ||
            !this.textBox.text.visible ||
            this.textBox.text.material.uniforms.uHide.value > 0
          )
            return;
          this.textBox.text.material.uniforms.uShow.value < 1
            ? this.forceEndText()
            : this.isKeyTouching ||
              ((this.isKeyTouching = !0),
              this.arrowBox.touch({ action: "touch_start" }));
        }
      } else
        s &&
          this.isKeyTouching &&
          (this.arrowBox.touch({ action: "touch_end" }), this.arrowBox.click());
  }
  forceEndText() {
    createTween(this.textBox.text.material.uniforms.uShow, {
      to: { value: 1 },
      duration: 0,
      onStart: () => {
        this.textBox.text.visible = !0;
      },
      onComplete: () => {
        this.textBox.playDialogue(!1);
      },
    });
  }
  clickArrow() {
    this.textBox.text.material.uniforms.uShow.value < 1
      ? this.forceEndText()
      : events$1.emit("npc_force_next_dialog", this.npcIDShowing);
  }
  resize() {
    this.textBox.resize().then(() => {
      (this.titleBox.resize(), this.arrowBox.resize());
    });
  }
}
class textbox {
  constructor(e) {
    ((this.dialog = e),
      (this.ready = miscutils.deferred()),
      (this.volumes = { dialogue: 0 }),
      (this.font = "UglyDave-Alternates-optimized.font"),
      (this.icon = "ui/cross.icon"),
      (this.iconAspect = 1),
      this.init());
  }
  async init() {
    const e = this.dialog.scene.squareGeo3;
    ((this.bg = new Mesh(
      e,
      new ShaderMaterial({
        userData: { hotReload: "questbox-bg" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          uColor: { value: new Color("#F8F8F8") },
          uColorShadow: { value: new Color("#647A87") },
          uSeed: { value: Math.random() },
          uShow: { value: client$1.devScene ? 1 : 0 },
          uShadowOffset: { value: 5.5 },
          uTextAdjust: { value: new Vector4() },
        },
        vertexShader: `
                attribute int side;
                attribute int vertid;

                ${globalUBO_default}
                ${matrixutils_default}
                ${falloff_default}

                uniform float uSeed;
                uniform float uShow;
                uniform float uShadowOffset;
                uniform vec3 uColor;
                uniform vec3 uColorShadow;
                uniform vec4 uTextAdjust;

                varying vec2 vUv;
                flat varying vec3 vColor;

                void main() {
                    vec3 localPos = position;

                    float steps = 4.0;
                    float scaleShowStepped = floor(uShow * steps) / steps;

                    float vertSeed = fract(uSeed * 533.32 + float(vertid) * 210.67644 + scaleShowStepped * 34.5435);
                    float offset = (vertSeed * 2.0 - 1.0) * 0.02;
                    vec3 dir = normalize(vec3(position.xy, 0.0));
                    localPos += dir * offset;

                    vec4 pos = vec4(localPos * scaleShowStepped, 1.0);
                    vec4 wPos = modelMatrix * pos;

                    vUv = uv;
                    vColor = uColor;

                    if (scaleShowStepped > 0.0) {
                        if (side == 1) { // backdrop shadow
                            wPos.xy += uShadowOffset * vec2(1.0, -1.0);
                            vColor = uColorShadow;
                        } else if (side == 2) { // inside to prevent outlines due to color changes
                            vec4 uAdjust = uTextAdjust * uShow;

                            if (uv.x < 0.5) wPos.x += uAdjust.x;
                            else wPos.x -= uAdjust.y;
                            if (uv.y < 0.5) wPos.y += uAdjust.z;
                            else wPos.y -= uAdjust.w;
                            wPos.y -= 6.0;

                            vColor = -uColor;
                            // vColor = uColor * 0.3; // debug
                        }
                    }

                    gl_Position = projectionMatrix * viewMatrix * wPos;
                }
            `,
        fragmentShader: `
                varying vec2 vUv;
                flat varying vec3 vColor;

                void main() {
                    gl_FragColor = vec4(vColor, 1.0);
                }
            `,
        depthWrite: !1,
        depthTest: !1,
      }),
    )),
      (this.bg.name = "text bg"),
      (this.bg.frustumCulled = !1),
      (this.bg.renderOrder = -10),
      (this.bg.visible = !!client$1.devScene),
      (this.bg.matrixAutoUpdate = !1));
    const [i, s, a, o, l] = await Promise.all([
      glyphLoader.loadTexture(this.font, "band"),
      glyphLoader.loadTexture(this.font, "curve"),
      glyphLoader.loadTexture(this.icon, "band"),
      glyphLoader.loadTexture(this.icon, "curve"),
      glyphLoader.loadGeometry(this.icon, { size: 1 }),
    ]);
    ((this.text = new meshText(
      {
        font: this.font,
        small: !1,
        text: "GO BACK TO THE MAN IN THE CAVE AND DELIVER THE CLOTHES".toUpperCase(),
        size: 1,
        width: 27,
        letterSpacing: -0.05,
        lineHeight: 1.1,
        color: "#0f0f0f",
        align: "left",
      },
      new ShaderMaterial({
        name: "textbox text",
        defines: { SLUG_WEIGHT: 1 },
        userData: { hotReload: "texbox text" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          tCurve: { value: s },
          tBand: { value: i },
          uSeed: { value: Math.random() },
          uShow: { value: 1 },
          uHide: { value: 0 },
        },
        vertexShader: `
                attribute vec3 centr;
                attribute vec2 textWeights;

                uniform float uShow;
                uniform float uHide;

                flat varying vec3 vCentr;

                ${globalUBO_default}
                ${falloff_default}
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
                    if (uShow < 1.0 || uHide > 0.0) {
                        // show
                        float stepsShow = floor(3.0 + seed * 2.0);
                        float trShow = floor(falloff(textWeights.y, 0.0, 1.0, 0.1, uShow) * stepsShow) / stepsShow;
                        vTexCoord += vec2(0.0, 1.0) * (1.0 - trShow);

                        // hide
                        float stepsHide = floor(2.0 + seed * 2.0);
                        float trHide = 1.0 - floor(uHide * (stepsHide + 1.0)) / (stepsHide + 1.0);
                        pos -= centr;
                        pos *= trHide;
                        pos += centr;
                    }

                    // wiggle
                    float steppedTime = floor(time * 1.6 * mix(fract(seed), 0.8, 1.0) + seed * 15.3423) / 7.0;
                    vec2 offset = (hash23(centr + vec3(steppedTime, 0.0, 0.0)) * 2.0 - 1.0) * 0.5;
                    pos.xy += offset;

                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                }
            `,
        fragmentShader: `
                uniform sampler2D tCurve;
                uniform usampler2D tBand;

                flat varying vec3 vCentr;

                ${globalUBO_default}
                ${slugfs_default}
                ${transformUV_default}

                void main() {

                    vec2 uv = vTexCoord;
                    vec4 color = RenderSlug(tCurve, tBand, uv, vColor, vBanding, vGlyph);

                    // skip outline
                    gl_FragColor = vec4(-color.xyz, color.w * vColor.w);
                }
            `,
        transparent: !0,
        depthWrite: !1,
      }),
    )),
      (this.text.name = "Textbox Text"),
      (this.text.frustumCulled = !1),
      (this.text.rederOrder = -5),
      (this.text.visible = !!client$1.devScene),
      (this.text.matrixAutoUpdate = !1),
      await this.text.ready,
      (this.iconMesh = new Mesh(
        l,
        new ShaderMaterial({
          name: "quest-icon",
          uniformsGroups: [global$1.UBO],
          uniforms: {
            uShow: { value: client$1.devScene ? 1 : 0 },
            uSeed: { value: Math.random() },
            uColor: { value: new Color("#FFFFFF") },
            uOverwriteColor: { value: !1 },
            tBand: { value: a },
            tCurve: { value: o },
          },
          vertexShader: `
                uniform float uShow;
                uniform float uSeed;
                uniform vec3 uColor;
                uniform bool uOverwriteColor;

                varying vec2 vUv;

                ${globalUBO_default}
                ${slugvs_default}
                ${falloff_default}
                ${rotate_default}

                float hash11(float p) {
                    p = fract(p * .1031);
                    p *= p + 33.33;
                    p *= p + p;
                    return fract(p);
                }

                void main() {
                    vUv = uv;
                    vec3 pos = SlugVS();

                    float rot = floor((time * 0.5 + uSeed * 34.23) * 7.0) / 7.0;
                    float angle = 0.03;
                    pos *= rotateZ(mix(-angle, angle, hash11(rot)));

                    float scaleShow = uShow;
                    float steps = floor(2.0 + fract(uSeed * 54.35452) * 3.0);
                    float scaleShowStepped = floor(scaleShow * steps) / steps;
                    pos *= scaleShowStepped;

                    if (uOverwriteColor) vColor.rgb = uColor;

                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                }
            `,
          fragmentShader: `
                uniform sampler2D tCurve;
                uniform usampler2D tBand;

                ${slugfs_default}

                varying vec2 vUv;

                void main() {
                    vec4 color = RenderSlug(tCurve, tBand, vTexCoord, vColor, vBanding, vGlyph);

                    if (color.w * vColor.w < 0.001) discard;

                    gl_FragColor = vec4(color.rgb, 1.0);
                }
            `,
        }),
      )),
      (this.iconMesh.name = "quest icon"),
      (this.iconMesh.frustumCulled = !1),
      (this.iconMesh.visible = !!client$1.devScene),
      (this.iconMesh.renderOrder = -4),
      (this.iconMesh.matrixAutoUpdate = !1),
      this.dialog.questCnt.add(this.bg),
      this.dialog.questCnt.add(this.text),
      this.dialog.questCnt.add(this.iconMesh),
      this.ready.resolve());
  }
  async update(e = "placeholder text", i = "ui/cross.icon") {
    (this.text.setText(e.toUpperCase(), !1), (this.icon = i));
    const [s, a, o] = await Promise.all([
      glyphLoader.loadTexture(this.icon, "band"),
      glyphLoader.loadTexture(this.icon, "curve"),
      glyphLoader.loadGeometry(this.icon, { size: 1 }),
    ]);
    (this.iconMesh.geometry.dispose(),
      (this.iconMesh.geometry = o),
      (this.iconAspect =
        Math.abs(o.boundingBox.max.x - o.boundingBox.min.x) /
        Math.abs(o.boundingBox.max.y - o.boundingBox.min.y)),
      (this.iconMesh.material.uniforms.tBand.value = s),
      (this.iconMesh.material.uniforms.tCurve.value = a),
      await this.resize());
  }
  show(e = 0, i = !1, s) {
    ((this.bg.visible = !1),
      (this.text.visible = !1),
      (this.iconMesh.visible = !1));
    const a = typeof i == "string";
    ((this.iconMesh.material.uniforms.uOverwriteColor.value = a),
      a && this.iconMesh.material.uniforms.uColor.value.setStyle(i),
      (this.bg.material.uniforms.uSeed.value = Math.random()),
      createTween(this.bg.material.uniforms.uShow, {
        from: { value: 0 },
        to: { value: 1 },
        duration: 0.35,
        ease: "none",
        delay: e,
        onStart: () => {
          this.bg.visible = !0;
        },
      }));
    const o = meshText.getTextWithoutTags(s).length * (1 / 45);
    (createTween(this.text.material.uniforms.uHide, { to: { value: 0 } }),
      createTween(this.text.material.uniforms.uShow, {
        from: { value: 0 },
        to: { value: 1 },
        duration: o,
        ease: "none",
        delay: e + 0.35,
        onStart: () => {
          ((this.text.visible = !0), this.playDialogue(!0));
        },
        onComplete: () => {
          this.playDialogue(!1);
        },
      }),
      (this.iconMesh.material.uniforms.uSeed.value = Math.random()),
      createTween(this.iconMesh.material.uniforms.uShow, {
        from: { value: 0 },
        to: { value: 1 },
        duration: 0.2,
        ease: "none",
        delay: e + 0.35,
        onStart: () => {
          this.iconMesh.visible = !0;
        },
      }));
  }
  hide() {
    (createTween(this.text.material.uniforms.uHide, {
      to: { value: 1 },
      duration: 0.05,
      ease: "none",
      delay: 0,
      onComplete: () => {
        this.text.visible = !1;
      },
    }),
      createTween(this.iconMesh.material.uniforms.uShow, {
        to: { value: 0 },
        duration: 0.05,
        ease: "none",
        delay: 0,
        onStart: () => {
          this.iconMesh.visible = !1;
        },
      }),
      createTween(this.bg.material.uniforms.uShow, {
        to: { value: 0 },
        duration: 0.15,
        ease: "none",
        delay: 0.05,
        onComplete: () => {
          this.bg.visible = !1;
        },
      }),
      this.playDialogue(!1));
  }
  playDialogue(e = !0) {
    createTween(this.volumes, {
      to: { dialogue: e ? 1 : 0 },
      duration: 0.25,
      onUpdate: () => {
        events$1.emit(
          "webgl_set_audio_volume",
          "dialogue-quest",
          this.volumes.dialogue * 0.075,
        );
      },
    });
  }
  async resize() {
    const e = this.dialog.scene,
      i = e.marginTop * 1.25,
      s = e.mobile ? 25 : 30,
      a = e.mobile ? 20 : 25,
      o = (e.mobile, 40),
      l = e.mobile ? 20 : 25,
      c = e.mobile ? 45 : e.small ? 65 : 70,
      d = Math.min(450, client$1.screen.width - s * 2 - e.marginLeft - c),
      p = e.mobile ? 15 : 25,
      f = d - a * 2 - p,
      _ = f * 0.25,
      x = f - _,
      b = e.mobile ? 17 : e.small ? 23 : 25,
      T = e.mobile ? -0.02 : -0.05;
    await this.text.update({ size: b, width: x, letterSpacing: T });
    const M = client$1.screen.width * 0.5 - e.marginLeft - c - s,
      w = Math.max(0, d * 0.5 - M),
      D = Math.max(this.text.size.y, _),
      R = D + o + l,
      P = -client$1.screen.height + i;
    (this.bg.scale.set(d, R, 1),
      this.bg.position.set(client$1.screen.width * 0.5 - w, P + R * 0.5, 0));
    const U = this.iconAspect > 1 ? _ / this.iconAspect : _;
    (this.iconMesh.scale.set(U, U, 1),
      this.iconMesh.position.set(
        this.bg.position.x - d * 0.5 + a + _ * 0.5,
        this.bg.position.y,
        0,
      ),
      this.text.position.set(
        this.iconMesh.position.x + _ * 0.5 + p,
        P + R - o - (D - this.text.size.y) * 0.5,
        0,
      ),
      this.bg.material.uniforms.uTextAdjust.value.set(
        a + _ + p * 0.5,
        a,
        l,
        o - this.text.topAlign,
      ),
      this.bg.updateMatrix(),
      this.text.updateMatrix(),
      this.iconMesh.updateMatrix());
  }
}
const _c0 = new Color();
class titlebox {
  constructor(e) {
    ((this.dialog = e),
      (this.ready = miscutils.deferred()),
      (this.defaultColor = new Color("#66BDE6")),
      (this.color = this.defaultColor.clone()),
      (this.font = "heading.font"),
      this.init());
  }
  async init() {
    const e = this.dialog.scene.squareGeo3;
    ((this.bg = new Mesh(
      e,
      new ShaderMaterial({
        userData: { hotReload: "titlebox-bg" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          uColor: { value: new Color("#66BDE6") },
          uColorShadow: { value: new Color("#488BAA") },
          uSeed: { value: Math.random() },
          uShow: { value: client$1.devScene ? 1 : 0 },
          uShadowOffset: { value: 5.5 },
        },
        vertexShader: `
                attribute int side;
                attribute int vertid;

                ${globalUBO_default}
                ${matrixutils_default}
                ${falloff_default}

                uniform float uSeed;
                uniform float uShow;
                uniform float uShadowOffset;
                uniform vec3 uColor;
                uniform vec3 uColorShadow;

                varying vec2 vUv;
                flat varying vec3 vColor;

                void main() {
                    vec3 localPos = position;

                    float steps = 4.0;
                    float scaleShowStepped = floor(uShow * steps) / steps;

                    float vertSeed = fract(uSeed * 72.32 + float(vertid) * 36.223 + scaleShowStepped * 62.543);
                    float offset = (vertSeed * 2.0 - 1.0) * 0.02;
                    vec3 dir = normalize(vec3(position.xy, 0.0));
                    localPos += dir * offset;

                    vec4 pos = vec4(localPos * scaleShowStepped, 1.0);
                    vec4 wPos = modelMatrix * pos;

                    vUv = uv;
                    vColor = uColor;

                    if (scaleShowStepped > 0.0) {
                        if (side == 1) { // backdrop shadow
                            wPos.xy += uShadowOffset * vec2(1.0, -1.0);
                            vColor = uColorShadow;
                        } else if (side == 2) { // inside to prevent outlines due to color changes
                            wPos.xy -= (uv * 2.0 - 1.0) * step(0.01, uShow) * 5.0; // px inward
                            vColor = -uColor;
                            //vColor = uColor * 0.3; // debug
                        }
                    }

                    gl_Position = projectionMatrix * viewMatrix * wPos;
                }
            `,
        fragmentShader: `
                varying vec2 vUv;
                flat varying vec3 vColor;

                void main() {
                    gl_FragColor = vec4(vColor, 1.0);
                }
            `,
        depthWrite: !1,
        depthTest: !1,
      }),
    )),
      (this.bg.name = "quest title bg"),
      (this.bg.frustumCulled = !1),
      (this.bg.renderOrder = -2),
      (this.bg.visible = !!client$1.devScene),
      (this.bg.matrixAutoUpdate = !1));
    const [i, s] = await Promise.all([
      glyphLoader.loadTexture(this.font, "band"),
      glyphLoader.loadTexture(this.font, "curve"),
    ]);
    ((this.text = new meshText(
      {
        font: this.font,
        small: !1,
        text: "office worker".toUpperCase(),
        size: 1,
        width: 20,
        letterSpacing: 0,
        lineHeight: 1.1,
        color: "#ffffff",
        align: "left",
        shadow: !0,
        shadowX: 0.08,
        shadowY: 0.08,
        shadowColor: "#0f0f0f",
      },
      new ShaderMaterial({
        name: "quest title text",
        defines: {},
        userData: { hotReload: "quest title text" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          tCurve: { value: s },
          tBand: { value: i },
          uSeed: { value: Math.random() },
          uShow: { value: 1 },
          uHide: { value: 0 },
        },
        vertexShader: `
                attribute vec3 centr;
                attribute vec2 textWeights;

                uniform float uShow;
                uniform float uHide;

                flat varying vec3 vCentr;

                ${globalUBO_default}
                ${falloff_default}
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
                    if (uShow < 1.0 || uHide > 0.0) {
                        // show
                        float stepsShow = floor(3.0 + seed * 2.0);
                        float trShow = floor(falloff(textWeights.y, 0.0, 1.0, 1.5, uShow) * stepsShow) / stepsShow;
                        vTexCoord += vec2(0.0, 1.0) * (1.0 - trShow);

                        // hide
                        float stepsHide = floor(2.0 + seed * 2.0);
                        float trHide = 1.0 - floor(uHide * (stepsHide + 1.0)) / (stepsHide + 1.0);
                        pos -= centr;
                        pos *= trShow;
                        pos *= trHide;
                        pos += centr;
                    }

                    // wiggle
                    float steppedTime = floor(time * 1.6 * mix(fract(seed), 0.8, 1.0) + seed * 15.3423) / 7.0;
                    vec2 offset = (hash23(centr + vec3(steppedTime, 0.0, 0.0)) * 2.0 - 1.0) * 0.5;
                    pos.xy += offset;

                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                }
            `,
        fragmentShader: `
                uniform sampler2D tCurve;
                uniform usampler2D tBand;

                flat varying vec3 vCentr;

                ${globalUBO_default}
                ${slugfs_default}
                ${transformUV_default}

                void main() {
                    // animation

                    vec2 uv = vTexCoord;
                    vec4 color = RenderSlug(tCurve, tBand, uv, vColor, vBanding, vGlyph);

                    // skip outline
                    gl_FragColor = vec4(-color.xyz, color.w * vColor.w);
                }
            `,
        transparent: !0,
        depthWrite: !1,
      }),
    )),
      (this.text.name = "quest title text"),
      (this.text.frustumCulled = !1),
      (this.text.rederOrder = -1),
      (this.text.visible = !!client$1.devScene),
      (this.text.matrixAutoUpdate = !1),
      await this.text.ready,
      this.dialog.questCnt.add(this.bg),
      this.dialog.questCnt.add(this.text),
      this.updateColors(),
      this.ready.resolve());
  }
  updateColors(e = null) {
    (e ? this.color.setStyle(e) : this.color.copy(this.defaultColor),
      _c0.copy(this.color).offsetHSL(0, -0.3, -0.2),
      this.bg.material.uniforms.uColor.value.copy(this.color),
      this.bg.material.uniforms.uColorShadow.value.copy(_c0));
  }
  show(e = 0, i = null, s) {
    ((this.bg.visible = !1),
      (this.text.visible = !1),
      this.updateColors(i),
      (this.bg.material.uniforms.uSeed.value = Math.random()),
      createTween(this.bg.material.uniforms.uShow, {
        from: { value: 0 },
        to: { value: 1 },
        duration: 0.35,
        ease: "none",
        delay: e,
        onStart: () => {
          this.bg.visible = !0;
        },
      }),
      createTween(this.text.material.uniforms.uHide, { to: { value: 0 } }),
      createTween(this.text.material.uniforms.uShow, {
        from: { value: 0 },
        to: { value: 1 },
        duration: 0.35,
        ease: "none",
        delay: e + 0.25,
        onStart: () => {
          this.text.visible = !0;
        },
      }));
  }
  hide(e = 0) {
    (createTween(this.text.material.uniforms.uHide, {
      to: { value: 1 },
      duration: 0.05,
      ease: "none",
      delay: e,
      onComplete: () => {
        this.text.visible = !1;
      },
    }),
      createTween(this.bg.material.uniforms.uShow, {
        from: { value: 1 },
        to: { value: 0 },
        duration: 0.1,
        ease: "none",
        delay: e + 0.05,
        onComplete: () => {
          this.bg.visible = !1;
        },
      }));
  }
  async update(e = "next up") {
    (this.text.setText(e.toUpperCase(), !1), await this.resize());
  }
  async resize() {
    const e = this.dialog.scene,
      i = this.dialog.textBox,
      s = e.mobile ? 15 : 25,
      a = e.mobile ? 20 : 30,
      o = e.mobile ? 11 : 15,
      l = e.mobile ? 15 : 22,
      c = e.mobile ? 25 : 30,
      h = i.bg.scale.x - a * 2 + s,
      d = e.mobile ? -0.005 : -0.01;
    await this.text.update({ size: c, width: h, letterSpacing: d });
    const p = this.text.size.x + a * 2,
      f = this.text.size.y + this.text.topAlign + o + l;
    (this.bg.scale.set(p, f, 1),
      this.bg.position.set(
        i.bg.position.x - i.bg.scale.x * 0.5 + p * 0.5 - s,
        i.bg.position.y + i.bg.scale.y * 0.5 + f * 0.5 - 10,
        0,
      ),
      this.text.position.set(
        this.bg.position.x - this.bg.scale.x * 0.5 + a,
        this.bg.position.y - this.bg.scale.y * 0.5 + this.text.size.y + l,
        0,
      ),
      this.bg.updateMatrix(),
      this.text.updateMatrix());
  }
}
class questBox {
  constructor(e) {
    ((this.scene = e),
      (this.globalUI = e.globalUI),
      (this.ready = miscutils.deferred()),
      (this.shown = !1),
      (this.displayed = !1),
      (this.timeout = null),
      this.init());
  }
  async init() {
    ((this.questCnt = new Group()),
      (this.questCnt.name = "quest box"),
      (this.questCnt.matrixAutoUpdate = !1),
      this.scene.add(this.questCnt),
      (this.textBox = new textbox(this)),
      (this.titleBox = new titlebox(this)),
      await Promise.all([this.textBox.ready, this.titleBox.ready]),
      this.generateTexts(),
      events$1.on("character_change_traits_shown", this.hide, this),
      events$1.on("npc_dialog_shown", this.hide, this),
      events$1.on("ui_emojis_toggle", this.hide, this),
      events$1.on("end_screen_show", this.hide, this),
      events$1.on("quest_box_display_after_step", this.display, this),
      this.ready.resolve());
  }
  display(e, i, s, a, o = !1) {
    (this.shown && this.hide(),
      clearTimeout(this.timeout),
      (this.timeout = setTimeout(() => {
        this.show(e, i, s, a, o);
      }, 500)));
  }
  show(e, i, s, a, o) {
    this.shown = !0;
    const l = `${e || "next up"}`,
      c = s || "No quest text provided",
      h = i || "ui/sidebuttons/poo.icon",
      d = a || "#f5fdff";
    this.generateTexts(l, h, c).then(() => {
      if (!this.shown) return;
      this.displayed = !0;
      const p = o ? d : !1;
      (this.titleBox.show(0, d, l),
        this.textBox.show(0.1, p, c),
        this.globalUI.playBoxAudio(0.5),
        clearTimeout(this.timeout),
        (this.timeout = setTimeout(() => {
          this.hide();
        }, 6 * 1e3)));
    });
  }
  hide(e) {
    this.shown &&
      (clearTimeout(this.timeout),
      (this.shown = !1),
      (this.displayed = !1),
      this.textBox.hide(0),
      this.titleBox.hide(0),
      this.globalUI.playBoxAudio(0.1));
  }
  async generateTexts(
    e = "next up",
    i = "ui/sidebuttons/poo.icon",
    s = "GO BACK TO THE MAN IN THE CAVE AND DELIVER THE CLOTHES",
  ) {
    (await this.textBox.update(s, i),
      await Promise.all([this.titleBox.update(e)]));
  }
  resize() {
    this.textBox.resize().then(() => {
      this.titleBox.resize();
    });
  }
}
class dot {
  constructor(e) {
    ((this.scene = e), (this.shown = !1), this.init());
  }
  init() {
    ((this.mesh = new Mesh(
      new PlaneGeometry(1, 1),
      new ShaderMaterial({
        uniforms: {
          uColor: { value: new Color("#d85656") },
          uShow: { value: client$1.devScene ? 1 : 0 },
          uSideShow: { value: client$1.devScene ? 1 : 0 },
        },
        vertexShader: `
                varying vec2 vUv;

                uniform float uShow;
                uniform float uSideShow;

                void main() {
                    vUv = uv;

                    float show = uShow * uSideShow;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position * vec3(vec2(show), 1.0), 1.0);
                }
            `,
        fragmentShader: `
                varying vec2 vUv;

                uniform vec3 uColor;

                void main() {
                    if (length(vUv - 0.5) > 0.5) discard;

                    gl_FragColor = vec4(uColor, 1.0);
                }
            `,
        depthWrite: !1,
        depthTest: !1,
      }),
    )),
      (this.mesh.frustumCulled = !1),
      (this.mesh.name = "Checklist Red Dot"),
      (this.mesh.renderOrder = 100),
      (this.mesh.visible = !!client$1.devScene),
      (this.mesh.matrixAutoUpdate = !1),
      this.scene.add(this.mesh),
      (this.shown = this.mesh.visible),
      events$1.on("ui_sideicons_hidden", this.sideHide, this),
      events$1.on("ui_sideicons_shown", this.sideShow, this));
  }
  sideShow() {
    createTween(this.mesh.material.uniforms.uSideShow, {
      to: { value: 1 },
      duration: 0.1,
      delay: 0.4,
    });
  }
  sideHide() {
    createTween(this.mesh.material.uniforms.uSideShow, {
      to: { value: 0 },
      duration: 0.1,
      delay: 0.2,
    });
  }
  show() {
    this.shown ||
      ((this.shown = !0),
      createTween(this.mesh.material.uniforms.uShow, {
        to: { value: 1 },
        duration: 0.3,
        delay: 1,
        onStart: () => {
          this.mesh.visible = !0;
        },
      }));
  }
  hide() {
    this.shown &&
      ((this.shown = !1),
      createTween(this.mesh.material.uniforms.uShow, {
        to: { value: 0 },
        duration: 0.2,
        onComplete: () => {
          this.mesh.visible = !1;
        },
      }));
  }
}
class checkList {
  constructor(e) {
    ((this.scene = e),
      (this.ready = miscutils.deferred()),
      (this.font = "UglyDave-Alternates-optimized.font"),
      (this.currentSize = 1),
      (this.shown = !1),
      (this.enabledColor = new Color("#0f0f0f")),
      (this.disabledColor = new Color("#6D6D6D")),
      this.init());
  }
  async init() {
    this.dot = new dot(this.scene);
    const e = this.scene.squareGeo3;
    ((this.bg = new Mesh(
      e,
      new ShaderMaterial({
        userData: { hotReload: "checklist-bg" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          uColor: { value: new Color("#F8F8F8") },
          uColorShadow: { value: new Color("#647A87") },
          uSeed: { value: Math.random() },
          uShow: { value: client$1.devScene ? 1 : 0 },
          uShadowOffset: { value: 5.5 },
        },
        vertexShader: `
                attribute int side;
                attribute int vertid;

                ${globalUBO_default}
                ${matrixutils_default}
                ${falloff_default}

                uniform float uSeed;
                uniform float uShow;
                uniform float uShadowOffset;
                uniform vec3 uColor;
                uniform vec3 uColorShadow;

                varying vec2 vUv;
                flat varying vec3 vColor;

                void main() {
                    vec3 localPos = position;

                    float steps = 4.0;
                    float scaleShowStepped = floor(uShow * steps) / steps;

                    float vertSeed = fract(uSeed * 54.32 + float(vertid) * 12.645 + scaleShowStepped * 34.5435);
                    float offset = (vertSeed * 2.0 - 1.0) * 0.02;
                    vec3 dir = normalize(vec3(position.xy, 0.0));
                    localPos += dir * offset;
                    localPos.xy -= 0.5;

                    vec4 pos = vec4(localPos * scaleShowStepped, 1.0);
                    vec4 wPos = modelMatrix * pos;

                    vUv = uv;
                    vColor = uColor;

                    if (scaleShowStepped > 0.0) {
                        if (side == 1) { // backdrop shadow
                            wPos.xy += uShadowOffset * vec2(1.0, -1.0);
                            vColor = uColorShadow;
                        } else if (side == 2) { // inside to prevent outlines due to color changes
                            wPos.xy -= (uv * 2.0 - 1.0) * step(0.01, uShow) * vec2(10.0, 10.0); // px inward
                            vColor = -uColor;
                            // vColor = uColor * 0.3; // debug
                        }
                    }

                    gl_Position = projectionMatrix * viewMatrix * wPos;
                }
            `,
        fragmentShader: `
                varying vec2 vUv;
                flat varying vec3 vColor;

                void main() {
                    gl_FragColor = vec4(vColor, 1.0);
                }
            `,
        depthWrite: !1,
        depthTest: !1,
      }),
    )),
      (this.bg.name = "checklist bg"),
      (this.bg.frustumCulled = !1),
      (this.bg.renderOrder = -10),
      (this.bg.visible = !1),
      (this.bg.matrixAutoUpdate = !1));
    const [i, s] = await Promise.all([
      glyphLoader.loadTexture(this.font, "band"),
      glyphLoader.loadTexture(this.font, "curve"),
    ]);
    ((this.text = new meshText(
      {
        font: this.font,
        small: !1,
        text: "placeholder".toUpperCase(),
        size: 1,
        width: 27,
        letterSpacing: -0.05,
        lineHeight: 1.1,
        color: `#${this.enabledColor.getHexString()}`,
        align: "left",
      },
      new ShaderMaterial({
        name: "checklist-text",
        defines: { SLUG_WEIGHT: 1 },
        userData: { hotReload: "texbox text" },
        uniformsGroups: [global$1.UBO],
        uniforms: {
          tCurve: { value: s },
          tBand: { value: i },
          uSeed: { value: Math.random() },
          uShow: { value: 1 },
          uHide: { value: 0 },
        },
        vertexShader: `
                attribute vec3 centr;
                attribute vec2 textWeights;

                uniform float uShow;
                uniform float uHide;

                flat varying vec3 vCentr;

                ${globalUBO_default}
                ${falloff_default}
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
                    if (uShow < 1.0 || uHide > 0.0) {
                        // show
                        float stepsShow = floor(3.0 + seed * 2.0);
                        float trShow = floor(falloff(textWeights.y, 0.0, 1.0, 0.1, uShow) * stepsShow) / stepsShow;
                        vTexCoord += vec2(0.0, 1.0) * (1.0 - trShow);

                        // hide
                        float stepsHide = floor(2.0 + seed * 2.0);
                        float trHide = 1.0 - floor(uHide * (stepsHide + 1.0)) / (stepsHide + 1.0);
                        pos -= centr;
                        pos *= trHide;
                        pos += centr;
                    }

                    // wiggle
                    float steppedTime = floor(time * 1.6 * mix(fract(seed), 0.8, 1.0) + seed * 15.3423) / 7.0;
                    vec2 offset = (hash23(centr + vec3(steppedTime, 0.0, 0.0)) * 2.0 - 1.0) * 0.5;
                    pos.xy += offset;

                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                }
            `,
        fragmentShader: `
                uniform sampler2D tCurve;
                uniform usampler2D tBand;

                flat varying vec3 vCentr;

                ${globalUBO_default}
                ${slugfs_default}
                ${transformUV_default}

                void main() {
                    vec2 uv = vTexCoord;
                    vec4 color = RenderSlug(tCurve, tBand, uv, vColor, vBanding, vGlyph);

                    // skip outline
                    gl_FragColor = vec4(-color.xyz, color.w * vColor.w);
                }
            `,
        transparent: !0,
        depthWrite: !1,
      }),
    )),
      (this.text.name = "Checklist Text"),
      (this.text.frustumCulled = !1),
      (this.text.rederOrder = -5),
      (this.text.visible = !1),
      (this.text.matrixAutoUpdate = !1),
      await this.text.ready,
      this.buildText(),
      (this.domBg = document.createElement("div")),
      (this.domBg.className = "checklist-bg"),
      (this.domBg.style.cssText =
        "position: absolute;user-select: none;touch-action: none;pointer-events: none;"),
      this.scene.globalUI.domContainer.appendChild(this.domBg),
      this.scene.add(this.bg),
      this.scene.add(this.text),
      events$1.on("ui_quest_log_toggle", this.toggle, this),
      events$1.on("character_change_traits_shown", this.hide, this),
      events$1.on("npc_dialog_shown", this.hide, this),
      events$1.on("ui_emojis_toggle", this.hide, this),
      events$1.on("touch_click", this.hide, this),
      events$1.on("end_screen_show", this.hide, this),
      events$1.on("quest_info_checklist_update", this.update, this),
      this.ready.resolve());
  }
  toggle() {
    this.shown ? this.hide() : (this.show(), this.dot.hide());
  }
  show(e = 0) {
    this.shown ||
      ((this.shown = !0),
      (this.bg.visible = !1),
      (this.text.visible = !1),
      (this.bg.material.uniforms.uSeed.value = Math.random()),
      createTween(this.bg.material.uniforms.uShow, {
        from: { value: 0 },
        to: { value: 1 },
        duration: 0.2,
        ease: "none",
        delay: e,
        onStart: () => {
          ((this.bg.visible = !0), (this.domBg.style.pointerEvents = ""));
        },
      }),
      createTween(this.text.material.uniforms.uHide, { to: { value: 0 } }),
      createTween(this.text.material.uniforms.uShow, {
        from: { value: 0 },
        to: { value: 1 },
        duration: 0.2,
        ease: "none",
        delay: e + 0.2,
        onStart: () => {
          this.text.visible = !0;
        },
      }),
      events$1.emit("webgl_play_audio", "open-box2"),
      events$1.emit("webgl_play_audio", "open-box-checklist"));
  }
  hide() {
    this.shown &&
      ((this.shown = !1),
      createTween(this.text.material.uniforms.uHide, {
        to: { value: 1 },
        duration: 0.05,
        ease: "none",
        delay: 0,
        onComplete: () => {
          this.text.visible = !1;
        },
      }),
      createTween(this.bg.material.uniforms.uShow, {
        from: { value: 1 },
        to: { value: 0 },
        duration: 0.15,
        ease: "none",
        delay: 0.05,
        onComplete: () => {
          ((this.bg.visible = !1), (this.domBg.style.pointerEvents = "none"));
        },
      }),
      events$1.emit("webgl_play_audio", "open-box1"));
  }
  update(e = !1, i = !1) {
    (i ? this.dot.hide() : e && this.dot.show(),
      this.buildText(),
      this.resize());
  }
  buildText() {
    const e = Object.keys(QUESTINFO).every((s) =>
      QUESTINFO[s].steps.every((o) => o === !1),
    );
    let i = `CHECKLIST:

`;
    (Object.keys(QUESTINFO).forEach((s, a) => {
      const o = QUESTINFO[s],
        l = o.steps.reduce((f, _) => f + (_ === !0 ? 1 : 0), 0),
        c = l > 0,
        h = l === o.steps.length;
      let d = "",
        p = "";
      (!e &&
        (!c || h) &&
        ((d += "{#"),
        (p += "{#"),
        c ||
          ((d += `colorf(${this.disabledColor.r},${this.disabledColor.g},${this.disabledColor.b},1);`),
          (p += `colorf(${this.enabledColor.r},${this.enabledColor.g},${this.enabledColor.b},1);`)),
        h && ((d += "strike(true);"), (p += "strike(false);")),
        (d += "}"),
        (p += "}")),
        (i += `${d}${a + 1}. ${o.text} (${l}/${o.steps.length})${p}`),
        a < Object.keys(QUESTINFO).length - 1 &&
          (i += `{#size(${(this.currentSize * 0.75).toFixed(2)})}

{#size(${this.currentSize.toFixed(2)})}`));
    }),
      this.text.setText(i));
  }
  async resize() {
    const e = this.scene,
      i = e.marginTop,
      s = e.marginLeft,
      a = this.scene.mobile ? 45 : this.scene.small ? 65 : 70,
      o = this.scene.mobile ? 15 : 20,
      l = e.mobile ? 30 : 40,
      c = e.mobile ? 12 : 20,
      h = e.mobile ? 35 : 50,
      d = e.mobile ? 10 : 20,
      p = e.mobile ? 20 : e.small ? 24 : 26,
      f = Math.min(client$1.screen.w, 550) - c * 2 - s - a - o - l,
      _ = -0.01;
    ((this.currentSize = p),
      this.buildText(),
      await this.text.update({ size: p, width: f, letterSpacing: _ }));
    const x = f + c * 2,
      b = this.text.bboxSize.y + h + d,
      T = -i,
      M = client$1.screen.width - s - a - o;
    (this.bg.scale.set(x, b, 1), this.bg.position.set(M, T, 0));
    const w = this.domBg.style;
    ((w.width = `${this.bg.scale.x}px`),
      (w.height = `${this.bg.scale.y}px`),
      (w.left = `${this.bg.position.x - this.bg.scale.x}px`),
      (w.top = `${Math.abs(this.bg.position.y)}px`),
      this.text.position.set(M - x + c, T - h, 0),
      this.dot.mesh.scale.setScalar(this.scene.mobile ? 15 : 20),
      this.dot.mesh.position.set(client$1.screen.width - s, T, 0),
      this.bg.updateMatrix(),
      this.text.updateMatrix(),
      this.dot.mesh.updateMatrix());
  }
}
function getBatchedIcons(r, e, i) {
  const s = new BatchedMesh(
    r,
    e,
    i,
    new ShaderMaterial({
      uniformsGroups: [global$1.UBO],
      uniforms: {
        uShow: { value: client$1.devScene ? 1 : 0 },
        uSeed: { value: Math.random() },
        tBands1: { value: null },
        tCurves1: { value: null },
        tBands2: { value: null },
        tCurves2: { value: null },
        tBands3: { value: null },
        tCurves3: { value: null },
        tBands4: { value: null },
        tCurves4: { value: null },
        tBands5: { value: null },
        tCurves5: { value: null },
        tNoise: {
          value: textureLoader.load(
            "noise-simplex-layered-blur-highq.ktx2",
            "repeat-linearfilter",
          ),
        },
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

            uniform float uShow;
            uniform float uSeed;

            varying vec2 vUv;
            flat varying int vBatchID;

            ${globalUBO_default}
            ${slugvs_default}
            ${falloff_default}
            ${rotate_default}

            float hash11(float p) {
                p = fract(p * .1031);
                p *= p + 33.33;
                p *= p + p;
                return fract(p);
            }

            void main() {
                vUv = uv;

                float batchID = getIndirectIndex(gl_DrawID);
                vBatchID = int(batchID);
                mat4 batchingMatrix = getBatchingMatrix(vBatchID);

                mat4 bmvpMatrix = projectionMatrix * modelViewMatrix * batchingMatrix;
                vec3 pos = SlugVS(bmvpMatrix);

                float scaleShow = falloff(batchID, 0.0, 5.0, 5.0, uShow);
                float steps = floor(2.0 + fract(uSeed * 45.35452 + batchID * 2.546) * 2.0);
                float scaleShowStepped = floor(scaleShow * steps) / steps;
                pos *= scaleShowStepped;

                float rot = floor((time * 0.5 + batchID * 221.5435 + uSeed * 34.23) * 7.0) / 7.0;
                float angle = 0.05;
                pos *= rotateZ(mix(-angle, angle, hash11(rot)));

                gl_Position = bmvpMatrix * vec4(pos, 1.0);
            }
        `,
      fragmentShader: `

            // thanks android
            uniform sampler2D tCurves1;
            uniform usampler2D tBands1;
            uniform sampler2D tCurves2;
            uniform usampler2D tBands2;
            uniform sampler2D tCurves3;
            uniform usampler2D tBands3;
            uniform sampler2D tCurves4;
            uniform usampler2D tBands4;
            uniform sampler2D tCurves5;
            uniform usampler2D tBands5;

            uniform sampler2D tNoise;

            ${slugfs_default}

            varying vec2 vUv;
            flat varying int vBatchID;

            void main() {
                vec4 color;

                // can be optimized to use a single texture, but anyway
                if (vBatchID == 0) {
                    color = RenderSlug(tCurves1, tBands1, vTexCoord, vColor, vBanding, vGlyph);
                } else if (vBatchID == 1) {
                    color = RenderSlug(tCurves2, tBands2, vTexCoord, vColor, vBanding, vGlyph);
                } else if (vBatchID == 2) {
                    color = RenderSlug(tCurves3, tBands3, vTexCoord, vColor, vBanding, vGlyph);
                } else if (vBatchID == 3) {
                    color = RenderSlug(tCurves4, tBands4, vTexCoord, vColor, vBanding, vGlyph);
                } else if (vBatchID == 4) {
                    color = RenderSlug(tCurves5, tBands5, vTexCoord, vColor, vBanding, vGlyph);
                }

                if (color.w * vColor.w < 0.001) discard;

                gl_FragColor = vec4(color.rgb, 1.0);
            }
        `,
      transparent: !1,
    }),
  );
  return (
    (s.name = "emojis icons Top"),
    (s.sortObjects = !1),
    (s.receiveShadow = !1),
    (s.castShadow = !1),
    (s.frustumCulled = !1),
    (s.perObjectFrustumCulled = !1),
    (s.visible = !1),
    (s.renderOrder = 1),
    (s.matrixAutoUpdate = !1),
    s
  );
}
class emojiList {
  constructor(e) {
    ((this.scene = e),
      (this.ready = miscutils.deferred()),
      (this.shown = !1),
      (this.lastSize = 1),
      this.init());
  }
  async init() {
    const e = this.scene.squareGeo2.clone();
    (e.translate(-0.5, 0.5, 0),
      (this.bg = new Mesh(
        e,
        new ShaderMaterial({
          userData: { hotReload: "emojilist-bg" },
          uniformsGroups: [global$1.UBO],
          uniforms: {
            uColor: { value: new Color("#F8F8F8") },
            uColorShadow: { value: new Color("#647A87") },
            uSeed: { value: Math.random() },
            uShow: { value: client$1.devScene ? 1 : 0 },
            uShadowOffset: { value: 5.5 },
          },
          vertexShader: `
                    attribute int side;
                    attribute int vertid;

                    ${globalUBO_default}
                    ${matrixutils_default}
                    ${rotate_default}
                    ${falloff_default}

                    uniform float uSeed;
                    uniform float uShow;
                    uniform float uShadowOffset;
                    uniform vec3 uColor;
                    uniform vec3 uColorShadow;

                    varying vec2 vUv;
                    flat varying vec3 vColor;

                    void main() {
                        vec3 localPos = position;

                        float steps = 4.0;
                        float scaleShowStepped = floor(uShow * steps) / steps;

                        float vertSeed = fract(uSeed * 54.32 + float(vertid) * 12.645 + scaleShowStepped * 34.5435);
                        float offset = (vertSeed * 2.0 - 1.0) * 0.02;

                        localPos.xy += vec2(0.5, -0.5);
                        vec3 dir = normalize(vec3(localPos.xy, 0.0));
                        localPos += dir * offset;
                        localPos.xy -= vec2(0.5, -0.5);

                        vec4 pos = vec4(localPos * scaleShowStepped, 1.0);
                        vec4 wPos = modelMatrix * pos;

                        vUv = uv;
                        vColor = uColor;

                        if (scaleShowStepped > 0.0) {
                            if (side == 1) { // backdrop shadow
                                wPos.xy += uShadowOffset * vec2(1.0, -1.0);
                                vColor = uColorShadow;
                            }
                        }

                        gl_Position = projectionMatrix * viewMatrix * wPos;
                    }
                `,
          fragmentShader: `
                    varying vec2 vUv;
                    flat varying vec3 vColor;

                    void main() {
                        gl_FragColor = vec4(vColor, 1.0);
                    }
                `,
          depthWrite: !1,
          depthTest: !1,
        }),
      )),
      (this.bg.name = "emojilist bg"),
      (this.bg.frustumCulled = !1),
      (this.bg.renderOrder = -10),
      (this.bg.visible = !1),
      (this.bg.matrixAutoUpdate = !1));
    const i = [];
    for (let c = 0; c < 10; c++)
      i.push(
        Promise.all([
          glyphLoader.loadTexture(`ui/emojis/${c}.icon`, "band"),
          glyphLoader.loadTexture(`ui/emojis/${c}.icon`, "curve"),
          glyphLoader.loadGeometry(`ui/emojis/${c}.icon`, { size: 1 }),
        ]),
      );
    const s = await Promise.all(i),
      a = s.map((c) => c[2]),
      o = a.slice(0, 5),
      l = a.slice(5, 10);
    ((this.meshIconsBottom = getBatchedIcons(
      o.length,
      o.reduce((c, h) => c + h.attributes.position.count, 0),
      o.reduce((c, h) => c + h.index.count, 0),
    )),
      (this.meshIconsBottom.name = "emojis icons Bottom"),
      (this.meshIconsTop = getBatchedIcons(
        o.length,
        l.reduce((c, h) => c + h.attributes.position.count, 0),
        l.reduce((c, h) => c + h.index.count, 0),
      )),
      (this.meshIconsTop.name = "emojis icons Top"));
    for (let c = 0; c < 10; c++)
      c < 5
        ? ((this.meshIconsBottom.material.uniforms[`tBands${c + 1}`].value =
            s[c][0]),
          (this.meshIconsBottom.material.uniforms[`tCurves${c + 1}`].value =
            s[c][1]))
        : ((this.meshIconsTop.material.uniforms[`tBands${c - 4}`].value =
            s[c][0]),
          (this.meshIconsTop.material.uniforms[`tCurves${c - 4}`].value =
            s[c][1]));
    this._animObjs = [];
    for (let c = 0; c < 10; c++)
      this._animObjs.push({ hover: 0, scaleHover: 1 });
    ((this.meshIconsBottom.__objs = []),
      (this.meshIconsTop.__objs = []),
      a.forEach((c, h) => {
        h < 5
          ? (this.meshIconsBottom.addInstance(
              this.meshIconsBottom.addGeometry(c),
            ),
            this.meshIconsBottom.__objs.push(new Object3D()))
          : (this.meshIconsTop.addInstance(this.meshIconsTop.addGeometry(c)),
            this.meshIconsTop.__objs.push(new Object3D()));
      }),
      (this.domBg = document.createElement("div")),
      (this.domBg.className = "emoji-bg"),
      (this.domEmojis = []));
    for (let c = 0; c < 10; c++)
      this.domEmojis.push(document.createElement("div"));
    ([this.domBg, ...this.domEmojis].forEach((c, h) => {
      ((c.style.cssText =
        "position: absolute;user-select: none;touch-action: none;pointer-events: none;"),
        (h === 0 ? this.scene.globalUI.domContainer : this.domBg).appendChild(
          c,
        ));
    }),
      this.scene.add(this.bg),
      this.scene.add(this.meshIconsBottom),
      this.scene.add(this.meshIconsTop),
      this.resize(),
      (this.interaction = new domInteraction({
        nodes: [...this.domEmojis],
        onHover: this.hover,
        onTouch: this.touch,
        onClick: this.click,
        ctx: this,
        hoverCursor: !0,
      })),
      events$1.on("ui_emojis_toggle", this.toggle, this),
      events$1.on("character_change_traits_shown", this.hide, this),
      events$1.on("npc_dialog_shown", this.hide, this),
      events$1.on("ui_quest_log_toggle", this.hide, this),
      events$1.on("touch_click", this.hide, this),
      events$1.on("end_screen_show", this.hide, this),
      this.ready.resolve());
  }
  toggle() {
    this.shown ? this.hide() : this.show();
  }
  hover(e) {
    if (e.action === "hover_out") return;
    const i = e.nodeIndex,
      s = this._animObjs[i],
      a = i < 5 ? this.meshIconsBottom : this.meshIconsTop,
      o = a.__objs;
    createTween(s, {
      from: { hover: 0 },
      to: { hover: 1 },
      duration: 0.07,
      ease: "none",
      onStart: () => {
        const l = i % 5;
        (o[l].scale.set(this.lastSize, this.lastSize, 1).multiplyScalar(0.95),
          o[l].updateMatrix(),
          a.setMatrixAt(l, o[l].matrix));
      },
      onComplete: () => {
        const l = i % 5;
        (o[l].scale.set(this.lastSize, this.lastSize, 1),
          o[l].updateMatrix(),
          a.setMatrixAt(l, o[l].matrix));
      },
    });
  }
  touch(e) {
    const i = e.nodeIndex,
      s = this._animObjs[i],
      a = i < 5 ? this.meshIconsBottom : this.meshIconsTop,
      o = a.__objs,
      l = e.action === "touch_start";
    ((this.bg.material.uniforms.uSeed.value = Math.random()),
      [this.meshIconsBottom, this.meshIconsTop].forEach((c) => {
        c.material.uniforms.uSeed.value = Math.random();
      }),
      createTween(s, {
        to: { scaleHover: 1 },
        duration: 0,
        ease: "none",
        onComplete: () => {
          const c = i % 5;
          (o[c].scale
            .set(this.lastSize, this.lastSize, 1)
            .multiplyScalar(l ? 0.875 : 1),
            o[c].updateMatrix(),
            a.setMatrixAt(c, o[c].matrix));
        },
      }));
  }
  click(e) {
    typeof EMOJI_MAP[e.nodeIndex] == "number" &&
      events$1.emit(
        "character_emoji_display",
        EMOJI_MAP[(e.nodeIndex + 1) % 10],
      );
  }
  show(e = 0) {
    this.shown ||
      ((this.shown = !0),
      (this.bg.visible = !1),
      (this.meshIconsBottom.visible = !1),
      (this.meshIconsTop.visible = !1),
      (this.bg.material.uniforms.uSeed.value = Math.random()),
      createTween(this.bg.material.uniforms.uShow, {
        from: { value: 0 },
        to: { value: 1 },
        duration: 0.15,
        ease: "none",
        delay: e,
        onStart: () => {
          ((this.bg.visible = !0), (this.domBg.style.pointerEvents = ""));
        },
        onComplete: () => {
          this.interaction.enable();
        },
      }),
      [this.meshIconsBottom, this.meshIconsTop].forEach((i, s) => {
        createTween(i.material.uniforms.uShow, {
          from: { value: 0 },
          to: { value: 1 },
          duration: 0.15,
          ease: "none",
          delay: e + 0.15 + s * 0.075,
          onStart: () => {
            i.visible = !0;
          },
        });
      }),
      events$1.emit("webgl_play_audio", "open-box2"),
      events$1.emit("webgl_play_audio", "open-box-emote"));
  }
  hide() {
    this.shown &&
      ((this.shown = !1),
      this.interaction.disable(),
      [this.meshIconsTop, this.meshIconsBottom].forEach((e, i) => {
        createTween(e.material.uniforms.uShow, {
          from: { value: 1 },
          to: { value: 0 },
          duration: 0.05,
          ease: "none",
          delay: 0,
          onComplete: () => {
            e.visible = !1;
          },
        });
      }),
      createTween(this.bg.material.uniforms.uShow, {
        from: { value: 1 },
        to: { value: 0 },
        duration: 0.15,
        ease: "none",
        delay: 0.05,
        onComplete: () => {
          ((this.bg.visible = !1), (this.domBg.style.pointerEvents = "none"));
        },
      }),
      events$1.emit("webgl_play_audio", "open-box1"));
  }
  resize() {
    const e = this.scene,
      i = e.marginTop,
      s = e.marginLeft,
      a = this.scene.mobile ? 45 : this.scene.small ? 65 : 70,
      o = this.scene.mobile ? 15 : 20,
      l = e.mobile ? 30 : 40,
      c = e.mobile ? 12 : this.scene.small ? 15 : 20,
      h = e.mobile || this.scene.small ? 15 : 20,
      d = h,
      p = this.scene.mobile ? 375 : this.scene.small ? 475 : 550,
      f = Math.min(client$1.screen.w, p) - c * 2 - s - a - o - l,
      _ = this.scene.mobile ? 13 : this.scene.small ? 17 : 20,
      x = this.scene.mobile ? 10 : this.scene.small ? 15 : 20,
      b = (f - _ * 4) / 5,
      T = b * 2 + x,
      M = f + c * 2,
      w = T + h + d,
      D = -client$1.screen.height + i,
      R = client$1.screen.width - s - a - o;
    ((this.lastSize = b),
      this.bg.scale.set(M, w, 1),
      this.bg.position.set(R, D, 0));
    const P = this.domBg.style;
    ((P.width = `${this.bg.scale.x}px`),
      (P.height = `${this.bg.scale.y}px`),
      (P.left = `${this.bg.position.x - this.bg.scale.x}px`),
      (P.top = `${Math.abs(this.bg.position.y) - this.bg.scale.y}px`),
      this.domEmojis.forEach((O, N) => {
        ((O.style.width = `${b}px`), (O.style.height = `${b}px`));
        const H = this.bg.scale.x - c - b - (_ + b) * (N % 5);
        O.style.left = `${H}px`;
        const F = this.bg.scale.y - d - b - (N < 5 ? 0 : x + b);
        O.style.top = `${F}px`;
      }));
    let U = [1, 1, 1, 1, 1];
    for (let O = 0; O < 5; O++) {
      const N = O,
        H = R - c - b * 0.5 - (_ + b) * N,
        F = D + d + b * 0.5;
      (this.meshIconsBottom.__objs[N].position.set(H, F, 0),
        this.meshIconsBottom.__objs[N].scale.set(b, b, 1).multiplyScalar(U[N]),
        this.meshIconsBottom.__objs[N].updateMatrix(),
        this.meshIconsBottom.setMatrixAt(
          N,
          this.meshIconsBottom.__objs[N].matrix,
        ));
    }
    U = [1, 1, 1, 1, 1];
    for (let O = 5; O < 10; O++) {
      const N = O - 5,
        H = R - c - b * 0.5 - (_ + b) * N,
        F = D + d + b + x + b * 0.5;
      (this.meshIconsTop.__objs[N].position.set(H, F, 0),
        this.meshIconsTop.__objs[N].scale.set(b, b, 1).multiplyScalar(U[N]),
        this.meshIconsTop.__objs[N].updateMatrix(),
        this.meshIconsTop.setMatrixAt(N, this.meshIconsTop.__objs[N].matrix));
    }
    (this.bg.updateMatrix(),
      this.meshIconsBottom.updateMatrix(),
      this.meshIconsTop.updateMatrix());
  }
}
function createMaterial(r, e) {
  return new ShaderMaterial({
    defines: {},
    uniformsGroups: [global$1.UBO],
    uniforms: {
      tCurve: { value: r },
      tBand: { value: e },
      uSeed: { value: Math.random() },
      uShow: { value: client$1.devScene ? 1 : 0 },
      uHide: { value: 0 },
      uScale: { value: 1 },
    },
    vertexShader: `
            attribute vec3 centr;
            attribute vec2 textWeights;

            uniform float uShow;
            uniform float uHide;
            uniform float uScale;

            flat varying vec3 vCentr;

            ${globalUBO_default}
            ${falloff_default}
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
                if (uShow < 1.0 || uHide > 0.0) {
                    // show
                    float stepsShow = floor(3.0 + seed * 2.0);
                    float trShow = floor(falloff(textWeights.x, 0.0, 1.0, 0.35, uShow) * stepsShow) / stepsShow;
                    vTexCoord += vec2(0.0, 1.0) * (1.0 - trShow);

                    // hide
                    float stepsHide = floor(2.0 + seed * 2.0);
                    float trHide = 1.0 - floor(uHide * (stepsHide + 1.0)) / (stepsHide + 1.0);
                    pos -= centr;
                    pos *= trHide;
                    pos += centr;
                }

                // wiggle
                float steppedTime = floor(time * 1.6 * mix(fract(seed), 0.8, 1.0) + seed * 15.3423) / 7.0;
                vec2 offset = (hash23(centr + vec3(steppedTime, 0.0, 0.0)) * 2.0 - 1.0) * 0.5;
                pos.xy += offset;

                gl_Position = projectionMatrix * modelViewMatrix * vec4(pos * uScale, 1.0);
            }
        `,
    fragmentShader: `
            uniform sampler2D tCurve;
            uniform usampler2D tBand;

            flat varying vec3 vCentr;

            ${globalUBO_default}
            ${slugfs_default}
            ${transformUV_default}

            void main() {
                vec2 uv = vTexCoord;
                vec4 color = RenderSlug(tCurve, tBand, uv, vColor, vBanding, vGlyph);

                // skip outline
                gl_FragColor = vec4(-color.xyz, color.w * vColor.w);
            }
        `,
    transparent: !0,
    depthWrite: !1,
  });
}
class endScreen {
  constructor(e) {
    ((this.scene = e),
      (this.ready = miscutils.deferred()),
      (this.font = "UglyDave-Alternates-optimized.font"),
      (this.color = new Color("#ffffff")),
      (this.shadowColor = new Color("#030303")),
      (this.volumes = { dialogue: 0 }),
      (this.shown = !1),
      this.init());
  }
  async init() {
    const [e, i] = await Promise.all([
      glyphLoader.loadTexture(this.font, "band"),
      glyphLoader.loadTexture(this.font, "curve"),
    ]);
    ((this.text = new meshText(
      {
        font: this.font,
        small: !1,
        text: "placeholder".toUpperCase(),
        size: 1,
        width: 10,
        letterSpacing: -0.05,
        lineHeight: 1.1,
        color: `#${this.color.getHexString()}`,
        align: "center",
        shadow: !0,
        shadowColor: `#${this.shadowColor.getHexString()}`,
        shadowX: 0.06,
        shadowY: 0.06,
      },
      createMaterial(i, e),
    )),
      (this.text.name = "End Screen Text"),
      (this.text.frustumCulled = !1),
      (this.text.rederOrder = 20),
      (this.text.visible = !1),
      (this.text.matrixAutoUpdate = !1),
      (this.textContinue = new meshText(
        {
          font: this.font,
          small: !1,
          text: "continue".toUpperCase(),
          size: 1,
          width: 10,
          letterSpacing: -0.05,
          lineHeight: 1.1,
          color: `#${this.color.getHexString()}`,
          align: "center",
          shadow: !0,
          shadowColor: `#${this.shadowColor.getHexString()}`,
          shadowX: 0.06,
          shadowY: 0.06,
        },
        createMaterial(i, e),
      )),
      (this.textContinue.name = "End Screen Text Continue"),
      (this.textContinue.frustumCulled = !1),
      (this.textContinue.rederOrder = 20),
      (this.textContinue.visible = !1),
      (this.textContinue.matrixAutoUpdate = !1),
      (this.underline = new Mesh(
        this.scene.squareGeo2.clone(),
        new ShaderMaterial({
          uniforms: {
            uShow: { value: client$1.devScene ? 1 : 0 },
            uHide: { value: 0 },
            uHover: { value: 0 },
            uColor1: { value: this.color },
            uColor2: { value: this.shadowColor },
          },
          vertexShader: `
                uniform float uHover;

                attribute int side;
                flat varying int vSide;
                varying vec2 vUv;

                void main() {
                    vSide = side;
                    vUv = uv;

                    vec4 wPos = modelMatrix * vec4(position, 1.0);
                    if (side == 1) wPos.xy += vec2(2.0, -2.0);
                    wPos.y -= uHover * 3.0;
                    gl_Position = projectionMatrix * viewMatrix * wPos;
                }
            `,
          fragmentShader: `
                uniform float uShow;
                uniform float uHide;
                uniform vec3 uColor1;
                uniform vec3 uColor2;

                flat varying int vSide;
                varying vec2 vUv;

                ${fit_default}

                void main() {
                    vec3 color = vSide == 0 ? uColor1 : uColor2;

                    float showAmount = step(vUv.x, uShow);
                    float hideAmount = step(uHide, vUv.x);

                    // float hoverOut = step(fit(uHover, 0.0, 0.5, 0.0, 1.0), vUv.x);
                    // float hoverIn = 1.0 - step(fit(uHover, 0.5, 1.0, 0.0, 1.0), vUv.x);

                    float show = showAmount * hideAmount /* * max(hoverIn, hoverOut) */;
                    if (show < 0.0001) discard;

                    gl_FragColor = vec4(-color, 1.0);
                }
            `,
        }),
      )),
      (this.underline.name = "End Screen Underline"),
      (this.underline.frustumCulled = !1),
      (this.underline.renderOrder = 20),
      (this.underline.visible = !1),
      (this.underline.matrixAutoUpdate = !1),
      await Promise.all([this.text.ready, this.textContinue.ready]),
      (this.domButton = document.createElement("div")),
      (this.domButton.className = "continue-button"),
      (this.domButton.style.cssText =
        "position: absolute;user-select: none;touch-action: none;pointer-events: none;"),
      this.scene.globalUI.domContainer.appendChild(this.domButton),
      (this.interaction = new domInteraction({
        nodes: [this.domButton],
        onHover: this.hoverButton,
        onClick: this.clickButton,
        ctx: this,
        hoverCursor: !0,
      })),
      this.scene.add(this.text),
      this.scene.add(this.textContinue),
      this.scene.add(this.underline),
      events$1.on("end_screen_show", this.show, this),
      events$1.on("end_screen_hide", this.hide, this),
      this.ready.resolve());
  }
  show(e = 0) {
    var s, a;
    if (this.shown) return;
    ((this.shown = !0),
      this.interaction.enable(),
      [this.text, this.textContinue, this.underline].forEach((o, l) => {
        ((o.visible = !1), (o.visible = !1), (o.visible = !1));
        const c = l === 0 ? 1.5 : 0.65,
          h = (l === 0 ? 0 : 1.5) + (l === 2 ? 0.1 : 0) + 0.1;
        (createTween(o.material.uniforms.uHide, { to: { value: 0 } }),
          createTween(o.material.uniforms.uShow, {
            from: { value: 0 },
            to: { value: 1 },
            duration: c,
            ease: "none",
            delay: e + h,
            onStart: () => {
              ((o.visible = !0),
                l === 0
                  ? this.playDialogue(!0)
                  : l === 1 && events$1.emit("webgl_play_audio", "customize"));
            },
            onComplete: () => {
              l === 0 && this.playDialogue(!1);
            },
          }));
      }),
      events$1.emit("overlay", !0));
    const i =
      (a =
        (s = this.scene.globalUI.controller) == null
          ? void 0
          : s.planetScene) == null
        ? void 0
        : a.characters;
    i && ((i.mesh.interactingElement = null), i.unlockCamera(), i.disable());
  }
  playDialogue(e = !0) {
    createTween(this.volumes, {
      to: { dialogue: e ? 1 : 0 },
      duration: 0.25,
      onUpdate: () => {
        events$1.emit(
          "webgl_set_audio_volume",
          "dialogue-quest",
          this.volumes.dialogue * 0.075,
        );
      },
    });
  }
  hide(e = 0) {
    var s, a;
    if (!this.shown) return;
    ((this.shown = !1),
      this.playDialogue(!1),
      events$1.emit("webgl_play_audio", "zoom-off"),
      this.interaction.disable(),
      [this.text, this.textContinue, this.underline].forEach((o, l) => {
        createTween(o.material.uniforms.uHide, {
          to: { value: 1 },
          duration: 0.1,
          ease: "none",
          delay: 0,
          onComplete: () => {
            o.visible = !1;
          },
        });
      }),
      events$1.emit("overlay", !1));
    const i =
      (a =
        (s = this.scene.globalUI.controller) == null
          ? void 0
          : s.planetScene) == null
        ? void 0
        : a.characters;
    i && i.enable();
  }
  hoverButton(e) {
    e.action !== "hover_out" &&
      (createTween(this.underline.material.uniforms.uHover, {
        to: { value: 1 },
        duration: 0,
        ease: "none",
        onComplete: () => {
          createTween(this.underline.material.uniforms.uHover, {
            to: { value: 0 },
            duration: 0,
            delay: 0.1,
            ease: "none",
          });
        },
      }),
      createTween(this.textContinue.material.uniforms.uScale, {
        to: { value: 1.05 },
        duration: 0,
        ease: "none",
        onComplete: () => {
          createTween(this.textContinue.material.uniforms.uScale, {
            to: { value: 1 },
            duration: 0,
            delay: 0.1,
            ease: "none",
          });
        },
      }),
      events$1.emit("webgl_play_audio", "hover2"));
  }
  clickButton(e) {
    events$1.emit("end_screen_hide");
  }
  buildText(e = 20) {
    let i = "";
    ((i += `{#size(${(e * 2).toFixed(2)})} YOU MADE IT! {#size(${e.toFixed(2)})}


`),
      (i += `YOU FINISHED ALL THE DELIVERIES!
`),
      (i += `STAY AND EXPLORE THE WORLD, OR REFRESH YOUR BROWSER TO START AGAIN.

`),
      (i += `CREATED IN 2025 BY VICENTE LUCENDO AND MICHAEL SUNGAILA. MUSIC BY KEVIN COLOMBIN.

`),
      (i += "HI@ABETO.CO"),
      this.text.setText(i),
      this.textContinue.setText(">CONTINUE"));
  }
  async resize() {
    const e = this.scene,
      i = e.mobile ? 20 : e.small ? 24 : 30;
    this.buildText(i);
    const s = e.mobile ? 30 : 40,
      a = Math.min(client$1.screen.w, 850) - s * 2,
      o = -0.01;
    await Promise.all([
      this.text.update({ size: i, width: a, letterSpacing: o }),
      this.textContinue.update({ size: i * 1.1, width: a, letterSpacing: o }),
    ]);
    const l = this.text.bboxSize.y,
      c = i * 2,
      h = this.textContinue.bboxSize.y,
      d = 10,
      p = 3,
      f = l + c + h + d + p;
    (this.text.position.set(
      client$1.screen.width * 0.5,
      -client$1.screen.height * 0.5 - this.text.topAlign + f * 0.5 * 0.95,
      0,
    ),
      this.textContinue.position.set(
        this.text.position.x,
        this.text.position.y - l + this.text.topAlign - c,
        0,
      ),
      this.underline.scale.set(this.textContinue.bboxSize.x, p, 1),
      this.underline.position.set(
        this.textContinue.position.x,
        this.textContinue.position.y - d,
        0,
      ));
    const _ = this.domButton.style,
      x = this.textContinue.bboxSize.x + 40,
      b = this.textContinue.bboxSize.y + 40;
    ((_.width = `${x}px`),
      (_.height = `${b}px`),
      (_.left = `${this.textContinue.position.x - x * 0.5}px`),
      (_.top = `${Math.abs(this.textContinue.position.y) - b * 0.6}px`),
      this.text.updateMatrix(),
      this.textContinue.updateMatrix(),
      this.underline.updateMatrix());
  }
}
const squareGeo2 = mergeGeometries([
  new PlaneGeometry(1, 1),
  new PlaneGeometry(1, 1),
]);
squareGeo2.setAttribute(
  "side",
  new BufferAttribute(new Int32Array([1, 1, 1, 1, 0, 0, 0, 0]), 1),
);
squareGeo2.setAttribute(
  "vertid",
  new BufferAttribute(new Int32Array([1, 2, 3, 4, 1, 2, 3, 4]), 1),
);
const squareGeo3 = mergeGeometries([
  new PlaneGeometry(1, 1),
  new PlaneGeometry(1, 1),
  new PlaneGeometry(1, 1),
]);
squareGeo3.setAttribute(
  "side",
  new BufferAttribute(new Int32Array([1, 1, 1, 1, 0, 0, 0, 0, 2, 2, 2, 2]), 1),
);
squareGeo3.setAttribute(
  "vertid",
  new BufferAttribute(new Int32Array([1, 2, 3, 4, 1, 2, 3, 4, 1, 2, 3, 4]), 1),
);
class scene2D extends scene {
  constructor(e = {}) {
    (super({ cameraType: "orthographic" }),
      (this.controller = e.mainController),
      (this.globalUI = e.globalUI),
      (this.squareGeo2 = squareGeo2),
      (this.squareGeo3 = squareGeo3),
      (this.gridSize = 50),
      (this.gridSizeLow = 30),
      (this.gridSizeMobile = 20),
      (this.topMargin = 80),
      (this.topMarginLow = 50),
      (this.topMarginMobile = 30),
      (this.breakpointW = 1600),
      (this.breakpointH = 800),
      (this.breakPointMobile = 640),
      (this.small = !1),
      (this.mobile = !1),
      (this.marginLeft = 0),
      (this.marginTop = 0),
      this.init());
  }
  async init() {
    (this.cameraOptions(),
      await Promise.all([
        this.createSideButtons(),
        this.createZoneTitles(),
        this.createDialogBox(),
        this.createQuestBox(),
        this.createCheckList(),
        this.createEmojiList(),
        this.createEndScreen(),
      ]),
      this.resize(),
      events$1.on("resize", this.resize, this),
      this.beforeRenderCbs.push(this.update.bind(this)),
      client$1.devScene && this.debug(),
      this.isReady());
  }
  cameraOptions() {
    ((this.camera.lerpPosition = 0),
      (this.camera.lerpTarget = 0),
      (this.camera.lerpRotation = 0));
  }
  async createSideButtons() {
    ((this.sideButtons = new sideButtons(this)), await this.sideButtons.ready);
  }
  async createZoneTitles() {
    ((this.zoneTitles = new zoneTitles(this)), await this.zoneTitles.ready);
  }
  async createDialogBox() {
    ((this.dialogBox = new dialogBox(this)), await this.dialogBox.ready);
  }
  async createQuestBox() {
    ((this.questBox = new questBox(this)), await this.questBox.ready);
  }
  async createCheckList() {
    ((this.checkList = new checkList(this)), await this.checkList.ready);
  }
  async createEmojiList() {
    ((this.emojiList = new emojiList(this)), await this.emojiList.ready);
  }
  async createEndScreen() {
    ((this.endScreen = new endScreen(this)), await this.endScreen.ready);
  }
  update() {}
  resize() {
    (this.camera.basePosition.set(
      client$1.screen.w * 0.5,
      -client$1.screen.h * 0.5,
      this.camera.basePosition.z,
    ),
      this.camera.baseTarget.set(
        this.camera.basePosition.x,
        this.camera.basePosition.y,
        0,
      ),
      this.camera.updateProjectionMatrix(),
      (this.small =
        client$1.screen.width < this.breakpointW ||
        client$1.screen.height < this.breakpointH),
      (this.mobile =
        client$1.screen.width < this.breakPointMobile ||
        client$1.screen.height < this.breakPointMobile),
      (this.marginLeft = this.mobile
        ? this.gridSizeMobile
        : this.small
          ? this.gridSizeLow
          : this.gridSize),
      (this.marginTop = this.mobile
        ? this.topMarginMobile
        : this.small
          ? this.topMarginLow
          : this.topMargin),
      [
        this.sideButtons,
        this.zoneTitles,
        this.dialogBox,
        this.questBox,
        this.checkList,
        this.emojiList,
        this.endScreen,
      ].forEach((e) => {
        e.resize();
      }));
  }
}
class uiScene extends scene {
  constructor(e = {}) {
    (super({ cameraType: "orthographic" }),
      (this.controller = e.mainController),
      (this.outlineColor = "#455762"),
      (this.boxVolume = { value: 0 }),
      this.init());
  }
  async init() {
    (this.cameraOptions(),
      (this.domContainer = document.createElement("div")),
      (this.domContainer.id = "global-ui"),
      (this.domContainer.style.cssText =
        "position: absolute; top: 0; left: 0; width: 0; height: 0;"),
      document.querySelector("#webgl").appendChild(this.domContainer),
      (this.scene2D = new scene2D({
        mainController: this.controller,
        globalUI: this,
      })),
      (this.scene3D = new scene3D({
        mainController: this.controller,
        globalUI: this,
      })),
      await Promise.all([this.scene2D.uploaded, this.scene3D.uploaded]),
      this.createProcessing(),
      this.beforeRenderCbs.push(this.update.bind(this)),
      client$1.devScene && this.debug(),
      this.isReady());
  }
  cameraOptions() {
    ((this.camera.lerpPosition = 0),
      (this.camera.lerpTarget = 0),
      (this.camera.lerpRotation = 0));
  }
  createProcessing() {
    ((this.composer = new effectComposerExtended({ scene: this.scene3D })),
      (this.pass2D = new RenderPass$1(
        this.scene2D,
        this.scene2D.camera,
        void 0,
        !1,
        !1,
      )),
      (this.pass2D.clear = !1),
      this.composer.addPass(this.pass2D),
      (this.blendMesh = new Mesh(
        utils.triangle,
        new ShaderMaterial({
          uniformsGroups: [global$1.UBO],
          name: "globalUI",
          uniforms: {
            tMap: { value: null },
            uOutlineColor: { value: new Color(this.outlineColor) },
            uSmoothMargin: { value: 0.05 },
            uThreshold: { value: 0.01 },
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
                ${fit_default}

                uniform sampler2D tMap;
                uniform float uSmoothMargin;
                uniform vec3 uOutlineColor;
                uniform float uThreshold;

                varying vec2 vUv;

                const vec2 dirs[5] = vec2[5](vec2(0, 0), vec2(-1, 0), vec2(1, 0), vec2(0, -1), vec2(0, 1)); // center, left, right, bottom, top

                void main() {
                    float scale = 1.0; // important

                    vec2 offset = 1.0 / vec2(textureSize(tMap, 0)) * scale;
                    vec4 colors[5];

                    // keep track of alphas and minimum color value to skip computations or outlines entirely
                    float maxAlpha = 0.0;
                    float minColorValue = 0.0;
                    vec4 tcolor;

                    #pragma unroll_loop_start
                    for (int i = 0; i < 5; i++) {
                        tcolor = texture(tMap, vUv + offset * dirs[i]);
                        colors[i] = abs(tcolor);
                        maxAlpha = max(maxAlpha, colors[i].a);
                        minColorValue = min(minColorValue, min(tcolor.r, min(tcolor.g, tcolor.b)));
                    }
                    #pragma unroll_loop_end

                    // early out: no alpha changes
                    if (maxAlpha == 0.0) discard;

                    // no outline if color is negative and alpha is equal or lower than 1. pure black is not valid
                    if (minColorValue < 0.0 && maxAlpha <= 1.0) {
                        gl_FragColor = colors[0];
                        return;
                    }

                    vec3 centerColor = colors[0].rgb;
                    vec3 variationLeft = abs(colors[1].rgb - centerColor);
                    vec3 variationRight = abs(colors[2].rgb - centerColor);
                    vec3 variationBottom = abs(colors[3].rgb - centerColor);
                    vec3 variationTop = abs(colors[4].rgb - centerColor);

                    // clamp differences in alpha since values can range from 0 to 2, so the smoothing is normalized
                    float centerAlpha = colors[0].a;
                    float variationLeftAlpha = clamp(abs(colors[1].a - centerAlpha), 0.0, 1.0);
                    float variationRightAlpha = clamp(abs(colors[2].a - centerAlpha), 0.0, 1.0);
                    float variationBottomAlpha = clamp(abs(colors[3].a - centerAlpha), 0.0, 1.0);
                    float variationTopAlpha = clamp(abs(colors[4].a - centerAlpha), 0.0, 1.0);

                    vec4 delta;
                    delta.x = max(max(max(variationLeft.r, variationLeft.g), variationLeft.b), variationLeftAlpha);
                    delta.y = max(max(max(variationTop.r, variationTop.g), variationTop.b), variationTopAlpha);
                    delta.z = max(max(max(variationRight.r, variationRight.g), variationRight.b), variationRightAlpha);
                    delta.w = max(max(max(variationBottom.r, variationBottom.g), variationBottom.b), variationBottomAlpha);

                    vec2 maxDelta = max(delta.xy, delta.zw);
                    float maxDeltaValue = max(maxDelta.x, maxDelta.y);

                    vec3 color = mix(centerColor, uOutlineColor, smoothstep(uThreshold, uThreshold + uSmoothMargin, maxDeltaValue));

                    gl_FragColor = vec4(color, 1.0);
                }
            `,
          transparent: !0,
        }),
      )),
      (this.blendMesh.name = "Global UI Blend Mesh"),
      (this.blendMesh.frustumCulled = !1),
      (this.blendMesh.matrixAutoUpdate = !1),
      (this.blendMesh.matrixWorldAutoUpdate = !1),
      this.add(this.blendMesh));
  }
  update() {
    (this.composer.render(),
      (this.blendMesh.material.uniforms.tMap.value =
        this.composer.readBuffer.texture));
  }
  playBoxAudio(e = 0.5) {
    (createTween(this.boxVolume, {
      to: { value: 1 },
      duration: e * 0.05,
      onUpdate: () => {
        events$1.emit(
          "webgl_set_audio_volume",
          "paper4",
          this.boxVolume.value * 0.4,
        );
      },
    }),
      createTween(this.boxVolume, {
        from: { value: 1 },
        to: { value: 0 },
        overwrite: !1,
        delay: e * (1 - 0.05),
        duration: e * 0.05 + 0.2,
        onUpdate: () => {
          events$1.emit(
            "webgl_set_audio_volume",
            "paper4",
            this.boxVolume.value * 0.4,
          );
        },
      }));
  }
}
const scenes = { intro: introScene, present: presentScene };
class mainController {
  constructor(e) {
    ((this.options = e),
      (this.ready = miscutils.deferred()),
      (this.state = null),
      (this.sceneComposers = {}),
      (this.currentScene = null),
      (this.planetScene = null),
      this.init());
  }
  async init() {
    (this.initGlobalPlane(),
      (this.audioController = new audioController(this)),
      this.initUI(),
      await this.initIntro(),
      events$1.once("switch_to_present_scene", this.switchToPresent, this),
      await this.uiScene.uploaded,
      global$1.renderPass.scene.beforeRenderCbs.push(() => {
        this.render();
      }),
      events$1.on("overlay", this.overlayAnimation, this),
      this.sceneComposers[this.state].render(),
      this.ready.resolve());
  }
  initGlobalPlane() {
    const e = utils.triangle;
    ((this.material = new baseShader()),
      (this.mainMesh = new Mesh(e, this.material)),
      (this.mainMesh.frustumCulled = !1),
      (this.mainMesh.name = "Main triangle mesh"),
      global$1.renderPass.scene.add(this.mainMesh),
      (this.mainMesh.material = this.material),
      global$1.renderPass.scene._upload(),
      (this.mainMesh.material = this.material));
  }
  initUI() {
    ((this.uiScene = new uiScene({ mainController: this })),
      (this.uiPass = new RenderPass$1(
        this.uiScene,
        this.uiScene.camera,
        void 0,
        !1,
        !1,
      )),
      (this.uiPass.clear = !1),
      global$1.composer.addPass(this.uiPass));
  }
  async switchToPresent() {
    if (!this.sceneComposers.intro) {
      console.warn("No intro scene to switch from");
      return;
    }
    (createDelayedCall(1.5, () => {
      events$1.emit("toggle_loader", !0);
    }),
      createTween(this.material.uniforms.uFlash, {
        to: { value: 1 },
        duration: 1,
        delay: 1,
        ease: "power2.inOut",
      }),
      await Promise.all([
        this.currentScene.playOutAnimation(),
        createTween(this.material.uniforms.uWipe2, {
          to: { value: 1 },
          duration: 1.15,
          delay: 0.85,
          ease: "power2.inOut",
        }),
      ]),
      this.sceneComposers.intro.dispose(),
      delete this.sceneComposers.intro,
      client$1.lowMemoryDevice && (await createDelayedCall(0.35)),
      (this.material.uniforms.uWipe1.value = 1),
      (this.material.uniforms.uWipe2.value = 0),
      global$1.adaptiveDPR.stop(),
      await this.initPresent(),
      global$1.adaptiveDPR.start(),
      createTween(this.material.uniforms.uFlash, {
        to: { value: 0 },
        duration: 1,
        ease: "power2.inOut",
      }),
      events$1.emit("toggle_loader", !1),
      await Promise.all([
        this.currentScene.playInAnimation(),
        createTween(this.material.uniforms.uWipe1, {
          to: { value: 0 },
          duration: 2,
          ease: "inOut1",
        }),
      ]));
  }
  async initIntro() {
    const e = new scenes.intro(this);
    ((this.sceneComposers.intro = new effectComposerExtended({ scene: e })),
      await e.uploaded,
      (this.currentScene = e),
      (this.state = "intro"));
  }
  async initPresent() {
    const e = new scenes.present(this);
    ((this.sceneComposers.present = new effectComposerExtended({ scene: e })),
      await e.uploaded,
      (this.planetScene = e),
      (this.audioController.camera = this.planetScene.camera),
      (this.currentScene = e),
      (this.state = "present"));
  }
  render() {
    !this.state ||
      !this.sceneComposers[this.state] ||
      (this.sceneComposers[this.state].render(),
      (this.material.uniforms.tScene.value =
        this.sceneComposers[this.state].readBuffer.texture));
  }
  overlayAnimation(e = !1) {
    createTween(this.material.uniforms.uOverlay, {
      to: { value: e ? 1 : 0 },
      duration: e ? 0.6 : 0.3,
      delay: e ? 0 : 0.2,
    });
  }
  resize() {}
  start() {
    (events$1.emit("render_active", !0),
      createTween(this.material.uniforms.uWipe1, {
        to: { value: 0 },
        delay: 0,
        duration: 2,
        ease: "inOut1",
      }),
      this.currentScene.playInAnimation().then(() => {}));
  }
}
var root_1 = from_html(
  '<div id="loader" class="svelte-7zu2uc"><div class="spinner svelte-7zu2uc"><svg xmlns="http://www.w3.org/2000/svg" width="90" height="90" viewBox="0 0 90 90" class="svelte-7zu2uc"><style class="svelte-7zu2uc">path { fill: none; stroke: black; stroke-width: 1.5px; }</style><g id="frame0" class="svelte-7zu2uc"><path d="M 17.4,44.0 L 17.4,44.0 L 16.8,36.0 L 16.4,29.0 L 16.2,21.0 L 16.2,14.0 L 16.5,6.0 " class="svelte-7zu2uc"></path><path d="M 16.5,6.0 L 16.5,6.0 L 25.2,7.0 L 34.0,9.0 L 41.9,11.0 L 50.3,12.0 L 59.2,13.0 L 66.2,12.0 L 73.4,10.0 " class="svelte-7zu2uc"></path><path d="M 73.4,10.0 L 73.4,10.0 L 72.8,18.0 L 72.5,26.0 L 72.6,33.0 L 73.1,40.0 L 73.9,48.0 " class="svelte-7zu2uc"></path><path d="M 17.4,44.0 L 17.4,44.0 L 25.3,45.0 L 33.0,47.0 L 40.3,48.0 L 49.2,50.0 L 58.3,51.0 L 66.3,51.0 L 73.9,48.0 " class="svelte-7zu2uc"></path><path d="M 17.3,7.0 L 17.3,7.0 L 24.5,13.0 L 30.7,18.0 L 37.5,25.0 L 44.6,32.0 " class="svelte-7zu2uc"></path><path d="M 44.6,32.0 L 44.6,32.0 L 51.1,28.0 L 59.3,24.0 L 65.9,18.0 L 72.9,11.0 " class="svelte-7zu2uc"></path><path d="M 14.0,69.0 L 14.0,69.0 L 14.0,72.0 " class="svelte-7zu2uc"></path><path d="M 14.0,72.0 L 14.0,72.0 L 13.2,77.0 " class="svelte-7zu2uc"></path><path d="M 13.2,77.0 L 13.2,77.0 L 14.4,80.0 " class="svelte-7zu2uc"></path><path d="M 14.4,80.0 L 14.4,80.0 L 18.1,79.0 " class="svelte-7zu2uc"></path><path d="M 25.1,71.0 L 25.1,71.0 L 22.5,72.0 " class="svelte-7zu2uc"></path><path d="M 22.5,72.0 L 22.5,72.0 L 22.1,74.0 " class="svelte-7zu2uc"></path><path d="M 22.1,74.0 L 22.1,74.0 L 23.4,78.0 " class="svelte-7zu2uc"></path><path d="M 23.4,78.0 L 23.4,78.0 L 26.0,78.0 " class="svelte-7zu2uc"></path><path d="M 26.0,78.0 L 26.0,78.0 L 28.3,77.0 " class="svelte-7zu2uc"></path><path d="M 28.3,77.0 L 28.3,77.0 L 29.2,74.0 " class="svelte-7zu2uc"></path><path d="M 29.2,74.0 L 29.2,74.0 L 27.8,71.0 " class="svelte-7zu2uc"></path><path d="M 25.1,71.0 L 25.1,71.0 L 27.8,71.0 " class="svelte-7zu2uc"></path><path d="M 32.8,80.0 L 32.8,80.0 L 33.0,77.0 " class="svelte-7zu2uc"></path><path d="M 33.0,77.0 L 33.0,77.0 L 35.5,72.0 " class="svelte-7zu2uc"></path><path d="M 35.5,72.0 L 35.5,72.0 L 36.9,73.0 " class="svelte-7zu2uc"></path><path d="M 36.9,73.0 L 36.9,73.0 L 37.6,76.0 " class="svelte-7zu2uc"></path><path d="M 37.6,76.0 L 37.6,76.0 L 37.9,79.0 " class="svelte-7zu2uc"></path><path d="M 37.9,79.0 L 37.9,79.0 L 37.7,83.0 " class="svelte-7zu2uc"></path><path d="M 33.0,77.0 L 33.0,77.0 L 37.7,78.0 " class="svelte-7zu2uc"></path><path d="M 43.4,74.0 L 43.4,74.0 L 43.7,83.0 " class="svelte-7zu2uc"></path><path d="M 43.7,83.0 L 43.7,83.0 L 46.2,82.0 " class="svelte-7zu2uc"></path><path d="M 46.2,82.0 L 46.2,82.0 L 48.2,81.0 " class="svelte-7zu2uc"></path><path d="M 48.2,81.0 L 48.2,81.0 L 47.8,77.0 " class="svelte-7zu2uc"></path><path d="M 47.8,77.0 L 47.8,77.0 L 45.2,75.0 " class="svelte-7zu2uc"></path><path d="M 43.4,74.0 L 43.4,74.0 L 45.2,75.0 " class="svelte-7zu2uc"></path><path d="M 54.3,75.0 L 54.3,75.0 L 54.4,78.0 " class="svelte-7zu2uc"></path><path d="M 54.4,78.0 L 54.4,78.0 L 54.6,84.0 " class="svelte-7zu2uc"></path><path d="M 58.9,84.0 L 58.9,84.0 L 60.7,77.0 " class="svelte-7zu2uc"></path><path d="M 60.7,77.0 L 60.7,77.0 L 62.2,77.0 " class="svelte-7zu2uc"></path><path d="M 62.2,77.0 L 62.2,77.0 L 65.4,81.0 " class="svelte-7zu2uc"></path><path d="M 65.4,81.0 L 65.4,81.0 L 66.7,81.0 " class="svelte-7zu2uc"></path><path d="M 66.7,81.0 L 66.7,81.0 L 68.3,74.0 " class="svelte-7zu2uc"></path><path d="M 78.2,72.0 L 78.2,72.0 L 75.7,71.0 " class="svelte-7zu2uc"></path><path d="M 75.7,71.0 L 75.7,71.0 L 73.7,72.0 " class="svelte-7zu2uc"></path><path d="M 73.7,72.0 L 73.7,72.0 L 72.3,76.0 " class="svelte-7zu2uc"></path><path d="M 72.3,76.0 L 72.3,76.0 L 72.5,79.0 " class="svelte-7zu2uc"></path><path d="M 72.5,79.0 L 72.5,79.0 L 75.3,80.0 " class="svelte-7zu2uc"></path><path d="M 75.3,80.0 L 75.3,80.0 L 78.3,79.0 " class="svelte-7zu2uc"></path><path d="M 78.3,79.0 L 78.3,79.0 L 78.2,76.0 " class="svelte-7zu2uc"></path><path d="M 78.2,76.0 L 78.2,76.0 L 75.8,77.0 " class="svelte-7zu2uc"></path><path d="M 78.3,79.0 L 78.3,79.0 L 79.1,82.0 " class="svelte-7zu2uc"></path></g><g id="frame1" class="svelte-7zu2uc"><path d="M 17.3,45.0 L 17.3,45.0 L 17.7,37.0 L 17.8,29.0 L 17.4,21.0 L 16.6,13.0 L 15.6,6.0 " class="svelte-7zu2uc"></path><path d="M 15.6,6.0 L 15.6,6.0 L 24.4,8.0 L 32.4,10.0 L 39.5,11.0 L 48.3,12.0 L 56.9,12.0 L 65.2,10.0 L 74.0,8.0 " class="svelte-7zu2uc"></path><path d="M 74.0,8.0 L 74.0,8.0 L 74.0,15.0 L 73.6,23.0 L 73.1,31.0 L 72.5,39.0 L 72.3,46.0 " class="svelte-7zu2uc"></path><path d="M 17.3,45.0 L 17.3,45.0 L 25.4,47.0 L 33.6,49.0 L 40.9,50.0 L 49.2,51.0 L 57.3,50.0 L 64.2,49.0 L 72.3,46.0 " class="svelte-7zu2uc"></path><path d="M 16.6,7.0 L 16.6,7.0 L 24.5,14.0 L 30.8,20.0 L 37.3,26.0 L 44.2,33.0 " class="svelte-7zu2uc"></path><path d="M 44.2,33.0 L 44.2,33.0 L 50.5,27.0 L 58.6,22.0 L 65.8,16.0 L 73.4,8.0 " class="svelte-7zu2uc"></path><path d="M 13.8,69.0 L 13.8,69.0 L 13.7,72.0 " class="svelte-7zu2uc"></path><path d="M 13.7,72.0 L 13.7,72.0 L 13.1,77.0 " class="svelte-7zu2uc"></path><path d="M 13.1,77.0 L 13.1,77.0 L 14.5,79.0 " class="svelte-7zu2uc"></path><path d="M 14.5,79.0 L 14.5,79.0 L 18.1,79.0 " class="svelte-7zu2uc"></path><path d="M 25.1,72.0 L 25.1,72.0 L 22.4,73.0 " class="svelte-7zu2uc"></path><path d="M 22.4,73.0 L 22.4,73.0 L 22.0,75.0 " class="svelte-7zu2uc"></path><path d="M 22.0,75.0 L 22.0,75.0 L 23.4,79.0 " class="svelte-7zu2uc"></path><path d="M 23.4,79.0 L 23.4,79.0 L 26.2,80.0 " class="svelte-7zu2uc"></path><path d="M 26.2,80.0 L 26.2,80.0 L 28.6,79.0 " class="svelte-7zu2uc"></path><path d="M 28.6,79.0 L 28.6,79.0 L 29.6,76.0 " class="svelte-7zu2uc"></path><path d="M 29.6,76.0 L 29.6,76.0 L 28.0,73.0 " class="svelte-7zu2uc"></path><path d="M 25.1,72.0 L 25.1,72.0 L 28.0,73.0 " class="svelte-7zu2uc"></path><path d="M 33.2,82.0 L 33.2,82.0 L 33.5,78.0 " class="svelte-7zu2uc"></path><path d="M 33.5,78.0 L 33.5,78.0 L 36.1,74.0 " class="svelte-7zu2uc"></path><path d="M 36.1,74.0 L 36.1,74.0 L 37.5,74.0 " class="svelte-7zu2uc"></path><path d="M 37.5,74.0 L 37.5,74.0 L 38.2,77.0 " class="svelte-7zu2uc"></path><path d="M 38.2,77.0 L 38.2,77.0 L 38.3,81.0 " class="svelte-7zu2uc"></path><path d="M 38.3,81.0 L 38.3,81.0 L 38.0,84.0 " class="svelte-7zu2uc"></path><path d="M 33.5,78.0 L 33.5,78.0 L 38.2,80.0 " class="svelte-7zu2uc"></path><path d="M 43.6,76.0 L 43.6,76.0 L 44.0,84.0 " class="svelte-7zu2uc"></path><path d="M 44.0,84.0 L 44.0,84.0 L 46.5,83.0 " class="svelte-7zu2uc"></path><path d="M 46.5,83.0 L 46.5,83.0 L 48.4,81.0 " class="svelte-7zu2uc"></path><path d="M 48.4,81.0 L 48.4,81.0 L 47.9,77.0 " class="svelte-7zu2uc"></path><path d="M 47.9,77.0 L 47.9,77.0 L 45.4,76.0 " class="svelte-7zu2uc"></path><path d="M 43.6,76.0 L 43.6,76.0 L 45.4,76.0 " class="svelte-7zu2uc"></path><path d="M 54.0,75.0 L 54.0,75.0 L 54.2,77.0 " class="svelte-7zu2uc"></path><path d="M 54.2,77.0 L 54.2,77.0 L 54.7,83.0 " class="svelte-7zu2uc"></path><path d="M 58.9,82.0 L 58.9,82.0 L 60.5,75.0 " class="svelte-7zu2uc"></path><path d="M 60.5,75.0 L 60.5,75.0 L 62.1,76.0 " class="svelte-7zu2uc"></path><path d="M 62.1,76.0 L 62.1,76.0 L 65.5,79.0 " class="svelte-7zu2uc"></path><path d="M 65.5,79.0 L 65.5,79.0 L 66.7,78.0 " class="svelte-7zu2uc"></path><path d="M 66.7,78.0 L 66.7,78.0 L 68.6,71.0 " class="svelte-7zu2uc"></path><path d="M 78.2,70.0 L 78.2,70.0 L 75.8,70.0 " class="svelte-7zu2uc"></path><path d="M 75.8,70.0 L 75.8,70.0 L 73.9,70.0 " class="svelte-7zu2uc"></path><path d="M 73.9,70.0 L 73.9,70.0 L 72.4,74.0 " class="svelte-7zu2uc"></path><path d="M 72.4,74.0 L 72.4,74.0 L 72.5,77.0 " class="svelte-7zu2uc"></path><path d="M 72.5,77.0 L 72.5,77.0 L 75.1,79.0 " class="svelte-7zu2uc"></path><path d="M 75.1,79.0 L 75.1,79.0 L 78.2,78.0 " class="svelte-7zu2uc"></path><path d="M 78.2,78.0 L 78.2,78.0 L 78.1,75.0 " class="svelte-7zu2uc"></path><path d="M 78.1,75.0 L 78.1,75.0 L 75.7,75.0 " class="svelte-7zu2uc"></path><path d="M 78.2,78.0 L 78.2,78.0 L 78.9,81.0 " class="svelte-7zu2uc"></path></g><g id="frame2" class="svelte-7zu2uc"><path d="M 18.4,49.0 L 18.4,49.0 L 17.4,40.0 L 17.1,32.0 L 17.5,24.0 L 18.4,15.0 L 18.8,8.0 " class="svelte-7zu2uc"></path><path d="M 18.8,8.0 L 18.8,8.0 L 26.2,9.0 L 34.1,11.0 L 40.4,11.0 L 48.3,10.0 L 55.7,9.0 L 63.0,8.0 L 71.7,6.0 " class="svelte-7zu2uc"></path><path d="M 71.7,6.0 L 71.7,6.0 L 71.5,14.0 L 71.7,21.0 L 72.1,29.0 L 72.5,37.0 L 72.8,45.0 " class="svelte-7zu2uc"></path><path d="M 18.4,49.0 L 18.4,49.0 L 26.6,50.0 L 34.8,52.0 L 41.2,51.0 L 48.8,49.0 L 56.5,48.0 L 63.8,46.0 L 72.8,45.0 " class="svelte-7zu2uc"></path><path d="M 19.7,9.0 L 19.7,9.0 L 25.8,15.0 L 31.9,22.0 L 37.7,27.0 L 44.4,33.0 " class="svelte-7zu2uc"></path><path d="M 44.4,33.0 L 44.4,33.0 L 50.3,26.0 L 57.5,20.0 L 63.3,13.0 L 71.1,7.0 " class="svelte-7zu2uc"></path><path d="M 14.0,70.0 L 14.0,70.0 L 13.9,73.0 " class="svelte-7zu2uc"></path><path d="M 13.9,73.0 L 13.9,73.0 L 12.9,78.0 " class="svelte-7zu2uc"></path><path d="M 12.9,78.0 L 12.9,78.0 L 14.2,81.0 " class="svelte-7zu2uc"></path><path d="M 14.2,81.0 L 14.2,81.0 L 18.1,81.0 " class="svelte-7zu2uc"></path><path d="M 25.1,74.0 L 25.1,74.0 L 22.5,75.0 " class="svelte-7zu2uc"></path><path d="M 22.5,75.0 L 22.5,75.0 L 22.1,77.0 " class="svelte-7zu2uc"></path><path d="M 22.1,77.0 L 22.1,77.0 L 23.5,81.0 " class="svelte-7zu2uc"></path><path d="M 23.5,81.0 L 23.5,81.0 L 26.2,82.0 " class="svelte-7zu2uc"></path><path d="M 26.2,82.0 L 26.2,82.0 L 28.6,81.0 " class="svelte-7zu2uc"></path><path d="M 28.6,81.0 L 28.6,81.0 L 29.4,78.0 " class="svelte-7zu2uc"></path><path d="M 29.4,78.0 L 29.4,78.0 L 27.9,75.0 " class="svelte-7zu2uc"></path><path d="M 25.1,74.0 L 25.1,74.0 L 27.9,75.0 " class="svelte-7zu2uc"></path><path d="M 33.2,83.0 L 33.2,83.0 L 33.5,80.0 " class="svelte-7zu2uc"></path><path d="M 33.5,80.0 L 33.5,80.0 L 35.9,75.0 " class="svelte-7zu2uc"></path><path d="M 35.9,75.0 L 35.9,75.0 L 37.4,75.0 " class="svelte-7zu2uc"></path><path d="M 37.4,75.0 L 37.4,75.0 L 38.3,78.0 " class="svelte-7zu2uc"></path><path d="M 38.3,78.0 L 38.3,78.0 L 38.5,81.0 " class="svelte-7zu2uc"></path><path d="M 38.5,81.0 L 38.5,81.0 L 38.2,85.0 " class="svelte-7zu2uc"></path><path d="M 33.5,80.0 L 33.5,80.0 L 38.3,80.0 " class="svelte-7zu2uc"></path><path d="M 44.1,75.0 L 44.1,75.0 L 44.3,83.0 " class="svelte-7zu2uc"></path><path d="M 44.3,83.0 L 44.3,83.0 L 46.9,82.0 " class="svelte-7zu2uc"></path><path d="M 46.9,82.0 L 46.9,82.0 L 48.9,80.0 " class="svelte-7zu2uc"></path><path d="M 48.9,80.0 L 48.9,80.0 L 48.6,76.0 " class="svelte-7zu2uc"></path><path d="M 48.6,76.0 L 48.6,76.0 L 45.9,75.0 " class="svelte-7zu2uc"></path><path d="M 44.1,75.0 L 44.1,75.0 L 45.9,75.0 " class="svelte-7zu2uc"></path><path d="M 54.7,73.0 L 54.7,73.0 L 54.9,75.0 " class="svelte-7zu2uc"></path><path d="M 54.9,75.0 L 54.9,75.0 L 54.9,81.0 " class="svelte-7zu2uc"></path><path d="M 59.0,80.0 L 59.0,80.0 L 60.8,73.0 " class="svelte-7zu2uc"></path><path d="M 60.8,73.0 L 60.8,73.0 L 62.3,73.0 " class="svelte-7zu2uc"></path><path d="M 62.3,73.0 L 62.3,73.0 L 65.5,77.0 " class="svelte-7zu2uc"></path><path d="M 65.5,77.0 L 65.5,77.0 L 66.7,77.0 " class="svelte-7zu2uc"></path><path d="M 66.7,77.0 L 66.7,77.0 L 68.4,70.0 " class="svelte-7zu2uc"></path><path d="M 78.1,70.0 L 78.1,70.0 L 75.6,69.0 " class="svelte-7zu2uc"></path><path d="M 75.6,69.0 L 75.6,69.0 L 73.6,70.0 " class="svelte-7zu2uc"></path><path d="M 73.6,70.0 L 73.6,70.0 L 72.3,73.0 " class="svelte-7zu2uc"></path><path d="M 72.3,73.0 L 72.3,73.0 L 72.5,76.0 " class="svelte-7zu2uc"></path><path d="M 72.5,76.0 L 72.5,76.0 L 75.4,78.0 " class="svelte-7zu2uc"></path><path d="M 75.4,78.0 L 75.4,78.0 L 78.6,77.0 " class="svelte-7zu2uc"></path><path d="M 78.6,77.0 L 78.6,77.0 L 78.4,75.0 " class="svelte-7zu2uc"></path><path d="M 78.4,75.0 L 78.4,75.0 L 75.8,75.0 " class="svelte-7zu2uc"></path><path d="M 78.6,77.0 L 78.6,77.0 L 79.5,81.0 " class="svelte-7zu2uc"></path></g><g id="frame3" class="svelte-7zu2uc"><path d="M 21.6,51.0 L 21.6,51.0 L 21.1,44.0 L 19.7,36.0 L 18.0,28.0 L 16.8,19.0 L 16.0,11.0 " class="svelte-7zu2uc"></path><path d="M 16.0,11.0 L 16.0,11.0 L 24.8,13.0 L 33.6,13.0 L 41.2,10.0 L 49.5,7.0 L 57.6,7.0 L 64.0,6.0 L 71.6,6.0 " class="svelte-7zu2uc"></path><path d="M 71.6,6.0 L 71.6,6.0 L 71.4,14.0 L 71.5,21.0 L 71.3,29.0 L 71.1,37.0 L 71.3,44.0 " class="svelte-7zu2uc"></path><path d="M 21.6,51.0 L 21.6,51.0 L 27.7,51.0 L 35.0,52.0 L 40.8,50.0 L 48.5,47.0 L 55.8,46.0 L 62.8,44.0 L 71.3,44.0 " class="svelte-7zu2uc"></path><path d="M 16.9,12.0 L 16.9,12.0 L 24.8,19.0 L 31.6,24.0 L 38.0,27.0 L 44.8,32.0 " class="svelte-7zu2uc"></path><path d="M 44.8,32.0 L 44.8,32.0 L 50.8,24.0 L 58.6,17.0 L 64.2,12.0 L 71.1,7.0 " class="svelte-7zu2uc"></path><path d="M 14.2,71.0 L 14.2,71.0 L 13.9,75.0 " class="svelte-7zu2uc"></path><path d="M 13.9,75.0 L 13.9,75.0 L 12.8,80.0 " class="svelte-7zu2uc"></path><path d="M 12.8,80.0 L 12.8,80.0 L 14.1,83.0 " class="svelte-7zu2uc"></path><path d="M 14.1,83.0 L 14.1,83.0 L 17.9,83.0 " class="svelte-7zu2uc"></path><path d="M 25.6,75.0 L 25.6,75.0 L 22.8,76.0 " class="svelte-7zu2uc"></path><path d="M 22.8,76.0 L 22.8,76.0 L 22.3,79.0 " class="svelte-7zu2uc"></path><path d="M 22.3,79.0 L 22.3,79.0 L 23.5,83.0 " class="svelte-7zu2uc"></path><path d="M 23.5,83.0 L 23.5,83.0 L 26.2,83.0 " class="svelte-7zu2uc"></path><path d="M 26.2,83.0 L 26.2,83.0 L 28.8,81.0 " class="svelte-7zu2uc"></path><path d="M 28.8,81.0 L 28.8,81.0 L 29.8,78.0 " class="svelte-7zu2uc"></path><path d="M 29.8,78.0 L 29.8,78.0 L 28.4,75.0 " class="svelte-7zu2uc"></path><path d="M 25.6,75.0 L 25.6,75.0 L 28.4,75.0 " class="svelte-7zu2uc"></path><path d="M 33.2,83.0 L 33.2,83.0 L 33.6,80.0 " class="svelte-7zu2uc"></path><path d="M 33.6,80.0 L 33.6,80.0 L 36.3,74.0 " class="svelte-7zu2uc"></path><path d="M 36.3,74.0 L 36.3,74.0 L 37.7,75.0 " class="svelte-7zu2uc"></path><path d="M 37.7,75.0 L 37.7,75.0 L 38.3,77.0 " class="svelte-7zu2uc"></path><path d="M 38.3,77.0 L 38.3,77.0 L 38.4,81.0 " class="svelte-7zu2uc"></path><path d="M 38.4,81.0 L 38.4,81.0 L 38.0,84.0 " class="svelte-7zu2uc"></path><path d="M 33.6,80.0 L 33.6,80.0 L 38.2,80.0 " class="svelte-7zu2uc"></path><path d="M 43.9,73.0 L 43.9,73.0 L 44.0,82.0 " class="svelte-7zu2uc"></path><path d="M 44.0,82.0 L 44.0,82.0 L 46.4,81.0 " class="svelte-7zu2uc"></path><path d="M 46.4,81.0 L 46.4,81.0 L 48.3,78.0 " class="svelte-7zu2uc"></path><path d="M 48.3,78.0 L 48.3,78.0 L 48.0,74.0 " class="svelte-7zu2uc"></path><path d="M 48.0,74.0 L 48.0,74.0 L 45.6,73.0 " class="svelte-7zu2uc"></path><path d="M 43.9,73.0 L 43.9,73.0 L 45.6,73.0 " class="svelte-7zu2uc"></path><path d="M 54.0,71.0 L 54.0,71.0 L 54.1,74.0 " class="svelte-7zu2uc"></path><path d="M 54.1,74.0 L 54.1,74.0 L 54.3,80.0 " class="svelte-7zu2uc"></path><path d="M 58.3,79.0 L 58.3,79.0 L 60.0,72.0 " class="svelte-7zu2uc"></path><path d="M 60.0,72.0 L 60.0,72.0 L 61.5,73.0 " class="svelte-7zu2uc"></path><path d="M 61.5,73.0 L 61.5,73.0 L 64.8,77.0 " class="svelte-7zu2uc"></path><path d="M 64.8,77.0 L 64.8,77.0 L 66.1,77.0 " class="svelte-7zu2uc"></path><path d="M 66.1,77.0 L 66.1,77.0 L 67.7,70.0 " class="svelte-7zu2uc"></path><path d="M 78.1,72.0 L 78.1,72.0 L 75.4,71.0 " class="svelte-7zu2uc"></path><path d="M 75.4,71.0 L 75.4,71.0 L 73.3,71.0 " class="svelte-7zu2uc"></path><path d="M 73.3,71.0 L 73.3,71.0 L 72.0,74.0 " class="svelte-7zu2uc"></path><path d="M 72.0,74.0 L 72.0,74.0 L 72.2,77.0 " class="svelte-7zu2uc"></path><path d="M 72.2,77.0 L 72.2,77.0 L 75.1,79.0 " class="svelte-7zu2uc"></path><path d="M 75.1,79.0 L 75.1,79.0 L 78.5,79.0 " class="svelte-7zu2uc"></path><path d="M 78.5,79.0 L 78.5,79.0 L 78.3,76.0 " class="svelte-7zu2uc"></path><path d="M 78.3,76.0 L 78.3,76.0 L 75.7,76.0 " class="svelte-7zu2uc"></path><path d="M 78.5,79.0 L 78.5,79.0 L 79.3,82.0 " class="svelte-7zu2uc"></path></g><g id="frame4" class="svelte-7zu2uc"><path d="M 18.3,51.0 L 18.3,51.0 L 19.5,43.0 L 21.0,36.0 L 21.7,29.0 L 20.9,21.0 L 19.3,13.0 " class="svelte-7zu2uc"></path><path d="M 19.3,13.0 L 19.3,13.0 L 26.8,13.0 L 34.7,13.0 L 40.8,10.0 L 48.6,8.0 L 56.6,8.0 L 64.5,8.0 L 73.2,8.0 " class="svelte-7zu2uc"></path><path d="M 73.2,8.0 L 73.2,8.0 L 73.0,16.0 L 72.7,23.0 L 72.3,30.0 L 71.8,38.0 L 71.4,45.0 " class="svelte-7zu2uc"></path><path d="M 18.3,51.0 L 18.3,51.0 L 26.1,51.0 L 34.0,50.0 L 40.3,47.0 L 48.2,45.0 L 55.6,45.0 L 62.8,44.0 L 71.4,45.0 " class="svelte-7zu2uc"></path><path d="M 20.5,15.0 L 20.5,15.0 L 27.3,19.0 L 34.5,23.0 L 39.3,26.0 L 45.6,30.0 " class="svelte-7zu2uc"></path><path d="M 45.6,30.0 L 45.6,30.0 L 51.0,23.0 L 58.5,18.0 L 65.1,13.0 L 72.7,9.0 " class="svelte-7zu2uc"></path><path d="M 13.9,73.0 L 13.9,73.0 L 13.8,77.0 " class="svelte-7zu2uc"></path><path d="M 13.8,77.0 L 13.8,77.0 L 13.1,81.0 " class="svelte-7zu2uc"></path><path d="M 13.1,81.0 L 13.1,81.0 L 14.3,84.0 " class="svelte-7zu2uc"></path><path d="M 14.3,84.0 L 14.3,84.0 L 17.8,85.0 " class="svelte-7zu2uc"></path><path d="M 24.8,76.0 L 24.8,76.0 L 22.1,77.0 " class="svelte-7zu2uc"></path><path d="M 22.1,77.0 L 22.1,77.0 L 21.7,80.0 " class="svelte-7zu2uc"></path><path d="M 21.7,80.0 L 21.7,80.0 L 23.0,84.0 " class="svelte-7zu2uc"></path><path d="M 23.0,84.0 L 23.0,84.0 L 25.6,84.0 " class="svelte-7zu2uc"></path><path d="M 25.6,84.0 L 25.6,84.0 L 28.0,82.0 " class="svelte-7zu2uc"></path><path d="M 28.0,82.0 L 28.0,82.0 L 29.0,78.0 " class="svelte-7zu2uc"></path><path d="M 29.0,78.0 L 29.0,78.0 L 27.6,76.0 " class="svelte-7zu2uc"></path><path d="M 24.8,76.0 L 24.8,76.0 L 27.6,76.0 " class="svelte-7zu2uc"></path><path d="M 32.5,83.0 L 32.5,83.0 L 32.8,79.0 " class="svelte-7zu2uc"></path><path d="M 32.8,79.0 L 32.8,79.0 L 35.7,73.0 " class="svelte-7zu2uc"></path><path d="M 35.7,73.0 L 35.7,73.0 L 37.1,73.0 " class="svelte-7zu2uc"></path><path d="M 37.1,73.0 L 37.1,73.0 L 37.6,76.0 " class="svelte-7zu2uc"></path><path d="M 37.6,76.0 L 37.6,76.0 L 37.7,80.0 " class="svelte-7zu2uc"></path><path d="M 37.7,80.0 L 37.7,80.0 L 37.5,83.0 " class="svelte-7zu2uc"></path><path d="M 32.8,79.0 L 32.8,79.0 L 37.5,79.0 " class="svelte-7zu2uc"></path><path d="M 43.5,72.0 L 43.5,72.0 L 43.6,80.0 " class="svelte-7zu2uc"></path><path d="M 43.6,80.0 L 43.6,80.0 L 46.1,79.0 " class="svelte-7zu2uc"></path><path d="M 46.1,79.0 L 46.1,79.0 L 48.0,77.0 " class="svelte-7zu2uc"></path><path d="M 48.0,77.0 L 48.0,77.0 L 47.7,73.0 " class="svelte-7zu2uc"></path><path d="M 47.7,73.0 L 47.7,73.0 L 45.3,72.0 " class="svelte-7zu2uc"></path><path d="M 43.5,72.0 L 43.5,72.0 L 45.3,72.0 " class="svelte-7zu2uc"></path><path d="M 54.0,70.0 L 54.0,70.0 L 54.1,73.0 " class="svelte-7zu2uc"></path><path d="M 54.1,73.0 L 54.1,73.0 L 54.4,79.0 " class="svelte-7zu2uc"></path><path d="M 58.6,79.0 L 58.6,79.0 L 60.3,72.0 " class="svelte-7zu2uc"></path><path d="M 60.3,72.0 L 60.3,72.0 L 61.8,73.0 " class="svelte-7zu2uc"></path><path d="M 61.8,73.0 L 61.8,73.0 L 65.2,77.0 " class="svelte-7zu2uc"></path><path d="M 65.2,77.0 L 65.2,77.0 L 66.4,78.0 " class="svelte-7zu2uc"></path><path d="M 66.4,78.0 L 66.4,78.0 L 68.1,71.0 " class="svelte-7zu2uc"></path><path d="M 78.0,74.0 L 78.0,74.0 L 75.6,73.0 " class="svelte-7zu2uc"></path><path d="M 75.6,73.0 L 75.6,73.0 L 73.6,72.0 " class="svelte-7zu2uc"></path><path d="M 73.6,72.0 L 73.6,72.0 L 72.2,75.0 " class="svelte-7zu2uc"></path><path d="M 72.2,75.0 L 72.2,75.0 L 72.3,79.0 " class="svelte-7zu2uc"></path><path d="M 72.3,79.0 L 72.3,79.0 L 75.0,81.0 " class="svelte-7zu2uc"></path><path d="M 75.0,81.0 L 75.0,81.0 L 78.2,81.0 " class="svelte-7zu2uc"></path><path d="M 78.2,81.0 L 78.2,81.0 L 78.1,79.0 " class="svelte-7zu2uc"></path><path d="M 78.1,79.0 L 78.1,79.0 L 75.6,78.0 " class="svelte-7zu2uc"></path><path d="M 78.2,81.0 L 78.2,81.0 L 78.9,85.0 " class="svelte-7zu2uc"></path></g><g id="frame5" class="svelte-7zu2uc"><path d="M 18.5,51.0 L 18.5,51.0 L 17.9,43.0 L 17.8,35.0 L 18.1,27.0 L 18.4,19.0 L 18.4,12.0 " class="svelte-7zu2uc"></path><path d="M 18.4,12.0 L 18.4,12.0 L 27.2,10.0 L 36.7,9.0 L 44.9,9.0 L 51.1,8.0 L 58.5,10.0 L 64.2,12.0 L 71.7,12.0 " class="svelte-7zu2uc"></path><path d="M 71.7,12.0 L 71.7,12.0 L 71.6,20.0 L 71.8,27.0 L 72.0,34.0 L 72.2,40.0 L 72.3,48.0 " class="svelte-7zu2uc"></path><path d="M 18.5,51.0 L 18.5,51.0 L 25.7,49.0 L 33.3,48.0 L 39.9,45.0 L 48.2,44.0 L 56.0,46.0 L 63.4,47.0 L 72.3,48.0 " class="svelte-7zu2uc"></path><path d="M 19.5,13.0 L 19.5,13.0 L 26.7,16.0 L 34.6,21.0 L 39.9,24.0 L 46.5,29.0 " class="svelte-7zu2uc"></path><path d="M 46.5,29.0 L 46.5,29.0 L 52.6,24.0 L 59.6,20.0 L 64.6,17.0 L 71.2,13.0 " class="svelte-7zu2uc"></path><path d="M 13.7,74.0 L 13.7,74.0 L 13.8,77.0 " class="svelte-7zu2uc"></path><path d="M 13.8,77.0 L 13.8,77.0 L 13.1,82.0 " class="svelte-7zu2uc"></path><path d="M 13.1,82.0 L 13.1,82.0 L 14.5,84.0 " class="svelte-7zu2uc"></path><path d="M 14.5,84.0 L 14.5,84.0 L 18.0,84.0 " class="svelte-7zu2uc"></path><path d="M 24.8,74.0 L 24.8,74.0 L 22.2,76.0 " class="svelte-7zu2uc"></path><path d="M 22.2,76.0 L 22.2,76.0 L 21.9,79.0 " class="svelte-7zu2uc"></path><path d="M 21.9,79.0 L 21.9,79.0 L 23.2,82.0 " class="svelte-7zu2uc"></path><path d="M 23.2,82.0 L 23.2,82.0 L 25.9,82.0 " class="svelte-7zu2uc"></path><path d="M 25.9,82.0 L 25.9,82.0 L 28.3,79.0 " class="svelte-7zu2uc"></path><path d="M 28.3,79.0 L 28.3,79.0 L 29.2,76.0 " class="svelte-7zu2uc"></path><path d="M 29.2,76.0 L 29.2,76.0 L 27.7,74.0 " class="svelte-7zu2uc"></path><path d="M 24.8,74.0 L 24.8,74.0 L 27.7,74.0 " class="svelte-7zu2uc"></path><path d="M 32.9,80.0 L 32.9,80.0 L 33.2,77.0 " class="svelte-7zu2uc"></path><path d="M 33.2,77.0 L 33.2,77.0 L 35.8,71.0 " class="svelte-7zu2uc"></path><path d="M 35.8,71.0 L 35.8,71.0 L 37.3,71.0 " class="svelte-7zu2uc"></path><path d="M 37.3,71.0 L 37.3,71.0 L 37.9,74.0 " class="svelte-7zu2uc"></path><path d="M 37.9,74.0 L 37.9,74.0 L 38.1,77.0 " class="svelte-7zu2uc"></path><path d="M 38.1,77.0 L 38.1,77.0 L 37.8,81.0 " class="svelte-7zu2uc"></path><path d="M 33.2,77.0 L 33.2,77.0 L 37.9,76.0 " class="svelte-7zu2uc"></path><path d="M 43.8,70.0 L 43.8,70.0 L 44.0,79.0 " class="svelte-7zu2uc"></path><path d="M 44.0,79.0 L 44.0,79.0 L 46.5,78.0 " class="svelte-7zu2uc"></path><path d="M 46.5,78.0 L 46.5,78.0 L 48.4,76.0 " class="svelte-7zu2uc"></path><path d="M 48.4,76.0 L 48.4,76.0 L 48.1,72.0 " class="svelte-7zu2uc"></path><path d="M 48.1,72.0 L 48.1,72.0 L 45.6,70.0 " class="svelte-7zu2uc"></path><path d="M 43.8,70.0 L 43.8,70.0 L 45.6,70.0 " class="svelte-7zu2uc"></path><path d="M 54.3,71.0 L 54.3,71.0 L 54.5,73.0 " class="svelte-7zu2uc"></path><path d="M 54.5,73.0 L 54.5,73.0 L 54.5,79.0 " class="svelte-7zu2uc"></path><path d="M 58.6,80.0 L 58.6,80.0 L 60.5,73.0 " class="svelte-7zu2uc"></path><path d="M 60.5,73.0 L 60.5,73.0 L 62.0,74.0 " class="svelte-7zu2uc"></path><path d="M 62.0,74.0 L 62.0,74.0 L 65.3,79.0 " class="svelte-7zu2uc"></path><path d="M 65.3,79.0 L 65.3,79.0 L 66.6,80.0 " class="svelte-7zu2uc"></path><path d="M 66.6,80.0 L 66.6,80.0 L 68.4,73.0 " class="svelte-7zu2uc"></path><path d="M 78.4,75.0 L 78.4,75.0 L 75.9,74.0 " class="svelte-7zu2uc"></path><path d="M 75.9,74.0 L 75.9,74.0 L 73.9,74.0 " class="svelte-7zu2uc"></path><path d="M 73.9,74.0 L 73.9,74.0 L 72.5,77.0 " class="svelte-7zu2uc"></path><path d="M 72.5,77.0 L 72.5,77.0 L 72.5,81.0 " class="svelte-7zu2uc"></path><path d="M 72.5,81.0 L 72.5,81.0 L 75.3,83.0 " class="svelte-7zu2uc"></path><path d="M 75.3,83.0 L 75.3,83.0 L 78.5,82.0 " class="svelte-7zu2uc"></path><path d="M 78.5,82.0 L 78.5,82.0 L 78.4,80.0 " class="svelte-7zu2uc"></path><path d="M 78.4,80.0 L 78.4,80.0 L 75.9,80.0 " class="svelte-7zu2uc"></path><path d="M 78.5,82.0 L 78.5,82.0 L 79.1,86.0 " class="svelte-7zu2uc"></path></g><g id="frame6" class="svelte-7zu2uc"><path d="M 17.6,48.0 L 17.6,48.0 L 18.3,41.0 L 18.9,33.0 L 18.9,26.0 L 18.6,18.0 L 18.3,10.0 " class="svelte-7zu2uc"></path><path d="M 18.3,10.0 L 18.3,10.0 L 25.8,9.0 L 34.1,8.0 L 41.8,8.0 L 50.5,9.0 L 59.9,11.0 L 67.7,13.0 L 73.9,13.0 " class="svelte-7zu2uc"></path><path d="M 73.9,13.0 L 73.9,13.0 L 74.3,21.0 L 73.9,29.0 L 73.1,36.0 L 72.3,43.0 L 71.8,50.0 " class="svelte-7zu2uc"></path><path d="M 17.6,48.0 L 17.6,48.0 L 25.1,47.0 L 32.6,45.0 L 39.8,44.0 L 48.4,46.0 L 56.5,48.0 L 63.6,50.0 L 71.8,50.0 " class="svelte-7zu2uc"></path><path d="M 19.2,11.0 L 19.2,11.0 L 25.6,15.0 L 32.2,19.0 L 38.6,23.0 L 46.1,30.0 " class="svelte-7zu2uc"></path><path d="M 46.1,30.0 L 46.1,30.0 L 53.4,26.0 L 61.4,23.0 L 68.8,19.0 L 73.6,14.0 " class="svelte-7zu2uc"></path><path d="M 13.9,73.0 L 13.9,73.0 L 13.8,76.0 " class="svelte-7zu2uc"></path><path d="M 13.8,76.0 L 13.8,76.0 L 12.7,81.0 " class="svelte-7zu2uc"></path><path d="M 12.7,81.0 L 12.7,81.0 L 13.9,84.0 " class="svelte-7zu2uc"></path><path d="M 13.9,84.0 L 13.9,84.0 L 17.6,83.0 " class="svelte-7zu2uc"></path><path d="M 25.1,72.0 L 25.1,72.0 L 22.4,74.0 " class="svelte-7zu2uc"></path><path d="M 22.4,74.0 L 22.4,74.0 L 21.9,77.0 " class="svelte-7zu2uc"></path><path d="M 21.9,77.0 L 21.9,77.0 L 23.1,81.0 " class="svelte-7zu2uc"></path><path d="M 23.1,81.0 L 23.1,81.0 L 25.8,80.0 " class="svelte-7zu2uc"></path><path d="M 25.8,80.0 L 25.8,80.0 L 28.4,77.0 " class="svelte-7zu2uc"></path><path d="M 28.4,77.0 L 28.4,77.0 L 29.4,74.0 " class="svelte-7zu2uc"></path><path d="M 29.4,74.0 L 29.4,74.0 L 28.0,72.0 " class="svelte-7zu2uc"></path><path d="M 25.1,72.0 L 25.1,72.0 L 28.0,72.0 " class="svelte-7zu2uc"></path><path d="M 33.1,79.0 L 33.1,79.0 L 33.4,75.0 " class="svelte-7zu2uc"></path><path d="M 33.4,75.0 L 33.4,75.0 L 36.0,70.0 " class="svelte-7zu2uc"></path><path d="M 36.0,70.0 L 36.0,70.0 L 37.4,70.0 " class="svelte-7zu2uc"></path><path d="M 37.4,70.0 L 37.4,70.0 L 38.1,73.0 " class="svelte-7zu2uc"></path><path d="M 38.1,73.0 L 38.1,73.0 L 38.3,76.0 " class="svelte-7zu2uc"></path><path d="M 38.3,76.0 L 38.3,76.0 L 38.1,80.0 " class="svelte-7zu2uc"></path><path d="M 33.4,75.0 L 33.4,75.0 L 38.2,75.0 " class="svelte-7zu2uc"></path><path d="M 43.8,70.0 L 43.8,70.0 L 44.2,79.0 " class="svelte-7zu2uc"></path><path d="M 44.2,79.0 L 44.2,79.0 L 46.7,78.0 " class="svelte-7zu2uc"></path><path d="M 46.7,78.0 L 46.7,78.0 L 48.6,77.0 " class="svelte-7zu2uc"></path><path d="M 48.6,77.0 L 48.6,77.0 L 48.2,73.0 " class="svelte-7zu2uc"></path><path d="M 48.2,73.0 L 48.2,73.0 L 45.6,71.0 " class="svelte-7zu2uc"></path><path d="M 43.8,70.0 L 43.8,70.0 L 45.6,71.0 " class="svelte-7zu2uc"></path><path d="M 54.4,72.0 L 54.4,72.0 L 54.6,75.0 " class="svelte-7zu2uc"></path><path d="M 54.6,75.0 L 54.6,75.0 L 54.7,81.0 " class="svelte-7zu2uc"></path><path d="M 58.7,82.0 L 58.7,82.0 L 60.6,75.0 " class="svelte-7zu2uc"></path><path d="M 60.6,75.0 L 60.6,75.0 L 62.1,76.0 " class="svelte-7zu2uc"></path><path d="M 62.1,76.0 L 62.1,76.0 L 65.1,81.0 " class="svelte-7zu2uc"></path><path d="M 65.1,81.0 L 65.1,81.0 L 66.3,81.0 " class="svelte-7zu2uc"></path><path d="M 66.3,81.0 L 66.3,81.0 L 68.3,75.0 " class="svelte-7zu2uc"></path><path d="M 78.3,75.0 L 78.3,75.0 L 75.7,75.0 " class="svelte-7zu2uc"></path><path d="M 75.7,75.0 L 75.7,75.0 L 73.7,75.0 " class="svelte-7zu2uc"></path><path d="M 73.7,75.0 L 73.7,75.0 L 72.2,78.0 " class="svelte-7zu2uc"></path><path d="M 72.2,78.0 L 72.2,78.0 L 72.2,82.0 " class="svelte-7zu2uc"></path><path d="M 72.2,82.0 L 72.2,82.0 L 75.0,84.0 " class="svelte-7zu2uc"></path><path d="M 75.0,84.0 L 75.0,84.0 L 78.3,82.0 " class="svelte-7zu2uc"></path><path d="M 78.3,82.0 L 78.3,82.0 L 78.2,80.0 " class="svelte-7zu2uc"></path><path d="M 78.2,80.0 L 78.2,80.0 L 75.7,80.0 " class="svelte-7zu2uc"></path><path d="M 78.3,82.0 L 78.3,82.0 L 79.1,86.0 " class="svelte-7zu2uc"></path></g><g id="frame7" class="svelte-7zu2uc"><path d="M 16.1,46.0 L 16.1,46.0 L 16.2,38.0 L 16.8,30.0 L 18.0,23.0 L 19.5,15.0 L 20.6,8.0 " class="svelte-7zu2uc"></path><path d="M 20.6,8.0 L 20.6,8.0 L 27.6,7.0 L 35.6,8.0 L 41.9,9.0 L 49.3,11.0 L 57.4,13.0 L 64.6,13.0 L 72.8,12.0 " class="svelte-7zu2uc"></path><path d="M 72.8,12.0 L 72.8,12.0 L 73.3,19.0 L 74.2,27.0 L 75.0,35.0 L 74.8,43.0 L 73.9,51.0 " class="svelte-7zu2uc"></path><path d="M 16.1,46.0 L 16.1,46.0 L 24.7,45.0 L 32.6,45.0 L 39.9,46.0 L 48.8,48.0 L 57.7,51.0 L 65.8,52.0 L 73.9,51.0 " class="svelte-7zu2uc"></path><path d="M 21.5,9.0 L 21.5,9.0 L 26.6,13.0 L 32.6,19.0 L 38.1,24.0 L 45.2,31.0 " class="svelte-7zu2uc"></path><path d="M 45.2,31.0 L 45.2,31.0 L 51.7,28.0 L 59.5,23.0 L 65.5,19.0 L 72.3,13.0 " class="svelte-7zu2uc"></path><path d="M 14.2,70.0 L 14.2,70.0 L 14.1,74.0 " class="svelte-7zu2uc"></path><path d="M 14.1,74.0 L 14.1,74.0 L 13.2,79.0 " class="svelte-7zu2uc"></path><path d="M 13.2,79.0 L 13.2,79.0 L 14.4,81.0 " class="svelte-7zu2uc"></path><path d="M 14.4,81.0 L 14.4,81.0 L 18.0,80.0 " class="svelte-7zu2uc"></path><path d="M 25.3,70.0 L 25.3,70.0 L 22.6,72.0 " class="svelte-7zu2uc"></path><path d="M 22.6,72.0 L 22.6,72.0 L 22.1,75.0 " class="svelte-7zu2uc"></path><path d="M 22.1,75.0 L 22.1,75.0 L 23.2,79.0 " class="svelte-7zu2uc"></path><path d="M 23.2,79.0 L 23.2,79.0 L 25.9,78.0 " class="svelte-7zu2uc"></path><path d="M 25.9,78.0 L 25.9,78.0 L 28.4,76.0 " class="svelte-7zu2uc"></path><path d="M 28.4,76.0 L 28.4,76.0 L 29.6,73.0 " class="svelte-7zu2uc"></path><path d="M 29.6,73.0 L 29.6,73.0 L 28.1,70.0 " class="svelte-7zu2uc"></path><path d="M 25.3,70.0 L 25.3,70.0 L 28.1,70.0 " class="svelte-7zu2uc"></path><path d="M 32.9,78.0 L 32.9,78.0 L 33.4,75.0 " class="svelte-7zu2uc"></path><path d="M 33.4,75.0 L 33.4,75.0 L 36.1,70.0 " class="svelte-7zu2uc"></path><path d="M 36.1,70.0 L 36.1,70.0 L 37.6,71.0 " class="svelte-7zu2uc"></path><path d="M 37.6,71.0 L 37.6,71.0 L 38.2,73.0 " class="svelte-7zu2uc"></path><path d="M 38.2,73.0 L 38.2,73.0 L 38.2,77.0 " class="svelte-7zu2uc"></path><path d="M 38.2,77.0 L 38.2,77.0 L 37.8,81.0 " class="svelte-7zu2uc"></path><path d="M 33.4,75.0 L 33.4,75.0 L 38.1,76.0 " class="svelte-7zu2uc"></path><path d="M 43.8,72.0 L 43.8,72.0 L 44.1,80.0 " class="svelte-7zu2uc"></path><path d="M 44.1,80.0 L 44.1,80.0 L 46.6,80.0 " class="svelte-7zu2uc"></path><path d="M 46.6,80.0 L 46.6,80.0 L 48.5,79.0 " class="svelte-7zu2uc"></path><path d="M 48.5,79.0 L 48.5,79.0 L 48.1,75.0 " class="svelte-7zu2uc"></path><path d="M 48.1,75.0 L 48.1,75.0 L 45.6,73.0 " class="svelte-7zu2uc"></path><path d="M 43.8,72.0 L 43.8,72.0 L 45.6,73.0 " class="svelte-7zu2uc"></path><path d="M 54.0,75.0 L 54.0,75.0 L 54.2,77.0 " class="svelte-7zu2uc"></path><path d="M 54.2,77.0 L 54.2,77.0 L 54.7,83.0 " class="svelte-7zu2uc"></path><path d="M 58.7,83.0 L 58.7,83.0 L 60.1,77.0 " class="svelte-7zu2uc"></path><path d="M 60.1,77.0 L 60.1,77.0 L 61.7,78.0 " class="svelte-7zu2uc"></path><path d="M 61.7,78.0 L 61.7,78.0 L 65.0,82.0 " class="svelte-7zu2uc"></path><path d="M 65.0,82.0 L 65.0,82.0 L 66.3,82.0 " class="svelte-7zu2uc"></path><path d="M 66.3,82.0 L 66.3,82.0 L 67.9,75.0 " class="svelte-7zu2uc"></path><path d="M 78.0,74.0 L 78.0,74.0 L 75.4,74.0 " class="svelte-7zu2uc"></path><path d="M 75.4,74.0 L 75.4,74.0 L 73.4,75.0 " class="svelte-7zu2uc"></path><path d="M 73.4,75.0 L 73.4,75.0 L 72.0,78.0 " class="svelte-7zu2uc"></path><path d="M 72.0,78.0 L 72.0,78.0 L 72.1,81.0 " class="svelte-7zu2uc"></path><path d="M 72.1,81.0 L 72.1,81.0 L 74.9,83.0 " class="svelte-7zu2uc"></path><path d="M 74.9,83.0 L 74.9,83.0 L 78.2,81.0 " class="svelte-7zu2uc"></path><path d="M 78.2,81.0 L 78.2,81.0 L 78.1,79.0 " class="svelte-7zu2uc"></path><path d="M 78.1,79.0 L 78.1,79.0 L 75.5,79.0 " class="svelte-7zu2uc"></path><path d="M 78.2,81.0 L 78.2,81.0 L 79.0,84.0 " class="svelte-7zu2uc"></path></g></svg></div></div>',
);

export { _c0, _c0$1, _c0$2, _obj, _v0, arrowbox, checkList, createMaterial, dialogBox, dot, emojiList, endScreen, getBatchedIcons, mainController, questBox, root_1, scene2D, scene3D, scenes, sideButtons, squareGeo2, squareGeo3, textbox, textbox$1, title, titlebox, titlebox$1, traitarrows, uiScene, zoneTitles };
