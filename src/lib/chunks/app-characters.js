// app-characters — reconstructed from messenger.abeto.co bundle (Vite chunk App3D-DwM1eiaC.js)
import { BatchedMesh, Box3, BufferAttribute, BufferGeometry, Color, DataTexture, DynamicDrawUsage, Euler, FloatType, Frustum, Group, Matrix4, Mesh, Object3D, Quaternion, RGBAFormat, ShaderMaterial, Sphere, Vector2, Vector3, commonjsGlobal, getDefaultExportFromCjs } from './vendor-three-core.js';
import { blendmodes_default, characterBatchedSkinnedMesh, collisionPhysics, encoding_default, fit_default, global$1, globalUBO_default, lerpfriction_default, matrixutils_default, msdf_default, particlesGPU$1 } from './app-world.js';
import { geometryLoader, textureLoader } from './vendor-ktx2-gltf.js';
import { client$1, createTween, ease, events$1, gamepad$1, math, miscutils, renderInfo, utils } from './app-core.js';
import { Ee, L, Ye, oe, ze } from './vendor-svelte-runtime.js';

class controlsCirlces extends Group {
  constructor(e) {
    (super(),
      (this.name = "PlayerControls UI"),
      (this.visible = !0),
      (this.frustumCulled = !1),
      (this.matrixWorldAutoUpdate = !1),
      (this._controls = e),
      (this._touchPosition = new Vector2()),
      (this._touchActive = 0),
      (this._touchScale = 1),
      (this._jumpAnimVar = { value: 0 }),
      this._createMoveCircle(),
      this._createJumpCircle());
  }
  _createMoveCircle() {
    const e = new ShaderMaterial({
      uniformsGroups: [global$1.UBO],
      uniforms: {
        tCircles: { value: textureLoader.load("controls/circles.avif") },
        uInnerPos: { value: new Vector2() },
        uScale: { value: 1 },
        uAlpha: { value: 1 },
        uSize: { value: 430 },
      },
      vertexShader: `
                ${globalUBO_default}

                uniform float uScale;
                uniform float uSize;
                varying vec2 vUv;

                void main() {
                    vUv = uv;

                    vec3 pos = position;
                    pos.x /= aspect;
                    pos /= resolutionUI.y / (uSize * uScale);

                    gl_Position = modelMatrix * vec4(pos, 1.0);
                }
            `,
      fragmentShader: `
                ${blendmodes_default}

                uniform sampler2D tCircles;
                uniform vec2 uInnerPos;
                uniform float uAlpha;

                varying vec2 vUv;

                void main() {
                    vec2 bg = texture2D(tCircles, vUv).rg;
                    vec4 color = vec4(vec3(mix(vec3(0.0), vec3(1.0), bg.x)), bg.y);

                    float inner = texture2D(tCircles, vUv + uInnerPos).b;
                    color.rgb = blendScreen(color.rgb, vec3(mix(vec3(0.0), vec3(1.0), inner)));
                    color.a = max(color.a, inner * 0.6);

                    gl_FragColor = color;
                    gl_FragColor.a *= uAlpha;
                }
            `,
      transparent: !0,
      depthWrite: !1,
      depthTest: !1,
    });
    ((this._moveCircle = new Mesh(utils.plane, e)),
      (this._moveCircle.isCharacterControls = !0),
      (this._moveCircle.name = "Move Circle"),
      (this._moveCircle.frustumCulled = !1),
      (this._moveCircle.renderOrder = 99999),
      (this._moveCircle.castShadow = !1),
      (this._moveCircle.receiveShadow = !1),
      (this._moveCircle.visible = !1),
      this.add(this._moveCircle));
  }
  _createJumpCircle() {
    const e = new ShaderMaterial({
      uniformsGroups: [global$1.UBO],
      uniforms: { uScale: { value: 1 }, uAlpha: { value: 1 } },
      vertexShader: `
                ${globalUBO_default}

                uniform float uScale;
                varying vec2 vUv;

                void main() {
                    vUv = uv;

                    vec3 pos = position;
                    pos.x /= aspect;
                    pos /= resolutionUI.y / (300.0 * uScale);

                    gl_Position = modelMatrix * vec4(pos, 1.0);
                }
            `,
      fragmentShader: `
                uniform float uAlpha;
                varying vec2 vUv;

                void main() {
                    float dist = length(vUv - 0.5);
                    float margin = fwidth(vUv.x);
                    float d = smoothstep(0.4 + margin, 0.4, dist);

                    gl_FragColor.rgb = vec3(1.0);
                    gl_FragColor.a = 0.15 * d * uAlpha;
                }
            `,
      transparent: !0,
      depthWrite: !1,
      depthTest: !1,
    });
    ((this._jumpCircle = new Mesh(utils.plane, e)),
      (this._jumpCircle.isCharacterControls = !0),
      (this._jumpCircle.name = "Jump Circle"),
      (this._jumpCircle.frustumCulled = !1),
      (this._jumpCircle.renderOrder = 99999),
      (this._jumpCircle.castShadow = !1),
      (this._jumpCircle.receiveShadow = !1),
      (this._jumpCircle.visible = !1),
      this.add(this._jumpCircle));
  }
  _update() {
    (this._controls._characters._controlMode === "automatic"
      ? ((this._touchActive = math.lerpFPS(
          this._touchActive,
          this._controls._touchMovingFinger === -1 ? 0 : 1,
          0.25,
        )),
        (this._touchScale = math.lerpFPS(
          this._touchScale,
          math.fit(this._touchActive, 0, 1, 0.75, 1),
          0.25,
        )),
        this._moveCircle.position.copy(
          this._controls._automaticMovingCirclePosition11(),
        ))
      : ((this._touchActive = math.lerpFPS(
          this._touchActive,
          this._controls._canTouch ? 1 : 0,
          0.25,
        )),
        (this._touchScale = math.lerpFPS(
          this._touchScale,
          math.fit(
            this._touchActive,
            0,
            1,
            0,
            this._controls._controlTouchManualMultiplier,
          ),
          0.25,
        )),
        this._moveCircle.position.copy(
          this._controls._manualMovingCirclePosition11(),
        )),
      this._touchActive < 0.001
        ? (this._touchActive = 0)
        : this._touchActive > 0.999 && (this._touchActive = 1),
      this._touchPosition.lerp(
        this._controls._touchMovingDelta,
        math.lerpCoefFPS(0.2),
      ),
      this._moveCircle.material.uniforms.uInnerPos.value
        .copy(this._touchPosition)
        .multiplyScalar(0.35),
      (this._moveCircle.material.uniforms.uInnerPos.value.y *= -1),
      (this._moveCircle.visible = this._touchActive !== 0),
      (this._moveCircle.material.uniforms.uScale.value = this._touchScale),
      (this._moveCircle.material.uniforms.uAlpha.value = ease(
        "power3.out",
        this._touchActive,
      )),
      (this._jumpCircle.visible = this._jumpAnimVar.value > 0),
      (this._jumpCircle.material.uniforms.uScale.value =
        1 - this._jumpAnimVar.value),
      (this._jumpCircle.material.uniforms.uAlpha.value = ease(
        "power3.out",
        this._jumpAnimVar.value,
      )));
  }
  _animateJump(e) {
    ((this._jumpCircle.position.x = e.position11.x),
      (this._jumpCircle.position.y = e.position11.y),
      createTween(this._jumpAnimVar, {
        from: { value: 1 },
        to: { value: 0 },
        ease: "power2.out",
        duration: 0.5,
        overwrite: !0,
      }));
  }
}
var vs, $t, ca, ar;
class charactersControls {
  constructor(e, i) {
    oe(this, vs, new Vector3());
    oe(this, $t, new Vector3());
    oe(this, ca, new Vector2());
    oe(this, ar, new Vector2());
    ((this._characters = e),
      (this._moveKeysPressed = [!1, !1, !1, !1]),
      (this._sprintEnabled = i.sprintEnabled || !1),
      (this._sprintSpeed =
        typeof i.sprintSpeed == "number" ? i.sprintSpeed : 1.5),
      (this._sprintPreventsJump = i.sprintPreventsJump || !1),
      (this.__sprintPressed = !1),
      (this._jumpRequestTimeout = null),
      (this._jumpKeyLocked = !1),
      (this._gamepadRequestJump = !1),
      (this._gamepadMovingCamera = !1),
      (this._isLeftMousePressed = !1),
      (this._canTouch = client$1.capabilities.touch),
      (this._touchMovingFinger = -1),
      (this._touchCameraFinger = -1),
      (this._touchMovingStart = new Vector2()),
      (this._touchMovingDelta = new Vector2()),
      (this._mouseToggleCb = i.mouseToggleCb || !1),
      (this._mouseRightButtonTime = 0),
      (this._controlTouchAmount =
        typeof i.controlTouchAmount == "number" ? i.controlTouchAmount : 75),
      (this._controlTouchMarginLeft =
        typeof i.controlTouchMarginLeft == "number"
          ? i.controlTouchMarginLeft
          : 20),
      (this._controlTouchMarginBottom =
        typeof i.controlTouchMarginBottom == "number"
          ? i.controlTouchMarginBottom
          : 25),
      (this._controlTouchManualMultiplier =
        typeof i.controlTouchManualMultiplier == "number"
          ? i.controlTouchManualMultiplier
          : 0.75),
      (this._controlMouseAmount =
        typeof i.controlMouseAmount == "number" ? i.controlMouseAmount : 200),
      (this._circles = new controlsCirlces(this)),
      (this._boundMouseRightDown = this._mouseRightDown.bind(this)),
      (this._boundMouseRightUp = this._mouseRightUp.bind(this)),
      (this._enabled = !1));
  }
  get _sprintPressed() {
    return this.__sprintPressed;
  }
  set _sprintPressed(e) {
    e !== this.__sprintPressed &&
      ((this.__sprintPressed = e),
      events$1.emit("character_controls_shift_pressed", e));
  }
  _automaticMovingCirclePosition11() {
    return {
      x: (this._touchMovingStart.x / client$1.screen.width) * 2 - 1,
      y: (this._touchMovingStart.y / client$1.screen.height) * -2 + 1,
      z: 0,
    };
  }
  _manualMovingCirclePosition() {
    return {
      x: this._controlTouchAmount + this._controlTouchMarginLeft,
      y:
        client$1.screen.height -
        this._controlTouchAmount -
        this._controlTouchMarginBottom,
      z: 0,
    };
  }
  _manualMovingCirclePosition11() {
    return {
      x:
        ((this._controlTouchAmount + this._controlTouchMarginLeft) /
          client$1.screen.width) *
          2 -
        1,
      y:
        ((this._controlTouchAmount + this._controlTouchMarginBottom) /
          client$1.screen.height) *
          2 -
        1,
      z: 0,
    };
  }
  _onActiveChange() {
    (!client$1.visible || !client$1.focused) && this._endInteraction();
  }
  _onKey(e) {
    const i = e.type === "keydown",
      s =
        this._sprintEnabled && this._sprintPreventsJump && this._sprintPressed;
    switch (e.code) {
      case "KeyW":
      case "ArrowUp":
        this._moveKeysPressed[0] = i;
        break;
      case "KeyS":
      case "ArrowDown":
        this._moveKeysPressed[1] = i;
        break;
      case "KeyA":
      case "ArrowLeft":
        this._moveKeysPressed[2] = i;
        break;
      case "KeyD":
      case "ArrowRight":
        this._moveKeysPressed[3] = i;
        break;
      case "Space":
        s || this._requestJump(i);
        break;
      case "ShiftLeft":
      case "ShiftRight":
        this._sprintEnabled && (this._sprintPressed = i);
        break;
    }
  }
  _requestJump(e = !1) {
    e
      ? this._jumpKeyLocked ||
        ((this._jumpKeyLocked = !0),
        (this._characters._collisionPhysics._jumpRequested = !0),
        clearTimeout(this._jumpRequestTimeout),
        (this._jumpRequestTimeout = setTimeout(() => {
          this._characters._collisionPhysics._jumpRequested = !1;
        }, 75)))
      : (this._jumpKeyLocked = !1);
  }
  _onTouchStart(e) {
    if (e.input === "mouse")
      !this._isLeftMousePressed &&
        e.button === 0 &&
        ((this._isLeftMousePressed = !0),
        this._mouseToggleCb && this._mouseToggleCb(!0),
        this._onTouchDrag(e));
    else if (this._characters._controlMode === "automatic")
      this._touchMovingFinger === -1 &&
        e.finger === 0 &&
        ((this._touchMovingFinger = e.finger),
        this._touchMovingStart.copy(e.position),
        this._onTouchDrag(e));
    else {
      const i = this._controlTouchAmount * this._controlTouchManualMultiplier;
      L(this, ca)
        .copy(e.position)
        .distanceTo(L(this, ar).copy(this._manualMovingCirclePosition())) < i &&
      this._touchMovingFinger === -1
        ? ((this._touchMovingFinger = e.finger),
          this._touchMovingStart.copy(L(this, ar)),
          this._onTouchDrag(e))
        : this._touchCameraFinger === -1 &&
          ((this._touchCameraFinger = e.finger), this._onTouchDrag(e));
    }
  }
  _rotateCharactersCamera(e = 0, i = 0) {
    this._characters._camera.isFollowCamera &&
      ((this._characters._camera._sphericalTarget.phi +=
        i *
        (this._characters._camera._sphericalVerticalMaxLimit -
          this._characters._camera._sphericalVerticalMinLimit)),
      (this._characters._camera._sphericalTarget.theta -= e * math.TWO_PI));
  }
  _onTouchDrag(e) {
    if (e.input === "mouse") {
      if (this._isLeftMousePressed)
        if (this._characters._controlMode === "automatic") {
          (L(this, vs).copy(this._characters._localObject.position),
            this._characters._collisionPhysics &&
              L(this, vs).addScaledVector(
                this._characters._localObject.up,
                this._characters._collisionPhysics._charactersCapsule.segment
                  .end.y * 0.5,
              ));
          const i = utils.planeInteraction
            .setCamera(this._characters._camera)
            .getPointPositionOnScreen(L(this, vs));
          (this._touchMovingDelta.set(i.x, i.y).sub(e.position),
            this._touchMovingDelta
              .divideScalar(this._controlMouseAmount)
              .clampLength(-1, 1));
        } else this._rotateCharactersCamera(e.delta11.x, e.delta11.y);
    } else if (e.finger === this._touchMovingFinger) {
      const i =
        this._characters._controlMode === "automatic"
          ? 1
          : this._controlTouchManualMultiplier;
      this._touchMovingDelta
        .copy(this._touchMovingStart)
        .sub(e.position)
        .divideScalar(this._controlTouchAmount * i)
        .clampLength(-1, 1);
    } else
      e.finger === this._touchCameraFinger &&
        this._rotateCharactersCamera(e.delta11.x, e.delta11.y);
  }
  _onTouchEnd(e) {
    e.input === "mouse"
      ? ((this._isLeftMousePressed = !1),
        this._touchMovingDelta.setScalar(0),
        this._mouseToggleCb && this._mouseToggleCb(!1))
      : e.finger === this._touchMovingFinger
        ? ((this._touchMovingFinger = -1), this._touchMovingDelta.setScalar(0))
        : e.finger === this._touchCameraFinger &&
          (this._touchCameraFinger = -1);
  }
  _onTouchClick(e) {
    e.input !== "mouse" &&
      (this._requestJump(!0),
      this._requestJump(!1),
      e.finger !== this._touchMovingFinger && this._circles._animateJump(e));
  }
  _onTouchSprint(e = !1) {
    this._onKey({ type: e === !0 ? "keydown" : "keyup", code: "ShiftLeft" });
  }
  _mouseRightDown(e) {
    e.button === 2 && (this._mouseRightButtonTime = renderInfo.time);
  }
  _mouseRightUp(e) {
    e.button === 2 &&
      renderInfo.time - this._mouseRightButtonTime < 0.5 &&
      (this._requestJump(!0), this._requestJump(!1));
  }
  _update() {
    if ((this._circles._update(), L(this, $t).setScalar(0), !client$1.visible))
      return L(this, $t);
    if (
      (this._moveKeysPressed.includes(!0) &&
        (this._moveKeysPressed[0] && (L(this, $t).z += 1),
        this._moveKeysPressed[1] && (L(this, $t).z -= 1),
        this._moveKeysPressed[2] && (L(this, $t).x += 1),
        this._moveKeysPressed[3] && (L(this, $t).x -= 1),
        L(this, $t).normalize()),
      (L(this, $t).x += this._touchMovingDelta.x),
      (L(this, $t).z += this._touchMovingDelta.y),
      this._enabled)
    ) {
      if (
        ((L(this, $t).x -= gamepad$1.stick1.x),
        (L(this, $t).z -= gamepad$1.stick1.y),
        this._characters._controlMode === "manual")
      ) {
        const e = math.lerpCoefFPS(0.1),
          i = gamepad$1.stick2.x * -0.1 * e,
          s = gamepad$1.stick2.y * 0.1 * e;
        (this._rotateCharactersCamera(i, s),
          (this._gamepadMovingCamera = Math.abs(i) > 0 || Math.abs(s) > 0));
      }
      gamepad$1.buttons[0] === !0
        ? ((this._gamepadRequestJump = !0), this._requestJump(!0))
        : this._gamepadRequestJump &&
          ((this._gamepadRequestJump = !1), this._requestJump(!1));
    }
    return (
      L(this, $t).clampLength(-1, 1),
      this._sprintPressed && L(this, $t).multiplyScalar(this._sprintSpeed),
      L(this, $t)
    );
  }
  _endInteraction() {
    for (let e = 0; e < this._moveKeysPressed.length; e++)
      this._moveKeysPressed[e] = !1;
    (this._requestJump(!1),
      (this._sprintPressed = !1),
      (this._gamepadRequestJump = !1),
      (this._isLeftMousePressed = !1),
      (this._touchMovingFinger = -1),
      this._touchMovingDelta.setScalar(0),
      (this._touchCameraFinger = -1),
      this._mouseToggleCb && this._mouseToggleCb(!1));
  }
  cancelJump() {
    ((this._characters._collisionPhysics._jumpRequested = !1),
      setTimeout(() => {
        this._characters._collisionPhysics._jumpRequested = !1;
      }, 0));
  }
  enable() {
    this._enabled ||
      ((this._enabled = !0),
      events$1.on("keydown", this._onKey, this),
      events$1.on("keyup", this._onKey, this),
      events$1.on("touch_start", this._onTouchStart, this),
      events$1.on("touch_drag", this._onTouchDrag, this),
      events$1.on("touch_end", this._onTouchEnd, this),
      events$1.on("touch_click", this._onTouchClick, this),
      events$1.on("touch2_start", this._onTouchStart, this),
      events$1.on("touch2_drag", this._onTouchDrag, this),
      events$1.on("touch2_end", this._onTouchEnd, this),
      events$1.on("touch2_click", this._onTouchClick, this),
      events$1.on("character_controls_shift_press", this._onTouchSprint, this),
      events$1.on("visibility_change", this._onActiveChange, this),
      events$1.on("focus_change", this._onActiveChange, this),
      global$1.interactionNode.addEventListener(
        "mousedown",
        this._boundMouseRightDown,
      ),
      global$1.interactionNode.addEventListener(
        "mouseup",
        this._boundMouseRightUp,
      ),
      global$1.interactionNode.addEventListener(
        "mouseout",
        this._boundMouseRightUp,
      ));
  }
  disable() {
    this._enabled &&
      ((this._enabled = !1),
      events$1.off("keydown", this._onKey, this),
      events$1.off("keyup", this._onKey, this),
      events$1.off("touch_start", this._onTouchStart, this),
      events$1.off("touch_drag", this._onTouchDrag, this),
      events$1.off("touch_end", this._onTouchEnd, this),
      events$1.off("touch_click", this._onTouchClick, this),
      events$1.off("touch2_start", this._onTouchStart, this),
      events$1.off("touch2_drag", this._onTouchDrag, this),
      events$1.off("touch2_end", this._onTouchEnd, this),
      events$1.off("touch2_click", this._onTouchClick, this),
      events$1.off("character_controls_shift_press", this._onTouchSprint, this),
      events$1.off("visibility_change", this._onActiveChange, this),
      events$1.off("focus_change", this._onActiveChange, this),
      global$1.interactionNode.removeEventListener(
        "mousedown",
        this._boundMouseRightDown,
      ),
      global$1.interactionNode.removeEventListener(
        "mouseup",
        this._boundMouseRightUp,
      ),
      global$1.interactionNode.removeEventListener(
        "mouseout",
        this._boundMouseRightUp,
      ),
      this._endInteraction());
  }
  dispose() {
    (this.disable(),
      this._circles.traverse((e) => {
        var i, s, a, o, l;
        (e.material &&
          (e.material.uniforms &&
            Object.values(e.material.uniforms).forEach((c) => {
              var h, d, p;
              (h = c.value) != null &&
                h._loaded &&
                ((p = (d = c.value).dispose) == null || p.call(d));
            }),
          (s = (i = e.material).dispose) == null || s.call(i)),
          (o = (a = e.geometry) == null ? void 0 : a.dispose) == null ||
            o.call(a),
          (l = e.dispose) == null || l.call(e));
      }),
      (this._characters = null),
      (this._circles = null));
  }
}
((vs = new WeakMap()),
  ($t = new WeakMap()),
  (ca = new WeakMap()),
  (ar = new WeakMap()));
var ua, or, ha;
class tags extends BatchedMesh {
  constructor(i, s) {
    var d;
    const a = typeof s.tagsMaxLetters == "number" ? s.tagsMaxLetters : 13,
      o = i.MAX_CHARS * a;
    super(
      i.MAX_CHARS,
      i.MAX_CHARS * o * 4,
      i.MAX_CHARS * o * 6,
      s.tagsMaterial ||
        new ShaderMaterial({
          uniforms: {
            uColor: { value: new Color() },
            uFadeDistance: { value: 100 },
            tMap: { value: null },
            uShow: { value: 1 },
            batchingTexture: { value: null },
            batchingIdTexture: { value: null },
          },
          vertexShader: `
                #if ! defined(GL_ANGLE_multi_draw)
                    #define gl_DrawID _gl_DrawID
                    uniform int _gl_DrawID;
                #endif
                uniform highp sampler2D batchingTexture;
                uniform highp usampler2D batchingIdTexture;

                vec4 getBatchingPositionScale(const in int i) {
                    int size = textureSize(batchingTexture, 0).x;
                    return texelFetch(batchingTexture, ivec2(i % size, i / size), 0);
                }

                float getIndirectIndex(const in int i) {
                    int size = textureSize(batchingIdTexture, 0).x;
                    int x = i % size;
                    int y = i / size;
                    return float(texelFetch(batchingIdTexture, ivec2(x, y), 0).r);
                }

                ${matrixutils_default}

                varying vec2 vUv;
                varying vec3 vPos;
                varying vec3 wPos;
                varying vec2 vHighPrecisionZW;
                varying float vDist;

                void main() {
                    vUv = uv;

                    vec4 posScale = getBatchingPositionScale(int(getIndirectIndex(gl_DrawID)));
                    wPos = (billboardModelMatrix(posScale.xyz) * vec4(position * posScale.w, 1.0)).xyz;
                    vPos = (viewMatrix * vec4(wPos, 1.0)).xyz;
                    vDist = distance(wPos, cameraPosition);

                    gl_Position = projectionMatrix * vec4(vPos, 1.0);
                    vHighPrecisionZW = gl_Position.zw;
                }
            `,
          fragmentShader: `
                layout(location = 1) out highp vec4 gInfo;

                uniform sampler2D tMap;
                uniform vec3 uColor;
                uniform float uFadeDistance;
                uniform float uShow;

                ${msdf_default}

                varying vec2 vUv;
                varying vec3 vPos;
                varying vec3 wPos;
                varying vec2 vHighPrecisionZW;
                varying float vDist;

                float sphereFade(vec3 p, float size, float amount) {
                    float h = size * 0.5;
                    return clamp(1.0 - step(amount * 1.85, length(mod(p, size) - h) / h), 0.0, 1.0);
                }

                void main() {
                    float alpha = msdfOpaque(tMap, vUv);
                    alpha *= sphereFade(wPos, 0.1, smoothstep(uFadeDistance, uFadeDistance * 0.8, vDist) * uShow);

                    if (alpha == 0.0) discard;

                    gl_FragColor = vec4(uColor, 0.0);
                    gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec3(0.0));
                }
            `,
        }),
    );
    oe(this, ua, new Object3D());
    oe(this, or, new Vector3());
    oe(this, ha, new Vector3());
    const l = math.getTextureSizeParticles(this.maxInstanceCount),
      c = new Float32Array(l * l * 4);
    (this._matricesTexture.dispose(),
      (this._matricesTexture = new DataTexture(c, l, l, RGBAFormat, FloatType)),
      (this.material.uniforms.batchingTexture.value = this._matricesTexture),
      (this.material.uniforms.batchingIdTexture.value = this._indirectTexture));
    const h = new BufferGeometry();
    (h.setAttribute(
      "position",
      new BufferAttribute(new Float32Array(o * 4 * 3), 3).setUsage(
        DynamicDrawUsage,
      ),
    ),
      h.setAttribute(
        "uv",
        new BufferAttribute(new Float32Array(o * 4 * 2), 2).setUsage(
          DynamicDrawUsage,
        ),
      ),
      h.setIndex(
        new BufferAttribute(new Uint16Array(o * 6), 1).setUsage(
          DynamicDrawUsage,
        ),
      ),
      this._initializeGeometry(h));
    for (const p in this.geometry.attributes)
      this.geometry.attributes[p].setUsage(DynamicDrawUsage);
    this.geometry.getIndex().setUsage(DynamicDrawUsage);
    for (let p = 0; p < this.maxInstanceCount; p++) {
      const f = this.addGeometry(h),
        _ = this.addInstance(f);
      ((this._instanceInfo[_].active = !1),
        (this._instanceInfo[_].visible = !1));
    }
    ((this.isCharacterTags = !0),
      (this.name = "tags"),
      (this.frustumCulled = !1),
      (this.perObjectFrustumCulled = !1),
      (this.boundingBox = new Box3()),
      (this.boundingSphere = new Sphere()),
      (this.sortObjects = !1),
      (this.renderOrder = 1e3),
      (this.receiveShadow = !1),
      (this.castShadow = !1),
      (this.matrixWorldAutoUpdate = !1),
      (this._characters = i),
      (this._tagsMaxLetters = a),
      (this._totalTagsLetters = o),
      (this._tagsMaxDistance =
        typeof s.tagsMaxDistance == "number" ? s.tagsMaxDistance : 20),
      (this._tagsSkipOwn = s.tagsSkipOwn || !1),
      (this._tagsVerticalOffset =
        typeof s.tagsVerticalOffset == "number" ? s.tagsVerticalOffset : 0.1),
      (this._tagsLocalLast = ""),
      (this._tagsFont = s.tagsFont || "monospace"),
      (this._tagsSize = typeof s.tagsSize == "number" ? s.tagsSize : 0.25),
      (this._tagsLineHeight =
        typeof s.tagsLineHeight == "number" ? s.tagsLineHeight : 1),
      (this._tagsLetterSpacing =
        typeof s.tagsLetterSpacing == "number" ? s.tagsLetterSpacing : 0),
      (this._tagsColor = new Color(s.tagsColor || "#ffffff")),
      this.material.uniforms.tMap &&
        (this.material.uniforms.tMap.value = textureLoader.load(
          `../fonts/${this._tagsFont}-datatexture.ktx2`,
          "data",
        )),
      this.material.uniforms.uFadeDistance &&
        (this.material.uniforms.uFadeDistance.value = this._tagsMaxDistance),
      this.material.uniforms.uColor &&
        this.material.uniforms.uColor.value.copy(this._tagsColor),
      this._setTag(((d = s.initialData) == null ? void 0 : d.tag) || ""),
      events$1.on("character_tag_set", this._setTag, this),
      this._characters.add(this));
  }
  _setTag(i = "") {
    let s = i.replace(/[^\x00-\x7F]/g, "").trim();
    (s.length > this._tagsMaxLetters &&
      (s = `${s.slice(0, this._tagsMaxLetters - 3).trim()}...`),
      this._tagsLocalLast !== s &&
        ((this._tagsLocalLast = s),
        Promise.resolve()
          .then((a) => {
            this._tagsLocalLast === s &&
              (this._characters._localObject.userData.tag = s);
          })
          .catch((a) => {
            this._tagsLocalLast === s &&
              (this._characters._localObject.userData.tag = "");
          })));
  }
  _update() {
    for (let i = 0; i < this.maxInstanceCount; i++)
      ((this._instanceInfo[i].active = !1),
        (this._instanceInfo[i].visible = !1));
    (this._characters._charactersObjects.forEach((i) => {
      (i._tagData && (this._instanceInfo[i.batchedIndex].active = !0),
        !(
          (this._tagsSkipOwn && i === this._characters._localObject) ||
          !i._inFrustumOfLocalCharacter ||
          i._distanceToLocalCharacter > this._tagsMaxDistance
        ) &&
          (i._tagData ||
            ((i._tagData = { lastTag: "", validGeometry: !1 }),
            (this._instanceInfo[i.batchedIndex].active = !0)),
          i._tagData.lastTag !== i.userData.tag &&
            ((i._tagData.lastTag = i.userData.tag),
            geometryLoader
              .msdf({
                text: i._tagData.lastTag,
                font: this._tagsFont,
                size: this._tagsSize,
                lineHeight: this._tagsLineHeight,
                letterSpacing: this._tagsLetterSpacing,
                align: "center",
              })
              .then((s) => {
                i._tagData.validGeometry =
                  s.attributes.position && s.attributes.position.count > 0;
                const a = i.batchedIndex;
                this.setGeometryAt(a, s);
              })),
          i._tagData.validGeometry &&
            ((this._instanceInfo[i.batchedIndex].visible = !0),
            L(this, or)
              .copy(i.position)
              .add(
                L(this, ha)
                  .copy(i.up)
                  .multiplyScalar(
                    this._characters._geometryInfo[i.batchedIndex]
                      .boundingSphere.radius + this._tagsVerticalOffset,
                  ),
              ),
            L(this, ua)
              .position.copy(L(this, or))
              .toArray(this._matricesTexture.image.data, i.batchedIndex * 4),
            (this._matricesTexture.image.data[i.batchedIndex * 4 + 3] =
              i.scale.x))));
    }),
      (this._matricesTexture.needsUpdate = !0),
      (this._visibilityChanged = !0));
  }
  dispose() {
    (super.dispose(), events$1.off("character_tag_set", this._setTag, this));
  }
}
((ua = new WeakMap()), (or = new WeakMap()), (ha = new WeakMap()));
var ki,
  lr,
  cr,
  ur,
  wi,
  Ei,
  hr,
  dr,
  fr,
  Hn,
  pr,
  mr,
  gr,
  vr,
  Ar,
  xr,
  Qn,
  $n,
  Wa,
  Bo;
