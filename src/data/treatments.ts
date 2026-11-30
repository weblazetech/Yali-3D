import type { Treatment } from './types';

/**
 * Treatment copy. Everything here is general patient information that still
 * requires Dr. Reddy's clinical review before public release. Availability of
 * specific diagnostics, materials and procedures at Yali is unconfirmed and is
 * deliberately not stated.
 */
export const treatments: Treatment[] = [
  {
    slug: 'root-canals-crowns',
    href: '/treatments/root-canals-crowns',
    navLabel: 'Root canals and crowns',
    cardTitle: 'Root canal treatment and crowns',
    title: 'Root canal treatment and crowns',
    metaTitle: 'Root canal treatment and crowns in Hyderabad',
    metaDescription:
      'How root canal treatment and crowns differ, what an assessment involves, the options that may be considered, and what follow-up looks like at Yali Dental Clinic.',
    lead: 'A root canal treats the inside of a tooth. A crown restores the outside. They are sometimes planned together and sometimes separately, depending on what the tooth needs.',
    summary:
      'Treatment for teeth that are infected, badly damaged, or weakened, including when a crown is needed to protect a repaired tooth.',
    concerns: ['pain-damage'],
    visual: 'crown',
    sections: [
      {
        id: 'addresses',
        label: 'What it addresses',
        heading: 'What root canal treatment and crowns address',
        paragraphs: [
          'Root canal treatment is for a tooth where the pulp, the soft tissue inside the tooth, has become infected or damaged. The aim is to remove the affected tissue, clean the inside of the tooth, and seal it so the tooth can be kept in place.',
          'A crown is a covering that restores the shape and strength of a tooth weakened by damage, a large filling, or root canal treatment. It is made to fit over the remaining tooth.',
        ],
        blocks: [
          {
            heading: 'Root canal treatment',
            paragraphs: [
              'The pulp can become inflamed or infected after deep decay, a fracture, or an injury. Symptoms vary: some people have pain, some have sensitivity, and some notice a change in the colour of the tooth.',
              'Treatment is carried out to remove the affected tissue rather than to leave it in place. The tooth is then sealed, and a restoration or crown is planned where it is needed.',
            ],
          },
          {
            heading: 'Crowns',
            paragraphs: [
              'A crown covers a tooth that does not have enough sound structure left to hold an ordinary filling. It can also protect a tooth after root canal treatment.',
              'Crowns are made to measure. The tooth is prepared, a record of its shape is taken, and the crown is made so that it fits the tooth and meets the opposing teeth correctly.',
            ],
          },
        ],
      },
      {
        id: 'assessment',
        label: 'Assessment',
        heading: 'What assessment involves',
        paragraphs: [
          'An assessment starts with what you have noticed: pain, sensitivity, swelling, a broken tooth, or a change in how a tooth feels when you bite.',
          'The tooth is examined and tested, and imaging may be used to see the shape of the roots and the bone around them. The findings are explained before treatment options are discussed.',
        ],
        list: [
          'Your symptoms and how long they have been present',
          'The condition of the tooth, the gum, and the surrounding bone',
          'How much sound tooth remains and whether the tooth can be restored',
          'Medical history or medication that affects planning',
        ],
      },
      {
        id: 'options',
        label: 'Options',
        heading: 'Options that may be considered',
        paragraphs: [
          'The options depend on the tooth. A tooth that cannot be repaired may need to be removed. Where a tooth can be kept, root canal treatment may be recommended before a restoration or crown is placed.',
          'The choice of restoration depends on how much tooth structure remains, the position of the tooth, and the bite.',
        ],
        blocks: [
          {
            heading: 'Keeping the tooth',
            paragraphs: [
              'Root canal treatment followed by a crown or another restoration. The type of restoration is chosen after the tooth has been assessed and prepared.',
            ],
          },
          {
            heading: 'Removing the tooth',
            paragraphs: [
              'Extraction may be the appropriate option when a tooth is badly broken or has lost too much support to be restored. Replacement options can be discussed at the same visit.',
            ],
          },
          {
            heading: 'Crown materials',
            paragraphs: [
              'Crowns are made in different materials, and each has trade-offs in appearance, strength, and the amount of tooth that needs to be prepared. The options discussed depend on the tooth and on what the dental laboratory can provide.',
            ],
          },
        ],
      },
      {
        id: 'timing-cost',
        label: 'Timing and cost',
        heading: 'What affects timing and cost',
        paragraphs: [
          'Root canal treatment can involve more than one visit. The number depends on the tooth, the infection, and how treatment progresses.',
          'A crown is usually made after the tooth has been prepared and a record of its shape has been taken. Laboratory work adds time between appointments.',
          'Costs are discussed after assessment, once the plan is clear. The clinic will explain what a plan includes before treatment begins.',
        ],
        list: [
          'The tooth involved and how much treatment it needs',
          'Whether a crown or another restoration is chosen, and the material',
          'Laboratory work and the number of appointments',
          'Any additional treatment identified during assessment',
        ],
      },
      {
        id: 'follow-up',
        label: 'Follow-up',
        heading: 'Follow-up',
        paragraphs: [
          'After root canal treatment, the tooth and the tissues around it are reviewed. After a crown is fitted, the fit, the bite, and the gum around the edge of the crown are checked.',
          'If something does not feel right after treatment, contact the clinic so that it can be assessed.',
        ],
        list: [
          'What to expect in the days after treatment',
          'How to care for the tooth at home',
          'When to return for review',
          'What to do if a crown feels high or loose',
        ],
      },
    ],
    faqs: [
      {
        question: 'Will I need a crown after a root canal?',
        answer:
          'Not always. A crown is often considered when a tooth has lost a lot of structure or needs extra protection. The decision depends on the tooth and is discussed during assessment.',
      },
      {
        question: 'How long does treatment take?',
        answer:
          'It varies. Some teeth are treated in one visit and others need more than one. The clinic will explain the likely sequence for your tooth after assessment.',
      },
      {
        question: 'Does root canal treatment hurt?',
        answer:
          'The tooth is treated with local anaesthesia. Some tenderness afterwards is possible, and your clinician will explain what to expect, how to care for the tooth, and when to get in touch if something does not settle.',
      },
      {
        question: 'Can a crowned tooth still decay?',
        answer:
          'Yes. A crown covers the tooth, but the tooth and the gum around the edge of the crown still need cleaning. Review visits check the crown and the surrounding gum.',
      },
      {
        question: 'What if the tooth cannot be saved?',
        answer:
          'If a tooth cannot be repaired, extraction and replacement options are discussed. Nothing is decided without your agreement.',
      },
    ],
    related: ['dental-implants'],
  },
  {
    slug: 'dental-implants',
    href: '/treatments/dental-implants',
    navLabel: 'Dental implants',
    cardTitle: 'Dental implants',
    title: 'Dental implants',
    metaTitle: 'Dental implants in Hyderabad',
    metaDescription:
      'Single tooth, multi-tooth and full-arch implant replacement explained, with assessment, options, timing, follow-up and an interactive implant illustration from Yali Dental Clinic.',
    lead: 'A dental implant replaces a missing tooth root. A crown, bridge, or full-arch restoration is then attached to it. Suitability depends on an assessment of your mouth and general health.',
    summary:
      'Replacement of missing teeth with implant-supported crowns, bridges, or full-arch restorations, planned after assessment.',
    concerns: ['missing-teeth'],
    visual: 'implant',
    sections: [
      {
        id: 'addresses',
        label: 'What it addresses',
        heading: 'What dental implants address',
        paragraphs: [
          'Dental implants are used to replace missing teeth. The implant is a small fixture placed in the jawbone, where it acts as an anchor for the replacement tooth.',
          'Implants can support a single crown, a bridge, or a restoration that replaces many teeth. Which of these applies depends on how many teeth are missing, the condition of the gums and bone, and the bite.',
        ],
        blocks: [
          {
            heading: 'One missing tooth',
            paragraphs: [
              'One implant can support one crown when the teeth either side are healthy and do not need to be prepared for a bridge.',
            ],
          },
          {
            heading: 'Several missing teeth',
            paragraphs: [
              'Implants can support a bridge. In some cases this avoids preparing healthy neighbouring teeth, which a conventional bridge requires.',
            ],
          },
          {
            heading: 'Full-arch care',
            paragraphs: [
              'Where many or all teeth are missing, implants can support a fixed or removable full-arch restoration. This is a larger plan, with more appointments and a longer assessment.',
            ],
          },
        ],
      },
      {
        id: 'assessment',
        label: 'Assessment',
        heading: 'What assessment involves',
        paragraphs: [
          'Assessment looks at the space, the gums, the bone, the bite, and your general health. Some medical conditions and medications affect healing and are discussed before any plan is made.',
          'Smoking and conditions such as diabetes can affect healing. The clinic will discuss what this means for you without judgement, and will explain if another option is more appropriate.',
        ],
        list: [
          'Medical history, medication, and anything that affects healing',
          'Gum health and the amount of bone available',
          'The bite and the condition of neighbouring teeth',
          'Imaging needed to plan the position of an implant',
        ],
      },
      {
        id: 'options',
        label: 'Options',
        heading: 'Options that may be considered',
        paragraphs: [
          'Missing teeth can be replaced in different ways. An implant is one option. A bridge or a removable denture may also be considered. Each has trade-offs in cost, appointments, and day-to-day care.',
          'Where there is not enough bone, additional treatment such as grafting may be discussed. If an implant is not appropriate, the reasons will be explained.',
        ],
        blocks: [
          {
            heading: 'Implant-supported restoration',
            paragraphs: [
              'A crown, bridge, or full-arch restoration supported by implants. The number of implants and the type of restoration are planned after assessment.',
            ],
          },
          {
            heading: 'Conventional bridge',
            paragraphs: [
              'A bridge uses the teeth either side of the gap for support, which usually means preparing those teeth. It can be a suitable option when those teeth already need crowns.',
            ],
          },
          {
            heading: 'Removable denture',
            paragraphs: [
              'A denture can replace missing teeth without surgery. It is removed for cleaning and may be considered where implant treatment is not suitable or not wanted.',
            ],
          },
        ],
      },
      {
        id: 'timing-cost',
        label: 'Timing and cost',
        heading: 'What affects timing and cost',
        paragraphs: [
          'Implant treatment is staged. Placement, healing, and the final restoration are separate steps. The time between them depends on the site and on how healing progresses.',
          'Cost depends on the number of implants, the type of restoration, the materials, laboratory work, and any additional procedures such as grafting. A written plan is discussed after assessment.',
        ],
        list: [
          'How many teeth are being replaced',
          'Bone condition and whether grafting is needed',
          'Healing between placement and the final restoration',
          'The restoration material and laboratory work',
        ],
      },
      {
        id: 'follow-up',
        label: 'Follow-up',
        heading: 'Follow-up',
        paragraphs: [
          'Implants need regular review and careful cleaning, in the same way as natural teeth. Reviews look at the gum around the implant, the bite, and the restoration.',
          'If an implant area becomes tender, swollen, or loose, contact the clinic so that it can be assessed.',
        ],
        list: [
          'How to clean around the implant and the restoration',
          'When review appointments are needed',
          'What to do if the area becomes tender or swollen',
          'How the restoration is checked over time',
        ],
      },
    ],
    faqs: [
      {
        question: 'Am I suitable for an implant?',
        answer:
          'Suitability is confirmed through assessment. Bone volume, gum health, medical history, and the bite all matter. Some people need additional treatment first, and for others a different option may be more appropriate.',
      },
      {
        question: 'Is implant treatment painful?',
        answer:
          'Placement is carried out with local anaesthesia. Discomfort afterwards varies from person to person. Your clinician will explain what to expect, how to care for the area, and when to get in touch.',
      },
      {
        question: 'How long do implants last?',
        answer:
          'Many implants last for years, but this depends on general health, hygiene, smoking, and regular review. No clinician can promise a specific lifespan for an individual implant.',
      },
      {
        question: 'Can I have an implant instead of a bridge?',
        answer:
          'Sometimes. A bridge can be appropriate when the neighbouring teeth need crowns. An implant can be appropriate when they do not. The trade-offs are discussed during assessment.',
      },
      {
        question: 'What is the connector shown in the illustration?',
        answer:
          'The connector, also called an abutment, joins the implant to the crown. Its position and shape are planned so that the crown sits correctly against the gum.',
      },
    ],
    related: ['root-canals-crowns', 'oral-maxillofacial-care'],
  },
  {
    slug: 'oral-maxillofacial-care',
    href: '/treatments/oral-maxillofacial-care',
    navLabel: 'Oral and maxillofacial care',
    cardTitle: 'Oral and maxillofacial care',
    title: 'Oral and maxillofacial care',
    metaTitle: 'Oral and maxillofacial care in Hyderabad',
    metaDescription:
      'How surgical concerns of the mouth, jaws and face are assessed at Yali Dental Clinic, and how clinic care, hospital care and specialist referral are kept distinct.',
    lead: 'Care for surgical conditions of the mouth, jaws, and face, with a clear distinction between what can be treated at Yali and what needs hospital care or a specialist referral.',
    summary:
      'Assessment of surgical concerns of the mouth, jaws, and face, with a clear explanation of whether care happens in the clinic, in hospital, or through referral.',
    concerns: ['surgical'],
    sections: [
      {
        id: 'addresses',
        label: 'What it addresses',
        heading: 'What oral and maxillofacial care addresses',
        paragraphs: [
          'Oral and maxillofacial care covers conditions affecting the mouth, jaws, and face that may need surgical assessment or treatment.',
          'Some of this care is straightforward and can be planned in a clinic. Other procedures need a hospital setting, a surgical team, or another specialty. We explain which situation applies to you before anything is arranged.',
        ],
        list: [
          'Concerns that may need surgical assessment rather than routine dental treatment',
          'Conditions where the jaw, mouth, or face needs to be examined more closely',
          'Situations where care is shared with a hospital team or another specialist',
        ],
      },
      {
        id: 'assessment',
        label: 'Assessment',
        heading: 'What assessment involves',
        paragraphs: [
          'Assessment begins with the history of the problem and a clinical examination. Imaging, reports from other clinicians, and your medical history may be needed before a plan can be discussed.',
          'Our maxillofacial surgical background informs this assessment. Where a procedure is outside what Yali can provide, the clinic will say so and explain the referral pathway.',
        ],
        list: [
          'What you have noticed and how long it has been present',
          'Examination of the mouth, jaw, and face',
          'Imaging or records needed to understand the problem',
          'Medical conditions, medication, or other specialists involved in your care',
        ],
      },
      {
        id: 'options',
        label: 'Options',
        heading: 'Options that may be considered',
        paragraphs: [
          'Options may include observation, non-surgical treatment, a procedure at the clinic, or referral for hospital-based care.',
          'The setting matters. Some procedures are suitable for a clinic; others need hospital facilities and a team that includes anaesthesia or other specialties. The assessment will explain which applies to you.',
        ],
        blocks: [
          {
            heading: 'Care at Yali',
            paragraphs: [
              'Where a concern is suitable for clinic-based care, the procedure, aftercare, and review are planned with you, and the reasons for the plan are explained.',
            ],
          },
          {
            heading: 'Hospital care and referral',
            paragraphs: [
              'Where hospital care is more appropriate, the clinic will explain why and, where possible, help with the referral. Care at another hospital is provided by that hospital team.',
            ],
          },
        ],
      },
      {
        id: 'timing-cost',
        label: 'Timing and cost',
        heading: 'What affects timing and cost',
        paragraphs: [
          'Timing depends on the condition, the need for imaging or reports, hospital scheduling where relevant, and recovery.',
          'Cost depends on where the care takes place and what is involved. These details are discussed before you commit to a plan.',
        ],
        list: [
          'The nature of the concern and how urgently it needs review',
          'Whether care is provided at Yali or in a hospital',
          'Imaging, reports, and coordination with other clinicians',
          'Recovery and follow-up arrangements',
        ],
      },
      {
        id: 'follow-up',
        label: 'Follow-up',
        heading: 'Follow-up',
        paragraphs: [
          'Review is planned around the procedure. For hospital-based care, follow-up may be shared between the hospital team and Yali, and this is explained in advance.',
          'You should leave with clear written instructions about aftercare, warning signs, and who to contact if something changes.',
        ],
        list: [
          'What to expect during recovery',
          'How to care for the treated area',
          'When review is needed, and with whom',
          'What to do if you are worried between appointments',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is oral surgery always carried out in hospital?',
        answer:
          'No. Some procedures are suitable for a clinic setting. Others need hospital facilities or a surgical team. The assessment will explain which applies to you.',
      },
      {
        question: 'Do I need a referral?',
        answer:
          'You can contact the clinic directly for an assessment. If your care needs another specialty or hospital treatment, the referral will be explained and arranged where possible.',
      },
      {
        question: 'What does maxillofacial mean?',
        answer:
          'It refers to the mouth, jaws, and face. Oral and maxillofacial care covers surgical conditions in these areas.',
      },
      {
        question: 'Who will perform my surgery?',
        answer:
          'Our Chief Oral & Maxillofacial Surgeon evaluates each case and carries out surgical procedures. Whether a procedure is completed in our sterile clinic OT or in an affiliated hospital setting under general anesthesia depends on clinical requirements and is planned with you directly.',
      },
      {
        question: 'What should I bring to the appointment?',
        answer:
          'Bring any relevant dental records and imaging, a list of your medication, and letters from other clinicians if you have them. These help make the assessment more useful.',
      },
    ],
    related: ['dental-implants', 'root-canals-crowns'],
  },
];

export const treatmentBySlug = new Map(treatments.map((treatment) => [treatment.slug, treatment]));

export function getTreatment(slug: string): Treatment {
  const treatment = treatmentBySlug.get(slug);
  if (!treatment) {
    throw new Error(`Unknown treatment slug: ${slug}`);
  }
  return treatment;
}

export interface ClinicalStep {
  stepNumber: string;
  title: string;
  desc: string;
}

export interface ClinicalSpec {
  label: string;
  value: string;
}

export interface ClinicalFaq {
  question: string;
  answer: string;
}

export interface ClinicalTreatmentItem {
  id: string;
  title: string;
  slug: string;
  category: 'implants' | 'restorative' | 'orthodontics' | 'prosthodontics' | 'pediatric' | 'maxillofacial' | 'preventive';
  categoryLabel: string;
  badge: string;
  summary: string;
  duration: string;
  materials: string;
  comfort: string;
  href: string;
  featured?: boolean;
  leadHeadline: string;
  indications: string[];
  protocol: ClinicalStep[];
  specs: ClinicalSpec[];
  postCare: string;
  faqs: ClinicalFaq[];
}

export const clinicalTreatments: ClinicalTreatmentItem[] = [
  {
    id: 'implants',
    title: 'Dental Implants',
    slug: 'dental-implants',
    category: 'implants',
    categoryLabel: 'Implantology',
    badge: 'FLAGSHIP SURGICAL SPECIALTY',
    summary: 'Permanent tooth replacement using genuine Straumann® (Switzerland) titanium and zirconia fixtures, placed with sub-millimeter in-house 3D CBCT bone mapping.',
    duration: 'Same-Day Placement / 8–12 Wks Integration',
    materials: '100% Straumann® (Swiss) with Global Warranty',
    comfort: 'Local Anesthesia / IV Conscious Twilight Sedation',
    href: '/treatments/dental-implants',
    featured: true,
    leadHeadline: 'Surgeon-Led Flapless Precision Implantology with Swiss Straumann® Fixtures',
    indications: [
      'Single or multiple missing teeth causing chewing difficulty or speech changes',
      'Severe tooth fracture, root resorption, or failing bridge that cannot be saved',
      'Desire for a permanent, non-removable biological tooth replacement without cutting adjacent teeth',
      'Severe jawbone atrophy requiring zygomatic or advanced bone regeneration protocols'
    ],
    protocol: [
      {
        stepNumber: '01',
        title: 'In-House 3D CBCT Bone Mapping',
        desc: 'Immediate on-site volumetric cone-beam CT scan evaluating bone density, sinus proximity, and inferior alveolar nerve pathway to the sub-millimeter without diagnostic guesswork.'
      },
      {
        stepNumber: '02',
        title: 'Surgeon Flapless Fixture Placement',
        desc: 'Dr. B. V. Ramakrishna Reddy places genuine Straumann® Roxolid® titanium fixtures in our hospital-grade Class-B sterile surgical OT with micro-surgical precision and minimal tissue trauma.'
      },
      {
        stepNumber: '03',
        title: 'CAD/CAM Monolithic Zirconia Crown',
        desc: 'Following biological osseointegration, a precision custom-milled abutment and life-like multi-layered monolithic zirconia crown is permanently torqued for lifetime chewing strength.'
      }
    ],
    specs: [
      { label: 'Implant System', value: '100% Genuine Straumann® (Switzerland)' },
      { label: 'Warranty', value: 'Global Lifetime Manufacturer Warranty + Patient Passport' },
      { label: 'Imaging', value: 'In-House Millimeter 3D CBCT (Same-Day Scan)' },
      { label: 'Sterility Grade', value: 'Class-B Pre-Vacuum Hospital Autoclave (EN 13060)' },
      { label: 'Sedation Privileges', value: 'Local Anesthesia or IV Conscious Twilight Sedation' },
      { label: 'Surgeon in Charge', value: 'Dr. B. V. Ramakrishna Reddy (MDS, OMFS, 17+ Yrs, 5,000+ Implants)' }
    ],
    postCare: 'Flapless micro-incisions typically require zero to minimal suture line management. Most patients resume light activities and routine nutrition within 24–48 hours with minimal postoperative swelling.',
    faqs: [
      {
        question: 'Are dental implants painful at Yali?',
        answer: 'No. The procedure is performed under computer-controlled local anesthesia or twilight IV conscious sedation led by our on-call anesthesiologist. Most patients report feeling only gentle vibration during placement.'
      },
      {
        question: 'How do you verify genuine Straumann® components?',
        answer: 'Every Straumann® fixture placed at Yali includes the official manufacturer blister pack, genuine serial code, and an official international patient warranty passport.'
      }
    ]
  },
  {
    id: 'zygomatic',
    title: 'Zygomatic Implants',
    slug: 'zygomatic-implants',
    category: 'implants',
    categoryLabel: 'Advanced Maxillofacial',
    badge: 'SEVERE ATROPHY RECONSTRUCTION',
    summary: 'Cheekbone-anchored titanium implants for patients with severe upper jaw bone loss, completely eliminating the need for complex sinus lifts or hip bone grafts.',
    duration: 'Immediate Fixed Teeth in 48–72 Hours',
    materials: 'Extra-Long Biocompatible Titanium Zygoma Fixtures',
    comfort: 'Conscious Twilight Sedation / GA with Senior Anesthesiologist',
    href: '/treatments/zygomatic-implants',
    featured: true,
    leadHeadline: 'Surgeon-Led Zygomatic Anchorage: Permanent Teeth for Severe Bone Loss',
    indications: [
      'Severe upper jaw bone loss (maxillary atrophy) where standard implants were refused',
      'Long-standing loose dentures or failing previous dental work with zero bone support',
      'Desire to avoid 6–12 months of painful sinus lifts or hip bone graft harvesting',
      'Immediate fixed full-arch functional teeth in just 2 to 3 days'
    ],
    protocol: [
      {
        stepNumber: '01',
        title: 'In-House 3D CBCT Malar Bone Mapping',
        desc: 'Precision volumetric 3D scan mapping dense zygomatic (cheekbone) bone volume, orbit distance, and maxillary sinus cavity to determine optimal fixture trajectory.'
      },
      {
        stepNumber: '02',
        title: 'Hospital-Grade Zygoma Fixture Placement',
        desc: 'Dr. B. V. Ramakrishna Reddy anchors long-span titanium implants into solid zygomatic bone under conscious twilight sedation or general anesthesia in sterile OT conditions.'
      },
      {
        stepNumber: '03',
        title: 'Immediate Fixed Hybrid Bridge Delivery',
        desc: 'Within 48 to 72 hours, an immediate fixed, rigid full-arch prosthesis is secured onto the multi-unit abutments, allowing instant chewing and smile confidence.'
      }
    ],
    specs: [
      { label: 'Surgical Approach', value: 'Malar Bone Anchorage (Zero Sinus/Hip Bone Grafting Required)' },
      { label: 'Diagnostic Mapping', value: 'In-House Millimeter 3D CBCT Volumetric Mapping' },
      { label: 'Hospital OT Privileges', value: 'Nice Children\'s Hospital & Tertiary Surgical MoU' },
      { label: 'Sedation Protocols', value: 'Senior Consultant Anesthesiologist-Led Conscious Sedation or GA' },
      { label: 'Delivery Timeline', value: 'Fixed Permanent Teeth Delivered within 48–72 Hours' },
      { label: 'Lead Specialist', value: 'Dr. B. V. Ramakrishna Reddy (MDS, OMFS, 17+ Yrs Surgical Mastery)' }
    ],
    postCare: 'Maintain a soft-food diet for 6–8 weeks to allow osseointegration into the dense malar bone. Gentle warm saline rinses and prescribed anti-inflammatory protocols ensure rapid, painless healing.',
    faqs: [
      {
        question: 'Who is a candidate for zygomatic implants?',
        answer: 'Patients who have lost substantial upper jaw bone due to years of missing teeth, denture wear, or trauma, and have been told elsewhere that they cannot have conventional implants without massive bone grafting.'
      },
      {
        question: 'How fast can I chew after zygomatic implants?',
        answer: 'Because the zygomatic cheekbone is exceptionally dense and vascularized, immediate loading is achieved, allowing a fixed rigid bridge to be attached within 48 to 72 hours of surgery.'
      }
    ]
  },
  {
    id: 'rct',
    title: 'Root Canal Treatment (RCT)',
    slug: 'root-canal-treatment',
    category: 'restorative',
    categoryLabel: 'Endodontics',
    badge: 'PAIN-FREE TOOTH SALVAGE',
    summary: 'Single-sitting microscopic rotary endodontics to eliminate deep pulp infection, relieve toothache, and preserve your natural tooth root structure.',
    duration: 'Single-Sitting (45–60 mins) or 2 Visits',
    materials: 'Bioactive bioceramic sealers & thermal gutta-percha',
    comfort: 'Computer-controlled painless local anesthesia',
    href: '/treatments/root-canal-treatment',
    featured: true,
    leadHeadline: 'Microscopic Rotary Root Canal Therapy: Salvaging Natural Teeth with Zero Pain',
    indications: [
      'Severe, lingering toothache triggered by hot, cold, or biting pressure',
      'Deep dental caries reaching the nerve canal (pulpitis)',
      'Traumatic tooth fracture exposing internal nerve tissues',
      'Periapical abscess, localized gum swelling, or asymptomatic internal root infection'
    ],
    protocol: [
      {
        stepNumber: '01',
        title: '3D Apex Canal Location & Isolation',
        desc: 'Tooth is isolated with a sterile rubber dam, and electronic apex locators map the exact millimeter working length of every microscopic root canal branch.'
      },
      {
        stepNumber: '02',
        title: 'Rotary Debridement & Bioceramic Sealing',
        desc: 'Flexible nickel-titanium rotary files gently eliminate necrotic bacteria, followed by bioactive bioceramic sealer obturation that seals the canal permanently.'
      },
      {
        stepNumber: '03',
        title: 'Post-Endodontic Coronal Reinforcement',
        desc: 'The tooth core is reconstructed with bonded composite resin or a fiber post, preparing it for an aesthetic crown to prevent future structural fracture.'
      }
    ],
    specs: [
      { label: 'Duration', value: 'Single Sitting (45–60 mins) for 90% of cases' },
      { label: 'Technology', value: 'Rotary Ni-Ti Instrumentation & Electronic Apex Locators' },
      { label: 'Sealer Material', value: 'Bioactive Bioceramics (Anti-bacterial, non-resorbable)' },
      { label: 'Anesthesia', value: 'High-comfort targeted local block with zero sting' },
      { label: 'Success Rate', value: '95%+ Long-Term Natural Tooth Retention' }
    ],
    postCare: 'Mild sensitivity to biting for 24–48 hours is normal as surrounding ligament tissues heal. Avoid chewing hard foods on the treated side until the permanent protective crown is placed.',
    faqs: [
      {
        question: 'Can root canal treatment be completed in one single visit?',
        answer: 'Yes. Unless extensive active periapical swelling requires temporary medicament dressing, our rotary instrumentation and electronic canal mapping allow single-visit completion in 45 to 60 minutes.'
      },
      {
        question: 'Is a crown always necessary after an RCT?',
        answer: 'For premolars and molars (back teeth that bear heavy chewing force), a crown is strongly advised to prevent vertical root fracture. Front teeth with intact walls can often be restored with bonded composite.'
      }
    ]
  },
  {
    id: 'crowns',
    title: 'Dental Crowns',
    slug: 'dental-crowns',
    category: 'prosthodontics',
    categoryLabel: 'Prosthodontics',
    badge: 'MONOLITHIC CERAMIC',
    summary: 'Precision-milled monolithic CAD/CAM Zirconia and E-Max aesthetic crowns engineered to reinforce cracked, worn, or post-RCT treated teeth with life-like translucency.',
    duration: '2 Precision Visits (Digital Optical Scan & Delivery)',
    materials: 'Multi-layered monolithic Zirconia / Lithium Disilicate',
    comfort: 'Optical 3D scanner (zero gagging impression putty)',
    href: '/treatments/dental-crowns',
    leadHeadline: 'High-Strength CAD/CAM Monolithic Zirconia & Aesthetic E-Max Ceramic Crowns',
    indications: [
      'Protection of teeth weakened by root canal treatment or extensive historical fillings',
      'Severely fractured, cracked, or cracked-tooth syndrome cases',
      'Aesthetic restoration of severely discolored, misshapen, or worn dentition',
      'Implant-supported tooth replacement cap'
    ],
    protocol: [
      {
        stepNumber: '01',
        title: 'Conservative Micro-Preparation & Digital Scan',
        desc: 'The tooth is sculpted under optical magnification to preserve maximum enamel, followed by an intraoral 3D digital scan eliminating messy impression trays.'
      },
      {
        stepNumber: '02',
        title: 'Precision CAD/CAM Milling',
        desc: 'Milled from a single solid block of multi-layered monolithic Zirconia or IPS e.max® lithium disilicate for fracture resistance and shade-matched translucency.'
      },
      {
        stepNumber: '03',
        title: 'Bite Calibration & Adhesive Cementation',
        desc: 'The crown is bonded with resin cement, checked with micro-micron articulation foil for harmonious occlusal contact, and polished to a glass-smooth finish.'
      }
    ],
    specs: [
      { label: 'Available Materials', value: 'Multi-layered Monolithic Zirconia & IPS e.max® Ceramic' },
      { label: 'Impression Tech', value: 'Zero-Gag Digital Intraoral 3D Optical Scanner' },
      { label: 'Bite Accuracy', value: 'CAD/CAM Sub-20 Micron Margin Precision' },
      { label: 'Metal Content', value: '100% Metal-Free (No black gumline margins over time)' },
      { label: 'Longevity', value: '15–20+ Years with routine oral hygiene' }
    ],
    postCare: 'Maintain regular brushing and flossing around the crown margin. Avoid biting directly into solid ice or uncracked shells to protect both the crown and the opposing natural teeth.',
    faqs: [
      {
        question: 'Will my crown show a dark metal line near the gum?',
        answer: 'No. We use 100% metal-free monolithic Zirconia and lithium disilicate ceramics. The color matches natural enamel throughout the entire depth of the crown.'
      }
    ]
  },
  {
    id: 'bridges',
    title: 'Dental Bridges',
    slug: 'dental-bridges',
    category: 'prosthodontics',
    categoryLabel: 'Prosthodontics',
    badge: 'FIXED GAP RESTORATION',
    summary: 'Fixed porcelain and high-strength zirconia partial bridges anchored securely to adjacent natural teeth, seamlessly restoring chewing function and dental arch balance.',
    duration: '2–3 Appointments',
    materials: 'High-strength Zirconia substructure with porcelain layering',
    comfort: 'Gentle preparation under local comfort anesthesia',
    href: '/treatments/dental-bridges',
    leadHeadline: 'Fixed Prosthetic Dental Bridges for Non-Surgical Tooth Gap Replacement',
    indications: [
      'Missing one to three consecutive teeth where implant surgery is contraindicated',
      'Patients desiring a fast, non-removable tooth replacement option',
      'Preventing adjacent teeth from tipping or drifting into open spaces',
      'Restoring proper bilateral chewing efficiency and facial symmetry'
    ],
    protocol: [
      {
        stepNumber: '01',
        title: 'Abutment Preparation & 3D Scanning',
        desc: 'Supporting teeth on either side of the gap are gently sculpted and digitally mapped using our intraoral optical scanner.'
      },
      {
        stepNumber: '02',
        title: 'High-Strength Framework Milling',
        desc: 'A continuous monolithic zirconia bridge framework is precision-milled with engineered connector strength to withstand high posterior bite loads.'
      },
      {
        stepNumber: '03',
        title: 'Definitive Cementation & Floss Training',
        desc: 'The bridge is adhesively locked in place and the patient is guided on using specialized bridge floss threaders or water flossers for underneath hygiene.'
      }
    ],
    specs: [
      { label: 'Framework', value: 'High-Translucent Monolithic Zirconia' },
      { label: 'Visits Required', value: '2 Precision Visits (Preparation & Delivery)' },
      { label: 'Stability', value: '100% Fixed (Non-removable prosthetic)' },
      { label: 'Aesthetics', value: 'Custom color-matched to neighboring enamel' }
    ],
    postCare: 'Special attention must be paid to cleaning underneath the pontic (the floating false tooth) using interdental brushes or superfloss to keep the underlying gum healthy.',
    faqs: [
      {
        question: 'What is the main difference between a bridge and an implant?',
        answer: 'An implant replaces the tooth root independently without touching neighboring teeth. A bridge utilizes the adjacent natural teeth as anchors. Both provide stable, fixed chewing.'
      }
    ]
  },
  {
    id: 'fillings',
    title: 'Dental Fillings / Teeth Fillings',
    slug: 'dental-fillings',
    category: 'restorative',
    categoryLabel: 'Restorative',
    badge: 'MERCURY-FREE BIOMIMETIC',
    summary: 'Tooth-colored composite resins and ceramic inlays that chemically bond with natural enamel and dentin, restoring cavities and micro-fractures with zero mercury.',
    duration: 'Single Visit (30–45 mins per tooth)',
    materials: 'Nanohybrid bioactive composite resins (3M Filtek)',
    comfort: 'Zero-vibration gentle cavity debridement',
    href: '/treatments/dental-fillings',
    leadHeadline: 'Biomimetic Tooth-Colored Composite Fillings: Invisible, Mercury-Free Restorations',
    indications: [
      'Early to moderate dental decay detected visually or on digital bitewing X-rays',
      'Replacement of old, fractured, or leaking silver amalgam (mercury) fillings',
      'Chipped enamel edges or cervical wear from harsh toothbrushing (abfraction)',
      'Cosmetic closure of small gaps between front teeth (composite bonding)'
    ],
    protocol: [
      {
        stepNumber: '01',
        title: 'Micro-Conservative Decay Removal',
        desc: 'Only decayed tooth enamel is removed, preserving every millimeter of healthy tooth structure under high-magnification dental loupes.'
      },
      {
        stepNumber: '02',
        title: 'Biomimetic Adhesive Layering',
        desc: 'Universal self-etch bonding agents lock nanohybrid composite resin into micro-pores of dentin, mimicking natural tooth flexibility.'
      },
      {
        stepNumber: '03',
        title: 'Anatomical Sculpting & High Polish',
        desc: 'Occlusal grooves and natural tooth anatomy are sculpted layer by layer, followed by diamond paste polishing to prevent plaque accumulation.'
      }
    ],
    specs: [
      { label: 'Material', value: '3M Filtek™ Nanohybrid Bioactive Composite Resin' },
      { label: 'Mercury Content', value: '0.0% (Strictly 100% Mercury-Free & Amalgam-Free)' },
      { label: 'Curing Tech', value: 'High-intensity LED cold light cure (instant set)' },
      { label: 'Duration', value: '30–45 minutes in a single appointment' },
      { label: 'Shade Match', value: 'Custom color-blended to adjacent natural enamel' }
    ],
    postCare: 'Because the composite resin is fully light-cured immediately, you can eat and drink as soon as the local numbness wears off.',
    faqs: [
      {
        question: 'Do tooth-colored composite fillings last as long as silver?',
        answer: 'Modern nanohybrid composites bond chemically to tooth structure, reinforcing the tooth rather than wedging it apart like old metal amalgam. They deliver excellent 10–15+ year clinical durability.'
      }
    ]
  },
  {
    id: 'braces-aligners',
    title: 'Dental Braces & Aligners',
    slug: 'dental-braces-aligners',
    category: 'orthodontics',
    categoryLabel: 'Orthodontics',
    badge: 'SMILE ALIGNMENT & BITE',
    summary: 'Discreet clear aligners and modern self-ligating ceramic braces to correct crooked teeth, crowded arches, bite alignment, and smile symmetry.',
    duration: '6–18 Months (Digital 3D smile simulation at Day 1)',
    materials: 'Medical-grade thermoplastic invisible aligners & ceramic brackets',
    comfort: 'Gentle, continuous low-force tooth movement',
    href: '/treatments/dental-braces-aligners',
    leadHeadline: 'Orthodontic & Clear Aligner Therapy: Precision Biomechanical Alignment',
    indications: [
      'Crowded, overlapping, or rotated teeth making cleaning difficult',
      'Gaps (diastema) between teeth affecting smile aesthetics',
      'Overbite, underbite, crossbite, or open bite causing abnormal jaw strain and uneven wear',
      'Adult patients wanting discreet alignment without conspicuous metal brackets'
    ],
    protocol: [
      {
        stepNumber: '01',
        title: 'Digital 3D Cephalometric Analysis',
        desc: 'Comprehensive 3D scan and facial profile assessment mapping exact millimeter movements and predicting your final smile outcome before starting.'
      },
      {
        stepNumber: '02',
        title: 'Custom Aligner Series Fabrication',
        desc: 'A sequential series of custom-milled medical-grade clear aligners deliver calibrated gentle forces to move teeth safely.'
      },
      {
        stepNumber: '03',
        title: 'Retention & Long-Term Stability',
        desc: 'Post-alignment clear retainers or bonded lingual wires safeguard your new arch alignment against natural biological relapse.'
      }
    ],
    specs: [
      { label: 'Options', value: 'Clear Removable Aligners or Aesthetic Ceramic Braces' },
      { label: 'Simulation', value: '3D Virtual Smile Treatment Simulation at Day 1' },
      { label: 'Wear Time', value: '20–22 hours daily for clear aligners' },
      { label: 'Check-In Interval', value: 'Every 6–8 weeks for monitoring' }
    ],
    postCare: 'Keep aligners clean with cool water and soft brushing. Wear retainers at night following treatment completion as instructed by the orthodontic team.',
    faqs: [
      {
        question: 'Are clear aligners suitable for adults?',
        answer: 'Yes! Over 60% of our aligner patients are working professionals who appreciate the nearly invisible appearance and convenience of removing them during meals and meetings.'
      }
    ]
  },
  {
    id: 'hybrid-dentures',
    title: 'Hybrid Dentures',
    slug: 'hybrid-dentures',
    category: 'prosthodontics',
    categoryLabel: 'Full-Arch Prosthetics',
    badge: 'FULL-MOUTH REHABILITATION',
    summary: 'Fixed, non-removable screw-retained implant bridge designed for complete upper or lower tooth loss with zero roof-of-mouth plastic palate coverage.',
    duration: 'Immediate provisional fixed teeth / Final in 3–4 months',
    materials: 'Titanium-reinforced substructure with monolithic zirconia teeth',
    comfort: 'Rock-solid bite stability, no slipping or gum sore spots',
    href: '/treatments/hybrid-dentures',
    featured: true,
    leadHeadline: 'Fixed Screw-Retained Hybrid Dentures: Permanent Full-Arch Teeth on Implants',
    indications: [
      'Complete tooth loss in upper or lower arch',
      'Terminal dentition due to severe periodontal disease or generalized decay',
      'Frustration with loose, slipping conventional plastic dentures that require adhesives',
      'Loss of taste or gagging caused by plastic palate coverage in traditional dentures'
    ],
    protocol: [
      {
        stepNumber: '01',
        title: '3D Full-Arch Surgical Planning',
        desc: 'Comprehensive in-house 3D CBCT bone volume evaluation determining optimal implant spread (All-on-4 / All-on-6 configuration).'
      },
      {
        stepNumber: '02',
        title: 'Strategic Implant Placement & Immediate Teeth',
        desc: 'Surgeon places multi-unit Straumann® implants in our sterile surgical OT and anchors a fixed provisional bridge so you never leave without teeth.'
      },
      {
        stepNumber: '03',
        title: 'Definitive Monolithic Zirconia Bridge',
        desc: 'Once implants fully integrate with jawbone, the final titanium-reinforced monolithic Zirconia bridge is secured with micro-screws.'
      }
    ],
    specs: [
      { label: 'Fixation', value: '100% Fixed (Non-removable by patient, screw-retained)' },
      { label: 'Palate Design', value: 'Open horseshoe palate (Zero roof-of-mouth plastic covering)' },
      { label: 'Chewing Power', value: '90%+ of natural biological bite strength restored' },
      { label: 'Materials', value: 'CAD/CAM Multi-layered Zirconia on Titanium Substructure' },
      { label: 'Surgeon Lead', value: 'Dr. B. V. Ramakrishna Reddy (OMFS Specialist)' }
    ],
    postCare: 'Daily cleaning using water flossers and superfloss under the bridge contours, paired with annual clinic review visits for professional screw-retrieval hygiene.',
    faqs: [
      {
        question: 'Do hybrid dentures ever slip or fall out?',
        answer: 'Never. Hybrid dentures are rigidly locked onto titanium implants via precision multi-unit abutment screws. Only the dental surgeon can detach them during annual maintenance checks.'
      }
    ]
  },
  {
    id: 'kids-dentistry',
    title: 'Kids Dentistry',
    slug: 'kids-dentistry',
    category: 'pediatric',
    categoryLabel: 'Pediatric Care',
    badge: 'GENTLE PEDIATRIC PROTOCOL',
    summary: 'Compassionate pediatric dental care including painless milk-tooth pulpectomy, cavity prevention sealants, fluoride varnishes, and dental trauma care.',
    duration: '30–45 Mins child-friendly appointments',
    materials: 'Bioactive glass ionomer & child-safe fluoride varnish',
    comfort: 'Zero-fear behavioral approach & pediatric sedation options',
    href: '/treatments/kids-dentistry',
    leadHeadline: 'Compassionate Pediatric Care: Zero-Fear Dentistry for Growing Smiles',
    indications: [
      'Early childhood caries and cavities on baby molars',
      'Painless milk tooth root treatment (pulpectomy) to preserve space for adult teeth',
      'Preventive pit and fissure sealants for newly erupted permanent molars',
      'Accidental pediatric tooth chips, sports trauma, or dental injuries'
    ],
    protocol: [
      {
        stepNumber: '01',
        title: 'Gentle Behavioral Acclimatization',
        desc: 'The child is introduced to dental tools using "Tell-Show-Do" psychological comfort techniques in a bright, friendly setting.'
      },
      {
        stepNumber: '02',
        title: 'Micro-Invasive Pediatric Treatment',
        desc: 'Gentle decay removal and biocompatible glass-ionomer fillings that release fluoride to protect surrounding enamel.'
      },
      {
        stepNumber: '03',
        title: 'Enamel Mineralization & Parent Guidance',
        desc: 'Application of clinical fluoride protective varnish and guidance on healthy nutritional habits and home brushing routines.'
      }
    ],
    specs: [
      { label: 'Philosophy', value: 'Zero-Fear, Child-Centered Positive Experience' },
      { label: 'Prevention Focus', value: 'Cavity Pit & Fissure Sealants + Fluoride Therapy' },
      { label: 'Materials', value: '100% Bioactive, Fluoride-Releasing Glass Ionomers' },
      { label: 'Emergency Protocol', value: 'Priority pediatric trauma & tooth knock-out care' }
    ],
    postCare: 'Encourage twice-daily brushing with age-appropriate fluoride toothpaste, avoid sticky sugary snacks between meals, and schedule fun 6-month checkups.',
    faqs: [
      {
        question: 'Why treat baby teeth if they fall out anyway?',
        answer: 'Baby teeth act as natural space maintainers for adult teeth and allow proper chewing and speech development. Premature loss can cause severe crowding of adult teeth.'
      }
    ]
  },
  {
    id: 'preventive',
    title: 'Preventive Dentistry',
    slug: 'preventive-dentistry',
    category: 'preventive',
    categoryLabel: 'Preventive Hygiene',
    badge: 'HYGIENE & LONGEVITY',
    summary: 'Comprehensive oral wellness maintenance including ultrasonic deep scaling, air-polishing stain removal, gum disease prevention, and oral cancer screenings.',
    duration: 'Single Visit (40 mins biannual checkup)',
    materials: 'Ultrasonic piezoelectric scalers & micro-powder air polishers',
    comfort: 'Enamel-safe, sensitivity-free thorough cleaning',
    href: '/treatments/preventive-dentistry',
    leadHeadline: 'Hospital-Grade Preventive Dentistry: Ultrasonic Scaling & Wellness Screenings',
    indications: [
      'Calculus, tartar, and tea/coffee/tobacco stain accumulation on teeth surfaces',
      'Bleeding, swollen, or tender gums during daily brushing (early gingivitis)',
      'Persistent halitosis (bad breath) caused by bacterial buildup under the gumline',
      'Routine biannual clinical examination and oral mucosal cancer screening'
    ],
    protocol: [
      {
        stepNumber: '01',
        title: 'High-Definition Digital Examination',
        desc: 'Intraoral camera visual tour highlighting calculus buildup, early enamel demineralization, and periodontal pocket depth charting.'
      },
      {
        stepNumber: '02',
        title: 'Piezoelectric Ultrasonic Debridement',
        desc: 'High-frequency micro-vibrations shatter hard calculus deposits without scraping or scratching delicate tooth enamel.'
      },
      {
        stepNumber: '03',
        title: 'Air-Polishing & Fluoride Glaze',
        desc: 'Gentle glycine micro-spray eliminates stubborn surface stains and restores a silky enamel texture that resists new plaque.'
      }
    ],
    specs: [
      { label: 'Frequency', value: 'Recommended every 6 months for optimal wellness' },
      { label: 'Technology', value: 'Piezoelectric Ultrasonic Scalers + Airflow Polisher' },
      { label: 'Enamel Safety', value: '100% Enamel-Safe (Zero abrasive thinning)' },
      { label: 'Screening Included', value: 'Complete oral mucosal soft-tissue examination' }
    ],
    postCare: 'Your teeth will feel glass-smooth. Mild temperature sensitivity can occur for a few hours if heavy tartar was removed from exposed roots; avoid icy beverages for 24 hours.',
    faqs: [
      {
        question: 'Does dental cleaning make teeth loose or create gaps?',
        answer: 'No, this is a myth! Cleaning removes hard calcified tartar that was causing gum inflammation and bone loss. Removing it stops gum recession and keeps teeth anchored firmly.'
      }
    ]
  },
  {
    id: 'maxillofacial',
    title: 'Oral & Maxillofacial Care',
    slug: 'oral-maxillofacial-care',
    category: 'maxillofacial',
    categoryLabel: 'Hospital Maxillofacial Surgery',
    badge: 'HOSPITAL SURGICAL PRECISION',
    summary: 'Hospital-grade surgical removal of impacted wisdom teeth, corrective orthognathic jaw surgery, TMJ pain management, and emergency facial trauma reconstruction.',
    duration: 'Same-day minor surgery / Day-care observation',
    materials: 'Piezosurgical ultrasonic bone instruments & titanium miniplates',
    comfort: 'Performed in sterile OT with BLS/ACLS life-support & sedation',
    href: '/treatments/oral-maxillofacial-care',
    featured: true,
    leadHeadline: 'Advanced Oral & Maxillofacial Surgery: Wisdom Teeth, TMJ & Trauma',
    indications: [
      'Painful, horizontally impacted or infected wisdom teeth causing jaw ache',
      'Jaw joint pain, clicking, locking, or masticatory muscle spasm (TMJ disorders)',
      'Severe facial bone trauma, mandible fractures, or sports impact injuries',
      'Cystic lesions, benign oral tumors, or pre-malignant mucosal conditions'
    ],
    protocol: [
      {
        stepNumber: '01',
        title: '3D CBCT Volumetric Nerve Mapping',
        desc: 'Immediate 3D assessment tracing the mandibular nerve canal and root angulation to prevent any neurosensory disturbance.'
      },
      {
        stepNumber: '02',
        title: 'Aseptic Surgical Execution in OT',
        desc: 'Dr. Reddy carries out atraumatic tooth sectioning or bone fixation using specialized piezosurgical instruments inside our sterile surgical suite.'
      },
      {
        stepNumber: '03',
        title: 'Recovery & Post-Op Monitoring',
        desc: 'Patients rest in our attached post-op recovery suite with vitals monitoring and receive detailed medication and cryotherapy protocols.'
      }
    ],
    specs: [
      { label: 'Lead Specialist', value: 'Dr. B. V. Ramakrishna Reddy (MDS, OMFS, 17+ Yrs Experience)' },
      { label: 'Hospital OT MoU', value: 'Nice Children\'s Hospital & SVS Neurosciences Privileges' },
      { label: 'Anesthesia Options', value: 'Local Block, IV Twilight Conscious Sedation, or General Anesthesia' },
      { label: 'Surgical Sterility', value: 'Strict Operating Theatre Protocol & Class-B Autoclave' }
    ],
    postCare: 'Apply cold packs for the first 24 hours, consume soft cool foods, and avoid straw suction or forceful spitting to maintain the natural healing clot.',
    faqs: [
      {
        question: 'Will wisdom tooth extraction cause face swelling or nerve numbness?',
        answer: 'Our in-house 3D CBCT maps the exact millimeter relationship between tooth roots and the inferior alveolar nerve beforehand, minimizing surgical trauma and virtually eliminating nerve risk.'
      }
    ]
  }
];

export function getClinicalTreatment(slug: string): ClinicalTreatmentItem | undefined {
  return clinicalTreatments.find((t) => t.slug === slug);
}
