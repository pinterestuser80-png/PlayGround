// Coastal international airport: runway 09/27, taxiways, apron, terminal,
// control tower, hangars, fuel farm, radar, vehicles and breakable props.
import * as THREE from 'three';

const E = 28; // airport elevation
const col = (hex) => new THREE.Color(hex);
const rand = (a, b) => a + Math.random() * (b - a);

function canvasTex(w, h, draw, repeat = false) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  return t;
}

function runwayTexture() {
  return canvasTex(2048, 160, (x, W, H) => {
    x.fillStyle = '#3b3d40'; x.fillRect(0, 0, W, H);
    // asphalt grain & tyre rubber streaks
    for (let i = 0; i < 5200; i++) { x.fillStyle = `rgba(${Math.random() > .5 ? 255 : 0},${Math.random() > .5 ? 255 : 0},${Math.random() > .5 ? 255 : 0},${Math.random() * 0.035})`; x.fillRect(Math.random() * W, Math.random() * H, rand(1, 5), rand(1, 3)); }
    for (const cx of [470, 630, 1418, 1578]) {
      const g = x.createLinearGradient(cx - 130, 0, cx + 130, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, 'rgba(10,10,10,0.32)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.fillRect(cx - 130, 63, 260, 34);
    }
    // shoulder darker edges
    const edge = x.createLinearGradient(0, 0, 0, H); edge.addColorStop(0, 'rgba(0,0,0,0.32)'); edge.addColorStop(0.07, 'rgba(0,0,0,0)'); edge.addColorStop(0.93, 'rgba(0,0,0,0)'); edge.addColorStop(1, 'rgba(0,0,0,0.32)');
    x.fillStyle = edge; x.fillRect(0, 0, W, H);
    x.fillStyle = '#e9e8e2';
    // side stripes
    x.fillRect(0, 13, W, 3); x.fillRect(0, H - 16, W, 3);
    // centerline
    for (let px = 248; px < W - 240; px += 92) x.fillRect(px, H / 2 - 2.5, 52, 5);
    // threshold piano keys
    for (const base of [112, W - 112 - 86]) {
      for (let i = 0; i < 8; i++) { const yy = 25 + i * 14.2 + (i > 3 ? 8 : 0); x.fillRect(base, yy, 86, 9); }
    }
    // touchdown zone blocks & aiming point
    for (const base of [330, 446, 1390, 1506]) {
      for (const yy of [37, 99]) x.fillRect(base, yy, 64, 24);
    }
    // numbers
    x.save(); x.translate(208, H / 2); x.rotate(Math.PI / 2); x.fillStyle = '#eceae4'; x.font = '900 84px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('09', 0, 0); x.restore();
    x.save(); x.translate(W - 208, H / 2); x.rotate(-Math.PI / 2); x.fillStyle = '#eceae4'; x.font = '900 84px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('27', 0, 0); x.restore();
    // yellow displaced threshold chevrons at both ends
    x.strokeStyle = '#e8c93a'; x.lineWidth = 5;
    for (const bx of [30, W - 30]) {
      const dir = bx < 100 ? 1 : -1;
      for (let k = 0; k < 3; k++) { const x0 = bx + dir * k * 22; x.beginPath(); x.moveTo(x0, 30); x.lineTo(x0 + dir * 16, H / 2); x.lineTo(x0, H - 30); x.stroke(); }
    }
  });
}
function concreteTexture(base = '#8f9291') {
  return canvasTex(256, 256, (x, W, H) => {
    x.fillStyle = base; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 2200; i++) { const v = Math.random() > .5 ? 255 : 0; x.fillStyle = `rgba(${v},${v},${v},${Math.random() * 0.05})`; x.fillRect(Math.random() * W, Math.random() * H, rand(1, 4), rand(1, 4)); }
    x.strokeStyle = 'rgba(0,0,0,0.22)'; x.lineWidth = 1.5;
    for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * W / 4, 0); x.lineTo(i * W / 4, H); x.stroke(); x.beginPath(); x.moveTo(0, i * H / 4); x.lineTo(W, i * H / 4); x.stroke(); }
    x.fillStyle = 'rgba(0,0,0,0.05)';
    for (let i = 0; i < 16; i++) x.fillRect(Math.floor(Math.random() * 4) * W / 4 + 2, Math.floor(Math.random() * 4) * H / 4 + 2, W / 4 - 4, H / 4 - 4);
  }, true);
}
function buildingTex(base, glass1, glass2, warm = 0.35) {
  return canvasTex(256, 256, (x, W, H) => {
    x.fillStyle = base; x.fillRect(0, 0, W, H);
    x.fillStyle = 'rgba(0,0,0,0.12)'; x.fillRect(0, 0, W, 10); x.fillRect(0, 0, 10, H);
    const cols = 4, rows = 4, pad = 16, ww = (W - pad * (cols + 1)) / cols, wh = (H - pad * (rows + 1)) / rows;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const px = pad + c * (ww + pad), py = pad + r * (wh + pad);
      const g = x.createLinearGradient(px, py, px + ww, py + wh);
      const lit = Math.random() < warm;
      if (lit) { g.addColorStop(0, '#ffe1a2'); g.addColorStop(1, '#d99a4d'); }
      else { g.addColorStop(0, glass1); g.addColorStop(0.55, glass2); g.addColorStop(1, glass1); }
      x.fillStyle = g; x.fillRect(px, py, ww, wh);
      x.fillStyle = 'rgba(0,0,0,0.28)'; x.fillRect(px + ww / 2 - 1.5, py, 3, wh); x.fillRect(px, py + wh * 0.66, ww, 2);
    }
  }, true);
}

