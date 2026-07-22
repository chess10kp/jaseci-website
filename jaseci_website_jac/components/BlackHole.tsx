"use client";

import { useEffect, useRef, useState } from "react";

/* ───────────────────────────────────────────────
   Raw WebGL2 black hole — no `three` dependency.

   Same visual as before: warm accretion disc, 6000 swirling particles, 1500
   starfield stars, and a 3-pass gravitational-lensing composite with RGB-shift
   chromatic aberration.  The exact GLSL shaders are reused (RawShaderMaterial →
   bare WebGL2 `#version 300 es`).  Matrix math (perspective, lookAt, billboard,
   projection/unproject) is hand-rolled inline (~150 lines of well-known
   formulas).  Geometry buffers (disc annulus, particles, stars, quads) are
   generated once at init to match the three.js CylinderGeometry / Points /
   PlaneGeometry conventions.

   Falls back to /blackhole.gif when WebGL2 is unavailable, the user prefers
   reduced motion, or any init step throws — so a broken port degrades
   gracefully instead of crashing the page.

   Hover-gating is identical: the render loop only runs while the card is
   hovered AND on screen (IntersectionObserver + pointer events).
   ─────────────────────────────────────────────── */

/* ====================================================================
   MAT4 helpers (column-major Float32Array views, 16 elements each)
   ==================================================================== */

type M4 = Float32Array;

function m4(): M4 {
  return new Float32Array([
    1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1,
  ]);
}

function m4Multiply(out: M4, a: M4, b: M4): M4 {
  for (let c = 0; c < 4; c++) {
    const c0 = c * 4;
    for (let r = 0; r < 4; r++) {
      out[c0 + r] =
        a[r] * b[c0] +
        a[4 + r] * b[c0 + 1] +
        a[8 + r] * b[c0 + 2] +
        a[12 + r] * b[c0 + 3];
    }
  }
  return out;
}

function m4Perspective(out: M4, fovy: number, aspect: number, near: number, far: number): M4 {
  const f = 1.0 / Math.tan(fovy / 2);
  const nf = 1.0 / (near - far);
  out.fill(0);
  out[0] = f / aspect;
  out[5] = f;
  out[10] = (far + near) * nf;
  out[11] = -1;
  out[14] = 2 * far * near * nf;
  return out;
}

function m4Scale(out: M4, sx: number, sy: number, sz: number): M4 {
  out.fill(0);
  out[0] = sx; out[5] = sy; out[10] = sz; out[15] = 1;
  return out;
}

/** Camera view matrix: eye at world origin looking toward target, with a roll
    φ around the view direction.  Right-handed, camera looks down -Z. */
function m4LookAt(out: M4, eyeX: number, eyeY: number, eyeZ: number,
                  tgtX: number, tgtY: number, tgtZ: number,
                  roll: number): M4 {
  let fx = tgtX - eyeX, fy = tgtY - eyeY, fz = tgtZ - eyeZ;
  const fl = Math.hypot(fx, fy, fz);
  fx /= fl; fy /= fl; fz /= fl;

  // right = cross(f, world-up)  (world-up = +Y)
  let rx = fy * 0 - fz * 1;
  let ry = fz * 0 - fx * 0;
  let rz = fx * 1 - fy * 0;
  const rl = Math.hypot(rx, ry, rz);
  rx /= rl; ry /= rl; rz /= rl;

  // true up = cross(right, forward)
  const ux = ry * fz - rz * fy;
  const uy = rz * fx - rx * fz;
  const uz = rx * fy - ry * fx;

  // roll around forward
  const cr = Math.cos(roll), sr = Math.sin(roll);
  const rrx = rx * cr + ux * sr;
  const rry = ry * cr + uy * sr;
  const rrz = rz * cr + uz * sr;
  const urx = -rx * sr + ux * cr;
  const ury = -ry * sr + uy * cr;
  const urz = -rz * sr + uz * cr;

  out.fill(0);
  out[0] = rrx;  out[1] = urx;  out[2]  = -fx;  out[3] = 0;
  out[4] = rry;  out[5] = ury;  out[6]  = -fy;  out[7] = 0;
  out[8] = rrz;  out[9] = urz;  out[10] = -fz;  out[11] = 0;
  out[12] = -(rrx * eyeX + rry * eyeY + rrz * eyeZ);
  out[13] = -(urx * eyeX + ury * eyeY + urz * eyeZ);
  out[14] = fx * eyeX + fy * eyeY + fz * eyeZ;
  out[15] = 1;
  return out;
}

