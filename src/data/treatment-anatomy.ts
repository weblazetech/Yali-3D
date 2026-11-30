export interface TreatmentAnatomyItem {
  slug: string;
  eyebrow: string;
  title: string;
  desc: string;
  labels: {
    top: string;
    middle: string;
    base: string;
  };
  legend: Array<{
    term: string;
    desc: string;
  }>;
  hintAssembled: string;
  hintExploded: string;
}

export const treatmentAnatomyData: Record<string, TreatmentAnatomyItem> = {
  'dental-implants': {
    slug: 'dental-implants',
    eyebrow: 'INTERACTIVE 3D ANATOMY',
    title: 'Anatomy of a Genuine Straumann® Swiss Implant',
    desc: 'Toggle between assembled and exploded perspectives to inspect how the surgical titanium fixture, custom CAD/CAM abutment, and monolithic zirconia crown integrate with your bone.',
    labels: {
      top: 'Zirconia Crown',
      middle: 'Abutment Connector',
      base: 'Straumann® Fixture',
    },
    legend: [
      { term: 'Crown', desc: 'The visible replacement tooth, custom-milled from monolithic aesthetic zirconia.' },
      { term: 'Connector', desc: 'High-precision titanium abutment locking the crown securely to the fixture.' },
      { term: 'Implant', desc: 'SLA-active surgical titanium fixture osseointegrating directly into jawbone.' },
    ],
    hintAssembled: 'Assembled view. Illustration only, not to scale.',
    hintExploded: 'Exploded view revealing fixture, connector, and crown components.',
  },

  'zygomatic-implants': {
    slug: 'zygomatic-implants',
    eyebrow: 'ADVANCED MAXILLOFACIAL 3D ANATOMY',
    title: 'Anatomy of a Cheekbone-Anchored Zygomatic Implant',
    desc: 'Inspect how extra-long angled titanium fixtures anchor securely into dense zygoma bone, bypassing maxillary sinus cavities for patients with severe upper bone loss.',
    labels: {
      top: 'Fixed Prosthetic Tooth',
      middle: 'Angled Titanium Fixture',
      base: 'Zygoma Bone Anchor',
    },
    legend: [
      { term: 'Fixed Prosthetic', desc: 'Immediate-load rigid prosthetic tooth restoring permanent chewing ability.' },
      { term: 'Angled Fixture', desc: '35–55mm titanium implant placed at a 45° angle bypassing sinus cavities.' },
      { term: 'Cheekbone Base', desc: 'Anchorage in cortical zygomatic bone with 98%+ long-term success.' },
    ],
    hintAssembled: 'Assembled view showing cortical cheekbone anchorage.',
    hintExploded: 'Exploded view showing multi-unit prosthetic separation.',
  },

  'root-canal-treatment': {
    slug: 'root-canal-treatment',
    eyebrow: 'MICROSCOPIC ENDODONTIC 3D ANATOMY',
    title: 'Internal Anatomy of Single-Sitting Root Canal Therapy',
    desc: 'Inspect how infected pulp tissue is completely debrided under microscope magnification and hermetically sealed to the root tip with biocompatible gutta-percha.',
    labels: {
      top: 'Coronal Ceramic Seal',
      middle: 'Debrided Pulp Chamber',
      base: 'Sealed Gutta-Percha Canals',
    },
    legend: [
      { term: 'Coronal Seal', desc: 'Biomimetic core foundation and ceramic seal protecting against re-infection.' },
      { term: 'Pulp Chamber', desc: 'Chemo-mechanically disinfected chamber cleared of bacterial pathogens.' },
      { term: 'Sealed Canals', desc: 'Thermoplastic gutta-percha filling each root canal branch to 0.1mm accuracy.' },
    ],
    hintAssembled: 'Assembled tooth view showing restored coronal anatomy.',
    hintExploded: 'Exploded view revealing internal sealed root canal anatomy.',
  },

  'dental-crowns': {
    slug: 'dental-crowns',
    eyebrow: 'PROSTHODONTIC 3D ANATOMY',
    title: 'Anatomy of a Precision CAD/CAM Zirconia Crown',
    desc: 'Inspect how a custom-milled monolithic zirconia crown seats over a prepared natural tooth core with sub-gingival chamfer margins.',
    labels: {
      top: 'Monolithic Zirconia Cap',
      middle: 'Chamfer Margin Seal',
      base: 'Prepared Dentin Core',
    },
    legend: [
      { term: 'Zirconia Cap', desc: 'Diamond-milled monolithic ceramic engineered for lifelong bite strength.' },
      { term: 'Margin Seal', desc: 'Precision sub-millimeter perimeter margin preventing bacterial micro-leakage.' },
      { term: 'Prepared Core', desc: 'Preserved vital tooth dentin stump shaped to receive the protective crown.' },
    ],
    hintAssembled: 'Assembled view showing flush crown-to-margin seating.',
    hintExploded: 'Exploded view revealing the internal prepared tooth stump.',
  },

  'dental-bridges': {
    slug: 'dental-bridges',
    eyebrow: 'RESTORATIVE 3D ANATOMY',
    title: 'Anatomy of a 3-Unit Fixed Dental Bridge',
    desc: 'Inspect how twin abutment retainer crowns support a middle pontic tooth to bridge missing tooth gaps without removable dentures.',
    labels: {
      top: '3-Unit Bridge Prosthesis',
      middle: 'Suspended Center Pontic',
      base: 'Pillar Support Teeth',
    },
    legend: [
      { term: 'Fixed Bridge', desc: 'Continuous monolithic zirconia structure restoring unbroken dental arch.' },
      { term: 'Center Pontic', desc: 'Anatomically sculpted artificial tooth contoured to contact healthy gum tissue.' },
      { term: 'Anchor Pillars', desc: 'Sturdy natural teeth on either side prepared as supporting abutment pillars.' },
    ],
    hintAssembled: 'Assembled view showing continuous 3-unit dental arch.',
    hintExploded: 'Exploded view showing bridge separation from natural pillar teeth.',
  },

  'dental-fillings': {
    slug: 'dental-fillings',
    eyebrow: 'BIOMIMETIC 3D ANATOMY',
    title: 'Anatomy of a Layered Composite Restoration',
    desc: 'Inspect how conservative cavity preparation preserves healthy tooth enamel while multi-shade composite resin bonds seamlessly to dentin.',
    labels: {
      top: 'Nanohybrid Composite Inlay',
      middle: 'Enamel Etched Margin',
      base: 'Prepared Cavity Floor',
    },
    legend: [
      { term: 'Composite Inlay', desc: 'Multi-layered tooth-colored nanohybrid resin matching natural translucency.' },
      { term: 'Etched Margin', desc: 'Molecular micromechanical bonding preventing bacterial margin leakage.' },
      { term: 'Cavity Floor', desc: 'Atraumatically excavated dentin floor protected with bioactive liner.' },
    ],
    hintAssembled: 'Assembled view showing smooth anatomical occlusal contours.',
    hintExploded: 'Exploded view showing composite inlay lifted from cavity preparation.',
  },

  'dental-braces-aligners': {
    slug: 'dental-braces-aligners',
    eyebrow: 'ORTHODONTIC 3D ANATOMY',
    title: 'Biomechanical Anatomy of Clear Aligner Therapy',
    desc: 'Inspect how custom 3D-milled thermoplastic aligner trays apply calibrated low-friction forces to guide teeth into symmetrical alignment.',
    labels: {
      top: 'Medical Aligner Tray',
      middle: 'Archwire & Attachments',
      base: 'Dental Arch Enamel',
    },
    legend: [
      { term: 'Clear Aligner', desc: 'Invisible medical-grade thermoplastic tray calibrated for gentle tooth movement.' },
      { term: 'Attachments', desc: 'Discreet tooth-colored composite nodes providing positive biomechanical grip.' },
      { term: 'Dental Arch', desc: 'Natural teeth remodeling safely through the periodontal ligament space.' },
    ],
    hintAssembled: 'Assembled view showing aligner tray seated over dental arch.',
    hintExploded: 'Exploded view showing aligner separation from teeth surfaces.',
  },

  'hybrid-dentures': {
    slug: 'hybrid-dentures',
    eyebrow: 'FULL-MOUTH REHABILITATION 3D ANATOMY',
    title: 'Anatomy of an All-on-4 Fixed Hybrid Denture',
    desc: 'Inspect how a full upper or lower arch of monolithic zirconia teeth is screw-retained onto 4 titanium implants with zero roof-of-mouth plastic coverage.',
    labels: {
      top: 'Full-Arch Zirconia Teeth',
      middle: 'Titanium Framework Bar',
      base: 'Multi-Unit Implant Anchors',
    },
    legend: [
      { term: 'Zirconia Arch', desc: 'Monolithic fixed teeth with open horseshoe palate (no gagging or roof plastic).' },
      { term: 'Titanium Bar', desc: 'Substructure distributing full masticatory chewing forces across all implants.' },
      { term: 'Multi-Unit Screws', desc: 'Precision screw retention allowing rigid fixation and annual maintenance access.' },
    ],
    hintAssembled: 'Assembled view showing fixed full-arch teeth on implants.',
    hintExploded: 'Exploded view revealing the internal titanium bar and screw abutments.',
  },

  'kids-dentistry': {
    slug: 'kids-dentistry',
    eyebrow: 'PEDIATRIC PREVENTIVE 3D ANATOMY',
    title: 'Anatomy of Pediatric Fissure Sealant & Protection',
    desc: 'Inspect how micro-thin bioactive resin flows into deep molar fissures to insulate growing teeth against early childhood cavities.',
    labels: {
      top: 'Bioactive Sealant Barrier',
      middle: 'Deep Enamel Fissures',
      base: 'Primary Milk Molar',
    },
    legend: [
      { term: 'Sealant Shield', desc: 'Fluoride-releasing resin barrier preventing plaque accumulation in deep pits.' },
      { term: 'Enamel Grooves', desc: 'Microscopic chewing valleys sealed before food particles can initiate decay.' },
      { term: 'Baby Molar', desc: 'Preserved primary tooth maintaining jaw space for incoming permanent teeth.' },
    ],
    hintAssembled: 'Assembled view showing sealed chewing surface.',
    hintExploded: 'Exploded view showing protective sealant layer lifted off enamel.',
  },

  'preventive-dentistry': {
    slug: 'preventive-dentistry',
    eyebrow: 'PREVENTIVE WELLNESS 3D ANATOMY',
    title: 'Anatomy of Ultrasonic Piezoelectric Debridement',
    desc: 'Inspect how high-frequency piezoelectric micro-vibrations shatter hard calcified tartar deposits without scratching tooth enamel.',
    labels: {
      top: 'Piezoelectric Scaler Tip',
      middle: 'Calcified Tartar Collar',
      base: 'Polished Enamel Surface',
    },
    legend: [
      { term: 'Ultrasonic Tip', desc: 'Vibrates at 28–36 kHz with water cavitation to detach calculus atraumatically.' },
      { term: 'Tartar Collar', desc: 'Bacterial plaque mineralized into hard calculus along the gingival margin.' },
      { term: 'Clean Enamel', desc: 'Glass-smooth tooth surface restored and polished to resist new plaque biofilm.' },
    ],
    hintAssembled: 'Assembled view showing ultrasonic instrument at tooth margin.',
    hintExploded: 'Exploded view showing instrument clearance and clean enamel.',
  },

  'oral-maxillofacial-care': {
    slug: 'oral-maxillofacial-care',
    eyebrow: 'SURGICAL MAXILLOFACIAL 3D ANATOMY',
    title: 'Surgical Anatomy: Impacted Wisdom Tooth & Nerve Safety',
    desc: 'Inspect the sub-millimeter 3D spatial relationship between a horizontally impacted wisdom molar and the Inferior Alveolar Nerve canal mapped via in-house 3D CBCT.',
    labels: {
      top: 'Horizontally Impacted Molar',
      middle: 'Adjacent 2nd Molar',
      base: 'Inferior Alveolar Nerve',
    },
    legend: [
      { term: 'Impacted Molar', desc: 'Horizontal 3rd molar causing root impingement, pain, and anterior crowding.' },
      { term: 'Standing Molar', desc: 'Adjacent healthy 2nd molar protected from root resorption during surgery.' },
      { term: 'Nerve Canal', desc: 'Mandibular neurovascular bundle mapped beforehand to eliminate numbness risk.' },
    ],
    hintAssembled: 'Assembled view showing horizontal impaction against adjacent molar.',
    hintExploded: 'Exploded view showing atraumatic sectioning clearance above nerve.',
  },
};

export function getTreatmentAnatomy(slug: string): TreatmentAnatomyItem {
  return (treatmentAnatomyData[slug] || treatmentAnatomyData['dental-implants']) as TreatmentAnatomyItem;
}
