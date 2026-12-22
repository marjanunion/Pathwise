import { AptitudeDimension, DimensionId } from '../types/aptitude';

export const DIMENSIONS: Record<DimensionId, AptitudeDimension> = {
  analytical: {
    id: 'analytical',
    name: 'Analytical & Systems',
    shortName: 'Analytical',
    tagline: 'Spot patterns, question assumptions, and solve complex puzzles.',
    description:
      'You are energized by figuring out how complex things work beneath the surface. Whether working with data, scientific hypotheses, code, or economic models, you enjoy breaking big problems into logical steps.',
    strengths: [
      'Root-cause problem solving',
      'Evaluating evidence and numbers',
      'Building logical models and workflows',
      'Debugging errors calmly under pressure',
    ],
    workEnvironments: [
      'Research labs and engineering teams',
      'Software and data product groups',
      'Financial or policy analysis units',
    ],
    growthTips: [
      'Practice explaining technical findings to friends outside the field in two sentences.',
      'Pair analytical projects with small real-world experiments to stay grounded in user impact.',
    ],
    color: '#1E40AF',
    tint: '#EFF6FF',
  },
  creative: {
    id: 'creative',
    name: 'Creative & Expressive',
    shortName: 'Creative',
    tagline: 'Turn raw ideas into original visuals, stories, and experiences.',
    description:
      'You notice aesthetics, tone, rhythm, and human emotion that others walk right past. You thrive when given room to imagine new possibilities, shape how ideas look or sound, and tell compelling stories.',
    strengths: [
      'Original concept generation',
      'Visual composition and storytelling',
      'Connecting unexpected ideas across fields',
      'Communicating emotion and nuance',
    ],
    workEnvironments: [
      'Design, architecture, or media studios',
      'Independent workshops or agencies',
      'Product and brand teams shaping new experiences',
    ],
    growthTips: [
      'Give yourself tight deadlines and constraints—limitations often spark sharper creative work.',
      'Keep a sketchbook, photo log, or idea folder and review it once a month for recurring themes.',
    ],
    color: '#9333EA',
    tint: '#FAF5FF',
  },
  practical: {
    id: 'practical',
    name: 'Practical & Hands-On',
    shortName: 'Practical',
    tagline: 'Build, repair, test, and improve tangible things in the real world.',
    description:
      'You learn best by doing rather than just reading slides. Working with tools, hardware, physical materials, living systems, or outdoor environments gives you immediate, satisfying proof that your effort matters.',
    strengths: [
      'Spatial awareness and mechanical intuition',
      'Prototyping, testing, and troubleshooting hardware',
      'Staying focused during hands-on fieldwork',
      'Translating sketches into durable physical results',
    ],
    workEnvironments: [
      'Workshops, labs, and fabrication spaces',
      'Field sites, clinics, and studios',
      'Robotics, clean energy, or skilled craft settings',
    ],
    growthTips: [
      'Document your builds with short photos and notes—a visual portfolio opens doors faster than a résumé.',
      'Learn one complementary digital tool (such as CAD or basic scripting) to multiply your reach.',
    ],
    color: '#0F766E',
    tint: '#F0FDFA',
  },
  people: {
    id: 'people',
    name: 'People & Care',
    shortName: 'People',
    tagline: 'Listen closely, support growth, and improve everyday human wellbeing.',
    description:
      'You naturally pick up on how others are feeling and care deeply about leaving people better off than you found them. Teaching, healing, mentoring, mediating, and building welcoming communities play to your core strengths.',
    strengths: [
      'Active listening and empathy',
      'Explaining tricky ideas patiently',
      'Resolving tension and building trust',
      'Spotting what motivates different individuals',
    ],
    workEnvironments: [
      'Hospitals, clinics, and counseling centers',
      'Schools, libraries, and youth programs',
      'Nonprofits, hospitality, and collaborative teams',
    ],
    growthTips: [
      'Build healthy boundaries early so caring work remains energizing over the long run.',
      'Pair your empathy with research or organizational habits to scale your impact.',
    ],
    color: '#0369A1',
    tint: '#F0F9FF',
  },
  enterprise: {
    id: 'enterprise',
    name: 'Leadership & Enterprise',
    shortName: 'Enterprise',
    tagline: 'Rally teams, spot opportunities, and turn ideas into real momentum.',
    description:
      'You feel alive when there is a goal to chase, a decision to make, or a group to coordinate. You like weighing trade-offs, advocating for causes or products, and stepping forward when no one else has claimed ownership.',
    strengths: [
      'Persuasive speaking and negotiation',
      'Prioritizing what moves the needle',
      'Mobilizing teams around shared goals',
      'Spotting unmet needs and practical opportunities',
    ],
    workEnvironments: [
      'Startups, agencies, and growing businesses',
      'Law, public advocacy, and civic leadership',
      'Product strategy, sales, and project management',
    ],
    growthTips: [
      'Practice listening twice as much as speaking in group projects—the best leaders elevate quiet voices.',
      'Try running a small initiative from zero to launch (a club event, fundraiser, or mini shop).',
    ],
    color: '#B45309',
    tint: '#FFFBEB',
  },
  structured: {
    id: 'structured',
    name: 'Structured & Precision',
    shortName: 'Structured',
    tagline: 'Bring order, reliability, and clarity to complex plans and details.',
    description:
      'You take quiet pride in getting the details right and making systems run smoothly so everyone else can do their best work. Budgets, timelines, standards, accuracy, and clear processes feel reassuring rather than boring.',
    strengths: [
      'High accuracy and attention to detail',
      'Organizing schedules, budgets, and records',
      'Spotting risk and edge cases early',
      'Keeping long projects consistently on track',
    ],
    workEnvironments: [
      'Operations, finance, and logistics teams',
      'Healthcare administration and quality assurance',
      'Legal compliance, aviation, and urban planning',
    ],
    growthTips: [
      'Look for repetitive bottlenecks you can simplify with templates, spreadsheets, or automation.',
      'Stay comfortable with occasional ambiguity at the start of projects before structure takes shape.',
    ],
    color: '#334155',
    tint: '#F1F5F9',
  },
};

export const DIMENSION_ORDER: DimensionId[] = [
  'analytical',
  'creative',
  'practical',
  'people',
  'enterprise',
  'structured',
];

export const DIMENSION_LIST: AptitudeDimension[] = DIMENSION_ORDER.map(
  (id) => DIMENSIONS[id]
);