/** Billboard rotation: local +Z maps to the direction toward the camera.
    Columns: [xAxis, yAxis, zAxis, 0] (column-major). */
function m4Billboard(out: M4, camX: number, camY: number, camZ: number): M4 {
  const zx = camX, zy = camY, zz = camZ;
  const zl = 1 / Math.hypot(zx, zy, zz);
  const // cross(up, z) = cross((0,1,0), z)
    xx = (1 * zz - 0 * zy) * zl,
    xy = (0 * zx - 0 * zz) * zl,  // = 0
    xz = (0 * zy - 1 * zx) * zl;
  const xl = 1 / Math.hypot(xx, xy, xz);
  const // cross(z, x)
    yx = (zy * xl * xz - zz * xl * xy) * zl,  // simplify: cross(z, right)
    yy = (zz * xl * xx - zx * xl * xz) * zl,
    yz = (zx * xl * xy - zy * xl * xx) * zl;

  // Normalised axes
  const rnx = xx * xl, rny = xy * xl, rnz = xz * xl;
  // up = cross(zNorm, right)
  const unx = zy * rnz - zz * rny, uny = zz * rnx - zx * rnz, unz = zx * rny - zy * rnx;

  out.fill(0);
  out[0] = rnx; out[1] = unx; out[2] = zx * zl; out[3] = 0;
  out[4] = rny; out[5] = uny; out[6] = zy * zl; out[7] = 0;
  out[8] = rnz; out[9] = unz; out[10] = zz * zl; out[11] = 0;
  out[15] = 1;
  return out;
}

/** Project a world-space point through view * proj → NDC → screen UV [0,1].
    Returns [screenU, screenV]. */
function projectPoint(
  px: number, py: number, pz: number,
  view: M4, proj: M4,
): [number, number] {
  const clip = m4();
  const eyeP = m4();
  // eyePos = view * (px,py,pz,1)
  const mx = view, px4 = px, py4 = py, pz4 = pz;
  eyeP[0] = mx[0]*px4 + mx[4]*py4 + mx[8]*pz4  + mx[12];
  eyeP[1] = mx[1]*px4 + mx[5]*py4 + mx[9]*pz4  + mx[13];
  eyeP[2] = mx[2]*px4 + mx[6]*py4 + mx[10]*pz4 + mx[14];
  eyeP[3] = mx[3]*px4 + mx[7]*py4 + mx[11]*pz4 + mx[15];
  // clip = proj * eyeP
  const m = proj, e = eyeP;
  clip[0] = m[0]*e[0] + m[4]*e[1] + m[8]*e[2]  + m[12]*e[3];
  clip[1] = m[1]*e[0] + m[5]*e[1] + m[9]*e[2]  + m[13]*e[3];
  clip[2] = m[2]*e[0] + m[6]*e[1] + m[10]*e[2] + m[14]*e[3];
  clip[3] = m[3]*e[0] + m[7]*e[1] + m[11]*e[2] + m[15]*e[3];
  const ndcX = clip[0] / clip[3];
  const ndcY = clip[1] / clip[3];
  return [ndcX * 0.5 + 0.5, ndcY * 0.5 + 0.5];
}

/* ====================================================================
   GLSL SHADERS (exact copies of the three.js RawShaderMaterial sources,
   with `#version 300 es` prepended)
   ==================================================================== */

const NOISE_VERT = /* glsl */ `#version 300 es
precision highp float;
in vec3 position;
in vec2 uv;
out vec2 vUv;
void main() {
  gl_Position = vec4(position, 1.0);
  vUv = uv;
}`;

const NOISE_FRAG = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
in vec2 vUv;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 10.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
vec3 fade(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }

float perlin3dPeriodic(vec3 P, vec3 rep) {
  vec3 Pi0 = mod(floor(P), rep);
  vec3 Pi1 = mod(Pi0 + vec3(1.0), rep);
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P);
  vec3 Pf1 = Pf0 - vec3(1.0);
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;
  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);
  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);
  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);
  vec3 g000 = vec3(gx0.x, gy0.x, gz0.x);
  vec3 g100 = vec3(gx0.y, gy0.y, gz0.y);
  vec3 g010 = vec3(gx0.z, gy0.z, gz0.z);
  vec3 g110 = vec3(gx0.w, gy0.w, gz0.w);
  vec3 g001 = vec3(gx1.x, gy1.x, gz1.x);
  vec3 g101 = vec3(gx1.y, gy1.y, gz1.y);
  vec3 g011 = vec3(gx1.z, gy1.z, gz1.z);
  vec3 g111 = vec3(gx1.w, gy1.w, gz1.w);
  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x; g010 *= norm0.y; g100 *= norm0.z; g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x; g011 *= norm1.y; g101 *= norm1.z; g111 *= norm1.w;
  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);
  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x);
  return 2.2 * n_xyz;
}

