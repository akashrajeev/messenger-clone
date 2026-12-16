// vendor-three-core — reconstructed from messenger.abeto.co bundle (Vite chunk App3D-DwM1eiaC.js)

const REVISION = "180",
  CullFaceNone = 0,
  CullFaceBack = 1,
  CullFaceFront = 2,
  PCFShadowMap = 1,
  PCFSoftShadowMap = 2,
  VSMShadowMap = 3,
  FrontSide = 0,
  BackSide = 1,
  DoubleSide = 2,
  NoBlending = 0,
  NormalBlending = 1,
  AdditiveBlending = 2,
  SubtractiveBlending = 3,
  MultiplyBlending = 4,
  CustomBlending = 5,
  AddEquation = 100,
  SubtractEquation = 101,
  ReverseSubtractEquation = 102,
  MinEquation = 103,
  MaxEquation = 104,
  ZeroFactor = 200,
  OneFactor = 201,
  SrcColorFactor = 202,
  OneMinusSrcColorFactor = 203,
  SrcAlphaFactor = 204,
  OneMinusSrcAlphaFactor = 205,
  DstAlphaFactor = 206,
  OneMinusDstAlphaFactor = 207,
  DstColorFactor = 208,
  OneMinusDstColorFactor = 209,
  SrcAlphaSaturateFactor = 210,
  ConstantColorFactor = 211,
  OneMinusConstantColorFactor = 212,
  ConstantAlphaFactor = 213,
  OneMinusConstantAlphaFactor = 214,
  NeverDepth = 0,
  AlwaysDepth = 1,
  LessDepth = 2,
  LessEqualDepth = 3,
  EqualDepth = 4,
  GreaterEqualDepth = 5,
  GreaterDepth = 6,
  NotEqualDepth = 7,
  MultiplyOperation = 0,
  MixOperation = 1,
  AddOperation = 2,
  NoToneMapping = 0,
  LinearToneMapping = 1,
  ReinhardToneMapping = 2,
  CineonToneMapping = 3,
  ACESFilmicToneMapping = 4,
  CustomToneMapping = 5,
  AgXToneMapping = 6,
  NeutralToneMapping = 7,
  AttachedBindMode = "attached",
  DetachedBindMode = "detached",
  UVMapping = 300,
  CubeReflectionMapping = 301,
  CubeRefractionMapping = 302,
  EquirectangularReflectionMapping = 303,
  EquirectangularRefractionMapping = 304,
  CubeUVReflectionMapping = 306,
  RepeatWrapping = 1e3,
  ClampToEdgeWrapping = 1001,
  MirroredRepeatWrapping = 1002,
  NearestFilter = 1003,
  NearestMipmapNearestFilter = 1004,
  NearestMipmapLinearFilter = 1005,
  LinearFilter = 1006,
  LinearMipmapNearestFilter = 1007,
  LinearMipmapLinearFilter = 1008,
  UnsignedByteType = 1009,
  ByteType = 1010,
  ShortType = 1011,
  UnsignedShortType = 1012,
  IntType = 1013,
  UnsignedIntType = 1014,
  FloatType = 1015,
  HalfFloatType = 1016,
  UnsignedShort4444Type = 1017,
  UnsignedShort5551Type = 1018,
  UnsignedInt248Type = 1020,
  UnsignedInt5999Type = 35902,
  UnsignedInt101111Type = 35899,
  AlphaFormat = 1021,
  RGBFormat = 1022,
  RGBAFormat = 1023,
  DepthFormat = 1026,
  DepthStencilFormat = 1027,
  RedFormat = 1028,
  RedIntegerFormat = 1029,
  RGFormat = 1030,
  RGIntegerFormat = 1031,
  RGBAIntegerFormat = 1033,
  RGB_S3TC_DXT1_Format = 33776,
  RGBA_S3TC_DXT1_Format = 33777,
  RGBA_S3TC_DXT3_Format = 33778,
  RGBA_S3TC_DXT5_Format = 33779,
  RGB_PVRTC_4BPPV1_Format = 35840,
  RGB_PVRTC_2BPPV1_Format = 35841,
  RGBA_PVRTC_4BPPV1_Format = 35842,
  RGBA_PVRTC_2BPPV1_Format = 35843,
  RGB_ETC1_Format = 36196,
  RGB_ETC2_Format = 37492,
  RGBA_ETC2_EAC_Format = 37496,
  RGBA_ASTC_4x4_Format = 37808,
  RGBA_ASTC_5x4_Format = 37809,
  RGBA_ASTC_5x5_Format = 37810,
  RGBA_ASTC_6x5_Format = 37811,
  RGBA_ASTC_6x6_Format = 37812,
  RGBA_ASTC_8x5_Format = 37813,
  RGBA_ASTC_8x6_Format = 37814,
  RGBA_ASTC_8x8_Format = 37815,
  RGBA_ASTC_10x5_Format = 37816,
  RGBA_ASTC_10x6_Format = 37817,
  RGBA_ASTC_10x8_Format = 37818,
  RGBA_ASTC_10x10_Format = 37819,
  RGBA_ASTC_12x10_Format = 37820,
  RGBA_ASTC_12x12_Format = 37821,
  RGBA_BPTC_Format = 36492,
  RGB_BPTC_SIGNED_Format = 36494,
  RGB_BPTC_UNSIGNED_Format = 36495,
  RED_RGTC1_Format = 36283,
  SIGNED_RED_RGTC1_Format = 36284,
  RED_GREEN_RGTC2_Format = 36285,
  SIGNED_RED_GREEN_RGTC2_Format = 36286,
  LoopOnce = 2200,
  LoopRepeat = 2201,
  LoopPingPong = 2202,
  InterpolateDiscrete = 2300,
  InterpolateLinear = 2301,
  InterpolateSmooth = 2302,
  ZeroCurvatureEnding = 2400,
  ZeroSlopeEnding = 2401,
  WrapAroundEnding = 2402,
  NormalAnimationBlendMode = 2500,
  AdditiveAnimationBlendMode = 2501,
  TrianglesDrawMode = 0,
  TriangleStripDrawMode = 1,
  TriangleFanDrawMode = 2,
  BasicDepthPacking = 3200,
  RGBADepthPacking = 3201,
  TangentSpaceNormalMap = 0,
  ObjectSpaceNormalMap = 1,
  NoColorSpace = "",
  SRGBColorSpace = "srgb",
  LinearSRGBColorSpace = "srgb-linear",
  LinearTransfer = "linear",
  SRGBTransfer = "srgb",
  KeepStencilOp = 7680,
  AlwaysStencilFunc = 519,
  NeverCompare = 512,
  LessCompare = 513,
  EqualCompare = 514,
  LessEqualCompare = 515,
  GreaterCompare = 516,
  NotEqualCompare = 517,
  GreaterEqualCompare = 518,
  AlwaysCompare = 519,
  StaticDrawUsage = 35044,
  DynamicDrawUsage = 35048,
  GLSL3 = "300 es",
  WebGLCoordinateSystem = 2e3,
  WebGPUCoordinateSystem = 2001;
class EventDispatcher {
  addEventListener(e, i) {
    this._listeners === void 0 && (this._listeners = {});
    const s = this._listeners;
    (s[e] === void 0 && (s[e] = []), s[e].indexOf(i) === -1 && s[e].push(i));
  }
  hasEventListener(e, i) {
    const s = this._listeners;
    return s === void 0 ? !1 : s[e] !== void 0 && s[e].indexOf(i) !== -1;
  }
  removeEventListener(e, i) {
    const s = this._listeners;
    if (s === void 0) return;
    const a = s[e];
    if (a !== void 0) {
      const o = a.indexOf(i);
      o !== -1 && a.splice(o, 1);
    }
  }
  dispatchEvent(e) {
    const i = this._listeners;
    if (i === void 0) return;
    const s = i[e.type];
    if (s !== void 0) {
      e.target = this;
      const a = s.slice(0);
      for (let o = 0, l = a.length; o < l; o++) a[o].call(this, e);
      e.target = null;
    }
  }
}
const _lut = [
  "00",
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "0a",
  "0b",
  "0c",
  "0d",
  "0e",
  "0f",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "1a",
  "1b",
  "1c",
  "1d",
  "1e",
  "1f",
  "20",
  "21",
  "22",
  "23",
  "24",
  "25",
  "26",
  "27",
  "28",
  "29",
  "2a",
  "2b",
  "2c",
  "2d",
  "2e",
  "2f",
  "30",
  "31",
  "32",
  "33",
  "34",
  "35",
  "36",
  "37",
  "38",
  "39",
  "3a",
  "3b",
  "3c",
  "3d",
  "3e",
  "3f",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
  "46",
  "47",
  "48",
  "49",
  "4a",
  "4b",
  "4c",
  "4d",
  "4e",
  "4f",
  "50",
  "51",
  "52",
  "53",
  "54",
  "55",
  "56",
  "57",
  "58",
  "59",
  "5a",
  "5b",
  "5c",
  "5d",
  "5e",
  "5f",
  "60",
  "61",
  "62",
  "63",
  "64",
  "65",
  "66",
  "67",
  "68",
  "69",
  "6a",
  "6b",
  "6c",
  "6d",
  "6e",
  "6f",
  "70",
  "71",
  "72",
  "73",
  "74",
  "75",
  "76",
  "77",
  "78",
  "79",
  "7a",
  "7b",
  "7c",
  "7d",
  "7e",
  "7f",
  "80",
  "81",
  "82",
  "83",
  "84",
  "85",
  "86",
  "87",
  "88",
  "89",
  "8a",
  "8b",
  "8c",
  "8d",
  "8e",
  "8f",
  "90",
  "91",
  "92",
  "93",
  "94",
  "95",
  "96",
  "97",
  "98",
  "99",
  "9a",
  "9b",
  "9c",
  "9d",
  "9e",
  "9f",
  "a0",
  "a1",
  "a2",
  "a3",
  "a4",
  "a5",
  "a6",
  "a7",
  "a8",
  "a9",
  "aa",
  "ab",
  "ac",
  "ad",
  "ae",
  "af",
  "b0",
  "b1",
  "b2",
  "b3",
  "b4",
  "b5",
  "b6",
  "b7",
  "b8",
  "b9",
  "ba",
  "bb",
  "bc",
  "bd",
  "be",
  "bf",
  "c0",
  "c1",
  "c2",
  "c3",
  "c4",
  "c5",
  "c6",
  "c7",
  "c8",
  "c9",
  "ca",
  "cb",
  "cc",
  "cd",
  "ce",
  "cf",
  "d0",
  "d1",
  "d2",
  "d3",
  "d4",
  "d5",
  "d6",
  "d7",
  "d8",
  "d9",
  "da",
  "db",
  "dc",
  "dd",
  "de",
  "df",
  "e0",
  "e1",
  "e2",
  "e3",
  "e4",
  "e5",
  "e6",
  "e7",
  "e8",
  "e9",
  "ea",
  "eb",
  "ec",
  "ed",
  "ee",
  "ef",
  "f0",
  "f1",
  "f2",
  "f3",
  "f4",
  "f5",
  "f6",
  "f7",
  "f8",
  "f9",
  "fa",
  "fb",
  "fc",
  "fd",
  "fe",
  "ff",
];
let _seed = 1234567;
const DEG2RAD = Math.PI / 180,
  RAD2DEG = 180 / Math.PI;
function generateUUID() {
  const r = (Math.random() * 4294967295) | 0,
    e = (Math.random() * 4294967295) | 0,
    i = (Math.random() * 4294967295) | 0,
    s = (Math.random() * 4294967295) | 0;
  return (
    _lut[r & 255] +
    _lut[(r >> 8) & 255] +
    _lut[(r >> 16) & 255] +
    _lut[(r >> 24) & 255] +
    "-" +
    _lut[e & 255] +
    _lut[(e >> 8) & 255] +
    "-" +
    _lut[((e >> 16) & 15) | 64] +
    _lut[(e >> 24) & 255] +
    "-" +
    _lut[(i & 63) | 128] +
    _lut[(i >> 8) & 255] +
    "-" +
    _lut[(i >> 16) & 255] +
    _lut[(i >> 24) & 255] +
    _lut[s & 255] +
    _lut[(s >> 8) & 255] +
    _lut[(s >> 16) & 255] +
    _lut[(s >> 24) & 255]
  ).toLowerCase();
}
function clamp(r, e, i) {
  return Math.max(e, Math.min(i, r));
}
function euclideanModulo(r, e) {
  return ((r % e) + e) % e;
}
function mapLinear(r, e, i, s, a) {
  return s + ((r - e) * (a - s)) / (i - e);
}
function inverseLerp(r, e, i) {
  return r !== e ? (i - r) / (e - r) : 0;
}
function lerp(r, e, i) {
  return (1 - i) * r + i * e;
}
function damp(r, e, i, s) {
  return lerp(r, e, 1 - Math.exp(-i * s));
}
function pingpong(r, e = 1) {
  return e - Math.abs(euclideanModulo(r, e * 2) - e);
}
function smoothstep(r, e, i) {
  return r <= e
    ? 0
    : r >= i
      ? 1
      : ((r = (r - e) / (i - e)), r * r * (3 - 2 * r));
}
function smootherstep(r, e, i) {
  return r <= e
    ? 0
    : r >= i
      ? 1
      : ((r = (r - e) / (i - e)), r * r * r * (r * (r * 6 - 15) + 10));
}
function randInt(r, e) {
  return r + Math.floor(Math.random() * (e - r + 1));
}
function randFloat(r, e) {
  return r + Math.random() * (e - r);
}
function randFloatSpread(r) {
  return r * (0.5 - Math.random());
}
function seededRandom(r) {
  r !== void 0 && (_seed = r);
  let e = (_seed += 1831565813);
  return (
    (e = Math.imul(e ^ (e >>> 15), e | 1)),
    (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
    ((e ^ (e >>> 14)) >>> 0) / 4294967296
  );
}
function degToRad(r) {
  return r * DEG2RAD;
}
function radToDeg(r) {
  return r * RAD2DEG;
}
function isPowerOfTwo(r) {
  return (r & (r - 1)) === 0 && r !== 0;
}
function ceilPowerOfTwo(r) {
  return Math.pow(2, Math.ceil(Math.log(r) / Math.LN2));
}
function floorPowerOfTwo(r) {
  return Math.pow(2, Math.floor(Math.log(r) / Math.LN2));
}
function setQuaternionFromProperEuler(r, e, i, s, a) {
  const o = Math.cos,
    l = Math.sin,
    c = o(i / 2),
    h = l(i / 2),
    d = o((e + s) / 2),
    p = l((e + s) / 2),
    f = o((e - s) / 2),
    _ = l((e - s) / 2),
    x = o((s - e) / 2),
    b = l((s - e) / 2);
  switch (a) {
    case "XYX":
      r.set(c * p, h * f, h * _, c * d);
      break;
    case "YZY":
      r.set(h * _, c * p, h * f, c * d);
      break;
    case "ZXZ":
      r.set(h * f, h * _, c * p, c * d);
      break;
    case "XZX":
      r.set(c * p, h * b, h * x, c * d);
      break;
    case "YXY":
      r.set(h * x, c * p, h * b, c * d);
      break;
    case "ZYZ":
      r.set(h * b, h * x, c * p, c * d);
      break;
    default:
      console.warn(
        "THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " +
          a,
      );
  }
}
function denormalize(r, e) {
  switch (e.constructor) {
    case Float32Array:
      return r;
    case Uint32Array:
      return r / 4294967295;
    case Uint16Array:
      return r / 65535;
    case Uint8Array:
      return r / 255;
    case Int32Array:
      return Math.max(r / 2147483647, -1);
    case Int16Array:
      return Math.max(r / 32767, -1);
    case Int8Array:
      return Math.max(r / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function normalize(r, e) {
  switch (e.constructor) {
    case Float32Array:
      return r;
    case Uint32Array:
      return Math.round(r * 4294967295);
    case Uint16Array:
      return Math.round(r * 65535);
    case Uint8Array:
      return Math.round(r * 255);
    case Int32Array:
      return Math.round(r * 2147483647);
    case Int16Array:
      return Math.round(r * 32767);
    case Int8Array:
      return Math.round(r * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
const MathUtils = {
  DEG2RAD,
  RAD2DEG,
  generateUUID,
  clamp,
  euclideanModulo,
  mapLinear,
  inverseLerp,
  lerp,
  damp,
  pingpong,
  smoothstep,
  smootherstep,
  randInt,
  randFloat,
  randFloatSpread,
  seededRandom,
  degToRad,
  radToDeg,
  isPowerOfTwo,
  ceilPowerOfTwo,
  floorPowerOfTwo,
  setQuaternionFromProperEuler,
  normalize,
  denormalize,
};
class Vector2 {
  constructor(e = 0, i = 0) {
    ((Vector2.prototype.isVector2 = !0), (this.x = e), (this.y = i));
  }
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  set(e, i) {
    return ((this.x = e), (this.y = i), this);
  }
  setScalar(e) {
    return ((this.x = e), (this.y = e), this);
  }
  setX(e) {
    return ((this.x = e), this);
  }
  setY(e) {
    return ((this.y = e), this);
  }
  setComponent(e, i) {
    switch (e) {
      case 0:
        this.x = i;
        break;
      case 1:
        this.y = i;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(e) {
    return ((this.x = e.x), (this.y = e.y), this);
  }
  add(e) {
    return ((this.x += e.x), (this.y += e.y), this);
  }
  addScalar(e) {
    return ((this.x += e), (this.y += e), this);
  }
  addVectors(e, i) {
    return ((this.x = e.x + i.x), (this.y = e.y + i.y), this);
  }
  addScaledVector(e, i) {
    return ((this.x += e.x * i), (this.y += e.y * i), this);
  }
  sub(e) {
    return ((this.x -= e.x), (this.y -= e.y), this);
  }
  subScalar(e) {
    return ((this.x -= e), (this.y -= e), this);
  }
  subVectors(e, i) {
    return ((this.x = e.x - i.x), (this.y = e.y - i.y), this);
  }
  multiply(e) {
    return ((this.x *= e.x), (this.y *= e.y), this);
  }
  multiplyScalar(e) {
    return ((this.x *= e), (this.y *= e), this);
  }
  divide(e) {
    return ((this.x /= e.x), (this.y /= e.y), this);
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  applyMatrix3(e) {
    const i = this.x,
      s = this.y,
      a = e.elements;
    return (
      (this.x = a[0] * i + a[3] * s + a[6]),
      (this.y = a[1] * i + a[4] * s + a[7]),
      this
    );
  }
  min(e) {
    return (
      (this.x = Math.min(this.x, e.x)),
      (this.y = Math.min(this.y, e.y)),
      this
    );
  }
  max(e) {
    return (
      (this.x = Math.max(this.x, e.x)),
      (this.y = Math.max(this.y, e.y)),
      this
    );
  }
  clamp(e, i) {
    return (
      (this.x = clamp(this.x, e.x, i.x)),
      (this.y = clamp(this.y, e.y, i.y)),
      this
    );
  }
  clampScalar(e, i) {
    return (
      (this.x = clamp(this.x, e, i)),
      (this.y = clamp(this.y, e, i)),
      this
    );
  }
  clampLength(e, i) {
    const s = this.length();
    return this.divideScalar(s || 1).multiplyScalar(clamp(s, e, i));
  }
  floor() {
    return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), this);
  }
  ceil() {
    return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), this);
  }
  round() {
    return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), this);
  }
  roundToZero() {
    return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), this);
  }
  negate() {
    return ((this.x = -this.x), (this.y = -this.y), this);
  }
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(e) {
    const i = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (i === 0) return Math.PI / 2;
    const s = this.dot(e) / i;
    return Math.acos(clamp(s, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const i = this.x - e.x,
      s = this.y - e.y;
    return i * i + s * s;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, i) {
    return (
      (this.x += (e.x - this.x) * i),
      (this.y += (e.y - this.y) * i),
      this
    );
  }
  lerpVectors(e, i, s) {
    return (
      (this.x = e.x + (i.x - e.x) * s),
      (this.y = e.y + (i.y - e.y) * s),
      this
    );
  }
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  fromArray(e, i = 0) {
    return ((this.x = e[i]), (this.y = e[i + 1]), this);
  }
  toArray(e = [], i = 0) {
    return ((e[i] = this.x), (e[i + 1] = this.y), e);
  }
  fromBufferAttribute(e, i) {
    return ((this.x = e.getX(i)), (this.y = e.getY(i)), this);
  }
  rotateAround(e, i) {
    const s = Math.cos(i),
      a = Math.sin(i),
      o = this.x - e.x,
      l = this.y - e.y;
    return (
      (this.x = o * s - l * a + e.x),
      (this.y = o * a + l * s + e.y),
      this
    );
  }
  random() {
    return ((this.x = Math.random()), (this.y = Math.random()), this);
  }
  *[Symbol.iterator]() {
    (yield this.x, yield this.y);
  }
}
class Quaternion {
  constructor(e = 0, i = 0, s = 0, a = 1) {
    ((this.isQuaternion = !0),
      (this._x = e),
      (this._y = i),
      (this._z = s),
      (this._w = a));
  }
  static slerpFlat(e, i, s, a, o, l, c) {
    let h = s[a + 0],
      d = s[a + 1],
      p = s[a + 2],
      f = s[a + 3];
    const _ = o[l + 0],
      x = o[l + 1],
      b = o[l + 2],
      T = o[l + 3];
    if (c === 0) {
      ((e[i + 0] = h), (e[i + 1] = d), (e[i + 2] = p), (e[i + 3] = f));
      return;
    }
    if (c === 1) {
      ((e[i + 0] = _), (e[i + 1] = x), (e[i + 2] = b), (e[i + 3] = T));
      return;
    }
    if (f !== T || h !== _ || d !== x || p !== b) {
      let M = 1 - c;
      const w = h * _ + d * x + p * b + f * T,
        D = w >= 0 ? 1 : -1,
        R = 1 - w * w;
      if (R > Number.EPSILON) {
        const U = Math.sqrt(R),
          O = Math.atan2(U, w * D);
        ((M = Math.sin(M * O) / U), (c = Math.sin(c * O) / U));
      }
      const P = c * D;
      if (
        ((h = h * M + _ * P),
        (d = d * M + x * P),
        (p = p * M + b * P),
        (f = f * M + T * P),
        M === 1 - c)
      ) {
        const U = 1 / Math.sqrt(h * h + d * d + p * p + f * f);
        ((h *= U), (d *= U), (p *= U), (f *= U));
      }
    }
    ((e[i] = h), (e[i + 1] = d), (e[i + 2] = p), (e[i + 3] = f));
  }
  static multiplyQuaternionsFlat(e, i, s, a, o, l) {
    const c = s[a],
      h = s[a + 1],
      d = s[a + 2],
      p = s[a + 3],
      f = o[l],
      _ = o[l + 1],
      x = o[l + 2],
      b = o[l + 3];
    return (
      (e[i] = c * b + p * f + h * x - d * _),
      (e[i + 1] = h * b + p * _ + d * f - c * x),
      (e[i + 2] = d * b + p * x + c * _ - h * f),
      (e[i + 3] = p * b - c * f - h * _ - d * x),
      e
    );
  }
  get x() {
    return this._x;
  }
  set x(e) {
    ((this._x = e), this._onChangeCallback());
  }
  get y() {
    return this._y;
  }
  set y(e) {
    ((this._y = e), this._onChangeCallback());
  }
  get z() {
    return this._z;
  }
  set z(e) {
    ((this._z = e), this._onChangeCallback());
  }
  get w() {
    return this._w;
  }
  set w(e) {
    ((this._w = e), this._onChangeCallback());
  }
  set(e, i, s, a) {
    return (
      (this._x = e),
      (this._y = i),
      (this._z = s),
      (this._w = a),
      this._onChangeCallback(),
      this
    );
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return (
      (this._x = e.x),
      (this._y = e.y),
      (this._z = e.z),
      (this._w = e.w),
      this._onChangeCallback(),
      this
    );
  }
  setFromEuler(e, i = !0) {
    const s = e._x,
      a = e._y,
      o = e._z,
      l = e._order,
      c = Math.cos,
      h = Math.sin,
      d = c(s / 2),
      p = c(a / 2),
      f = c(o / 2),
      _ = h(s / 2),
      x = h(a / 2),
      b = h(o / 2);
    switch (l) {
      case "XYZ":
        ((this._x = _ * p * f + d * x * b),
          (this._y = d * x * f - _ * p * b),
          (this._z = d * p * b + _ * x * f),
          (this._w = d * p * f - _ * x * b));
        break;
      case "YXZ":
        ((this._x = _ * p * f + d * x * b),
          (this._y = d * x * f - _ * p * b),
          (this._z = d * p * b - _ * x * f),
          (this._w = d * p * f + _ * x * b));
        break;
      case "ZXY":
        ((this._x = _ * p * f - d * x * b),
          (this._y = d * x * f + _ * p * b),
          (this._z = d * p * b + _ * x * f),
          (this._w = d * p * f - _ * x * b));
        break;
      case "ZYX":
        ((this._x = _ * p * f - d * x * b),
          (this._y = d * x * f + _ * p * b),
          (this._z = d * p * b - _ * x * f),
          (this._w = d * p * f + _ * x * b));
        break;
      case "YZX":
        ((this._x = _ * p * f + d * x * b),
          (this._y = d * x * f + _ * p * b),
          (this._z = d * p * b - _ * x * f),
          (this._w = d * p * f - _ * x * b));
        break;
      case "XZY":
        ((this._x = _ * p * f - d * x * b),
          (this._y = d * x * f - _ * p * b),
          (this._z = d * p * b + _ * x * f),
          (this._w = d * p * f + _ * x * b));
        break;
      default:
        console.warn(
          "THREE.Quaternion: .setFromEuler() encountered an unknown order: " +
            l,
        );
    }
    return (i === !0 && this._onChangeCallback(), this);
  }
  setFromAxisAngle(e, i) {
    const s = i / 2,
      a = Math.sin(s);
    return (
      (this._x = e.x * a),
      (this._y = e.y * a),
      (this._z = e.z * a),
      (this._w = Math.cos(s)),
      this._onChangeCallback(),
      this
    );
  }
  setFromRotationMatrix(e) {
    const i = e.elements,
      s = i[0],
      a = i[4],
      o = i[8],
      l = i[1],
      c = i[5],
      h = i[9],
      d = i[2],
      p = i[6],
      f = i[10],
      _ = s + c + f;
    if (_ > 0) {
      const x = 0.5 / Math.sqrt(_ + 1);
      ((this._w = 0.25 / x),
        (this._x = (p - h) * x),
        (this._y = (o - d) * x),
        (this._z = (l - a) * x));
    } else if (s > c && s > f) {
      const x = 2 * Math.sqrt(1 + s - c - f);
      ((this._w = (p - h) / x),
        (this._x = 0.25 * x),
        (this._y = (a + l) / x),
        (this._z = (o + d) / x));
    } else if (c > f) {
      const x = 2 * Math.sqrt(1 + c - s - f);
      ((this._w = (o - d) / x),
        (this._x = (a + l) / x),
        (this._y = 0.25 * x),
        (this._z = (h + p) / x));
    } else {
      const x = 2 * Math.sqrt(1 + f - s - c);
      ((this._w = (l - a) / x),
        (this._x = (o + d) / x),
        (this._y = (h + p) / x),
        (this._z = 0.25 * x));
    }
    return (this._onChangeCallback(), this);
  }
  setFromUnitVectors(e, i) {
    let s = e.dot(i) + 1;
    return (
      s < 1e-8
        ? ((s = 0),
          Math.abs(e.x) > Math.abs(e.z)
            ? ((this._x = -e.y), (this._y = e.x), (this._z = 0), (this._w = s))
            : ((this._x = 0), (this._y = -e.z), (this._z = e.y), (this._w = s)))
        : ((this._x = e.y * i.z - e.z * i.y),
          (this._y = e.z * i.x - e.x * i.z),
          (this._z = e.x * i.y - e.y * i.x),
          (this._w = s)),
      this.normalize()
    );
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(clamp(this.dot(e), -1, 1)));
  }
  rotateTowards(e, i) {
    const s = this.angleTo(e);
    if (s === 0) return this;
    const a = Math.min(1, i / s);
    return (this.slerp(e, a), this);
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return (
      (this._x *= -1),
      (this._y *= -1),
      (this._z *= -1),
      this._onChangeCallback(),
      this
    );
  }
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  lengthSq() {
    return (
      this._x * this._x +
      this._y * this._y +
      this._z * this._z +
      this._w * this._w
    );
  }
  length() {
    return Math.sqrt(
      this._x * this._x +
        this._y * this._y +
        this._z * this._z +
        this._w * this._w,
    );
  }
  normalize() {
    let e = this.length();
    return (
      e === 0
        ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
        : ((e = 1 / e),
          (this._x = this._x * e),
          (this._y = this._y * e),
          (this._z = this._z * e),
          (this._w = this._w * e)),
      this._onChangeCallback(),
      this
    );
  }
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  multiplyQuaternions(e, i) {
    const s = e._x,
      a = e._y,
      o = e._z,
      l = e._w,
      c = i._x,
      h = i._y,
      d = i._z,
      p = i._w;
    return (
      (this._x = s * p + l * c + a * d - o * h),
      (this._y = a * p + l * h + o * c - s * d),
      (this._z = o * p + l * d + s * h - a * c),
      (this._w = l * p - s * c - a * h - o * d),
      this._onChangeCallback(),
      this
    );
  }
  slerp(e, i) {
    if (i === 0) return this;
    if (i === 1) return this.copy(e);
    const s = this._x,
      a = this._y,
      o = this._z,
      l = this._w;
    let c = l * e._w + s * e._x + a * e._y + o * e._z;
    if (
      (c < 0
        ? ((this._w = -e._w),
          (this._x = -e._x),
          (this._y = -e._y),
          (this._z = -e._z),
          (c = -c))
        : this.copy(e),
      c >= 1)
    )
      return ((this._w = l), (this._x = s), (this._y = a), (this._z = o), this);
    const h = 1 - c * c;
    if (h <= Number.EPSILON) {
      const x = 1 - i;
      return (
        (this._w = x * l + i * this._w),
        (this._x = x * s + i * this._x),
        (this._y = x * a + i * this._y),
        (this._z = x * o + i * this._z),
        this.normalize(),
        this
      );
    }
    const d = Math.sqrt(h),
      p = Math.atan2(d, c),
      f = Math.sin((1 - i) * p) / d,
      _ = Math.sin(i * p) / d;
    return (
      (this._w = l * f + this._w * _),
      (this._x = s * f + this._x * _),
      (this._y = a * f + this._y * _),
      (this._z = o * f + this._z * _),
      this._onChangeCallback(),
      this
    );
  }
  slerpQuaternions(e, i, s) {
    return this.copy(e).slerp(i, s);
  }
  random() {
    const e = 2 * Math.PI * Math.random(),
      i = 2 * Math.PI * Math.random(),
      s = Math.random(),
      a = Math.sqrt(1 - s),
      o = Math.sqrt(s);
    return this.set(
      a * Math.sin(e),
      a * Math.cos(e),
      o * Math.sin(i),
      o * Math.cos(i),
    );
  }
  equals(e) {
    return (
      e._x === this._x &&
      e._y === this._y &&
      e._z === this._z &&
      e._w === this._w
    );
  }
  fromArray(e, i = 0) {
    return (
      (this._x = e[i]),
      (this._y = e[i + 1]),
      (this._z = e[i + 2]),
      (this._w = e[i + 3]),
      this._onChangeCallback(),
      this
    );
  }
  toArray(e = [], i = 0) {
    return (
      (e[i] = this._x),
      (e[i + 1] = this._y),
      (e[i + 2] = this._z),
      (e[i + 3] = this._w),
      e
    );
  }
  fromBufferAttribute(e, i) {
    return (
      (this._x = e.getX(i)),
      (this._y = e.getY(i)),
      (this._z = e.getZ(i)),
      (this._w = e.getW(i)),
      this._onChangeCallback(),
      this
    );
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return ((this._onChangeCallback = e), this);
  }
  _onChangeCallback() {}
  *[Symbol.iterator]() {
    (yield this._x, yield this._y, yield this._z, yield this._w);
  }
}
class Vector3 {
  constructor(e = 0, i = 0, s = 0) {
    ((Vector3.prototype.isVector3 = !0),
      (this.x = e),
      (this.y = i),
      (this.z = s));
  }
  set(e, i, s) {
    return (
      s === void 0 && (s = this.z),
      (this.x = e),
      (this.y = i),
      (this.z = s),
      this
    );
  }
  setScalar(e) {
    return ((this.x = e), (this.y = e), (this.z = e), this);
  }
  setX(e) {
    return ((this.x = e), this);
  }
  setY(e) {
    return ((this.y = e), this);
  }
  setZ(e) {
    return ((this.z = e), this);
  }
  setComponent(e, i) {
    switch (e) {
      case 0:
        this.x = i;
        break;
      case 1:
        this.y = i;
        break;
      case 2:
        this.z = i;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(e) {
    return ((this.x = e.x), (this.y = e.y), (this.z = e.z), this);
  }
  add(e) {
    return ((this.x += e.x), (this.y += e.y), (this.z += e.z), this);
  }
  addScalar(e) {
    return ((this.x += e), (this.y += e), (this.z += e), this);
  }
  addVectors(e, i) {
    return (
      (this.x = e.x + i.x),
      (this.y = e.y + i.y),
      (this.z = e.z + i.z),
      this
    );
  }
  addScaledVector(e, i) {
    return (
      (this.x += e.x * i),
      (this.y += e.y * i),
      (this.z += e.z * i),
      this
    );
  }
  sub(e) {
    return ((this.x -= e.x), (this.y -= e.y), (this.z -= e.z), this);
  }
  subScalar(e) {
    return ((this.x -= e), (this.y -= e), (this.z -= e), this);
  }
  subVectors(e, i) {
    return (
      (this.x = e.x - i.x),
      (this.y = e.y - i.y),
      (this.z = e.z - i.z),
      this
    );
  }
  multiply(e) {
    return ((this.x *= e.x), (this.y *= e.y), (this.z *= e.z), this);
  }
  multiplyScalar(e) {
    return ((this.x *= e), (this.y *= e), (this.z *= e), this);
  }
  multiplyVectors(e, i) {
    return (
      (this.x = e.x * i.x),
      (this.y = e.y * i.y),
      (this.z = e.z * i.z),
      this
    );
  }
  applyEuler(e) {
    return this.applyQuaternion(_quaternion$4.setFromEuler(e));
  }
  applyAxisAngle(e, i) {
    return this.applyQuaternion(_quaternion$4.setFromAxisAngle(e, i));
  }
  applyMatrix3(e) {
    const i = this.x,
      s = this.y,
      a = this.z,
      o = e.elements;
    return (
      (this.x = o[0] * i + o[3] * s + o[6] * a),
      (this.y = o[1] * i + o[4] * s + o[7] * a),
      (this.z = o[2] * i + o[5] * s + o[8] * a),
      this
    );
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    const i = this.x,
      s = this.y,
      a = this.z,
      o = e.elements,
      l = 1 / (o[3] * i + o[7] * s + o[11] * a + o[15]);
    return (
      (this.x = (o[0] * i + o[4] * s + o[8] * a + o[12]) * l),
      (this.y = (o[1] * i + o[5] * s + o[9] * a + o[13]) * l),
      (this.z = (o[2] * i + o[6] * s + o[10] * a + o[14]) * l),
      this
    );
  }
  applyQuaternion(e) {
    const i = this.x,
      s = this.y,
      a = this.z,
      o = e.x,
      l = e.y,
      c = e.z,
      h = e.w,
      d = 2 * (l * a - c * s),
      p = 2 * (c * i - o * a),
      f = 2 * (o * s - l * i);
    return (
      (this.x = i + h * d + l * f - c * p),
      (this.y = s + h * p + c * d - o * f),
      (this.z = a + h * f + o * p - l * d),
      this
    );
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(
      e.projectionMatrix,
    );
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(
      e.matrixWorld,
    );
  }
  transformDirection(e) {
    const i = this.x,
      s = this.y,
      a = this.z,
      o = e.elements;
    return (
      (this.x = o[0] * i + o[4] * s + o[8] * a),
      (this.y = o[1] * i + o[5] * s + o[9] * a),
      (this.z = o[2] * i + o[6] * s + o[10] * a),
      this.normalize()
    );
  }
  divide(e) {
    return ((this.x /= e.x), (this.y /= e.y), (this.z /= e.z), this);
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  min(e) {
    return (
      (this.x = Math.min(this.x, e.x)),
      (this.y = Math.min(this.y, e.y)),
      (this.z = Math.min(this.z, e.z)),
      this
    );
  }
  max(e) {
    return (
      (this.x = Math.max(this.x, e.x)),
      (this.y = Math.max(this.y, e.y)),
      (this.z = Math.max(this.z, e.z)),
      this
    );
  }
  clamp(e, i) {
    return (
      (this.x = clamp(this.x, e.x, i.x)),
      (this.y = clamp(this.y, e.y, i.y)),
      (this.z = clamp(this.z, e.z, i.z)),
      this
    );
  }
  clampScalar(e, i) {
    return (
      (this.x = clamp(this.x, e, i)),
      (this.y = clamp(this.y, e, i)),
      (this.z = clamp(this.z, e, i)),
      this
    );
  }
  clampLength(e, i) {
    const s = this.length();
    return this.divideScalar(s || 1).multiplyScalar(clamp(s, e, i));
  }
  floor() {
    return (
      (this.x = Math.floor(this.x)),
      (this.y = Math.floor(this.y)),
      (this.z = Math.floor(this.z)),
      this
    );
  }
  ceil() {
    return (
      (this.x = Math.ceil(this.x)),
      (this.y = Math.ceil(this.y)),
      (this.z = Math.ceil(this.z)),
      this
    );
  }
  round() {
    return (
      (this.x = Math.round(this.x)),
      (this.y = Math.round(this.y)),
      (this.z = Math.round(this.z)),
      this
    );
  }
  roundToZero() {
    return (
      (this.x = Math.trunc(this.x)),
      (this.y = Math.trunc(this.y)),
      (this.z = Math.trunc(this.z)),
      this
    );
  }
  negate() {
    return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), this);
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, i) {
    return (
      (this.x += (e.x - this.x) * i),
      (this.y += (e.y - this.y) * i),
      (this.z += (e.z - this.z) * i),
      this
    );
  }
  lerpVectors(e, i, s) {
    return (
      (this.x = e.x + (i.x - e.x) * s),
      (this.y = e.y + (i.y - e.y) * s),
      (this.z = e.z + (i.z - e.z) * s),
      this
    );
  }
  cross(e) {
    return this.crossVectors(this, e);
  }
  crossVectors(e, i) {
    const s = e.x,
      a = e.y,
      o = e.z,
      l = i.x,
      c = i.y,
      h = i.z;
    return (
      (this.x = a * h - o * c),
      (this.y = o * l - s * h),
      (this.z = s * c - a * l),
      this
    );
  }
  projectOnVector(e) {
    const i = e.lengthSq();
    if (i === 0) return this.set(0, 0, 0);
    const s = e.dot(this) / i;
    return this.copy(e).multiplyScalar(s);
  }
  projectOnPlane(e) {
    return (_vector$c.copy(this).projectOnVector(e), this.sub(_vector$c));
  }
  reflect(e) {
    return this.sub(_vector$c.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    const i = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (i === 0) return Math.PI / 2;
    const s = this.dot(e) / i;
    return Math.acos(clamp(s, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const i = this.x - e.x,
      s = this.y - e.y,
      a = this.z - e.z;
    return i * i + s * s + a * a;
  }
  manhattanDistanceTo(e) {
    return (
      Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z)
    );
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, i, s) {
    const a = Math.sin(i) * e;
    return (
      (this.x = a * Math.sin(s)),
      (this.y = Math.cos(i) * e),
      (this.z = a * Math.cos(s)),
      this
    );
  }
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  setFromCylindricalCoords(e, i, s) {
    return (
      (this.x = e * Math.sin(i)),
      (this.y = s),
      (this.z = e * Math.cos(i)),
      this
    );
  }
  setFromMatrixPosition(e) {
    const i = e.elements;
    return ((this.x = i[12]), (this.y = i[13]), (this.z = i[14]), this);
  }
  setFromMatrixScale(e) {
    const i = this.setFromMatrixColumn(e, 0).length(),
      s = this.setFromMatrixColumn(e, 1).length(),
      a = this.setFromMatrixColumn(e, 2).length();
    return ((this.x = i), (this.y = s), (this.z = a), this);
  }
  setFromMatrixColumn(e, i) {
    return this.fromArray(e.elements, i * 4);
  }
  setFromMatrix3Column(e, i) {
    return this.fromArray(e.elements, i * 3);
  }
  setFromEuler(e) {
    return ((this.x = e._x), (this.y = e._y), (this.z = e._z), this);
  }
  setFromColor(e) {
    return ((this.x = e.r), (this.y = e.g), (this.z = e.b), this);
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  fromArray(e, i = 0) {
    return ((this.x = e[i]), (this.y = e[i + 1]), (this.z = e[i + 2]), this);
  }
  toArray(e = [], i = 0) {
    return ((e[i] = this.x), (e[i + 1] = this.y), (e[i + 2] = this.z), e);
  }
  fromBufferAttribute(e, i) {
    return (
      (this.x = e.getX(i)),
      (this.y = e.getY(i)),
      (this.z = e.getZ(i)),
      this
    );
  }
  random() {
    return (
      (this.x = Math.random()),
      (this.y = Math.random()),
      (this.z = Math.random()),
      this
    );
  }
  randomDirection() {
    const e = Math.random() * Math.PI * 2,
      i = Math.random() * 2 - 1,
      s = Math.sqrt(1 - i * i);
    return (
      (this.x = s * Math.cos(e)),
      (this.y = i),
      (this.z = s * Math.sin(e)),
      this
    );
  }
  *[Symbol.iterator]() {
    (yield this.x, yield this.y, yield this.z);
  }
}
const _vector$c = new Vector3(),
  _quaternion$4 = new Quaternion();
class Matrix3 {
  constructor(e, i, s, a, o, l, c, h, d) {
    ((Matrix3.prototype.isMatrix3 = !0),
      (this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]),
      e !== void 0 && this.set(e, i, s, a, o, l, c, h, d));
  }
  set(e, i, s, a, o, l, c, h, d) {
    const p = this.elements;
    return (
      (p[0] = e),
      (p[1] = a),
      (p[2] = c),
      (p[3] = i),
      (p[4] = o),
      (p[5] = h),
      (p[6] = s),
      (p[7] = l),
      (p[8] = d),
      this
    );
  }
  identity() {
    return (this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this);
  }
  copy(e) {
    const i = this.elements,
      s = e.elements;
    return (
      (i[0] = s[0]),
      (i[1] = s[1]),
      (i[2] = s[2]),
      (i[3] = s[3]),
      (i[4] = s[4]),
      (i[5] = s[5]),
      (i[6] = s[6]),
      (i[7] = s[7]),
      (i[8] = s[8]),
      this
    );
  }
  extractBasis(e, i, s) {
    return (
      e.setFromMatrix3Column(this, 0),
      i.setFromMatrix3Column(this, 1),
      s.setFromMatrix3Column(this, 2),
      this
    );
  }
  setFromMatrix4(e) {
    const i = e.elements;
    return (
      this.set(i[0], i[4], i[8], i[1], i[5], i[9], i[2], i[6], i[10]),
      this
    );
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, i) {
    const s = e.elements,
      a = i.elements,
      o = this.elements,
      l = s[0],
      c = s[3],
      h = s[6],
      d = s[1],
      p = s[4],
      f = s[7],
      _ = s[2],
      x = s[5],
      b = s[8],
      T = a[0],
      M = a[3],
      w = a[6],
      D = a[1],
      R = a[4],
      P = a[7],
      U = a[2],
      O = a[5],
      N = a[8];
    return (
      (o[0] = l * T + c * D + h * U),
      (o[3] = l * M + c * R + h * O),
      (o[6] = l * w + c * P + h * N),
      (o[1] = d * T + p * D + f * U),
      (o[4] = d * M + p * R + f * O),
      (o[7] = d * w + p * P + f * N),
      (o[2] = _ * T + x * D + b * U),
      (o[5] = _ * M + x * R + b * O),
      (o[8] = _ * w + x * P + b * N),
      this
    );
  }
  multiplyScalar(e) {
    const i = this.elements;
    return (
      (i[0] *= e),
      (i[3] *= e),
      (i[6] *= e),
      (i[1] *= e),
      (i[4] *= e),
      (i[7] *= e),
      (i[2] *= e),
      (i[5] *= e),
      (i[8] *= e),
      this
    );
  }
  determinant() {
    const e = this.elements,
      i = e[0],
      s = e[1],
      a = e[2],
      o = e[3],
      l = e[4],
      c = e[5],
      h = e[6],
      d = e[7],
      p = e[8];
    return (
      i * l * p - i * c * d - s * o * p + s * c * h + a * o * d - a * l * h
    );
  }
  invert() {
    const e = this.elements,
      i = e[0],
      s = e[1],
      a = e[2],
      o = e[3],
      l = e[4],
      c = e[5],
      h = e[6],
      d = e[7],
      p = e[8],
      f = p * l - c * d,
      _ = c * h - p * o,
      x = d * o - l * h,
      b = i * f + s * _ + a * x;
    if (b === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const T = 1 / b;
    return (
      (e[0] = f * T),
      (e[1] = (a * d - p * s) * T),
      (e[2] = (c * s - a * l) * T),
      (e[3] = _ * T),
      (e[4] = (p * i - a * h) * T),
      (e[5] = (a * o - c * i) * T),
      (e[6] = x * T),
      (e[7] = (s * h - d * i) * T),
      (e[8] = (l * i - s * o) * T),
      this
    );
  }
  transpose() {
    let e;
    const i = this.elements;
    return (
      (e = i[1]),
      (i[1] = i[3]),
      (i[3] = e),
      (e = i[2]),
      (i[2] = i[6]),
      (i[6] = e),
      (e = i[5]),
      (i[5] = i[7]),
      (i[7] = e),
      this
    );
  }
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  transposeIntoArray(e) {
    const i = this.elements;
    return (
      (e[0] = i[0]),
      (e[1] = i[3]),
      (e[2] = i[6]),
      (e[3] = i[1]),
      (e[4] = i[4]),
      (e[5] = i[7]),
      (e[6] = i[2]),
      (e[7] = i[5]),
      (e[8] = i[8]),
      this
    );
  }
  setUvTransform(e, i, s, a, o, l, c) {
    const h = Math.cos(o),
      d = Math.sin(o);
    return (
      this.set(
        s * h,
        s * d,
        -s * (h * l + d * c) + l + e,
        -a * d,
        a * h,
        -a * (-d * l + h * c) + c + i,
        0,
        0,
        1,
      ),
      this
    );
  }
  scale(e, i) {
    return (this.premultiply(_m3.makeScale(e, i)), this);
  }
  rotate(e) {
    return (this.premultiply(_m3.makeRotation(-e)), this);
  }
  translate(e, i) {
    return (this.premultiply(_m3.makeTranslation(e, i)), this);
  }
  makeTranslation(e, i) {
    return (
      e.isVector2
        ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1)
        : this.set(1, 0, e, 0, 1, i, 0, 0, 1),
      this
    );
  }
  makeRotation(e) {
    const i = Math.cos(e),
      s = Math.sin(e);
    return (this.set(i, -s, 0, s, i, 0, 0, 0, 1), this);
  }
  makeScale(e, i) {
    return (this.set(e, 0, 0, 0, i, 0, 0, 0, 1), this);
  }
  equals(e) {
    const i = this.elements,
      s = e.elements;
    for (let a = 0; a < 9; a++) if (i[a] !== s[a]) return !1;
    return !0;
  }
  fromArray(e, i = 0) {
    for (let s = 0; s < 9; s++) this.elements[s] = e[s + i];
    return this;
  }
  toArray(e = [], i = 0) {
    const s = this.elements;
    return (
      (e[i] = s[0]),
      (e[i + 1] = s[1]),
      (e[i + 2] = s[2]),
      (e[i + 3] = s[3]),
      (e[i + 4] = s[4]),
      (e[i + 5] = s[5]),
      (e[i + 6] = s[6]),
      (e[i + 7] = s[7]),
      (e[i + 8] = s[8]),
      e
    );
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const _m3 = new Matrix3();
function arrayNeedsUint32(r) {
  for (let e = r.length - 1; e >= 0; --e) if (r[e] >= 65535) return !0;
  return !1;
}
const TYPED_ARRAYS = {
  Int8Array,
  Uint8Array,
  Uint8ClampedArray,
  Int16Array,
  Uint16Array,
  Int32Array,
  Uint32Array,
  Float32Array,
  Float64Array,
};
function getTypedArray(r, e) {
  return new TYPED_ARRAYS[r](e);
}
function createElementNS(r) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", r);
}
function createCanvasElement() {
  const r = createElementNS("canvas");
  return ((r.style.display = "block"), r);
}
const _cache = {};
function warnOnce(r) {
  r in _cache || ((_cache[r] = !0), console.warn(r));
}
function probeAsync(r, e, i) {
  return new Promise(function (s, a) {
    function o() {
      switch (r.clientWaitSync(e, r.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case r.WAIT_FAILED:
          a();
          break;
        case r.TIMEOUT_EXPIRED:
          setTimeout(o, i);
          break;
        default:
          s();
      }
    }
    setTimeout(o, i);
  });
}
const LINEAR_REC709_TO_XYZ = new Matrix3().set(
    0.4123908,
    0.3575843,
    0.1804808,
    0.212639,
    0.7151687,
    0.0721923,
    0.0193308,
    0.1191948,
    0.9505322,
  ),
  XYZ_TO_LINEAR_REC709 = new Matrix3().set(
    3.2409699,
    -1.5373832,
    -0.4986108,
    -0.9692436,
    1.8759675,
    0.0415551,
    0.0556301,
    -0.203977,
    1.0569715,
  );
function createColorManagement() {
  const r = {
      enabled: !0,
      workingColorSpace: LinearSRGBColorSpace,
      spaces: {},
      convert: function (a, o, l) {
        return (
          this.enabled === !1 ||
            o === l ||
            !o ||
            !l ||
            (this.spaces[o].transfer === SRGBTransfer &&
              ((a.r = SRGBToLinear(a.r)),
              (a.g = SRGBToLinear(a.g)),
              (a.b = SRGBToLinear(a.b))),
            this.spaces[o].primaries !== this.spaces[l].primaries &&
              (a.applyMatrix3(this.spaces[o].toXYZ),
              a.applyMatrix3(this.spaces[l].fromXYZ)),
            this.spaces[l].transfer === SRGBTransfer &&
              ((a.r = LinearToSRGB(a.r)),
              (a.g = LinearToSRGB(a.g)),
              (a.b = LinearToSRGB(a.b)))),
          a
        );
      },
      workingToColorSpace: function (a, o) {
        return this.convert(a, this.workingColorSpace, o);
      },
      colorSpaceToWorking: function (a, o) {
        return this.convert(a, o, this.workingColorSpace);
      },
      getPrimaries: function (a) {
        return this.spaces[a].primaries;
      },
      getTransfer: function (a) {
        return a === NoColorSpace ? LinearTransfer : this.spaces[a].transfer;
      },
      getToneMappingMode: function (a) {
        return (
          this.spaces[a].outputColorSpaceConfig.toneMappingMode || "standard"
        );
      },
      getLuminanceCoefficients: function (a, o = this.workingColorSpace) {
        return a.fromArray(this.spaces[o].luminanceCoefficients);
      },
      define: function (a) {
        Object.assign(this.spaces, a);
      },
      _getMatrix: function (a, o, l) {
        return a.copy(this.spaces[o].toXYZ).multiply(this.spaces[l].fromXYZ);
      },
      _getDrawingBufferColorSpace: function (a) {
        return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace;
      },
      _getUnpackColorSpace: function (a = this.workingColorSpace) {
        return this.spaces[a].workingColorSpaceConfig.unpackColorSpace;
      },
      fromWorkingColorSpace: function (a, o) {
        return (
          warnOnce(
            "THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().",
          ),
          r.workingToColorSpace(a, o)
        );
      },
      toWorkingColorSpace: function (a, o) {
        return (
          warnOnce(
            "THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().",
          ),
          r.colorSpaceToWorking(a, o)
        );
      },
    },
    e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
    i = [0.2126, 0.7152, 0.0722],
    s = [0.3127, 0.329];
  return (
    r.define({
      [LinearSRGBColorSpace]: {
        primaries: e,
        whitePoint: s,
        transfer: LinearTransfer,
        toXYZ: LINEAR_REC709_TO_XYZ,
        fromXYZ: XYZ_TO_LINEAR_REC709,
        luminanceCoefficients: i,
        workingColorSpaceConfig: { unpackColorSpace: SRGBColorSpace },
        outputColorSpaceConfig: { drawingBufferColorSpace: SRGBColorSpace },
      },
      [SRGBColorSpace]: {
        primaries: e,
        whitePoint: s,
        transfer: SRGBTransfer,
        toXYZ: LINEAR_REC709_TO_XYZ,
        fromXYZ: XYZ_TO_LINEAR_REC709,
        luminanceCoefficients: i,
        outputColorSpaceConfig: { drawingBufferColorSpace: SRGBColorSpace },
      },
    }),
    r
  );
}
const ColorManagement = createColorManagement();
function SRGBToLinear(r) {
  return r < 0.04045
    ? r * 0.0773993808
    : Math.pow(r * 0.9478672986 + 0.0521327014, 2.4);
}
function LinearToSRGB(r) {
  return r < 0.0031308 ? r * 12.92 : 1.055 * Math.pow(r, 0.41666) - 0.055;
}
let _canvas;
class ImageUtils {
  static getDataURL(e, i = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
    let s;
    if (e instanceof HTMLCanvasElement) s = e;
    else {
      (_canvas === void 0 && (_canvas = createElementNS("canvas")),
        (_canvas.width = e.width),
        (_canvas.height = e.height));
      const a = _canvas.getContext("2d");
      (e instanceof ImageData
        ? a.putImageData(e, 0, 0)
        : a.drawImage(e, 0, 0, e.width, e.height),
        (s = _canvas));
    }
    return s.toDataURL(i);
  }
  static sRGBToLinear(e) {
    if (
      (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement) ||
      (typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement) ||
      (typeof ImageBitmap < "u" && e instanceof ImageBitmap)
    ) {
      const i = createElementNS("canvas");
      ((i.width = e.width), (i.height = e.height));
      const s = i.getContext("2d");
      s.drawImage(e, 0, 0, e.width, e.height);
      const a = s.getImageData(0, 0, e.width, e.height),
        o = a.data;
      for (let l = 0; l < o.length; l++) o[l] = SRGBToLinear(o[l] / 255) * 255;
      return (s.putImageData(a, 0, 0), i);
    } else if (e.data) {
      const i = e.data.slice(0);
      for (let s = 0; s < i.length; s++)
        i instanceof Uint8Array || i instanceof Uint8ClampedArray
          ? (i[s] = Math.floor(SRGBToLinear(i[s] / 255) * 255))
          : (i[s] = SRGBToLinear(i[s]));
      return { data: i, width: e.width, height: e.height };
    } else
      return (
        console.warn(
          "THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.",
        ),
        e
      );
  }
}
let _sourceId = 0;
class Source {
  constructor(e = null) {
    ((this.isSource = !0),
      Object.defineProperty(this, "id", { value: _sourceId++ }),
      (this.uuid = generateUUID()),
      (this.data = e),
      (this.dataReady = !0),
      (this.version = 0));
  }
  getSize(e) {
    const i = this.data;
    return (
      typeof HTMLVideoElement < "u" && i instanceof HTMLVideoElement
        ? e.set(i.videoWidth, i.videoHeight, 0)
        : i instanceof VideoFrame
          ? e.set(i.displayHeight, i.displayWidth, 0)
          : i !== null
            ? e.set(i.width, i.height, i.depth || 0)
            : e.set(0, 0, 0),
      e
    );
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  toJSON(e) {
    const i = e === void 0 || typeof e == "string";
    if (!i && e.images[this.uuid] !== void 0) return e.images[this.uuid];
    const s = { uuid: this.uuid, url: "" },
      a = this.data;
    if (a !== null) {
      let o;
      if (Array.isArray(a)) {
        o = [];
        for (let l = 0, c = a.length; l < c; l++)
          a[l].isDataTexture
            ? o.push(serializeImage(a[l].image))
            : o.push(serializeImage(a[l]));
      } else o = serializeImage(a);
      s.url = o;
    }
    return (i || (e.images[this.uuid] = s), s);
  }
}
function serializeImage(r) {
  return (typeof HTMLImageElement < "u" && r instanceof HTMLImageElement) ||
    (typeof HTMLCanvasElement < "u" && r instanceof HTMLCanvasElement) ||
    (typeof ImageBitmap < "u" && r instanceof ImageBitmap)
    ? ImageUtils.getDataURL(r)
    : r.data
      ? {
          data: Array.from(r.data),
          width: r.width,
          height: r.height,
          type: r.data.constructor.name,
        }
      : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let _textureId = 0;
const _tempVec3 = new Vector3();
class Texture extends EventDispatcher {
  constructor(
    e = Texture.DEFAULT_IMAGE,
    i = Texture.DEFAULT_MAPPING,
    s = ClampToEdgeWrapping,
    a = ClampToEdgeWrapping,
    o = LinearFilter,
    l = LinearMipmapLinearFilter,
    c = RGBAFormat,
    h = UnsignedByteType,
    d = Texture.DEFAULT_ANISOTROPY,
    p = NoColorSpace,
  ) {
    (super(),
      (this.isTexture = !0),
      Object.defineProperty(this, "id", { value: _textureId++ }),
      (this.uuid = generateUUID()),
      (this.name = ""),
      (this.source = new Source(e)),
      (this.mipmaps = []),
      (this.mapping = i),
      (this.channel = 0),
      (this.wrapS = s),
      (this.wrapT = a),
      (this.magFilter = o),
      (this.minFilter = l),
      (this.anisotropy = d),
      (this.format = c),
      (this.internalFormat = null),
      (this.type = h),
      (this.offset = new Vector2(0, 0)),
      (this.repeat = new Vector2(1, 1)),
      (this.center = new Vector2(0, 0)),
      (this.rotation = 0),
      (this.matrixAutoUpdate = !0),
      (this.matrix = new Matrix3()),
      (this.generateMipmaps = !0),
      (this.premultiplyAlpha = !1),
      (this.flipY = !0),
      (this.unpackAlignment = 4),
      (this.colorSpace = p),
      (this.userData = {}),
      (this.updateRanges = []),
      (this.version = 0),
      (this.onUpdate = null),
      (this.renderTarget = null),
      (this.isRenderTargetTexture = !1),
      (this.isArrayTexture = !!(e && e.depth && e.depth > 1)),
      (this.pmremVersion = 0));
  }
  get width() {
    return this.source.getSize(_tempVec3).x;
  }
  get height() {
    return this.source.getSize(_tempVec3).y;
  }
  get depth() {
    return this.source.getSize(_tempVec3).z;
  }
  get image() {
    return this.source.data;
  }
  set image(e = null) {
    this.source.data = e;
  }
  updateMatrix() {
    this.matrix.setUvTransform(
      this.offset.x,
      this.offset.y,
      this.repeat.x,
      this.repeat.y,
      this.rotation,
      this.center.x,
      this.center.y,
    );
  }
  addUpdateRange(e, i) {
    this.updateRanges.push({ start: e, count: i });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return (
      (this.name = e.name),
      (this.source = e.source),
      (this.mipmaps = e.mipmaps.slice(0)),
      (this.mapping = e.mapping),
      (this.channel = e.channel),
      (this.wrapS = e.wrapS),
      (this.wrapT = e.wrapT),
      (this.magFilter = e.magFilter),
      (this.minFilter = e.minFilter),
      (this.anisotropy = e.anisotropy),
      (this.format = e.format),
      (this.internalFormat = e.internalFormat),
      (this.type = e.type),
      this.offset.copy(e.offset),
      this.repeat.copy(e.repeat),
      this.center.copy(e.center),
      (this.rotation = e.rotation),
      (this.matrixAutoUpdate = e.matrixAutoUpdate),
      this.matrix.copy(e.matrix),
      (this.generateMipmaps = e.generateMipmaps),
      (this.premultiplyAlpha = e.premultiplyAlpha),
      (this.flipY = e.flipY),
      (this.unpackAlignment = e.unpackAlignment),
      (this.colorSpace = e.colorSpace),
      (this.renderTarget = e.renderTarget),
      (this.isRenderTargetTexture = e.isRenderTargetTexture),
      (this.isArrayTexture = e.isArrayTexture),
      (this.userData = JSON.parse(JSON.stringify(e.userData))),
      (this.needsUpdate = !0),
      this
    );
  }
  setValues(e) {
    for (const i in e) {
      const s = e[i];
      if (s === void 0) {
        console.warn(
          `THREE.Texture.setValues(): parameter '${i}' has value of undefined.`,
        );
        continue;
      }
      const a = this[i];
      if (a === void 0) {
        console.warn(
          `THREE.Texture.setValues(): property '${i}' does not exist.`,
        );
        continue;
      }
      (a && s && a.isVector2 && s.isVector2) ||
      (a && s && a.isVector3 && s.isVector3) ||
      (a && s && a.isMatrix3 && s.isMatrix3)
        ? a.copy(s)
        : (this[i] = s);
    }
  }
  toJSON(e) {
    const i = e === void 0 || typeof e == "string";
    if (!i && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
    const s = {
      metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(e).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment,
    };
    return (
      Object.keys(this.userData).length > 0 && (s.userData = this.userData),
      i || (e.textures[this.uuid] = s),
      s
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(e) {
    if (this.mapping !== UVMapping) return e;
    if ((e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1))
      switch (this.wrapS) {
        case RepeatWrapping:
          e.x = e.x - Math.floor(e.x);
          break;
        case ClampToEdgeWrapping:
          e.x = e.x < 0 ? 0 : 1;
          break;
        case MirroredRepeatWrapping:
          Math.abs(Math.floor(e.x) % 2) === 1
            ? (e.x = Math.ceil(e.x) - e.x)
            : (e.x = e.x - Math.floor(e.x));
          break;
      }
    if (e.y < 0 || e.y > 1)
      switch (this.wrapT) {
        case RepeatWrapping:
          e.y = e.y - Math.floor(e.y);
          break;
        case ClampToEdgeWrapping:
          e.y = e.y < 0 ? 0 : 1;
          break;
        case MirroredRepeatWrapping:
          Math.abs(Math.floor(e.y) % 2) === 1
            ? (e.y = Math.ceil(e.y) - e.y)
            : (e.y = e.y - Math.floor(e.y));
          break;
      }
    return (this.flipY && (e.y = 1 - e.y), e);
  }
  set needsUpdate(e) {
    e === !0 && (this.version++, (this.source.needsUpdate = !0));
  }
  set needsPMREMUpdate(e) {
    e === !0 && this.pmremVersion++;
  }
}
Texture.DEFAULT_IMAGE = null;
Texture.DEFAULT_MAPPING = UVMapping;
Texture.DEFAULT_ANISOTROPY = 1;
class Vector4 {
  constructor(e = 0, i = 0, s = 0, a = 1) {
    ((Vector4.prototype.isVector4 = !0),
      (this.x = e),
      (this.y = i),
      (this.z = s),
      (this.w = a));
  }
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  set(e, i, s, a) {
    return ((this.x = e), (this.y = i), (this.z = s), (this.w = a), this);
  }
  setScalar(e) {
    return ((this.x = e), (this.y = e), (this.z = e), (this.w = e), this);
  }
  setX(e) {
    return ((this.x = e), this);
  }
  setY(e) {
    return ((this.y = e), this);
  }
  setZ(e) {
    return ((this.z = e), this);
  }
  setW(e) {
    return ((this.w = e), this);
  }
  setComponent(e, i) {
    switch (e) {
      case 0:
        this.x = i;
        break;
      case 1:
        this.y = i;
        break;
      case 2:
        this.z = i;
        break;
      case 3:
        this.w = i;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(e) {
    return (
      (this.x = e.x),
      (this.y = e.y),
      (this.z = e.z),
      (this.w = e.w !== void 0 ? e.w : 1),
      this
    );
  }
  add(e) {
    return (
      (this.x += e.x),
      (this.y += e.y),
      (this.z += e.z),
      (this.w += e.w),
      this
    );
  }
  addScalar(e) {
    return ((this.x += e), (this.y += e), (this.z += e), (this.w += e), this);
  }
  addVectors(e, i) {
    return (
      (this.x = e.x + i.x),
      (this.y = e.y + i.y),
      (this.z = e.z + i.z),
      (this.w = e.w + i.w),
      this
    );
  }
  addScaledVector(e, i) {
    return (
      (this.x += e.x * i),
      (this.y += e.y * i),
      (this.z += e.z * i),
      (this.w += e.w * i),
      this
    );
  }
  sub(e) {
    return (
      (this.x -= e.x),
      (this.y -= e.y),
      (this.z -= e.z),
      (this.w -= e.w),
      this
    );
  }
  subScalar(e) {
    return ((this.x -= e), (this.y -= e), (this.z -= e), (this.w -= e), this);
  }
  subVectors(e, i) {
    return (
      (this.x = e.x - i.x),
      (this.y = e.y - i.y),
      (this.z = e.z - i.z),
      (this.w = e.w - i.w),
      this
    );
  }
  multiply(e) {
    return (
      (this.x *= e.x),
      (this.y *= e.y),
      (this.z *= e.z),
      (this.w *= e.w),
      this
    );
  }
  multiplyScalar(e) {
    return ((this.x *= e), (this.y *= e), (this.z *= e), (this.w *= e), this);
  }
  applyMatrix4(e) {
    const i = this.x,
      s = this.y,
      a = this.z,
      o = this.w,
      l = e.elements;
    return (
      (this.x = l[0] * i + l[4] * s + l[8] * a + l[12] * o),
      (this.y = l[1] * i + l[5] * s + l[9] * a + l[13] * o),
      (this.z = l[2] * i + l[6] * s + l[10] * a + l[14] * o),
      (this.w = l[3] * i + l[7] * s + l[11] * a + l[15] * o),
      this
    );
  }
  divide(e) {
    return (
      (this.x /= e.x),
      (this.y /= e.y),
      (this.z /= e.z),
      (this.w /= e.w),
      this
    );
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  setAxisAngleFromQuaternion(e) {
    this.w = 2 * Math.acos(e.w);
    const i = Math.sqrt(1 - e.w * e.w);
    return (
      i < 1e-4
        ? ((this.x = 1), (this.y = 0), (this.z = 0))
        : ((this.x = e.x / i), (this.y = e.y / i), (this.z = e.z / i)),
      this
    );
  }
  setAxisAngleFromRotationMatrix(e) {
    let i, s, a, o;
    const h = e.elements,
      d = h[0],
      p = h[4],
      f = h[8],
      _ = h[1],
      x = h[5],
      b = h[9],
      T = h[2],
      M = h[6],
      w = h[10];
    if (
      Math.abs(p - _) < 0.01 &&
      Math.abs(f - T) < 0.01 &&
      Math.abs(b - M) < 0.01
    ) {
      if (
        Math.abs(p + _) < 0.1 &&
        Math.abs(f + T) < 0.1 &&
        Math.abs(b + M) < 0.1 &&
        Math.abs(d + x + w - 3) < 0.1
      )
        return (this.set(1, 0, 0, 0), this);
      i = Math.PI;
      const R = (d + 1) / 2,
        P = (x + 1) / 2,
        U = (w + 1) / 2,
        O = (p + _) / 4,
        N = (f + T) / 4,
        H = (b + M) / 4;
      return (
        R > P && R > U
          ? R < 0.01
            ? ((s = 0), (a = 0.707106781), (o = 0.707106781))
            : ((s = Math.sqrt(R)), (a = O / s), (o = N / s))
          : P > U
            ? P < 0.01
              ? ((s = 0.707106781), (a = 0), (o = 0.707106781))
              : ((a = Math.sqrt(P)), (s = O / a), (o = H / a))
            : U < 0.01
              ? ((s = 0.707106781), (a = 0.707106781), (o = 0))
              : ((o = Math.sqrt(U)), (s = N / o), (a = H / o)),
        this.set(s, a, o, i),
        this
      );
    }
    let D = Math.sqrt(
      (M - b) * (M - b) + (f - T) * (f - T) + (_ - p) * (_ - p),
    );
    return (
      Math.abs(D) < 0.001 && (D = 1),
      (this.x = (M - b) / D),
      (this.y = (f - T) / D),
      (this.z = (_ - p) / D),
      (this.w = Math.acos((d + x + w - 1) / 2)),
      this
    );
  }
  setFromMatrixPosition(e) {
    const i = e.elements;
    return (
      (this.x = i[12]),
      (this.y = i[13]),
      (this.z = i[14]),
      (this.w = i[15]),
      this
    );
  }
  min(e) {
    return (
      (this.x = Math.min(this.x, e.x)),
      (this.y = Math.min(this.y, e.y)),
      (this.z = Math.min(this.z, e.z)),
      (this.w = Math.min(this.w, e.w)),
      this
    );
  }
  max(e) {
    return (
      (this.x = Math.max(this.x, e.x)),
      (this.y = Math.max(this.y, e.y)),
      (this.z = Math.max(this.z, e.z)),
      (this.w = Math.max(this.w, e.w)),
      this
    );
  }
  clamp(e, i) {
    return (
      (this.x = clamp(this.x, e.x, i.x)),
      (this.y = clamp(this.y, e.y, i.y)),
      (this.z = clamp(this.z, e.z, i.z)),
      (this.w = clamp(this.w, e.w, i.w)),
      this
    );
  }
  clampScalar(e, i) {
    return (
      (this.x = clamp(this.x, e, i)),
      (this.y = clamp(this.y, e, i)),
      (this.z = clamp(this.z, e, i)),
      (this.w = clamp(this.w, e, i)),
      this
    );
  }
  clampLength(e, i) {
    const s = this.length();
    return this.divideScalar(s || 1).multiplyScalar(clamp(s, e, i));
  }
  floor() {
    return (
      (this.x = Math.floor(this.x)),
      (this.y = Math.floor(this.y)),
      (this.z = Math.floor(this.z)),
      (this.w = Math.floor(this.w)),
      this
    );
  }
  ceil() {
    return (
      (this.x = Math.ceil(this.x)),
      (this.y = Math.ceil(this.y)),
      (this.z = Math.ceil(this.z)),
      (this.w = Math.ceil(this.w)),
      this
    );
  }
  round() {
    return (
      (this.x = Math.round(this.x)),
      (this.y = Math.round(this.y)),
      (this.z = Math.round(this.z)),
      (this.w = Math.round(this.w)),
      this
    );
  }
  roundToZero() {
    return (
      (this.x = Math.trunc(this.x)),
      (this.y = Math.trunc(this.y)),
      (this.z = Math.trunc(this.z)),
      (this.w = Math.trunc(this.w)),
      this
    );
  }
  negate() {
    return (
      (this.x = -this.x),
      (this.y = -this.y),
      (this.z = -this.z),
      (this.w = -this.w),
      this
    );
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  lengthSq() {
    return (
      this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w
    );
  }
  length() {
    return Math.sqrt(
      this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w,
    );
  }
  manhattanLength() {
    return (
      Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w)
    );
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, i) {
    return (
      (this.x += (e.x - this.x) * i),
      (this.y += (e.y - this.y) * i),
      (this.z += (e.z - this.z) * i),
      (this.w += (e.w - this.w) * i),
      this
    );
  }
  lerpVectors(e, i, s) {
    return (
      (this.x = e.x + (i.x - e.x) * s),
      (this.y = e.y + (i.y - e.y) * s),
      (this.z = e.z + (i.z - e.z) * s),
      (this.w = e.w + (i.w - e.w) * s),
      this
    );
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  fromArray(e, i = 0) {
    return (
      (this.x = e[i]),
      (this.y = e[i + 1]),
      (this.z = e[i + 2]),
      (this.w = e[i + 3]),
      this
    );
  }
  toArray(e = [], i = 0) {
    return (
      (e[i] = this.x),
      (e[i + 1] = this.y),
      (e[i + 2] = this.z),
      (e[i + 3] = this.w),
      e
    );
  }
  fromBufferAttribute(e, i) {
    return (
      (this.x = e.getX(i)),
      (this.y = e.getY(i)),
      (this.z = e.getZ(i)),
      (this.w = e.getW(i)),
      this
    );
  }
  random() {
    return (
      (this.x = Math.random()),
      (this.y = Math.random()),
      (this.z = Math.random()),
      (this.w = Math.random()),
      this
    );
  }
  *[Symbol.iterator]() {
    (yield this.x, yield this.y, yield this.z, yield this.w);
  }
}
class RenderTarget extends EventDispatcher {
  constructor(e = 1, i = 1, s = {}) {
    (super(),
      (s = Object.assign(
        {
          generateMipmaps: !1,
          internalFormat: null,
          minFilter: LinearFilter,
          depthBuffer: !0,
          stencilBuffer: !1,
          resolveDepthBuffer: !0,
          resolveStencilBuffer: !0,
          depthTexture: null,
          samples: 0,
          count: 1,
          depth: 1,
          multiview: !1,
        },
        s,
      )),
      (this.isRenderTarget = !0),
      (this.width = e),
      (this.height = i),
      (this.depth = s.depth),
      (this.scissor = new Vector4(0, 0, e, i)),
      (this.scissorTest = !1),
      (this.viewport = new Vector4(0, 0, e, i)));
    const a = { width: e, height: i, depth: s.depth },
      o = new Texture(a);
    this.textures = [];
    const l = s.count;
    for (let c = 0; c < l; c++)
      ((this.textures[c] = o.clone()),
        (this.textures[c].isRenderTargetTexture = !0),
        (this.textures[c].renderTarget = this));
    (this._setTextureOptions(s),
      (this.depthBuffer = s.depthBuffer),
      (this.stencilBuffer = s.stencilBuffer),
      (this.resolveDepthBuffer = s.resolveDepthBuffer),
      (this.resolveStencilBuffer = s.resolveStencilBuffer),
      (this._depthTexture = null),
      (this.depthTexture = s.depthTexture),
      (this.samples = s.samples),
      (this.multiview = s.multiview));
  }
  _setTextureOptions(e = {}) {
    const i = {
      minFilter: LinearFilter,
      generateMipmaps: !1,
      flipY: !1,
      internalFormat: null,
    };
    (e.mapping !== void 0 && (i.mapping = e.mapping),
      e.wrapS !== void 0 && (i.wrapS = e.wrapS),
      e.wrapT !== void 0 && (i.wrapT = e.wrapT),
      e.wrapR !== void 0 && (i.wrapR = e.wrapR),
      e.magFilter !== void 0 && (i.magFilter = e.magFilter),
      e.minFilter !== void 0 && (i.minFilter = e.minFilter),
      e.format !== void 0 && (i.format = e.format),
      e.type !== void 0 && (i.type = e.type),
      e.anisotropy !== void 0 && (i.anisotropy = e.anisotropy),
      e.colorSpace !== void 0 && (i.colorSpace = e.colorSpace),
      e.flipY !== void 0 && (i.flipY = e.flipY),
      e.generateMipmaps !== void 0 && (i.generateMipmaps = e.generateMipmaps),
      e.internalFormat !== void 0 && (i.internalFormat = e.internalFormat));
    for (let s = 0; s < this.textures.length; s++)
      this.textures[s].setValues(i);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  set depthTexture(e) {
    (this._depthTexture !== null && (this._depthTexture.renderTarget = null),
      e !== null && (e.renderTarget = this),
      (this._depthTexture = e));
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(e, i, s = 1) {
    if (this.width !== e || this.height !== i || this.depth !== s) {
      ((this.width = e), (this.height = i), (this.depth = s));
      for (let a = 0, o = this.textures.length; a < o; a++)
        ((this.textures[a].image.width = e),
          (this.textures[a].image.height = i),
          (this.textures[a].image.depth = s),
          (this.textures[a].isArrayTexture = this.textures[a].image.depth > 1));
      this.dispose();
    }
    (this.viewport.set(0, 0, e, i), this.scissor.set(0, 0, e, i));
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    ((this.width = e.width),
      (this.height = e.height),
      (this.depth = e.depth),
      this.scissor.copy(e.scissor),
      (this.scissorTest = e.scissorTest),
      this.viewport.copy(e.viewport),
      (this.textures.length = 0));
    for (let i = 0, s = e.textures.length; i < s; i++) {
      ((this.textures[i] = e.textures[i].clone()),
        (this.textures[i].isRenderTargetTexture = !0),
        (this.textures[i].renderTarget = this));
      const a = Object.assign({}, e.textures[i].image);
      this.textures[i].source = new Source(a);
    }
    return (
      (this.depthBuffer = e.depthBuffer),
      (this.stencilBuffer = e.stencilBuffer),
      (this.resolveDepthBuffer = e.resolveDepthBuffer),
      (this.resolveStencilBuffer = e.resolveStencilBuffer),
      e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()),
      (this.samples = e.samples),
      this
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class WebGLRenderTarget extends RenderTarget {
  constructor(e = 1, i = 1, s = {}) {
    (super(e, i, s), (this.isWebGLRenderTarget = !0));
  }
}
class DataArrayTexture extends Texture {
  constructor(e = null, i = 1, s = 1, a = 1) {
    (super(null),
      (this.isDataArrayTexture = !0),
      (this.image = { data: e, width: i, height: s, depth: a }),
      (this.magFilter = NearestFilter),
      (this.minFilter = NearestFilter),
      (this.wrapR = ClampToEdgeWrapping),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1),
      (this.layerUpdates = new Set()));
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class Data3DTexture extends Texture {
  constructor(e = null, i = 1, s = 1, a = 1) {
    (super(null),
      (this.isData3DTexture = !0),
      (this.image = { data: e, width: i, height: s, depth: a }),
      (this.magFilter = NearestFilter),
      (this.minFilter = NearestFilter),
      (this.wrapR = ClampToEdgeWrapping),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1));
  }
}
class Box3 {
  constructor(
    e = new Vector3(1 / 0, 1 / 0, 1 / 0),
    i = new Vector3(-1 / 0, -1 / 0, -1 / 0),
  ) {
    ((this.isBox3 = !0), (this.min = e), (this.max = i));
  }
  set(e, i) {
    return (this.min.copy(e), this.max.copy(i), this);
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let i = 0, s = e.length; i < s; i += 3)
      this.expandByPoint(_vector$b.fromArray(e, i));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let i = 0, s = e.count; i < s; i++)
      this.expandByPoint(_vector$b.fromBufferAttribute(e, i));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let i = 0, s = e.length; i < s; i++) this.expandByPoint(e[i]);
    return this;
  }
  setFromCenterAndSize(e, i) {
    const s = _vector$b.copy(i).multiplyScalar(0.5);
    return (this.min.copy(e).sub(s), this.max.copy(e).add(s), this);
  }
  setFromObject(e, i = !1) {
    return (this.makeEmpty(), this.expandByObject(e, i));
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return (this.min.copy(e.min), this.max.copy(e.max), this);
  }
  makeEmpty() {
    return (
      (this.min.x = this.min.y = this.min.z = 1 / 0),
      (this.max.x = this.max.y = this.max.z = -1 / 0),
      this
    );
  }
  isEmpty() {
    return (
      this.max.x < this.min.x ||
      this.max.y < this.min.y ||
      this.max.z < this.min.z
    );
  }
  getCenter(e) {
    return this.isEmpty()
      ? e.set(0, 0, 0)
      : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  expandByPoint(e) {
    return (this.min.min(e), this.max.max(e), this);
  }
  expandByVector(e) {
    return (this.min.sub(e), this.max.add(e), this);
  }
  expandByScalar(e) {
    return (this.min.addScalar(-e), this.max.addScalar(e), this);
  }
  expandByObject(e, i = !1) {
    e.updateWorldMatrix(!1, !1);
    const s = e.geometry;
    if (s !== void 0) {
      const o = s.getAttribute("position");
      if (i === !0 && o !== void 0 && e.isInstancedMesh !== !0)
        for (let l = 0, c = o.count; l < c; l++)
          (e.isMesh === !0
            ? e.getVertexPosition(l, _vector$b)
            : _vector$b.fromBufferAttribute(o, l),
            _vector$b.applyMatrix4(e.matrixWorld),
            this.expandByPoint(_vector$b));
      else
        (e.boundingBox !== void 0
          ? (e.boundingBox === null && e.computeBoundingBox(),
            _box$4.copy(e.boundingBox))
          : (s.boundingBox === null && s.computeBoundingBox(),
            _box$4.copy(s.boundingBox)),
          _box$4.applyMatrix4(e.matrixWorld),
          this.union(_box$4));
    }
    const a = e.children;
    for (let o = 0, l = a.length; o < l; o++) this.expandByObject(a[o], i);
    return this;
  }
  containsPoint(e) {
    return (
      e.x >= this.min.x &&
      e.x <= this.max.x &&
      e.y >= this.min.y &&
      e.y <= this.max.y &&
      e.z >= this.min.z &&
      e.z <= this.max.z
    );
  }
  containsBox(e) {
    return (
      this.min.x <= e.min.x &&
      e.max.x <= this.max.x &&
      this.min.y <= e.min.y &&
      e.max.y <= this.max.y &&
      this.min.z <= e.min.z &&
      e.max.z <= this.max.z
    );
  }
  getParameter(e, i) {
    return i.set(
      (e.x - this.min.x) / (this.max.x - this.min.x),
      (e.y - this.min.y) / (this.max.y - this.min.y),
      (e.z - this.min.z) / (this.max.z - this.min.z),
    );
  }
  intersectsBox(e) {
    return (
      e.max.x >= this.min.x &&
      e.min.x <= this.max.x &&
      e.max.y >= this.min.y &&
      e.min.y <= this.max.y &&
      e.max.z >= this.min.z &&
      e.min.z <= this.max.z
    );
  }
  intersectsSphere(e) {
    return (
      this.clampPoint(e.center, _vector$b),
      _vector$b.distanceToSquared(e.center) <= e.radius * e.radius
    );
  }
  intersectsPlane(e) {
    let i, s;
    return (
      e.normal.x > 0
        ? ((i = e.normal.x * this.min.x), (s = e.normal.x * this.max.x))
        : ((i = e.normal.x * this.max.x), (s = e.normal.x * this.min.x)),
      e.normal.y > 0
        ? ((i += e.normal.y * this.min.y), (s += e.normal.y * this.max.y))
        : ((i += e.normal.y * this.max.y), (s += e.normal.y * this.min.y)),
      e.normal.z > 0
        ? ((i += e.normal.z * this.min.z), (s += e.normal.z * this.max.z))
        : ((i += e.normal.z * this.max.z), (s += e.normal.z * this.min.z)),
      i <= -e.constant && s >= -e.constant
    );
  }
  intersectsTriangle(e) {
    if (this.isEmpty()) return !1;
    (this.getCenter(_center),
      _extents.subVectors(this.max, _center),
      _v0$2$1.subVectors(e.a, _center),
      _v1$7$1.subVectors(e.b, _center),
      _v2$4$1.subVectors(e.c, _center),
      _f0.subVectors(_v1$7$1, _v0$2$1),
      _f1.subVectors(_v2$4$1, _v1$7$1),
      _f2.subVectors(_v0$2$1, _v2$4$1));
    let i = [
      0,
      -_f0.z,
      _f0.y,
      0,
      -_f1.z,
      _f1.y,
      0,
      -_f2.z,
      _f2.y,
      _f0.z,
      0,
      -_f0.x,
      _f1.z,
      0,
      -_f1.x,
      _f2.z,
      0,
      -_f2.x,
      -_f0.y,
      _f0.x,
      0,
      -_f1.y,
      _f1.x,
      0,
      -_f2.y,
      _f2.x,
      0,
    ];
    return !satForAxes(i, _v0$2$1, _v1$7$1, _v2$4$1, _extents) ||
      ((i = [1, 0, 0, 0, 1, 0, 0, 0, 1]),
      !satForAxes(i, _v0$2$1, _v1$7$1, _v2$4$1, _extents))
      ? !1
      : (_triangleNormal.crossVectors(_f0, _f1),
        (i = [_triangleNormal.x, _triangleNormal.y, _triangleNormal.z]),
        satForAxes(i, _v0$2$1, _v1$7$1, _v2$4$1, _extents));
  }
  clampPoint(e, i) {
    return i.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, _vector$b).distanceTo(e);
  }
  getBoundingSphere(e) {
    return (
      this.isEmpty()
        ? e.makeEmpty()
        : (this.getCenter(e.center),
          (e.radius = this.getSize(_vector$b).length() * 0.5)),
      e
    );
  }
  intersect(e) {
    return (
      this.min.max(e.min),
      this.max.min(e.max),
      this.isEmpty() && this.makeEmpty(),
      this
    );
  }
  union(e) {
    return (this.min.min(e.min), this.max.max(e.max), this);
  }
  applyMatrix4(e) {
    return this.isEmpty()
      ? this
      : (_points[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e),
        _points[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e),
        _points[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e),
        _points[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e),
        _points[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e),
        _points[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e),
        _points[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e),
        _points[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e),
        this.setFromPoints(_points),
        this);
  }
  translate(e) {
    return (this.min.add(e), this.max.add(e), this);
  }
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
  toJSON() {
    return { min: this.min.toArray(), max: this.max.toArray() };
  }
  fromJSON(e) {
    return (this.min.fromArray(e.min), this.max.fromArray(e.max), this);
  }
}
const _points = [
    new Vector3(),
    new Vector3(),
    new Vector3(),
    new Vector3(),
    new Vector3(),
    new Vector3(),
    new Vector3(),
    new Vector3(),
  ],
  _vector$b = new Vector3(),
  _box$4 = new Box3(),
  _v0$2$1 = new Vector3(),
  _v1$7$1 = new Vector3(),
  _v2$4$1 = new Vector3(),
  _f0 = new Vector3(),
  _f1 = new Vector3(),
  _f2 = new Vector3(),
  _center = new Vector3(),
  _extents = new Vector3(),
  _triangleNormal = new Vector3(),
  _testAxis = new Vector3();
function satForAxes(r, e, i, s, a) {
  for (let o = 0, l = r.length - 3; o <= l; o += 3) {
    _testAxis.fromArray(r, o);
    const c =
        a.x * Math.abs(_testAxis.x) +
        a.y * Math.abs(_testAxis.y) +
        a.z * Math.abs(_testAxis.z),
      h = e.dot(_testAxis),
      d = i.dot(_testAxis),
      p = s.dot(_testAxis);
    if (Math.max(-Math.max(h, d, p), Math.min(h, d, p)) > c) return !1;
  }
  return !0;
}
const _box$3 = new Box3(),
  _v1$6$1 = new Vector3(),
  _v2$3$1 = new Vector3();
class Sphere {
  constructor(e = new Vector3(), i = -1) {
    ((this.isSphere = !0), (this.center = e), (this.radius = i));
  }
  set(e, i) {
    return (this.center.copy(e), (this.radius = i), this);
  }
  setFromPoints(e, i) {
    const s = this.center;
    i !== void 0 ? s.copy(i) : _box$3.setFromPoints(e).getCenter(s);
    let a = 0;
    for (let o = 0, l = e.length; o < l; o++)
      a = Math.max(a, s.distanceToSquared(e[o]));
    return ((this.radius = Math.sqrt(a)), this);
  }
  copy(e) {
    return (this.center.copy(e.center), (this.radius = e.radius), this);
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return (this.center.set(0, 0, 0), (this.radius = -1), this);
  }
  containsPoint(e) {
    return e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(e) {
    const i = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= i * i;
  }
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(e, i) {
    const s = this.center.distanceToSquared(e);
    return (
      i.copy(e),
      s > this.radius * this.radius &&
        (i.sub(this.center).normalize(),
        i.multiplyScalar(this.radius).add(this.center)),
      i
    );
  }
  getBoundingBox(e) {
    return this.isEmpty()
      ? (e.makeEmpty(), e)
      : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  applyMatrix4(e) {
    return (
      this.center.applyMatrix4(e),
      (this.radius = this.radius * e.getMaxScaleOnAxis()),
      this
    );
  }
  translate(e) {
    return (this.center.add(e), this);
  }
  expandByPoint(e) {
    if (this.isEmpty()) return (this.center.copy(e), (this.radius = 0), this);
    _v1$6$1.subVectors(e, this.center);
    const i = _v1$6$1.lengthSq();
    if (i > this.radius * this.radius) {
      const s = Math.sqrt(i),
        a = (s - this.radius) * 0.5;
      (this.center.addScaledVector(_v1$6$1, a / s), (this.radius += a));
    }
    return this;
  }
  union(e) {
    return e.isEmpty()
      ? this
      : this.isEmpty()
        ? (this.copy(e), this)
        : (this.center.equals(e.center) === !0
            ? (this.radius = Math.max(this.radius, e.radius))
            : (_v2$3$1.subVectors(e.center, this.center).setLength(e.radius),
              this.expandByPoint(_v1$6$1.copy(e.center).add(_v2$3$1)),
              this.expandByPoint(_v1$6$1.copy(e.center).sub(_v2$3$1))),
          this);
  }
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { radius: this.radius, center: this.center.toArray() };
  }
  fromJSON(e) {
    return ((this.radius = e.radius), this.center.fromArray(e.center), this);
  }
}
const _vector$a = new Vector3(),
  _segCenter = new Vector3(),
  _segDir = new Vector3(),
  _diff = new Vector3(),
  _edge1 = new Vector3(),
  _edge2 = new Vector3(),
  _normal$1 = new Vector3();
class Ray {
  constructor(e = new Vector3(), i = new Vector3(0, 0, -1)) {
    ((this.origin = e), (this.direction = i));
  }
  set(e, i) {
    return (this.origin.copy(e), this.direction.copy(i), this);
  }
  copy(e) {
    return (this.origin.copy(e.origin), this.direction.copy(e.direction), this);
  }
  at(e, i) {
    return i.copy(this.origin).addScaledVector(this.direction, e);
  }
  lookAt(e) {
    return (this.direction.copy(e).sub(this.origin).normalize(), this);
  }
  recast(e) {
    return (this.origin.copy(this.at(e, _vector$a)), this);
  }
  closestPointToPoint(e, i) {
    i.subVectors(e, this.origin);
    const s = i.dot(this.direction);
    return s < 0
      ? i.copy(this.origin)
      : i.copy(this.origin).addScaledVector(this.direction, s);
  }
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  distanceSqToPoint(e) {
    const i = _vector$a.subVectors(e, this.origin).dot(this.direction);
    return i < 0
      ? this.origin.distanceToSquared(e)
      : (_vector$a.copy(this.origin).addScaledVector(this.direction, i),
        _vector$a.distanceToSquared(e));
  }
  distanceSqToSegment(e, i, s, a) {
    (_segCenter.copy(e).add(i).multiplyScalar(0.5),
      _segDir.copy(i).sub(e).normalize(),
      _diff.copy(this.origin).sub(_segCenter));
    const o = e.distanceTo(i) * 0.5,
      l = -this.direction.dot(_segDir),
      c = _diff.dot(this.direction),
      h = -_diff.dot(_segDir),
      d = _diff.lengthSq(),
      p = Math.abs(1 - l * l);
    let f, _, x, b;
    if (p > 0)
      if (((f = l * h - c), (_ = l * c - h), (b = o * p), f >= 0))
        if (_ >= -b)
          if (_ <= b) {
            const T = 1 / p;
            ((f *= T),
              (_ *= T),
              (x = f * (f + l * _ + 2 * c) + _ * (l * f + _ + 2 * h) + d));
          } else
            ((_ = o),
              (f = Math.max(0, -(l * _ + c))),
              (x = -f * f + _ * (_ + 2 * h) + d));
        else
          ((_ = -o),
            (f = Math.max(0, -(l * _ + c))),
            (x = -f * f + _ * (_ + 2 * h) + d));
      else
        _ <= -b
          ? ((f = Math.max(0, -(-l * o + c))),
            (_ = f > 0 ? -o : Math.min(Math.max(-o, -h), o)),
            (x = -f * f + _ * (_ + 2 * h) + d))
          : _ <= b
            ? ((f = 0),
              (_ = Math.min(Math.max(-o, -h), o)),
              (x = _ * (_ + 2 * h) + d))
            : ((f = Math.max(0, -(l * o + c))),
              (_ = f > 0 ? o : Math.min(Math.max(-o, -h), o)),
              (x = -f * f + _ * (_ + 2 * h) + d));
    else
      ((_ = l > 0 ? -o : o),
        (f = Math.max(0, -(l * _ + c))),
        (x = -f * f + _ * (_ + 2 * h) + d));
    return (
      s && s.copy(this.origin).addScaledVector(this.direction, f),
      a && a.copy(_segCenter).addScaledVector(_segDir, _),
      x
    );
  }
  intersectSphere(e, i) {
    _vector$a.subVectors(e.center, this.origin);
    const s = _vector$a.dot(this.direction),
      a = _vector$a.dot(_vector$a) - s * s,
      o = e.radius * e.radius;
    if (a > o) return null;
    const l = Math.sqrt(o - a),
      c = s - l,
      h = s + l;
    return h < 0 ? null : c < 0 ? this.at(h, i) : this.at(c, i);
  }
  intersectsSphere(e) {
    return e.radius < 0
      ? !1
      : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  distanceToPlane(e) {
    const i = e.normal.dot(this.direction);
    if (i === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    const s = -(this.origin.dot(e.normal) + e.constant) / i;
    return s >= 0 ? s : null;
  }
  intersectPlane(e, i) {
    const s = this.distanceToPlane(e);
    return s === null ? null : this.at(s, i);
  }
  intersectsPlane(e) {
    const i = e.distanceToPoint(this.origin);
    return i === 0 || e.normal.dot(this.direction) * i < 0;
  }
  intersectBox(e, i) {
    let s, a, o, l, c, h;
    const d = 1 / this.direction.x,
      p = 1 / this.direction.y,
      f = 1 / this.direction.z,
      _ = this.origin;
    return (
      d >= 0
        ? ((s = (e.min.x - _.x) * d), (a = (e.max.x - _.x) * d))
        : ((s = (e.max.x - _.x) * d), (a = (e.min.x - _.x) * d)),
      p >= 0
        ? ((o = (e.min.y - _.y) * p), (l = (e.max.y - _.y) * p))
        : ((o = (e.max.y - _.y) * p), (l = (e.min.y - _.y) * p)),
      s > l ||
      o > a ||
      ((o > s || isNaN(s)) && (s = o),
      (l < a || isNaN(a)) && (a = l),
      f >= 0
        ? ((c = (e.min.z - _.z) * f), (h = (e.max.z - _.z) * f))
        : ((c = (e.max.z - _.z) * f), (h = (e.min.z - _.z) * f)),
      s > h || c > a) ||
      ((c > s || s !== s) && (s = c), (h < a || a !== a) && (a = h), a < 0)
        ? null
        : this.at(s >= 0 ? s : a, i)
    );
  }
  intersectsBox(e) {
    return this.intersectBox(e, _vector$a) !== null;
  }
  intersectTriangle(e, i, s, a, o) {
    (_edge1.subVectors(i, e),
      _edge2.subVectors(s, e),
      _normal$1.crossVectors(_edge1, _edge2));
    let l = this.direction.dot(_normal$1),
      c;
    if (l > 0) {
      if (a) return null;
      c = 1;
    } else if (l < 0) ((c = -1), (l = -l));
    else return null;
    _diff.subVectors(this.origin, e);
    const h = c * this.direction.dot(_edge2.crossVectors(_diff, _edge2));
    if (h < 0) return null;
    const d = c * this.direction.dot(_edge1.cross(_diff));
    if (d < 0 || h + d > l) return null;
    const p = -c * _diff.dot(_normal$1);
    return p < 0 ? null : this.at(p / l, o);
  }
  applyMatrix4(e) {
    return (
      this.origin.applyMatrix4(e),
      this.direction.transformDirection(e),
      this
    );
  }
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class Matrix4 {
  constructor(e, i, s, a, o, l, c, h, d, p, f, _, x, b, T, M) {
    ((Matrix4.prototype.isMatrix4 = !0),
      (this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
      e !== void 0 && this.set(e, i, s, a, o, l, c, h, d, p, f, _, x, b, T, M));
  }
  set(e, i, s, a, o, l, c, h, d, p, f, _, x, b, T, M) {
    const w = this.elements;
    return (
      (w[0] = e),
      (w[4] = i),
      (w[8] = s),
      (w[12] = a),
      (w[1] = o),
      (w[5] = l),
      (w[9] = c),
      (w[13] = h),
      (w[2] = d),
      (w[6] = p),
      (w[10] = f),
      (w[14] = _),
      (w[3] = x),
      (w[7] = b),
      (w[11] = T),
      (w[15] = M),
      this
    );
  }
  identity() {
    return (this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
  }
  clone() {
    return new Matrix4().fromArray(this.elements);
  }
  copy(e) {
    const i = this.elements,
      s = e.elements;
    return (
      (i[0] = s[0]),
      (i[1] = s[1]),
      (i[2] = s[2]),
      (i[3] = s[3]),
      (i[4] = s[4]),
      (i[5] = s[5]),
      (i[6] = s[6]),
      (i[7] = s[7]),
      (i[8] = s[8]),
      (i[9] = s[9]),
      (i[10] = s[10]),
      (i[11] = s[11]),
      (i[12] = s[12]),
      (i[13] = s[13]),
      (i[14] = s[14]),
      (i[15] = s[15]),
      this
    );
  }
  copyPosition(e) {
    const i = this.elements,
      s = e.elements;
    return ((i[12] = s[12]), (i[13] = s[13]), (i[14] = s[14]), this);
  }
  setFromMatrix3(e) {
    const i = e.elements;
    return (
      this.set(
        i[0],
        i[3],
        i[6],
        0,
        i[1],
        i[4],
        i[7],
        0,
        i[2],
        i[5],
        i[8],
        0,
        0,
        0,
        0,
        1,
      ),
      this
    );
  }
  extractBasis(e, i, s) {
    return (
      e.setFromMatrixColumn(this, 0),
      i.setFromMatrixColumn(this, 1),
      s.setFromMatrixColumn(this, 2),
      this
    );
  }
  makeBasis(e, i, s) {
    return (
      this.set(
        e.x,
        i.x,
        s.x,
        0,
        e.y,
        i.y,
        s.y,
        0,
        e.z,
        i.z,
        s.z,
        0,
        0,
        0,
        0,
        1,
      ),
      this
    );
  }
  extractRotation(e) {
    const i = this.elements,
      s = e.elements,
      a = 1 / _v1$5$1.setFromMatrixColumn(e, 0).length(),
      o = 1 / _v1$5$1.setFromMatrixColumn(e, 1).length(),
      l = 1 / _v1$5$1.setFromMatrixColumn(e, 2).length();
    return (
      (i[0] = s[0] * a),
      (i[1] = s[1] * a),
      (i[2] = s[2] * a),
      (i[3] = 0),
      (i[4] = s[4] * o),
      (i[5] = s[5] * o),
      (i[6] = s[6] * o),
      (i[7] = 0),
      (i[8] = s[8] * l),
      (i[9] = s[9] * l),
      (i[10] = s[10] * l),
      (i[11] = 0),
      (i[12] = 0),
      (i[13] = 0),
      (i[14] = 0),
      (i[15] = 1),
      this
    );
  }
  makeRotationFromEuler(e) {
    const i = this.elements,
      s = e.x,
      a = e.y,
      o = e.z,
      l = Math.cos(s),
      c = Math.sin(s),
      h = Math.cos(a),
      d = Math.sin(a),
      p = Math.cos(o),
      f = Math.sin(o);
    if (e.order === "XYZ") {
      const _ = l * p,
        x = l * f,
        b = c * p,
        T = c * f;
      ((i[0] = h * p),
        (i[4] = -h * f),
        (i[8] = d),
        (i[1] = x + b * d),
        (i[5] = _ - T * d),
        (i[9] = -c * h),
        (i[2] = T - _ * d),
        (i[6] = b + x * d),
        (i[10] = l * h));
    } else if (e.order === "YXZ") {
      const _ = h * p,
        x = h * f,
        b = d * p,
        T = d * f;
      ((i[0] = _ + T * c),
        (i[4] = b * c - x),
        (i[8] = l * d),
        (i[1] = l * f),
        (i[5] = l * p),
        (i[9] = -c),
        (i[2] = x * c - b),
        (i[6] = T + _ * c),
        (i[10] = l * h));
    } else if (e.order === "ZXY") {
      const _ = h * p,
        x = h * f,
        b = d * p,
        T = d * f;
      ((i[0] = _ - T * c),
        (i[4] = -l * f),
        (i[8] = b + x * c),
        (i[1] = x + b * c),
        (i[5] = l * p),
        (i[9] = T - _ * c),
        (i[2] = -l * d),
        (i[6] = c),
        (i[10] = l * h));
    } else if (e.order === "ZYX") {
      const _ = l * p,
        x = l * f,
        b = c * p,
        T = c * f;
      ((i[0] = h * p),
        (i[4] = b * d - x),
        (i[8] = _ * d + T),
        (i[1] = h * f),
        (i[5] = T * d + _),
        (i[9] = x * d - b),
        (i[2] = -d),
        (i[6] = c * h),
        (i[10] = l * h));
    } else if (e.order === "YZX") {
      const _ = l * h,
        x = l * d,
        b = c * h,
        T = c * d;
      ((i[0] = h * p),
        (i[4] = T - _ * f),
        (i[8] = b * f + x),
        (i[1] = f),
        (i[5] = l * p),
        (i[9] = -c * p),
        (i[2] = -d * p),
        (i[6] = x * f + b),
        (i[10] = _ - T * f));
    } else if (e.order === "XZY") {
      const _ = l * h,
        x = l * d,
        b = c * h,
        T = c * d;
      ((i[0] = h * p),
        (i[4] = -f),
        (i[8] = d * p),
        (i[1] = _ * f + T),
        (i[5] = l * p),
        (i[9] = x * f - b),
        (i[2] = b * f - x),
        (i[6] = c * p),
        (i[10] = T * f + _));
    }
    return (
      (i[3] = 0),
      (i[7] = 0),
      (i[11] = 0),
      (i[12] = 0),
      (i[13] = 0),
      (i[14] = 0),
      (i[15] = 1),
      this
    );
  }
  makeRotationFromQuaternion(e) {
    return this.compose(_zero, e, _one);
  }
  lookAt(e, i, s) {
    const a = this.elements;
    return (
      _z.subVectors(e, i),
      _z.lengthSq() === 0 && (_z.z = 1),
      _z.normalize(),
      _x.crossVectors(s, _z),
      _x.lengthSq() === 0 &&
        (Math.abs(s.z) === 1 ? (_z.x += 1e-4) : (_z.z += 1e-4),
        _z.normalize(),
        _x.crossVectors(s, _z)),
      _x.normalize(),
      _y.crossVectors(_z, _x),
      (a[0] = _x.x),
      (a[4] = _y.x),
      (a[8] = _z.x),
      (a[1] = _x.y),
      (a[5] = _y.y),
      (a[9] = _z.y),
      (a[2] = _x.z),
      (a[6] = _y.z),
      (a[10] = _z.z),
      this
    );
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, i) {
    const s = e.elements,
      a = i.elements,
      o = this.elements,
      l = s[0],
      c = s[4],
      h = s[8],
      d = s[12],
      p = s[1],
      f = s[5],
      _ = s[9],
      x = s[13],
      b = s[2],
      T = s[6],
      M = s[10],
      w = s[14],
      D = s[3],
      R = s[7],
      P = s[11],
      U = s[15],
      O = a[0],
      N = a[4],
      H = a[8],
      F = a[12],
      k = a[1],
      W = a[5],
      $ = a[9],
      Z = a[13],
      J = a[2],
      se = a[6],
      re = a[10],
      he = a[14],
      ee = a[3],
      Ie = a[7],
      Te = a[11],
      Ue = a[15];
    return (
      (o[0] = l * O + c * k + h * J + d * ee),
      (o[4] = l * N + c * W + h * se + d * Ie),
      (o[8] = l * H + c * $ + h * re + d * Te),
      (o[12] = l * F + c * Z + h * he + d * Ue),
      (o[1] = p * O + f * k + _ * J + x * ee),
      (o[5] = p * N + f * W + _ * se + x * Ie),
      (o[9] = p * H + f * $ + _ * re + x * Te),
      (o[13] = p * F + f * Z + _ * he + x * Ue),
      (o[2] = b * O + T * k + M * J + w * ee),
      (o[6] = b * N + T * W + M * se + w * Ie),
      (o[10] = b * H + T * $ + M * re + w * Te),
      (o[14] = b * F + T * Z + M * he + w * Ue),
      (o[3] = D * O + R * k + P * J + U * ee),
      (o[7] = D * N + R * W + P * se + U * Ie),
      (o[11] = D * H + R * $ + P * re + U * Te),
      (o[15] = D * F + R * Z + P * he + U * Ue),
      this
    );
  }
  multiplyScalar(e) {
    const i = this.elements;
    return (
      (i[0] *= e),
      (i[4] *= e),
      (i[8] *= e),
      (i[12] *= e),
      (i[1] *= e),
      (i[5] *= e),
      (i[9] *= e),
      (i[13] *= e),
      (i[2] *= e),
      (i[6] *= e),
      (i[10] *= e),
      (i[14] *= e),
      (i[3] *= e),
      (i[7] *= e),
      (i[11] *= e),
      (i[15] *= e),
      this
    );
  }
  determinant() {
    const e = this.elements,
      i = e[0],
      s = e[4],
      a = e[8],
      o = e[12],
      l = e[1],
      c = e[5],
      h = e[9],
      d = e[13],
      p = e[2],
      f = e[6],
      _ = e[10],
      x = e[14],
      b = e[3],
      T = e[7],
      M = e[11],
      w = e[15];
    return (
      b *
        (+o * h * f -
          a * d * f -
          o * c * _ +
          s * d * _ +
          a * c * x -
          s * h * x) +
      T *
        (+i * h * x -
          i * d * _ +
          o * l * _ -
          a * l * x +
          a * d * p -
          o * h * p) +
      M *
        (+i * d * f -
          i * c * x -
          o * l * f +
          s * l * x +
          o * c * p -
          s * d * p) +
      w *
        (-a * c * p - i * h * f + i * c * _ + a * l * f - s * l * _ + s * h * p)
    );
  }
  transpose() {
    const e = this.elements;
    let i;
    return (
      (i = e[1]),
      (e[1] = e[4]),
      (e[4] = i),
      (i = e[2]),
      (e[2] = e[8]),
      (e[8] = i),
      (i = e[6]),
      (e[6] = e[9]),
      (e[9] = i),
      (i = e[3]),
      (e[3] = e[12]),
      (e[12] = i),
      (i = e[7]),
      (e[7] = e[13]),
      (e[13] = i),
      (i = e[11]),
      (e[11] = e[14]),
      (e[14] = i),
      this
    );
  }
  setPosition(e, i, s) {
    const a = this.elements;
    return (
      e.isVector3
        ? ((a[12] = e.x), (a[13] = e.y), (a[14] = e.z))
        : ((a[12] = e), (a[13] = i), (a[14] = s)),
      this
    );
  }
  invert() {
    const e = this.elements,
      i = e[0],
      s = e[1],
      a = e[2],
      o = e[3],
      l = e[4],
      c = e[5],
      h = e[6],
      d = e[7],
      p = e[8],
      f = e[9],
      _ = e[10],
      x = e[11],
      b = e[12],
      T = e[13],
      M = e[14],
      w = e[15],
      D = f * M * d - T * _ * d + T * h * x - c * M * x - f * h * w + c * _ * w,
      R = b * _ * d - p * M * d - b * h * x + l * M * x + p * h * w - l * _ * w,
      P = p * T * d - b * f * d + b * c * x - l * T * x - p * c * w + l * f * w,
      U = b * f * h - p * T * h - b * c * _ + l * T * _ + p * c * M - l * f * M,
      O = i * D + s * R + a * P + o * U;
    if (O === 0)
      return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const N = 1 / O;
    return (
      (e[0] = D * N),
      (e[1] =
        (T * _ * o -
          f * M * o -
          T * a * x +
          s * M * x +
          f * a * w -
          s * _ * w) *
        N),
      (e[2] =
        (c * M * o -
          T * h * o +
          T * a * d -
          s * M * d -
          c * a * w +
          s * h * w) *
        N),
      (e[3] =
        (f * h * o -
          c * _ * o -
          f * a * d +
          s * _ * d +
          c * a * x -
          s * h * x) *
        N),
      (e[4] = R * N),
      (e[5] =
        (p * M * o -
          b * _ * o +
          b * a * x -
          i * M * x -
          p * a * w +
          i * _ * w) *
        N),
      (e[6] =
        (b * h * o -
          l * M * o -
          b * a * d +
          i * M * d +
          l * a * w -
          i * h * w) *
        N),
      (e[7] =
        (l * _ * o -
          p * h * o +
          p * a * d -
          i * _ * d -
          l * a * x +
          i * h * x) *
        N),
      (e[8] = P * N),
      (e[9] =
        (b * f * o -
          p * T * o -
          b * s * x +
          i * T * x +
          p * s * w -
          i * f * w) *
        N),
      (e[10] =
        (l * T * o -
          b * c * o +
          b * s * d -
          i * T * d -
          l * s * w +
          i * c * w) *
        N),
      (e[11] =
        (p * c * o -
          l * f * o -
          p * s * d +
          i * f * d +
          l * s * x -
          i * c * x) *
        N),
      (e[12] = U * N),
      (e[13] =
        (p * T * a -
          b * f * a +
          b * s * _ -
          i * T * _ -
          p * s * M +
          i * f * M) *
        N),
      (e[14] =
        (b * c * a -
          l * T * a -
          b * s * h +
          i * T * h +
          l * s * M -
          i * c * M) *
        N),
      (e[15] =
        (l * f * a -
          p * c * a +
          p * s * h -
          i * f * h -
          l * s * _ +
          i * c * _) *
        N),
      this
    );
  }
  scale(e) {
    const i = this.elements,
      s = e.x,
      a = e.y,
      o = e.z;
    return (
      (i[0] *= s),
      (i[4] *= a),
      (i[8] *= o),
      (i[1] *= s),
      (i[5] *= a),
      (i[9] *= o),
      (i[2] *= s),
      (i[6] *= a),
      (i[10] *= o),
      (i[3] *= s),
      (i[7] *= a),
      (i[11] *= o),
      this
    );
  }
  getMaxScaleOnAxis() {
    const e = this.elements,
      i = e[0] * e[0] + e[1] * e[1] + e[2] * e[2],
      s = e[4] * e[4] + e[5] * e[5] + e[6] * e[6],
      a = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(i, s, a));
  }
  makeTranslation(e, i, s) {
    return (
      e.isVector3
        ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1)
        : this.set(1, 0, 0, e, 0, 1, 0, i, 0, 0, 1, s, 0, 0, 0, 1),
      this
    );
  }
  makeRotationX(e) {
    const i = Math.cos(e),
      s = Math.sin(e);
    return (this.set(1, 0, 0, 0, 0, i, -s, 0, 0, s, i, 0, 0, 0, 0, 1), this);
  }
  makeRotationY(e) {
    const i = Math.cos(e),
      s = Math.sin(e);
    return (this.set(i, 0, s, 0, 0, 1, 0, 0, -s, 0, i, 0, 0, 0, 0, 1), this);
  }
  makeRotationZ(e) {
    const i = Math.cos(e),
      s = Math.sin(e);
    return (this.set(i, -s, 0, 0, s, i, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
  }
  makeRotationAxis(e, i) {
    const s = Math.cos(i),
      a = Math.sin(i),
      o = 1 - s,
      l = e.x,
      c = e.y,
      h = e.z,
      d = o * l,
      p = o * c;
    return (
      this.set(
        d * l + s,
        d * c - a * h,
        d * h + a * c,
        0,
        d * c + a * h,
        p * c + s,
        p * h - a * l,
        0,
        d * h - a * c,
        p * h + a * l,
        o * h * h + s,
        0,
        0,
        0,
        0,
        1,
      ),
      this
    );
  }
  makeScale(e, i, s) {
    return (this.set(e, 0, 0, 0, 0, i, 0, 0, 0, 0, s, 0, 0, 0, 0, 1), this);
  }
  makeShear(e, i, s, a, o, l) {
    return (this.set(1, s, o, 0, e, 1, l, 0, i, a, 1, 0, 0, 0, 0, 1), this);
  }
  compose(e, i, s) {
    const a = this.elements,
      o = i._x,
      l = i._y,
      c = i._z,
      h = i._w,
      d = o + o,
      p = l + l,
      f = c + c,
      _ = o * d,
      x = o * p,
      b = o * f,
      T = l * p,
      M = l * f,
      w = c * f,
      D = h * d,
      R = h * p,
      P = h * f,
      U = s.x,
      O = s.y,
      N = s.z;
    return (
      (a[0] = (1 - (T + w)) * U),
      (a[1] = (x + P) * U),
      (a[2] = (b - R) * U),
      (a[3] = 0),
      (a[4] = (x - P) * O),
      (a[5] = (1 - (_ + w)) * O),
      (a[6] = (M + D) * O),
      (a[7] = 0),
      (a[8] = (b + R) * N),
      (a[9] = (M - D) * N),
      (a[10] = (1 - (_ + T)) * N),
      (a[11] = 0),
      (a[12] = e.x),
      (a[13] = e.y),
      (a[14] = e.z),
      (a[15] = 1),
      this
    );
  }
  decompose(e, i, s) {
    const a = this.elements;
    let o = _v1$5$1.set(a[0], a[1], a[2]).length();
    const l = _v1$5$1.set(a[4], a[5], a[6]).length(),
      c = _v1$5$1.set(a[8], a[9], a[10]).length();
    (this.determinant() < 0 && (o = -o),
      (e.x = a[12]),
      (e.y = a[13]),
      (e.z = a[14]),
      _m1$2.copy(this));
    const d = 1 / o,
      p = 1 / l,
      f = 1 / c;
    return (
      (_m1$2.elements[0] *= d),
      (_m1$2.elements[1] *= d),
      (_m1$2.elements[2] *= d),
      (_m1$2.elements[4] *= p),
      (_m1$2.elements[5] *= p),
      (_m1$2.elements[6] *= p),
      (_m1$2.elements[8] *= f),
      (_m1$2.elements[9] *= f),
      (_m1$2.elements[10] *= f),
      i.setFromRotationMatrix(_m1$2),
      (s.x = o),
      (s.y = l),
      (s.z = c),
      this
    );
  }
  makePerspective(e, i, s, a, o, l, c = WebGLCoordinateSystem, h = !1) {
    const d = this.elements,
      p = (2 * o) / (i - e),
      f = (2 * o) / (s - a),
      _ = (i + e) / (i - e),
      x = (s + a) / (s - a);
    let b, T;
    if (h) ((b = o / (l - o)), (T = (l * o) / (l - o)));
    else if (c === WebGLCoordinateSystem)
      ((b = -(l + o) / (l - o)), (T = (-2 * l * o) / (l - o)));
    else if (c === WebGPUCoordinateSystem)
      ((b = -l / (l - o)), (T = (-l * o) / (l - o)));
    else
      throw new Error(
        "THREE.Matrix4.makePerspective(): Invalid coordinate system: " + c,
      );
    return (
      (d[0] = p),
      (d[4] = 0),
      (d[8] = _),
      (d[12] = 0),
      (d[1] = 0),
      (d[5] = f),
      (d[9] = x),
      (d[13] = 0),
      (d[2] = 0),
      (d[6] = 0),
      (d[10] = b),
      (d[14] = T),
      (d[3] = 0),
      (d[7] = 0),
      (d[11] = -1),
      (d[15] = 0),
      this
    );
  }
  makeOrthographic(e, i, s, a, o, l, c = WebGLCoordinateSystem, h = !1) {
    const d = this.elements,
      p = 2 / (i - e),
      f = 2 / (s - a),
      _ = -(i + e) / (i - e),
      x = -(s + a) / (s - a);
    let b, T;
    if (h) ((b = 1 / (l - o)), (T = l / (l - o)));
    else if (c === WebGLCoordinateSystem)
      ((b = -2 / (l - o)), (T = -(l + o) / (l - o)));
    else if (c === WebGPUCoordinateSystem)
      ((b = -1 / (l - o)), (T = -o / (l - o)));
    else
      throw new Error(
        "THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + c,
      );
    return (
      (d[0] = p),
      (d[4] = 0),
      (d[8] = 0),
      (d[12] = _),
      (d[1] = 0),
      (d[5] = f),
      (d[9] = 0),
      (d[13] = x),
      (d[2] = 0),
      (d[6] = 0),
      (d[10] = b),
      (d[14] = T),
      (d[3] = 0),
      (d[7] = 0),
      (d[11] = 0),
      (d[15] = 1),
      this
    );
  }
  equals(e) {
    const i = this.elements,
      s = e.elements;
    for (let a = 0; a < 16; a++) if (i[a] !== s[a]) return !1;
    return !0;
  }
  fromArray(e, i = 0) {
    for (let s = 0; s < 16; s++) this.elements[s] = e[s + i];
    return this;
  }
  toArray(e = [], i = 0) {
    const s = this.elements;
    return (
      (e[i] = s[0]),
      (e[i + 1] = s[1]),
      (e[i + 2] = s[2]),
      (e[i + 3] = s[3]),
      (e[i + 4] = s[4]),
      (e[i + 5] = s[5]),
      (e[i + 6] = s[6]),
      (e[i + 7] = s[7]),
      (e[i + 8] = s[8]),
      (e[i + 9] = s[9]),
      (e[i + 10] = s[10]),
      (e[i + 11] = s[11]),
      (e[i + 12] = s[12]),
      (e[i + 13] = s[13]),
      (e[i + 14] = s[14]),
      (e[i + 15] = s[15]),
      e
    );
  }
}
const _v1$5$1 = new Vector3(),
  _m1$2 = new Matrix4(),
  _zero = new Vector3(0, 0, 0),
  _one = new Vector3(1, 1, 1),
  _x = new Vector3(),
  _y = new Vector3(),
  _z = new Vector3(),
  _matrix$2 = new Matrix4(),
  _quaternion$3 = new Quaternion();
class Euler {
  constructor(e = 0, i = 0, s = 0, a = Euler.DEFAULT_ORDER) {
    ((this.isEuler = !0),
      (this._x = e),
      (this._y = i),
      (this._z = s),
      (this._order = a));
  }
  get x() {
    return this._x;
  }
  set x(e) {
    ((this._x = e), this._onChangeCallback());
  }
  get y() {
    return this._y;
  }
  set y(e) {
    ((this._y = e), this._onChangeCallback());
  }
  get z() {
    return this._z;
  }
  set z(e) {
    ((this._z = e), this._onChangeCallback());
  }
  get order() {
    return this._order;
  }
  set order(e) {
    ((this._order = e), this._onChangeCallback());
  }
  set(e, i, s, a = this._order) {
    return (
      (this._x = e),
      (this._y = i),
      (this._z = s),
      (this._order = a),
      this._onChangeCallback(),
      this
    );
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return (
      (this._x = e._x),
      (this._y = e._y),
      (this._z = e._z),
      (this._order = e._order),
      this._onChangeCallback(),
      this
    );
  }
  setFromRotationMatrix(e, i = this._order, s = !0) {
    const a = e.elements,
      o = a[0],
      l = a[4],
      c = a[8],
      h = a[1],
      d = a[5],
      p = a[9],
      f = a[2],
      _ = a[6],
      x = a[10];
    switch (i) {
      case "XYZ":
        ((this._y = Math.asin(clamp(c, -1, 1))),
          Math.abs(c) < 0.9999999
            ? ((this._x = Math.atan2(-p, x)), (this._z = Math.atan2(-l, o)))
            : ((this._x = Math.atan2(_, d)), (this._z = 0)));
        break;
      case "YXZ":
        ((this._x = Math.asin(-clamp(p, -1, 1))),
          Math.abs(p) < 0.9999999
            ? ((this._y = Math.atan2(c, x)), (this._z = Math.atan2(h, d)))
            : ((this._y = Math.atan2(-f, o)), (this._z = 0)));
        break;
      case "ZXY":
        ((this._x = Math.asin(clamp(_, -1, 1))),
          Math.abs(_) < 0.9999999
            ? ((this._y = Math.atan2(-f, x)), (this._z = Math.atan2(-l, d)))
            : ((this._y = 0), (this._z = Math.atan2(h, o))));
        break;
      case "ZYX":
        ((this._y = Math.asin(-clamp(f, -1, 1))),
          Math.abs(f) < 0.9999999
            ? ((this._x = Math.atan2(_, x)), (this._z = Math.atan2(h, o)))
            : ((this._x = 0), (this._z = Math.atan2(-l, d))));
        break;
      case "YZX":
        ((this._z = Math.asin(clamp(h, -1, 1))),
          Math.abs(h) < 0.9999999
            ? ((this._x = Math.atan2(-p, d)), (this._y = Math.atan2(-f, o)))
            : ((this._x = 0), (this._y = Math.atan2(c, x))));
        break;
      case "XZY":
        ((this._z = Math.asin(-clamp(l, -1, 1))),
          Math.abs(l) < 0.9999999
            ? ((this._x = Math.atan2(_, d)), (this._y = Math.atan2(c, o)))
            : ((this._x = Math.atan2(-p, x)), (this._y = 0)));
        break;
      default:
        console.warn(
          "THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " +
            i,
        );
    }
    return ((this._order = i), s === !0 && this._onChangeCallback(), this);
  }
  setFromQuaternion(e, i, s) {
    return (
      _matrix$2.makeRotationFromQuaternion(e),
      this.setFromRotationMatrix(_matrix$2, i, s)
    );
  }
  setFromVector3(e, i = this._order) {
    return this.set(e.x, e.y, e.z, i);
  }
  reorder(e) {
    return (
      _quaternion$3.setFromEuler(this),
      this.setFromQuaternion(_quaternion$3, e)
    );
  }
  equals(e) {
    return (
      e._x === this._x &&
      e._y === this._y &&
      e._z === this._z &&
      e._order === this._order
    );
  }
  fromArray(e) {
    return (
      (this._x = e[0]),
      (this._y = e[1]),
      (this._z = e[2]),
      e[3] !== void 0 && (this._order = e[3]),
      this._onChangeCallback(),
      this
    );
  }
  toArray(e = [], i = 0) {
    return (
      (e[i] = this._x),
      (e[i + 1] = this._y),
      (e[i + 2] = this._z),
      (e[i + 3] = this._order),
      e
    );
  }
  _onChange(e) {
    return ((this._onChangeCallback = e), this);
  }
  _onChangeCallback() {}
  *[Symbol.iterator]() {
    (yield this._x, yield this._y, yield this._z, yield this._order);
  }
}
Euler.DEFAULT_ORDER = "XYZ";
class Layers {
  constructor() {
    this.mask = 1;
  }
  set(e) {
    this.mask = ((1 << e) | 0) >>> 0;
  }
  enable(e) {
    this.mask |= (1 << e) | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(e) {
    this.mask ^= (1 << e) | 0;
  }
  disable(e) {
    this.mask &= ~((1 << e) | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  isEnabled(e) {
    return (this.mask & ((1 << e) | 0)) !== 0;
  }
}
let _object3DId = 0;
const _v1$4$1 = new Vector3(),
  _q1$2 = new Quaternion(),
  _m1$1$1 = new Matrix4(),
  _target = new Vector3(),
  _position$3 = new Vector3(),
  _scale$2 = new Vector3(),
  _quaternion$2 = new Quaternion(),
  _xAxis = new Vector3(1, 0, 0),
  _yAxis = new Vector3(0, 1, 0),
  _zAxis = new Vector3(0, 0, 1),
  _addedEvent = { type: "added" },
  _removedEvent = { type: "removed" },
  _childaddedEvent = { type: "childadded", child: null },
  _childremovedEvent = { type: "childremoved", child: null };
class Object3D extends EventDispatcher {
  constructor() {
    (super(),
      (this.isObject3D = !0),
      Object.defineProperty(this, "id", { value: _object3DId++ }),
      (this.uuid = generateUUID()),
      (this.name = ""),
      (this.type = "Object3D"),
      (this.parent = null),
      (this.children = []),
      (this.up = Object3D.DEFAULT_UP.clone()));
    const e = new Vector3(),
      i = new Euler(),
      s = new Quaternion(),
      a = new Vector3(1, 1, 1);
    function o() {
      s.setFromEuler(i, !1);
    }
    function l() {
      i.setFromQuaternion(s, void 0, !1);
    }
    (i._onChange(o),
      s._onChange(l),
      Object.defineProperties(this, {
        position: { configurable: !0, enumerable: !0, value: e },
        rotation: { configurable: !0, enumerable: !0, value: i },
        quaternion: { configurable: !0, enumerable: !0, value: s },
        scale: { configurable: !0, enumerable: !0, value: a },
        modelViewMatrix: { value: new Matrix4() },
        normalMatrix: { value: new Matrix3() },
      }),
      (this.matrix = new Matrix4()),
      (this.matrixWorld = new Matrix4()),
      (this.matrixAutoUpdate = Object3D.DEFAULT_MATRIX_AUTO_UPDATE),
      (this.matrixWorldAutoUpdate = Object3D.DEFAULT_MATRIX_WORLD_AUTO_UPDATE),
      (this.matrixWorldNeedsUpdate = !1),
      (this.layers = new Layers()),
      (this.visible = !0),
      (this.castShadow = !1),
      (this.receiveShadow = !1),
      (this.frustumCulled = !0),
      (this.renderOrder = 0),
      (this.animations = []),
      (this.customDepthMaterial = void 0),
      (this.customDistanceMaterial = void 0),
      (this.userData = {}));
  }
  onBeforeShadow() {}
  onAfterShadow() {}
  onBeforeRender() {}
  onAfterRender() {}
  applyMatrix4(e) {
    (this.matrixAutoUpdate && this.updateMatrix(),
      this.matrix.premultiply(e),
      this.matrix.decompose(this.position, this.quaternion, this.scale));
  }
  applyQuaternion(e) {
    return (this.quaternion.premultiply(e), this);
  }
  setRotationFromAxisAngle(e, i) {
    this.quaternion.setFromAxisAngle(e, i);
  }
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, !0);
  }
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  rotateOnAxis(e, i) {
    return (
      _q1$2.setFromAxisAngle(e, i),
      this.quaternion.multiply(_q1$2),
      this
    );
  }
  rotateOnWorldAxis(e, i) {
    return (
      _q1$2.setFromAxisAngle(e, i),
      this.quaternion.premultiply(_q1$2),
      this
    );
  }
  rotateX(e) {
    return this.rotateOnAxis(_xAxis, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(_yAxis, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(_zAxis, e);
  }
  translateOnAxis(e, i) {
    return (
      _v1$4$1.copy(e).applyQuaternion(this.quaternion),
      this.position.add(_v1$4$1.multiplyScalar(i)),
      this
    );
  }
  translateX(e) {
    return this.translateOnAxis(_xAxis, e);
  }
  translateY(e) {
    return this.translateOnAxis(_yAxis, e);
  }
  translateZ(e) {
    return this.translateOnAxis(_zAxis, e);
  }
  localToWorld(e) {
    return (this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld));
  }
  worldToLocal(e) {
    return (
      this.updateWorldMatrix(!0, !1),
      e.applyMatrix4(_m1$1$1.copy(this.matrixWorld).invert())
    );
  }
  lookAt(e, i, s) {
    e.isVector3 ? _target.copy(e) : _target.set(e, i, s);
    const a = this.parent;
    (this.updateWorldMatrix(!0, !1),
      _position$3.setFromMatrixPosition(this.matrixWorld),
      this.isCamera || this.isLight
        ? _m1$1$1.lookAt(_position$3, _target, this.up)
        : _m1$1$1.lookAt(_target, _position$3, this.up),
      this.quaternion.setFromRotationMatrix(_m1$1$1),
      a &&
        (_m1$1$1.extractRotation(a.matrixWorld),
        _q1$2.setFromRotationMatrix(_m1$1$1),
        this.quaternion.premultiply(_q1$2.invert())));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let i = 0; i < arguments.length; i++) this.add(arguments[i]);
      return this;
    }
    return e === this
      ? (console.error(
          "THREE.Object3D.add: object can't be added as a child of itself.",
          e,
        ),
        this)
      : (e && e.isObject3D
          ? (e.removeFromParent(),
            (e.parent = this),
            this.children.push(e),
            e.dispatchEvent(_addedEvent),
            (_childaddedEvent.child = e),
            this.dispatchEvent(_childaddedEvent),
            (_childaddedEvent.child = null))
          : console.error(
              "THREE.Object3D.add: object not an instance of THREE.Object3D.",
              e,
            ),
        this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let s = 0; s < arguments.length; s++) this.remove(arguments[s]);
      return this;
    }
    const i = this.children.indexOf(e);
    return (
      i !== -1 &&
        ((e.parent = null),
        this.children.splice(i, 1),
        e.dispatchEvent(_removedEvent),
        (_childremovedEvent.child = e),
        this.dispatchEvent(_childremovedEvent),
        (_childremovedEvent.child = null)),
      this
    );
  }
  removeFromParent() {
    const e = this.parent;
    return (e !== null && e.remove(this), this);
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return (
      this.updateWorldMatrix(!0, !1),
      _m1$1$1.copy(this.matrixWorld).invert(),
      e.parent !== null &&
        (e.parent.updateWorldMatrix(!0, !1),
        _m1$1$1.multiply(e.parent.matrixWorld)),
      e.applyMatrix4(_m1$1$1),
      e.removeFromParent(),
      (e.parent = this),
      this.children.push(e),
      e.updateWorldMatrix(!1, !0),
      e.dispatchEvent(_addedEvent),
      (_childaddedEvent.child = e),
      this.dispatchEvent(_childaddedEvent),
      (_childaddedEvent.child = null),
      this
    );
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, i) {
    if (this[e] === i) return this;
    for (let s = 0, a = this.children.length; s < a; s++) {
      const l = this.children[s].getObjectByProperty(e, i);
      if (l !== void 0) return l;
    }
  }
  getObjectsByProperty(e, i, s = []) {
    this[e] === i && s.push(this);
    const a = this.children;
    for (let o = 0, l = a.length; o < l; o++)
      a[o].getObjectsByProperty(e, i, s);
    return s;
  }
  getWorldPosition(e) {
    return (
      this.updateWorldMatrix(!0, !1),
      e.setFromMatrixPosition(this.matrixWorld)
    );
  }
  getWorldQuaternion(e) {
    return (
      this.updateWorldMatrix(!0, !1),
      this.matrixWorld.decompose(_position$3, e, _scale$2),
      e
    );
  }
  getWorldScale(e) {
    return (
      this.updateWorldMatrix(!0, !1),
      this.matrixWorld.decompose(_position$3, _quaternion$2, e),
      e
    );
  }
  getWorldDirection(e) {
    this.updateWorldMatrix(!0, !1);
    const i = this.matrixWorld.elements;
    return e.set(i[8], i[9], i[10]).normalize();
  }
  raycast() {}
  traverse(e) {
    e(this);
    const i = this.children;
    for (let s = 0, a = i.length; s < a; s++) i[s].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === !1) return;
    e(this);
    const i = this.children;
    for (let s = 0, a = i.length; s < a; s++) i[s].traverseVisible(e);
  }
  traverseAncestors(e) {
    const i = this.parent;
    i !== null && (e(i), i.traverseAncestors(e));
  }
  updateMatrix() {
    (this.matrix.compose(this.position, this.quaternion, this.scale),
      (this.matrixWorldNeedsUpdate = !0));
  }
  updateMatrixWorld(e) {
    (this.matrixAutoUpdate && this.updateMatrix(),
      (this.matrixWorldNeedsUpdate || e) &&
        (this.matrixWorldAutoUpdate === !0 &&
          (this.parent === null
            ? this.matrixWorld.copy(this.matrix)
            : this.matrixWorld.multiplyMatrices(
                this.parent.matrixWorld,
                this.matrix,
              )),
        (this.matrixWorldNeedsUpdate = !1),
        (e = !0)));
    const i = this.children;
    for (let s = 0, a = i.length; s < a; s++) i[s].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, i) {
    const s = this.parent;
    if (
      (e === !0 && s !== null && s.updateWorldMatrix(!0, !1),
      this.matrixAutoUpdate && this.updateMatrix(),
      this.matrixWorldAutoUpdate === !0 &&
        (this.parent === null
          ? this.matrixWorld.copy(this.matrix)
          : this.matrixWorld.multiplyMatrices(
              this.parent.matrixWorld,
              this.matrix,
            )),
      i === !0)
    ) {
      const a = this.children;
      for (let o = 0, l = a.length; o < l; o++) a[o].updateWorldMatrix(!1, !0);
    }
  }
  toJSON(e) {
    const i = e === void 0 || typeof e == "string",
      s = {};
    i &&
      ((e = {
        geometries: {},
        materials: {},
        textures: {},
        images: {},
        shapes: {},
        skeletons: {},
        animations: {},
        nodes: {},
      }),
      (s.metadata = {
        version: 4.7,
        type: "Object",
        generator: "Object3D.toJSON",
      }));
    const a = {};
    ((a.uuid = this.uuid),
      (a.type = this.type),
      this.name !== "" && (a.name = this.name),
      this.castShadow === !0 && (a.castShadow = !0),
      this.receiveShadow === !0 && (a.receiveShadow = !0),
      this.visible === !1 && (a.visible = !1),
      this.frustumCulled === !1 && (a.frustumCulled = !1),
      this.renderOrder !== 0 && (a.renderOrder = this.renderOrder),
      Object.keys(this.userData).length > 0 && (a.userData = this.userData),
      (a.layers = this.layers.mask),
      (a.matrix = this.matrix.toArray()),
      (a.up = this.up.toArray()),
      this.matrixAutoUpdate === !1 && (a.matrixAutoUpdate = !1),
      this.isInstancedMesh &&
        ((a.type = "InstancedMesh"),
        (a.count = this.count),
        (a.instanceMatrix = this.instanceMatrix.toJSON()),
        this.instanceColor !== null &&
          (a.instanceColor = this.instanceColor.toJSON())),
      this.isBatchedMesh &&
        ((a.type = "BatchedMesh"),
        (a.perObjectFrustumCulled = this.perObjectFrustumCulled),
        (a.sortObjects = this.sortObjects),
        (a.drawRanges = this._drawRanges),
        (a.reservedRanges = this._reservedRanges),
        (a.geometryInfo = this._geometryInfo.map((c) => ({
          ...c,
          boundingBox: c.boundingBox ? c.boundingBox.toJSON() : void 0,
          boundingSphere: c.boundingSphere ? c.boundingSphere.toJSON() : void 0,
        }))),
        (a.instanceInfo = this._instanceInfo.map((c) => ({ ...c }))),
        (a.availableInstanceIds = this._availableInstanceIds.slice()),
        (a.availableGeometryIds = this._availableGeometryIds.slice()),
        (a.nextIndexStart = this._nextIndexStart),
        (a.nextVertexStart = this._nextVertexStart),
        (a.geometryCount = this._geometryCount),
        (a.maxInstanceCount = this._maxInstanceCount),
        (a.maxVertexCount = this._maxVertexCount),
        (a.maxIndexCount = this._maxIndexCount),
        (a.geometryInitialized = this._geometryInitialized),
        (a.matricesTexture = this._matricesTexture.toJSON(e)),
        (a.indirectTexture = this._indirectTexture.toJSON(e)),
        this._colorsTexture !== null &&
          (a.colorsTexture = this._colorsTexture.toJSON(e)),
        this.boundingSphere !== null &&
          (a.boundingSphere = this.boundingSphere.toJSON()),
        this.boundingBox !== null &&
          (a.boundingBox = this.boundingBox.toJSON())));
    function o(c, h) {
      return (c[h.uuid] === void 0 && (c[h.uuid] = h.toJSON(e)), h.uuid);
    }
    if (this.isScene)
      (this.background &&
        (this.background.isColor
          ? (a.background = this.background.toJSON())
          : this.background.isTexture &&
            (a.background = this.background.toJSON(e).uuid)),
        this.environment &&
          this.environment.isTexture &&
          this.environment.isRenderTargetTexture !== !0 &&
          (a.environment = this.environment.toJSON(e).uuid));
    else if (this.isMesh || this.isLine || this.isPoints) {
      a.geometry = o(e.geometries, this.geometry);
      const c = this.geometry.parameters;
      if (c !== void 0 && c.shapes !== void 0) {
        const h = c.shapes;
        if (Array.isArray(h))
          for (let d = 0, p = h.length; d < p; d++) {
            const f = h[d];
            o(e.shapes, f);
          }
        else o(e.shapes, h);
      }
    }
    if (
      (this.isSkinnedMesh &&
        ((a.bindMode = this.bindMode),
        (a.bindMatrix = this.bindMatrix.toArray()),
        this.skeleton !== void 0 &&
          (o(e.skeletons, this.skeleton), (a.skeleton = this.skeleton.uuid))),
      this.material !== void 0)
    )
      if (Array.isArray(this.material)) {
        const c = [];
        for (let h = 0, d = this.material.length; h < d; h++)
          c.push(o(e.materials, this.material[h]));
        a.material = c;
      } else a.material = o(e.materials, this.material);
    if (this.children.length > 0) {
      a.children = [];
      for (let c = 0; c < this.children.length; c++)
        a.children.push(this.children[c].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      a.animations = [];
      for (let c = 0; c < this.animations.length; c++) {
        const h = this.animations[c];
        a.animations.push(o(e.animations, h));
      }
    }
    if (i) {
      const c = l(e.geometries),
        h = l(e.materials),
        d = l(e.textures),
        p = l(e.images),
        f = l(e.shapes),
        _ = l(e.skeletons),
        x = l(e.animations),
        b = l(e.nodes);
      (c.length > 0 && (s.geometries = c),
        h.length > 0 && (s.materials = h),
        d.length > 0 && (s.textures = d),
        p.length > 0 && (s.images = p),
        f.length > 0 && (s.shapes = f),
        _.length > 0 && (s.skeletons = _),
        x.length > 0 && (s.animations = x),
        b.length > 0 && (s.nodes = b));
    }
    return ((s.object = a), s);
    function l(c) {
      const h = [];
      for (const d in c) {
        const p = c[d];
        (delete p.metadata, h.push(p));
      }
      return h;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, i = !0) {
    if (
      ((this.name = e.name),
      this.up.copy(e.up),
      this.position.copy(e.position),
      (this.rotation.order = e.rotation.order),
      this.quaternion.copy(e.quaternion),
      this.scale.copy(e.scale),
      this.matrix.copy(e.matrix),
      this.matrixWorld.copy(e.matrixWorld),
      (this.matrixAutoUpdate = e.matrixAutoUpdate),
      (this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate),
      (this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate),
      (this.layers.mask = e.layers.mask),
      (this.visible = e.visible),
      (this.castShadow = e.castShadow),
      (this.receiveShadow = e.receiveShadow),
      (this.frustumCulled = e.frustumCulled),
      (this.renderOrder = e.renderOrder),
      (this.animations = e.animations.slice()),
      (this.userData = JSON.parse(JSON.stringify(e.userData))),
      i === !0)
    )
      for (let s = 0; s < e.children.length; s++) {
        const a = e.children[s];
        this.add(a.clone());
      }
    return this;
  }
}
Object3D.DEFAULT_UP = new Vector3(0, 1, 0);
Object3D.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Object3D.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const _v0$1$1 = new Vector3(),
  _v1$3$1 = new Vector3(),
  _v2$2$1 = new Vector3(),
  _v3$2 = new Vector3(),
  _vab = new Vector3(),
  _vac = new Vector3(),
  _vbc = new Vector3(),
  _vap = new Vector3(),
  _vbp = new Vector3(),
  _vcp = new Vector3(),
  _v40 = new Vector4(),
  _v41 = new Vector4(),
  _v42 = new Vector4();
class Triangle {
  constructor(e = new Vector3(), i = new Vector3(), s = new Vector3()) {
    ((this.a = e), (this.b = i), (this.c = s));
  }
  static getNormal(e, i, s, a) {
    (a.subVectors(s, i), _v0$1$1.subVectors(e, i), a.cross(_v0$1$1));
    const o = a.lengthSq();
    return o > 0 ? a.multiplyScalar(1 / Math.sqrt(o)) : a.set(0, 0, 0);
  }
  static getBarycoord(e, i, s, a, o) {
    (_v0$1$1.subVectors(a, i),
      _v1$3$1.subVectors(s, i),
      _v2$2$1.subVectors(e, i));
    const l = _v0$1$1.dot(_v0$1$1),
      c = _v0$1$1.dot(_v1$3$1),
      h = _v0$1$1.dot(_v2$2$1),
      d = _v1$3$1.dot(_v1$3$1),
      p = _v1$3$1.dot(_v2$2$1),
      f = l * d - c * c;
    if (f === 0) return (o.set(0, 0, 0), null);
    const _ = 1 / f,
      x = (d * h - c * p) * _,
      b = (l * p - c * h) * _;
    return o.set(1 - x - b, b, x);
  }
  static containsPoint(e, i, s, a) {
    return this.getBarycoord(e, i, s, a, _v3$2) === null
      ? !1
      : _v3$2.x >= 0 && _v3$2.y >= 0 && _v3$2.x + _v3$2.y <= 1;
  }
  static getInterpolation(e, i, s, a, o, l, c, h) {
    return this.getBarycoord(e, i, s, a, _v3$2) === null
      ? ((h.x = 0),
        (h.y = 0),
        "z" in h && (h.z = 0),
        "w" in h && (h.w = 0),
        null)
      : (h.setScalar(0),
        h.addScaledVector(o, _v3$2.x),
        h.addScaledVector(l, _v3$2.y),
        h.addScaledVector(c, _v3$2.z),
        h);
  }
  static getInterpolatedAttribute(e, i, s, a, o, l) {
    return (
      _v40.setScalar(0),
      _v41.setScalar(0),
      _v42.setScalar(0),
      _v40.fromBufferAttribute(e, i),
      _v41.fromBufferAttribute(e, s),
      _v42.fromBufferAttribute(e, a),
      l.setScalar(0),
      l.addScaledVector(_v40, o.x),
      l.addScaledVector(_v41, o.y),
      l.addScaledVector(_v42, o.z),
      l
    );
  }
  static isFrontFacing(e, i, s, a) {
    return (
      _v0$1$1.subVectors(s, i),
      _v1$3$1.subVectors(e, i),
      _v0$1$1.cross(_v1$3$1).dot(a) < 0
    );
  }
  set(e, i, s) {
    return (this.a.copy(e), this.b.copy(i), this.c.copy(s), this);
  }
  setFromPointsAndIndices(e, i, s, a) {
    return (this.a.copy(e[i]), this.b.copy(e[s]), this.c.copy(e[a]), this);
  }
  setFromAttributeAndIndices(e, i, s, a) {
    return (
      this.a.fromBufferAttribute(e, i),
      this.b.fromBufferAttribute(e, s),
      this.c.fromBufferAttribute(e, a),
      this
    );
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return (this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this);
  }
  getArea() {
    return (
      _v0$1$1.subVectors(this.c, this.b),
      _v1$3$1.subVectors(this.a, this.b),
      _v0$1$1.cross(_v1$3$1).length() * 0.5
    );
  }
  getMidpoint(e) {
    return e
      .addVectors(this.a, this.b)
      .add(this.c)
      .multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return Triangle.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, i) {
    return Triangle.getBarycoord(e, this.a, this.b, this.c, i);
  }
  getInterpolation(e, i, s, a, o) {
    return Triangle.getInterpolation(e, this.a, this.b, this.c, i, s, a, o);
  }
  containsPoint(e) {
    return Triangle.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return Triangle.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, i) {
    const s = this.a,
      a = this.b,
      o = this.c;
    let l, c;
    (_vab.subVectors(a, s), _vac.subVectors(o, s), _vap.subVectors(e, s));
    const h = _vab.dot(_vap),
      d = _vac.dot(_vap);
    if (h <= 0 && d <= 0) return i.copy(s);
    _vbp.subVectors(e, a);
    const p = _vab.dot(_vbp),
      f = _vac.dot(_vbp);
    if (p >= 0 && f <= p) return i.copy(a);
    const _ = h * f - p * d;
    if (_ <= 0 && h >= 0 && p <= 0)
      return ((l = h / (h - p)), i.copy(s).addScaledVector(_vab, l));
    _vcp.subVectors(e, o);
    const x = _vab.dot(_vcp),
      b = _vac.dot(_vcp);
    if (b >= 0 && x <= b) return i.copy(o);
    const T = x * d - h * b;
    if (T <= 0 && d >= 0 && b <= 0)
      return ((c = d / (d - b)), i.copy(s).addScaledVector(_vac, c));
    const M = p * b - x * f;
    if (M <= 0 && f - p >= 0 && x - b >= 0)
      return (
        _vbc.subVectors(o, a),
        (c = (f - p) / (f - p + (x - b))),
        i.copy(a).addScaledVector(_vbc, c)
      );
    const w = 1 / (M + T + _);
    return (
      (l = T * w),
      (c = _ * w),
      i.copy(s).addScaledVector(_vab, l).addScaledVector(_vac, c)
    );
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
const _colorKeywords = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074,
  },
  _hslA = { h: 0, s: 0, l: 0 },
  _hslB = { h: 0, s: 0, l: 0 };
function hue2rgb(r, e, i) {
  return (
    i < 0 && (i += 1),
    i > 1 && (i -= 1),
    i < 1 / 6
      ? r + (e - r) * 6 * i
      : i < 1 / 2
        ? e
        : i < 2 / 3
          ? r + (e - r) * 6 * (2 / 3 - i)
          : r
  );
}
class Color {
  constructor(e, i, s) {
    return (
      (this.isColor = !0),
      (this.r = 1),
      (this.g = 1),
      (this.b = 1),
      this.set(e, i, s)
    );
  }
  set(e, i, s) {
    if (i === void 0 && s === void 0) {
      const a = e;
      a && a.isColor
        ? this.copy(a)
        : typeof a == "number"
          ? this.setHex(a)
          : typeof a == "string" && this.setStyle(a);
    } else this.setRGB(e, i, s);
    return this;
  }
  setScalar(e) {
    return ((this.r = e), (this.g = e), (this.b = e), this);
  }
  setHex(e, i = SRGBColorSpace) {
    return (
      (e = Math.floor(e)),
      (this.r = ((e >> 16) & 255) / 255),
      (this.g = ((e >> 8) & 255) / 255),
      (this.b = (e & 255) / 255),
      ColorManagement.colorSpaceToWorking(this, i),
      this
    );
  }
  setRGB(e, i, s, a = ColorManagement.workingColorSpace) {
    return (
      (this.r = e),
      (this.g = i),
      (this.b = s),
      ColorManagement.colorSpaceToWorking(this, a),
      this
    );
  }
  setHSL(e, i, s, a = ColorManagement.workingColorSpace) {
    if (
      ((e = euclideanModulo(e, 1)),
      (i = clamp(i, 0, 1)),
      (s = clamp(s, 0, 1)),
      i === 0)
    )
      this.r = this.g = this.b = s;
    else {
      const o = s <= 0.5 ? s * (1 + i) : s + i - s * i,
        l = 2 * s - o;
      ((this.r = hue2rgb(l, o, e + 1 / 3)),
        (this.g = hue2rgb(l, o, e)),
        (this.b = hue2rgb(l, o, e - 1 / 3)));
    }
    return (ColorManagement.colorSpaceToWorking(this, a), this);
  }
  setStyle(e, i = SRGBColorSpace) {
    function s(o) {
      o !== void 0 &&
        parseFloat(o) < 1 &&
        console.warn(
          "THREE.Color: Alpha component of " + e + " will be ignored.",
        );
    }
    let a;
    if ((a = /^(\w+)\(([^\)]*)\)/.exec(e))) {
      let o;
      const l = a[1],
        c = a[2];
      switch (l) {
        case "rgb":
        case "rgba":
          if (
            (o =
              /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                c,
              ))
          )
            return (
              s(o[4]),
              this.setRGB(
                Math.min(255, parseInt(o[1], 10)) / 255,
                Math.min(255, parseInt(o[2], 10)) / 255,
                Math.min(255, parseInt(o[3], 10)) / 255,
                i,
              )
            );
          if (
            (o =
              /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                c,
              ))
          )
            return (
              s(o[4]),
              this.setRGB(
                Math.min(100, parseInt(o[1], 10)) / 100,
                Math.min(100, parseInt(o[2], 10)) / 100,
                Math.min(100, parseInt(o[3], 10)) / 100,
                i,
              )
            );
          break;
        case "hsl":
        case "hsla":
          if (
            (o =
              /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                c,
              ))
          )
            return (
              s(o[4]),
              this.setHSL(
                parseFloat(o[1]) / 360,
                parseFloat(o[2]) / 100,
                parseFloat(o[3]) / 100,
                i,
              )
            );
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + e);
      }
    } else if ((a = /^\#([A-Fa-f\d]+)$/.exec(e))) {
      const o = a[1],
        l = o.length;
      if (l === 3)
        return this.setRGB(
          parseInt(o.charAt(0), 16) / 15,
          parseInt(o.charAt(1), 16) / 15,
          parseInt(o.charAt(2), 16) / 15,
          i,
        );
      if (l === 6) return this.setHex(parseInt(o, 16), i);
      console.warn("THREE.Color: Invalid hex color " + e);
    } else if (e && e.length > 0) return this.setColorName(e, i);
    return this;
  }
  setColorName(e, i = SRGBColorSpace) {
    const s = _colorKeywords[e.toLowerCase()];
    return (
      s !== void 0
        ? this.setHex(s, i)
        : console.warn("THREE.Color: Unknown color " + e),
      this
    );
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return ((this.r = e.r), (this.g = e.g), (this.b = e.b), this);
  }
  copySRGBToLinear(e) {
    return (
      (this.r = SRGBToLinear(e.r)),
      (this.g = SRGBToLinear(e.g)),
      (this.b = SRGBToLinear(e.b)),
      this
    );
  }
  copyLinearToSRGB(e) {
    return (
      (this.r = LinearToSRGB(e.r)),
      (this.g = LinearToSRGB(e.g)),
      (this.b = LinearToSRGB(e.b)),
      this
    );
  }
  convertSRGBToLinear() {
    return (this.copySRGBToLinear(this), this);
  }
  convertLinearToSRGB() {
    return (this.copyLinearToSRGB(this), this);
  }
  getHex(e = SRGBColorSpace) {
    return (
      ColorManagement.workingToColorSpace(_color.copy(this), e),
      Math.round(clamp(_color.r * 255, 0, 255)) * 65536 +
        Math.round(clamp(_color.g * 255, 0, 255)) * 256 +
        Math.round(clamp(_color.b * 255, 0, 255))
    );
  }
  getHexString(e = SRGBColorSpace) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, i = ColorManagement.workingColorSpace) {
    ColorManagement.workingToColorSpace(_color.copy(this), i);
    const s = _color.r,
      a = _color.g,
      o = _color.b,
      l = Math.max(s, a, o),
      c = Math.min(s, a, o);
    let h, d;
    const p = (c + l) / 2;
    if (c === l) ((h = 0), (d = 0));
    else {
      const f = l - c;
      switch (((d = p <= 0.5 ? f / (l + c) : f / (2 - l - c)), l)) {
        case s:
          h = (a - o) / f + (a < o ? 6 : 0);
          break;
        case a:
          h = (o - s) / f + 2;
          break;
        case o:
          h = (s - a) / f + 4;
          break;
      }
      h /= 6;
    }
    return ((e.h = h), (e.s = d), (e.l = p), e);
  }
  getRGB(e, i = ColorManagement.workingColorSpace) {
    return (
      ColorManagement.workingToColorSpace(_color.copy(this), i),
      (e.r = _color.r),
      (e.g = _color.g),
      (e.b = _color.b),
      e
    );
  }
  getStyle(e = SRGBColorSpace) {
    ColorManagement.workingToColorSpace(_color.copy(this), e);
    const i = _color.r,
      s = _color.g,
      a = _color.b;
    return e !== SRGBColorSpace
      ? `color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${a.toFixed(3)})`
      : `rgb(${Math.round(i * 255)},${Math.round(s * 255)},${Math.round(a * 255)})`;
  }
  offsetHSL(e, i, s) {
    return (
      this.getHSL(_hslA),
      this.setHSL(_hslA.h + e, _hslA.s + i, _hslA.l + s)
    );
  }
  add(e) {
    return ((this.r += e.r), (this.g += e.g), (this.b += e.b), this);
  }
  addColors(e, i) {
    return (
      (this.r = e.r + i.r),
      (this.g = e.g + i.g),
      (this.b = e.b + i.b),
      this
    );
  }
  addScalar(e) {
    return ((this.r += e), (this.g += e), (this.b += e), this);
  }
  sub(e) {
    return (
      (this.r = Math.max(0, this.r - e.r)),
      (this.g = Math.max(0, this.g - e.g)),
      (this.b = Math.max(0, this.b - e.b)),
      this
    );
  }
  multiply(e) {
    return ((this.r *= e.r), (this.g *= e.g), (this.b *= e.b), this);
  }
  multiplyScalar(e) {
    return ((this.r *= e), (this.g *= e), (this.b *= e), this);
  }
  lerp(e, i) {
    return (
      (this.r += (e.r - this.r) * i),
      (this.g += (e.g - this.g) * i),
      (this.b += (e.b - this.b) * i),
      this
    );
  }
  lerpColors(e, i, s) {
    return (
      (this.r = e.r + (i.r - e.r) * s),
      (this.g = e.g + (i.g - e.g) * s),
      (this.b = e.b + (i.b - e.b) * s),
      this
    );
  }
  lerpHSL(e, i) {
    (this.getHSL(_hslA), e.getHSL(_hslB));
    const s = lerp(_hslA.h, _hslB.h, i),
      a = lerp(_hslA.s, _hslB.s, i),
      o = lerp(_hslA.l, _hslB.l, i);
    return (this.setHSL(s, a, o), this);
  }
  setFromVector3(e) {
    return ((this.r = e.x), (this.g = e.y), (this.b = e.z), this);
  }
  applyMatrix3(e) {
    const i = this.r,
      s = this.g,
      a = this.b,
      o = e.elements;
    return (
      (this.r = o[0] * i + o[3] * s + o[6] * a),
      (this.g = o[1] * i + o[4] * s + o[7] * a),
      (this.b = o[2] * i + o[5] * s + o[8] * a),
      this
    );
  }
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  fromArray(e, i = 0) {
    return ((this.r = e[i]), (this.g = e[i + 1]), (this.b = e[i + 2]), this);
  }
  toArray(e = [], i = 0) {
    return ((e[i] = this.r), (e[i + 1] = this.g), (e[i + 2] = this.b), e);
  }
  fromBufferAttribute(e, i) {
    return (
      (this.r = e.getX(i)),
      (this.g = e.getY(i)),
      (this.b = e.getZ(i)),
      this
    );
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    (yield this.r, yield this.g, yield this.b);
  }
}
const _color = new Color();
Color.NAMES = _colorKeywords;
let _materialId = 0;
class Material extends EventDispatcher {
  constructor() {
    (super(),
      (this.isMaterial = !0),
      Object.defineProperty(this, "id", { value: _materialId++ }),
      (this.uuid = generateUUID()),
      (this.name = ""),
      (this.type = "Material"),
      (this.blending = NormalBlending),
      (this.side = FrontSide),
      (this.vertexColors = !1),
      (this.opacity = 1),
      (this.transparent = !1),
      (this.alphaHash = !1),
      (this.blendSrc = SrcAlphaFactor),
      (this.blendDst = OneMinusSrcAlphaFactor),
      (this.blendEquation = AddEquation),
      (this.blendSrcAlpha = null),
      (this.blendDstAlpha = null),
      (this.blendEquationAlpha = null),
      (this.blendColor = new Color(0, 0, 0)),
      (this.blendAlpha = 0),
      (this.depthFunc = LessEqualDepth),
      (this.depthTest = !0),
      (this.depthWrite = !0),
      (this.stencilWriteMask = 255),
      (this.stencilFunc = AlwaysStencilFunc),
      (this.stencilRef = 0),
      (this.stencilFuncMask = 255),
      (this.stencilFail = KeepStencilOp),
      (this.stencilZFail = KeepStencilOp),
      (this.stencilZPass = KeepStencilOp),
      (this.stencilWrite = !1),
      (this.clippingPlanes = null),
      (this.clipIntersection = !1),
      (this.clipShadows = !1),
      (this.shadowSide = null),
      (this.colorWrite = !0),
      (this.precision = null),
      (this.polygonOffset = !1),
      (this.polygonOffsetFactor = 0),
      (this.polygonOffsetUnits = 0),
      (this.dithering = !1),
      (this.alphaToCoverage = !1),
      (this.premultipliedAlpha = !1),
      (this.forceSinglePass = !1),
      (this.allowOverride = !0),
      (this.visible = !0),
      (this.toneMapped = !0),
      (this.userData = {}),
      (this.version = 0),
      (this._alphaTest = 0));
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    (this._alphaTest > 0 != e > 0 && this.version++, (this._alphaTest = e));
  }
  onBeforeRender() {}
  onBeforeCompile() {}
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(e) {
    if (e !== void 0)
      for (const i in e) {
        const s = e[i];
        if (s === void 0) {
          console.warn(
            `THREE.Material: parameter '${i}' has value of undefined.`,
          );
          continue;
        }
        const a = this[i];
        if (a === void 0) {
          console.warn(
            `THREE.Material: '${i}' is not a property of THREE.${this.type}.`,
          );
          continue;
        }
        a && a.isColor
          ? a.set(s)
          : a && a.isVector3 && s && s.isVector3
            ? a.copy(s)
            : (this[i] = s);
      }
  }
  toJSON(e) {
    const i = e === void 0 || typeof e == "string";
    i && (e = { textures: {}, images: {} });
    const s = {
      metadata: {
        version: 4.7,
        type: "Material",
        generator: "Material.toJSON",
      },
    };
    ((s.uuid = this.uuid),
      (s.type = this.type),
      this.name !== "" && (s.name = this.name),
      this.color && this.color.isColor && (s.color = this.color.getHex()),
      this.roughness !== void 0 && (s.roughness = this.roughness),
      this.metalness !== void 0 && (s.metalness = this.metalness),
      this.sheen !== void 0 && (s.sheen = this.sheen),
      this.sheenColor &&
        this.sheenColor.isColor &&
        (s.sheenColor = this.sheenColor.getHex()),
      this.sheenRoughness !== void 0 &&
        (s.sheenRoughness = this.sheenRoughness),
      this.emissive &&
        this.emissive.isColor &&
        (s.emissive = this.emissive.getHex()),
      this.emissiveIntensity !== void 0 &&
        this.emissiveIntensity !== 1 &&
        (s.emissiveIntensity = this.emissiveIntensity),
      this.specular &&
        this.specular.isColor &&
        (s.specular = this.specular.getHex()),
      this.specularIntensity !== void 0 &&
        (s.specularIntensity = this.specularIntensity),
      this.specularColor &&
        this.specularColor.isColor &&
        (s.specularColor = this.specularColor.getHex()),
      this.shininess !== void 0 && (s.shininess = this.shininess),
      this.clearcoat !== void 0 && (s.clearcoat = this.clearcoat),
      this.clearcoatRoughness !== void 0 &&
        (s.clearcoatRoughness = this.clearcoatRoughness),
      this.clearcoatMap &&
        this.clearcoatMap.isTexture &&
        (s.clearcoatMap = this.clearcoatMap.toJSON(e).uuid),
      this.clearcoatRoughnessMap &&
        this.clearcoatRoughnessMap.isTexture &&
        (s.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid),
      this.clearcoatNormalMap &&
        this.clearcoatNormalMap.isTexture &&
        ((s.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid),
        (s.clearcoatNormalScale = this.clearcoatNormalScale.toArray())),
      this.sheenColorMap &&
        this.sheenColorMap.isTexture &&
        (s.sheenColorMap = this.sheenColorMap.toJSON(e).uuid),
      this.sheenRoughnessMap &&
        this.sheenRoughnessMap.isTexture &&
        (s.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid),
      this.dispersion !== void 0 && (s.dispersion = this.dispersion),
      this.iridescence !== void 0 && (s.iridescence = this.iridescence),
      this.iridescenceIOR !== void 0 &&
        (s.iridescenceIOR = this.iridescenceIOR),
      this.iridescenceThicknessRange !== void 0 &&
        (s.iridescenceThicknessRange = this.iridescenceThicknessRange),
      this.iridescenceMap &&
        this.iridescenceMap.isTexture &&
        (s.iridescenceMap = this.iridescenceMap.toJSON(e).uuid),
      this.iridescenceThicknessMap &&
        this.iridescenceThicknessMap.isTexture &&
        (s.iridescenceThicknessMap =
          this.iridescenceThicknessMap.toJSON(e).uuid),
      this.anisotropy !== void 0 && (s.anisotropy = this.anisotropy),
      this.anisotropyRotation !== void 0 &&
        (s.anisotropyRotation = this.anisotropyRotation),
      this.anisotropyMap &&
        this.anisotropyMap.isTexture &&
        (s.anisotropyMap = this.anisotropyMap.toJSON(e).uuid),
      this.map && this.map.isTexture && (s.map = this.map.toJSON(e).uuid),
      this.matcap &&
        this.matcap.isTexture &&
        (s.matcap = this.matcap.toJSON(e).uuid),
      this.alphaMap &&
        this.alphaMap.isTexture &&
        (s.alphaMap = this.alphaMap.toJSON(e).uuid),
      this.lightMap &&
        this.lightMap.isTexture &&
        ((s.lightMap = this.lightMap.toJSON(e).uuid),
        (s.lightMapIntensity = this.lightMapIntensity)),
      this.aoMap &&
        this.aoMap.isTexture &&
        ((s.aoMap = this.aoMap.toJSON(e).uuid),
        (s.aoMapIntensity = this.aoMapIntensity)),
      this.bumpMap &&
        this.bumpMap.isTexture &&
        ((s.bumpMap = this.bumpMap.toJSON(e).uuid),
        (s.bumpScale = this.bumpScale)),
      this.normalMap &&
        this.normalMap.isTexture &&
        ((s.normalMap = this.normalMap.toJSON(e).uuid),
        (s.normalMapType = this.normalMapType),
        (s.normalScale = this.normalScale.toArray())),
      this.displacementMap &&
        this.displacementMap.isTexture &&
        ((s.displacementMap = this.displacementMap.toJSON(e).uuid),
        (s.displacementScale = this.displacementScale),
        (s.displacementBias = this.displacementBias)),
      this.roughnessMap &&
        this.roughnessMap.isTexture &&
        (s.roughnessMap = this.roughnessMap.toJSON(e).uuid),
      this.metalnessMap &&
        this.metalnessMap.isTexture &&
        (s.metalnessMap = this.metalnessMap.toJSON(e).uuid),
      this.emissiveMap &&
        this.emissiveMap.isTexture &&
        (s.emissiveMap = this.emissiveMap.toJSON(e).uuid),
      this.specularMap &&
        this.specularMap.isTexture &&
        (s.specularMap = this.specularMap.toJSON(e).uuid),
      this.specularIntensityMap &&
        this.specularIntensityMap.isTexture &&
        (s.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid),
      this.specularColorMap &&
        this.specularColorMap.isTexture &&
        (s.specularColorMap = this.specularColorMap.toJSON(e).uuid),
      this.envMap &&
        this.envMap.isTexture &&
        ((s.envMap = this.envMap.toJSON(e).uuid),
        this.combine !== void 0 && (s.combine = this.combine)),
      this.envMapRotation !== void 0 &&
        (s.envMapRotation = this.envMapRotation.toArray()),
      this.envMapIntensity !== void 0 &&
        (s.envMapIntensity = this.envMapIntensity),
      this.reflectivity !== void 0 && (s.reflectivity = this.reflectivity),
      this.refractionRatio !== void 0 &&
        (s.refractionRatio = this.refractionRatio),
      this.gradientMap &&
        this.gradientMap.isTexture &&
        (s.gradientMap = this.gradientMap.toJSON(e).uuid),
      this.transmission !== void 0 && (s.transmission = this.transmission),
      this.transmissionMap &&
        this.transmissionMap.isTexture &&
        (s.transmissionMap = this.transmissionMap.toJSON(e).uuid),
      this.thickness !== void 0 && (s.thickness = this.thickness),
      this.thicknessMap &&
        this.thicknessMap.isTexture &&
        (s.thicknessMap = this.thicknessMap.toJSON(e).uuid),
      this.attenuationDistance !== void 0 &&
        this.attenuationDistance !== 1 / 0 &&
        (s.attenuationDistance = this.attenuationDistance),
      this.attenuationColor !== void 0 &&
        (s.attenuationColor = this.attenuationColor.getHex()),
      this.size !== void 0 && (s.size = this.size),
      this.shadowSide !== null && (s.shadowSide = this.shadowSide),
      this.sizeAttenuation !== void 0 &&
        (s.sizeAttenuation = this.sizeAttenuation),
      this.blending !== NormalBlending && (s.blending = this.blending),
      this.side !== FrontSide && (s.side = this.side),
      this.vertexColors === !0 && (s.vertexColors = !0),
      this.opacity < 1 && (s.opacity = this.opacity),
      this.transparent === !0 && (s.transparent = !0),
      this.blendSrc !== SrcAlphaFactor && (s.blendSrc = this.blendSrc),
      this.blendDst !== OneMinusSrcAlphaFactor && (s.blendDst = this.blendDst),
      this.blendEquation !== AddEquation &&
        (s.blendEquation = this.blendEquation),
      this.blendSrcAlpha !== null && (s.blendSrcAlpha = this.blendSrcAlpha),
      this.blendDstAlpha !== null && (s.blendDstAlpha = this.blendDstAlpha),
      this.blendEquationAlpha !== null &&
        (s.blendEquationAlpha = this.blendEquationAlpha),
      this.blendColor &&
        this.blendColor.isColor &&
        (s.blendColor = this.blendColor.getHex()),
      this.blendAlpha !== 0 && (s.blendAlpha = this.blendAlpha),
      this.depthFunc !== LessEqualDepth && (s.depthFunc = this.depthFunc),
      this.depthTest === !1 && (s.depthTest = this.depthTest),
      this.depthWrite === !1 && (s.depthWrite = this.depthWrite),
      this.colorWrite === !1 && (s.colorWrite = this.colorWrite),
      this.stencilWriteMask !== 255 &&
        (s.stencilWriteMask = this.stencilWriteMask),
      this.stencilFunc !== AlwaysStencilFunc &&
        (s.stencilFunc = this.stencilFunc),
      this.stencilRef !== 0 && (s.stencilRef = this.stencilRef),
      this.stencilFuncMask !== 255 &&
        (s.stencilFuncMask = this.stencilFuncMask),
      this.stencilFail !== KeepStencilOp && (s.stencilFail = this.stencilFail),
      this.stencilZFail !== KeepStencilOp &&
        (s.stencilZFail = this.stencilZFail),
      this.stencilZPass !== KeepStencilOp &&
        (s.stencilZPass = this.stencilZPass),
      this.stencilWrite === !0 && (s.stencilWrite = this.stencilWrite),
      this.rotation !== void 0 &&
        this.rotation !== 0 &&
        (s.rotation = this.rotation),
      this.polygonOffset === !0 && (s.polygonOffset = !0),
      this.polygonOffsetFactor !== 0 &&
        (s.polygonOffsetFactor = this.polygonOffsetFactor),
      this.polygonOffsetUnits !== 0 &&
        (s.polygonOffsetUnits = this.polygonOffsetUnits),
      this.linewidth !== void 0 &&
        this.linewidth !== 1 &&
        (s.linewidth = this.linewidth),
      this.dashSize !== void 0 && (s.dashSize = this.dashSize),
      this.gapSize !== void 0 && (s.gapSize = this.gapSize),
      this.scale !== void 0 && (s.scale = this.scale),
      this.dithering === !0 && (s.dithering = !0),
      this.alphaTest > 0 && (s.alphaTest = this.alphaTest),
      this.alphaHash === !0 && (s.alphaHash = !0),
      this.alphaToCoverage === !0 && (s.alphaToCoverage = !0),
      this.premultipliedAlpha === !0 && (s.premultipliedAlpha = !0),
      this.forceSinglePass === !0 && (s.forceSinglePass = !0),
      this.wireframe === !0 && (s.wireframe = !0),
      this.wireframeLinewidth > 1 &&
        (s.wireframeLinewidth = this.wireframeLinewidth),
      this.wireframeLinecap !== "round" &&
        (s.wireframeLinecap = this.wireframeLinecap),
      this.wireframeLinejoin !== "round" &&
        (s.wireframeLinejoin = this.wireframeLinejoin),
      this.flatShading === !0 && (s.flatShading = !0),
      this.visible === !1 && (s.visible = !1),
      this.toneMapped === !1 && (s.toneMapped = !1),
      this.fog === !1 && (s.fog = !1),
      Object.keys(this.userData).length > 0 && (s.userData = this.userData));
    function a(o) {
      const l = [];
      for (const c in o) {
        const h = o[c];
        (delete h.metadata, l.push(h));
      }
      return l;
    }
    if (i) {
      const o = a(e.textures),
        l = a(e.images);
      (o.length > 0 && (s.textures = o), l.length > 0 && (s.images = l));
    }
    return s;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    ((this.name = e.name),
      (this.blending = e.blending),
      (this.side = e.side),
      (this.vertexColors = e.vertexColors),
      (this.opacity = e.opacity),
      (this.transparent = e.transparent),
      (this.blendSrc = e.blendSrc),
      (this.blendDst = e.blendDst),
      (this.blendEquation = e.blendEquation),
      (this.blendSrcAlpha = e.blendSrcAlpha),
      (this.blendDstAlpha = e.blendDstAlpha),
      (this.blendEquationAlpha = e.blendEquationAlpha),
      this.blendColor.copy(e.blendColor),
      (this.blendAlpha = e.blendAlpha),
      (this.depthFunc = e.depthFunc),
      (this.depthTest = e.depthTest),
      (this.depthWrite = e.depthWrite),
      (this.stencilWriteMask = e.stencilWriteMask),
      (this.stencilFunc = e.stencilFunc),
      (this.stencilRef = e.stencilRef),
      (this.stencilFuncMask = e.stencilFuncMask),
      (this.stencilFail = e.stencilFail),
      (this.stencilZFail = e.stencilZFail),
      (this.stencilZPass = e.stencilZPass),
      (this.stencilWrite = e.stencilWrite));
    const i = e.clippingPlanes;
    let s = null;
    if (i !== null) {
      const a = i.length;
      s = new Array(a);
      for (let o = 0; o !== a; ++o) s[o] = i[o].clone();
    }
    return (
      (this.clippingPlanes = s),
      (this.clipIntersection = e.clipIntersection),
      (this.clipShadows = e.clipShadows),
      (this.shadowSide = e.shadowSide),
      (this.colorWrite = e.colorWrite),
      (this.precision = e.precision),
      (this.polygonOffset = e.polygonOffset),
      (this.polygonOffsetFactor = e.polygonOffsetFactor),
      (this.polygonOffsetUnits = e.polygonOffsetUnits),
      (this.dithering = e.dithering),
      (this.alphaTest = e.alphaTest),
      (this.alphaHash = e.alphaHash),
      (this.alphaToCoverage = e.alphaToCoverage),
      (this.premultipliedAlpha = e.premultipliedAlpha),
      (this.forceSinglePass = e.forceSinglePass),
      (this.visible = e.visible),
      (this.toneMapped = e.toneMapped),
      (this.userData = JSON.parse(JSON.stringify(e.userData))),
      this
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
}
class MeshBasicMaterial extends Material {
  constructor(e) {
    (super(),
      (this.isMeshBasicMaterial = !0),
      (this.type = "MeshBasicMaterial"),
      (this.color = new Color(16777215)),
      (this.map = null),
      (this.lightMap = null),
      (this.lightMapIntensity = 1),
      (this.aoMap = null),
      (this.aoMapIntensity = 1),
      (this.specularMap = null),
      (this.alphaMap = null),
      (this.envMap = null),
      (this.envMapRotation = new Euler()),
      (this.combine = MultiplyOperation),
      (this.reflectivity = 1),
      (this.refractionRatio = 0.98),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      (this.wireframeLinecap = "round"),
      (this.wireframeLinejoin = "round"),
      (this.fog = !0),
      this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      this.color.copy(e.color),
      (this.map = e.map),
      (this.lightMap = e.lightMap),
      (this.lightMapIntensity = e.lightMapIntensity),
      (this.aoMap = e.aoMap),
      (this.aoMapIntensity = e.aoMapIntensity),
      (this.specularMap = e.specularMap),
      (this.alphaMap = e.alphaMap),
      (this.envMap = e.envMap),
      this.envMapRotation.copy(e.envMapRotation),
      (this.combine = e.combine),
      (this.reflectivity = e.reflectivity),
      (this.refractionRatio = e.refractionRatio),
      (this.wireframe = e.wireframe),
      (this.wireframeLinewidth = e.wireframeLinewidth),
      (this.wireframeLinecap = e.wireframeLinecap),
      (this.wireframeLinejoin = e.wireframeLinejoin),
      (this.fog = e.fog),
      this
    );
  }
}
const _vector$9 = new Vector3(),
  _vector2$1 = new Vector2();
let _id$2 = 0;
class BufferAttribute {
  constructor(e, i, s = !1) {
    if (Array.isArray(e))
      throw new TypeError(
        "THREE.BufferAttribute: array should be a Typed Array.",
      );
    ((this.isBufferAttribute = !0),
      Object.defineProperty(this, "id", { value: _id$2++ }),
      (this.name = ""),
      (this.array = e),
      (this.itemSize = i),
      (this.count = e !== void 0 ? e.length / i : 0),
      (this.normalized = s),
      (this.usage = StaticDrawUsage),
      (this.updateRanges = []),
      (this.gpuType = FloatType),
      (this.version = 0));
  }
  onUploadCallback() {}
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  setUsage(e) {
    return ((this.usage = e), this);
  }
  addUpdateRange(e, i) {
    this.updateRanges.push({ start: e, count: i });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return (
      (this.name = e.name),
      (this.array = new e.array.constructor(e.array)),
      (this.itemSize = e.itemSize),
      (this.count = e.count),
      (this.normalized = e.normalized),
      (this.usage = e.usage),
      (this.gpuType = e.gpuType),
      this
    );
  }
  copyAt(e, i, s) {
    ((e *= this.itemSize), (s *= i.itemSize));
    for (let a = 0, o = this.itemSize; a < o; a++)
      this.array[e + a] = i.array[s + a];
    return this;
  }
  copyArray(e) {
    return (this.array.set(e), this);
  }
  applyMatrix3(e) {
    if (this.itemSize === 2)
      for (let i = 0, s = this.count; i < s; i++)
        (_vector2$1.fromBufferAttribute(this, i),
          _vector2$1.applyMatrix3(e),
          this.setXY(i, _vector2$1.x, _vector2$1.y));
    else if (this.itemSize === 3)
      for (let i = 0, s = this.count; i < s; i++)
        (_vector$9.fromBufferAttribute(this, i),
          _vector$9.applyMatrix3(e),
          this.setXYZ(i, _vector$9.x, _vector$9.y, _vector$9.z));
    return this;
  }
  applyMatrix4(e) {
    for (let i = 0, s = this.count; i < s; i++)
      (_vector$9.fromBufferAttribute(this, i),
        _vector$9.applyMatrix4(e),
        this.setXYZ(i, _vector$9.x, _vector$9.y, _vector$9.z));
    return this;
  }
  applyNormalMatrix(e) {
    for (let i = 0, s = this.count; i < s; i++)
      (_vector$9.fromBufferAttribute(this, i),
        _vector$9.applyNormalMatrix(e),
        this.setXYZ(i, _vector$9.x, _vector$9.y, _vector$9.z));
    return this;
  }
  transformDirection(e) {
    for (let i = 0, s = this.count; i < s; i++)
      (_vector$9.fromBufferAttribute(this, i),
        _vector$9.transformDirection(e),
        this.setXYZ(i, _vector$9.x, _vector$9.y, _vector$9.z));
    return this;
  }
  set(e, i = 0) {
    return (this.array.set(e, i), this);
  }
  getComponent(e, i) {
    let s = this.array[e * this.itemSize + i];
    return (this.normalized && (s = denormalize(s, this.array)), s);
  }
  setComponent(e, i, s) {
    return (
      this.normalized && (s = normalize(s, this.array)),
      (this.array[e * this.itemSize + i] = s),
      this
    );
  }
  getX(e) {
    let i = this.array[e * this.itemSize];
    return (this.normalized && (i = denormalize(i, this.array)), i);
  }
  setX(e, i) {
    return (
      this.normalized && (i = normalize(i, this.array)),
      (this.array[e * this.itemSize] = i),
      this
    );
  }
  getY(e) {
    let i = this.array[e * this.itemSize + 1];
    return (this.normalized && (i = denormalize(i, this.array)), i);
  }
  setY(e, i) {
    return (
      this.normalized && (i = normalize(i, this.array)),
      (this.array[e * this.itemSize + 1] = i),
      this
    );
  }
  getZ(e) {
    let i = this.array[e * this.itemSize + 2];
    return (this.normalized && (i = denormalize(i, this.array)), i);
  }
  setZ(e, i) {
    return (
      this.normalized && (i = normalize(i, this.array)),
      (this.array[e * this.itemSize + 2] = i),
      this
    );
  }
  getW(e) {
    let i = this.array[e * this.itemSize + 3];
    return (this.normalized && (i = denormalize(i, this.array)), i);
  }
  setW(e, i) {
    return (
      this.normalized && (i = normalize(i, this.array)),
      (this.array[e * this.itemSize + 3] = i),
      this
    );
  }
  setXY(e, i, s) {
    return (
      (e *= this.itemSize),
      this.normalized &&
        ((i = normalize(i, this.array)), (s = normalize(s, this.array))),
      (this.array[e + 0] = i),
      (this.array[e + 1] = s),
      this
    );
  }
  setXYZ(e, i, s, a) {
    return (
      (e *= this.itemSize),
      this.normalized &&
        ((i = normalize(i, this.array)),
        (s = normalize(s, this.array)),
        (a = normalize(a, this.array))),
      (this.array[e + 0] = i),
      (this.array[e + 1] = s),
      (this.array[e + 2] = a),
      this
    );
  }
  setXYZW(e, i, s, a, o) {
    return (
      (e *= this.itemSize),
      this.normalized &&
        ((i = normalize(i, this.array)),
        (s = normalize(s, this.array)),
        (a = normalize(a, this.array)),
        (o = normalize(o, this.array))),
      (this.array[e + 0] = i),
      (this.array[e + 1] = s),
      (this.array[e + 2] = a),
      (this.array[e + 3] = o),
      this
    );
  }
  onUpload(e) {
    return ((this.onUploadCallback = e), this);
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const e = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized,
    };
    return (
      this.name !== "" && (e.name = this.name),
      this.usage !== StaticDrawUsage && (e.usage = this.usage),
      e
    );
  }
}
class Uint16BufferAttribute extends BufferAttribute {
  constructor(e, i, s) {
    super(new Uint16Array(e), i, s);
  }
}
class Uint32BufferAttribute extends BufferAttribute {
  constructor(e, i, s) {
    super(new Uint32Array(e), i, s);
  }
}
class Float32BufferAttribute extends BufferAttribute {
  constructor(e, i, s) {
    super(new Float32Array(e), i, s);
  }
}
let _id$1 = 0;
const _m1$3 = new Matrix4(),
  _obj$2 = new Object3D(),
  _offset = new Vector3(),
  _box$2 = new Box3(),
  _boxMorphTargets = new Box3(),
  _vector$8 = new Vector3();
class BufferGeometry extends EventDispatcher {
  constructor() {
    (super(),
      (this.isBufferGeometry = !0),
      Object.defineProperty(this, "id", { value: _id$1++ }),
      (this.uuid = generateUUID()),
      (this.name = ""),
      (this.type = "BufferGeometry"),
      (this.index = null),
      (this.indirect = null),
      (this.attributes = {}),
      (this.morphAttributes = {}),
      (this.morphTargetsRelative = !1),
      (this.groups = []),
      (this.boundingBox = null),
      (this.boundingSphere = null),
      (this.drawRange = { start: 0, count: 1 / 0 }),
      (this.userData = {}));
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return (
      Array.isArray(e)
        ? (this.index = new (
            arrayNeedsUint32(e) ? Uint32BufferAttribute : Uint16BufferAttribute
          )(e, 1))
        : (this.index = e),
      this
    );
  }
  setIndirect(e) {
    return ((this.indirect = e), this);
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  setAttribute(e, i) {
    return ((this.attributes[e] = i), this);
  }
  deleteAttribute(e) {
    return (delete this.attributes[e], this);
  }
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  addGroup(e, i, s = 0) {
    this.groups.push({ start: e, count: i, materialIndex: s });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(e, i) {
    ((this.drawRange.start = e), (this.drawRange.count = i));
  }
  applyMatrix4(e) {
    const i = this.attributes.position;
    i !== void 0 && (i.applyMatrix4(e), (i.needsUpdate = !0));
    const s = this.attributes.normal;
    if (s !== void 0) {
      const o = new Matrix3().getNormalMatrix(e);
      (s.applyNormalMatrix(o), (s.needsUpdate = !0));
    }
    const a = this.attributes.tangent;
    return (
      a !== void 0 && (a.transformDirection(e), (a.needsUpdate = !0)),
      this.boundingBox !== null && this.computeBoundingBox(),
      this.boundingSphere !== null && this.computeBoundingSphere(),
      this
    );
  }
  applyQuaternion(e) {
    return (
      _m1$3.makeRotationFromQuaternion(e),
      this.applyMatrix4(_m1$3),
      this
    );
  }
  rotateX(e) {
    return (_m1$3.makeRotationX(e), this.applyMatrix4(_m1$3), this);
  }
  rotateY(e) {
    return (_m1$3.makeRotationY(e), this.applyMatrix4(_m1$3), this);
  }
  rotateZ(e) {
    return (_m1$3.makeRotationZ(e), this.applyMatrix4(_m1$3), this);
  }
  translate(e, i, s) {
    return (_m1$3.makeTranslation(e, i, s), this.applyMatrix4(_m1$3), this);
  }
  scale(e, i, s) {
    return (_m1$3.makeScale(e, i, s), this.applyMatrix4(_m1$3), this);
  }
  lookAt(e) {
    return (
      _obj$2.lookAt(e),
      _obj$2.updateMatrix(),
      this.applyMatrix4(_obj$2.matrix),
      this
    );
  }
  center() {
    return (
      this.computeBoundingBox(),
      this.boundingBox.getCenter(_offset).negate(),
      this.translate(_offset.x, _offset.y, _offset.z),
      this
    );
  }
  setFromPoints(e) {
    const i = this.getAttribute("position");
    if (i === void 0) {
      const s = [];
      for (let a = 0, o = e.length; a < o; a++) {
        const l = e[a];
        s.push(l.x, l.y, l.z || 0);
      }
      this.setAttribute("position", new Float32BufferAttribute(s, 3));
    } else {
      const s = Math.min(e.length, i.count);
      for (let a = 0; a < s; a++) {
        const o = e[a];
        i.setXYZ(a, o.x, o.y, o.z || 0);
      }
      (e.length > i.count &&
        console.warn(
          "THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.",
        ),
        (i.needsUpdate = !0));
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Box3());
    const e = this.attributes.position,
      i = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      (console.error(
        "THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",
        this,
      ),
        this.boundingBox.set(
          new Vector3(-1 / 0, -1 / 0, -1 / 0),
          new Vector3(1 / 0, 1 / 0, 1 / 0),
        ));
      return;
    }
    if (e !== void 0) {
      if ((this.boundingBox.setFromBufferAttribute(e), i))
        for (let s = 0, a = i.length; s < a; s++) {
          const o = i[s];
          (_box$2.setFromBufferAttribute(o),
            this.morphTargetsRelative
              ? (_vector$8.addVectors(this.boundingBox.min, _box$2.min),
                this.boundingBox.expandByPoint(_vector$8),
                _vector$8.addVectors(this.boundingBox.max, _box$2.max),
                this.boundingBox.expandByPoint(_vector$8))
              : (this.boundingBox.expandByPoint(_box$2.min),
                this.boundingBox.expandByPoint(_box$2.max)));
        }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) ||
      isNaN(this.boundingBox.min.y) ||
      isNaN(this.boundingBox.min.z)) &&
      console.error(
        'THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
        this,
      );
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Sphere());
    const e = this.attributes.position,
      i = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      (console.error(
        "THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",
        this,
      ),
        this.boundingSphere.set(new Vector3(), 1 / 0));
      return;
    }
    if (e) {
      const s = this.boundingSphere.center;
      if ((_box$2.setFromBufferAttribute(e), i))
        for (let o = 0, l = i.length; o < l; o++) {
          const c = i[o];
          (_boxMorphTargets.setFromBufferAttribute(c),
            this.morphTargetsRelative
              ? (_vector$8.addVectors(_box$2.min, _boxMorphTargets.min),
                _box$2.expandByPoint(_vector$8),
                _vector$8.addVectors(_box$2.max, _boxMorphTargets.max),
                _box$2.expandByPoint(_vector$8))
              : (_box$2.expandByPoint(_boxMorphTargets.min),
                _box$2.expandByPoint(_boxMorphTargets.max)));
        }
      _box$2.getCenter(s);
      let a = 0;
      for (let o = 0, l = e.count; o < l; o++)
        (_vector$8.fromBufferAttribute(e, o),
          (a = Math.max(a, s.distanceToSquared(_vector$8))));
      if (i)
        for (let o = 0, l = i.length; o < l; o++) {
          const c = i[o],
            h = this.morphTargetsRelative;
          for (let d = 0, p = c.count; d < p; d++)
            (_vector$8.fromBufferAttribute(c, d),
              h && (_offset.fromBufferAttribute(e, d), _vector$8.add(_offset)),
              (a = Math.max(a, s.distanceToSquared(_vector$8))));
        }
      ((this.boundingSphere.radius = Math.sqrt(a)),
        isNaN(this.boundingSphere.radius) &&
          console.error(
            'THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
            this,
          ));
    }
  }
  computeTangents() {
    const e = this.index,
      i = this.attributes;
    if (
      e === null ||
      i.position === void 0 ||
      i.normal === void 0 ||
      i.uv === void 0
    ) {
      console.error(
        "THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)",
      );
      return;
    }
    const s = i.position,
      a = i.normal,
      o = i.uv;
    this.hasAttribute("tangent") === !1 &&
      this.setAttribute(
        "tangent",
        new BufferAttribute(new Float32Array(4 * s.count), 4),
      );
    const l = this.getAttribute("tangent"),
      c = [],
      h = [];
    for (let H = 0; H < s.count; H++)
      ((c[H] = new Vector3()), (h[H] = new Vector3()));
    const d = new Vector3(),
      p = new Vector3(),
      f = new Vector3(),
      _ = new Vector2(),
      x = new Vector2(),
      b = new Vector2(),
      T = new Vector3(),
      M = new Vector3();
    function w(H, F, k) {
      (d.fromBufferAttribute(s, H),
        p.fromBufferAttribute(s, F),
        f.fromBufferAttribute(s, k),
        _.fromBufferAttribute(o, H),
        x.fromBufferAttribute(o, F),
        b.fromBufferAttribute(o, k),
        p.sub(d),
        f.sub(d),
        x.sub(_),
        b.sub(_));
      const W = 1 / (x.x * b.y - b.x * x.y);
      isFinite(W) &&
        (T.copy(p)
          .multiplyScalar(b.y)
          .addScaledVector(f, -x.y)
          .multiplyScalar(W),
        M.copy(f)
          .multiplyScalar(x.x)
          .addScaledVector(p, -b.x)
          .multiplyScalar(W),
        c[H].add(T),
        c[F].add(T),
        c[k].add(T),
        h[H].add(M),
        h[F].add(M),
        h[k].add(M));
    }
    let D = this.groups;
    D.length === 0 && (D = [{ start: 0, count: e.count }]);
    for (let H = 0, F = D.length; H < F; ++H) {
      const k = D[H],
        W = k.start,
        $ = k.count;
      for (let Z = W, J = W + $; Z < J; Z += 3)
        w(e.getX(Z + 0), e.getX(Z + 1), e.getX(Z + 2));
    }
    const R = new Vector3(),
      P = new Vector3(),
      U = new Vector3(),
      O = new Vector3();
    function N(H) {
      (U.fromBufferAttribute(a, H), O.copy(U));
      const F = c[H];
      (R.copy(F),
        R.sub(U.multiplyScalar(U.dot(F))).normalize(),
        P.crossVectors(O, F));
      const W = P.dot(h[H]) < 0 ? -1 : 1;
      l.setXYZW(H, R.x, R.y, R.z, W);
    }
    for (let H = 0, F = D.length; H < F; ++H) {
      const k = D[H],
        W = k.start,
        $ = k.count;
      for (let Z = W, J = W + $; Z < J; Z += 3)
        (N(e.getX(Z + 0)), N(e.getX(Z + 1)), N(e.getX(Z + 2)));
    }
  }
  computeVertexNormals() {
    const e = this.index,
      i = this.getAttribute("position");
    if (i !== void 0) {
      let s = this.getAttribute("normal");
      if (s === void 0)
        ((s = new BufferAttribute(new Float32Array(i.count * 3), 3)),
          this.setAttribute("normal", s));
      else for (let _ = 0, x = s.count; _ < x; _++) s.setXYZ(_, 0, 0, 0);
      const a = new Vector3(),
        o = new Vector3(),
        l = new Vector3(),
        c = new Vector3(),
        h = new Vector3(),
        d = new Vector3(),
        p = new Vector3(),
        f = new Vector3();
      if (e)
        for (let _ = 0, x = e.count; _ < x; _ += 3) {
          const b = e.getX(_ + 0),
            T = e.getX(_ + 1),
            M = e.getX(_ + 2);
          (a.fromBufferAttribute(i, b),
            o.fromBufferAttribute(i, T),
            l.fromBufferAttribute(i, M),
            p.subVectors(l, o),
            f.subVectors(a, o),
            p.cross(f),
            c.fromBufferAttribute(s, b),
            h.fromBufferAttribute(s, T),
            d.fromBufferAttribute(s, M),
            c.add(p),
            h.add(p),
            d.add(p),
            s.setXYZ(b, c.x, c.y, c.z),
            s.setXYZ(T, h.x, h.y, h.z),
            s.setXYZ(M, d.x, d.y, d.z));
        }
      else
        for (let _ = 0, x = i.count; _ < x; _ += 3)
          (a.fromBufferAttribute(i, _ + 0),
            o.fromBufferAttribute(i, _ + 1),
            l.fromBufferAttribute(i, _ + 2),
            p.subVectors(l, o),
            f.subVectors(a, o),
            p.cross(f),
            s.setXYZ(_ + 0, p.x, p.y, p.z),
            s.setXYZ(_ + 1, p.x, p.y, p.z),
            s.setXYZ(_ + 2, p.x, p.y, p.z));
      (this.normalizeNormals(), (s.needsUpdate = !0));
    }
  }
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let i = 0, s = e.count; i < s; i++)
      (_vector$8.fromBufferAttribute(e, i),
        _vector$8.normalize(),
        e.setXYZ(i, _vector$8.x, _vector$8.y, _vector$8.z));
  }
  toNonIndexed() {
    function e(c, h) {
      const d = c.array,
        p = c.itemSize,
        f = c.normalized,
        _ = new d.constructor(h.length * p);
      let x = 0,
        b = 0;
      for (let T = 0, M = h.length; T < M; T++) {
        c.isInterleavedBufferAttribute
          ? (x = h[T] * c.data.stride + c.offset)
          : (x = h[T] * p);
        for (let w = 0; w < p; w++) _[b++] = d[x++];
      }
      return new BufferAttribute(_, p, f);
    }
    if (this.index === null)
      return (
        console.warn(
          "THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.",
        ),
        this
      );
    const i = new BufferGeometry(),
      s = this.index.array,
      a = this.attributes;
    for (const c in a) {
      const h = a[c],
        d = e(h, s);
      i.setAttribute(c, d);
    }
    const o = this.morphAttributes;
    for (const c in o) {
      const h = [],
        d = o[c];
      for (let p = 0, f = d.length; p < f; p++) {
        const _ = d[p],
          x = e(_, s);
        h.push(x);
      }
      i.morphAttributes[c] = h;
    }
    i.morphTargetsRelative = this.morphTargetsRelative;
    const l = this.groups;
    for (let c = 0, h = l.length; c < h; c++) {
      const d = l[c];
      i.addGroup(d.start, d.count, d.materialIndex);
    }
    return i;
  }
  toJSON() {
    const e = {
      metadata: {
        version: 4.7,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON",
      },
    };
    if (
      ((e.uuid = this.uuid),
      (e.type = this.type),
      this.name !== "" && (e.name = this.name),
      Object.keys(this.userData).length > 0 && (e.userData = this.userData),
      this.parameters !== void 0)
    ) {
      const h = this.parameters;
      for (const d in h) h[d] !== void 0 && (e[d] = h[d]);
      return e;
    }
    e.data = { attributes: {} };
    const i = this.index;
    i !== null &&
      (e.data.index = {
        type: i.array.constructor.name,
        array: Array.prototype.slice.call(i.array),
      });
    const s = this.attributes;
    for (const h in s) {
      const d = s[h];
      e.data.attributes[h] = d.toJSON(e.data);
    }
    const a = {};
    let o = !1;
    for (const h in this.morphAttributes) {
      const d = this.morphAttributes[h],
        p = [];
      for (let f = 0, _ = d.length; f < _; f++) {
        const x = d[f];
        p.push(x.toJSON(e.data));
      }
      p.length > 0 && ((a[h] = p), (o = !0));
    }
    o &&
      ((e.data.morphAttributes = a),
      (e.data.morphTargetsRelative = this.morphTargetsRelative));
    const l = this.groups;
    l.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(l)));
    const c = this.boundingSphere;
    return (c !== null && (e.data.boundingSphere = c.toJSON()), e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    ((this.index = null),
      (this.attributes = {}),
      (this.morphAttributes = {}),
      (this.groups = []),
      (this.boundingBox = null),
      (this.boundingSphere = null));
    const i = {};
    this.name = e.name;
    const s = e.index;
    s !== null && this.setIndex(s.clone());
    const a = e.attributes;
    for (const d in a) {
      const p = a[d];
      this.setAttribute(d, p.clone(i));
    }
    const o = e.morphAttributes;
    for (const d in o) {
      const p = [],
        f = o[d];
      for (let _ = 0, x = f.length; _ < x; _++) p.push(f[_].clone(i));
      this.morphAttributes[d] = p;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const l = e.groups;
    for (let d = 0, p = l.length; d < p; d++) {
      const f = l[d];
      this.addGroup(f.start, f.count, f.materialIndex);
    }
    const c = e.boundingBox;
    c !== null && (this.boundingBox = c.clone());
    const h = e.boundingSphere;
    return (
      h !== null && (this.boundingSphere = h.clone()),
      (this.drawRange.start = e.drawRange.start),
      (this.drawRange.count = e.drawRange.count),
      (this.userData = e.userData),
      this
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const _inverseMatrix$3 = new Matrix4(),
  _ray$3 = new Ray(),
  _sphere$6 = new Sphere(),
  _sphereHitAt = new Vector3(),
  _vA$1 = new Vector3(),
  _vB$1 = new Vector3(),
  _vC$1 = new Vector3(),
  _tempA = new Vector3(),
  _morphA = new Vector3(),
  _intersectionPoint$1 = new Vector3(),
  _intersectionPointWorld = new Vector3();
class Mesh extends Object3D {
  constructor(e = new BufferGeometry(), i = new MeshBasicMaterial()) {
    (super(),
      (this.isMesh = !0),
      (this.type = "Mesh"),
      (this.geometry = e),
      (this.material = i),
      (this.morphTargetDictionary = void 0),
      (this.morphTargetInfluences = void 0),
      (this.count = 1),
      this.updateMorphTargets());
  }
  copy(e, i) {
    return (
      super.copy(e, i),
      e.morphTargetInfluences !== void 0 &&
        (this.morphTargetInfluences = e.morphTargetInfluences.slice()),
      e.morphTargetDictionary !== void 0 &&
        (this.morphTargetDictionary = Object.assign(
          {},
          e.morphTargetDictionary,
        )),
      (this.material = Array.isArray(e.material)
        ? e.material.slice()
        : e.material),
      (this.geometry = e.geometry),
      this
    );
  }
  updateMorphTargets() {
    const i = this.geometry.morphAttributes,
      s = Object.keys(i);
    if (s.length > 0) {
      const a = i[s[0]];
      if (a !== void 0) {
        ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
        for (let o = 0, l = a.length; o < l; o++) {
          const c = a[o].name || String(o);
          (this.morphTargetInfluences.push(0),
            (this.morphTargetDictionary[c] = o));
        }
      }
    }
  }
  getVertexPosition(e, i) {
    const s = this.geometry,
      a = s.attributes.position,
      o = s.morphAttributes.position,
      l = s.morphTargetsRelative;
    i.fromBufferAttribute(a, e);
    const c = this.morphTargetInfluences;
    if (o && c) {
      _morphA.set(0, 0, 0);
      for (let h = 0, d = o.length; h < d; h++) {
        const p = c[h],
          f = o[h];
        p !== 0 &&
          (_tempA.fromBufferAttribute(f, e),
          l
            ? _morphA.addScaledVector(_tempA, p)
            : _morphA.addScaledVector(_tempA.sub(i), p));
      }
      i.add(_morphA);
    }
    return i;
  }
  raycast(e, i) {
    const s = this.geometry,
      a = this.material,
      o = this.matrixWorld;
    a !== void 0 &&
      (s.boundingSphere === null && s.computeBoundingSphere(),
      _sphere$6.copy(s.boundingSphere),
      _sphere$6.applyMatrix4(o),
      _ray$3.copy(e.ray).recast(e.near),
      !(
        _sphere$6.containsPoint(_ray$3.origin) === !1 &&
        (_ray$3.intersectSphere(_sphere$6, _sphereHitAt) === null ||
          _ray$3.origin.distanceToSquared(_sphereHitAt) > (e.far - e.near) ** 2)
      ) &&
        (_inverseMatrix$3.copy(o).invert(),
        _ray$3.copy(e.ray).applyMatrix4(_inverseMatrix$3),
        !(
          s.boundingBox !== null && _ray$3.intersectsBox(s.boundingBox) === !1
        ) && this._computeIntersections(e, i, _ray$3)));
  }
  _computeIntersections(e, i, s) {
    let a;
    const o = this.geometry,
      l = this.material,
      c = o.index,
      h = o.attributes.position,
      d = o.attributes.uv,
      p = o.attributes.uv1,
      f = o.attributes.normal,
      _ = o.groups,
      x = o.drawRange;
    if (c !== null)
      if (Array.isArray(l))
        for (let b = 0, T = _.length; b < T; b++) {
          const M = _[b],
            w = l[M.materialIndex],
            D = Math.max(M.start, x.start),
            R = Math.min(
              c.count,
              Math.min(M.start + M.count, x.start + x.count),
            );
          for (let P = D, U = R; P < U; P += 3) {
            const O = c.getX(P),
              N = c.getX(P + 1),
              H = c.getX(P + 2);
            ((a = checkGeometryIntersection(this, w, e, s, d, p, f, O, N, H)),
              a &&
                ((a.faceIndex = Math.floor(P / 3)),
                (a.face.materialIndex = M.materialIndex),
                i.push(a)));
          }
        }
      else {
        const b = Math.max(0, x.start),
          T = Math.min(c.count, x.start + x.count);
        for (let M = b, w = T; M < w; M += 3) {
          const D = c.getX(M),
            R = c.getX(M + 1),
            P = c.getX(M + 2);
          ((a = checkGeometryIntersection(this, l, e, s, d, p, f, D, R, P)),
            a && ((a.faceIndex = Math.floor(M / 3)), i.push(a)));
        }
      }
    else if (h !== void 0)
      if (Array.isArray(l))
        for (let b = 0, T = _.length; b < T; b++) {
          const M = _[b],
            w = l[M.materialIndex],
            D = Math.max(M.start, x.start),
            R = Math.min(
              h.count,
              Math.min(M.start + M.count, x.start + x.count),
            );
          for (let P = D, U = R; P < U; P += 3) {
            const O = P,
              N = P + 1,
              H = P + 2;
            ((a = checkGeometryIntersection(this, w, e, s, d, p, f, O, N, H)),
              a &&
                ((a.faceIndex = Math.floor(P / 3)),
                (a.face.materialIndex = M.materialIndex),
                i.push(a)));
          }
        }
      else {
        const b = Math.max(0, x.start),
          T = Math.min(h.count, x.start + x.count);
        for (let M = b, w = T; M < w; M += 3) {
          const D = M,
            R = M + 1,
            P = M + 2;
          ((a = checkGeometryIntersection(this, l, e, s, d, p, f, D, R, P)),
            a && ((a.faceIndex = Math.floor(M / 3)), i.push(a)));
        }
      }
  }
}
function checkIntersection$1(r, e, i, s, a, o, l, c) {
  let h;
  if (
    (e.side === BackSide
      ? (h = s.intersectTriangle(l, o, a, !0, c))
      : (h = s.intersectTriangle(a, o, l, e.side === FrontSide, c)),
    h === null)
  )
    return null;
  (_intersectionPointWorld.copy(c),
    _intersectionPointWorld.applyMatrix4(r.matrixWorld));
  const d = i.ray.origin.distanceTo(_intersectionPointWorld);
  return d < i.near || d > i.far
    ? null
    : { distance: d, point: _intersectionPointWorld.clone(), object: r };
}
function checkGeometryIntersection(r, e, i, s, a, o, l, c, h, d) {
  (r.getVertexPosition(c, _vA$1),
    r.getVertexPosition(h, _vB$1),
    r.getVertexPosition(d, _vC$1));
  const p = checkIntersection$1(
    r,
    e,
    i,
    s,
    _vA$1,
    _vB$1,
    _vC$1,
    _intersectionPoint$1,
  );
  if (p) {
    const f = new Vector3();
    (Triangle.getBarycoord(_intersectionPoint$1, _vA$1, _vB$1, _vC$1, f),
      a &&
        (p.uv = Triangle.getInterpolatedAttribute(
          a,
          c,
          h,
          d,
          f,
          new Vector2(),
        )),
      o &&
        (p.uv1 = Triangle.getInterpolatedAttribute(
          o,
          c,
          h,
          d,
          f,
          new Vector2(),
        )),
      l &&
        ((p.normal = Triangle.getInterpolatedAttribute(
          l,
          c,
          h,
          d,
          f,
          new Vector3(),
        )),
        p.normal.dot(s.direction) > 0 && p.normal.multiplyScalar(-1)));
    const _ = { a: c, b: h, c: d, normal: new Vector3(), materialIndex: 0 };
    (Triangle.getNormal(_vA$1, _vB$1, _vC$1, _.normal),
      (p.face = _),
      (p.barycoord = f));
  }
  return p;
}
class BoxGeometry extends BufferGeometry {
  constructor(e = 1, i = 1, s = 1, a = 1, o = 1, l = 1) {
    (super(),
      (this.type = "BoxGeometry"),
      (this.parameters = {
        width: e,
        height: i,
        depth: s,
        widthSegments: a,
        heightSegments: o,
        depthSegments: l,
      }));
    const c = this;
    ((a = Math.floor(a)), (o = Math.floor(o)), (l = Math.floor(l)));
    const h = [],
      d = [],
      p = [],
      f = [];
    let _ = 0,
      x = 0;
    (b("z", "y", "x", -1, -1, s, i, e, l, o, 0),
      b("z", "y", "x", 1, -1, s, i, -e, l, o, 1),
      b("x", "z", "y", 1, 1, e, s, i, a, l, 2),
      b("x", "z", "y", 1, -1, e, s, -i, a, l, 3),
      b("x", "y", "z", 1, -1, e, i, s, a, o, 4),
      b("x", "y", "z", -1, -1, e, i, -s, a, o, 5),
      this.setIndex(h),
      this.setAttribute("position", new Float32BufferAttribute(d, 3)),
      this.setAttribute("normal", new Float32BufferAttribute(p, 3)),
      this.setAttribute("uv", new Float32BufferAttribute(f, 2)));
    function b(T, M, w, D, R, P, U, O, N, H, F) {
      const k = P / N,
        W = U / H,
        $ = P / 2,
        Z = U / 2,
        J = O / 2,
        se = N + 1,
        re = H + 1;
      let he = 0,
        ee = 0;
      const Ie = new Vector3();
      for (let Te = 0; Te < re; Te++) {
        const Ue = Te * W - Z;
        for (let nt = 0; nt < se; nt++) {
          const mt = nt * k - $;
          ((Ie[T] = mt * D),
            (Ie[M] = Ue * R),
            (Ie[w] = J),
            d.push(Ie.x, Ie.y, Ie.z),
            (Ie[T] = 0),
            (Ie[M] = 0),
            (Ie[w] = O > 0 ? 1 : -1),
            p.push(Ie.x, Ie.y, Ie.z),
            f.push(nt / N),
            f.push(1 - Te / H),
            (he += 1));
        }
      }
      for (let Te = 0; Te < H; Te++)
        for (let Ue = 0; Ue < N; Ue++) {
          const nt = _ + Ue + se * Te,
            mt = _ + Ue + se * (Te + 1),
            ve = _ + (Ue + 1) + se * (Te + 1),
            ne = _ + (Ue + 1) + se * Te;
          (h.push(nt, mt, ne), h.push(mt, ve, ne), (ee += 6));
        }
      (c.addGroup(x, ee, F), (x += ee), (_ += he));
    }
  }
  copy(e) {
    return (
      super.copy(e),
      (this.parameters = Object.assign({}, e.parameters)),
      this
    );
  }
  static fromJSON(e) {
    return new BoxGeometry(
      e.width,
      e.height,
      e.depth,
      e.widthSegments,
      e.heightSegments,
      e.depthSegments,
    );
  }
}
function cloneUniforms(r) {
  const e = {};
  for (const i in r) {
    e[i] = {};
    for (const s in r[i]) {
      const a = r[i][s];
      a &&
      (a.isColor ||
        a.isMatrix3 ||
        a.isMatrix4 ||
        a.isVector2 ||
        a.isVector3 ||
        a.isVector4 ||
        a.isTexture ||
        a.isQuaternion)
        ? a.isRenderTargetTexture
          ? (console.warn(
              "UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().",
            ),
            (e[i][s] = null))
          : (e[i][s] = a.clone())
        : Array.isArray(a)
          ? (e[i][s] = a.slice())
          : (e[i][s] = a);
    }
  }
  return e;
}
function mergeUniforms(r) {
  const e = {};
  for (let i = 0; i < r.length; i++) {
    const s = cloneUniforms(r[i]);
    for (const a in s) e[a] = s[a];
  }
  return e;
}
function cloneUniformsGroups(r) {
  const e = [];
  for (let i = 0; i < r.length; i++) e.push(r[i].clone());
  return e;
}
function getUnlitUniformColorSpace(r) {
  const e = r.getRenderTarget();
  return e === null
    ? r.outputColorSpace
    : e.isXRRenderTarget === !0
      ? e.texture.colorSpace
      : ColorManagement.workingColorSpace;
}
const UniformsUtils = { clone: cloneUniforms, merge: mergeUniforms };
var default_vertex = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,
  default_fragment = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class ShaderMaterial extends Material {
  constructor(e) {
    (super(),
      (this.isShaderMaterial = !0),
      (this.type = "ShaderMaterial"),
      (this.defines = {}),
      (this.uniforms = {}),
      (this.uniformsGroups = []),
      (this.vertexShader = default_vertex),
      (this.fragmentShader = default_fragment),
      (this.linewidth = 1),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      (this.fog = !1),
      (this.lights = !1),
      (this.clipping = !1),
      (this.forceSinglePass = !0),
      (this.extensions = { clipCullDistance: !1, multiDraw: !1 }),
      (this.defaultAttributeValues = {
        color: [1, 1, 1],
        uv: [0, 0],
        uv1: [0, 0],
      }),
      (this.index0AttributeName = void 0),
      (this.uniformsNeedUpdate = !1),
      (this.glslVersion = null),
      e !== void 0 && this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.fragmentShader = e.fragmentShader),
      (this.vertexShader = e.vertexShader),
      (this.uniforms = cloneUniforms(e.uniforms)),
      (this.uniformsGroups = cloneUniformsGroups(e.uniformsGroups)),
      (this.defines = Object.assign({}, e.defines)),
      (this.wireframe = e.wireframe),
      (this.wireframeLinewidth = e.wireframeLinewidth),
      (this.fog = e.fog),
      (this.lights = e.lights),
      (this.clipping = e.clipping),
      (this.extensions = Object.assign({}, e.extensions)),
      (this.glslVersion = e.glslVersion),
      this
    );
  }
  toJSON(e) {
    const i = super.toJSON(e);
    ((i.glslVersion = this.glslVersion), (i.uniforms = {}));
    for (const a in this.uniforms) {
      const l = this.uniforms[a].value;
      l && l.isTexture
        ? (i.uniforms[a] = { type: "t", value: l.toJSON(e).uuid })
        : l && l.isColor
          ? (i.uniforms[a] = { type: "c", value: l.getHex() })
          : l && l.isVector2
            ? (i.uniforms[a] = { type: "v2", value: l.toArray() })
            : l && l.isVector3
              ? (i.uniforms[a] = { type: "v3", value: l.toArray() })
              : l && l.isVector4
                ? (i.uniforms[a] = { type: "v4", value: l.toArray() })
                : l && l.isMatrix3
                  ? (i.uniforms[a] = { type: "m3", value: l.toArray() })
                  : l && l.isMatrix4
                    ? (i.uniforms[a] = { type: "m4", value: l.toArray() })
                    : (i.uniforms[a] = { value: l });
    }
    (Object.keys(this.defines).length > 0 && (i.defines = this.defines),
      (i.vertexShader = this.vertexShader),
      (i.fragmentShader = this.fragmentShader),
      (i.lights = this.lights),
      (i.clipping = this.clipping));
    const s = {};
    for (const a in this.extensions) this.extensions[a] === !0 && (s[a] = !0);
    return (Object.keys(s).length > 0 && (i.extensions = s), i);
  }
}
class Camera extends Object3D {
  constructor() {
    (super(),
      (this.isCamera = !0),
      (this.type = "Camera"),
      (this.matrixWorldInverse = new Matrix4()),
      (this.projectionMatrix = new Matrix4()),
      (this.projectionMatrixInverse = new Matrix4()),
      (this.coordinateSystem = WebGLCoordinateSystem),
      (this._reversedDepth = !1));
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(e, i) {
    return (
      super.copy(e, i),
      this.matrixWorldInverse.copy(e.matrixWorldInverse),
      this.projectionMatrix.copy(e.projectionMatrix),
      this.projectionMatrixInverse.copy(e.projectionMatrixInverse),
      (this.coordinateSystem = e.coordinateSystem),
      this
    );
  }
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    (super.updateMatrixWorld(e),
      this.matrixWorldInverse.copy(this.matrixWorld).invert());
  }
  updateWorldMatrix(e, i) {
    (super.updateWorldMatrix(e, i),
      this.matrixWorldInverse.copy(this.matrixWorld).invert());
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const _v3$1 = new Vector3(),
  _minTarget = new Vector2(),
  _maxTarget = new Vector2();
class PerspectiveCamera extends Camera {
  constructor(e = 50, i = 1, s = 0.1, a = 2e3) {
    (super(),
      (this.isPerspectiveCamera = !0),
      (this.type = "PerspectiveCamera"),
      (this.fov = e),
      (this.zoom = 1),
      (this.near = s),
      (this.far = a),
      (this.focus = 10),
      (this.aspect = i),
      (this.view = null),
      (this.filmGauge = 35),
      (this.filmOffset = 0),
      this.updateProjectionMatrix());
  }
  copy(e, i) {
    return (
      super.copy(e, i),
      (this.fov = e.fov),
      (this.zoom = e.zoom),
      (this.near = e.near),
      (this.far = e.far),
      (this.focus = e.focus),
      (this.aspect = e.aspect),
      (this.view = e.view === null ? null : Object.assign({}, e.view)),
      (this.filmGauge = e.filmGauge),
      (this.filmOffset = e.filmOffset),
      this
    );
  }
  setFocalLength(e) {
    const i = (0.5 * this.getFilmHeight()) / e;
    ((this.fov = RAD2DEG * 2 * Math.atan(i)), this.updateProjectionMatrix());
  }
  getFocalLength() {
    const e = Math.tan(DEG2RAD * 0.5 * this.fov);
    return (0.5 * this.getFilmHeight()) / e;
  }
  getEffectiveFOV() {
    return (
      RAD2DEG * 2 * Math.atan(Math.tan(DEG2RAD * 0.5 * this.fov) / this.zoom)
    );
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e, i, s) {
    (_v3$1.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
      i.set(_v3$1.x, _v3$1.y).multiplyScalar(-e / _v3$1.z),
      _v3$1.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
      s.set(_v3$1.x, _v3$1.y).multiplyScalar(-e / _v3$1.z));
  }
  getViewSize(e, i) {
    return (
      this.getViewBounds(e, _minTarget, _maxTarget),
      i.subVectors(_maxTarget, _minTarget)
    );
  }
  setViewOffset(e, i, s, a, o, l) {
    ((this.aspect = e / i),
      this.view === null &&
        (this.view = {
          enabled: !0,
          fullWidth: 1,
          fullHeight: 1,
          offsetX: 0,
          offsetY: 0,
          width: 1,
          height: 1,
        }),
      (this.view.enabled = !0),
      (this.view.fullWidth = e),
      (this.view.fullHeight = i),
      (this.view.offsetX = s),
      (this.view.offsetY = a),
      (this.view.width = o),
      (this.view.height = l),
      this.updateProjectionMatrix());
  }
  clearViewOffset() {
    (this.view !== null && (this.view.enabled = !1),
      this.updateProjectionMatrix());
  }
  updateProjectionMatrix() {
    const e = this.near;
    let i = (e * Math.tan(DEG2RAD * 0.5 * this.fov)) / this.zoom,
      s = 2 * i,
      a = this.aspect * s,
      o = -0.5 * a;
    const l = this.view;
    if (this.view !== null && this.view.enabled) {
      const h = l.fullWidth,
        d = l.fullHeight;
      ((o += (l.offsetX * a) / h),
        (i -= (l.offsetY * s) / d),
        (a *= l.width / h),
        (s *= l.height / d));
    }
    const c = this.filmOffset;
    (c !== 0 && (o += (e * c) / this.getFilmWidth()),
      this.projectionMatrix.makePerspective(
        o,
        o + a,
        i,
        i - s,
        e,
        this.far,
        this.coordinateSystem,
        this.reversedDepth,
      ),
      this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
  }
  toJSON(e) {
    const i = super.toJSON(e);
    return (
      (i.object.fov = this.fov),
      (i.object.zoom = this.zoom),
      (i.object.near = this.near),
      (i.object.far = this.far),
      (i.object.focus = this.focus),
      (i.object.aspect = this.aspect),
      this.view !== null && (i.object.view = Object.assign({}, this.view)),
      (i.object.filmGauge = this.filmGauge),
      (i.object.filmOffset = this.filmOffset),
      i
    );
  }
}
const fov = -90,
  aspect = 1;
class CubeCamera extends Object3D {
  constructor(e, i, s) {
    (super(),
      (this.type = "CubeCamera"),
      (this.renderTarget = s),
      (this.coordinateSystem = null),
      (this.activeMipmapLevel = 0));
    const a = new PerspectiveCamera(fov, aspect, e, i);
    ((a.layers = this.layers), this.add(a));
    const o = new PerspectiveCamera(fov, aspect, e, i);
    ((o.layers = this.layers), this.add(o));
    const l = new PerspectiveCamera(fov, aspect, e, i);
    ((l.layers = this.layers), this.add(l));
    const c = new PerspectiveCamera(fov, aspect, e, i);
    ((c.layers = this.layers), this.add(c));
    const h = new PerspectiveCamera(fov, aspect, e, i);
    ((h.layers = this.layers), this.add(h));
    const d = new PerspectiveCamera(fov, aspect, e, i);
    ((d.layers = this.layers), this.add(d));
  }
  updateCoordinateSystem() {
    const e = this.coordinateSystem,
      i = this.children.concat(),
      [s, a, o, l, c, h] = i;
    for (const d of i) this.remove(d);
    if (e === WebGLCoordinateSystem)
      (s.up.set(0, 1, 0),
        s.lookAt(1, 0, 0),
        a.up.set(0, 1, 0),
        a.lookAt(-1, 0, 0),
        o.up.set(0, 0, -1),
        o.lookAt(0, 1, 0),
        l.up.set(0, 0, 1),
        l.lookAt(0, -1, 0),
        c.up.set(0, 1, 0),
        c.lookAt(0, 0, 1),
        h.up.set(0, 1, 0),
        h.lookAt(0, 0, -1));
    else if (e === WebGPUCoordinateSystem)
      (s.up.set(0, -1, 0),
        s.lookAt(-1, 0, 0),
        a.up.set(0, -1, 0),
        a.lookAt(1, 0, 0),
        o.up.set(0, 0, 1),
        o.lookAt(0, 1, 0),
        l.up.set(0, 0, -1),
        l.lookAt(0, -1, 0),
        c.up.set(0, -1, 0),
        c.lookAt(0, 0, 1),
        h.up.set(0, -1, 0),
        h.lookAt(0, 0, -1));
    else
      throw new Error(
        "THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " +
          e,
      );
    for (const d of i) (this.add(d), d.updateMatrixWorld());
  }
  update(e, i) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: s, activeMipmapLevel: a } = this;
    this.coordinateSystem !== e.coordinateSystem &&
      ((this.coordinateSystem = e.coordinateSystem),
      this.updateCoordinateSystem());
    const [o, l, c, h, d, p] = this.children,
      f = e.getRenderTarget(),
      _ = e.getActiveCubeFace(),
      x = e.getActiveMipmapLevel(),
      b = e.xr.enabled;
    e.xr.enabled = !1;
    const T = s.texture.generateMipmaps;
    ((s.texture.generateMipmaps = !1),
      e.setRenderTarget(s, 0, a),
      e.render(i, o),
      e.setRenderTarget(s, 1, a),
      e.render(i, l),
      e.setRenderTarget(s, 2, a),
      e.render(i, c),
      e.setRenderTarget(s, 3, a),
      e.render(i, h),
      e.setRenderTarget(s, 4, a),
      e.render(i, d),
      (s.texture.generateMipmaps = T),
      e.setRenderTarget(s, 5, a),
      e.render(i, p),
      e.setRenderTarget(f, _, x),
      (e.xr.enabled = b),
      (s.texture.needsPMREMUpdate = !0));
  }
}
class CubeTexture extends Texture {
  constructor(e = [], i = CubeReflectionMapping, s, a, o, l, c, h, d, p) {
    (super(e, i, s, a, o, l, c, h, d, p),
      (this.isCubeTexture = !0),
      (this.flipY = !1));
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class WebGLCubeRenderTarget extends WebGLRenderTarget {
  constructor(e = 1, i = {}) {
    (super(e, e, i), (this.isWebGLCubeRenderTarget = !0));
    const s = { width: e, height: e, depth: 1 },
      a = [s, s, s, s, s, s];
    ((this.texture = new CubeTexture(a)),
      this._setTextureOptions(i),
      (this.texture.isRenderTargetTexture = !0));
  }
  fromEquirectangularTexture(e, i) {
    ((this.texture.type = i.type),
      (this.texture.colorSpace = i.colorSpace),
      (this.texture.generateMipmaps = i.generateMipmaps),
      (this.texture.minFilter = i.minFilter),
      (this.texture.magFilter = i.magFilter));
    const s = {
        uniforms: { tEquirect: { value: null } },
        vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
        fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`,
      },
      a = new BoxGeometry(5, 5, 5),
      o = new ShaderMaterial({
        name: "CubemapFromEquirect",
        uniforms: cloneUniforms(s.uniforms),
        vertexShader: s.vertexShader,
        fragmentShader: s.fragmentShader,
        side: BackSide,
        blending: NoBlending,
      });
    o.uniforms.tEquirect.value = i;
    const l = new Mesh(a, o),
      c = i.minFilter;
    return (
      i.minFilter === LinearMipmapLinearFilter && (i.minFilter = LinearFilter),
      new CubeCamera(1, 10, this).update(e, l),
      (i.minFilter = c),
      l.geometry.dispose(),
      l.material.dispose(),
      this
    );
  }
  clear(e, i = !0, s = !0, a = !0) {
    const o = e.getRenderTarget();
    for (let l = 0; l < 6; l++) (e.setRenderTarget(this, l), e.clear(i, s, a));
    e.setRenderTarget(o);
  }
}
class Group extends Object3D {
  constructor() {
    (super(), (this.isGroup = !0), (this.type = "Group"));
  }
}
const _moveEvent = { type: "move" };
class WebXRController {
  constructor() {
    ((this._targetRay = null), (this._grip = null), (this._hand = null));
  }
  getHandSpace() {
    return (
      this._hand === null &&
        ((this._hand = new Group()),
        (this._hand.matrixAutoUpdate = !1),
        (this._hand.visible = !1),
        (this._hand.joints = {}),
        (this._hand.inputState = { pinching: !1 })),
      this._hand
    );
  }
  getTargetRaySpace() {
    return (
      this._targetRay === null &&
        ((this._targetRay = new Group()),
        (this._targetRay.matrixAutoUpdate = !1),
        (this._targetRay.visible = !1),
        (this._targetRay.hasLinearVelocity = !1),
        (this._targetRay.linearVelocity = new Vector3()),
        (this._targetRay.hasAngularVelocity = !1),
        (this._targetRay.angularVelocity = new Vector3())),
      this._targetRay
    );
  }
  getGripSpace() {
    return (
      this._grip === null &&
        ((this._grip = new Group()),
        (this._grip.matrixAutoUpdate = !1),
        (this._grip.visible = !1),
        (this._grip.hasLinearVelocity = !1),
        (this._grip.linearVelocity = new Vector3()),
        (this._grip.hasAngularVelocity = !1),
        (this._grip.angularVelocity = new Vector3())),
      this._grip
    );
  }
  dispatchEvent(e) {
    return (
      this._targetRay !== null && this._targetRay.dispatchEvent(e),
      this._grip !== null && this._grip.dispatchEvent(e),
      this._hand !== null && this._hand.dispatchEvent(e),
      this
    );
  }
  connect(e) {
    if (e && e.hand) {
      const i = this._hand;
      if (i) for (const s of e.hand.values()) this._getHandJoint(i, s);
    }
    return (this.dispatchEvent({ type: "connected", data: e }), this);
  }
  disconnect(e) {
    return (
      this.dispatchEvent({ type: "disconnected", data: e }),
      this._targetRay !== null && (this._targetRay.visible = !1),
      this._grip !== null && (this._grip.visible = !1),
      this._hand !== null && (this._hand.visible = !1),
      this
    );
  }
  update(e, i, s) {
    let a = null,
      o = null,
      l = null;
    const c = this._targetRay,
      h = this._grip,
      d = this._hand;
    if (e && i.session.visibilityState !== "visible-blurred") {
      if (d && e.hand) {
        l = !0;
        for (const T of e.hand.values()) {
          const M = i.getJointPose(T, s),
            w = this._getHandJoint(d, T);
          (M !== null &&
            (w.matrix.fromArray(M.transform.matrix),
            w.matrix.decompose(w.position, w.rotation, w.scale),
            (w.matrixWorldNeedsUpdate = !0),
            (w.jointRadius = M.radius)),
            (w.visible = M !== null));
        }
        const p = d.joints["index-finger-tip"],
          f = d.joints["thumb-tip"],
          _ = p.position.distanceTo(f.position),
          x = 0.02,
          b = 0.005;
        d.inputState.pinching && _ > x + b
          ? ((d.inputState.pinching = !1),
            this.dispatchEvent({
              type: "pinchend",
              handedness: e.handedness,
              target: this,
            }))
          : !d.inputState.pinching &&
            _ <= x - b &&
            ((d.inputState.pinching = !0),
            this.dispatchEvent({
              type: "pinchstart",
              handedness: e.handedness,
              target: this,
            }));
      } else
        h !== null &&
          e.gripSpace &&
          ((o = i.getPose(e.gripSpace, s)),
          o !== null &&
            (h.matrix.fromArray(o.transform.matrix),
            h.matrix.decompose(h.position, h.rotation, h.scale),
            (h.matrixWorldNeedsUpdate = !0),
            o.linearVelocity
              ? ((h.hasLinearVelocity = !0),
                h.linearVelocity.copy(o.linearVelocity))
              : (h.hasLinearVelocity = !1),
            o.angularVelocity
              ? ((h.hasAngularVelocity = !0),
                h.angularVelocity.copy(o.angularVelocity))
              : (h.hasAngularVelocity = !1)));
      c !== null &&
        ((a = i.getPose(e.targetRaySpace, s)),
        a === null && o !== null && (a = o),
        a !== null &&
          (c.matrix.fromArray(a.transform.matrix),
          c.matrix.decompose(c.position, c.rotation, c.scale),
          (c.matrixWorldNeedsUpdate = !0),
          a.linearVelocity
            ? ((c.hasLinearVelocity = !0),
              c.linearVelocity.copy(a.linearVelocity))
            : (c.hasLinearVelocity = !1),
          a.angularVelocity
            ? ((c.hasAngularVelocity = !0),
              c.angularVelocity.copy(a.angularVelocity))
            : (c.hasAngularVelocity = !1),
          this.dispatchEvent(_moveEvent)));
    }
    return (
      c !== null && (c.visible = a !== null),
      h !== null && (h.visible = o !== null),
      d !== null && (d.visible = l !== null),
      this
    );
  }
  _getHandJoint(e, i) {
    if (e.joints[i.jointName] === void 0) {
      const s = new Group();
      ((s.matrixAutoUpdate = !1),
        (s.visible = !1),
        (e.joints[i.jointName] = s),
        e.add(s));
    }
    return e.joints[i.jointName];
  }
}
class Scene extends Object3D {
  constructor() {
    (super(),
      (this.isScene = !0),
      (this.type = "Scene"),
      (this.background = null),
      (this.environment = null),
      (this.fog = null),
      (this.backgroundBlurriness = 0),
      (this.backgroundIntensity = 1),
      (this.backgroundRotation = new Euler()),
      (this.environmentIntensity = 1),
      (this.environmentRotation = new Euler()),
      (this.overrideMaterial = null),
      typeof __THREE_DEVTOOLS__ < "u" &&
        __THREE_DEVTOOLS__.dispatchEvent(
          new CustomEvent("observe", { detail: this }),
        ));
  }
  copy(e, i) {
    return (
      super.copy(e, i),
      e.background !== null && (this.background = e.background.clone()),
      e.environment !== null && (this.environment = e.environment.clone()),
      e.fog !== null && (this.fog = e.fog.clone()),
      (this.backgroundBlurriness = e.backgroundBlurriness),
      (this.backgroundIntensity = e.backgroundIntensity),
      this.backgroundRotation.copy(e.backgroundRotation),
      (this.environmentIntensity = e.environmentIntensity),
      this.environmentRotation.copy(e.environmentRotation),
      e.overrideMaterial !== null &&
        (this.overrideMaterial = e.overrideMaterial.clone()),
      (this.matrixAutoUpdate = e.matrixAutoUpdate),
      this
    );
  }
  toJSON(e) {
    const i = super.toJSON(e);
    return (
      this.fog !== null && (i.object.fog = this.fog.toJSON()),
      this.backgroundBlurriness > 0 &&
        (i.object.backgroundBlurriness = this.backgroundBlurriness),
      this.backgroundIntensity !== 1 &&
        (i.object.backgroundIntensity = this.backgroundIntensity),
      (i.object.backgroundRotation = this.backgroundRotation.toArray()),
      this.environmentIntensity !== 1 &&
        (i.object.environmentIntensity = this.environmentIntensity),
      (i.object.environmentRotation = this.environmentRotation.toArray()),
      i
    );
  }
}
class InterleavedBuffer {
  constructor(e, i) {
    ((this.isInterleavedBuffer = !0),
      (this.array = e),
      (this.stride = i),
      (this.count = e !== void 0 ? e.length / i : 0),
      (this.usage = StaticDrawUsage),
      (this.updateRanges = []),
      (this.version = 0),
      (this.uuid = generateUUID()));
  }
  onUploadCallback() {}
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  setUsage(e) {
    return ((this.usage = e), this);
  }
  addUpdateRange(e, i) {
    this.updateRanges.push({ start: e, count: i });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return (
      (this.array = new e.array.constructor(e.array)),
      (this.count = e.count),
      (this.stride = e.stride),
      (this.usage = e.usage),
      this
    );
  }
  copyAt(e, i, s) {
    ((e *= this.stride), (s *= i.stride));
    for (let a = 0, o = this.stride; a < o; a++)
      this.array[e + a] = i.array[s + a];
    return this;
  }
  set(e, i = 0) {
    return (this.array.set(e, i), this);
  }
  clone(e) {
    (e.arrayBuffers === void 0 && (e.arrayBuffers = {}),
      this.array.buffer._uuid === void 0 &&
        (this.array.buffer._uuid = generateUUID()),
      e.arrayBuffers[this.array.buffer._uuid] === void 0 &&
        (e.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer));
    const i = new this.array.constructor(
        e.arrayBuffers[this.array.buffer._uuid],
      ),
      s = new this.constructor(i, this.stride);
    return (s.setUsage(this.usage), s);
  }
  onUpload(e) {
    return ((this.onUploadCallback = e), this);
  }
  toJSON(e) {
    return (
      e.arrayBuffers === void 0 && (e.arrayBuffers = {}),
      this.array.buffer._uuid === void 0 &&
        (this.array.buffer._uuid = generateUUID()),
      e.arrayBuffers[this.array.buffer._uuid] === void 0 &&
        (e.arrayBuffers[this.array.buffer._uuid] = Array.from(
          new Uint32Array(this.array.buffer),
        )),
      {
        uuid: this.uuid,
        buffer: this.array.buffer._uuid,
        type: this.array.constructor.name,
        stride: this.stride,
      }
    );
  }
}
const _vector$7 = new Vector3();
class InterleavedBufferAttribute {
  constructor(e, i, s, a = !1) {
    ((this.isInterleavedBufferAttribute = !0),
      (this.name = ""),
      (this.data = e),
      (this.itemSize = i),
      (this.offset = s),
      (this.normalized = a));
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(e) {
    this.data.needsUpdate = e;
  }
  applyMatrix4(e) {
    for (let i = 0, s = this.data.count; i < s; i++)
      (_vector$7.fromBufferAttribute(this, i),
        _vector$7.applyMatrix4(e),
        this.setXYZ(i, _vector$7.x, _vector$7.y, _vector$7.z));
    return this;
  }
  applyNormalMatrix(e) {
    for (let i = 0, s = this.count; i < s; i++)
      (_vector$7.fromBufferAttribute(this, i),
        _vector$7.applyNormalMatrix(e),
        this.setXYZ(i, _vector$7.x, _vector$7.y, _vector$7.z));
    return this;
  }
  transformDirection(e) {
    for (let i = 0, s = this.count; i < s; i++)
      (_vector$7.fromBufferAttribute(this, i),
        _vector$7.transformDirection(e),
        this.setXYZ(i, _vector$7.x, _vector$7.y, _vector$7.z));
    return this;
  }
  getComponent(e, i) {
    let s = this.array[e * this.data.stride + this.offset + i];
    return (this.normalized && (s = denormalize(s, this.array)), s);
  }
  setComponent(e, i, s) {
    return (
      this.normalized && (s = normalize(s, this.array)),
      (this.data.array[e * this.data.stride + this.offset + i] = s),
      this
    );
  }
  setX(e, i) {
    return (
      this.normalized && (i = normalize(i, this.array)),
      (this.data.array[e * this.data.stride + this.offset] = i),
      this
    );
  }
  setY(e, i) {
    return (
      this.normalized && (i = normalize(i, this.array)),
      (this.data.array[e * this.data.stride + this.offset + 1] = i),
      this
    );
  }
  setZ(e, i) {
    return (
      this.normalized && (i = normalize(i, this.array)),
      (this.data.array[e * this.data.stride + this.offset + 2] = i),
      this
    );
  }
  setW(e, i) {
    return (
      this.normalized && (i = normalize(i, this.array)),
      (this.data.array[e * this.data.stride + this.offset + 3] = i),
      this
    );
  }
  getX(e) {
    let i = this.data.array[e * this.data.stride + this.offset];
    return (this.normalized && (i = denormalize(i, this.array)), i);
  }
  getY(e) {
    let i = this.data.array[e * this.data.stride + this.offset + 1];
    return (this.normalized && (i = denormalize(i, this.array)), i);
  }
  getZ(e) {
    let i = this.data.array[e * this.data.stride + this.offset + 2];
    return (this.normalized && (i = denormalize(i, this.array)), i);
  }
  getW(e) {
    let i = this.data.array[e * this.data.stride + this.offset + 3];
    return (this.normalized && (i = denormalize(i, this.array)), i);
  }
  setXY(e, i, s) {
    return (
      (e = e * this.data.stride + this.offset),
      this.normalized &&
        ((i = normalize(i, this.array)), (s = normalize(s, this.array))),
      (this.data.array[e + 0] = i),
      (this.data.array[e + 1] = s),
      this
    );
  }
  setXYZ(e, i, s, a) {
    return (
      (e = e * this.data.stride + this.offset),
      this.normalized &&
        ((i = normalize(i, this.array)),
        (s = normalize(s, this.array)),
        (a = normalize(a, this.array))),
      (this.data.array[e + 0] = i),
      (this.data.array[e + 1] = s),
      (this.data.array[e + 2] = a),
      this
    );
  }
  setXYZW(e, i, s, a, o) {
    return (
      (e = e * this.data.stride + this.offset),
      this.normalized &&
        ((i = normalize(i, this.array)),
        (s = normalize(s, this.array)),
        (a = normalize(a, this.array)),
        (o = normalize(o, this.array))),
      (this.data.array[e + 0] = i),
      (this.data.array[e + 1] = s),
      (this.data.array[e + 2] = a),
      (this.data.array[e + 3] = o),
      this
    );
  }
  clone(e) {
    if (e === void 0) {
      console.log(
        "THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.",
      );
      const i = [];
      for (let s = 0; s < this.count; s++) {
        const a = s * this.data.stride + this.offset;
        for (let o = 0; o < this.itemSize; o++) i.push(this.data.array[a + o]);
      }
      return new BufferAttribute(
        new this.array.constructor(i),
        this.itemSize,
        this.normalized,
      );
    } else
      return (
        e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}),
        e.interleavedBuffers[this.data.uuid] === void 0 &&
          (e.interleavedBuffers[this.data.uuid] = this.data.clone(e)),
        new InterleavedBufferAttribute(
          e.interleavedBuffers[this.data.uuid],
          this.itemSize,
          this.offset,
          this.normalized,
        )
      );
  }
  toJSON(e) {
    if (e === void 0) {
      console.log(
        "THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.",
      );
      const i = [];
      for (let s = 0; s < this.count; s++) {
        const a = s * this.data.stride + this.offset;
        for (let o = 0; o < this.itemSize; o++) i.push(this.data.array[a + o]);
      }
      return {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: i,
        normalized: this.normalized,
      };
    } else
      return (
        e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}),
        e.interleavedBuffers[this.data.uuid] === void 0 &&
          (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)),
        {
          isInterleavedBufferAttribute: !0,
          itemSize: this.itemSize,
          data: this.data.uuid,
          offset: this.offset,
          normalized: this.normalized,
        }
      );
  }
}
const _basePosition = new Vector3(),
  _skinIndex = new Vector4(),
  _skinWeight = new Vector4(),
  _vector3 = new Vector3(),
  _matrix4 = new Matrix4(),
  _vertex = new Vector3(),
  _sphere$5 = new Sphere(),
  _inverseMatrix$2 = new Matrix4(),
  _ray$2 = new Ray();
class SkinnedMesh extends Mesh {
  constructor(e, i) {
    (super(e, i),
      (this.isSkinnedMesh = !0),
      (this.type = "SkinnedMesh"),
      (this.bindMode = AttachedBindMode),
      (this.bindMatrix = new Matrix4()),
      (this.bindMatrixInverse = new Matrix4()),
      (this.boundingBox = null),
      (this.boundingSphere = null));
  }
  computeBoundingBox() {
    const e = this.geometry;
    (this.boundingBox === null && (this.boundingBox = new Box3()),
      this.boundingBox.makeEmpty());
    const i = e.getAttribute("position");
    for (let s = 0; s < i.count; s++)
      (this.getVertexPosition(s, _vertex),
        this.boundingBox.expandByPoint(_vertex));
  }
  computeBoundingSphere() {
    const e = this.geometry;
    (this.boundingSphere === null && (this.boundingSphere = new Sphere()),
      this.boundingSphere.makeEmpty());
    const i = e.getAttribute("position");
    for (let s = 0; s < i.count; s++)
      (this.getVertexPosition(s, _vertex),
        this.boundingSphere.expandByPoint(_vertex));
  }
  copy(e, i) {
    return (
      super.copy(e, i),
      (this.bindMode = e.bindMode),
      this.bindMatrix.copy(e.bindMatrix),
      this.bindMatrixInverse.copy(e.bindMatrixInverse),
      (this.skeleton = e.skeleton),
      e.boundingBox !== null && (this.boundingBox = e.boundingBox.clone()),
      e.boundingSphere !== null &&
        (this.boundingSphere = e.boundingSphere.clone()),
      this
    );
  }
  raycast(e, i) {
    const s = this.material,
      a = this.matrixWorld;
    s !== void 0 &&
      (this.boundingSphere === null && this.computeBoundingSphere(),
      _sphere$5.copy(this.boundingSphere),
      _sphere$5.applyMatrix4(a),
      e.ray.intersectsSphere(_sphere$5) !== !1 &&
        (_inverseMatrix$2.copy(a).invert(),
        _ray$2.copy(e.ray).applyMatrix4(_inverseMatrix$2),
        !(
          this.boundingBox !== null &&
          _ray$2.intersectsBox(this.boundingBox) === !1
        ) && this._computeIntersections(e, i, _ray$2)));
  }
  getVertexPosition(e, i) {
    return (super.getVertexPosition(e, i), this.applyBoneTransform(e, i), i);
  }
  bind(e, i) {
    ((this.skeleton = e),
      i === void 0 &&
        (this.updateMatrixWorld(!0),
        this.skeleton.calculateInverses(),
        (i = this.matrixWorld)),
      this.bindMatrix.copy(i),
      this.bindMatrixInverse.copy(i).invert());
  }
  pose() {
    this.skeleton.pose();
  }
  normalizeSkinWeights() {
    const e = new Vector4(),
      i = this.geometry.attributes.skinWeight;
    for (let s = 0, a = i.count; s < a; s++) {
      e.fromBufferAttribute(i, s);
      const o = 1 / e.manhattanLength();
      (o !== 1 / 0 ? e.multiplyScalar(o) : e.set(1, 0, 0, 0),
        i.setXYZW(s, e.x, e.y, e.z, e.w));
    }
  }
  updateMatrixWorld(e) {
    (super.updateMatrixWorld(e),
      this.bindMode === AttachedBindMode
        ? this.bindMatrixInverse.copy(this.matrixWorld).invert()
        : this.bindMode === DetachedBindMode
          ? this.bindMatrixInverse.copy(this.bindMatrix).invert()
          : console.warn(
              "THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode,
            ));
  }
  applyBoneTransform(e, i) {
    const s = this.skeleton,
      a = this.geometry;
    (_skinIndex.fromBufferAttribute(a.attributes.skinIndex, e),
      _skinWeight.fromBufferAttribute(a.attributes.skinWeight, e),
      _basePosition.copy(i).applyMatrix4(this.bindMatrix),
      i.set(0, 0, 0));
    for (let o = 0; o < 4; o++) {
      const l = _skinWeight.getComponent(o);
      if (l !== 0) {
        const c = _skinIndex.getComponent(o);
        (_matrix4.multiplyMatrices(s.bones[c].matrixWorld, s.boneInverses[c]),
          i.addScaledVector(
            _vector3.copy(_basePosition).applyMatrix4(_matrix4),
            l,
          ));
      }
    }
    return i.applyMatrix4(this.bindMatrixInverse);
  }
}
class Bone extends Object3D {
  constructor() {
    (super(), (this.isBone = !0), (this.type = "Bone"));
  }
}
class DataTexture extends Texture {
  constructor(
    e = null,
    i = 1,
    s = 1,
    a,
    o,
    l,
    c,
    h,
    d = NearestFilter,
    p = NearestFilter,
    f,
    _,
  ) {
    (super(null, l, c, h, d, p, a, o, f, _),
      (this.isDataTexture = !0),
      (this.image = { data: e, width: i, height: s }),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1));
  }
}
const _offsetMatrix = new Matrix4(),
  _identityMatrix$1 = new Matrix4();
class Skeleton {
  constructor(e = [], i = []) {
    ((this.uuid = generateUUID()),
      (this.bones = e.slice(0)),
      (this.boneInverses = i),
      (this.boneMatrices = null),
      (this.boneTexture = null),
      this.init());
  }
  init() {
    const e = this.bones,
      i = this.boneInverses;
    if (((this.boneMatrices = new Float32Array(e.length * 16)), i.length === 0))
      this.calculateInverses();
    else if (e.length !== i.length) {
      (console.warn(
        "THREE.Skeleton: Number of inverse bone matrices does not match amount of bones.",
      ),
        (this.boneInverses = []));
      for (let s = 0, a = this.bones.length; s < a; s++)
        this.boneInverses.push(new Matrix4());
    }
  }
  calculateInverses() {
    this.boneInverses.length = 0;
    for (let e = 0, i = this.bones.length; e < i; e++) {
      const s = new Matrix4();
      (this.bones[e] && s.copy(this.bones[e].matrixWorld).invert(),
        this.boneInverses.push(s));
    }
  }
  pose() {
    for (let e = 0, i = this.bones.length; e < i; e++) {
      const s = this.bones[e];
      s && s.matrixWorld.copy(this.boneInverses[e]).invert();
    }
    for (let e = 0, i = this.bones.length; e < i; e++) {
      const s = this.bones[e];
      s &&
        (s.parent && s.parent.isBone
          ? (s.matrix.copy(s.parent.matrixWorld).invert(),
            s.matrix.multiply(s.matrixWorld))
          : s.matrix.copy(s.matrixWorld),
        s.matrix.decompose(s.position, s.quaternion, s.scale));
    }
  }
  update() {
    const e = this.bones,
      i = this.boneInverses,
      s = this.boneMatrices,
      a = this.boneTexture;
    for (let o = 0, l = e.length; o < l; o++) {
      const c = e[o] ? e[o].matrixWorld : _identityMatrix$1;
      (_offsetMatrix.multiplyMatrices(c, i[o]),
        _offsetMatrix.toArray(s, o * 16));
    }
    a !== null && (a.needsUpdate = !0);
  }
  clone() {
    return new Skeleton(this.bones, this.boneInverses);
  }
  computeBoneTexture() {
    let e = Math.sqrt(this.bones.length * 4);
    ((e = Math.ceil(e / 4) * 4), (e = Math.max(e, 4)));
    const i = new Float32Array(e * e * 4);
    i.set(this.boneMatrices);
    const s = new DataTexture(i, e, e, RGBAFormat, FloatType);
    return (
      (s.needsUpdate = !0),
      (this.boneMatrices = i),
      (this.boneTexture = s),
      this
    );
  }
  getBoneByName(e) {
    for (let i = 0, s = this.bones.length; i < s; i++) {
      const a = this.bones[i];
      if (a.name === e) return a;
    }
  }
  dispose() {
    this.boneTexture !== null &&
      (this.boneTexture.dispose(), (this.boneTexture = null));
  }
  fromJSON(e, i) {
    this.uuid = e.uuid;
    for (let s = 0, a = e.bones.length; s < a; s++) {
      const o = e.bones[s];
      let l = i[o];
      (l === void 0 &&
        (console.warn("THREE.Skeleton: No bone found with UUID:", o),
        (l = new Bone())),
        this.bones.push(l),
        this.boneInverses.push(new Matrix4().fromArray(e.boneInverses[s])));
    }
    return (this.init(), this);
  }
  toJSON() {
    const e = {
      metadata: {
        version: 4.7,
        type: "Skeleton",
        generator: "Skeleton.toJSON",
      },
      bones: [],
      boneInverses: [],
    };
    e.uuid = this.uuid;
    const i = this.bones,
      s = this.boneInverses;
    for (let a = 0, o = i.length; a < o; a++) {
      const l = i[a];
      e.bones.push(l.uuid);
      const c = s[a];
      e.boneInverses.push(c.toArray());
    }
    return e;
  }
}
class InstancedBufferAttribute extends BufferAttribute {
  constructor(e, i, s, a = 1) {
    (super(e, i, s),
      (this.isInstancedBufferAttribute = !0),
      (this.meshPerAttribute = a));
  }
  copy(e) {
    return (super.copy(e), (this.meshPerAttribute = e.meshPerAttribute), this);
  }
  toJSON() {
    const e = super.toJSON();
    return (
      (e.meshPerAttribute = this.meshPerAttribute),
      (e.isInstancedBufferAttribute = !0),
      e
    );
  }
}
const _instanceLocalMatrix = new Matrix4(),
  _instanceWorldMatrix = new Matrix4(),
  _instanceIntersects = [],
  _box3 = new Box3(),
  _identity = new Matrix4(),
  _mesh$1 = new Mesh(),
  _sphere$4 = new Sphere();
class InstancedMesh extends Mesh {
  constructor(e, i, s) {
    (super(e, i),
      (this.isInstancedMesh = !0),
      (this.instanceMatrix = new InstancedBufferAttribute(
        new Float32Array(s * 16),
        16,
      )),
      (this.instanceColor = null),
      (this.morphTexture = null),
      (this.count = s),
      (this.boundingBox = null),
      (this.boundingSphere = null));
    for (let a = 0; a < s; a++) this.setMatrixAt(a, _identity);
  }
  computeBoundingBox() {
    const e = this.geometry,
      i = this.count;
    (this.boundingBox === null && (this.boundingBox = new Box3()),
      e.boundingBox === null && e.computeBoundingBox(),
      this.boundingBox.makeEmpty());
    for (let s = 0; s < i; s++)
      (this.getMatrixAt(s, _instanceLocalMatrix),
        _box3.copy(e.boundingBox).applyMatrix4(_instanceLocalMatrix),
        this.boundingBox.union(_box3));
  }
  computeBoundingSphere() {
    const e = this.geometry,
      i = this.count;
    (this.boundingSphere === null && (this.boundingSphere = new Sphere()),
      e.boundingSphere === null && e.computeBoundingSphere(),
      this.boundingSphere.makeEmpty());
    for (let s = 0; s < i; s++)
      (this.getMatrixAt(s, _instanceLocalMatrix),
        _sphere$4.copy(e.boundingSphere).applyMatrix4(_instanceLocalMatrix),
        this.boundingSphere.union(_sphere$4));
  }
  copy(e, i) {
    return (
      super.copy(e, i),
      this.instanceMatrix.copy(e.instanceMatrix),
      e.morphTexture !== null && (this.morphTexture = e.morphTexture.clone()),
      e.instanceColor !== null &&
        (this.instanceColor = e.instanceColor.clone()),
      (this.count = e.count),
      e.boundingBox !== null && (this.boundingBox = e.boundingBox.clone()),
      e.boundingSphere !== null &&
        (this.boundingSphere = e.boundingSphere.clone()),
      this
    );
  }
  getColorAt(e, i) {
    i.fromArray(this.instanceColor.array, e * 3);
  }
  getMatrixAt(e, i) {
    i.fromArray(this.instanceMatrix.array, e * 16);
  }
  getMorphAt(e, i) {
    const s = i.morphTargetInfluences,
      a = this.morphTexture.source.data.data,
      o = s.length + 1,
      l = e * o + 1;
    for (let c = 0; c < s.length; c++) s[c] = a[l + c];
  }
  raycast(e, i) {
    const s = this.matrixWorld,
      a = this.count;
    if (
      ((_mesh$1.geometry = this.geometry),
      (_mesh$1.material = this.material),
      _mesh$1.material !== void 0 &&
        (this.boundingSphere === null && this.computeBoundingSphere(),
        _sphere$4.copy(this.boundingSphere),
        _sphere$4.applyMatrix4(s),
        e.ray.intersectsSphere(_sphere$4) !== !1))
    )
      for (let o = 0; o < a; o++) {
        (this.getMatrixAt(o, _instanceLocalMatrix),
          _instanceWorldMatrix.multiplyMatrices(s, _instanceLocalMatrix),
          (_mesh$1.matrixWorld = _instanceWorldMatrix),
          _mesh$1.raycast(e, _instanceIntersects));
        for (let l = 0, c = _instanceIntersects.length; l < c; l++) {
          const h = _instanceIntersects[l];
          ((h.instanceId = o), (h.object = this), i.push(h));
        }
        _instanceIntersects.length = 0;
      }
  }
  setColorAt(e, i) {
    (this.instanceColor === null &&
      (this.instanceColor = new InstancedBufferAttribute(
        new Float32Array(this.instanceMatrix.count * 3).fill(1),
        3,
      )),
      i.toArray(this.instanceColor.array, e * 3));
  }
  setMatrixAt(e, i) {
    i.toArray(this.instanceMatrix.array, e * 16);
  }
  setMorphAt(e, i) {
    const s = i.morphTargetInfluences,
      a = s.length + 1;
    this.morphTexture === null &&
      (this.morphTexture = new DataTexture(
        new Float32Array(a * this.count),
        a,
        this.count,
        RedFormat,
        FloatType,
      ));
    const o = this.morphTexture.source.data.data;
    let l = 0;
    for (let d = 0; d < s.length; d++) l += s[d];
    const c = this.geometry.morphTargetsRelative ? 1 : 1 - l,
      h = a * e;
    ((o[h] = c), o.set(s, h + 1));
  }
  updateMorphTargets() {}
  dispose() {
    (this.dispatchEvent({ type: "dispose" }),
      this.morphTexture !== null &&
        (this.morphTexture.dispose(), (this.morphTexture = null)));
  }
}
const _vector1 = new Vector3(),
  _vector2 = new Vector3(),
  _normalMatrix = new Matrix3();
class Plane {
  constructor(e = new Vector3(1, 0, 0), i = 0) {
    ((this.isPlane = !0), (this.normal = e), (this.constant = i));
  }
  set(e, i) {
    return (this.normal.copy(e), (this.constant = i), this);
  }
  setComponents(e, i, s, a) {
    return (this.normal.set(e, i, s), (this.constant = a), this);
  }
  setFromNormalAndCoplanarPoint(e, i) {
    return (this.normal.copy(e), (this.constant = -i.dot(this.normal)), this);
  }
  setFromCoplanarPoints(e, i, s) {
    const a = _vector1
      .subVectors(s, i)
      .cross(_vector2.subVectors(e, i))
      .normalize();
    return (this.setFromNormalAndCoplanarPoint(a, e), this);
  }
  copy(e) {
    return (this.normal.copy(e.normal), (this.constant = e.constant), this);
  }
  normalize() {
    const e = 1 / this.normal.length();
    return (this.normal.multiplyScalar(e), (this.constant *= e), this);
  }
  negate() {
    return ((this.constant *= -1), this.normal.negate(), this);
  }
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  projectPoint(e, i) {
    return i.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  intersectLine(e, i) {
    const s = e.delta(_vector1),
      a = this.normal.dot(s);
    if (a === 0)
      return this.distanceToPoint(e.start) === 0 ? i.copy(e.start) : null;
    const o = -(e.start.dot(this.normal) + this.constant) / a;
    return o < 0 || o > 1 ? null : i.copy(e.start).addScaledVector(s, o);
  }
  intersectsLine(e) {
    const i = this.distanceToPoint(e.start),
      s = this.distanceToPoint(e.end);
    return (i < 0 && s > 0) || (s < 0 && i > 0);
  }
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(e, i) {
    const s = i || _normalMatrix.getNormalMatrix(e),
      a = this.coplanarPoint(_vector1).applyMatrix4(e),
      o = this.normal.applyMatrix3(s).normalize();
    return ((this.constant = -a.dot(o)), this);
  }
  translate(e) {
    return ((this.constant -= e.dot(this.normal)), this);
  }
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const _sphere$3 = new Sphere(),
  _defaultSpriteCenter = new Vector2(0.5, 0.5),
  _vector$6 = new Vector3();
class Frustum {
  constructor(
    e = new Plane(),
    i = new Plane(),
    s = new Plane(),
    a = new Plane(),
    o = new Plane(),
    l = new Plane(),
  ) {
    this.planes = [e, i, s, a, o, l];
  }
  set(e, i, s, a, o, l) {
    const c = this.planes;
    return (
      c[0].copy(e),
      c[1].copy(i),
      c[2].copy(s),
      c[3].copy(a),
      c[4].copy(o),
      c[5].copy(l),
      this
    );
  }
  copy(e) {
    const i = this.planes;
    for (let s = 0; s < 6; s++) i[s].copy(e.planes[s]);
    return this;
  }
  setFromProjectionMatrix(e, i = WebGLCoordinateSystem, s = !1) {
    const a = this.planes,
      o = e.elements,
      l = o[0],
      c = o[1],
      h = o[2],
      d = o[3],
      p = o[4],
      f = o[5],
      _ = o[6],
      x = o[7],
      b = o[8],
      T = o[9],
      M = o[10],
      w = o[11],
      D = o[12],
      R = o[13],
      P = o[14],
      U = o[15];
    if (
      (a[0].setComponents(d - l, x - p, w - b, U - D).normalize(),
      a[1].setComponents(d + l, x + p, w + b, U + D).normalize(),
      a[2].setComponents(d + c, x + f, w + T, U + R).normalize(),
      a[3].setComponents(d - c, x - f, w - T, U - R).normalize(),
      s)
    )
      (a[4].setComponents(h, _, M, P).normalize(),
        a[5].setComponents(d - h, x - _, w - M, U - P).normalize());
    else if (
      (a[4].setComponents(d - h, x - _, w - M, U - P).normalize(),
      i === WebGLCoordinateSystem)
    )
      a[5].setComponents(d + h, x + _, w + M, U + P).normalize();
    else if (i === WebGPUCoordinateSystem)
      a[5].setComponents(h, _, M, P).normalize();
    else
      throw new Error(
        "THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " +
          i,
      );
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0)
      (e.boundingSphere === null && e.computeBoundingSphere(),
        _sphere$3.copy(e.boundingSphere).applyMatrix4(e.matrixWorld));
    else {
      const i = e.geometry;
      (i.boundingSphere === null && i.computeBoundingSphere(),
        _sphere$3.copy(i.boundingSphere).applyMatrix4(e.matrixWorld));
    }
    return this.intersectsSphere(_sphere$3);
  }
  intersectsSprite(e) {
    _sphere$3.center.set(0, 0, 0);
    const i = _defaultSpriteCenter.distanceTo(e.center);
    return (
      (_sphere$3.radius = 0.7071067811865476 + i),
      _sphere$3.applyMatrix4(e.matrixWorld),
      this.intersectsSphere(_sphere$3)
    );
  }
  intersectsSphere(e) {
    const i = this.planes,
      s = e.center,
      a = -e.radius;
    for (let o = 0; o < 6; o++) if (i[o].distanceToPoint(s) < a) return !1;
    return !0;
  }
  intersectsBox(e) {
    const i = this.planes;
    for (let s = 0; s < 6; s++) {
      const a = i[s];
      if (
        ((_vector$6.x = a.normal.x > 0 ? e.max.x : e.min.x),
        (_vector$6.y = a.normal.y > 0 ? e.max.y : e.min.y),
        (_vector$6.z = a.normal.z > 0 ? e.max.z : e.min.z),
        a.distanceToPoint(_vector$6) < 0)
      )
        return !1;
    }
    return !0;
  }
  containsPoint(e) {
    const i = this.planes;
    for (let s = 0; s < 6; s++) if (i[s].distanceToPoint(e) < 0) return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const _projScreenMatrix$2 = new Matrix4(),
  _frustum$1 = new Frustum();
class FrustumArray {
  constructor() {
    this.coordinateSystem = WebGLCoordinateSystem;
  }
  intersectsObject(e, i) {
    if (!i.isArrayCamera || i.cameras.length === 0) return !1;
    for (let s = 0; s < i.cameras.length; s++) {
      const a = i.cameras[s];
      if (
        (_projScreenMatrix$2.multiplyMatrices(
          a.projectionMatrix,
          a.matrixWorldInverse,
        ),
        _frustum$1.setFromProjectionMatrix(
          _projScreenMatrix$2,
          a.coordinateSystem,
          a.reversedDepth,
        ),
        _frustum$1.intersectsObject(e))
      )
        return !0;
    }
    return !1;
  }
  intersectsSprite(e, i) {
    if (!i || !i.cameras || i.cameras.length === 0) return !1;
    for (let s = 0; s < i.cameras.length; s++) {
      const a = i.cameras[s];
      if (
        (_projScreenMatrix$2.multiplyMatrices(
          a.projectionMatrix,
          a.matrixWorldInverse,
        ),
        _frustum$1.setFromProjectionMatrix(
          _projScreenMatrix$2,
          a.coordinateSystem,
          a.reversedDepth,
        ),
        _frustum$1.intersectsSprite(e))
      )
        return !0;
    }
    return !1;
  }
  intersectsSphere(e, i) {
    if (!i || !i.cameras || i.cameras.length === 0) return !1;
    for (let s = 0; s < i.cameras.length; s++) {
      const a = i.cameras[s];
      if (
        (_projScreenMatrix$2.multiplyMatrices(
          a.projectionMatrix,
          a.matrixWorldInverse,
        ),
        _frustum$1.setFromProjectionMatrix(
          _projScreenMatrix$2,
          a.coordinateSystem,
          a.reversedDepth,
        ),
        _frustum$1.intersectsSphere(e))
      )
        return !0;
    }
    return !1;
  }
  intersectsBox(e, i) {
    if (!i || !i.cameras || i.cameras.length === 0) return !1;
    for (let s = 0; s < i.cameras.length; s++) {
      const a = i.cameras[s];
      if (
        (_projScreenMatrix$2.multiplyMatrices(
          a.projectionMatrix,
          a.matrixWorldInverse,
        ),
        _frustum$1.setFromProjectionMatrix(
          _projScreenMatrix$2,
          a.coordinateSystem,
          a.reversedDepth,
        ),
        _frustum$1.intersectsBox(e))
      )
        return !0;
    }
    return !1;
  }
  containsPoint(e, i) {
    if (!i || !i.cameras || i.cameras.length === 0) return !1;
    for (let s = 0; s < i.cameras.length; s++) {
      const a = i.cameras[s];
      if (
        (_projScreenMatrix$2.multiplyMatrices(
          a.projectionMatrix,
          a.matrixWorldInverse,
        ),
        _frustum$1.setFromProjectionMatrix(
          _projScreenMatrix$2,
          a.coordinateSystem,
          a.reversedDepth,
        ),
        _frustum$1.containsPoint(e))
      )
        return !0;
    }
    return !1;
  }
  clone() {
    return new FrustumArray();
  }
}
function ascIdSort(r, e) {
  return r - e;
}
function sortOpaque(r, e) {
  return r.z - e.z;
}
function sortTransparent(r, e) {
  return e.z - r.z;
}
class MultiDrawRenderList {
  constructor() {
    ((this.index = 0), (this.pool = []), (this.list = []));
  }
  push(e, i, s, a) {
    const o = this.pool,
      l = this.list;
    this.index >= o.length &&
      o.push({ start: -1, count: -1, z: -1, index: -1 });
    const c = o[this.index];
    (l.push(c),
      this.index++,
      (c.start = e),
      (c.count = i),
      (c.z = s),
      (c.index = a));
  }
  reset() {
    ((this.list.length = 0), (this.index = 0));
  }
}
const _matrix$1 = new Matrix4(),
  _whiteColor = new Color(1, 1, 1),
  _frustum$2 = new Frustum(),
  _frustumArray = new FrustumArray(),
  _box$1 = new Box3(),
  _sphere$2 = new Sphere(),
  _vector$5 = new Vector3(),
  _forward$1 = new Vector3(),
  _temp = new Vector3(),
  _renderList = new MultiDrawRenderList(),
  _mesh$2 = new Mesh(),
  _batchIntersects$1 = [];
function copyAttributeData(r, e, i = 0) {
  const s = e.itemSize;
  if (
    r.isInterleavedBufferAttribute ||
    r.array.constructor !== e.array.constructor
  ) {
    const a = r.count;
    for (let o = 0; o < a; o++)
      for (let l = 0; l < s; l++)
        e.setComponent(o + i, l, r.getComponent(o, l));
  } else e.array.set(r.array, i * s);
  e.needsUpdate = !0;
}
function copyArrayContents(r, e) {
  if (r.constructor !== e.constructor) {
    const i = Math.min(r.length, e.length);
    for (let s = 0; s < i; s++) e[s] = r[s];
  } else {
    const i = Math.min(r.length, e.length);
    e.set(new r.constructor(r.buffer, 0, i));
  }
}
class BatchedMesh extends Mesh {
  constructor(e, i, s = i * 2, a) {
    (super(new BufferGeometry(), a),
      (this.isBatchedMesh = !0),
      (this.perObjectFrustumCulled = !0),
      (this.sortObjects = !0),
      (this.boundingBox = null),
      (this.boundingSphere = null),
      (this.customSort = null),
      (this._instanceInfo = []),
      (this._geometryInfo = []),
      (this._availableInstanceIds = []),
      (this._availableGeometryIds = []),
      (this._nextIndexStart = 0),
      (this._nextVertexStart = 0),
      (this._geometryCount = 0),
      (this._visibilityChanged = !0),
      (this._geometryInitialized = !1),
      (this._maxInstanceCount = e),
      (this._maxVertexCount = i),
      (this._maxIndexCount = s),
      (this._multiDrawCounts = new Int32Array(e)),
      (this._multiDrawStarts = new Int32Array(e)),
      (this._multiDrawCount = 0),
      (this._multiDrawInstances = null),
      (this._matricesTexture = null),
      (this._indirectTexture = null),
      (this._colorsTexture = null),
      this._initMatricesTexture(),
      this._initIndirectTexture());
  }
  get maxInstanceCount() {
    return this._maxInstanceCount;
  }
  get instanceCount() {
    return this._instanceInfo.length - this._availableInstanceIds.length;
  }
  get unusedVertexCount() {
    return this._maxVertexCount - this._nextVertexStart;
  }
  get unusedIndexCount() {
    return this._maxIndexCount - this._nextIndexStart;
  }
  _initMatricesTexture() {
    let e = Math.sqrt(this._maxInstanceCount * 4);
    ((e = Math.ceil(e / 4) * 4), (e = Math.max(e, 4)));
    const i = new Float32Array(e * e * 4),
      s = new DataTexture(i, e, e, RGBAFormat, FloatType);
    this._matricesTexture = s;
  }
  _initIndirectTexture() {
    let e = Math.sqrt(this._maxInstanceCount);
    e = Math.ceil(e);
    const i = new Uint32Array(e * e),
      s = new DataTexture(i, e, e, RedIntegerFormat, UnsignedIntType);
    this._indirectTexture = s;
  }
  _initColorsTexture() {
    let e = Math.sqrt(this._maxInstanceCount);
    e = Math.ceil(e);
    const i = new Float32Array(e * e * 4).fill(1),
      s = new DataTexture(i, e, e, RGBAFormat, FloatType);
    ((s.colorSpace = ColorManagement.workingColorSpace),
      (this._colorsTexture = s));
  }
  _initializeGeometry(e) {
    const i = this.geometry,
      s = this._maxVertexCount,
      a = this._maxIndexCount;
    if (this._geometryInitialized === !1) {
      for (const o in e.attributes) {
        const l = e.getAttribute(o),
          { array: c, itemSize: h, normalized: d } = l,
          p = new c.constructor(s * h),
          f = new BufferAttribute(p, h, d);
        i.setAttribute(o, f);
      }
      if (e.getIndex() !== null) {
        const o = s > 65535 ? new Uint32Array(a) : new Uint16Array(a);
        i.setIndex(new BufferAttribute(o, 1));
      }
      this._geometryInitialized = !0;
    }
  }
  _validateGeometry(e) {
    const i = this.geometry;
    if (!!e.getIndex() != !!i.getIndex())
      throw new Error(
        'THREE.BatchedMesh: All geometries must consistently have "index".',
      );
    for (const s in i.attributes) {
      if (!e.hasAttribute(s))
        throw new Error(
          `THREE.BatchedMesh: Added geometry missing "${s}". All geometries must have consistent attributes.`,
        );
      const a = e.getAttribute(s),
        o = i.getAttribute(s);
      if (a.itemSize !== o.itemSize || a.normalized !== o.normalized)
        throw new Error(
          "THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.",
        );
    }
  }
  validateInstanceId(e) {
    const i = this._instanceInfo;
    if (e < 0 || e >= i.length || i[e].active === !1)
      throw new Error(
        `THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`,
      );
  }
  validateGeometryId(e) {
    const i = this._geometryInfo;
    if (e < 0 || e >= i.length || i[e].active === !1)
      throw new Error(
        `THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`,
      );
  }
  setCustomSort(e) {
    return ((this.customSort = e), this);
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Box3());
    const e = this.boundingBox,
      i = this._instanceInfo;
    e.makeEmpty();
    for (let s = 0, a = i.length; s < a; s++) {
      if (i[s].active === !1) continue;
      const o = i[s].geometryIndex;
      (this.getMatrixAt(s, _matrix$1),
        this.getBoundingBoxAt(o, _box$1).applyMatrix4(_matrix$1),
        e.union(_box$1));
    }
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Sphere());
    const e = this.boundingSphere,
      i = this._instanceInfo;
    e.makeEmpty();
    for (let s = 0, a = i.length; s < a; s++) {
      if (i[s].active === !1) continue;
      const o = i[s].geometryIndex;
      (this.getMatrixAt(s, _matrix$1),
        this.getBoundingSphereAt(o, _sphere$2).applyMatrix4(_matrix$1),
        e.union(_sphere$2));
    }
  }
  addInstance(e) {
    if (
      this._instanceInfo.length >= this.maxInstanceCount &&
      this._availableInstanceIds.length === 0
    )
      throw new Error("THREE.BatchedMesh: Maximum item count reached.");
    const s = { visible: !0, active: !0, geometryIndex: e };
    let a = null;
    this._availableInstanceIds.length > 0
      ? (this._availableInstanceIds.sort(ascIdSort),
        (a = this._availableInstanceIds.shift()),
        (this._instanceInfo[a] = s))
      : ((a = this._instanceInfo.length), this._instanceInfo.push(s));
    const o = this._matricesTexture;
    (_matrix$1.identity().toArray(o.image.data, a * 16), (o.needsUpdate = !0));
    const l = this._colorsTexture;
    return (
      l && (_whiteColor.toArray(l.image.data, a * 4), (l.needsUpdate = !0)),
      (this._visibilityChanged = !0),
      a
    );
  }
  addGeometry(e, i = -1, s = -1) {
    (this._initializeGeometry(e), this._validateGeometry(e));
    const a = {
        vertexStart: -1,
        vertexCount: -1,
        reservedVertexCount: -1,
        indexStart: -1,
        indexCount: -1,
        reservedIndexCount: -1,
        start: -1,
        count: -1,
        boundingBox: null,
        boundingSphere: null,
        active: !0,
      },
      o = this._geometryInfo;
    ((a.vertexStart = this._nextVertexStart),
      (a.reservedVertexCount =
        i === -1 ? e.getAttribute("position").count : i));
    const l = e.getIndex();
    if (
      (l !== null &&
        ((a.indexStart = this._nextIndexStart),
        (a.reservedIndexCount = s === -1 ? l.count : s)),
      (a.indexStart !== -1 &&
        a.indexStart + a.reservedIndexCount > this._maxIndexCount) ||
        a.vertexStart + a.reservedVertexCount > this._maxVertexCount)
    )
      throw new Error(
        "THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.",
      );
    let h;
    return (
      this._availableGeometryIds.length > 0
        ? (this._availableGeometryIds.sort(ascIdSort),
          (h = this._availableGeometryIds.shift()),
          (o[h] = a))
        : ((h = this._geometryCount), this._geometryCount++, o.push(a)),
      this.setGeometryAt(h, e),
      (this._nextIndexStart = a.indexStart + a.reservedIndexCount),
      (this._nextVertexStart = a.vertexStart + a.reservedVertexCount),
      h
    );
  }
  setGeometryAt(e, i) {
    if (e >= this._geometryCount)
      throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");
    this._validateGeometry(i);
    const s = this.geometry,
      a = s.getIndex() !== null,
      o = s.getIndex(),
      l = i.getIndex(),
      c = this._geometryInfo[e];
    if (
      (a && l.count > c.reservedIndexCount) ||
      i.attributes.position.count > c.reservedVertexCount
    )
      throw new Error(
        "THREE.BatchedMesh: Reserved space not large enough for provided geometry.",
      );
    const h = c.vertexStart,
      d = c.reservedVertexCount;
    c.vertexCount = i.getAttribute("position").count;
    for (const p in s.attributes) {
      const f = i.getAttribute(p),
        _ = s.getAttribute(p);
      copyAttributeData(f, _, h);
      const x = f.itemSize;
      for (let b = f.count, T = d; b < T; b++) {
        const M = h + b;
        for (let w = 0; w < x; w++) _.setComponent(M, w, 0);
      }
      ((_.needsUpdate = !0), _.addUpdateRange(h * x, d * x));
    }
    if (a) {
      const p = c.indexStart,
        f = c.reservedIndexCount;
      c.indexCount = i.getIndex().count;
      for (let _ = 0; _ < l.count; _++) o.setX(p + _, h + l.getX(_));
      for (let _ = l.count, x = f; _ < x; _++) o.setX(p + _, h);
      ((o.needsUpdate = !0), o.addUpdateRange(p, c.reservedIndexCount));
    }
    return (
      (c.start = a ? c.indexStart : c.vertexStart),
      (c.count = a ? c.indexCount : c.vertexCount),
      (c.boundingBox = null),
      i.boundingBox !== null && (c.boundingBox = i.boundingBox.clone()),
      (c.boundingSphere = null),
      i.boundingSphere !== null &&
        (c.boundingSphere = i.boundingSphere.clone()),
      (this._visibilityChanged = !0),
      e
    );
  }
  deleteGeometry(e) {
    const i = this._geometryInfo;
    if (e >= i.length || i[e].active === !1) return this;
    const s = this._instanceInfo;
    for (let a = 0, o = s.length; a < o; a++)
      s[a].active && s[a].geometryIndex === e && this.deleteInstance(a);
    return (
      (i[e].active = !1),
      this._availableGeometryIds.push(e),
      (this._visibilityChanged = !0),
      this
    );
  }
  deleteInstance(e) {
    return (
      this.validateInstanceId(e),
      (this._instanceInfo[e].active = !1),
      this._availableInstanceIds.push(e),
      (this._visibilityChanged = !0),
      this
    );
  }
  optimize() {
    let e = 0,
      i = 0;
    const s = this._geometryInfo,
      a = s
        .map((l, c) => c)
        .sort((l, c) => s[l].vertexStart - s[c].vertexStart),
      o = this.geometry;
    for (let l = 0, c = s.length; l < c; l++) {
      const h = a[l],
        d = s[h];
      if (d.active !== !1) {
        if (o.index !== null) {
          if (d.indexStart !== i) {
            const { indexStart: p, vertexStart: f, reservedIndexCount: _ } = d,
              x = o.index,
              b = x.array,
              T = e - f;
            for (let M = p; M < p + _; M++) b[M] = b[M] + T;
            (x.array.copyWithin(i, p, p + _),
              x.addUpdateRange(i, _),
              (d.indexStart = i));
          }
          i += d.reservedIndexCount;
        }
        if (d.vertexStart !== e) {
          const { vertexStart: p, reservedVertexCount: f } = d,
            _ = o.attributes;
          for (const x in _) {
            const b = _[x],
              { array: T, itemSize: M } = b;
            (T.copyWithin(e * M, p * M, (p + f) * M),
              b.addUpdateRange(e * M, f * M));
          }
          d.vertexStart = e;
        }
        ((e += d.reservedVertexCount),
          (d.start = o.index ? d.indexStart : d.vertexStart),
          (this._nextIndexStart = o.index
            ? d.indexStart + d.reservedIndexCount
            : 0),
          (this._nextVertexStart = d.vertexStart + d.reservedVertexCount));
      }
    }
    return this;
  }
  getBoundingBoxAt(e, i) {
    if (e >= this._geometryCount) return null;
    const s = this.geometry,
      a = this._geometryInfo[e];
    if (a.boundingBox === null) {
      const o = new Box3(),
        l = s.index,
        c = s.attributes.position;
      for (let h = a.start, d = a.start + a.count; h < d; h++) {
        let p = h;
        (l && (p = l.getX(p)),
          o.expandByPoint(_vector$5.fromBufferAttribute(c, p)));
      }
      a.boundingBox = o;
    }
    return (i.copy(a.boundingBox), i);
  }
  getBoundingSphereAt(e, i) {
    if (e >= this._geometryCount) return null;
    const s = this.geometry,
      a = this._geometryInfo[e];
    if (a.boundingSphere === null) {
      const o = new Sphere();
      (this.getBoundingBoxAt(e, _box$1), _box$1.getCenter(o.center));
      const l = s.index,
        c = s.attributes.position;
      let h = 0;
      for (let d = a.start, p = a.start + a.count; d < p; d++) {
        let f = d;
        (l && (f = l.getX(f)),
          _vector$5.fromBufferAttribute(c, f),
          (h = Math.max(h, o.center.distanceToSquared(_vector$5))));
      }
      ((o.radius = Math.sqrt(h)), (a.boundingSphere = o));
    }
    return (i.copy(a.boundingSphere), i);
  }
  setMatrixAt(e, i) {
    this.validateInstanceId(e);
    const s = this._matricesTexture,
      a = this._matricesTexture.image.data;
    return (i.toArray(a, e * 16), (s.needsUpdate = !0), this);
  }
  getMatrixAt(e, i) {
    return (
      this.validateInstanceId(e),
      i.fromArray(this._matricesTexture.image.data, e * 16)
    );
  }
  setColorAt(e, i) {
    return (
      this.validateInstanceId(e),
      this._colorsTexture === null && this._initColorsTexture(),
      i.toArray(this._colorsTexture.image.data, e * 4),
      (this._colorsTexture.needsUpdate = !0),
      this
    );
  }
  getColorAt(e, i) {
    return (
      this.validateInstanceId(e),
      i.fromArray(this._colorsTexture.image.data, e * 4)
    );
  }
  setVisibleAt(e, i) {
    return (
      this.validateInstanceId(e),
      this._instanceInfo[e].visible === i
        ? this
        : ((this._instanceInfo[e].visible = i),
          (this._visibilityChanged = !0),
          this)
    );
  }
  getVisibleAt(e) {
    return (this.validateInstanceId(e), this._instanceInfo[e].visible);
  }
  setGeometryIdAt(e, i) {
    return (
      this.validateInstanceId(e),
      this.validateGeometryId(i),
      (this._instanceInfo[e].geometryIndex = i),
      this
    );
  }
  getGeometryIdAt(e) {
    return (this.validateInstanceId(e), this._instanceInfo[e].geometryIndex);
  }
  getGeometryRangeAt(e, i = {}) {
    this.validateGeometryId(e);
    const s = this._geometryInfo[e];
    return (
      (i.vertexStart = s.vertexStart),
      (i.vertexCount = s.vertexCount),
      (i.reservedVertexCount = s.reservedVertexCount),
      (i.indexStart = s.indexStart),
      (i.indexCount = s.indexCount),
      (i.reservedIndexCount = s.reservedIndexCount),
      (i.start = s.start),
      (i.count = s.count),
      i
    );
  }
  setInstanceCount(e) {
    const i = this._availableInstanceIds,
      s = this._instanceInfo;
    for (i.sort(ascIdSort); i[i.length - 1] === s.length - 1;)
      (s.pop(), i.pop());
    if (e < s.length)
      throw new Error(
        `BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`,
      );
    const a = new Int32Array(e),
      o = new Int32Array(e);
    (copyArrayContents(this._multiDrawCounts, a),
      copyArrayContents(this._multiDrawStarts, o),
      (this._multiDrawCounts = a),
      (this._multiDrawStarts = o),
      (this._maxInstanceCount = e));
    const l = this._indirectTexture,
      c = this._matricesTexture,
      h = this._colorsTexture;
    (l.dispose(),
      this._initIndirectTexture(),
      copyArrayContents(l.image.data, this._indirectTexture.image.data),
      c.dispose(),
      this._initMatricesTexture(),
      copyArrayContents(c.image.data, this._matricesTexture.image.data),
      h &&
        (h.dispose(),
        this._initColorsTexture(),
        copyArrayContents(h.image.data, this._colorsTexture.image.data)));
  }
  setGeometrySize(e, i) {
    const s = [...this._geometryInfo].filter((c) => c.active);
    if (Math.max(...s.map((c) => c.vertexStart + c.reservedVertexCount)) > e)
      throw new Error(
        `BatchedMesh: Geometry vertex values are being used outside the range ${i}. Cannot shrink further.`,
      );
    if (
      this.geometry.index &&
      Math.max(...s.map((h) => h.indexStart + h.reservedIndexCount)) > i
    )
      throw new Error(
        `BatchedMesh: Geometry index values are being used outside the range ${i}. Cannot shrink further.`,
      );
    const o = this.geometry;
    (o.dispose(),
      (this._maxVertexCount = e),
      (this._maxIndexCount = i),
      this._geometryInitialized &&
        ((this._geometryInitialized = !1),
        (this.geometry = new BufferGeometry()),
        this._initializeGeometry(o)));
    const l = this.geometry;
    o.index && copyArrayContents(o.index.array, l.index.array);
    for (const c in o.attributes)
      copyArrayContents(o.attributes[c].array, l.attributes[c].array);
  }
  raycast(e, i) {
    const s = this._instanceInfo,
      a = this._geometryInfo,
      o = this.matrixWorld,
      l = this.geometry;
    ((_mesh$2.material = this.material),
      (_mesh$2.geometry.index = l.index),
      (_mesh$2.geometry.attributes = l.attributes),
      _mesh$2.geometry.boundingBox === null &&
        (_mesh$2.geometry.boundingBox = new Box3()),
      _mesh$2.geometry.boundingSphere === null &&
        (_mesh$2.geometry.boundingSphere = new Sphere()));
    for (let c = 0, h = s.length; c < h; c++) {
      if (!s[c].visible || !s[c].active) continue;
      const d = s[c].geometryIndex,
        p = a[d];
      (_mesh$2.geometry.setDrawRange(p.start, p.count),
        this.getMatrixAt(c, _mesh$2.matrixWorld).premultiply(o),
        this.getBoundingBoxAt(d, _mesh$2.geometry.boundingBox),
        this.getBoundingSphereAt(d, _mesh$2.geometry.boundingSphere),
        _mesh$2.raycast(e, _batchIntersects$1));
      for (let f = 0, _ = _batchIntersects$1.length; f < _; f++) {
        const x = _batchIntersects$1[f];
        ((x.object = this), (x.batchId = c), i.push(x));
      }
      _batchIntersects$1.length = 0;
    }
    ((_mesh$2.material = null),
      (_mesh$2.geometry.index = null),
      (_mesh$2.geometry.attributes = {}),
      _mesh$2.geometry.setDrawRange(0, 1 / 0));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.geometry = e.geometry.clone()),
      (this.perObjectFrustumCulled = e.perObjectFrustumCulled),
      (this.sortObjects = e.sortObjects),
      (this.boundingBox =
        e.boundingBox !== null ? e.boundingBox.clone() : null),
      (this.boundingSphere =
        e.boundingSphere !== null ? e.boundingSphere.clone() : null),
      (this._geometryInfo = e._geometryInfo.map((i) => ({
        ...i,
        boundingBox: i.boundingBox !== null ? i.boundingBox.clone() : null,
        boundingSphere:
          i.boundingSphere !== null ? i.boundingSphere.clone() : null,
      }))),
      (this._instanceInfo = e._instanceInfo.map((i) => ({ ...i }))),
      (this._availableInstanceIds = e._availableInstanceIds.slice()),
      (this._availableGeometryIds = e._availableGeometryIds.slice()),
      (this._nextIndexStart = e._nextIndexStart),
      (this._nextVertexStart = e._nextVertexStart),
      (this._geometryCount = e._geometryCount),
      (this._maxInstanceCount = e._maxInstanceCount),
      (this._maxVertexCount = e._maxVertexCount),
      (this._maxIndexCount = e._maxIndexCount),
      (this._geometryInitialized = e._geometryInitialized),
      (this._multiDrawCounts = e._multiDrawCounts.slice()),
      (this._multiDrawStarts = e._multiDrawStarts.slice()),
      (this._indirectTexture = e._indirectTexture.clone()),
      (this._indirectTexture.image.data =
        this._indirectTexture.image.data.slice()),
      (this._matricesTexture = e._matricesTexture.clone()),
      (this._matricesTexture.image.data =
        this._matricesTexture.image.data.slice()),
      this._colorsTexture !== null &&
        ((this._colorsTexture = e._colorsTexture.clone()),
        (this._colorsTexture.image.data =
          this._colorsTexture.image.data.slice())),
      this
    );
  }
  dispose() {
    (this.geometry.dispose(),
      this._matricesTexture.dispose(),
      (this._matricesTexture = null),
      this._indirectTexture.dispose(),
      (this._indirectTexture = null),
      this._colorsTexture !== null &&
        (this._colorsTexture.dispose(), (this._colorsTexture = null)));
  }
  onBeforeRender(e, i, s, a, o) {
    if (
      !this._visibilityChanged &&
      !this.perObjectFrustumCulled &&
      !this.sortObjects
    )
      return;
    const l = a.getIndex(),
      c = l === null ? 1 : l.array.BYTES_PER_ELEMENT,
      h = this._instanceInfo,
      d = this._multiDrawStarts,
      p = this._multiDrawCounts,
      f = this._geometryInfo,
      _ = this.perObjectFrustumCulled,
      x = this._indirectTexture,
      b = x.image.data,
      T = s.isArrayCamera ? _frustumArray : _frustum$2;
    _ &&
      !s.isArrayCamera &&
      (_matrix$1
        .multiplyMatrices(s.projectionMatrix, s.matrixWorldInverse)
        .multiply(this.matrixWorld),
      _frustum$2.setFromProjectionMatrix(
        _matrix$1,
        s.coordinateSystem,
        s.reversedDepth,
      ));
    let M = 0;
    if (this.sortObjects) {
      (_matrix$1.copy(this.matrixWorld).invert(),
        _vector$5.setFromMatrixPosition(s.matrixWorld).applyMatrix4(_matrix$1),
        _forward$1
          .set(0, 0, -1)
          .transformDirection(s.matrixWorld)
          .transformDirection(_matrix$1));
      for (let R = 0, P = h.length; R < P; R++)
        if (h[R].visible && h[R].active) {
          const U = h[R].geometryIndex;
          (this.getMatrixAt(R, _matrix$1),
            this.getBoundingSphereAt(U, _sphere$2).applyMatrix4(_matrix$1));
          let O = !1;
          if ((_ && (O = !T.intersectsSphere(_sphere$2, s)), !O)) {
            const N = f[U],
              H = _temp.subVectors(_sphere$2.center, _vector$5).dot(_forward$1);
            _renderList.push(N.start, N.count, H, R);
          }
        }
      const w = _renderList.list,
        D = this.customSort;
      D === null
        ? w.sort(o.transparent ? sortTransparent : sortOpaque)
        : D.call(this, w, s);
      for (let R = 0, P = w.length; R < P; R++) {
        const U = w[R];
        ((d[M] = U.start * c), (p[M] = U.count), (b[M] = U.index), M++);
      }
      _renderList.reset();
    } else
      for (let w = 0, D = h.length; w < D; w++)
        if (h[w].visible && h[w].active) {
          const R = h[w].geometryIndex;
          let P = !1;
          if (
            (_ &&
              (this.getMatrixAt(w, _matrix$1),
              this.getBoundingSphereAt(R, _sphere$2).applyMatrix4(_matrix$1),
              (P = !T.intersectsSphere(_sphere$2, s))),
            !P)
          ) {
            const U = f[R];
            ((d[M] = U.start * c), (p[M] = U.count), (b[M] = w), M++);
          }
        }
    ((x.needsUpdate = !0),
      (this._multiDrawCount = M),
      (this._visibilityChanged = !1));
  }
  onBeforeShadow(e, i, s, a, o, l) {
    this.onBeforeRender(e, null, a, o, l);
  }
}
class LineBasicMaterial extends Material {
  constructor(e) {
    (super(),
      (this.isLineBasicMaterial = !0),
      (this.type = "LineBasicMaterial"),
      (this.color = new Color(16777215)),
      (this.map = null),
      (this.linewidth = 1),
      (this.linecap = "round"),
      (this.linejoin = "round"),
      (this.fog = !0),
      this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      this.color.copy(e.color),
      (this.map = e.map),
      (this.linewidth = e.linewidth),
      (this.linecap = e.linecap),
      (this.linejoin = e.linejoin),
      (this.fog = e.fog),
      this
    );
  }
}
const _vStart = new Vector3(),
  _vEnd = new Vector3(),
  _inverseMatrix$1 = new Matrix4(),
  _ray$1 = new Ray(),
  _sphere$1 = new Sphere(),
  _intersectPointOnRay = new Vector3(),
  _intersectPointOnSegment = new Vector3();
class Line extends Object3D {
  constructor(e = new BufferGeometry(), i = new LineBasicMaterial()) {
    (super(),
      (this.isLine = !0),
      (this.type = "Line"),
      (this.geometry = e),
      (this.material = i),
      (this.morphTargetDictionary = void 0),
      (this.morphTargetInfluences = void 0),
      this.updateMorphTargets());
  }
  copy(e, i) {
    return (
      super.copy(e, i),
      (this.material = Array.isArray(e.material)
        ? e.material.slice()
        : e.material),
      (this.geometry = e.geometry),
      this
    );
  }
  computeLineDistances() {
    const e = this.geometry;
    if (e.index === null) {
      const i = e.attributes.position,
        s = [0];
      for (let a = 1, o = i.count; a < o; a++)
        (_vStart.fromBufferAttribute(i, a - 1),
          _vEnd.fromBufferAttribute(i, a),
          (s[a] = s[a - 1]),
          (s[a] += _vStart.distanceTo(_vEnd)));
      e.setAttribute("lineDistance", new Float32BufferAttribute(s, 1));
    } else
      console.warn(
        "THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.",
      );
    return this;
  }
  raycast(e, i) {
    const s = this.geometry,
      a = this.matrixWorld,
      o = e.params.Line.threshold,
      l = s.drawRange;
    if (
      (s.boundingSphere === null && s.computeBoundingSphere(),
      _sphere$1.copy(s.boundingSphere),
      _sphere$1.applyMatrix4(a),
      (_sphere$1.radius += o),
      e.ray.intersectsSphere(_sphere$1) === !1)
    )
      return;
    (_inverseMatrix$1.copy(a).invert(),
      _ray$1.copy(e.ray).applyMatrix4(_inverseMatrix$1));
    const c = o / ((this.scale.x + this.scale.y + this.scale.z) / 3),
      h = c * c,
      d = this.isLineSegments ? 2 : 1,
      p = s.index,
      _ = s.attributes.position;
    if (p !== null) {
      const x = Math.max(0, l.start),
        b = Math.min(p.count, l.start + l.count);
      for (let T = x, M = b - 1; T < M; T += d) {
        const w = p.getX(T),
          D = p.getX(T + 1),
          R = checkIntersection$2(this, e, _ray$1, h, w, D, T);
        R && i.push(R);
      }
      if (this.isLineLoop) {
        const T = p.getX(b - 1),
          M = p.getX(x),
          w = checkIntersection$2(this, e, _ray$1, h, T, M, b - 1);
        w && i.push(w);
      }
    } else {
      const x = Math.max(0, l.start),
        b = Math.min(_.count, l.start + l.count);
      for (let T = x, M = b - 1; T < M; T += d) {
        const w = checkIntersection$2(this, e, _ray$1, h, T, T + 1, T);
        w && i.push(w);
      }
      if (this.isLineLoop) {
        const T = checkIntersection$2(this, e, _ray$1, h, b - 1, x, b - 1);
        T && i.push(T);
      }
    }
  }
  updateMorphTargets() {
    const i = this.geometry.morphAttributes,
      s = Object.keys(i);
    if (s.length > 0) {
      const a = i[s[0]];
      if (a !== void 0) {
        ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
        for (let o = 0, l = a.length; o < l; o++) {
          const c = a[o].name || String(o);
          (this.morphTargetInfluences.push(0),
            (this.morphTargetDictionary[c] = o));
        }
      }
    }
  }
}
function checkIntersection$2(r, e, i, s, a, o, l) {
  const c = r.geometry.attributes.position;
  if (
    (_vStart.fromBufferAttribute(c, a),
    _vEnd.fromBufferAttribute(c, o),
    i.distanceSqToSegment(
      _vStart,
      _vEnd,
      _intersectPointOnRay,
      _intersectPointOnSegment,
    ) > s)
  )
    return;
  _intersectPointOnRay.applyMatrix4(r.matrixWorld);
  const d = e.ray.origin.distanceTo(_intersectPointOnRay);
  if (!(d < e.near || d > e.far))
    return {
      distance: d,
      point: _intersectPointOnSegment.clone().applyMatrix4(r.matrixWorld),
      index: l,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: r,
    };
}
const _start = new Vector3(),
  _end = new Vector3();
class LineSegments extends Line {
  constructor(e, i) {
    (super(e, i), (this.isLineSegments = !0), (this.type = "LineSegments"));
  }
  computeLineDistances() {
    const e = this.geometry;
    if (e.index === null) {
      const i = e.attributes.position,
        s = [];
      for (let a = 0, o = i.count; a < o; a += 2)
        (_start.fromBufferAttribute(i, a),
          _end.fromBufferAttribute(i, a + 1),
          (s[a] = a === 0 ? 0 : s[a - 1]),
          (s[a + 1] = s[a] + _start.distanceTo(_end)));
      e.setAttribute("lineDistance", new Float32BufferAttribute(s, 1));
    } else
      console.warn(
        "THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.",
      );
    return this;
  }
}
class LineLoop extends Line {
  constructor(e, i) {
    (super(e, i), (this.isLineLoop = !0), (this.type = "LineLoop"));
  }
}
class PointsMaterial extends Material {
  constructor(e) {
    (super(),
      (this.isPointsMaterial = !0),
      (this.type = "PointsMaterial"),
      (this.color = new Color(16777215)),
      (this.map = null),
      (this.alphaMap = null),
      (this.size = 1),
      (this.sizeAttenuation = !0),
      (this.fog = !0),
      this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      this.color.copy(e.color),
      (this.map = e.map),
      (this.alphaMap = e.alphaMap),
      (this.size = e.size),
      (this.sizeAttenuation = e.sizeAttenuation),
      (this.fog = e.fog),
      this
    );
  }
}
const _inverseMatrix = new Matrix4(),
  _ray = new Ray(),
  _sphere$7 = new Sphere(),
  _position$2 = new Vector3();
class Points extends Object3D {
  constructor(e = new BufferGeometry(), i = new PointsMaterial()) {
    (super(),
      (this.isPoints = !0),
      (this.type = "Points"),
      (this.geometry = e),
      (this.material = i),
      (this.morphTargetDictionary = void 0),
      (this.morphTargetInfluences = void 0),
      this.updateMorphTargets());
  }
  copy(e, i) {
    return (
      super.copy(e, i),
      (this.material = Array.isArray(e.material)
        ? e.material.slice()
        : e.material),
      (this.geometry = e.geometry),
      this
    );
  }
  raycast(e, i) {
    const s = this.geometry,
      a = this.matrixWorld,
      o = e.params.Points.threshold,
      l = s.drawRange;
    if (
      (s.boundingSphere === null && s.computeBoundingSphere(),
      _sphere$7.copy(s.boundingSphere),
      _sphere$7.applyMatrix4(a),
      (_sphere$7.radius += o),
      e.ray.intersectsSphere(_sphere$7) === !1)
    )
      return;
    (_inverseMatrix.copy(a).invert(),
      _ray.copy(e.ray).applyMatrix4(_inverseMatrix));
    const c = o / ((this.scale.x + this.scale.y + this.scale.z) / 3),
      h = c * c,
      d = s.index,
      f = s.attributes.position;
    if (d !== null) {
      const _ = Math.max(0, l.start),
        x = Math.min(d.count, l.start + l.count);
      for (let b = _, T = x; b < T; b++) {
        const M = d.getX(b);
        (_position$2.fromBufferAttribute(f, M),
          testPoint(_position$2, M, h, a, e, i, this));
      }
    } else {
      const _ = Math.max(0, l.start),
        x = Math.min(f.count, l.start + l.count);
      for (let b = _, T = x; b < T; b++)
        (_position$2.fromBufferAttribute(f, b),
          testPoint(_position$2, b, h, a, e, i, this));
    }
  }
  updateMorphTargets() {
    const i = this.geometry.morphAttributes,
      s = Object.keys(i);
    if (s.length > 0) {
      const a = i[s[0]];
      if (a !== void 0) {
        ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
        for (let o = 0, l = a.length; o < l; o++) {
          const c = a[o].name || String(o);
          (this.morphTargetInfluences.push(0),
            (this.morphTargetDictionary[c] = o));
        }
      }
    }
  }
}
function testPoint(r, e, i, s, a, o, l) {
  const c = _ray.distanceSqToPoint(r);
  if (c < i) {
    const h = new Vector3();
    (_ray.closestPointToPoint(r, h), h.applyMatrix4(s));
    const d = a.ray.origin.distanceTo(h);
    if (d < a.near || d > a.far) return;
    o.push({
      distance: d,
      distanceToRay: Math.sqrt(c),
      point: h,
      index: e,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: l,
    });
  }
}
class VideoTexture extends Texture {
  constructor(e, i, s, a, o = LinearFilter, l = LinearFilter, c, h, d) {
    (super(e, i, s, a, o, l, c, h, d),
      (this.isVideoTexture = !0),
      (this.generateMipmaps = !1),
      (this._requestVideoFrameCallbackId = 0));
    const p = this;
    function f() {
      ((p.needsUpdate = !0),
        (p._requestVideoFrameCallbackId = e.requestVideoFrameCallback(f)));
    }
    "requestVideoFrameCallback" in e &&
      (this._requestVideoFrameCallbackId = e.requestVideoFrameCallback(f));
  }
  clone() {
    return new this.constructor(this.image).copy(this);
  }
  update() {
    const e = this.image;
    "requestVideoFrameCallback" in e === !1 &&
      e.readyState >= e.HAVE_CURRENT_DATA &&
      (this.needsUpdate = !0);
  }
  dispose() {
    (this._requestVideoFrameCallbackId !== 0 &&
      this.source.data.cancelVideoFrameCallback(
        this._requestVideoFrameCallbackId,
      ),
      super.dispose());
  }
}
class CompressedTexture extends Texture {
  constructor(e, i, s, a, o, l, c, h, d, p, f, _) {
    (super(null, l, c, h, d, p, a, o, f, _),
      (this.isCompressedTexture = !0),
      (this.image = { width: i, height: s }),
      (this.mipmaps = e),
      (this.flipY = !1),
      (this.generateMipmaps = !1));
  }
}
class CompressedArrayTexture extends CompressedTexture {
  constructor(e, i, s, a, o, l) {
    (super(e, i, s, o, l),
      (this.isCompressedArrayTexture = !0),
      (this.image.depth = a),
      (this.wrapR = ClampToEdgeWrapping),
      (this.layerUpdates = new Set()));
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class CompressedCubeTexture extends CompressedTexture {
  constructor(e, i, s) {
    (super(void 0, e[0].width, e[0].height, i, s, CubeReflectionMapping),
      (this.isCompressedCubeTexture = !0),
      (this.isCubeTexture = !0),
      (this.image = e));
  }
}
class DepthTexture extends Texture {
  constructor(
    e,
    i,
    s = UnsignedIntType,
    a,
    o,
    l,
    c = NearestFilter,
    h = NearestFilter,
    d,
    p = DepthFormat,
    f = 1,
  ) {
    if (p !== DepthFormat && p !== DepthStencilFormat)
      throw new Error(
        "DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat",
      );
    const _ = { width: e, height: i, depth: f };
    (super(_, a, o, l, c, h, p, s, d),
      (this.isDepthTexture = !0),
      (this.flipY = !1),
      (this.generateMipmaps = !1),
      (this.compareFunction = null));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.source = new Source(Object.assign({}, e.image))),
      (this.compareFunction = e.compareFunction),
      this
    );
  }
  toJSON(e) {
    const i = super.toJSON(e);
    return (
      this.compareFunction !== null &&
        (i.compareFunction = this.compareFunction),
      i
    );
  }
}
class ExternalTexture extends Texture {
  constructor(e = null) {
    (super(), (this.sourceTexture = e), (this.isExternalTexture = !0));
  }
  copy(e) {
    return (super.copy(e), (this.sourceTexture = e.sourceTexture), this);
  }
}
class Curve {
  constructor() {
    ((this.type = "Curve"),
      (this.arcLengthDivisions = 200),
      (this.needsUpdate = !1),
      (this.cacheArcLengths = null));
  }
  getPoint() {
    console.warn("THREE.Curve: .getPoint() not implemented.");
  }
  getPointAt(e, i) {
    const s = this.getUtoTmapping(e);
    return this.getPoint(s, i);
  }
  getPoints(e = 5) {
    const i = [];
    for (let s = 0; s <= e; s++) i.push(this.getPoint(s / e));
    return i;
  }
  getSpacedPoints(e = 5) {
    const i = [];
    for (let s = 0; s <= e; s++) i.push(this.getPointAt(s / e));
    return i;
  }
  getLength() {
    const e = this.getLengths();
    return e[e.length - 1];
  }
  getLengths(e = this.arcLengthDivisions) {
    if (
      this.cacheArcLengths &&
      this.cacheArcLengths.length === e + 1 &&
      !this.needsUpdate
    )
      return this.cacheArcLengths;
    this.needsUpdate = !1;
    const i = [];
    let s,
      a = this.getPoint(0),
      o = 0;
    i.push(0);
    for (let l = 1; l <= e; l++)
      ((s = this.getPoint(l / e)), (o += s.distanceTo(a)), i.push(o), (a = s));
    return ((this.cacheArcLengths = i), i);
  }
  updateArcLengths() {
    ((this.needsUpdate = !0), this.getLengths());
  }
  getUtoTmapping(e, i = null) {
    const s = this.getLengths();
    let a = 0;
    const o = s.length;
    let l;
    i ? (l = i) : (l = e * s[o - 1]);
    let c = 0,
      h = o - 1,
      d;
    for (; c <= h;)
      if (((a = Math.floor(c + (h - c) / 2)), (d = s[a] - l), d < 0)) c = a + 1;
      else if (d > 0) h = a - 1;
      else {
        h = a;
        break;
      }
    if (((a = h), s[a] === l)) return a / (o - 1);
    const p = s[a],
      _ = s[a + 1] - p,
      x = (l - p) / _;
    return (a + x) / (o - 1);
  }
  getTangent(e, i) {
    let a = e - 1e-4,
      o = e + 1e-4;
    (a < 0 && (a = 0), o > 1 && (o = 1));
    const l = this.getPoint(a),
      c = this.getPoint(o),
      h = i || (l.isVector2 ? new Vector2() : new Vector3());
    return (h.copy(c).sub(l).normalize(), h);
  }
  getTangentAt(e, i) {
    const s = this.getUtoTmapping(e);
    return this.getTangent(s, i);
  }
  computeFrenetFrames(e, i = !1) {
    const s = new Vector3(),
      a = [],
      o = [],
      l = [],
      c = new Vector3(),
      h = new Matrix4();
    for (let x = 0; x <= e; x++) {
      const b = x / e;
      a[x] = this.getTangentAt(b, new Vector3());
    }
    ((o[0] = new Vector3()), (l[0] = new Vector3()));
    let d = Number.MAX_VALUE;
    const p = Math.abs(a[0].x),
      f = Math.abs(a[0].y),
      _ = Math.abs(a[0].z);
    (p <= d && ((d = p), s.set(1, 0, 0)),
      f <= d && ((d = f), s.set(0, 1, 0)),
      _ <= d && s.set(0, 0, 1),
      c.crossVectors(a[0], s).normalize(),
      o[0].crossVectors(a[0], c),
      l[0].crossVectors(a[0], o[0]));
    for (let x = 1; x <= e; x++) {
      if (
        ((o[x] = o[x - 1].clone()),
        (l[x] = l[x - 1].clone()),
        c.crossVectors(a[x - 1], a[x]),
        c.length() > Number.EPSILON)
      ) {
        c.normalize();
        const b = Math.acos(clamp(a[x - 1].dot(a[x]), -1, 1));
        o[x].applyMatrix4(h.makeRotationAxis(c, b));
      }
      l[x].crossVectors(a[x], o[x]);
    }
    if (i === !0) {
      let x = Math.acos(clamp(o[0].dot(o[e]), -1, 1));
      ((x /= e), a[0].dot(c.crossVectors(o[0], o[e])) > 0 && (x = -x));
      for (let b = 1; b <= e; b++)
        (o[b].applyMatrix4(h.makeRotationAxis(a[b], x * b)),
          l[b].crossVectors(a[b], o[b]));
    }
    return { tangents: a, normals: o, binormals: l };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return ((this.arcLengthDivisions = e.arcLengthDivisions), this);
  }
  toJSON() {
    const e = {
      metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" },
    };
    return (
      (e.arcLengthDivisions = this.arcLengthDivisions),
      (e.type = this.type),
      e
    );
  }
  fromJSON(e) {
    return ((this.arcLengthDivisions = e.arcLengthDivisions), this);
  }
}
class EllipseCurve extends Curve {
  constructor(
    e = 0,
    i = 0,
    s = 1,
    a = 1,
    o = 0,
    l = Math.PI * 2,
    c = !1,
    h = 0,
  ) {
    (super(),
      (this.isEllipseCurve = !0),
      (this.type = "EllipseCurve"),
      (this.aX = e),
      (this.aY = i),
      (this.xRadius = s),
      (this.yRadius = a),
      (this.aStartAngle = o),
      (this.aEndAngle = l),
      (this.aClockwise = c),
      (this.aRotation = h));
  }
  getPoint(e, i = new Vector2()) {
    const s = i,
      a = Math.PI * 2;
    let o = this.aEndAngle - this.aStartAngle;
    const l = Math.abs(o) < Number.EPSILON;
    for (; o < 0;) o += a;
    for (; o > a;) o -= a;
    (o < Number.EPSILON && (l ? (o = 0) : (o = a)),
      this.aClockwise === !0 && !l && (o === a ? (o = -a) : (o = o - a)));
    const c = this.aStartAngle + e * o;
    let h = this.aX + this.xRadius * Math.cos(c),
      d = this.aY + this.yRadius * Math.sin(c);
    if (this.aRotation !== 0) {
      const p = Math.cos(this.aRotation),
        f = Math.sin(this.aRotation),
        _ = h - this.aX,
        x = d - this.aY;
      ((h = _ * p - x * f + this.aX), (d = _ * f + x * p + this.aY));
    }
    return s.set(h, d);
  }
  copy(e) {
    return (
      super.copy(e),
      (this.aX = e.aX),
      (this.aY = e.aY),
      (this.xRadius = e.xRadius),
      (this.yRadius = e.yRadius),
      (this.aStartAngle = e.aStartAngle),
      (this.aEndAngle = e.aEndAngle),
      (this.aClockwise = e.aClockwise),
      (this.aRotation = e.aRotation),
      this
    );
  }
  toJSON() {
    const e = super.toJSON();
    return (
      (e.aX = this.aX),
      (e.aY = this.aY),
      (e.xRadius = this.xRadius),
      (e.yRadius = this.yRadius),
      (e.aStartAngle = this.aStartAngle),
      (e.aEndAngle = this.aEndAngle),
      (e.aClockwise = this.aClockwise),
      (e.aRotation = this.aRotation),
      e
    );
  }
  fromJSON(e) {
    return (
      super.fromJSON(e),
      (this.aX = e.aX),
      (this.aY = e.aY),
      (this.xRadius = e.xRadius),
      (this.yRadius = e.yRadius),
      (this.aStartAngle = e.aStartAngle),
      (this.aEndAngle = e.aEndAngle),
      (this.aClockwise = e.aClockwise),
      (this.aRotation = e.aRotation),
      this
    );
  }
}
class ArcCurve extends EllipseCurve {
  constructor(e, i, s, a, o, l) {
    (super(e, i, s, s, a, o, l),
      (this.isArcCurve = !0),
      (this.type = "ArcCurve"));
  }
}
function CubicPoly() {
  let r = 0,
    e = 0,
    i = 0,
    s = 0;
  function a(o, l, c, h) {
    ((r = o),
      (e = c),
      (i = -3 * o + 3 * l - 2 * c - h),
      (s = 2 * o - 2 * l + c + h));
  }
  return {
    initCatmullRom: function (o, l, c, h, d) {
      a(l, c, d * (c - o), d * (h - l));
    },
    initNonuniformCatmullRom: function (o, l, c, h, d, p, f) {
      let _ = (l - o) / d - (c - o) / (d + p) + (c - l) / p,
        x = (c - l) / p - (h - l) / (p + f) + (h - c) / f;
      ((_ *= p), (x *= p), a(l, c, _, x));
    },
    calc: function (o) {
      const l = o * o,
        c = l * o;
      return r + e * o + i * l + s * c;
    },
  };
}
const tmp = new Vector3(),
  px = new CubicPoly(),
  py = new CubicPoly(),
  pz = new CubicPoly();
class CatmullRomCurve3 extends Curve {
  constructor(e = [], i = !1, s = "centripetal", a = 0.5) {
    (super(),
      (this.isCatmullRomCurve3 = !0),
      (this.type = "CatmullRomCurve3"),
      (this.points = e),
      (this.closed = i),
      (this.curveType = s),
      (this.tension = a));
  }
  getPoint(e, i = new Vector3()) {
    const s = i,
      a = this.points,
      o = a.length,
      l = (o - (this.closed ? 0 : 1)) * e;
    let c = Math.floor(l),
      h = l - c;
    this.closed
      ? (c += c > 0 ? 0 : (Math.floor(Math.abs(c) / o) + 1) * o)
      : h === 0 && c === o - 1 && ((c = o - 2), (h = 1));
    let d, p;
    this.closed || c > 0
      ? (d = a[(c - 1) % o])
      : (tmp.subVectors(a[0], a[1]).add(a[0]), (d = tmp));
    const f = a[c % o],
      _ = a[(c + 1) % o];
    if (
      (this.closed || c + 2 < o
        ? (p = a[(c + 2) % o])
        : (tmp.subVectors(a[o - 1], a[o - 2]).add(a[o - 1]), (p = tmp)),
      this.curveType === "centripetal" || this.curveType === "chordal")
    ) {
      const x = this.curveType === "chordal" ? 0.5 : 0.25;
      let b = Math.pow(d.distanceToSquared(f), x),
        T = Math.pow(f.distanceToSquared(_), x),
        M = Math.pow(_.distanceToSquared(p), x);
      (T < 1e-4 && (T = 1),
        b < 1e-4 && (b = T),
        M < 1e-4 && (M = T),
        px.initNonuniformCatmullRom(d.x, f.x, _.x, p.x, b, T, M),
        py.initNonuniformCatmullRom(d.y, f.y, _.y, p.y, b, T, M),
        pz.initNonuniformCatmullRom(d.z, f.z, _.z, p.z, b, T, M));
    } else
      this.curveType === "catmullrom" &&
        (px.initCatmullRom(d.x, f.x, _.x, p.x, this.tension),
        py.initCatmullRom(d.y, f.y, _.y, p.y, this.tension),
        pz.initCatmullRom(d.z, f.z, _.z, p.z, this.tension));
    return (s.set(px.calc(h), py.calc(h), pz.calc(h)), s);
  }
  copy(e) {
    (super.copy(e), (this.points = []));
    for (let i = 0, s = e.points.length; i < s; i++) {
      const a = e.points[i];
      this.points.push(a.clone());
    }
    return (
      (this.closed = e.closed),
      (this.curveType = e.curveType),
      (this.tension = e.tension),
      this
    );
  }
  toJSON() {
    const e = super.toJSON();
    e.points = [];
    for (let i = 0, s = this.points.length; i < s; i++) {
      const a = this.points[i];
      e.points.push(a.toArray());
    }
    return (
      (e.closed = this.closed),
      (e.curveType = this.curveType),
      (e.tension = this.tension),
      e
    );
  }
  fromJSON(e) {
    (super.fromJSON(e), (this.points = []));
    for (let i = 0, s = e.points.length; i < s; i++) {
      const a = e.points[i];
      this.points.push(new Vector3().fromArray(a));
    }
    return (
      (this.closed = e.closed),
      (this.curveType = e.curveType),
      (this.tension = e.tension),
      this
    );
  }
}
function CatmullRom(r, e, i, s, a) {
  const o = (s - e) * 0.5,
    l = (a - i) * 0.5,
    c = r * r,
    h = r * c;
  return (
    (2 * i - 2 * s + o + l) * h + (-3 * i + 3 * s - 2 * o - l) * c + o * r + i
  );
}
function QuadraticBezierP0(r, e) {
  const i = 1 - r;
  return i * i * e;
}
function QuadraticBezierP1(r, e) {
  return 2 * (1 - r) * r * e;
}
function QuadraticBezierP2(r, e) {
  return r * r * e;
}
function QuadraticBezier(r, e, i, s) {
  return (
    QuadraticBezierP0(r, e) + QuadraticBezierP1(r, i) + QuadraticBezierP2(r, s)
  );
}
function CubicBezierP0(r, e) {
  const i = 1 - r;
  return i * i * i * e;
}
function CubicBezierP1(r, e) {
  const i = 1 - r;
  return 3 * i * i * r * e;
}
function CubicBezierP2(r, e) {
  return 3 * (1 - r) * r * r * e;
}
function CubicBezierP3(r, e) {
  return r * r * r * e;
}
function CubicBezier(r, e, i, s, a) {
  return (
    CubicBezierP0(r, e) +
    CubicBezierP1(r, i) +
    CubicBezierP2(r, s) +
    CubicBezierP3(r, a)
  );
}
class CubicBezierCurve extends Curve {
  constructor(
    e = new Vector2(),
    i = new Vector2(),
    s = new Vector2(),
    a = new Vector2(),
  ) {
    (super(),
      (this.isCubicBezierCurve = !0),
      (this.type = "CubicBezierCurve"),
      (this.v0 = e),
      (this.v1 = i),
      (this.v2 = s),
      (this.v3 = a));
  }
  getPoint(e, i = new Vector2()) {
    const s = i,
      a = this.v0,
      o = this.v1,
      l = this.v2,
      c = this.v3;
    return (
      s.set(
        CubicBezier(e, a.x, o.x, l.x, c.x),
        CubicBezier(e, a.y, o.y, l.y, c.y),
      ),
      s
    );
  }
  copy(e) {
    return (
      super.copy(e),
      this.v0.copy(e.v0),
      this.v1.copy(e.v1),
      this.v2.copy(e.v2),
      this.v3.copy(e.v3),
      this
    );
  }
  toJSON() {
    const e = super.toJSON();
    return (
      (e.v0 = this.v0.toArray()),
      (e.v1 = this.v1.toArray()),
      (e.v2 = this.v2.toArray()),
      (e.v3 = this.v3.toArray()),
      e
    );
  }
  fromJSON(e) {
    return (
      super.fromJSON(e),
      this.v0.fromArray(e.v0),
      this.v1.fromArray(e.v1),
      this.v2.fromArray(e.v2),
      this.v3.fromArray(e.v3),
      this
    );
  }
}
class CubicBezierCurve3 extends Curve {
  constructor(
    e = new Vector3(),
    i = new Vector3(),
    s = new Vector3(),
    a = new Vector3(),
  ) {
    (super(),
      (this.isCubicBezierCurve3 = !0),
      (this.type = "CubicBezierCurve3"),
      (this.v0 = e),
      (this.v1 = i),
      (this.v2 = s),
      (this.v3 = a));
  }
  getPoint(e, i = new Vector3()) {
    const s = i,
      a = this.v0,
      o = this.v1,
      l = this.v2,
      c = this.v3;
    return (
      s.set(
        CubicBezier(e, a.x, o.x, l.x, c.x),
        CubicBezier(e, a.y, o.y, l.y, c.y),
        CubicBezier(e, a.z, o.z, l.z, c.z),
      ),
      s
    );
  }
  copy(e) {
    return (
      super.copy(e),
      this.v0.copy(e.v0),
      this.v1.copy(e.v1),
      this.v2.copy(e.v2),
      this.v3.copy(e.v3),
      this
    );
  }
  toJSON() {
    const e = super.toJSON();
    return (
      (e.v0 = this.v0.toArray()),
      (e.v1 = this.v1.toArray()),
      (e.v2 = this.v2.toArray()),
      (e.v3 = this.v3.toArray()),
      e
    );
  }
  fromJSON(e) {
    return (
      super.fromJSON(e),
      this.v0.fromArray(e.v0),
      this.v1.fromArray(e.v1),
      this.v2.fromArray(e.v2),
      this.v3.fromArray(e.v3),
      this
    );
  }
}
class LineCurve extends Curve {
  constructor(e = new Vector2(), i = new Vector2()) {
    (super(),
      (this.isLineCurve = !0),
      (this.type = "LineCurve"),
      (this.v1 = e),
      (this.v2 = i));
  }
  getPoint(e, i = new Vector2()) {
    const s = i;
    return (
      e === 1
        ? s.copy(this.v2)
        : (s.copy(this.v2).sub(this.v1), s.multiplyScalar(e).add(this.v1)),
      s
    );
  }
  getPointAt(e, i) {
    return this.getPoint(e, i);
  }
  getTangent(e, i = new Vector2()) {
    return i.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, i) {
    return this.getTangent(e, i);
  }
  copy(e) {
    return (super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
  }
  toJSON() {
    const e = super.toJSON();
    return ((e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
  }
  fromJSON(e) {
    return (
      super.fromJSON(e),
      this.v1.fromArray(e.v1),
      this.v2.fromArray(e.v2),
      this
    );
  }
}
class LineCurve3 extends Curve {
  constructor(e = new Vector3(), i = new Vector3()) {
    (super(),
      (this.isLineCurve3 = !0),
      (this.type = "LineCurve3"),
      (this.v1 = e),
      (this.v2 = i));
  }
  getPoint(e, i = new Vector3()) {
    const s = i;
    return (
      e === 1
        ? s.copy(this.v2)
        : (s.copy(this.v2).sub(this.v1), s.multiplyScalar(e).add(this.v1)),
      s
    );
  }
  getPointAt(e, i) {
    return this.getPoint(e, i);
  }
  getTangent(e, i = new Vector3()) {
    return i.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, i) {
    return this.getTangent(e, i);
  }
  copy(e) {
    return (super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
  }
  toJSON() {
    const e = super.toJSON();
    return ((e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
  }
  fromJSON(e) {
    return (
      super.fromJSON(e),
      this.v1.fromArray(e.v1),
      this.v2.fromArray(e.v2),
      this
    );
  }
}
class QuadraticBezierCurve extends Curve {
  constructor(e = new Vector2(), i = new Vector2(), s = new Vector2()) {
    (super(),
      (this.isQuadraticBezierCurve = !0),
      (this.type = "QuadraticBezierCurve"),
      (this.v0 = e),
      (this.v1 = i),
      (this.v2 = s));
  }
  getPoint(e, i = new Vector2()) {
    const s = i,
      a = this.v0,
      o = this.v1,
      l = this.v2;
    return (
      s.set(
        QuadraticBezier(e, a.x, o.x, l.x),
        QuadraticBezier(e, a.y, o.y, l.y),
      ),
      s
    );
  }
  copy(e) {
    return (
      super.copy(e),
      this.v0.copy(e.v0),
      this.v1.copy(e.v1),
      this.v2.copy(e.v2),
      this
    );
  }
  toJSON() {
    const e = super.toJSON();
    return (
      (e.v0 = this.v0.toArray()),
      (e.v1 = this.v1.toArray()),
      (e.v2 = this.v2.toArray()),
      e
    );
  }
  fromJSON(e) {
    return (
      super.fromJSON(e),
      this.v0.fromArray(e.v0),
      this.v1.fromArray(e.v1),
      this.v2.fromArray(e.v2),
      this
    );
  }
}
class QuadraticBezierCurve3 extends Curve {
  constructor(e = new Vector3(), i = new Vector3(), s = new Vector3()) {
    (super(),
      (this.isQuadraticBezierCurve3 = !0),
      (this.type = "QuadraticBezierCurve3"),
      (this.v0 = e),
      (this.v1 = i),
      (this.v2 = s));
  }
  getPoint(e, i = new Vector3()) {
    const s = i,
      a = this.v0,
      o = this.v1,
      l = this.v2;
    return (
      s.set(
        QuadraticBezier(e, a.x, o.x, l.x),
        QuadraticBezier(e, a.y, o.y, l.y),
        QuadraticBezier(e, a.z, o.z, l.z),
      ),
      s
    );
  }
  copy(e) {
    return (
      super.copy(e),
      this.v0.copy(e.v0),
      this.v1.copy(e.v1),
      this.v2.copy(e.v2),
      this
    );
  }
  toJSON() {
    const e = super.toJSON();
    return (
      (e.v0 = this.v0.toArray()),
      (e.v1 = this.v1.toArray()),
      (e.v2 = this.v2.toArray()),
      e
    );
  }
  fromJSON(e) {
    return (
      super.fromJSON(e),
      this.v0.fromArray(e.v0),
      this.v1.fromArray(e.v1),
      this.v2.fromArray(e.v2),
      this
    );
  }
}
class SplineCurve extends Curve {
  constructor(e = []) {
    (super(),
      (this.isSplineCurve = !0),
      (this.type = "SplineCurve"),
      (this.points = e));
  }
  getPoint(e, i = new Vector2()) {
    const s = i,
      a = this.points,
      o = (a.length - 1) * e,
      l = Math.floor(o),
      c = o - l,
      h = a[l === 0 ? l : l - 1],
      d = a[l],
      p = a[l > a.length - 2 ? a.length - 1 : l + 1],
      f = a[l > a.length - 3 ? a.length - 1 : l + 2];
    return (
      s.set(
        CatmullRom(c, h.x, d.x, p.x, f.x),
        CatmullRom(c, h.y, d.y, p.y, f.y),
      ),
      s
    );
  }
  copy(e) {
    (super.copy(e), (this.points = []));
    for (let i = 0, s = e.points.length; i < s; i++) {
      const a = e.points[i];
      this.points.push(a.clone());
    }
    return this;
  }
  toJSON() {
    const e = super.toJSON();
    e.points = [];
    for (let i = 0, s = this.points.length; i < s; i++) {
      const a = this.points[i];
      e.points.push(a.toArray());
    }
    return e;
  }
  fromJSON(e) {
    (super.fromJSON(e), (this.points = []));
    for (let i = 0, s = e.points.length; i < s; i++) {
      const a = e.points[i];
      this.points.push(new Vector2().fromArray(a));
    }
    return this;
  }
}
var Curves = Object.freeze({
  __proto__: null,
  ArcCurve,
  CatmullRomCurve3,
  CubicBezierCurve,
  CubicBezierCurve3,
  EllipseCurve,
  LineCurve,
  LineCurve3,
  QuadraticBezierCurve,
  QuadraticBezierCurve3,
  SplineCurve,
});
class CurvePath extends Curve {
  constructor() {
    (super(),
      (this.type = "CurvePath"),
      (this.curves = []),
      (this.autoClose = !1));
  }
  add(e) {
    this.curves.push(e);
  }
  closePath() {
    const e = this.curves[0].getPoint(0),
      i = this.curves[this.curves.length - 1].getPoint(1);
    if (!e.equals(i)) {
      const s = e.isVector2 === !0 ? "LineCurve" : "LineCurve3";
      this.curves.push(new Curves[s](i, e));
    }
    return this;
  }
  getPoint(e, i) {
    const s = e * this.getLength(),
      a = this.getCurveLengths();
    let o = 0;
    for (; o < a.length;) {
      if (a[o] >= s) {
        const l = a[o] - s,
          c = this.curves[o],
          h = c.getLength(),
          d = h === 0 ? 0 : 1 - l / h;
        return c.getPointAt(d, i);
      }
      o++;
    }
    return null;
  }
  getLength() {
    const e = this.getCurveLengths();
    return e[e.length - 1];
  }
  updateArcLengths() {
    ((this.needsUpdate = !0),
      (this.cacheLengths = null),
      this.getCurveLengths());
  }
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length)
      return this.cacheLengths;
    const e = [];
    let i = 0;
    for (let s = 0, a = this.curves.length; s < a; s++)
      ((i += this.curves[s].getLength()), e.push(i));
    return ((this.cacheLengths = e), e);
  }
  getSpacedPoints(e = 40) {
    const i = [];
    for (let s = 0; s <= e; s++) i.push(this.getPoint(s / e));
    return (this.autoClose && i.push(i[0]), i);
  }
  getPoints(e = 12) {
    const i = [];
    let s;
    for (let a = 0, o = this.curves; a < o.length; a++) {
      const l = o[a],
        c = l.isEllipseCurve
          ? e * 2
          : l.isLineCurve || l.isLineCurve3
            ? 1
            : l.isSplineCurve
              ? e * l.points.length
              : e,
        h = l.getPoints(c);
      for (let d = 0; d < h.length; d++) {
        const p = h[d];
        (s && s.equals(p)) || (i.push(p), (s = p));
      }
    }
    return (
      this.autoClose &&
        i.length > 1 &&
        !i[i.length - 1].equals(i[0]) &&
        i.push(i[0]),
      i
    );
  }
  copy(e) {
    (super.copy(e), (this.curves = []));
    for (let i = 0, s = e.curves.length; i < s; i++) {
      const a = e.curves[i];
      this.curves.push(a.clone());
    }
    return ((this.autoClose = e.autoClose), this);
  }
  toJSON() {
    const e = super.toJSON();
    ((e.autoClose = this.autoClose), (e.curves = []));
    for (let i = 0, s = this.curves.length; i < s; i++) {
      const a = this.curves[i];
      e.curves.push(a.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    (super.fromJSON(e), (this.autoClose = e.autoClose), (this.curves = []));
    for (let i = 0, s = e.curves.length; i < s; i++) {
      const a = e.curves[i];
      this.curves.push(new Curves[a.type]().fromJSON(a));
    }
    return this;
  }
}
class Path extends CurvePath {
  constructor(e) {
    (super(),
      (this.type = "Path"),
      (this.currentPoint = new Vector2()),
      e && this.setFromPoints(e));
  }
  setFromPoints(e) {
    this.moveTo(e[0].x, e[0].y);
    for (let i = 1, s = e.length; i < s; i++) this.lineTo(e[i].x, e[i].y);
    return this;
  }
  moveTo(e, i) {
    return (this.currentPoint.set(e, i), this);
  }
  lineTo(e, i) {
    const s = new LineCurve(this.currentPoint.clone(), new Vector2(e, i));
    return (this.curves.push(s), this.currentPoint.set(e, i), this);
  }
  quadraticCurveTo(e, i, s, a) {
    const o = new QuadraticBezierCurve(
      this.currentPoint.clone(),
      new Vector2(e, i),
      new Vector2(s, a),
    );
    return (this.curves.push(o), this.currentPoint.set(s, a), this);
  }
  bezierCurveTo(e, i, s, a, o, l) {
    const c = new CubicBezierCurve(
      this.currentPoint.clone(),
      new Vector2(e, i),
      new Vector2(s, a),
      new Vector2(o, l),
    );
    return (this.curves.push(c), this.currentPoint.set(o, l), this);
  }
  splineThru(e) {
    const i = [this.currentPoint.clone()].concat(e),
      s = new SplineCurve(i);
    return (this.curves.push(s), this.currentPoint.copy(e[e.length - 1]), this);
  }
  arc(e, i, s, a, o, l) {
    const c = this.currentPoint.x,
      h = this.currentPoint.y;
    return (this.absarc(e + c, i + h, s, a, o, l), this);
  }
  absarc(e, i, s, a, o, l) {
    return (this.absellipse(e, i, s, s, a, o, l), this);
  }
  ellipse(e, i, s, a, o, l, c, h) {
    const d = this.currentPoint.x,
      p = this.currentPoint.y;
    return (this.absellipse(e + d, i + p, s, a, o, l, c, h), this);
  }
  absellipse(e, i, s, a, o, l, c, h) {
    const d = new EllipseCurve(e, i, s, a, o, l, c, h);
    if (this.curves.length > 0) {
      const f = d.getPoint(0);
      f.equals(this.currentPoint) || this.lineTo(f.x, f.y);
    }
    this.curves.push(d);
    const p = d.getPoint(1);
    return (this.currentPoint.copy(p), this);
  }
  copy(e) {
    return (super.copy(e), this.currentPoint.copy(e.currentPoint), this);
  }
  toJSON() {
    const e = super.toJSON();
    return ((e.currentPoint = this.currentPoint.toArray()), e);
  }
  fromJSON(e) {
    return (
      super.fromJSON(e),
      this.currentPoint.fromArray(e.currentPoint),
      this
    );
  }
}
class Shape extends Path {
  constructor(e) {
    (super(e),
      (this.uuid = generateUUID()),
      (this.type = "Shape"),
      (this.holes = []));
  }
  getPointsHoles(e) {
    const i = [];
    for (let s = 0, a = this.holes.length; s < a; s++)
      i[s] = this.holes[s].getPoints(e);
    return i;
  }
  extractPoints(e) {
    return { shape: this.getPoints(e), holes: this.getPointsHoles(e) };
  }
  copy(e) {
    (super.copy(e), (this.holes = []));
    for (let i = 0, s = e.holes.length; i < s; i++) {
      const a = e.holes[i];
      this.holes.push(a.clone());
    }
    return this;
  }
  toJSON() {
    const e = super.toJSON();
    ((e.uuid = this.uuid), (e.holes = []));
    for (let i = 0, s = this.holes.length; i < s; i++) {
      const a = this.holes[i];
      e.holes.push(a.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    (super.fromJSON(e), (this.uuid = e.uuid), (this.holes = []));
    for (let i = 0, s = e.holes.length; i < s; i++) {
      const a = e.holes[i];
      this.holes.push(new Path().fromJSON(a));
    }
    return this;
  }
}
function earcut(r, e, i = 2) {
  const s = e && e.length,
    a = s ? e[0] * i : r.length;
  let o = linkedList(r, 0, a, i, !0);
  const l = [];
  if (!o || o.next === o.prev) return l;
  let c, h, d;
  if ((s && (o = eliminateHoles(r, e, o, i)), r.length > 80 * i)) {
    ((c = 1 / 0), (h = 1 / 0));
    let p = -1 / 0,
      f = -1 / 0;
    for (let _ = i; _ < a; _ += i) {
      const x = r[_],
        b = r[_ + 1];
      (x < c && (c = x), b < h && (h = b), x > p && (p = x), b > f && (f = b));
    }
    ((d = Math.max(p - c, f - h)), (d = d !== 0 ? 32767 / d : 0));
  }
  return (earcutLinked(o, l, i, c, h, d, 0), l);
}
function linkedList(r, e, i, s, a) {
  let o;
  if (a === signedArea(r, e, i, s) > 0)
    for (let l = e; l < i; l += s)
      o = insertNode((l / s) | 0, r[l], r[l + 1], o);
  else
    for (let l = i - s; l >= e; l -= s)
      o = insertNode((l / s) | 0, r[l], r[l + 1], o);
  return (o && equals(o, o.next) && (removeNode(o), (o = o.next)), o);
}
function filterPoints(r, e) {
  if (!r) return r;
  e || (e = r);
  let i = r,
    s;
  do
    if (
      ((s = !1),
      !i.steiner && (equals(i, i.next) || area(i.prev, i, i.next) === 0))
    ) {
      if ((removeNode(i), (i = e = i.prev), i === i.next)) break;
      s = !0;
    } else i = i.next;
  while (s || i !== e);
  return e;
}
function earcutLinked(r, e, i, s, a, o, l) {
  if (!r) return;
  !l && o && indexCurve(r, s, a, o);
  let c = r;
  for (; r.prev !== r.next;) {
    const h = r.prev,
      d = r.next;
    if (o ? isEarHashed(r, s, a, o) : isEar(r)) {
      (e.push(h.i, r.i, d.i), removeNode(r), (r = d.next), (c = d.next));
      continue;
    }
    if (((r = d), r === c)) {
      l
        ? l === 1
          ? ((r = cureLocalIntersections(filterPoints(r), e)),
            earcutLinked(r, e, i, s, a, o, 2))
          : l === 2 && splitEarcut(r, e, i, s, a, o)
        : earcutLinked(filterPoints(r), e, i, s, a, o, 1);
      break;
    }
  }
}
function isEar(r) {
  const e = r.prev,
    i = r,
    s = r.next;
  if (area(e, i, s) >= 0) return !1;
  const a = e.x,
    o = i.x,
    l = s.x,
    c = e.y,
    h = i.y,
    d = s.y,
    p = Math.min(a, o, l),
    f = Math.min(c, h, d),
    _ = Math.max(a, o, l),
    x = Math.max(c, h, d);
  let b = s.next;
  for (; b !== e;) {
    if (
      b.x >= p &&
      b.x <= _ &&
      b.y >= f &&
      b.y <= x &&
      pointInTriangleExceptFirst(a, c, o, h, l, d, b.x, b.y) &&
      area(b.prev, b, b.next) >= 0
    )
      return !1;
    b = b.next;
  }
  return !0;
}
function isEarHashed(r, e, i, s) {
  const a = r.prev,
    o = r,
    l = r.next;
  if (area(a, o, l) >= 0) return !1;
  const c = a.x,
    h = o.x,
    d = l.x,
    p = a.y,
    f = o.y,
    _ = l.y,
    x = Math.min(c, h, d),
    b = Math.min(p, f, _),
    T = Math.max(c, h, d),
    M = Math.max(p, f, _),
    w = zOrder(x, b, e, i, s),
    D = zOrder(T, M, e, i, s);
  let R = r.prevZ,
    P = r.nextZ;
  for (; R && R.z >= w && P && P.z <= D;) {
    if (
      (R.x >= x &&
        R.x <= T &&
        R.y >= b &&
        R.y <= M &&
        R !== a &&
        R !== l &&
        pointInTriangleExceptFirst(c, p, h, f, d, _, R.x, R.y) &&
        area(R.prev, R, R.next) >= 0) ||
      ((R = R.prevZ),
      P.x >= x &&
        P.x <= T &&
        P.y >= b &&
        P.y <= M &&
        P !== a &&
        P !== l &&
        pointInTriangleExceptFirst(c, p, h, f, d, _, P.x, P.y) &&
        area(P.prev, P, P.next) >= 0)
    )
      return !1;
    P = P.nextZ;
  }
  for (; R && R.z >= w;) {
    if (
      R.x >= x &&
      R.x <= T &&
      R.y >= b &&
      R.y <= M &&
      R !== a &&
      R !== l &&
      pointInTriangleExceptFirst(c, p, h, f, d, _, R.x, R.y) &&
      area(R.prev, R, R.next) >= 0
    )
      return !1;
    R = R.prevZ;
  }
  for (; P && P.z <= D;) {
    if (
      P.x >= x &&
      P.x <= T &&
      P.y >= b &&
      P.y <= M &&
      P !== a &&
      P !== l &&
      pointInTriangleExceptFirst(c, p, h, f, d, _, P.x, P.y) &&
      area(P.prev, P, P.next) >= 0
    )
      return !1;
    P = P.nextZ;
  }
  return !0;
}
function cureLocalIntersections(r, e) {
  let i = r;
  do {
    const s = i.prev,
      a = i.next.next;
    (!equals(s, a) &&
      intersects(s, i, i.next, a) &&
      locallyInside(s, a) &&
      locallyInside(a, s) &&
      (e.push(s.i, i.i, a.i), removeNode(i), removeNode(i.next), (i = r = a)),
      (i = i.next));
  } while (i !== r);
  return filterPoints(i);
}
function splitEarcut(r, e, i, s, a, o) {
  let l = r;
  do {
    let c = l.next.next;
    for (; c !== l.prev;) {
      if (l.i !== c.i && isValidDiagonal(l, c)) {
        let h = splitPolygon(l, c);
        ((l = filterPoints(l, l.next)),
          (h = filterPoints(h, h.next)),
          earcutLinked(l, e, i, s, a, o, 0),
          earcutLinked(h, e, i, s, a, o, 0));
        return;
      }
      c = c.next;
    }
    l = l.next;
  } while (l !== r);
}
function eliminateHoles(r, e, i, s) {
  const a = [];
  for (let o = 0, l = e.length; o < l; o++) {
    const c = e[o] * s,
      h = o < l - 1 ? e[o + 1] * s : r.length,
      d = linkedList(r, c, h, s, !1);
    (d === d.next && (d.steiner = !0), a.push(getLeftmost(d)));
  }
  a.sort(compareXYSlope);
  for (let o = 0; o < a.length; o++) i = eliminateHole(a[o], i);
  return i;
}
function compareXYSlope(r, e) {
  let i = r.x - e.x;
  if (i === 0 && ((i = r.y - e.y), i === 0)) {
    const s = (r.next.y - r.y) / (r.next.x - r.x),
      a = (e.next.y - e.y) / (e.next.x - e.x);
    i = s - a;
  }
  return i;
}
function eliminateHole(r, e) {
  const i = findHoleBridge(r, e);
  if (!i) return e;
  const s = splitPolygon(i, r);
  return (filterPoints(s, s.next), filterPoints(i, i.next));
}
function findHoleBridge(r, e) {
  let i = e;
  const s = r.x,
    a = r.y;
  let o = -1 / 0,
    l;
  if (equals(r, i)) return i;
  do {
    if (equals(r, i.next)) return i.next;
    if (a <= i.y && a >= i.next.y && i.next.y !== i.y) {
      const f = i.x + ((a - i.y) * (i.next.x - i.x)) / (i.next.y - i.y);
      if (
        f <= s &&
        f > o &&
        ((o = f), (l = i.x < i.next.x ? i : i.next), f === s)
      )
        return l;
    }
    i = i.next;
  } while (i !== e);
  if (!l) return null;
  const c = l,
    h = l.x,
    d = l.y;
  let p = 1 / 0;
  i = l;
  do {
    if (
      s >= i.x &&
      i.x >= h &&
      s !== i.x &&
      pointInTriangle(a < d ? s : o, a, h, d, a < d ? o : s, a, i.x, i.y)
    ) {
      const f = Math.abs(a - i.y) / (s - i.x);
      locallyInside(i, r) &&
        (f < p ||
          (f === p &&
            (i.x > l.x || (i.x === l.x && sectorContainsSector(l, i))))) &&
        ((l = i), (p = f));
    }
    i = i.next;
  } while (i !== c);
  return l;
}
function sectorContainsSector(r, e) {
  return area(r.prev, r, e.prev) < 0 && area(e.next, r, r.next) < 0;
}
function indexCurve(r, e, i, s) {
  let a = r;
  do
    (a.z === 0 && (a.z = zOrder(a.x, a.y, e, i, s)),
      (a.prevZ = a.prev),
      (a.nextZ = a.next),
      (a = a.next));
  while (a !== r);
  ((a.prevZ.nextZ = null), (a.prevZ = null), sortLinked(a));
}
function sortLinked(r) {
  let e,
    i = 1;
  do {
    let s = r,
      a;
    r = null;
    let o = null;
    for (e = 0; s;) {
      e++;
      let l = s,
        c = 0;
      for (let d = 0; d < i && (c++, (l = l.nextZ), !!l); d++);
      let h = i;
      for (; c > 0 || (h > 0 && l);)
        (c !== 0 && (h === 0 || !l || s.z <= l.z)
          ? ((a = s), (s = s.nextZ), c--)
          : ((a = l), (l = l.nextZ), h--),
          o ? (o.nextZ = a) : (r = a),
          (a.prevZ = o),
          (o = a));
      s = l;
    }
    ((o.nextZ = null), (i *= 2));
  } while (e > 1);
  return r;
}
function zOrder(r, e, i, s, a) {
  return (
    (r = ((r - i) * a) | 0),
    (e = ((e - s) * a) | 0),
    (r = (r | (r << 8)) & 16711935),
    (r = (r | (r << 4)) & 252645135),
    (r = (r | (r << 2)) & 858993459),
    (r = (r | (r << 1)) & 1431655765),
    (e = (e | (e << 8)) & 16711935),
    (e = (e | (e << 4)) & 252645135),
    (e = (e | (e << 2)) & 858993459),
    (e = (e | (e << 1)) & 1431655765),
    r | (e << 1)
  );
}
function getLeftmost(r) {
  let e = r,
    i = r;
  do ((e.x < i.x || (e.x === i.x && e.y < i.y)) && (i = e), (e = e.next));
  while (e !== r);
  return i;
}
function pointInTriangle(r, e, i, s, a, o, l, c) {
  return (
    (a - l) * (e - c) >= (r - l) * (o - c) &&
    (r - l) * (s - c) >= (i - l) * (e - c) &&
    (i - l) * (o - c) >= (a - l) * (s - c)
  );
}
function pointInTriangleExceptFirst(r, e, i, s, a, o, l, c) {
  return !(r === l && e === c) && pointInTriangle(r, e, i, s, a, o, l, c);
}
function isValidDiagonal(r, e) {
  return (
    r.next.i !== e.i &&
    r.prev.i !== e.i &&
    !intersectsPolygon(r, e) &&
    ((locallyInside(r, e) &&
      locallyInside(e, r) &&
      middleInside(r, e) &&
      (area(r.prev, r, e.prev) || area(r, e.prev, e))) ||
      (equals(r, e) &&
        area(r.prev, r, r.next) > 0 &&
        area(e.prev, e, e.next) > 0))
  );
}
function area(r, e, i) {
  return (e.y - r.y) * (i.x - e.x) - (e.x - r.x) * (i.y - e.y);
}
function equals(r, e) {
  return r.x === e.x && r.y === e.y;
}
function intersects(r, e, i, s) {
  const a = sign(area(r, e, i)),
    o = sign(area(r, e, s)),
    l = sign(area(i, s, r)),
    c = sign(area(i, s, e));
  return !!(
    (a !== o && l !== c) ||
    (a === 0 && onSegment(r, i, e)) ||
    (o === 0 && onSegment(r, s, e)) ||
    (l === 0 && onSegment(i, r, s)) ||
    (c === 0 && onSegment(i, e, s))
  );
}
function onSegment(r, e, i) {
  return (
    e.x <= Math.max(r.x, i.x) &&
    e.x >= Math.min(r.x, i.x) &&
    e.y <= Math.max(r.y, i.y) &&
    e.y >= Math.min(r.y, i.y)
  );
}
function sign(r) {
  return r > 0 ? 1 : r < 0 ? -1 : 0;
}
function intersectsPolygon(r, e) {
  let i = r;
  do {
    if (
      i.i !== r.i &&
      i.next.i !== r.i &&
      i.i !== e.i &&
      i.next.i !== e.i &&
      intersects(i, i.next, r, e)
    )
      return !0;
    i = i.next;
  } while (i !== r);
  return !1;
}
function locallyInside(r, e) {
  return area(r.prev, r, r.next) < 0
    ? area(r, e, r.next) >= 0 && area(r, r.prev, e) >= 0
    : area(r, e, r.prev) < 0 || area(r, r.next, e) < 0;
}
function middleInside(r, e) {
  let i = r,
    s = !1;
  const a = (r.x + e.x) / 2,
    o = (r.y + e.y) / 2;
  do
    (i.y > o != i.next.y > o &&
      i.next.y !== i.y &&
      a < ((i.next.x - i.x) * (o - i.y)) / (i.next.y - i.y) + i.x &&
      (s = !s),
      (i = i.next));
  while (i !== r);
  return s;
}
function splitPolygon(r, e) {
  const i = createNode(r.i, r.x, r.y),
    s = createNode(e.i, e.x, e.y),
    a = r.next,
    o = e.prev;
  return (
    (r.next = e),
    (e.prev = r),
    (i.next = a),
    (a.prev = i),
    (s.next = i),
    (i.prev = s),
    (o.next = s),
    (s.prev = o),
    s
  );
}
function insertNode(r, e, i, s) {
  const a = createNode(r, e, i);
  return (
    s
      ? ((a.next = s.next), (a.prev = s), (s.next.prev = a), (s.next = a))
      : ((a.prev = a), (a.next = a)),
    a
  );
}
function removeNode(r) {
  ((r.next.prev = r.prev),
    (r.prev.next = r.next),
    r.prevZ && (r.prevZ.nextZ = r.nextZ),
    r.nextZ && (r.nextZ.prevZ = r.prevZ));
}
function createNode(r, e, i) {
  return {
    i: r,
    x: e,
    y: i,
    prev: null,
    next: null,
    z: 0,
    prevZ: null,
    nextZ: null,
    steiner: !1,
  };
}
function signedArea(r, e, i, s) {
  let a = 0;
  for (let o = e, l = i - s; o < i; o += s)
    ((a += (r[l] - r[o]) * (r[o + 1] + r[l + 1])), (l = o));
  return a;
}
class Earcut {
  static triangulate(e, i, s = 2) {
    return earcut(e, i, s);
  }
}
class ShapeUtils {
  static area(e) {
    const i = e.length;
    let s = 0;
    for (let a = i - 1, o = 0; o < i; a = o++)
      s += e[a].x * e[o].y - e[o].x * e[a].y;
    return s * 0.5;
  }
  static isClockWise(e) {
    return ShapeUtils.area(e) < 0;
  }
  static triangulateShape(e, i) {
    const s = [],
      a = [],
      o = [];
    (removeDupEndPts(e), addContour(s, e));
    let l = e.length;
    i.forEach(removeDupEndPts);
    for (let h = 0; h < i.length; h++)
      (a.push(l), (l += i[h].length), addContour(s, i[h]));
    const c = Earcut.triangulate(s, a);
    for (let h = 0; h < c.length; h += 3) o.push(c.slice(h, h + 3));
    return o;
  }
}
function removeDupEndPts(r) {
  const e = r.length;
  e > 2 && r[e - 1].equals(r[0]) && r.pop();
}
function addContour(r, e) {
  for (let i = 0; i < e.length; i++) (r.push(e[i].x), r.push(e[i].y));
}
class PlaneGeometry extends BufferGeometry {
  constructor(e = 1, i = 1, s = 1, a = 1) {
    (super(),
      (this.type = "PlaneGeometry"),
      (this.parameters = {
        width: e,
        height: i,
        widthSegments: s,
        heightSegments: a,
      }));
    const o = e / 2,
      l = i / 2,
      c = Math.floor(s),
      h = Math.floor(a),
      d = c + 1,
      p = h + 1,
      f = e / c,
      _ = i / h,
      x = [],
      b = [],
      T = [],
      M = [];
    for (let w = 0; w < p; w++) {
      const D = w * _ - l;
      for (let R = 0; R < d; R++) {
        const P = R * f - o;
        (b.push(P, -D, 0), T.push(0, 0, 1), M.push(R / c), M.push(1 - w / h));
      }
    }
    for (let w = 0; w < h; w++)
      for (let D = 0; D < c; D++) {
        const R = D + d * w,
          P = D + d * (w + 1),
          U = D + 1 + d * (w + 1),
          O = D + 1 + d * w;
        (x.push(R, P, O), x.push(P, U, O));
      }
    (this.setIndex(x),
      this.setAttribute("position", new Float32BufferAttribute(b, 3)),
      this.setAttribute("normal", new Float32BufferAttribute(T, 3)),
      this.setAttribute("uv", new Float32BufferAttribute(M, 2)));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.parameters = Object.assign({}, e.parameters)),
      this
    );
  }
  static fromJSON(e) {
    return new PlaneGeometry(
      e.width,
      e.height,
      e.widthSegments,
      e.heightSegments,
    );
  }
}
class SphereGeometry extends BufferGeometry {
  constructor(
    e = 1,
    i = 32,
    s = 16,
    a = 0,
    o = Math.PI * 2,
    l = 0,
    c = Math.PI,
  ) {
    (super(),
      (this.type = "SphereGeometry"),
      (this.parameters = {
        radius: e,
        widthSegments: i,
        heightSegments: s,
        phiStart: a,
        phiLength: o,
        thetaStart: l,
        thetaLength: c,
      }),
      (i = Math.max(3, Math.floor(i))),
      (s = Math.max(2, Math.floor(s))));
    const h = Math.min(l + c, Math.PI);
    let d = 0;
    const p = [],
      f = new Vector3(),
      _ = new Vector3(),
      x = [],
      b = [],
      T = [],
      M = [];
    for (let w = 0; w <= s; w++) {
      const D = [],
        R = w / s;
      let P = 0;
      w === 0 && l === 0
        ? (P = 0.5 / i)
        : w === s && h === Math.PI && (P = -0.5 / i);
      for (let U = 0; U <= i; U++) {
        const O = U / i;
        ((f.x = -e * Math.cos(a + O * o) * Math.sin(l + R * c)),
          (f.y = e * Math.cos(l + R * c)),
          (f.z = e * Math.sin(a + O * o) * Math.sin(l + R * c)),
          b.push(f.x, f.y, f.z),
          _.copy(f).normalize(),
          T.push(_.x, _.y, _.z),
          M.push(O + P, 1 - R),
          D.push(d++));
      }
      p.push(D);
    }
    for (let w = 0; w < s; w++)
      for (let D = 0; D < i; D++) {
        const R = p[w][D + 1],
          P = p[w][D],
          U = p[w + 1][D],
          O = p[w + 1][D + 1];
        ((w !== 0 || l > 0) && x.push(R, P, O),
          (w !== s - 1 || h < Math.PI) && x.push(P, U, O));
      }
    (this.setIndex(x),
      this.setAttribute("position", new Float32BufferAttribute(b, 3)),
      this.setAttribute("normal", new Float32BufferAttribute(T, 3)),
      this.setAttribute("uv", new Float32BufferAttribute(M, 2)));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.parameters = Object.assign({}, e.parameters)),
      this
    );
  }
  static fromJSON(e) {
    return new SphereGeometry(
      e.radius,
      e.widthSegments,
      e.heightSegments,
      e.phiStart,
      e.phiLength,
      e.thetaStart,
      e.thetaLength,
    );
  }
}
class MeshStandardMaterial extends Material {
  constructor(e) {
    (super(),
      (this.isMeshStandardMaterial = !0),
      (this.type = "MeshStandardMaterial"),
      (this.defines = { STANDARD: "" }),
      (this.color = new Color(16777215)),
      (this.roughness = 1),
      (this.metalness = 0),
      (this.map = null),
      (this.lightMap = null),
      (this.lightMapIntensity = 1),
      (this.aoMap = null),
      (this.aoMapIntensity = 1),
      (this.emissive = new Color(0)),
      (this.emissiveIntensity = 1),
      (this.emissiveMap = null),
      (this.bumpMap = null),
      (this.bumpScale = 1),
      (this.normalMap = null),
      (this.normalMapType = TangentSpaceNormalMap),
      (this.normalScale = new Vector2(1, 1)),
      (this.displacementMap = null),
      (this.displacementScale = 1),
      (this.displacementBias = 0),
      (this.roughnessMap = null),
      (this.metalnessMap = null),
      (this.alphaMap = null),
      (this.envMap = null),
      (this.envMapRotation = new Euler()),
      (this.envMapIntensity = 1),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      (this.wireframeLinecap = "round"),
      (this.wireframeLinejoin = "round"),
      (this.flatShading = !1),
      (this.fog = !0),
      this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.defines = { STANDARD: "" }),
      this.color.copy(e.color),
      (this.roughness = e.roughness),
      (this.metalness = e.metalness),
      (this.map = e.map),
      (this.lightMap = e.lightMap),
      (this.lightMapIntensity = e.lightMapIntensity),
      (this.aoMap = e.aoMap),
      (this.aoMapIntensity = e.aoMapIntensity),
      this.emissive.copy(e.emissive),
      (this.emissiveMap = e.emissiveMap),
      (this.emissiveIntensity = e.emissiveIntensity),
      (this.bumpMap = e.bumpMap),
      (this.bumpScale = e.bumpScale),
      (this.normalMap = e.normalMap),
      (this.normalMapType = e.normalMapType),
      this.normalScale.copy(e.normalScale),
      (this.displacementMap = e.displacementMap),
      (this.displacementScale = e.displacementScale),
      (this.displacementBias = e.displacementBias),
      (this.roughnessMap = e.roughnessMap),
      (this.metalnessMap = e.metalnessMap),
      (this.alphaMap = e.alphaMap),
      (this.envMap = e.envMap),
      this.envMapRotation.copy(e.envMapRotation),
      (this.envMapIntensity = e.envMapIntensity),
      (this.wireframe = e.wireframe),
      (this.wireframeLinewidth = e.wireframeLinewidth),
      (this.wireframeLinecap = e.wireframeLinecap),
      (this.wireframeLinejoin = e.wireframeLinejoin),
      (this.flatShading = e.flatShading),
      (this.fog = e.fog),
      this
    );
  }
}
class MeshPhysicalMaterial extends MeshStandardMaterial {
  constructor(e) {
    (super(),
      (this.isMeshPhysicalMaterial = !0),
      (this.defines = { STANDARD: "", PHYSICAL: "" }),
      (this.type = "MeshPhysicalMaterial"),
      (this.anisotropyRotation = 0),
      (this.anisotropyMap = null),
      (this.clearcoatMap = null),
      (this.clearcoatRoughness = 0),
      (this.clearcoatRoughnessMap = null),
      (this.clearcoatNormalScale = new Vector2(1, 1)),
      (this.clearcoatNormalMap = null),
      (this.ior = 1.5),
      Object.defineProperty(this, "reflectivity", {
        get: function () {
          return clamp((2.5 * (this.ior - 1)) / (this.ior + 1), 0, 1);
        },
        set: function (i) {
          this.ior = (1 + 0.4 * i) / (1 - 0.4 * i);
        },
      }),
      (this.iridescenceMap = null),
      (this.iridescenceIOR = 1.3),
      (this.iridescenceThicknessRange = [100, 400]),
      (this.iridescenceThicknessMap = null),
      (this.sheenColor = new Color(0)),
      (this.sheenColorMap = null),
      (this.sheenRoughness = 1),
      (this.sheenRoughnessMap = null),
      (this.transmissionMap = null),
      (this.thickness = 0),
      (this.thicknessMap = null),
      (this.attenuationDistance = 1 / 0),
      (this.attenuationColor = new Color(1, 1, 1)),
      (this.specularIntensity = 1),
      (this.specularIntensityMap = null),
      (this.specularColor = new Color(1, 1, 1)),
      (this.specularColorMap = null),
      (this._anisotropy = 0),
      (this._clearcoat = 0),
      (this._dispersion = 0),
      (this._iridescence = 0),
      (this._sheen = 0),
      (this._transmission = 0),
      this.setValues(e));
  }
  get anisotropy() {
    return this._anisotropy;
  }
  set anisotropy(e) {
    (this._anisotropy > 0 != e > 0 && this.version++, (this._anisotropy = e));
  }
  get clearcoat() {
    return this._clearcoat;
  }
  set clearcoat(e) {
    (this._clearcoat > 0 != e > 0 && this.version++, (this._clearcoat = e));
  }
  get iridescence() {
    return this._iridescence;
  }
  set iridescence(e) {
    (this._iridescence > 0 != e > 0 && this.version++, (this._iridescence = e));
  }
  get dispersion() {
    return this._dispersion;
  }
  set dispersion(e) {
    (this._dispersion > 0 != e > 0 && this.version++, (this._dispersion = e));
  }
  get sheen() {
    return this._sheen;
  }
  set sheen(e) {
    (this._sheen > 0 != e > 0 && this.version++, (this._sheen = e));
  }
  get transmission() {
    return this._transmission;
  }
  set transmission(e) {
    (this._transmission > 0 != e > 0 && this.version++,
      (this._transmission = e));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.defines = { STANDARD: "", PHYSICAL: "" }),
      (this.anisotropy = e.anisotropy),
      (this.anisotropyRotation = e.anisotropyRotation),
      (this.anisotropyMap = e.anisotropyMap),
      (this.clearcoat = e.clearcoat),
      (this.clearcoatMap = e.clearcoatMap),
      (this.clearcoatRoughness = e.clearcoatRoughness),
      (this.clearcoatRoughnessMap = e.clearcoatRoughnessMap),
      (this.clearcoatNormalMap = e.clearcoatNormalMap),
      this.clearcoatNormalScale.copy(e.clearcoatNormalScale),
      (this.dispersion = e.dispersion),
      (this.ior = e.ior),
      (this.iridescence = e.iridescence),
      (this.iridescenceMap = e.iridescenceMap),
      (this.iridescenceIOR = e.iridescenceIOR),
      (this.iridescenceThicknessRange = [...e.iridescenceThicknessRange]),
      (this.iridescenceThicknessMap = e.iridescenceThicknessMap),
      (this.sheen = e.sheen),
      this.sheenColor.copy(e.sheenColor),
      (this.sheenColorMap = e.sheenColorMap),
      (this.sheenRoughness = e.sheenRoughness),
      (this.sheenRoughnessMap = e.sheenRoughnessMap),
      (this.transmission = e.transmission),
      (this.transmissionMap = e.transmissionMap),
      (this.thickness = e.thickness),
      (this.thicknessMap = e.thicknessMap),
      (this.attenuationDistance = e.attenuationDistance),
      this.attenuationColor.copy(e.attenuationColor),
      (this.specularIntensity = e.specularIntensity),
      (this.specularIntensityMap = e.specularIntensityMap),
      this.specularColor.copy(e.specularColor),
      (this.specularColorMap = e.specularColorMap),
      this
    );
  }
}
class MeshNormalMaterial extends Material {
  constructor(e) {
    (super(),
      (this.isMeshNormalMaterial = !0),
      (this.type = "MeshNormalMaterial"),
      (this.bumpMap = null),
      (this.bumpScale = 1),
      (this.normalMap = null),
      (this.normalMapType = TangentSpaceNormalMap),
      (this.normalScale = new Vector2(1, 1)),
      (this.displacementMap = null),
      (this.displacementScale = 1),
      (this.displacementBias = 0),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      (this.flatShading = !1),
      this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.bumpMap = e.bumpMap),
      (this.bumpScale = e.bumpScale),
      (this.normalMap = e.normalMap),
      (this.normalMapType = e.normalMapType),
      this.normalScale.copy(e.normalScale),
      (this.displacementMap = e.displacementMap),
      (this.displacementScale = e.displacementScale),
      (this.displacementBias = e.displacementBias),
      (this.wireframe = e.wireframe),
      (this.wireframeLinewidth = e.wireframeLinewidth),
      (this.flatShading = e.flatShading),
      this
    );
  }
}
class MeshDepthMaterial extends Material {
  constructor(e) {
    (super(),
      (this.isMeshDepthMaterial = !0),
      (this.type = "MeshDepthMaterial"),
      (this.depthPacking = BasicDepthPacking),
      (this.map = null),
      (this.alphaMap = null),
      (this.displacementMap = null),
      (this.displacementScale = 1),
      (this.displacementBias = 0),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.depthPacking = e.depthPacking),
      (this.map = e.map),
      (this.alphaMap = e.alphaMap),
      (this.displacementMap = e.displacementMap),
      (this.displacementScale = e.displacementScale),
      (this.displacementBias = e.displacementBias),
      (this.wireframe = e.wireframe),
      (this.wireframeLinewidth = e.wireframeLinewidth),
      this
    );
  }
}
class MeshDistanceMaterial extends Material {
  constructor(e) {
    (super(),
      (this.isMeshDistanceMaterial = !0),
      (this.type = "MeshDistanceMaterial"),
      (this.map = null),
      (this.alphaMap = null),
      (this.displacementMap = null),
      (this.displacementScale = 1),
      (this.displacementBias = 0),
      this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.map = e.map),
      (this.alphaMap = e.alphaMap),
      (this.displacementMap = e.displacementMap),
      (this.displacementScale = e.displacementScale),
      (this.displacementBias = e.displacementBias),
      this
    );
  }
}
function convertArray(r, e) {
  return !r || r.constructor === e
    ? r
    : typeof e.BYTES_PER_ELEMENT == "number"
      ? new e(r)
      : Array.prototype.slice.call(r);
}
function isTypedArray(r) {
  return ArrayBuffer.isView(r) && !(r instanceof DataView);
}
function getKeyframeOrder(r) {
  function e(a, o) {
    return r[a] - r[o];
  }
  const i = r.length,
    s = new Array(i);
  for (let a = 0; a !== i; ++a) s[a] = a;
  return (s.sort(e), s);
}
function sortedArray(r, e, i) {
  const s = r.length,
    a = new r.constructor(s);
  for (let o = 0, l = 0; l !== s; ++o) {
    const c = i[o] * e;
    for (let h = 0; h !== e; ++h) a[l++] = r[c + h];
  }
  return a;
}
function flattenJSON(r, e, i, s) {
  let a = 1,
    o = r[0];
  for (; o !== void 0 && o[s] === void 0;) o = r[a++];
  if (o === void 0) return;
  let l = o[s];
  if (l !== void 0)
    if (Array.isArray(l))
      do
        ((l = o[s]),
          l !== void 0 && (e.push(o.time), i.push(...l)),
          (o = r[a++]));
      while (o !== void 0);
    else if (l.toArray !== void 0)
      do
        ((l = o[s]),
          l !== void 0 && (e.push(o.time), l.toArray(i, i.length)),
          (o = r[a++]));
      while (o !== void 0);
    else
      do
        ((l = o[s]), l !== void 0 && (e.push(o.time), i.push(l)), (o = r[a++]));
      while (o !== void 0);
}
class Interpolant {
  constructor(e, i, s, a) {
    ((this.parameterPositions = e),
      (this._cachedIndex = 0),
      (this.resultBuffer = a !== void 0 ? a : new i.constructor(s)),
      (this.sampleValues = i),
      (this.valueSize = s),
      (this.settings = null),
      (this.DefaultSettings_ = {}));
  }
  evaluate(e) {
    const i = this.parameterPositions;
    let s = this._cachedIndex,
      a = i[s],
      o = i[s - 1];
    e: {
      t: {
        let l;
        i: {
          n: if (!(e < a)) {
            for (let c = s + 2; ;) {
              if (a === void 0) {
                if (e < o) break n;
                return (
                  (s = i.length),
                  (this._cachedIndex = s),
                  this.copySampleValue_(s - 1)
                );
              }
              if (s === c) break;
              if (((o = a), (a = i[++s]), e < a)) break t;
            }
            l = i.length;
            break i;
          }
          if (!(e >= o)) {
            const c = i[1];
            e < c && ((s = 2), (o = c));
            for (let h = s - 2; ;) {
              if (o === void 0)
                return ((this._cachedIndex = 0), this.copySampleValue_(0));
              if (s === h) break;
              if (((a = o), (o = i[--s - 1]), e >= o)) break t;
            }
            ((l = s), (s = 0));
            break i;
          }
          break e;
        }
        for (; s < l;) {
          const c = (s + l) >>> 1;
          e < i[c] ? (l = c) : (s = c + 1);
        }
        if (((a = i[s]), (o = i[s - 1]), o === void 0))
          return ((this._cachedIndex = 0), this.copySampleValue_(0));
        if (a === void 0)
          return (
            (s = i.length),
            (this._cachedIndex = s),
            this.copySampleValue_(s - 1)
          );
      }
      ((this._cachedIndex = s), this.intervalChanged_(s, o, a));
    }
    return this.interpolate_(s, o, e, a);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(e) {
    const i = this.resultBuffer,
      s = this.sampleValues,
      a = this.valueSize,
      o = e * a;
    for (let l = 0; l !== a; ++l) i[l] = s[o + l];
    return i;
  }
  interpolate_() {
    throw new Error("call to abstract method");
  }
  intervalChanged_() {}
}
class CubicInterpolant extends Interpolant {
  constructor(e, i, s, a) {
    (super(e, i, s, a),
      (this._weightPrev = -0),
      (this._offsetPrev = -0),
      (this._weightNext = -0),
      (this._offsetNext = -0),
      (this.DefaultSettings_ = {
        endingStart: ZeroCurvatureEnding,
        endingEnd: ZeroCurvatureEnding,
      }));
  }
  intervalChanged_(e, i, s) {
    const a = this.parameterPositions;
    let o = e - 2,
      l = e + 1,
      c = a[o],
      h = a[l];
    if (c === void 0)
      switch (this.getSettings_().endingStart) {
        case ZeroSlopeEnding:
          ((o = e), (c = 2 * i - s));
          break;
        case WrapAroundEnding:
          ((o = a.length - 2), (c = i + a[o] - a[o + 1]));
          break;
        default:
          ((o = e), (c = s));
      }
    if (h === void 0)
      switch (this.getSettings_().endingEnd) {
        case ZeroSlopeEnding:
          ((l = e), (h = 2 * s - i));
          break;
        case WrapAroundEnding:
          ((l = 1), (h = s + a[1] - a[0]));
          break;
        default:
          ((l = e - 1), (h = i));
      }
    const d = (s - i) * 0.5,
      p = this.valueSize;
    ((this._weightPrev = d / (i - c)),
      (this._weightNext = d / (h - s)),
      (this._offsetPrev = o * p),
      (this._offsetNext = l * p));
  }
  interpolate_(e, i, s, a) {
    const o = this.resultBuffer,
      l = this.sampleValues,
      c = this.valueSize,
      h = e * c,
      d = h - c,
      p = this._offsetPrev,
      f = this._offsetNext,
      _ = this._weightPrev,
      x = this._weightNext,
      b = (s - i) / (a - i),
      T = b * b,
      M = T * b,
      w = -_ * M + 2 * _ * T - _ * b,
      D = (1 + _) * M + (-1.5 - 2 * _) * T + (-0.5 + _) * b + 1,
      R = (-1 - x) * M + (1.5 + x) * T + 0.5 * b,
      P = x * M - x * T;
    for (let U = 0; U !== c; ++U)
      o[U] = w * l[p + U] + D * l[d + U] + R * l[h + U] + P * l[f + U];
    return o;
  }
}
class LinearInterpolant extends Interpolant {
  constructor(e, i, s, a) {
    super(e, i, s, a);
  }
  interpolate_(e, i, s, a) {
    const o = this.resultBuffer,
      l = this.sampleValues,
      c = this.valueSize,
      h = e * c,
      d = h - c,
      p = (s - i) / (a - i),
      f = 1 - p;
    for (let _ = 0; _ !== c; ++_) o[_] = l[d + _] * f + l[h + _] * p;
    return o;
  }
}
class DiscreteInterpolant extends Interpolant {
  constructor(e, i, s, a) {
    super(e, i, s, a);
  }
  interpolate_(e) {
    return this.copySampleValue_(e - 1);
  }
}
class KeyframeTrack {
  constructor(e, i, s, a) {
    if (e === void 0)
      throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (i === void 0 || i.length === 0)
      throw new Error("THREE.KeyframeTrack: no keyframes in track named " + e);
    ((this.name = e),
      (this.times = convertArray(i, this.TimeBufferType)),
      (this.values = convertArray(s, this.ValueBufferType)),
      this.setInterpolation(a || this.DefaultInterpolation));
  }
  static toJSON(e) {
    const i = e.constructor;
    let s;
    if (i.toJSON !== this.toJSON) s = i.toJSON(e);
    else {
      s = {
        name: e.name,
        times: convertArray(e.times, Array),
        values: convertArray(e.values, Array),
      };
      const a = e.getInterpolation();
      a !== e.DefaultInterpolation && (s.interpolation = a);
    }
    return ((s.type = e.ValueTypeName), s);
  }
  InterpolantFactoryMethodDiscrete(e) {
    return new DiscreteInterpolant(
      this.times,
      this.values,
      this.getValueSize(),
      e,
    );
  }
  InterpolantFactoryMethodLinear(e) {
    return new LinearInterpolant(
      this.times,
      this.values,
      this.getValueSize(),
      e,
    );
  }
  InterpolantFactoryMethodSmooth(e) {
    return new CubicInterpolant(
      this.times,
      this.values,
      this.getValueSize(),
      e,
    );
  }
  setInterpolation(e) {
    let i;
    switch (e) {
      case InterpolateDiscrete:
        i = this.InterpolantFactoryMethodDiscrete;
        break;
      case InterpolateLinear:
        i = this.InterpolantFactoryMethodLinear;
        break;
      case InterpolateSmooth:
        i = this.InterpolantFactoryMethodSmooth;
        break;
    }
    if (i === void 0) {
      const s =
        "unsupported interpolation for " +
        this.ValueTypeName +
        " keyframe track named " +
        this.name;
      if (this.createInterpolant === void 0)
        if (e !== this.DefaultInterpolation)
          this.setInterpolation(this.DefaultInterpolation);
        else throw new Error(s);
      return (console.warn("THREE.KeyframeTrack:", s), this);
    }
    return ((this.createInterpolant = i), this);
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return InterpolateDiscrete;
      case this.InterpolantFactoryMethodLinear:
        return InterpolateLinear;
      case this.InterpolantFactoryMethodSmooth:
        return InterpolateSmooth;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(e) {
    if (e !== 0) {
      const i = this.times;
      for (let s = 0, a = i.length; s !== a; ++s) i[s] += e;
    }
    return this;
  }
  scale(e) {
    if (e !== 1) {
      const i = this.times;
      for (let s = 0, a = i.length; s !== a; ++s) i[s] *= e;
    }
    return this;
  }
  trim(e, i) {
    const s = this.times,
      a = s.length;
    let o = 0,
      l = a - 1;
    for (; o !== a && s[o] < e;) ++o;
    for (; l !== -1 && s[l] > i;) --l;
    if ((++l, o !== 0 || l !== a)) {
      o >= l && ((l = Math.max(l, 1)), (o = l - 1));
      const c = this.getValueSize();
      ((this.times = s.slice(o, l)),
        (this.values = this.values.slice(o * c, l * c)));
    }
    return this;
  }
  validate() {
    let e = !0;
    const i = this.getValueSize();
    i - Math.floor(i) !== 0 &&
      (console.error("THREE.KeyframeTrack: Invalid value size in track.", this),
      (e = !1));
    const s = this.times,
      a = this.values,
      o = s.length;
    o === 0 &&
      (console.error("THREE.KeyframeTrack: Track is empty.", this), (e = !1));
    let l = null;
    for (let c = 0; c !== o; c++) {
      const h = s[c];
      if (typeof h == "number" && isNaN(h)) {
        (console.error(
          "THREE.KeyframeTrack: Time is not a valid number.",
          this,
          c,
          h,
        ),
          (e = !1));
        break;
      }
      if (l !== null && l > h) {
        (console.error(
          "THREE.KeyframeTrack: Out of order keys.",
          this,
          c,
          h,
          l,
        ),
          (e = !1));
        break;
      }
      l = h;
    }
    if (a !== void 0 && isTypedArray(a))
      for (let c = 0, h = a.length; c !== h; ++c) {
        const d = a[c];
        if (isNaN(d)) {
          (console.error(
            "THREE.KeyframeTrack: Value is not a valid number.",
            this,
            c,
            d,
          ),
            (e = !1));
          break;
        }
      }
    return e;
  }
  optimize() {
    const e = this.times.slice(),
      i = this.values.slice(),
      s = this.getValueSize(),
      a = this.getInterpolation() === InterpolateSmooth,
      o = e.length - 1;
    let l = 1;
    for (let c = 1; c < o; ++c) {
      let h = !1;
      const d = e[c],
        p = e[c + 1];
      if (d !== p && (c !== 1 || d !== e[0]))
        if (a) h = !0;
        else {
          const f = c * s,
            _ = f - s,
            x = f + s;
          for (let b = 0; b !== s; ++b) {
            const T = i[f + b];
            if (T !== i[_ + b] || T !== i[x + b]) {
              h = !0;
              break;
            }
          }
        }
      if (h) {
        if (c !== l) {
          e[l] = e[c];
          const f = c * s,
            _ = l * s;
          for (let x = 0; x !== s; ++x) i[_ + x] = i[f + x];
        }
        ++l;
      }
    }
    if (o > 0) {
      e[l] = e[o];
      for (let c = o * s, h = l * s, d = 0; d !== s; ++d) i[h + d] = i[c + d];
      ++l;
    }
    return (
      l !== e.length
        ? ((this.times = e.slice(0, l)), (this.values = i.slice(0, l * s)))
        : ((this.times = e), (this.values = i)),
      this
    );
  }
  clone() {
    const e = this.times.slice(),
      i = this.values.slice(),
      s = this.constructor,
      a = new s(this.name, e, i);
    return ((a.createInterpolant = this.createInterpolant), a);
  }
}
KeyframeTrack.prototype.ValueTypeName = "";
KeyframeTrack.prototype.TimeBufferType = Float32Array;
KeyframeTrack.prototype.ValueBufferType = Float32Array;
KeyframeTrack.prototype.DefaultInterpolation = InterpolateLinear;
class BooleanKeyframeTrack extends KeyframeTrack {
  constructor(e, i, s) {
    super(e, i, s);
  }
}
BooleanKeyframeTrack.prototype.ValueTypeName = "bool";
BooleanKeyframeTrack.prototype.ValueBufferType = Array;
BooleanKeyframeTrack.prototype.DefaultInterpolation = InterpolateDiscrete;
BooleanKeyframeTrack.prototype.InterpolantFactoryMethodLinear = void 0;
BooleanKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
class ColorKeyframeTrack extends KeyframeTrack {
  constructor(e, i, s, a) {
    super(e, i, s, a);
  }
}
ColorKeyframeTrack.prototype.ValueTypeName = "color";
class NumberKeyframeTrack extends KeyframeTrack {
  constructor(e, i, s, a) {
    super(e, i, s, a);
  }
}
NumberKeyframeTrack.prototype.ValueTypeName = "number";
class QuaternionLinearInterpolant extends Interpolant {
  constructor(e, i, s, a) {
    super(e, i, s, a);
  }
  interpolate_(e, i, s, a) {
    const o = this.resultBuffer,
      l = this.sampleValues,
      c = this.valueSize,
      h = (s - i) / (a - i);
    let d = e * c;
    for (let p = d + c; d !== p; d += 4)
      Quaternion.slerpFlat(o, 0, l, d - c, l, d, h);
    return o;
  }
}
class QuaternionKeyframeTrack extends KeyframeTrack {
  constructor(e, i, s, a) {
    super(e, i, s, a);
  }
  InterpolantFactoryMethodLinear(e) {
    return new QuaternionLinearInterpolant(
      this.times,
      this.values,
      this.getValueSize(),
      e,
    );
  }
}
QuaternionKeyframeTrack.prototype.ValueTypeName = "quaternion";
QuaternionKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
class StringKeyframeTrack extends KeyframeTrack {
  constructor(e, i, s) {
    super(e, i, s);
  }
}
StringKeyframeTrack.prototype.ValueTypeName = "string";
StringKeyframeTrack.prototype.ValueBufferType = Array;
StringKeyframeTrack.prototype.DefaultInterpolation = InterpolateDiscrete;
StringKeyframeTrack.prototype.InterpolantFactoryMethodLinear = void 0;
StringKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
class VectorKeyframeTrack extends KeyframeTrack {
  constructor(e, i, s, a) {
    super(e, i, s, a);
  }
}
VectorKeyframeTrack.prototype.ValueTypeName = "vector";
class AnimationClip {
  constructor(e = "", i = -1, s = [], a = NormalAnimationBlendMode) {
    ((this.name = e),
      (this.tracks = s),
      (this.duration = i),
      (this.blendMode = a),
      (this.uuid = generateUUID()),
      (this.userData = {}),
      this.duration < 0 && this.resetDuration());
  }
  static parse(e) {
    const i = [],
      s = e.tracks,
      a = 1 / (e.fps || 1);
    for (let l = 0, c = s.length; l !== c; ++l)
      i.push(parseKeyframeTrack(s[l]).scale(a));
    const o = new this(e.name, e.duration, i, e.blendMode);
    return (
      (o.uuid = e.uuid),
      (o.userData = JSON.parse(e.userData || "{}")),
      o
    );
  }
  static toJSON(e) {
    const i = [],
      s = e.tracks,
      a = {
        name: e.name,
        duration: e.duration,
        tracks: i,
        uuid: e.uuid,
        blendMode: e.blendMode,
        userData: JSON.stringify(e.userData),
      };
    for (let o = 0, l = s.length; o !== l; ++o)
      i.push(KeyframeTrack.toJSON(s[o]));
    return a;
  }
  static CreateFromMorphTargetSequence(e, i, s, a) {
    const o = i.length,
      l = [];
    for (let c = 0; c < o; c++) {
      let h = [],
        d = [];
      (h.push((c + o - 1) % o, c, (c + 1) % o), d.push(0, 1, 0));
      const p = getKeyframeOrder(h);
      ((h = sortedArray(h, 1, p)),
        (d = sortedArray(d, 1, p)),
        !a && h[0] === 0 && (h.push(o), d.push(d[0])),
        l.push(
          new NumberKeyframeTrack(
            ".morphTargetInfluences[" + i[c].name + "]",
            h,
            d,
          ).scale(1 / s),
        ));
    }
    return new this(e, -1, l);
  }
  static findByName(e, i) {
    let s = e;
    if (!Array.isArray(e)) {
      const a = e;
      s = (a.geometry && a.geometry.animations) || a.animations;
    }
    for (let a = 0; a < s.length; a++) if (s[a].name === i) return s[a];
    return null;
  }
  static CreateClipsFromMorphTargetSequences(e, i, s) {
    const a = {},
      o = /^([\w-]*?)([\d]+)$/;
    for (let c = 0, h = e.length; c < h; c++) {
      const d = e[c],
        p = d.name.match(o);
      if (p && p.length > 1) {
        const f = p[1];
        let _ = a[f];
        (_ || (a[f] = _ = []), _.push(d));
      }
    }
    const l = [];
    for (const c in a)
      l.push(this.CreateFromMorphTargetSequence(c, a[c], i, s));
    return l;
  }
  static parseAnimation(e, i) {
    if (
      (console.warn(
        "THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185",
      ),
      !e)
    )
      return (
        console.error("THREE.AnimationClip: No animation in JSONLoader data."),
        null
      );
    const s = function (f, _, x, b, T) {
        if (x.length !== 0) {
          const M = [],
            w = [];
          (flattenJSON(x, M, w, b), M.length !== 0 && T.push(new f(_, M, w)));
        }
      },
      a = [],
      o = e.name || "default",
      l = e.fps || 30,
      c = e.blendMode;
    let h = e.length || -1;
    const d = e.hierarchy || [];
    for (let f = 0; f < d.length; f++) {
      const _ = d[f].keys;
      if (!(!_ || _.length === 0))
        if (_[0].morphTargets) {
          const x = {};
          let b;
          for (b = 0; b < _.length; b++)
            if (_[b].morphTargets)
              for (let T = 0; T < _[b].morphTargets.length; T++)
                x[_[b].morphTargets[T]] = -1;
          for (const T in x) {
            const M = [],
              w = [];
            for (let D = 0; D !== _[b].morphTargets.length; ++D) {
              const R = _[b];
              (M.push(R.time), w.push(R.morphTarget === T ? 1 : 0));
            }
            a.push(
              new NumberKeyframeTrack(".morphTargetInfluence[" + T + "]", M, w),
            );
          }
          h = x.length * l;
        } else {
          const x = ".bones[" + i[f].name + "]";
          (s(VectorKeyframeTrack, x + ".position", _, "pos", a),
            s(QuaternionKeyframeTrack, x + ".quaternion", _, "rot", a),
            s(VectorKeyframeTrack, x + ".scale", _, "scl", a));
        }
    }
    return a.length === 0 ? null : new this(o, h, a, c);
  }
  resetDuration() {
    const e = this.tracks;
    let i = 0;
    for (let s = 0, a = e.length; s !== a; ++s) {
      const o = this.tracks[s];
      i = Math.max(i, o.times[o.times.length - 1]);
    }
    return ((this.duration = i), this);
  }
  trim() {
    for (let e = 0; e < this.tracks.length; e++)
      this.tracks[e].trim(0, this.duration);
    return this;
  }
  validate() {
    let e = !0;
    for (let i = 0; i < this.tracks.length; i++)
      e = e && this.tracks[i].validate();
    return e;
  }
  optimize() {
    for (let e = 0; e < this.tracks.length; e++) this.tracks[e].optimize();
    return this;
  }
  clone() {
    const e = [];
    for (let s = 0; s < this.tracks.length; s++) e.push(this.tracks[s].clone());
    const i = new this.constructor(this.name, this.duration, e, this.blendMode);
    return ((i.userData = JSON.parse(JSON.stringify(this.userData))), i);
  }
  toJSON() {
    return this.constructor.toJSON(this);
  }
}
function getTrackTypeForValueTypeName(r) {
  switch (r.toLowerCase()) {
    case "scalar":
    case "double":
    case "float":
    case "number":
    case "integer":
      return NumberKeyframeTrack;
    case "vector":
    case "vector2":
    case "vector3":
    case "vector4":
      return VectorKeyframeTrack;
    case "color":
      return ColorKeyframeTrack;
    case "quaternion":
      return QuaternionKeyframeTrack;
    case "bool":
    case "boolean":
      return BooleanKeyframeTrack;
    case "string":
      return StringKeyframeTrack;
  }
  throw new Error("THREE.KeyframeTrack: Unsupported typeName: " + r);
}
function parseKeyframeTrack(r) {
  if (r.type === void 0)
    throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");
  const e = getTrackTypeForValueTypeName(r.type);
  if (r.times === void 0) {
    const i = [],
      s = [];
    (flattenJSON(r.keys, i, s, "value"), (r.times = i), (r.values = s));
  }
  return e.parse !== void 0
    ? e.parse(r)
    : new e(r.name, r.times, r.values, r.interpolation);
}
const Cache = {
  enabled: !1,
  files: {},
  add: function (r, e) {
    this.enabled !== !1 && (this.files[r] = e);
  },
  get: function (r) {
    if (this.enabled !== !1) return this.files[r];
  },
  remove: function (r) {
    delete this.files[r];
  },
  clear: function () {
    this.files = {};
  },
};
class LoadingManager {
  constructor(e, i, s) {
    const a = this;
    let o = !1,
      l = 0,
      c = 0,
      h;
    const d = [];
    ((this.onStart = void 0),
      (this.onLoad = e),
      (this.onProgress = i),
      (this.onError = s),
      (this.abortController = new AbortController()),
      (this.itemStart = function (p) {
        (c++, o === !1 && a.onStart !== void 0 && a.onStart(p, l, c), (o = !0));
      }),
      (this.itemEnd = function (p) {
        (l++,
          a.onProgress !== void 0 && a.onProgress(p, l, c),
          l === c && ((o = !1), a.onLoad !== void 0 && a.onLoad()));
      }),
      (this.itemError = function (p) {
        a.onError !== void 0 && a.onError(p);
      }),
      (this.resolveURL = function (p) {
        return h ? h(p) : p;
      }),
      (this.setURLModifier = function (p) {
        return ((h = p), this);
      }),
      (this.addHandler = function (p, f) {
        return (d.push(p, f), this);
      }),
      (this.removeHandler = function (p) {
        const f = d.indexOf(p);
        return (f !== -1 && d.splice(f, 2), this);
      }),
      (this.getHandler = function (p) {
        for (let f = 0, _ = d.length; f < _; f += 2) {
          const x = d[f],
            b = d[f + 1];
          if ((x.global && (x.lastIndex = 0), x.test(p))) return b;
        }
        return null;
      }),
      (this.abort = function () {
        return (
          this.abortController.abort(),
          (this.abortController = new AbortController()),
          this
        );
      }));
  }
}
const DefaultLoadingManager = new LoadingManager();
let Loader$1 = class {
  constructor(e) {
    ((this.manager = e !== void 0 ? e : DefaultLoadingManager),
      (this.crossOrigin = "anonymous"),
      (this.withCredentials = !1),
      (this.path = ""),
      (this.resourcePath = ""),
      (this.requestHeader = {}));
  }
  load() {}
  loadAsync(e, i) {
    const s = this;
    return new Promise(function (a, o) {
      s.load(e, a, i, o);
    });
  }
  parse() {}
  setCrossOrigin(e) {
    return ((this.crossOrigin = e), this);
  }
  setWithCredentials(e) {
    return ((this.withCredentials = e), this);
  }
  setPath(e) {
    return ((this.path = e), this);
  }
  setResourcePath(e) {
    return ((this.resourcePath = e), this);
  }
  setRequestHeader(e) {
    return ((this.requestHeader = e), this);
  }
  abort() {
    return this;
  }
};
Loader$1.DEFAULT_MATERIAL_NAME = "__DEFAULT";
const loading = {};
class HttpError extends Error {
  constructor(e, i) {
    (super(e), (this.response = i));
  }
}
class FileLoader extends Loader$1 {
  constructor(e) {
    (super(e),
      (this.mimeType = ""),
      (this.responseType = ""),
      (this._abortController = new AbortController()));
  }
  load(e, i, s, a) {
    (e === void 0 && (e = ""),
      this.path !== void 0 && (e = this.path + e),
      (e = this.manager.resolveURL(e)));
    const o = Cache.get(`file:${e}`);
    if (o !== void 0)
      return (
        this.manager.itemStart(e),
        setTimeout(() => {
          (i && i(o), this.manager.itemEnd(e));
        }, 0),
        o
      );
    if (loading[e] !== void 0) {
      loading[e].push({ onLoad: i, onProgress: s, onError: a });
      return;
    }
    ((loading[e] = []),
      loading[e].push({ onLoad: i, onProgress: s, onError: a }));
    const l = new Request(e, {
        headers: new Headers(this.requestHeader),
        credentials: this.withCredentials ? "include" : "same-origin",
        signal:
          typeof AbortSignal.any == "function"
            ? AbortSignal.any([
                this._abortController.signal,
                this.manager.abortController.signal,
              ])
            : this._abortController.signal,
      }),
      c = this.mimeType,
      h = this.responseType;
    (fetch(l)
      .then((d) => {
        if (d.status === 200 || d.status === 0) {
          if (
            (d.status === 0 &&
              console.warn("THREE.FileLoader: HTTP Status 0 received."),
            typeof ReadableStream > "u" ||
              d.body === void 0 ||
              d.body.getReader === void 0)
          )
            return d;
          const p = loading[e],
            f = d.body.getReader(),
            _ = d.headers.get("X-File-Size") || d.headers.get("Content-Length"),
            x = _ ? parseInt(_) : 0,
            b = x !== 0;
          let T = 0;
          const M = new ReadableStream({
            start(w) {
              D();
              function D() {
                f.read().then(
                  ({ done: R, value: P }) => {
                    if (R) w.close();
                    else {
                      T += P.byteLength;
                      const U = new ProgressEvent("progress", {
                        lengthComputable: b,
                        loaded: T,
                        total: x,
                      });
                      for (let O = 0, N = p.length; O < N; O++) {
                        const H = p[O];
                        H.onProgress && H.onProgress(U);
                      }
                      (w.enqueue(P), D());
                    }
                  },
                  (R) => {
                    w.error(R);
                  },
                );
              }
            },
          });
          return new Response(M);
        } else
          throw new HttpError(
            `fetch for "${d.url}" responded with ${d.status}: ${d.statusText}`,
            d,
          );
      })
      .then((d) => {
        switch (h) {
          case "arraybuffer":
            return d.arrayBuffer();
          case "blob":
            return d.blob();
          case "document":
            return d.text().then((p) => new DOMParser().parseFromString(p, c));
          case "json":
            return d.json();
          default:
            if (c === "") return d.text();
            {
              const f = /charset="?([^;"\s]*)"?/i.exec(c),
                _ = f && f[1] ? f[1].toLowerCase() : void 0,
                x = new TextDecoder(_);
              return d.arrayBuffer().then((b) => x.decode(b));
            }
        }
      })
      .then((d) => {
        Cache.add(`file:${e}`, d);
        const p = loading[e];
        delete loading[e];
        for (let f = 0, _ = p.length; f < _; f++) {
          const x = p[f];
          x.onLoad && x.onLoad(d);
        }
      })
      .catch((d) => {
        const p = loading[e];
        if (p === void 0) throw (this.manager.itemError(e), d);
        delete loading[e];
        for (let f = 0, _ = p.length; f < _; f++) {
          const x = p[f];
          x.onError && x.onError(d);
        }
        this.manager.itemError(e);
      })
      .finally(() => {
        this.manager.itemEnd(e);
      }),
      this.manager.itemStart(e));
  }
  setResponseType(e) {
    return ((this.responseType = e), this);
  }
  setMimeType(e) {
    return ((this.mimeType = e), this);
  }
  abort() {
    return (
      this._abortController.abort(),
      (this._abortController = new AbortController()),
      this
    );
  }
}
const _loading = new WeakMap();
class ImageLoader extends Loader$1 {
  constructor(e) {
    super(e);
  }
  load(e, i, s, a) {
    (this.path !== void 0 && (e = this.path + e),
      (e = this.manager.resolveURL(e)));
    const o = this,
      l = Cache.get(`image:${e}`);
    if (l !== void 0) {
      if (l.complete === !0)
        (o.manager.itemStart(e),
          setTimeout(function () {
            (i && i(l), o.manager.itemEnd(e));
          }, 0));
      else {
        let f = _loading.get(l);
        (f === void 0 && ((f = []), _loading.set(l, f)),
          f.push({ onLoad: i, onError: a }));
      }
      return l;
    }
    const c = createElementNS("img");
    function h() {
      (p(), i && i(this));
      const f = _loading.get(this) || [];
      for (let _ = 0; _ < f.length; _++) {
        const x = f[_];
        x.onLoad && x.onLoad(this);
      }
      (_loading.delete(this), o.manager.itemEnd(e));
    }
    function d(f) {
      (p(), a && a(f), Cache.remove(`image:${e}`));
      const _ = _loading.get(this) || [];
      for (let x = 0; x < _.length; x++) {
        const b = _[x];
        b.onError && b.onError(f);
      }
      (_loading.delete(this), o.manager.itemError(e), o.manager.itemEnd(e));
    }
    function p() {
      (c.removeEventListener("load", h, !1),
        c.removeEventListener("error", d, !1));
    }
    return (
      c.addEventListener("load", h, !1),
      c.addEventListener("error", d, !1),
      e.slice(0, 5) !== "data:" &&
        this.crossOrigin !== void 0 &&
        (c.crossOrigin = this.crossOrigin),
      Cache.add(`image:${e}`, c),
      o.manager.itemStart(e),
      (c.src = e),
      c
    );
  }
}
class TextureLoader extends Loader$1 {
  constructor(e) {
    super(e);
  }
  load(e, i, s, a) {
    const o = new Texture(),
      l = new ImageLoader(this.manager);
    return (
      l.setCrossOrigin(this.crossOrigin),
      l.setPath(this.path),
      l.load(
        e,
        function (c) {
          ((o.image = c), (o.needsUpdate = !0), i !== void 0 && i(o));
        },
        s,
        a,
      ),
      o
    );
  }
}
class Light extends Object3D {
  constructor(e, i = 1) {
    (super(),
      (this.isLight = !0),
      (this.type = "Light"),
      (this.color = new Color(e)),
      (this.intensity = i));
  }
  dispose() {}
  copy(e, i) {
    return (
      super.copy(e, i),
      this.color.copy(e.color),
      (this.intensity = e.intensity),
      this
    );
  }
  toJSON(e) {
    const i = super.toJSON(e);
    return (
      (i.object.color = this.color.getHex()),
      (i.object.intensity = this.intensity),
      this.groundColor !== void 0 &&
        (i.object.groundColor = this.groundColor.getHex()),
      this.distance !== void 0 && (i.object.distance = this.distance),
      this.angle !== void 0 && (i.object.angle = this.angle),
      this.decay !== void 0 && (i.object.decay = this.decay),
      this.penumbra !== void 0 && (i.object.penumbra = this.penumbra),
      this.shadow !== void 0 && (i.object.shadow = this.shadow.toJSON()),
      this.target !== void 0 && (i.object.target = this.target.uuid),
      i
    );
  }
}
const _projScreenMatrix$1 = new Matrix4(),
  _lightPositionWorld$1 = new Vector3(),
  _lookTarget$1 = new Vector3();
class LightShadow {
  constructor(e) {
    ((this.camera = e),
      (this.intensity = 1),
      (this.bias = 0),
      (this.normalBias = 0),
      (this.radius = 1),
      (this.blurSamples = 8),
      (this.mapSize = new Vector2(512, 512)),
      (this.mapType = UnsignedByteType),
      (this.map = null),
      (this.mapPass = null),
      (this.matrix = new Matrix4()),
      (this.autoUpdate = !0),
      (this.needsUpdate = !1),
      (this._frustum = new Frustum()),
      (this._frameExtents = new Vector2(1, 1)),
      (this._viewportCount = 1),
      (this._viewports = [new Vector4(0, 0, 1, 1)]));
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(e) {
    const i = this.camera,
      s = this.matrix;
    (_lightPositionWorld$1.setFromMatrixPosition(e.matrixWorld),
      i.position.copy(_lightPositionWorld$1),
      _lookTarget$1.setFromMatrixPosition(e.target.matrixWorld),
      i.lookAt(_lookTarget$1),
      i.updateMatrixWorld(),
      _projScreenMatrix$1.multiplyMatrices(
        i.projectionMatrix,
        i.matrixWorldInverse,
      ),
      this._frustum.setFromProjectionMatrix(
        _projScreenMatrix$1,
        i.coordinateSystem,
        i.reversedDepth,
      ),
      i.reversedDepth
        ? s.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 1, 0, 0, 0, 0, 1)
        : s.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
      s.multiply(_projScreenMatrix$1));
  }
  getViewport(e) {
    return this._viewports[e];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    (this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose());
  }
  copy(e) {
    return (
      (this.camera = e.camera.clone()),
      (this.intensity = e.intensity),
      (this.bias = e.bias),
      (this.radius = e.radius),
      (this.autoUpdate = e.autoUpdate),
      (this.needsUpdate = e.needsUpdate),
      (this.normalBias = e.normalBias),
      (this.blurSamples = e.blurSamples),
      this.mapSize.copy(e.mapSize),
      this
    );
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const e = {};
    return (
      this.intensity !== 1 && (e.intensity = this.intensity),
      this.bias !== 0 && (e.bias = this.bias),
      this.normalBias !== 0 && (e.normalBias = this.normalBias),
      this.radius !== 1 && (e.radius = this.radius),
      (this.mapSize.x !== 512 || this.mapSize.y !== 512) &&
        (e.mapSize = this.mapSize.toArray()),
      (e.camera = this.camera.toJSON(!1).object),
      delete e.camera.matrix,
      e
    );
  }
}
class SpotLightShadow extends LightShadow {
  constructor() {
    (super(new PerspectiveCamera(50, 1, 0.5, 500)),
      (this.isSpotLightShadow = !0),
      (this.focus = 1),
      (this.aspect = 1));
  }
  updateMatrices(e) {
    const i = this.camera,
      s = RAD2DEG * 2 * e.angle * this.focus,
      a = (this.mapSize.width / this.mapSize.height) * this.aspect,
      o = e.distance || i.far;
    ((s !== i.fov || a !== i.aspect || o !== i.far) &&
      ((i.fov = s), (i.aspect = a), (i.far = o), i.updateProjectionMatrix()),
      super.updateMatrices(e));
  }
  copy(e) {
    return (super.copy(e), (this.focus = e.focus), this);
  }
}
class SpotLight extends Light {
  constructor(e, i, s = 0, a = Math.PI / 3, o = 0, l = 2) {
    (super(e, i),
      (this.isSpotLight = !0),
      (this.type = "SpotLight"),
      this.position.copy(Object3D.DEFAULT_UP),
      this.updateMatrix(),
      (this.target = new Object3D()),
      (this.distance = s),
      (this.angle = a),
      (this.penumbra = o),
      (this.decay = l),
      (this.map = null),
      (this.shadow = new SpotLightShadow()));
  }
  get power() {
    return this.intensity * Math.PI;
  }
  set power(e) {
    this.intensity = e / Math.PI;
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(e, i) {
    return (
      super.copy(e, i),
      (this.distance = e.distance),
      (this.angle = e.angle),
      (this.penumbra = e.penumbra),
      (this.decay = e.decay),
      (this.target = e.target.clone()),
      (this.shadow = e.shadow.clone()),
      this
    );
  }
}
const _projScreenMatrix = new Matrix4(),
  _lightPositionWorld = new Vector3(),
  _lookTarget = new Vector3();
class PointLightShadow extends LightShadow {
  constructor() {
    (super(new PerspectiveCamera(90, 1, 0.5, 500)),
      (this.isPointLightShadow = !0),
      (this._frameExtents = new Vector2(4, 2)),
      (this._viewportCount = 6),
      (this._viewports = [
        new Vector4(2, 1, 1, 1),
        new Vector4(0, 1, 1, 1),
        new Vector4(3, 1, 1, 1),
        new Vector4(1, 1, 1, 1),
        new Vector4(3, 0, 1, 1),
        new Vector4(1, 0, 1, 1),
      ]),
      (this._cubeDirections = [
        new Vector3(1, 0, 0),
        new Vector3(-1, 0, 0),
        new Vector3(0, 0, 1),
        new Vector3(0, 0, -1),
        new Vector3(0, 1, 0),
        new Vector3(0, -1, 0),
      ]),
      (this._cubeUps = [
        new Vector3(0, 1, 0),
        new Vector3(0, 1, 0),
        new Vector3(0, 1, 0),
        new Vector3(0, 1, 0),
        new Vector3(0, 0, 1),
        new Vector3(0, 0, -1),
      ]));
  }
  updateMatrices(e, i = 0) {
    const s = this.camera,
      a = this.matrix,
      o = e.distance || s.far;
    (o !== s.far && ((s.far = o), s.updateProjectionMatrix()),
      _lightPositionWorld.setFromMatrixPosition(e.matrixWorld),
      s.position.copy(_lightPositionWorld),
      _lookTarget.copy(s.position),
      _lookTarget.add(this._cubeDirections[i]),
      s.up.copy(this._cubeUps[i]),
      s.lookAt(_lookTarget),
      s.updateMatrixWorld(),
      a.makeTranslation(
        -_lightPositionWorld.x,
        -_lightPositionWorld.y,
        -_lightPositionWorld.z,
      ),
      _projScreenMatrix.multiplyMatrices(
        s.projectionMatrix,
        s.matrixWorldInverse,
      ),
      this._frustum.setFromProjectionMatrix(
        _projScreenMatrix,
        s.coordinateSystem,
        s.reversedDepth,
      ));
  }
}
class PointLight extends Light {
  constructor(e, i, s = 0, a = 2) {
    (super(e, i),
      (this.isPointLight = !0),
      (this.type = "PointLight"),
      (this.distance = s),
      (this.decay = a),
      (this.shadow = new PointLightShadow()));
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(e) {
    this.intensity = e / (4 * Math.PI);
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(e, i) {
    return (
      super.copy(e, i),
      (this.distance = e.distance),
      (this.decay = e.decay),
      (this.shadow = e.shadow.clone()),
      this
    );
  }
}
class OrthographicCamera extends Camera {
  constructor(e = -1, i = 1, s = 1, a = -1, o = 0.1, l = 2e3) {
    (super(),
      (this.isOrthographicCamera = !0),
      (this.type = "OrthographicCamera"),
      (this.zoom = 1),
      (this.view = null),
      (this.left = e),
      (this.right = i),
      (this.top = s),
      (this.bottom = a),
      (this.near = o),
      (this.far = l),
      this.updateProjectionMatrix());
  }
  copy(e, i) {
    return (
      super.copy(e, i),
      (this.left = e.left),
      (this.right = e.right),
      (this.top = e.top),
      (this.bottom = e.bottom),
      (this.near = e.near),
      (this.far = e.far),
      (this.zoom = e.zoom),
      (this.view = e.view === null ? null : Object.assign({}, e.view)),
      this
    );
  }
  setViewOffset(e, i, s, a, o, l) {
    (this.view === null &&
      (this.view = {
        enabled: !0,
        fullWidth: 1,
        fullHeight: 1,
        offsetX: 0,
        offsetY: 0,
        width: 1,
        height: 1,
      }),
      (this.view.enabled = !0),
      (this.view.fullWidth = e),
      (this.view.fullHeight = i),
      (this.view.offsetX = s),
      (this.view.offsetY = a),
      (this.view.width = o),
      (this.view.height = l),
      this.updateProjectionMatrix());
  }
  clearViewOffset() {
    (this.view !== null && (this.view.enabled = !1),
      this.updateProjectionMatrix());
  }
  updateProjectionMatrix() {
    const e = (this.right - this.left) / (2 * this.zoom),
      i = (this.top - this.bottom) / (2 * this.zoom),
      s = (this.right + this.left) / 2,
      a = (this.top + this.bottom) / 2;
    let o = s - e,
      l = s + e,
      c = a + i,
      h = a - i;
    if (this.view !== null && this.view.enabled) {
      const d = (this.right - this.left) / this.view.fullWidth / this.zoom,
        p = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      ((o += d * this.view.offsetX),
        (l = o + d * this.view.width),
        (c -= p * this.view.offsetY),
        (h = c - p * this.view.height));
    }
    (this.projectionMatrix.makeOrthographic(
      o,
      l,
      c,
      h,
      this.near,
      this.far,
      this.coordinateSystem,
      this.reversedDepth,
    ),
      this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
  }
  toJSON(e) {
    const i = super.toJSON(e);
    return (
      (i.object.zoom = this.zoom),
      (i.object.left = this.left),
      (i.object.right = this.right),
      (i.object.top = this.top),
      (i.object.bottom = this.bottom),
      (i.object.near = this.near),
      (i.object.far = this.far),
      this.view !== null && (i.object.view = Object.assign({}, this.view)),
      i
    );
  }
}
class DirectionalLightShadow extends LightShadow {
  constructor() {
    (super(new OrthographicCamera(-5, 5, 5, -5, 0.5, 500)),
      (this.isDirectionalLightShadow = !0));
  }
}
class DirectionalLight extends Light {
  constructor(e, i) {
    (super(e, i),
      (this.isDirectionalLight = !0),
      (this.type = "DirectionalLight"),
      this.position.copy(Object3D.DEFAULT_UP),
      this.updateMatrix(),
      (this.target = new Object3D()),
      (this.shadow = new DirectionalLightShadow()));
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(e) {
    return (
      super.copy(e),
      (this.target = e.target.clone()),
      (this.shadow = e.shadow.clone()),
      this
    );
  }
}
class LoaderUtils {
  static extractUrlBase(e) {
    const i = e.lastIndexOf("/");
    return i === -1 ? "./" : e.slice(0, i + 1);
  }
  static resolveURL(e, i) {
    return typeof e != "string" || e === ""
      ? ""
      : (/^https?:\/\//i.test(i) &&
          /^\//.test(e) &&
          (i = i.replace(/(^https?:\/\/[^\/]+).*/i, "$1")),
        /^(https?:)?\/\//i.test(e) ||
        /^data:.*,.*$/i.test(e) ||
        /^blob:.*$/i.test(e)
          ? e
          : i + e);
  }
}
class InstancedBufferGeometry extends BufferGeometry {
  constructor() {
    (super(),
      (this.isInstancedBufferGeometry = !0),
      (this.type = "InstancedBufferGeometry"),
      (this.instanceCount = 1 / 0));
  }
  copy(e) {
    return (super.copy(e), (this.instanceCount = e.instanceCount), this);
  }
  toJSON() {
    const e = super.toJSON();
    return (
      (e.instanceCount = this.instanceCount),
      (e.isInstancedBufferGeometry = !0),
      e
    );
  }
}
class BufferGeometryLoader extends Loader$1 {
  constructor(e) {
    super(e);
  }
  load(e, i, s, a) {
    const o = this,
      l = new FileLoader(o.manager);
    (l.setPath(o.path),
      l.setRequestHeader(o.requestHeader),
      l.setWithCredentials(o.withCredentials),
      l.load(
        e,
        function (c) {
          try {
            i(o.parse(JSON.parse(c)));
          } catch (h) {
            (a ? a(h) : console.error(h), o.manager.itemError(e));
          }
        },
        s,
        a,
      ));
  }
  parse(e) {
    const i = {},
      s = {};
    function a(x, b) {
      if (i[b] !== void 0) return i[b];
      const M = x.interleavedBuffers[b],
        w = o(x, M.buffer),
        D = getTypedArray(M.type, w),
        R = new InterleavedBuffer(D, M.stride);
      return ((R.uuid = M.uuid), (i[b] = R), R);
    }
    function o(x, b) {
      if (s[b] !== void 0) return s[b];
      const M = x.arrayBuffers[b],
        w = new Uint32Array(M).buffer;
      return ((s[b] = w), w);
    }
    const l = e.isInstancedBufferGeometry
        ? new InstancedBufferGeometry()
        : new BufferGeometry(),
      c = e.data.index;
    if (c !== void 0) {
      const x = getTypedArray(c.type, c.array);
      l.setIndex(new BufferAttribute(x, 1));
    }
    const h = e.data.attributes;
    for (const x in h) {
      const b = h[x];
      let T;
      if (b.isInterleavedBufferAttribute) {
        const M = a(e.data, b.data);
        T = new InterleavedBufferAttribute(
          M,
          b.itemSize,
          b.offset,
          b.normalized,
        );
      } else {
        const M = getTypedArray(b.type, b.array),
          w = b.isInstancedBufferAttribute
            ? InstancedBufferAttribute
            : BufferAttribute;
        T = new w(M, b.itemSize, b.normalized);
      }
      (b.name !== void 0 && (T.name = b.name),
        b.usage !== void 0 && T.setUsage(b.usage),
        l.setAttribute(x, T));
    }
    const d = e.data.morphAttributes;
    if (d)
      for (const x in d) {
        const b = d[x],
          T = [];
        for (let M = 0, w = b.length; M < w; M++) {
          const D = b[M];
          let R;
          if (D.isInterleavedBufferAttribute) {
            const P = a(e.data, D.data);
            R = new InterleavedBufferAttribute(
              P,
              D.itemSize,
              D.offset,
              D.normalized,
            );
          } else {
            const P = getTypedArray(D.type, D.array);
            R = new BufferAttribute(P, D.itemSize, D.normalized);
          }
          (D.name !== void 0 && (R.name = D.name), T.push(R));
        }
        l.morphAttributes[x] = T;
      }
    e.data.morphTargetsRelative && (l.morphTargetsRelative = !0);
    const f = e.data.groups || e.data.drawcalls || e.data.offsets;
    if (f !== void 0)
      for (let x = 0, b = f.length; x !== b; ++x) {
        const T = f[x];
        l.addGroup(T.start, T.count, T.materialIndex);
      }
    const _ = e.data.boundingSphere;
    return (
      _ !== void 0 && (l.boundingSphere = new Sphere().fromJSON(_)),
      e.name && (l.name = e.name),
      e.userData && (l.userData = e.userData),
      l
    );
  }
}
const _errorMap = new WeakMap();
class ImageBitmapLoader extends Loader$1 {
  constructor(e) {
    (super(e),
      (this.isImageBitmapLoader = !0),
      typeof createImageBitmap > "u" &&
        console.warn(
          "THREE.ImageBitmapLoader: createImageBitmap() not supported.",
        ),
      typeof fetch > "u" &&
        console.warn("THREE.ImageBitmapLoader: fetch() not supported."),
      (this.options = { premultiplyAlpha: "none" }),
      (this._abortController = new AbortController()));
  }
  setOptions(e) {
    return ((this.options = e), this);
  }
  load(e, i, s, a) {
    (e === void 0 && (e = ""),
      this.path !== void 0 && (e = this.path + e),
      (e = this.manager.resolveURL(e)));
    const o = this,
      l = Cache.get(`image-bitmap:${e}`);
    if (l !== void 0) {
      if ((o.manager.itemStart(e), l.then)) {
        l.then((d) => {
          if (_errorMap.has(l) === !0)
            (a && a(_errorMap.get(l)),
              o.manager.itemError(e),
              o.manager.itemEnd(e));
          else return (i && i(d), o.manager.itemEnd(e), d);
        });
        return;
      }
      return (
        setTimeout(function () {
          (i && i(l), o.manager.itemEnd(e));
        }, 0),
        l
      );
    }
    const c = {};
    ((c.credentials =
      this.crossOrigin === "anonymous" ? "same-origin" : "include"),
      (c.headers = this.requestHeader),
      (c.signal =
        typeof AbortSignal.any == "function"
          ? AbortSignal.any([
              this._abortController.signal,
              this.manager.abortController.signal,
            ])
          : this._abortController.signal));
    const h = fetch(e, c)
      .then(function (d) {
        return d.blob();
      })
      .then(function (d) {
        return createImageBitmap(
          d,
          Object.assign(o.options, { colorSpaceConversion: "none" }),
        );
      })
      .then(function (d) {
        return (
          Cache.add(`image-bitmap:${e}`, d),
          i && i(d),
          o.manager.itemEnd(e),
          d
        );
      })
      .catch(function (d) {
        (a && a(d),
          _errorMap.set(h, d),
          Cache.remove(`image-bitmap:${e}`),
          o.manager.itemError(e),
          o.manager.itemEnd(e));
      });
    (Cache.add(`image-bitmap:${e}`, h), o.manager.itemStart(e));
  }
  abort() {
    return (
      this._abortController.abort(),
      (this._abortController = new AbortController()),
      this
    );
  }
}
let _context;
class AudioContext {
  static getContext() {
    return (
      _context === void 0 &&
        (_context = new (window.AudioContext || window.webkitAudioContext)()),
      _context
    );
  }
  static setContext(e) {
    _context = e;
  }
}
class ArrayCamera extends PerspectiveCamera {
  constructor(e = []) {
    (super(),
      (this.isArrayCamera = !0),
      (this.isMultiViewCamera = !1),
      (this.cameras = e));
  }
}
class Clock {
  constructor(e = !0) {
    ((this.autoStart = e),
      (this.startTime = 0),
      (this.oldTime = 0),
      (this.elapsedTime = 0),
      (this.running = !1));
  }
  start() {
    ((this.startTime = performance.now()),
      (this.oldTime = this.startTime),
      (this.elapsedTime = 0),
      (this.running = !0));
  }
  stop() {
    (this.getElapsedTime(), (this.running = !1), (this.autoStart = !1));
  }
  getElapsedTime() {
    return (this.getDelta(), this.elapsedTime);
  }
  getDelta() {
    let e = 0;
    if (this.autoStart && !this.running) return (this.start(), 0);
    if (this.running) {
      const i = performance.now();
      ((e = (i - this.oldTime) / 1e3),
        (this.oldTime = i),
        (this.elapsedTime += e));
    }
    return e;
  }
}
const _position$1 = new Vector3(),
  _quaternion$1 = new Quaternion(),
  _scale$1 = new Vector3(),
  _forward$2 = new Vector3(),
  _up$1 = new Vector3();
class AudioListener extends Object3D {
  constructor() {
    (super(),
      (this.type = "AudioListener"),
      (this.context = AudioContext.getContext()),
      (this.gain = this.context.createGain()),
      this.gain.connect(this.context.destination),
      (this.filter = null),
      (this.timeDelta = 0),
      (this._clock = new Clock()));
  }
  getInput() {
    return this.gain;
  }
  removeFilter() {
    return (
      this.filter !== null &&
        (this.gain.disconnect(this.filter),
        this.filter.disconnect(this.context.destination),
        this.gain.connect(this.context.destination),
        (this.filter = null)),
      this
    );
  }
  getFilter() {
    return this.filter;
  }
  setFilter(e) {
    return (
      this.filter !== null
        ? (this.gain.disconnect(this.filter),
          this.filter.disconnect(this.context.destination))
        : this.gain.disconnect(this.context.destination),
      (this.filter = e),
      this.gain.connect(this.filter),
      this.filter.connect(this.context.destination),
      this
    );
  }
  getMasterVolume() {
    return this.gain.gain.value;
  }
  setMasterVolume(e) {
    return (
      this.gain.gain.setTargetAtTime(e, this.context.currentTime, 0.01),
      this
    );
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e);
    const i = this.context.listener;
    if (
      ((this.timeDelta = this._clock.getDelta()),
      this.matrixWorld.decompose(_position$1, _quaternion$1, _scale$1),
      _forward$2.set(0, 0, -1).applyQuaternion(_quaternion$1),
      _up$1.set(0, 1, 0).applyQuaternion(_quaternion$1),
      i.positionX)
    ) {
      const s = this.context.currentTime + this.timeDelta;
      (i.positionX.linearRampToValueAtTime(_position$1.x, s),
        i.positionY.linearRampToValueAtTime(_position$1.y, s),
        i.positionZ.linearRampToValueAtTime(_position$1.z, s),
        i.forwardX.linearRampToValueAtTime(_forward$2.x, s),
        i.forwardY.linearRampToValueAtTime(_forward$2.y, s),
        i.forwardZ.linearRampToValueAtTime(_forward$2.z, s),
        i.upX.linearRampToValueAtTime(_up$1.x, s),
        i.upY.linearRampToValueAtTime(_up$1.y, s),
        i.upZ.linearRampToValueAtTime(_up$1.z, s));
    } else
      (i.setPosition(_position$1.x, _position$1.y, _position$1.z),
        i.setOrientation(
          _forward$2.x,
          _forward$2.y,
          _forward$2.z,
          _up$1.x,
          _up$1.y,
          _up$1.z,
        ));
  }
}
class Audio extends Object3D {
  constructor(e) {
    (super(),
      (this.type = "Audio"),
      (this.listener = e),
      (this.context = e.context),
      (this.gain = this.context.createGain()),
      this.gain.connect(e.getInput()),
      (this.autoplay = !1),
      (this.buffer = null),
      (this.detune = 0),
      (this.loop = !1),
      (this.loopStart = 0),
      (this.loopEnd = 0),
      (this.offset = 0),
      (this.duration = void 0),
      (this.playbackRate = 1),
      (this.isPlaying = !1),
      (this.hasPlaybackControl = !0),
      (this.source = null),
      (this.sourceType = "empty"),
      (this._startedAt = 0),
      (this._progress = 0),
      (this._connected = !1),
      (this.filters = []));
  }
  getOutput() {
    return this.gain;
  }
  setNodeSource(e) {
    return (
      (this.hasPlaybackControl = !1),
      (this.sourceType = "audioNode"),
      (this.source = e),
      this.connect(),
      this
    );
  }
  setMediaElementSource(e) {
    return (
      (this.hasPlaybackControl = !1),
      (this.sourceType = "mediaNode"),
      (this.source = this.context.createMediaElementSource(e)),
      this.connect(),
      this
    );
  }
  setMediaStreamSource(e) {
    return (
      (this.hasPlaybackControl = !1),
      (this.sourceType = "mediaStreamNode"),
      (this.source = this.context.createMediaStreamSource(e)),
      this.connect(),
      this
    );
  }
  setBuffer(e) {
    return (
      (this.buffer = e),
      (this.sourceType = "buffer"),
      this.autoplay && this.play(),
      this
    );
  }
  play(e = 0) {
    if (this.isPlaying === !0) {
      console.warn("THREE.Audio: Audio is already playing.");
      return;
    }
    if (this.hasPlaybackControl === !1) {
      console.warn("THREE.Audio: this Audio has no playback control.");
      return;
    }
    this._startedAt = this.context.currentTime + e;
    const i = this.context.createBufferSource();
    return (
      (i.buffer = this.buffer),
      (i.loop = this.loop),
      (i.loopStart = this.loopStart),
      (i.loopEnd = this.loopEnd),
      (i.onended = this.onEnded.bind(this)),
      i.start(this._startedAt, this._progress + this.offset, this.duration),
      (this.isPlaying = !0),
      (this.source = i),
      this.setDetune(this.detune),
      this.setPlaybackRate(this.playbackRate),
      this.connect()
    );
  }
  pause() {
    if (this.hasPlaybackControl === !1) {
      console.warn("THREE.Audio: this Audio has no playback control.");
      return;
    }
    return (
      this.isPlaying === !0 &&
        ((this._progress +=
          Math.max(this.context.currentTime - this._startedAt, 0) *
          this.playbackRate),
        this.loop === !0 &&
          (this._progress =
            this._progress % (this.duration || this.buffer.duration)),
        this.source.stop(),
        (this.source.onended = null),
        (this.isPlaying = !1)),
      this
    );
  }
  stop(e = 0) {
    if (this.hasPlaybackControl === !1) {
      console.warn("THREE.Audio: this Audio has no playback control.");
      return;
    }
    return (
      (this._progress = 0),
      this.source !== null &&
        (this.source.stop(this.context.currentTime + e),
        (this.source.onended = null)),
      (this.isPlaying = !1),
      this
    );
  }
  connect() {
    if (this.filters.length > 0) {
      this.source.connect(this.filters[0]);
      for (let e = 1, i = this.filters.length; e < i; e++)
        this.filters[e - 1].connect(this.filters[e]);
      this.filters[this.filters.length - 1].connect(this.getOutput());
    } else this.source.connect(this.getOutput());
    return ((this._connected = !0), this);
  }
  disconnect() {
    if (this._connected !== !1) {
      if (this.filters.length > 0) {
        this.source.disconnect(this.filters[0]);
        for (let e = 1, i = this.filters.length; e < i; e++)
          this.filters[e - 1].disconnect(this.filters[e]);
        this.filters[this.filters.length - 1].disconnect(this.getOutput());
      } else this.source.disconnect(this.getOutput());
      return ((this._connected = !1), this);
    }
  }
  getFilters() {
    return this.filters;
  }
  setFilters(e) {
    return (
      e || (e = []),
      this._connected === !0
        ? (this.disconnect(), (this.filters = e.slice()), this.connect())
        : (this.filters = e.slice()),
      this
    );
  }
  setDetune(e) {
    return (
      (this.detune = e),
      this.isPlaying === !0 &&
        this.source.detune !== void 0 &&
        this.source.detune.setTargetAtTime(
          this.detune,
          this.context.currentTime,
          0.01,
        ),
      this
    );
  }
  getDetune() {
    return this.detune;
  }
  getFilter() {
    return this.getFilters()[0];
  }
  setFilter(e) {
    return this.setFilters(e ? [e] : []);
  }
  setPlaybackRate(e) {
    if (this.hasPlaybackControl === !1) {
      console.warn("THREE.Audio: this Audio has no playback control.");
      return;
    }
    return (
      (this.playbackRate = e),
      this.isPlaying === !0 &&
        this.source.playbackRate.setTargetAtTime(
          this.playbackRate,
          this.context.currentTime,
          0.01,
        ),
      this
    );
  }
  getPlaybackRate() {
    return this.playbackRate;
  }
  onEnded() {
    ((this.isPlaying = !1), (this._progress = 0));
  }
  getLoop() {
    return this.hasPlaybackControl === !1
      ? (console.warn("THREE.Audio: this Audio has no playback control."), !1)
      : this.loop;
  }
  setLoop(e) {
    if (this.hasPlaybackControl === !1) {
      console.warn("THREE.Audio: this Audio has no playback control.");
      return;
    }
    return (
      (this.loop = e),
      this.isPlaying === !0 && (this.source.loop = this.loop),
      this
    );
  }
  setLoopStart(e) {
    return ((this.loopStart = e), this);
  }
  setLoopEnd(e) {
    return ((this.loopEnd = e), this);
  }
  getVolume() {
    return this.gain.gain.value;
  }
  setVolume(e) {
    return (
      this.gain.gain.setTargetAtTime(e, this.context.currentTime, 0.01),
      this
    );
  }
  copy(e, i) {
    return (
      super.copy(e, i),
      e.sourceType !== "buffer"
        ? (console.warn("THREE.Audio: Audio source type cannot be copied."),
          this)
        : ((this.autoplay = e.autoplay),
          (this.buffer = e.buffer),
          (this.detune = e.detune),
          (this.loop = e.loop),
          (this.loopStart = e.loopStart),
          (this.loopEnd = e.loopEnd),
          (this.offset = e.offset),
          (this.duration = e.duration),
          (this.playbackRate = e.playbackRate),
          (this.hasPlaybackControl = e.hasPlaybackControl),
          (this.sourceType = e.sourceType),
          (this.filters = e.filters.slice()),
          this)
    );
  }
  clone(e) {
    return new this.constructor(this.listener).copy(this, e);
  }
}
const _position = new Vector3(),
  _quaternion$5 = new Quaternion(),
  _scale = new Vector3(),
  _orientation = new Vector3();
class PositionalAudio extends Audio {
  constructor(e) {
    (super(e),
      (this.panner = this.context.createPanner()),
      (this.panner.panningModel = "HRTF"),
      this.panner.connect(this.gain));
  }
  connect() {
    return (super.connect(), this.panner.connect(this.gain), this);
  }
  disconnect() {
    return (super.disconnect(), this.panner.disconnect(this.gain), this);
  }
  getOutput() {
    return this.panner;
  }
  getRefDistance() {
    return this.panner.refDistance;
  }
  setRefDistance(e) {
    return ((this.panner.refDistance = e), this);
  }
  getRolloffFactor() {
    return this.panner.rolloffFactor;
  }
  setRolloffFactor(e) {
    return ((this.panner.rolloffFactor = e), this);
  }
  getDistanceModel() {
    return this.panner.distanceModel;
  }
  setDistanceModel(e) {
    return ((this.panner.distanceModel = e), this);
  }
  getMaxDistance() {
    return this.panner.maxDistance;
  }
  setMaxDistance(e) {
    return ((this.panner.maxDistance = e), this);
  }
  setDirectionalCone(e, i, s) {
    return (
      (this.panner.coneInnerAngle = e),
      (this.panner.coneOuterAngle = i),
      (this.panner.coneOuterGain = s),
      this
    );
  }
  updateMatrixWorld(e) {
    if (
      (super.updateMatrixWorld(e),
      this.hasPlaybackControl === !0 && this.isPlaying === !1)
    )
      return;
    (this.matrixWorld.decompose(_position, _quaternion$5, _scale),
      _orientation.set(0, 0, 1).applyQuaternion(_quaternion$5));
    const i = this.panner;
    if (i.positionX) {
      const s = this.context.currentTime + this.listener.timeDelta;
      (i.positionX.linearRampToValueAtTime(_position.x, s),
        i.positionY.linearRampToValueAtTime(_position.y, s),
        i.positionZ.linearRampToValueAtTime(_position.z, s),
        i.orientationX.linearRampToValueAtTime(_orientation.x, s),
        i.orientationY.linearRampToValueAtTime(_orientation.y, s),
        i.orientationZ.linearRampToValueAtTime(_orientation.z, s));
    } else
      (i.setPosition(_position.x, _position.y, _position.z),
        i.setOrientation(_orientation.x, _orientation.y, _orientation.z));
  }
}
class PropertyMixer {
  constructor(e, i, s) {
    ((this.binding = e), (this.valueSize = s));
    let a, o, l;
    switch (i) {
      case "quaternion":
        ((a = this._slerp),
          (o = this._slerpAdditive),
          (l = this._setAdditiveIdentityQuaternion),
          (this.buffer = new Float64Array(s * 6)),
          (this._workIndex = 5));
        break;
      case "string":
      case "bool":
        ((a = this._select),
          (o = this._select),
          (l = this._setAdditiveIdentityOther),
          (this.buffer = new Array(s * 5)));
        break;
      default:
        ((a = this._lerp),
          (o = this._lerpAdditive),
          (l = this._setAdditiveIdentityNumeric),
          (this.buffer = new Float64Array(s * 5)));
    }
    ((this._mixBufferRegion = a),
      (this._mixBufferRegionAdditive = o),
      (this._setIdentity = l),
      (this._origIndex = 3),
      (this._addIndex = 4),
      (this.cumulativeWeight = 0),
      (this.cumulativeWeightAdditive = 0),
      (this.useCount = 0),
      (this.referenceCount = 0));
  }
  accumulate(e, i) {
    const s = this.buffer,
      a = this.valueSize,
      o = e * a + a;
    let l = this.cumulativeWeight;
    if (l === 0) {
      for (let c = 0; c !== a; ++c) s[o + c] = s[c];
      l = i;
    } else {
      l += i;
      const c = i / l;
      this._mixBufferRegion(s, o, 0, c, a);
    }
    this.cumulativeWeight = l;
  }
  accumulateAdditive(e) {
    const i = this.buffer,
      s = this.valueSize,
      a = s * this._addIndex;
    (this.cumulativeWeightAdditive === 0 && this._setIdentity(),
      this._mixBufferRegionAdditive(i, a, 0, e, s),
      (this.cumulativeWeightAdditive += e));
  }
  apply(e) {
    const i = this.valueSize,
      s = this.buffer,
      a = e * i + i,
      o = this.cumulativeWeight,
      l = this.cumulativeWeightAdditive,
      c = this.binding;
    if (
      ((this.cumulativeWeight = 0), (this.cumulativeWeightAdditive = 0), o < 1)
    ) {
      const h = i * this._origIndex;
      this._mixBufferRegion(s, a, h, 1 - o, i);
    }
    l > 0 && this._mixBufferRegionAdditive(s, a, this._addIndex * i, 1, i);
    for (let h = i, d = i + i; h !== d; ++h)
      if (s[h] !== s[h + i]) {
        c.setValue(s, a);
        break;
      }
  }
  saveOriginalState() {
    const e = this.binding,
      i = this.buffer,
      s = this.valueSize,
      a = s * this._origIndex;
    e.getValue(i, a);
    for (let o = s, l = a; o !== l; ++o) i[o] = i[a + (o % s)];
    (this._setIdentity(),
      (this.cumulativeWeight = 0),
      (this.cumulativeWeightAdditive = 0));
  }
  restoreOriginalState() {
    const e = this.valueSize * 3;
    this.binding.setValue(this.buffer, e);
  }
  _setAdditiveIdentityNumeric() {
    const e = this._addIndex * this.valueSize,
      i = e + this.valueSize;
    for (let s = e; s < i; s++) this.buffer[s] = 0;
  }
  _setAdditiveIdentityQuaternion() {
    (this._setAdditiveIdentityNumeric(),
      (this.buffer[this._addIndex * this.valueSize + 3] = 1));
  }
  _setAdditiveIdentityOther() {
    const e = this._origIndex * this.valueSize,
      i = this._addIndex * this.valueSize;
    for (let s = 0; s < this.valueSize; s++)
      this.buffer[i + s] = this.buffer[e + s];
  }
  _select(e, i, s, a, o) {
    if (a >= 0.5) for (let l = 0; l !== o; ++l) e[i + l] = e[s + l];
  }
  _slerp(e, i, s, a) {
    Quaternion.slerpFlat(e, i, e, i, e, s, a);
  }
  _slerpAdditive(e, i, s, a, o) {
    const l = this._workIndex * o;
    (Quaternion.multiplyQuaternionsFlat(e, l, e, i, e, s),
      Quaternion.slerpFlat(e, i, e, i, e, l, a));
  }
  _lerp(e, i, s, a, o) {
    const l = 1 - a;
    for (let c = 0; c !== o; ++c) {
      const h = i + c;
      e[h] = e[h] * l + e[s + c] * a;
    }
  }
  _lerpAdditive(e, i, s, a, o) {
    for (let l = 0; l !== o; ++l) {
      const c = i + l;
      e[c] = e[c] + e[s + l] * a;
    }
  }
}
const _RESERVED_CHARS_RE = "\\[\\]\\.:\\/",
  _reservedRe = new RegExp("[" + _RESERVED_CHARS_RE + "]", "g"),
  _wordChar = "[^" + _RESERVED_CHARS_RE + "]",
  _wordCharOrDot = "[^" + _RESERVED_CHARS_RE.replace("\\.", "") + "]",
  _directoryRe = /((?:WC+[\/:])*)/.source.replace("WC", _wordChar),
  _nodeRe = /(WCOD+)?/.source.replace("WCOD", _wordCharOrDot),
  _objectRe = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", _wordChar),
  _propertyRe = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", _wordChar),
  _trackRe = new RegExp(
    "^" + _directoryRe + _nodeRe + _objectRe + _propertyRe + "$",
  ),
  _supportedObjectNames = ["material", "materials", "bones", "map"];
class Composite {
  constructor(e, i, s) {
    const a = s || PropertyBinding.parseTrackName(i);
    ((this._targetGroup = e), (this._bindings = e.subscribe_(i, a)));
  }
  getValue(e, i) {
    this.bind();
    const s = this._targetGroup.nCachedObjects_,
      a = this._bindings[s];
    a !== void 0 && a.getValue(e, i);
  }
  setValue(e, i) {
    const s = this._bindings;
    for (let a = this._targetGroup.nCachedObjects_, o = s.length; a !== o; ++a)
      s[a].setValue(e, i);
  }
  bind() {
    const e = this._bindings;
    for (let i = this._targetGroup.nCachedObjects_, s = e.length; i !== s; ++i)
      e[i].bind();
  }
  unbind() {
    const e = this._bindings;
    for (let i = this._targetGroup.nCachedObjects_, s = e.length; i !== s; ++i)
      e[i].unbind();
  }
}
class PropertyBinding {
  constructor(e, i, s) {
    ((this.path = i),
      (this.parsedPath = s || PropertyBinding.parseTrackName(i)),
      (this.node = PropertyBinding.findNode(e, this.parsedPath.nodeName)),
      (this.rootNode = e),
      (this.getValue = this._getValue_unbound),
      (this.setValue = this._setValue_unbound));
  }
  static create(e, i, s) {
    return e && e.isAnimationObjectGroup
      ? new PropertyBinding.Composite(e, i, s)
      : new PropertyBinding(e, i, s);
  }
  static sanitizeNodeName(e) {
    return e.replace(/\s/g, "_").replace(_reservedRe, "");
  }
  static parseTrackName(e) {
    const i = _trackRe.exec(e);
    if (i === null)
      throw new Error("PropertyBinding: Cannot parse trackName: " + e);
    const s = {
        nodeName: i[2],
        objectName: i[3],
        objectIndex: i[4],
        propertyName: i[5],
        propertyIndex: i[6],
      },
      a = s.nodeName && s.nodeName.lastIndexOf(".");
    if (a !== void 0 && a !== -1) {
      const o = s.nodeName.substring(a + 1);
      _supportedObjectNames.indexOf(o) !== -1 &&
        ((s.nodeName = s.nodeName.substring(0, a)), (s.objectName = o));
    }
    if (s.propertyName === null || s.propertyName.length === 0)
      throw new Error(
        "PropertyBinding: can not parse propertyName from trackName: " + e,
      );
    return s;
  }
  static findNode(e, i) {
    if (
      i === void 0 ||
      i === "" ||
      i === "." ||
      i === -1 ||
      i === e.name ||
      i === e.uuid
    )
      return e;
    if (e.skeleton) {
      const s = e.skeleton.getBoneByName(i);
      if (s !== void 0) return s;
    }
    if (e.children) {
      const s = function (o) {
          for (let l = 0; l < o.length; l++) {
            const c = o[l];
            if (c.name === i || c.uuid === i) return c;
            const h = s(c.children);
            if (h) return h;
          }
          return null;
        },
        a = s(e.children);
      if (a) return a;
    }
    return null;
  }
  _getValue_unavailable() {}
  _setValue_unavailable() {}
  _getValue_direct(e, i) {
    e[i] = this.targetObject[this.propertyName];
  }
  _getValue_array(e, i) {
    const s = this.resolvedProperty;
    for (let a = 0, o = s.length; a !== o; ++a) e[i++] = s[a];
  }
  _getValue_arrayElement(e, i) {
    e[i] = this.resolvedProperty[this.propertyIndex];
  }
  _getValue_toArray(e, i) {
    this.resolvedProperty.toArray(e, i);
  }
  _setValue_direct(e, i) {
    this.targetObject[this.propertyName] = e[i];
  }
  _setValue_direct_setNeedsUpdate(e, i) {
    ((this.targetObject[this.propertyName] = e[i]),
      (this.targetObject.needsUpdate = !0));
  }
  _setValue_direct_setMatrixWorldNeedsUpdate(e, i) {
    ((this.targetObject[this.propertyName] = e[i]),
      (this.targetObject.matrixWorldNeedsUpdate = !0));
  }
  _setValue_array(e, i) {
    const s = this.resolvedProperty;
    for (let a = 0, o = s.length; a !== o; ++a) s[a] = e[i++];
  }
  _setValue_array_setNeedsUpdate(e, i) {
    const s = this.resolvedProperty;
    for (let a = 0, o = s.length; a !== o; ++a) s[a] = e[i++];
    this.targetObject.needsUpdate = !0;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(e, i) {
    const s = this.resolvedProperty;
    for (let a = 0, o = s.length; a !== o; ++a) s[a] = e[i++];
    this.targetObject.matrixWorldNeedsUpdate = !0;
  }
  _setValue_arrayElement(e, i) {
    this.resolvedProperty[this.propertyIndex] = e[i];
  }
  _setValue_arrayElement_setNeedsUpdate(e, i) {
    ((this.resolvedProperty[this.propertyIndex] = e[i]),
      (this.targetObject.needsUpdate = !0));
  }
  _setValue_arrayElement_setMatrixWorldNeedsUpdate(e, i) {
    ((this.resolvedProperty[this.propertyIndex] = e[i]),
      (this.targetObject.matrixWorldNeedsUpdate = !0));
  }
  _setValue_fromArray(e, i) {
    this.resolvedProperty.fromArray(e, i);
  }
  _setValue_fromArray_setNeedsUpdate(e, i) {
    (this.resolvedProperty.fromArray(e, i),
      (this.targetObject.needsUpdate = !0));
  }
  _setValue_fromArray_setMatrixWorldNeedsUpdate(e, i) {
    (this.resolvedProperty.fromArray(e, i),
      (this.targetObject.matrixWorldNeedsUpdate = !0));
  }
  _getValue_unbound(e, i) {
    (this.bind(), this.getValue(e, i));
  }
  _setValue_unbound(e, i) {
    (this.bind(), this.setValue(e, i));
  }
  bind() {
    let e = this.node;
    const i = this.parsedPath,
      s = i.objectName,
      a = i.propertyName;
    let o = i.propertyIndex;
    if (
      (e ||
        ((e = PropertyBinding.findNode(this.rootNode, i.nodeName)),
        (this.node = e)),
      (this.getValue = this._getValue_unavailable),
      (this.setValue = this._setValue_unavailable),
      !e)
    ) {
      console.warn(
        "THREE.PropertyBinding: No target node found for track: " +
          this.path +
          ".",
      );
      return;
    }
    if (s) {
      let d = i.objectIndex;
      switch (s) {
        case "materials":
          if (!e.material) {
            console.error(
              "THREE.PropertyBinding: Can not bind to material as node does not have a material.",
              this,
            );
            return;
          }
          if (!e.material.materials) {
            console.error(
              "THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",
              this,
            );
            return;
          }
          e = e.material.materials;
          break;
        case "bones":
          if (!e.skeleton) {
            console.error(
              "THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",
              this,
            );
            return;
          }
          e = e.skeleton.bones;
          for (let p = 0; p < e.length; p++)
            if (e[p].name === d) {
              d = p;
              break;
            }
          break;
        case "map":
          if ("map" in e) {
            e = e.map;
            break;
          }
          if (!e.material) {
            console.error(
              "THREE.PropertyBinding: Can not bind to material as node does not have a material.",
              this,
            );
            return;
          }
          if (!e.material.map) {
            console.error(
              "THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",
              this,
            );
            return;
          }
          e = e.material.map;
          break;
        default:
          if (e[s] === void 0) {
            console.error(
              "THREE.PropertyBinding: Can not bind to objectName of node undefined.",
              this,
            );
            return;
          }
          e = e[s];
      }
      if (d !== void 0) {
        if (e[d] === void 0) {
          console.error(
            "THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",
            this,
            e,
          );
          return;
        }
        e = e[d];
      }
    }
    const l = e[a];
    if (l === void 0) {
      const d = i.nodeName;
      console.error(
        "THREE.PropertyBinding: Trying to update property for track: " +
          d +
          "." +
          a +
          " but it wasn't found.",
        e,
      );
      return;
    }
    let c = this.Versioning.None;
    ((this.targetObject = e),
      e.isMaterial === !0
        ? (c = this.Versioning.NeedsUpdate)
        : e.isObject3D === !0 && (c = this.Versioning.MatrixWorldNeedsUpdate));
    let h = this.BindingType.Direct;
    if (o !== void 0) {
      if (a === "morphTargetInfluences") {
        if (!e.geometry) {
          console.error(
            "THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",
            this,
          );
          return;
        }
        if (!e.geometry.morphAttributes) {
          console.error(
            "THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",
            this,
          );
          return;
        }
        e.morphTargetDictionary[o] !== void 0 &&
          (o = e.morphTargetDictionary[o]);
      }
      ((h = this.BindingType.ArrayElement),
        (this.resolvedProperty = l),
        (this.propertyIndex = o));
    } else
      l.fromArray !== void 0 && l.toArray !== void 0
        ? ((h = this.BindingType.HasFromToArray), (this.resolvedProperty = l))
        : Array.isArray(l)
          ? ((h = this.BindingType.EntireArray), (this.resolvedProperty = l))
          : (this.propertyName = a);
    ((this.getValue = this.GetterByBindingType[h]),
      (this.setValue = this.SetterByBindingTypeAndVersioning[h][c]));
  }
  unbind() {
    ((this.node = null),
      (this.getValue = this._getValue_unbound),
      (this.setValue = this._setValue_unbound));
  }
}
PropertyBinding.Composite = Composite;
PropertyBinding.prototype.BindingType = {
  Direct: 0,
  EntireArray: 1,
  ArrayElement: 2,
  HasFromToArray: 3,
};
PropertyBinding.prototype.Versioning = {
  None: 0,
  NeedsUpdate: 1,
  MatrixWorldNeedsUpdate: 2,
};
PropertyBinding.prototype.GetterByBindingType = [
  PropertyBinding.prototype._getValue_direct,
  PropertyBinding.prototype._getValue_array,
  PropertyBinding.prototype._getValue_arrayElement,
  PropertyBinding.prototype._getValue_toArray,
];
PropertyBinding.prototype.SetterByBindingTypeAndVersioning = [
  [
    PropertyBinding.prototype._setValue_direct,
    PropertyBinding.prototype._setValue_direct_setNeedsUpdate,
    PropertyBinding.prototype._setValue_direct_setMatrixWorldNeedsUpdate,
  ],
  [
    PropertyBinding.prototype._setValue_array,
    PropertyBinding.prototype._setValue_array_setNeedsUpdate,
    PropertyBinding.prototype._setValue_array_setMatrixWorldNeedsUpdate,
  ],
  [
    PropertyBinding.prototype._setValue_arrayElement,
    PropertyBinding.prototype._setValue_arrayElement_setNeedsUpdate,
    PropertyBinding.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate,
  ],
  [
    PropertyBinding.prototype._setValue_fromArray,
    PropertyBinding.prototype._setValue_fromArray_setNeedsUpdate,
    PropertyBinding.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate,
  ],
];
class AnimationAction {
  constructor(e, i, s = null, a = i.blendMode) {
    ((this._mixer = e),
      (this._clip = i),
      (this._localRoot = s),
      (this.blendMode = a));
    const o = i.tracks,
      l = o.length,
      c = new Array(l),
      h = { endingStart: ZeroCurvatureEnding, endingEnd: ZeroCurvatureEnding };
    for (let d = 0; d !== l; ++d) {
      const p = o[d].createInterpolant(null);
      ((c[d] = p), (p.settings = h));
    }
    ((this._interpolantSettings = h),
      (this._interpolants = c),
      (this._propertyBindings = new Array(l)),
      (this._cacheIndex = null),
      (this._byClipCacheIndex = null),
      (this._timeScaleInterpolant = null),
      (this._weightInterpolant = null),
      (this.loop = LoopRepeat),
      (this._loopCount = -1),
      (this._startTime = null),
      (this.time = 0),
      (this.timeScale = 1),
      (this._effectiveTimeScale = 1),
      (this.weight = 1),
      (this._effectiveWeight = 1),
      (this.repetitions = 1 / 0),
      (this.paused = !1),
      (this.enabled = !0),
      (this.clampWhenFinished = !1),
      (this.zeroSlopeAtStart = !0),
      (this.zeroSlopeAtEnd = !0));
  }
  play() {
    return (this._mixer._activateAction(this), this);
  }
  stop() {
    return (this._mixer._deactivateAction(this), this.reset());
  }
  reset() {
    return (
      (this.paused = !1),
      (this.enabled = !0),
      (this.time = 0),
      (this._loopCount = -1),
      (this._startTime = null),
      this.stopFading().stopWarping()
    );
  }
  isRunning() {
    return (
      this.enabled &&
      !this.paused &&
      this.timeScale !== 0 &&
      this._startTime === null &&
      this._mixer._isActiveAction(this)
    );
  }
  isScheduled() {
    return this._mixer._isActiveAction(this);
  }
  startAt(e) {
    return ((this._startTime = e), this);
  }
  setLoop(e, i) {
    return ((this.loop = e), (this.repetitions = i), this);
  }
  setEffectiveWeight(e) {
    return (
      (this.weight = e),
      (this._effectiveWeight = this.enabled ? e : 0),
      this.stopFading()
    );
  }
  getEffectiveWeight() {
    return this._effectiveWeight;
  }
  fadeIn(e) {
    return this._scheduleFading(e, 0, 1);
  }
  fadeOut(e) {
    return this._scheduleFading(e, 1, 0);
  }
  crossFadeFrom(e, i, s = !1) {
    if ((e.fadeOut(i), this.fadeIn(i), s === !0)) {
      const a = this._clip.duration,
        o = e._clip.duration,
        l = o / a,
        c = a / o;
      (e.warp(1, l, i), this.warp(c, 1, i));
    }
    return this;
  }
  crossFadeTo(e, i, s = !1) {
    return e.crossFadeFrom(this, i, s);
  }
  stopFading() {
    const e = this._weightInterpolant;
    return (
      e !== null &&
        ((this._weightInterpolant = null),
        this._mixer._takeBackControlInterpolant(e)),
      this
    );
  }
  setEffectiveTimeScale(e) {
    return (
      (this.timeScale = e),
      (this._effectiveTimeScale = this.paused ? 0 : e),
      this.stopWarping()
    );
  }
  getEffectiveTimeScale() {
    return this._effectiveTimeScale;
  }
  setDuration(e) {
    return ((this.timeScale = this._clip.duration / e), this.stopWarping());
  }
  syncWith(e) {
    return (
      (this.time = e.time),
      (this.timeScale = e.timeScale),
      this.stopWarping()
    );
  }
  halt(e) {
    return this.warp(this._effectiveTimeScale, 0, e);
  }
  warp(e, i, s) {
    const a = this._mixer,
      o = a.time,
      l = this.timeScale;
    let c = this._timeScaleInterpolant;
    c === null &&
      ((c = a._lendControlInterpolant()), (this._timeScaleInterpolant = c));
    const h = c.parameterPositions,
      d = c.sampleValues;
    return ((h[0] = o), (h[1] = o + s), (d[0] = e / l), (d[1] = i / l), this);
  }
  stopWarping() {
    const e = this._timeScaleInterpolant;
    return (
      e !== null &&
        ((this._timeScaleInterpolant = null),
        this._mixer._takeBackControlInterpolant(e)),
      this
    );
  }
  getMixer() {
    return this._mixer;
  }
  getClip() {
    return this._clip;
  }
  getRoot() {
    return this._localRoot || this._mixer._root;
  }
  _update(e, i, s, a) {
    if (!this.enabled) {
      this._updateWeight(e);
      return;
    }
    const o = this._startTime;
    if (o !== null) {
      const h = (e - o) * s;
      h < 0 || s === 0 ? (i = 0) : ((this._startTime = null), (i = s * h));
    }
    i *= this._updateTimeScale(e);
    const l = this._updateTime(i),
      c = this._updateWeight(e);
    if (c > 0) {
      const h = this._interpolants,
        d = this._propertyBindings;
      switch (this.blendMode) {
        case AdditiveAnimationBlendMode:
          for (let p = 0, f = h.length; p !== f; ++p)
            (h[p].evaluate(l), d[p].accumulateAdditive(c));
          break;
        case NormalAnimationBlendMode:
        default:
          for (let p = 0, f = h.length; p !== f; ++p)
            (h[p].evaluate(l), d[p].accumulate(a, c));
      }
    }
  }
  _updateWeight(e) {
    let i = 0;
    if (this.enabled) {
      i = this.weight;
      const s = this._weightInterpolant;
      if (s !== null) {
        const a = s.evaluate(e)[0];
        ((i *= a),
          e > s.parameterPositions[1] &&
            (this.stopFading(), a === 0 && (this.enabled = !1)));
      }
    }
    return ((this._effectiveWeight = i), i);
  }
  _updateTimeScale(e) {
    let i = 0;
    if (!this.paused) {
      i = this.timeScale;
      const s = this._timeScaleInterpolant;
      if (s !== null) {
        const a = s.evaluate(e)[0];
        ((i *= a),
          e > s.parameterPositions[1] &&
            (this.stopWarping(),
            i === 0 ? (this.paused = !0) : (this.timeScale = i)));
      }
    }
    return ((this._effectiveTimeScale = i), i);
  }
  _updateTime(e) {
    const i = this._clip.duration,
      s = this.loop;
    let a = this.time + e,
      o = this._loopCount;
    const l = s === LoopPingPong;
    if (e === 0) return o === -1 ? a : l && (o & 1) === 1 ? i - a : a;
    if (s === LoopOnce) {
      o === -1 && ((this._loopCount = 0), this._setEndings(!0, !0, !1));
      e: {
        if (a >= i) a = i;
        else if (a < 0) a = 0;
        else {
          this.time = a;
          break e;
        }
        (this.clampWhenFinished ? (this.paused = !0) : (this.enabled = !1),
          (this.time = a),
          this._mixer.dispatchEvent({
            type: "finished",
            action: this,
            direction: e < 0 ? -1 : 1,
          }));
      }
    } else {
      if (
        (o === -1 &&
          (e >= 0
            ? ((o = 0), this._setEndings(!0, this.repetitions === 0, l))
            : this._setEndings(this.repetitions === 0, !0, l)),
        a >= i || a < 0)
      ) {
        const c = Math.floor(a / i);
        ((a -= i * c), (o += Math.abs(c)));
        const h = this.repetitions - o;
        if (h <= 0)
          (this.clampWhenFinished ? (this.paused = !0) : (this.enabled = !1),
            (a = e > 0 ? i : 0),
            (this.time = a),
            this._mixer.dispatchEvent({
              type: "finished",
              action: this,
              direction: e > 0 ? 1 : -1,
            }));
        else {
          if (h === 1) {
            const d = e < 0;
            this._setEndings(d, !d, l);
          } else this._setEndings(!1, !1, l);
          ((this._loopCount = o),
            (this.time = a),
            this._mixer.dispatchEvent({
              type: "loop",
              action: this,
              loopDelta: c,
            }));
        }
      } else this.time = a;
      if (l && (o & 1) === 1) return i - a;
    }
    return a;
  }
  _setEndings(e, i, s) {
    const a = this._interpolantSettings;
    s
      ? ((a.endingStart = ZeroSlopeEnding), (a.endingEnd = ZeroSlopeEnding))
      : (e
          ? (a.endingStart = this.zeroSlopeAtStart
              ? ZeroSlopeEnding
              : ZeroCurvatureEnding)
          : (a.endingStart = WrapAroundEnding),
        i
          ? (a.endingEnd = this.zeroSlopeAtEnd
              ? ZeroSlopeEnding
              : ZeroCurvatureEnding)
          : (a.endingEnd = WrapAroundEnding));
  }
  _scheduleFading(e, i, s) {
    const a = this._mixer,
      o = a.time;
    let l = this._weightInterpolant;
    l === null &&
      ((l = a._lendControlInterpolant()), (this._weightInterpolant = l));
    const c = l.parameterPositions,
      h = l.sampleValues;
    return ((c[0] = o), (h[0] = i), (c[1] = o + e), (h[1] = s), this);
  }
}
const _controlInterpolantsResultBuffer = new Float32Array(1);
class AnimationMixer extends EventDispatcher {
  constructor(e) {
    (super(),
      (this._root = e),
      this._initMemoryManager(),
      (this._accuIndex = 0),
      (this.time = 0),
      (this.timeScale = 1));
  }
  _bindAction(e, i) {
    const s = e._localRoot || this._root,
      a = e._clip.tracks,
      o = a.length,
      l = e._propertyBindings,
      c = e._interpolants,
      h = s.uuid,
      d = this._bindingsByRootAndName;
    let p = d[h];
    p === void 0 && ((p = {}), (d[h] = p));
    for (let f = 0; f !== o; ++f) {
      const _ = a[f],
        x = _.name;
      let b = p[x];
      if (b !== void 0) (++b.referenceCount, (l[f] = b));
      else {
        if (((b = l[f]), b !== void 0)) {
          b._cacheIndex === null &&
            (++b.referenceCount, this._addInactiveBinding(b, h, x));
          continue;
        }
        const T = i && i._propertyBindings[f].binding.parsedPath;
        ((b = new PropertyMixer(
          PropertyBinding.create(s, x, T),
          _.ValueTypeName,
          _.getValueSize(),
        )),
          ++b.referenceCount,
          this._addInactiveBinding(b, h, x),
          (l[f] = b));
      }
      c[f].resultBuffer = b.buffer;
    }
  }
  _activateAction(e) {
    if (!this._isActiveAction(e)) {
      if (e._cacheIndex === null) {
        const s = (e._localRoot || this._root).uuid,
          a = e._clip.uuid,
          o = this._actionsByClip[a];
        (this._bindAction(e, o && o.knownActions[0]),
          this._addInactiveAction(e, a, s));
      }
      const i = e._propertyBindings;
      for (let s = 0, a = i.length; s !== a; ++s) {
        const o = i[s];
        o.useCount++ === 0 && (this._lendBinding(o), o.saveOriginalState());
      }
      this._lendAction(e);
    }
  }
  _deactivateAction(e) {
    if (this._isActiveAction(e)) {
      const i = e._propertyBindings;
      for (let s = 0, a = i.length; s !== a; ++s) {
        const o = i[s];
        --o.useCount === 0 &&
          (o.restoreOriginalState(), this._takeBackBinding(o));
      }
      this._takeBackAction(e);
    }
  }
  _initMemoryManager() {
    ((this._actions = []),
      (this._nActiveActions = 0),
      (this._actionsByClip = {}),
      (this._bindings = []),
      (this._nActiveBindings = 0),
      (this._bindingsByRootAndName = {}),
      (this._controlInterpolants = []),
      (this._nActiveControlInterpolants = 0));
    const e = this;
    this.stats = {
      actions: {
        get total() {
          return e._actions.length;
        },
        get inUse() {
          return e._nActiveActions;
        },
      },
      bindings: {
        get total() {
          return e._bindings.length;
        },
        get inUse() {
          return e._nActiveBindings;
        },
      },
      controlInterpolants: {
        get total() {
          return e._controlInterpolants.length;
        },
        get inUse() {
          return e._nActiveControlInterpolants;
        },
      },
    };
  }
  _isActiveAction(e) {
    const i = e._cacheIndex;
    return i !== null && i < this._nActiveActions;
  }
  _addInactiveAction(e, i, s) {
    const a = this._actions,
      o = this._actionsByClip;
    let l = o[i];
    if (l === void 0)
      ((l = { knownActions: [e], actionByRoot: {} }),
        (e._byClipCacheIndex = 0),
        (o[i] = l));
    else {
      const c = l.knownActions;
      ((e._byClipCacheIndex = c.length), c.push(e));
    }
    ((e._cacheIndex = a.length), a.push(e), (l.actionByRoot[s] = e));
  }
  _removeInactiveAction(e) {
    const i = this._actions,
      s = i[i.length - 1],
      a = e._cacheIndex;
    ((s._cacheIndex = a), (i[a] = s), i.pop(), (e._cacheIndex = null));
    const o = e._clip.uuid,
      l = this._actionsByClip,
      c = l[o],
      h = c.knownActions,
      d = h[h.length - 1],
      p = e._byClipCacheIndex;
    ((d._byClipCacheIndex = p),
      (h[p] = d),
      h.pop(),
      (e._byClipCacheIndex = null));
    const f = c.actionByRoot,
      _ = (e._localRoot || this._root).uuid;
    (delete f[_],
      h.length === 0 && delete l[o],
      this._removeInactiveBindingsForAction(e));
  }
  _removeInactiveBindingsForAction(e) {
    const i = e._propertyBindings;
    for (let s = 0, a = i.length; s !== a; ++s) {
      const o = i[s];
      --o.referenceCount === 0 && this._removeInactiveBinding(o);
    }
  }
  _lendAction(e) {
    const i = this._actions,
      s = e._cacheIndex,
      a = this._nActiveActions++,
      o = i[a];
    ((e._cacheIndex = a), (i[a] = e), (o._cacheIndex = s), (i[s] = o));
  }
  _takeBackAction(e) {
    const i = this._actions,
      s = e._cacheIndex,
      a = --this._nActiveActions,
      o = i[a];
    ((e._cacheIndex = a), (i[a] = e), (o._cacheIndex = s), (i[s] = o));
  }
  _addInactiveBinding(e, i, s) {
    const a = this._bindingsByRootAndName,
      o = this._bindings;
    let l = a[i];
    (l === void 0 && ((l = {}), (a[i] = l)),
      (l[s] = e),
      (e._cacheIndex = o.length),
      o.push(e));
  }
  _removeInactiveBinding(e) {
    const i = this._bindings,
      s = e.binding,
      a = s.rootNode.uuid,
      o = s.path,
      l = this._bindingsByRootAndName,
      c = l[a],
      h = i[i.length - 1],
      d = e._cacheIndex;
    ((h._cacheIndex = d),
      (i[d] = h),
      i.pop(),
      delete c[o],
      Object.keys(c).length === 0 && delete l[a]);
  }
  _lendBinding(e) {
    const i = this._bindings,
      s = e._cacheIndex,
      a = this._nActiveBindings++,
      o = i[a];
    ((e._cacheIndex = a), (i[a] = e), (o._cacheIndex = s), (i[s] = o));
  }
  _takeBackBinding(e) {
    const i = this._bindings,
      s = e._cacheIndex,
      a = --this._nActiveBindings,
      o = i[a];
    ((e._cacheIndex = a), (i[a] = e), (o._cacheIndex = s), (i[s] = o));
  }
  _lendControlInterpolant() {
    const e = this._controlInterpolants,
      i = this._nActiveControlInterpolants++;
    let s = e[i];
    return (
      s === void 0 &&
        ((s = new LinearInterpolant(
          new Float32Array(2),
          new Float32Array(2),
          1,
          _controlInterpolantsResultBuffer,
        )),
        (s.__cacheIndex = i),
        (e[i] = s)),
      s
    );
  }
  _takeBackControlInterpolant(e) {
    const i = this._controlInterpolants,
      s = e.__cacheIndex,
      a = --this._nActiveControlInterpolants,
      o = i[a];
    ((e.__cacheIndex = a), (i[a] = e), (o.__cacheIndex = s), (i[s] = o));
  }
  clipAction(e, i, s) {
    const a = i || this._root,
      o = a.uuid;
    let l = typeof e == "string" ? AnimationClip.findByName(a, e) : e;
    const c = l !== null ? l.uuid : e,
      h = this._actionsByClip[c];
    let d = null;
    if (
      (s === void 0 &&
        (l !== null ? (s = l.blendMode) : (s = NormalAnimationBlendMode)),
      h !== void 0)
    ) {
      const f = h.actionByRoot[o];
      if (f !== void 0 && f.blendMode === s) return f;
      ((d = h.knownActions[0]), l === null && (l = d._clip));
    }
    if (l === null) return null;
    const p = new AnimationAction(this, l, i, s);
    return (this._bindAction(p, d), this._addInactiveAction(p, c, o), p);
  }
  existingAction(e, i) {
    const s = i || this._root,
      a = s.uuid,
      o = typeof e == "string" ? AnimationClip.findByName(s, e) : e,
      l = o ? o.uuid : e,
      c = this._actionsByClip[l];
    return (c !== void 0 && c.actionByRoot[a]) || null;
  }
  stopAllAction() {
    const e = this._actions,
      i = this._nActiveActions;
    for (let s = i - 1; s >= 0; --s) e[s].stop();
    return this;
  }
  update(e) {
    e *= this.timeScale;
    const i = this._actions,
      s = this._nActiveActions,
      a = (this.time += e),
      o = Math.sign(e),
      l = (this._accuIndex ^= 1);
    for (let d = 0; d !== s; ++d) i[d]._update(a, e, o, l);
    const c = this._bindings,
      h = this._nActiveBindings;
    for (let d = 0; d !== h; ++d) c[d].apply(l);
    return this;
  }
  setTime(e) {
    this.time = 0;
    for (let i = 0; i < this._actions.length; i++) this._actions[i].time = 0;
    return this.update(e);
  }
  getRoot() {
    return this._root;
  }
  uncacheClip(e) {
    const i = this._actions,
      s = e.uuid,
      a = this._actionsByClip,
      o = a[s];
    if (o !== void 0) {
      const l = o.knownActions;
      for (let c = 0, h = l.length; c !== h; ++c) {
        const d = l[c];
        this._deactivateAction(d);
        const p = d._cacheIndex,
          f = i[i.length - 1];
        ((d._cacheIndex = null),
          (d._byClipCacheIndex = null),
          (f._cacheIndex = p),
          (i[p] = f),
          i.pop(),
          this._removeInactiveBindingsForAction(d));
      }
      delete a[s];
    }
  }
  uncacheRoot(e) {
    const i = e.uuid,
      s = this._actionsByClip;
    for (const l in s) {
      const c = s[l].actionByRoot,
        h = c[i];
      h !== void 0 &&
        (this._deactivateAction(h), this._removeInactiveAction(h));
    }
    const a = this._bindingsByRootAndName,
      o = a[i];
    if (o !== void 0)
      for (const l in o) {
        const c = o[l];
        (c.restoreOriginalState(), this._removeInactiveBinding(c));
      }
  }
  uncacheAction(e, i) {
    const s = this.existingAction(e, i);
    s !== null && (this._deactivateAction(s), this._removeInactiveAction(s));
  }
}
class Uniform {
  constructor(e) {
    this.value = e;
  }
  clone() {
    return new Uniform(
      this.value.clone === void 0 ? this.value : this.value.clone(),
    );
  }
}
let _id$3 = 0;
class UniformsGroup extends EventDispatcher {
  constructor() {
    (super(),
      (this.isUniformsGroup = !0),
      Object.defineProperty(this, "id", { value: _id$3++ }),
      (this.name = ""),
      (this.usage = StaticDrawUsage),
      (this.uniforms = []));
  }
  add(e) {
    return (this.uniforms.push(e), this);
  }
  remove(e) {
    const i = this.uniforms.indexOf(e);
    return (i !== -1 && this.uniforms.splice(i, 1), this);
  }
  setName(e) {
    return ((this.name = e), this);
  }
  setUsage(e) {
    return ((this.usage = e), this);
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  copy(e) {
    ((this.name = e.name), (this.usage = e.usage));
    const i = e.uniforms;
    this.uniforms.length = 0;
    for (let s = 0, a = i.length; s < a; s++) {
      const o = Array.isArray(i[s]) ? i[s] : [i[s]];
      for (let l = 0; l < o.length; l++) this.uniforms.push(o[l].clone());
    }
    return this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const _matrix$3 = new Matrix4();
class Raycaster {
  constructor(e, i, s = 0, a = 1 / 0) {
    ((this.ray = new Ray(e, i)),
      (this.near = s),
      (this.far = a),
      (this.camera = null),
      (this.layers = new Layers()),
      (this.params = {
        Mesh: {},
        Line: { threshold: 1 },
        LOD: {},
        Points: { threshold: 1 },
        Sprite: {},
      }));
  }
  set(e, i) {
    this.ray.set(e, i);
  }
  setFromCamera(e, i) {
    i.isPerspectiveCamera
      ? (this.ray.origin.setFromMatrixPosition(i.matrixWorld),
        this.ray.direction
          .set(e.x, e.y, 0.5)
          .unproject(i)
          .sub(this.ray.origin)
          .normalize(),
        (this.camera = i))
      : i.isOrthographicCamera
        ? (this.ray.origin
            .set(e.x, e.y, (i.near + i.far) / (i.near - i.far))
            .unproject(i),
          this.ray.direction.set(0, 0, -1).transformDirection(i.matrixWorld),
          (this.camera = i))
        : console.error("THREE.Raycaster: Unsupported camera type: " + i.type);
  }
  setFromXRController(e) {
    return (
      _matrix$3.identity().extractRotation(e.matrixWorld),
      this.ray.origin.setFromMatrixPosition(e.matrixWorld),
      this.ray.direction.set(0, 0, -1).applyMatrix4(_matrix$3),
      this
    );
  }
  intersectObject(e, i = !0, s = []) {
    return (intersect(e, this, s, i), s.sort(ascSort), s);
  }
  intersectObjects(e, i = !0, s = []) {
    for (let a = 0, o = e.length; a < o; a++) intersect(e[a], this, s, i);
    return (s.sort(ascSort), s);
  }
}
function ascSort(r, e) {
  return r.distance - e.distance;
}
function intersect(r, e, i, s) {
  let a = !0;
  if (
    (r.layers.test(e.layers) && r.raycast(e, i) === !1 && (a = !1),
    a === !0 && s === !0)
  ) {
    const o = r.children;
    for (let l = 0, c = o.length; l < c; l++) intersect(o[l], e, i, !0);
  }
}
class Spherical {
  constructor(e = 1, i = 0, s = 0) {
    ((this.radius = e), (this.phi = i), (this.theta = s));
  }
  set(e, i, s) {
    return ((this.radius = e), (this.phi = i), (this.theta = s), this);
  }
  copy(e) {
    return (
      (this.radius = e.radius),
      (this.phi = e.phi),
      (this.theta = e.theta),
      this
    );
  }
  makeSafe() {
    return ((this.phi = clamp(this.phi, 1e-6, Math.PI - 1e-6)), this);
  }
  setFromVector3(e) {
    return this.setFromCartesianCoords(e.x, e.y, e.z);
  }
  setFromCartesianCoords(e, i, s) {
    return (
      (this.radius = Math.sqrt(e * e + i * i + s * s)),
      this.radius === 0
        ? ((this.theta = 0), (this.phi = 0))
        : ((this.theta = Math.atan2(e, s)),
          (this.phi = Math.acos(clamp(i / this.radius, -1, 1)))),
      this
    );
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const _vector$4 = new Vector2();
class Box2 {
  constructor(e = new Vector2(1 / 0, 1 / 0), i = new Vector2(-1 / 0, -1 / 0)) {
    ((this.isBox2 = !0), (this.min = e), (this.max = i));
  }
  set(e, i) {
    return (this.min.copy(e), this.max.copy(i), this);
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let i = 0, s = e.length; i < s; i++) this.expandByPoint(e[i]);
    return this;
  }
  setFromCenterAndSize(e, i) {
    const s = _vector$4.copy(i).multiplyScalar(0.5);
    return (this.min.copy(e).sub(s), this.max.copy(e).add(s), this);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return (this.min.copy(e.min), this.max.copy(e.max), this);
  }
  makeEmpty() {
    return (
      (this.min.x = this.min.y = 1 / 0),
      (this.max.x = this.max.y = -1 / 0),
      this
    );
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y;
  }
  getCenter(e) {
    return this.isEmpty()
      ? e.set(0, 0)
      : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0) : e.subVectors(this.max, this.min);
  }
  expandByPoint(e) {
    return (this.min.min(e), this.max.max(e), this);
  }
  expandByVector(e) {
    return (this.min.sub(e), this.max.add(e), this);
  }
  expandByScalar(e) {
    return (this.min.addScalar(-e), this.max.addScalar(e), this);
  }
  containsPoint(e) {
    return (
      e.x >= this.min.x &&
      e.x <= this.max.x &&
      e.y >= this.min.y &&
      e.y <= this.max.y
    );
  }
  containsBox(e) {
    return (
      this.min.x <= e.min.x &&
      e.max.x <= this.max.x &&
      this.min.y <= e.min.y &&
      e.max.y <= this.max.y
    );
  }
  getParameter(e, i) {
    return i.set(
      (e.x - this.min.x) / (this.max.x - this.min.x),
      (e.y - this.min.y) / (this.max.y - this.min.y),
    );
  }
  intersectsBox(e) {
    return (
      e.max.x >= this.min.x &&
      e.min.x <= this.max.x &&
      e.max.y >= this.min.y &&
      e.min.y <= this.max.y
    );
  }
  clampPoint(e, i) {
    return i.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, _vector$4).distanceTo(e);
  }
  intersect(e) {
    return (
      this.min.max(e.min),
      this.max.min(e.max),
      this.isEmpty() && this.makeEmpty(),
      this
    );
  }
  union(e) {
    return (this.min.min(e.min), this.max.max(e.max), this);
  }
  translate(e) {
    return (this.min.add(e), this.max.add(e), this);
  }
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
}
const _startP = new Vector3(),
  _startEnd = new Vector3(),
  _d1 = new Vector3(),
  _d2 = new Vector3(),
  _r = new Vector3(),
  _c1 = new Vector3(),
  _c2 = new Vector3();
class Line3 {
  constructor(e = new Vector3(), i = new Vector3()) {
    ((this.start = e), (this.end = i));
  }
  set(e, i) {
    return (this.start.copy(e), this.end.copy(i), this);
  }
  copy(e) {
    return (this.start.copy(e.start), this.end.copy(e.end), this);
  }
  getCenter(e) {
    return e.addVectors(this.start, this.end).multiplyScalar(0.5);
  }
  delta(e) {
    return e.subVectors(this.end, this.start);
  }
  distanceSq() {
    return this.start.distanceToSquared(this.end);
  }
  distance() {
    return this.start.distanceTo(this.end);
  }
  at(e, i) {
    return this.delta(i).multiplyScalar(e).add(this.start);
  }
  closestPointToPointParameter(e, i) {
    (_startP.subVectors(e, this.start),
      _startEnd.subVectors(this.end, this.start));
    const s = _startEnd.dot(_startEnd);
    let o = _startEnd.dot(_startP) / s;
    return (i && (o = clamp(o, 0, 1)), o);
  }
  closestPointToPoint(e, i, s) {
    const a = this.closestPointToPointParameter(e, i);
    return this.delta(s).multiplyScalar(a).add(this.start);
  }
  distanceSqToLine3(e, i = _c1, s = _c2) {
    const a = 10000000000000001e-32;
    let o, l;
    const c = this.start,
      h = e.start,
      d = this.end,
      p = e.end;
    (_d1.subVectors(d, c), _d2.subVectors(p, h), _r.subVectors(c, h));
    const f = _d1.dot(_d1),
      _ = _d2.dot(_d2),
      x = _d2.dot(_r);
    if (f <= a && _ <= a) return (i.copy(c), s.copy(h), i.sub(s), i.dot(i));
    if (f <= a) ((o = 0), (l = x / _), (l = clamp(l, 0, 1)));
    else {
      const b = _d1.dot(_r);
      if (_ <= a) ((l = 0), (o = clamp(-b / f, 0, 1)));
      else {
        const T = _d1.dot(_d2),
          M = f * _ - T * T;
        (M !== 0 ? (o = clamp((T * x - b * _) / M, 0, 1)) : (o = 0),
          (l = (T * o + x) / _),
          l < 0
            ? ((l = 0), (o = clamp(-b / f, 0, 1)))
            : l > 1 && ((l = 1), (o = clamp((T - b) / f, 0, 1))));
      }
    }
    return (
      i.copy(c).add(_d1.multiplyScalar(o)),
      s.copy(h).add(_d2.multiplyScalar(l)),
      i.sub(s),
      i.dot(i)
    );
  }
  applyMatrix4(e) {
    return (this.start.applyMatrix4(e), this.end.applyMatrix4(e), this);
  }
  equals(e) {
    return e.start.equals(this.start) && e.end.equals(this.end);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class ShapePath {
  constructor() {
    ((this.type = "ShapePath"),
      (this.color = new Color()),
      (this.subPaths = []),
      (this.currentPath = null));
  }
  moveTo(e, i) {
    return (
      (this.currentPath = new Path()),
      this.subPaths.push(this.currentPath),
      this.currentPath.moveTo(e, i),
      this
    );
  }
  lineTo(e, i) {
    return (this.currentPath.lineTo(e, i), this);
  }
  quadraticCurveTo(e, i, s, a) {
    return (this.currentPath.quadraticCurveTo(e, i, s, a), this);
  }
  bezierCurveTo(e, i, s, a, o, l) {
    return (this.currentPath.bezierCurveTo(e, i, s, a, o, l), this);
  }
  splineThru(e) {
    return (this.currentPath.splineThru(e), this);
  }
  toShapes(e) {
    function i(w) {
      const D = [];
      for (let R = 0, P = w.length; R < P; R++) {
        const U = w[R],
          O = new Shape();
        ((O.curves = U.curves), D.push(O));
      }
      return D;
    }
    function s(w, D) {
      const R = D.length;
      let P = !1;
      for (let U = R - 1, O = 0; O < R; U = O++) {
        let N = D[U],
          H = D[O],
          F = H.x - N.x,
          k = H.y - N.y;
        if (Math.abs(k) > Number.EPSILON) {
          if (
            (k < 0 && ((N = D[O]), (F = -F), (H = D[U]), (k = -k)),
            w.y < N.y || w.y > H.y)
          )
            continue;
          if (w.y === N.y) {
            if (w.x === N.x) return !0;
          } else {
            const W = k * (w.x - N.x) - F * (w.y - N.y);
            if (W === 0) return !0;
            if (W < 0) continue;
            P = !P;
          }
        } else {
          if (w.y !== N.y) continue;
          if ((H.x <= w.x && w.x <= N.x) || (N.x <= w.x && w.x <= H.x))
            return !0;
        }
      }
      return P;
    }
    const a = ShapeUtils.isClockWise,
      o = this.subPaths;
    if (o.length === 0) return [];
    let l, c, h;
    const d = [];
    if (o.length === 1)
      return (
        (c = o[0]),
        (h = new Shape()),
        (h.curves = c.curves),
        d.push(h),
        d
      );
    let p = !a(o[0].getPoints());
    p = e ? !p : p;
    const f = [],
      _ = [];
    let x = [],
      b = 0,
      T;
    ((_[b] = void 0), (x[b] = []));
    for (let w = 0, D = o.length; w < D; w++)
      ((c = o[w]),
        (T = c.getPoints()),
        (l = a(T)),
        (l = e ? !l : l),
        l
          ? (!p && _[b] && b++,
            (_[b] = { s: new Shape(), p: T }),
            (_[b].s.curves = c.curves),
            p && b++,
            (x[b] = []))
          : x[b].push({ h: c, p: T[0] }));
    if (!_[0]) return i(o);
    if (_.length > 1) {
      let w = !1,
        D = 0;
      for (let R = 0, P = _.length; R < P; R++) f[R] = [];
      for (let R = 0, P = _.length; R < P; R++) {
        const U = x[R];
        for (let O = 0; O < U.length; O++) {
          const N = U[O];
          let H = !0;
          for (let F = 0; F < _.length; F++)
            s(N.p, _[F].p) &&
              (R !== F && D++, H ? ((H = !1), f[F].push(N)) : (w = !0));
          H && f[R].push(N);
        }
      }
      D > 0 && w === !1 && (x = f);
    }
    let M;
    for (let w = 0, D = _.length; w < D; w++) {
      ((h = _[w].s), d.push(h), (M = x[w]));
      for (let R = 0, P = M.length; R < P; R++) h.holes.push(M[R].h);
    }
    return d;
  }
}
function getByteLength(r, e, i, s) {
  const a = getTextureTypeByteLength(s);
  switch (i) {
    case AlphaFormat:
      return r * e;
    case RedFormat:
      return ((r * e) / a.components) * a.byteLength;
    case RedIntegerFormat:
      return ((r * e) / a.components) * a.byteLength;
    case RGFormat:
      return ((r * e * 2) / a.components) * a.byteLength;
    case RGIntegerFormat:
      return ((r * e * 2) / a.components) * a.byteLength;
    case RGBFormat:
      return ((r * e * 3) / a.components) * a.byteLength;
    case RGBAFormat:
      return ((r * e * 4) / a.components) * a.byteLength;
    case RGBAIntegerFormat:
      return ((r * e * 4) / a.components) * a.byteLength;
    case RGB_S3TC_DXT1_Format:
    case RGBA_S3TC_DXT1_Format:
      return Math.floor((r + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case RGBA_S3TC_DXT3_Format:
    case RGBA_S3TC_DXT5_Format:
      return Math.floor((r + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case RGB_PVRTC_2BPPV1_Format:
    case RGBA_PVRTC_2BPPV1_Format:
      return (Math.max(r, 16) * Math.max(e, 8)) / 4;
    case RGB_PVRTC_4BPPV1_Format:
    case RGBA_PVRTC_4BPPV1_Format:
      return (Math.max(r, 8) * Math.max(e, 8)) / 2;
    case RGB_ETC1_Format:
    case RGB_ETC2_Format:
      return Math.floor((r + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case RGBA_ETC2_EAC_Format:
      return Math.floor((r + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case RGBA_ASTC_4x4_Format:
      return Math.floor((r + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case RGBA_ASTC_5x4_Format:
      return Math.floor((r + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case RGBA_ASTC_5x5_Format:
      return Math.floor((r + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case RGBA_ASTC_6x5_Format:
      return Math.floor((r + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case RGBA_ASTC_6x6_Format:
      return Math.floor((r + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case RGBA_ASTC_8x5_Format:
      return Math.floor((r + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case RGBA_ASTC_8x6_Format:
      return Math.floor((r + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case RGBA_ASTC_8x8_Format:
      return Math.floor((r + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case RGBA_ASTC_10x5_Format:
      return Math.floor((r + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case RGBA_ASTC_10x6_Format:
      return Math.floor((r + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case RGBA_ASTC_10x8_Format:
      return Math.floor((r + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case RGBA_ASTC_10x10_Format:
      return Math.floor((r + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case RGBA_ASTC_12x10_Format:
      return Math.floor((r + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case RGBA_ASTC_12x12_Format:
      return Math.floor((r + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case RGBA_BPTC_Format:
    case RGB_BPTC_SIGNED_Format:
    case RGB_BPTC_UNSIGNED_Format:
      return Math.ceil(r / 4) * Math.ceil(e / 4) * 16;
    case RED_RGTC1_Format:
    case SIGNED_RED_RGTC1_Format:
      return Math.ceil(r / 4) * Math.ceil(e / 4) * 8;
    case RED_GREEN_RGTC2_Format:
    case SIGNED_RED_GREEN_RGTC2_Format:
      return Math.ceil(r / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${i} format.`);
}
function getTextureTypeByteLength(r) {
  switch (r) {
    case UnsignedByteType:
    case ByteType:
      return { byteLength: 1, components: 1 };
    case UnsignedShortType:
    case ShortType:
    case HalfFloatType:
      return { byteLength: 2, components: 1 };
    case UnsignedShort4444Type:
    case UnsignedShort5551Type:
      return { byteLength: 2, components: 4 };
    case UnsignedIntType:
    case IntType:
    case FloatType:
      return { byteLength: 4, components: 1 };
    case UnsignedInt5999Type:
    case UnsignedInt101111Type:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${r}.`);
}
typeof __THREE_DEVTOOLS__ < "u" &&
  __THREE_DEVTOOLS__.dispatchEvent(
    new CustomEvent("register", { detail: { revision: REVISION } }),
  );
typeof window < "u" &&
  (window.__THREE__
    ? console.warn("WARNING: Multiple instances of Three.js being imported.")
    : (window.__THREE__ = REVISION));
function WebGLAnimation() {
  let r = null,
    e = !1,
    i = null,
    s = null;
  function a(o, l) {
    (i(o, l), (s = r.requestAnimationFrame(a)));
  }
  return {
    start: function () {
      e !== !0 && i !== null && ((s = r.requestAnimationFrame(a)), (e = !0));
    },
    stop: function () {
      (r.cancelAnimationFrame(s), (e = !1));
    },
    setAnimationLoop: function (o) {
      i = o;
    },
    setContext: function (o) {
      r = o;
    },
  };
}
function WebGLAttributes(r) {
  const e = new WeakMap();
  function i(c, h) {
    const d = c.array,
      p = c.usage,
      f = d.byteLength,
      _ = r.createBuffer();
    (r.bindBuffer(h, _), r.bufferData(h, d, p), c.onUploadCallback());
    let x;
    if (d instanceof Float32Array) x = r.FLOAT;
    else if (typeof Float16Array < "u" && d instanceof Float16Array)
      x = r.HALF_FLOAT;
    else if (d instanceof Uint16Array)
      c.isFloat16BufferAttribute ? (x = r.HALF_FLOAT) : (x = r.UNSIGNED_SHORT);
    else if (d instanceof Int16Array) x = r.SHORT;
    else if (d instanceof Uint32Array) x = r.UNSIGNED_INT;
    else if (d instanceof Int32Array) x = r.INT;
    else if (d instanceof Int8Array) x = r.BYTE;
    else if (d instanceof Uint8Array) x = r.UNSIGNED_BYTE;
    else if (d instanceof Uint8ClampedArray) x = r.UNSIGNED_BYTE;
    else
      throw new Error(
        "THREE.WebGLAttributes: Unsupported buffer data format: " + d,
      );
    return {
      buffer: _,
      type: x,
      bytesPerElement: d.BYTES_PER_ELEMENT,
      version: c.version,
      size: f,
    };
  }
  function s(c, h, d) {
    const p = h.array,
      f = h.updateRanges;
    if ((r.bindBuffer(d, c), f.length === 0)) r.bufferSubData(d, 0, p);
    else {
      f.sort((x, b) => x.start - b.start);
      let _ = 0;
      for (let x = 1; x < f.length; x++) {
        const b = f[_],
          T = f[x];
        T.start <= b.start + b.count + 1
          ? (b.count = Math.max(b.count, T.start + T.count - b.start))
          : (++_, (f[_] = T));
      }
      f.length = _ + 1;
      for (let x = 0, b = f.length; x < b; x++) {
        const T = f[x];
        r.bufferSubData(d, T.start * p.BYTES_PER_ELEMENT, p, T.start, T.count);
      }
      h.clearUpdateRanges();
    }
    h.onUploadCallback();
  }
  function a(c) {
    return (c.isInterleavedBufferAttribute && (c = c.data), e.get(c));
  }
  function o(c) {
    c.isInterleavedBufferAttribute && (c = c.data);
    const h = e.get(c);
    h && (r.deleteBuffer(h.buffer), e.delete(c));
  }
  function l(c, h) {
    if (
      (c.isInterleavedBufferAttribute && (c = c.data), c.isGLBufferAttribute)
    ) {
      const p = e.get(c);
      (!p || p.version < c.version) &&
        e.set(c, {
          buffer: c.buffer,
          type: c.type,
          bytesPerElement: c.elementSize,
          version: c.version,
        });
      return;
    }
    const d = e.get(c);
    if (d === void 0) e.set(c, i(c, h));
    else if (d.version < c.version) {
      if (d.size !== c.array.byteLength)
        throw new Error(
          "THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.",
        );
      (s(d.buffer, c, h), (d.version = c.version));
    }
  }
  return { get: a, remove: o, update: l };
}
var alphahash_fragment = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
  alphahash_pars_fragment = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
  alphamap_fragment = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
  alphamap_pars_fragment = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  alphatest_fragment = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
  alphatest_pars_fragment = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
  aomap_fragment = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,
  aomap_pars_fragment = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
  batching_pars_vertex = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,
  batching_vertex = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
  begin_vertex = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
  beginnormal_vertex = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
  bsdfs = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
  iridescence_fragment = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
  bumpmap_pars_fragment = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
  clipping_planes_fragment = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
  clipping_planes_pars_fragment = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
  clipping_planes_pars_vertex = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
  clipping_planes_vertex = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
  color_fragment = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,
  color_pars_fragment = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,
  color_pars_vertex = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,
  color_vertex = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,
  common = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
  cube_uv_reflection_fragment = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,
  defaultnormal_vertex = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,
  displacementmap_pars_vertex = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
  displacementmap_vertex = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
  emissivemap_fragment = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
  emissivemap_pars_fragment = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
  colorspace_fragment = "gl_FragColor = linearToOutputTexel( gl_FragColor );",
  colorspace_pars_fragment = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
  envmap_fragment = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,
  envmap_common_pars_fragment = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,
  envmap_pars_fragment = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
  envmap_pars_vertex = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
  envmap_vertex = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
  fog_vertex = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
  fog_pars_vertex = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
  fog_fragment = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
  fog_pars_fragment = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
  gradientmap_pars_fragment = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
  lightmap_pars_fragment = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
  lights_lambert_fragment = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
  lights_lambert_pars_fragment = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
  lights_pars_begin = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,
  envmap_physical_pars_fragment = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,
  lights_toon_fragment = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
  lights_toon_pars_fragment = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
  lights_phong_fragment = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
  lights_phong_pars_fragment = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
  lights_physical_fragment = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
  lights_physical_pars_fragment = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,
  lights_fragment_begin = `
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
#endif`,
  lights_fragment_maps = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
  lights_fragment_end = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
  logdepthbuf_fragment = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
  logdepthbuf_pars_fragment = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  logdepthbuf_pars_vertex = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  logdepthbuf_vertex = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
  map_fragment = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
  map_pars_fragment = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
  map_particle_fragment = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
  map_particle_pars_fragment = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  metalnessmap_fragment = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
  metalnessmap_pars_fragment = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
  morphinstance_vertex = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
  morphcolor_vertex = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
  morphnormal_vertex = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  morphtarget_pars_vertex = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
  morphtarget_vertex = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  normal_fragment_begin = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
  normal_fragment_maps = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
  normal_pars_fragment = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  normal_pars_vertex = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  normal_vertex = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,
  normalmap_pars_fragment = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
  clearcoat_normal_fragment_begin = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
  clearcoat_normal_fragment_maps = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
  clearcoat_pars_fragment = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
  iridescence_pars_fragment = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
  opaque_fragment = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
  packing = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,
  premultiplied_alpha_fragment = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
  project_vertex = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
  dithering_fragment = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
  dithering_pars_fragment = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
  roughnessmap_fragment = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
  roughnessmap_pars_fragment = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
  shadowmap_pars_fragment = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,
  shadowmap_pars_vertex = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
  shadowmap_vertex = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
  shadowmask_pars_fragment = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
  skinbase_vertex = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
  skinning_pars_vertex = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
  skinning_vertex = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
  skinnormal_vertex = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
  specularmap_fragment = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
  specularmap_pars_fragment = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
  tonemapping_fragment = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
  tonemapping_pars_fragment = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
  transmission_fragment = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
  transmission_pars_fragment = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
  uv_pars_fragment = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  uv_pars_vertex = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  uv_vertex = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
  worldpos_vertex = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const vertex$h = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
  fragment$h = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  vertex$g = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  fragment$g = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  vertex$f = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  fragment$f = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  vertex$e = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
  fragment$e = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
  vertex$d = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
  fragment$d = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,
  vertex$c = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
  fragment$c = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  vertex$b = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  fragment$b = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  vertex$a = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
  fragment$a = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  vertex$9 = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  fragment$9 = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  vertex$8 = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
  fragment$8 = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  vertex$7 = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
  fragment$7 = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
  vertex$6 = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  fragment$6 = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  vertex$5 = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
  fragment$5 = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  vertex$4 = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  fragment$4 = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  vertex$3 = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
  fragment$3 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  vertex$2 = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  fragment$2 = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  vertex$1 = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  fragment$1 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  ShaderChunk = {
    alphahash_fragment,
    alphahash_pars_fragment,
    alphamap_fragment,
    alphamap_pars_fragment,
    alphatest_fragment,
    alphatest_pars_fragment,
    aomap_fragment,
    aomap_pars_fragment,
    batching_pars_vertex,
    batching_vertex,
    begin_vertex,
    beginnormal_vertex,
    bsdfs,
    iridescence_fragment,
    bumpmap_pars_fragment,
    clipping_planes_fragment,
    clipping_planes_pars_fragment,
    clipping_planes_pars_vertex,
    clipping_planes_vertex,
    color_fragment,
    color_pars_fragment,
    color_pars_vertex,
    color_vertex,
    common,
    cube_uv_reflection_fragment,
    defaultnormal_vertex,
    displacementmap_pars_vertex,
    displacementmap_vertex,
    emissivemap_fragment,
    emissivemap_pars_fragment,
    colorspace_fragment,
    colorspace_pars_fragment,
    envmap_fragment,
    envmap_common_pars_fragment,
    envmap_pars_fragment,
    envmap_pars_vertex,
    envmap_physical_pars_fragment,
    envmap_vertex,
    fog_vertex,
    fog_pars_vertex,
    fog_fragment,
    fog_pars_fragment,
    gradientmap_pars_fragment,
    lightmap_pars_fragment,
    lights_lambert_fragment,
    lights_lambert_pars_fragment,
    lights_pars_begin,
    lights_toon_fragment,
    lights_toon_pars_fragment,
    lights_phong_fragment,
    lights_phong_pars_fragment,
    lights_physical_fragment,
    lights_physical_pars_fragment,
    lights_fragment_begin,
    lights_fragment_maps,
    lights_fragment_end,
    logdepthbuf_fragment,
    logdepthbuf_pars_fragment,
    logdepthbuf_pars_vertex,
    logdepthbuf_vertex,
    map_fragment,
    map_pars_fragment,
    map_particle_fragment,
    map_particle_pars_fragment,
    metalnessmap_fragment,
    metalnessmap_pars_fragment,
    morphinstance_vertex,
    morphcolor_vertex,
    morphnormal_vertex,
    morphtarget_pars_vertex,
    morphtarget_vertex,
    normal_fragment_begin,
    normal_fragment_maps,
    normal_pars_fragment,
    normal_pars_vertex,
    normal_vertex,
    normalmap_pars_fragment,
    clearcoat_normal_fragment_begin,
    clearcoat_normal_fragment_maps,
    clearcoat_pars_fragment,
    iridescence_pars_fragment,
    opaque_fragment,
    packing,
    premultiplied_alpha_fragment,
    project_vertex,
    dithering_fragment,
    dithering_pars_fragment,
    roughnessmap_fragment,
    roughnessmap_pars_fragment,
    shadowmap_pars_fragment,
    shadowmap_pars_vertex,
    shadowmap_vertex,
    shadowmask_pars_fragment,
    skinbase_vertex,
    skinning_pars_vertex,
    skinning_vertex,
    skinnormal_vertex,
    specularmap_fragment,
    specularmap_pars_fragment,
    tonemapping_fragment,
    tonemapping_pars_fragment,
    transmission_fragment,
    transmission_pars_fragment,
    uv_pars_fragment,
    uv_pars_vertex,
    uv_vertex,
    worldpos_vertex,
    background_vert: vertex$h,
    background_frag: fragment$h,
    backgroundCube_vert: vertex$g,
    backgroundCube_frag: fragment$g,
    cube_vert: vertex$f,
    cube_frag: fragment$f,
    depth_vert: vertex$e,
    depth_frag: fragment$e,
    distanceRGBA_vert: vertex$d,
    distanceRGBA_frag: fragment$d,
    equirect_vert: vertex$c,
    equirect_frag: fragment$c,
    linedashed_vert: vertex$b,
    linedashed_frag: fragment$b,
    meshbasic_vert: vertex$a,
    meshbasic_frag: fragment$a,
    meshlambert_vert: vertex$9,
    meshlambert_frag: fragment$9,
    meshmatcap_vert: vertex$8,
    meshmatcap_frag: fragment$8,
    meshnormal_vert: vertex$7,
    meshnormal_frag: fragment$7,
    meshphong_vert: vertex$6,
    meshphong_frag: fragment$6,
    meshphysical_vert: vertex$5,
    meshphysical_frag: fragment$5,
    meshtoon_vert: vertex$4,
    meshtoon_frag: fragment$4,
    points_vert: vertex$3,
    points_frag: fragment$3,
    shadow_vert: vertex$2,
    shadow_frag: fragment$2,
    sprite_vert: vertex$1,
    sprite_frag: fragment$1,
  },
  UniformsLib = {
    common: {
      diffuse: { value: new Color(16777215) },
      opacity: { value: 1 },
      map: { value: null },
      mapTransform: { value: new Matrix3() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new Matrix3() },
      alphaTest: { value: 0 },
    },
    specularmap: {
      specularMap: { value: null },
      specularMapTransform: { value: new Matrix3() },
    },
    envmap: {
      envMap: { value: null },
      envMapRotation: { value: new Matrix3() },
      flipEnvMap: { value: -1 },
      reflectivity: { value: 1 },
      ior: { value: 1.5 },
      refractionRatio: { value: 0.98 },
    },
    aomap: {
      aoMap: { value: null },
      aoMapIntensity: { value: 1 },
      aoMapTransform: { value: new Matrix3() },
    },
    lightmap: {
      lightMap: { value: null },
      lightMapIntensity: { value: 1 },
      lightMapTransform: { value: new Matrix3() },
    },
    bumpmap: {
      bumpMap: { value: null },
      bumpMapTransform: { value: new Matrix3() },
      bumpScale: { value: 1 },
    },
    normalmap: {
      normalMap: { value: null },
      normalMapTransform: { value: new Matrix3() },
      normalScale: { value: new Vector2(1, 1) },
    },
    displacementmap: {
      displacementMap: { value: null },
      displacementMapTransform: { value: new Matrix3() },
      displacementScale: { value: 1 },
      displacementBias: { value: 0 },
    },
    emissivemap: {
      emissiveMap: { value: null },
      emissiveMapTransform: { value: new Matrix3() },
    },
    metalnessmap: {
      metalnessMap: { value: null },
      metalnessMapTransform: { value: new Matrix3() },
    },
    roughnessmap: {
      roughnessMap: { value: null },
      roughnessMapTransform: { value: new Matrix3() },
    },
    gradientmap: { gradientMap: { value: null } },
    fog: {
      fogDensity: { value: 25e-5 },
      fogNear: { value: 1 },
      fogFar: { value: 2e3 },
      fogColor: { value: new Color(16777215) },
    },
    lights: {
      ambientLightColor: { value: [] },
      lightProbe: { value: [] },
      directionalLights: {
        value: [],
        properties: { direction: {}, color: {} },
      },
      directionalLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
        },
      },
      directionalShadowMap: { value: [] },
      directionalShadowMatrix: { value: [] },
      spotLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          direction: {},
          distance: {},
          coneCos: {},
          penumbraCos: {},
          decay: {},
        },
      },
      spotLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
        },
      },
      spotLightMap: { value: [] },
      spotShadowMap: { value: [] },
      spotLightMatrix: { value: [] },
      pointLights: {
        value: [],
        properties: { color: {}, position: {}, decay: {}, distance: {} },
      },
      pointLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
          shadowCameraNear: {},
          shadowCameraFar: {},
        },
      },
      pointShadowMap: { value: [] },
      pointShadowMatrix: { value: [] },
      hemisphereLights: {
        value: [],
        properties: { direction: {}, skyColor: {}, groundColor: {} },
      },
      rectAreaLights: {
        value: [],
        properties: { color: {}, position: {}, width: {}, height: {} },
      },
      ltc_1: { value: null },
      ltc_2: { value: null },
    },
    points: {
      diffuse: { value: new Color(16777215) },
      opacity: { value: 1 },
      size: { value: 1 },
      scale: { value: 1 },
      map: { value: null },
      alphaMap: { value: null },
      alphaMapTransform: { value: new Matrix3() },
      alphaTest: { value: 0 },
      uvTransform: { value: new Matrix3() },
    },
    sprite: {
      diffuse: { value: new Color(16777215) },
      opacity: { value: 1 },
      center: { value: new Vector2(0.5, 0.5) },
      rotation: { value: 0 },
      map: { value: null },
      mapTransform: { value: new Matrix3() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new Matrix3() },
      alphaTest: { value: 0 },
    },
  },
  ShaderLib = {
    basic: {
      uniforms: mergeUniforms([
        UniformsLib.common,
        UniformsLib.specularmap,
        UniformsLib.envmap,
        UniformsLib.aomap,
        UniformsLib.lightmap,
        UniformsLib.fog,
      ]),
      vertexShader: ShaderChunk.meshbasic_vert,
      fragmentShader: ShaderChunk.meshbasic_frag,
    },
    lambert: {
      uniforms: mergeUniforms([
        UniformsLib.common,
        UniformsLib.specularmap,
        UniformsLib.envmap,
        UniformsLib.aomap,
        UniformsLib.lightmap,
        UniformsLib.emissivemap,
        UniformsLib.bumpmap,
        UniformsLib.normalmap,
        UniformsLib.displacementmap,
        UniformsLib.fog,
        UniformsLib.lights,
        { emissive: { value: new Color(0) } },
      ]),
      vertexShader: ShaderChunk.meshlambert_vert,
      fragmentShader: ShaderChunk.meshlambert_frag,
    },
    phong: {
      uniforms: mergeUniforms([
        UniformsLib.common,
        UniformsLib.specularmap,
        UniformsLib.envmap,
        UniformsLib.aomap,
        UniformsLib.lightmap,
        UniformsLib.emissivemap,
        UniformsLib.bumpmap,
        UniformsLib.normalmap,
        UniformsLib.displacementmap,
        UniformsLib.fog,
        UniformsLib.lights,
        {
          emissive: { value: new Color(0) },
          specular: { value: new Color(1118481) },
          shininess: { value: 30 },
        },
      ]),
      vertexShader: ShaderChunk.meshphong_vert,
      fragmentShader: ShaderChunk.meshphong_frag,
    },
    standard: {
      uniforms: mergeUniforms([
        UniformsLib.common,
        UniformsLib.envmap,
        UniformsLib.aomap,
        UniformsLib.lightmap,
        UniformsLib.emissivemap,
        UniformsLib.bumpmap,
        UniformsLib.normalmap,
        UniformsLib.displacementmap,
        UniformsLib.roughnessmap,
        UniformsLib.metalnessmap,
        UniformsLib.fog,
        UniformsLib.lights,
        {
          emissive: { value: new Color(0) },
          roughness: { value: 1 },
          metalness: { value: 0 },
          envMapIntensity: { value: 1 },
        },
      ]),
      vertexShader: ShaderChunk.meshphysical_vert,
      fragmentShader: ShaderChunk.meshphysical_frag,
    },
    toon: {
      uniforms: mergeUniforms([
        UniformsLib.common,
        UniformsLib.aomap,
        UniformsLib.lightmap,
        UniformsLib.emissivemap,
        UniformsLib.bumpmap,
        UniformsLib.normalmap,
        UniformsLib.displacementmap,
        UniformsLib.gradientmap,
        UniformsLib.fog,
        UniformsLib.lights,
        { emissive: { value: new Color(0) } },
      ]),
      vertexShader: ShaderChunk.meshtoon_vert,
      fragmentShader: ShaderChunk.meshtoon_frag,
    },
    matcap: {
      uniforms: mergeUniforms([
        UniformsLib.common,
        UniformsLib.bumpmap,
        UniformsLib.normalmap,
        UniformsLib.displacementmap,
        UniformsLib.fog,
        { matcap: { value: null } },
      ]),
      vertexShader: ShaderChunk.meshmatcap_vert,
      fragmentShader: ShaderChunk.meshmatcap_frag,
    },
    points: {
      uniforms: mergeUniforms([UniformsLib.points, UniformsLib.fog]),
      vertexShader: ShaderChunk.points_vert,
      fragmentShader: ShaderChunk.points_frag,
    },
    dashed: {
      uniforms: mergeUniforms([
        UniformsLib.common,
        UniformsLib.fog,
        {
          scale: { value: 1 },
          dashSize: { value: 1 },
          totalSize: { value: 2 },
        },
      ]),
      vertexShader: ShaderChunk.linedashed_vert,
      fragmentShader: ShaderChunk.linedashed_frag,
    },
    depth: {
      uniforms: mergeUniforms([
        UniformsLib.common,
        UniformsLib.displacementmap,
      ]),
      vertexShader: ShaderChunk.depth_vert,
      fragmentShader: ShaderChunk.depth_frag,
    },
    normal: {
      uniforms: mergeUniforms([
        UniformsLib.common,
        UniformsLib.bumpmap,
        UniformsLib.normalmap,
        UniformsLib.displacementmap,
        { opacity: { value: 1 } },
      ]),
      vertexShader: ShaderChunk.meshnormal_vert,
      fragmentShader: ShaderChunk.meshnormal_frag,
    },
    sprite: {
      uniforms: mergeUniforms([UniformsLib.sprite, UniformsLib.fog]),
      vertexShader: ShaderChunk.sprite_vert,
      fragmentShader: ShaderChunk.sprite_frag,
    },
    background: {
      uniforms: {
        uvTransform: { value: new Matrix3() },
        t2D: { value: null },
        backgroundIntensity: { value: 1 },
      },
      vertexShader: ShaderChunk.background_vert,
      fragmentShader: ShaderChunk.background_frag,
    },
    backgroundCube: {
      uniforms: {
        envMap: { value: null },
        flipEnvMap: { value: -1 },
        backgroundBlurriness: { value: 0 },
        backgroundIntensity: { value: 1 },
        backgroundRotation: { value: new Matrix3() },
      },
      vertexShader: ShaderChunk.backgroundCube_vert,
      fragmentShader: ShaderChunk.backgroundCube_frag,
    },
    cube: {
      uniforms: {
        tCube: { value: null },
        tFlip: { value: -1 },
        opacity: { value: 1 },
      },
      vertexShader: ShaderChunk.cube_vert,
      fragmentShader: ShaderChunk.cube_frag,
    },
    equirect: {
      uniforms: { tEquirect: { value: null } },
      vertexShader: ShaderChunk.equirect_vert,
      fragmentShader: ShaderChunk.equirect_frag,
    },
    distanceRGBA: {
      uniforms: mergeUniforms([
        UniformsLib.common,
        UniformsLib.displacementmap,
        {
          referencePosition: { value: new Vector3() },
          nearDistance: { value: 1 },
          farDistance: { value: 1e3 },
        },
      ]),
      vertexShader: ShaderChunk.distanceRGBA_vert,
      fragmentShader: ShaderChunk.distanceRGBA_frag,
    },
    shadow: {
      uniforms: mergeUniforms([
        UniformsLib.lights,
        UniformsLib.fog,
        { color: { value: new Color(0) }, opacity: { value: 1 } },
      ]),
      vertexShader: ShaderChunk.shadow_vert,
      fragmentShader: ShaderChunk.shadow_frag,
    },
  };
ShaderLib.physical = {
  uniforms: mergeUniforms([
    ShaderLib.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: new Matrix3() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: new Matrix3() },
      clearcoatNormalScale: { value: new Vector2(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: new Matrix3() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: new Matrix3() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: new Matrix3() },
      sheen: { value: 0 },
      sheenColor: { value: new Color(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: new Matrix3() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: new Matrix3() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: new Matrix3() },
      transmissionSamplerSize: { value: new Vector2() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: new Matrix3() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: new Color(0) },
      specularColor: { value: new Color(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: new Matrix3() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: new Matrix3() },
      anisotropyVector: { value: new Vector2() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: new Matrix3() },
    },
  ]),
  vertexShader: ShaderChunk.meshphysical_vert,
  fragmentShader: ShaderChunk.meshphysical_frag,
};
const _rgb = { r: 0, b: 0, g: 0 },
  _e1$1 = new Euler(),
  _m1$1 = new Matrix4();
function WebGLBackground(r, e, i, s, a, o, l) {
  const c = new Color(0);
  let h = o === !0 ? 0 : 1,
    d,
    p,
    f = null,
    _ = 0,
    x = null;
  function b(R) {
    let P = R.isScene === !0 ? R.background : null;
    return (
      P && P.isTexture && (P = (R.backgroundBlurriness > 0 ? i : e).get(P)),
      P
    );
  }
  function T(R) {
    let P = !1;
    const U = b(R);
    U === null ? w(c, h) : U && U.isColor && (w(U, 1), (P = !0));
    const O = r.xr.getEnvironmentBlendMode();
    (O === "additive"
      ? s.buffers.color.setClear(0, 0, 0, 1, l)
      : O === "alpha-blend" && s.buffers.color.setClear(0, 0, 0, 0, l),
      (r.autoClear || P) &&
        (s.buffers.depth.setTest(!0),
        s.buffers.depth.setMask(!0),
        s.buffers.color.setMask(!0),
        r.clear(r.autoClearColor, r.autoClearDepth, r.autoClearStencil)));
  }
  function M(R, P) {
    const U = b(P);
    U && (U.isCubeTexture || U.mapping === CubeUVReflectionMapping)
      ? (p === void 0 &&
          ((p = new Mesh(
            new BoxGeometry(1, 1, 1),
            new ShaderMaterial({
              name: "BackgroundCubeMaterial",
              uniforms: cloneUniforms(ShaderLib.backgroundCube.uniforms),
              vertexShader: ShaderLib.backgroundCube.vertexShader,
              fragmentShader: ShaderLib.backgroundCube.fragmentShader,
              side: BackSide,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
              allowOverride: !1,
            }),
          )),
          p.geometry.deleteAttribute("normal"),
          p.geometry.deleteAttribute("uv"),
          (p.onBeforeRender = function (O, N, H) {
            this.matrixWorld.copyPosition(H.matrixWorld);
          }),
          Object.defineProperty(p.material, "envMap", {
            get: function () {
              return this.uniforms.envMap.value;
            },
          }),
          a.update(p)),
        _e1$1.copy(P.backgroundRotation),
        (_e1$1.x *= -1),
        (_e1$1.y *= -1),
        (_e1$1.z *= -1),
        U.isCubeTexture &&
          U.isRenderTargetTexture === !1 &&
          ((_e1$1.y *= -1), (_e1$1.z *= -1)),
        (p.material.uniforms.envMap.value = U),
        (p.material.uniforms.flipEnvMap.value =
          U.isCubeTexture && U.isRenderTargetTexture === !1 ? -1 : 1),
        (p.material.uniforms.backgroundBlurriness.value =
          P.backgroundBlurriness),
        (p.material.uniforms.backgroundIntensity.value = P.backgroundIntensity),
        p.material.uniforms.backgroundRotation.value.setFromMatrix4(
          _m1$1.makeRotationFromEuler(_e1$1),
        ),
        (p.material.toneMapped =
          ColorManagement.getTransfer(U.colorSpace) !== SRGBTransfer),
        (f !== U || _ !== U.version || x !== r.toneMapping) &&
          ((p.material.needsUpdate = !0),
          (f = U),
          (_ = U.version),
          (x = r.toneMapping)),
        p.layers.enableAll(),
        R.unshift(p, p.geometry, p.material, 0, 0, null))
      : U &&
        U.isTexture &&
        (d === void 0 &&
          ((d = new Mesh(
            new PlaneGeometry(2, 2),
            new ShaderMaterial({
              name: "BackgroundMaterial",
              uniforms: cloneUniforms(ShaderLib.background.uniforms),
              vertexShader: ShaderLib.background.vertexShader,
              fragmentShader: ShaderLib.background.fragmentShader,
              side: FrontSide,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
              allowOverride: !1,
            }),
          )),
          d.geometry.deleteAttribute("normal"),
          Object.defineProperty(d.material, "map", {
            get: function () {
              return this.uniforms.t2D.value;
            },
          }),
          a.update(d)),
        (d.material.uniforms.t2D.value = U),
        (d.material.uniforms.backgroundIntensity.value = P.backgroundIntensity),
        (d.material.toneMapped =
          ColorManagement.getTransfer(U.colorSpace) !== SRGBTransfer),
        U.matrixAutoUpdate === !0 && U.updateMatrix(),
        d.material.uniforms.uvTransform.value.copy(U.matrix),
        (f !== U || _ !== U.version || x !== r.toneMapping) &&
          ((d.material.needsUpdate = !0),
          (f = U),
          (_ = U.version),
          (x = r.toneMapping)),
        d.layers.enableAll(),
        R.unshift(d, d.geometry, d.material, 0, 0, null));
  }
  function w(R, P) {
    (R.getRGB(_rgb, getUnlitUniformColorSpace(r)),
      s.buffers.color.setClear(_rgb.r, _rgb.g, _rgb.b, P, l));
  }
  function D() {
    (p !== void 0 && (p.geometry.dispose(), p.material.dispose(), (p = void 0)),
      d !== void 0 &&
        (d.geometry.dispose(), d.material.dispose(), (d = void 0)));
  }
  return {
    getClearColor: function () {
      return c;
    },
    setClearColor: function (R, P = 1) {
      (c.set(R), (h = P), w(c, h));
    },
    getClearAlpha: function () {
      return h;
    },
    setClearAlpha: function (R) {
      ((h = R), w(c, h));
    },
    render: T,
    addToRenderList: M,
    dispose: D,
  };
}
function WebGLBindingStates(r, e) {
  const i = r.getParameter(r.MAX_VERTEX_ATTRIBS),
    s = {},
    a = _(null);
  let o = a,
    l = !1;
  function c(k, W, $, Z, J) {
    let se = !1;
    const re = f(Z, $, W);
    (o !== re && ((o = re), d(o.object)),
      (se = x(k, Z, $, J)),
      se && b(k, Z, $, J),
      J !== null && e.update(J, r.ELEMENT_ARRAY_BUFFER),
      (se || l) &&
        ((l = !1),
        P(k, W, $, Z),
        J !== null && r.bindBuffer(r.ELEMENT_ARRAY_BUFFER, e.get(J).buffer)));
  }
  function h() {
    return r.createVertexArray();
  }
  function d(k) {
    return r.bindVertexArray(k);
  }
  function p(k) {
    return r.deleteVertexArray(k);
  }
  function f(k, W, $) {
    const Z = $.wireframe === !0;
    let J = s[k.id];
    J === void 0 && ((J = {}), (s[k.id] = J));
    let se = J[W.id];
    se === void 0 && ((se = {}), (J[W.id] = se));
    let re = se[Z];
    return (re === void 0 && ((re = _(h())), (se[Z] = re)), re);
  }
  function _(k) {
    const W = [],
      $ = [],
      Z = [];
    for (let J = 0; J < i; J++) ((W[J] = 0), ($[J] = 0), (Z[J] = 0));
    return {
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: W,
      enabledAttributes: $,
      attributeDivisors: Z,
      object: k,
      attributes: {},
      index: null,
    };
  }
  function x(k, W, $, Z) {
    const J = o.attributes,
      se = W.attributes;
    let re = 0;
    const he = $.getAttributes();
    for (const ee in he)
      if (he[ee].location >= 0) {
        const Te = J[ee];
        let Ue = se[ee];
        if (
          (Ue === void 0 &&
            (ee === "instanceMatrix" &&
              k.instanceMatrix &&
              (Ue = k.instanceMatrix),
            ee === "instanceColor" &&
              k.instanceColor &&
              (Ue = k.instanceColor)),
          Te === void 0 || Te.attribute !== Ue || (Ue && Te.data !== Ue.data))
        )
          return !0;
        re++;
      }
    return o.attributesNum !== re || o.index !== Z;
  }
  function b(k, W, $, Z) {
    const J = {},
      se = W.attributes;
    let re = 0;
    const he = $.getAttributes();
    for (const ee in he)
      if (he[ee].location >= 0) {
        let Te = se[ee];
        Te === void 0 &&
          (ee === "instanceMatrix" &&
            k.instanceMatrix &&
            (Te = k.instanceMatrix),
          ee === "instanceColor" && k.instanceColor && (Te = k.instanceColor));
        const Ue = {};
        ((Ue.attribute = Te),
          Te && Te.data && (Ue.data = Te.data),
          (J[ee] = Ue),
          re++);
      }
    ((o.attributes = J), (o.attributesNum = re), (o.index = Z));
  }
  function T() {
    const k = o.newAttributes;
    for (let W = 0, $ = k.length; W < $; W++) k[W] = 0;
  }
  function M(k) {
    w(k, 0);
  }
  function w(k, W) {
    const $ = o.newAttributes,
      Z = o.enabledAttributes,
      J = o.attributeDivisors;
    (($[k] = 1),
      Z[k] === 0 && (r.enableVertexAttribArray(k), (Z[k] = 1)),
      J[k] !== W && (r.vertexAttribDivisor(k, W), (J[k] = W)));
  }
  function D() {
    const k = o.newAttributes,
      W = o.enabledAttributes;
    for (let $ = 0, Z = W.length; $ < Z; $++)
      W[$] !== k[$] && (r.disableVertexAttribArray($), (W[$] = 0));
  }
  function R(k, W, $, Z, J, se, re) {
    re === !0
      ? r.vertexAttribIPointer(k, W, $, J, se)
      : r.vertexAttribPointer(k, W, $, Z, J, se);
  }
  function P(k, W, $, Z) {
    T();
    const J = Z.attributes,
      se = $.getAttributes(),
      re = W.defaultAttributeValues;
    for (const he in se) {
      const ee = se[he];
      if (ee.location >= 0) {
        let Ie = J[he];
        if (
          (Ie === void 0 &&
            (he === "instanceMatrix" &&
              k.instanceMatrix &&
              (Ie = k.instanceMatrix),
            he === "instanceColor" &&
              k.instanceColor &&
              (Ie = k.instanceColor)),
          Ie !== void 0)
        ) {
          const Te = Ie.normalized,
            Ue = Ie.itemSize,
            nt = e.get(Ie);
          if (nt === void 0) continue;
          const mt = nt.buffer,
            ve = nt.type,
            ne = nt.bytesPerElement,
            z = ve === r.INT || ve === r.UNSIGNED_INT || Ie.gpuType === IntType;
          if (Ie.isInterleavedBufferAttribute) {
            const V = Ie.data,
              _e = V.stride,
              Le = Ie.offset;
            if (V.isInstancedInterleavedBuffer) {
              for (let pe = 0; pe < ee.locationSize; pe++)
                w(ee.location + pe, V.meshPerAttribute);
              k.isInstancedMesh !== !0 &&
                Z._maxInstanceCount === void 0 &&
                (Z._maxInstanceCount = V.meshPerAttribute * V.count);
            } else
              for (let pe = 0; pe < ee.locationSize; pe++) M(ee.location + pe);
            r.bindBuffer(r.ARRAY_BUFFER, mt);
            for (let pe = 0; pe < ee.locationSize; pe++)
              R(
                ee.location + pe,
                Ue / ee.locationSize,
                ve,
                Te,
                _e * ne,
                (Le + (Ue / ee.locationSize) * pe) * ne,
                z,
              );
          } else {
            if (Ie.isInstancedBufferAttribute) {
              for (let V = 0; V < ee.locationSize; V++)
                w(ee.location + V, Ie.meshPerAttribute);
              k.isInstancedMesh !== !0 &&
                Z._maxInstanceCount === void 0 &&
                (Z._maxInstanceCount = Ie.meshPerAttribute * Ie.count);
            } else for (let V = 0; V < ee.locationSize; V++) M(ee.location + V);
            r.bindBuffer(r.ARRAY_BUFFER, mt);
            for (let V = 0; V < ee.locationSize; V++)
              R(
                ee.location + V,
                Ue / ee.locationSize,
                ve,
                Te,
                Ue * ne,
                (Ue / ee.locationSize) * V * ne,
                z,
              );
          }
        } else if (re !== void 0) {
          const Te = re[he];
          if (Te !== void 0)
            switch (Te.length) {
              case 2:
                r.vertexAttrib2fv(ee.location, Te);
                break;
              case 3:
                r.vertexAttrib3fv(ee.location, Te);
                break;
              case 4:
                r.vertexAttrib4fv(ee.location, Te);
                break;
              default:
                r.vertexAttrib1fv(ee.location, Te);
            }
        }
      }
    }
    D();
  }
  function U() {
    H();
    for (const k in s) {
      const W = s[k];
      for (const $ in W) {
        const Z = W[$];
        for (const J in Z) (p(Z[J].object), delete Z[J]);
        delete W[$];
      }
      delete s[k];
    }
  }
  function O(k) {
    if (s[k.id] === void 0) return;
    const W = s[k.id];
    for (const $ in W) {
      const Z = W[$];
      for (const J in Z) (p(Z[J].object), delete Z[J]);
      delete W[$];
    }
    delete s[k.id];
  }
  function N(k) {
    for (const W in s) {
      const $ = s[W];
      if ($[k.id] === void 0) continue;
      const Z = $[k.id];
      for (const J in Z) (p(Z[J].object), delete Z[J]);
      delete $[k.id];
    }
  }
  function H() {
    (F(), (l = !0), o !== a && ((o = a), d(o.object)));
  }
  function F() {
    ((a.geometry = null), (a.program = null), (a.wireframe = !1));
  }
  return {
    setup: c,
    reset: H,
    resetDefaultState: F,
    dispose: U,
    releaseStatesOfGeometry: O,
    releaseStatesOfProgram: N,
    initAttributes: T,
    enableAttribute: M,
    disableUnusedAttributes: D,
  };
}
function WebGLBufferRenderer(r, e, i) {
  let s;
  function a(d) {
    s = d;
  }
  function o(d, p) {
    (r.drawArrays(s, d, p), i.update(p, s, 1));
  }
  function l(d, p, f) {
    f !== 0 && (r.drawArraysInstanced(s, d, p, f), i.update(p, s, f));
  }
  function c(d, p, f) {
    if (f === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s, d, 0, p, 0, f);
    let x = 0;
    for (let b = 0; b < f; b++) x += p[b];
    i.update(x, s, 1);
  }
  function h(d, p, f, _) {
    if (f === 0) return;
    const x = e.get("WEBGL_multi_draw");
    if (x === null) for (let b = 0; b < d.length; b++) l(d[b], p[b], _[b]);
    else {
      x.multiDrawArraysInstancedWEBGL(s, d, 0, p, 0, _, 0, f);
      let b = 0;
      for (let T = 0; T < f; T++) b += p[T] * _[T];
      i.update(b, s, 1);
    }
  }
  ((this.setMode = a),
    (this.render = o),
    (this.renderInstances = l),
    (this.renderMultiDraw = c),
    (this.renderMultiDrawInstances = h));
}
function WebGLCapabilities(r, e, i, s) {
  let a;
  function o() {
    if (a !== void 0) return a;
    if (e.has("EXT_texture_filter_anisotropic") === !0) {
      const N = e.get("EXT_texture_filter_anisotropic");
      a = r.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else a = 0;
    return a;
  }
  function l(N) {
    return !(
      N !== RGBAFormat &&
      s.convert(N) !== r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)
    );
  }
  function c(N) {
    const H =
      N === HalfFloatType &&
      (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(
      N !== UnsignedByteType &&
      s.convert(N) !== r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE) &&
      N !== FloatType &&
      !H
    );
  }
  function h(N) {
    if (N === "highp") {
      if (
        r.getShaderPrecisionFormat(r.VERTEX_SHADER, r.HIGH_FLOAT).precision >
          0 &&
        r.getShaderPrecisionFormat(r.FRAGMENT_SHADER, r.HIGH_FLOAT).precision >
          0
      )
        return "highp";
      N = "mediump";
    }
    return N === "mediump" &&
      r.getShaderPrecisionFormat(r.VERTEX_SHADER, r.MEDIUM_FLOAT).precision >
        0 &&
      r.getShaderPrecisionFormat(r.FRAGMENT_SHADER, r.MEDIUM_FLOAT).precision >
        0
      ? "mediump"
      : "lowp";
  }
  let d = i.precision !== void 0 ? i.precision : "highp";
  const p = h(d);
  p !== d &&
    (console.warn(
      "THREE.WebGLRenderer:",
      d,
      "not supported, using",
      p,
      "instead.",
    ),
    (d = p));
  const f = i.logarithmicDepthBuffer === !0,
    _ = i.reversedDepthBuffer === !0 && e.has("EXT_clip_control"),
    x = r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),
    b = r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
    T = r.getParameter(r.MAX_TEXTURE_SIZE),
    M = r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),
    w = r.getParameter(r.MAX_VERTEX_ATTRIBS),
    D = r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),
    R = r.getParameter(r.MAX_VARYING_VECTORS),
    P = r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),
    U = b > 0,
    O = r.getParameter(r.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    getMaxAnisotropy: o,
    getMaxPrecision: h,
    textureFormatReadable: l,
    textureTypeReadable: c,
    precision: d,
    logarithmicDepthBuffer: f,
    reversedDepthBuffer: _,
    maxTextures: x,
    maxVertexTextures: b,
    maxTextureSize: T,
    maxCubemapSize: M,
    maxAttributes: w,
    maxVertexUniforms: D,
    maxVaryings: R,
    maxFragmentUniforms: P,
    vertexTextures: U,
    maxSamples: O,
  };
}
function WebGLClipping(r) {
  const e = this;
  let i = null,
    s = 0,
    a = !1,
    o = !1;
  const l = new Plane(),
    c = new Matrix3(),
    h = { value: null, needsUpdate: !1 };
  ((this.uniform = h),
    (this.numPlanes = 0),
    (this.numIntersection = 0),
    (this.init = function (f, _) {
      const x = f.length !== 0 || _ || s !== 0 || a;
      return ((a = _), (s = f.length), x);
    }),
    (this.beginShadows = function () {
      ((o = !0), p(null));
    }),
    (this.endShadows = function () {
      o = !1;
    }),
    (this.setGlobalState = function (f, _) {
      i = p(f, _, 0);
    }),
    (this.setState = function (f, _, x) {
      const b = f.clippingPlanes,
        T = f.clipIntersection,
        M = f.clipShadows,
        w = r.get(f);
      if (!a || b === null || b.length === 0 || (o && !M)) o ? p(null) : d();
      else {
        const D = o ? 0 : s,
          R = D * 4;
        let P = w.clippingState || null;
        ((h.value = P), (P = p(b, _, R, x)));
        for (let U = 0; U !== R; ++U) P[U] = i[U];
        ((w.clippingState = P),
          (this.numIntersection = T ? this.numPlanes : 0),
          (this.numPlanes += D));
      }
    }));
  function d() {
    (h.value !== i && ((h.value = i), (h.needsUpdate = s > 0)),
      (e.numPlanes = s),
      (e.numIntersection = 0));
  }
  function p(f, _, x, b) {
    const T = f !== null ? f.length : 0;
    let M = null;
    if (T !== 0) {
      if (((M = h.value), b !== !0 || M === null)) {
        const w = x + T * 4,
          D = _.matrixWorldInverse;
        (c.getNormalMatrix(D),
          (M === null || M.length < w) && (M = new Float32Array(w)));
        for (let R = 0, P = x; R !== T; ++R, P += 4)
          (l.copy(f[R]).applyMatrix4(D, c),
            l.normal.toArray(M, P),
            (M[P + 3] = l.constant));
      }
      ((h.value = M), (h.needsUpdate = !0));
    }
    return ((e.numPlanes = T), (e.numIntersection = 0), M);
  }
}
function WebGLCubeMaps(r) {
  let e = new WeakMap();
  function i(l, c) {
    return (
      c === EquirectangularReflectionMapping
        ? (l.mapping = CubeReflectionMapping)
        : c === EquirectangularRefractionMapping &&
          (l.mapping = CubeRefractionMapping),
      l
    );
  }
  function s(l) {
    if (l && l.isTexture) {
      const c = l.mapping;
      if (
        c === EquirectangularReflectionMapping ||
        c === EquirectangularRefractionMapping
      )
        if (e.has(l)) {
          const h = e.get(l).texture;
          return i(h, l.mapping);
        } else {
          const h = l.image;
          if (h && h.height > 0) {
            const d = new WebGLCubeRenderTarget(h.height);
            return (
              d.fromEquirectangularTexture(r, l),
              e.set(l, d),
              l.addEventListener("dispose", a),
              i(d.texture, l.mapping)
            );
          } else return null;
        }
    }
    return l;
  }
  function a(l) {
    const c = l.target;
    c.removeEventListener("dispose", a);
    const h = e.get(c);
    h !== void 0 && (e.delete(c), h.dispose());
  }
  function o() {
    e = new WeakMap();
  }
  return { get: s, dispose: o };
}
const LOD_MIN = 4,
  EXTRA_LOD_SIGMA = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582],
  MAX_SAMPLES = 20,
  _flatCamera = new OrthographicCamera(),
  _clearColor$1 = new Color();
let _oldTarget = null,
  _oldActiveCubeFace = 0,
  _oldActiveMipmapLevel = 0,
  _oldXrEnabled = !1;
const PHI = (1 + Math.sqrt(5)) / 2,
  INV_PHI = 1 / PHI,
  _axisDirections = [
    new Vector3(-PHI, INV_PHI, 0),
    new Vector3(PHI, INV_PHI, 0),
    new Vector3(-INV_PHI, 0, PHI),
    new Vector3(INV_PHI, 0, PHI),
    new Vector3(0, PHI, -INV_PHI),
    new Vector3(0, PHI, INV_PHI),
    new Vector3(-1, 1, -1),
    new Vector3(1, 1, -1),
    new Vector3(-1, 1, 1),
    new Vector3(1, 1, 1),
  ],
  _origin = new Vector3();
class PMREMGenerator {
  constructor(e) {
    ((this._renderer = e),
      (this._pingPongRenderTarget = null),
      (this._lodMax = 0),
      (this._cubeSize = 0),
      (this._lodPlanes = []),
      (this._sizeLods = []),
      (this._sigmas = []),
      (this._blurMaterial = null),
      (this._cubemapMaterial = null),
      (this._equirectMaterial = null),
      this._compileMaterial(this._blurMaterial));
  }
  fromScene(e, i = 0, s = 0.1, a = 100, o = {}) {
    const { size: l = 256, position: c = _origin } = o;
    ((_oldTarget = this._renderer.getRenderTarget()),
      (_oldActiveCubeFace = this._renderer.getActiveCubeFace()),
      (_oldActiveMipmapLevel = this._renderer.getActiveMipmapLevel()),
      (_oldXrEnabled = this._renderer.xr.enabled),
      (this._renderer.xr.enabled = !1),
      this._setSize(l));
    const h = this._allocateTargets();
    return (
      (h.depthBuffer = !0),
      this._sceneToCubeUV(e, s, a, h, c),
      i > 0 && this._blur(h, 0, 0, i),
      this._applyPMREM(h),
      this._cleanup(h),
      h
    );
  }
  fromEquirectangular(e, i = null) {
    return this._fromTexture(e, i);
  }
  fromCubemap(e, i = null) {
    return this._fromTexture(e, i);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null &&
      ((this._cubemapMaterial = _getCubemapMaterial()),
      this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null &&
      ((this._equirectMaterial = _getEquirectMaterial()),
      this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    (this._dispose(),
      this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
      this._equirectMaterial !== null && this._equirectMaterial.dispose());
  }
  _setSize(e) {
    ((this._lodMax = Math.floor(Math.log2(e))),
      (this._cubeSize = Math.pow(2, this._lodMax)));
  }
  _dispose() {
    (this._blurMaterial !== null && this._blurMaterial.dispose(),
      this._pingPongRenderTarget !== null &&
        this._pingPongRenderTarget.dispose());
    for (let e = 0; e < this._lodPlanes.length; e++)
      this._lodPlanes[e].dispose();
  }
  _cleanup(e) {
    (this._renderer.setRenderTarget(
      _oldTarget,
      _oldActiveCubeFace,
      _oldActiveMipmapLevel,
    ),
      (this._renderer.xr.enabled = _oldXrEnabled),
      (e.scissorTest = !1),
      _setViewport(e, 0, 0, e.width, e.height));
  }
  _fromTexture(e, i) {
    (e.mapping === CubeReflectionMapping || e.mapping === CubeRefractionMapping
      ? this._setSize(
          e.image.length === 0
            ? 16
            : e.image[0].width || e.image[0].image.width,
        )
      : this._setSize(e.image.width / 4),
      (_oldTarget = this._renderer.getRenderTarget()),
      (_oldActiveCubeFace = this._renderer.getActiveCubeFace()),
      (_oldActiveMipmapLevel = this._renderer.getActiveMipmapLevel()),
      (_oldXrEnabled = this._renderer.xr.enabled),
      (this._renderer.xr.enabled = !1));
    const s = i || this._allocateTargets();
    return (
      this._textureToCubeUV(e, s),
      this._applyPMREM(s),
      this._cleanup(s),
      s
    );
  }
  _allocateTargets() {
    const e = 3 * Math.max(this._cubeSize, 112),
      i = 4 * this._cubeSize,
      s = {
        magFilter: LinearFilter,
        minFilter: LinearFilter,
        generateMipmaps: !1,
        type: HalfFloatType,
        format: RGBAFormat,
        colorSpace: LinearSRGBColorSpace,
        depthBuffer: !1,
      },
      a = _createRenderTarget(e, i, s);
    if (
      this._pingPongRenderTarget === null ||
      this._pingPongRenderTarget.width !== e ||
      this._pingPongRenderTarget.height !== i
    ) {
      (this._pingPongRenderTarget !== null && this._dispose(),
        (this._pingPongRenderTarget = _createRenderTarget(e, i, s)));
      const { _lodMax: o } = this;
      (({
        sizeLods: this._sizeLods,
        lodPlanes: this._lodPlanes,
        sigmas: this._sigmas,
      } = _createPlanes(o)),
        (this._blurMaterial = _getBlurShader(o, e, i)));
    }
    return a;
  }
  _compileMaterial(e) {
    const i = new Mesh(this._lodPlanes[0], e);
    this._renderer.compile(i, _flatCamera);
  }
  _sceneToCubeUV(e, i, s, a, o) {
    const h = new PerspectiveCamera(90, 1, i, s),
      d = [1, -1, 1, 1, 1, 1],
      p = [1, 1, 1, -1, -1, -1],
      f = this._renderer,
      _ = f.autoClear,
      x = f.toneMapping;
    (f.getClearColor(_clearColor$1),
      (f.toneMapping = NoToneMapping),
      (f.autoClear = !1),
      f.state.buffers.depth.getReversed() &&
        (f.setRenderTarget(a), f.clearDepth(), f.setRenderTarget(null)));
    const T = new MeshBasicMaterial({
        name: "PMREM.Background",
        side: BackSide,
        depthWrite: !1,
        depthTest: !1,
      }),
      M = new Mesh(new BoxGeometry(), T);
    let w = !1;
    const D = e.background;
    D
      ? D.isColor && (T.color.copy(D), (e.background = null), (w = !0))
      : (T.color.copy(_clearColor$1), (w = !0));
    for (let R = 0; R < 6; R++) {
      const P = R % 3;
      P === 0
        ? (h.up.set(0, d[R], 0),
          h.position.set(o.x, o.y, o.z),
          h.lookAt(o.x + p[R], o.y, o.z))
        : P === 1
          ? (h.up.set(0, 0, d[R]),
            h.position.set(o.x, o.y, o.z),
            h.lookAt(o.x, o.y + p[R], o.z))
          : (h.up.set(0, d[R], 0),
            h.position.set(o.x, o.y, o.z),
            h.lookAt(o.x, o.y, o.z + p[R]));
      const U = this._cubeSize;
      (_setViewport(a, P * U, R > 2 ? U : 0, U, U),
        f.setRenderTarget(a),
        w && f.render(M, h),
        f.render(e, h));
    }
    (M.geometry.dispose(),
      M.material.dispose(),
      (f.toneMapping = x),
      (f.autoClear = _),
      (e.background = D));
  }
  _textureToCubeUV(e, i) {
    const s = this._renderer,
      a =
        e.mapping === CubeReflectionMapping ||
        e.mapping === CubeRefractionMapping;
    a
      ? (this._cubemapMaterial === null &&
          (this._cubemapMaterial = _getCubemapMaterial()),
        (this._cubemapMaterial.uniforms.flipEnvMap.value =
          e.isRenderTargetTexture === !1 ? -1 : 1))
      : this._equirectMaterial === null &&
        (this._equirectMaterial = _getEquirectMaterial());
    const o = a ? this._cubemapMaterial : this._equirectMaterial,
      l = new Mesh(this._lodPlanes[0], o),
      c = o.uniforms;
    c.envMap.value = e;
    const h = this._cubeSize;
    (_setViewport(i, 0, 0, 3 * h, 2 * h),
      s.setRenderTarget(i),
      s.render(l, _flatCamera));
  }
  _applyPMREM(e) {
    const i = this._renderer,
      s = i.autoClear;
    i.autoClear = !1;
    const a = this._lodPlanes.length;
    for (let o = 1; o < a; o++) {
      const l = Math.sqrt(
          this._sigmas[o] * this._sigmas[o] -
            this._sigmas[o - 1] * this._sigmas[o - 1],
        ),
        c = _axisDirections[(a - o - 1) % _axisDirections.length];
      this._blur(e, o - 1, o, l, c);
    }
    i.autoClear = s;
  }
  _blur(e, i, s, a, o) {
    const l = this._pingPongRenderTarget;
    (this._halfBlur(e, l, i, s, a, "latitudinal", o),
      this._halfBlur(l, e, s, s, a, "longitudinal", o));
  }
  _halfBlur(e, i, s, a, o, l, c) {
    const h = this._renderer,
      d = this._blurMaterial;
    l !== "latitudinal" &&
      l !== "longitudinal" &&
      console.error(
        "blur direction must be either latitudinal or longitudinal!",
      );
    const p = 3,
      f = new Mesh(this._lodPlanes[a], d),
      _ = d.uniforms,
      x = this._sizeLods[s] - 1,
      b = isFinite(o)
        ? Math.PI / (2 * x)
        : (2 * Math.PI) / (2 * MAX_SAMPLES - 1),
      T = o / b,
      M = isFinite(o) ? 1 + Math.floor(p * T) : MAX_SAMPLES;
    M > MAX_SAMPLES &&
      console.warn(
        `sigmaRadians, ${o}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${MAX_SAMPLES}`,
      );
    const w = [];
    let D = 0;
    for (let N = 0; N < MAX_SAMPLES; ++N) {
      const H = N / T,
        F = Math.exp((-H * H) / 2);
      (w.push(F), N === 0 ? (D += F) : N < M && (D += 2 * F));
    }
    for (let N = 0; N < w.length; N++) w[N] = w[N] / D;
    ((_.envMap.value = e.texture),
      (_.samples.value = M),
      (_.weights.value = w),
      (_.latitudinal.value = l === "latitudinal"),
      c && (_.poleAxis.value = c));
    const { _lodMax: R } = this;
    ((_.dTheta.value = b), (_.mipInt.value = R - s));
    const P = this._sizeLods[a],
      U = 3 * P * (a > R - LOD_MIN ? a - R + LOD_MIN : 0),
      O = 4 * (this._cubeSize - P);
    (_setViewport(i, U, O, 3 * P, 2 * P),
      h.setRenderTarget(i),
      h.render(f, _flatCamera));
  }
}
function _createPlanes(r) {
  const e = [],
    i = [],
    s = [];
  let a = r;
  const o = r - LOD_MIN + 1 + EXTRA_LOD_SIGMA.length;
  for (let l = 0; l < o; l++) {
    const c = Math.pow(2, a);
    i.push(c);
    let h = 1 / c;
    (l > r - LOD_MIN
      ? (h = EXTRA_LOD_SIGMA[l - r + LOD_MIN - 1])
      : l === 0 && (h = 0),
      s.push(h));
    const d = 1 / (c - 2),
      p = -d,
      f = 1 + d,
      _ = [p, p, f, p, f, f, p, p, f, f, p, f],
      x = 6,
      b = 6,
      T = 3,
      M = 2,
      w = 1,
      D = new Float32Array(T * b * x),
      R = new Float32Array(M * b * x),
      P = new Float32Array(w * b * x);
    for (let O = 0; O < x; O++) {
      const N = ((O % 3) * 2) / 3 - 1,
        H = O > 2 ? 0 : -1,
        F = [
          N,
          H,
          0,
          N + 2 / 3,
          H,
          0,
          N + 2 / 3,
          H + 1,
          0,
          N,
          H,
          0,
          N + 2 / 3,
          H + 1,
          0,
          N,
          H + 1,
          0,
        ];
      (D.set(F, T * b * O), R.set(_, M * b * O));
      const k = [O, O, O, O, O, O];
      P.set(k, w * b * O);
    }
    const U = new BufferGeometry();
    (U.setAttribute("position", new BufferAttribute(D, T)),
      U.setAttribute("uv", new BufferAttribute(R, M)),
      U.setAttribute("faceIndex", new BufferAttribute(P, w)),
      e.push(U),
      a > LOD_MIN && a--);
  }
  return { lodPlanes: e, sizeLods: i, sigmas: s };
}
function _createRenderTarget(r, e, i) {
  const s = new WebGLRenderTarget(r, e, i);
  return (
    (s.texture.mapping = CubeUVReflectionMapping),
    (s.texture.name = "PMREM.cubeUv"),
    (s.scissorTest = !0),
    s
  );
}
function _setViewport(r, e, i, s, a) {
  (r.viewport.set(e, i, s, a), r.scissor.set(e, i, s, a));
}
function _getBlurShader(r, e, i) {
  const s = new Float32Array(MAX_SAMPLES),
    a = new Vector3(0, 1, 0);
  return new ShaderMaterial({
    name: "SphericalGaussianBlur",
    defines: {
      n: MAX_SAMPLES,
      CUBEUV_TEXEL_WIDTH: 1 / e,
      CUBEUV_TEXEL_HEIGHT: 1 / i,
      CUBEUV_MAX_MIP: `${r}.0`,
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: s },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: a },
    },
    vertexShader: _getCommonVertexShader(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,
    blending: NoBlending,
    depthTest: !1,
    depthWrite: !1,
  });
}
function _getEquirectMaterial() {
  return new ShaderMaterial({
    name: "EquirectangularToCubeUV",
    uniforms: { envMap: { value: null } },
    vertexShader: _getCommonVertexShader(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,
    blending: NoBlending,
    depthTest: !1,
    depthWrite: !1,
  });
}
function _getCubemapMaterial() {
  return new ShaderMaterial({
    name: "CubemapToCubeUV",
    uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } },
    vertexShader: _getCommonVertexShader(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,
    blending: NoBlending,
    depthTest: !1,
    depthWrite: !1,
  });
}
function _getCommonVertexShader() {
  return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
}
function WebGLCubeUVMaps(r) {
  let e = new WeakMap(),
    i = null;
  function s(c) {
    if (c && c.isTexture) {
      const h = c.mapping,
        d =
          h === EquirectangularReflectionMapping ||
          h === EquirectangularRefractionMapping,
        p = h === CubeReflectionMapping || h === CubeRefractionMapping;
      if (d || p) {
        let f = e.get(c);
        const _ = f !== void 0 ? f.texture.pmremVersion : 0;
        if (c.isRenderTargetTexture && c.pmremVersion !== _)
          return (
            i === null && (i = new PMREMGenerator(r)),
            (f = d ? i.fromEquirectangular(c, f) : i.fromCubemap(c, f)),
            (f.texture.pmremVersion = c.pmremVersion),
            e.set(c, f),
            f.texture
          );
        if (f !== void 0) return f.texture;
        {
          const x = c.image;
          return (d && x && x.height > 0) || (p && x && a(x))
            ? (i === null && (i = new PMREMGenerator(r)),
              (f = d ? i.fromEquirectangular(c) : i.fromCubemap(c)),
              (f.texture.pmremVersion = c.pmremVersion),
              e.set(c, f),
              c.addEventListener("dispose", o),
              f.texture)
            : null;
        }
      }
    }
    return c;
  }
  function a(c) {
    let h = 0;
    const d = 6;
    for (let p = 0; p < d; p++) c[p] !== void 0 && h++;
    return h === d;
  }
  function o(c) {
    const h = c.target;
    h.removeEventListener("dispose", o);
    const d = e.get(h);
    d !== void 0 && (e.delete(h), d.dispose());
  }
  function l() {
    ((e = new WeakMap()), i !== null && (i.dispose(), (i = null)));
  }
  return { get: s, dispose: l };
}
function WebGLExtensions(r) {
  const e = {};
  function i(s) {
    if (e[s] !== void 0) return e[s];
    let a;
    switch (s) {
      case "WEBGL_depth_texture":
        a =
          r.getExtension("WEBGL_depth_texture") ||
          r.getExtension("MOZ_WEBGL_depth_texture") ||
          r.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        a =
          r.getExtension("EXT_texture_filter_anisotropic") ||
          r.getExtension("MOZ_EXT_texture_filter_anisotropic") ||
          r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        a =
          r.getExtension("WEBGL_compressed_texture_s3tc") ||
          r.getExtension("MOZ_WEBGL_compressed_texture_s3tc") ||
          r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        a =
          r.getExtension("WEBGL_compressed_texture_pvrtc") ||
          r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        a = r.getExtension(s);
    }
    return ((e[s] = a), a);
  }
  return {
    has: function (s) {
      return i(s) !== null;
    },
    init: function () {
      (i("EXT_color_buffer_float"),
        i("WEBGL_clip_cull_distance"),
        i("OES_texture_float_linear"),
        i("EXT_color_buffer_half_float"),
        i("WEBGL_multisampled_render_to_texture"),
        i("WEBGL_render_shared_exponent"));
    },
    get: function (s) {
      const a = i(s);
      return (
        a === null &&
          warnOnce("THREE.WebGLRenderer: " + s + " extension not supported."),
        a
      );
    },
  };
}
function WebGLGeometries(r, e, i, s) {
  const a = {},
    o = new WeakMap();
  function l(f) {
    const _ = f.target;
    _.index !== null && e.remove(_.index);
    for (const b in _.attributes) e.remove(_.attributes[b]);
    (_.removeEventListener("dispose", l), delete a[_.id]);
    const x = o.get(_);
    (x && (e.remove(x), o.delete(_)),
      s.releaseStatesOfGeometry(_),
      _.isInstancedBufferGeometry === !0 && delete _._maxInstanceCount,
      i.memory.geometries--);
  }
  function c(f, _) {
    return (
      a[_.id] === !0 ||
        (_.addEventListener("dispose", l),
        (a[_.id] = !0),
        i.memory.geometries++),
      _
    );
  }
  function h(f) {
    const _ = f.attributes;
    for (const x in _) e.update(_[x], r.ARRAY_BUFFER);
  }
  function d(f) {
    const _ = [],
      x = f.index,
      b = f.attributes.position;
    let T = 0;
    if (x !== null) {
      const D = x.array;
      T = x.version;
      for (let R = 0, P = D.length; R < P; R += 3) {
        const U = D[R + 0],
          O = D[R + 1],
          N = D[R + 2];
        _.push(U, O, O, N, N, U);
      }
    } else if (b !== void 0) {
      const D = b.array;
      T = b.version;
      for (let R = 0, P = D.length / 3 - 1; R < P; R += 3) {
        const U = R + 0,
          O = R + 1,
          N = R + 2;
        _.push(U, O, O, N, N, U);
      }
    } else return;
    const M = new (
      arrayNeedsUint32(_) ? Uint32BufferAttribute : Uint16BufferAttribute
    )(_, 1);
    M.version = T;
    const w = o.get(f);
    (w && e.remove(w), o.set(f, M));
  }
  function p(f) {
    const _ = o.get(f);
    if (_) {
      const x = f.index;
      x !== null && _.version < x.version && d(f);
    } else d(f);
    return o.get(f);
  }
  return { get: c, update: h, getWireframeAttribute: p };
}
function WebGLIndexedBufferRenderer(r, e, i) {
  let s;
  function a(_) {
    s = _;
  }
  let o, l;
  function c(_) {
    ((o = _.type), (l = _.bytesPerElement));
  }
  function h(_, x) {
    (r.drawElements(s, x, o, _ * l), i.update(x, s, 1));
  }
  function d(_, x, b) {
    b !== 0 && (r.drawElementsInstanced(s, x, o, _ * l, b), i.update(x, s, b));
  }
  function p(_, x, b) {
    if (b === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s, x, 0, o, _, 0, b);
    let M = 0;
    for (let w = 0; w < b; w++) M += x[w];
    i.update(M, s, 1);
  }
  function f(_, x, b, T) {
    if (b === 0) return;
    const M = e.get("WEBGL_multi_draw");
    if (M === null) for (let w = 0; w < _.length; w++) d(_[w] / l, x[w], T[w]);
    else {
      M.multiDrawElementsInstancedWEBGL(s, x, 0, o, _, 0, T, 0, b);
      let w = 0;
      for (let D = 0; D < b; D++) w += x[D] * T[D];
      i.update(w, s, 1);
    }
  }
  ((this.setMode = a),
    (this.setIndex = c),
    (this.render = h),
    (this.renderInstances = d),
    (this.renderMultiDraw = p),
    (this.renderMultiDrawInstances = f));
}
function WebGLInfo(r) {
  const e = { geometries: 0, textures: 0 },
    i = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function s(o, l, c) {
    switch ((i.calls++, l)) {
      case r.TRIANGLES:
        i.triangles += c * (o / 3);
        break;
      case r.LINES:
        i.lines += c * (o / 2);
        break;
      case r.LINE_STRIP:
        i.lines += c * (o - 1);
        break;
      case r.LINE_LOOP:
        i.lines += c * o;
        break;
      case r.POINTS:
        i.points += c * o;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", l);
        break;
    }
  }
  function a() {
    ((i.calls = 0), (i.triangles = 0), (i.points = 0), (i.lines = 0));
  }
  return {
    memory: e,
    render: i,
    programs: null,
    autoReset: !0,
    reset: a,
    update: s,
  };
}
function WebGLMorphtargets(r, e, i) {
  const s = new WeakMap(),
    a = new Vector4();
  function o(l, c, h) {
    const d = l.morphTargetInfluences,
      p =
        c.morphAttributes.position ||
        c.morphAttributes.normal ||
        c.morphAttributes.color,
      f = p !== void 0 ? p.length : 0;
    let _ = s.get(c);
    if (_ === void 0 || _.count !== f) {
      let F = function () {
        (N.dispose(), s.delete(c), c.removeEventListener("dispose", F));
      };
      _ !== void 0 && _.texture.dispose();
      const x = c.morphAttributes.position !== void 0,
        b = c.morphAttributes.normal !== void 0,
        T = c.morphAttributes.color !== void 0,
        M = c.morphAttributes.position || [],
        w = c.morphAttributes.normal || [],
        D = c.morphAttributes.color || [];
      let R = 0;
      (x === !0 && (R = 1), b === !0 && (R = 2), T === !0 && (R = 3));
      let P = c.attributes.position.count * R,
        U = 1;
      P > e.maxTextureSize &&
        ((U = Math.ceil(P / e.maxTextureSize)), (P = e.maxTextureSize));
      const O = new Float32Array(P * U * 4 * f),
        N = new DataArrayTexture(O, P, U, f);
      ((N.type = FloatType), (N.needsUpdate = !0));
      const H = R * 4;
      for (let k = 0; k < f; k++) {
        const W = M[k],
          $ = w[k],
          Z = D[k],
          J = P * U * 4 * k;
        for (let se = 0; se < W.count; se++) {
          const re = se * H;
          (x === !0 &&
            (a.fromBufferAttribute(W, se),
            (O[J + re + 0] = a.x),
            (O[J + re + 1] = a.y),
            (O[J + re + 2] = a.z),
            (O[J + re + 3] = 0)),
            b === !0 &&
              (a.fromBufferAttribute($, se),
              (O[J + re + 4] = a.x),
              (O[J + re + 5] = a.y),
              (O[J + re + 6] = a.z),
              (O[J + re + 7] = 0)),
            T === !0 &&
              (a.fromBufferAttribute(Z, se),
              (O[J + re + 8] = a.x),
              (O[J + re + 9] = a.y),
              (O[J + re + 10] = a.z),
              (O[J + re + 11] = Z.itemSize === 4 ? a.w : 1)));
        }
      }
      ((_ = { count: f, texture: N, size: new Vector2(P, U) }),
        s.set(c, _),
        c.addEventListener("dispose", F));
    }
    if (l.isInstancedMesh === !0 && l.morphTexture !== null)
      h.getUniforms().setValue(r, "morphTexture", l.morphTexture, i);
    else {
      let x = 0;
      for (let T = 0; T < d.length; T++) x += d[T];
      const b = c.morphTargetsRelative ? 1 : 1 - x;
      (h.getUniforms().setValue(r, "morphTargetBaseInfluence", b),
        h.getUniforms().setValue(r, "morphTargetInfluences", d));
    }
    (h.getUniforms().setValue(r, "morphTargetsTexture", _.texture, i),
      h.getUniforms().setValue(r, "morphTargetsTextureSize", _.size));
  }
  return { update: o };
}
function WebGLObjects(r, e, i, s) {
  let a = new WeakMap();
  function o(h) {
    const d = s.render.frame,
      p = h.geometry,
      f = e.get(h, p);
    if (
      (a.get(f) !== d && (e.update(f), a.set(f, d)),
      h.isInstancedMesh &&
        (h.hasEventListener("dispose", c) === !1 &&
          h.addEventListener("dispose", c),
        a.get(h) !== d &&
          (i.update(h.instanceMatrix, r.ARRAY_BUFFER),
          h.instanceColor !== null && i.update(h.instanceColor, r.ARRAY_BUFFER),
          a.set(h, d))),
      h.isSkinnedMesh)
    ) {
      const _ = h.skeleton;
      a.get(_) !== d && (_.update(), a.set(_, d));
    }
    return f;
  }
  function l() {
    a = new WeakMap();
  }
  function c(h) {
    const d = h.target;
    (d.removeEventListener("dispose", c),
      i.remove(d.instanceMatrix),
      d.instanceColor !== null && i.remove(d.instanceColor));
  }
  return { update: o, dispose: l };
}
const emptyTexture = new Texture(),
  emptyShadowTexture = new DepthTexture(1, 1),
  emptyArrayTexture = new DataArrayTexture(),
  empty3dTexture = new Data3DTexture(),
  emptyCubeTexture = new CubeTexture(),
  arrayCacheF32 = [],
  arrayCacheI32 = [],
  mat4array = new Float32Array(16),
  mat3array = new Float32Array(9),
  mat2array = new Float32Array(4);
function flatten(r, e, i) {
  const s = r[0];
  if (s <= 0 || s > 0) return r;
  const a = e * i;
  let o = arrayCacheF32[a];
  if (
    (o === void 0 && ((o = new Float32Array(a)), (arrayCacheF32[a] = o)),
    e !== 0)
  ) {
    s.toArray(o, 0);
    for (let l = 1, c = 0; l !== e; ++l) ((c += i), r[l].toArray(o, c));
  }
  return o;
}
function arraysEqual(r, e) {
  if (r.length !== e.length) return !1;
  for (let i = 0, s = r.length; i < s; i++) if (r[i] !== e[i]) return !1;
  return !0;
}
function copyArray(r, e) {
  for (let i = 0, s = e.length; i < s; i++) r[i] = e[i];
}
function allocTexUnits(r, e) {
  let i = arrayCacheI32[e];
  i === void 0 && ((i = new Int32Array(e)), (arrayCacheI32[e] = i));
  for (let s = 0; s !== e; ++s) i[s] = r.allocateTextureUnit();
  return i;
}
function setValueV1f(r, e) {
  const i = this.cache;
  i[0] !== e && (r.uniform1f(this.addr, e), (i[0] = e));
}
function setValueV2f(r, e) {
  const i = this.cache;
  if (e.x !== void 0)
    (i[0] !== e.x || i[1] !== e.y) &&
      (r.uniform2f(this.addr, e.x, e.y), (i[0] = e.x), (i[1] = e.y));
  else {
    if (arraysEqual(i, e)) return;
    (r.uniform2fv(this.addr, e), copyArray(i, e));
  }
}
function setValueV3f(r, e) {
  const i = this.cache;
  if (e.x !== void 0)
    (i[0] !== e.x || i[1] !== e.y || i[2] !== e.z) &&
      (r.uniform3f(this.addr, e.x, e.y, e.z),
      (i[0] = e.x),
      (i[1] = e.y),
      (i[2] = e.z));
  else if (e.r !== void 0)
    (i[0] !== e.r || i[1] !== e.g || i[2] !== e.b) &&
      (r.uniform3f(this.addr, e.r, e.g, e.b),
      (i[0] = e.r),
      (i[1] = e.g),
      (i[2] = e.b));
  else {
    if (arraysEqual(i, e)) return;
    (r.uniform3fv(this.addr, e), copyArray(i, e));
  }
}
function setValueV4f(r, e) {
  const i = this.cache;
  if (e.x !== void 0)
    (i[0] !== e.x || i[1] !== e.y || i[2] !== e.z || i[3] !== e.w) &&
      (r.uniform4f(this.addr, e.x, e.y, e.z, e.w),
      (i[0] = e.x),
      (i[1] = e.y),
      (i[2] = e.z),
      (i[3] = e.w));
  else {
    if (arraysEqual(i, e)) return;
    (r.uniform4fv(this.addr, e), copyArray(i, e));
  }
}
function setValueM2(r, e) {
  const i = this.cache,
    s = e.elements;
  if (s === void 0) {
    if (arraysEqual(i, e)) return;
    (r.uniformMatrix2fv(this.addr, !1, e), copyArray(i, e));
  } else {
    if (arraysEqual(i, s)) return;
    (mat2array.set(s),
      r.uniformMatrix2fv(this.addr, !1, mat2array),
      copyArray(i, s));
  }
}
function setValueM3(r, e) {
  const i = this.cache,
    s = e.elements;
  if (s === void 0) {
    if (arraysEqual(i, e)) return;
    (r.uniformMatrix3fv(this.addr, !1, e), copyArray(i, e));
  } else {
    if (arraysEqual(i, s)) return;
    (mat3array.set(s),
      r.uniformMatrix3fv(this.addr, !1, mat3array),
      copyArray(i, s));
  }
}
function setValueM4(r, e) {
  const i = this.cache,
    s = e.elements;
  if (s === void 0) {
    if (arraysEqual(i, e)) return;
    (r.uniformMatrix4fv(this.addr, !1, e), copyArray(i, e));
  } else {
    if (arraysEqual(i, s)) return;
    (mat4array.set(s),
      r.uniformMatrix4fv(this.addr, !1, mat4array),
      copyArray(i, s));
  }
}
function setValueV1i(r, e) {
  const i = this.cache;
  i[0] !== e && (r.uniform1i(this.addr, e), (i[0] = e));
}
function setValueV2i(r, e) {
  const i = this.cache;
  if (e.x !== void 0)
    (i[0] !== e.x || i[1] !== e.y) &&
      (r.uniform2i(this.addr, e.x, e.y), (i[0] = e.x), (i[1] = e.y));
  else {
    if (arraysEqual(i, e)) return;
    (r.uniform2iv(this.addr, e), copyArray(i, e));
  }
}
function setValueV3i(r, e) {
  const i = this.cache;
  if (e.x !== void 0)
    (i[0] !== e.x || i[1] !== e.y || i[2] !== e.z) &&
      (r.uniform3i(this.addr, e.x, e.y, e.z),
      (i[0] = e.x),
      (i[1] = e.y),
      (i[2] = e.z));
  else {
    if (arraysEqual(i, e)) return;
    (r.uniform3iv(this.addr, e), copyArray(i, e));
  }
}
function setValueV4i(r, e) {
  const i = this.cache;
  if (e.x !== void 0)
    (i[0] !== e.x || i[1] !== e.y || i[2] !== e.z || i[3] !== e.w) &&
      (r.uniform4i(this.addr, e.x, e.y, e.z, e.w),
      (i[0] = e.x),
      (i[1] = e.y),
      (i[2] = e.z),
      (i[3] = e.w));
  else {
    if (arraysEqual(i, e)) return;
    (r.uniform4iv(this.addr, e), copyArray(i, e));
  }
}
function setValueV1ui(r, e) {
  const i = this.cache;
  i[0] !== e && (r.uniform1ui(this.addr, e), (i[0] = e));
}
function setValueV2ui(r, e) {
  const i = this.cache;
  if (e.x !== void 0)
    (i[0] !== e.x || i[1] !== e.y) &&
      (r.uniform2ui(this.addr, e.x, e.y), (i[0] = e.x), (i[1] = e.y));
  else {
    if (arraysEqual(i, e)) return;
    (r.uniform2uiv(this.addr, e), copyArray(i, e));
  }
}
function setValueV3ui(r, e) {
  const i = this.cache;
  if (e.x !== void 0)
    (i[0] !== e.x || i[1] !== e.y || i[2] !== e.z) &&
      (r.uniform3ui(this.addr, e.x, e.y, e.z),
      (i[0] = e.x),
      (i[1] = e.y),
      (i[2] = e.z));
  else {
    if (arraysEqual(i, e)) return;
    (r.uniform3uiv(this.addr, e), copyArray(i, e));
  }
}
function setValueV4ui(r, e) {
  const i = this.cache;
  if (e.x !== void 0)
    (i[0] !== e.x || i[1] !== e.y || i[2] !== e.z || i[3] !== e.w) &&
      (r.uniform4ui(this.addr, e.x, e.y, e.z, e.w),
      (i[0] = e.x),
      (i[1] = e.y),
      (i[2] = e.z),
      (i[3] = e.w));
  else {
    if (arraysEqual(i, e)) return;
    (r.uniform4uiv(this.addr, e), copyArray(i, e));
  }
}
function setValueT1(r, e, i) {
  const s = this.cache,
    a = i.allocateTextureUnit();
  s[0] !== a && (r.uniform1i(this.addr, a), (s[0] = a));
  let o;
  (this.type === r.SAMPLER_2D_SHADOW
    ? ((emptyShadowTexture.compareFunction = LessEqualCompare),
      (o = emptyShadowTexture))
    : (o = emptyTexture),
    i.setTexture2D(e || o, a));
}
function setValueT3D1(r, e, i) {
  const s = this.cache,
    a = i.allocateTextureUnit();
  (s[0] !== a && (r.uniform1i(this.addr, a), (s[0] = a)),
    i.setTexture3D(e || empty3dTexture, a));
}
function setValueT6(r, e, i) {
  const s = this.cache,
    a = i.allocateTextureUnit();
  (s[0] !== a && (r.uniform1i(this.addr, a), (s[0] = a)),
    i.setTextureCube(e || emptyCubeTexture, a));
}
function setValueT2DArray1(r, e, i) {
  const s = this.cache,
    a = i.allocateTextureUnit();
  (s[0] !== a && (r.uniform1i(this.addr, a), (s[0] = a)),
    i.setTexture2DArray(e || emptyArrayTexture, a));
}
function getSingularSetter(r) {
  switch (r) {
    case 5126:
      return setValueV1f;
    case 35664:
      return setValueV2f;
    case 35665:
      return setValueV3f;
    case 35666:
      return setValueV4f;
    case 35674:
      return setValueM2;
    case 35675:
      return setValueM3;
    case 35676:
      return setValueM4;
    case 5124:
    case 35670:
      return setValueV1i;
    case 35667:
    case 35671:
      return setValueV2i;
    case 35668:
    case 35672:
      return setValueV3i;
    case 35669:
    case 35673:
      return setValueV4i;
    case 5125:
      return setValueV1ui;
    case 36294:
      return setValueV2ui;
    case 36295:
      return setValueV3ui;
    case 36296:
      return setValueV4ui;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return setValueT1;
    case 35679:
    case 36299:
    case 36307:
      return setValueT3D1;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return setValueT6;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return setValueT2DArray1;
  }
}
function setValueV1fArray(r, e) {
  r.uniform1fv(this.addr, e);
}
function setValueV2fArray(r, e) {
  const i = flatten(e, this.size, 2);
  r.uniform2fv(this.addr, i);
}
function setValueV3fArray(r, e) {
  const i = flatten(e, this.size, 3);
  r.uniform3fv(this.addr, i);
}
function setValueV4fArray(r, e) {
  const i = flatten(e, this.size, 4);
  r.uniform4fv(this.addr, i);
}
function setValueM2Array(r, e) {
  const i = flatten(e, this.size, 4);
  r.uniformMatrix2fv(this.addr, !1, i);
}
function setValueM3Array(r, e) {
  const i = flatten(e, this.size, 9);
  r.uniformMatrix3fv(this.addr, !1, i);
}
function setValueM4Array(r, e) {
  const i = flatten(e, this.size, 16);
  r.uniformMatrix4fv(this.addr, !1, i);
}
function setValueV1iArray(r, e) {
  r.uniform1iv(this.addr, e);
}
function setValueV2iArray(r, e) {
  r.uniform2iv(this.addr, e);
}
function setValueV3iArray(r, e) {
  r.uniform3iv(this.addr, e);
}
function setValueV4iArray(r, e) {
  r.uniform4iv(this.addr, e);
}
function setValueV1uiArray(r, e) {
  r.uniform1uiv(this.addr, e);
}
function setValueV2uiArray(r, e) {
  r.uniform2uiv(this.addr, e);
}
function setValueV3uiArray(r, e) {
  r.uniform3uiv(this.addr, e);
}
function setValueV4uiArray(r, e) {
  r.uniform4uiv(this.addr, e);
}
function setValueT1Array(r, e, i) {
  const s = this.cache,
    a = e.length,
    o = allocTexUnits(i, a);
  arraysEqual(s, o) || (r.uniform1iv(this.addr, o), copyArray(s, o));
  for (let l = 0; l !== a; ++l) i.setTexture2D(e[l] || emptyTexture, o[l]);
}
function setValueT3DArray(r, e, i) {
  const s = this.cache,
    a = e.length,
    o = allocTexUnits(i, a);
  arraysEqual(s, o) || (r.uniform1iv(this.addr, o), copyArray(s, o));
  for (let l = 0; l !== a; ++l) i.setTexture3D(e[l] || empty3dTexture, o[l]);
}
function setValueT6Array(r, e, i) {
  const s = this.cache,
    a = e.length,
    o = allocTexUnits(i, a);
  arraysEqual(s, o) || (r.uniform1iv(this.addr, o), copyArray(s, o));
  for (let l = 0; l !== a; ++l)
    i.setTextureCube(e[l] || emptyCubeTexture, o[l]);
}
function setValueT2DArrayArray(r, e, i) {
  const s = this.cache,
    a = e.length,
    o = allocTexUnits(i, a);
  arraysEqual(s, o) || (r.uniform1iv(this.addr, o), copyArray(s, o));
  for (let l = 0; l !== a; ++l)
    i.setTexture2DArray(e[l] || emptyArrayTexture, o[l]);
}
function getPureArraySetter(r) {
  switch (r) {
    case 5126:
      return setValueV1fArray;
    case 35664:
      return setValueV2fArray;
    case 35665:
      return setValueV3fArray;
    case 35666:
      return setValueV4fArray;
    case 35674:
      return setValueM2Array;
    case 35675:
      return setValueM3Array;
    case 35676:
      return setValueM4Array;
    case 5124:
    case 35670:
      return setValueV1iArray;
    case 35667:
    case 35671:
      return setValueV2iArray;
    case 35668:
    case 35672:
      return setValueV3iArray;
    case 35669:
    case 35673:
      return setValueV4iArray;
    case 5125:
      return setValueV1uiArray;
    case 36294:
      return setValueV2uiArray;
    case 36295:
      return setValueV3uiArray;
    case 36296:
      return setValueV4uiArray;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return setValueT1Array;
    case 35679:
    case 36299:
    case 36307:
      return setValueT3DArray;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return setValueT6Array;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return setValueT2DArrayArray;
  }
}
class SingleUniform {
  constructor(e, i, s) {
    ((this.id = e),
      (this.addr = s),
      (this.cache = []),
      (this.type = i.type),
      (this.setValue = getSingularSetter(i.type)));
  }
}
class PureArrayUniform {
  constructor(e, i, s) {
    ((this.id = e),
      (this.addr = s),
      (this.cache = []),
      (this.type = i.type),
      (this.size = i.size),
      (this.setValue = getPureArraySetter(i.type)));
  }
}
class StructuredUniform {
  constructor(e) {
    ((this.id = e), (this.seq = []), (this.map = {}));
  }
  setValue(e, i, s) {
    const a = this.seq;
    for (let o = 0, l = a.length; o !== l; ++o) {
      const c = a[o];
      c.setValue(e, i[c.id], s);
    }
  }
}
const RePathPart = /(\w+)(\])?(\[|\.)?/g;
function addUniform(r, e) {
  (r.seq.push(e), (r.map[e.id] = e));
}
function parseUniform(r, e, i) {
  const s = r.name,
    a = s.length;
  for (RePathPart.lastIndex = 0; ;) {
    const o = RePathPart.exec(s),
      l = RePathPart.lastIndex;
    let c = o[1];
    const h = o[2] === "]",
      d = o[3];
    if ((h && (c = c | 0), d === void 0 || (d === "[" && l + 2 === a))) {
      addUniform(
        i,
        d === void 0
          ? new SingleUniform(c, r, e)
          : new PureArrayUniform(c, r, e),
      );
      break;
    } else {
      let f = i.map[c];
      (f === void 0 && ((f = new StructuredUniform(c)), addUniform(i, f)),
        (i = f));
    }
  }
}
class WebGLUniforms {
  constructor(e, i) {
    ((this.seq = []), (this.map = {}));
    const s = e.getProgramParameter(i, e.ACTIVE_UNIFORMS);
    for (let a = 0; a < s; ++a) {
      const o = e.getActiveUniform(i, a),
        l = e.getUniformLocation(i, o.name);
      parseUniform(o, l, this);
    }
  }
  setValue(e, i, s, a) {
    const o = this.map[i];
    o !== void 0 && o.setValue(e, s, a);
  }
  setOptional(e, i, s) {
    const a = i[s];
    a !== void 0 && this.setValue(e, s, a);
  }
  static upload(e, i, s, a) {
    for (let o = 0, l = i.length; o !== l; ++o) {
      const c = i[o],
        h = s[c.id];
      h.needsUpdate !== !1 && c.setValue(e, h.value, a);
    }
  }
  static seqWithValue(e, i) {
    const s = [];
    for (let a = 0, o = e.length; a !== o; ++a) {
      const l = e[a];
      l.id in i && s.push(l);
    }
    return s;
  }
}
function WebGLShader(r, e, i) {
  const s = r.createShader(e);
  return (r.shaderSource(s, i), r.compileShader(s), s);
}
const COMPLETION_STATUS_KHR = 37297;
let programIdCount = 0;
function handleSource(r, e) {
  const i = r.split(`
`),
    s = [],
    a = Math.max(e - 6, 0),
    o = Math.min(e + 6, i.length);
  for (let l = a; l < o; l++) {
    const c = l + 1;
    s.push(`${c === e ? ">" : " "} ${c}: ${i[l]}`);
  }
  return s.join(`
`);
}
const _m0$5 = new Matrix3();
function getEncodingComponents(r) {
  ColorManagement._getMatrix(_m0$5, ColorManagement.workingColorSpace, r);
  const e = `mat3( ${_m0$5.elements.map((i) => i.toFixed(4))} )`;
  switch (ColorManagement.getTransfer(r)) {
    case LinearTransfer:
      return [e, "LinearTransferOETF"];
    case SRGBTransfer:
      return [e, "sRGBTransferOETF"];
    default:
      return (
        console.warn("THREE.WebGLProgram: Unsupported color space: ", r),
        [e, "LinearTransferOETF"]
      );
  }
}
function getShaderErrors(r, e, i) {
  const s = r.getShaderParameter(e, r.COMPILE_STATUS),
    o = (r.getShaderInfoLog(e) || "").trim();
  if (s && o === "") return "";
  const l = /ERROR: 0:(\d+)/.exec(o);
  if (l) {
    const c = parseInt(l[1]);
    return (
      i.toUpperCase() +
      `

` +
      o +
      `

` +
      handleSource(r.getShaderSource(e), c)
    );
  } else return o;
}
function getTexelEncodingFunction(r, e) {
  const i = getEncodingComponents(e);
  return [
    `vec4 ${r}( vec4 value ) {`,
    `	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,
    "}",
  ].join(`
`);
}
function getToneMappingFunction(r, e) {
  let i;
  switch (e) {
    case LinearToneMapping:
      i = "Linear";
      break;
    case ReinhardToneMapping:
      i = "Reinhard";
      break;
    case CineonToneMapping:
      i = "Cineon";
      break;
    case ACESFilmicToneMapping:
      i = "ACESFilmic";
      break;
    case AgXToneMapping:
      i = "AgX";
      break;
    case NeutralToneMapping:
      i = "Neutral";
      break;
    case CustomToneMapping:
      i = "Custom";
      break;
    default:
      (console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e),
        (i = "Linear"));
  }
  return (
    "vec3 " + r + "( vec3 color ) { return " + i + "ToneMapping( color ); }"
  );
}
const _v0$m = new Vector3();
function getLuminanceFunction() {
  ColorManagement.getLuminanceCoefficients(_v0$m);
  const r = _v0$m.x.toFixed(4),
    e = _v0$m.y.toFixed(4),
    i = _v0$m.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${r}, ${e}, ${i} );`,
    "	return dot( weights, rgb );",
    "}",
  ].join(`
`);
}
function generateVertexExtensions(r) {
  return [
    r.extensionClipCullDistance
      ? "#extension GL_ANGLE_clip_cull_distance : require"
      : "",
    r.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "",
  ].filter(filterEmptyLine).join(`
`);
}
function generateDefines(r) {
  const e = [];
  for (const i in r) {
    const s = r[i];
    s !== !1 && e.push("#define " + i + " " + s);
  }
  return e.join(`
`);
}
function fetchAttributeLocations(r, e) {
  const i = {},
    s = r.getProgramParameter(e, r.ACTIVE_ATTRIBUTES);
  for (let a = 0; a < s; a++) {
    const o = r.getActiveAttrib(e, a),
      l = o.name;
    let c = 1;
    (o.type === r.FLOAT_MAT2 && (c = 2),
      o.type === r.FLOAT_MAT3 && (c = 3),
      o.type === r.FLOAT_MAT4 && (c = 4),
      (i[l] = {
        type: o.type,
        location: r.getAttribLocation(e, l),
        locationSize: c,
      }));
  }
  return i;
}
function filterEmptyLine(r) {
  return r !== "";
}
function replaceLightNums(r, e) {
  const i =
    e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return r
    .replace(/NUM_DIR_LIGHTS/g, e.numDirLights)
    .replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights)
    .replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps)
    .replace(/NUM_SPOT_LIGHT_COORDS/g, i)
    .replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights)
    .replace(/NUM_POINT_LIGHTS/g, e.numPointLights)
    .replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights)
    .replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows)
    .replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps)
    .replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows)
    .replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
}
function replaceClippingPlaneNums(r, e) {
  return r
    .replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes)
    .replace(
      /UNION_CLIPPING_PLANES/g,
      e.numClippingPlanes - e.numClipIntersection,
    );
}
const includePattern = /^[ \t]*#include +<([\w\d./]+)>/gm;
function resolveIncludes(r) {
  return r.replace(includePattern, includeReplacer);
}
const shaderChunkMap = new Map();
function includeReplacer(r, e) {
  let i = ShaderChunk[e];
  if (i === void 0) {
    const s = shaderChunkMap.get(e);
    if (s !== void 0)
      ((i = ShaderChunk[s]),
        console.warn(
          'THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',
          e,
          s,
        ));
    else throw new Error("Can not resolve #include <" + e + ">");
  }
  return resolveIncludes(i);
}
const unrollLoopPattern =
  /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function unrollLoops(r) {
  return r.replace(unrollLoopPattern, loopReplacer);
}
function loopReplacer(r, e, i, s) {
  let a = "";
  for (let o = parseInt(e); o < parseInt(i); o++)
    a += s
      .replace(/\[\s*i\s*\]/g, "[ " + o + " ]")
      .replace(/UNROLLED_LOOP_INDEX/g, o);
  return a;
}
function generatePrecision(r) {
  let e = `precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;
  return (
    r.precision === "highp"
      ? (e += `
#define HIGH_PRECISION`)
      : r.precision === "mediump"
        ? (e += `
#define MEDIUM_PRECISION`)
        : r.precision === "lowp" &&
          (e += `
#define LOW_PRECISION`),
    e
  );
}
function generateShadowMapTypeDefine(r) {
  let e = "SHADOWMAP_TYPE_BASIC";
  return (
    r.shadowMapType === PCFShadowMap
      ? (e = "SHADOWMAP_TYPE_PCF")
      : r.shadowMapType === PCFSoftShadowMap
        ? (e = "SHADOWMAP_TYPE_PCF_SOFT")
        : r.shadowMapType === VSMShadowMap && (e = "SHADOWMAP_TYPE_VSM"),
    e
  );
}
function generateEnvMapTypeDefine(r) {
  let e = "ENVMAP_TYPE_CUBE";
  if (r.envMap)
    switch (r.envMapMode) {
      case CubeReflectionMapping:
      case CubeRefractionMapping:
        e = "ENVMAP_TYPE_CUBE";
        break;
      case CubeUVReflectionMapping:
        e = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return e;
}
function generateEnvMapModeDefine(r) {
  let e = "ENVMAP_MODE_REFLECTION";
  if (r.envMap)
    switch (r.envMapMode) {
      case CubeRefractionMapping:
        e = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return e;
}
function generateEnvMapBlendingDefine(r) {
  let e = "ENVMAP_BLENDING_NONE";
  if (r.envMap)
    switch (r.combine) {
      case MultiplyOperation:
        e = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case MixOperation:
        e = "ENVMAP_BLENDING_MIX";
        break;
      case AddOperation:
        e = "ENVMAP_BLENDING_ADD";
        break;
    }
  return e;
}
function generateCubeUVSize(r) {
  const e = r.envMapCubeUVHeight;
  if (e === null) return null;
  const i = Math.log2(e) - 2,
    s = 1 / e;
  return {
    texelWidth: 1 / (3 * Math.max(Math.pow(2, i), 7 * 16)),
    texelHeight: s,
    maxMip: i,
  };
}
function WebGLProgram(r, e, i, s) {
  const a = r.getContext(),
    o = i.defines;
  let l = i.vertexShader,
    c = i.fragmentShader;
  const h = generateShadowMapTypeDefine(i),
    d = generateEnvMapTypeDefine(i),
    p = generateEnvMapModeDefine(i),
    f = generateEnvMapBlendingDefine(i),
    _ = generateCubeUVSize(i),
    x = generateVertexExtensions(i),
    b = generateDefines(o),
    T = a.createProgram();
  let M,
    w,
    D = i.glslVersion
      ? "#version " +
        i.glslVersion +
        `
`
      : "";
  (i.isRawShaderMaterial
    ? ((M = [
        "#define SHADER_TYPE " + i.shaderType,
        "#define SHADER_NAME " + i.shaderName,
        b,
      ].filter(filterEmptyLine).join(`
`)),
      M.length > 0 &&
        (M += `
`),
      (w = [
        "#define SHADER_TYPE " + i.shaderType,
        "#define SHADER_NAME " + i.shaderName,
        b,
      ].filter(filterEmptyLine).join(`
`)),
      w.length > 0 &&
        (w += `
`))
    : ((M = [
        generatePrecision(i),
        "#define SHADER_TYPE " + i.shaderType,
        "#define SHADER_NAME " + i.shaderName,
        b,
        i.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
        i.batching ? "#define USE_BATCHING" : "",
        i.batchingColor ? "#define USE_BATCHING_COLOR" : "",
        i.instancing ? "#define USE_INSTANCING" : "",
        i.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
        i.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
        i.useFog && i.fog ? "#define USE_FOG" : "",
        i.useFog && i.fogExp2 ? "#define FOG_EXP2" : "",
        i.map ? "#define USE_MAP" : "",
        i.envMap ? "#define USE_ENVMAP" : "",
        i.envMap ? "#define " + p : "",
        i.lightMap ? "#define USE_LIGHTMAP" : "",
        i.aoMap ? "#define USE_AOMAP" : "",
        i.bumpMap ? "#define USE_BUMPMAP" : "",
        i.normalMap ? "#define USE_NORMALMAP" : "",
        i.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        i.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        i.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
        i.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        i.anisotropy ? "#define USE_ANISOTROPY" : "",
        i.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        i.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        i.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        i.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        i.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        i.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        i.specularMap ? "#define USE_SPECULARMAP" : "",
        i.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        i.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        i.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        i.metalnessMap ? "#define USE_METALNESSMAP" : "",
        i.alphaMap ? "#define USE_ALPHAMAP" : "",
        i.alphaHash ? "#define USE_ALPHAHASH" : "",
        i.transmission ? "#define USE_TRANSMISSION" : "",
        i.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        i.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        i.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        i.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        i.mapUv ? "#define MAP_UV " + i.mapUv : "",
        i.alphaMapUv ? "#define ALPHAMAP_UV " + i.alphaMapUv : "",
        i.lightMapUv ? "#define LIGHTMAP_UV " + i.lightMapUv : "",
        i.aoMapUv ? "#define AOMAP_UV " + i.aoMapUv : "",
        i.emissiveMapUv ? "#define EMISSIVEMAP_UV " + i.emissiveMapUv : "",
        i.bumpMapUv ? "#define BUMPMAP_UV " + i.bumpMapUv : "",
        i.normalMapUv ? "#define NORMALMAP_UV " + i.normalMapUv : "",
        i.displacementMapUv
          ? "#define DISPLACEMENTMAP_UV " + i.displacementMapUv
          : "",
        i.metalnessMapUv ? "#define METALNESSMAP_UV " + i.metalnessMapUv : "",
        i.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + i.roughnessMapUv : "",
        i.anisotropyMapUv
          ? "#define ANISOTROPYMAP_UV " + i.anisotropyMapUv
          : "",
        i.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + i.clearcoatMapUv : "",
        i.clearcoatNormalMapUv
          ? "#define CLEARCOAT_NORMALMAP_UV " + i.clearcoatNormalMapUv
          : "",
        i.clearcoatRoughnessMapUv
          ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + i.clearcoatRoughnessMapUv
          : "",
        i.iridescenceMapUv
          ? "#define IRIDESCENCEMAP_UV " + i.iridescenceMapUv
          : "",
        i.iridescenceThicknessMapUv
          ? "#define IRIDESCENCE_THICKNESSMAP_UV " + i.iridescenceThicknessMapUv
          : "",
        i.sheenColorMapUv
          ? "#define SHEEN_COLORMAP_UV " + i.sheenColorMapUv
          : "",
        i.sheenRoughnessMapUv
          ? "#define SHEEN_ROUGHNESSMAP_UV " + i.sheenRoughnessMapUv
          : "",
        i.specularMapUv ? "#define SPECULARMAP_UV " + i.specularMapUv : "",
        i.specularColorMapUv
          ? "#define SPECULAR_COLORMAP_UV " + i.specularColorMapUv
          : "",
        i.specularIntensityMapUv
          ? "#define SPECULAR_INTENSITYMAP_UV " + i.specularIntensityMapUv
          : "",
        i.transmissionMapUv
          ? "#define TRANSMISSIONMAP_UV " + i.transmissionMapUv
          : "",
        i.thicknessMapUv ? "#define THICKNESSMAP_UV " + i.thicknessMapUv : "",
        i.vertexTangents && i.flatShading === !1 ? "#define USE_TANGENT" : "",
        i.vertexColors ? "#define USE_COLOR" : "",
        i.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        i.vertexUv1s ? "#define USE_UV1" : "",
        i.vertexUv2s ? "#define USE_UV2" : "",
        i.vertexUv3s ? "#define USE_UV3" : "",
        i.pointsUvs ? "#define USE_POINTS_UV" : "",
        i.flatShading ? "#define FLAT_SHADED" : "",
        i.skinning ? "#define USE_SKINNING" : "",
        i.morphTargets ? "#define USE_MORPHTARGETS" : "",
        i.morphNormals && i.flatShading === !1
          ? "#define USE_MORPHNORMALS"
          : "",
        i.morphColors ? "#define USE_MORPHCOLORS" : "",
        i.morphTargetsCount > 0
          ? "#define MORPHTARGETS_TEXTURE_STRIDE " + i.morphTextureStride
          : "",
        i.morphTargetsCount > 0
          ? "#define MORPHTARGETS_COUNT " + i.morphTargetsCount
          : "",
        i.doubleSided ? "#define DOUBLE_SIDED" : "",
        i.flipSided ? "#define FLIP_SIDED" : "",
        i.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        i.shadowMapEnabled ? "#define " + h : "",
        i.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
        i.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        i.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
        i.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
        "uniform mat4 modelMatrix;",
        "uniform mat4 modelViewMatrix;",
        "uniform mat4 projectionMatrix;",
        "uniform mat4 viewMatrix;",
        "uniform mat3 normalMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        "#ifdef USE_INSTANCING",
        "	attribute mat4 instanceMatrix;",
        "#endif",
        "#ifdef USE_INSTANCING_COLOR",
        "	attribute vec3 instanceColor;",
        "#endif",
        "#ifdef USE_INSTANCING_MORPH",
        "	uniform sampler2D morphTexture;",
        "#endif",
        "attribute vec3 position;",
        "attribute vec3 normal;",
        "attribute vec2 uv;",
        "#ifdef USE_UV1",
        "	attribute vec2 uv1;",
        "#endif",
        "#ifdef USE_UV2",
        "	attribute vec2 uv2;",
        "#endif",
        "#ifdef USE_UV3",
        "	attribute vec2 uv3;",
        "#endif",
        "#ifdef USE_TANGENT",
        "	attribute vec4 tangent;",
        "#endif",
        "#if defined( USE_COLOR_ALPHA )",
        "	attribute vec4 color;",
        "#elif defined( USE_COLOR )",
        "	attribute vec3 color;",
        "#endif",
        "#ifdef USE_SKINNING",
        "	attribute vec4 skinIndex;",
        "	attribute vec4 skinWeight;",
        "#endif",
        `
`,
      ].filter(filterEmptyLine).join(`
`)),
      (w = [
        generatePrecision(i),
        "#define SHADER_TYPE " + i.shaderType,
        "#define SHADER_NAME " + i.shaderName,
        b,
        i.useFog && i.fog ? "#define USE_FOG" : "",
        i.useFog && i.fogExp2 ? "#define FOG_EXP2" : "",
        i.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
        i.map ? "#define USE_MAP" : "",
        i.matcap ? "#define USE_MATCAP" : "",
        i.envMap ? "#define USE_ENVMAP" : "",
        i.envMap ? "#define " + d : "",
        i.envMap ? "#define " + p : "",
        i.envMap ? "#define " + f : "",
        _ ? "#define CUBEUV_TEXEL_WIDTH " + _.texelWidth : "",
        _ ? "#define CUBEUV_TEXEL_HEIGHT " + _.texelHeight : "",
        _ ? "#define CUBEUV_MAX_MIP " + _.maxMip + ".0" : "",
        i.lightMap ? "#define USE_LIGHTMAP" : "",
        i.aoMap ? "#define USE_AOMAP" : "",
        i.bumpMap ? "#define USE_BUMPMAP" : "",
        i.normalMap ? "#define USE_NORMALMAP" : "",
        i.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        i.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        i.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        i.anisotropy ? "#define USE_ANISOTROPY" : "",
        i.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        i.clearcoat ? "#define USE_CLEARCOAT" : "",
        i.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        i.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        i.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        i.dispersion ? "#define USE_DISPERSION" : "",
        i.iridescence ? "#define USE_IRIDESCENCE" : "",
        i.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        i.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        i.specularMap ? "#define USE_SPECULARMAP" : "",
        i.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        i.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        i.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        i.metalnessMap ? "#define USE_METALNESSMAP" : "",
        i.alphaMap ? "#define USE_ALPHAMAP" : "",
        i.alphaTest ? "#define USE_ALPHATEST" : "",
        i.alphaHash ? "#define USE_ALPHAHASH" : "",
        i.sheen ? "#define USE_SHEEN" : "",
        i.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        i.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        i.transmission ? "#define USE_TRANSMISSION" : "",
        i.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        i.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        i.vertexTangents && i.flatShading === !1 ? "#define USE_TANGENT" : "",
        i.vertexColors || i.instancingColor || i.batchingColor
          ? "#define USE_COLOR"
          : "",
        i.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        i.vertexUv1s ? "#define USE_UV1" : "",
        i.vertexUv2s ? "#define USE_UV2" : "",
        i.vertexUv3s ? "#define USE_UV3" : "",
        i.pointsUvs ? "#define USE_POINTS_UV" : "",
        i.gradientMap ? "#define USE_GRADIENTMAP" : "",
        i.flatShading ? "#define FLAT_SHADED" : "",
        i.doubleSided ? "#define DOUBLE_SIDED" : "",
        i.flipSided ? "#define FLIP_SIDED" : "",
        i.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        i.shadowMapEnabled ? "#define " + h : "",
        i.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
        i.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        i.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
        i.decodeVideoTextureEmissive
          ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE"
          : "",
        i.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
        i.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
        "uniform mat4 viewMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        i.toneMapping !== NoToneMapping ? "#define TONE_MAPPING" : "",
        i.toneMapping !== NoToneMapping
          ? ShaderChunk.tonemapping_pars_fragment
          : "",
        i.toneMapping !== NoToneMapping
          ? getToneMappingFunction("toneMapping", i.toneMapping)
          : "",
        i.dithering ? "#define DITHERING" : "",
        i.opaque ? "#define OPAQUE" : "",
        ShaderChunk.colorspace_pars_fragment,
        getTexelEncodingFunction("linearToOutputTexel", i.outputColorSpace),
        getLuminanceFunction(),
        i.useDepthPacking ? "#define DEPTH_PACKING " + i.depthPacking : "",
        `
`,
      ].filter(filterEmptyLine).join(`
`))),
    (l = resolveIncludes(l)),
    (l = replaceLightNums(l, i)),
    (l = replaceClippingPlaneNums(l, i)),
    (c = resolveIncludes(c)),
    (c = replaceLightNums(c, i)),
    (c = replaceClippingPlaneNums(c, i)),
    (l = unrollLoops(l)),
    (c = unrollLoops(c)),
    i.isRawShaderMaterial !== !0 &&
      ((D = `#version 300 es
`),
      (M =
        [
          x,
          "#define attribute in",
          "#define varying out",
          "#define texture2D texture",
        ].join(`
`) +
        `
` +
        M),
      (w =
        [
          "#define varying in",
          i.glslVersion === GLSL3
            ? ""
            : "layout(location = 0) out highp vec4 pc_fragColor;",
          i.glslVersion === GLSL3 ? "" : "#define gl_FragColor pc_fragColor",
          "#define gl_FragDepthEXT gl_FragDepth",
          "#define texture2D texture",
          "#define textureCube texture",
          "#define texture2DProj textureProj",
          "#define texture2DLodEXT textureLod",
          "#define texture2DProjLodEXT textureProjLod",
          "#define textureCubeLodEXT textureLod",
          "#define texture2DGradEXT textureGrad",
          "#define texture2DProjGradEXT textureProjGrad",
          "#define textureCubeGradEXT textureGrad",
        ].join(`
`) +
        `
` +
        w)));
  const R = D + M + l,
    P = D + w + c,
    U = WebGLShader(a, a.VERTEX_SHADER, R),
    O = WebGLShader(a, a.FRAGMENT_SHADER, P);
  (a.attachShader(T, U),
    a.attachShader(T, O),
    i.index0AttributeName !== void 0
      ? a.bindAttribLocation(T, 0, i.index0AttributeName)
      : i.morphTargets === !0 && a.bindAttribLocation(T, 0, "position"),
    a.linkProgram(T));
  function N(W) {
    if (r.debug.checkShaderErrors) {
      const $ = a.getProgramInfoLog(T) || "",
        Z = a.getShaderInfoLog(U) || "",
        J = a.getShaderInfoLog(O) || "",
        se = $.trim(),
        re = Z.trim(),
        he = J.trim();
      let ee = !0,
        Ie = !0;
      if (a.getProgramParameter(T, a.LINK_STATUS) === !1)
        if (((ee = !1), typeof r.debug.onShaderError == "function"))
          r.debug.onShaderError(a, T, U, O);
        else {
          const Te = getShaderErrors(a, U, "vertex"),
            Ue = getShaderErrors(a, O, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " +
              a.getError() +
              " - VALIDATE_STATUS " +
              a.getProgramParameter(T, a.VALIDATE_STATUS) +
              `

Material Name: ` +
              W.name +
              `
Material Type: ` +
              W.type +
              `

Program Info Log: ` +
              se +
              `
` +
              Te +
              `
` +
              Ue,
          );
        }
      else
        se !== ""
          ? console.warn("THREE.WebGLProgram: Program Info Log:", se)
          : (re === "" || he === "") && (Ie = !1);
      Ie &&
        (W.diagnostics = {
          runnable: ee,
          programLog: se,
          vertexShader: { log: re, prefix: M },
          fragmentShader: { log: he, prefix: w },
        });
    }
    (a.deleteShader(U),
      a.deleteShader(O),
      (H = new WebGLUniforms(a, T)),
      (F = fetchAttributeLocations(a, T)));
  }
  let H;
  this.getUniforms = function () {
    return (H === void 0 && N(this), H);
  };
  let F;
  this.getAttributes = function () {
    return (F === void 0 && N(this), F);
  };
  let k = i.rendererExtensionParallelShaderCompile === !1;
  return (
    (this.isReady = function () {
      return (
        k === !1 && (k = a.getProgramParameter(T, COMPLETION_STATUS_KHR)),
        k
      );
    }),
    (this.destroy = function () {
      (s.releaseStatesOfProgram(this),
        a.deleteProgram(T),
        (this.program = void 0));
    }),
    (this.type = i.shaderType),
    (this.name = i.shaderName),
    (this.id = programIdCount++),
    (this.cacheKey = e),
    (this.usedTimes = 1),
    (this.program = T),
    (this.vertexShader = U),
    (this.fragmentShader = O),
    this
  );
}
let _id = 0;
class WebGLShaderCache {
  constructor() {
    ((this.shaderCache = new Map()), (this.materialCache = new Map()));
  }
  update(e) {
    const i = e.vertexShader,
      s = e.fragmentShader,
      a = this._getShaderStage(i),
      o = this._getShaderStage(s),
      l = this._getShaderCacheForMaterial(e);
    return (
      l.has(a) === !1 && (l.add(a), a.usedTimes++),
      l.has(o) === !1 && (l.add(o), o.usedTimes++),
      this
    );
  }
  remove(e) {
    const i = this.materialCache.get(e);
    for (const s of i)
      (s.usedTimes--, s.usedTimes === 0 && this.shaderCache.delete(s.code));
    return (this.materialCache.delete(e), this);
  }
  getVertexShaderID(e) {
    return this._getShaderStage(e.vertexShader).id;
  }
  getFragmentShaderID(e) {
    return this._getShaderStage(e.fragmentShader).id;
  }
  dispose() {
    (this.shaderCache.clear(), this.materialCache.clear());
  }
  _getShaderCacheForMaterial(e) {
    const i = this.materialCache;
    let s = i.get(e);
    return (s === void 0 && ((s = new Set()), i.set(e, s)), s);
  }
  _getShaderStage(e) {
    const i = this.shaderCache;
    let s = i.get(e);
    return (s === void 0 && ((s = new WebGLShaderStage(e)), i.set(e, s)), s);
  }
}
class WebGLShaderStage {
  constructor(e) {
    ((this.id = _id++), (this.code = e), (this.usedTimes = 0));
  }
}
function WebGLPrograms(r, e, i, s, a, o, l) {
  const c = new Layers(),
    h = new WebGLShaderCache(),
    d = new Set(),
    p = [],
    f = a.logarithmicDepthBuffer,
    _ = a.vertexTextures;
  let x = a.precision;
  const b = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite",
  };
  function T(F) {
    return (d.add(F), F === 0 ? "uv" : `uv${F}`);
  }
  function M(F, k, W, $, Z) {
    const J = $.fog,
      se = Z.geometry,
      re = F.isMeshStandardMaterial ? $.environment : null,
      he = (F.isMeshStandardMaterial ? i : e).get(F.envMap || re),
      ee =
        he && he.mapping === CubeUVReflectionMapping ? he.image.height : null,
      Ie = b[F.type];
    F.precision !== null &&
      ((x = a.getMaxPrecision(F.precision)),
      x !== F.precision &&
        console.warn(
          "THREE.WebGLProgram.getParameters:",
          F.precision,
          "not supported, using",
          x,
          "instead.",
        ));
    const Te =
        se.morphAttributes.position ||
        se.morphAttributes.normal ||
        se.morphAttributes.color,
      Ue = Te !== void 0 ? Te.length : 0;
    let nt = 0;
    (se.morphAttributes.position !== void 0 && (nt = 1),
      se.morphAttributes.normal !== void 0 && (nt = 2),
      se.morphAttributes.color !== void 0 && (nt = 3));
    let mt, ve, ne, z;
    if (Ie) {
      const It = ShaderLib[Ie];
      ((mt = It.vertexShader), (ve = It.fragmentShader));
    } else
      ((mt = F.vertexShader),
        (ve = F.fragmentShader),
        h.update(F),
        (ne = h.getVertexShaderID(F)),
        (z = h.getFragmentShaderID(F)));
    const V = r.getRenderTarget(),
      _e = r.state.buffers.depth.getReversed(),
      Le = Z.isInstancedMesh === !0,
      pe = Z.isBatchedMesh === !0,
      Fe = !!F.map,
      st = !!F.matcap,
      j = !!he,
      De = !!F.aoMap,
      Pe = !!F.lightMap,
      Oe = !!F.bumpMap,
      Be = !!F.normalMap,
      le = !!F.displacementMap,
      Y = !!F.emissiveMap,
      Xe = !!F.metalnessMap,
      vt = !!F.roughnessMap,
      St = F.anisotropy > 0,
      K = F.clearcoat > 0,
      G = F.dispersion > 0,
      fe = F.iridescence > 0,
      Re = F.sheen > 0,
      Ve = F.transmission > 0,
      Me = St && !!F.anisotropyMap,
      ot = K && !!F.clearcoatMap,
      tt = K && !!F.clearcoatNormalMap,
      ut = K && !!F.clearcoatRoughnessMap,
      ft = fe && !!F.iridescenceMap,
      Ge = fe && !!F.iridescenceThicknessMap,
      ce = Re && !!F.sheenColorMap,
      xe = Re && !!F.sheenRoughnessMap,
      be = !!F.specularMap,
      Ce = !!F.specularColorMap,
      $e = !!F.specularIntensityMap,
      ie = Ve && !!F.transmissionMap,
      Ne = Ve && !!F.thicknessMap,
      je = !!F.gradientMap,
      rt = !!F.alphaMap,
      Ke = F.alphaTest > 0,
      ke = !!F.alphaHash,
      ct = !!F.extensions;
    let wt = NoToneMapping;
    F.toneMapped &&
      (V === null || V.isXRRenderTarget === !0) &&
      (wt = r.toneMapping);
    const Pt = {
      shaderID: Ie,
      shaderType: F.type,
      shaderName: F.name,
      vertexShader: mt,
      fragmentShader: ve,
      defines: F.defines,
      customVertexShaderID: ne,
      customFragmentShaderID: z,
      isRawShaderMaterial: F.isRawShaderMaterial === !0,
      glslVersion: F.glslVersion,
      precision: x,
      batching: pe,
      batchingColor: pe && Z._colorsTexture !== null,
      instancing: Le,
      instancingColor: Le && Z.instanceColor !== null,
      instancingMorph: Le && Z.morphTexture !== null,
      supportsVertexTextures: _,
      outputColorSpace:
        V === null
          ? r.outputColorSpace
          : V.isXRRenderTarget === !0
            ? V.texture.colorSpace
            : LinearSRGBColorSpace,
      alphaToCoverage: !!F.alphaToCoverage,
      map: Fe,
      matcap: st,
      envMap: j,
      envMapMode: j && he.mapping,
      envMapCubeUVHeight: ee,
      aoMap: De,
      lightMap: Pe,
      bumpMap: Oe,
      normalMap: Be,
      displacementMap: _ && le,
      emissiveMap: Y,
      normalMapObjectSpace: Be && F.normalMapType === ObjectSpaceNormalMap,
      normalMapTangentSpace: Be && F.normalMapType === TangentSpaceNormalMap,
      metalnessMap: Xe,
      roughnessMap: vt,
      anisotropy: St,
      anisotropyMap: Me,
      clearcoat: K,
      clearcoatMap: ot,
      clearcoatNormalMap: tt,
      clearcoatRoughnessMap: ut,
      dispersion: G,
      iridescence: fe,
      iridescenceMap: ft,
      iridescenceThicknessMap: Ge,
      sheen: Re,
      sheenColorMap: ce,
      sheenRoughnessMap: xe,
      specularMap: be,
      specularColorMap: Ce,
      specularIntensityMap: $e,
      transmission: Ve,
      transmissionMap: ie,
      thicknessMap: Ne,
      gradientMap: je,
      opaque:
        F.transparent === !1 &&
        F.blending === NormalBlending &&
        F.alphaToCoverage === !1,
      alphaMap: rt,
      alphaTest: Ke,
      alphaHash: ke,
      combine: F.combine,
      mapUv: Fe && T(F.map.channel),
      aoMapUv: De && T(F.aoMap.channel),
      lightMapUv: Pe && T(F.lightMap.channel),
      bumpMapUv: Oe && T(F.bumpMap.channel),
      normalMapUv: Be && T(F.normalMap.channel),
      displacementMapUv: le && T(F.displacementMap.channel),
      emissiveMapUv: Y && T(F.emissiveMap.channel),
      metalnessMapUv: Xe && T(F.metalnessMap.channel),
      roughnessMapUv: vt && T(F.roughnessMap.channel),
      anisotropyMapUv: Me && T(F.anisotropyMap.channel),
      clearcoatMapUv: ot && T(F.clearcoatMap.channel),
      clearcoatNormalMapUv: tt && T(F.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: ut && T(F.clearcoatRoughnessMap.channel),
      iridescenceMapUv: ft && T(F.iridescenceMap.channel),
      iridescenceThicknessMapUv: Ge && T(F.iridescenceThicknessMap.channel),
      sheenColorMapUv: ce && T(F.sheenColorMap.channel),
      sheenRoughnessMapUv: xe && T(F.sheenRoughnessMap.channel),
      specularMapUv: be && T(F.specularMap.channel),
      specularColorMapUv: Ce && T(F.specularColorMap.channel),
      specularIntensityMapUv: $e && T(F.specularIntensityMap.channel),
      transmissionMapUv: ie && T(F.transmissionMap.channel),
      thicknessMapUv: Ne && T(F.thicknessMap.channel),
      alphaMapUv: rt && T(F.alphaMap.channel),
      vertexTangents: !!se.attributes.tangent && (Be || St),
      vertexColors: F.vertexColors,
      vertexAlphas:
        F.vertexColors === !0 &&
        !!se.attributes.color &&
        se.attributes.color.itemSize === 4,
      pointsUvs: Z.isPoints === !0 && !!se.attributes.uv && (Fe || rt),
      fog: !!J,
      useFog: F.fog === !0,
      fogExp2: !!J && J.isFogExp2,
      flatShading: F.flatShading === !0 && F.wireframe === !1,
      sizeAttenuation: F.sizeAttenuation === !0,
      logarithmicDepthBuffer: f,
      reversedDepthBuffer: _e,
      skinning: Z.isSkinnedMesh === !0,
      morphTargets: se.morphAttributes.position !== void 0,
      morphNormals: se.morphAttributes.normal !== void 0,
      morphColors: se.morphAttributes.color !== void 0,
      morphTargetsCount: Ue,
      morphTextureStride: nt,
      numDirLights: k.directional.length,
      numPointLights: k.point.length,
      numSpotLights: k.spot.length,
      numSpotLightMaps: k.spotLightMap.length,
      numRectAreaLights: k.rectArea.length,
      numHemiLights: k.hemi.length,
      numDirLightShadows: k.directionalShadowMap.length,
      numPointLightShadows: k.pointShadowMap.length,
      numSpotLightShadows: k.spotShadowMap.length,
      numSpotLightShadowsWithMaps: k.numSpotLightShadowsWithMaps,
      numLightProbes: k.numLightProbes,
      numClippingPlanes: l.numPlanes,
      numClipIntersection: l.numIntersection,
      dithering: F.dithering,
      shadowMapEnabled: r.shadowMap.enabled && W.length > 0,
      shadowMapType: r.shadowMap.type,
      toneMapping: wt,
      decodeVideoTexture:
        Fe &&
        F.map.isVideoTexture === !0 &&
        ColorManagement.getTransfer(F.map.colorSpace) === SRGBTransfer,
      decodeVideoTextureEmissive:
        Y &&
        F.emissiveMap.isVideoTexture === !0 &&
        ColorManagement.getTransfer(F.emissiveMap.colorSpace) === SRGBTransfer,
      premultipliedAlpha: F.premultipliedAlpha,
      doubleSided: F.side === DoubleSide,
      flipSided: F.side === BackSide,
      useDepthPacking: F.depthPacking >= 0,
      depthPacking: F.depthPacking || 0,
      index0AttributeName: F.index0AttributeName,
      extensionClipCullDistance:
        ct &&
        F.extensions.clipCullDistance === !0 &&
        s.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw:
        ((ct && F.extensions.multiDraw === !0) || pe) &&
        s.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: s.has(
        "KHR_parallel_shader_compile",
      ),
      customProgramCacheKey: F.customProgramCacheKey(),
    };
    return (
      (Pt.vertexUv1s = d.has(1)),
      (Pt.vertexUv2s = d.has(2)),
      (Pt.vertexUv3s = d.has(3)),
      d.clear(),
      Pt
    );
  }
  function w(F) {
    const k = [];
    if (
      (F.shaderID
        ? k.push(F.shaderID)
        : (k.push(F.customVertexShaderID), k.push(F.customFragmentShaderID)),
      F.defines !== void 0)
    )
      for (const W in F.defines) (k.push(W), k.push(F.defines[W]));
    return (
      F.isRawShaderMaterial === !1 &&
        (D(k, F), R(k, F), k.push(r.outputColorSpace)),
      k.push(F.customProgramCacheKey),
      k.join()
    );
  }
  function D(F, k) {
    (F.push(k.precision),
      F.push(k.outputColorSpace),
      F.push(k.envMapMode),
      F.push(k.envMapCubeUVHeight),
      F.push(k.mapUv),
      F.push(k.alphaMapUv),
      F.push(k.lightMapUv),
      F.push(k.aoMapUv),
      F.push(k.bumpMapUv),
      F.push(k.normalMapUv),
      F.push(k.displacementMapUv),
      F.push(k.emissiveMapUv),
      F.push(k.metalnessMapUv),
      F.push(k.roughnessMapUv),
      F.push(k.anisotropyMapUv),
      F.push(k.clearcoatMapUv),
      F.push(k.clearcoatNormalMapUv),
      F.push(k.clearcoatRoughnessMapUv),
      F.push(k.iridescenceMapUv),
      F.push(k.iridescenceThicknessMapUv),
      F.push(k.sheenColorMapUv),
      F.push(k.sheenRoughnessMapUv),
      F.push(k.specularMapUv),
      F.push(k.specularColorMapUv),
      F.push(k.specularIntensityMapUv),
      F.push(k.transmissionMapUv),
      F.push(k.thicknessMapUv),
      F.push(k.combine),
      F.push(k.fogExp2),
      F.push(k.sizeAttenuation),
      F.push(k.morphTargetsCount),
      F.push(k.morphAttributeCount),
      F.push(k.numDirLights),
      F.push(k.numPointLights),
      F.push(k.numSpotLights),
      F.push(k.numSpotLightMaps),
      F.push(k.numHemiLights),
      F.push(k.numRectAreaLights),
      F.push(k.numDirLightShadows),
      F.push(k.numPointLightShadows),
      F.push(k.numSpotLightShadows),
      F.push(k.numSpotLightShadowsWithMaps),
      F.push(k.numLightProbes),
      F.push(k.shadowMapType),
      F.push(k.toneMapping),
      F.push(k.numClippingPlanes),
      F.push(k.numClipIntersection),
      F.push(k.depthPacking));
  }
  function R(F, k) {
    (c.disableAll(),
      k.supportsVertexTextures && c.enable(0),
      k.instancing && c.enable(1),
      k.instancingColor && c.enable(2),
      k.instancingMorph && c.enable(3),
      k.matcap && c.enable(4),
      k.envMap && c.enable(5),
      k.normalMapObjectSpace && c.enable(6),
      k.normalMapTangentSpace && c.enable(7),
      k.clearcoat && c.enable(8),
      k.iridescence && c.enable(9),
      k.alphaTest && c.enable(10),
      k.vertexColors && c.enable(11),
      k.vertexAlphas && c.enable(12),
      k.vertexUv1s && c.enable(13),
      k.vertexUv2s && c.enable(14),
      k.vertexUv3s && c.enable(15),
      k.vertexTangents && c.enable(16),
      k.anisotropy && c.enable(17),
      k.alphaHash && c.enable(18),
      k.batching && c.enable(19),
      k.dispersion && c.enable(20),
      k.batchingColor && c.enable(21),
      k.gradientMap && c.enable(22),
      F.push(c.mask),
      c.disableAll(),
      k.fog && c.enable(0),
      k.useFog && c.enable(1),
      k.flatShading && c.enable(2),
      k.logarithmicDepthBuffer && c.enable(3),
      k.reversedDepthBuffer && c.enable(4),
      k.skinning && c.enable(5),
      k.morphTargets && c.enable(6),
      k.morphNormals && c.enable(7),
      k.morphColors && c.enable(8),
      k.premultipliedAlpha && c.enable(9),
      k.shadowMapEnabled && c.enable(10),
      k.doubleSided && c.enable(11),
      k.flipSided && c.enable(12),
      k.useDepthPacking && c.enable(13),
      k.dithering && c.enable(14),
      k.transmission && c.enable(15),
      k.sheen && c.enable(16),
      k.opaque && c.enable(17),
      k.pointsUvs && c.enable(18),
      k.decodeVideoTexture && c.enable(19),
      k.decodeVideoTextureEmissive && c.enable(20),
      k.alphaToCoverage && c.enable(21),
      F.push(c.mask));
  }
  function P(F) {
    const k = b[F.type];
    let W;
    if (k) {
      const $ = ShaderLib[k];
      W = UniformsUtils.clone($.uniforms);
    } else W = F.uniforms;
    return W;
  }
  function U(F, k) {
    let W;
    for (let $ = 0, Z = p.length; $ < Z; $++) {
      const J = p[$];
      if (J.cacheKey === k) {
        ((W = J), ++W.usedTimes);
        break;
      }
    }
    return (W === void 0 && ((W = new WebGLProgram(r, k, F, o)), p.push(W)), W);
  }
  function O(F) {
    if (--F.usedTimes === 0) {
      const k = p.indexOf(F);
      ((p[k] = p[p.length - 1]), p.pop(), F.destroy());
    }
  }
  function N(F) {
    h.remove(F);
  }
  function H() {
    h.dispose();
  }
  return {
    getParameters: M,
    getProgramCacheKey: w,
    getUniforms: P,
    acquireProgram: U,
    releaseProgram: O,
    releaseShaderCache: N,
    programs: p,
    dispose: H,
  };
}
function WebGLProperties() {
  let r = new WeakMap();
  function e(l) {
    return r.has(l);
  }
  function i(l) {
    let c = r.get(l);
    return (c === void 0 && ((c = {}), r.set(l, c)), c);
  }
  function s(l) {
    r.delete(l);
  }
  function a(l, c, h) {
    r.get(l)[c] = h;
  }
  function o() {
    r = new WeakMap();
  }
  return { has: e, get: i, remove: s, update: a, dispose: o };
}
function painterSortStable(r, e) {
  return r.groupOrder !== e.groupOrder
    ? r.groupOrder - e.groupOrder
    : r.renderOrder !== e.renderOrder
      ? r.renderOrder - e.renderOrder
      : r.material.id !== e.material.id
        ? r.material.id - e.material.id
        : r.z !== e.z
          ? r.z - e.z
          : r.id - e.id;
}
function reversePainterSortStable(r, e) {
  return r.groupOrder !== e.groupOrder
    ? r.groupOrder - e.groupOrder
    : r.renderOrder !== e.renderOrder
      ? r.renderOrder - e.renderOrder
      : r.z !== e.z
        ? e.z - r.z
        : r.id - e.id;
}
function WebGLRenderList() {
  const r = [];
  let e = 0;
  const i = [],
    s = [],
    a = [];
  function o() {
    ((e = 0), (i.length = 0), (s.length = 0), (a.length = 0));
  }
  function l(f, _, x, b, T, M) {
    let w = r[e];
    return (
      w === void 0
        ? ((w = {
            id: f.id,
            object: f,
            geometry: _,
            material: x,
            groupOrder: b,
            renderOrder: f.renderOrder,
            z: T,
            group: M,
          }),
          (r[e] = w))
        : ((w.id = f.id),
          (w.object = f),
          (w.geometry = _),
          (w.material = x),
          (w.groupOrder = b),
          (w.renderOrder = f.renderOrder),
          (w.z = T),
          (w.group = M)),
      e++,
      w
    );
  }
  function c(f, _, x, b, T, M) {
    const w = l(f, _, x, b, T, M);
    x.transmission > 0
      ? s.push(w)
      : x.transparent === !0
        ? a.push(w)
        : i.push(w);
  }
  function h(f, _, x, b, T, M) {
    const w = l(f, _, x, b, T, M);
    x.transmission > 0
      ? s.unshift(w)
      : x.transparent === !0
        ? a.unshift(w)
        : i.unshift(w);
  }
  function d(f, _) {
    (i.length > 1 && i.sort(f || painterSortStable),
      s.length > 1 && s.sort(_ || reversePainterSortStable),
      a.length > 1 && a.sort(_ || reversePainterSortStable));
  }
  function p() {
    for (let f = e, _ = r.length; f < _; f++) {
      const x = r[f];
      if (x.id === null) break;
      ((x.id = null),
        (x.object = null),
        (x.geometry = null),
        (x.material = null),
        (x.group = null));
    }
  }
  return {
    opaque: i,
    transmissive: s,
    transparent: a,
    init: o,
    push: c,
    unshift: h,
    finish: p,
    sort: d,
  };
}
function WebGLRenderLists() {
  let r = new WeakMap();
  function e(s, a) {
    const o = r.get(s);
    let l;
    return (
      o === void 0
        ? ((l = new WebGLRenderList()), r.set(s, [l]))
        : a >= o.length
          ? ((l = new WebGLRenderList()), o.push(l))
          : (l = o[a]),
      l
    );
  }
  function i() {
    r = new WeakMap();
  }
  return { get: e, dispose: i };
}
function UniformsCache() {
  const r = {};
  return {
    get: function (e) {
      if (r[e.id] !== void 0) return r[e.id];
      let i;
      switch (e.type) {
        case "DirectionalLight":
          i = { direction: new Vector3(), color: new Color() };
          break;
        case "SpotLight":
          i = {
            position: new Vector3(),
            direction: new Vector3(),
            color: new Color(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0,
          };
          break;
        case "PointLight":
          i = {
            position: new Vector3(),
            color: new Color(),
            distance: 0,
            decay: 0,
          };
          break;
        case "HemisphereLight":
          i = {
            direction: new Vector3(),
            skyColor: new Color(),
            groundColor: new Color(),
          };
          break;
        case "RectAreaLight":
          i = {
            color: new Color(),
            position: new Vector3(),
            halfWidth: new Vector3(),
            halfHeight: new Vector3(),
          };
          break;
      }
      return ((r[e.id] = i), i);
    },
  };
}
function ShadowUniformsCache() {
  const r = {};
  return {
    get: function (e) {
      if (r[e.id] !== void 0) return r[e.id];
      let i;
      switch (e.type) {
        case "DirectionalLight":
          i = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Vector2(),
          };
          break;
        case "SpotLight":
          i = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Vector2(),
          };
          break;
        case "PointLight":
          i = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Vector2(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3,
          };
          break;
      }
      return ((r[e.id] = i), i);
    },
  };
}
let nextVersion = 0;
function shadowCastingAndTexturingLightsFirst(r, e) {
  return (
    (e.castShadow ? 2 : 0) -
    (r.castShadow ? 2 : 0) +
    (e.map ? 1 : 0) -
    (r.map ? 1 : 0)
  );
}
function WebGLLights(r) {
  const e = new UniformsCache(),
    i = ShadowUniformsCache(),
    s = {
      version: 0,
      hash: {
        directionalLength: -1,
        pointLength: -1,
        spotLength: -1,
        rectAreaLength: -1,
        hemiLength: -1,
        numDirectionalShadows: -1,
        numPointShadows: -1,
        numSpotShadows: -1,
        numSpotMaps: -1,
        numLightProbes: -1,
      },
      ambient: [0, 0, 0],
      probe: [],
      directional: [],
      directionalShadow: [],
      directionalShadowMap: [],
      directionalShadowMatrix: [],
      spot: [],
      spotLightMap: [],
      spotShadow: [],
      spotShadowMap: [],
      spotLightMatrix: [],
      rectArea: [],
      rectAreaLTC1: null,
      rectAreaLTC2: null,
      point: [],
      pointShadow: [],
      pointShadowMap: [],
      pointShadowMatrix: [],
      hemi: [],
      numSpotLightShadowsWithMaps: 0,
      numLightProbes: 0,
    };
  for (let d = 0; d < 9; d++) s.probe.push(new Vector3());
  const a = new Vector3(),
    o = new Matrix4(),
    l = new Matrix4();
  function c(d) {
    let p = 0,
      f = 0,
      _ = 0;
    for (let F = 0; F < 9; F++) s.probe[F].set(0, 0, 0);
    let x = 0,
      b = 0,
      T = 0,
      M = 0,
      w = 0,
      D = 0,
      R = 0,
      P = 0,
      U = 0,
      O = 0,
      N = 0;
    d.sort(shadowCastingAndTexturingLightsFirst);
    for (let F = 0, k = d.length; F < k; F++) {
      const W = d[F],
        $ = W.color,
        Z = W.intensity,
        J = W.distance,
        se = W.shadow && W.shadow.map ? W.shadow.map.texture : null;
      if (W.isAmbientLight) ((p += $.r * Z), (f += $.g * Z), (_ += $.b * Z));
      else if (W.isLightProbe) {
        for (let re = 0; re < 9; re++)
          s.probe[re].addScaledVector(W.sh.coefficients[re], Z);
        N++;
      } else if (W.isDirectionalLight) {
        const re = e.get(W);
        if (
          (re.color.copy(W.color).multiplyScalar(W.intensity), W.castShadow)
        ) {
          const he = W.shadow,
            ee = i.get(W);
          ((ee.shadowIntensity = he.intensity),
            (ee.shadowBias = he.bias),
            (ee.shadowNormalBias = he.normalBias),
            (ee.shadowRadius = he.radius),
            (ee.shadowMapSize = he.mapSize),
            (s.directionalShadow[x] = ee),
            (s.directionalShadowMap[x] = se),
            (s.directionalShadowMatrix[x] = W.shadow.matrix),
            D++);
        }
        ((s.directional[x] = re), x++);
      } else if (W.isSpotLight) {
        const re = e.get(W);
        (re.position.setFromMatrixPosition(W.matrixWorld),
          re.color.copy($).multiplyScalar(Z),
          (re.distance = J),
          (re.coneCos = Math.cos(W.angle)),
          (re.penumbraCos = Math.cos(W.angle * (1 - W.penumbra))),
          (re.decay = W.decay),
          (s.spot[T] = re));
        const he = W.shadow;
        if (
          (W.map &&
            ((s.spotLightMap[U] = W.map),
            U++,
            he.updateMatrices(W),
            W.castShadow && O++),
          (s.spotLightMatrix[T] = he.matrix),
          W.castShadow)
        ) {
          const ee = i.get(W);
          ((ee.shadowIntensity = he.intensity),
            (ee.shadowBias = he.bias),
            (ee.shadowNormalBias = he.normalBias),
            (ee.shadowRadius = he.radius),
            (ee.shadowMapSize = he.mapSize),
            (s.spotShadow[T] = ee),
            (s.spotShadowMap[T] = se),
            P++);
        }
        T++;
      } else if (W.isRectAreaLight) {
        const re = e.get(W);
        (re.color.copy($).multiplyScalar(Z),
          re.halfWidth.set(W.width * 0.5, 0, 0),
          re.halfHeight.set(0, W.height * 0.5, 0),
          (s.rectArea[M] = re),
          M++);
      } else if (W.isPointLight) {
        const re = e.get(W);
        if (
          (re.color.copy(W.color).multiplyScalar(W.intensity),
          (re.distance = W.distance),
          (re.decay = W.decay),
          W.castShadow)
        ) {
          const he = W.shadow,
            ee = i.get(W);
          ((ee.shadowIntensity = he.intensity),
            (ee.shadowBias = he.bias),
            (ee.shadowNormalBias = he.normalBias),
            (ee.shadowRadius = he.radius),
            (ee.shadowMapSize = he.mapSize),
            (ee.shadowCameraNear = he.camera.near),
            (ee.shadowCameraFar = he.camera.far),
            (s.pointShadow[b] = ee),
            (s.pointShadowMap[b] = se),
            (s.pointShadowMatrix[b] = W.shadow.matrix),
            R++);
        }
        ((s.point[b] = re), b++);
      } else if (W.isHemisphereLight) {
        const re = e.get(W);
        (re.skyColor.copy(W.color).multiplyScalar(Z),
          re.groundColor.copy(W.groundColor).multiplyScalar(Z),
          (s.hemi[w] = re),
          w++);
      }
    }
    (M > 0 &&
      (r.has("OES_texture_float_linear") === !0
        ? ((s.rectAreaLTC1 = UniformsLib.LTC_FLOAT_1),
          (s.rectAreaLTC2 = UniformsLib.LTC_FLOAT_2))
        : ((s.rectAreaLTC1 = UniformsLib.LTC_HALF_1),
          (s.rectAreaLTC2 = UniformsLib.LTC_HALF_2))),
      (s.ambient[0] = p),
      (s.ambient[1] = f),
      (s.ambient[2] = _));
    const H = s.hash;
    (H.directionalLength !== x ||
      H.pointLength !== b ||
      H.spotLength !== T ||
      H.rectAreaLength !== M ||
      H.hemiLength !== w ||
      H.numDirectionalShadows !== D ||
      H.numPointShadows !== R ||
      H.numSpotShadows !== P ||
      H.numSpotMaps !== U ||
      H.numLightProbes !== N) &&
      ((s.directional.length = x),
      (s.spot.length = T),
      (s.rectArea.length = M),
      (s.point.length = b),
      (s.hemi.length = w),
      (s.directionalShadow.length = D),
      (s.directionalShadowMap.length = D),
      (s.pointShadow.length = R),
      (s.pointShadowMap.length = R),
      (s.spotShadow.length = P),
      (s.spotShadowMap.length = P),
      (s.directionalShadowMatrix.length = D),
      (s.pointShadowMatrix.length = R),
      (s.spotLightMatrix.length = P + U - O),
      (s.spotLightMap.length = U),
      (s.numSpotLightShadowsWithMaps = O),
      (s.numLightProbes = N),
      (H.directionalLength = x),
      (H.pointLength = b),
      (H.spotLength = T),
      (H.rectAreaLength = M),
      (H.hemiLength = w),
      (H.numDirectionalShadows = D),
      (H.numPointShadows = R),
      (H.numSpotShadows = P),
      (H.numSpotMaps = U),
      (H.numLightProbes = N),
      (s.version = nextVersion++));
  }
  function h(d, p) {
    let f = 0,
      _ = 0,
      x = 0,
      b = 0,
      T = 0;
    const M = p.matrixWorldInverse;
    for (let w = 0, D = d.length; w < D; w++) {
      const R = d[w];
      if (R.isDirectionalLight) {
        const P = s.directional[f];
        (P.direction.setFromMatrixPosition(R.matrixWorld),
          a.setFromMatrixPosition(R.target.matrixWorld),
          P.direction.sub(a),
          P.direction.transformDirection(M),
          f++);
      } else if (R.isSpotLight) {
        const P = s.spot[x];
        (P.position.setFromMatrixPosition(R.matrixWorld),
          P.position.applyMatrix4(M),
          P.direction.setFromMatrixPosition(R.matrixWorld),
          a.setFromMatrixPosition(R.target.matrixWorld),
          P.direction.sub(a),
          P.direction.transformDirection(M),
          x++);
      } else if (R.isRectAreaLight) {
        const P = s.rectArea[b];
        (P.position.setFromMatrixPosition(R.matrixWorld),
          P.position.applyMatrix4(M),
          l.identity(),
          o.copy(R.matrixWorld),
          o.premultiply(M),
          l.extractRotation(o),
          P.halfWidth.set(R.width * 0.5, 0, 0),
          P.halfHeight.set(0, R.height * 0.5, 0),
          P.halfWidth.applyMatrix4(l),
          P.halfHeight.applyMatrix4(l),
          b++);
      } else if (R.isPointLight) {
        const P = s.point[_];
        (P.position.setFromMatrixPosition(R.matrixWorld),
          P.position.applyMatrix4(M),
          _++);
      } else if (R.isHemisphereLight) {
        const P = s.hemi[T];
        (P.direction.setFromMatrixPosition(R.matrixWorld),
          P.direction.transformDirection(M),
          T++);
      }
    }
  }
  return { setup: c, setupView: h, state: s };
}
function WebGLRenderState(r) {
  const e = new WebGLLights(r),
    i = [],
    s = [];
  function a(p) {
    ((d.camera = p), (i.length = 0), (s.length = 0));
  }
  function o(p) {
    i.push(p);
  }
  function l(p) {
    s.push(p);
  }
  function c() {
    e.setup(i);
  }
  function h(p) {
    e.setupView(i, p);
  }
  const d = {
    lightsArray: i,
    shadowsArray: s,
    camera: null,
    lights: e,
    transmissionRenderTarget: {},
  };
  return {
    init: a,
    state: d,
    setupLights: c,
    setupLightsView: h,
    pushLight: o,
    pushShadow: l,
  };
}
function WebGLRenderStates(r) {
  let e = new WeakMap();
  function i(a, o = 0) {
    const l = e.get(a);
    let c;
    return (
      l === void 0
        ? ((c = new WebGLRenderState(r)), e.set(a, [c]))
        : o >= l.length
          ? ((c = new WebGLRenderState(r)), l.push(c))
          : (c = l[o]),
      c
    );
  }
  function s() {
    e = new WeakMap();
  }
  return { get: i, dispose: s };
}
const vertex$i = `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
  fragment$i = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function WebGLShadowMap(r, e, i) {
  let s = new Frustum();
  const a = new Vector2(),
    o = new Vector2(),
    l = new Vector4(),
    c = new MeshDepthMaterial({ depthPacking: RGBADepthPacking }),
    h = new MeshDistanceMaterial(),
    d = {},
    p = i.maxTextureSize,
    f = {
      [FrontSide]: BackSide,
      [BackSide]: FrontSide,
      [DoubleSide]: DoubleSide,
    },
    _ = new ShaderMaterial({
      defines: { VSM_SAMPLES: 8 },
      uniforms: {
        shadow_pass: { value: null },
        resolution: { value: new Vector2() },
        radius: { value: 4 },
      },
      vertexShader: vertex$i,
      fragmentShader: fragment$i,
    }),
    x = _.clone();
  x.defines.HORIZONTAL_PASS = 1;
  const b = new BufferGeometry();
  b.setAttribute(
    "position",
    new BufferAttribute(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3,
    ),
  );
  const T = new Mesh(b, _),
    M = this;
  ((this.enabled = !1),
    (this.autoUpdate = !0),
    (this.needsUpdate = !1),
    (this.type = PCFShadowMap));
  let w = this.type;
  this.render = function (O, N, H) {
    if (
      M.enabled === !1 ||
      (M.autoUpdate === !1 && M.needsUpdate === !1) ||
      O.length === 0
    )
      return;
    const F = r.getRenderTarget(),
      k = r.getActiveCubeFace(),
      W = r.getActiveMipmapLevel(),
      $ = r.state;
    ($.setBlending(NoBlending),
      $.buffers.depth.getReversed() === !0
        ? $.buffers.color.setClear(0, 0, 0, 0)
        : $.buffers.color.setClear(1, 1, 1, 1),
      $.buffers.depth.setTest(!0),
      $.setScissorTest(!1));
    const Z = w !== VSMShadowMap && this.type === VSMShadowMap,
      J = w === VSMShadowMap && this.type !== VSMShadowMap;
    for (let se = 0, re = O.length; se < re; se++) {
      const he = O[se],
        ee = he.shadow;
      if (ee === void 0) {
        console.warn("THREE.WebGLShadowMap:", he, "has no shadow.");
        continue;
      }
      if (ee.autoUpdate === !1 && ee.needsUpdate === !1) continue;
      a.copy(ee.mapSize);
      const Ie = ee.getFrameExtents();
      if (
        (a.multiply(Ie),
        o.copy(ee.mapSize),
        (a.x > p || a.y > p) &&
          (a.x > p &&
            ((o.x = Math.floor(p / Ie.x)),
            (a.x = o.x * Ie.x),
            (ee.mapSize.x = o.x)),
          a.y > p &&
            ((o.y = Math.floor(p / Ie.y)),
            (a.y = o.y * Ie.y),
            (ee.mapSize.y = o.y))),
        ee.map === null || Z === !0 || J === !0)
      ) {
        const Ue =
          this.type !== VSMShadowMap
            ? { minFilter: NearestFilter, magFilter: NearestFilter }
            : {};
        (ee.map !== null && ee.map.dispose(),
          (ee.map = new WebGLRenderTarget(a.x, a.y, Ue)),
          (ee.map.texture.name = he.name + ".shadowMap"),
          ee.camera.updateProjectionMatrix());
      }
      (r.setRenderTarget(ee.map), r.clear());
      const Te = ee.getViewportCount();
      for (let Ue = 0; Ue < Te; Ue++) {
        const nt = ee.getViewport(Ue);
        (l.set(o.x * nt.x, o.y * nt.y, o.x * nt.z, o.y * nt.w),
          $.viewport(l),
          ee.updateMatrices(he, Ue),
          (s = ee.getFrustum()),
          P(N, H, ee.camera, he, this.type));
      }
      (ee.isPointLightShadow !== !0 && this.type === VSMShadowMap && D(ee, H),
        (ee.needsUpdate = !1));
    }
    ((w = this.type), (M.needsUpdate = !1), r.setRenderTarget(F, k, W));
  };
  function D(O, N) {
    const H = e.update(T);
    (_.defines.VSM_SAMPLES !== O.blurSamples &&
      ((_.defines.VSM_SAMPLES = O.blurSamples),
      (x.defines.VSM_SAMPLES = O.blurSamples),
      (_.needsUpdate = !0),
      (x.needsUpdate = !0)),
      O.mapPass === null && (O.mapPass = new WebGLRenderTarget(a.x, a.y)),
      (_.uniforms.shadow_pass.value = O.map.texture),
      (_.uniforms.resolution.value = O.mapSize),
      (_.uniforms.radius.value = O.radius),
      r.setRenderTarget(O.mapPass),
      r.clear(),
      r.renderBufferDirect(N, null, H, _, T, null),
      (x.uniforms.shadow_pass.value = O.mapPass.texture),
      (x.uniforms.resolution.value = O.mapSize),
      (x.uniforms.radius.value = O.radius),
      r.setRenderTarget(O.map),
      r.clear(),
      r.renderBufferDirect(N, null, H, x, T, null));
  }
  function R(O, N, H, F) {
    let k = null;
    const W =
      H.isPointLight === !0 ? O.customDistanceMaterial : O.customDepthMaterial;
    if (W !== void 0) k = W;
    else if (
      ((k = H.isPointLight === !0 ? h : c),
      (r.localClippingEnabled &&
        N.clipShadows === !0 &&
        Array.isArray(N.clippingPlanes) &&
        N.clippingPlanes.length !== 0) ||
        (N.displacementMap && N.displacementScale !== 0) ||
        (N.alphaMap && N.alphaTest > 0) ||
        (N.map && N.alphaTest > 0) ||
        N.alphaToCoverage === !0)
    ) {
      const $ = k.uuid,
        Z = N.uuid;
      let J = d[$];
      J === void 0 && ((J = {}), (d[$] = J));
      let se = J[Z];
      (se === void 0 &&
        ((se = k.clone()), (J[Z] = se), N.addEventListener("dispose", U)),
        (k = se));
    }
    if (
      ((k.visible = N.visible),
      (k.wireframe = N.wireframe),
      F === VSMShadowMap
        ? (k.side = N.shadowSide !== null ? N.shadowSide : N.side)
        : (k.side = N.shadowSide !== null ? N.shadowSide : f[N.side]),
      (k.alphaMap = N.alphaMap),
      (k.alphaTest = N.alphaToCoverage === !0 ? 0.5 : N.alphaTest),
      (k.map = N.map),
      (k.clipShadows = N.clipShadows),
      (k.clippingPlanes = N.clippingPlanes),
      (k.clipIntersection = N.clipIntersection),
      (k.displacementMap = N.displacementMap),
      (k.displacementScale = N.displacementScale),
      (k.displacementBias = N.displacementBias),
      (k.wireframeLinewidth = N.wireframeLinewidth),
      (k.linewidth = N.linewidth),
      H.isPointLight === !0 && k.isMeshDistanceMaterial === !0)
    ) {
      const $ = r.properties.get(k);
      $.light = H;
    }
    return k;
  }
  function P(O, N, H, F, k) {
    if (O.visible === !1) return;
    if (
      O.layers.test(N.layers) &&
      (O.isMesh || O.isLine || O.isPoints) &&
      (O.castShadow || (O.receiveShadow && k === VSMShadowMap)) &&
      (!O.frustumCulled || s.intersectsObject(O))
    ) {
      O.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse, O.matrixWorld);
      const Z = e.update(O),
        J = O.material;
      if (Array.isArray(J)) {
        const se = Z.groups;
        for (let re = 0, he = se.length; re < he; re++) {
          const ee = se[re],
            Ie = J[ee.materialIndex];
          if (Ie && Ie.visible) {
            const Te = R(O, Ie, F, k);
            (O.onBeforeShadow(r, O, N, H, Z, Te, ee),
              r.renderBufferDirect(H, null, Z, Te, O, ee),
              O.onAfterShadow(r, O, N, H, Z, Te, ee));
          }
        }
      } else if (J.visible) {
        const se = R(O, J, F, k);
        (O.onBeforeShadow(r, O, N, H, Z, se, null),
          r.renderBufferDirect(H, null, Z, se, O, null),
          O.onAfterShadow(r, O, N, H, Z, se, null));
      }
    }
    const $ = O.children;
    for (let Z = 0, J = $.length; Z < J; Z++) P($[Z], N, H, F, k);
  }
  function U(O) {
    O.target.removeEventListener("dispose", U);
    for (const H in d) {
      const F = d[H],
        k = O.target.uuid;
      k in F && (F[k].dispose(), delete F[k]);
    }
  }
}
const reversedFuncs = {
  [NeverDepth]: AlwaysDepth,
  [LessDepth]: GreaterDepth,
  [EqualDepth]: NotEqualDepth,
  [LessEqualDepth]: GreaterEqualDepth,
  [AlwaysDepth]: NeverDepth,
  [GreaterDepth]: LessDepth,
  [NotEqualDepth]: EqualDepth,
  [GreaterEqualDepth]: LessEqualDepth,
};
function WebGLState(r, e) {
  function i() {
    let ie = !1;
    const Ne = new Vector4();
    let je = null;
    const rt = new Vector4(0, 0, 0, 0);
    return {
      setMask: function (Ke) {
        je !== Ke && !ie && (r.colorMask(Ke, Ke, Ke, Ke), (je = Ke));
      },
      setLocked: function (Ke) {
        ie = Ke;
      },
      setClear: function (Ke, ke, ct, wt, Pt) {
        (Pt === !0 && ((Ke *= wt), (ke *= wt), (ct *= wt)),
          Ne.set(Ke, ke, ct, wt),
          rt.equals(Ne) === !1 && (r.clearColor(Ke, ke, ct, wt), rt.copy(Ne)));
      },
      reset: function () {
        ((ie = !1), (je = null), rt.set(-1, 0, 0, 0));
      },
    };
  }
  function s() {
    let ie = !1,
      Ne = !1,
      je = null,
      rt = null,
      Ke = null;
    return {
      setReversed: function (ke) {
        if (Ne !== ke) {
          const ct = e.get("EXT_clip_control");
          (ke
            ? ct.clipControlEXT(ct.LOWER_LEFT_EXT, ct.ZERO_TO_ONE_EXT)
            : ct.clipControlEXT(ct.LOWER_LEFT_EXT, ct.NEGATIVE_ONE_TO_ONE_EXT),
            (Ne = ke));
          const wt = Ke;
          ((Ke = null), this.setClear(wt));
        }
      },
      getReversed: function () {
        return Ne;
      },
      setTest: function (ke) {
        ke ? V(r.DEPTH_TEST) : _e(r.DEPTH_TEST);
      },
      setMask: function (ke) {
        je !== ke && !ie && (r.depthMask(ke), (je = ke));
      },
      setFunc: function (ke) {
        if ((Ne && (ke = reversedFuncs[ke]), rt !== ke)) {
          switch (ke) {
            case NeverDepth:
              r.depthFunc(r.NEVER);
              break;
            case AlwaysDepth:
              r.depthFunc(r.ALWAYS);
              break;
            case LessDepth:
              r.depthFunc(r.LESS);
              break;
            case LessEqualDepth:
              r.depthFunc(r.LEQUAL);
              break;
            case EqualDepth:
              r.depthFunc(r.EQUAL);
              break;
            case GreaterEqualDepth:
              r.depthFunc(r.GEQUAL);
              break;
            case GreaterDepth:
              r.depthFunc(r.GREATER);
              break;
            case NotEqualDepth:
              r.depthFunc(r.NOTEQUAL);
              break;
            default:
              r.depthFunc(r.LEQUAL);
          }
          rt = ke;
        }
      },
      setLocked: function (ke) {
        ie = ke;
      },
      setClear: function (ke) {
        Ke !== ke && (Ne && (ke = 1 - ke), r.clearDepth(ke), (Ke = ke));
      },
      reset: function () {
        ((ie = !1), (je = null), (rt = null), (Ke = null), (Ne = !1));
      },
    };
  }
  function a() {
    let ie = !1,
      Ne = null,
      je = null,
      rt = null,
      Ke = null,
      ke = null,
      ct = null,
      wt = null,
      Pt = null;
    return {
      setTest: function (It) {
        ie || (It ? V(r.STENCIL_TEST) : _e(r.STENCIL_TEST));
      },
      setMask: function (It) {
        Ne !== It && !ie && (r.stencilMask(It), (Ne = It));
      },
      setFunc: function (It, Gi, Bi) {
        (je !== It || rt !== Gi || Ke !== Bi) &&
          (r.stencilFunc(It, Gi, Bi), (je = It), (rt = Gi), (Ke = Bi));
      },
      setOp: function (It, Gi, Bi) {
        (ke !== It || ct !== Gi || wt !== Bi) &&
          (r.stencilOp(It, Gi, Bi), (ke = It), (ct = Gi), (wt = Bi));
      },
      setLocked: function (It) {
        ie = It;
      },
      setClear: function (It) {
        Pt !== It && (r.clearStencil(It), (Pt = It));
      },
      reset: function () {
        ((ie = !1),
          (Ne = null),
          (je = null),
          (rt = null),
          (Ke = null),
          (ke = null),
          (ct = null),
          (wt = null),
          (Pt = null));
      },
    };
  }
  const o = new i(),
    l = new s(),
    c = new a(),
    h = new WeakMap(),
    d = new WeakMap();
  let p = {},
    f = {},
    _ = new WeakMap(),
    x = [],
    b = null,
    T = !1,
    M = null,
    w = null,
    D = null,
    R = null,
    P = null,
    U = null,
    O = null,
    N = new Color(0, 0, 0),
    H = 0,
    F = !1,
    k = null,
    W = null,
    $ = null,
    Z = null,
    J = null;
  const se = r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let re = !1,
    he = 0;
  const ee = r.getParameter(r.VERSION);
  ee.indexOf("WebGL") !== -1
    ? ((he = parseFloat(/^WebGL (\d)/.exec(ee)[1])), (re = he >= 1))
    : ee.indexOf("OpenGL ES") !== -1 &&
      ((he = parseFloat(/^OpenGL ES (\d)/.exec(ee)[1])), (re = he >= 2));
  let Ie = null,
    Te = {};
  const Ue = r.getParameter(r.SCISSOR_BOX),
    nt = r.getParameter(r.VIEWPORT),
    mt = new Vector4().fromArray(Ue),
    ve = new Vector4().fromArray(nt);
  function ne(ie, Ne, je, rt) {
    const Ke = new Uint8Array(4),
      ke = r.createTexture();
    (r.bindTexture(ie, ke),
      r.texParameteri(ie, r.TEXTURE_MIN_FILTER, r.NEAREST),
      r.texParameteri(ie, r.TEXTURE_MAG_FILTER, r.NEAREST));
    for (let ct = 0; ct < je; ct++)
      ie === r.TEXTURE_3D || ie === r.TEXTURE_2D_ARRAY
        ? r.texImage3D(Ne, 0, r.RGBA, 1, 1, rt, 0, r.RGBA, r.UNSIGNED_BYTE, Ke)
        : r.texImage2D(
            Ne + ct,
            0,
            r.RGBA,
            1,
            1,
            0,
            r.RGBA,
            r.UNSIGNED_BYTE,
            Ke,
          );
    return ke;
  }
  const z = {};
  ((z[r.TEXTURE_2D] = ne(r.TEXTURE_2D, r.TEXTURE_2D, 1)),
    (z[r.TEXTURE_CUBE_MAP] = ne(
      r.TEXTURE_CUBE_MAP,
      r.TEXTURE_CUBE_MAP_POSITIVE_X,
      6,
    )),
    (z[r.TEXTURE_2D_ARRAY] = ne(r.TEXTURE_2D_ARRAY, r.TEXTURE_2D_ARRAY, 1, 1)),
    (z[r.TEXTURE_3D] = ne(r.TEXTURE_3D, r.TEXTURE_3D, 1, 1)),
    o.setClear(0, 0, 0, 1),
    l.setClear(1),
    c.setClear(0),
    V(r.DEPTH_TEST),
    l.setFunc(LessEqualDepth),
    Oe(!1),
    Be(CullFaceBack),
    V(r.CULL_FACE),
    De(NoBlending));
  function V(ie) {
    p[ie] !== !0 && (r.enable(ie), (p[ie] = !0));
  }
  function _e(ie) {
    p[ie] !== !1 && (r.disable(ie), (p[ie] = !1));
  }
  function Le(ie, Ne) {
    return f[ie] !== Ne
      ? (r.bindFramebuffer(ie, Ne),
        (f[ie] = Ne),
        ie === r.DRAW_FRAMEBUFFER && (f[r.FRAMEBUFFER] = Ne),
        ie === r.FRAMEBUFFER && (f[r.DRAW_FRAMEBUFFER] = Ne),
        !0)
      : !1;
  }
  function pe(ie, Ne) {
    let je = x,
      rt = !1;
    if (ie) {
      ((je = _.get(Ne)), je === void 0 && ((je = []), _.set(Ne, je)));
      const Ke = ie.textures;
      if (je.length !== Ke.length || je[0] !== r.COLOR_ATTACHMENT0) {
        for (let ke = 0, ct = Ke.length; ke < ct; ke++)
          je[ke] = r.COLOR_ATTACHMENT0 + ke;
        ((je.length = Ke.length), (rt = !0));
      }
    } else je[0] !== r.BACK && ((je[0] = r.BACK), (rt = !0));
    rt && r.drawBuffers(je);
  }
  function Fe(ie) {
    return b !== ie ? (r.useProgram(ie), (b = ie), !0) : !1;
  }
  const st = {
    [AddEquation]: r.FUNC_ADD,
    [SubtractEquation]: r.FUNC_SUBTRACT,
    [ReverseSubtractEquation]: r.FUNC_REVERSE_SUBTRACT,
  };
  ((st[MinEquation] = r.MIN), (st[MaxEquation] = r.MAX));
  const j = {
    [ZeroFactor]: r.ZERO,
    [OneFactor]: r.ONE,
    [SrcColorFactor]: r.SRC_COLOR,
    [SrcAlphaFactor]: r.SRC_ALPHA,
    [SrcAlphaSaturateFactor]: r.SRC_ALPHA_SATURATE,
    [DstColorFactor]: r.DST_COLOR,
    [DstAlphaFactor]: r.DST_ALPHA,
    [OneMinusSrcColorFactor]: r.ONE_MINUS_SRC_COLOR,
    [OneMinusSrcAlphaFactor]: r.ONE_MINUS_SRC_ALPHA,
    [OneMinusDstColorFactor]: r.ONE_MINUS_DST_COLOR,
    [OneMinusDstAlphaFactor]: r.ONE_MINUS_DST_ALPHA,
    [ConstantColorFactor]: r.CONSTANT_COLOR,
    [OneMinusConstantColorFactor]: r.ONE_MINUS_CONSTANT_COLOR,
    [ConstantAlphaFactor]: r.CONSTANT_ALPHA,
    [OneMinusConstantAlphaFactor]: r.ONE_MINUS_CONSTANT_ALPHA,
  };
  function De(ie, Ne, je, rt, Ke, ke, ct, wt, Pt, It) {
    if (ie === NoBlending) {
      T === !0 && (_e(r.BLEND), (T = !1));
      return;
    }
    if ((T === !1 && (V(r.BLEND), (T = !0)), ie !== CustomBlending)) {
      if (ie !== M || It !== F) {
        if (
          ((w !== AddEquation || P !== AddEquation) &&
            (r.blendEquation(r.FUNC_ADD), (w = AddEquation), (P = AddEquation)),
          It)
        )
          switch (ie) {
            case NormalBlending:
              r.blendFuncSeparate(
                r.ONE,
                r.ONE_MINUS_SRC_ALPHA,
                r.ONE,
                r.ONE_MINUS_SRC_ALPHA,
              );
              break;
            case AdditiveBlending:
              r.blendFunc(r.ONE, r.ONE);
              break;
            case SubtractiveBlending:
              r.blendFuncSeparate(r.ZERO, r.ONE_MINUS_SRC_COLOR, r.ZERO, r.ONE);
              break;
            case MultiplyBlending:
              r.blendFuncSeparate(
                r.DST_COLOR,
                r.ONE_MINUS_SRC_ALPHA,
                r.ZERO,
                r.ONE,
              );
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", ie);
              break;
          }
        else
          switch (ie) {
            case NormalBlending:
              r.blendFuncSeparate(
                r.SRC_ALPHA,
                r.ONE_MINUS_SRC_ALPHA,
                r.ONE,
                r.ONE_MINUS_SRC_ALPHA,
              );
              break;
            case AdditiveBlending:
              r.blendFuncSeparate(r.SRC_ALPHA, r.ONE, r.ONE, r.ONE);
              break;
            case SubtractiveBlending:
              console.error(
                "THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true",
              );
              break;
            case MultiplyBlending:
              console.error(
                "THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true",
              );
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", ie);
              break;
          }
        ((D = null),
          (R = null),
          (U = null),
          (O = null),
          N.set(0, 0, 0),
          (H = 0),
          (M = ie),
          (F = It));
      }
      return;
    }
    ((Ke = Ke || Ne),
      (ke = ke || je),
      (ct = ct || rt),
      (Ne !== w || Ke !== P) &&
        (r.blendEquationSeparate(st[Ne], st[Ke]), (w = Ne), (P = Ke)),
      (je !== D || rt !== R || ke !== U || ct !== O) &&
        (r.blendFuncSeparate(j[je], j[rt], j[ke], j[ct]),
        (D = je),
        (R = rt),
        (U = ke),
        (O = ct)),
      (wt.equals(N) === !1 || Pt !== H) &&
        (r.blendColor(wt.r, wt.g, wt.b, Pt), N.copy(wt), (H = Pt)),
      (M = ie),
      (F = !1));
  }
  function Pe(ie, Ne) {
    ie.side === DoubleSide ? _e(r.CULL_FACE) : V(r.CULL_FACE);
    let je = ie.side === BackSide;
    (Ne && (je = !je),
      Oe(je),
      ie.blending === NormalBlending && ie.transparent === !1
        ? De(NoBlending)
        : De(
            ie.blending,
            ie.blendEquation,
            ie.blendSrc,
            ie.blendDst,
            ie.blendEquationAlpha,
            ie.blendSrcAlpha,
            ie.blendDstAlpha,
            ie.blendColor,
            ie.blendAlpha,
            ie.premultipliedAlpha,
          ),
      l.setFunc(ie.depthFunc),
      l.setTest(ie.depthTest),
      l.setMask(ie.depthWrite),
      o.setMask(ie.colorWrite));
    const rt = ie.stencilWrite;
    (c.setTest(rt),
      rt &&
        (c.setMask(ie.stencilWriteMask),
        c.setFunc(ie.stencilFunc, ie.stencilRef, ie.stencilFuncMask),
        c.setOp(ie.stencilFail, ie.stencilZFail, ie.stencilZPass)),
      Y(ie.polygonOffset, ie.polygonOffsetFactor, ie.polygonOffsetUnits),
      ie.alphaToCoverage === !0
        ? V(r.SAMPLE_ALPHA_TO_COVERAGE)
        : _e(r.SAMPLE_ALPHA_TO_COVERAGE));
  }
  function Oe(ie) {
    k !== ie && (ie ? r.frontFace(r.CW) : r.frontFace(r.CCW), (k = ie));
  }
  function Be(ie) {
    (ie !== CullFaceNone
      ? (V(r.CULL_FACE),
        ie !== W &&
          (ie === CullFaceBack
            ? r.cullFace(r.BACK)
            : ie === CullFaceFront
              ? r.cullFace(r.FRONT)
              : r.cullFace(r.FRONT_AND_BACK)))
      : _e(r.CULL_FACE),
      (W = ie));
  }
  function le(ie) {
    ie !== $ && (re && r.lineWidth(ie), ($ = ie));
  }
  function Y(ie, Ne, je) {
    ie
      ? (V(r.POLYGON_OFFSET_FILL),
        (Z !== Ne || J !== je) && (r.polygonOffset(Ne, je), (Z = Ne), (J = je)))
      : _e(r.POLYGON_OFFSET_FILL);
  }
  function Xe(ie) {
    ie ? V(r.SCISSOR_TEST) : _e(r.SCISSOR_TEST);
  }
  function vt(ie) {
    (ie === void 0 && (ie = r.TEXTURE0 + se - 1),
      Ie !== ie && (r.activeTexture(ie), (Ie = ie)));
  }
  function St(ie, Ne, je) {
    je === void 0 && (Ie === null ? (je = r.TEXTURE0 + se - 1) : (je = Ie));
    let rt = Te[je];
    (rt === void 0 && ((rt = { type: void 0, texture: void 0 }), (Te[je] = rt)),
      (rt.type !== ie || rt.texture !== Ne) &&
        (Ie !== je && (r.activeTexture(je), (Ie = je)),
        r.bindTexture(ie, Ne || z[ie]),
        (rt.type = ie),
        (rt.texture = Ne)));
  }
  function K() {
    const ie = Te[Ie];
    ie !== void 0 &&
      ie.type !== void 0 &&
      (r.bindTexture(ie.type, null), (ie.type = void 0), (ie.texture = void 0));
  }
  function G() {
    try {
      r.compressedTexImage2D(...arguments);
    } catch (ie) {
      console.error("THREE.WebGLState:", ie);
    }
  }
  function fe() {
    try {
      r.compressedTexImage3D(...arguments);
    } catch (ie) {
      console.error("THREE.WebGLState:", ie);
    }
  }
  function Re() {
    try {
      r.texSubImage2D(...arguments);
    } catch (ie) {
      console.error("THREE.WebGLState:", ie);
    }
  }
  function Ve() {
    try {
      r.texSubImage3D(...arguments);
    } catch (ie) {
      console.error("THREE.WebGLState:", ie);
    }
  }
  function Me() {
    try {
      r.compressedTexSubImage2D(...arguments);
    } catch (ie) {
      console.error("THREE.WebGLState:", ie);
    }
  }
  function ot() {
    try {
      r.compressedTexSubImage3D(...arguments);
    } catch (ie) {
      console.error("THREE.WebGLState:", ie);
    }
  }
  function tt() {
    try {
      r.texStorage2D(...arguments);
    } catch (ie) {
      console.error("THREE.WebGLState:", ie);
    }
  }
  function ut() {
    try {
      r.texStorage3D(...arguments);
    } catch (ie) {
      console.error("THREE.WebGLState:", ie);
    }
  }
  function ft() {
    try {
      r.texImage2D(...arguments);
    } catch (ie) {
      console.error("THREE.WebGLState:", ie);
    }
  }
  function Ge() {
    try {
      r.texImage3D(...arguments);
    } catch (ie) {
      console.error("THREE.WebGLState:", ie);
    }
  }
  function ce(ie) {
    mt.equals(ie) === !1 && (r.scissor(ie.x, ie.y, ie.z, ie.w), mt.copy(ie));
  }
  function xe(ie) {
    ve.equals(ie) === !1 && (r.viewport(ie.x, ie.y, ie.z, ie.w), ve.copy(ie));
  }
  function be(ie, Ne) {
    let je = d.get(Ne);
    je === void 0 && ((je = new WeakMap()), d.set(Ne, je));
    let rt = je.get(ie);
    rt === void 0 &&
      ((rt = r.getUniformBlockIndex(Ne, ie.name)), je.set(ie, rt));
  }
  function Ce(ie, Ne) {
    const rt = d.get(Ne).get(ie);
    h.get(Ne) !== rt &&
      (r.uniformBlockBinding(Ne, rt, ie.__bindingPointIndex), h.set(Ne, rt));
  }
  function $e() {
    (r.disable(r.BLEND),
      r.disable(r.CULL_FACE),
      r.disable(r.DEPTH_TEST),
      r.disable(r.POLYGON_OFFSET_FILL),
      r.disable(r.SCISSOR_TEST),
      r.disable(r.STENCIL_TEST),
      r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),
      r.blendEquation(r.FUNC_ADD),
      r.blendFunc(r.ONE, r.ZERO),
      r.blendFuncSeparate(r.ONE, r.ZERO, r.ONE, r.ZERO),
      r.blendColor(0, 0, 0, 0),
      r.colorMask(!0, !0, !0, !0),
      r.clearColor(0, 0, 0, 0),
      r.depthMask(!0),
      r.depthFunc(r.LESS),
      l.setReversed(!1),
      r.clearDepth(1),
      r.stencilMask(4294967295),
      r.stencilFunc(r.ALWAYS, 0, 4294967295),
      r.stencilOp(r.KEEP, r.KEEP, r.KEEP),
      r.clearStencil(0),
      r.cullFace(r.BACK),
      r.frontFace(r.CCW),
      r.polygonOffset(0, 0),
      r.activeTexture(r.TEXTURE0),
      r.bindFramebuffer(r.FRAMEBUFFER, null),
      r.bindFramebuffer(r.DRAW_FRAMEBUFFER, null),
      r.bindFramebuffer(r.READ_FRAMEBUFFER, null),
      r.useProgram(null),
      r.lineWidth(1),
      r.scissor(0, 0, r.canvas.width, r.canvas.height),
      r.viewport(0, 0, r.canvas.width, r.canvas.height),
      (p = {}),
      (Ie = null),
      (Te = {}),
      (f = {}),
      (_ = new WeakMap()),
      (x = []),
      (b = null),
      (T = !1),
      (M = null),
      (w = null),
      (D = null),
      (R = null),
      (P = null),
      (U = null),
      (O = null),
      (N = new Color(0, 0, 0)),
      (H = 0),
      (F = !1),
      (k = null),
      (W = null),
      ($ = null),
      (Z = null),
      (J = null),
      mt.set(0, 0, r.canvas.width, r.canvas.height),
      ve.set(0, 0, r.canvas.width, r.canvas.height),
      o.reset(),
      l.reset(),
      c.reset());
  }
  return {
    buffers: { color: o, depth: l, stencil: c },
    enable: V,
    disable: _e,
    bindFramebuffer: Le,
    drawBuffers: pe,
    useProgram: Fe,
    setBlending: De,
    setMaterial: Pe,
    setFlipSided: Oe,
    setCullFace: Be,
    setLineWidth: le,
    setPolygonOffset: Y,
    setScissorTest: Xe,
    activeTexture: vt,
    bindTexture: St,
    unbindTexture: K,
    compressedTexImage2D: G,
    compressedTexImage3D: fe,
    texImage2D: ft,
    texImage3D: Ge,
    updateUBOMapping: be,
    uniformBlockBinding: Ce,
    texStorage2D: tt,
    texStorage3D: ut,
    texSubImage2D: Re,
    texSubImage3D: Ve,
    compressedTexSubImage2D: Me,
    compressedTexSubImage3D: ot,
    scissor: ce,
    viewport: xe,
    reset: $e,
  };
}
function WebGLTextures(r, e, i, s, a, o, l) {
  const c = e.has("WEBGL_multisampled_render_to_texture")
      ? e.get("WEBGL_multisampled_render_to_texture")
      : null,
    h =
      typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent),
    d = new Vector2(),
    p = new WeakMap();
  let f;
  const _ = new WeakMap();
  let x = !1;
  try {
    x =
      typeof OffscreenCanvas < "u" &&
      new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {}
  function b(K, G) {
    return x ? new OffscreenCanvas(K, G) : createElementNS("canvas");
  }
  function T(K, G, fe) {
    let Re = 1;
    const Ve = St(K);
    if (
      ((Ve.width > fe || Ve.height > fe) &&
        (Re = fe / Math.max(Ve.width, Ve.height)),
      Re < 1)
    )
      if (
        (typeof HTMLImageElement < "u" && K instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < "u" && K instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < "u" && K instanceof ImageBitmap) ||
        (typeof VideoFrame < "u" && K instanceof VideoFrame)
      ) {
        const Me = Math.floor(Re * Ve.width),
          ot = Math.floor(Re * Ve.height);
        f === void 0 && (f = b(Me, ot));
        const tt = G ? b(Me, ot) : f;
        return (
          (tt.width = Me),
          (tt.height = ot),
          tt.getContext("2d").drawImage(K, 0, 0, Me, ot),
          console.warn(
            "THREE.WebGLRenderer: Texture has been resized from (" +
              Ve.width +
              "x" +
              Ve.height +
              ") to (" +
              Me +
              "x" +
              ot +
              ").",
          ),
          tt
        );
      } else
        return (
          "data" in K &&
            console.warn(
              "THREE.WebGLRenderer: Image in DataTexture is too big (" +
                Ve.width +
                "x" +
                Ve.height +
                ").",
            ),
          K
        );
    return K;
  }
  function M(K) {
    return K.generateMipmaps;
  }
  function w(K) {
    r.generateMipmap(K);
  }
  function D(K) {
    return K.isWebGLCubeRenderTarget
      ? r.TEXTURE_CUBE_MAP
      : K.isWebGL3DRenderTarget
        ? r.TEXTURE_3D
        : K.isWebGLArrayRenderTarget || K.isCompressedArrayTexture
          ? r.TEXTURE_2D_ARRAY
          : r.TEXTURE_2D;
  }
  function R(K, G, fe, Re, Ve = !1) {
    if (K !== null) {
      if (r[K] !== void 0) return r[K];
      console.warn(
        "THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" +
          K +
          "'",
      );
    }
    let Me = G;
    if (
      (G === r.RED &&
        (fe === r.FLOAT && (Me = r.R32F),
        fe === r.HALF_FLOAT && (Me = r.R16F),
        fe === r.UNSIGNED_BYTE && (Me = r.R8)),
      G === r.RED_INTEGER &&
        (fe === r.UNSIGNED_BYTE && (Me = r.R8UI),
        fe === r.UNSIGNED_SHORT && (Me = r.R16UI),
        fe === r.UNSIGNED_INT && (Me = r.R32UI),
        fe === r.BYTE && (Me = r.R8I),
        fe === r.SHORT && (Me = r.R16I),
        fe === r.INT && (Me = r.R32I)),
      G === r.RG &&
        (fe === r.FLOAT && (Me = r.RG32F),
        fe === r.HALF_FLOAT && (Me = r.RG16F),
        fe === r.UNSIGNED_BYTE && (Me = r.RG8)),
      G === r.RG_INTEGER &&
        (fe === r.UNSIGNED_BYTE && (Me = r.RG8UI),
        fe === r.UNSIGNED_SHORT && (Me = r.RG16UI),
        fe === r.UNSIGNED_INT && (Me = r.RG32UI),
        fe === r.BYTE && (Me = r.RG8I),
        fe === r.SHORT && (Me = r.RG16I),
        fe === r.INT && (Me = r.RG32I)),
      G === r.RGB_INTEGER &&
        (fe === r.UNSIGNED_BYTE && (Me = r.RGB8UI),
        fe === r.UNSIGNED_SHORT && (Me = r.RGB16UI),
        fe === r.UNSIGNED_INT && (Me = r.RGB32UI),
        fe === r.BYTE && (Me = r.RGB8I),
        fe === r.SHORT && (Me = r.RGB16I),
        fe === r.INT && (Me = r.RGB32I)),
      G === r.RGBA_INTEGER &&
        (fe === r.UNSIGNED_BYTE && (Me = r.RGBA8UI),
        fe === r.UNSIGNED_SHORT && (Me = r.RGBA16UI),
        fe === r.UNSIGNED_INT && (Me = r.RGBA32UI),
        fe === r.BYTE && (Me = r.RGBA8I),
        fe === r.SHORT && (Me = r.RGBA16I),
        fe === r.INT && (Me = r.RGBA32I)),
      G === r.RGB &&
        (fe === r.UNSIGNED_INT_5_9_9_9_REV && (Me = r.RGB9_E5),
        fe === r.UNSIGNED_INT_10F_11F_11F_REV && (Me = r.R11F_G11F_B10F)),
      G === r.RGBA)
    ) {
      const ot = Ve ? LinearTransfer : ColorManagement.getTransfer(Re);
      (fe === r.FLOAT && (Me = r.RGBA32F),
        fe === r.HALF_FLOAT && (Me = r.RGBA16F),
        fe === r.UNSIGNED_BYTE &&
          (Me = ot === SRGBTransfer ? r.SRGB8_ALPHA8 : r.RGBA8),
        fe === r.UNSIGNED_SHORT_4_4_4_4 && (Me = r.RGBA4),
        fe === r.UNSIGNED_SHORT_5_5_5_1 && (Me = r.RGB5_A1));
    }
    return (
      (Me === r.R16F ||
        Me === r.R32F ||
        Me === r.RG16F ||
        Me === r.RG32F ||
        Me === r.RGBA16F ||
        Me === r.RGBA32F) &&
        e.get("EXT_color_buffer_float"),
      Me
    );
  }
  function P(K, G) {
    let fe;
    return (
      K
        ? G === null || G === UnsignedIntType || G === UnsignedInt248Type
          ? (fe = r.DEPTH24_STENCIL8)
          : G === FloatType
            ? (fe = r.DEPTH32F_STENCIL8)
            : G === UnsignedShortType &&
              ((fe = r.DEPTH24_STENCIL8),
              console.warn(
                "DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.",
              ))
        : G === null || G === UnsignedIntType || G === UnsignedInt248Type
          ? (fe = r.DEPTH_COMPONENT24)
          : G === FloatType
            ? (fe = r.DEPTH_COMPONENT32F)
            : G === UnsignedShortType && (fe = r.DEPTH_COMPONENT16),
      fe
    );
  }
  function U(K, G) {
    return M(K) === !0 ||
      (K.isFramebufferTexture &&
        K.minFilter !== NearestFilter &&
        K.minFilter !== LinearFilter)
      ? Math.log2(Math.max(G.width, G.height)) + 1
      : K.mipmaps !== void 0 && K.mipmaps.length > 0
        ? K.mipmaps.length
        : K.isCompressedTexture && Array.isArray(K.image)
          ? G.mipmaps.length
          : 1;
  }
  function O(K) {
    const G = K.target;
    (G.removeEventListener("dispose", O),
      H(G),
      G.isVideoTexture && p.delete(G));
  }
  function N(K) {
    const G = K.target;
    (G.removeEventListener("dispose", N), k(G));
  }
  function H(K) {
    const G = s.get(K);
    if (G.__webglInit === void 0) return;
    const fe = K.source,
      Re = _.get(fe);
    if (Re) {
      const Ve = Re[G.__cacheKey];
      (Ve.usedTimes--,
        Ve.usedTimes === 0 && F(K),
        Object.keys(Re).length === 0 && _.delete(fe));
    }
    s.remove(K);
  }
  function F(K) {
    const G = s.get(K);
    r.deleteTexture(G.__webglTexture);
    const fe = K.source,
      Re = _.get(fe);
    (delete Re[G.__cacheKey], l.memory.textures--);
  }
  function k(K) {
    const G = s.get(K);
    if (
      (K.depthTexture && (K.depthTexture.dispose(), s.remove(K.depthTexture)),
      K.isWebGLCubeRenderTarget)
    )
      for (let Re = 0; Re < 6; Re++) {
        if (Array.isArray(G.__webglFramebuffer[Re]))
          for (let Ve = 0; Ve < G.__webglFramebuffer[Re].length; Ve++)
            r.deleteFramebuffer(G.__webglFramebuffer[Re][Ve]);
        else r.deleteFramebuffer(G.__webglFramebuffer[Re]);
        G.__webglDepthbuffer && r.deleteRenderbuffer(G.__webglDepthbuffer[Re]);
      }
    else {
      if (Array.isArray(G.__webglFramebuffer))
        for (let Re = 0; Re < G.__webglFramebuffer.length; Re++)
          r.deleteFramebuffer(G.__webglFramebuffer[Re]);
      else r.deleteFramebuffer(G.__webglFramebuffer);
      if (
        (G.__webglDepthbuffer && r.deleteRenderbuffer(G.__webglDepthbuffer),
        G.__webglMultisampledFramebuffer &&
          r.deleteFramebuffer(G.__webglMultisampledFramebuffer),
        G.__webglColorRenderbuffer)
      )
        for (let Re = 0; Re < G.__webglColorRenderbuffer.length; Re++)
          G.__webglColorRenderbuffer[Re] &&
            r.deleteRenderbuffer(G.__webglColorRenderbuffer[Re]);
      G.__webglDepthRenderbuffer &&
        r.deleteRenderbuffer(G.__webglDepthRenderbuffer);
    }
    const fe = K.textures;
    for (let Re = 0, Ve = fe.length; Re < Ve; Re++) {
      const Me = s.get(fe[Re]);
      (Me.__webglTexture &&
        (r.deleteTexture(Me.__webglTexture), l.memory.textures--),
        s.remove(fe[Re]));
    }
    s.remove(K);
  }
  let W = 0;
  function $() {
    W = 0;
  }
  function Z() {
    const K = W;
    return (
      K >= a.maxTextures &&
        console.warn(
          "THREE.WebGLTextures: Trying to use " +
            K +
            " texture units while this GPU supports only " +
            a.maxTextures,
        ),
      (W += 1),
      K
    );
  }
  function J(K) {
    const G = [];
    return (
      G.push(K.wrapS),
      G.push(K.wrapT),
      G.push(K.wrapR || 0),
      G.push(K.magFilter),
      G.push(K.minFilter),
      G.push(K.anisotropy),
      G.push(K.internalFormat),
      G.push(K.format),
      G.push(K.type),
      G.push(K.generateMipmaps),
      G.push(K.premultiplyAlpha),
      G.push(K.flipY),
      G.push(K.unpackAlignment),
      G.push(K.colorSpace),
      G.join()
    );
  }
  function se(K, G) {
    const fe = s.get(K);
    if (
      (K.isVideoTexture && Xe(K),
      K.isRenderTargetTexture === !1 &&
        K.isExternalTexture !== !0 &&
        K.version > 0 &&
        fe.__version !== K.version)
    ) {
      const Re = K.image;
      if (Re === null)
        console.warn(
          "THREE.WebGLRenderer: Texture marked for update but no image data found.",
        );
      else if (Re.complete === !1)
        console.warn(
          "THREE.WebGLRenderer: Texture marked for update but image is incomplete",
        );
      else {
        z(fe, K, G);
        return;
      }
    } else
      K.isExternalTexture &&
        (fe.__webglTexture = K.sourceTexture ? K.sourceTexture : null);
    i.bindTexture(r.TEXTURE_2D, fe.__webglTexture, r.TEXTURE0 + G);
  }
  function re(K, G) {
    const fe = s.get(K);
    if (
      K.isRenderTargetTexture === !1 &&
      K.version > 0 &&
      fe.__version !== K.version
    ) {
      z(fe, K, G);
      return;
    }
    i.bindTexture(r.TEXTURE_2D_ARRAY, fe.__webglTexture, r.TEXTURE0 + G);
  }
  function he(K, G) {
    const fe = s.get(K);
    if (
      K.isRenderTargetTexture === !1 &&
      K.version > 0 &&
      fe.__version !== K.version
    ) {
      z(fe, K, G);
      return;
    }
    i.bindTexture(r.TEXTURE_3D, fe.__webglTexture, r.TEXTURE0 + G);
  }
  function ee(K, G) {
    const fe = s.get(K);
    if (K.version > 0 && fe.__version !== K.version) {
      V(fe, K, G);
      return;
    }
    i.bindTexture(r.TEXTURE_CUBE_MAP, fe.__webglTexture, r.TEXTURE0 + G);
  }
  const Ie = {
      [RepeatWrapping]: r.REPEAT,
      [ClampToEdgeWrapping]: r.CLAMP_TO_EDGE,
      [MirroredRepeatWrapping]: r.MIRRORED_REPEAT,
    },
    Te = {
      [NearestFilter]: r.NEAREST,
      [NearestMipmapNearestFilter]: r.NEAREST_MIPMAP_NEAREST,
      [NearestMipmapLinearFilter]: r.NEAREST_MIPMAP_LINEAR,
      [LinearFilter]: r.LINEAR,
      [LinearMipmapNearestFilter]: r.LINEAR_MIPMAP_NEAREST,
      [LinearMipmapLinearFilter]: r.LINEAR_MIPMAP_LINEAR,
    },
    Ue = {
      [NeverCompare]: r.NEVER,
      [AlwaysCompare]: r.ALWAYS,
      [LessCompare]: r.LESS,
      [LessEqualCompare]: r.LEQUAL,
      [EqualCompare]: r.EQUAL,
      [GreaterEqualCompare]: r.GEQUAL,
      [GreaterCompare]: r.GREATER,
      [NotEqualCompare]: r.NOTEQUAL,
    };
  function nt(K, G) {
    if (
      (G.type === FloatType &&
        e.has("OES_texture_float_linear") === !1 &&
        (G.magFilter === LinearFilter ||
          G.magFilter === LinearMipmapNearestFilter ||
          G.magFilter === NearestMipmapLinearFilter ||
          G.magFilter === LinearMipmapLinearFilter ||
          G.minFilter === LinearFilter ||
          G.minFilter === LinearMipmapNearestFilter ||
          G.minFilter === NearestMipmapLinearFilter ||
          G.minFilter === LinearMipmapLinearFilter) &&
        console.warn(
          "THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.",
        ),
      r.texParameteri(K, r.TEXTURE_WRAP_S, Ie[G.wrapS]),
      r.texParameteri(K, r.TEXTURE_WRAP_T, Ie[G.wrapT]),
      (K === r.TEXTURE_3D || K === r.TEXTURE_2D_ARRAY) &&
        r.texParameteri(K, r.TEXTURE_WRAP_R, Ie[G.wrapR]),
      r.texParameteri(K, r.TEXTURE_MAG_FILTER, Te[G.magFilter]),
      r.texParameteri(K, r.TEXTURE_MIN_FILTER, Te[G.minFilter]),
      G.compareFunction &&
        (r.texParameteri(K, r.TEXTURE_COMPARE_MODE, r.COMPARE_REF_TO_TEXTURE),
        r.texParameteri(K, r.TEXTURE_COMPARE_FUNC, Ue[G.compareFunction])),
      e.has("EXT_texture_filter_anisotropic") === !0)
    ) {
      if (
        G.magFilter === NearestFilter ||
        (G.minFilter !== NearestMipmapLinearFilter &&
          G.minFilter !== LinearMipmapLinearFilter) ||
        (G.type === FloatType && e.has("OES_texture_float_linear") === !1)
      )
        return;
      if (G.anisotropy > 1 || s.get(G).__currentAnisotropy) {
        const fe = e.get("EXT_texture_filter_anisotropic");
        (r.texParameterf(
          K,
          fe.TEXTURE_MAX_ANISOTROPY_EXT,
          Math.min(G.anisotropy, a.getMaxAnisotropy()),
        ),
          (s.get(G).__currentAnisotropy = G.anisotropy));
      }
    }
  }
  function mt(K, G) {
    let fe = !1;
    K.__webglInit === void 0 &&
      ((K.__webglInit = !0), G.addEventListener("dispose", O));
    const Re = G.source;
    let Ve = _.get(Re);
    Ve === void 0 && ((Ve = {}), _.set(Re, Ve));
    const Me = J(G);
    if (Me !== K.__cacheKey) {
      (Ve[Me] === void 0 &&
        ((Ve[Me] = { texture: r.createTexture(), usedTimes: 0 }),
        l.memory.textures++,
        (fe = !0)),
        Ve[Me].usedTimes++);
      const ot = Ve[K.__cacheKey];
      (ot !== void 0 &&
        (Ve[K.__cacheKey].usedTimes--, ot.usedTimes === 0 && F(G)),
        (K.__cacheKey = Me),
        (K.__webglTexture = Ve[Me].texture));
    }
    return fe;
  }
  function ve(K, G, fe) {
    return Math.floor(Math.floor(K / fe) / G);
  }
  function ne(K, G, fe, Re) {
    const Me = K.updateRanges;
    if (Me.length === 0)
      i.texSubImage2D(r.TEXTURE_2D, 0, 0, 0, G.width, G.height, fe, Re, G.data);
    else {
      Me.sort((Ge, ce) => Ge.start - ce.start);
      let ot = 0;
      for (let Ge = 1; Ge < Me.length; Ge++) {
        const ce = Me[ot],
          xe = Me[Ge],
          be = ce.start + ce.count,
          Ce = ve(xe.start, G.width, 4),
          $e = ve(ce.start, G.width, 4);
        xe.start <= be + 1 &&
        Ce === $e &&
        ve(xe.start + xe.count - 1, G.width, 4) === Ce
          ? (ce.count = Math.max(ce.count, xe.start + xe.count - ce.start))
          : (++ot, (Me[ot] = xe));
      }
      Me.length = ot + 1;
      const tt = r.getParameter(r.UNPACK_ROW_LENGTH),
        ut = r.getParameter(r.UNPACK_SKIP_PIXELS),
        ft = r.getParameter(r.UNPACK_SKIP_ROWS);
      r.pixelStorei(r.UNPACK_ROW_LENGTH, G.width);
      for (let Ge = 0, ce = Me.length; Ge < ce; Ge++) {
        const xe = Me[Ge],
          be = Math.floor(xe.start / 4),
          Ce = Math.ceil(xe.count / 4),
          $e = be % G.width,
          ie = Math.floor(be / G.width),
          Ne = Ce,
          je = 1;
        (r.pixelStorei(r.UNPACK_SKIP_PIXELS, $e),
          r.pixelStorei(r.UNPACK_SKIP_ROWS, ie),
          i.texSubImage2D(r.TEXTURE_2D, 0, $e, ie, Ne, je, fe, Re, G.data));
      }
      (K.clearUpdateRanges(),
        r.pixelStorei(r.UNPACK_ROW_LENGTH, tt),
        r.pixelStorei(r.UNPACK_SKIP_PIXELS, ut),
        r.pixelStorei(r.UNPACK_SKIP_ROWS, ft));
    }
  }
  function z(K, G, fe) {
    let Re = r.TEXTURE_2D;
    ((G.isDataArrayTexture || G.isCompressedArrayTexture) &&
      (Re = r.TEXTURE_2D_ARRAY),
      G.isData3DTexture && (Re = r.TEXTURE_3D));
    const Ve = mt(K, G),
      Me = G.source;
    i.bindTexture(Re, K.__webglTexture, r.TEXTURE0 + fe);
    const ot = s.get(Me);
    if (Me.version !== ot.__version || Ve === !0) {
      i.activeTexture(r.TEXTURE0 + fe);
      const tt = ColorManagement.getPrimaries(
          ColorManagement.workingColorSpace,
        ),
        ut =
          G.colorSpace === NoColorSpace
            ? null
            : ColorManagement.getPrimaries(G.colorSpace),
        ft =
          G.colorSpace === NoColorSpace || tt === ut
            ? r.NONE
            : r.BROWSER_DEFAULT_WEBGL;
      (r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL, G.flipY),
        r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL, G.premultiplyAlpha),
        r.pixelStorei(r.UNPACK_ALIGNMENT, G.unpackAlignment),
        r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL, ft));
      let Ge = T(G.image, !1, a.maxTextureSize);
      Ge = vt(G, Ge);
      const ce = o.convert(G.format, G.colorSpace),
        xe = o.convert(G.type);
      let be = R(G.internalFormat, ce, xe, G.colorSpace, G.isVideoTexture);
      nt(Re, G);
      let Ce;
      const $e = G.mipmaps,
        ie = G.isVideoTexture !== !0,
        Ne = ot.__version === void 0 || Ve === !0,
        je = Me.dataReady,
        rt = U(G, Ge);
      if (G.isDepthTexture)
        ((be = P(G.format === DepthStencilFormat, G.type)),
          Ne &&
            (ie
              ? i.texStorage2D(r.TEXTURE_2D, 1, be, Ge.width, Ge.height)
              : i.texImage2D(
                  r.TEXTURE_2D,
                  0,
                  be,
                  Ge.width,
                  Ge.height,
                  0,
                  ce,
                  xe,
                  null,
                )));
      else if (G.isDataTexture)
        if ($e.length > 0) {
          ie &&
            Ne &&
            i.texStorage2D(r.TEXTURE_2D, rt, be, $e[0].width, $e[0].height);
          for (let Ke = 0, ke = $e.length; Ke < ke; Ke++)
            ((Ce = $e[Ke]),
              ie
                ? je &&
                  i.texSubImage2D(
                    r.TEXTURE_2D,
                    Ke,
                    0,
                    0,
                    Ce.width,
                    Ce.height,
                    ce,
                    xe,
                    Ce.data,
                  )
                : i.texImage2D(
                    r.TEXTURE_2D,
                    Ke,
                    be,
                    Ce.width,
                    Ce.height,
                    0,
                    ce,
                    xe,
                    Ce.data,
                  ));
          G.generateMipmaps = !1;
        } else
          ie
            ? (Ne && i.texStorage2D(r.TEXTURE_2D, rt, be, Ge.width, Ge.height),
              je && ne(G, Ge, ce, xe))
            : i.texImage2D(
                r.TEXTURE_2D,
                0,
                be,
                Ge.width,
                Ge.height,
                0,
                ce,
                xe,
                Ge.data,
              );
      else if (G.isCompressedTexture)
        if (G.isCompressedArrayTexture) {
          ie &&
            Ne &&
            i.texStorage3D(
              r.TEXTURE_2D_ARRAY,
              rt,
              be,
              $e[0].width,
              $e[0].height,
              Ge.depth,
            );
          for (let Ke = 0, ke = $e.length; Ke < ke; Ke++)
            if (((Ce = $e[Ke]), G.format !== RGBAFormat))
              if (ce !== null)
                if (ie) {
                  if (je)
                    if (G.layerUpdates.size > 0) {
                      const ct = getByteLength(
                        Ce.width,
                        Ce.height,
                        G.format,
                        G.type,
                      );
                      for (const wt of G.layerUpdates) {
                        const Pt = Ce.data.subarray(
                          (wt * ct) / Ce.data.BYTES_PER_ELEMENT,
                          ((wt + 1) * ct) / Ce.data.BYTES_PER_ELEMENT,
                        );
                        i.compressedTexSubImage3D(
                          r.TEXTURE_2D_ARRAY,
                          Ke,
                          0,
                          0,
                          wt,
                          Ce.width,
                          Ce.height,
                          1,
                          ce,
                          Pt,
                        );
                      }
                      G.clearLayerUpdates();
                    } else
                      i.compressedTexSubImage3D(
                        r.TEXTURE_2D_ARRAY,
                        Ke,
                        0,
                        0,
                        0,
                        Ce.width,
                        Ce.height,
                        Ge.depth,
                        ce,
                        Ce.data,
                      );
                } else
                  i.compressedTexImage3D(
                    r.TEXTURE_2D_ARRAY,
                    Ke,
                    be,
                    Ce.width,
                    Ce.height,
                    Ge.depth,
                    0,
                    Ce.data,
                    0,
                    0,
                  );
              else
                console.warn(
                  "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                );
            else
              ie
                ? je &&
                  i.texSubImage3D(
                    r.TEXTURE_2D_ARRAY,
                    Ke,
                    0,
                    0,
                    0,
                    Ce.width,
                    Ce.height,
                    Ge.depth,
                    ce,
                    xe,
                    Ce.data,
                  )
                : i.texImage3D(
                    r.TEXTURE_2D_ARRAY,
                    Ke,
                    be,
                    Ce.width,
                    Ce.height,
                    Ge.depth,
                    0,
                    ce,
                    xe,
                    Ce.data,
                  );
        } else {
          ie &&
            Ne &&
            i.texStorage2D(r.TEXTURE_2D, rt, be, $e[0].width, $e[0].height);
          for (let Ke = 0, ke = $e.length; Ke < ke; Ke++)
            ((Ce = $e[Ke]),
              G.format !== RGBAFormat
                ? ce !== null
                  ? ie
                    ? je &&
                      i.compressedTexSubImage2D(
                        r.TEXTURE_2D,
                        Ke,
                        0,
                        0,
                        Ce.width,
                        Ce.height,
                        ce,
                        Ce.data,
                      )
                    : i.compressedTexImage2D(
                        r.TEXTURE_2D,
                        Ke,
                        be,
                        Ce.width,
                        Ce.height,
                        0,
                        Ce.data,
                      )
                  : console.warn(
                      "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                    )
                : ie
                  ? je &&
                    i.texSubImage2D(
                      r.TEXTURE_2D,
                      Ke,
                      0,
                      0,
                      Ce.width,
                      Ce.height,
                      ce,
                      xe,
                      Ce.data,
                    )
                  : i.texImage2D(
                      r.TEXTURE_2D,
                      Ke,
                      be,
                      Ce.width,
                      Ce.height,
                      0,
                      ce,
                      xe,
                      Ce.data,
                    ));
        }
      else if (G.isDataArrayTexture)
        if (ie) {
          if (
            (Ne &&
              i.texStorage3D(
                r.TEXTURE_2D_ARRAY,
                rt,
                be,
                Ge.width,
                Ge.height,
                Ge.depth,
              ),
            je)
          )
            if (G.layerUpdates.size > 0) {
              const Ke = getByteLength(Ge.width, Ge.height, G.format, G.type);
              for (const ke of G.layerUpdates) {
                const ct = Ge.data.subarray(
                  (ke * Ke) / Ge.data.BYTES_PER_ELEMENT,
                  ((ke + 1) * Ke) / Ge.data.BYTES_PER_ELEMENT,
                );
                i.texSubImage3D(
                  r.TEXTURE_2D_ARRAY,
                  0,
                  0,
                  0,
                  ke,
                  Ge.width,
                  Ge.height,
                  1,
                  ce,
                  xe,
                  ct,
                );
              }
              G.clearLayerUpdates();
            } else
              i.texSubImage3D(
                r.TEXTURE_2D_ARRAY,
                0,
                0,
                0,
                0,
                Ge.width,
                Ge.height,
                Ge.depth,
                ce,
                xe,
                Ge.data,
              );
        } else
          i.texImage3D(
            r.TEXTURE_2D_ARRAY,
            0,
            be,
            Ge.width,
            Ge.height,
            Ge.depth,
            0,
            ce,
            xe,
            Ge.data,
          );
      else if (G.isData3DTexture)
        ie
          ? (Ne &&
              i.texStorage3D(
                r.TEXTURE_3D,
                rt,
                be,
                Ge.width,
                Ge.height,
                Ge.depth,
              ),
            je &&
              i.texSubImage3D(
                r.TEXTURE_3D,
                0,
                0,
                0,
                0,
                Ge.width,
                Ge.height,
                Ge.depth,
                ce,
                xe,
                Ge.data,
              ))
          : i.texImage3D(
              r.TEXTURE_3D,
              0,
              be,
              Ge.width,
              Ge.height,
              Ge.depth,
              0,
              ce,
              xe,
              Ge.data,
            );
      else if (G.isFramebufferTexture) {
        if (Ne)
          if (ie) i.texStorage2D(r.TEXTURE_2D, rt, be, Ge.width, Ge.height);
          else {
            let Ke = Ge.width,
              ke = Ge.height;
            for (let ct = 0; ct < rt; ct++)
              (i.texImage2D(r.TEXTURE_2D, ct, be, Ke, ke, 0, ce, xe, null),
                (Ke >>= 1),
                (ke >>= 1));
          }
      } else if ($e.length > 0) {
        if (ie && Ne) {
          const Ke = St($e[0]);
          i.texStorage2D(r.TEXTURE_2D, rt, be, Ke.width, Ke.height);
        }
        for (let Ke = 0, ke = $e.length; Ke < ke; Ke++)
          ((Ce = $e[Ke]),
            ie
              ? je && i.texSubImage2D(r.TEXTURE_2D, Ke, 0, 0, ce, xe, Ce)
              : i.texImage2D(r.TEXTURE_2D, Ke, be, ce, xe, Ce));
        G.generateMipmaps = !1;
      } else if (ie) {
        if (Ne) {
          const Ke = St(Ge);
          i.texStorage2D(r.TEXTURE_2D, rt, be, Ke.width, Ke.height);
        }
        je && i.texSubImage2D(r.TEXTURE_2D, 0, 0, 0, ce, xe, Ge);
      } else i.texImage2D(r.TEXTURE_2D, 0, be, ce, xe, Ge);
      (M(G) && w(Re), (ot.__version = Me.version), G.onUpdate && G.onUpdate(G));
    }
    K.__version = G.version;
  }
  function V(K, G, fe) {
    if (G.image.length !== 6) return;
    const Re = mt(K, G),
      Ve = G.source;
    i.bindTexture(r.TEXTURE_CUBE_MAP, K.__webglTexture, r.TEXTURE0 + fe);
    const Me = s.get(Ve);
    if (Ve.version !== Me.__version || Re === !0) {
      i.activeTexture(r.TEXTURE0 + fe);
      const ot = ColorManagement.getPrimaries(
          ColorManagement.workingColorSpace,
        ),
        tt =
          G.colorSpace === NoColorSpace
            ? null
            : ColorManagement.getPrimaries(G.colorSpace),
        ut =
          G.colorSpace === NoColorSpace || ot === tt
            ? r.NONE
            : r.BROWSER_DEFAULT_WEBGL;
      (r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL, G.flipY),
        r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL, G.premultiplyAlpha),
        r.pixelStorei(r.UNPACK_ALIGNMENT, G.unpackAlignment),
        r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL, ut));
      const ft = G.isCompressedTexture || G.image[0].isCompressedTexture,
        Ge = G.image[0] && G.image[0].isDataTexture,
        ce = [];
      for (let ke = 0; ke < 6; ke++)
        (!ft && !Ge
          ? (ce[ke] = T(G.image[ke], !0, a.maxCubemapSize))
          : (ce[ke] = Ge ? G.image[ke].image : G.image[ke]),
          (ce[ke] = vt(G, ce[ke])));
      const xe = ce[0],
        be = o.convert(G.format, G.colorSpace),
        Ce = o.convert(G.type),
        $e = R(G.internalFormat, be, Ce, G.colorSpace),
        ie = G.isVideoTexture !== !0,
        Ne = Me.__version === void 0 || Re === !0,
        je = Ve.dataReady;
      let rt = U(G, xe);
      nt(r.TEXTURE_CUBE_MAP, G);
      let Ke;
      if (ft) {
        ie &&
          Ne &&
          i.texStorage2D(r.TEXTURE_CUBE_MAP, rt, $e, xe.width, xe.height);
        for (let ke = 0; ke < 6; ke++) {
          Ke = ce[ke].mipmaps;
          for (let ct = 0; ct < Ke.length; ct++) {
            const wt = Ke[ct];
            G.format !== RGBAFormat
              ? be !== null
                ? ie
                  ? je &&
                    i.compressedTexSubImage2D(
                      r.TEXTURE_CUBE_MAP_POSITIVE_X + ke,
                      ct,
                      0,
                      0,
                      wt.width,
                      wt.height,
                      be,
                      wt.data,
                    )
                  : i.compressedTexImage2D(
                      r.TEXTURE_CUBE_MAP_POSITIVE_X + ke,
                      ct,
                      $e,
                      wt.width,
                      wt.height,
                      0,
                      wt.data,
                    )
                : console.warn(
                    "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()",
                  )
              : ie
                ? je &&
                  i.texSubImage2D(
                    r.TEXTURE_CUBE_MAP_POSITIVE_X + ke,
                    ct,
                    0,
                    0,
                    wt.width,
                    wt.height,
                    be,
                    Ce,
                    wt.data,
                  )
                : i.texImage2D(
                    r.TEXTURE_CUBE_MAP_POSITIVE_X + ke,
                    ct,
                    $e,
                    wt.width,
                    wt.height,
                    0,
                    be,
                    Ce,
                    wt.data,
                  );
          }
        }
      } else {
        if (((Ke = G.mipmaps), ie && Ne)) {
          Ke.length > 0 && rt++;
          const ke = St(ce[0]);
          i.texStorage2D(r.TEXTURE_CUBE_MAP, rt, $e, ke.width, ke.height);
        }
        for (let ke = 0; ke < 6; ke++)
          if (Ge) {
            ie
              ? je &&
                i.texSubImage2D(
                  r.TEXTURE_CUBE_MAP_POSITIVE_X + ke,
                  0,
                  0,
                  0,
                  ce[ke].width,
                  ce[ke].height,
                  be,
                  Ce,
                  ce[ke].data,
                )
              : i.texImage2D(
                  r.TEXTURE_CUBE_MAP_POSITIVE_X + ke,
                  0,
                  $e,
                  ce[ke].width,
                  ce[ke].height,
                  0,
                  be,
                  Ce,
                  ce[ke].data,
                );
            for (let ct = 0; ct < Ke.length; ct++) {
              const Pt = Ke[ct].image[ke].image;
              ie
                ? je &&
                  i.texSubImage2D(
                    r.TEXTURE_CUBE_MAP_POSITIVE_X + ke,
                    ct + 1,
                    0,
                    0,
                    Pt.width,
                    Pt.height,
                    be,
                    Ce,
                    Pt.data,
                  )
                : i.texImage2D(
                    r.TEXTURE_CUBE_MAP_POSITIVE_X + ke,
                    ct + 1,
                    $e,
                    Pt.width,
                    Pt.height,
                    0,
                    be,
                    Ce,
                    Pt.data,
                  );
            }
          } else {
            ie
              ? je &&
                i.texSubImage2D(
                  r.TEXTURE_CUBE_MAP_POSITIVE_X + ke,
                  0,
                  0,
                  0,
                  be,
                  Ce,
                  ce[ke],
                )
              : i.texImage2D(
                  r.TEXTURE_CUBE_MAP_POSITIVE_X + ke,
                  0,
                  $e,
                  be,
                  Ce,
                  ce[ke],
                );
            for (let ct = 0; ct < Ke.length; ct++) {
              const wt = Ke[ct];
              ie
                ? je &&
                  i.texSubImage2D(
                    r.TEXTURE_CUBE_MAP_POSITIVE_X + ke,
                    ct + 1,
                    0,
                    0,
                    be,
                    Ce,
                    wt.image[ke],
                  )
                : i.texImage2D(
                    r.TEXTURE_CUBE_MAP_POSITIVE_X + ke,
                    ct + 1,
                    $e,
                    be,
                    Ce,
                    wt.image[ke],
                  );
            }
          }
      }
      (M(G) && w(r.TEXTURE_CUBE_MAP),
        (Me.__version = Ve.version),
        G.onUpdate && G.onUpdate(G));
    }
    K.__version = G.version;
  }
  function _e(K, G, fe, Re, Ve, Me) {
    const ot = o.convert(fe.format, fe.colorSpace),
      tt = o.convert(fe.type),
      ut = R(fe.internalFormat, ot, tt, fe.colorSpace),
      ft = s.get(G),
      Ge = s.get(fe);
    if (((Ge.__renderTarget = G), !ft.__hasExternalTextures)) {
      const ce = Math.max(1, G.width >> Me),
        xe = Math.max(1, G.height >> Me);
      Ve === r.TEXTURE_3D || Ve === r.TEXTURE_2D_ARRAY
        ? i.texImage3D(Ve, Me, ut, ce, xe, G.depth, 0, ot, tt, null)
        : i.texImage2D(Ve, Me, ut, ce, xe, 0, ot, tt, null);
    }
    (i.bindFramebuffer(r.FRAMEBUFFER, K),
      Y(G)
        ? c.framebufferTexture2DMultisampleEXT(
            r.FRAMEBUFFER,
            Re,
            Ve,
            Ge.__webglTexture,
            0,
            le(G),
          )
        : (Ve === r.TEXTURE_2D ||
            (Ve >= r.TEXTURE_CUBE_MAP_POSITIVE_X &&
              Ve <= r.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
          r.framebufferTexture2D(r.FRAMEBUFFER, Re, Ve, Ge.__webglTexture, Me),
      i.bindFramebuffer(r.FRAMEBUFFER, null));
  }
  function Le(K, G, fe) {
    if ((r.bindRenderbuffer(r.RENDERBUFFER, K), G.depthBuffer)) {
      const Re = G.depthTexture,
        Ve = Re && Re.isDepthTexture ? Re.type : null,
        Me = P(G.stencilBuffer, Ve),
        ot = G.stencilBuffer ? r.DEPTH_STENCIL_ATTACHMENT : r.DEPTH_ATTACHMENT,
        tt = le(G);
      (Y(G)
        ? c.renderbufferStorageMultisampleEXT(
            r.RENDERBUFFER,
            tt,
            Me,
            G.width,
            G.height,
          )
        : fe
          ? r.renderbufferStorageMultisample(
              r.RENDERBUFFER,
              tt,
              Me,
              G.width,
              G.height,
            )
          : r.renderbufferStorage(r.RENDERBUFFER, Me, G.width, G.height),
        r.framebufferRenderbuffer(r.FRAMEBUFFER, ot, r.RENDERBUFFER, K));
    } else {
      const Re = G.textures;
      for (let Ve = 0; Ve < Re.length; Ve++) {
        const Me = Re[Ve],
          ot = o.convert(Me.format, Me.colorSpace),
          tt = o.convert(Me.type),
          ut = R(Me.internalFormat, ot, tt, Me.colorSpace),
          ft = le(G);
        fe && Y(G) === !1
          ? r.renderbufferStorageMultisample(
              r.RENDERBUFFER,
              ft,
              ut,
              G.width,
              G.height,
            )
          : Y(G)
            ? c.renderbufferStorageMultisampleEXT(
                r.RENDERBUFFER,
                ft,
                ut,
                G.width,
                G.height,
              )
            : r.renderbufferStorage(r.RENDERBUFFER, ut, G.width, G.height);
      }
    }
    r.bindRenderbuffer(r.RENDERBUFFER, null);
  }
  function pe(K, G) {
    if (G && G.isWebGLCubeRenderTarget)
      throw new Error(
        "Depth Texture with cube render targets is not supported",
      );
    if (
      (i.bindFramebuffer(r.FRAMEBUFFER, K),
      !(G.depthTexture && G.depthTexture.isDepthTexture))
    )
      throw new Error(
        "renderTarget.depthTexture must be an instance of THREE.DepthTexture",
      );
    const Re = s.get(G.depthTexture);
    ((Re.__renderTarget = G),
      (!Re.__webglTexture ||
        G.depthTexture.image.width !== G.width ||
        G.depthTexture.image.height !== G.height) &&
        ((G.depthTexture.image.width = G.width),
        (G.depthTexture.image.height = G.height),
        (G.depthTexture.needsUpdate = !0)),
      se(G.depthTexture, 0));
    const Ve = Re.__webglTexture,
      Me = le(G);
    if (G.depthTexture.format === DepthFormat)
      Y(G)
        ? c.framebufferTexture2DMultisampleEXT(
            r.FRAMEBUFFER,
            r.DEPTH_ATTACHMENT,
            r.TEXTURE_2D,
            Ve,
            0,
            Me,
          )
        : r.framebufferTexture2D(
            r.FRAMEBUFFER,
            r.DEPTH_ATTACHMENT,
            r.TEXTURE_2D,
            Ve,
            0,
          );
    else if (G.depthTexture.format === DepthStencilFormat)
      Y(G)
        ? c.framebufferTexture2DMultisampleEXT(
            r.FRAMEBUFFER,
            r.DEPTH_STENCIL_ATTACHMENT,
            r.TEXTURE_2D,
            Ve,
            0,
            Me,
          )
        : r.framebufferTexture2D(
            r.FRAMEBUFFER,
            r.DEPTH_STENCIL_ATTACHMENT,
            r.TEXTURE_2D,
            Ve,
            0,
          );
    else throw new Error("Unknown depthTexture format");
  }
  function Fe(K) {
    const G = s.get(K),
      fe = K.isWebGLCubeRenderTarget === !0;
    if (G.__boundDepthTexture !== K.depthTexture) {
      const Re = K.depthTexture;
      if ((G.__depthDisposeCallback && G.__depthDisposeCallback(), Re)) {
        const Ve = () => {
          (delete G.__boundDepthTexture,
            delete G.__depthDisposeCallback,
            Re.removeEventListener("dispose", Ve));
        };
        (Re.addEventListener("dispose", Ve), (G.__depthDisposeCallback = Ve));
      }
      G.__boundDepthTexture = Re;
    }
    if (K.depthTexture && !G.__autoAllocateDepthBuffer) {
      if (fe)
        throw new Error(
          "target.depthTexture not supported in Cube render targets",
        );
      const Re = K.texture.mipmaps;
      Re && Re.length > 0
        ? pe(G.__webglFramebuffer[0], K)
        : pe(G.__webglFramebuffer, K);
    } else if (fe) {
      G.__webglDepthbuffer = [];
      for (let Re = 0; Re < 6; Re++)
        if (
          (i.bindFramebuffer(r.FRAMEBUFFER, G.__webglFramebuffer[Re]),
          G.__webglDepthbuffer[Re] === void 0)
        )
          ((G.__webglDepthbuffer[Re] = r.createRenderbuffer()),
            Le(G.__webglDepthbuffer[Re], K, !1));
        else {
          const Ve = K.stencilBuffer
              ? r.DEPTH_STENCIL_ATTACHMENT
              : r.DEPTH_ATTACHMENT,
            Me = G.__webglDepthbuffer[Re];
          (r.bindRenderbuffer(r.RENDERBUFFER, Me),
            r.framebufferRenderbuffer(r.FRAMEBUFFER, Ve, r.RENDERBUFFER, Me));
        }
    } else {
      const Re = K.texture.mipmaps;
      if (
        (Re && Re.length > 0
          ? i.bindFramebuffer(r.FRAMEBUFFER, G.__webglFramebuffer[0])
          : i.bindFramebuffer(r.FRAMEBUFFER, G.__webglFramebuffer),
        G.__webglDepthbuffer === void 0)
      )
        ((G.__webglDepthbuffer = r.createRenderbuffer()),
          Le(G.__webglDepthbuffer, K, !1));
      else {
        const Ve = K.stencilBuffer
            ? r.DEPTH_STENCIL_ATTACHMENT
            : r.DEPTH_ATTACHMENT,
          Me = G.__webglDepthbuffer;
        (r.bindRenderbuffer(r.RENDERBUFFER, Me),
          r.framebufferRenderbuffer(r.FRAMEBUFFER, Ve, r.RENDERBUFFER, Me));
      }
    }
    i.bindFramebuffer(r.FRAMEBUFFER, null);
  }
  function st(K, G, fe) {
    const Re = s.get(K);
    (G !== void 0 &&
      _e(
        Re.__webglFramebuffer,
        K,
        K.texture,
        r.COLOR_ATTACHMENT0,
        r.TEXTURE_2D,
        0,
      ),
      fe !== void 0 && Fe(K));
  }
  function j(K) {
    const G = K.texture,
      fe = s.get(K),
      Re = s.get(G);
    K.addEventListener("dispose", N);
    const Ve = K.textures,
      Me = K.isWebGLCubeRenderTarget === !0,
      ot = Ve.length > 1;
    if (
      (ot ||
        (Re.__webglTexture === void 0 &&
          (Re.__webglTexture = r.createTexture()),
        (Re.__version = G.version),
        l.memory.textures++),
      Me)
    ) {
      fe.__webglFramebuffer = [];
      for (let tt = 0; tt < 6; tt++)
        if (G.mipmaps && G.mipmaps.length > 0) {
          fe.__webglFramebuffer[tt] = [];
          for (let ut = 0; ut < G.mipmaps.length; ut++)
            fe.__webglFramebuffer[tt][ut] = r.createFramebuffer();
        } else fe.__webglFramebuffer[tt] = r.createFramebuffer();
    } else {
      if (G.mipmaps && G.mipmaps.length > 0) {
        fe.__webglFramebuffer = [];
        for (let tt = 0; tt < G.mipmaps.length; tt++)
          fe.__webglFramebuffer[tt] = r.createFramebuffer();
      } else fe.__webglFramebuffer = r.createFramebuffer();
      if (ot)
        for (let tt = 0, ut = Ve.length; tt < ut; tt++) {
          const ft = s.get(Ve[tt]);
          ft.__webglTexture === void 0 &&
            ((ft.__webglTexture = r.createTexture()), l.memory.textures++);
        }
      if (K.samples > 0 && Y(K) === !1) {
        ((fe.__webglMultisampledFramebuffer = r.createFramebuffer()),
          (fe.__webglColorRenderbuffer = []),
          i.bindFramebuffer(r.FRAMEBUFFER, fe.__webglMultisampledFramebuffer));
        for (let tt = 0; tt < Ve.length; tt++) {
          const ut = Ve[tt];
          ((fe.__webglColorRenderbuffer[tt] = r.createRenderbuffer()),
            r.bindRenderbuffer(
              r.RENDERBUFFER,
              fe.__webglColorRenderbuffer[tt],
            ));
          const ft = o.convert(ut.format, ut.colorSpace),
            Ge = o.convert(ut.type),
            ce = R(
              ut.internalFormat,
              ft,
              Ge,
              ut.colorSpace,
              K.isXRRenderTarget === !0,
            ),
            xe = le(K);
          (r.renderbufferStorageMultisample(
            r.RENDERBUFFER,
            xe,
            ce,
            K.width,
            K.height,
          ),
            r.framebufferRenderbuffer(
              r.FRAMEBUFFER,
              r.COLOR_ATTACHMENT0 + tt,
              r.RENDERBUFFER,
              fe.__webglColorRenderbuffer[tt],
            ));
        }
        (r.bindRenderbuffer(r.RENDERBUFFER, null),
          K.depthBuffer &&
            ((fe.__webglDepthRenderbuffer = r.createRenderbuffer()),
            Le(fe.__webglDepthRenderbuffer, K, !0)),
          i.bindFramebuffer(r.FRAMEBUFFER, null));
      }
    }
    if (Me) {
      (i.bindTexture(r.TEXTURE_CUBE_MAP, Re.__webglTexture),
        nt(r.TEXTURE_CUBE_MAP, G));
      for (let tt = 0; tt < 6; tt++)
        if (G.mipmaps && G.mipmaps.length > 0)
          for (let ut = 0; ut < G.mipmaps.length; ut++)
            _e(
              fe.__webglFramebuffer[tt][ut],
              K,
              G,
              r.COLOR_ATTACHMENT0,
              r.TEXTURE_CUBE_MAP_POSITIVE_X + tt,
              ut,
            );
        else
          _e(
            fe.__webglFramebuffer[tt],
            K,
            G,
            r.COLOR_ATTACHMENT0,
            r.TEXTURE_CUBE_MAP_POSITIVE_X + tt,
            0,
          );
      (M(G) && w(r.TEXTURE_CUBE_MAP), i.unbindTexture());
    } else if (ot) {
      for (let tt = 0, ut = Ve.length; tt < ut; tt++) {
        const ft = Ve[tt],
          Ge = s.get(ft);
        let ce = r.TEXTURE_2D;
        ((K.isWebGL3DRenderTarget || K.isWebGLArrayRenderTarget) &&
          (ce = K.isWebGL3DRenderTarget ? r.TEXTURE_3D : r.TEXTURE_2D_ARRAY),
          i.bindTexture(ce, Ge.__webglTexture),
          nt(ce, ft),
          _e(fe.__webglFramebuffer, K, ft, r.COLOR_ATTACHMENT0 + tt, ce, 0),
          M(ft) && w(ce));
      }
      i.unbindTexture();
    } else {
      let tt = r.TEXTURE_2D;
      if (
        ((K.isWebGL3DRenderTarget || K.isWebGLArrayRenderTarget) &&
          (tt = K.isWebGL3DRenderTarget ? r.TEXTURE_3D : r.TEXTURE_2D_ARRAY),
        i.bindTexture(tt, Re.__webglTexture),
        nt(tt, G),
        G.mipmaps && G.mipmaps.length > 0)
      )
        for (let ut = 0; ut < G.mipmaps.length; ut++)
          _e(fe.__webglFramebuffer[ut], K, G, r.COLOR_ATTACHMENT0, tt, ut);
      else _e(fe.__webglFramebuffer, K, G, r.COLOR_ATTACHMENT0, tt, 0);
      (M(G) && w(tt), i.unbindTexture());
    }
    K.depthBuffer && Fe(K);
  }
  function De(K) {
    const G = K.textures;
    for (let fe = 0, Re = G.length; fe < Re; fe++) {
      const Ve = G[fe];
      if (M(Ve)) {
        const Me = D(K),
          ot = s.get(Ve).__webglTexture;
        (i.bindTexture(Me, ot), w(Me), i.unbindTexture());
      }
    }
  }
  const Pe = [],
    Oe = [];
  function Be(K) {
    if (K.samples > 0) {
      if (Y(K) === !1) {
        const G = K.textures,
          fe = K.width,
          Re = K.height;
        let Ve = r.COLOR_BUFFER_BIT;
        const Me = K.stencilBuffer
            ? r.DEPTH_STENCIL_ATTACHMENT
            : r.DEPTH_ATTACHMENT,
          ot = s.get(K),
          tt = G.length > 1;
        if (tt)
          for (let ft = 0; ft < G.length; ft++)
            (i.bindFramebuffer(
              r.FRAMEBUFFER,
              ot.__webglMultisampledFramebuffer,
            ),
              r.framebufferRenderbuffer(
                r.FRAMEBUFFER,
                r.COLOR_ATTACHMENT0 + ft,
                r.RENDERBUFFER,
                null,
              ),
              i.bindFramebuffer(r.FRAMEBUFFER, ot.__webglFramebuffer),
              r.framebufferTexture2D(
                r.DRAW_FRAMEBUFFER,
                r.COLOR_ATTACHMENT0 + ft,
                r.TEXTURE_2D,
                null,
                0,
              ));
        i.bindFramebuffer(
          r.READ_FRAMEBUFFER,
          ot.__webglMultisampledFramebuffer,
        );
        const ut = K.texture.mipmaps;
        ut && ut.length > 0
          ? i.bindFramebuffer(r.DRAW_FRAMEBUFFER, ot.__webglFramebuffer[0])
          : i.bindFramebuffer(r.DRAW_FRAMEBUFFER, ot.__webglFramebuffer);
        for (let ft = 0; ft < G.length; ft++) {
          if (
            (K.resolveDepthBuffer &&
              (K.depthBuffer && (Ve |= r.DEPTH_BUFFER_BIT),
              K.stencilBuffer &&
                K.resolveStencilBuffer &&
                (Ve |= r.STENCIL_BUFFER_BIT)),
            tt)
          ) {
            r.framebufferRenderbuffer(
              r.READ_FRAMEBUFFER,
              r.COLOR_ATTACHMENT0,
              r.RENDERBUFFER,
              ot.__webglColorRenderbuffer[ft],
            );
            const Ge = s.get(G[ft]).__webglTexture;
            r.framebufferTexture2D(
              r.DRAW_FRAMEBUFFER,
              r.COLOR_ATTACHMENT0,
              r.TEXTURE_2D,
              Ge,
              0,
            );
          }
          (r.blitFramebuffer(0, 0, fe, Re, 0, 0, fe, Re, Ve, r.NEAREST),
            h === !0 &&
              ((Pe.length = 0),
              (Oe.length = 0),
              Pe.push(r.COLOR_ATTACHMENT0 + ft),
              K.depthBuffer &&
                K.resolveDepthBuffer === !1 &&
                (Pe.push(Me),
                Oe.push(Me),
                r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER, Oe)),
              r.invalidateFramebuffer(r.READ_FRAMEBUFFER, Pe)));
        }
        if (
          (i.bindFramebuffer(r.READ_FRAMEBUFFER, null),
          i.bindFramebuffer(r.DRAW_FRAMEBUFFER, null),
          tt)
        )
          for (let ft = 0; ft < G.length; ft++) {
            (i.bindFramebuffer(
              r.FRAMEBUFFER,
              ot.__webglMultisampledFramebuffer,
            ),
              r.framebufferRenderbuffer(
                r.FRAMEBUFFER,
                r.COLOR_ATTACHMENT0 + ft,
                r.RENDERBUFFER,
                ot.__webglColorRenderbuffer[ft],
              ));
            const Ge = s.get(G[ft]).__webglTexture;
            (i.bindFramebuffer(r.FRAMEBUFFER, ot.__webglFramebuffer),
              r.framebufferTexture2D(
                r.DRAW_FRAMEBUFFER,
                r.COLOR_ATTACHMENT0 + ft,
                r.TEXTURE_2D,
                Ge,
                0,
              ));
          }
        i.bindFramebuffer(
          r.DRAW_FRAMEBUFFER,
          ot.__webglMultisampledFramebuffer,
        );
      } else if (K.depthBuffer && K.resolveDepthBuffer === !1 && h) {
        const G = K.stencilBuffer
          ? r.DEPTH_STENCIL_ATTACHMENT
          : r.DEPTH_ATTACHMENT;
        r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER, [G]);
      }
    }
  }
  function le(K) {
    return Math.min(a.maxSamples, K.samples);
  }
  function Y(K) {
    const G = s.get(K);
    return (
      K.samples > 0 &&
      e.has("WEBGL_multisampled_render_to_texture") === !0 &&
      G.__useRenderToTexture !== !1
    );
  }
  function Xe(K) {
    const G = l.render.frame;
    p.get(K) !== G && (p.set(K, G), K.update());
  }
  function vt(K, G) {
    const fe = K.colorSpace,
      Re = K.format,
      Ve = K.type;
    return (
      K.isCompressedTexture === !0 ||
        K.isVideoTexture === !0 ||
        (fe !== LinearSRGBColorSpace &&
          fe !== NoColorSpace &&
          (ColorManagement.getTransfer(fe) === SRGBTransfer
            ? (Re !== RGBAFormat || Ve !== UnsignedByteType) &&
              console.warn(
                "THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.",
              )
            : console.error(
                "THREE.WebGLTextures: Unsupported texture color space:",
                fe,
              ))),
      G
    );
  }
  function St(K) {
    return (
      typeof HTMLImageElement < "u" && K instanceof HTMLImageElement
        ? ((d.width = K.naturalWidth || K.width),
          (d.height = K.naturalHeight || K.height))
        : typeof VideoFrame < "u" && K instanceof VideoFrame
          ? ((d.width = K.displayWidth), (d.height = K.displayHeight))
          : ((d.width = K.width), (d.height = K.height)),
      d
    );
  }
  ((this.allocateTextureUnit = Z),
    (this.resetTextureUnits = $),
    (this.setTexture2D = se),
    (this.setTexture2DArray = re),
    (this.setTexture3D = he),
    (this.setTextureCube = ee),
    (this.rebindTextures = st),
    (this.setupRenderTarget = j),
    (this.updateRenderTargetMipmap = De),
    (this.updateMultisampleRenderTarget = Be),
    (this.setupDepthRenderbuffer = Fe),
    (this.setupFrameBufferTexture = _e),
    (this.useMultisampledRTT = Y));
}
function WebGLUtils(r, e) {
  function i(s, a = NoColorSpace) {
    let o;
    const l = ColorManagement.getTransfer(a);
    if (s === UnsignedByteType) return r.UNSIGNED_BYTE;
    if (s === UnsignedShort4444Type) return r.UNSIGNED_SHORT_4_4_4_4;
    if (s === UnsignedShort5551Type) return r.UNSIGNED_SHORT_5_5_5_1;
    if (s === UnsignedInt5999Type) return r.UNSIGNED_INT_5_9_9_9_REV;
    if (s === UnsignedInt101111Type) return r.UNSIGNED_INT_10F_11F_11F_REV;
    if (s === ByteType) return r.BYTE;
    if (s === ShortType) return r.SHORT;
    if (s === UnsignedShortType) return r.UNSIGNED_SHORT;
    if (s === IntType) return r.INT;
    if (s === UnsignedIntType) return r.UNSIGNED_INT;
    if (s === FloatType) return r.FLOAT;
    if (s === HalfFloatType) return r.HALF_FLOAT;
    if (s === AlphaFormat) return r.ALPHA;
    if (s === RGBFormat) return r.RGB;
    if (s === RGBAFormat) return r.RGBA;
    if (s === DepthFormat) return r.DEPTH_COMPONENT;
    if (s === DepthStencilFormat) return r.DEPTH_STENCIL;
    if (s === RedFormat) return r.RED;
    if (s === RedIntegerFormat) return r.RED_INTEGER;
    if (s === RGFormat) return r.RG;
    if (s === RGIntegerFormat) return r.RG_INTEGER;
    if (s === RGBAIntegerFormat) return r.RGBA_INTEGER;
    if (
      s === RGB_S3TC_DXT1_Format ||
      s === RGBA_S3TC_DXT1_Format ||
      s === RGBA_S3TC_DXT3_Format ||
      s === RGBA_S3TC_DXT5_Format
    )
      if (l === SRGBTransfer)
        if (((o = e.get("WEBGL_compressed_texture_s3tc_srgb")), o !== null)) {
          if (s === RGB_S3TC_DXT1_Format)
            return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (s === RGBA_S3TC_DXT1_Format)
            return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (s === RGBA_S3TC_DXT3_Format)
            return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (s === RGBA_S3TC_DXT5_Format)
            return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else return null;
      else if (((o = e.get("WEBGL_compressed_texture_s3tc")), o !== null)) {
        if (s === RGB_S3TC_DXT1_Format) return o.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (s === RGBA_S3TC_DXT1_Format) return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (s === RGBA_S3TC_DXT3_Format) return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (s === RGBA_S3TC_DXT5_Format) return o.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
    if (
      s === RGB_PVRTC_4BPPV1_Format ||
      s === RGB_PVRTC_2BPPV1_Format ||
      s === RGBA_PVRTC_4BPPV1_Format ||
      s === RGBA_PVRTC_2BPPV1_Format
    )
      if (((o = e.get("WEBGL_compressed_texture_pvrtc")), o !== null)) {
        if (s === RGB_PVRTC_4BPPV1_Format)
          return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (s === RGB_PVRTC_2BPPV1_Format)
          return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (s === RGBA_PVRTC_4BPPV1_Format)
          return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (s === RGBA_PVRTC_2BPPV1_Format)
          return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
    if (
      s === RGB_ETC1_Format ||
      s === RGB_ETC2_Format ||
      s === RGBA_ETC2_EAC_Format
    )
      if (((o = e.get("WEBGL_compressed_texture_etc")), o !== null)) {
        if (s === RGB_ETC1_Format || s === RGB_ETC2_Format)
          return l === SRGBTransfer
            ? o.COMPRESSED_SRGB8_ETC2
            : o.COMPRESSED_RGB8_ETC2;
        if (s === RGBA_ETC2_EAC_Format)
          return l === SRGBTransfer
            ? o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC
            : o.COMPRESSED_RGBA8_ETC2_EAC;
      } else return null;
    if (
      s === RGBA_ASTC_4x4_Format ||
      s === RGBA_ASTC_5x4_Format ||
      s === RGBA_ASTC_5x5_Format ||
      s === RGBA_ASTC_6x5_Format ||
      s === RGBA_ASTC_6x6_Format ||
      s === RGBA_ASTC_8x5_Format ||
      s === RGBA_ASTC_8x6_Format ||
      s === RGBA_ASTC_8x8_Format ||
      s === RGBA_ASTC_10x5_Format ||
      s === RGBA_ASTC_10x6_Format ||
      s === RGBA_ASTC_10x8_Format ||
      s === RGBA_ASTC_10x10_Format ||
      s === RGBA_ASTC_12x10_Format ||
      s === RGBA_ASTC_12x12_Format
    )
      if (((o = e.get("WEBGL_compressed_texture_astc")), o !== null)) {
        if (s === RGBA_ASTC_4x4_Format)
          return l === SRGBTransfer
            ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR
            : o.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (s === RGBA_ASTC_5x4_Format)
          return l === SRGBTransfer
            ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR
            : o.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (s === RGBA_ASTC_5x5_Format)
          return l === SRGBTransfer
            ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR
            : o.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (s === RGBA_ASTC_6x5_Format)
          return l === SRGBTransfer
            ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR
            : o.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (s === RGBA_ASTC_6x6_Format)
          return l === SRGBTransfer
            ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR
            : o.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (s === RGBA_ASTC_8x5_Format)
          return l === SRGBTransfer
            ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR
            : o.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (s === RGBA_ASTC_8x6_Format)
          return l === SRGBTransfer
            ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR
            : o.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (s === RGBA_ASTC_8x8_Format)
          return l === SRGBTransfer
            ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR
            : o.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (s === RGBA_ASTC_10x5_Format)
          return l === SRGBTransfer
            ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR
            : o.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (s === RGBA_ASTC_10x6_Format)
          return l === SRGBTransfer
            ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR
            : o.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (s === RGBA_ASTC_10x8_Format)
          return l === SRGBTransfer
            ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR
            : o.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (s === RGBA_ASTC_10x10_Format)
          return l === SRGBTransfer
            ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR
            : o.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (s === RGBA_ASTC_12x10_Format)
          return l === SRGBTransfer
            ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR
            : o.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (s === RGBA_ASTC_12x12_Format)
          return l === SRGBTransfer
            ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR
            : o.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
    if (
      s === RGBA_BPTC_Format ||
      s === RGB_BPTC_SIGNED_Format ||
      s === RGB_BPTC_UNSIGNED_Format
    )
      if (((o = e.get("EXT_texture_compression_bptc")), o !== null)) {
        if (s === RGBA_BPTC_Format)
          return l === SRGBTransfer
            ? o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT
            : o.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (s === RGB_BPTC_SIGNED_Format)
          return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (s === RGB_BPTC_UNSIGNED_Format)
          return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
    if (
      s === RED_RGTC1_Format ||
      s === SIGNED_RED_RGTC1_Format ||
      s === RED_GREEN_RGTC2_Format ||
      s === SIGNED_RED_GREEN_RGTC2_Format
    )
      if (((o = e.get("EXT_texture_compression_rgtc")), o !== null)) {
        if (s === RED_RGTC1_Format) return o.COMPRESSED_RED_RGTC1_EXT;
        if (s === SIGNED_RED_RGTC1_Format)
          return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (s === RED_GREEN_RGTC2_Format)
          return o.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (s === SIGNED_RED_GREEN_RGTC2_Format)
          return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
    return s === UnsignedInt248Type
      ? r.UNSIGNED_INT_24_8
      : r[s] !== void 0
        ? r[s]
        : null;
  }
  return { convert: i };
}
const _occlusion_vertex = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
  _occlusion_fragment = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class WebXRDepthSensing {
  constructor() {
    ((this.texture = null),
      (this.mesh = null),
      (this.depthNear = 0),
      (this.depthFar = 0));
  }
  init(e, i) {
    if (this.texture === null) {
      const s = new ExternalTexture(e.texture);
      ((e.depthNear !== i.depthNear || e.depthFar !== i.depthFar) &&
        ((this.depthNear = e.depthNear), (this.depthFar = e.depthFar)),
        (this.texture = s));
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      const i = e.cameras[0].viewport,
        s = new ShaderMaterial({
          vertexShader: _occlusion_vertex,
          fragmentShader: _occlusion_fragment,
          uniforms: {
            depthColor: { value: this.texture },
            depthWidth: { value: i.z },
            depthHeight: { value: i.w },
          },
        });
      this.mesh = new Mesh(new PlaneGeometry(20, 20), s);
    }
    return this.mesh;
  }
  reset() {
    ((this.texture = null), (this.mesh = null));
  }
  getDepthTexture() {
    return this.texture;
  }
}
class WebXRManager extends EventDispatcher {
  constructor(e, i) {
    super();
    const s = this;
    let a = null,
      o = 1,
      l = null,
      c = "local-floor",
      h = 1,
      d = null,
      p = null,
      f = null,
      _ = null,
      x = null,
      b = null;
    const T = typeof XRWebGLBinding < "u",
      M = new WebXRDepthSensing(),
      w = {},
      D = i.getContextAttributes();
    let R = null,
      P = null;
    const U = [],
      O = [],
      N = new Vector2();
    let H = null;
    const F = new PerspectiveCamera();
    F.viewport = new Vector4();
    const k = new PerspectiveCamera();
    k.viewport = new Vector4();
    const W = [F, k],
      $ = new ArrayCamera();
    let Z = null,
      J = null;
    ((this.cameraAutoUpdate = !0),
      (this.enabled = !1),
      (this.isPresenting = !1),
      (this.getController = function (z) {
        let V = U[z];
        return (
          V === void 0 && ((V = new WebXRController()), (U[z] = V)),
          V.getTargetRaySpace()
        );
      }),
      (this.getControllerGrip = function (z) {
        let V = U[z];
        return (
          V === void 0 && ((V = new WebXRController()), (U[z] = V)),
          V.getGripSpace()
        );
      }),
      (this.getHand = function (z) {
        let V = U[z];
        return (
          V === void 0 && ((V = new WebXRController()), (U[z] = V)),
          V.getHandSpace()
        );
      }));
    function se(z) {
      const V = O.indexOf(z.inputSource);
      if (V === -1) return;
      const _e = U[V];
      _e !== void 0 &&
        (_e.update(z.inputSource, z.frame, d || l),
        _e.dispatchEvent({ type: z.type, data: z.inputSource }));
    }
    function re() {
      (a.removeEventListener("select", se),
        a.removeEventListener("selectstart", se),
        a.removeEventListener("selectend", se),
        a.removeEventListener("squeeze", se),
        a.removeEventListener("squeezestart", se),
        a.removeEventListener("squeezeend", se),
        a.removeEventListener("end", re),
        a.removeEventListener("inputsourceschange", he));
      for (let z = 0; z < U.length; z++) {
        const V = O[z];
        V !== null && ((O[z] = null), U[z].disconnect(V));
      }
      ((Z = null), (J = null), M.reset());
      for (const z in w) delete w[z];
      (e.setRenderTarget(R),
        (x = null),
        (_ = null),
        (f = null),
        (a = null),
        (P = null),
        ne.stop(),
        (s.isPresenting = !1),
        e.setPixelRatio(H),
        e.setSize(N.width, N.height, !1),
        s.dispatchEvent({ type: "sessionend" }));
    }
    ((this.setFramebufferScaleFactor = function (z) {
      ((o = z),
        s.isPresenting === !0 &&
          console.warn(
            "THREE.WebXRManager: Cannot change framebuffer scale while presenting.",
          ));
    }),
      (this.setReferenceSpaceType = function (z) {
        ((c = z),
          s.isPresenting === !0 &&
            console.warn(
              "THREE.WebXRManager: Cannot change reference space type while presenting.",
            ));
      }),
      (this.getReferenceSpace = function () {
        return d || l;
      }),
      (this.setReferenceSpace = function (z) {
        d = z;
      }),
      (this.getBaseLayer = function () {
        return _ !== null ? _ : x;
      }),
      (this.getBinding = function () {
        return (f === null && T && (f = new XRWebGLBinding(a, i)), f);
      }),
      (this.getFrame = function () {
        return b;
      }),
      (this.getSession = function () {
        return a;
      }),
      (this.setSession = async function (z) {
        if (((a = z), a !== null)) {
          if (
            ((R = e.getRenderTarget()),
            a.addEventListener("select", se),
            a.addEventListener("selectstart", se),
            a.addEventListener("selectend", se),
            a.addEventListener("squeeze", se),
            a.addEventListener("squeezestart", se),
            a.addEventListener("squeezeend", se),
            a.addEventListener("end", re),
            a.addEventListener("inputsourceschange", he),
            D.xrCompatible !== !0 && (await i.makeXRCompatible()),
            (H = e.getPixelRatio()),
            e.getSize(N),
            T && "createProjectionLayer" in XRWebGLBinding.prototype)
          ) {
            let _e = null,
              Le = null,
              pe = null;
            D.depth &&
              ((pe = D.stencil ? i.DEPTH24_STENCIL8 : i.DEPTH_COMPONENT24),
              (_e = D.stencil ? DepthStencilFormat : DepthFormat),
              (Le = D.stencil ? UnsignedInt248Type : UnsignedIntType));
            const Fe = {
              colorFormat: i.RGBA8,
              depthFormat: pe,
              scaleFactor: o,
            };
            ((f = this.getBinding()),
              (_ = f.createProjectionLayer(Fe)),
              a.updateRenderState({ layers: [_] }),
              e.setPixelRatio(1),
              e.setSize(_.textureWidth, _.textureHeight, !1),
              (P = new WebGLRenderTarget(_.textureWidth, _.textureHeight, {
                format: RGBAFormat,
                type: UnsignedByteType,
                depthTexture: new DepthTexture(
                  _.textureWidth,
                  _.textureHeight,
                  Le,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  _e,
                ),
                stencilBuffer: D.stencil,
                colorSpace: e.outputColorSpace,
                samples: D.antialias ? 4 : 0,
                resolveDepthBuffer: _.ignoreDepthValues === !1,
                resolveStencilBuffer: _.ignoreDepthValues === !1,
              })));
          } else {
            const _e = {
              antialias: D.antialias,
              alpha: !0,
              depth: D.depth,
              stencil: D.stencil,
              framebufferScaleFactor: o,
            };
            ((x = new XRWebGLLayer(a, i, _e)),
              a.updateRenderState({ baseLayer: x }),
              e.setPixelRatio(1),
              e.setSize(x.framebufferWidth, x.framebufferHeight, !1),
              (P = new WebGLRenderTarget(
                x.framebufferWidth,
                x.framebufferHeight,
                {
                  format: RGBAFormat,
                  type: UnsignedByteType,
                  colorSpace: e.outputColorSpace,
                  stencilBuffer: D.stencil,
                  resolveDepthBuffer: x.ignoreDepthValues === !1,
                  resolveStencilBuffer: x.ignoreDepthValues === !1,
                },
              )));
          }
          ((P.isXRRenderTarget = !0),
            this.setFoveation(h),
            (d = null),
            (l = await a.requestReferenceSpace(c)),
            ne.setContext(a),
            ne.start(),
            (s.isPresenting = !0),
            s.dispatchEvent({ type: "sessionstart" }));
        }
      }),
      (this.getEnvironmentBlendMode = function () {
        if (a !== null) return a.environmentBlendMode;
      }),
      (this.getDepthTexture = function () {
        return M.getDepthTexture();
      }));
    function he(z) {
      for (let V = 0; V < z.removed.length; V++) {
        const _e = z.removed[V],
          Le = O.indexOf(_e);
        Le >= 0 && ((O[Le] = null), U[Le].disconnect(_e));
      }
      for (let V = 0; V < z.added.length; V++) {
        const _e = z.added[V];
        let Le = O.indexOf(_e);
        if (Le === -1) {
          for (let Fe = 0; Fe < U.length; Fe++)
            if (Fe >= O.length) {
              (O.push(_e), (Le = Fe));
              break;
            } else if (O[Fe] === null) {
              ((O[Fe] = _e), (Le = Fe));
              break;
            }
          if (Le === -1) break;
        }
        const pe = U[Le];
        pe && pe.connect(_e);
      }
    }
    const ee = new Vector3(),
      Ie = new Vector3();
    function Te(z, V, _e) {
      (ee.setFromMatrixPosition(V.matrixWorld),
        Ie.setFromMatrixPosition(_e.matrixWorld));
      const Le = ee.distanceTo(Ie),
        pe = V.projectionMatrix.elements,
        Fe = _e.projectionMatrix.elements,
        st = pe[14] / (pe[10] - 1),
        j = pe[14] / (pe[10] + 1),
        De = (pe[9] + 1) / pe[5],
        Pe = (pe[9] - 1) / pe[5],
        Oe = (pe[8] - 1) / pe[0],
        Be = (Fe[8] + 1) / Fe[0],
        le = st * Oe,
        Y = st * Be,
        Xe = Le / (-Oe + Be),
        vt = Xe * -Oe;
      if (
        (V.matrixWorld.decompose(z.position, z.quaternion, z.scale),
        z.translateX(vt),
        z.translateZ(Xe),
        z.matrixWorld.compose(z.position, z.quaternion, z.scale),
        z.matrixWorldInverse.copy(z.matrixWorld).invert(),
        pe[10] === -1)
      )
        (z.projectionMatrix.copy(V.projectionMatrix),
          z.projectionMatrixInverse.copy(V.projectionMatrixInverse));
      else {
        const St = st + Xe,
          K = j + Xe,
          G = le - vt,
          fe = Y + (Le - vt),
          Re = ((De * j) / K) * St,
          Ve = ((Pe * j) / K) * St;
        (z.projectionMatrix.makePerspective(G, fe, Re, Ve, St, K),
          z.projectionMatrixInverse.copy(z.projectionMatrix).invert());
      }
    }
    function Ue(z, V) {
      (V === null
        ? z.matrixWorld.copy(z.matrix)
        : z.matrixWorld.multiplyMatrices(V.matrixWorld, z.matrix),
        z.matrixWorldInverse.copy(z.matrixWorld).invert());
    }
    this.updateCamera = function (z) {
      if (a === null) return;
      let V = z.near,
        _e = z.far;
      (M.texture !== null &&
        (M.depthNear > 0 && (V = M.depthNear),
        M.depthFar > 0 && (_e = M.depthFar)),
        ($.near = k.near = F.near = V),
        ($.far = k.far = F.far = _e),
        (Z !== $.near || J !== $.far) &&
          (a.updateRenderState({ depthNear: $.near, depthFar: $.far }),
          (Z = $.near),
          (J = $.far)),
        ($.layers.mask = z.layers.mask | 6),
        (F.layers.mask = $.layers.mask & 3),
        (k.layers.mask = $.layers.mask & 5));
      const Le = z.parent,
        pe = $.cameras;
      Ue($, Le);
      for (let Fe = 0; Fe < pe.length; Fe++) Ue(pe[Fe], Le);
      (pe.length === 2
        ? Te($, F, k)
        : $.projectionMatrix.copy(F.projectionMatrix),
        nt(z, $, Le));
    };
    function nt(z, V, _e) {
      (_e === null
        ? z.matrix.copy(V.matrixWorld)
        : (z.matrix.copy(_e.matrixWorld),
          z.matrix.invert(),
          z.matrix.multiply(V.matrixWorld)),
        z.matrix.decompose(z.position, z.quaternion, z.scale),
        z.updateMatrixWorld(!0),
        z.projectionMatrix.copy(V.projectionMatrix),
        z.projectionMatrixInverse.copy(V.projectionMatrixInverse),
        z.isPerspectiveCamera &&
          ((z.fov =
            RAD2DEG * 2 * Math.atan(1 / z.projectionMatrix.elements[5])),
          (z.zoom = 1)));
    }
    ((this.getCamera = function () {
      return $;
    }),
      (this.getFoveation = function () {
        if (!(_ === null && x === null)) return h;
      }),
      (this.setFoveation = function (z) {
        ((h = z),
          _ !== null && (_.fixedFoveation = z),
          x !== null && x.fixedFoveation !== void 0 && (x.fixedFoveation = z));
      }),
      (this.hasDepthSensing = function () {
        return M.texture !== null;
      }),
      (this.getDepthSensingMesh = function () {
        return M.getMesh($);
      }),
      (this.getCameraTexture = function (z) {
        return w[z];
      }));
    let mt = null;
    function ve(z, V) {
      if (((p = V.getViewerPose(d || l)), (b = V), p !== null)) {
        const _e = p.views;
        x !== null &&
          (e.setRenderTargetFramebuffer(P, x.framebuffer),
          e.setRenderTarget(P));
        let Le = !1;
        _e.length !== $.cameras.length && (($.cameras.length = 0), (Le = !0));
        for (let j = 0; j < _e.length; j++) {
          const De = _e[j];
          let Pe = null;
          if (x !== null) Pe = x.getViewport(De);
          else {
            const Be = f.getViewSubImage(_, De);
            ((Pe = Be.viewport),
              j === 0 &&
                (e.setRenderTargetTextures(
                  P,
                  Be.colorTexture,
                  Be.depthStencilTexture,
                ),
                e.setRenderTarget(P)));
          }
          let Oe = W[j];
          (Oe === void 0 &&
            ((Oe = new PerspectiveCamera()),
            Oe.layers.enable(j),
            (Oe.viewport = new Vector4()),
            (W[j] = Oe)),
            Oe.matrix.fromArray(De.transform.matrix),
            Oe.matrix.decompose(Oe.position, Oe.quaternion, Oe.scale),
            Oe.projectionMatrix.fromArray(De.projectionMatrix),
            Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),
            Oe.viewport.set(Pe.x, Pe.y, Pe.width, Pe.height),
            j === 0 &&
              ($.matrix.copy(Oe.matrix),
              $.matrix.decompose($.position, $.quaternion, $.scale)),
            Le === !0 && $.cameras.push(Oe));
        }
        const pe = a.enabledFeatures;
        if (
          pe &&
          pe.includes("depth-sensing") &&
          a.depthUsage == "gpu-optimized" &&
          T
        ) {
          f = s.getBinding();
          const j = f.getDepthInformation(_e[0]);
          j && j.isValid && j.texture && M.init(j, a.renderState);
        }
        if (pe && pe.includes("camera-access") && T) {
          (e.state.unbindTexture(), (f = s.getBinding()));
          for (let j = 0; j < _e.length; j++) {
            const De = _e[j].camera;
            if (De) {
              let Pe = w[De];
              Pe || ((Pe = new ExternalTexture()), (w[De] = Pe));
              const Oe = f.getCameraImage(De);
              Pe.sourceTexture = Oe;
            }
          }
        }
      }
      for (let _e = 0; _e < U.length; _e++) {
        const Le = O[_e],
          pe = U[_e];
        Le !== null && pe !== void 0 && pe.update(Le, V, d || l);
      }
      (mt && mt(z, V),
        V.detectedPlanes &&
          s.dispatchEvent({ type: "planesdetected", data: V }),
        (b = null));
    }
    const ne = new WebGLAnimation();
    (ne.setAnimationLoop(ve),
      (this.setAnimationLoop = function (z) {
        mt = z;
      }),
      (this.dispose = function () {}));
  }
}
const _e1 = new Euler(),
  _m1 = new Matrix4();
function WebGLMaterials(r, e) {
  function i(M, w) {
    (M.matrixAutoUpdate === !0 && M.updateMatrix(), w.value.copy(M.matrix));
  }
  function s(M, w) {
    (w.color.getRGB(M.fogColor.value, getUnlitUniformColorSpace(r)),
      w.isFog
        ? ((M.fogNear.value = w.near), (M.fogFar.value = w.far))
        : w.isFogExp2 && (M.fogDensity.value = w.density));
  }
  function a(M, w, D, R, P) {
    w.isMeshBasicMaterial || w.isMeshLambertMaterial
      ? o(M, w)
      : w.isMeshToonMaterial
        ? (o(M, w), f(M, w))
        : w.isMeshPhongMaterial
          ? (o(M, w), p(M, w))
          : w.isMeshStandardMaterial
            ? (o(M, w), _(M, w), w.isMeshPhysicalMaterial && x(M, w, P))
            : w.isMeshMatcapMaterial
              ? (o(M, w), b(M, w))
              : w.isMeshDepthMaterial
                ? o(M, w)
                : w.isMeshDistanceMaterial
                  ? (o(M, w), T(M, w))
                  : w.isMeshNormalMaterial
                    ? o(M, w)
                    : w.isLineBasicMaterial
                      ? (l(M, w), w.isLineDashedMaterial && c(M, w))
                      : w.isPointsMaterial
                        ? h(M, w, D, R)
                        : w.isSpriteMaterial
                          ? d(M, w)
                          : w.isShadowMaterial
                            ? (M.color.value.copy(w.color),
                              (M.opacity.value = w.opacity))
                            : w.isShaderMaterial && (w.uniformsNeedUpdate = !1);
  }
  function o(M, w) {
    ((M.opacity.value = w.opacity),
      w.color && M.diffuse.value.copy(w.color),
      w.emissive &&
        M.emissive.value.copy(w.emissive).multiplyScalar(w.emissiveIntensity),
      w.map && ((M.map.value = w.map), i(w.map, M.mapTransform)),
      w.alphaMap &&
        ((M.alphaMap.value = w.alphaMap), i(w.alphaMap, M.alphaMapTransform)),
      w.bumpMap &&
        ((M.bumpMap.value = w.bumpMap),
        i(w.bumpMap, M.bumpMapTransform),
        (M.bumpScale.value = w.bumpScale),
        w.side === BackSide && (M.bumpScale.value *= -1)),
      w.normalMap &&
        ((M.normalMap.value = w.normalMap),
        i(w.normalMap, M.normalMapTransform),
        M.normalScale.value.copy(w.normalScale),
        w.side === BackSide && M.normalScale.value.negate()),
      w.displacementMap &&
        ((M.displacementMap.value = w.displacementMap),
        i(w.displacementMap, M.displacementMapTransform),
        (M.displacementScale.value = w.displacementScale),
        (M.displacementBias.value = w.displacementBias)),
      w.emissiveMap &&
        ((M.emissiveMap.value = w.emissiveMap),
        i(w.emissiveMap, M.emissiveMapTransform)),
      w.specularMap &&
        ((M.specularMap.value = w.specularMap),
        i(w.specularMap, M.specularMapTransform)),
      w.alphaTest > 0 && (M.alphaTest.value = w.alphaTest));
    const D = e.get(w),
      R = D.envMap,
      P = D.envMapRotation;
    (R &&
      ((M.envMap.value = R),
      _e1.copy(P),
      (_e1.x *= -1),
      (_e1.y *= -1),
      (_e1.z *= -1),
      R.isCubeTexture &&
        R.isRenderTargetTexture === !1 &&
        ((_e1.y *= -1), (_e1.z *= -1)),
      M.envMapRotation.value.setFromMatrix4(_m1.makeRotationFromEuler(_e1)),
      (M.flipEnvMap.value =
        R.isCubeTexture && R.isRenderTargetTexture === !1 ? -1 : 1),
      (M.reflectivity.value = w.reflectivity),
      (M.ior.value = w.ior),
      (M.refractionRatio.value = w.refractionRatio)),
      w.lightMap &&
        ((M.lightMap.value = w.lightMap),
        (M.lightMapIntensity.value = w.lightMapIntensity),
        i(w.lightMap, M.lightMapTransform)),
      w.aoMap &&
        ((M.aoMap.value = w.aoMap),
        (M.aoMapIntensity.value = w.aoMapIntensity),
        i(w.aoMap, M.aoMapTransform)));
  }
  function l(M, w) {
    (M.diffuse.value.copy(w.color),
      (M.opacity.value = w.opacity),
      w.map && ((M.map.value = w.map), i(w.map, M.mapTransform)));
  }
  function c(M, w) {
    ((M.dashSize.value = w.dashSize),
      (M.totalSize.value = w.dashSize + w.gapSize),
      (M.scale.value = w.scale));
  }
  function h(M, w, D, R) {
    (M.diffuse.value.copy(w.color),
      (M.opacity.value = w.opacity),
      (M.size.value = w.size * D),
      (M.scale.value = R * 0.5),
      w.map && ((M.map.value = w.map), i(w.map, M.uvTransform)),
      w.alphaMap &&
        ((M.alphaMap.value = w.alphaMap), i(w.alphaMap, M.alphaMapTransform)),
      w.alphaTest > 0 && (M.alphaTest.value = w.alphaTest));
  }
  function d(M, w) {
    (M.diffuse.value.copy(w.color),
      (M.opacity.value = w.opacity),
      (M.rotation.value = w.rotation),
      w.map && ((M.map.value = w.map), i(w.map, M.mapTransform)),
      w.alphaMap &&
        ((M.alphaMap.value = w.alphaMap), i(w.alphaMap, M.alphaMapTransform)),
      w.alphaTest > 0 && (M.alphaTest.value = w.alphaTest));
  }
  function p(M, w) {
    (M.specular.value.copy(w.specular),
      (M.shininess.value = Math.max(w.shininess, 1e-4)));
  }
  function f(M, w) {
    w.gradientMap && (M.gradientMap.value = w.gradientMap);
  }
  function _(M, w) {
    ((M.metalness.value = w.metalness),
      w.metalnessMap &&
        ((M.metalnessMap.value = w.metalnessMap),
        i(w.metalnessMap, M.metalnessMapTransform)),
      (M.roughness.value = w.roughness),
      w.roughnessMap &&
        ((M.roughnessMap.value = w.roughnessMap),
        i(w.roughnessMap, M.roughnessMapTransform)),
      w.envMap && (M.envMapIntensity.value = w.envMapIntensity));
  }
  function x(M, w, D) {
    ((M.ior.value = w.ior),
      w.sheen > 0 &&
        (M.sheenColor.value.copy(w.sheenColor).multiplyScalar(w.sheen),
        (M.sheenRoughness.value = w.sheenRoughness),
        w.sheenColorMap &&
          ((M.sheenColorMap.value = w.sheenColorMap),
          i(w.sheenColorMap, M.sheenColorMapTransform)),
        w.sheenRoughnessMap &&
          ((M.sheenRoughnessMap.value = w.sheenRoughnessMap),
          i(w.sheenRoughnessMap, M.sheenRoughnessMapTransform))),
      w.clearcoat > 0 &&
        ((M.clearcoat.value = w.clearcoat),
        (M.clearcoatRoughness.value = w.clearcoatRoughness),
        w.clearcoatMap &&
          ((M.clearcoatMap.value = w.clearcoatMap),
          i(w.clearcoatMap, M.clearcoatMapTransform)),
        w.clearcoatRoughnessMap &&
          ((M.clearcoatRoughnessMap.value = w.clearcoatRoughnessMap),
          i(w.clearcoatRoughnessMap, M.clearcoatRoughnessMapTransform)),
        w.clearcoatNormalMap &&
          ((M.clearcoatNormalMap.value = w.clearcoatNormalMap),
          i(w.clearcoatNormalMap, M.clearcoatNormalMapTransform),
          M.clearcoatNormalScale.value.copy(w.clearcoatNormalScale),
          w.side === BackSide && M.clearcoatNormalScale.value.negate())),
      w.dispersion > 0 && (M.dispersion.value = w.dispersion),
      w.iridescence > 0 &&
        ((M.iridescence.value = w.iridescence),
        (M.iridescenceIOR.value = w.iridescenceIOR),
        (M.iridescenceThicknessMinimum.value = w.iridescenceThicknessRange[0]),
        (M.iridescenceThicknessMaximum.value = w.iridescenceThicknessRange[1]),
        w.iridescenceMap &&
          ((M.iridescenceMap.value = w.iridescenceMap),
          i(w.iridescenceMap, M.iridescenceMapTransform)),
        w.iridescenceThicknessMap &&
          ((M.iridescenceThicknessMap.value = w.iridescenceThicknessMap),
          i(w.iridescenceThicknessMap, M.iridescenceThicknessMapTransform))),
      w.transmission > 0 &&
        ((M.transmission.value = w.transmission),
        (M.transmissionSamplerMap.value = D.texture),
        M.transmissionSamplerSize.value.set(D.width, D.height),
        w.transmissionMap &&
          ((M.transmissionMap.value = w.transmissionMap),
          i(w.transmissionMap, M.transmissionMapTransform)),
        (M.thickness.value = w.thickness),
        w.thicknessMap &&
          ((M.thicknessMap.value = w.thicknessMap),
          i(w.thicknessMap, M.thicknessMapTransform)),
        (M.attenuationDistance.value = w.attenuationDistance),
        M.attenuationColor.value.copy(w.attenuationColor)),
      w.anisotropy > 0 &&
        (M.anisotropyVector.value.set(
          w.anisotropy * Math.cos(w.anisotropyRotation),
          w.anisotropy * Math.sin(w.anisotropyRotation),
        ),
        w.anisotropyMap &&
          ((M.anisotropyMap.value = w.anisotropyMap),
          i(w.anisotropyMap, M.anisotropyMapTransform))),
      (M.specularIntensity.value = w.specularIntensity),
      M.specularColor.value.copy(w.specularColor),
      w.specularColorMap &&
        ((M.specularColorMap.value = w.specularColorMap),
        i(w.specularColorMap, M.specularColorMapTransform)),
      w.specularIntensityMap &&
        ((M.specularIntensityMap.value = w.specularIntensityMap),
        i(w.specularIntensityMap, M.specularIntensityMapTransform)));
  }
  function b(M, w) {
    w.matcap && (M.matcap.value = w.matcap);
  }
  function T(M, w) {
    const D = e.get(w).light;
    (M.referencePosition.value.setFromMatrixPosition(D.matrixWorld),
      (M.nearDistance.value = D.shadow.camera.near),
      (M.farDistance.value = D.shadow.camera.far));
  }
  return { refreshFogUniforms: s, refreshMaterialUniforms: a };
}
function WebGLUniformsGroups(r, e, i, s) {
  let a = {},
    o = {},
    l = [];
  const c = r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);
  function h(D, R) {
    const P = R.program;
    s.uniformBlockBinding(D, P);
  }
  function d(D, R) {
    let P = a[D.id];
    P === void 0 &&
      (b(D), (P = p(D)), (a[D.id] = P), D.addEventListener("dispose", M));
    const U = R.program;
    s.updateUBOMapping(D, U);
    const O = e.render.frame;
    o[D.id] !== O && (_(D), (o[D.id] = O));
  }
  function p(D) {
    const R = f();
    D.__bindingPointIndex = R;
    const P = r.createBuffer(),
      U = D.__size,
      O = D.usage;
    return (
      r.bindBuffer(r.UNIFORM_BUFFER, P),
      r.bufferData(r.UNIFORM_BUFFER, U, O),
      r.bindBuffer(r.UNIFORM_BUFFER, null),
      r.bindBufferBase(r.UNIFORM_BUFFER, R, P),
      P
    );
  }
  function f() {
    for (let D = 0; D < c; D++) if (l.indexOf(D) === -1) return (l.push(D), D);
    return (
      console.error(
        "THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.",
      ),
      0
    );
  }
  function _(D) {
    const R = a[D.id],
      P = D.uniforms,
      U = D.__cache;
    r.bindBuffer(r.UNIFORM_BUFFER, R);
    for (let O = 0, N = P.length; O < N; O++) {
      const H = Array.isArray(P[O]) ? P[O] : [P[O]];
      for (let F = 0, k = H.length; F < k; F++) {
        const W = H[F];
        if (x(W, O, F, U) === !0) {
          const $ = W.__offset,
            Z = Array.isArray(W.value) ? W.value : [W.value];
          let J = 0;
          for (let se = 0; se < Z.length; se++) {
            const re = Z[se],
              he = T(re);
            typeof re == "number" || typeof re == "boolean"
              ? ((W.__data[0] = re),
                r.bufferSubData(r.UNIFORM_BUFFER, $ + J, W.__data))
              : re.isMatrix3
                ? ((W.__data[0] = re.elements[0]),
                  (W.__data[1] = re.elements[1]),
                  (W.__data[2] = re.elements[2]),
                  (W.__data[3] = 0),
                  (W.__data[4] = re.elements[3]),
                  (W.__data[5] = re.elements[4]),
                  (W.__data[6] = re.elements[5]),
                  (W.__data[7] = 0),
                  (W.__data[8] = re.elements[6]),
                  (W.__data[9] = re.elements[7]),
                  (W.__data[10] = re.elements[8]),
                  (W.__data[11] = 0))
                : (re.toArray(W.__data, J),
                  (J += he.storage / Float32Array.BYTES_PER_ELEMENT));
          }
          r.bufferSubData(r.UNIFORM_BUFFER, $, W.__data);
        }
      }
    }
    r.bindBuffer(r.UNIFORM_BUFFER, null);
  }
  function x(D, R, P, U) {
    const O = D.value,
      N = R + "_" + P;
    if (U[N] === void 0)
      return (
        typeof O == "number" || typeof O == "boolean"
          ? (U[N] = O)
          : (U[N] = O.clone()),
        !0
      );
    {
      const H = U[N];
      if (typeof O == "number" || typeof O == "boolean") {
        if (H !== O) return ((U[N] = O), !0);
      } else if (H.equals(O) === !1) return (H.copy(O), !0);
    }
    return !1;
  }
  function b(D) {
    const R = D.uniforms;
    let P = 0;
    const U = 16;
    for (let N = 0, H = R.length; N < H; N++) {
      const F = Array.isArray(R[N]) ? R[N] : [R[N]];
      for (let k = 0, W = F.length; k < W; k++) {
        const $ = F[k],
          Z = Array.isArray($.value) ? $.value : [$.value];
        for (let J = 0, se = Z.length; J < se; J++) {
          const re = Z[J],
            he = T(re),
            ee = P % U,
            Ie = ee % he.boundary,
            Te = ee + Ie;
          ((P += Ie),
            Te !== 0 && U - Te < he.storage && (P += U - Te),
            ($.__data = new Float32Array(
              he.storage / Float32Array.BYTES_PER_ELEMENT,
            )),
            ($.__offset = P),
            (P += he.storage));
        }
      }
    }
    const O = P % U;
    return (O > 0 && (P += U - O), (D.__size = P), (D.__cache = {}), this);
  }
  function T(D) {
    const R = { boundary: 0, storage: 0 };
    return (
      typeof D == "number" || typeof D == "boolean"
        ? ((R.boundary = 4), (R.storage = 4))
        : D.isVector2
          ? ((R.boundary = 8), (R.storage = 8))
          : D.isVector3 || D.isColor
            ? ((R.boundary = 16), (R.storage = 12))
            : D.isVector4
              ? ((R.boundary = 16), (R.storage = 16))
              : D.isMatrix3
                ? ((R.boundary = 48), (R.storage = 48))
                : D.isMatrix4
                  ? ((R.boundary = 64), (R.storage = 64))
                  : D.isTexture
                    ? console.warn(
                        "THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.",
                      )
                    : console.warn(
                        "THREE.WebGLRenderer: Unsupported uniform value type.",
                        D,
                      ),
      R
    );
  }
  function M(D) {
    const R = D.target;
    R.removeEventListener("dispose", M);
    const P = l.indexOf(R.__bindingPointIndex);
    (l.splice(P, 1), r.deleteBuffer(a[R.id]), delete a[R.id], delete o[R.id]);
  }
  function w() {
    for (const D in a) r.deleteBuffer(a[D]);
    ((l = []), (a = {}), (o = {}));
  }
  return { bind: h, update: d, dispose: w };
}
class WebGLRenderer {
  constructor(e = {}) {
    const {
      canvas: i = createCanvasElement(),
      context: s = null,
      depth: a = !0,
      stencil: o = !1,
      alpha: l = !1,
      antialias: c = !1,
      premultipliedAlpha: h = !0,
      preserveDrawingBuffer: d = !1,
      powerPreference: p = "default",
      failIfMajorPerformanceCaveat: f = !1,
      reversedDepthBuffer: _ = !1,
    } = e;
    this.isWebGLRenderer = !0;
    let x;
    if (s !== null) {
      if (
        typeof WebGLRenderingContext < "u" &&
        s instanceof WebGLRenderingContext
      )
        throw new Error(
          "THREE.WebGLRenderer: WebGL 1 is not supported since r163.",
        );
      x = s.getContextAttributes().alpha;
    } else x = l;
    const b = new Uint32Array(4),
      T = new Int32Array(4);
    let M = null,
      w = null;
    const D = [],
      R = [];
    ((this.domElement = i),
      (this.debug = { checkShaderErrors: !0, onShaderError: null }),
      (this.autoClear = !0),
      (this.autoClearColor = !0),
      (this.autoClearDepth = !0),
      (this.autoClearStencil = !0),
      (this.sortObjects = !0),
      (this.clippingPlanes = []),
      (this.localClippingEnabled = !1),
      (this.toneMapping = NoToneMapping),
      (this.toneMappingExposure = 1),
      (this.transmissionResolutionScale = 1));
    const P = this;
    let U = !1;
    this._outputColorSpace = SRGBColorSpace;
    let O = 0,
      N = 0,
      H = null,
      F = -1,
      k = null;
    const W = new Vector4(),
      $ = new Vector4();
    let Z = null;
    const J = new Color(0);
    let se = 0,
      re = i.width,
      he = i.height,
      ee = 1,
      Ie = null,
      Te = null;
    const Ue = new Vector4(0, 0, re, he),
      nt = new Vector4(0, 0, re, he);
    let mt = !1;
    const ve = new Frustum();
    let ne = !1,
      z = !1;
    const V = new Matrix4(),
      _e = new Vector3(),
      Le = new Vector4(),
      pe = {
        background: null,
        fog: null,
        environment: null,
        overrideMaterial: null,
        isScene: !0,
      };
    let Fe = !1;
    function st() {
      return H === null ? ee : 1;
    }
    let j = s;
    function De(q, me) {
      return i.getContext(q, me);
    }
    try {
      const q = {
        alpha: !0,
        depth: a,
        stencil: o,
        antialias: c,
        premultipliedAlpha: h,
        preserveDrawingBuffer: d,
        powerPreference: p,
        failIfMajorPerformanceCaveat: f,
      };
      if (
        ("setAttribute" in i &&
          i.setAttribute("data-engine", `three.js r${REVISION}`),
        i.addEventListener("webglcontextlost", je, !1),
        i.addEventListener("webglcontextrestored", rt, !1),
        i.addEventListener("webglcontextcreationerror", Ke, !1),
        j === null)
      ) {
        const me = "webgl2";
        if (((j = De(me, q)), j === null))
          throw De(me)
            ? new Error(
                "Error creating WebGL context with your selected attributes.",
              )
            : new Error("Error creating WebGL context.");
      }
    } catch (q) {
      throw (console.error("THREE.WebGLRenderer: " + q.message), q);
    }
    let Pe,
      Oe,
      Be,
      le,
      Y,
      Xe,
      vt,
      St,
      K,
      G,
      fe,
      Re,
      Ve,
      Me,
      ot,
      tt,
      ut,
      ft,
      Ge,
      ce,
      xe,
      be,
      Ce,
      $e;
    function ie() {
      ((Pe = new WebGLExtensions(j)),
        Pe.init(),
        (be = new WebGLUtils(j, Pe)),
        (Oe = new WebGLCapabilities(j, Pe, e, be)),
        (Be = new WebGLState(j, Pe)),
        Oe.reversedDepthBuffer && _ && Be.buffers.depth.setReversed(!0),
        (le = new WebGLInfo(j)),
        (Y = new WebGLProperties()),
        (Xe = new WebGLTextures(j, Pe, Be, Y, Oe, be, le)),
        (vt = new WebGLCubeMaps(P)),
        (St = new WebGLCubeUVMaps(P)),
        (K = new WebGLAttributes(j)),
        (Ce = new WebGLBindingStates(j, K)),
        (G = new WebGLGeometries(j, K, le, Ce)),
        (fe = new WebGLObjects(j, G, K, le)),
        (Ge = new WebGLMorphtargets(j, Oe, Xe)),
        (tt = new WebGLClipping(Y)),
        (Re = new WebGLPrograms(P, vt, St, Pe, Oe, Ce, tt)),
        (Ve = new WebGLMaterials(P, Y)),
        (Me = new WebGLRenderLists()),
        (ot = new WebGLRenderStates(Pe)),
        (ft = new WebGLBackground(P, vt, St, Be, fe, x, h)),
        (ut = new WebGLShadowMap(P, fe, Oe)),
        ($e = new WebGLUniformsGroups(j, le, Oe, Be)),
        (ce = new WebGLBufferRenderer(j, Pe, le)),
        (xe = new WebGLIndexedBufferRenderer(j, Pe, le)),
        (le.programs = Re.programs),
        (P.capabilities = Oe),
        (P.extensions = Pe),
        (P.properties = Y),
        (P.renderLists = Me),
        (P.shadowMap = ut),
        (P.state = Be),
        (P.info = le));
    }
    ie();
    const Ne = new WebXRManager(P, j);
    ((this.xr = Ne),
      (this.getContext = function () {
        return j;
      }),
      (this.getContextAttributes = function () {
        return j.getContextAttributes();
      }),
      (this.forceContextLoss = function () {
        const q = Pe.get("WEBGL_lose_context");
        q && q.loseContext();
      }),
      (this.forceContextRestore = function () {
        const q = Pe.get("WEBGL_lose_context");
        q && q.restoreContext();
      }),
      (this.getPixelRatio = function () {
        return ee;
      }),
      (this.setPixelRatio = function (q) {
        q !== void 0 && ((ee = q), this.setSize(re, he, !1));
      }),
      (this.getSize = function (q) {
        return q.set(re, he);
      }),
      (this.setSize = function (q, me, we = !0) {
        if (Ne.isPresenting) {
          console.warn(
            "THREE.WebGLRenderer: Can't change size while VR device is presenting.",
          );
          return;
        }
        ((re = q),
          (he = me),
          (i.width = Math.floor(q * ee)),
          (i.height = Math.floor(me * ee)),
          we === !0 &&
            ((i.style.width = q + "px"), (i.style.height = me + "px")),
          this.setViewport(0, 0, q, me));
      }),
      (this.getDrawingBufferSize = function (q) {
        return q.set(re * ee, he * ee).floor();
      }),
      (this.setDrawingBufferSize = function (q, me, we) {
        ((re = q),
          (he = me),
          (ee = we),
          (i.width = Math.floor(q * we)),
          (i.height = Math.floor(me * we)),
          this.setViewport(0, 0, q, me));
      }),
      (this.getCurrentViewport = function (q) {
        return q.copy(W);
      }),
      (this.getViewport = function (q) {
        return q.copy(Ue);
      }),
      (this.setViewport = function (q, me, we, Se) {
        (q.isVector4 ? Ue.set(q.x, q.y, q.z, q.w) : Ue.set(q, me, we, Se),
          Be.viewport(W.copy(Ue).multiplyScalar(ee).round()));
      }),
      (this.getScissor = function (q) {
        return q.copy(nt);
      }),
      (this.setScissor = function (q, me, we, Se) {
        (q.isVector4 ? nt.set(q.x, q.y, q.z, q.w) : nt.set(q, me, we, Se),
          Be.scissor($.copy(nt).multiplyScalar(ee).round()));
      }),
      (this.getScissorTest = function () {
        return mt;
      }),
      (this.setScissorTest = function (q) {
        Be.setScissorTest((mt = q));
      }),
      (this.setOpaqueSort = function (q) {
        Ie = q;
      }),
      (this.setTransparentSort = function (q) {
        Te = q;
      }),
      (this.getClearColor = function (q) {
        return q.copy(ft.getClearColor());
      }),
      (this.setClearColor = function () {
        ft.setClearColor(...arguments);
      }),
      (this.getClearAlpha = function () {
        return ft.getClearAlpha();
      }),
      (this.setClearAlpha = function () {
        ft.setClearAlpha(...arguments);
      }),
      (this.clear = function (q = !0, me = !0, we = !0) {
        let Se = 0;
        if (q) {
          let ge = !1;
          if (H !== null) {
            const et = H.texture.format;
            ge =
              et === RGBAIntegerFormat ||
              et === RGIntegerFormat ||
              et === RedIntegerFormat;
          }
          if (ge) {
            const et = H.texture.type,
              at =
                et === UnsignedByteType ||
                et === UnsignedIntType ||
                et === UnsignedShortType ||
                et === UnsignedInt248Type ||
                et === UnsignedShort4444Type ||
                et === UnsignedShort5551Type,
              pt = ft.getClearColor(),
              lt = ft.getClearAlpha(),
              yt = pt.r,
              bt = pt.g,
              At = pt.b;
            at
              ? ((b[0] = yt),
                (b[1] = bt),
                (b[2] = At),
                (b[3] = lt),
                j.clearBufferuiv(j.COLOR, 0, b))
              : ((T[0] = yt),
                (T[1] = bt),
                (T[2] = At),
                (T[3] = lt),
                j.clearBufferiv(j.COLOR, 0, T));
          } else Se |= j.COLOR_BUFFER_BIT;
        }
        (me && (Se |= j.DEPTH_BUFFER_BIT),
          we &&
            ((Se |= j.STENCIL_BUFFER_BIT),
            this.state.buffers.stencil.setMask(4294967295)),
          j.clear(Se));
      }),
      (this.clearColor = function () {
        this.clear(!0, !1, !1);
      }),
      (this.clearDepth = function () {
        this.clear(!1, !0, !1);
      }),
      (this.clearStencil = function () {
        this.clear(!1, !1, !0);
      }),
      (this.dispose = function () {
        (i.removeEventListener("webglcontextlost", je, !1),
          i.removeEventListener("webglcontextrestored", rt, !1),
          i.removeEventListener("webglcontextcreationerror", Ke, !1),
          ft.dispose(),
          Me.dispose(),
          ot.dispose(),
          Y.dispose(),
          vt.dispose(),
          St.dispose(),
          fe.dispose(),
          Ce.dispose(),
          $e.dispose(),
          Re.dispose(),
          Ne.dispose(),
          Ne.removeEventListener("sessionstart", Bi),
          Ne.removeEventListener("sessionend", $a),
          yn.stop());
      }));
    function je(q) {
      (q.preventDefault(),
        console.log("THREE.WebGLRenderer: Context Lost."),
        (U = !0));
    }
    function rt() {
      (console.log("THREE.WebGLRenderer: Context Restored."), (U = !1));
      const q = le.autoReset,
        me = ut.enabled,
        we = ut.autoUpdate,
        Se = ut.needsUpdate,
        ge = ut.type;
      (ie(),
        (le.autoReset = q),
        (ut.enabled = me),
        (ut.autoUpdate = we),
        (ut.needsUpdate = Se),
        (ut.type = ge));
    }
    function Ke(q) {
      console.error(
        "THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",
        q.statusMessage,
      );
    }
    function ke(q) {
      const me = q.target;
      (me.removeEventListener("dispose", ke), ct(me));
    }
    function ct(q) {
      (wt(q), Y.remove(q));
    }
    function wt(q) {
      const me = Y.get(q).programs;
      me !== void 0 &&
        (me.forEach(function (we) {
          Re.releaseProgram(we);
        }),
        q.isShaderMaterial && Re.releaseShaderCache(q));
    }
    this.renderBufferDirect = function (q, me, we, Se, ge, et) {
      me === null && (me = pe);
      const at = ge.isMesh && ge.matrixWorld.determinant() < 0,
        pt = Do(q, me, we, Se, ge);
      Be.setMaterial(Se, at);
      let lt = we.index,
        yt = 1;
      if (Se.wireframe === !0) {
        if (((lt = G.getWireframeAttribute(we)), lt === void 0)) return;
        yt = 2;
      }
      const bt = we.drawRange,
        At = we.attributes.position;
      let Ct = bt.start * yt,
        Bt = (bt.start + bt.count) * yt;
      (et !== null &&
        ((Ct = Math.max(Ct, et.start * yt)),
        (Bt = Math.min(Bt, (et.start + et.count) * yt))),
        lt !== null
          ? ((Ct = Math.max(Ct, 0)), (Bt = Math.min(Bt, lt.count)))
          : At != null &&
            ((Ct = Math.max(Ct, 0)), (Bt = Math.min(Bt, At.count))));
      const zt = Bt - Ct;
      if (zt < 0 || zt === 1 / 0) return;
      Ce.setup(ge, Se, pt, we, lt);
      let Ut,
        Dt = ce;
      if (
        (lt !== null && ((Ut = K.get(lt)), (Dt = xe), Dt.setIndex(Ut)),
        ge.isMesh)
      )
        Se.wireframe === !0
          ? (Be.setLineWidth(Se.wireframeLinewidth * st()), Dt.setMode(j.LINES))
          : Dt.setMode(j.TRIANGLES);
      else if (ge.isLine) {
        let _t = Se.linewidth;
        (_t === void 0 && (_t = 1),
          Be.setLineWidth(_t * st()),
          ge.isLineSegments
            ? Dt.setMode(j.LINES)
            : ge.isLineLoop
              ? Dt.setMode(j.LINE_LOOP)
              : Dt.setMode(j.LINE_STRIP));
      } else
        ge.isPoints
          ? Dt.setMode(j.POINTS)
          : ge.isSprite && Dt.setMode(j.TRIANGLES);
      if (ge.isBatchedMesh)
        if (ge._multiDrawInstances !== null)
          (warnOnce(
            "THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.",
          ),
            Dt.renderMultiDrawInstances(
              ge._multiDrawStarts,
              ge._multiDrawCounts,
              ge._multiDrawCount,
              ge._multiDrawInstances,
            ));
        else if (Pe.get("WEBGL_multi_draw"))
          Dt.renderMultiDraw(
            ge._multiDrawStarts,
            ge._multiDrawCounts,
            ge._multiDrawCount,
          );
        else {
          const _t = ge._multiDrawStarts,
            Ot = ge._multiDrawCounts,
            Tt = ge._multiDrawCount,
            ni = lt ? K.get(lt).bytesPerElement : 1,
            Xn = Y.get(Se).currentProgram.getUniforms();
          for (let si = 0; si < Tt; si++)
            (Xn.setValue(j, "_gl_DrawID", si), Dt.render(_t[si] / ni, Ot[si]));
        }
      else if (ge.isInstancedMesh) Dt.renderInstances(Ct, zt, ge.count);
      else if (we.isInstancedBufferGeometry) {
        const _t =
            we._maxInstanceCount !== void 0 ? we._maxInstanceCount : 1 / 0,
          Ot = Math.min(we.instanceCount, _t);
        Dt.renderInstances(Ct, zt, Ot);
      } else Dt.render(Ct, zt);
    };
    function Pt(q, me, we) {
      q.transparent === !0 && q.side === DoubleSide && q.forceSinglePass === !1
        ? ((q.side = BackSide),
          (q.needsUpdate = !0),
          Tr(q, me, we),
          (q.side = FrontSide),
          (q.needsUpdate = !0),
          Tr(q, me, we),
          (q.side = DoubleSide))
        : Tr(q, me, we);
    }
    ((this.compile = function (q, me, we = null) {
      (we === null && (we = q),
        (w = ot.get(we)),
        w.init(me),
        R.push(w),
        we.traverseVisible(function (ge) {
          ge.isLight &&
            ge.layers.test(me.layers) &&
            (w.pushLight(ge), ge.castShadow && w.pushShadow(ge));
        }),
        q !== we &&
          q.traverseVisible(function (ge) {
            ge.isLight &&
              ge.layers.test(me.layers) &&
              (w.pushLight(ge), ge.castShadow && w.pushShadow(ge));
          }),
        w.setupLights());
      const Se = new Set();
      return (
        q.traverse(function (ge) {
          if (!(ge.isMesh || ge.isPoints || ge.isLine || ge.isSprite)) return;
          const et = ge.material;
          if (et)
            if (Array.isArray(et))
              for (let at = 0; at < et.length; at++) {
                const pt = et[at];
                (Pt(pt, we, ge), Se.add(pt));
              }
            else (Pt(et, we, ge), Se.add(et));
        }),
        (w = R.pop()),
        Se
      );
    }),
      (this.compileAsync = function (q, me, we = null) {
        const Se = this.compile(q, me, we);
        return new Promise((ge) => {
          function et() {
            if (
              (Se.forEach(function (at) {
                Y.get(at).currentProgram.isReady() && Se.delete(at);
              }),
              Se.size === 0)
            ) {
              ge(q);
              return;
            }
            setTimeout(et, 10);
          }
          Pe.get("KHR_parallel_shader_compile") !== null
            ? et()
            : setTimeout(et, 10);
        });
      }));
    let It = null;
    function Gi(q) {
      It && It(q);
    }
    function Bi() {
      yn.stop();
    }
    function $a() {
      yn.start();
    }
    const yn = new WebGLAnimation();
    (yn.setAnimationLoop(Gi),
      typeof self < "u" && yn.setContext(self),
      (this.setAnimationLoop = function (q) {
        ((It = q), Ne.setAnimationLoop(q), q === null ? yn.stop() : yn.start());
      }),
      Ne.addEventListener("sessionstart", Bi),
      Ne.addEventListener("sessionend", $a),
      (this.render = function (q, me) {
        if (me !== void 0 && me.isCamera !== !0) {
          console.error(
            "THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.",
          );
          return;
        }
        if (U === !0) return;
        if (
          (q.matrixWorldAutoUpdate === !0 && q.updateMatrixWorld(),
          me.parent === null &&
            me.matrixWorldAutoUpdate === !0 &&
            me.updateMatrixWorld(),
          Ne.enabled === !0 &&
            Ne.isPresenting === !0 &&
            (Ne.cameraAutoUpdate === !0 && Ne.updateCamera(me),
            (me = Ne.getCamera())),
          q.isScene === !0 && q.onBeforeRender(P, q, me, H),
          (w = ot.get(q, R.length)),
          w.init(me),
          R.push(w),
          V.multiplyMatrices(me.projectionMatrix, me.matrixWorldInverse),
          ve.setFromProjectionMatrix(
            V,
            WebGLCoordinateSystem,
            me.reversedDepth,
          ),
          (z = this.localClippingEnabled),
          (ne = tt.init(this.clippingPlanes, z)),
          (M = Me.get(q, D.length)),
          M.init(),
          D.push(M),
          Ne.enabled === !0 && Ne.isPresenting === !0)
        ) {
          const et = P.xr.getDepthSensingMesh();
          et !== null && fa(et, me, -1 / 0, P.sortObjects);
        }
        (fa(q, me, 0, P.sortObjects),
          M.finish(),
          P.sortObjects === !0 && M.sort(Ie, Te),
          (Fe =
            Ne.enabled === !1 ||
            Ne.isPresenting === !1 ||
            Ne.hasDepthSensing() === !1),
          Fe && ft.addToRenderList(M, q),
          this.info.render.frame++,
          ne === !0 && tt.beginShadows());
        const we = w.state.shadowsArray;
        (ut.render(we, q, me),
          ne === !0 && tt.endShadows(),
          this.info.autoReset === !0 && this.info.reset());
        const Se = M.opaque,
          ge = M.transmissive;
        if ((w.setupLights(), me.isArrayCamera)) {
          const et = me.cameras;
          if (ge.length > 0)
            for (let at = 0, pt = et.length; at < pt; at++) {
              const lt = et[at];
              Ya(Se, ge, q, lt);
            }
          Fe && ft.render(q);
          for (let at = 0, pt = et.length; at < pt; at++) {
            const lt = et[at];
            Xa(M, q, lt, lt.viewport);
          }
        } else
          (ge.length > 0 && Ya(Se, ge, q, me),
            Fe && ft.render(q),
            Xa(M, q, me));
        (H !== null &&
          N === 0 &&
          (Xe.updateMultisampleRenderTarget(H), Xe.updateRenderTargetMipmap(H)),
          q.isScene === !0 && q.onAfterRender(P, q, me),
          Ce.resetDefaultState(),
          (F = -1),
          (k = null),
          R.pop(),
          R.length > 0
            ? ((w = R[R.length - 1]),
              ne === !0 && tt.setGlobalState(P.clippingPlanes, w.state.camera))
            : (w = null),
          D.pop(),
          D.length > 0 ? (M = D[D.length - 1]) : (M = null));
      }));
    function fa(q, me, we, Se) {
      if (q.visible === !1) return;
      if (q.layers.test(me.layers)) {
        if (q.isGroup) we = q.renderOrder;
        else if (q.isLOD) q.autoUpdate === !0 && q.update(me);
        else if (q.isLight) (w.pushLight(q), q.castShadow && w.pushShadow(q));
        else if (q.isSprite) {
          if (!q.frustumCulled || ve.intersectsSprite(q)) {
            Se && Le.setFromMatrixPosition(q.matrixWorld).applyMatrix4(V);
            const at = fe.update(q),
              pt = q.material;
            pt.visible && M.push(q, at, pt, we, Le.z, null);
          }
        } else if (
          (q.isMesh || q.isLine || q.isPoints) &&
          (!q.frustumCulled || ve.intersectsObject(q))
        ) {
          const at = fe.update(q),
            pt = q.material;
          if (
            (Se &&
              (q.boundingSphere !== void 0
                ? (q.boundingSphere === null && q.computeBoundingSphere(),
                  Le.copy(q.boundingSphere.center))
                : (at.boundingSphere === null && at.computeBoundingSphere(),
                  Le.copy(at.boundingSphere.center)),
              Le.applyMatrix4(q.matrixWorld).applyMatrix4(V)),
            Array.isArray(pt))
          ) {
            const lt = at.groups;
            for (let yt = 0, bt = lt.length; yt < bt; yt++) {
              const At = lt[yt],
                Ct = pt[At.materialIndex];
              Ct && Ct.visible && M.push(q, at, Ct, we, Le.z, At);
            }
          } else pt.visible && M.push(q, at, pt, we, Le.z, null);
        }
      }
      const et = q.children;
      for (let at = 0, pt = et.length; at < pt; at++) fa(et[at], me, we, Se);
    }
    function Xa(q, me, we, Se) {
      const ge = q.opaque,
        et = q.transmissive,
        at = q.transparent;
      (w.setupLightsView(we),
        ne === !0 && tt.setGlobalState(P.clippingPlanes, we),
        Se && Be.viewport(W.copy(Se)),
        ge.length > 0 && Er(ge, me, we),
        et.length > 0 && Er(et, me, we),
        at.length > 0 && Er(at, me, we),
        Be.buffers.depth.setTest(!0),
        Be.buffers.depth.setMask(!0),
        Be.buffers.color.setMask(!0),
        Be.setPolygonOffset(!1));
    }
    function Ya(q, me, we, Se) {
      if ((we.isScene === !0 ? we.overrideMaterial : null) !== null) return;
      w.state.transmissionRenderTarget[Se.id] === void 0 &&
        (w.state.transmissionRenderTarget[Se.id] = new WebGLRenderTarget(1, 1, {
          generateMipmaps: !0,
          type:
            Pe.has("EXT_color_buffer_half_float") ||
            Pe.has("EXT_color_buffer_float")
              ? HalfFloatType
              : UnsignedByteType,
          minFilter: LinearMipmapLinearFilter,
          samples: 4,
          stencilBuffer: o,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          colorSpace: ColorManagement.workingColorSpace,
        }));
      const et = w.state.transmissionRenderTarget[Se.id],
        at = Se.viewport || W;
      et.setSize(
        at.z * P.transmissionResolutionScale,
        at.w * P.transmissionResolutionScale,
      );
      const pt = P.getRenderTarget(),
        lt = P.getActiveCubeFace(),
        yt = P.getActiveMipmapLevel();
      (P.setRenderTarget(et),
        P.getClearColor(J),
        (se = P.getClearAlpha()),
        se < 1 && P.setClearColor(16777215, 0.5),
        P.clear(),
        Fe && ft.render(we));
      const bt = P.toneMapping;
      P.toneMapping = NoToneMapping;
      const At = Se.viewport;
      if (
        (Se.viewport !== void 0 && (Se.viewport = void 0),
        w.setupLightsView(Se),
        ne === !0 && tt.setGlobalState(P.clippingPlanes, Se),
        Er(q, we, Se),
        Xe.updateMultisampleRenderTarget(et),
        Xe.updateRenderTargetMipmap(et),
        Pe.has("WEBGL_multisampled_render_to_texture") === !1)
      ) {
        let Ct = !1;
        for (let Bt = 0, zt = me.length; Bt < zt; Bt++) {
          const Ut = me[Bt],
            Dt = Ut.object,
            _t = Ut.geometry,
            Ot = Ut.material,
            Tt = Ut.group;
          if (Ot.side === DoubleSide && Dt.layers.test(Se.layers)) {
            const ni = Ot.side;
            ((Ot.side = BackSide),
              (Ot.needsUpdate = !0),
              ja(Dt, we, Se, _t, Ot, Tt),
              (Ot.side = ni),
              (Ot.needsUpdate = !0),
              (Ct = !0));
          }
        }
        Ct === !0 &&
          (Xe.updateMultisampleRenderTarget(et),
          Xe.updateRenderTargetMipmap(et));
      }
      (P.setRenderTarget(pt, lt, yt),
        P.setClearColor(J, se),
        At !== void 0 && (Se.viewport = At),
        (P.toneMapping = bt));
    }
    function Er(q, me, we) {
      const Se = me.isScene === !0 ? me.overrideMaterial : null;
      for (let ge = 0, et = q.length; ge < et; ge++) {
        const at = q[ge],
          pt = at.object,
          lt = at.geometry,
          yt = at.group;
        let bt = at.material;
        (bt.allowOverride === !0 && Se !== null && (bt = Se),
          pt.layers.test(we.layers) && ja(pt, me, we, lt, bt, yt));
      }
    }
    function ja(q, me, we, Se, ge, et) {
      (q.onBeforeRender(P, me, we, Se, ge, et),
        q.modelViewMatrix.multiplyMatrices(
          we.matrixWorldInverse,
          q.matrixWorld,
        ),
        q.normalMatrix.getNormalMatrix(q.modelViewMatrix),
        ge.onBeforeRender(P, me, we, Se, q, et),
        ge.transparent === !0 &&
        ge.side === DoubleSide &&
        ge.forceSinglePass === !1
          ? ((ge.side = BackSide),
            (ge.needsUpdate = !0),
            P.renderBufferDirect(we, me, Se, ge, q, et),
            (ge.side = FrontSide),
            (ge.needsUpdate = !0),
            P.renderBufferDirect(we, me, Se, ge, q, et),
            (ge.side = DoubleSide))
          : P.renderBufferDirect(we, me, Se, ge, q, et),
        q.onAfterRender(P, me, we, Se, ge, et));
    }
    function Tr(q, me, we) {
      me.isScene !== !0 && (me = pe);
      const Se = Y.get(q),
        ge = w.state.lights,
        et = w.state.shadowsArray,
        at = ge.state.version,
        pt = Re.getParameters(q, ge.state, et, me, we),
        lt = Re.getProgramCacheKey(pt);
      let yt = Se.programs;
      ((Se.environment = q.isMeshStandardMaterial ? me.environment : null),
        (Se.fog = me.fog),
        (Se.envMap = (q.isMeshStandardMaterial ? St : vt).get(
          q.envMap || Se.environment,
        )),
        (Se.envMapRotation =
          Se.environment !== null && q.envMap === null
            ? me.environmentRotation
            : q.envMapRotation),
        yt === void 0 &&
          (q.addEventListener("dispose", ke),
          (yt = new Map()),
          (Se.programs = yt)));
      let bt = yt.get(lt);
      if (bt !== void 0) {
        if (Se.currentProgram === bt && Se.lightsStateVersion === at)
          return (Ja(q, pt), bt);
      } else
        ((pt.uniforms = Re.getUniforms(q)),
          q.onBeforeCompile(pt, P),
          (bt = Re.acquireProgram(pt, lt)),
          yt.set(lt, bt),
          (Se.uniforms = pt.uniforms));
      const At = Se.uniforms;
      return (
        ((!q.isShaderMaterial && !q.isRawShaderMaterial) ||
          q.clipping === !0) &&
          (At.clippingPlanes = tt.uniform),
        Ja(q, pt),
        (Se.needsLights = Po(q)),
        (Se.lightsStateVersion = at),
        Se.needsLights &&
          ((At.ambientLightColor.value = ge.state.ambient),
          (At.lightProbe.value = ge.state.probe),
          (At.directionalLights.value = ge.state.directional),
          (At.directionalLightShadows.value = ge.state.directionalShadow),
          (At.spotLights.value = ge.state.spot),
          (At.spotLightShadows.value = ge.state.spotShadow),
          (At.rectAreaLights.value = ge.state.rectArea),
          (At.ltc_1.value = ge.state.rectAreaLTC1),
          (At.ltc_2.value = ge.state.rectAreaLTC2),
          (At.pointLights.value = ge.state.point),
          (At.pointLightShadows.value = ge.state.pointShadow),
          (At.hemisphereLights.value = ge.state.hemi),
          (At.directionalShadowMap.value = ge.state.directionalShadowMap),
          (At.directionalShadowMatrix.value = ge.state.directionalShadowMatrix),
          (At.spotShadowMap.value = ge.state.spotShadowMap),
          (At.spotLightMatrix.value = ge.state.spotLightMatrix),
          (At.spotLightMap.value = ge.state.spotLightMap),
          (At.pointShadowMap.value = ge.state.pointShadowMap),
          (At.pointShadowMatrix.value = ge.state.pointShadowMatrix)),
        (Se.currentProgram = bt),
        (Se.uniformsList = null),
        bt
      );
    }
    function Ka(q) {
      if (q.uniformsList === null) {
        const me = q.currentProgram.getUniforms();
        q.uniformsList = WebGLUniforms.seqWithValue(me.seq, q.uniforms);
      }
      return q.uniformsList;
    }
    function Ja(q, me) {
      const we = Y.get(q);
      ((we.outputColorSpace = me.outputColorSpace),
        (we.batching = me.batching),
        (we.batchingColor = me.batchingColor),
        (we.instancing = me.instancing),
        (we.instancingColor = me.instancingColor),
        (we.instancingMorph = me.instancingMorph),
        (we.skinning = me.skinning),
        (we.morphTargets = me.morphTargets),
        (we.morphNormals = me.morphNormals),
        (we.morphColors = me.morphColors),
        (we.morphTargetsCount = me.morphTargetsCount),
        (we.numClippingPlanes = me.numClippingPlanes),
        (we.numIntersection = me.numClipIntersection),
        (we.vertexAlphas = me.vertexAlphas),
        (we.vertexTangents = me.vertexTangents),
        (we.toneMapping = me.toneMapping));
    }
    function Do(q, me, we, Se, ge) {
      (me.isScene !== !0 && (me = pe), Xe.resetTextureUnits());
      const et = me.fog,
        at = Se.isMeshStandardMaterial ? me.environment : null,
        pt =
          H === null
            ? P.outputColorSpace
            : H.isXRRenderTarget === !0
              ? H.texture.colorSpace
              : LinearSRGBColorSpace,
        lt = (Se.isMeshStandardMaterial ? St : vt).get(Se.envMap || at),
        yt =
          Se.vertexColors === !0 &&
          !!we.attributes.color &&
          we.attributes.color.itemSize === 4,
        bt = !!we.attributes.tangent && (!!Se.normalMap || Se.anisotropy > 0),
        At = !!we.morphAttributes.position,
        Ct = !!we.morphAttributes.normal,
        Bt = !!we.morphAttributes.color;
      let zt = NoToneMapping;
      Se.toneMapped &&
        (H === null || H.isXRRenderTarget === !0) &&
        (zt = P.toneMapping);
      const Ut =
          we.morphAttributes.position ||
          we.morphAttributes.normal ||
          we.morphAttributes.color,
        Dt = Ut !== void 0 ? Ut.length : 0,
        _t = Y.get(Se),
        Ot = w.state.lights;
      if (ne === !0 && (z === !0 || q !== k)) {
        const Jt = q === k && Se.id === F;
        tt.setState(Se, q, Jt);
      }
      let Tt = !1;
      Se.version === _t.__version
        ? ((_t.needsLights && _t.lightsStateVersion !== Ot.state.version) ||
            _t.outputColorSpace !== pt ||
            (ge.isBatchedMesh && _t.batching === !1) ||
            (!ge.isBatchedMesh && _t.batching === !0) ||
            (ge.isBatchedMesh &&
              _t.batchingColor === !0 &&
              ge.colorTexture === null) ||
            (ge.isBatchedMesh &&
              _t.batchingColor === !1 &&
              ge.colorTexture !== null) ||
            (ge.isInstancedMesh && _t.instancing === !1) ||
            (!ge.isInstancedMesh && _t.instancing === !0) ||
            (ge.isSkinnedMesh && _t.skinning === !1) ||
            (!ge.isSkinnedMesh && _t.skinning === !0) ||
            (ge.isInstancedMesh &&
              _t.instancingColor === !0 &&
              ge.instanceColor === null) ||
            (ge.isInstancedMesh &&
              _t.instancingColor === !1 &&
              ge.instanceColor !== null) ||
            (ge.isInstancedMesh &&
              _t.instancingMorph === !0 &&
              ge.morphTexture === null) ||
            (ge.isInstancedMesh &&
              _t.instancingMorph === !1 &&
              ge.morphTexture !== null) ||
            _t.envMap !== lt ||
            (Se.fog === !0 && _t.fog !== et) ||
            (_t.numClippingPlanes !== void 0 &&
              (_t.numClippingPlanes !== tt.numPlanes ||
                _t.numIntersection !== tt.numIntersection)) ||
            _t.vertexAlphas !== yt ||
            _t.vertexTangents !== bt ||
            _t.morphTargets !== At ||
            _t.morphNormals !== Ct ||
            _t.morphColors !== Bt ||
            _t.toneMapping !== zt ||
            _t.morphTargetsCount !== Dt) &&
          (Tt = !0)
        : ((Tt = !0), (_t.__version = Se.version));
      let ni = _t.currentProgram;
      Tt === !0 && (ni = Tr(Se, me, ge));
      let Xn = !1,
        si = !1,
        xs = !1;
      const kt = ni.getUniforms(),
        pi = _t.uniforms;
      if (
        (Be.useProgram(ni.program) && ((Xn = !0), (si = !0), (xs = !0)),
        Se.id !== F && ((F = Se.id), (si = !0)),
        Xn || k !== q)
      ) {
        (Be.buffers.depth.getReversed() &&
          q.reversedDepth !== !0 &&
          ((q._reversedDepth = !0), q.updateProjectionMatrix()),
          kt.setValue(j, "projectionMatrix", q.projectionMatrix),
          kt.setValue(j, "viewMatrix", q.matrixWorldInverse));
        const ti = kt.map.cameraPosition;
        (ti !== void 0 &&
          ti.setValue(j, _e.setFromMatrixPosition(q.matrixWorld)),
          Oe.logarithmicDepthBuffer &&
            kt.setValue(
              j,
              "logDepthBufFC",
              2 / (Math.log(q.far + 1) / Math.LN2),
            ),
          (Se.isMeshPhongMaterial ||
            Se.isMeshToonMaterial ||
            Se.isMeshLambertMaterial ||
            Se.isMeshBasicMaterial ||
            Se.isMeshStandardMaterial ||
            Se.isShaderMaterial) &&
            kt.setValue(j, "isOrthographic", q.isOrthographicCamera === !0),
          k !== q && ((k = q), (si = !0), (xs = !0)));
      }
      if (ge.isSkinnedMesh) {
        (kt.setOptional(j, ge, "bindMatrix"),
          kt.setOptional(j, ge, "bindMatrixInverse"));
        const Jt = ge.skeleton;
        Jt &&
          (Jt.boneTexture === null && Jt.computeBoneTexture(),
          kt.setValue(j, "boneTexture", Jt.boneTexture, Xe));
      }
      ge.isBatchedMesh &&
        (kt.setOptional(j, ge, "batchingTexture"),
        kt.setValue(j, "batchingTexture", ge._matricesTexture, Xe),
        kt.setOptional(j, ge, "batchingIdTexture"),
        kt.setValue(j, "batchingIdTexture", ge._indirectTexture, Xe),
        kt.setOptional(j, ge, "batchingColorTexture"),
        ge._colorsTexture !== null &&
          kt.setValue(j, "batchingColorTexture", ge._colorsTexture, Xe));
      const mi = we.morphAttributes;
      if (
        ((mi.position !== void 0 ||
          mi.normal !== void 0 ||
          mi.color !== void 0) &&
          Ge.update(ge, we, ni),
        (si || _t.receiveShadow !== ge.receiveShadow) &&
          ((_t.receiveShadow = ge.receiveShadow),
          kt.setValue(j, "receiveShadow", ge.receiveShadow)),
        Se.isMeshGouraudMaterial &&
          Se.envMap !== null &&
          ((pi.envMap.value = lt),
          (pi.flipEnvMap.value =
            lt.isCubeTexture && lt.isRenderTargetTexture === !1 ? -1 : 1)),
        Se.isMeshStandardMaterial &&
          Se.envMap === null &&
          me.environment !== null &&
          (pi.envMapIntensity.value = me.environmentIntensity),
        si &&
          (kt.setValue(j, "toneMappingExposure", P.toneMappingExposure),
          _t.needsLights && Ro(pi, xs),
          et && Se.fog === !0 && Ve.refreshFogUniforms(pi, et),
          Ve.refreshMaterialUniforms(
            pi,
            Se,
            ee,
            he,
            w.state.transmissionRenderTarget[q.id],
          ),
          WebGLUniforms.upload(j, Ka(_t), pi, Xe)),
        Se.isShaderMaterial &&
          Se.uniformsNeedUpdate === !0 &&
          (WebGLUniforms.upload(j, Ka(_t), pi, Xe),
          (Se.uniformsNeedUpdate = !1)),
        Se.isSpriteMaterial && kt.setValue(j, "center", ge.center),
        kt.setValue(j, "modelViewMatrix", ge.modelViewMatrix),
        kt.setValue(j, "normalMatrix", ge.normalMatrix),
        kt.setValue(j, "modelMatrix", ge.matrixWorld),
        Se.isShaderMaterial || Se.isRawShaderMaterial)
      ) {
        const Jt = Se.uniformsGroups;
        for (let ti = 0, pa = Jt.length; ti < pa; ti++) {
          const bn = Jt[ti];
          ($e.update(bn, ni), $e.bind(bn, ni));
        }
      }
      return ni;
    }
    function Ro(q, me) {
      ((q.ambientLightColor.needsUpdate = me),
        (q.lightProbe.needsUpdate = me),
        (q.directionalLights.needsUpdate = me),
        (q.directionalLightShadows.needsUpdate = me),
        (q.pointLights.needsUpdate = me),
        (q.pointLightShadows.needsUpdate = me),
        (q.spotLights.needsUpdate = me),
        (q.spotLightShadows.needsUpdate = me),
        (q.rectAreaLights.needsUpdate = me),
        (q.hemisphereLights.needsUpdate = me));
    }
    function Po(q) {
      return (
        q.isMeshLambertMaterial ||
        q.isMeshToonMaterial ||
        q.isMeshPhongMaterial ||
        q.isMeshStandardMaterial ||
        q.isShadowMaterial ||
        (q.isShaderMaterial && q.lights === !0)
      );
    }
    ((this.getActiveCubeFace = function () {
      return O;
    }),
      (this.getActiveMipmapLevel = function () {
        return N;
      }),
      (this.getRenderTarget = function () {
        return H;
      }),
      (this.setRenderTargetTextures = function (q, me, we) {
        const Se = Y.get(q);
        ((Se.__autoAllocateDepthBuffer = q.resolveDepthBuffer === !1),
          Se.__autoAllocateDepthBuffer === !1 && (Se.__useRenderToTexture = !1),
          (Y.get(q.texture).__webglTexture = me),
          (Y.get(q.depthTexture).__webglTexture = Se.__autoAllocateDepthBuffer
            ? void 0
            : we),
          (Se.__hasExternalTextures = !0));
      }),
      (this.setRenderTargetFramebuffer = function (q, me) {
        const we = Y.get(q);
        ((we.__webglFramebuffer = me),
          (we.__useDefaultFramebuffer = me === void 0));
      }));
    const Lo = j.createFramebuffer();
    ((this.setRenderTarget = function (q, me = 0, we = 0) {
      ((H = q), (O = me), (N = we));
      let Se = !0,
        ge = null,
        et = !1,
        at = !1;
      if (q) {
        const lt = Y.get(q);
        if (lt.__useDefaultFramebuffer !== void 0)
          (Be.bindFramebuffer(j.FRAMEBUFFER, null), (Se = !1));
        else if (lt.__webglFramebuffer === void 0) Xe.setupRenderTarget(q);
        else if (lt.__hasExternalTextures)
          Xe.rebindTextures(
            q,
            Y.get(q.texture).__webglTexture,
            Y.get(q.depthTexture).__webglTexture,
          );
        else if (q.depthBuffer) {
          const At = q.depthTexture;
          if (lt.__boundDepthTexture !== At) {
            if (
              At !== null &&
              Y.has(At) &&
              (q.width !== At.image.width || q.height !== At.image.height)
            )
              throw new Error(
                "WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.",
              );
            Xe.setupDepthRenderbuffer(q);
          }
        }
        const yt = q.texture;
        (yt.isData3DTexture ||
          yt.isDataArrayTexture ||
          yt.isCompressedArrayTexture) &&
          (at = !0);
        const bt = Y.get(q).__webglFramebuffer;
        (q.isWebGLCubeRenderTarget
          ? (Array.isArray(bt[me]) ? (ge = bt[me][we]) : (ge = bt[me]),
            (et = !0))
          : q.samples > 0 && Xe.useMultisampledRTT(q) === !1
            ? (ge = Y.get(q).__webglMultisampledFramebuffer)
            : Array.isArray(bt)
              ? (ge = bt[we])
              : (ge = bt),
          W.copy(q.viewport),
          $.copy(q.scissor),
          (Z = q.scissorTest));
      } else
        (W.copy(Ue).multiplyScalar(ee).floor(),
          $.copy(nt).multiplyScalar(ee).floor(),
          (Z = mt));
      if (
        (we !== 0 && (ge = Lo),
        Be.bindFramebuffer(j.FRAMEBUFFER, ge) && Se && Be.drawBuffers(q, ge),
        Be.viewport(W),
        Be.scissor($),
        Be.setScissorTest(Z),
        et)
      ) {
        const lt = Y.get(q.texture);
        j.framebufferTexture2D(
          j.FRAMEBUFFER,
          j.COLOR_ATTACHMENT0,
          j.TEXTURE_CUBE_MAP_POSITIVE_X + me,
          lt.__webglTexture,
          we,
        );
      } else if (at) {
        const lt = me;
        for (let yt = 0; yt < q.textures.length; yt++) {
          const bt = Y.get(q.textures[yt]);
          j.framebufferTextureLayer(
            j.FRAMEBUFFER,
            j.COLOR_ATTACHMENT0 + yt,
            bt.__webglTexture,
            we,
            lt,
          );
        }
      } else if (q !== null && we !== 0) {
        const lt = Y.get(q.texture);
        j.framebufferTexture2D(
          j.FRAMEBUFFER,
          j.COLOR_ATTACHMENT0,
          j.TEXTURE_2D,
          lt.__webglTexture,
          we,
        );
      }
      F = -1;
    }),
      (this.readRenderTargetPixels = function (
        q,
        me,
        we,
        Se,
        ge,
        et,
        at,
        pt = 0,
      ) {
        if (!(q && q.isWebGLRenderTarget)) {
          console.error(
            "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
          );
          return;
        }
        let lt = Y.get(q).__webglFramebuffer;
        if ((q.isWebGLCubeRenderTarget && at !== void 0 && (lt = lt[at]), lt)) {
          Be.bindFramebuffer(j.FRAMEBUFFER, lt);
          try {
            const yt = q.textures[pt],
              bt = yt.format,
              At = yt.type;
            if (!Oe.textureFormatReadable(bt)) {
              console.error(
                "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.",
              );
              return;
            }
            if (!Oe.textureTypeReadable(At)) {
              console.error(
                "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.",
              );
              return;
            }
            me >= 0 &&
              me <= q.width - Se &&
              we >= 0 &&
              we <= q.height - ge &&
              (q.textures.length > 1 && j.readBuffer(j.COLOR_ATTACHMENT0 + pt),
              j.readPixels(me, we, Se, ge, be.convert(bt), be.convert(At), et));
          } finally {
            const yt = H !== null ? Y.get(H).__webglFramebuffer : null;
            Be.bindFramebuffer(j.FRAMEBUFFER, yt);
          }
        }
      }),
      (this.readRenderTargetPixelsAsync = async function (
        q,
        me,
        we,
        Se,
        ge,
        et,
        at,
        pt = 0,
      ) {
        if (!(q && q.isWebGLRenderTarget))
          throw new Error(
            "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
          );
        let lt = Y.get(q).__webglFramebuffer;
        if ((q.isWebGLCubeRenderTarget && at !== void 0 && (lt = lt[at]), lt))
          if (me >= 0 && me <= q.width - Se && we >= 0 && we <= q.height - ge) {
            Be.bindFramebuffer(j.FRAMEBUFFER, lt);
            const yt = q.textures[pt],
              bt = yt.format,
              At = yt.type;
            if (!Oe.textureFormatReadable(bt))
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.",
              );
            if (!Oe.textureTypeReadable(At))
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.",
              );
            const Ct = j.createBuffer();
            (j.bindBuffer(j.PIXEL_PACK_BUFFER, Ct),
              j.bufferData(j.PIXEL_PACK_BUFFER, et.byteLength, j.STREAM_READ),
              q.textures.length > 1 && j.readBuffer(j.COLOR_ATTACHMENT0 + pt),
              j.readPixels(me, we, Se, ge, be.convert(bt), be.convert(At), 0));
            const Bt = H !== null ? Y.get(H).__webglFramebuffer : null;
            Be.bindFramebuffer(j.FRAMEBUFFER, Bt);
            const zt = j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE, 0);
            return (
              j.flush(),
              await probeAsync(j, zt, 4),
              j.bindBuffer(j.PIXEL_PACK_BUFFER, Ct),
              j.getBufferSubData(j.PIXEL_PACK_BUFFER, 0, et),
              j.deleteBuffer(Ct),
              j.deleteSync(zt),
              et
            );
          } else
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.",
            );
      }),
      (this.copyFramebufferToTexture = function (q, me = null, we = 0) {
        const Se = Math.pow(2, -we),
          ge = Math.floor(q.image.width * Se),
          et = Math.floor(q.image.height * Se),
          at = me !== null ? me.x : 0,
          pt = me !== null ? me.y : 0;
        (Xe.setTexture2D(q, 0),
          j.copyTexSubImage2D(j.TEXTURE_2D, we, 0, 0, at, pt, ge, et),
          Be.unbindTexture());
      }));
    const Uo = j.createFramebuffer(),
      Fo = j.createFramebuffer();
    ((this.copyTextureToTexture = function (
      q,
      me,
      we = null,
      Se = null,
      ge = 0,
      et = null,
    ) {
      et === null &&
        (ge !== 0
          ? (warnOnce(
              "WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.",
            ),
            (et = ge),
            (ge = 0))
          : (et = 0));
      let at, pt, lt, yt, bt, At, Ct, Bt, zt;
      const Ut = q.isCompressedTexture ? q.mipmaps[et] : q.image;
      if (we !== null)
        ((at = we.max.x - we.min.x),
          (pt = we.max.y - we.min.y),
          (lt = we.isBox3 ? we.max.z - we.min.z : 1),
          (yt = we.min.x),
          (bt = we.min.y),
          (At = we.isBox3 ? we.min.z : 0));
      else {
        const mi = Math.pow(2, -ge);
        ((at = Math.floor(Ut.width * mi)),
          (pt = Math.floor(Ut.height * mi)),
          q.isDataArrayTexture
            ? (lt = Ut.depth)
            : q.isData3DTexture
              ? (lt = Math.floor(Ut.depth * mi))
              : (lt = 1),
          (yt = 0),
          (bt = 0),
          (At = 0));
      }
      Se !== null
        ? ((Ct = Se.x), (Bt = Se.y), (zt = Se.z))
        : ((Ct = 0), (Bt = 0), (zt = 0));
      const Dt = be.convert(me.format),
        _t = be.convert(me.type);
      let Ot;
      (me.isData3DTexture
        ? (Xe.setTexture3D(me, 0), (Ot = j.TEXTURE_3D))
        : me.isDataArrayTexture || me.isCompressedArrayTexture
          ? (Xe.setTexture2DArray(me, 0), (Ot = j.TEXTURE_2D_ARRAY))
          : (Xe.setTexture2D(me, 0), (Ot = j.TEXTURE_2D)),
        j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL, me.flipY),
        j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL, me.premultiplyAlpha),
        j.pixelStorei(j.UNPACK_ALIGNMENT, me.unpackAlignment));
      const Tt = j.getParameter(j.UNPACK_ROW_LENGTH),
        ni = j.getParameter(j.UNPACK_IMAGE_HEIGHT),
        Xn = j.getParameter(j.UNPACK_SKIP_PIXELS),
        si = j.getParameter(j.UNPACK_SKIP_ROWS),
        xs = j.getParameter(j.UNPACK_SKIP_IMAGES);
      (j.pixelStorei(j.UNPACK_ROW_LENGTH, Ut.width),
        j.pixelStorei(j.UNPACK_IMAGE_HEIGHT, Ut.height),
        j.pixelStorei(j.UNPACK_SKIP_PIXELS, yt),
        j.pixelStorei(j.UNPACK_SKIP_ROWS, bt),
        j.pixelStorei(j.UNPACK_SKIP_IMAGES, At));
      const kt = q.isDataArrayTexture || q.isData3DTexture,
        pi = me.isDataArrayTexture || me.isData3DTexture;
      if (q.isDepthTexture) {
        const mi = Y.get(q),
          Jt = Y.get(me),
          ti = Y.get(mi.__renderTarget),
          pa = Y.get(Jt.__renderTarget);
        (Be.bindFramebuffer(j.READ_FRAMEBUFFER, ti.__webglFramebuffer),
          Be.bindFramebuffer(j.DRAW_FRAMEBUFFER, pa.__webglFramebuffer));
        for (let bn = 0; bn < lt; bn++)
          (kt &&
            (j.framebufferTextureLayer(
              j.READ_FRAMEBUFFER,
              j.COLOR_ATTACHMENT0,
              Y.get(q).__webglTexture,
              ge,
              At + bn,
            ),
            j.framebufferTextureLayer(
              j.DRAW_FRAMEBUFFER,
              j.COLOR_ATTACHMENT0,
              Y.get(me).__webglTexture,
              et,
              zt + bn,
            )),
            j.blitFramebuffer(
              yt,
              bt,
              at,
              pt,
              Ct,
              Bt,
              at,
              pt,
              j.DEPTH_BUFFER_BIT,
              j.NEAREST,
            ));
        (Be.bindFramebuffer(j.READ_FRAMEBUFFER, null),
          Be.bindFramebuffer(j.DRAW_FRAMEBUFFER, null));
      } else if (ge !== 0 || q.isRenderTargetTexture || Y.has(q)) {
        const mi = Y.get(q),
          Jt = Y.get(me);
        (Be.bindFramebuffer(j.READ_FRAMEBUFFER, Uo),
          Be.bindFramebuffer(j.DRAW_FRAMEBUFFER, Fo));
        for (let ti = 0; ti < lt; ti++)
          (kt
            ? j.framebufferTextureLayer(
                j.READ_FRAMEBUFFER,
                j.COLOR_ATTACHMENT0,
                mi.__webglTexture,
                ge,
                At + ti,
              )
            : j.framebufferTexture2D(
                j.READ_FRAMEBUFFER,
                j.COLOR_ATTACHMENT0,
                j.TEXTURE_2D,
                mi.__webglTexture,
                ge,
              ),
            pi
              ? j.framebufferTextureLayer(
                  j.DRAW_FRAMEBUFFER,
                  j.COLOR_ATTACHMENT0,
                  Jt.__webglTexture,
                  et,
                  zt + ti,
                )
              : j.framebufferTexture2D(
                  j.DRAW_FRAMEBUFFER,
                  j.COLOR_ATTACHMENT0,
                  j.TEXTURE_2D,
                  Jt.__webglTexture,
                  et,
                ),
            ge !== 0
              ? j.blitFramebuffer(
                  yt,
                  bt,
                  at,
                  pt,
                  Ct,
                  Bt,
                  at,
                  pt,
                  j.COLOR_BUFFER_BIT,
                  j.NEAREST,
                )
              : pi
                ? j.copyTexSubImage3D(Ot, et, Ct, Bt, zt + ti, yt, bt, at, pt)
                : j.copyTexSubImage2D(Ot, et, Ct, Bt, yt, bt, at, pt));
        (Be.bindFramebuffer(j.READ_FRAMEBUFFER, null),
          Be.bindFramebuffer(j.DRAW_FRAMEBUFFER, null));
      } else
        pi
          ? q.isDataTexture || q.isData3DTexture
            ? j.texSubImage3D(Ot, et, Ct, Bt, zt, at, pt, lt, Dt, _t, Ut.data)
            : me.isCompressedArrayTexture
              ? j.compressedTexSubImage3D(
                  Ot,
                  et,
                  Ct,
                  Bt,
                  zt,
                  at,
                  pt,
                  lt,
                  Dt,
                  Ut.data,
                )
              : j.texSubImage3D(Ot, et, Ct, Bt, zt, at, pt, lt, Dt, _t, Ut)
          : q.isDataTexture
            ? j.texSubImage2D(j.TEXTURE_2D, et, Ct, Bt, at, pt, Dt, _t, Ut.data)
            : q.isCompressedTexture
              ? j.compressedTexSubImage2D(
                  j.TEXTURE_2D,
                  et,
                  Ct,
                  Bt,
                  Ut.width,
                  Ut.height,
                  Dt,
                  Ut.data,
                )
              : j.texSubImage2D(j.TEXTURE_2D, et, Ct, Bt, at, pt, Dt, _t, Ut);
      (j.pixelStorei(j.UNPACK_ROW_LENGTH, Tt),
        j.pixelStorei(j.UNPACK_IMAGE_HEIGHT, ni),
        j.pixelStorei(j.UNPACK_SKIP_PIXELS, Xn),
        j.pixelStorei(j.UNPACK_SKIP_ROWS, si),
        j.pixelStorei(j.UNPACK_SKIP_IMAGES, xs),
        et === 0 && me.generateMipmaps && j.generateMipmap(Ot),
        Be.unbindTexture());
    }),
      (this.initRenderTarget = function (q) {
        Y.get(q).__webglFramebuffer === void 0 && Xe.setupRenderTarget(q);
      }),
      (this.initTexture = function (q) {
        (q.isCubeTexture
          ? Xe.setTextureCube(q, 0)
          : q.isData3DTexture
            ? Xe.setTexture3D(q, 0)
            : q.isDataArrayTexture || q.isCompressedArrayTexture
              ? Xe.setTexture2DArray(q, 0)
              : Xe.setTexture2D(q, 0),
          Be.unbindTexture());
      }),
      (this.resetState = function () {
        ((O = 0), (N = 0), (H = null), Be.reset(), Ce.reset());
      }),
      typeof __THREE_DEVTOOLS__ < "u" &&
        __THREE_DEVTOOLS__.dispatchEvent(
          new CustomEvent("observe", { detail: this }),
        ));
  }
  get coordinateSystem() {
    return WebGLCoordinateSystem;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    const i = this.getContext();
    ((i.drawingBufferColorSpace =
      ColorManagement._getDrawingBufferColorSpace(e)),
      (i.unpackColorSpace = ColorManagement._getUnpackColorSpace()));
  }
}
var commonjsGlobal =
  typeof globalThis < "u"
    ? globalThis
    : typeof window < "u"
      ? window
      : typeof global < "u"
        ? global
        : typeof self < "u"
          ? self
          : {};
function getDefaultExportFromCjs(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default")
    ? r.default
    : r;
}
var eventemitter3 = { exports: {} },
  hasRequiredEventemitter3;

export { ACESFilmicToneMapping, AddEquation, AddOperation, AdditiveAnimationBlendMode, AdditiveBlending, AgXToneMapping, AlphaFormat, AlwaysCompare, AlwaysDepth, AlwaysStencilFunc, AnimationAction, AnimationClip, AnimationMixer, ArcCurve, ArrayCamera, AttachedBindMode, Audio, AudioContext, AudioListener, BackSide, BasicDepthPacking, BatchedMesh, Bone, BooleanKeyframeTrack, Box2, Box3, BoxGeometry, BufferAttribute, BufferGeometry, BufferGeometryLoader, ByteType, COMPLETION_STATUS_KHR, Cache, Camera, CatmullRom, CatmullRomCurve3, CineonToneMapping, ClampToEdgeWrapping, Clock, Color, ColorKeyframeTrack, ColorManagement, Composite, CompressedArrayTexture, CompressedCubeTexture, CompressedTexture, ConstantAlphaFactor, ConstantColorFactor, CubeCamera, CubeReflectionMapping, CubeRefractionMapping, CubeTexture, CubeUVReflectionMapping, CubicBezier, CubicBezierCurve, CubicBezierCurve3, CubicBezierP0, CubicBezierP1, CubicBezierP2, CubicBezierP3, CubicInterpolant, CubicPoly, CullFaceBack, CullFaceFront, CullFaceNone, Curve, CurvePath, Curves, CustomBlending, CustomToneMapping, DEG2RAD, Data3DTexture, DataArrayTexture, DataTexture, DefaultLoadingManager, DepthFormat, DepthStencilFormat, DepthTexture, DetachedBindMode, DirectionalLight, DirectionalLightShadow, DiscreteInterpolant, DoubleSide, DstAlphaFactor, DstColorFactor, DynamicDrawUsage, EXTRA_LOD_SIGMA, Earcut, EllipseCurve, EqualCompare, EqualDepth, EquirectangularReflectionMapping, EquirectangularRefractionMapping, Euler, EventDispatcher, ExternalTexture, FileLoader, Float32BufferAttribute, FloatType, FrontSide, Frustum, FrustumArray, GLSL3, GreaterCompare, GreaterDepth, GreaterEqualCompare, GreaterEqualDepth, Group, HalfFloatType, HttpError, INV_PHI, ImageBitmapLoader, ImageLoader, ImageUtils, InstancedBufferAttribute, InstancedBufferGeometry, InstancedMesh, IntType, InterleavedBuffer, InterleavedBufferAttribute, Interpolant, InterpolateDiscrete, InterpolateLinear, InterpolateSmooth, KeepStencilOp, KeyframeTrack, LINEAR_REC709_TO_XYZ, LOD_MIN, Layers, LessCompare, LessDepth, LessEqualCompare, LessEqualDepth, Light, LightShadow, Line, Line3, LineBasicMaterial, LineCurve, LineCurve3, LineLoop, LineSegments, LinearFilter, LinearInterpolant, LinearMipmapLinearFilter, LinearMipmapNearestFilter, LinearSRGBColorSpace, LinearToSRGB, LinearToneMapping, LinearTransfer, Loader$1, LoaderUtils, LoadingManager, LoopOnce, LoopPingPong, LoopRepeat, MAX_SAMPLES, Material, MathUtils, Matrix3, Matrix4, MaxEquation, Mesh, MeshBasicMaterial, MeshDepthMaterial, MeshDistanceMaterial, MeshNormalMaterial, MeshPhysicalMaterial, MeshStandardMaterial, MinEquation, MirroredRepeatWrapping, MixOperation, MultiDrawRenderList, MultiplyBlending, MultiplyOperation, NearestFilter, NearestMipmapLinearFilter, NearestMipmapNearestFilter, NeutralToneMapping, NeverCompare, NeverDepth, NoBlending, NoColorSpace, NoToneMapping, NormalAnimationBlendMode, NormalBlending, NotEqualCompare, NotEqualDepth, NumberKeyframeTrack, Object3D, ObjectSpaceNormalMap, OneFactor, OneMinusConstantAlphaFactor, OneMinusConstantColorFactor, OneMinusDstAlphaFactor, OneMinusDstColorFactor, OneMinusSrcAlphaFactor, OneMinusSrcColorFactor, OrthographicCamera, PCFShadowMap, PCFSoftShadowMap, PHI, PMREMGenerator, Path, PerspectiveCamera, Plane, PlaneGeometry, PointLight, PointLightShadow, Points, PointsMaterial, PositionalAudio, PropertyBinding, PropertyMixer, PureArrayUniform, QuadraticBezier, QuadraticBezierCurve, QuadraticBezierCurve3, QuadraticBezierP0, QuadraticBezierP1, QuadraticBezierP2, Quaternion, QuaternionKeyframeTrack, QuaternionLinearInterpolant, RAD2DEG, RED_GREEN_RGTC2_Format, RED_RGTC1_Format, REVISION, RGBADepthPacking, RGBAFormat, RGBAIntegerFormat, RGBA_ASTC_10x10_Format, RGBA_ASTC_10x5_Format, RGBA_ASTC_10x6_Format, RGBA_ASTC_10x8_Format, RGBA_ASTC_12x10_Format, RGBA_ASTC_12x12_Format, RGBA_ASTC_4x4_Format, RGBA_ASTC_5x4_Format, RGBA_ASTC_5x5_Format, RGBA_ASTC_6x5_Format, RGBA_ASTC_6x6_Format, RGBA_ASTC_8x5_Format, RGBA_ASTC_8x6_Format, RGBA_ASTC_8x8_Format, RGBA_BPTC_Format, RGBA_ETC2_EAC_Format, RGBA_PVRTC_2BPPV1_Format, RGBA_PVRTC_4BPPV1_Format, RGBA_S3TC_DXT1_Format, RGBA_S3TC_DXT3_Format, RGBA_S3TC_DXT5_Format, RGBFormat, RGB_BPTC_SIGNED_Format, RGB_BPTC_UNSIGNED_Format, RGB_ETC1_Format, RGB_ETC2_Format, RGB_PVRTC_2BPPV1_Format, RGB_PVRTC_4BPPV1_Format, RGB_S3TC_DXT1_Format, RGFormat, RGIntegerFormat, Ray, Raycaster, RePathPart, RedFormat, RedIntegerFormat, ReinhardToneMapping, RenderTarget, RepeatWrapping, ReverseSubtractEquation, SIGNED_RED_GREEN_RGTC2_Format, SIGNED_RED_RGTC1_Format, SRGBColorSpace, SRGBToLinear, SRGBTransfer, Scene, ShaderChunk, ShaderLib, ShaderMaterial, ShadowUniformsCache, Shape, ShapePath, ShapeUtils, ShortType, SingleUniform, Skeleton, SkinnedMesh, Source, Sphere, SphereGeometry, Spherical, SplineCurve, SpotLight, SpotLightShadow, SrcAlphaFactor, SrcAlphaSaturateFactor, SrcColorFactor, StaticDrawUsage, StringKeyframeTrack, StructuredUniform, SubtractEquation, SubtractiveBlending, TYPED_ARRAYS, TangentSpaceNormalMap, Texture, TextureLoader, Triangle, TriangleFanDrawMode, TriangleStripDrawMode, TrianglesDrawMode, UVMapping, Uint16BufferAttribute, Uint32BufferAttribute, Uniform, UniformsCache, UniformsGroup, UniformsLib, UniformsUtils, UnsignedByteType, UnsignedInt101111Type, UnsignedInt248Type, UnsignedInt5999Type, UnsignedIntType, UnsignedShort4444Type, UnsignedShort5551Type, UnsignedShortType, VSMShadowMap, Vector2, Vector3, Vector4, VectorKeyframeTrack, VideoTexture, WebGLAnimation, WebGLAttributes, WebGLBackground, WebGLBindingStates, WebGLBufferRenderer, WebGLCapabilities, WebGLClipping, WebGLCoordinateSystem, WebGLCubeMaps, WebGLCubeRenderTarget, WebGLCubeUVMaps, WebGLExtensions, WebGLGeometries, WebGLIndexedBufferRenderer, WebGLInfo, WebGLLights, WebGLMaterials, WebGLMorphtargets, WebGLObjects, WebGLProgram, WebGLPrograms, WebGLProperties, WebGLRenderList, WebGLRenderLists, WebGLRenderState, WebGLRenderStates, WebGLRenderTarget, WebGLRenderer, WebGLShader, WebGLShaderCache, WebGLShaderStage, WebGLShadowMap, WebGLState, WebGLTextures, WebGLUniforms, WebGLUniformsGroups, WebGLUtils, WebGPUCoordinateSystem, WebXRController, WebXRDepthSensing, WebXRManager, WrapAroundEnding, XYZ_TO_LINEAR_REC709, ZeroCurvatureEnding, ZeroFactor, ZeroSlopeEnding, _RESERVED_CHARS_RE, _addedEvent, _axisDirections, _basePosition, _batchIntersects$1, _box$1, _box$2, _box$3, _box$4, _box3, _boxMorphTargets, _c1, _c2, _cache, _canvas, _center, _childaddedEvent, _childremovedEvent, _clearColor$1, _color, _colorKeywords, _context, _controlInterpolantsResultBuffer, _createPlanes, _createRenderTarget, _d1, _d2, _defaultSpriteCenter, _diff, _directoryRe, _e1, _e1$1, _edge1, _edge2, _end, _errorMap, _extents, _f0, _f1, _f2, _flatCamera, _forward$1, _forward$2, _frustum$1, _frustum$2, _frustumArray, _getBlurShader, _getCommonVertexShader, _getCubemapMaterial, _getEquirectMaterial, _hslA, _hslB, _id, _id$1, _id$2, _id$3, _identity, _identityMatrix$1, _instanceIntersects, _instanceLocalMatrix, _instanceWorldMatrix, _intersectPointOnRay, _intersectPointOnSegment, _intersectionPoint$1, _intersectionPointWorld, _inverseMatrix, _inverseMatrix$1, _inverseMatrix$2, _inverseMatrix$3, _lightPositionWorld, _lightPositionWorld$1, _loading, _lookTarget, _lookTarget$1, _lut, _m0$5, _m1, _m1$1, _m1$1$1, _m1$2, _m1$3, _m3, _materialId, _matrix$1, _matrix$2, _matrix$3, _matrix4, _maxTarget, _mesh$1, _mesh$2, _minTarget, _morphA, _moveEvent, _nodeRe, _normal$1, _normalMatrix, _obj$2, _object3DId, _objectRe, _occlusion_fragment, _occlusion_vertex, _offset, _offsetMatrix, _oldActiveCubeFace, _oldActiveMipmapLevel, _oldTarget, _oldXrEnabled, _one, _orientation, _origin, _points, _position, _position$1, _position$2, _position$3, _projScreenMatrix, _projScreenMatrix$1, _projScreenMatrix$2, _propertyRe, _q1$2, _quaternion$1, _quaternion$2, _quaternion$3, _quaternion$4, _quaternion$5, _r, _ray, _ray$1, _ray$2, _ray$3, _removedEvent, _renderList, _reservedRe, _rgb, _scale, _scale$1, _scale$2, _seed, _segCenter, _segDir, _setViewport, _skinIndex, _skinWeight, _sourceId, _sphere$1, _sphere$2, _sphere$3, _sphere$4, _sphere$5, _sphere$6, _sphere$7, _sphereHitAt, _start, _startEnd, _startP, _supportedObjectNames, _target, _temp, _tempA, _tempVec3, _testAxis, _textureId, _trackRe, _triangleNormal, _up$1, _v0$1$1, _v0$2$1, _v0$m, _v1$3$1, _v1$4$1, _v1$5$1, _v1$6$1, _v1$7$1, _v2$2$1, _v2$3$1, _v2$4$1, _v3$1, _v3$2, _v40, _v41, _v42, _vA$1, _vB$1, _vC$1, _vEnd, _vStart, _vab, _vac, _vap, _vbc, _vbp, _vcp, _vector$4, _vector$5, _vector$6, _vector$7, _vector$8, _vector$9, _vector$a, _vector$b, _vector$c, _vector1, _vector2, _vector2$1, _vector3, _vertex, _whiteColor, _wordChar, _wordCharOrDot, _x, _xAxis, _y, _yAxis, _z, _zAxis, _zero, addContour, addUniform, allocTexUnits, alphahash_fragment, alphahash_pars_fragment, alphamap_fragment, alphamap_pars_fragment, alphatest_fragment, alphatest_pars_fragment, aomap_fragment, aomap_pars_fragment, area, arrayCacheF32, arrayCacheI32, arrayNeedsUint32, arraysEqual, ascIdSort, ascSort, aspect, batching_pars_vertex, batching_vertex, begin_vertex, beginnormal_vertex, bsdfs, bumpmap_pars_fragment, ceilPowerOfTwo, checkGeometryIntersection, checkIntersection$1, checkIntersection$2, clamp, clearcoat_normal_fragment_begin, clearcoat_normal_fragment_maps, clearcoat_pars_fragment, clipping_planes_fragment, clipping_planes_pars_fragment, clipping_planes_pars_vertex, clipping_planes_vertex, cloneUniforms, cloneUniformsGroups, color_fragment, color_pars_fragment, color_pars_vertex, color_vertex, colorspace_fragment, colorspace_pars_fragment, common, commonjsGlobal, compareXYSlope, convertArray, copyArray, copyArrayContents, copyAttributeData, createCanvasElement, createColorManagement, createElementNS, createNode, cube_uv_reflection_fragment, cureLocalIntersections, damp, default_fragment, default_vertex, defaultnormal_vertex, degToRad, denormalize, displacementmap_pars_vertex, displacementmap_vertex, dithering_fragment, dithering_pars_fragment, earcut, earcutLinked, eliminateHole, eliminateHoles, emissivemap_fragment, emissivemap_pars_fragment, empty3dTexture, emptyArrayTexture, emptyCubeTexture, emptyShadowTexture, emptyTexture, envmap_common_pars_fragment, envmap_fragment, envmap_pars_fragment, envmap_pars_vertex, envmap_physical_pars_fragment, envmap_vertex, equals, euclideanModulo, eventemitter3, fetchAttributeLocations, filterEmptyLine, filterPoints, findHoleBridge, flatten, flattenJSON, floorPowerOfTwo, fog_fragment, fog_pars_fragment, fog_pars_vertex, fog_vertex, fov, fragment$1, fragment$2, fragment$3, fragment$4, fragment$5, fragment$6, fragment$7, fragment$8, fragment$9, fragment$a, fragment$b, fragment$c, fragment$d, fragment$e, fragment$f, fragment$g, fragment$h, fragment$i, generateCubeUVSize, generateDefines, generateEnvMapBlendingDefine, generateEnvMapModeDefine, generateEnvMapTypeDefine, generatePrecision, generateShadowMapTypeDefine, generateUUID, generateVertexExtensions, getByteLength, getDefaultExportFromCjs, getEncodingComponents, getKeyframeOrder, getLeftmost, getLuminanceFunction, getPureArraySetter, getShaderErrors, getSingularSetter, getTexelEncodingFunction, getTextureTypeByteLength, getToneMappingFunction, getTrackTypeForValueTypeName, getTypedArray, getUnlitUniformColorSpace, gradientmap_pars_fragment, handleSource, hasRequiredEventemitter3, hue2rgb, includePattern, includeReplacer, indexCurve, insertNode, intersect, intersects, intersectsPolygon, inverseLerp, iridescence_fragment, iridescence_pars_fragment, isEar, isEarHashed, isPowerOfTwo, isTypedArray, isValidDiagonal, lerp, lightmap_pars_fragment, lights_fragment_begin, lights_fragment_end, lights_fragment_maps, lights_lambert_fragment, lights_lambert_pars_fragment, lights_pars_begin, lights_phong_fragment, lights_phong_pars_fragment, lights_physical_fragment, lights_physical_pars_fragment, lights_toon_fragment, lights_toon_pars_fragment, linkedList, loading, locallyInside, logdepthbuf_fragment, logdepthbuf_pars_fragment, logdepthbuf_pars_vertex, logdepthbuf_vertex, loopReplacer, mapLinear, map_fragment, map_pars_fragment, map_particle_fragment, map_particle_pars_fragment, mat2array, mat3array, mat4array, mergeUniforms, metalnessmap_fragment, metalnessmap_pars_fragment, middleInside, morphcolor_vertex, morphinstance_vertex, morphnormal_vertex, morphtarget_pars_vertex, morphtarget_vertex, nextVersion, normal_fragment_begin, normal_fragment_maps, normal_pars_fragment, normal_pars_vertex, normal_vertex, normalize, normalmap_pars_fragment, onSegment, opaque_fragment, packing, painterSortStable, parseKeyframeTrack, parseUniform, pingpong, pointInTriangle, pointInTriangleExceptFirst, premultiplied_alpha_fragment, probeAsync, programIdCount, project_vertex, px, py, pz, radToDeg, randFloat, randFloatSpread, randInt, removeDupEndPts, removeNode, replaceClippingPlaneNums, replaceLightNums, resolveIncludes, reversePainterSortStable, reversedFuncs, roughnessmap_fragment, roughnessmap_pars_fragment, satForAxes, sectorContainsSector, seededRandom, serializeImage, setQuaternionFromProperEuler, setValueM2, setValueM2Array, setValueM3, setValueM3Array, setValueM4, setValueM4Array, setValueT1, setValueT1Array, setValueT2DArray1, setValueT2DArrayArray, setValueT3D1, setValueT3DArray, setValueT6, setValueT6Array, setValueV1f, setValueV1fArray, setValueV1i, setValueV1iArray, setValueV1ui, setValueV1uiArray, setValueV2f, setValueV2fArray, setValueV2i, setValueV2iArray, setValueV2ui, setValueV2uiArray, setValueV3f, setValueV3fArray, setValueV3i, setValueV3iArray, setValueV3ui, setValueV3uiArray, setValueV4f, setValueV4fArray, setValueV4i, setValueV4iArray, setValueV4ui, setValueV4uiArray, shaderChunkMap, shadowCastingAndTexturingLightsFirst, shadowmap_pars_fragment, shadowmap_pars_vertex, shadowmap_vertex, shadowmask_pars_fragment, sign, signedArea, skinbase_vertex, skinning_pars_vertex, skinning_vertex, skinnormal_vertex, smootherstep, smoothstep, sortLinked, sortOpaque, sortTransparent, sortedArray, specularmap_fragment, specularmap_pars_fragment, splitEarcut, splitPolygon, testPoint, tmp, tonemapping_fragment, tonemapping_pars_fragment, transmission_fragment, transmission_pars_fragment, unrollLoopPattern, unrollLoops, uv_pars_fragment, uv_pars_vertex, uv_vertex, vertex$1, vertex$2, vertex$3, vertex$4, vertex$5, vertex$6, vertex$7, vertex$8, vertex$9, vertex$a, vertex$b, vertex$c, vertex$d, vertex$e, vertex$f, vertex$g, vertex$h, vertex$i, warnOnce, worldpos_vertex, zOrder };

export function set_hasRequiredEventemitter3(v) { hasRequiredEventemitter3 = v; }
