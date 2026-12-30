// Sky, atmosphere, lighting, procedural clouds, weather and lightning.
import * as THREE from 'three';
import { clamp, lerp, smoothstep, hash2, mulberry32, DEG } from './noise.js';
import { Precipitation, LightningSystem } from './weatherFx.js';
import { ENVIRONMENTS } from './environments.js';

const skyVert = /* glsl */`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const skyFrag = /* glsl */`
  precision highp float;
  varying vec3 vDir;
  uniform vec3 uSunDir, uSunColor, uZenith, uHorizon, uFogColor;
  uniform float uTime, uNight, uStorm, uCloud, uStars, uLightning, uSkyFlash;

  float hash2(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float hash3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x), mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0.0, a = 0.5;
    mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
    for (int i = 0; i < 5; i++) { s += a * noise(p); p = m * p + vec2(7.3, 3.1); a *= 0.5; }
    return s;
  }

  void main() {
    vec3 d = normalize(vDir);
    float y = d.y;

    // --- base sky gradient ------------------------------------------------
    float up = pow(clamp(y, 0.0, 1.0), 0.46);
    vec3 col = mix(uHorizon, uZenith, up);
    // Warm scattering band hugging the horizon on the sun side
    float sunSide = max(dot(normalize(vec3(d.x, 0.0, d.z)), normalize(vec3(uSunDir.x, 0.0, uSunDir.z))), 0.0);
    col += uSunColor * uHorizon * 0.32 * exp(-abs(y) * 16.0) * (0.35 + 0.65 * sunSide);
    // Below horizon sinks into fog / ground bounce
    col = mix(col, uFogColor * 0.72, smoothstep(0.0, -0.14, y));

    // --- stars / moonlit dust --------------------------------------------
    if (uStars > 0.01 && y > 0.0) {
      vec3 sp = d * 210.0;
      vec3 cell = floor(sp);
      vec3 f = fract(sp) - 0.5;
      float rnd = hash3(cell);
      float star = smoothstep(0.12, 0.0, length(f)) * step(0.989, rnd);
      float tw = 0.62 + 0.38 * sin(uTime * (1.4 + rnd * 3.0) + rnd * 60.0);
      float band = 0.55 + 0.45 * smoothstep(0.2, 0.9, 1.0 - abs(d.y - 0.35));
      col += vec3(0.78, 0.86, 1.0) * star * tw * uStars * 2.4 * band * smoothstep(0.0, 0.18, y);
    }

    // --- sun / moon disc + halo -------------------------------------------
    float sd = max(dot(d, uSunDir), 0.0);
    float disc = smoothstep(0.99955, 0.99982, sd);
    float halo = pow(sd, 220.0) * 0.7 + pow(sd, 22.0) * 0.28 + pow(sd, 4.0) * 0.08;
    vec3 sun = uSunColor * (disc * 10.0 + halo);
    col += sun * smoothstep(-0.06, 0.05, y);

    // --- cloud deck (procedural perspective layer) ------------------------
    if (y > 0.004) {
      vec2 wind = vec2(uTime * 0.0045, uTime * 0.0016);
      vec2 uv = d.xz / (y + 0.17) * 0.92 + wind;
      float n = fbm(uv * 1.25);
      float cov = uCloud;
      float mask = smoothstep(1.04 - cov - 0.12, 1.04 - cov + 0.22, n);
      float n2 = fbm(uv * 3.4 + vec2(5.3, 1.7) + wind * 1.6);
      mask = clamp(mask * (0.58 + 0.7 * n2), 0.0, 1.0);
      mask *= smoothstep(0.004, 0.16, y);
      float thick = smoothstep(0.42, 0.98, n) * clamp(cov, 0.0, 1.0);

      vec3 litCol = mix(vec3(0.96), uSunColor, 0.45) * (0.68 + 0.42 * pow(max(uSunDir.y, 0.0), 0.45));
      vec3 shadeCol = mix(vec3(0.34, 0.42, 0.54), vec3(0.62, 0.68, 0.76), n2);
      float daylight = 0.16 + 0.95 * smoothstep(-0.12, 0.42, uSunDir.y);
      vec3 cloudCol = mix(litCol, shadeCol * 0.52, clamp(thick * 0.9 + uStorm * 0.42, 0.0, 0.95));
      cloudCol *= daylight * (1.0 - uNight * 0.72);
      cloudCol = mix(cloudCol, uHorizon * 0.92, 0.42 * (1.0 - smoothstep(0.02, 0.3, y)));
      // silver lining near the sun
      cloudCol += uSunColor * pow(sd, 14.0) * 0.45 * (1.0 - thick) * (1.0 - uStorm * 0.7);
      cloudCol += vec3(0.55, 0.66, 0.95) * (uLightning + uSkyFlash) * (1.4 + uStorm);
      col = mix(col, cloudCol, clamp(mask * (0.82 + 0.18 * cov), 0.0, 1.0));
    }

    // --- storm flash wash --------------------------------------------------
    col += vec3(0.32, 0.4, 0.62) * (uLightning + uSkyFlash * 0.6) * (0.4 + 0.6 * clamp(y + 0.2, 0.0, 1.0));

    // subtle dithering to avoid banding
    col += (hash2(gl_FragCoord.xy) - 0.5) * 0.008;
    gl_FragColor = vec4(max(col, 0.0), 1.0);
  }
