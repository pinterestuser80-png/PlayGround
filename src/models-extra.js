// K9 companion, helicopter, traffic cone and small world props.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const std = (color, rough = 0.75, metal = 0.02) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });

export const DOG_BREEDS = {
  shepherd: { name: 'German Shepherd', fur: 0x8a5d36, fur2: 0x211813, label: 'K9' },
  malinois: { name: 'Belgian Malinois', fur: 0xb98246, fur2: 0x2a1d14, label: 'K9' },
  lab: { name: 'Labrador Retriever', fur: 0xd7b47a, fur2: 0xb8925b, label: 'K9' },
};

export function createDog(breedId = 'shepherd', name = 'Rex') {
  const b = DOG_BREEDS[breedId] || DOG_BREEDS.shepherd;
  const root = new THREE.Group(); root.name = 'k9';
  const body = new THREE.Group(); root.add(body);
  const mFur = std(b.fur, 0.9), mFur2 = std(b.fur2, 0.9), mDark = std(0x111214, 0.45, 0.15), mNose = std(0x090a0b, 0.3, 0.1);
  const mHarness = std(0xd8b13c, 0.6, 0.1, { emissive: 0x4d3a08, emissiveIntensity: 0.25 });
  const mTongue = std(0xc86370, 0.6);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.46, 5, 12), mFur); torso.rotation.x = Math.PI / 2; torso.position.set(0, 0.52, -0.02); torso.castShadow = true; body.add(torso);
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.185, 12, 10), mFur); chest.position.set(0, 0.53, 0.24); chest.scale.set(1, 1.05, 1.1); chest.castShadow = true; body.add(chest);
  const rump = new THREE.Mesh(new THREE.SphereGeometry(0.165, 12, 10), mFur); rump.position.set(0, 0.5, -0.3); body.add(rump);
  // dark saddle
  const saddle = new THREE.Mesh(new RoundedBoxGeometry(0.29, 0.13, 0.42, 2, 0.06), mFur2); saddle.position.set(0, 0.65, -0.04); body.add(saddle);
  // harness vest
  const vest = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.26, 0.26, 2, 0.06), mHarness); vest.position.set(0, 0.55, 0.1); body.add(vest);
  const vestFront = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.07, 0.015), std(0x1b2a43, 0.7, 0)); vestFront.position.set(0, 0.61, 0.235); body.add(vestFront);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.14, 0.27, 10), mFur); neck.position.set(0, 0.72, 0.32); neck.rotation.x = 0.55; neck.castShadow = true; body.add(neck);
  const headG = new THREE.Group(); headG.position.set(0, 0.86, 0.42); body.add(headG);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.135, 12, 10), mFur); skull.scale.set(0.95, 0.92, 1.08); skull.castShadow = true; headG.add(skull);
  const snout = new THREE.Mesh(new RoundedBoxGeometry(0.13, 0.1, 0.21, 2, 0.045), mFur); snout.position.set(0, -0.035, 0.145); headG.add(snout);
  const snoutTop = new THREE.Mesh(new RoundedBoxGeometry(0.13, 0.055, 0.21, 2, 0.025), mFur2); snoutTop.position.set(0, -0.002, 0.14); headG.add(snoutTop);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 6), mNose); nose.position.set(0, -0.015, 0.255); nose.scale.set(1.1, 0.85, 0.8); headG.add(nose);
  const tongue = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.015, 0.09, 2, 0.015), mTongue); tongue.position.set(0, -0.085, 0.19); tongue.visible = false; headG.add(tongue);
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.15, 6), mFur2); ear.position.set(s * 0.085, 0.155, -0.015); ear.rotation.z = -s * 0.2; ear.castShadow = true; headG.add(ear);
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 6), mFur); inner.position.set(s * 0.083, 0.15, 0.012); inner.rotation.z = -s * 0.2; headG.add(inner);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), mNose); eye.position.set(s * 0.062, 0.035, 0.112); headG.add(eye);
    const brow = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 5), mFur2); brow.position.set(s * 0.06, 0.06, 0.105); brow.scale.set(1.2, 0.5, 0.6); headG.add(brow);
  }
  // legs
  const legs = [];
  for (const [sx, sz, front] of [[1, 0.26, 1], [-1, 0.26, 1], [1, -0.29, 0], [-1, -0.29, 0]]) {
    const leg = new THREE.Group(); leg.position.set(sx * 0.125, 0.48, sz); body.add(leg);
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.22, 4, 8), mFur); upper.position.y = -0.15; upper.castShadow = true; leg.add(upper);
    const knee = new THREE.Group(); knee.position.y = -0.3; leg.add(knee);
    const lower = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.19, 4, 8), mFur); lower.position.y = -0.13; knee.add(lower);
    const paw = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.065, 0.17, 2, 0.025), mFur2); paw.position.set(0, -0.245, 0.035); knee.add(paw);
    legs.push({ leg, knee, front });
  }
  const tail = new THREE.Group(); tail.position.set(0, 0.6, -0.42); body.add(tail);
  const tailMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.28, 4, 8), mFur); tailMesh.position.y = -0.14; tailMesh.rotation.x = 0.35; tail.add(tailMesh);
  const tailTip = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), mFur2); tailTip.position.set(0, -0.29, 0.1); tail.add(tailTip);
  // leash ring
  const leashRing = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.01, 6, 12), std(0xc9cdd2, 0.25, 0.9)); leashRing.position.set(0, 0.68, 0.24); leashRing.rotation.x = Math.PI / 2; body.add(leashRing);

  const state = { breed: b, name, phase: Math.random() * 6, mood: 80, energy: 80, hunger: 80, bond: 40, mode: 'idle' };
  root.userData.dog = { state, body, headG, tail, legs, tongue };
  root.scale.setScalar(0.92);
  return root;
}

