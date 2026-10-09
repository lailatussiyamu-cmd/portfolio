export const stats = [
  { value: 17, suffix: '', label: 'years in nursing' },
  { value: 3, suffix: '+', label: 'years remote' },
  { value: 6, suffix: '', label: 'featured projects' },
  { value: 2400, prefix: '~', suffix: '', label: 'isolates analysed' },
]

export const projects = [
  {
    name: 'PediDrip',
    group: 'Clinical tools', visual: 'pedidrip',
    impact: [{ v: 'Live', l: 'v2026.09.06c on ward phones' }, { v: '0.1 mL/h', l: 'slow-rate safety warning' }, { v: '9 / A4', l: 'titration cards, 60 × 90 mm' }],
    kind: 'Case study · Clinical tool · PWA',
    color: '#8f7cff',
    blurb:
      'Weight-based continuous infusion calculator for the PICU at RSUD Dr. Saiful Anwar. It computes syringe-pump rates and prints titration cards nurses tape to the pump.',
    tags: ['JavaScript', 'PWA', 'React Native (Expo)', 'FastAPI', 'GitHub Pages'],
    links: [
      { label: 'Live app', href: 'https://lailatussiyamu-cmd.github.io/PediDrip/' },
      { label: 'Code', href: 'https://github.com/lailatussiyamu-cmd/PediDrip' },
    ],
    caseStudy: {
      Problem: [
        'Nurses converted weight-based doses to mL/h by hand, across drugs that use different units: mcg/kg/min for epinephrine, unit/kg/h for vasopressin, mg/kg/h for furosemide. Every manual conversion at the bedside is a chance for a tenfold error.',
      ],
      'Key decisions': [
        'One canonical web build as the source of truth. The Expo app is kept in sync with it, never the other way round.',
        'A versioned dose table, printed in the footer and on every label, so any card can be traced to the protocol it came from.',
        'A "rate too slow" warning at 0.1 mL/h, the lowest rate the unit\'s syringe pumps hold reliably.',
        'Offline-first PWA, because ward signal is unreliable and the tool must work at 3 a.m.',
      ],
      Challenges: [
        'Features broke on phones in an early deploy. I consolidated three hosted copies into one URL so staff could not open an outdated version.',
        'Aminophylline presets had to match pharmacy practice, so concentrations are built from whole 240 mg ampoules: 4.8, 12 and 24 mg/mL.',
        'Reviewing every file before commit caught a bug in the "New patient" reset.',
      ],
      Result: [
        "Live at v2026.09.06c, installable on Android and usable without signal. Printed cards are a uniform 60 × 90 mm, nine per A4, with ISO 26825 syringe label colours and the patient's name and record number on each card. Tested on ward phones and entered in the Emergent × Building Indonesia builder contest.",
      ],
    },
  },
  {
    name: 'SynClinics RSSA',
    group: 'Hospital systems & QI', visual: 'synclinics',
    impact: [{ v: '94.2%', l: 'patient satisfaction' }, { v: '95%', l: 'referring-hospital satisfaction' }],
    kind: 'Referral platform · Team project',
    team: true,
    color: '#3fd6c6',
    blurb:
      'Hospital team project: a synchronized referral network for fast-track ICU and PICU patients, designed from a root-cause analysis of referral delays. Presented at INOCHA-ITI 2025.',
    role: 'Data analyst',
    metric: '94.2% patient satisfaction · 95% referring-hospital satisfaction',
    tags: ['Web', 'Ishikawa', 'QI'],
    links: [{ label: 'Platform (staff login)', href: 'https://fast-track-rssa.com/index.php/fasttrack/login' }],
  },
  {
    name: 'ICU Antibiogram Audit',
    group: 'Data & analytics', visual: 'antibiogram',
    links: [{ label: 'Live dashboard', href: 'https://lailatussiyamu-cmd.github.io/Bacterial-map-2026-icu-picu/' }],
    impact: [{ v: '~2,400', l: 'isolates analysed' }, { v: '6', l: 'prioritised guideline revisions' }],
    kind: 'Data analysis',
    color: '#ff8fc8',
    blurb:
      'Integrated analysis of the 2025 hospital antibiogram against the ICU antimicrobial guideline across four units, mapped by ward and specimen type.',
    metric: '~2,400 isolates · 8 conditions · 6 prioritised revisions',
    tags: ['Python', 'Excel', 'Interactive report'],
  },
  {
    name: 'Stella',
    group: 'Clinical tools', visual: 'stella',
    links: [{ label: 'Live app', href: 'https://lailatussiyamu-cmd.github.io/stella/' }],
    impact: [{ v: 'Pilot', l: 'in design and pilot, 2026' }, { v: 'Offline', l: 'works without signal' }],
    kind: 'Communication aid',
    color: '#f2e14b',
    blurb:
      'Augmentative communication app for ICU and PICU patients who cannot speak. Tap a picture, hear a real recorded voice, call the nurse. Built as an offline web app.',
    metric: 'In design and pilot · 2026',
    tags: ['PWA', 'Accessibility', 'UX'],
  },
  {
    name: 'FOOTSAFE-90',
    group: 'Hospital systems & QI', visual: 'footsafe',
    impact: [{ v: '39', l: 'patient records evaluated' }, { v: '5 units', l: 'ICU and PICU wards' }, { v: 'INOCHA', l: '2026 hospital innovation entry' }],
    kind: 'Quality improvement · Team project',
    team: true,
    color: '#6fb6ff',
    blurb:
      'A 90° foot support with heel offloading for bed-bound ICU and PICU patients, run on a PDCA cycle. Co-developed with a five-person team at RSUD Dr. Saiful Anwar and evaluated across five intensive care units.',
    tags: ['PDCA', 'Excel dashboard', 'SOP', 'Clinical audit'],
    caseStudy: {
      Problem: [
        'Patients sedated and ventilated for more than 72 hours lose ankle position and develop foot drop and heel pressure injuries, and the adult and pediatric units needed different support.',
      ],
      'Key decisions': [
        'Two functions in one support: a 90° neutral ankle position and an open heel so the heel does not touch the mattress.',
        'Clear targets before rollout: ≥ 90% correct fitting and checks every 2 hours.',
        'A risk register before use, including whether the foam survives 70% alcohol disinfection.',
      ],
      Challenges: [
        'Budget and vendor limits meant devices reached only 32% of eligible patients at first, with 3–5 day delays for some.',
        'The cheaper substitute had thin, hard padding, which itself raised pressure-injury risk; the team switched suppliers with its own remaining funds.',
      ],
      Result: [
        'Among 39 patient records (Jul–Aug 2026, five units), 69.2% had foot drop status and 5.1% a heel pressure injury, both grade 1. The team reported these as post-use status only: no control group, no before–after pairs, so no claim the device reduced anything. Next step: a prospective evaluation with a comparison group, started earlier in the ICU stay.',
      ],
    },
  },
  {
    name: 'PEWS Board · PICU',
    group: 'Clinical tools', visual: 'pews',
    impact: [{ v: '2 of ~8', l: 'PEWS items a monitor can fill' }, { v: 'Due-time', l: 'board sorted by overdue assessments' }, { v: 'Prototype', l: 'simulated data, not for patient use' }],
    kind: 'Clinical tool · Web prototype',
    color: '#ffae6b',
    blurb:
      'Pediatric Early Warning Score board for the PICU. Beds are ordered by when the next assessment is due, not by score, so an overdue "stable" child rises above one who was just reviewed.',
    tags: ['Next.js', 'TypeScript', 'SQLite', 'Drizzle'],
    caseStudy: {
      Problem: [
        "The unit's PEWS sheet cannot be filled from the monitor. Of about eight items, the Nihon Kohden and Mindray monitors supply only heart rate and respiratory rate; CRT, skin colour, retractions, grunting, FiO₂ and behaviour are nurse observations. The sheet does not score SpO₂, blood pressure or temperature at all.",
      ],
      'Key decisions': [
        'Built as a nurse assessment tool, not an automatic alarm: the monitor fills HR and RR, the nurse fills the observations, the system scores and locks in the next assessment time.',
        'Board sorted by assessment due time. A stable child 40 minutes overdue is a blind spot and moves to the top.',
        'SpO₂, blood pressure and temperature stay on screen as clinical context, outside the score.',
        'One file is the single source of every PEWS number.',
      ],
      Challenges: [
        "The training module's tachycardia thresholds contradict each other (the score-3 threshold sits below score 2), so automatic suggestions are limited to unambiguous items.",
        'Two age gaps in the normal ranges are patched temporarily, and every bed that relies on a patch is flagged ⚠ on the board.',
      ],
      Result: [
        'A working web prototype on simulated data. A permanent banner keeps it away from real patients until the unit confirms its official PEWS sheet.',
      ],
    },
  },
  {
    name: 'Malang Referral Report',
    group: 'Data & analytics', visual: 'malang',
    impact: [{ v: '1,221', l: 'BPJS referrals analysed' }, { v: '97%+', l: 'chronic return patients' }, { v: '12.1%', l: 'preventable dental referrals' }],
    kind: 'Data analysis · Public health',
    color: '#6fb6ff',
    blurb:
      'Analysis of 1,221 BPJS referrals from Malang City in 2025: what drives referrals out of primary care, and which numbers need checking before anyone acts on them.',
    tags: ['Python', 'SQL'],
    links: [{ label: 'Code', href: 'https://github.com/lailatussiyamu-cmd/MALANG-HEALTH-REFERRAL-REPORT-' }],
  },
]

