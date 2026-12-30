// Ocean: procedural wave normals, planar screen-space reflection pass (mirror camera),
// depth-aware shoreline foam from a dynamic terrain height map, sun glitter and fog.
import * as THREE from 'three';
import { clamp, heightAt, smoothstep } from './noise.js';

const oceanVert = /* glsl */`
  uniform mat4 uReflMatrix;
  uniform float uTime;
  varying vec3 vWorld;
  varying vec4 vRefl;
  void main() {
    vec3 wp = (modelMatrix * vec4(position, 1.0)).xyz;
    float swell = sin(wp.x * 0.011 + uTime * 0.75) * 0.55 + sin(wp.z * 0.016 - uTime * 0.92) * 0.42 + sin((wp.x + wp.z) * 0.027 + uTime * 1.35) * 0.2;
    wp.y += swell;
    vWorld = wp;
    vRefl = uReflMatrix * vec4(wp, 1.0);
    gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
  }
`;
const oceanFrag = /* glsl */`
  precision highp float;
  varying vec3 vWorld;
  varying vec4 vRefl;
  uniform sampler2D tReflection;
  uniform float uUseRefl;
  uniform vec3 uSunDir, uSunColor, uAmbient, uFogColor, uCameraPos, uZenith, uHorizon;
  uniform float uTime, uFogDensity, uLightning, uNight, uStorm, uExposure;
  uniform sampler2D uTerrainTex;
  uniform vec3 uTerrainInfo; // center x, center z, size
  uniform float uWaveStrength;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
  float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }

  vec2 waveGrad(vec2 p, float t) {
    vec2 g = vec2(0.0);
    // long rolling swell
    float ph; vec2 d;
    ph = dot(p, vec2(0.80, 0.60)) * 0.026 + t * 0.82;  g += vec2(0.80, 0.60) * cos(ph) * 0.026 * 1.25;
    ph = dot(p, vec2(-0.48, 0.88)) * 0.043 + t * 1.05;  g += vec2(-0.48, 0.88) * cos(ph) * 0.043 * 0.8;
    ph = dot(p, vec2(0.95, -0.31)) * 0.079 + t * 1.45;  g += vec2(0.95, -0.31) * cos(ph) * 0.079 * 0.46;
    ph = dot(p, vec2(-0.72, -0.69)) * 0.131 - t * 1.8;  g += vec2(-0.72, -0.69) * cos(ph) * 0.131 * 0.28;
    ph = dot(p, vec2(0.30, 0.95)) * 0.233 + t * 2.6;   g += vec2(0.30, 0.95) * cos(ph) * 0.233 * 0.16;
    ph = dot(p, vec2(-0.88, 0.47)) * 0.37 - t * 3.1;   g += vec2(-0.88, 0.47) * cos(ph) * 0.37 * 0.085;
    ph = dot(p, vec2(0.62, 0.78)) * 0.58 + t * 4.0;    g += vec2(0.62, 0.78) * cos(ph) * 0.58 * 0.045;
    // break up with moving capillary noise
    vec2 q = p * 0.23 + vec2(t * 0.17, -t * 0.12);
    float n1 = noise(q * 2.0), n2 = noise(q * 2.0 + 6.3);
    g += vec2(n1 - 0.5, n2 - 0.5) * 0.045;
    return g;
  }

  vec3 skyFallback(vec3 dir) {
    float up = max(dir.y, 0.0);
    vec3 c = mix(uHorizon, uZenith, pow(up, 0.55));
    float sd = max(dot(dir, uSunDir), 0.0);
    c += uSunColor * (pow(sd, 18.0) * 0.35 + pow(sd, 180.0) * 0.8) * 0.35;
    return c;
  }

  void main() {
    vec3 V = normalize(uCameraPos - vWorld);
    float dist = distance(uCameraPos, vWorld);
    vec2 g = waveGrad(vWorld.xz, uTime);
    float atten = 1.0 - smoothstep(2200.0, 11000.0, dist) * 0.72;
    float ws = uWaveStrength * (1.0 + uStorm * 0.85);
    vec3 N = normalize(vec3(-g.x * ws * atten, 1.0, -g.y * ws * atten));
    // micro ripples for sun glitter
    float rip = noise(vWorld.xz * 1.7 + uTime * vec2(0.6, 0.35)) - 0.5;
    N.x += rip * 0.035 * atten; N.z += (rip * 0.7 - 0.02) * 0.03 * atten; N = normalize(N);

    // Terrain height map lookup → depth, shoreline, shallow water
    vec2 tuv = (vWorld.xz - uTerrainInfo.xy) / uTerrainInfo.z + 0.5;
    float inMap = step(0.0, tuv.x) * step(tuv.x, 1.0) * step(0.0, tuv.y) * step(tuv.y, 1.0);
    float th = mix(-120.0, texture2D(uTerrainTex, clamp(tuv, 0.0, 1.0)).r * 520.0 - 120.0, inMap);
    float depth = max(0.0, -th);
    float shallow = (1.0 - smoothstep(0.0, 34.0, depth)) * inMap;

    // Fresnel reflection
    float fres = 0.025 + 0.975 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 5.0);
    fres = clamp(fres, 0.0, 0.96);
    vec3 R = reflect(-V, N); R.y = abs(R.y);
    vec2 ruv = vRefl.xy / max(vRefl.w, 0.0001);
    vec2 distort = N.xz * vec2(0.035, 0.055) * (0.35 + 0.65 * clamp(1.0 - dist / 9000.0, 0.0, 1.0));
    ruv = clamp(ruv + distort, vec2(0.001), vec2(0.999));
    vec3 reflTex = texture2D(tReflection, ruv).rgb;
    vec3 reflSky = skyFallback(R);
    vec3 refl = mix(reflSky, reflTex, uUseRefl);

    // Underwater absorption: deep teal vs turquoise shallows, day/night scaled
    float dayLight = clamp(dot(uAmbient, vec3(0.6)) * 1.25 + max(uSunDir.y, 0.0), 0.18, 1.4);
    vec3 deep = vec3(0.006, 0.055, 0.095) * dayLight;
    vec3 shallowCol = vec3(0.018, 0.22, 0.24) * dayLight;
    vec3 body = mix(deep, shallowCol, shallow * 0.85 + 0.06);
    // subsurface glow when looking towards the sun through wave crests
    vec3 H = normalize(uSunDir + V);
    float sss = pow(max(dot(N, H), 0.0), 4.0) * max(uSunDir.y + 0.15, 0.0);
    body += vec3(0.012, 0.13, 0.12) * sss * (0.5 + shallow);
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    vec3 col = mix(body, refl, fres);

    // Sun / moon glitter (two lobes: tight sparkle + broader sheen)
    float nh = max(dot(N, H), 0.0);
    float spec = pow(nh, 900.0) * 5.5 + pow(nh, 110.0) * 0.42 + pow(nh, 14.0) * 0.055;
    col += uSunColor * spec * (0.75 + 0.25 * atten);

    // Shoreline foam bands and breaking wave pattern
    float foamBand = smoothstep(-11.0, -1.0, th) * (1.0 - smoothstep(-0.2, 1.5, th));
    float fnoise = fbm(vWorld.xz * 0.055 + vec2(uTime * 0.12, -uTime * 0.07));
    float fnoise2 = noise(vWorld.xz * 0.22 - uTime * vec2(0.25, 0.1));
    float bands = smoothstep(0.52, 0.8, sin((th + 5.0) * 1.15 - uTime * 1.15 + fnoise * 5.0) * 0.5 + 0.5);
    float foam = foamBand * clamp(fnoise * 1.25 + bands * 0.65 + fnoise2 * 0.35 - 0.3, 0.0, 1.0);
    float edgeFoam = (1.0 - smoothstep(-0.3, 2.4, th)) * smoothstep(-4.0, -0.2, th) * smoothstep(0.35, 0.7, fnoise2 + fnoise * 0.4);
    foam = clamp(foam * 0.9 + edgeFoam * 0.85, 0.0, 1.0) * inMap;
    // whitecaps during storms
    float caps = smoothstep(0.14, 0.4, length(g) * ws) * smoothstep(0.55, 0.85, fnoise2) * (0.15 + uStorm * 0.85);
    foam = clamp(foam + caps * 0.7, 0.0, 1.0);
    vec3 foamCol = vec3(0.82, 0.9, 0.95) * (uAmbient * 1.2 + uSunColor * max(uSunDir.y, 0.06) * 0.55);
    col = mix(col, foamCol, foam * 0.85);

    // Lightning, fog
    col += vec3(0.55, 0.65, 0.95) * uLightning * 0.35 * fres;
    float fogF = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
    col = mix(col, uFogColor, clamp(fogF, 0.0, 1.0));
    gl_FragColor = vec4(col, 1.0);
  }
`;