export function animateDog(dog, dt, speed = 0, mode) {
  const d = dog.userData.dog; const s = d.state; const m = mode || s.mode;
  s.phase += dt * (mode === 'search' ? 13 : mode === 'run' ? 11 : 7) * Math.max(0.4, speed / 1.4);
  const p = s.phase, t = performance.now() * 0.001;
  if (m === 'sit') {
    d.body.position.y = -0.1; d.body.rotation.x = -0.22;
    d.legs[0].leg.rotation.x = -0.05; d.legs[1].leg.rotation.x = -0.05; d.legs[2].leg.rotation.x = 1.15; d.legs[3].leg.rotation.x = 1.15;
    d.legs[0].knee.rotation.x = 0; d.legs[1].knee.rotation.x = 0; d.legs[2].knee.rotation.x = 1.65; d.legs[3].knee.rotation.x = 1.65;
    d.tail.rotation.z = Math.sin(t * 5) * 0.25; d.headG.rotation.x = 0.05;
  } else {
    const moving = speed > 0.25 || m === 'run' || m === 'search' || m === 'follow';
    d.body.position.y = moving ? Math.abs(Math.sin(p * 2)) * 0.025 : Math.sin(t * 2) * 0.006;
    d.body.rotation.x = m === 'search' ? 0.08 : 0;
    d.legs.forEach((l, i) => { const ph = p + (l.front ? 0 : Math.PI) + (i % 2 ? Math.PI : 0); l.leg.rotation.x = moving ? Math.sin(ph) * (m === 'search' ? 0.85 : 0.6) : (l.front ? 0 : 0.05); l.knee.rotation.x = moving ? Math.max(0, Math.sin(ph - 0.7)) * 0.7 : (l.front ? 0 : 0.12); });
    d.tail.rotation.z = Math.sin(t * (moving ? 9 : 5)) * 0.45; d.tail.rotation.x = m === 'search' ? -0.4 : -0.1;
    d.headG.rotation.x = m === 'search' ? -0.1 + Math.sin(p) * 0.18 : Math.sin(t * 1.5) * 0.05;
    d.headG.rotation.y = m === 'search' ? Math.sin(p * 0.5) * 0.45 : Math.sin(t * 0.7) * 0.15;
  }
  d.tongue.visible = m === 'run' || m === 'search' || m === 'follow';
}