class trails {
  constructor(e, i) {
    oe(this, $n);
    oe(this, ki, new Vector3());
    oe(this, lr, new Vector3());
    oe(this, cr, new Vector3());
    oe(this, ur, new Vector3());
    oe(this, wi, { DEFAULT: 1, LAND: 2 });
    oe(this, Ei, null);
    oe(this, hr, 15);
    oe(this, dr, 0.055);
    oe(this, fr, 1 / 0);
    oe(this, Hn, 2);
    oe(this, pr, 0);
    oe(this, mr, 0.5);
    oe(this, gr, 0.5);
    oe(this, vr, 0.75);
    oe(this, Ar, 0);
    oe(this, xr, 0.115);
    oe(this, Qn, new Map());
    Ye(this, "particles", null);
    (ze(this, Ei, e),
      ze(
        this,
        hr,
        typeof i.trailsMaxDistance == "number" ? i.trailsMaxDistance : 15,
      ),
      ze(
        this,
        dr,
        typeof i.trailsMinVelocity == "number" ? i.trailsMinVelocity : 0.055,
      ),
      ze(
        this,
        fr,
        typeof i.trailsMaxVelocity == "number" ? i.trailsMaxVelocity : 1 / 0,
      ),
      ze(
        this,
        Hn,
        typeof i.trailsParticlesPerCharacter == "number"
          ? i.trailsParticlesPerCharacter
          : 2,
      ),
      ze(this, pr, L(this, Ei).MAX_CHARS * L(this, Hn)),
      ze(
        this,
        gr,
        typeof i.trailsBirthRate == "number" ? i.trailsBirthRate : 0.5,
      ),
      ze(
        this,
        mr,
        typeof i.trailsBirthChance == "number" ? i.trailsBirthChance : 0.5,
      ),
      ze(
        this,
        vr,
        typeof i.trailsExpiration == "number" ? i.trailsExpiration : 0.75,
      ),
      ze(
        this,
        Ar,
        typeof i.trailsVerticalOffset == "number" ? i.trailsVerticalOffset : 0,
      ),
      ze(
        this,
        xr,
        typeof i.trailsFootSpacing == "number" ? i.trailsFootSpacing : 0.115,
      ),
      (this.particles = particlesGPU$1(
        {
          geometry: "points",
          onDeath: Ee(this, $n, Bo).bind(this),
          count: L(this, pr),
          material: new ShaderMaterial({
            userData: { hotReload: "trails" },
            uniformsGroups: [global$1.UBO],
            uniforms: {
              instancingIdTexture: { value: null },
              tTexture1: { value: null },
              tTexture2: { value: null },
              tNoise: {
                value: textureLoader.load(
                  "trails-noise.ktx2",
                  "linearfilter-repeat",
                ),
              },
              uSize: { value: 300 },
              uColor: { value: new Color("#7c7c7c") },
            },
            vertexShader: `
                    #if !defined(USE_INSTANCING)
                        #define gl_InstanceID _gl_InstanceID
                        attribute int _gl_InstanceID;
                    #endif

                    uniform sampler2D tTexture1;
                    uniform sampler2D tTexture2;
                    uniform highp usampler2D instancingIdTexture;
                    uniform float uSize;

                    ${globalUBO_default}
                    ${fit_default}

                    vec4 getInfo(const in sampler2D map, const in int i) {
                        int size = textureSize(map, 0).x;
                        return texelFetch(map, ivec2(i % size, i / size), 0);
                    }

                    float getIndirectIndex(const in int i) {
                        int size = textureSize(instancingIdTexture, 0).x;
                        return float(texelFetch(instancingIdTexture, ivec2(i % size, i / size), 0).r);
                    }

                    flat varying float vScale;
                    flat varying float vRand;
                    varying vec2 vHighPrecisionZW;

                    void main() {
                        int instanceID = int(getIndirectIndex(gl_InstanceID));
                        vec4 info1 = getInfo(tTexture1, instanceID);
                        vec4 info2 = getInfo(tTexture2, instanceID);
                        vec3 offset = info1.rgb;
                        float life = info1.a;

                        vRand = fract(info2.a);
                        vScale = smoothstep(0.0, 0.4, life) * smoothstep(1.0, 0.8, life);
                        vScale *= fit(vRand, 0.0, 1.0, 0.75, 1.0);

                        vec4 wPos = vec4(offset + position * vScale, 1.0);
                        vec4 vPos = viewMatrix * wPos;
                        gl_Position = projectionMatrix * vPos;
                        vHighPrecisionZW = gl_Position.zw;

                        gl_PointSize = (uSize * vScale) / length(vPos.xyz) * (resolution.y / 1300.0);
                    }
                `,
            fragmentShader: `
                    layout(location = 1) out highp vec4 gInfo;

                    ${encoding_default}

                    uniform sampler2D tNoise;
                    uniform vec3 uColor;

                    flat varying float vScale;
                    flat varying float vRand;
                    varying vec2 vHighPrecisionZW;

                    void main() {
                        vec2 uv = 2.0 * gl_PointCoord.xy - 1.0;
                        float dist = length(uv);
                        float alpha = smoothstep(0.7, 0.0, dist);

                        float noise = texture(tNoise, (uv + vRand * 6.43563) * 0.3).r;
                        float mask = alpha * noise;

                        if (mask < 0.4) discard;

                        gl_FragColor = vec4(uColor, vRand);
                        gInfo = vec4(1.0 - (0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5), vec2(0.0), 1.0);
                    }
                `,
          }),
        },
        {
          textures: 3,
          pixelsPerInstance: 3,
          material: new ShaderMaterial({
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
                            life -= 0.04 * dtRatio;

                            // add gravity
                            velocity -= up * 0.0025 * dtRatio;

                            // add friction
                            velocity *= frictionFPS(0.8, dtRatio);

                            // add to position
                            position += velocity * dtRatio;
                        }

                        outPos = vec4(position, life);
                        outVel = vec4(velocity, random);
                        outData = data3;
                    }
                `,
          }),
        },
      )),
      (this.particles.name = "trails"),
      (this.particles.renderOrder = 1e3),
      (this.particles.receiveShadow = !1),
      (this.particles.castShadow = !1),
      L(this, Ei).add(this.particles));
  }
  update() {
    L(this, Ei)._charactersObjects.forEach((e, i) => {
      if (
        !e._inFrustumOfLocalCharacter ||
        e._distanceToLocalCharacter > L(this, hr) ||
        e.scale.x < 1
      )
        return;
      e._trailsData ||
        (e._trailsData = {
          particleCnt: 0,
          lastBirth: 0,
          lastSide: -1,
          lastMedium: e.userData.medium,
        });
      const s =
        e.userData.medium === L(this, Ei).MEDIUMS.GROUND &&
        e._trailsData.lastMedium !== L(this, Ei).MEDIUMS.GROUND;
      e._trailsData.lastMedium = e.userData.medium;
      const a = e._trailsData.particleCnt,
        o = e._trailsData.lastBirth;
      a < L(this, Hn) &&
        (i === L(this, Ei).LOCAL_ID && s
          ? Ee(this, $n, Wa).call(
              this,
              e,
              Math.min(2, L(this, Hn) - a),
              L(this, wi).LAND,
            )
          : o < renderInfo.time - L(this, gr) &&
            e.userData.medium === L(this, Ei).MEDIUMS.GROUND &&
            e.userData.animation === 0 &&
            e.velocityHorizontal > L(this, dr) &&
            e.velocityHorizontal < L(this, fr) &&
            Ee(this, $n, Wa).call(this, e, 1, L(this, wi).DEFAULT));
    });
  }
}
((ki = new WeakMap()),
  (lr = new WeakMap()),
  (cr = new WeakMap()),
  (ur = new WeakMap()),
  (wi = new WeakMap()),
  (Ei = new WeakMap()),
  (hr = new WeakMap()),
  (dr = new WeakMap()),
  (fr = new WeakMap()),
  (Hn = new WeakMap()),
  (pr = new WeakMap()),
  (mr = new WeakMap()),
  (gr = new WeakMap()),
  (vr = new WeakMap()),
  (Ar = new WeakMap()),
  (xr = new WeakMap()),
  (Qn = new WeakMap()),
  ($n = new WeakSet()),
  (Wa = function (e, i = 1, s = L(this, wi).DEFAULT) {
    const a = e._trailsData;
    if (Math.random() > L(this, mr)) {
      a.lastBirth = renderInfo.time;
      return;
    }
    (L(this, lr).set(1, 0, 0).applyQuaternion(e.quaternion),
      L(this, cr).set(0, 0, 1).applyQuaternion(e.quaternion),
      L(this, ur).set(0, 0, -1).applyQuaternion(e.quaternion));
    const o = L(this, Ar) * (s === L(this, wi).DEFAULT ? 1 : -1.25),
      l = L(this, xr) * (s === L(this, wi).DEFAULT ? 1 : 1.5),
      c =
        s === L(this, wi).LAND
          ? -0.05
          : math.efit(e.velocityHorizontal, 0.025, 0.1, 0, 0.5),
      h =
        s === L(this, wi).DEFAULT
          ? math.fit(Math.random(), 0, 1, 0.4, 0.6)
          : 0.1,
      d =
        (s === L(this, wi).DEFAULT ? 0.1 : 0.025) *
        math.fit(e.velocityHorizontal, 0, 0.15, 0.1, 1),
      p = e.up;
    for (let f = 0; f < i; f++) {
      L(this, ki).copy(e.position).addScaledVector(e.up, o);
      const _ = a.lastSide * -1;
      (L(this, ki).addScaledVector(L(this, lr), l * _),
        L(this, ki).addScaledVector(L(this, cr), c));
      const x = L(this, ki).toArray();
      (L(this, ki).lerpVectors(p, L(this, ur), h).normalize(),
        L(this, ki).multiplyScalar(d));
      const b = L(this, ki).toArray();
      ((a.particleCnt += 1), (a.lastBirth = renderInfo.time), (a.lastSide = _));
      const T = this.particles.spawn({
        expiration: L(this, vr),
        data: [x, 1, b, Math.random(), p.toArray(), 0],
      });
      L(this, Qn).set(T, a);
    }
  }),
  (Bo = function (e) {
    if (!L(this, Qn).has(e)) return;
    const i = L(this, Qn).get(e);
    ((i.particleCnt -= 1), L(this, Qn).delete(e));
  }));
var src = { exports: {} },
  indexLight = { exports: {} },
  indexMinimal = {},
  minimal = {},
  aspromise,
  hasRequiredAspromise;
function requireAspromise() {
  if (hasRequiredAspromise) return aspromise;
  ((hasRequiredAspromise = 1), (aspromise = r));
  function r(e, i) {
    for (
      var s = new Array(arguments.length - 1), a = 0, o = 2, l = !0;
      o < arguments.length;
    )
      s[a++] = arguments[o++];
    return new Promise(function (h, d) {
      s[a] = function (f) {
        if (l)
          if (((l = !1), f)) d(f);
          else {
            for (var _ = new Array(arguments.length - 1), x = 0; x < _.length;)
              _[x++] = arguments[x];
            h.apply(null, _);
          }
      };
      try {
        e.apply(i || null, s);
      } catch (p) {
        l && ((l = !1), d(p));
      }
    });
  }
  return aspromise;
}
var base64 = {},
  hasRequiredBase64;
function requireBase64() {
  return (
    hasRequiredBase64 ||
      ((hasRequiredBase64 = 1),
      (function (r) {
        var e = r;
        e.length = function (c) {
          var h = c.length;
          if (!h) return 0;
          for (var d = 0; --h % 4 > 1 && c.charAt(h) === "=";) ++d;
          return Math.ceil(c.length * 3) / 4 - d;
        };
        for (var i = new Array(64), s = new Array(123), a = 0; a < 64;)
          s[
            (i[a] =
              a < 26
                ? a + 65
                : a < 52
                  ? a + 71
                  : a < 62
                    ? a - 4
                    : (a - 59) | 43)
          ] = a++;
        e.encode = function (c, h, d) {
          for (var p = null, f = [], _ = 0, x = 0, b; h < d;) {
            var T = c[h++];
            switch (x) {
              case 0:
                ((f[_++] = i[T >> 2]), (b = (T & 3) << 4), (x = 1));
                break;
              case 1:
                ((f[_++] = i[b | (T >> 4)]), (b = (T & 15) << 2), (x = 2));
                break;
              case 2:
                ((f[_++] = i[b | (T >> 6)]), (f[_++] = i[T & 63]), (x = 0));
                break;
            }
            _ > 8191 &&
              ((p || (p = [])).push(String.fromCharCode.apply(String, f)),
              (_ = 0));
          }
          return (
            x && ((f[_++] = i[b]), (f[_++] = 61), x === 1 && (f[_++] = 61)),
            p
              ? (_ && p.push(String.fromCharCode.apply(String, f.slice(0, _))),
                p.join(""))
              : String.fromCharCode.apply(String, f.slice(0, _))
          );
        };
        var o = "invalid encoding";
        ((e.decode = function (c, h, d) {
          for (var p = d, f = 0, _, x = 0; x < c.length;) {
            var b = c.charCodeAt(x++);
            if (b === 61 && f > 1) break;
            if ((b = s[b]) === void 0) throw Error(o);
            switch (f) {
              case 0:
                ((_ = b), (f = 1));
                break;
              case 1:
                ((h[d++] = (_ << 2) | ((b & 48) >> 4)), (_ = b), (f = 2));
                break;
              case 2:
                ((h[d++] = ((_ & 15) << 4) | ((b & 60) >> 2)),
                  (_ = b),
                  (f = 3));
                break;
              case 3:
                ((h[d++] = ((_ & 3) << 6) | b), (f = 0));
                break;
            }
          }
          if (f === 1) throw Error(o);
          return d - p;
        }),
          (e.test = function (c) {
            return /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(
              c,
            );
          }));
      })(base64)),
    base64
  );
}
var eventemitter, hasRequiredEventemitter;
function requireEventemitter() {
  if (hasRequiredEventemitter) return eventemitter;
  ((hasRequiredEventemitter = 1), (eventemitter = r));
  function r() {
    this._listeners = {};
  }
  return (
    (r.prototype.on = function (i, s, a) {
      return (
        (this._listeners[i] || (this._listeners[i] = [])).push({
          fn: s,
          ctx: a || this,
        }),
        this
      );
    }),
    (r.prototype.off = function (i, s) {
      if (i === void 0) this._listeners = {};
      else if (s === void 0) this._listeners[i] = [];
      else
        for (var a = this._listeners[i], o = 0; o < a.length;)
          a[o].fn === s ? a.splice(o, 1) : ++o;
      return this;
    }),
    (r.prototype.emit = function (i) {
      var s = this._listeners[i];
      if (s) {
        for (var a = [], o = 1; o < arguments.length;) a.push(arguments[o++]);
        for (o = 0; o < s.length;) s[o].fn.apply(s[o++].ctx, a);
      }
      return this;
    }),
    eventemitter
  );
}
var float, hasRequiredFloat;
function requireFloat() {
  if (hasRequiredFloat) return float;
  ((hasRequiredFloat = 1), (float = r(r)));
  function r(o) {
    return (
      typeof Float32Array < "u"
        ? (function () {
            var l = new Float32Array([-0]),
              c = new Uint8Array(l.buffer),
              h = c[3] === 128;
            function d(x, b, T) {
              ((l[0] = x),
                (b[T] = c[0]),
                (b[T + 1] = c[1]),
                (b[T + 2] = c[2]),
                (b[T + 3] = c[3]));
            }
            function p(x, b, T) {
              ((l[0] = x),
                (b[T] = c[3]),
                (b[T + 1] = c[2]),
                (b[T + 2] = c[1]),
                (b[T + 3] = c[0]));
            }
            ((o.writeFloatLE = h ? d : p), (o.writeFloatBE = h ? p : d));
            function f(x, b) {
              return (
                (c[0] = x[b]),
                (c[1] = x[b + 1]),
                (c[2] = x[b + 2]),
                (c[3] = x[b + 3]),
                l[0]
              );
            }
            function _(x, b) {
              return (
                (c[3] = x[b]),
                (c[2] = x[b + 1]),
                (c[1] = x[b + 2]),
                (c[0] = x[b + 3]),
                l[0]
              );
            }
            ((o.readFloatLE = h ? f : _), (o.readFloatBE = h ? _ : f));
          })()
        : (function () {
            function l(h, d, p, f) {
              var _ = d < 0 ? 1 : 0;
              if ((_ && (d = -d), d === 0)) h(1 / d > 0 ? 0 : 2147483648, p, f);
              else if (isNaN(d)) h(2143289344, p, f);
              else if (d > 34028234663852886e22)
                h(((_ << 31) | 2139095040) >>> 0, p, f);
              else if (d < 11754943508222875e-54)
                h(
                  ((_ << 31) | Math.round(d / 1401298464324817e-60)) >>> 0,
                  p,
                  f,
                );
              else {
                var x = Math.floor(Math.log(d) / Math.LN2),
                  b = Math.round(d * Math.pow(2, -x) * 8388608) & 8388607;
                h(((_ << 31) | ((x + 127) << 23) | b) >>> 0, p, f);
              }
            }
            ((o.writeFloatLE = l.bind(null, e)),
              (o.writeFloatBE = l.bind(null, i)));
            function c(h, d, p) {
              var f = h(d, p),
                _ = (f >> 31) * 2 + 1,
                x = (f >>> 23) & 255,
                b = f & 8388607;
              return x === 255
                ? b
                  ? NaN
                  : _ * (1 / 0)
                : x === 0
                  ? _ * 1401298464324817e-60 * b
                  : _ * Math.pow(2, x - 150) * (b + 8388608);
            }
            ((o.readFloatLE = c.bind(null, s)),
              (o.readFloatBE = c.bind(null, a)));
          })(),
      typeof Float64Array < "u"
        ? (function () {
            var l = new Float64Array([-0]),
              c = new Uint8Array(l.buffer),
              h = c[7] === 128;
            function d(x, b, T) {
              ((l[0] = x),
                (b[T] = c[0]),
                (b[T + 1] = c[1]),
                (b[T + 2] = c[2]),
                (b[T + 3] = c[3]),
                (b[T + 4] = c[4]),
                (b[T + 5] = c[5]),
                (b[T + 6] = c[6]),
                (b[T + 7] = c[7]));
            }
            function p(x, b, T) {
              ((l[0] = x),
                (b[T] = c[7]),
                (b[T + 1] = c[6]),
                (b[T + 2] = c[5]),
                (b[T + 3] = c[4]),
                (b[T + 4] = c[3]),
                (b[T + 5] = c[2]),
                (b[T + 6] = c[1]),
                (b[T + 7] = c[0]));
            }
            ((o.writeDoubleLE = h ? d : p), (o.writeDoubleBE = h ? p : d));
            function f(x, b) {
              return (
                (c[0] = x[b]),
                (c[1] = x[b + 1]),
                (c[2] = x[b + 2]),
                (c[3] = x[b + 3]),
                (c[4] = x[b + 4]),
                (c[5] = x[b + 5]),
                (c[6] = x[b + 6]),
                (c[7] = x[b + 7]),
                l[0]
              );
            }
            function _(x, b) {
              return (
                (c[7] = x[b]),
                (c[6] = x[b + 1]),
                (c[5] = x[b + 2]),
                (c[4] = x[b + 3]),
                (c[3] = x[b + 4]),
                (c[2] = x[b + 5]),
                (c[1] = x[b + 6]),
                (c[0] = x[b + 7]),
                l[0]
              );
            }
            ((o.readDoubleLE = h ? f : _), (o.readDoubleBE = h ? _ : f));
          })()
        : (function () {
            function l(h, d, p, f, _, x) {
              var b = f < 0 ? 1 : 0;
              if ((b && (f = -f), f === 0))
                (h(0, _, x + d), h(1 / f > 0 ? 0 : 2147483648, _, x + p));
              else if (isNaN(f)) (h(0, _, x + d), h(2146959360, _, x + p));
              else if (f > 17976931348623157e292)
                (h(0, _, x + d), h(((b << 31) | 2146435072) >>> 0, _, x + p));
              else {
                var T;
                if (f < 22250738585072014e-324)
                  ((T = f / 5e-324),
                    h(T >>> 0, _, x + d),
                    h(((b << 31) | (T / 4294967296)) >>> 0, _, x + p));
                else {
                  var M = Math.floor(Math.log(f) / Math.LN2);
                  (M === 1024 && (M = 1023),
                    (T = f * Math.pow(2, -M)),
                    h((T * 4503599627370496) >>> 0, _, x + d),
                    h(
                      ((b << 31) |
                        ((M + 1023) << 20) |
                        ((T * 1048576) & 1048575)) >>>
                        0,
                      _,
                      x + p,
                    ));
                }
              }
            }
            ((o.writeDoubleLE = l.bind(null, e, 0, 4)),
              (o.writeDoubleBE = l.bind(null, i, 4, 0)));
            function c(h, d, p, f, _) {
              var x = h(f, _ + d),
                b = h(f, _ + p),
                T = (b >> 31) * 2 + 1,
                M = (b >>> 20) & 2047,
                w = 4294967296 * (b & 1048575) + x;
              return M === 2047
                ? w
                  ? NaN
                  : T * (1 / 0)
                : M === 0
                  ? T * 5e-324 * w
                  : T * Math.pow(2, M - 1075) * (w + 4503599627370496);
            }
            ((o.readDoubleLE = c.bind(null, s, 0, 4)),
              (o.readDoubleBE = c.bind(null, a, 4, 0)));
          })(),
      o
    );
  }
  function e(o, l, c) {
    ((l[c] = o & 255),
      (l[c + 1] = (o >>> 8) & 255),
      (l[c + 2] = (o >>> 16) & 255),
      (l[c + 3] = o >>> 24));
  }
  function i(o, l, c) {
    ((l[c] = o >>> 24),
      (l[c + 1] = (o >>> 16) & 255),
      (l[c + 2] = (o >>> 8) & 255),
      (l[c + 3] = o & 255));
  }
  function s(o, l) {
    return (o[l] | (o[l + 1] << 8) | (o[l + 2] << 16) | (o[l + 3] << 24)) >>> 0;
  }
  function a(o, l) {
    return ((o[l] << 24) | (o[l + 1] << 16) | (o[l + 2] << 8) | o[l + 3]) >>> 0;
  }
  return float;
}
var inquire_1, hasRequiredInquire;
function requireInquire() {
  if (hasRequiredInquire) return inquire_1;
  ((hasRequiredInquire = 1), (inquire_1 = inquire));
  function inquire(moduleName) {
    try {
      var mod = eval("quire".replace(/^/, "re"))(moduleName);
      if (mod && (mod.length || Object.keys(mod).length)) return mod;
    } catch (r) {}
    return null;
  }
  return inquire_1;
}
var utf8 = {},
  hasRequiredUtf8;
function requireUtf8() {
  return (
    hasRequiredUtf8 ||
      ((hasRequiredUtf8 = 1),
      (function (r) {
        var e = r;
        ((e.length = function (s) {
          for (var a = 0, o = 0, l = 0; l < s.length; ++l)
            ((o = s.charCodeAt(l)),
              o < 128
                ? (a += 1)
                : o < 2048
                  ? (a += 2)
                  : (o & 64512) === 55296 &&
                      (s.charCodeAt(l + 1) & 64512) === 56320
                    ? (++l, (a += 4))
                    : (a += 3));
          return a;
        }),
          (e.read = function (s, a, o) {
            var l = o - a;
            if (l < 1) return "";
            for (var c = null, h = [], d = 0, p; a < o;)
              ((p = s[a++]),
                p < 128
                  ? (h[d++] = p)
                  : p > 191 && p < 224
                    ? (h[d++] = ((p & 31) << 6) | (s[a++] & 63))
                    : p > 239 && p < 365
                      ? ((p =
                          (((p & 7) << 18) |
                            ((s[a++] & 63) << 12) |
                            ((s[a++] & 63) << 6) |
                            (s[a++] & 63)) -
                          65536),
                        (h[d++] = 55296 + (p >> 10)),
                        (h[d++] = 56320 + (p & 1023)))
                      : (h[d++] =
                          ((p & 15) << 12) |
                          ((s[a++] & 63) << 6) |
                          (s[a++] & 63)),
                d > 8191 &&
                  ((c || (c = [])).push(String.fromCharCode.apply(String, h)),
                  (d = 0)));
            return c
              ? (d && c.push(String.fromCharCode.apply(String, h.slice(0, d))),
                c.join(""))
              : String.fromCharCode.apply(String, h.slice(0, d));
          }),
          (e.write = function (s, a, o) {
            for (var l = o, c, h, d = 0; d < s.length; ++d)
              ((c = s.charCodeAt(d)),
                c < 128
                  ? (a[o++] = c)
                  : c < 2048
                    ? ((a[o++] = (c >> 6) | 192), (a[o++] = (c & 63) | 128))
                    : (c & 64512) === 55296 &&
                        ((h = s.charCodeAt(d + 1)) & 64512) === 56320
                      ? ((c = 65536 + ((c & 1023) << 10) + (h & 1023)),
                        ++d,
                        (a[o++] = (c >> 18) | 240),
                        (a[o++] = ((c >> 12) & 63) | 128),
                        (a[o++] = ((c >> 6) & 63) | 128),
                        (a[o++] = (c & 63) | 128))
                      : ((a[o++] = (c >> 12) | 224),
                        (a[o++] = ((c >> 6) & 63) | 128),
                        (a[o++] = (c & 63) | 128)));
            return o - l;
          }));
      })(utf8)),
    utf8
  );
}
var pool_1, hasRequiredPool;
function requirePool() {
  if (hasRequiredPool) return pool_1;
  ((hasRequiredPool = 1), (pool_1 = r));
  function r(e, i, s) {
    var a = s || 8192,
      o = a >>> 1,
      l = null,
      c = a;
    return function (d) {
      if (d < 1 || d > o) return e(d);
      c + d > a && ((l = e(a)), (c = 0));
      var p = i.call(l, c, (c += d));
      return (c & 7 && (c = (c | 7) + 1), p);
    };
  }
  return pool_1;
}
var longbits, hasRequiredLongbits;
function requireLongbits() {
  if (hasRequiredLongbits) return longbits;
  ((hasRequiredLongbits = 1), (longbits = e));
  var r = requireMinimal();
  function e(o, l) {
    ((this.lo = o >>> 0), (this.hi = l >>> 0));
  }
  var i = (e.zero = new e(0, 0));
  ((i.toNumber = function () {
    return 0;
  }),
    (i.zzEncode = i.zzDecode =
      function () {
        return this;
      }),
    (i.length = function () {
      return 1;
    }));
  var s = (e.zeroHash = "\0\0\0\0\0\0\0\0");
  ((e.fromNumber = function (l) {
    if (l === 0) return i;
    var c = l < 0;
    c && (l = -l);
    var h = l >>> 0,
      d = ((l - h) / 4294967296) >>> 0;
    return (
      c &&
        ((d = ~d >>> 0),
        (h = ~h >>> 0),
        ++h > 4294967295 && ((h = 0), ++d > 4294967295 && (d = 0))),
      new e(h, d)
    );
  }),
    (e.from = function (l) {
      if (typeof l == "number") return e.fromNumber(l);
      if (r.isString(l))
        if (r.Long) l = r.Long.fromString(l);
        else return e.fromNumber(parseInt(l, 10));
      return l.low || l.high ? new e(l.low >>> 0, l.high >>> 0) : i;
    }),
    (e.prototype.toNumber = function (l) {
      if (!l && this.hi >>> 31) {
        var c = (~this.lo + 1) >>> 0,
          h = ~this.hi >>> 0;
        return (c || (h = (h + 1) >>> 0), -(c + h * 4294967296));
      }
      return this.lo + this.hi * 4294967296;
    }),
    (e.prototype.toLong = function (l) {
      return r.Long
        ? new r.Long(this.lo | 0, this.hi | 0, !!l)
        : { low: this.lo | 0, high: this.hi | 0, unsigned: !!l };
    }));
  var a = String.prototype.charCodeAt;
  return (
    (e.fromHash = function (l) {
      return l === s
        ? i
        : new e(
            (a.call(l, 0) |
              (a.call(l, 1) << 8) |
              (a.call(l, 2) << 16) |
              (a.call(l, 3) << 24)) >>>
              0,
            (a.call(l, 4) |
              (a.call(l, 5) << 8) |
              (a.call(l, 6) << 16) |
              (a.call(l, 7) << 24)) >>>
              0,
          );
    }),
    (e.prototype.toHash = function () {
      return String.fromCharCode(
        this.lo & 255,
        (this.lo >>> 8) & 255,
        (this.lo >>> 16) & 255,
        this.lo >>> 24,
        this.hi & 255,
        (this.hi >>> 8) & 255,
        (this.hi >>> 16) & 255,
        this.hi >>> 24,
      );
    }),
    (e.prototype.zzEncode = function () {
      var l = this.hi >> 31;
      return (
        (this.hi = (((this.hi << 1) | (this.lo >>> 31)) ^ l) >>> 0),
        (this.lo = ((this.lo << 1) ^ l) >>> 0),
        this
      );
    }),
    (e.prototype.zzDecode = function () {
      var l = -(this.lo & 1);
      return (
        (this.lo = (((this.lo >>> 1) | (this.hi << 31)) ^ l) >>> 0),
        (this.hi = ((this.hi >>> 1) ^ l) >>> 0),
        this
      );
    }),
    (e.prototype.length = function () {
      var l = this.lo,
        c = ((this.lo >>> 28) | (this.hi << 4)) >>> 0,
        h = this.hi >>> 24;
      return h === 0
        ? c === 0
          ? l < 16384
            ? l < 128
              ? 1
              : 2
            : l < 2097152
              ? 3
              : 4
          : c < 16384
            ? c < 128
              ? 5
              : 6
            : c < 2097152
              ? 7
              : 8
        : h < 128
          ? 9
          : 10;
    }),
    longbits
  );
}
var hasRequiredMinimal;
function requireMinimal() {
  return (
    hasRequiredMinimal ||
      ((hasRequiredMinimal = 1),
      (function (r) {
        var e = r;
        ((e.asPromise = requireAspromise()),
          (e.base64 = requireBase64()),
          (e.EventEmitter = requireEventemitter()),
          (e.float = requireFloat()),
          (e.inquire = requireInquire()),
          (e.utf8 = requireUtf8()),
          (e.pool = requirePool()),
          (e.LongBits = requireLongbits()),
          (e.isNode = !!(
            typeof commonjsGlobal < "u" &&
            commonjsGlobal &&
            commonjsGlobal.process &&
            commonjsGlobal.process.versions &&
            commonjsGlobal.process.versions.node
          )),
          (e.global =
            (e.isNode && commonjsGlobal) ||
            (typeof window < "u" && window) ||
            (typeof self < "u" && self) ||
            minimal),
          (e.emptyArray = Object.freeze ? Object.freeze([]) : []),
          (e.emptyObject = Object.freeze ? Object.freeze({}) : {}),
          (e.isInteger =
            Number.isInteger ||
            function (o) {
              return typeof o == "number" && isFinite(o) && Math.floor(o) === o;
            }),
          (e.isString = function (o) {
            return typeof o == "string" || o instanceof String;
          }),
          (e.isObject = function (o) {
            return o && typeof o == "object";
          }),
          (e.isset = e.isSet =
            function (o, l) {
              var c = o[l];
              return c != null && o.hasOwnProperty(l)
                ? typeof c != "object" ||
                    (Array.isArray(c) ? c.length : Object.keys(c).length) > 0
                : !1;
            }),
          (e.Buffer = (function () {
            try {
              var a = e.inquire("buffer").Buffer;
              return a.prototype.utf8Write ? a : null;
            } catch {
              return null;
            }
          })()),
          (e._Buffer_from = null),
          (e._Buffer_allocUnsafe = null),
          (e.newBuffer = function (o) {
            return typeof o == "number"
              ? e.Buffer
                ? e._Buffer_allocUnsafe(o)
                : new e.Array(o)
              : e.Buffer
                ? e._Buffer_from(o)
                : typeof Uint8Array > "u"
                  ? o
                  : new Uint8Array(o);
          }),
          (e.Array = typeof Uint8Array < "u" ? Uint8Array : Array),
          (e.Long =
            (e.global.dcodeIO && e.global.dcodeIO.Long) ||
            e.global.Long ||
            e.inquire("long")),
          (e.key2Re = /^true|false|0|1$/),
          (e.key32Re = /^-?(?:0|[1-9][0-9]*)$/),
          (e.key64Re = /^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/),
          (e.longToHash = function (o) {
            return o ? e.LongBits.from(o).toHash() : e.LongBits.zeroHash;
          }),
          (e.longFromHash = function (o, l) {
            var c = e.LongBits.fromHash(o);
            return e.Long ? e.Long.fromBits(c.lo, c.hi, l) : c.toNumber(!!l);
          }));
        function i(a, o, l) {
          for (var c = Object.keys(o), h = 0; h < c.length; ++h)
            (a[c[h]] === void 0 || !l) && (a[c[h]] = o[c[h]]);
          return a;
        }
        ((e.merge = i),
          (e.lcFirst = function (o) {
            return o.charAt(0).toLowerCase() + o.substring(1);
          }));
        function s(a) {
          function o(l, c) {
            if (!(this instanceof o)) return new o(l, c);
            (Object.defineProperty(this, "message", {
              get: function () {
                return l;
              },
            }),
              Error.captureStackTrace
                ? Error.captureStackTrace(this, o)
                : Object.defineProperty(this, "stack", {
                    value: new Error().stack || "",
                  }),
              c && i(this, c));
          }
          return (
            (o.prototype = Object.create(Error.prototype, {
              constructor: {
                value: o,
                writable: !0,
                enumerable: !1,
                configurable: !0,
              },
              name: {
                get: function () {
                  return a;
                },
                set: void 0,
                enumerable: !1,
                configurable: !0,
              },
              toString: {
                value: function () {
                  return this.name + ": " + this.message;
                },
                writable: !0,
                enumerable: !1,
                configurable: !0,
              },
            })),
            o
          );
        }
        ((e.newError = s),
          (e.ProtocolError = s("ProtocolError")),
          (e.oneOfGetter = function (o) {
            for (var l = {}, c = 0; c < o.length; ++c) l[o[c]] = 1;
            return function () {
              for (var h = Object.keys(this), d = h.length - 1; d > -1; --d)
                if (
                  l[h[d]] === 1 &&
                  this[h[d]] !== void 0 &&
                  this[h[d]] !== null
                )
                  return h[d];
            };
          }),
          (e.oneOfSetter = function (o) {
            return function (l) {
              for (var c = 0; c < o.length; ++c)
                o[c] !== l && delete this[o[c]];
            };
          }),
          (e.toJSONOptions = {
            longs: String,
            enums: String,
            bytes: String,
            json: !0,
          }),
          (e._configure = function () {
            var a = e.Buffer;
            if (!a) {
              e._Buffer_from = e._Buffer_allocUnsafe = null;
              return;
            }
            ((e._Buffer_from =
              (a.from !== Uint8Array.from && a.from) ||
              function (l, c) {
                return new a(l, c);
              }),
              (e._Buffer_allocUnsafe =
                a.allocUnsafe ||
                function (l) {
                  return new a(l);
                }));
          }));
      })(minimal)),
    minimal
  );
}
var writer, hasRequiredWriter;
function requireWriter() {
  if (hasRequiredWriter) return writer;
  ((hasRequiredWriter = 1), (writer = h));
  var r = requireMinimal(),
    e,
    i = r.LongBits,
    s = r.base64,
    a = r.utf8;
  function o(M, w, D) {
    ((this.fn = M), (this.len = w), (this.next = void 0), (this.val = D));
  }
  function l() {}
  function c(M) {
    ((this.head = M.head),
      (this.tail = M.tail),
      (this.len = M.len),
      (this.next = M.states));
  }
  function h() {
    ((this.len = 0),
      (this.head = new o(l, 0, 0)),
      (this.tail = this.head),
      (this.states = null));
  }
  var d = function () {
    return r.Buffer
      ? function () {
          return (h.create = function () {
            return new e();
          })();
        }
      : function () {
          return new h();
        };
  };
  ((h.create = d()),
    (h.alloc = function (w) {
      return new r.Array(w);
    }),
    r.Array !== Array &&
      (h.alloc = r.pool(h.alloc, r.Array.prototype.subarray)),
    (h.prototype._push = function (w, D, R) {
      return (
        (this.tail = this.tail.next = new o(w, D, R)),
        (this.len += D),
        this
      );
    }));
  function p(M, w, D) {
    w[D] = M & 255;
  }
  function f(M, w, D) {
    for (; M > 127;) ((w[D++] = (M & 127) | 128), (M >>>= 7));
    w[D] = M;
  }
  function _(M, w) {
    ((this.len = M), (this.next = void 0), (this.val = w));
  }
  ((_.prototype = Object.create(o.prototype)),
    (_.prototype.fn = f),
    (h.prototype.uint32 = function (w) {
      return (
        (this.len += (this.tail = this.tail.next =
          new _(
            (w = w >>> 0) < 128
              ? 1
              : w < 16384
                ? 2
                : w < 2097152
                  ? 3
                  : w < 268435456
                    ? 4
                    : 5,
            w,
          )).len),
        this
      );
    }),
    (h.prototype.int32 = function (w) {
      return w < 0 ? this._push(x, 10, i.fromNumber(w)) : this.uint32(w);
    }),
    (h.prototype.sint32 = function (w) {
      return this.uint32(((w << 1) ^ (w >> 31)) >>> 0);
    }));
  function x(M, w, D) {
    for (; M.hi;)
      ((w[D++] = (M.lo & 127) | 128),
        (M.lo = ((M.lo >>> 7) | (M.hi << 25)) >>> 0),
        (M.hi >>>= 7));
    for (; M.lo > 127;) ((w[D++] = (M.lo & 127) | 128), (M.lo = M.lo >>> 7));
    w[D++] = M.lo;
  }
  ((h.prototype.uint64 = function (w) {
    var D = i.from(w);
    return this._push(x, D.length(), D);
  }),
    (h.prototype.int64 = h.prototype.uint64),
    (h.prototype.sint64 = function (w) {
      var D = i.from(w).zzEncode();
      return this._push(x, D.length(), D);
    }),
    (h.prototype.bool = function (w) {
      return this._push(p, 1, w ? 1 : 0);
    }));
  function b(M, w, D) {
    ((w[D] = M & 255),
      (w[D + 1] = (M >>> 8) & 255),
      (w[D + 2] = (M >>> 16) & 255),
      (w[D + 3] = M >>> 24));
  }
  ((h.prototype.fixed32 = function (w) {
    return this._push(b, 4, w >>> 0);
  }),
    (h.prototype.sfixed32 = h.prototype.fixed32),
    (h.prototype.fixed64 = function (w) {
      var D = i.from(w);
      return this._push(b, 4, D.lo)._push(b, 4, D.hi);
    }),
    (h.prototype.sfixed64 = h.prototype.fixed64),
    (h.prototype.float = function (w) {
      return this._push(r.float.writeFloatLE, 4, w);
    }),
    (h.prototype.double = function (w) {
      return this._push(r.float.writeDoubleLE, 8, w);
    }));
  var T = r.Array.prototype.set
    ? function (w, D, R) {
        D.set(w, R);
      }
    : function (w, D, R) {
        for (var P = 0; P < w.length; ++P) D[R + P] = w[P];
      };
  return (
    (h.prototype.bytes = function (w) {
      var D = w.length >>> 0;
      if (!D) return this._push(p, 1, 0);
      if (r.isString(w)) {
        var R = h.alloc((D = s.length(w)));
        (s.decode(w, R, 0), (w = R));
      }
      return this.uint32(D)._push(T, D, w);
    }),
    (h.prototype.string = function (w) {
      var D = a.length(w);
      return D ? this.uint32(D)._push(a.write, D, w) : this._push(p, 1, 0);
    }),
    (h.prototype.fork = function () {
      return (
        (this.states = new c(this)),
        (this.head = this.tail = new o(l, 0, 0)),
        (this.len = 0),
        this
      );
    }),
    (h.prototype.reset = function () {
      return (
        this.states
          ? ((this.head = this.states.head),
            (this.tail = this.states.tail),
            (this.len = this.states.len),
            (this.states = this.states.next))
          : ((this.head = this.tail = new o(l, 0, 0)), (this.len = 0)),
        this
      );
    }),
    (h.prototype.ldelim = function () {
      var w = this.head,
        D = this.tail,
        R = this.len;
      return (
        this.reset().uint32(R),
        R && ((this.tail.next = w.next), (this.tail = D), (this.len += R)),
        this
      );
    }),
    (h.prototype.finish = function () {
      for (
        var w = this.head.next, D = this.constructor.alloc(this.len), R = 0;
        w;
      )
        (w.fn(w.val, D, R), (R += w.len), (w = w.next));
      return D;
    }),
    (h._configure = function (M) {
      ((e = M), (h.create = d()), e._configure());
    }),
    writer
  );
}
var writer_buffer, hasRequiredWriter_buffer;
function requireWriter_buffer() {
  if (hasRequiredWriter_buffer) return writer_buffer;
  ((hasRequiredWriter_buffer = 1), (writer_buffer = i));
  var r = requireWriter();
  (i.prototype = Object.create(r.prototype)).constructor = i;
  var e = requireMinimal();
  function i() {
    r.call(this);
  }
  ((i._configure = function () {
    ((i.alloc = e._Buffer_allocUnsafe),
      (i.writeBytesBuffer =
        e.Buffer &&
        e.Buffer.prototype instanceof Uint8Array &&
        e.Buffer.prototype.set.name === "set"
          ? function (o, l, c) {
              l.set(o, c);
            }
          : function (o, l, c) {
              if (o.copy) o.copy(l, c, 0, o.length);
              else for (var h = 0; h < o.length;) l[c++] = o[h++];
            }));
  }),
    (i.prototype.bytes = function (o) {
      e.isString(o) && (o = e._Buffer_from(o, "base64"));
      var l = o.length >>> 0;
      return (this.uint32(l), l && this._push(i.writeBytesBuffer, l, o), this);
    }));
  function s(a, o, l) {
    a.length < 40
      ? e.utf8.write(a, o, l)
      : o.utf8Write
        ? o.utf8Write(a, l)
        : o.write(a, l);
  }
  return (
    (i.prototype.string = function (o) {
      var l = e.Buffer.byteLength(o);
      return (this.uint32(l), l && this._push(s, l, o), this);
    }),
    i._configure(),
    writer_buffer
  );
}
var reader, hasRequiredReader;
function requireReader() {
  if (hasRequiredReader) return reader;
  ((hasRequiredReader = 1), (reader = o));
  var r = requireMinimal(),
    e,
    i = r.LongBits,
    s = r.utf8;
  function a(f, _) {
    return RangeError(
      "index out of range: " + f.pos + " + " + (_ || 1) + " > " + f.len,
    );
  }
  function o(f) {
    ((this.buf = f), (this.pos = 0), (this.len = f.length));
  }
  var l =
      typeof Uint8Array < "u"
        ? function (_) {
            if (_ instanceof Uint8Array || Array.isArray(_)) return new o(_);
            throw Error("illegal buffer");
          }
        : function (_) {
            if (Array.isArray(_)) return new o(_);
            throw Error("illegal buffer");
          },
    c = function () {
      return r.Buffer
        ? function (x) {
            return (o.create = function (T) {
              return r.Buffer.isBuffer(T) ? new e(T) : l(T);
            })(x);
          }
        : l;
    };
  ((o.create = c()),
    (o.prototype._slice =
      r.Array.prototype.subarray || r.Array.prototype.slice),
    (o.prototype.uint32 = (function () {
      var _ = 4294967295;
      return function () {
        if (
          ((_ = (this.buf[this.pos] & 127) >>> 0),
          this.buf[this.pos++] < 128 ||
            ((_ = (_ | ((this.buf[this.pos] & 127) << 7)) >>> 0),
            this.buf[this.pos++] < 128) ||
            ((_ = (_ | ((this.buf[this.pos] & 127) << 14)) >>> 0),
            this.buf[this.pos++] < 128) ||
            ((_ = (_ | ((this.buf[this.pos] & 127) << 21)) >>> 0),
            this.buf[this.pos++] < 128) ||
            ((_ = (_ | ((this.buf[this.pos] & 15) << 28)) >>> 0),
            this.buf[this.pos++] < 128))
        )
          return _;
        if ((this.pos += 5) > this.len)
          throw ((this.pos = this.len), a(this, 10));
        return _;
      };
    })()),
    (o.prototype.int32 = function () {
      return this.uint32() | 0;
    }),
    (o.prototype.sint32 = function () {
      var _ = this.uint32();
      return ((_ >>> 1) ^ -(_ & 1)) | 0;
    }));
  function h() {
    var f = new i(0, 0),
      _ = 0;
    if (this.len - this.pos > 4) {
      for (; _ < 4; ++_)
        if (
          ((f.lo = (f.lo | ((this.buf[this.pos] & 127) << (_ * 7))) >>> 0),
          this.buf[this.pos++] < 128)
        )
          return f;
      if (
        ((f.lo = (f.lo | ((this.buf[this.pos] & 127) << 28)) >>> 0),
        (f.hi = (f.hi | ((this.buf[this.pos] & 127) >> 4)) >>> 0),
        this.buf[this.pos++] < 128)
      )
        return f;
      _ = 0;
    } else {
      for (; _ < 3; ++_) {
        if (this.pos >= this.len) throw a(this);
        if (
          ((f.lo = (f.lo | ((this.buf[this.pos] & 127) << (_ * 7))) >>> 0),
          this.buf[this.pos++] < 128)
        )
          return f;
      }
      return (
        (f.lo = (f.lo | ((this.buf[this.pos++] & 127) << (_ * 7))) >>> 0),
        f
      );
    }
    if (this.len - this.pos > 4) {
      for (; _ < 5; ++_)
        if (
          ((f.hi = (f.hi | ((this.buf[this.pos] & 127) << (_ * 7 + 3))) >>> 0),
          this.buf[this.pos++] < 128)
        )
          return f;
    } else
      for (; _ < 5; ++_) {
        if (this.pos >= this.len) throw a(this);
        if (
          ((f.hi = (f.hi | ((this.buf[this.pos] & 127) << (_ * 7 + 3))) >>> 0),
          this.buf[this.pos++] < 128)
        )
          return f;
      }
    throw Error("invalid varint encoding");
  }
  o.prototype.bool = function () {
    return this.uint32() !== 0;
  };
  function d(f, _) {
    return (
      (f[_ - 4] | (f[_ - 3] << 8) | (f[_ - 2] << 16) | (f[_ - 1] << 24)) >>> 0
    );
  }
  ((o.prototype.fixed32 = function () {
    if (this.pos + 4 > this.len) throw a(this, 4);
    return d(this.buf, (this.pos += 4));
  }),
    (o.prototype.sfixed32 = function () {
      if (this.pos + 4 > this.len) throw a(this, 4);
      return d(this.buf, (this.pos += 4)) | 0;
    }));
  function p() {
    if (this.pos + 8 > this.len) throw a(this, 8);
    return new i(d(this.buf, (this.pos += 4)), d(this.buf, (this.pos += 4)));
  }
  return (
    (o.prototype.float = function () {
      if (this.pos + 4 > this.len) throw a(this, 4);
      var _ = r.float.readFloatLE(this.buf, this.pos);
      return ((this.pos += 4), _);
    }),
    (o.prototype.double = function () {
      if (this.pos + 8 > this.len) throw a(this, 4);
      var _ = r.float.readDoubleLE(this.buf, this.pos);
      return ((this.pos += 8), _);
    }),
    (o.prototype.bytes = function () {
      var _ = this.uint32(),
        x = this.pos,
        b = this.pos + _;
      if (b > this.len) throw a(this, _);
      if (((this.pos += _), Array.isArray(this.buf)))
        return this.buf.slice(x, b);
      if (x === b) {
        var T = r.Buffer;
        return T ? T.alloc(0) : new this.buf.constructor(0);
      }
      return this._slice.call(this.buf, x, b);
    }),
    (o.prototype.string = function () {
      var _ = this.bytes();
      return s.read(_, 0, _.length);
    }),
    (o.prototype.skip = function (_) {
      if (typeof _ == "number") {
        if (this.pos + _ > this.len) throw a(this, _);
        this.pos += _;
      } else
        do if (this.pos >= this.len) throw a(this);
        while (this.buf[this.pos++] & 128);
      return this;
    }),
    (o.prototype.skipType = function (f) {
      switch (f) {
        case 0:
          this.skip();
          break;
        case 1:
          this.skip(8);
          break;
        case 2:
          this.skip(this.uint32());
          break;
        case 3:
          for (; (f = this.uint32() & 7) !== 4;) this.skipType(f);
          break;
        case 5:
          this.skip(4);
          break;
        default:
          throw Error("invalid wire type " + f + " at offset " + this.pos);
      }
      return this;
    }),
    (o._configure = function (f) {
      ((e = f), (o.create = c()), e._configure());
      var _ = r.Long ? "toLong" : "toNumber";
      r.merge(o.prototype, {
        int64: function () {
          return h.call(this)[_](!1);
        },
        uint64: function () {
          return h.call(this)[_](!0);
        },
        sint64: function () {
          return h.call(this).zzDecode()[_](!1);
        },
        fixed64: function () {
          return p.call(this)[_](!0);
        },
        sfixed64: function () {
          return p.call(this)[_](!1);
        },
      });
    }),
    reader
  );
}
var reader_buffer, hasRequiredReader_buffer;
function requireReader_buffer() {
  if (hasRequiredReader_buffer) return reader_buffer;
  ((hasRequiredReader_buffer = 1), (reader_buffer = i));
  var r = requireReader();
  (i.prototype = Object.create(r.prototype)).constructor = i;
  var e = requireMinimal();
  function i(s) {
    r.call(this, s);
  }
  return (
    (i._configure = function () {
      e.Buffer && (i.prototype._slice = e.Buffer.prototype.slice);
    }),
    (i.prototype.string = function () {
      var a = this.uint32();
      return this.buf.utf8Slice
        ? this.buf.utf8Slice(
            this.pos,
            (this.pos = Math.min(this.pos + a, this.len)),
          )
        : this.buf.toString(
            "utf-8",
            this.pos,
            (this.pos = Math.min(this.pos + a, this.len)),
          );
    }),
    i._configure(),
    reader_buffer
  );
}
var rpc = {},
  service$1,
  hasRequiredService$1;
function requireService$1() {
  if (hasRequiredService$1) return service$1;
  ((hasRequiredService$1 = 1), (service$1 = e));
  var r = requireMinimal();
  (e.prototype = Object.create(r.EventEmitter.prototype)).constructor = e;
  function e(i, s, a) {
    if (typeof i != "function") throw TypeError("rpcImpl must be a function");
    (r.EventEmitter.call(this),
      (this.rpcImpl = i),
      (this.requestDelimited = !!s),
      (this.responseDelimited = !!a));
  }
  return (
    (e.prototype.rpcCall = function i(s, a, o, l, c) {
      if (!l) throw TypeError("request must be specified");
      var h = this;
      if (!c) return r.asPromise(i, h, s, a, o, l);
      if (!h.rpcImpl) {
        setTimeout(function () {
          c(Error("already ended"));
        }, 0);
        return;
      }
      try {
        return h.rpcImpl(
          s,
          a[h.requestDelimited ? "encodeDelimited" : "encode"](l).finish(),
          function (p, f) {
            if (p) return (h.emit("error", p, s), c(p));
            if (f === null) {
              h.end(!0);
              return;
            }
            if (!(f instanceof o))
              try {
                f = o[h.responseDelimited ? "decodeDelimited" : "decode"](f);
              } catch (_) {
                return (h.emit("error", _, s), c(_));
              }
            return (h.emit("data", f, s), c(null, f));
          },
        );
      } catch (d) {
        (h.emit("error", d, s),
          setTimeout(function () {
            c(d);
          }, 0));
        return;
      }
    }),
    (e.prototype.end = function (s) {
      return (
        this.rpcImpl &&
          (s || this.rpcImpl(null, null, null),
          (this.rpcImpl = null),
          this.emit("end").off()),
        this
      );
    }),
    service$1
  );
}
var hasRequiredRpc;
function requireRpc() {
  return (
    hasRequiredRpc ||
      ((hasRequiredRpc = 1),
      (function (r) {
        var e = r;
        e.Service = requireService$1();
      })(rpc)),
    rpc
  );
}
var roots, hasRequiredRoots;
function requireRoots() {
  return (hasRequiredRoots || ((hasRequiredRoots = 1), (roots = {})), roots);
}
var hasRequiredIndexMinimal;
function requireIndexMinimal() {
  return (
    hasRequiredIndexMinimal ||
      ((hasRequiredIndexMinimal = 1),
      (function (r) {
        var e = r;
        ((e.build = "minimal"),
          (e.Writer = requireWriter()),
          (e.BufferWriter = requireWriter_buffer()),
          (e.Reader = requireReader()),
          (e.BufferReader = requireReader_buffer()),
          (e.util = requireMinimal()),
          (e.rpc = requireRpc()),
          (e.roots = requireRoots()),
          (e.configure = i));
        function i() {
          (e.util._configure(),
            e.Writer._configure(e.BufferWriter),
            e.Reader._configure(e.BufferReader));
        }
        i();
      })(indexMinimal)),
    indexMinimal
  );
}
var types = {},
  util = { exports: {} },
  codegen_1,
  hasRequiredCodegen;
function requireCodegen() {
  if (hasRequiredCodegen) return codegen_1;
  ((hasRequiredCodegen = 1), (codegen_1 = r));
  function r(e, i) {
    typeof e == "string" && ((i = e), (e = void 0));
    var s = [];
    function a(l) {
      if (typeof l != "string") {
        var c = o();
        if (
          (r.verbose && console.log("codegen: " + c), (c = "return " + c), l)
        ) {
          for (
            var h = Object.keys(l),
              d = new Array(h.length + 1),
              p = new Array(h.length),
              f = 0;
            f < h.length;
          )
            ((d[f] = h[f]), (p[f] = l[h[f++]]));
          return ((d[f] = c), Function.apply(null, d).apply(null, p));
        }
        return Function(c)();
      }
      for (var _ = new Array(arguments.length - 1), x = 0; x < _.length;)
        _[x] = arguments[++x];
      if (
        ((x = 0),
        (l = l.replace(/%([%dfijs])/g, function (T, M) {
          var w = _[x++];
          switch (M) {
            case "d":
            case "f":
              return String(Number(w));
            case "i":
              return String(Math.floor(w));
            case "j":
              return JSON.stringify(w);
            case "s":
              return String(w);
          }
          return "%";
        })),
        x !== _.length)
      )
        throw Error("parameter count mismatch");
      return (s.push(l), a);
    }
    function o(l) {
      return (
        "function " +
        (l || i || "") +
        "(" +
        ((e && e.join(",")) || "") +
        `){
  ` +
        s.join(`
  `) +
        `
}`
      );
    }
    return ((a.toString = o), a);
  }
  return ((r.verbose = !1), codegen_1);
}
var fetch_1, hasRequiredFetch;
function requireFetch() {
  if (hasRequiredFetch) return fetch_1;
  ((hasRequiredFetch = 1), (fetch_1 = s));
  var r = requireAspromise(),
    e = requireInquire(),
    i = e("fs");
  function s(a, o, l) {
    return (
      typeof o == "function" ? ((l = o), (o = {})) : o || (o = {}),
      l
        ? !o.xhr && i && i.readFile
          ? i.readFile(a, function (h, d) {
              return h && typeof XMLHttpRequest < "u"
                ? s.xhr(a, o, l)
                : h
                  ? l(h)
                  : l(null, o.binary ? d : d.toString("utf8"));
            })
          : s.xhr(a, o, l)
        : r(s, this, a, o)
    );
  }
  return (
    (s.xhr = function (o, l, c) {
      var h = new XMLHttpRequest();
      ((h.onreadystatechange = function () {
        if (h.readyState === 4) {
          if (h.status !== 0 && h.status !== 200)
            return c(Error("status " + h.status));
          if (l.binary) {
            var p = h.response;
            if (!p) {
              p = [];
              for (var f = 0; f < h.responseText.length; ++f)
                p.push(h.responseText.charCodeAt(f) & 255);
            }
            return c(null, typeof Uint8Array < "u" ? new Uint8Array(p) : p);
          }
          return c(null, h.responseText);
        }
      }),
        l.binary &&
          ("overrideMimeType" in h &&
            h.overrideMimeType("text/plain; charset=x-user-defined"),
          (h.responseType = "arraybuffer")),
        h.open("GET", o),
        h.send());
    }),
    fetch_1
  );
}
var path = {},
  hasRequiredPath;
function requirePath() {
  return (
    hasRequiredPath ||
      ((hasRequiredPath = 1),
      (function (r) {
        var e = r,
          i = (e.isAbsolute = function (o) {
            return /^(?:\/|\w+:)/.test(o);
          }),
          s = (e.normalize = function (o) {
            o = o.replace(/\\/g, "/").replace(/\/{2,}/g, "/");
            var l = o.split("/"),
              c = i(o),
              h = "";
            c && (h = l.shift() + "/");
            for (var d = 0; d < l.length;)
              l[d] === ".."
                ? d > 0 && l[d - 1] !== ".."
                  ? l.splice(--d, 2)
                  : c
                    ? l.splice(d, 1)
                    : ++d
                : l[d] === "."
                  ? l.splice(d, 1)
                  : ++d;
            return h + l.join("/");
          });
        e.resolve = function (o, l, c) {
          return (
            c || (l = s(l)),
            i(l)
              ? l
              : (c || (o = s(o)),
                (o = o.replace(/(?:\/|^)[^/]+$/, "")).length
                  ? s(o + "/" + l)
                  : l)
          );
        };
      })(path)),
    path
  );
}
var namespace, hasRequiredNamespace;
function requireNamespace() {
  if (hasRequiredNamespace) return namespace;
  ((hasRequiredNamespace = 1), (namespace = h));
  var r = requireObject();
  ((h.prototype = Object.create(r.prototype)).constructor = h).className =
    "Namespace";
  var e = requireField(),
    i = requireUtil(),
    s = requireOneof(),
    a,
    o,
    l;
  h.fromJSON = function (f, _) {
    return new h(f, _.options).addJSON(_.nested);
  };
  function c(p, f) {
    if (p && p.length) {
      for (var _ = {}, x = 0; x < p.length; ++x) _[p[x].name] = p[x].toJSON(f);
      return _;
    }
  }
  ((h.arrayToJSON = c),
    (h.isReservedId = function (f, _) {
      if (f) {
        for (var x = 0; x < f.length; ++x)
          if (typeof f[x] != "string" && f[x][0] <= _ && f[x][1] > _) return !0;
      }
      return !1;
    }),
    (h.isReservedName = function (f, _) {
      if (f) {
        for (var x = 0; x < f.length; ++x) if (f[x] === _) return !0;
      }
      return !1;
    }));
  function h(p, f) {
    (r.call(this, p, f),
      (this.nested = void 0),
      (this._nestedArray = null),
      (this._lookupCache = {}),
      (this._needsRecursiveFeatureResolution = !0),
      (this._needsRecursiveResolve = !0));
  }
  function d(p) {
    ((p._nestedArray = null), (p._lookupCache = {}));
    for (var f = p; (f = f.parent);) f._lookupCache = {};
    return p;
  }
  return (
    Object.defineProperty(h.prototype, "nestedArray", {
      get: function () {
        return (
          this._nestedArray || (this._nestedArray = i.toArray(this.nested))
        );
      },
    }),
    (h.prototype.toJSON = function (f) {
      return i.toObject([
        "options",
        this.options,
        "nested",
        c(this.nestedArray, f),
      ]);
    }),
    (h.prototype.addJSON = function (f) {
      var _ = this;
      if (f)
        for (var x = Object.keys(f), b = 0, T; b < x.length; ++b)
          ((T = f[x[b]]),
            _.add(
              (T.fields !== void 0
                ? a.fromJSON
                : T.values !== void 0
                  ? l.fromJSON
                  : T.methods !== void 0
                    ? o.fromJSON
                    : T.id !== void 0
                      ? e.fromJSON
                      : h.fromJSON)(x[b], T),
            ));
      return this;
    }),
    (h.prototype.get = function (f) {
      return (this.nested && this.nested[f]) || null;
    }),
    (h.prototype.getEnum = function (f) {
      if (this.nested && this.nested[f] instanceof l)
        return this.nested[f].values;
      throw Error("no such enum: " + f);
    }),
    (h.prototype.add = function (f) {
      if (!(
        (f instanceof e && f.extend !== void 0) ||
        f instanceof a ||
        f instanceof s ||
        f instanceof l ||
        f instanceof o ||
        f instanceof h
      ))
        throw TypeError("object must be a valid nested object");
      if (!this.nested) this.nested = {};
      else {
        var _ = this.get(f.name);
        if (_)
          if (
            _ instanceof h &&
            f instanceof h &&
            !(_ instanceof a || _ instanceof o)
          ) {
            for (var x = _.nestedArray, b = 0; b < x.length; ++b) f.add(x[b]);
            (this.remove(_),
              this.nested || (this.nested = {}),
              f.setOptions(_.options, !0));
          } else throw Error("duplicate name '" + f.name + "' in " + this);
      }
      ((this.nested[f.name] = f),
        this instanceof a ||
          this instanceof o ||
          this instanceof l ||
          this instanceof e ||
          f._edition ||
          (f._edition = f._defaultEdition),
        (this._needsRecursiveFeatureResolution = !0),
        (this._needsRecursiveResolve = !0));
      for (var T = this; (T = T.parent);)
        ((T._needsRecursiveFeatureResolution = !0),
          (T._needsRecursiveResolve = !0));
      return (f.onAdd(this), d(this));
    }),
    (h.prototype.remove = function (f) {
      if (!(f instanceof r))
        throw TypeError("object must be a ReflectionObject");
      if (f.parent !== this) throw Error(f + " is not a member of " + this);
      return (
        delete this.nested[f.name],
        Object.keys(this.nested).length || (this.nested = void 0),
        f.onRemove(this),
        d(this)
      );
    }),
    (h.prototype.define = function (f, _) {
      if (i.isString(f)) f = f.split(".");
      else if (!Array.isArray(f)) throw TypeError("illegal path");
      if (f && f.length && f[0] === "") throw Error("path must be relative");
      for (var x = this; f.length > 0;) {
        var b = f.shift();
        if (x.nested && x.nested[b]) {
          if (((x = x.nested[b]), !(x instanceof h)))
            throw Error("path conflicts with non-namespace objects");
        } else x.add((x = new h(b)));
      }
      return (_ && x.addJSON(_), x);
    }),
    (h.prototype.resolveAll = function () {
      if (!this._needsRecursiveResolve) return this;
      this._resolveFeaturesRecursive(this._edition);
      var f = this.nestedArray,
        _ = 0;
      for (this.resolve(); _ < f.length;)
        f[_] instanceof h ? f[_++].resolveAll() : f[_++].resolve();
      return ((this._needsRecursiveResolve = !1), this);
    }),
    (h.prototype._resolveFeaturesRecursive = function (f) {
      return this._needsRecursiveFeatureResolution
        ? ((this._needsRecursiveFeatureResolution = !1),
          (f = this._edition || f),
          r.prototype._resolveFeaturesRecursive.call(this, f),
          this.nestedArray.forEach((_) => {
            _._resolveFeaturesRecursive(f);
          }),
          this)
        : this;
    }),
    (h.prototype.lookup = function (f, _, x) {
      if (
        (typeof _ == "boolean"
          ? ((x = _), (_ = void 0))
          : _ && !Array.isArray(_) && (_ = [_]),
        i.isString(f) && f.length)
      ) {
        if (f === ".") return this.root;
        f = f.split(".");
      } else if (!f.length) return this;
      var b = f.join(".");
      if (f[0] === "") return this.root.lookup(f.slice(1), _);
      var T =
        this.root._fullyQualifiedObjects &&
        this.root._fullyQualifiedObjects["." + b];
      if (
        (T && (!_ || _.indexOf(T.constructor) > -1)) ||
        ((T = this._lookupImpl(f, b)),
        T && (!_ || _.indexOf(T.constructor) > -1))
      )
        return T;
      if (x) return null;
      for (var M = this; M.parent;) {
        if (
          ((T = M.parent._lookupImpl(f, b)),
          T && (!_ || _.indexOf(T.constructor) > -1))
        )
          return T;
        M = M.parent;
      }
      return null;
    }),
    (h.prototype._lookupImpl = function (f, _) {
      if (Object.prototype.hasOwnProperty.call(this._lookupCache, _))
        return this._lookupCache[_];
      var x = this.get(f[0]),
        b = null;
      if (x)
        f.length === 1
          ? (b = x)
          : x instanceof h &&
            ((f = f.slice(1)), (b = x._lookupImpl(f, f.join("."))));
      else
        for (var T = 0; T < this.nestedArray.length; ++T)
          this._nestedArray[T] instanceof h &&
            (x = this._nestedArray[T]._lookupImpl(f, _)) &&
            (b = x);
      return ((this._lookupCache[_] = b), b);
    }),
    (h.prototype.lookupType = function (f) {
      var _ = this.lookup(f, [a]);
      if (!_) throw Error("no such type: " + f);
      return _;
    }),
    (h.prototype.lookupEnum = function (f) {
      var _ = this.lookup(f, [l]);
      if (!_) throw Error("no such Enum '" + f + "' in " + this);
      return _;
    }),
    (h.prototype.lookupTypeOrEnum = function (f) {
      var _ = this.lookup(f, [a, l]);
      if (!_) throw Error("no such Type or Enum '" + f + "' in " + this);
      return _;
    }),
    (h.prototype.lookupService = function (f) {
      var _ = this.lookup(f, [o]);
      if (!_) throw Error("no such Service '" + f + "' in " + this);
      return _;
    }),
    (h._configure = function (p, f, _) {
      ((a = p), (o = f), (l = _));
    }),
    namespace
  );
}
var mapfield, hasRequiredMapfield;
function requireMapfield() {
  if (hasRequiredMapfield) return mapfield;
  ((hasRequiredMapfield = 1), (mapfield = s));
  var r = requireField();
  ((s.prototype = Object.create(r.prototype)).constructor = s).className =
    "MapField";
  var e = requireTypes(),
    i = requireUtil();
  function s(a, o, l, c, h, d) {
    if ((r.call(this, a, o, c, void 0, void 0, h, d), !i.isString(l)))
      throw TypeError("keyType must be a string");
    ((this.keyType = l), (this.resolvedKeyType = null), (this.map = !0));
  }
  return (
    (s.fromJSON = function (o, l) {
      return new s(o, l.id, l.keyType, l.type, l.options, l.comment);
    }),
    (s.prototype.toJSON = function (o) {
      var l = o ? !!o.keepComments : !1;
      return i.toObject([
        "keyType",
        this.keyType,
        "type",
        this.type,
        "id",
        this.id,
        "extend",
        this.extend,
        "options",
        this.options,
        "comment",
        l ? this.comment : void 0,
      ]);
    }),
    (s.prototype.resolve = function () {
      if (this.resolved) return this;
      if (e.mapKey[this.keyType] === void 0)
        throw Error("invalid key type: " + this.keyType);
      return r.prototype.resolve.call(this);
    }),
    (s.d = function (o, l, c) {
      return (
        typeof c == "function"
          ? (c = i.decorateType(c).name)
          : c && typeof c == "object" && (c = i.decorateEnum(c).name),
        function (d, p) {
          i.decorateType(d.constructor).add(new s(p, o, l, c));
        }
      );
    }),
    mapfield
  );
}
var method, hasRequiredMethod;
function requireMethod() {
  if (hasRequiredMethod) return method;
  ((hasRequiredMethod = 1), (method = i));
  var r = requireObject();
  ((i.prototype = Object.create(r.prototype)).constructor = i).className =
    "Method";
  var e = requireUtil();
  function i(s, a, o, l, c, h, d, p, f) {
    if (
      (e.isObject(c)
        ? ((d = c), (c = h = void 0))
        : e.isObject(h) && ((d = h), (h = void 0)),
      !(a === void 0 || e.isString(a)))
    )
      throw TypeError("type must be a string");
    if (!e.isString(o)) throw TypeError("requestType must be a string");
    if (!e.isString(l)) throw TypeError("responseType must be a string");
    (r.call(this, s, d),
      (this.type = a || "rpc"),
      (this.requestType = o),
      (this.requestStream = c ? !0 : void 0),
      (this.responseType = l),
      (this.responseStream = h ? !0 : void 0),
      (this.resolvedRequestType = null),
      (this.resolvedResponseType = null),
      (this.comment = p),
      (this.parsedOptions = f));
  }
  return (
    (i.fromJSON = function (a, o) {
      return new i(
        a,
        o.type,
        o.requestType,
        o.responseType,
        o.requestStream,
        o.responseStream,
        o.options,
        o.comment,
        o.parsedOptions,
      );
    }),
    (i.prototype.toJSON = function (a) {
      var o = a ? !!a.keepComments : !1;
      return e.toObject([
        "type",
        (this.type !== "rpc" && this.type) || void 0,
        "requestType",
        this.requestType,
        "requestStream",
        this.requestStream,
        "responseType",
        this.responseType,
        "responseStream",
        this.responseStream,
        "options",
        this.options,
        "comment",
        o ? this.comment : void 0,
        "parsedOptions",
        this.parsedOptions,
      ]);
    }),
    (i.prototype.resolve = function () {
      return this.resolved
        ? this
        : ((this.resolvedRequestType = this.parent.lookupType(
            this.requestType,
          )),
          (this.resolvedResponseType = this.parent.lookupType(
            this.responseType,
          )),
          r.prototype.resolve.call(this));
    }),
    method
  );
}
var service, hasRequiredService;
function requireService() {
  if (hasRequiredService) return service;
  ((hasRequiredService = 1), (service = a));
  var r = requireNamespace();
  ((a.prototype = Object.create(r.prototype)).constructor = a).className =
    "Service";
  var e = requireMethod(),
    i = requireUtil(),
    s = requireRpc();
  function a(l, c) {
    (r.call(this, l, c), (this.methods = {}), (this._methodsArray = null));
  }
  ((a.fromJSON = function (c, h) {
    var d = new a(c, h.options);
    if (h.methods)
      for (var p = Object.keys(h.methods), f = 0; f < p.length; ++f)
        d.add(e.fromJSON(p[f], h.methods[p[f]]));
    return (
      h.nested && d.addJSON(h.nested),
      h.edition && (d._edition = h.edition),
      (d.comment = h.comment),
      (d._defaultEdition = "proto3"),
      d
    );
  }),
    (a.prototype.toJSON = function (c) {
      var h = r.prototype.toJSON.call(this, c),
        d = c ? !!c.keepComments : !1;
      return i.toObject([
        "edition",
        this._editionToJSON(),
        "options",
        (h && h.options) || void 0,
        "methods",
        r.arrayToJSON(this.methodsArray, c) || {},
        "nested",
        (h && h.nested) || void 0,
        "comment",
        d ? this.comment : void 0,
      ]);
    }),
    Object.defineProperty(a.prototype, "methodsArray", {
      get: function () {
        return (
          this._methodsArray || (this._methodsArray = i.toArray(this.methods))
        );
      },
    }));
  function o(l) {
    return ((l._methodsArray = null), l);
  }
  return (
    (a.prototype.get = function (c) {
      return this.methods[c] || r.prototype.get.call(this, c);
    }),
    (a.prototype.resolveAll = function () {
      if (!this._needsRecursiveResolve) return this;
      r.prototype.resolve.call(this);
      for (var c = this.methodsArray, h = 0; h < c.length; ++h) c[h].resolve();
      return this;
    }),
    (a.prototype._resolveFeaturesRecursive = function (c) {
      return this._needsRecursiveFeatureResolution
        ? ((c = this._edition || c),
          r.prototype._resolveFeaturesRecursive.call(this, c),
          this.methodsArray.forEach((h) => {
            h._resolveFeaturesRecursive(c);
          }),
          this)
        : this;
    }),
    (a.prototype.add = function (c) {
      if (this.get(c.name))
        throw Error("duplicate name '" + c.name + "' in " + this);
      return c instanceof e
        ? ((this.methods[c.name] = c), (c.parent = this), o(this))
        : r.prototype.add.call(this, c);
    }),
    (a.prototype.remove = function (c) {
      if (c instanceof e) {
        if (this.methods[c.name] !== c)
          throw Error(c + " is not a member of " + this);
        return (delete this.methods[c.name], (c.parent = null), o(this));
      }
      return r.prototype.remove.call(this, c);
    }),
    (a.prototype.create = function (c, h, d) {
      for (
        var p = new s.Service(c, h, d), f = 0, _;
        f < this.methodsArray.length;
        ++f
      ) {
        var x = i
          .lcFirst((_ = this._methodsArray[f]).resolve().name)
          .replace(/[^$\w_]/g, "");
        p[x] = i.codegen(
          ["r", "c"],
          i.isReserved(x) ? x + "_" : x,
        )("return this.rpcCall(m,q,s,r,c)")({
          m: _,
          q: _.resolvedRequestType.ctor,
          s: _.resolvedResponseType.ctor,
        });
      }
      return p;
    }),
    service
  );
}
var message, hasRequiredMessage;
function requireMessage() {
  if (hasRequiredMessage) return message;
  ((hasRequiredMessage = 1), (message = e));
  var r = requireMinimal();
  function e(i) {
    if (i)
      for (var s = Object.keys(i), a = 0; a < s.length; ++a)
        this[s[a]] = i[s[a]];
  }
  return (
    (e.create = function (s) {
      return this.$type.create(s);
    }),
    (e.encode = function (s, a) {
      return this.$type.encode(s, a);
    }),
    (e.encodeDelimited = function (s, a) {
      return this.$type.encodeDelimited(s, a);
    }),
    (e.decode = function (s) {
      return this.$type.decode(s);
    }),
    (e.decodeDelimited = function (s) {
      return this.$type.decodeDelimited(s);
    }),
    (e.verify = function (s) {
      return this.$type.verify(s);
    }),
    (e.fromObject = function (s) {
      return this.$type.fromObject(s);
    }),
    (e.toObject = function (s, a) {
      return this.$type.toObject(s, a);
    }),
    (e.prototype.toJSON = function () {
      return this.$type.toObject(this, r.toJSONOptions);
    }),
    message
  );
}
var decoder_1, hasRequiredDecoder;
function requireDecoder() {
  if (hasRequiredDecoder) return decoder_1;
  ((hasRequiredDecoder = 1), (decoder_1 = a));
  var r = require_enum(),
    e = requireTypes(),
    i = requireUtil();
  function s(o) {
    return "missing required '" + o.name + "'";
  }
  function a(o) {
    for (
      var l = i.codegen(
          ["r", "l", "e"],
          o.name + "$decode",
        )("if(!(r instanceof Reader))")("r=Reader.create(r)")(
          "var c=l===undefined?r.len:r.pos+l,m=new this.ctor" +
            (o.fieldsArray.filter(function (_) {
              return _.map;
            }).length
              ? ",k,value"
              : ""),
        )("while(r.pos<c){")("var t=r.uint32()")("if(t===e)")("break")(
          "switch(t>>>3){",
        ),
        c = 0;
      c < o.fieldsArray.length;
      ++c
    ) {
      var h = o._fieldsArray[c].resolve(),
        d = h.resolvedType instanceof r ? "int32" : h.type,
        p = "m" + i.safeProp(h.name);
      (l("case %i: {", h.id),
        h.map
          ? (l("if(%s===util.emptyObject)", p)("%s={}", p)(
              "var c2 = r.uint32()+r.pos",
            ),
            e.defaults[h.keyType] !== void 0
              ? l("k=%j", e.defaults[h.keyType])
              : l("k=null"),
            e.defaults[d] !== void 0
              ? l("value=%j", e.defaults[d])
              : l("value=null"),
            l("while(r.pos<c2){")("var tag2=r.uint32()")("switch(tag2>>>3){")(
              "case 1: k=r.%s(); break",
              h.keyType,
            )("case 2:"),
            e.basic[d] === void 0
              ? l("value=types[%i].decode(r,r.uint32())", c)
              : l("value=r.%s()", d),
            l("break")("default:")("r.skipType(tag2&7)")("break")("}")("}"),
            e.long[h.keyType] !== void 0
              ? l('%s[typeof k==="object"?util.longToHash(k):k]=value', p)
              : l("%s[k]=value", p))
          : h.repeated
            ? (l("if(!(%s&&%s.length))", p, p)("%s=[]", p),
              e.packed[d] !== void 0 &&
                l("if((t&7)===2){")("var c2=r.uint32()+r.pos")(
                  "while(r.pos<c2)",
                )(
                  "%s.push(r.%s())",
                  p,
                  d,
                )("}else"),
              e.basic[d] === void 0
                ? l(
                    h.delimited
                      ? "%s.push(types[%i].decode(r,undefined,((t&~7)|4)))"
                      : "%s.push(types[%i].decode(r,r.uint32()))",
                    p,
                    c,
                  )
                : l("%s.push(r.%s())", p, d))
            : e.basic[d] === void 0
              ? l(
                  h.delimited
                    ? "%s=types[%i].decode(r,undefined,((t&~7)|4))"
                    : "%s=types[%i].decode(r,r.uint32())",
                  p,
                  c,
                )
              : l("%s=r.%s()", p, d),
        l("break")("}"));
    }
    for (
      l("default:")("r.skipType(t&7)")("break")("}")("}"), c = 0;
      c < o._fieldsArray.length;
      ++c
    ) {
      var f = o._fieldsArray[c];
      f.required &&
        l("if(!m.hasOwnProperty(%j))", f.name)(
          "throw util.ProtocolError(%j,{instance:m})",
          s(f),
        );
    }
    return l("return m");
  }
  return decoder_1;
}
var verifier_1, hasRequiredVerifier;
function requireVerifier() {
  if (hasRequiredVerifier) return verifier_1;
  ((hasRequiredVerifier = 1), (verifier_1 = o));
  var r = require_enum(),
    e = requireUtil();
  function i(l, c) {
    return (
      l.name +
      ": " +
      c +
      (l.repeated && c !== "array"
        ? "[]"
        : l.map && c !== "object"
          ? "{k:" + l.keyType + "}"
          : "") +
      " expected"
    );
  }
  function s(l, c, h, d) {
    if (c.resolvedType)
      if (c.resolvedType instanceof r) {
        l("switch(%s){", d)("default:")("return%j", i(c, "enum value"));
        for (
          var p = Object.keys(c.resolvedType.values), f = 0;
          f < p.length;
          ++f
        )
          l("case %i:", c.resolvedType.values[p[f]]);
        l("break")("}");
      } else
        l("{")("var e=types[%i].verify(%s);", h, d)("if(e)")(
          "return%j+e",
          c.name + ".",
        )("}");
    else
      switch (c.type) {
        case "int32":
        case "uint32":
        case "sint32":
        case "fixed32":
        case "sfixed32":
          l("if(!util.isInteger(%s))", d)("return%j", i(c, "integer"));
          break;
        case "int64":
        case "uint64":
        case "sint64":
        case "fixed64":
        case "sfixed64":
          l(
            "if(!util.isInteger(%s)&&!(%s&&util.isInteger(%s.low)&&util.isInteger(%s.high)))",
            d,
            d,
            d,
            d,
          )("return%j", i(c, "integer|Long"));
          break;
        case "float":
        case "double":
          l('if(typeof %s!=="number")', d)("return%j", i(c, "number"));
          break;
        case "bool":
          l('if(typeof %s!=="boolean")', d)("return%j", i(c, "boolean"));
          break;
        case "string":
          l("if(!util.isString(%s))", d)("return%j", i(c, "string"));
          break;
        case "bytes":
          l(
            'if(!(%s&&typeof %s.length==="number"||util.isString(%s)))',
            d,
            d,
            d,
          )("return%j", i(c, "buffer"));
          break;
      }
    return l;
  }
  function a(l, c, h) {
    switch (c.keyType) {
      case "int32":
      case "uint32":
      case "sint32":
      case "fixed32":
      case "sfixed32":
        l("if(!util.key32Re.test(%s))", h)("return%j", i(c, "integer key"));
        break;
      case "int64":
      case "uint64":
      case "sint64":
      case "fixed64":
      case "sfixed64":
        l("if(!util.key64Re.test(%s))", h)(
          "return%j",
          i(c, "integer|Long key"),
        );
        break;
      case "bool":
        l("if(!util.key2Re.test(%s))", h)("return%j", i(c, "boolean key"));
        break;
    }
    return l;
  }
  function o(l) {
    var c = e.codegen(
        ["m"],
        l.name + "$verify",
      )('if(typeof m!=="object"||m===null)')("return%j", "object expected"),
      h = l.oneofsArray,
      d = {};
    h.length && c("var p={}");
    for (var p = 0; p < l.fieldsArray.length; ++p) {
      var f = l._fieldsArray[p].resolve(),
        _ = "m" + e.safeProp(f.name);
      if (
        (f.optional && c("if(%s!=null&&m.hasOwnProperty(%j)){", _, f.name),
        f.map)
      )
        (c("if(!util.isObject(%s))", _)("return%j", i(f, "object"))(
          "var k=Object.keys(%s)",
          _,
        )("for(var i=0;i<k.length;++i){"),
          a(c, f, "k[i]"),
          s(c, f, p, _ + "[k[i]]")("}"));
      else if (f.repeated)
        (c("if(!Array.isArray(%s))", _)("return%j", i(f, "array"))(
          "for(var i=0;i<%s.length;++i){",
          _,
        ),
          s(c, f, p, _ + "[i]")("}"));
      else {
        if (f.partOf) {
          var x = e.safeProp(f.partOf.name);
          (d[f.partOf.name] === 1 &&
            c("if(p%s===1)", x)(
              "return%j",
              f.partOf.name + ": multiple values",
            ),
            (d[f.partOf.name] = 1),
            c("p%s=1", x));
        }
        s(c, f, p, _);
      }
      f.optional && c("}");
    }
    return c("return null");
  }
  return verifier_1;
}
var converter = {},
  hasRequiredConverter;
function requireConverter() {
  return (
    hasRequiredConverter ||
      ((hasRequiredConverter = 1),
      (function (r) {
        var e = r,
          i = require_enum(),
          s = requireUtil();
        function a(l, c, h, d) {
          var p = !1;
          if (c.resolvedType)
            if (c.resolvedType instanceof i) {
              l("switch(d%s){", d);
              for (
                var f = c.resolvedType.values, _ = Object.keys(f), x = 0;
                x < _.length;
                ++x
              )
                (f[_[x]] === c.typeDefault &&
                  !p &&
                  (l("default:")(
                    'if(typeof(d%s)==="number"){m%s=d%s;break}',
                    d,
                    d,
                    d,
                  ),
                  c.repeated || l("break"),
                  (p = !0)),
                  l("case%j:", _[x])("case %i:", f[_[x]])("m%s=%j", d, f[_[x]])(
                    "break",
                  ));
              l("}");
            } else
              l('if(typeof d%s!=="object")', d)(
                "throw TypeError(%j)",
                c.fullName + ": object expected",
              )("m%s=types[%i].fromObject(d%s)", d, h, d);
          else {
            var b = !1;
            switch (c.type) {
              case "double":
              case "float":
                l("m%s=Number(d%s)", d, d);
                break;
              case "uint32":
              case "fixed32":
                l("m%s=d%s>>>0", d, d);
                break;
              case "int32":
              case "sint32":
              case "sfixed32":
                l("m%s=d%s|0", d, d);
                break;
              case "uint64":
                b = !0;
              case "int64":
              case "sint64":
              case "fixed64":
              case "sfixed64":
                l("if(util.Long)")(
                  "(m%s=util.Long.fromValue(d%s)).unsigned=%j",
                  d,
                  d,
                  b,
                )('else if(typeof d%s==="string")', d)(
                  "m%s=parseInt(d%s,10)",
                  d,
                  d,
                )('else if(typeof d%s==="number")', d)(
                  "m%s=d%s",
                  d,
                  d,
                )('else if(typeof d%s==="object")', d)(
                  "m%s=new util.LongBits(d%s.low>>>0,d%s.high>>>0).toNumber(%s)",
                  d,
                  d,
                  d,
                  b ? "true" : "",
                );
                break;
              case "bytes":
                l('if(typeof d%s==="string")', d)(
                  "util.base64.decode(d%s,m%s=util.newBuffer(util.base64.length(d%s)),0)",
                  d,
                  d,
                  d,
                )("else if(d%s.length >= 0)", d)("m%s=d%s", d, d);
                break;
              case "string":
                l("m%s=String(d%s)", d, d);
                break;
              case "bool":
                l("m%s=Boolean(d%s)", d, d);
                break;
            }
          }
          return l;
        }
        e.fromObject = function (c) {
          var h = c.fieldsArray,
            d = s.codegen(
              ["d"],
              c.name + "$fromObject",
            )("if(d instanceof this.ctor)")("return d");
          if (!h.length) return d("return new this.ctor");
          d("var m=new this.ctor");
          for (var p = 0; p < h.length; ++p) {
            var f = h[p].resolve(),
              _ = s.safeProp(f.name);
            f.map
              ? (d("if(d%s){", _)('if(typeof d%s!=="object")', _)(
                  "throw TypeError(%j)",
                  f.fullName + ": object expected",
                )("m%s={}", _)(
                  "for(var ks=Object.keys(d%s),i=0;i<ks.length;++i){",
                  _,
                ),
                a(d, f, p, _ + "[ks[i]]")("}")("}"))
              : f.repeated
                ? (d("if(d%s){", _)("if(!Array.isArray(d%s))", _)(
                    "throw TypeError(%j)",
                    f.fullName + ": array expected",
                  )("m%s=[]", _)("for(var i=0;i<d%s.length;++i){", _),
                  a(d, f, p, _ + "[i]")("}")("}"))
                : (f.resolvedType instanceof i || d("if(d%s!=null){", _),
                  a(d, f, p, _),
                  f.resolvedType instanceof i || d("}"));
          }
          return d("return m");
        };
        function o(l, c, h, d) {
          if (c.resolvedType)
            c.resolvedType instanceof i
              ? l(
                  "d%s=o.enums===String?(types[%i].values[m%s]===undefined?m%s:types[%i].values[m%s]):m%s",
                  d,
                  h,
                  d,
                  d,
                  h,
                  d,
                  d,
                )
              : l("d%s=types[%i].toObject(m%s,o)", d, h, d);
          else {
            var p = !1;
            switch (c.type) {
              case "double":
              case "float":
                l("d%s=o.json&&!isFinite(m%s)?String(m%s):m%s", d, d, d, d);
                break;
              case "uint64":
                p = !0;
              case "int64":
              case "sint64":
              case "fixed64":
              case "sfixed64":
                l('if(typeof m%s==="number")', d)(
                  "d%s=o.longs===String?String(m%s):m%s",
                  d,
                  d,
                  d,
                )("else")(
                  "d%s=o.longs===String?util.Long.prototype.toString.call(m%s):o.longs===Number?new util.LongBits(m%s.low>>>0,m%s.high>>>0).toNumber(%s):m%s",
                  d,
                  d,
                  d,
                  d,
                  p ? "true" : "",
                  d,
                );
                break;
              case "bytes":
                l(
                  "d%s=o.bytes===String?util.base64.encode(m%s,0,m%s.length):o.bytes===Array?Array.prototype.slice.call(m%s):m%s",
                  d,
                  d,
                  d,
                  d,
                  d,
                );
                break;
              default:
                l("d%s=m%s", d, d);
                break;
            }
          }
          return l;
        }
        e.toObject = function (c) {
          var h = c.fieldsArray.slice().sort(s.compareFieldsById);
          if (!h.length) return s.codegen()("return {}");
          for (
            var d = s.codegen(["m", "o"], c.name + "$toObject")("if(!o)")(
                "o={}",
              )("var d={}"),
              p = [],
              f = [],
              _ = [],
              x = 0;
            x < h.length;
            ++x
          )
            h[x].partOf ||
              (h[x].resolve().repeated ? p : h[x].map ? f : _).push(h[x]);
          if (p.length) {
            for (d("if(o.arrays||o.defaults){"), x = 0; x < p.length; ++x)
              d("d%s=[]", s.safeProp(p[x].name));
            d("}");
          }
          if (f.length) {
            for (d("if(o.objects||o.defaults){"), x = 0; x < f.length; ++x)
              d("d%s={}", s.safeProp(f[x].name));
            d("}");
          }
          if (_.length) {
            for (d("if(o.defaults){"), x = 0; x < _.length; ++x) {
              var b = _[x],
                T = s.safeProp(b.name);
              if (b.resolvedType instanceof i)
                d(
                  "d%s=o.enums===String?%j:%j",
                  T,
                  b.resolvedType.valuesById[b.typeDefault],
                  b.typeDefault,
                );
              else if (b.long)
                d("if(util.Long){")(
                  "var n=new util.Long(%i,%i,%j)",
                  b.typeDefault.low,
                  b.typeDefault.high,
                  b.typeDefault.unsigned,
                )(
                  "d%s=o.longs===String?n.toString():o.longs===Number?n.toNumber():n",
                  T,
                )("}else")(
                  "d%s=o.longs===String?%j:%i",
                  T,
                  b.typeDefault.toString(),
                  b.typeDefault.toNumber(),
                );
              else if (b.bytes) {
                var M =
                  "[" +
                  Array.prototype.slice.call(b.typeDefault).join(",") +
                  "]";
                d(
                  "if(o.bytes===String)d%s=%j",
                  T,
                  String.fromCharCode.apply(String, b.typeDefault),
                )("else{")("d%s=%s", T, M)(
                  "if(o.bytes!==Array)d%s=util.newBuffer(d%s)",
                  T,
                  T,
                )("}");
              } else d("d%s=%j", T, b.typeDefault);
            }
            d("}");
          }
          var w = !1;
          for (x = 0; x < h.length; ++x) {
            var b = h[x],
              D = c._fieldsArray.indexOf(b),
              T = s.safeProp(b.name);
            (b.map
              ? (w || ((w = !0), d("var ks2")),
                d("if(m%s&&(ks2=Object.keys(m%s)).length){", T, T)("d%s={}", T)(
                  "for(var j=0;j<ks2.length;++j){",
                ),
                o(d, b, D, T + "[ks2[j]]")("}"))
              : b.repeated
                ? (d("if(m%s&&m%s.length){", T, T)("d%s=[]", T)(
                    "for(var j=0;j<m%s.length;++j){",
                    T,
                  ),
                  o(d, b, D, T + "[j]")("}"))
                : (d("if(m%s!=null&&m.hasOwnProperty(%j)){", T, b.name),
                  o(d, b, D, T),
                  b.partOf &&
                    d("if(o.oneofs)")(
                      "d%s=%j",
                      s.safeProp(b.partOf.name),
                      b.name,
                    )),
              d("}"));
          }
          return d("return d");
        };
      })(converter)),
    converter
  );
}
var wrappers = {},
  hasRequiredWrappers;
function requireWrappers() {
  return (
    hasRequiredWrappers ||
      ((hasRequiredWrappers = 1),
      (function (r) {
        var e = r,
          i = requireMessage();
        e[".google.protobuf.Any"] = {
          fromObject: function (s) {
            if (s && s["@type"]) {
              var a = s["@type"].substring(s["@type"].lastIndexOf("/") + 1),
                o = this.lookup(a);
              if (o) {
                var l =
                  s["@type"].charAt(0) === "."
                    ? s["@type"].slice(1)
                    : s["@type"];
                return (
                  l.indexOf("/") === -1 && (l = "/" + l),
                  this.create({
                    type_url: l,
                    value: o.encode(o.fromObject(s)).finish(),
                  })
                );
              }
            }
            return this.fromObject(s);
          },
          toObject: function (s, a) {
            var o = "type.googleapis.com/",
              l = "",
              c = "";
            if (a && a.json && s.type_url && s.value) {
              ((c = s.type_url.substring(s.type_url.lastIndexOf("/") + 1)),
                (l = s.type_url.substring(0, s.type_url.lastIndexOf("/") + 1)));
              var h = this.lookup(c);
              h && (s = h.decode(s.value));
            }
            if (!(s instanceof this.ctor) && s instanceof i) {
              var d = s.$type.toObject(s, a),
                p =
                  s.$type.fullName[0] === "."
                    ? s.$type.fullName.slice(1)
                    : s.$type.fullName;
              return (l === "" && (l = o), (c = l + p), (d["@type"] = c), d);
            }
            return this.toObject(s, a);
          },
        };
      })(wrappers)),
    wrappers
  );
}
var type, hasRequiredType;
function requireType() {
  if (hasRequiredType) return type;
  ((hasRequiredType = 1), (type = T));
  var r = requireNamespace();
  ((T.prototype = Object.create(r.prototype)).constructor = T).className =
    "Type";
  var e = require_enum(),
    i = requireOneof(),
    s = requireField(),
    a = requireMapfield(),
    o = requireService(),
    l = requireMessage(),
    c = requireReader(),
    h = requireWriter(),
    d = requireUtil(),
    p = requireEncoder(),
    f = requireDecoder(),
    _ = requireVerifier(),
    x = requireConverter(),
    b = requireWrappers();
  function T(w, D) {
    (r.call(this, w, D),
      (this.fields = {}),
      (this.oneofs = void 0),
      (this.extensions = void 0),
      (this.reserved = void 0),
      (this.group = void 0),
      (this._fieldsById = null),
      (this._fieldsArray = null),
      (this._oneofsArray = null),
      (this._ctor = null));
  }
  (Object.defineProperties(T.prototype, {
    fieldsById: {
      get: function () {
        if (this._fieldsById) return this._fieldsById;
        this._fieldsById = {};
        for (var w = Object.keys(this.fields), D = 0; D < w.length; ++D) {
          var R = this.fields[w[D]],
            P = R.id;
          if (this._fieldsById[P])
            throw Error("duplicate id " + P + " in " + this);
          this._fieldsById[P] = R;
        }
        return this._fieldsById;
      },
    },
    fieldsArray: {
      get: function () {
        return (
          this._fieldsArray || (this._fieldsArray = d.toArray(this.fields))
        );
      },
    },
    oneofsArray: {
      get: function () {
        return (
          this._oneofsArray || (this._oneofsArray = d.toArray(this.oneofs))
        );
      },
    },
    ctor: {
      get: function () {
        return this._ctor || (this.ctor = T.generateConstructor(this)());
      },
      set: function (w) {
        var D = w.prototype;
        (D instanceof l ||
          (((w.prototype = new l()).constructor = w), d.merge(w.prototype, D)),
          (w.$type = w.prototype.$type = this),
          d.merge(w, l, !0),
          (this._ctor = w));
        for (var R = 0; R < this.fieldsArray.length; ++R)
          this._fieldsArray[R].resolve();
        var P = {};
        for (R = 0; R < this.oneofsArray.length; ++R)
          P[this._oneofsArray[R].resolve().name] = {
            get: d.oneOfGetter(this._oneofsArray[R].oneof),
            set: d.oneOfSetter(this._oneofsArray[R].oneof),
          };
        R && Object.defineProperties(w.prototype, P);
      },
    },
  }),
    (T.generateConstructor = function (D) {
      for (
        var R = d.codegen(["p"], D.name), P = 0, U;
        P < D.fieldsArray.length;
        ++P
      )
        (U = D._fieldsArray[P]).map
          ? R("this%s={}", d.safeProp(U.name))
          : U.repeated && R("this%s=[]", d.safeProp(U.name));
      return R(
        "if(p)for(var ks=Object.keys(p),i=0;i<ks.length;++i)if(p[ks[i]]!=null)",
      )("this[ks[i]]=p[ks[i]]");
    }));
  function M(w) {
    return (
      (w._fieldsById = w._fieldsArray = w._oneofsArray = null),
      delete w.encode,
      delete w.decode,
      delete w.verify,
      w
    );
  }
  return (
    (T.fromJSON = function (D, R) {
      var P = new T(D, R.options);
      ((P.extensions = R.extensions), (P.reserved = R.reserved));
      for (var U = Object.keys(R.fields), O = 0; O < U.length; ++O)
        P.add(
          (typeof R.fields[U[O]].keyType < "u" ? a.fromJSON : s.fromJSON)(
            U[O],
            R.fields[U[O]],
          ),
        );
      if (R.oneofs)
        for (U = Object.keys(R.oneofs), O = 0; O < U.length; ++O)
          P.add(i.fromJSON(U[O], R.oneofs[U[O]]));
      if (R.nested)
        for (U = Object.keys(R.nested), O = 0; O < U.length; ++O) {
          var N = R.nested[U[O]];
          P.add(
            (N.id !== void 0
              ? s.fromJSON
              : N.fields !== void 0
                ? T.fromJSON
                : N.values !== void 0
                  ? e.fromJSON
                  : N.methods !== void 0
                    ? o.fromJSON
                    : r.fromJSON)(U[O], N),
          );
        }
      return (
        R.extensions && R.extensions.length && (P.extensions = R.extensions),
        R.reserved && R.reserved.length && (P.reserved = R.reserved),
        R.group && (P.group = !0),
        R.comment && (P.comment = R.comment),
        R.edition && (P._edition = R.edition),
        (P._defaultEdition = "proto3"),
        P
      );
    }),
    (T.prototype.toJSON = function (D) {
      var R = r.prototype.toJSON.call(this, D),
        P = D ? !!D.keepComments : !1;
      return d.toObject([
        "edition",
        this._editionToJSON(),
        "options",
        (R && R.options) || void 0,
        "oneofs",
        r.arrayToJSON(this.oneofsArray, D),
        "fields",
        r.arrayToJSON(
          this.fieldsArray.filter(function (U) {
            return !U.declaringField;
          }),
          D,
        ) || {},
        "extensions",
        this.extensions && this.extensions.length ? this.extensions : void 0,
        "reserved",
        this.reserved && this.reserved.length ? this.reserved : void 0,
        "group",
        this.group || void 0,
        "nested",
        (R && R.nested) || void 0,
        "comment",
        P ? this.comment : void 0,
      ]);
    }),
    (T.prototype.resolveAll = function () {
      if (!this._needsRecursiveResolve) return this;
      r.prototype.resolveAll.call(this);
      var D = this.oneofsArray;
      for (P = 0; P < D.length;) D[P++].resolve();
      for (var R = this.fieldsArray, P = 0; P < R.length;) R[P++].resolve();
      return this;
    }),
    (T.prototype._resolveFeaturesRecursive = function (D) {
      return this._needsRecursiveFeatureResolution
        ? ((D = this._edition || D),
          r.prototype._resolveFeaturesRecursive.call(this, D),
          this.oneofsArray.forEach((R) => {
            R._resolveFeatures(D);
          }),
          this.fieldsArray.forEach((R) => {
            R._resolveFeatures(D);
          }),
          this)
        : this;
    }),
    (T.prototype.get = function (D) {
      return (
        this.fields[D] ||
        (this.oneofs && this.oneofs[D]) ||
        (this.nested && this.nested[D]) ||
        null
      );
    }),
    (T.prototype.add = function (D) {
      if (this.get(D.name))
        throw Error("duplicate name '" + D.name + "' in " + this);
      if (D instanceof s && D.extend === void 0) {
        if (this._fieldsById ? this._fieldsById[D.id] : this.fieldsById[D.id])
          throw Error("duplicate id " + D.id + " in " + this);
        if (this.isReservedId(D.id))
          throw Error("id " + D.id + " is reserved in " + this);
        if (this.isReservedName(D.name))
          throw Error("name '" + D.name + "' is reserved in " + this);
        return (
          D.parent && D.parent.remove(D),
          (this.fields[D.name] = D),
          (D.message = this),
          D.onAdd(this),
          M(this)
        );
      }
      return D instanceof i
        ? (this.oneofs || (this.oneofs = {}),
          (this.oneofs[D.name] = D),
          D.onAdd(this),
          M(this))
        : r.prototype.add.call(this, D);
    }),
    (T.prototype.remove = function (D) {
      if (D instanceof s && D.extend === void 0) {
        if (!this.fields || this.fields[D.name] !== D)
          throw Error(D + " is not a member of " + this);
        return (
          delete this.fields[D.name],
          (D.parent = null),
          D.onRemove(this),
          M(this)
        );
      }
      if (D instanceof i) {
        if (!this.oneofs || this.oneofs[D.name] !== D)
          throw Error(D + " is not a member of " + this);
        return (
          delete this.oneofs[D.name],
          (D.parent = null),
          D.onRemove(this),
          M(this)
        );
      }
      return r.prototype.remove.call(this, D);
    }),
    (T.prototype.isReservedId = function (D) {
      return r.isReservedId(this.reserved, D);
    }),
    (T.prototype.isReservedName = function (D) {
      return r.isReservedName(this.reserved, D);
    }),
    (T.prototype.create = function (D) {
      return new this.ctor(D);
    }),
    (T.prototype.setup = function () {
      for (
        var D = this.fullName, R = [], P = 0;
        P < this.fieldsArray.length;
        ++P
      )
        R.push(this._fieldsArray[P].resolve().resolvedType);
      ((this.encode = p(this)({ Writer: h, types: R, util: d })),
        (this.decode = f(this)({ Reader: c, types: R, util: d })),
        (this.verify = _(this)({ types: R, util: d })),
        (this.fromObject = x.fromObject(this)({ types: R, util: d })),
        (this.toObject = x.toObject(this)({ types: R, util: d })));
      var U = b[D];
      if (U) {
        var O = Object.create(this);
        ((O.fromObject = this.fromObject),
          (this.fromObject = U.fromObject.bind(O)),
          (O.toObject = this.toObject),
          (this.toObject = U.toObject.bind(O)));
      }
      return this;
    }),
    (T.prototype.encode = function (D, R) {
      return this.setup().encode(D, R);
    }),
    (T.prototype.encodeDelimited = function (D, R) {
      return this.encode(D, R && R.len ? R.fork() : R).ldelim();
    }),
    (T.prototype.decode = function (D, R) {
      return this.setup().decode(D, R);
    }),
    (T.prototype.decodeDelimited = function (D) {
      return (D instanceof c || (D = c.create(D)), this.decode(D, D.uint32()));
    }),
    (T.prototype.verify = function (D) {
      return this.setup().verify(D);
    }),
    (T.prototype.fromObject = function (D) {
      return this.setup().fromObject(D);
    }),
    (T.prototype.toObject = function (D, R) {
      return this.setup().toObject(D, R);
    }),
    (T.d = function (D) {
      return function (P) {
        d.decorateType(P, D);
      };
    }),
    type
  );
}
var root$2, hasRequiredRoot;
function requireRoot() {
  if (hasRequiredRoot) return root$2;
  ((hasRequiredRoot = 1), (root$2 = h));
  var r = requireNamespace();
  ((h.prototype = Object.create(r.prototype)).constructor = h).className =
    "Root";
  var e = requireField(),
    i = require_enum(),
    s = requireOneof(),
    a = requireUtil(),
    o,
    l,
    c;
  function h(_) {
    (r.call(this, "", _),
      (this.deferred = []),
      (this.files = []),
      (this._edition = "proto2"),
      (this._fullyQualifiedObjects = {}));
  }
  ((h.fromJSON = function (x, b) {
    return (
      b || (b = new h()),
      x.options && b.setOptions(x.options),
      b.addJSON(x.nested).resolveAll()
    );
  }),
    (h.prototype.resolvePath = a.path.resolve),
    (h.prototype.fetch = a.fetch));
  function d() {}
  ((h.prototype.load = function _(x, b, T) {
    typeof b == "function" && ((T = b), (b = void 0));
    var M = this;
    if (!T) return a.asPromise(_, M, x, b);
    var w = T === d;
    function D(F, k) {
      if (T) {
        if (w) throw F;
        k && k.resolveAll();
        var W = T;
        ((T = null), W(F, k));
      }
    }
    function R(F) {
      var k = F.lastIndexOf("google/protobuf/");
      if (k > -1) {
        var W = F.substring(k);
        if (W in c) return W;
      }
      return null;
    }
    function P(F, k) {
      try {
        if (
          (a.isString(k) && k.charAt(0) === "{" && (k = JSON.parse(k)),
          !a.isString(k))
        )
          M.setOptions(k.options).addJSON(k.nested);
        else {
          l.filename = F;
          var W = l(k, M, b),
            $,
            Z = 0;
          if (W.imports)
            for (; Z < W.imports.length; ++Z)
              ($ = R(W.imports[Z]) || M.resolvePath(F, W.imports[Z])) && U($);
          if (W.weakImports)
            for (Z = 0; Z < W.weakImports.length; ++Z)
              ($ = R(W.weakImports[Z]) || M.resolvePath(F, W.weakImports[Z])) &&
                U($, !0);
        }
      } catch (J) {
        D(J);
      }
      !w && !O && D(null, M);
    }
    function U(F, k) {
      if (((F = R(F) || F), !(M.files.indexOf(F) > -1))) {
        if ((M.files.push(F), F in c)) {
          w
            ? P(F, c[F])
            : (++O,
              setTimeout(function () {
                (--O, P(F, c[F]));
              }));
          return;
        }
        if (w) {
          var W;
          try {
            W = a.fs.readFileSync(F).toString("utf8");
          } catch ($) {
            k || D($);
            return;
          }
          P(F, W);
        } else
          (++O,
            M.fetch(F, function ($, Z) {
              if ((--O, !!T)) {
                if ($) {
                  k ? O || D(null, M) : D($);
                  return;
                }
                P(F, Z);
              }
            }));
      }
    }
    var O = 0;
    a.isString(x) && (x = [x]);
    for (var N = 0, H; N < x.length; ++N) (H = M.resolvePath("", x[N])) && U(H);
    return w ? (M.resolveAll(), M) : (O || D(null, M), M);
  }),
    (h.prototype.loadSync = function (x, b) {
      if (!a.isNode) throw Error("not supported");
      return this.load(x, b, d);
    }),
    (h.prototype.resolveAll = function () {
      if (!this._needsRecursiveResolve) return this;
      if (this.deferred.length)
        throw Error(
          "unresolvable extensions: " +
            this.deferred
              .map(function (x) {
                return "'extend " + x.extend + "' in " + x.parent.fullName;
              })
              .join(", "),
        );
      return r.prototype.resolveAll.call(this);
    }));
  var p = /^[A-Z]/;
  function f(_, x) {
    var b = x.parent.lookup(x.extend);
    if (b) {
      var T = new e(x.fullName, x.id, x.type, x.rule, void 0, x.options);
      return (
        b.get(T.name) ||
          ((T.declaringField = x), (x.extensionField = T), b.add(T)),
        !0
      );
    }
    return !1;
  }
  return (
    (h.prototype._handleAdd = function (x) {
      if (x instanceof e)
        x.extend !== void 0 &&
          !x.extensionField &&
          (f(this, x) || this.deferred.push(x));
      else if (x instanceof i) p.test(x.name) && (x.parent[x.name] = x.values);
      else if (!(x instanceof s)) {
        if (x instanceof o)
          for (var b = 0; b < this.deferred.length;)
            f(this, this.deferred[b]) ? this.deferred.splice(b, 1) : ++b;
        for (var T = 0; T < x.nestedArray.length; ++T)
          this._handleAdd(x._nestedArray[T]);
        p.test(x.name) && (x.parent[x.name] = x);
      }
      (x instanceof o || x instanceof i || x instanceof e) &&
        (this._fullyQualifiedObjects[x.fullName] = x);
    }),
    (h.prototype._handleRemove = function (x) {
      if (x instanceof e) {
        if (x.extend !== void 0)
          if (x.extensionField)
            (x.extensionField.parent.remove(x.extensionField),
              (x.extensionField = null));
          else {
            var b = this.deferred.indexOf(x);
            b > -1 && this.deferred.splice(b, 1);
          }
      } else if (x instanceof i) p.test(x.name) && delete x.parent[x.name];
      else if (x instanceof r) {
        for (var T = 0; T < x.nestedArray.length; ++T)
          this._handleRemove(x._nestedArray[T]);
        p.test(x.name) && delete x.parent[x.name];
      }
      delete this._fullyQualifiedObjects[x.fullName];
    }),
    (h._configure = function (_, x, b) {
      ((o = _), (l = x), (c = b));
    }),
    root$2
  );
}
var hasRequiredUtil;
function requireUtil() {
  if (hasRequiredUtil) return util.exports;
  hasRequiredUtil = 1;
  var r = (util.exports = requireMinimal()),
    e = requireRoots(),
    i,
    s;
  ((r.codegen = requireCodegen()),
    (r.fetch = requireFetch()),
    (r.path = requirePath()),
    (r.fs = r.inquire("fs")),
    (r.toArray = function (d) {
      if (d) {
        for (
          var p = Object.keys(d), f = new Array(p.length), _ = 0;
          _ < p.length;
        )
          f[_] = d[p[_++]];
        return f;
      }
      return [];
    }),
    (r.toObject = function (d) {
      for (var p = {}, f = 0; f < d.length;) {
        var _ = d[f++],
          x = d[f++];
        x !== void 0 && (p[_] = x);
      }
      return p;
    }));
  var a = /\\/g,
    o = /"/g;
  ((r.isReserved = function (d) {
    return /^(?:do|if|in|for|let|new|try|var|case|else|enum|eval|false|null|this|true|void|with|break|catch|class|const|super|throw|while|yield|delete|export|import|public|return|static|switch|typeof|default|extends|finally|package|private|continue|debugger|function|arguments|interface|protected|implements|instanceof)$/.test(
      d,
    );
  }),
    (r.safeProp = function (d) {
      return !/^[$\w_]+$/.test(d) || r.isReserved(d)
        ? '["' + d.replace(a, "\\\\").replace(o, '\\"') + '"]'
        : "." + d;
    }),
    (r.ucFirst = function (d) {
      return d.charAt(0).toUpperCase() + d.substring(1);
    }));
  var l = /_([a-z])/g;
  ((r.camelCase = function (d) {
    return (
      d.substring(0, 1) +
      d.substring(1).replace(l, function (p, f) {
        return f.toUpperCase();
      })
    );
  }),
    (r.compareFieldsById = function (d, p) {
      return d.id - p.id;
    }),
    (r.decorateType = function (d, p) {
      if (d.$type)
        return (
          p &&
            d.$type.name !== p &&
            (r.decorateRoot.remove(d.$type),
            (d.$type.name = p),
            r.decorateRoot.add(d.$type)),
          d.$type
        );
      i || (i = requireType());
      var f = new i(p || d.name);
      return (
        r.decorateRoot.add(f),
        (f.ctor = d),
        Object.defineProperty(d, "$type", { value: f, enumerable: !1 }),
        Object.defineProperty(d.prototype, "$type", {
          value: f,
          enumerable: !1,
        }),
        f
      );
    }));
  var c = 0;
  return (
    (r.decorateEnum = function (d) {
      if (d.$type) return d.$type;
      s || (s = require_enum());
      var p = new s("Enum" + c++, d);
      return (
        r.decorateRoot.add(p),
        Object.defineProperty(d, "$type", { value: p, enumerable: !1 }),
        p
      );
    }),
    (r.setProperty = function (d, p, f, _) {
      function x(b, T, M) {
        var w = T.shift();
        if (w === "__proto__" || w === "prototype") return b;
        if (T.length > 0) b[w] = x(b[w] || {}, T, M);
        else {
          var D = b[w];
          if (D && _) return b;
          (D && (M = [].concat(D).concat(M)), (b[w] = M));
        }
        return b;
      }
      if (typeof d != "object") throw TypeError("dst must be an object");
      if (!p) throw TypeError("path must be specified");
      return ((p = p.split(".")), x(d, p, f));
    }),
    Object.defineProperty(r, "decorateRoot", {
      get: function () {
        return e.decorated || (e.decorated = new (requireRoot())());
      },
    }),
    util.exports
  );
}
var hasRequiredTypes;
function requireTypes() {
  return (
    hasRequiredTypes ||
      ((hasRequiredTypes = 1),
      (function (r) {
        var e = r,
          i = requireUtil(),
          s = [
            "double",
            "float",
            "int32",
            "uint32",
            "sint32",
            "fixed32",
            "sfixed32",
            "int64",
            "uint64",
            "sint64",
            "fixed64",
            "sfixed64",
            "bool",
            "string",
            "bytes",
          ];
        function a(o, l) {
          var c = 0,
            h = {};
          for (l |= 0; c < o.length;) h[s[c + l]] = o[c++];
          return h;
        }
        ((e.basic = a([1, 5, 0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0, 2, 2])),
          (e.defaults = a([
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            !1,
            "",
            i.emptyArray,
            null,
          ])),
          (e.long = a([0, 0, 0, 1, 1], 7)),
          (e.mapKey = a([0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0, 2], 2)),
          (e.packed = a([1, 5, 0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0])));
      })(types)),
    types
  );
}
var field, hasRequiredField;
function requireField() {
  if (hasRequiredField) return field;
  ((hasRequiredField = 1), (field = l));
  var r = requireObject();
  ((l.prototype = Object.create(r.prototype)).constructor = l).className =
    "Field";
  var e = require_enum(),
    i = requireTypes(),
    s = requireUtil(),
    a,
    o = /^required|optional|repeated$/;
  l.fromJSON = function (h, d) {
    var p = new l(h, d.id, d.type, d.rule, d.extend, d.options, d.comment);
    return (
      d.edition && (p._edition = d.edition),
      (p._defaultEdition = "proto3"),
      p
    );
  };
  function l(c, h, d, p, f, _, x) {
    if (
      (s.isObject(p)
        ? ((x = f), (_ = p), (p = f = void 0))
        : s.isObject(f) && ((x = _), (_ = f), (f = void 0)),
      r.call(this, c, _),
      !s.isInteger(h) || h < 0)
    )
      throw TypeError("id must be a non-negative integer");
    if (!s.isString(d)) throw TypeError("type must be a string");
    if (p !== void 0 && !o.test((p = p.toString().toLowerCase())))
      throw TypeError("rule must be a string rule");
    if (f !== void 0 && !s.isString(f))
      throw TypeError("extend must be a string");
    (p === "proto3_optional" && (p = "optional"),
      (this.rule = p && p !== "optional" ? p : void 0),
      (this.type = d),
      (this.id = h),
      (this.extend = f || void 0),
      (this.repeated = p === "repeated"),
      (this.map = !1),
      (this.message = null),
      (this.partOf = null),
      (this.typeDefault = null),
      (this.defaultValue = null),
      (this.long = s.Long ? i.long[d] !== void 0 : !1),
      (this.bytes = d === "bytes"),
      (this.resolvedType = null),
      (this.extensionField = null),
      (this.declaringField = null),
      (this.comment = x));
  }
  return (
    Object.defineProperty(l.prototype, "required", {
      get: function () {
        return this._features.field_presence === "LEGACY_REQUIRED";
      },
    }),
    Object.defineProperty(l.prototype, "optional", {
      get: function () {
        return !this.required;
      },
    }),
    Object.defineProperty(l.prototype, "delimited", {
      get: function () {
        return (
          this.resolvedType instanceof a &&
          this._features.message_encoding === "DELIMITED"
        );
      },
    }),
    Object.defineProperty(l.prototype, "packed", {
      get: function () {
        return this._features.repeated_field_encoding === "PACKED";
      },
    }),
    Object.defineProperty(l.prototype, "hasPresence", {
      get: function () {
        return this.repeated || this.map
          ? !1
          : this.partOf ||
              this.declaringField ||
              this.extensionField ||
              this._features.field_presence !== "IMPLICIT";
      },
    }),
    (l.prototype.setOption = function (h, d, p) {
      return r.prototype.setOption.call(this, h, d, p);
    }),
    (l.prototype.toJSON = function (h) {
      var d = h ? !!h.keepComments : !1;
      return s.toObject([
        "edition",
        this._editionToJSON(),
        "rule",
        (this.rule !== "optional" && this.rule) || void 0,
        "type",
        this.type,
        "id",
        this.id,
        "extend",
        this.extend,
        "options",
        this.options,
        "comment",
        d ? this.comment : void 0,
      ]);
    }),
    (l.prototype.resolve = function () {
      if (this.resolved) return this;
      if (
        ((this.typeDefault = i.defaults[this.type]) === void 0
          ? ((this.resolvedType = (
              this.declaringField ? this.declaringField.parent : this.parent
            ).lookupTypeOrEnum(this.type)),
            this.resolvedType instanceof a
              ? (this.typeDefault = null)
              : (this.typeDefault =
                  this.resolvedType.values[
                    Object.keys(this.resolvedType.values)[0]
                  ]))
          : this.options &&
            this.options.proto3_optional &&
            (this.typeDefault = null),
        this.options &&
          this.options.default != null &&
          ((this.typeDefault = this.options.default),
          this.resolvedType instanceof e &&
            typeof this.typeDefault == "string" &&
            (this.typeDefault = this.resolvedType.values[this.typeDefault])),
        this.options &&
          (this.options.packed !== void 0 &&
            this.resolvedType &&
            !(this.resolvedType instanceof e) &&
            delete this.options.packed,
          Object.keys(this.options).length || (this.options = void 0)),
        this.long)
      )
        ((this.typeDefault = s.Long.fromNumber(
          this.typeDefault,
          this.type.charAt(0) === "u",
        )),
          Object.freeze && Object.freeze(this.typeDefault));
      else if (this.bytes && typeof this.typeDefault == "string") {
        var h;
        (s.base64.test(this.typeDefault)
          ? s.base64.decode(
              this.typeDefault,
              (h = s.newBuffer(s.base64.length(this.typeDefault))),
              0,
            )
          : s.utf8.write(
              this.typeDefault,
              (h = s.newBuffer(s.utf8.length(this.typeDefault))),
              0,
            ),
          (this.typeDefault = h));
      }
      return (
        this.map
          ? (this.defaultValue = s.emptyObject)
          : this.repeated
            ? (this.defaultValue = s.emptyArray)
            : (this.defaultValue = this.typeDefault),
        this.parent instanceof a &&
          (this.parent.ctor.prototype[this.name] = this.defaultValue),
        r.prototype.resolve.call(this)
      );
    }),
    (l.prototype._inferLegacyProtoFeatures = function (h) {
      if (h !== "proto2" && h !== "proto3") return {};
      var d = {};
      if (
        (this.rule === "required" && (d.field_presence = "LEGACY_REQUIRED"),
        this.parent && i.defaults[this.type] === void 0)
      ) {
        var p = this.parent.get(this.type.split(".").pop());
        p && p instanceof a && p.group && (d.message_encoding = "DELIMITED");
      }
      return (
        this.getOption("packed") === !0
          ? (d.repeated_field_encoding = "PACKED")
          : this.getOption("packed") === !1 &&
            (d.repeated_field_encoding = "EXPANDED"),
        d
      );
    }),
    (l.prototype._resolveFeatures = function (h) {
      return r.prototype._resolveFeatures.call(this, this._edition || h);
    }),
    (l.d = function (h, d, p, f) {
      return (
        typeof d == "function"
          ? (d = s.decorateType(d).name)
          : d && typeof d == "object" && (d = s.decorateEnum(d).name),
        function (x, b) {
          s.decorateType(x.constructor).add(new l(b, h, d, p, { default: f }));
        }
      );
    }),
    (l._configure = function (h) {
      a = h;
    }),
    field
  );
}
var oneof, hasRequiredOneof;
function requireOneof() {
  if (hasRequiredOneof) return oneof;
  ((hasRequiredOneof = 1), (oneof = s));
  var r = requireObject();
  ((s.prototype = Object.create(r.prototype)).constructor = s).className =
    "OneOf";
  var e = requireField(),
    i = requireUtil();
  function s(o, l, c, h) {
    if (
      (Array.isArray(l) || ((c = l), (l = void 0)),
      r.call(this, o, c),
      !(l === void 0 || Array.isArray(l)))
    )
      throw TypeError("fieldNames must be an Array");
    ((this.oneof = l || []), (this.fieldsArray = []), (this.comment = h));
  }
  ((s.fromJSON = function (l, c) {
    return new s(l, c.oneof, c.options, c.comment);
  }),
    (s.prototype.toJSON = function (l) {
      var c = l ? !!l.keepComments : !1;
      return i.toObject([
        "options",
        this.options,
        "oneof",
        this.oneof,
        "comment",
        c ? this.comment : void 0,
      ]);
    }));
  function a(o) {
    if (o.parent)
      for (var l = 0; l < o.fieldsArray.length; ++l)
        o.fieldsArray[l].parent || o.parent.add(o.fieldsArray[l]);
  }
  return (
    (s.prototype.add = function (l) {
      if (!(l instanceof e)) throw TypeError("field must be a Field");
      return (
        l.parent && l.parent !== this.parent && l.parent.remove(l),
        this.oneof.push(l.name),
        this.fieldsArray.push(l),
        (l.partOf = this),
        a(this),
        this
      );
    }),
    (s.prototype.remove = function (l) {
      if (!(l instanceof e)) throw TypeError("field must be a Field");
      var c = this.fieldsArray.indexOf(l);
      if (c < 0) throw Error(l + " is not a member of " + this);
      return (
        this.fieldsArray.splice(c, 1),
        (c = this.oneof.indexOf(l.name)),
        c > -1 && this.oneof.splice(c, 1),
        (l.partOf = null),
        this
      );
    }),
    (s.prototype.onAdd = function (l) {
      r.prototype.onAdd.call(this, l);
      for (var c = this, h = 0; h < this.oneof.length; ++h) {
        var d = l.get(this.oneof[h]);
        d && !d.partOf && ((d.partOf = c), c.fieldsArray.push(d));
      }
      a(this);
    }),
    (s.prototype.onRemove = function (l) {
      for (var c = 0, h; c < this.fieldsArray.length; ++c)
        (h = this.fieldsArray[c]).parent && h.parent.remove(h);
      r.prototype.onRemove.call(this, l);
    }),
    Object.defineProperty(s.prototype, "isProto3Optional", {
      get: function () {
        if (this.fieldsArray == null || this.fieldsArray.length !== 1)
          return !1;
        var o = this.fieldsArray[0];
        return o.options != null && o.options.proto3_optional === !0;
      },
    }),
    (s.d = function () {
      for (var l = new Array(arguments.length), c = 0; c < arguments.length;)
        l[c] = arguments[c++];
      return function (d, p) {
        (i.decorateType(d.constructor).add(new s(p, l)),
          Object.defineProperty(d, p, {
            get: i.oneOfGetter(l),
            set: i.oneOfSetter(l),
          }));
      };
    }),
    oneof
  );
}
var object, hasRequiredObject;
function requireObject() {
  if (hasRequiredObject) return object;
  ((hasRequiredObject = 1), (object = l), (l.className = "ReflectionObject"));
  const r = requireOneof();
  var e = requireUtil(),
    i,
    s = {
      enum_type: "OPEN",
      field_presence: "EXPLICIT",
      json_format: "ALLOW",
      message_encoding: "LENGTH_PREFIXED",
      repeated_field_encoding: "PACKED",
      utf8_validation: "VERIFY",
    },
    a = {
      enum_type: "CLOSED",
      field_presence: "EXPLICIT",
      json_format: "LEGACY_BEST_EFFORT",
      message_encoding: "LENGTH_PREFIXED",
      repeated_field_encoding: "EXPANDED",
      utf8_validation: "NONE",
    },
    o = {
      enum_type: "OPEN",
      field_presence: "IMPLICIT",
      json_format: "ALLOW",
      message_encoding: "LENGTH_PREFIXED",
      repeated_field_encoding: "PACKED",
      utf8_validation: "VERIFY",
    };
  function l(c, h) {
    if (!e.isString(c)) throw TypeError("name must be a string");
    if (h && !e.isObject(h)) throw TypeError("options must be an object");
    ((this.options = h),
      (this.parsedOptions = null),
      (this.name = c),
      (this._edition = null),
      (this._defaultEdition = "proto2"),
      (this._features = {}),
      (this._featuresResolved = !1),
      (this.parent = null),
      (this.resolved = !1),
      (this.comment = null),
      (this.filename = null));
  }
  return (
    Object.defineProperties(l.prototype, {
      root: {
        get: function () {
          for (var c = this; c.parent !== null;) c = c.parent;
          return c;
        },
      },
      fullName: {
        get: function () {
          for (var c = [this.name], h = this.parent; h;)
            (c.unshift(h.name), (h = h.parent));
          return c.join(".");
        },
      },
    }),
    (l.prototype.toJSON = function () {
      throw Error();
    }),
    (l.prototype.onAdd = function (h) {
      (this.parent && this.parent !== h && this.parent.remove(this),
        (this.parent = h),
        (this.resolved = !1));
      var d = h.root;
      d instanceof i && d._handleAdd(this);
    }),
    (l.prototype.onRemove = function (h) {
      var d = h.root;
      (d instanceof i && d._handleRemove(this),
        (this.parent = null),
        (this.resolved = !1));
    }),
    (l.prototype.resolve = function () {
      return this.resolved
        ? this
        : (this.root instanceof i && (this.resolved = !0), this);
    }),
    (l.prototype._resolveFeaturesRecursive = function (h) {
      return this._resolveFeatures(this._edition || h);
    }),
    (l.prototype._resolveFeatures = function (h) {
      if (!this._featuresResolved) {
        var d = {};
        if (!h) throw new Error("Unknown edition for " + this.fullName);
        var p = Object.assign(
          this.options ? Object.assign({}, this.options.features) : {},
          this._inferLegacyProtoFeatures(h),
        );
        if (this._edition) {
          if (h === "proto2") d = Object.assign({}, a);
          else if (h === "proto3") d = Object.assign({}, o);
          else if (h === "2023") d = Object.assign({}, s);
          else throw new Error("Unknown edition: " + h);
          ((this._features = Object.assign(d, p || {})),
            (this._featuresResolved = !0));
          return;
        }
        if (this.partOf instanceof r) {
          var f = Object.assign({}, this.partOf._features);
          this._features = Object.assign(f, p || {});
        } else if (!this.declaringField)
          if (this.parent) {
            var _ = Object.assign({}, this.parent._features);
            this._features = Object.assign(_, p || {});
          } else
            throw new Error("Unable to find a parent for " + this.fullName);
        (this.extensionField &&
          (this.extensionField._features = this._features),
          (this._featuresResolved = !0));
      }
    }),
    (l.prototype._inferLegacyProtoFeatures = function () {
      return {};
    }),
    (l.prototype.getOption = function (h) {
      if (this.options) return this.options[h];
    }),
    (l.prototype.setOption = function (h, d, p) {
      return (
        this.options || (this.options = {}),
        /^features\./.test(h)
          ? e.setProperty(this.options, h, d, p)
          : (!p || this.options[h] === void 0) &&
            (this.getOption(h) !== d && (this.resolved = !1),
            (this.options[h] = d)),
        this
      );
    }),
    (l.prototype.setParsedOption = function (h, d, p) {
      this.parsedOptions || (this.parsedOptions = []);
      var f = this.parsedOptions;
      if (p) {
        var _ = f.find(function (T) {
          return Object.prototype.hasOwnProperty.call(T, h);
        });
        if (_) {
          var x = _[h];
          e.setProperty(x, p, d);
        } else ((_ = {}), (_[h] = e.setProperty({}, p, d)), f.push(_));
      } else {
        var b = {};
        ((b[h] = d), f.push(b));
      }
      return this;
    }),
    (l.prototype.setOptions = function (h, d) {
      if (h)
        for (var p = Object.keys(h), f = 0; f < p.length; ++f)
          this.setOption(p[f], h[p[f]], d);
      return this;
    }),
    (l.prototype.toString = function () {
      var h = this.constructor.className,
        d = this.fullName;
      return d.length ? h + " " + d : h;
    }),
    (l.prototype._editionToJSON = function () {
      if (!(!this._edition || this._edition === "proto3")) return this._edition;
    }),
    (l._configure = function (c) {
      i = c;
    }),
    object
  );
}
var _enum, hasRequired_enum;
function require_enum() {
  if (hasRequired_enum) return _enum;
  ((hasRequired_enum = 1), (_enum = s));
  var r = requireObject();
  ((s.prototype = Object.create(r.prototype)).constructor = s).className =
    "Enum";
  var e = requireNamespace(),
    i = requireUtil();
  function s(a, o, l, c, h, d) {
    if ((r.call(this, a, l), o && typeof o != "object"))
      throw TypeError("values must be an object");
    if (
      ((this.valuesById = {}),
      (this.values = Object.create(this.valuesById)),
      (this.comment = c),
      (this.comments = h || {}),
      (this.valuesOptions = d),
      (this._valuesFeatures = {}),
      (this.reserved = void 0),
      o)
    )
      for (var p = Object.keys(o), f = 0; f < p.length; ++f)
        typeof o[p[f]] == "number" &&
          (this.valuesById[(this.values[p[f]] = o[p[f]])] = p[f]);
  }
  return (
    (s.prototype._resolveFeatures = function (o) {
      return (
        (o = this._edition || o),
        r.prototype._resolveFeatures.call(this, o),
        Object.keys(this.values).forEach((l) => {
          var c = Object.assign({}, this._features);
          this._valuesFeatures[l] = Object.assign(
            c,
            this.valuesOptions &&
              this.valuesOptions[l] &&
              this.valuesOptions[l].features,
          );
        }),
        this
      );
    }),
    (s.fromJSON = function (o, l) {
      var c = new s(o, l.values, l.options, l.comment, l.comments);
      return (
        (c.reserved = l.reserved),
        l.edition && (c._edition = l.edition),
        (c._defaultEdition = "proto3"),
        c
      );
    }),
    (s.prototype.toJSON = function (o) {
      var l = o ? !!o.keepComments : !1;
      return i.toObject([
        "edition",
        this._editionToJSON(),
        "options",
        this.options,
        "valuesOptions",
        this.valuesOptions,
        "values",
        this.values,
        "reserved",
        this.reserved && this.reserved.length ? this.reserved : void 0,
        "comment",
        l ? this.comment : void 0,
        "comments",
        l ? this.comments : void 0,
      ]);
    }),
    (s.prototype.add = function (o, l, c, h) {
      if (!i.isString(o)) throw TypeError("name must be a string");
      if (!i.isInteger(l)) throw TypeError("id must be an integer");
      if (this.values[o] !== void 0)
        throw Error("duplicate name '" + o + "' in " + this);
      if (this.isReservedId(l))
        throw Error("id " + l + " is reserved in " + this);
      if (this.isReservedName(o))
        throw Error("name '" + o + "' is reserved in " + this);
      if (this.valuesById[l] !== void 0) {
        if (!(this.options && this.options.allow_alias))
          throw Error("duplicate id " + l + " in " + this);
        this.values[o] = l;
      } else this.valuesById[(this.values[o] = l)] = o;
      return (
        h &&
          (this.valuesOptions === void 0 && (this.valuesOptions = {}),
          (this.valuesOptions[o] = h || null)),
        (this.comments[o] = c || null),
        this
      );
    }),
    (s.prototype.remove = function (o) {
      if (!i.isString(o)) throw TypeError("name must be a string");
      var l = this.values[o];
      if (l == null) throw Error("name '" + o + "' does not exist in " + this);
      return (
        delete this.valuesById[l],
        delete this.values[o],
        delete this.comments[o],
        this.valuesOptions && delete this.valuesOptions[o],
        this
      );
    }),
    (s.prototype.isReservedId = function (o) {
      return e.isReservedId(this.reserved, o);
    }),
    (s.prototype.isReservedName = function (o) {
      return e.isReservedName(this.reserved, o);
    }),
    _enum
  );
}
var encoder_1, hasRequiredEncoder;
function requireEncoder() {
  if (hasRequiredEncoder) return encoder_1;
  ((hasRequiredEncoder = 1), (encoder_1 = a));
  var r = require_enum(),
    e = requireTypes(),
    i = requireUtil();
  function s(o, l, c, h) {
    return l.delimited
      ? o(
          "types[%i].encode(%s,w.uint32(%i)).uint32(%i)",
          c,
          h,
          ((l.id << 3) | 3) >>> 0,
          ((l.id << 3) | 4) >>> 0,
        )
      : o(
          "types[%i].encode(%s,w.uint32(%i).fork()).ldelim()",
          c,
          h,
          ((l.id << 3) | 2) >>> 0,
        );
  }
  function a(o) {
    for (
      var l = i.codegen(["m", "w"], o.name + "$encode")("if(!w)")(
          "w=Writer.create()",
        ),
        c,
        h,
        d = o.fieldsArray.slice().sort(i.compareFieldsById),
        c = 0;
      c < d.length;
      ++c
    ) {
      var p = d[c].resolve(),
        f = o._fieldsArray.indexOf(p),
        _ = p.resolvedType instanceof r ? "int32" : p.type,
        x = e.basic[_];
      ((h = "m" + i.safeProp(p.name)),
        p.map
          ? (l(
              "if(%s!=null&&Object.hasOwnProperty.call(m,%j)){",
              h,
              p.name,
            )("for(var ks=Object.keys(%s),i=0;i<ks.length;++i){", h)(
              "w.uint32(%i).fork().uint32(%i).%s(ks[i])",
              ((p.id << 3) | 2) >>> 0,
              8 | e.mapKey[p.keyType],
              p.keyType,
            ),
            x === void 0
              ? l(
                  "types[%i].encode(%s[ks[i]],w.uint32(18).fork()).ldelim().ldelim()",
                  f,
                  h,
                )
              : l(".uint32(%i).%s(%s[ks[i]]).ldelim()", 16 | x, _, h),
            l("}")("}"))
          : p.repeated
            ? (l("if(%s!=null&&%s.length){", h, h),
              p.packed && e.packed[_] !== void 0
                ? l("w.uint32(%i).fork()", ((p.id << 3) | 2) >>> 0)(
                    "for(var i=0;i<%s.length;++i)",
                    h,
                  )(
                    "w.%s(%s[i])",
                    _,
                    h,
                  )("w.ldelim()")
                : (l("for(var i=0;i<%s.length;++i)", h),
                  x === void 0
                    ? s(l, p, f, h + "[i]")
                    : l(
                        "w.uint32(%i).%s(%s[i])",
                        ((p.id << 3) | x) >>> 0,
                        _,
                        h,
                      )),
              l("}"))
            : (p.optional &&
                l("if(%s!=null&&Object.hasOwnProperty.call(m,%j))", h, p.name),
              x === void 0
                ? s(l, p, f, h)
                : l("w.uint32(%i).%s(%s)", ((p.id << 3) | x) >>> 0, _, h)));
    }
    return l("return w");
  }
  return encoder_1;
}
var hasRequiredIndexLight;
function requireIndexLight() {
  if (hasRequiredIndexLight) return indexLight.exports;
  hasRequiredIndexLight = 1;
  var r = (indexLight.exports = requireIndexMinimal());
  r.build = "light";
  function e(s, a, o) {
    return (
      typeof a == "function"
        ? ((o = a), (a = new r.Root()))
        : a || (a = new r.Root()),
      a.load(s, o)
    );
  }
  r.load = e;
  function i(s, a) {
    return (a || (a = new r.Root()), a.loadSync(s));
  }
  return (
    (r.loadSync = i),
    (r.encoder = requireEncoder()),
    (r.decoder = requireDecoder()),
    (r.verifier = requireVerifier()),
    (r.converter = requireConverter()),
    (r.ReflectionObject = requireObject()),
    (r.Namespace = requireNamespace()),
    (r.Root = requireRoot()),
    (r.Enum = require_enum()),
    (r.Type = requireType()),
    (r.Field = requireField()),
    (r.OneOf = requireOneof()),
    (r.MapField = requireMapfield()),
    (r.Service = requireService()),
    (r.Method = requireMethod()),
    (r.Message = requireMessage()),
    (r.wrappers = requireWrappers()),
    (r.types = requireTypes()),
    (r.util = requireUtil()),
    r.ReflectionObject._configure(r.Root),
    r.Namespace._configure(r.Type, r.Service, r.Enum),
    r.Root._configure(r.Type),
    r.Field._configure(r.Type),
    indexLight.exports
  );
}
var tokenize_1, hasRequiredTokenize;
function requireTokenize() {
  if (hasRequiredTokenize) return tokenize_1;
  ((hasRequiredTokenize = 1), (tokenize_1 = p));
  var r = /[\s{}=;:[\],'"()<>]/g,
    e = /(?:"([^"\\]*(?:\\.[^"\\]*)*)")/g,
    i = /(?:'([^'\\]*(?:\\.[^'\\]*)*)')/g,
    s = /^ *[*/]+ */,
    a = /^\s*\*?\/*/,
    o = /\n/g,
    l = /\s/,
    c = /\\(.?)/g,
    h = {
      0: "\0",
      r: "\r",
      n: `
`,
      t: "	",
    };
  function d(f) {
    return f.replace(c, function (_, x) {
      switch (x) {
        case "\\":
        case "":
          return x;
        default:
          return h[x] || "";
      }
    });
  }
  p.unescape = d;
  function p(f, _) {
    f = f.toString();
    var x = 0,
      b = f.length,
      T = 1,
      M = 0,
      w = {},
      D = [],
      R = null;
    function P(se) {
      return Error("illegal " + se + " (line " + T + ")");
    }
    function U() {
      var se = R === "'" ? i : e;
      se.lastIndex = x - 1;
      var re = se.exec(f);
      if (!re) throw P("string");
      return ((x = se.lastIndex), W(R), (R = null), d(re[1]));
    }
    function O(se) {
      return f.charAt(se);
    }
    function N(se, re, he) {
      var ee = { type: f.charAt(se++), lineEmpty: !1, leading: he },
        Ie;
      _ ? (Ie = 2) : (Ie = 3);
      var Te = se - Ie,
        Ue;
      do
        if (
          --Te < 0 ||
          (Ue = f.charAt(Te)) ===
            `
`
        ) {
          ee.lineEmpty = !0;
          break;
        }
      while (Ue === " " || Ue === "	");
      for (var nt = f.substring(se, re).split(o), mt = 0; mt < nt.length; ++mt)
        nt[mt] = nt[mt].replace(_ ? a : s, "").trim();
      ((ee.text = nt
        .join(
          `
`,
        )
        .trim()),
        (w[T] = ee),
        (M = T));
    }
    function H(se) {
      var re = F(se),
        he = f.substring(se, re),
        ee = /^\s*\/\//.test(he);
      return ee;
    }
    function F(se) {
      for (
        var re = se;
        re < b &&
        O(re) !==
          `
`;
      )
        re++;
      return re;
    }
    function k() {
      if (D.length > 0) return D.shift();
      if (R) return U();
      var se,
        re,
        he,
        ee,
        Ie,
        Te = x === 0;
      do {
        if (x === b) return null;
        for (se = !1; l.test((he = O(x)));)
          if (
            (he ===
              `
` && ((Te = !0), ++T),
            ++x === b)
          )
            return null;
        if (O(x) === "/") {
          if (++x === b) throw P("comment");
          if (O(x) === "/")
            if (_) {
              if (((ee = x), (Ie = !1), H(x - 1))) {
                Ie = !0;
                do if (((x = F(x)), x === b || (x++, !Te))) break;
                while (H(x));
              } else x = Math.min(b, F(x) + 1);
              (Ie && (N(ee, x, Te), (Te = !0)), T++, (se = !0));
            } else {
              for (
                Ie = O((ee = x + 1)) === "/";
                O(++x) !==
                `
`;
              )
                if (x === b) return null;
              (++x, Ie && (N(ee, x - 1, Te), (Te = !0)), ++T, (se = !0));
            }
          else if ((he = O(x)) === "*") {
            ((ee = x + 1), (Ie = _ || O(ee) === "*"));
            do {
              if (
                (he ===
                  `
` && ++T,
                ++x === b)
              )
                throw P("comment");
              ((re = he), (he = O(x)));
            } while (re !== "*" || he !== "/");
            (++x, Ie && (N(ee, x - 2, Te), (Te = !0)), (se = !0));
          } else return "/";
        }
      } while (se);
      var Ue = x;
      r.lastIndex = 0;
      var nt = r.test(O(Ue++));
      if (!nt) for (; Ue < b && !r.test(O(Ue));) ++Ue;
      var mt = f.substring(x, (x = Ue));
      return ((mt === '"' || mt === "'") && (R = mt), mt);
    }
    function W(se) {
      D.push(se);
    }
    function $() {
      if (!D.length) {
        var se = k();
        if (se === null) return null;
        W(se);
      }
      return D[0];
    }
    function Z(se, re) {
      var he = $(),
        ee = he === se;
      if (ee) return (k(), !0);
      if (!re) throw P("token '" + he + "', '" + se + "' expected");
      return !1;
    }
    function J(se) {
      var re = null,
        he;
      return (
        se === void 0
          ? ((he = w[T - 1]),
            delete w[T - 1],
            he &&
              (_ || he.type === "*" || he.lineEmpty) &&
              (re = he.leading ? he.text : null))
          : (M < se && $(),
            (he = w[se]),
            delete w[se],
            he &&
              !he.lineEmpty &&
              (_ || he.type === "/") &&
              (re = he.leading ? null : he.text)),
        re
      );
    }
    return Object.defineProperty(
      { next: k, peek: $, push: W, skip: Z, cmnt: J },
      "line",
      {
        get: function () {
          return T;
        },
      },
    );
  }
  return tokenize_1;
}
var parse_1, hasRequiredParse;
function requireParse() {
  if (hasRequiredParse) return parse_1;
  ((hasRequiredParse = 1),
    (parse_1 = U),
    (U.filename = null),
    (U.defaults = { keepCase: !1 }));
  var r = requireTokenize(),
    e = requireRoot(),
    i = requireType(),
    s = requireField(),
    a = requireMapfield(),
    o = requireOneof(),
    l = require_enum(),
    c = requireService(),
    h = requireMethod(),
    d = requireObject(),
    p = requireTypes(),
    f = requireUtil(),
    _ = /^[1-9][0-9]*$/,
    x = /^-?[1-9][0-9]*$/,
    b = /^0[x][0-9a-fA-F]+$/,
    T = /^-?0[x][0-9a-fA-F]+$/,
    M = /^0[0-7]+$/,
    w = /^-?0[0-7]+$/,
    D = /^(?![eE])[0-9]*(?:\.[0-9]*)?(?:[eE][+-]?[0-9]+)?$/,
    R = /^[a-zA-Z_][a-zA-Z_0-9]*$/,
    P = /^(?:\.?[a-zA-Z_][a-zA-Z_0-9]*)(?:\.[a-zA-Z_][a-zA-Z_0-9]*)*$/;
  function U(O, N, H) {
    (N instanceof e || ((H = N), (N = new e())), H || (H = U.defaults));
    var F = H.preferTrailingComment || !1,
      k = r(O, H.alternateCommentMode || !1),
      W = k.next,
      $ = k.push,
      Z = k.peek,
      J = k.skip,
      se = k.cmnt,
      re = !0,
      he,
      ee,
      Ie,
      Te = "proto2",
      Ue = N,
      nt = [],
      mt = {},
      ve = H.keepCase
        ? function (ce) {
            return ce;
          }
        : f.camelCase;
    function ne() {
      nt.forEach((ce) => {
        ((ce._edition = Te),
          Object.keys(mt).forEach((xe) => {
            ce.getOption(xe) === void 0 && ce.setOption(xe, mt[xe], !0);
          }));
      });
    }
    function z(ce, xe, be) {
      var Ce = U.filename;
      return (
        be || (U.filename = null),
        Error(
          "illegal " +
            (xe || "token") +
            " '" +
            ce +
            "' (" +
            (Ce ? Ce + ", " : "") +
            "line " +
            k.line +
            ")",
        )
      );
    }
    function V() {
      var ce = [],
        xe;
      do {
        if ((xe = W()) !== '"' && xe !== "'") throw z(xe);
        (ce.push(W()), J(xe), (xe = Z()));
      } while (xe === '"' || xe === "'");
      return ce.join("");
    }
    function _e(ce) {
      var xe = W();
      switch (xe) {
        case "'":
        case '"':
          return ($(xe), V());
        case "true":
        case "TRUE":
          return !0;
        case "false":
        case "FALSE":
          return !1;
      }
      try {
        return pe(xe, !0);
      } catch {
        if (P.test(xe)) return xe;
        throw z(xe, "value");
      }
    }
    function Le(ce, xe) {
      var be, Ce;
      do
        if (xe && ((be = Z()) === '"' || be === "'")) {
          var $e = V();
          if ((ce.push($e), Te >= 2023)) throw z($e, "id");
        } else
          try {
            ce.push([(Ce = Fe(W())), J("to", !0) ? Fe(W()) : Ce]);
          } catch (Ne) {
            if (xe && P.test(be) && Te >= 2023) ce.push(be);
            else throw Ne;
          }
      while (J(",", !0));
      var ie = { options: void 0 };
      ((ie.setOption = function (Ne, je) {
        (this.options === void 0 && (this.options = {}),
          (this.options[Ne] = je));
      }),
        Be(
          ie,
          function (je) {
            if (je === "option") (fe(ie, je), J(";"));
            else throw z(je);
          },
          function () {
            ot(ie);
          },
        ));
    }
    function pe(ce, xe) {
      var be = 1;
      switch (
        (ce.charAt(0) === "-" && ((be = -1), (ce = ce.substring(1))), ce)
      ) {
        case "inf":
        case "INF":
        case "Inf":
          return be * (1 / 0);
        case "nan":
        case "NAN":
        case "Nan":
        case "NaN":
          return NaN;
        case "0":
          return 0;
      }
      if (_.test(ce)) return be * parseInt(ce, 10);
      if (b.test(ce)) return be * parseInt(ce, 16);
      if (M.test(ce)) return be * parseInt(ce, 8);
      if (D.test(ce)) return be * parseFloat(ce);
      throw z(ce, "number", xe);
    }
    function Fe(ce, xe) {
      switch (ce) {
        case "max":
        case "MAX":
        case "Max":
          return 536870911;
        case "0":
          return 0;
      }
      if (!xe && ce.charAt(0) === "-") throw z(ce, "id");
      if (x.test(ce)) return parseInt(ce, 10);
      if (T.test(ce)) return parseInt(ce, 16);
      if (w.test(ce)) return parseInt(ce, 8);
      throw z(ce, "id");
    }
    function st() {
      if (he !== void 0) throw z("package");
      if (((he = W()), !P.test(he))) throw z(he, "name");
      ((Ue = Ue.define(he)), J(";"));
    }
    function j() {
      var ce = Z(),
        xe;
      switch (ce) {
        case "weak":
          ((xe = Ie || (Ie = [])), W());
          break;
        case "public":
          W();
        default:
          xe = ee || (ee = []);
          break;
      }
      ((ce = V()), J(";"), xe.push(ce));
    }
    function De() {
      if ((J("="), (Te = V()), Te < 2023)) throw z(Te, "syntax");
      J(";");
    }
    function Pe() {
      if ((J("="), (Te = V()), !["2023"].includes(Te))) throw z(Te, "edition");
      J(";");
    }
    function Oe(ce, xe) {
      switch (xe) {
        case "option":
          return (fe(ce, xe), J(";"), !0);
        case "message":
          return (le(ce, xe), !0);
        case "enum":
          return (K(ce, xe), !0);
        case "service":
          return (tt(ce, xe), !0);
        case "extend":
          return (ft(ce, xe), !0);
      }
      return !1;
    }
    function Be(ce, xe, be) {
      var Ce = k.line;
      if (
        (ce &&
          (typeof ce.comment != "string" && (ce.comment = se()),
          (ce.filename = U.filename)),
        J("{", !0))
      ) {
        for (var $e; ($e = W()) !== "}";) xe($e);
        J(";", !0);
      } else
        (be && be(),
          J(";"),
          ce &&
            (typeof ce.comment != "string" || F) &&
            (ce.comment = se(Ce) || ce.comment));
    }
    function le(ce, xe) {
      if (!R.test((xe = W()))) throw z(xe, "type name");
      var be = new i(xe);
      (Be(be, function ($e) {
        if (!Oe(be, $e))
          switch ($e) {
            case "map":
              vt(be);
              break;
            case "required":
              if (Te !== "proto2") throw z($e);
            case "repeated":
              Y(be, $e);
              break;
            case "optional":
              if (Te === "proto3") Y(be, "proto3_optional");
              else {
                if (Te !== "proto2") throw z($e);
                Y(be, "optional");
              }
              break;
            case "oneof":
              St(be, $e);
              break;
            case "extensions":
              Le(be.extensions || (be.extensions = []));
              break;
            case "reserved":
              Le(be.reserved || (be.reserved = []), !0);
              break;
            default:
              if (Te === "proto2" || !P.test($e)) throw z($e);
              ($($e), Y(be, "optional"));
              break;
          }
      }),
        ce.add(be),
        ce === Ue && nt.push(be));
    }
    function Y(ce, xe, be) {
      var Ce = W();
      if (Ce === "group") {
        Xe(ce, xe);
        return;
      }
      for (; Ce.endsWith(".") || Z().startsWith(".");) Ce += W();
      if (!P.test(Ce)) throw z(Ce, "type");
      var $e = W();
      if (!R.test($e)) throw z($e, "name");
      (($e = ve($e)), J("="));
      var ie = new s($e, Fe(W()), Ce, xe, be);
      if (
        (Be(
          ie,
          function (rt) {
            if (rt === "option") (fe(ie, rt), J(";"));
            else throw z(rt);
          },
          function () {
            ot(ie);
          },
        ),
        xe === "proto3_optional")
      ) {
        var Ne = new o("_" + $e);
        (ie.setOption("proto3_optional", !0), Ne.add(ie), ce.add(Ne));
      } else ce.add(ie);
      ce === Ue && nt.push(ie);
    }
    function Xe(ce, xe) {
      if (Te >= 2023) throw z("group");
      var be = W();
      if (!R.test(be)) throw z(be, "name");
      var Ce = f.lcFirst(be);
      (be === Ce && (be = f.ucFirst(be)), J("="));
      var $e = Fe(W()),
        ie = new i(be);
      ie.group = !0;
      var Ne = new s(Ce, $e, be, xe);
      ((Ne.filename = U.filename),
        Be(ie, function (rt) {
          switch (rt) {
            case "option":
              (fe(ie, rt), J(";"));
              break;
            case "required":
            case "repeated":
              Y(ie, rt);
              break;
            case "optional":
              Te === "proto3" ? Y(ie, "proto3_optional") : Y(ie, "optional");
              break;
            case "message":
              le(ie, rt);
              break;
            case "enum":
              K(ie, rt);
              break;
            case "reserved":
              Le(ie.reserved || (ie.reserved = []), !0);
              break;
            default:
              throw z(rt);
          }
        }),
        ce.add(ie).add(Ne));
    }
    function vt(ce) {
      J("<");
      var xe = W();
      if (p.mapKey[xe] === void 0) throw z(xe, "type");
      J(",");
      var be = W();
      if (!P.test(be)) throw z(be, "type");
      J(">");
      var Ce = W();
      if (!R.test(Ce)) throw z(Ce, "name");
      J("=");
      var $e = new a(ve(Ce), Fe(W()), xe, be);
      (Be(
        $e,
        function (Ne) {
          if (Ne === "option") (fe($e, Ne), J(";"));
          else throw z(Ne);
        },
        function () {
          ot($e);
        },
      ),
        ce.add($e));
    }
    function St(ce, xe) {
      if (!R.test((xe = W()))) throw z(xe, "name");
      var be = new o(ve(xe));
      (Be(be, function ($e) {
        $e === "option" ? (fe(be, $e), J(";")) : ($($e), Y(be, "optional"));
      }),
        ce.add(be));
    }
    function K(ce, xe) {
      if (!R.test((xe = W()))) throw z(xe, "name");
      var be = new l(xe);
      (Be(be, function ($e) {
        switch ($e) {
          case "option":
            (fe(be, $e), J(";"));
            break;
          case "reserved":
            (Le(be.reserved || (be.reserved = []), !0),
              be.reserved === void 0 && (be.reserved = []));
            break;
          default:
            G(be, $e);
        }
      }),
        ce.add(be),
        ce === Ue && nt.push(be));
    }
    function G(ce, xe) {
      if (!R.test(xe)) throw z(xe, "name");
      J("=");
      var be = Fe(W(), !0),
        Ce = { options: void 0 };
      ((Ce.getOption = function ($e) {
        return this.options[$e];
      }),
        (Ce.setOption = function ($e, ie) {
          d.prototype.setOption.call(Ce, $e, ie);
        }),
        (Ce.setParsedOption = function () {}),
        Be(
          Ce,
          function (ie) {
            if (ie === "option") (fe(Ce, ie), J(";"));
            else throw z(ie);
          },
          function () {
            ot(Ce);
          },
        ),
        ce.add(xe, be, Ce.comment, Ce.parsedOptions || Ce.options));
    }
    function fe(ce, xe) {
      var be,
        Ce,
        $e = !0;
      for (xe === "option" && (xe = W()); xe !== "=";) {
        if (xe === "(") {
          var ie = W();
          (J(")"), (xe = "(" + ie + ")"));
        }
        if ($e) {
          if ((($e = !1), xe.includes(".") && !xe.includes("("))) {
            var Ne = xe.split(".");
            ((be = Ne[0] + "."), (xe = Ne[1]));
            continue;
          }
          be = xe;
        } else Ce = Ce ? (Ce += xe) : xe;
        xe = W();
      }
      var je = Ce ? be.concat(Ce) : be,
        rt = Re(ce, je);
      ((Ce = Ce && Ce[0] === "." ? Ce.slice(1) : Ce),
        (be = be && be[be.length - 1] === "." ? be.slice(0, -1) : be),
        Me(ce, be, rt, Ce));
    }
    function Re(ce, xe) {
      if (J("{", !0)) {
        for (var be = {}; !J("}", !0);) {
          if (!R.test((Ge = W()))) throw z(Ge, "name");
          if (Ge === null) throw z(Ge, "end of input");
          var Ce,
            $e = Ge;
          if ((J(":", !0), Z() === "{")) Ce = Re(ce, xe + "." + Ge);
          else if (Z() === "[") {
            Ce = [];
            var ie;
            if (J("[", !0)) {
              do ((ie = _e()), Ce.push(ie));
              while (J(",", !0));
              (J("]"), typeof ie < "u" && Ve(ce, xe + "." + Ge, ie));
            }
          } else ((Ce = _e()), Ve(ce, xe + "." + Ge, Ce));
          var Ne = be[$e];
          (Ne && (Ce = [].concat(Ne).concat(Ce)),
            (be[$e] = Ce),
            J(",", !0),
            J(";", !0));
        }
        return be;
      }
      var je = _e();
      return (Ve(ce, xe, je), je);
    }
    function Ve(ce, xe, be) {
      if (Ue === ce && /^features\./.test(xe)) {
        mt[xe] = be;
        return;
      }
      ce.setOption && ce.setOption(xe, be);
    }
    function Me(ce, xe, be, Ce) {
      ce.setParsedOption && ce.setParsedOption(xe, be, Ce);
    }
    function ot(ce) {
      if (J("[", !0)) {
        do fe(ce, "option");
        while (J(",", !0));
        J("]");
      }
      return ce;
    }
    function tt(ce, xe) {
      if (!R.test((xe = W()))) throw z(xe, "service name");
      var be = new c(xe);
      (Be(be, function ($e) {
        if (!Oe(be, $e))
          if ($e === "rpc") ut(be, $e);
          else throw z($e);
      }),
        ce.add(be),
        ce === Ue && nt.push(be));
    }
    function ut(ce, xe) {
      var be = se(),
        Ce = xe;
      if (!R.test((xe = W()))) throw z(xe, "name");
      var $e = xe,
        ie,
        Ne,
        je,
        rt;
      if (
        (J("("),
        J("stream", !0) && (Ne = !0),
        !P.test((xe = W())) ||
          ((ie = xe),
          J(")"),
          J("returns"),
          J("("),
          J("stream", !0) && (rt = !0),
          !P.test((xe = W()))))
      )
        throw z(xe);
      ((je = xe), J(")"));
      var Ke = new h($e, Ce, ie, je, Ne, rt);
      ((Ke.comment = be),
        Be(Ke, function (ct) {
          if (ct === "option") (fe(Ke, ct), J(";"));
          else throw z(ct);
        }),
        ce.add(Ke));
    }
    function ft(ce, xe) {
      if (!P.test((xe = W()))) throw z(xe, "reference");
      var be = xe;
      Be(null, function ($e) {
        switch ($e) {
          case "required":
          case "repeated":
            Y(ce, $e, be);
            break;
          case "optional":
            Te === "proto3"
              ? Y(ce, "proto3_optional", be)
              : Y(ce, "optional", be);
            break;
          default:
            if (Te === "proto2" || !P.test($e)) throw z($e);
            ($($e), Y(ce, "optional", be));
            break;
        }
      });
    }
    for (var Ge; (Ge = W()) !== null;)
      switch (Ge) {
        case "package":
          if (!re) throw z(Ge);
          st();
          break;
        case "import":
          if (!re) throw z(Ge);
          j();
          break;
        case "syntax":
          if (!re) throw z(Ge);
          De();
          break;
        case "edition":
          if (!re) throw z(Ge);
          Pe();
          break;
        case "option":
          (fe(Ue, Ge), J(";", !0));
          break;
        default:
          if (Oe(Ue, Ge)) {
            re = !1;
            continue;
          }
          throw z(Ge);
      }
    return (
      ne(),
      (U.filename = null),
      { package: he, imports: ee, weakImports: Ie, root: N }
    );
  }
  return parse_1;
}
var common_1, hasRequiredCommon;
function requireCommon() {
  if (hasRequiredCommon) return common_1;
  ((hasRequiredCommon = 1), (common_1 = e));
  var r = /\/|\./;
  function e(s, a) {
    (r.test(s) ||
      ((s = "google/protobuf/" + s + ".proto"),
      (a = { nested: { google: { nested: { protobuf: { nested: a } } } } })),
      (e[s] = a));
  }
  e("any", {
    Any: {
      fields: {
        type_url: { type: "string", id: 1 },
        value: { type: "bytes", id: 2 },
      },
    },
  });
  var i;
  return (
    e("duration", {
      Duration: (i = {
        fields: {
          seconds: { type: "int64", id: 1 },
          nanos: { type: "int32", id: 2 },
        },
      }),
    }),
    e("timestamp", { Timestamp: i }),
    e("empty", { Empty: { fields: {} } }),
    e("struct", {
      Struct: {
        fields: { fields: { keyType: "string", type: "Value", id: 1 } },
      },
      Value: {
        oneofs: {
          kind: {
            oneof: [
              "nullValue",
              "numberValue",
              "stringValue",
              "boolValue",
              "structValue",
              "listValue",
            ],
          },
        },
        fields: {
          nullValue: { type: "NullValue", id: 1 },
          numberValue: { type: "double", id: 2 },
          stringValue: { type: "string", id: 3 },
          boolValue: { type: "bool", id: 4 },
          structValue: { type: "Struct", id: 5 },
          listValue: { type: "ListValue", id: 6 },
        },
      },
      NullValue: { values: { NULL_VALUE: 0 } },
      ListValue: {
        fields: { values: { rule: "repeated", type: "Value", id: 1 } },
      },
    }),
    e("wrappers", {
      DoubleValue: { fields: { value: { type: "double", id: 1 } } },
      FloatValue: { fields: { value: { type: "float", id: 1 } } },
      Int64Value: { fields: { value: { type: "int64", id: 1 } } },
      UInt64Value: { fields: { value: { type: "uint64", id: 1 } } },
      Int32Value: { fields: { value: { type: "int32", id: 1 } } },
      UInt32Value: { fields: { value: { type: "uint32", id: 1 } } },
      BoolValue: { fields: { value: { type: "bool", id: 1 } } },
      StringValue: { fields: { value: { type: "string", id: 1 } } },
      BytesValue: { fields: { value: { type: "bytes", id: 1 } } },
    }),
    e("field_mask", {
      FieldMask: {
        fields: { paths: { rule: "repeated", type: "string", id: 1 } },
      },
    }),
    (e.get = function (a) {
      return e[a] || null;
    }),
    common_1
  );
}
var hasRequiredSrc;
function requireSrc() {
  if (hasRequiredSrc) return src.exports;
  hasRequiredSrc = 1;
  var r = (src.exports = requireIndexLight());
  return (
    (r.build = "full"),
    (r.tokenize = requireTokenize()),
    (r.parse = requireParse()),
    (r.common = requireCommon()),
    r.Root._configure(r.Type, r.parse, r.common),
    src.exports
  );
}
var protobufjs, hasRequiredProtobufjs;
function requireProtobufjs() {
  return (
    hasRequiredProtobufjs ||
      ((hasRequiredProtobufjs = 1), (protobufjs = requireSrc())),
    protobufjs
  );
}
var protobufjsExports = requireProtobufjs();
const protobuf = getDefaultExportFromCjs(protobufjsExports),
  TYPEMAP = { number: "double", string: "string", boolean: "bool" };
function inferJSON(r = "JsonData", e = {}, i = {}) {
  const s = [];
  return (
    Object.keys(e).forEach((a, o) => {
      const l = e[a],
        c = typeof l,
        h = l instanceof Array && l.length > 0;
      let d = h ? TYPEMAP[typeof l[0]] : TYPEMAP[c];
      if (
        (a in i && (d = i[a]),
        c === "number" || c === "string" || c === "boolean")
      )
        return s.push(`    ${d} ${a} = ${o + 1};`);
      if (h) return s.push(`    repeated ${d} ${a} = ${o + 1};`);
    }),
    `syntax = "proto3";

message ${r} {
${s.join(`
`)}
}`
  );
}
function createMessage(r, e, i) {
  const s = inferJSON(r, e, i),
    a = new protobuf.Root();
  return (protobuf.parse(s, a), a.lookupType(r));
}
const decoder = new TextDecoder(),
  noop = () => {};
class MicroRealmConnection {
  constructor({
    servers: e = ["ws://localhost:3005"],
    roomPrefix: i = "default",
    roomRequested: s = "",
    data: a = {},
    dataTypes: o = {},
    updateRate: l = 35,
    pingRate: c = 20,
    clientsLimit: h = 1 / 0,
    autoConnect: d = !0,
    addClient: p = noop,
    removeClient: f = noop,
    removeAllClients: _ = noop,
    onRoomJoined: x = noop,
    onConnect: b = noop,
    onData: T = noop,
    onDisconnect: M = noop,
  } = {}) {
    ((this._socketCreated = !1),
      (this._servers = typeof e == "string" ? [e] : e),
      (this._serverFirstConnection = !0),
      (this._serverIndex = 0),
      (this._serverPing = 20),
      (this._serverTimeDiff = 0),
      (this._roomPrefix = i),
      (this._roomRequested = s),
      (this._updateRate = l),
      (this._pingRate = c),
      (this._data = a),
      (this._prevData = JSON.stringify(this._data)),
      (this._protoMsg = createMessage("RealmData", this._data, o)),
      (this._protoMsgFields = Object.keys(this._protoMsg.fields).length),
      (this._clients = new Map()),
      (this._clientsLimit = h),
      (this._localID = null),
      (this._localIDLength = 0),
      (this._removeAllClients = _),
      (this._addClient = p),
      (this._removeClient = f),
      (this._onRoomJoined = x),
      (this._onConnect = b),
      (this._onData = T),
      (this._onDisconnect = M),
      (this._connected = !1),
      (this._boundOpen = this._open.bind(this)),
      (this._boundMessage = this._message.bind(this)),
      (this._boundClose = this._close.bind(this)),
      (this._boundPing = this._ping.bind(this)),
      (this._boundRelay = this._relay.bind(this)),
      (this._pingInterval = null),
      (this._relayInterval = null),
      (this._retryInterval = null),
      events$1.on("microrealm_join_room", this._requestRoom, this),
      events$1.on("visibility_change", this._forceConnectionState, this),
      d && this._createSocket());
  }
  _createSocket() {
    ((this._socket = new WebSocket(
      this._servers[this._serverIndex],
      "permessage-deflate",
    )),
      (this._socket.binaryType = "arraybuffer"),
      (this._socket.onopen = this._boundOpen),
      (this._socket.onmessage = this._boundMessage),
      (this._socket.onerror = this._boundClose),
      (this._socket.onclose = this._boundClose),
      (this._socketCreated = !0));
  }
  _forceConnectionState(e) {
    (this._close(!1), this._socketCreated && e && this._createSocket());
  }
  _open() {
    ((this._serverFirstConnection = !1),
      (this._connected = !0),
      this._onConnect());
  }
  _close(e) {
    this._socketCreated &&
      (["onopen", "onmessage", "onclose", "onerror"].forEach((i) => {
        this._socket[i] = null;
      }),
      clearInterval(this._pingInterval),
      clearInterval(this._relayInterval),
      clearInterval(this._retryInterval),
      this._socket.close(),
      this._connected &&
        ((this._connected = !1),
        this._onDisconnect(),
        events$1.emit("microrealm_disconnected", this._roomRequested)),
      e !== !1 &&
        (this._serverFirstConnection
          ? ((this._serverIndex =
              (this._serverIndex + 1) % this._servers.length),
            (this._retryInterval = setInterval(() => {
              (clearInterval(this._retryInterval), this._createSocket());
            }, 1e3)))
          : (this._retryInterval = setInterval(() => {
              Object.keys(this._retrieveChangedData()).length > 0 &&
                (clearInterval(this._retryInterval), this._createSocket());
            }, 1e3))));
  }
  _message(e) {
    try {
      if (typeof e.data != "string") {
        const s = decoder.decode(e.data.slice(0, this._localIDLength)),
          a = this._protoMsg.decode(
            new Uint8Array(e.data.slice(this._localIDLength)),
          ),
          o = Object.keys(a),
          l = this._clients.get(s);
        if (l)
          o.forEach((c) => {
            (a[c] instanceof Array && a[c].length === 0) || (l[c] = a[c]);
          });
        else {
          if (
            this._clients.size >= this._clientsLimit ||
            (this._relay(!0),
            o.reduce(
              (h, d) =>
                a[d] instanceof Array && a[d].length === 0 ? h : h + 1,
              0,
            ) !== this._protoMsgFields)
          )
            return;
          (this._clients.set(s, a), this._addClient(s, a));
        }
        return;
      }
      const i = JSON.parse(e.data);
      if (i.PONG && typeof i.PONG == "number") {
        const s = Date.now();
        ((this._serverPing = Math.max(0, (s - i.PONG) * 0.5)),
          (this._serverTimeDiff = s - (i.t || s) - this._serverPing));
      } else if (i.id && typeof i.id == "string")
        ((this._localID = i.id),
          (this._localIDLength = this._localID.length),
          this._requestRoom(this._roomRequested));
      else if (i.r && typeof i.r == "string")
        (this._removeAllClients(),
          this._clients.clear(),
          (this._roomRequested = i.r),
          clearInterval(this._pingInterval),
          (this._pingInterval = setInterval(
            this._boundPing,
            this._pingRate * 1e3,
          )),
          clearInterval(this._relayInterval),
          (this._relayInterval = setInterval(
            this._boundRelay,
            this._updateRate,
          )),
          this._ping(),
          this._relay(!0),
          this._onRoomJoined(this._roomRequested),
          events$1.emit("microrealm_connected", this._roomRequested));
      else if (i.data) this._onData(i.data);
      else if (i.leave && typeof i.leave == "string") {
        if (!this._clients.has(i.leave)) return;
        (this._clients.delete(i.leave), this._removeClient(i.leave));
      }
    } catch {}
  }
  _ping() {
    this._sendJson({ ping: Date.now() });
  }
  _requestRoom(e = "") {
    ((this._roomRequested = e),
      this._sendJson({ r: [this._roomPrefix, this._roomRequested] }));
  }
  _retrieveChangedData() {
    const e = JSON.parse(this._prevData),
      i = {};
    return (
      Object.keys(this._data).forEach((s) => {
        JSON.stringify(e[s]) !== JSON.stringify(this._data[s]) &&
          (i[s] = this._data[s]);
      }),
      i
    );
  }
  _relay(e = !1) {
    if (e)
      ((this._prevData = JSON.stringify(this._data)),
        this._sendRelayedData(JSON.parse(this._prevData)));
    else {
      const i = this._retrieveChangedData();
      if (Object.keys(i).length === 0) return;
      ((this._prevData = JSON.stringify(this._data)), this._sendRelayedData(i));
    }
  }
  _sendJson(e) {
    this._connected && this._socket.send(JSON.stringify(e));
  }
  _sendRelayedData(e) {
    if (!this._connected) return;
    const i = this._protoMsg.verify(e);
    if (i) return console.warn("websocket data error", i);
    const s = this._protoMsg.create(e),
      a = this._protoMsg.encode(s).finish();
    this._socket.send(a);
  }
  dispose() {
    (events$1.off("microrealm_join_room", this._requestRoom, this),
      events$1.off("visibility_change", this._forceConnectionState, this),
      this._close(!1));
  }
}
var zi, vi, yr, br, da, Wn, wr, Sr;
let characters$1 =
  ((zi = class extends characterBatchedSkinnedMesh {
    constructor(i = {}) {
      super(i);
      oe(this, vi, new Vector3());
      oe(this, yr, new Vector3());
      oe(this, br, new Vector3());
      oe(this, da, new Euler());
      oe(this, Wn, new Quaternion());
      oe(this, wr, new Frustum());
      oe(this, Sr, new Matrix4());
      Ye(this, "LOCAL_ID", "local");
      Ye(
        this,
        "requestInteraction",
        miscutils.debounce(() => {
          if (this._interactingElement !== null) return;
          const i = [];
          (this._scene.traverse((s) => {
            (!s.isWorldSecret && !s.isWorldNPC && !s.isCustomInteraction) ||
              !s._isClose ||
              !s._clickInteraction ||
              i.push(s);
          }),
            i.sort((s, a) => s._distanceToCharacter - a._distanceToCharacter),
            i.length > 0 && (i[0]._clickInteracted = !0));
        }, 100),
      );
      ((this.isWorldCharacters = !0),
        (this.name = "Characters"),
        (this._scene = i.scene),
        (this._camera = this._scene.camera),
        (this._localObject = new Object3D()));
      const s = JSON.parse(
        JSON.stringify({ ...zi.INITIAL_DATA, ...(i.initialData || {}) }),
      );
      (Object.assign(this._localObject, {
        batchedIndex: 0,
        boundingSphere: new Sphere(),
        rotationHorizontal: 0,
        velocity: new Vector3(),
        velocityHorizontal: 0,
        modelsID: "",
        animationProps: {
          offset: Math.random() * 100,
          weights: new Array(s.animationFiles.length)
            .fill(0)
            .map((a, o) => (o === 0 ? 1 : 0)),
          mixer: null,
          actions: [],
          lastUpdate: 0,
        },
        networkEvents: [],
        userData: s,
      }),
        Object.defineProperty(this._localObject.userData, "networkEvent", {
          enumerable: !0,
          get: () => "",
          set: () => {},
        }),
        (this._charactersObjects = new Map()),
        this._charactersObjects.set(this.LOCAL_ID, this._localObject),
        (this._initialPosition = new Vector3()),
        (this._initialRotation = 0),
        (this._initialUp = new Vector3()),
        (this._canInteract = !0),
        (this._interactingElement = null),
        (this._interactingElementLast = null),
        (this._interactingElementChanged = !1),
        (this._positionCharLerp =
          typeof i.positionCharLerp == "number" ? i.positionCharLerp : 0.4),
        (this._rotationCharLerp =
          typeof i.rotationCharLerp == "number" ? i.rotationCharLerp : 0.4),
        (this._animationCharLerp =
          typeof i.animationCharLerp == "number" ? i.animationCharLerp : 0.1),
        (this._animationSprintLerp =
          typeof i.animationSprintLerp == "number"
            ? i.animationSprintLerp
            : 0.25),
        (this._velocityCharDamp =
          typeof i.velocityDamp == "number" ? i.velocityDamp : 0.7),
        (this._positionDeltaLimitSnap =
          typeof i.positionDeltaLimitSnap == "number"
            ? i.positionDeltaLimitSnap
            : 10),
        (this._customDataUpdate = i.customDataUpdate),
        (this._customAttribUpdate = i.customAttribUpdate),
        (this._inactive = !1),
        (this._inactiveTime =
          (typeof i.inactiveTime == "number" ? i.inactiveTime : 60) * 1e3),
        (this._inactiveMilliseconds = 0),
        (this._controls = new charactersControls(this, i)),
        (this._controlMode = i.controlMode || "automatic"),
        (this._controlAutomaticInfluence =
          typeof i.controlAutomaticInfluence == "number"
            ? i.controlAutomaticInfluence
            : 0.5),
        (this._collisionPhysics = new collisionPhysics(this, { ...i })),
        (this._tags = i.tags ? new tags(this, i) : null),
        (this._trails = i.trails ? new trails(this, i) : null),
        (this.ready = new Promise((a) => {
          this._isReady = a;
        })),
        Promise.all([this._localModelReady, this._collisionPhysics.ready]).then(
          () => {
            (this.setInitialPosition(
              i.initialPosition,
              i.initialRadius,
              i.initialRotation,
              i.initialUp,
            ),
              this._camera.isFollowCamera &&
                this._camera.follow({ mesh: this, ...i }),
              i.offline ||
                ((this._connection = new MicroRealmConnection({
                  data: {
                    ...JSON.parse(JSON.stringify(this._localObject.userData)),
                    p: this._localObject.position.toArray(),
                    r: this._localObject.rotation.toArray().slice(0, 3),
                    networkEvent: "",
                  },
                  dataTypes: {
                    p: "float",
                    r: "float",
                    medium: "uint32",
                    animation: "uint32",
                    bonesFile: "string",
                    modelFiles: "string",
                    animationFiles: "string",
                    tag: "string",
                    networkEvent: "string",
                    ...(i.initialDataTypes || {}),
                  },
                  servers: ["ws://localhost:3005"],
                  ...i,
                  clientsLimit: characterBatchedSkinnedMesh.MAX_CHARS - 1,
                  addClient: (a, o) => {
                    this._addCharacter(a, o);
                  },
                  removeClient: (a) => {
                    this._removeCharacter(a);
                  },
                  removeAllClients: () => {
                    this._removeAllCharacters();
                  },
                })),
                Object.defineProperty(this._connection._data, "networkEvent", {
                  enumerable: !0,
                  get: () => "",
                  set: () => {},
                })),
              this._isReady());
          },
        ),
        (this._charactersUpdate = !1),
        Promise.all([this._scene.uploaded, this.ready]).then(() => {
          ((this._charactersUpdate = !0),
            [
              "material",
              "customDepthMaterial",
              "customDistanceMaterial",
            ].forEach((a) => {
              var o, l, c, h, d, p;
              ((l = (o = this[a]) == null ? void 0 : o.uniforms) != null &&
                l.batchingTexture &&
                (this[a].uniforms.batchingTexture.value =
                  this._matricesTexture),
                (h = (c = this[a]) == null ? void 0 : c.uniforms) != null &&
                  h.batchingIdTexture &&
                  (this[a].uniforms.batchingIdTexture.value =
                    this._indirectTexture),
                (p = (d = this[a]) == null ? void 0 : d.uniforms) != null &&
                  p.boneTexture &&
                  (this[a].uniforms.boneTexture.value = this._boneTexture));
            }));
        }),
        this._initBatchedMeshes());
    }
    get interactingElement() {
      return this._interactingElement;
    }
    set interactingElement(i = null) {
      this._interactingElement !== i &&
        ((this._interactingElementLast = this._interactingElement),
        (this._interactingElement = i),
        (this._interactingElementChanged = !0));
    }
    get MEDIUMS() {
      return zi.MEDIUMS;
    }
    getModelsID(i) {
      return (
        JSON.stringify(i.userData.bonesFile) +
        JSON.stringify(i.userData.modelFiles) +
        JSON.stringify(i.userData.animationFiles)
      );
    }
    _setInactive() {
      this._inactive ||
        ((this._inactive = !0),
        (this._inactiveAnimation =
          this._inactiveAnimations[
            Math.floor(Math.random() * this._inactiveAnimations.length)
          ]),
        (this._localObject.userData.animation = this._inactiveAnimation));
    }
    _setActive() {
      ((this._inactiveMilliseconds = 0),
        this._inactive &&
          ((this._inactive = !1), (this._localObject.userData.animation = 0)));
    }
    _update() {
      var x, b;
      if (!this._charactersUpdate) return;
      const i = renderInfo.delta,
        s = math.deltaRatio(),
        a = math.lerpCoefFPS(this._positionCharLerp),
        o = math.lerpCoefFPS(this._rotationCharLerp),
        l = math.lerpCoefFPS(this._animationCharLerp),
        c = math.lerpCoefFPS(this._animationSprintLerp);
      (this._collisionPhysics._update(this._controls._update(), s),
        this._localObject.velocity.manhattanLength() < 1e-5 &&
        this._interactingElement === null
          ? ((this._inactiveMilliseconds += i),
            this._inactiveMilliseconds > this._inactiveTime &&
              this._localObject.userData.animation === 0 &&
              this._setInactive())
          : this._setActive(),
        this._connection &&
          ((this._connection._data.p = this._localObject.position
            .toArray()
            .map((T) => +Number(T).toFixed(2))),
          (this._connection._data.r = this._localObject.rotation
            .toArray()
            .slice(0, 3)
            .map((T) => +Number(T).toFixed(2))),
          Object.keys(this._localObject.userData).forEach(
            (T) => (this._connection._data[T] = this._localObject.userData[T]),
          ),
          this._customDataUpdate &&
            this._customDataUpdate(
              this._localObject.userData,
              this._connection._data,
            )));
      const h = i > 2e3,
        d = h ? 0 : 1,
        p = h ? 1 : a,
        f = h ? 1 : o;
      this._camera.isPerspectiveCamera &&
        (L(this, Sr).multiplyMatrices(
          this._camera.projectionMatrix,
          this._camera.matrixWorldInverse,
        ),
        L(this, wr).setFromProjectionMatrix(L(this, Sr)));
      for (let T = 0; T < this.maxInstanceCount; T++)
        ((this._instanceInfo[T].active = !1),
          (this._instanceInfo[T].visible = !1));
      let _ = !1;
      (this._charactersObjects.forEach((T, M) => {
        var D, R;
        const w = T.batchedIndex;
        if (((this._instanceInfo[w].active = !0), w > 0)) {
          const P = (D = this._connection) == null ? void 0 : D._clients.get(M);
          let U = !1;
          if (P) {
            let H = this._collisionPhysics._deltaRatioAccumulatorSteps;
            for (; H > 0;)
              (H--,
                Object.keys(P).forEach((F) => {
                  if (F === "p") {
                    if (P[F].length !== 3) return;
                    (T.prevPosition.copy(T.nextPosition),
                      T.nextPosition.fromArray(P[F]),
                      (U =
                        U ||
                        T.nextPosition.distanceTo(T.prevPosition) >
                          this._positionDeltaLimitSnap),
                      T.velocity.add(
                        L(this, br).subVectors(T.nextPosition, T.prevPosition),
                      ),
                      T.velocity.multiplyScalar(this._velocityCharDamp),
                      T.velocity.multiplyScalar(d * (U ? 0 : 1)));
                    const k = T.velocity.length(),
                      W = k < 0.001,
                      $ = W
                        ? 1
                        : 1 -
                          Math.abs(
                            L(this, vi).copy(T.velocity).normalize().dot(T.up),
                          ),
                      Z = k * d * $;
                    T.velocityHorizontal = W
                      ? Z
                      : math.lerp(T.velocityHorizontal, Z, 0.125);
                  } else if (F === "r") {
                    if (P[F].length !== 3) return;
                    (T.prevRotation.copy(T.nextRotation),
                      T.nextRotation.setFromEuler(L(this, da).fromArray(P[F])));
                  } else H === 0 && (T.userData[F] = P[F]);
                }));
          }
          (L(this, vi).lerpVectors(
            T.prevPosition,
            T.nextPosition,
            this._collisionPhysics._deltaRatioAccumulator,
          ),
            L(this, Wn).slerpQuaternions(
              T.prevRotation,
              T.nextRotation,
              this._collisionPhysics._deltaRatioAccumulator,
            ));
          const O = U ? 1 : p,
            N = U ? 1 : f;
          (T.targetPosition.lerp(L(this, vi), O),
            T.position.lerp(T.targetPosition, O),
            T.targetRotation.slerp(L(this, Wn), N),
            T.quaternion.slerp(T.targetRotation, N),
            T.up.set(0, 1, 0).applyQuaternion(T.quaternion));
        }
        for (
          T.updateMatrixWorld(),
            T.boundingSphere
              .copy(this._geometryInfo[w].boundingSphere)
              .applyMatrix4(T.matrix),
            T._inFrustumOfLocalCharacter =
              w === 0 || L(this, wr).intersectsSphere(T.boundingSphere),
            T._distanceToLocalCharacter =
              w === 0 ? 0 : T.position.distanceTo(this._localObject.position),
            this._updateAnimations(T, l, c),
            T._inFrustumOfLocalCharacter &&
              ((this._instanceInfo[w].visible = !0),
              !_ &&
                T._distanceToLocalCharacter <
                  characterBatchedSkinnedMesh.UPDATE_DISTANCE &&
                T.modelsID !== this.getModelsID(T) &&
                ((_ = !0), this._loadBatchedGeometries(T)),
              (R = this._customAttribUpdate) == null ||
                R.call(this, { object: T, index: w, id: M, lerp: l, lerp2: c }),
              T.matrix.toArray(this._matricesTexture.image.data, w * 16));
          T.networkEvents.length > 0;
        )
          events$1.emit("character_network_event", {
            object: T,
            index: w,
            id: M,
            event: T.networkEvents.shift(),
          });
      }),
        this._uploadBuffersPerFrame(),
        this._updateMultiDrawAndTextures(),
        (this._interactingElementChanged = !1),
        (x = this._tags) == null || x._update(),
        (b = this._trails) == null || b.update());
    }
    _addCharacter(i, s) {
      const a = new Set();
      this._charactersObjects.forEach((h) => {
        a.add(h.batchedIndex);
      });
      let o = -1;
      for (let h = 1; h < this.maxInstanceCount; h++)
        if (!a.has(h)) {
          o = h;
          break;
        }
      if (o === -1) return;
      const l = new Object3D();
      Object.assign(l, {
        batchedIndex: o,
        boundingSphere: new Sphere(),
        prevPosition: new Vector3(),
        nextPosition: new Vector3(),
        targetPosition: new Vector3(),
        prevRotation: new Quaternion(),
        nextRotation: new Quaternion(),
        targetRotation: new Quaternion(),
        velocity: new Vector3(),
        velocityHorizontal: 0,
        isBeingRemoved: !1,
        modelsID: "",
        animationProps: {
          offset: Math.random() * 100,
          weights: [],
          mixer: null,
          actions: [],
          lastUpdate: 0,
        },
        networkEvents: [],
      });
      const c = s.networkEvent || "";
      (Object.defineProperty(l.userData, "networkEvent", {
        enumerable: !0,
        get: () => "",
        set: () => {},
      }),
        Object.defineProperty(s, "networkEvent", {
          enumerable: !0,
          get: () => "",
          set: (h) => {
            !h || typeof h != "string" || l.networkEvents.push(h);
          },
        }),
        (s.networkEvent = c),
        Object.keys(s).forEach((h) => {
          if (h === "p") {
            if (s[h].length !== 3) return;
            (l.position.fromArray(s.p),
              l.prevPosition.copy(l.position),
              l.nextPosition.copy(l.position),
              l.targetPosition.copy(l.position));
          } else if (h === "r") {
            if (s[h].length !== 3) return;
            (l.rotation.fromArray(s.r),
              l.prevRotation.copy(l.quaternion),
              l.nextRotation.copy(l.quaternion),
              l.targetRotation.copy(l.quaternion),
              l.up.set(0, 1, 0).applyQuaternion(l.quaternion));
          } else l.userData[h] = s[h];
        }),
        (l.animationProps.weights = new Array(l.userData.animationFiles.length)
          .fill(0)
          .map((h, d) => (d === 0 ? 1 : 0))),
        l.scale.setScalar(0),
        this._charactersObjects.set(i, l));
    }
    _removeCharacter(i) {
      if (!this._charactersObjects.has(i)) return;
      const s = this._charactersObjects.get(i),
        a = `${i}-removing`;
      (this._charactersObjects.delete(i),
        this._charactersObjects.set(a, s),
        s.userData.tag && (s.userData.tag = ""),
        (s.isBeingRemoved = !0),
        createTween(s.scale, {
          to: { x: 0, y: 0, z: 0 },
          ease: "power2.out",
          duration: 0.15,
          onComplete: () => {
            this._charactersObjects.delete(a);
          },
        }));
    }
    _removeAllCharacters() {
      (this._charactersObjects.clear(),
        this._charactersObjects.set(this.LOCAL_ID, this._localObject));
    }
    _emitNetworkEvent(i = "") {
      var s;
      !i ||
        typeof i != "string" ||
        (this._localObject.networkEvents.push(i),
        (s = this._connection) != null &&
          s._connected &&
          this._connection._sendRelayedData({ networkEvent: i }));
    }
    setInitialPosition(i = [0, 0, 0], s = 2, a = 0, o = [0, 1, 0]) {
      if (!this._collisionPhysics._collider) return;
      this._initialUp.fromArray(o).normalize();
      const l = Math.random() * s,
        c = Math.random() * Math.PI * 2;
      (L(this, Wn).setFromUnitVectors(
        L(this, vi).set(0, 1, 0),
        this._initialUp,
      ),
        L(this, vi)
          .set(l * Math.cos(c), 0, l * Math.sin(c))
          .applyQuaternion(L(this, Wn)),
        L(this, yr).fromArray(i).add(L(this, vi)));
      const h = Math.max(
        0.5,
        this._collisionPhysics._charactersCapsule.segment.end.y +
          this._collisionPhysics._charactersCapsule.radius * 2,
      );
      (L(this, vi).copy(L(this, yr)).addScaledVector(this._initialUp, h),
        this._collisionPhysics._rayCaster.set(
          L(this, vi),
          L(this, br).copy(this._initialUp).negate(),
        ));
      const d = this._collisionPhysics._rayCaster.intersectObject(
        this._collisionPhysics._collider,
      )[0];
      if (d) this._initialPosition.copy(d.point);
      else {
        const p =
          this._collisionPhysics._geometry.boundsTree.closestPointToPoint(
            L(this, vi).fromArray(i),
          );
        this._initialPosition.copy(p.point);
      }
      ((this._initialRotation = a),
        this._collisionPhysics._snap(
          this._initialPosition.toArray(),
          this._initialRotation,
          this._initialUp.toArray(),
          !0,
        ));
    }
    setControlMode(i) {
      i !== this._controlMode &&
        ((this._controlMode = i),
        this._camera.isFollowCamera &&
          this._camera._sphericalTarget.copy(this._camera._spherical));
    }
    setModels({
      bonesFile: i = "",
      modelFiles: s = [],
      animationFiles: a = [],
    }) {
      (i && (this._localObject.userData.bonesFile = `avatar/${i}`),
        s.length > 0 &&
          (this._localObject.userData.modelFiles = s.map((o) => `avatar/${o}`)),
        a.length > 0 &&
          (this._localObject.userData.animationFiles = a.map(
            (o) => `avatar/${o}`,
          )));
    }
    dispose() {
      var i;
      ((i = this._connection) == null || i.dispose(),
        (this._connection = null),
        this._controls.dispose(),
        (this._controls = null),
        this._collisionPhysics.geometry &&
          ((this._collisionPhysics.geometry.boundsTree = null),
          this._collisionPhysics.geometry.dispose()),
        super.dispose(),
        (this._camera = null),
        (this._scene = null),
        (this.geometry = null));
    }
  }),
  (vi = new WeakMap()),
  (yr = new WeakMap()),
  (br = new WeakMap()),
  (da = new WeakMap()),
  (Wn = new WeakMap()),
  (wr = new WeakMap()),
  (Sr = new WeakMap()),
  Ye(zi, "MEDIUMS", { GROUND: 0, AIR: 1, WATER: 2 }),
  Ye(zi, "INITIAL_DATA", {
    medium: zi.MEDIUMS.GROUND,
    animation: 0,
    bonesFile: "avatar/avatar-bones",
    modelFiles: ["avatar/avatar"],
    animationFiles: [
      "avatar/avatar-idle",
      "avatar/avatar-walk",
      "avatar/avatar-run",
      "avatar/avatar-air",
      "avatar/avatar-afk",
    ],
    tag: "",
    networkEvent: "",
  }),
  zi);
function clone(r) {
  const e = new Map(),
    i = new Map(),
    s = r.clone();
  return (
    parallelTraverse(r, s, function (a, o) {
      (e.set(o, a), i.set(a, o));
    }),
    s.traverse(function (a) {
      if (!a.isSkinnedMesh) return;
      const o = a,
        l = e.get(a),
        c = l.skeleton.bones;
      ((o.skeleton = l.skeleton.clone()),
        o.bindMatrix.copy(l.bindMatrix),
        (o.skeleton.bones = c.map(function (h) {
          return i.get(h);
        })),
        o.bind(o.skeleton, o.bindMatrix));
    }),
    s
  );
}
function parallelTraverse(r, e, i) {
  i(r, e);
  for (let s = 0; s < r.children.length; s++)
    parallelTraverse(r.children[s], e.children[s], i);
}

export { $n, $t, Ar, Bo, Ei, Hn, MicroRealmConnection, Qn, Sr, TYPEMAP, Wa, Wn, _enum, ar, aspromise, base64, br, ca, characters$1, charactersControls, clone, codegen_1, common_1, controlsCirlces, converter, cr, createMessage, da, decoder, decoder_1, dr, encoder_1, eventemitter, fetch_1, field, float, fr, gr, ha, hasRequiredAspromise, hasRequiredBase64, hasRequiredCodegen, hasRequiredCommon, hasRequiredConverter, hasRequiredDecoder, hasRequiredEncoder, hasRequiredEventemitter, hasRequiredFetch, hasRequiredField, hasRequiredFloat, hasRequiredIndexLight, hasRequiredIndexMinimal, hasRequiredInquire, hasRequiredLongbits, hasRequiredMapfield, hasRequiredMessage, hasRequiredMethod, hasRequiredMinimal, hasRequiredNamespace, hasRequiredObject, hasRequiredOneof, hasRequiredParse, hasRequiredPath, hasRequiredPool, hasRequiredProtobufjs, hasRequiredReader, hasRequiredReader_buffer, hasRequiredRoot, hasRequiredRoots, hasRequiredRpc, hasRequiredService, hasRequiredService$1, hasRequiredSrc, hasRequiredTokenize, hasRequiredType, hasRequiredTypes, hasRequiredUtf8, hasRequiredUtil, hasRequiredVerifier, hasRequiredWrappers, hasRequiredWriter, hasRequiredWriter_buffer, hasRequired_enum, hr, indexLight, indexMinimal, inferJSON, inquire_1, ki, longbits, lr, mapfield, message, method, minimal, mr, namespace, noop, object, oneof, or, parallelTraverse, parse_1, path, pool_1, pr, protobuf, protobufjs, protobufjsExports, reader, reader_buffer, requireAspromise, requireBase64, requireCodegen, requireCommon, requireConverter, requireDecoder, requireEncoder, requireEventemitter, requireFetch, requireField, requireFloat, requireIndexLight, requireIndexMinimal, requireInquire, requireLongbits, requireMapfield, requireMessage, requireMethod, requireMinimal, requireNamespace, requireObject, requireOneof, requireParse, requirePath, requirePool, requireProtobufjs, requireReader, requireReader_buffer, requireRoot, requireRoots, requireRpc, requireService, requireService$1, requireSrc, requireTokenize, requireType, requireTypes, requireUtf8, requireUtil, requireVerifier, requireWrappers, requireWriter, requireWriter_buffer, require_enum, root$2, roots, rpc, service, service$1, src, tags, tokenize_1, trails, type, types, ua, ur, utf8, util, verifier_1, vi, vr, vs, wi, wr, wrappers, writer, writer_buffer, xr, yr, zi };