`;

const envVert = /* glsl */`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const envFrag = /* glsl */`
  precision highp float;
  varying vec3 vDir;
  uniform vec3 uZenith, uHorizon, uGround, uSunDir, uSunColor;
  uniform float uNight;
  void main() {
    vec3 d = normalize(vDir);
    float up = pow(clamp(d.y, 0.0, 1.0), 0.5);
    vec3 col = mix(uHorizon, uZenith, up);
    col = mix(col, uGround, smoothstep(0.0, -0.18, d.y));
    float sd = max(dot(d, uSunDir), 0.0);
    col += uSunColor * (pow(sd, 8.0) * 0.5 + pow(sd, 64.0) * 1.2 + smoothstep(0.9992, 0.9998, sd) * 8.0) * smoothstep(-0.08, 0.05, d.y);
    // bright horizon strip for nice reflections on canopies & metal
    col += uSunColor * uHorizon * 0.35 * exp(-abs(d.y) * 9.0);
    col *= mix(1.0, 0.35, uNight);
    gl_FragColor = vec4(col, 1.0);
  }
`;

function makeCloudTexture(seed) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const x = c.getContext('2d');
  const rng = mulberry32(seed);
  // puffy anvil cluster: layered radial gradients
  const puffs = [];
  for (let i = 0; i < 30; i++) {
    const u = rng();
    const px = 34 + u * 188;
    const centerBoost = 1 - Math.abs(u - 0.5) * 1.5;
    const py = 82 - rng() * (16 + centerBoost * 38) + (rng() - 0.5) * 14;
    const r = 17 + rng() * 26 + centerBoost * 10;
    puffs.push([px, py, r]);
  }
  x.globalCompositeOperation = 'lighter';
  for (const [px, py, r] of puffs) {
    const g = x.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, 'rgba(255,255,255,0.30)');
    g.addColorStop(0.5, 'rgba(255,255,255,0.14)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 128);
  }
  // soften / flatten the base
  x.globalCompositeOperation = 'destination-out';
  const base = x.createLinearGradient(0, 86, 0, 126);
  base.addColorStop(0, 'rgba(0,0,0,0)');
  base.addColorStop(1, 'rgba(0,0,0,0.95)');
  x.fillStyle = base;
  x.fillRect(0, 80, 256, 48);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class Environment {
  constructor(scene, renderer, U, quality = 'high') {
    this.scene = scene;
    this.renderer = renderer;
    this.U = U;
    this.quality = quality;
    this.low = quality === 'low';
    this.presetIndex = 0;
    this.preset = ENVIRONMENTS[0];
    this.windVec = { x: 0, z: 0 };
    this.weather = { rain: 0, snow: 0, overcast: 0, humidity: 0.3, storm: 0, wind: this.windVec, turbulence: 0.1 };
    this.lightningTimer = 4;
    this.onLightning = null;
    this.skyFlash = 0;
    this.elapsed = 0;

    // --- sky dome ----------------------------------------------------------
    const skyUniforms = {
      uSunDir: U.uSunDir, uSunColor: U.uSunColor, uZenith: U.uZenith, uHorizon: U.uHorizon, uFogColor: U.uFogColor,
      uTime: U.uTime, uNight: U.uNight, uStorm: U.uStorm, uCloud: U.uCloud, uStars: U.uStars, uLightning: U.uLightning,
      uSkyFlash: { value: 0 },
    };
    this.skyUniforms = skyUniforms;
    const skyMat = new THREE.ShaderMaterial({
      uniforms: skyUniforms, vertexShader: skyVert, fragmentShader: skyFrag,
      side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(60000, 48, 24), skyMat);
    this.sky.frustumCulled = false; this.sky.renderOrder = -1000; this.sky.name = 'sky';
    scene.add(this.sky);

    // --- lights ------------------------------------------------------------
    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.castShadow = true;
    const sm = this.low ? 1024 : 2048;
    this.sun.shadow.mapSize.set(sm, sm);
    this.sun.shadow.camera.left = -95; this.sun.shadow.camera.right = 95;
    this.sun.shadow.camera.top = 95; this.sun.shadow.camera.bottom = -95;
    this.sun.shadow.camera.near = 20; this.sun.shadow.camera.far = 620;
    this.sun.shadow.bias = -0.00035; this.sun.shadow.normalBias = 0.7;
    scene.add(this.sun); scene.add(this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xa6c7ef, 0x6f6b54, 1.0);
    scene.add(this.hemi);
    this.ambient = new THREE.AmbientLight(0xffffff, 0.1);
    scene.add(this.ambient);

    // --- weather -----------------------------------------------------------
    this.precip = new Precipitation(scene);
    this.lightning = new LightningSystem(scene);

    // --- volumetric-ish cloud sprites -------------------------------------
    this.cloudGroup = new THREE.Group(); this.cloudGroup.name = 'cloud-bank';
    scene.add(this.cloudGroup);
    this.cloudSprites = [];
    const cloudTex = [makeCloudTexture(11), makeCloudTexture(29), makeCloudTexture(53)];
    this.cloudMats = cloudTex.map((tex) => new THREE.SpriteMaterial({
      map: tex, transparent: true, depthWrite: false, opacity: 0, color: 0xffffff, fog: true,
    }));
    const rng = mulberry32(90210);
    const cloudCount = this.low ? 14 : 26;
    for (let i = 0; i < cloudCount; i++) {
      const mat = this.cloudMats[i % this.cloudMats.length].clone();
      const sp = new THREE.Sprite(mat);
      const w = 520 + rng() * 580;
      const h = w * (0.32 + rng() * 0.14);
      sp.scale.set(w, h, 1);
      sp.userData = {
        ox: (rng() - 0.5) * 16000, oz: (rng() - 0.5) * 16000, oy: 2150 + rng() * 1450,
        drift: (rng() - 0.5) * 0.5, baseOpacity: 0.55 + rng() * 0.45, idx: i,
      };
      sp.renderOrder = 4;
      this.cloudGroup.add(sp); this.cloudSprites.push(sp);
    }

    // --- PMREM environment ------------------------------------------------
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envScene = new THREE.Scene();
    this.envUniforms = {
      uZenith: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() },
      uGround: { value: new THREE.Color(0x23272e) },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunColor: { value: new THREE.Color() }, uNight: { value: 0 },
    };
    const envMat = new THREE.ShaderMaterial({ uniforms: this.envUniforms, vertexShader: envVert, fragmentShader: envFrag, side: THREE.BackSide, depthWrite: false });
    this.envScene.add(new THREE.Mesh(new THREE.SphereGeometry(40, 32, 16), envMat));
    this.envRT = null;

    this.applyPreset(0);
  }

  applyPreset(index) {
    const p = ENVIRONMENTS[index] || ENVIRONMENTS[0];
    this.presetIndex = ENVIRONMENTS.indexOf(p);
    this.preset = p;
    const U = this.U;
    const az = p.sunAz * DEG, el = p.sunEl * DEG;
    const sunDir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)).normalize();
    this.sunDir = sunDir;
    U.uSunDir.value.copy(sunDir);
    U.uSunColor.value.set(p.sunColor);
    U.uZenith.value.set(p.zenith);
    U.uHorizon.value.set(p.horizon);
    U.uFogColor.value.set(p.fog);
    U.uAmbient.value.set(p.hemiSky).multiplyScalar(0.36 * p.hemiInt);
    U.uFogDensity.value = p.fogDensity;
    U.uNight.value = p.night;
    U.uStorm.value = p.storm;
    U.uCloud.value = p.cloud;
    U.uStars.value = p.stars;
    U.uLightning.value = 0;

    this.scene.fog.color.set(p.fog);
    this.scene.fog.density = p.fogDensity;

    this.sun.color.set(p.sunColor);
    this.sun.intensity = p.sunInt;
    this.hemi.color.set(p.hemiSky);
    this.hemi.groundColor.set(p.hemiGround);
    this.hemi.intensity = p.hemiInt;
    this.ambient.intensity = 0.07 * p.hemiInt;
    this.renderer.toneMappingExposure = p.exposure;

    this.precip.setAmounts(p.rain, p.snow);
    this.lightning.reset();
    this.lightningTimer = 2.5 + Math.random() * 4;
    this.skyFlash = 0;

    this.windVec.x = Math.sin(p.windDeg * DEG) * p.windSpeed;
    this.windVec.z = -Math.cos(p.windDeg * DEG) * p.windSpeed;
    this.weather = {
      rain: p.rain, snow: p.snow, overcast: p.cloud, humidity: p.humidity, storm: p.storm,
      wind: this.windVec, turbulence: p.turb, presetName: p.name, night: p.night,
    };

    // cloud sprite look
    const dayTint = new THREE.Color(p.sunColor).lerp(new THREE.Color(0xffffff), 0.55);
    if (p.night > 0.6) dayTint.set(p.hemiSky).multiplyScalar(1.1);
    else if (p.storm > 0.6) dayTint.set('#5d6772');
    else if (p.id === 'golden') dayTint.set('#ffd1a0');
    else if (p.id === 'dawn') dayTint.set('#f0c0c4');
    const visible = p.cloud > 0.12;
    this.cloudGroup.visible = visible;
    for (const sp of this.cloudSprites) {
      const d = sp.userData;
      sp.material.color.copy(dayTint);
      sp.material.opacity = clamp(p.cloudAlpha * d.baseOpacity * (0.3 + p.cloud * 0.8), 0, 0.95);
    }

    // env-map rebuild
    this.envUniforms.uZenith.value.set(p.zenith);
    this.envUniforms.uHorizon.value.set(p.horizon);
    this.envUniforms.uGround.value.set(p.hemiGround).multiplyScalar(0.35 + p.night * 0.1);
    this.envUniforms.uSunDir.value.copy(sunDir);
    this.envUniforms.uSunColor.value.set(p.sunColor).multiplyScalar(clamp(p.sunInt * 0.45, 0.15, 1.6));
    this.envUniforms.uNight.value = p.night;
    try {
      const rt = this.pmrem.fromScene(this.envScene, 0.02, 0.1, 100);
      this.scene.environment = rt.texture;
      if (this.envRT) this.envRT.dispose();
      this.envRT = rt;
    } catch (err) {
      console.warn('Env map rebuild failed', err);
    }
    return p;
  }

  strike(cameraPos, playerPos) {
    this.lightning.strike(cameraPos, playerPos);
    this.skyFlash = 1;
    if (this.onLightning) this.onLightning();
  }

  update(dt, t, camera, focusPos, playing = true) {
    this.elapsed = t;
    const U = this.U;
    U.uCameraPos.value.copy(camera.position);
    U.uTime.value = t;
    this.sky.position.copy(camera.position);

    // Sun + shadow frustum track the player / hangar aircraft
    const focus = focusPos || camera.position;
    this.sun.target.position.set(focus.x, Math.max(0, focus.y - 20), focus.z);
    this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunDir, 320);
    this.sun.target.updateMatrixWorld();

    // Lightning during storms
    let flash = 0;
    const p = this.preset;
    if (playing && p.storm > 0.4) {
      this.lightningTimer -= dt;
      if (this.lightningTimer <= 0) {
        this.strike(camera.position, focus);
        this.lightningTimer = (2.2 + Math.random() * 5.2) / clamp(p.storm, 0.5, 1);
      }
    }
    flash = this.lightning.update(dt);
    this.skyFlash = Math.max(0, this.skyFlash - dt * 2.6);
    const thunder = clamp(Math.max(flash, this.skyFlash * 0.5 * (p.storm > 0.4 ? 1 : 0)), 0, 1.4);
    U.uLightning.value = p.storm > 0.4 ? thunder * (0.65 + 0.35 * p.storm) : 0;
    this.skyUniforms.uSkyFlash.value = this.skyFlash;
    this.hemi.intensity = p.hemiInt + U.uLightning.value * 1.6;

    // precipitation
    this.precip.update(dt, t, camera, this.windVec, this.renderer.domElement.height, camera.fov);

    // cloud sprites wrap around the focus position
    if (this.cloudGroup.visible) {
      const span = 16000, half = span / 2, drift = this.windVec;
      for (const sp of this.cloudSprites) {
        const d = sp.userData;
        d.ox += drift.x * 1.6 * dt; d.oz += drift.z * 1.6 * dt;
        const x = ((d.ox - focus.x + half) % span + span) % span - half + focus.x;
        const z = ((d.oz - focus.z + half) % span + span) % span - half + focus.z;
        sp.position.set(x, d.oy, z);
      }
    }
    return U.uLightning.value;
  }
}