export function createHelicopter(opts = {}) {
  const root = new THREE.Group(); root.name = 'helicopter';
  const body = new THREE.Group(); root.add(body);
  const paint = new THREE.MeshPhysicalMaterial({ color: opts.paint ?? 0xf1f3f5, metalness: 0.55, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 1.2 });
  const paint2 = new THREE.MeshPhysicalMaterial({ color: opts.paint2 ?? 0x132b49, metalness: 0.55, roughness: 0.3, clearcoat: 0.8 });
  const gold = std(0xd9b13d, 0.35, 0.65);
  const black = std(0x14171b, 0.55, 0.3);
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x183044, metalness: 0.4, roughness: 0.05, transparent: true, opacity: 0.72, envMapIntensity: 2, clearcoat: 1, side: THREE.DoubleSide });
  const tyre = std(0x101113, 0.9, 0.0);

  // Main cabin / fuselage
  const cabin = new THREE.Mesh(new THREE.SphereGeometry(1.35, 24, 16), paint); cabin.scale.set(1.0, 1.05, 1.55); cabin.position.set(0, 1.85, 0.35); cabin.castShadow = true; body.add(cabin);
  const belly = new THREE.Mesh(new THREE.SphereGeometry(1.18, 20, 12), paint2); belly.scale.set(0.86, 0.7, 1.58); belly.position.set(0, 1.38, 0.38); body.add(belly);
  // cockpit bubble
  const cockpit = new THREE.Mesh(new THREE.SphereGeometry(1.18, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), glass); cockpit.scale.set(0.97, 1.0, 1.38); cockpit.position.set(0, 1.95, 0.74); cockpit.rotation.x = 0.38; cockpit.renderOrder = 2; body.add(cockpit);
  // cabin windows
  for (const s of [-1, 1]) {
    const win = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.6, 0.9, 2, 0.1), glass); win.position.set(s * 1.3, 2.05, -0.12); body.add(win);
    const win2 = new THREE.Mesh(new RoundedBoxGeometry(0.04, 0.5, 0.62, 2, 0.08), glass); win2.position.set(s * 1.26, 2.02, 0.74); body.add(win2);
  }
  // roof / engine cowling
  const cowl = new THREE.Mesh(new RoundedBoxGeometry(1.2, 0.62, 2.3, 2, 0.25), paint); cowl.position.set(0, 2.94, 0.05); cowl.castShadow = true; body.add(cowl);
  const cowlTop = new THREE.Mesh(new RoundedBoxGeometry(0.75, 0.3, 1.3, 2, 0.12), paint2); cowlTop.position.set(0, 3.3, -0.1); body.add(cowlTop);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.03, 0.14, 2.6), gold); stripe.position.set(0, 1.72, 0.15); body.add(stripe);
  // tail boom
  const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.42, 4.4, 14), paint); boom.rotation.x = Math.PI / 2; boom.position.set(0, 2.03, -3.2); boom.castShadow = true; body.add(boom);
  const boomStripe = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.34, 2.1, 14, 1, true), paint2); boomStripe.rotation.x = Math.PI / 2; boomStripe.position.set(0, 2.03, -3.7); body.add(boomStripe);
  const fin = new THREE.Mesh(new RoundedBoxGeometry(0.12, 1.5, 0.9, 2, 0.06), paint2); fin.position.set(0, 2.65, -5.14); fin.rotation.x = -0.3; body.add(fin);
  const tailStab = new THREE.Mesh(new RoundedBoxGeometry(1.7, 0.07, 0.5, 2, 0.04), paint); tailStab.position.set(0, 2.1, -4.75); body.add(tailStab);
  // skids
  for (const s of [-1, 1]) {
    const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.0, 10), black); skid.rotation.x = Math.PI / 2; skid.position.set(s * 0.95, 0.36, 0.3); body.add(skid);
    const tipF = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.02, 0.4, 8), black); tipF.rotation.x = Math.PI / 2.6; tipF.position.set(s * 0.95, 0.48, 1.9); body.add(tipF);
    for (const z of [-0.6, 0.9]) { const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.1, 8), black); strut.position.set(s * 0.72, 0.92, z); strut.rotation.z = s * 0.38; body.add(strut); }
  }
  // rotor mast & blades
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.42, 12), black); mast.position.set(0, 3.62, -0.1); body.add(mast);
  const rotor = new THREE.Group(); rotor.position.set(0, 3.86, -0.1); body.add(rotor);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.14, 12), black); rotor.add(hub);
  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.045, 5.9, 2, 0.04), black); blade.position.set(0, 0, 3.0); const arm = new THREE.Group(); arm.rotation.y = (i * Math.PI) / 2; const holder = new THREE.Group(); holder.add(blade); blade.rotation.y = Math.PI / 2; blade.position.set(3.0, 0, 0); holder.add(blade); arm.add(holder); rotor.add(arm); }
  const disc = new THREE.Mesh(new THREE.RingGeometry(1.0, 5.95, 36), new THREE.MeshBasicMaterial({ color: 0xcfd6dd, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); disc.rotation.x = -Math.PI / 2; disc.position.y = 3.88; body.add(disc);
  // tail rotor
  const tailRotor = new THREE.Group(); tailRotor.position.set(0.22, 2.62, -5.15); body.add(tailRotor);
  for (let i = 0; i < 2; i++) { const b = new THREE.Mesh(new RoundedBoxGeometry(0.035, 1.25, 0.12, 2, 0.025), black); b.rotation.x = (i * Math.PI) / 2; tailRotor.add(b); }
  // markings
  const badge = new THREE.Mesh(new THREE.CircleGeometry(0.28, 5), gold); badge.position.set(1.335, 1.95, 0.18); badge.rotation.y = Math.PI / 2; badge.rotation.z = Math.PI; body.add(badge);
  // searchlight
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.11, 0.26, 12), black); lamp.rotation.x = Math.PI / 2; lamp.position.set(0.85, 0.75, 1.55); body.add(lamp);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.125, 12), new THREE.MeshStandardMaterial({ color: 0xfff5d8, emissive: 0xfff0c0, emissiveIntensity: 2.2 })); lens.position.set(0.85, 0.75, 1.69); body.add(lens);
  // antenna
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 0.9, 6), black); ant.position.set(0, 1.7, -0.9); body.add(ant);
  // interior hints: seats
  for (const x of [-0.52, 0.52]) { const seat = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.75, 0.4, 2, 0.08), std(0x1c232c, 0.85, 0)); seat.position.set(x, 1.82, 0.85); body.add(seat); }
  const dash = new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.25, 0.35, 2, 0.08), black); dash.position.set(0, 1.78, 1.72); body.add(dash);

  const state = { rotor, tailRotor, disc, body, rotorSpeed: 0, lightOn: false };
  root.userData.heli = state;
  return root;
}
export function animateHeli(heli, dt, throttle = 0, flying = false) {
  const s = heli.userData.heli;
  const target = flying ? 1 : Math.max(0, throttle) * 0.55;
  s.rotorSpeed += (target - s.rotorSpeed) * Math.min(1, dt * (flying ? 2.5 : 1.0));
  const spd = s.rotorSpeed;
  s.rotor.rotation.y += dt * spd * 34;
  s.tailRotor.rotation.x += dt * spd * 46;
  s.disc.material.opacity = spd * 0.13;
  s.disc.rotation.z += dt * spd * 2;
}

export function createCone() {
  const g = new THREE.Group();
  const orange = std(0xf06a1d, 0.7, 0.0, { emissive: 0x572006, emissiveIntensity: 0.25 });
  const white = std(0xf1f2ed, 0.45, 0.05, { emissive: 0x555555, emissiveIntensity: 0.3 });
  const base = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.06, 0.46, 2, 0.03), orange); base.position.y = 0.03; base.castShadow = true; g.add(base);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.62, 16), orange); cone.position.y = 0.36; cone.castShadow = true; g.add(cone);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.104, 0.13, 0.12, 16, 1, true), white); band.position.y = 0.37; g.add(band);
  return g;
}
