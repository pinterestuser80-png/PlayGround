// CAD call generation, scene step scripts and scene staging plans.
import { CALL_TEMPLATES, POIS } from './calls.js';
import { fmtTime, pick, clamp } from './data.js';
import { makeCallNumber } from './state.js';

const byPriority = (p) => CALL_TEMPLATES.filter(t => t.priority === p);
const P1 = byPriority(1), P2 = byPriority(2), P3 = byPriority(3);

// Base steps per call kind. Evidence / arrest / EMS steps are injected dynamically.
const STEPS_BY_KIND = {
  interview: ['Arrive and secure the scene', 'Locate and interview the reporting party', 'Check the area for evidence', 'Interview the involved subject', 'Advise disposition and clear the call'],
  disturbance: ['Arrive and separate the parties', 'Interview the reporting party', 'Interview the involved subject', 'Document scene findings', 'Mediate and advise disposition'],
  accident: ['Arrive and secure the scene with cones', 'Check on involved parties', 'Exchange driver information', 'Document damage and evidence', 'Clear the roadway'],
  vehicle: ['Check on the stranded motorist', 'Secure the shoulder with cones', 'Arrange roadside assistance'],
  shoplift: ['Speak with loss prevention', 'Recover the merchandise', 'Interview the detained subject', 'Review camera evidence'],
  alarm: ['Check the perimeter', 'Search the interior', 'Document scene findings', 'Secure the property'],
  lost: ['Gather a description from the reporting party', 'Broadcast the description and check the area', 'Search nearby with K9 and assisting units', 'Document outcome'],
  welfare: ['Attempt contact at the residence', 'Check with neighbors and property management', 'Verify welfare and document disposition'],
  medical: ['Secure the scene and don PPE', 'Assess and assist the patient', 'Turn patient care over to EMS'],
  fire: ['Establish a perimeter', 'Assist with evacuation', 'Coordinate with Fire command', 'Document scene findings'],
  traffic: ['Arrive and secure the scene with cones', 'Identify involved drivers', 'Document damage and evidence', 'Clear the scene'],
  parking: ['Inspect the vehicle', 'Check registration and ownership', 'Tag or tow the vehicle'],
  animal: ['Locate the animal', 'Contain the animal', 'Coordinate with animal control'],
  major: ['Establish command and a perimeter', 'Coordinate with Fire and EMS on scene', 'Secure the scene and interview witnesses', 'Document evidence and photographs'],
  officer: ['Locate the requesting unit', 'Assist with subject control', 'Document scene findings'],
  lostchild: ['Gather a description from the parent', 'Check the playground and surrounding area', 'Review camera evidence', 'Locate the child and reunite with parent'],
};

function stepLog(label, call) {
  const l = label.toLowerCase();
  if (l.includes('detain')) return 'The subject was advised of Miranda rights and placed in handcuffs. Suspect is now in custody — transport to HCP HQ Intake for booking.';
  if (l.includes('arrive') && (l.includes('secure') || l.includes('perimeter'))) return 'Arrived on scene and secured the immediate area. No active threats observed.';
  if (l.includes('establish')) return 'Established command and set a perimeter. Scene is contained.';
  if (l.includes('separate')) return 'Separated the involved parties and de-escalated the confrontation.';
  if (l.includes('cone') || l.includes('roadway') || l.includes('shoulder')) return 'Deployed traffic cones and established a safe work zone for responders and motorists.';
  if (l.includes('exchange') || l.includes('driver') || l.includes('information')) return 'Identified the involved drivers and exchanged license, registration and insurance information.';
  if (l.includes('evidence') || l.includes('photo') || l.includes('camera') || l.includes('process')) return 'Photographed and documented the scene. Potential evidence was identified, logged and secured.';
  if (l.includes('ems') || l.includes('ems') || /patient|assist the|turn care|check on involved/.test(l)) return 'Assisted EMS with patient assessment and turned over care. Patient is stable.';
  if (l.includes('perimeter')) return 'Checked the perimeter of the property. No signs of forced entry were observed.';
  if (l.includes('search')) return 'Conducted a systematic search of the property. Nothing further was located.';
  if (l.includes('interview') || l.includes('speak') || l.includes('statement') || l.includes('gather')) return 'Conducted the interview and documented the statement in the incident log.';
  if (l.includes('coordinate')) return 'Coordinated with Fire and EMS command. Resources were assigned and the scene is under control.';
  if (l.includes('mediate') || l.includes('advise') || l.includes('clear')) return 'Advised the parties of their options and cleared the call without further incident.';
  if (l.includes('tow') || l.includes('tag')) return 'Vehicle was tagged and the registered owner was notified.';
  if (l.includes('animal')) return 'The animal was safely contained and turned over to Harris County Animal Control.';
  if (l.includes('child')) return 'The child was located, evaluated and reunited with the parent.';
  if (l.includes('broadcast') || l.includes('description')) return 'Description was broadcast to surrounding units and the area was canvassed.';
  return `Completed field action: ${label}. Details documented in the incident log.`;
}

const EVIDENCE_STEP_RE = /evidence|photo|camera|process|check the area|document scene|document damage|review/;

function classifyStep(label, template, index, total) {
  const l = label.toLowerCase();
  // Only the explicit custody command counts as an arrest step; phrases like
  // "Interview the detained subject" describe an interview, not a new arrest.
  if (l.startsWith('detain the suspect') || l.includes('take the suspect into custody')) return 'arrest';
  if (index === total - 1) return 'done';
  if (EVIDENCE_STEP_RE.test(l)) return template.evidence ? 'evidence' : 'info';
  if (/ems|patient|turn care/.test(l)) return template.ems ? 'ems' : 'info';
  return 'info';
}