export class Ocean {
  constructor(scene, U, quality) {
    this.U = U;
    this.useReflection = quality !== 'low';
    const rtW = quality === 'ultra' ? 1536 : quality === 'high' ? 1024 : 512;
    const rtH = Math.round(rtW * 0.5625);
    this.rt = new THREE.WebGLRenderTarget(rtW, rtH, { type: THREE.HalfFloatType, depthBuffer: true, samples: 0 });
    this.rt.texture.minFilter = THREE.LinearFilter; this.rt.texture.magFilter = THREE.LinearFilter;
    this.rt.texture.colorSpace = THREE.NoColorSpace;
    this.reflMatrix = new THREE.Matrix4();
    this.terrainInfo = new THREE.Vector3(0, 0, 10000);
    this.terrainTex = this._makeTerrainTexture();

    const uniforms = {
      tReflection: { value: this.rt.texture },
      uUseRefl: { value: this.useReflection ? 1 : 0 },
      uReflMatrix: { value: this.reflMatrix },
      uSunDir: U.uSunDir, uSunColor: U.uSunColor, uAmbient: U.uAmbient, uFogColor: U.uFogColor, uCameraPos: U.uCameraPos,
      uZenith: U.uZenith, uHorizon: U.uHorizon, uTime: U.uTime, uFogDensity: U.uFogDensity, uLightning: U.uLightning, uNight: U.uNight, uStorm: U.uStorm,
      uExposure: { value: 1.0 }, uWaveStrength: { value: 13.5 },
      uTerrainTex: { value: this.terrainTex }, uTerrainInfo: { value: this.terrainInfo },
    };
    this.material = new THREE.ShaderMaterial({ uniforms, vertexShader: oceanVert, fragmentShader: oceanFrag });
    const geo = new THREE.PlaneGeometry(70000, 70000, 180, 180);
    geo.rotateX(-Math.PI / 2);
    this.mesh = new THREE.Mesh(geo, this.material);
    this.mesh.frustumCulled = false; this.mesh.renderOrder = -1; this.mesh.name = 'ocean';
    scene.add(this.mesh);
    this.refCam = new THREE.PerspectiveCamera();
    this._lastMapCenter = new THREE.Vector2(1e9, 1e9);
    this._v = new THREE.Vector3(); this._t = new THREE.Vector3(); this._up = new THREE.Vector3();
    this._plane = new THREE.Plane(); this._clip = new THREE.Vector4(); this._q = new THREE.Vector4();
  }
  _makeTerrainTexture() {
    const S = 96;
    const data = new Uint8Array(S * S * 4);
    for (let i = 0; i < S * S; i++) { data[i * 4] = Math.round((-(-140) / 520) * 255); data[i * 4 + 3] = 255; }
    const tex = new THREE.DataTexture(data, S, S, THREE.RGBAFormat, THREE.UnsignedByteType);
    tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter; tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping; tex.needsUpdate = true;
    this._terrainData = data; this._terrainSize = S;
    return tex;
  }
  updateTerrainMap(centerPos, force = false) {
    const size = 10500, S = this._terrainSize, data = this._terrainData;
    if (!force && this._lastMapCenter.distanceTo(new THREE.Vector2(centerPos.x, centerPos.z)) < 1400) return;
    this._lastMapCenter.set(centerPos.x, centerPos.z);
    this.terrainInfo.set(centerPos.x, centerPos.z, size);
    for (let j = 0; j < S; j++) {
      const z = centerPos.z + ((j + 0.5) / S - 0.5) * size;
      for (let i = 0; i < S; i++) {
        const x = centerPos.x + ((i + 0.5) / S - 0.5) * size;
        const h = heightAt(x, z);
        const v = Math.max(0, Math.min(255, Math.round(((h + 140) / 520) * 255)));
        const o = (j * S + i) * 4; data[o] = v; data[o + 1] = v; data[o + 2] = v; data[o + 3] = 255;
      }
    }
    this.terrainTex.needsUpdate = true;
  }
  // Render mirrored scene into reflection RT before the main pass.
  renderReflection(renderer, scene, camera) {
    if (!this.useReflection) return;
    const normal = new THREE.Vector3(0, 1, 0);
    const camPos = camera.position;
    if (camPos.y < 0.2) return;
    const cam = this.refCam;
    // virtual mirrored camera (planes y=0)
    const view = new THREE.Vector3(camPos.x, -camPos.y, camPos.z);
    camera.getWorldDirection(this._t);
    const target = new THREE.Vector3(camPos.x + this._t.x, -(camPos.y + this._t.y), camPos.z + this._t.z);
    cam.position.copy(view);
    camera.getWorldDirection(this._t);
    cam.up.set(0, 1, 0).applyQuaternion(camera.quaternion); cam.up.y *= -1;
    cam.lookAt(target);
    cam.near = camera.near; cam.far = camera.far;
    cam.updateMatrixWorld();
    cam.projectionMatrix.copy(camera.projectionMatrix);
    // mirror horizontal projection offset, as in Three's Reflector
    cam.projectionMatrix.elements[8] *= -1;
    cam.projectionMatrix.elements[12] *= -1;
    this.reflMatrix.set(
      0.5, 0.0, 0.0, 0.5,
      0.0, 0.5, 0.0, 0.5,
      0.0, 0.0, 0.5, 0.5,
      0.0, 0.0, 0.0, 1.0
    );
    this.reflMatrix.multiply(cam.projectionMatrix);
    this.reflMatrix.multiply(cam.matrixWorldInverse);
    // oblique near clip plane at y = 0
    this._plane.setFromNormalAndCoplanarPoint(normal, new THREE.Vector3(0, 0, 0));
    this._plane.applyMatrix4(cam.matrixWorldInverse);
    this._clip.set(this._plane.normal.x, this._plane.normal.y, this._plane.normal.z, this._plane.constant);
    const pm = cam.projectionMatrix;
    const q = this._q;
    q.x = (Math.sign(this._clip.x) + pm.elements[8]) / pm.elements[0];
    q.y = (Math.sign(this._clip.y) + pm.elements[9]) / pm.elements[5];
    q.z = -1.0; q.w = (1.0 + pm.elements[10]) / pm.elements[14];
    const cp = this._clip.clone().multiplyScalar(2.0 / this._clip.dot(q));
    pm.elements[2] = cp.x; pm.elements[6] = cp.y; pm.elements[10] = cp.z + 1.0 - 0.003; pm.elements[14] = cp.w;
    cam.projectionMatrixInverse.copy(pm).invert();

    const prevRT = renderer.getRenderTarget();
    const prevAuto = renderer.shadowMap.autoUpdate;
    this.mesh.visible = false;
    renderer.shadowMap.autoUpdate = false;
    renderer.setRenderTarget(this.rt);
    renderer.state.buffers.depth.setMask(true);
    renderer.clear();
    renderer.render(scene, cam);
    renderer.setRenderTarget(prevRT);
    renderer.shadowMap.autoUpdate = prevAuto;
    this.mesh.visible = true;
  }
  update(camera, dt) {
    // keep the ocean mesh under the camera, snapped to a coarse grid to reduce vertex swimming
    this.mesh.position.set(Math.round(camera.position.x / 500) * 500, 0, Math.round(camera.position.z / 500) * 500);
    this.mesh.visible = camera.position.y > 1.5;
  }
}