export const aiWork = [
  { demo: 'label', title: 'Data Trainer', org: 'SME Solutions, Inc.', year: '2026', text: 'Contract data training work, delivered through Deel on weekly cycles.' },
  { demo: 'voice', title: 'Voice AI evaluation', org: 'RWS', year: '2026', text: 'Live speech-to-speech ELO evaluation of voice assistants. Certified Linguistic AI Trainer.' },
  { demo: 'agent', title: 'Computer-use agent tasks', org: 'SuperAnnotate', year: '2026', text: 'Authoring realistic multi-app desktop tasks, recording full-screen traces and labelling sub-tasks and decision points.' },
  { demo: 'video', title: 'Egocentric video', org: 'TELUS International', year: '2026', text: 'Annotation for first-person video data.' },
  { demo: 'transcribe', title: 'Indonesian speech transcription', org: '', year: '2025–26', text: 'Spontaneous id-ID speech transcription with OneForma, Welocalize and SME Career.' },
  { demo: 'rubric', title: 'UI design evaluation', org: 'Design Arena', year: '2026', text: 'Rubric-based assessment of generated interface designs.' },
]

export const clinical = [
  { title: 'Advanced Nurse (Perawat Mahir) III/a', org: 'PICU', year: '2026 – now', text: 'Pediatric intensive care, infusion titration and device management for critically ill children.' },
  { title: 'Clinical Instructor', org: 'PICU Training Program', year: 'Ongoing', text: 'Forms, logbooks, training modules and data for cohorts of 25–30 nurses per intake.' },
  { title: 'Skilled Nurse (Perawat Terampil)', org: 'ICU / PICU', year: '2019 – 2026', text: 'Intensive care across adult ICU and PICU units.' },
  { title: 'Registered Nurse', org: 'Internal Medicine Ward', year: '2009 – 2019', text: 'Inpatient care for adult medical patients.' },
]