export function buildAirport(world) {
  const scene = world.scene, g = new THREE.Group(); g.name = 'airport'; scene.add(g);
  const colliders = world.colliders, breakables = world.breakables, animated = world.animatables;
  const addBoxCol = (x, z, hx, hz, top, label, base = E) => colliders.push({ type: 'box', x, z, hx, hz, baseY: base, top, label });
  const addCylCol = (x, z, r, top, label, base = E) => colliders.push({ type: 'cyl', x, z, r, baseY: base, top, label });

  const matAsphalt = new THREE.MeshStandardMaterial({ map: concreteTexture('#44474a'), roughness: 0.92, metalness: 0.04 });
  const matConcrete = new THREE.MeshStandardMaterial({ map: concreteTexture('#8f9291'), roughness: 0.9 });
  const matLine = new THREE.MeshBasicMaterial({ color: 0xe6c63c });
  const matWhite = new THREE.MeshStandardMaterial({ color: 0xf1efe8, roughness: 0.5, metalness: 0.15 });
  const matRoof = new THREE.MeshStandardMaterial({ color: 0xbfc5c9, roughness: 0.42, metalness: 0.62 });
  const matDarkGlass = new THREE.MeshStandardMaterial({ color: 0x16364c, roughness: 0.08, metalness: 0.86, emissive: col(0x113044), emissiveIntensity: 0.75 });
  const matSteel = new THREE.MeshStandardMaterial({ color: 0x98a1a8, roughness: 0.45, metalness: 0.8 });
  const matTower = new THREE.MeshStandardMaterial({ color: 0xe9e4da, roughness: 0.62 });

  // ---- paved surfaces -------------------------------------------------------
  const rwTex = runwayTexture();
  const runwayMat = new THREE.MeshStandardMaterial({ map: rwTex, roughness: 0.86, metalness: 0.05 });
  const shoulder = new THREE.Mesh(new THREE.PlaneGeometry(1104, 76), matAsphalt); shoulder.rotation.x = -Math.PI / 2; shoulder.position.set(0, E + 0.025, 0); shoulder.receiveShadow = true; g.add(shoulder);
  const runway = new THREE.Mesh(new THREE.PlaneGeometry(1080, 54), runwayMat); runway.rotation.x = -Math.PI / 2; runway.position.set(0, E + 0.075, 0); runway.receiveShadow = true; g.add(runway);
  // overrun blast pads
  for (const sx of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(34, 44), matAsphalt); p.rotation.x = -Math.PI / 2; p.position.set(sx * 556, E + 0.06, 0); p.receiveShadow = true; g.add(p); }

  const apron = new THREE.Mesh(new THREE.PlaneGeometry(1060, 152), matConcrete); apron.rotation.x = -Math.PI / 2; apron.position.set(0, E + 0.04, 177); apron.receiveShadow = true; g.add(apron);
  const taxi = new THREE.Mesh(new THREE.PlaneGeometry(1050, 24), matAsphalt); taxi.rotation.x = -Math.PI / 2; taxi.position.set(0, E + 0.05, 82); taxi.receiveShadow = true; g.add(taxi);
  // taxiway centreline + edge lights (lines)
  const addLine = (w, d, x, z, y = E + 0.085) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), matLine); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); g.add(m); return m; };
  addLine(1040, 0.55, 0, 82);
  addLine(0.55, 24, -540, 82); addLine(0.55, 24, 540, 82);
  for (const cx of [-420, 420]) addLine(0.55, 52, cx, 55.5);
  // high-speed angled exit markings near both ends
  for (const cx of [-250, 250]) {
    const l = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 54), matLine); l.rotation.x = -Math.PI / 2; l.rotation.z = cx < 0 ? 0.5 : -0.5; l.position.set(cx, E + 0.086, 55); g.add(l);
    const t = new THREE.Mesh(new THREE.PlaneGeometry(22, 58), matAsphalt); t.rotation.x = -Math.PI / 2; t.position.set(cx, E + 0.045, 55); t.receiveShadow = true; g.add(t);
  }
  // apron safety lines / parking stand markings
  for (let i = -3; i <= 3; i++) {
    const l = addLine(0.4, 86, i * 110 - 30, 150, E + 0.088);
    x3Parking(g, i * 110 - 30, 135, matLine, matLine);
  }
  function x3Parking() { /* parking lead-in lines drawn as part of stand marking below */ }
  for (let i = -3; i <= 3; i++) {
    const cx = i * 110 - 30;
    const arc = new THREE.Mesh(new THREE.RingGeometry(5.4, 5.8, 24, 1, 0.2, 1.9), matLine); arc.rotation.x = -Math.PI / 2; arc.position.set(cx, E + 0.089, 178); g.add(arc);
    const bar = new THREE.Mesh(new THREE.PlaneGeometry(11, 0.7), matLine); bar.rotation.x = -Math.PI / 2; bar.position.set(cx, E + 0.089, 185); g.add(bar);
  }

  // ---- runway / approach lighting (instanced, vertex-coloured) -------------
  {
    const pts = [];
    for (let x = -520; x <= 520; x += 34) { pts.push([x, -29.5, 0xfff2c8]); pts.push([x, 29.5, 0xfff2c8]); }
    for (let z = -22; z <= 22; z += 5.5) { pts.push([-544.5, z, 0x39ff7e]); pts.push([544.5, z, 0xff3b30]); }
    // approach lead-in lights
    for (let x = -568; x >= -740; x -= 22) { pts.push([x, 0, 0xffffff]); pts.push([x, -8, 0xffffff]); pts.push([x, 8, 0xffffff]); }
    const mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.22, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffffff }), pts.length);
    const d = new THREE.Object3D();
    pts.forEach((p, i) => { d.position.set(p[0], E + 0.48, p[1]); d.updateMatrix(); mesh.setMatrixAt(i, d.matrix); mesh.setColorAt(i, col(p[2])); });
    mesh.frustumCulled = false; g.add(mesh);
  }

  // ---- terminal -------------------------------------------------------------
  {
    const tx = -150, tz = 228, W = 188, D = 36;
    const glassTex = buildingTex('#dfe4e6', '#1d3f56', '#7ba5bd', 0.55); glassTex.repeat.set(6, 1.2);
    const facadeMat = new THREE.MeshStandardMaterial({ map: glassTex, roughness: 0.24, metalness: 0.45, emissive: col(0x4a3a22), emissiveIntensity: 0.35 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(W, 13, D), facadeMat); body.position.set(tx, E + 6.5, tz); body.castShadow = true; body.receiveShadow = true; g.add(body);
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(D * 0.52, D * 0.52, W + 6, 24, 1, false, 0, Math.PI), matRoof);
    roof.rotation.z = Math.PI / 2; roof.rotation.y = 0; roof.scale.set(1, 1, 0.42); roof.position.set(tx, E + 12.5, tz); roof.castShadow = true; g.add(roof);
    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(W + 12, 0.8, D + 8), matWhite); roofSlab.position.set(tx, E + 13.2, tz); g.add(roofSlab);
    // rooftop signage
    const signTex = canvasTex(512, 64, (x, w, h) => { x.fillStyle = '#12253a'; x.fillRect(0, 0, w, h); x.fillStyle = '#f4efe4'; x.font = '700 38px Arial Narrow, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('MERIDIAN COASTAL INTERNATIONAL', w / 2, h / 2 + 2); });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(62, 7.6), new THREE.MeshBasicMaterial({ map: signTex })); sign.position.set(tx, E + 20.5, tz - 8); g.add(sign);
    // jet bridges
    for (const jx of [-200, -100]) {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 30, 14), matWhite); tube.rotation.x = Math.PI / 2; tube.position.set(jx, E + 4.2, 193); tube.castShadow = true; g.add(tube);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(2.18, 2.18, 8, 14), matDarkGlass); band.rotation.x = Math.PI / 2; band.position.set(jx, E + 4.2, 193); g.add(band);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(5.2, 4, 5), matSteel); cab.position.set(jx, E + 4, 178); g.add(cab);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.65, 3.2, 8), matSteel); leg.position.set(jx, E + 1.5, 185); g.add(leg);
    }
    // forecourt palm-ish planters & entrance canopy
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(70, 0.7, 9), matWhite); canopy.position.set(tx, E + 6.2, tz + 23); g.add(canopy);
    for (const px of [-34, -17, 0, 17, 34]) { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 6.2, 8), matSteel); post.position.set(tx + px, E + 3.1, tz + 26.5); g.add(post); }
    addBoxCol(tx, tz, W / 2 + 4, D / 2 + 3, E + 20, 'Terminal');
  }

  // ---- control tower --------------------------------------------------------
  {
    const tx = 62, tz = 216;
    const base = new THREE.Mesh(new THREE.BoxGeometry(26, 10, 18), new THREE.MeshStandardMaterial({ color: 0xd9d4ca, roughness: 0.7 })); base.position.set(tx, E + 5, tz); base.castShadow = true; g.add(base);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 5.6, 34, 18), matTower); shaft.position.set(tx, E + 10 + 17, tz); shaft.castShadow = true; g.add(shaft);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 5.4, 2.2, 20), matTower); collar.position.set(tx, E + 44, tz); g.add(collar);
    const cab = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 6.0, 5.2, 20), matDarkGlass); cab.position.set(tx, E + 47.4, tz); cab.castShadow = true; g.add(cab);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const m = new THREE.Mesh(new THREE.BoxGeometry(0.26, 5.3, 0.26), matSteel); m.position.set(tx + Math.cos(a) * 6.75, E + 47.4, tz + Math.sin(a) * 6.75); g.add(m); }
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(8.4, 8.4, 0.9, 24), matRoof); roof.position.set(tx, E + 50.4, tz); roof.castShadow = true; g.add(roof);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 8, 8), matSteel); mast.position.set(tx, E + 54.6, tz); g.add(mast);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff3b30 })); beacon.position.set(tx, E + 58.8, tz); g.add(beacon);
    animated.push({ update: (dt, t) => { beacon.material.color.setHex(Math.sin(t * 2.6) > 0.4 ? 0xff3b30 : 0x3a0c0a); } });
    addCylCol(tx, tz, 8.8, E + 52, 'Control Tower');
  }

  // ---- hangars --------------------------------------------------------------
  for (const hx of [-420, 318]) {
    const hz = 190, W = 88, D = 54, wallH = 11, roofR = D * 0.5;
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xaab1b6, roughness: 0.55, metalness: 0.45 });
    const box = new THREE.Mesh(new THREE.BoxGeometry(W, wallH, D), wallMat); box.position.set(hx, E + wallH / 2, hz); box.castShadow = true; box.receiveShadow = true; g.add(box);
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(roofR, roofR, W + 2, 26), matRoof); roof.rotation.z = Math.PI / 2; roof.scale.set(1, 1, 0.4); roof.position.set(hx, E + wallH, hz); roof.castShadow = true; g.add(roof);
    // hangar door
    const doorTex = canvasTex(512, 128, (x, w, h) => { x.fillStyle = '#3d4750'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,0.12)'; x.lineWidth = 2; for (let i = 0; i < 30; i++) { x.beginPath(); x.moveTo(i * 18, 0); x.lineTo(i * 18, h); x.stroke(); } x.fillStyle = '#f2b632'; x.fillRect(0, 8, w, 5); x.fillStyle = 'rgba(255,255,255,0.7)'; x.font = '700 22px Arial'; x.fillText(hx < 0 ? 'HANGAR A' : 'HANGAR B', 18, h - 16); });
    const door = new THREE.Mesh(new THREE.PlaneGeometry(52, 10), new THREE.MeshStandardMaterial({ map: doorTex, roughness: 0.6, metalness: 0.4 })); door.position.set(hx, E + 5.1, hz - D / 2 - 0.06); g.add(door);
    addBoxCol(hx, hz, W / 2, D / 2, E + wallH + roofR * 0.4, hx < 0 ? 'Hangar A' : 'Hangar B');
    // glowing interior slit
    const slit = new THREE.Mesh(new THREE.PlaneGeometry(48, 0.4), new THREE.MeshBasicMaterial({ color: 0xffe3b0 })); slit.position.set(hx, E + 10.25, hz - D / 2 - 0.08); g.add(slit);
  }

  // ---- fuel farm (highly explosive breakable tanks) --------------------------
  const fuelMat = new THREE.MeshStandardMaterial({ color: 0xf0eee7, roughness: 0.43, metalness: 0.35 });
  for (let i = 0; i < 3; i++) {
    const fx = 438 + i * 28, fz = 186, fh = 15;
    const tg = new THREE.Group(); tg.position.set(fx, E, fz);
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(8.6, 8.6, fh, 24), fuelMat); tank.position.y = fh / 2; tank.castShadow = true; tg.add(tank);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(8.6, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), fuelMat); dome.scale.y = 0.32; dome.position.y = fh; tg.add(dome);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(8.68, 8.68, 1.6, 24), new THREE.MeshStandardMaterial({ color: 0xd8412f, roughness: 0.5 })); band.position.y = fh * 0.62; tg.add(band);
    const ladder = new THREE.Mesh(new THREE.BoxGeometry(0.7, fh, 0.15), matSteel); ladder.position.set(0, fh / 2, -8.7); tg.add(ladder);
    const label = new THREE.Mesh(new THREE.PlaneGeometry(7, 2.4), new THREE.MeshBasicMaterial({ map: canvasTex(256, 96, (x, w, h) => { x.fillStyle = '#d8412f'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = '700 28px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('JET A-1', w / 2, h / 2); }), transparent: false }));
    label.position.set(0, fh * 0.36, -8.63); label.rotation.y = Math.PI; tg.add(label);
    g.add(tg);
    breakables.push({ mesh: tg, x: fx, y: E + fh * 0.5, z: fz, r: 9.4, h: fh + 3, kind: 'fuel', explode: true, broken: false, label: 'Fuel Tank' });
    addCylCol(fx, fz, 9.2, E + fh + 3, 'Fuel Tank');
  }
  // containment bund
  const bund = new THREE.Mesh(new THREE.BoxGeometry(94, 0.8, 30), matConcrete); bund.position.set(466, E + 0.42, 186); g.add(bund);

  // ---- radar, windsock, light masts ------------------------------------------
  {
    const rx = 168, rz = 258;
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.85, 16, 10), matSteel); mast.position.set(rx, E + 8, rz); mast.castShadow = true; g.add(mast);
    const dishG = new THREE.Group(); dishG.position.set(rx, E + 17, rz);
    const dish = new THREE.Mesh(new THREE.SphereGeometry(5.2, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.36), new THREE.MeshStandardMaterial({ color: 0xe9ecef, roughness: 0.5, metalness: 0.25, side: THREE.DoubleSide }));
    dish.rotation.x = Math.PI * 0.68; dish.position.y = 2.0; dishG.add(dish);
    const feed = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 4, 6), matSteel); feed.position.set(0, 3.6, -1.6); feed.rotation.x = 0.4; dishG.add(feed);
    g.add(dishG);
    animated.push({ update: (dt) => { dishG.rotation.y += dt * 0.55; } });
    addCylCol(rx, rz, 2.2, E + 21, 'Radar Mast');
  }
  {
    // orange/white striped windsock
    const wx = -492, wz = 108;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 8, 8), matSteel); pole.position.set(wx, E + 4, wz); g.add(pole);
    const sockG = new THREE.Group(); sockG.position.set(wx, E + 7.6, wz);
    const sock = new THREE.Mesh(new THREE.ConeGeometry(0.75, 3.6, 12, 1, true), new THREE.MeshStandardMaterial({ color: 0xff6b2b, roughness: 0.8, side: THREE.DoubleSide }));
    sock.rotation.z = Math.PI / 2; sock.position.x = 1.8; sockG.add(sock);
    g.add(sockG);
    animated.push({ update: (dt, t) => { sockG.rotation.y = 0.9 + Math.sin(t * 1.3) * 0.12 + Math.sin(t * 3.7) * 0.05; sockG.rotation.z = -0.12 + Math.sin(t * 2.1) * 0.08; } });
  }
  const mastMat = new THREE.MeshStandardMaterial({ color: 0x8f979e, roughness: 0.5, metalness: 0.7 });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xfff1c9 });
  for (const mx of [-486, -250, -10, 230, 482]) {
    const mz = 103.5, hgt = 21;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.55, hgt, 8), mastMat); pole.position.set(mx, E + hgt / 2, mz); pole.castShadow = true; g.add(pole);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.3, 0.5), mastMat); bar.position.set(mx, E + hgt, mz); g.add(bar);
    for (const dx of [-2.1, 0, 2.1]) { const lp = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.5, 0.9), lampMat); lp.position.set(mx + dx, E + hgt + 0.2, mz - 0.25); g.add(lp); }
    addCylCol(mx, mz, 0.9, E + hgt, 'Light Mast');
  }

  // ---- apron service vehicles & cargo props ----------------------------------
  function truck(x, z, ry, kind = 'fuel') {
    const v = new THREE.Group(); v.position.set(x, E + 0.07, z); v.rotation.y = ry;
    const cabMat = new THREE.MeshStandardMaterial({ color: kind === 'fuel' ? 0xe0662a : 0xf0f0ea, roughness: 0.5, metalness: 0.3 });
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.45, 7.2), matSteel); chassis.position.y = 0.85; v.add(chassis);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.0, 2.2), cabMat); cab.position.set(0, 2.0, -2.2); cab.castShadow = true; v.add(cab);
    const winds = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.75, 0.06), matDarkGlass); winds.position.set(0, 2.35, -3.32); v.add(winds);
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 4.2, 14), matWhite); tank.rotation.x = Math.PI / 2; tank.position.set(0, 2.15, 1.05); tank.castShadow = true; v.add(tank);
    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(1.07, 1.07, 0.55, 14), new THREE.MeshStandardMaterial({ color: 0xf2b632, roughness: 0.5 })); stripe.rotation.x = Math.PI / 2; stripe.position.set(0, 2.15, 1.05); v.add(stripe);
    for (const wz of [-2.3, 1.2, 2.4]) for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.4, 12), new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.9 })); w.rotation.z = Math.PI / 2; w.position.set(s * 1.18, 0.55, wz); v.add(w); }
    g.add(v); addBoxCol(x, z, 2.2, 4.4, E + 3.2, 'Service Vehicle');
  }
  truck(-238, 148, 0.2); truck(122, 118, -1.25, 'stairs');
  // belt loader & baggage carts
  {
    const bx = 232, bz = 126;
    const cart = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.2, 3.2), new THREE.MeshStandardMaterial({ color: 0x587b95, roughness: 0.6 })); cart.position.set(bx, E + 1.2, bz); cart.rotation.y = 0.4; cart.castShadow = true; g.add(cart);
    const cart2 = cart.clone(); cart2.material = new THREE.MeshStandardMaterial({ color: 0xb45a3c, roughness: 0.7 }); cart2.position.set(bx + 5.5, E + 1.2, bz + 2.4); g.add(cart2);
  }
  // breakable cargo crates near the apron
  const crateGeo = new THREE.BoxGeometry(1.9, 1.6, 1.9);
  const crateMats = [0xb7894e, 0x9a6e3a, 0xc49a5c].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85 }));
  const cratePositions = [[84, 122, 0], [86.2, 122, 0], [85.1, 122, 1.9], [84.8, 123.8, 0], [-52, 166, 0], [-49.8, 166.3, 0.3], [20, 156, 0], [22.2, 156.5, 0]];
  cratePositions.forEach(([cx, cz, lift], i) => {
    const m = new THREE.Mesh(crateGeo, crateMats[i % 3]); m.position.set(cx, E + 0.07 + 0.8 + lift, cz); m.rotation.y = (i * 0.37) % 1.2; m.castShadow = true; g.add(m);
    breakables.push({ mesh: m, x: cx, y: E + 0.9 + lift, z: cz, r: 1.6, h: 2, kind: 'crate', explode: false, broken: false, label: 'Cargo Crate' });
  });

  return g;
}
