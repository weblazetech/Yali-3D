import * as THREE from 'three';
import { type Models, createMolar, createCrown, createPreparedTooth, createImplant } from './models';
import { createMolarGeometry } from './tooth-mesh';

export interface Treatment3DModel {
  root: THREE.Group;
  base: THREE.Group;
  middle: THREE.Group;
  top: THREE.Group;
  assembled: { base: number; middle: number; top: number };
  explodedOffsets: { base: number; middle: number; top: number };
}

function centreVertically(group: THREE.Group): THREE.Group {
  const wrapper = new THREE.Group();
  wrapper.add(group);
  const box = new THREE.Box3().setFromObject(group);
  const centre = (box.min.y + box.max.y) / 2;
  group.position.y -= centre;
  return wrapper;
}

// 1. Dental Implants
export function buildImplantModel(models: Models): Treatment3DModel {
  const orig = createImplant(models);
  return {
    root: orig.root,
    base: orig.fixture,
    middle: orig.connector,
    top: orig.crown,
    assembled: { base: orig.assembled.fixture, middle: orig.assembled.connector, top: orig.assembled.crown },
    explodedOffsets: { base: 0, middle: 0.32, top: 0.65 },
  };
}

// 2. Dental Crowns
export function buildCrownModel(models: Models): Treatment3DModel {
  const root = new THREE.Group();

  // Base: Prepared natural tooth stump & roots
  const base = new THREE.Group();
  const roots = new THREE.Mesh(createMolarGeometry(), models.dentin);
  roots.scale.set(1.4, 1.2, 1.4);
  roots.position.y = -0.7;
  base.add(roots);

  const prepStump = createPreparedTooth(models);
  prepStump.position.y = -0.15;
  base.add(prepStump);

  // Middle: Margin ring
  const middle = new THREE.Group();
  const marginRing = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.04, 12, 48), models.band);
  marginRing.rotation.x = Math.PI / 2;
  marginRing.position.y = 0.05;
  middle.add(marginRing);

  // Top: Aesthetic Zirconia Crown
  const top = new THREE.Group();
  const crownCap = createCrown(models);
  crownCap.scale.setScalar(0.72);
  top.add(crownCap);

  const assembled = { base: -0.2, middle: 0.05, top: 0.42 };
  base.position.y = assembled.base;
  middle.position.y = assembled.middle;
  top.position.y = assembled.top;

  root.add(base, middle, top);
  root.rotation.set(0.08, -0.32, 0);

  return {
    root: centreVertically(root),
    base,
    middle,
    top,
    assembled,
    explodedOffsets: { base: 0, middle: 0.25, top: 0.62 },
  };
}

// 3. Dental Bridges
export function buildBridgeModel(models: Models): Treatment3DModel {
  const root = new THREE.Group();

  // Base: Two prepared pillar abutment teeth (left & right)
  const base = new THREE.Group();
  const leftStump = createPreparedTooth(models);
  leftStump.scale.setScalar(0.75);
  leftStump.position.set(-0.75, -0.1, 0);
  base.add(leftStump);

  const rightStump = createPreparedTooth(models);
  rightStump.scale.setScalar(0.75);
  rightStump.position.set(0.75, -0.1, 0);
  base.add(rightStump);

  // Middle: Ridge support zone
  const middle = new THREE.Group();
  const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 0.2, 32), models.collar);
  ridge.position.set(0, -0.25, 0);
  middle.add(ridge);

  // Top: 3-Unit Monolithic Bridge (Retainer, Pontic, Retainer)
  const top = new THREE.Group();
  const leftCrown = createCrown(models);
  leftCrown.scale.setScalar(0.54);
  leftCrown.position.set(-0.75, 0, 0);

  const pontic = createCrown(models);
  pontic.scale.setScalar(0.56);
  pontic.position.set(0, 0.02, 0);

  const rightCrown = createCrown(models);
  rightCrown.scale.setScalar(0.54);
  rightCrown.position.set(0.75, 0, 0);

  // Connecting bar
  const connectorBar = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.18, 0.25), models.pearl);
  connectorBar.position.set(0, -0.05, 0);

  top.add(leftCrown, pontic, rightCrown, connectorBar);

  const assembled = { base: -0.2, middle: -0.1, top: 0.38 };
  base.position.y = assembled.base;
  middle.position.y = assembled.middle;
  top.position.y = assembled.top;

  root.add(base, middle, top);
  root.rotation.set(0.1, -0.28, 0);

  return {
    root: centreVertically(root),
    base,
    middle,
    top,
    assembled,
    explodedOffsets: { base: 0, middle: 0.2, top: 0.6 },
  };
}