layout(location = 0) out vec4 pc_FragColor;
void main() {
  float uFrequency = 8.0;
  float noiseR = perlin3dPeriodic(vec3(vUv * uFrequency, 123.456), vec3(uFrequency)) * 0.5 + 0.5;
  float noiseG = perlin3dPeriodic(vec3(vUv * uFrequency, 456.789), vec3(uFrequency)) * 0.5 + 0.5;
  float noiseB = perlin3dPeriodic(vec3(vUv * uFrequency, 789.123), vec3(uFrequency)) * 0.5 + 0.5;
  pc_FragColor = vec4(noiseR, noiseG, noiseB, 1.0);
}`;

const DISC_VERT = /* glsl */ `#version 300 es
precision highp float;
uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;
in vec3 position;
in vec2 uv;
out vec2 vUv;
void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vUv = uv;
}`;

const DISC_FRAG = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
uniform float uTime;
uniform sampler2D uNoiseTexture;
uniform vec3 uInnerColor;
uniform vec3 uOuterColor;
in vec2 vUv;
layout(location = 0) out vec4 pc_FragColor;

float inverseLerp(float v, float a, float b) { return (v - a) / (b - a); }
vec3 blendAdd(vec3 base, vec3 blend) { return min(base + blend, vec3(1.0)); }

void main() {
  vec4 color = vec4(0.0);
  color.a = 1.0;
  float iterations = 3.0;
  for (float i = 0.0; i < iterations; i++) {
    float progress = i / (iterations - 1.0);
    float intensity = 1.0 - ((vUv.y - progress) * iterations) * 0.5;
    intensity = smoothstep(0.0, 1.0, intensity);
    vec2 uv = vUv;
    uv.y *= 2.0;
    uv.x += uTime / ((i * 10.0) + 1.0);
    vec3 ringColor = mix(uInnerColor, uOuterColor, progress);
    float noiseIntensity = texture(uNoiseTexture, uv).r;
    ringColor = mix(vec3(0.0), ringColor.rgb, noiseIntensity * intensity);
    color.rgb = blendAdd(color.rgb, ringColor);
  }
  float edgesAttenuation = min(inverseLerp(vUv.y, 0.0, 0.02), inverseLerp(vUv.y, 1.0, 0.5));
  color.rgb = mix(vec3(0.0), color.rgb, edgesAttenuation);
  pc_FragColor = color;
}`;

const PARTICLES_VERT = /* glsl */ `#version 300 es
precision highp float;
#define PI 3.1415926538
uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;
uniform float uTime;
uniform vec3 uInnerColor;
uniform vec3 uOuterColor;
uniform float uViewHeight;
uniform float uSize;
in float position;
in float aSize;
in float aRandom;
out vec3 vColor;
void main() {
  float concentration = 0.05;
  float outerProgress = smoothstep(0.0, 1.0, position);
  outerProgress = mix(concentration, outerProgress, pow(aRandom, 1.7));
  float radius = 1.0 + outerProgress * 5.0;
  float angle = outerProgress - uTime * (1.0 - outerProgress) * 3.0;
  vec3 newPosition = vec3(sin(angle) * radius, 0.0, cos(angle) * radius);
  vec4 modelViewPosition = modelViewMatrix * vec4(newPosition, 1.0);
  gl_Position = projectionMatrix * modelViewPosition;
  gl_PointSize = aSize * uSize * uViewHeight;
  gl_PointSize *= (1.0 / -modelViewPosition.z);
  vColor = mix(uInnerColor, uOuterColor, outerProgress);
}`;

const PARTICLES_FRAG = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
layout(location = 0) out vec4 pc_FragColor;
in vec3 vColor;
void main() {
  float distanceToCenter = length(gl_PointCoord - vec2(0.5));
  if (distanceToCenter > 0.5) discard;
  pc_FragColor = vec4(vColor, 0.5);
}`;

const DISTORTION_VERT = /* glsl */ `#version 300 es
precision highp float;
uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;
in vec3 position;
in vec2 uv;
out vec2 vUv;
void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vUv = uv;
}`;

const DISTORTION_FRAG = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
in vec2 vUv;
layout(location = 0) out vec4 pc_FragColor;
float inverseLerp(float v, float a, float b) { return (v - a) / (b - a); }
float remap(float v, float inMin, float inMax, float outMin, float outMax) {
  return mix(outMin, outMax, inverseLerp(v, inMin, inMax));
}
void main() {
  float distanceToCenter = length(vUv - 0.5);
  float radialStrength = remap(distanceToCenter, 0.0, 0.15, 1.0, 0.0);
  radialStrength = smoothstep(0.0, 1.0, radialStrength);
  pc_FragColor = vec4(radialStrength, 1.0, 1.0, 1.0);
}`;