export function buildSteps(template, rng = Math.random) {
  const base = (STEPS_BY_KIND[template.kind] || STEPS_BY_KIND.interview).slice();
  const raw = [];
  const shouldArrest = !!template.arrest && rng() < (template.arrestChance ?? 0.5);
  // Avoid injecting an arrest step into calls where the final step already implies resolution
  for (const label of base) raw.push(label);
  if (shouldArrest) {
    // insert before the last (closing) step, or at end if short
    const at = Math.max(1, raw.length - 1);
    raw.splice(at, 0, 'Detain the suspect and apply handcuffs');
  }
  // Every call that lists physical evidence must include a step to collect it.
  if (template.evidence) {
    const hasEvidenceStep = raw.slice(0, -1).some(l => EVIDENCE_STEP_RE.test(l.toLowerCase()));
    if (!hasEvidenceStep) raw.splice(Math.max(1, raw.length - 1), 0, 'Photograph and document the potential evidence');
  }
  const steps = raw.map((label, i) => ({
    label, kind: classifyStep(label, template, i, raw.length), done: false, log: stepLog(label, { template }),
  }));
  return { steps, shouldArrest };
}

const POI_BY_ID = new Map(POIS.map(p => [p.id, p]));

export function poiById(id) { return POI_BY_ID.get(id) || POIS[0]; }

function weightedPick(list, weights) {
  const total = weights.reduce((a, b) => a + b, 0);
  if (total <= 0) return list[0];
  let r = Math.random() * total;
  for (let i = 0; i < list.length; i++) { r -= weights[i]; if (r <= 0) return list[i]; }
  return list[list.length - 1];
}

export function pickCallTemplate(clockMin = 14 * 60, rng = Math.random) {
  // Slightly more emergency calls during evening hours; mostly routine/urgent.
  const hour = (clockMin / 60) % 24;
  const w1 = 0.16 + (hour >= 18 ? 0.06 : 0), w2 = 0.46, w3 = 0.38 - (hour >= 18 ? 0.06 : 0);
  const roll = rng();
  const pool = roll < w1 ? P1 : roll < w1 + w2 ? P2 : P3;
  return pick(pool);
}

export function pickPoiForTemplate(template, avoidIds = []) {
  const matches = POIS.filter(p => p.tags.some(t => template.tags.includes(t)));
  const filtered = matches.filter(p => !avoidIds.includes(p.id));
  const list = filtered.length ? filtered : matches;
  if (!list.length) return pick(POIS);
  const weights = list.map(p => 1 + p.tags.filter(t => template.tags.includes(t)).length);
  return weightedPick(list, weights);
}

export function createCall(profile, clockMin, avoidIds = []) {
  const template = pickCallTemplate(clockMin);
  const poi = pickPoiForTemplate(template, avoidIds);
  const { steps, shouldArrest } = buildSteps(template);
  const id = (profile.counters.call || 0) + 1; // provisional; finalized by makeCallNumber
  const number = makeCallNumber(profile);
  const officer = profile.name.replace(/^Officer\s+/i, '');
  const call = {
    id, number, templateId: template.id, code: template.code, title: template.title, priority: template.priority,
    kind: template.kind, desc: template.desc, caller: template.caller, xp: template.xp, theme: template.theme,
    evidenceLabel: template.evidence || '', cctv: template.cctv || 0, ems: !!template.ems, fire: !!template.fire,
    poi, address: `${poi.address} — ${poi.name}`, x: poi.x, z: poi.z,
    anchor: { x: poi.x, z: poi.z }, state: 'pending', steps, stepIndex: 0, evidence: [], caseId: null,
    willArrest: shouldArrest, arrested: false, booked: false, hasSubject: !!template.arrest || shouldArrest || ['disturbance', 'traffic', 'shoplift', 'domestic'].includes(template.kind),
    receivedAt: performance.now(), expiresAt: performance.now() + 120000, timeLabel: fmtTime(clockMin / 60), officer, badge: '4417',
    logs: [],
  };
  return call;
}

// Staging plan for a call scene; offsets are relative to the resolved anchor.
export function scenePlan(call) {
  const kind = call.kind;
  const actors = [];
  const push = (role, opts, dx, dz, mode) => actors.push({ role, dx, dz, mode, ...opts });
  if (kind === 'medical' || (call.ems && ['major', 'fire'].includes(kind))) {
    push('victim', { lying: true }, 0.4, -0.2, 'idle');
    push('bystander', { uniform: null, cpr: true }, 0.4, 0.9, 'cpr');
    push('ems', { uniform: null, role: 'ems' }, 2.6, 0.4, 'talk');
    if (call.ems) push('ems', { uniform: null, role: 'ems' }, 3.4, 1.3, 'idle');
  } else {
    push('rp', { role: 'rp' }, 2.4, 1.8, 'talk');
    push('witness', { role: 'witness' }, -2.8, 0.8, 'idle');
    if (call.hasSubject) push('suspect', { role: 'suspect' }, -0.6, 2.6, 'talk');
    if (['accident', 'major', 'traffic'].includes(kind)) push('victim', { role: 'victim' }, 1.4, -2.0, 'talk');
    if (call.fire) push('fire', { uniform: null, role: 'fire' }, 3.8, -1.8, 'talk');
  }
  const cones = ['accident', 'major', 'traffic', 'fire', 'vehicle', 'obstruction', 'parking'].includes(call.theme);
  const cars = ['accident', 'major'].includes(call.theme) ? 2 : 0;
  return { actors, cones, cars, cpr: kind === 'medical' || !!call.cpr };
}

export { CALL_TEMPLATES, POIS };