// 4. Root Canal Treatment (RCT)
export function buildRctModel(models: Models): Treatment3DModel {
  const root = new THREE.Group();

  // Base: Hermetically sealed root canals with coral-orange gutta-percha cones
  const base = new THREE.Group();
  const guttaMat = new THREE.MeshStandardMaterial({ color: 0xeb5937, roughness: 0.3 });

  // Two canal cones inside the roots
  const canalLeft = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.1, 16), guttaMat);
  canalLeft.rotation.x = Math.PI;
  canalLeft.position.set(-0.25, -0.45, 0);

  const canalRight = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.1, 16), guttaMat);
  canalRight.rotation.x = Math.PI;
  canalRight.position.set(0.25, -0.45, 0);

  base.add(canalLeft, canalRight);

  // Middle: Pulp Chamber and Dentin structure
  const middle = new THREE.Group();
  const toothBody = new THREE.Mesh(createMolarGeometry(), models.dentin);
  toothBody.scale.setScalar(1.4);
  toothBody.position.y = -0.3;
  middle.add(toothBody);

  // Top: Coronal seal & Ceramic restoration
  const top = new THREE.Group();
  const crownCap = createCrown(models);
  crownCap.scale.setScalar(0.72);
  crownCap.position.y = 0.2;
  top.add(crownCap);

  const assembled = { base: -0.1, middle: 0, top: 0.42 };
  base.position.y = assembled.base;
  middle.position.y = assembled.middle;
  top.position.y = assembled.top;

  root.add(base, middle, top);
  root.rotation.set(0.08, -0.35, 0);

  return {
    root: centreVertically(root),
    base,
    middle,
    top,
    assembled,
    explodedOffsets: { base: -0.2, middle: 0, top: 0.62 },
  };
}

// 5. Zygomatic Implants
export function buildZygomaticModel(models: Models): Treatment3DModel {
  const root = new THREE.Group();

  // Base: Zygoma cheekbone anchorage block
  const base = new THREE.Group();
  const boneMat = new THREE.MeshStandardMaterial({ color: 0xe6d7c3, roughness: 0.6 });
  const cheekbone = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.45, 1.0), boneMat);
  cheekbone.position.set(0.3, 0.7, 0);
  base.add(cheekbone);

  // Middle: Extra-long 45-degree angled titanium fixture (35–55mm)
  const middle = new THREE.Group();
  const longFixture = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.12, 2.1, 32), models.titanium);
  longFixture.rotation.z = Math.PI / 4; // 45 deg angle
  longFixture.position.set(0.1, 0.1, 0);

  const threadGeom = new THREE.TorusGeometry(0.22, 0.02, 8, 36);
  for (let i = 0; i < 7; i++) {
    const thread = new THREE.Mesh(threadGeom, models.titanium);
    thread.rotation.x = Math.PI / 2;
    thread.position.set(0.4 + i * 0.08, 0.4 + i * 0.08, 0);
    longFixture.add(thread);
  }
  middle.add(longFixture);

  // Top: Multi-unit abutment and fixed prosthetic tooth
  const top = new THREE.Group();
  const angledAbutment = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.14, 0.45, 6), models.abutment);
  angledAbutment.position.set(-0.65, -0.65, 0);

  const crown = createCrown(models);
  crown.scale.setScalar(0.62);
  crown.position.set(-0.65, -0.3, 0);
  top.add(angledAbutment, crown);

  const assembled = { base: 0, middle: 0, top: 0 };
  root.add(base, middle, top);
  root.rotation.set(0.06, -0.3, 0);

  return {
    root: centreVertically(root),
    base,
    middle,
    top,
    assembled,
    explodedOffsets: { base: 0.25, middle: 0, top: -0.45 },
  };
}

// 6. Dental Fillings
export function buildFillingModel(models: Models): Treatment3DModel {
  const root = new THREE.Group();

  // Base: Natural tooth root structure
  const base = new THREE.Group();
  const tooth = new THREE.Mesh(createMolarGeometry(), models.dentin);
  tooth.scale.setScalar(1.5);
  tooth.position.y = -0.4;
  base.add(tooth);

  // Middle: Prepared cavity preparation boundary
  const middle = new THREE.Group();
  const prepBox = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.22, 0.55), models.band);
  prepBox.position.set(0, 0.35, 0);
  middle.add(prepBox);

  // Top: Multi-layered biomimetic composite resin inlay
  const top = new THREE.Group();
  const compositeMat = new THREE.MeshPhysicalMaterial({
    color: 0xfffcf6,
    roughness: 0.18,
    clearcoat: 0.7,
  });
  const inlay = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.2, 0.52), compositeMat);
  inlay.position.set(0, 0.35, 0);
  top.add(inlay);

  const assembled = { base: 0, middle: 0, top: 0 };
  root.add(base, middle, top);
  root.rotation.set(0.18, -0.32, 0);

  return {
    root: centreVertically(root),
    base,
    middle,
    top,
    assembled,
    explodedOffsets: { base: 0, middle: 0.15, top: 0.52 },
  };
}