const FINAL_VERT = /* glsl */ `#version 300 es
precision highp float;
in vec3 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}`;

const FINAL_FRAG = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
#define PI 3.1415926538
in vec2 vUv;
uniform sampler2D uSpaceTexture;
uniform sampler2D uDistortionTexture;
uniform vec2 uBlackHolePosition;
uniform float uRGBShiftRadius;
layout(location = 0) out vec4 pc_FragColor;

vec3 getRGBShiftedColor(sampler2D tex, vec2 _uv, float _radius) {
  vec3 angle = vec3(PI * 2.0 / 3.0, PI * 4.0 / 3.0, 0.0);
  vec3 color = vec3(0.0);
  color.r = texture(tex, _uv + vec2(sin(angle.r) * _radius, cos(angle.r) * _radius)).r;
  color.g = texture(tex, _uv + vec2(sin(angle.g) * _radius, cos(angle.g) * _radius)).g;
  color.b = texture(tex, _uv + vec2(sin(angle.b) * _radius, cos(angle.b) * _radius)).b;
  return color;
}

void main() {
  float distortionIntensity = texture(uDistortionTexture, vUv).r;
  vec2 towardCenter = vUv - uBlackHolePosition;
  towardCenter *= -distortionIntensity * 2.0;
  vec2 distortedUv = vUv + towardCenter;
  vec3 outColor = getRGBShiftedColor(uSpaceTexture, distortedUv, uRGBShiftRadius);
  pc_FragColor = vec4(outColor, 1.0);
}`;

/* ── simple star shader (three's built-in PointsMaterial, hand-ported) ──────── */
const STAR_VERT = /* glsl */ `#version 300 es
precision highp float;
uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;
in vec3 position;
void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = 2.0;
}`;

const STAR_FRAG = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
uniform vec3 uColor;
uniform float uOpacity;
layout(location = 0) out vec4 pc_FragColor;
void main() {
  float dist = length(gl_PointCoord - vec2(0.5));
  if (dist > 0.5) discard;
  pc_FragColor = vec4(uColor, uOpacity * (1.0 - dist * 2.0));
}`;

/* ====================================================================
   WEBGL HELPERS
   ==================================================================== */

function compileShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, source);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(s);
    gl.deleteShader(s);
    throw new Error("Shader compile error: " + log);
  }
  return s;
}

function createProgram(gl: WebGL2RenderingContext, vsSource: string, fsSource: string): WebGLProgram {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
  const p = gl.createProgram()!;
  gl.attachShader(p, vs);
  gl.attachShader(p, fs);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(p);
    gl.deleteProgram(p);
    throw new Error("Program link error: " + log);
  }
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  return p;
}

/* ====================================================================
   GEOMETRY GENERATORS (match three.js CylinderGeometry / PlaneGeometry)
   ==================================================================== */

interface Geo {
  positions: Float32Array;
  uvs: Float32Array;
  indices: Uint16Array;
}

function generateFullscreenQuad(): Geo {
  const pos = new Float32Array([
    -1, -1, 0,  1, -1, 0,  1, 1, 0,  -1, 1, 0,
  ]);
  const uv = new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]);
  const idx = new Uint16Array([0, 1, 2, 0, 2, 3]);
  return { positions: pos, uvs: uv, indices: idx };
}

/** Disc annulus matching three CylinderGeometry(5,1,0,64,10,true).
    rings go from radius 5 (outer, uv.y=1) to radius 1 (inner, uv.y=0). */