export const skills = {
  Languages: ['Python', 'JavaScript', 'Swift', 'SQL', 'HTML & CSS'],
  Frameworks: ['React', 'React Native (Expo)', 'Next.js', 'FastAPI', 'Flask'],
  'Data & tools': ['pandas', 'PostgreSQL', 'Excel & Google Sheets', 'Tableau, Chart.js', 'Git & GitHub Pages'],
  'Design & AI work': ['Figma, UI/UX', 'PWA, offline-first', 'Rubric evaluation', 'Video & speech labelling', 'Agent task authoring'],
}

export const education = [
  { title: 'S.Kep., Ners', org: 'STIKES Maharani Malang', year: '2023' },
  { title: 'D-III Keperawatan', org: 'Poltekkes Kemenkes Malang', year: '2008' },
  { title: 'Google Data Analytics', org: 'Google / Coursera', year: '2026', text: 'Data preparation, cleaning, analysis, Python, capstone case study.' },
  { title: 'Linguistic AI Trainer', org: 'RWS', year: '2026' },
  { title: 'Generative AI: Introduction and Applications', org: 'IBM', year: '2026' },
  { title: 'UI/UX with Figma', org: 'Coursera', year: '2026', text: 'Wireframing, advanced prototyping, usability testing.' },
]

export const contacts = [
  { label: 'Email', value: 'lailatussiyamu@gmail.com', href: 'mailto:lailatussiyamu@gmail.com', copy: true },
  { label: 'LinkedIn', value: '/in/lailatussiyamu', href: 'https://www.linkedin.com/in/lailatussiyamu' },
  { label: 'GitHub', value: 'lailatussiyamu-cmd', href: 'https://github.com/lailatussiyamu-cmd' },
]

export const projectGroups = ['Clinical tools', 'Hospital systems & QI', 'Data & analytics']