// 7. Dental Braces & Aligners
export function buildAlignerModel(models: Models): Treatment3DModel {
  const root = new THREE.Group();

  // Base: Dental arch teeth segment (3 anterior teeth)
  const base = new THREE.Group();
  [-0.55, 0, 0.55].forEach((x) => {
    const t = createMolar(models);
    t.scale.setScalar(0.58);
    t.position.set(x, 0, -Math.abs(x) * 0.15);
    base.add(t);
  });

  // Middle: Ceramic bracket nodes & titanium archwire
  const middle = new THREE.Group();
  const wire = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.025, 8, 32, Math.PI * 0.7), models.titanium);
  wire.rotation.x = Math.PI / 2;
  wire.position.set(0, 0.05, 0.3);
  middle.add(wire);

  // Top: Transparent medical thermoplastic aligner tray
  const top = new THREE.Group();
  const alignerMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.08,
    transmission: 0.85,
    transparent: true,
    opacity: 0.65,
    clearcoat: 0.9,
  });
  const tray = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.12, 16, 48, Math.PI * 0.8), alignerMat);
  tray.rotation.x = Math.PI / 2;
  tray.position.set(0, 0.05, 0.3);
  top.add(tray);

  const assembled = { base: 0, middle: 0, top: 0.02 };
  root.add(base, middle, top);
  root.rotation.set(0.12, -0.25, 0);

  return {
    root: centreVertically(root),
    base,
    middle,
    top,
    assembled,
    explodedOffsets: { base: 0, middle: 0.22, top: 0.58 },
  };
}

// 8. Hybrid Dentures (All-on-4 Full-Arch)
export function buildHybridDentureModel(models: Models): Treatment3DModel {
  const root = new THREE.Group();

  // Base: 4 Titanium Implant Fixtures spread across arch
  const base = new THREE.Group();
  [-0.8, -0.3, 0.3, 0.8].forEach((x, i) => {
    const fix = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.09, 1.0, 24), models.titanium);
    fix.position.set(x, -0.5, -Math.abs(x) * 0.2);
    if (i === 0) fix.rotation.z = 0.28;
    if (i === 3) fix.rotation.z = -0.28;
    base.add(fix);
  });

  // Middle: Multi-Unit abutments & titanium reinforcement bar
  const middle = new THREE.Group();
  const bar = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.06, 8, 48, Math.PI * 0.75), models.titanium);
  bar.rotation.x = Math.PI / 2;
  bar.position.set(0, 0.05, 0.3);
  middle.add(bar);

  // Top: Monolithic Full-Arch Horseshoe Zirconia Prosthesis
  const top = new THREE.Group();
  const archTeeth = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.18, 16, 64, Math.PI * 0.75), models.pearl);
  archTeeth.rotation.x = Math.PI / 2;
  archTeeth.position.set(0, 0.28, 0.3);
  top.add(archTeeth);

  const assembled = { base: -0.2, middle: 0.05, top: 0.32 };
  root.add(base, middle, top);
  root.rotation.set(0.12, -0.28, 0);

  return {
    root: centreVertically(root),
    base,
    middle,
    top,
    assembled,
    explodedOffsets: { base: 0, middle: 0.25, top: 0.6 },
  };
}

// 9. Kids Dentistry
export function buildPediatricModel(models: Models): Treatment3DModel {
  const root = new THREE.Group();

  // Base: Primary milk molar tooth
  const base = new THREE.Group();
  const milkTooth = createMolar(models);
  milkTooth.scale.setScalar(0.85);
  base.add(milkTooth);

  // Middle: Deep fissure grooves
  const middle = new THREE.Group();
  const fissureMesh = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.03, 8, 24), models.dentin);
  fissureMesh.rotation.x = Math.PI / 2;
  fissureMesh.position.y = 0.42;
  middle.add(fissureMesh);

  // Top: Bioactive protective cavity sealant barrier (fluoride shield)
  const top = new THREE.Group();
  const shieldMat = new THREE.MeshPhysicalMaterial({
    color: 0x4fc3f7,
    roughness: 0.2,
    transmission: 0.6,
    transparent: true,
    opacity: 0.8,
  });
  const sealantShield = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 16), shieldMat);
  sealantShield.scale.set(1, 0.15, 1);
  sealantShield.position.y = 0.46;
  top.add(sealantShield);

  const assembled = { base: 0, middle: 0, top: 0 };
  root.add(base, middle, top);
  root.rotation.set(0.15, -0.3, 0);

  return {
    root: centreVertically(root),
    base,
    middle,
    top,
    assembled,
    explodedOffsets: { base: 0, middle: 0.18, top: 0.52 },
  };
}