function generateDisc(radialSegments: number, heightSegments: number): Geo {
  const rowLen = radialSegments + 1;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= heightSegments; iy++) {
    const v = iy / heightSegments;
    const radius = v * (1 - 5) + 5; // 5 → 1  (match three: radius = v*(rb-rt)+rt)
    for (let ix = 0; ix <= radialSegments; ix++) {
      const u = ix / radialSegments;
      const theta = u * Math.PI * 2;
      positions.push(radius * Math.sin(theta), 0, radius * Math.cos(theta));
      uvs.push(u, 1 - v); // three CylinderGeometry uv: (u, 1-v)
    }
  }

  for (let iy = 0; iy < heightSegments; iy++) {
    for (let ix = 0; ix < radialSegments; ix++) {
      const a = iy * rowLen + ix;
      const b = (iy + 1) * rowLen + ix;
      const c = (iy + 1) * rowLen + ix + 1;
      const d = iy * rowLen + ix + 1;
      indices.push(a, b, d, b, c, d); // match three side-index winding
    }
  }

  return {
    positions: new Float32Array(positions),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices),
  };
}

function generateParticles(count: number): {
  positions: Float32Array; sizes: Float32Array; randoms: Float32Array;
} {
  const p = new Float32Array(count);
  const s = new Float32Array(count);
  const r = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    p[i] = Math.random();
    s[i] = Math.random();
    r[i] = Math.random();
  }
  return { positions: p, sizes: s, randoms: r };
}

function generateStars(count: number, radius: number): Float32Array {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const p = Math.acos(2 * Math.random() - 1);
    pos[i * 3 + 0] = Math.cos(a) * Math.sin(p) * radius;
    pos[i * 3 + 1] = Math.sin(a) * Math.sin(p) * radius;
    pos[i * 3 + 2] = Math.cos(p) * radius;
  }
  return pos;
}

function generatePlane(): Geo {
  const pos = new Float32Array([
    -0.5, -0.5, 0,  0.5, -0.5, 0,  0.5, 0.5, 0,  -0.5, 0.5, 0,
  ]);
  const uv = new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]);
  const idx = new Uint16Array([0, 1, 2, 0, 2, 3]);
  return { positions: pos, uvs: uv, indices: idx };
}

/* ====================================================================
   VAO SETUP
   ==================================================================== */

function setupQuadVAO(gl: WebGL2RenderingContext, prog: WebGLProgram, geo: Geo): WebGLVertexArrayObject {
  const vao = gl.createVertexArray()!;
  gl.bindVertexArray(vao);

  const posBuf = gl.createBuffer()!;
  gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
  gl.bufferData(gl.ARRAY_BUFFER, geo.positions, gl.STATIC_DRAW);
  const posLoc = gl.getAttribLocation(prog, "position");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 3, gl.FLOAT, false, 0, 0);

  const uvBuf = gl.createBuffer()!;
  gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
  gl.bufferData(gl.ARRAY_BUFFER, geo.uvs, gl.STATIC_DRAW);
  const uvLoc = gl.getAttribLocation(prog, "uv");
  if (uvLoc >= 0) {
    gl.enableVertexAttribArray(uvLoc);
    gl.vertexAttribPointer(uvLoc, 2, gl.FLOAT, false, 0, 0);
  }

  const ibo = gl.createBuffer()!;
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geo.indices, gl.STATIC_DRAW);

  gl.bindVertexArray(null);
  return vao;
}

/* ====================================================================
   RENDER TARGET
   ==================================================================== */

interface RT {
  fbo: WebGLFramebuffer;
  tex: WebGLTexture;
  w: number;
  h: number;
}

function createRT(gl: WebGL2RenderingContext, width: number, height: number,
                  wrap: boolean): RT {
  const tex = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);

  const fbo = gl.createFramebuffer()!;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { fbo, tex, w: width, h: height };
}