// 10. Preventive Dentistry
export function buildPreventiveModel(models: Models): Treatment3DModel {
  const root = new THREE.Group();

  // Base: Healthy natural tooth
  const base = new THREE.Group();
  const molar = createMolar(models);
  molar.scale.setScalar(0.95);
  base.add(molar);

  // Middle: Calculus / tartar plaque collar deposit
  const middle = new THREE.Group();
  const tartarMat = new THREE.MeshStandardMaterial({ color: 0xd9cbb6, roughness: 0.7 });
  const tartarRing = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.08, 12, 36), tartarMat);
  tartarRing.rotation.x = Math.PI / 2;
  tartarRing.position.y = 0.05;
  middle.add(tartarRing);

  // Top: Ultrasonic piezoelectric scaling instrument tip
  const top = new THREE.Group();
  const scalerTip = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.015, 0.9, 16), models.titanium);
  scalerTip.rotation.z = Math.PI / 3;
  scalerTip.position.set(0.55, 0.35, 0.2);
  top.add(scalerTip);

  const assembled = { base: 0, middle: 0, top: 0 };
  root.add(base, middle, top);
  root.rotation.set(0.12, -0.35, 0);

  return {
    root: centreVertically(root),
    base,
    middle,
    top,
    assembled,
    explodedOffsets: { base: 0, middle: -0.15, top: 0.48 },
  };
}

// 11. Oral & Maxillofacial Care (Impacted Wisdom Tooth)
export function buildWisdomToothModel(models: Models): Treatment3DModel {
  const root = new THREE.Group();

  // Base: Mandibular bone channel & Inferior Alveolar Nerve Canal
  const base = new THREE.Group();
  const boneMat = new THREE.MeshStandardMaterial({ color: 0xe8dcce, roughness: 0.65 });
  const jawbone = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.6, 1.2), boneMat);
  jawbone.position.y = -0.65;

  const nerveMat = new THREE.MeshStandardMaterial({ color: 0xf5a623, roughness: 0.3 });
  const nerveCanal = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.5, 24), nerveMat);
  nerveCanal.rotation.z = Math.PI / 2;
  nerveCanal.position.set(0, -0.62, 0.1);

  base.add(jawbone, nerveCanal);

  // Middle: 2nd Standing Molar (upright)
  const middle = new THREE.Group();
  const uprightMolar = createMolar(models);
  uprightMolar.scale.setScalar(0.72);
  uprightMolar.position.set(-0.55, 0, 0);
  middle.add(uprightMolar);

  // Top: Horizontally Impacted 3rd Molar (tilted 75 degrees towards 2nd molar)
  const top = new THREE.Group();
  const impactedMolar = createMolar(models);
  impactedMolar.scale.setScalar(0.7);
  impactedMolar.rotation.z = Math.PI * 0.42; // tilted sideways
  impactedMolar.position.set(0.45, -0.05, 0);
  top.add(impactedMolar);

  const assembled = { base: -0.2, middle: 0, top: 0 };
  root.add(base, middle, top);
  root.rotation.set(0.1, -0.25, 0);

  return {
    root: centreVertically(root),
    base,
    middle,
    top,
    assembled,
    explodedOffsets: { base: 0, middle: 0, top: 0.55 },
  };
}

// Factory router
export function createTreatmentModel(slug: string, models: Models): Treatment3DModel {
  switch (slug) {
    case 'dental-implants':
      return buildImplantModel(models);
    case 'dental-crowns':
      return buildCrownModel(models);
    case 'dental-bridges':
      return buildBridgeModel(models);
    case 'root-canal-treatment':
      return buildRctModel(models);
    case 'zygomatic-implants':
      return buildZygomaticModel(models);
    case 'dental-fillings':
      return buildFillingModel(models);
    case 'dental-braces-aligners':
      return buildAlignerModel(models);
    case 'hybrid-dentures':
      return buildHybridDentureModel(models);
    case 'kids-dentistry':
      return buildPediatricModel(models);
    case 'preventive-dentistry':
      return buildPreventiveModel(models);
    case 'oral-maxillofacial-care':
      return buildWisdomToothModel(models);
    default:
      return buildImplantModel(models);
  }
}