function resizeRT(gl: WebGL2RenderingContext, rt: RT, width: number, height: number) {
  if (rt.w === width && rt.h === height) return;
  rt.w = width;
  rt.h = height;
  gl.bindTexture(gl.TEXTURE_2D, rt.tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
}

/* ====================================================================
   COLORS (sRGB → linear sRGB for GPU; match the original #ffd25e / #ff4d0a)
   ==================================================================== */

const INNER_R = 0xff / 255, INNER_G = 0xd2 / 255, INNER_B = 0x5e / 255;
const OUTER_R = 0xff / 255, OUTER_G = 0x4d / 255, OUTER_B = 0x0a / 255;
const STAR_COLOR = [0xff / 255, 0xe6 / 255, 0xc0 / 255] as const;

/* ====================================================================
   COMPONENT
   ==================================================================== */

type Props = { className?: string };

export default function BlackHole({ className }: Props) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFailed(true); // eslint-disable-line react-hooks/set-state-in-effect
      return;
    }

    // ── EVERYTHING after this is wrapped so any failure → clean gif fallback ─
    try {
      // ── context ───────────────────────────────────────────────────────────
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("webgl2", { antialias: true, alpha: false });
      if (!ctx) throw new Error("WebGL2 not available");
      const gl: WebGL2RenderingContext = ctx;
      root.appendChild(canvas);

      // ── compile all programs ──────────────────────────────────────────────
      const noiseProg       = createProgram(gl, NOISE_VERT, NOISE_FRAG);
      const discProg        = createProgram(gl, DISC_VERT, DISC_FRAG);
      const particleProg    = createProgram(gl, PARTICLES_VERT, PARTICLES_FRAG);
      const starProg        = createProgram(gl, STAR_VERT, STAR_FRAG);
      const distortionProg  = createProgram(gl, DISTORTION_VERT, DISTORTION_FRAG);
      const finalProg       = createProgram(gl, FINAL_VERT, FINAL_FRAG);

      // ── geometry + VAOs ───────────────────────────────────────────────────
      const quadGeo  = generateFullscreenQuad();
      const noiseVAO = setupQuadVAO(gl, noiseProg, quadGeo);
      const finalVAO = setupQuadVAO(gl, finalProg, quadGeo);

      const discGeo  = generateDisc(64, 10);
      const discVAO = gl.createVertexArray()!;
      gl.bindVertexArray(discVAO);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, discGeo.positions, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(gl.getAttribLocation(discProg, "position"));
      gl.vertexAttribPointer(gl.getAttribLocation(discProg, "position"), 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, discGeo.uvs, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(gl.getAttribLocation(discProg, "uv"));
      gl.vertexAttribPointer(gl.getAttribLocation(discProg, "uv"), 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, discGeo.indices, gl.STATIC_DRAW);

      const part = generateParticles(6000);
      const partVAO = gl.createVertexArray()!;
      gl.bindVertexArray(partVAO);
      const locP = gl.getAttribLocation(particleProg, "position");
      const locAS = gl.getAttribLocation(particleProg, "aSize");
      const locAR = gl.getAttribLocation(particleProg, "aRandom");
      for (const [loc, arr, comp] of [
        [locP, part.positions, 1],
        [locAS, part.sizes, 1],
        [locAR, part.randoms, 1],
      ] as [number, Float32Array, number][]) {
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, comp, gl.FLOAT, false, 0, 0);
      }

      const starPos = generateStars(1500, 60);
      const starVAO = gl.createVertexArray()!;
      gl.bindVertexArray(starVAO);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, starPos, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(gl.getAttribLocation(starProg, "position"));
      gl.vertexAttribPointer(gl.getAttribLocation(starProg, "position"), 3, gl.FLOAT, false, 0, 0);

      const planeGeo   = generatePlane();
      const distoVAO   = setupQuadVAO(gl, distortionProg, planeGeo);

      // ── noise bake (render once into 256×256 texture) ──────────────────────
      const noiseRT = createRT(gl, 256, 256, true);
      gl.bindFramebuffer(gl.FRAMEBUFFER, noiseRT.fbo);
      gl.viewport(0, 0, 256, 256);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(noiseProg);
      gl.bindVertexArray(noiseVAO);
      gl.disable(gl.BLEND);
      gl.disable(gl.DEPTH_TEST);
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);

      // ── render targets (sized at first resize) ────────────────────────────
      let spaceRT = createRT(gl, 2, 2, false);
      let distortionRT = createRT(gl, 2, 2, false);

      // ── matrices (reusable, recomputed on resize) ─────────────────────────
      const proj  = m4();
      const view  = m4();
      const discModelView = m4();
      const partModelView = m4();
      const starModelView = m4();
      const distoProj = m4();
      const distoModel = m4();
      const distoModelView = m4();

      function resized() {
        const pr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, root!.clientWidth);
        const h = Math.max(1, root!.clientHeight);
        const dw = Math.floor(w * pr);
        const dh = Math.floor(h * pr);
        canvas.width = dw;
        canvas.height = dh;
        canvas.style.width = w + "px";
        canvas.style.height = h + "px";

        // camera: fov 45, position (0, 3.2, 9), looking at origin, zoom 2, roll +0.45
        const aspect = w / h;
        m4Perspective(proj, Math.PI * 0.25, aspect, 0.1, 1000);
        proj[0] *= 2; proj[5] *= 2; // zoom=2
        m4LookAt(view, 0, 3.2, 9, 0, 0, 0, 0.45);

        // modelView for objects at origin (identity model)
        m4Multiply(discModelView, view, m4());
        m4Multiply(partModelView, view, m4());
        m4Multiply(starModelView, view, m4());

        // distortion: billboard at origin, scaled 10×, projected through
        // the perspective camera
        m4Billboard(distoModel, 0, 3.2, 9);
        const distoScale = m4(); m4Scale(distoScale, 10, 10, 10);
        m4Multiply(distoModel, distoModel, distoScale); // model = R * S
        m4Multiply(distoModelView, view, distoModel);

        // use the same perspective projection for distortion (it's in the same world)
        // distoProj = copy of proj
        distoProj.set(proj);

        // particle uniform uViewHeight = drawing buffer height
        {
          gl.useProgram(particleProg);
          gl.uniform1f(gl.getUniformLocation(particleProg, "uViewHeight"), dh);
        }

        resizeRT(gl, spaceRT, dw, dh);
        resizeRT(gl, distortionRT, Math.max(1, dw >> 1), Math.max(1, dh >> 1));
      }
      resized();

      const ro = new ResizeObserver(resized);
      ro.observe(root);

      // ── uniform locations ─────────────────────────────────────────────────
      const discLU = {
        projectionMatrix: gl.getUniformLocation(discProg, "projectionMatrix")!,
        modelViewMatrix: gl.getUniformLocation(discProg, "modelViewMatrix")!,
        uTime:           gl.getUniformLocation(discProg, "uTime")!,
        uNoiseTexture:   gl.getUniformLocation(discProg, "uNoiseTexture")!,
        uInnerColor:     gl.getUniformLocation(discProg, "uInnerColor")!,
        uOuterColor:     gl.getUniformLocation(discProg, "uOuterColor")!,
      };
      const partLU = {
        projectionMatrix: gl.getUniformLocation(particleProg, "projectionMatrix")!,
        modelViewMatrix: gl.getUniformLocation(particleProg, "modelViewMatrix")!,
        uTime:           gl.getUniformLocation(particleProg, "uTime")!,
        uInnerColor:     gl.getUniformLocation(particleProg, "uInnerColor")!,
        uOuterColor:     gl.getUniformLocation(particleProg, "uOuterColor")!,
        uSize:           gl.getUniformLocation(particleProg, "uSize")!,
      };
      const starLU = {
        projectionMatrix: gl.getUniformLocation(starProg, "projectionMatrix")!,
        modelViewMatrix: gl.getUniformLocation(starProg, "modelViewMatrix")!,
        uColor:          gl.getUniformLocation(starProg, "uColor")!,
        uOpacity:        gl.getUniformLocation(starProg, "uOpacity")!,
      };
      const distoLU = {
        projectionMatrix: gl.getUniformLocation(distortionProg, "projectionMatrix")!,
        modelViewMatrix: gl.getUniformLocation(distortionProg, "modelViewMatrix")!,
      };
      const finalLU = {
        uSpaceTexture:       gl.getUniformLocation(finalProg, "uSpaceTexture")!,
        uDistortionTexture:  gl.getUniformLocation(finalProg, "uDistortionTexture")!,
        uBlackHolePosition:  gl.getUniformLocation(finalProg, "uBlackHolePosition")!,
        uRGBShiftRadius:     gl.getUniformLocation(finalProg, "uRGBShiftRadius")!,
      };

      // ── render one frame ──────────────────────────────────────────────────
      function frame(ts: number, start: number) {
        const t = (ts - start) / 1000;
        const rotT = t * 0.1;

        // project black hole centre for the final lensing pass
        const [bhU, bhV] = projectPoint(0, 0, 0, view, proj);

        // --- pass 1: space scene → spaceRT --------------------------------
        gl.bindFramebuffer(gl.FRAMEBUFFER, spaceRT.fbo);
        gl.viewport(0, 0, spaceRT.w, spaceRT.h);
        gl.clearColor(0, 0, 0, 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
        gl.disable(gl.DEPTH_TEST);

        // stars
        gl.useProgram(starProg);
        gl.uniformMatrix4fv(starLU.projectionMatrix, false, proj);
        gl.uniformMatrix4fv(starLU.modelViewMatrix, false, starModelView);
        gl.uniform3f(starLU.uColor, ...STAR_COLOR);
        gl.uniform1f(starLU.uOpacity, 0.9);
        gl.bindVertexArray(starVAO);
        gl.drawArrays(gl.POINTS, 0, 1500);

        // disc
        gl.useProgram(discProg);
        gl.uniformMatrix4fv(discLU.projectionMatrix, false, proj);
        gl.uniformMatrix4fv(discLU.modelViewMatrix, false, discModelView);
        gl.uniform1f(discLU.uTime, rotT);
        gl.uniform1i(discLU.uNoiseTexture, 0);
        gl.uniform3f(discLU.uInnerColor, INNER_R, INNER_G, INNER_B);
        gl.uniform3f(discLU.uOuterColor, OUTER_R, OUTER_G, OUTER_B);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, noiseRT.tex);
        gl.bindVertexArray(discVAO);
        gl.drawElements(gl.TRIANGLES, discGeo.indices.length, gl.UNSIGNED_SHORT, 0);

        // particles
        gl.useProgram(particleProg);
        gl.uniformMatrix4fv(partLU.projectionMatrix, false, proj);
        gl.uniformMatrix4fv(partLU.modelViewMatrix, false, partModelView);
        gl.uniform1f(partLU.uTime, rotT + 9999.0);
        gl.uniform3f(partLU.uInnerColor, INNER_R, INNER_G, INNER_B);
        gl.uniform3f(partLU.uOuterColor, OUTER_R, OUTER_G, OUTER_B);
        gl.uniform1f(partLU.uSize, 0.09);
        gl.bindVertexArray(partVAO);
        gl.drawArrays(gl.POINTS, 0, 6000);

        // --- pass 2: distortion field → distortionRT -----------------------
        gl.bindFramebuffer(gl.FRAMEBUFFER, distortionRT.fbo);
        gl.viewport(0, 0, distortionRT.w, distortionRT.h);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.disable(gl.BLEND);
        gl.useProgram(distortionProg);
        gl.uniformMatrix4fv(distoLU.projectionMatrix, false, distoProj);
        gl.uniformMatrix4fv(distoLU.modelViewMatrix, false, distoModelView);
        gl.bindVertexArray(distoVAO);
        gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);

        // --- pass 3: lensing composite → screen ----------------------------
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(finalProg);
        gl.uniform1i(finalLU.uSpaceTexture, 0);
        gl.uniform1i(finalLU.uDistortionTexture, 1);
        gl.uniform2f(finalLU.uBlackHolePosition, bhU, bhV);
        gl.uniform1f(finalLU.uRGBShiftRadius, 0.006);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, spaceRT.tex);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, distortionRT.tex);
        gl.bindVertexArray(finalVAO);
        gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
      }

      // ── hover / visibility gate (identical to the old three.js version) ───
      const card = root.closest("a") ?? root;
      let hovered = false;
      let visible = false;
      let raf = 0;
      let start = 0;

      const io = new IntersectionObserver(
        (entries) => { visible = !!entries[0]?.isIntersecting; sync(); },
        { threshold: 0 },
      );
      io.observe(root);

      const sync = () => {
        const shouldRun = hovered && visible;
        if (shouldRun && !raf) {
          raf = requestAnimationFrame((ts) => {
            if (!start) start = ts;
            frame(ts, start);
          });
        } else if (!shouldRun && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      };

      const onEnter = () => { hovered = true; sync(); };
      const onLeave = () => { hovered = false; sync(); };
      card.addEventListener("pointerenter", onEnter);
      card.addEventListener("pointerleave", onLeave);
      hovered = card.matches(":hover");
      // if reduced-motion changed at runtime, treat as failure
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      const onMq = (e: { matches: boolean }) => { if (e.matches) setFailed(true); };
      mq.addEventListener("change", onMq);
      sync();

      // ── cleanup ──────────────────────────────────────────────────────────
      return () => {
        card.removeEventListener("pointerenter", onEnter);
        card.removeEventListener("pointerleave", onLeave);
        ro.disconnect();
        io.disconnect();
        mq.removeEventListener("change", onMq);
        if (raf) cancelAnimationFrame(raf);
        gl.deleteProgram(noiseProg);
        gl.deleteProgram(discProg);
        gl.deleteProgram(particleProg);
        gl.deleteProgram(starProg);
        gl.deleteProgram(distortionProg);
        gl.deleteProgram(finalProg);
        gl.deleteFramebuffer(noiseRT.fbo);
        gl.deleteTexture(noiseRT.tex);
        gl.deleteFramebuffer(spaceRT.fbo);
        gl.deleteTexture(spaceRT.tex);
        gl.deleteFramebuffer(distortionRT.fbo);
        gl.deleteTexture(distortionRT.tex);
        if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      };
    } catch {
      // any init failure → fall back to the gif
      setFailed(true);
      return;
    }
  }, []);

  return (
    <div ref={rootRef} className={className} aria-hidden="true">
      {failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/blackhole.gif"
          alt=""
          aria-hidden="true"
          loading="lazy"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      )}
    </div>
  );
}

export { BlackHole };
