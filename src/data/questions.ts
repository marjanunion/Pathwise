import { QuizQuestion, QuizSection } from '../types/aptitude';

export const QUIZ_SECTIONS: QuizSection[] = [
  {
    id: 'thinking',
    number: '01',
    title: 'How You Think & Solve Problems',
    description:
      'Rate how strongly each statement describes you on an ordinary day—not how you think you should answer.',
  },
  {
    id: 'making',
    number: '02',
    title: 'What You Enjoy Building & Creating',
    description:
      'Think about school projects, hobbies, and free-time curiosity across physical, digital, and artistic work.',
  },
  {
    id: 'people',
    number: '03',
    title: 'How You Work With Others',
    description:
      'Notice the roles you naturally fall into during group projects, friendships, sports, or community events.',
  },
  {
    id: 'environment',
    number: '04',
    title: 'Work Style & Everyday Rhythm',
    description:
      'Consider the pace, setting, and kind of structure where you stay focused and feel genuinely proud of your day.',
  },
  {
    id: 'scenarios',
    number: '05',
    title: 'Real-World Scenario Choices',
    description:
      'Pick the single role that sounds most exciting to you right now—there are no right or wrong answers.',
  },
];

export const LIKERT_OPTIONS = [
  { value: 1, label: 'Not like me', shortLabel: '1' },
  { value: 2, label: 'Slightly', shortLabel: '2' },
  { value: 3, label: 'Sometimes', shortLabel: '3' },
  { value: 4, label: 'Very much', shortLabel: '4' },
  { value: 5, label: 'Definitely me', shortLabel: '5' },
] as const;

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Section 1: Thinking & Problem Solving (6)
  {
    id: 'q1',
    sectionId: 'thinking',
    kind: 'likert',
    prompt: 'When an app, gadget, or game behaves strangely, I enjoy digging in until I figure out why.',
    weights: { analytical: 1.0, practical: 0.35 },
  },
  {
    id: 'q2',
    sectionId: 'thinking',
    kind: 'likert',
    prompt: 'I like backing up my opinions with solid numbers, facts, or clear examples before deciding.',
    weights: { analytical: 0.9, structured: 0.45 },
  },
  {
    id: 'q3',
    sectionId: 'thinking',
    kind: 'likert',
    prompt: 'I often notice patterns or connections between two topics that other people treat as unrelated.',
    weights: { creative: 0.75, analytical: 0.6 },
  },
  {
    id: 'q4',
    sectionId: 'thinking',
    kind: 'likert',
    prompt: 'I enjoy turning a messy checklist or vague plan into clear steps with realistic deadlines.',
    weights: { structured: 1.0, enterprise: 0.35 },
  },
  {
    id: 'q5',
    sectionId: 'thinking',
    kind: 'likert',
    prompt: 'When reading or watching a debate, I naturally weigh what both sides stand to gain or lose.',
    weights: { enterprise: 0.75, people: 0.45, analytical: 0.3 },
  },
  {
    id: 'q6',
    sectionId: 'thinking',
    kind: 'likert',
    prompt: 'I prefer learning how a principle works by testing it myself with real materials or experiments.',
    weights: { practical: 0.95, analytical: 0.35 },
  },

  // Section 2: Building & Creating (6)
  {
    id: 'q7',
    sectionId: 'making',
    kind: 'likert',
    prompt: 'I spend free time sketching, editing videos, writing, composing music, or styling visual layouts.',
    weights: { creative: 1.0 },
  },
  {
    id: 'q8',
    sectionId: 'making',
    kind: 'likert',
    prompt: 'I get real satisfaction from building or repairing physical things with tools, wood, electronics, or fabric.',
    weights: { practical: 1.0 },
  },
  {
    id: 'q9',
    sectionId: 'making',
    kind: 'likert',
    prompt: 'I enjoy writing code, setting up spreadsheets, or tinkering with software to automate repetitive tasks.',
    weights: { analytical: 0.9, structured: 0.45 },
  },
  {
    id: 'q10',
    sectionId: 'making',
    kind: 'likert',
    prompt: 'I care deeply about how a space, poster, or website makes someone feel the moment they see it.',
    weights: { creative: 0.9, people: 0.35 },
  },
  {
    id: 'q11',
    sectionId: 'making',
    kind: 'likert',
    prompt: 'I like organizing information—making neat tables, archives, study guides, or balanced budgets.',
    weights: { structured: 1.0, analytical: 0.25 },
  },
  {
    id: 'q12',
    sectionId: 'making',
    kind: 'likert',
    prompt: 'I have pitched or started a small venture—like selling crafts, tutoring, mowing lawns, or launching a page.',
    weights: { enterprise: 1.0, practical: 0.25 },
  },

  // Section 3: People & Communication (6)
  {
    id: 'q13',
    sectionId: 'people',
    kind: 'likert',
    prompt: 'Friends often come to me when they need someone calm to listen or help talk through a tough problem.',
    weights: { people: 1.0 },
  },
  {
    id: 'q14',
    sectionId: 'people',
    kind: 'likert',
    prompt: 'I enjoy explaining a confusing concept step by step until someone’s face lights up and it clicks.',
    weights: { people: 0.9, analytical: 0.3 },
  },
  {
    id: 'q15',
    sectionId: 'people',
    kind: 'likert',
    prompt: 'When a group project feels stuck, I am comfortable stepping up to assign roles and move us forward.',
    weights: { enterprise: 1.0, structured: 0.3 },
  },
  {
    id: 'q16',
    sectionId: 'people',
    kind: 'likert',
    prompt: 'I feel confident presenting an idea, persuading an audience, or negotiating a fair compromise.',
    weights: { enterprise: 0.95, creative: 0.3 },
  },
  {
    id: 'q17',
    sectionId: 'people',
    kind: 'likert',
    prompt: 'Helping people with their health, comfort, safety, or daily wellbeing feels deeply meaningful to me.',
    weights: { people: 0.95, practical: 0.3 },
  },
  {
    id: 'q18',
    sectionId: 'people',
    kind: 'likert',
    prompt: 'I enjoy checking everyone’s work carefully so a team does not miss a tiny rule, typo, or mistake.',
    weights: { structured: 0.95, people: 0.2 },
  },

  // Section 4: Work Style & Environments (6)
  {
    id: 'q19',
    sectionId: 'environment',
    kind: 'likert',
    prompt: 'I would rather spend my workday moving around—in a workshop, lab, studio, hospital, or outdoors—than sitting still all day.',
    weights: { practical: 0.95, people: 0.25 },
  },
  {
    id: 'q20',
    sectionId: 'environment',
    kind: 'likert',
    prompt: 'I do my best thinking with quiet stretches of uninterrupted focus to solve one challenging problem deeply.',
    weights: { analytical: 0.95, creative: 0.3 },
  },
  {
    id: 'q21',
    sectionId: 'environment',
    kind: 'likert',
    prompt: 'I thrive in jobs with clear expectations, reliable routines, and measurable standards of quality.',
    weights: { structured: 1.0 },
  },
  {
    id: 'q22',
    sectionId: 'environment',
    kind: 'likert',
    prompt: 'I am excited by fast-changing environments where I can test bold ideas, even if the outcome is uncertain.',
    weights: { enterprise: 0.85, creative: 0.55 },
  },
  {
    id: 'q23',
    sectionId: 'environment',
    kind: 'likert',
    prompt: 'I would enjoy a career where creative expression and originality count more than following a strict playbook.',
    weights: { creative: 1.0 },
  },
  {
    id: 'q24',
    sectionId: 'environment',
    kind: 'likert',
    prompt: 'I want my everyday work to involve direct conversations and real relationships rather than working only behind a screen.',
    weights: { people: 0.85, enterprise: 0.4 },
  },

  // Section 5: Real-World Scenario Choices (6)
  {
    id: 'q25',
    sectionId: 'scenarios',
    kind: 'scenario',
    prompt: 'Your school or community is hosting a weekend festival from scratch. Which role do you claim first?',
    context: 'Scenario 1 of 6 · Team Contribution',
    options: [
      {
        id: 'a',
        label: 'Build the lighting rig, stage layout, and sound cabling',
        detail: 'Hands-on setup, troubleshooting equipment, and making the physical space work.',
        weights: { practical: 1.0, analytical: 0.3 },
      },
      {
        id: 'b',
        label: 'Design the posters, stage look, and short highlight film',
        detail: 'Shaping the visual identity, mood, and storytelling before and after the event.',
        weights: { creative: 1.0, enterprise: 0.2 },
      },
      {
        id: 'c',
        label: 'Coordinate sponsors, pitch local shops, and direct volunteers',
        detail: 'Negotiating support, keeping energy high, and making executive calls.',
        weights: { enterprise: 1.0, people: 0.35 },
      },
      {
        id: 'd',
        label: 'Manage the master budget, run-of-show schedule, and permits',
        detail: 'Tracking expenses, safety rules, and timing so nothing slips through the cracks.',
        weights: { structured: 1.0, analytical: 0.3 },
      },
    ],
  },
  {
    id: 'q26',
    sectionId: 'scenarios',
    kind: 'scenario',
    prompt: 'A neighborhood bicycle has been squeaking and slipping gears for weeks. What sounds most interesting to you?',
    context: 'Scenario 2 of 6 · Everyday Problem',
    options: [
      {
        id: 'a',
        label: 'Grab a wrench set, inspect the chain, and tune the gears myself',
        detail: 'Diagnosing the issue directly by feel, sound, and mechanical inspection.',
        weights: { practical: 1.0 },
      },
      {
        id: 'b',
        label: 'Research the exact drivetrain specs and compare upgrade cost vs. lifespan',
        detail: 'Studying engineering charts and data to find the smartest long-term fix.',
        weights: { analytical: 0.9, structured: 0.45 },
      },
      {
        id: 'c',
        label: 'Reimagine the frame with custom paint and sleek commuter accessories',
        detail: 'Turning a basic repair into an eye-catching functional redesign.',
        weights: { creative: 1.0, practical: 0.25 },
      },
      {
        id: 'd',
        label: 'Organize a free weekend tune-up clinic so neighbors learn together',
        detail: 'Bringing people together to share practical skills and help one another.',
        weights: { people: 0.95, enterprise: 0.35 },
      },
    ],
  },
  {
    id: 'q27',
    sectionId: 'scenarios',
    kind: 'scenario',
    prompt: 'You have an unexpected free Saturday and access to a fully equipped community studio. Where do you spend three hours?',
    context: 'Scenario 3 of 6 · Free-Time Pull',
    options: [
      {
        id: 'a',
        label: 'The computer lab exploring code, data visuals, or electronics logic',
        detail: 'Experimenting with systems, simulations, or interactive software.',
        weights: { analytical: 1.0, structured: 0.2 },
      },
      {
        id: 'b',
        label: 'The photography, audio, and printmaking room',
        detail: 'Producing an original short piece from raw concept to finished draft.',
        weights: { creative: 1.0 },
      },
      {
        id: 'c',
        label: 'The maker bay with 3D printers, woodwork tools, and hand gauges',
        detail: 'Prototyping something useful you can hold and test by the afternoon.',
        weights: { practical: 1.0 },
      },
      {
        id: 'd',
        label: 'The mentoring lounge coaching younger students through projects',
        detail: 'Listening, giving encouragement, and helping someone build confidence.',
        weights: { people: 1.0 },
      },
    ],
  },
  {
    id: 'q28',
    sectionId: 'scenarios',
    kind: 'scenario',
    prompt: 'A local cafe wants to reduce food waste by half. How would you help them tackle it?',
    context: 'Scenario 4 of 6 · Real-World Impact',
    options: [
      {
        id: 'a',
        label: 'Analyze six months of daily sales records to forecast exact baking quantities',
        detail: 'Turning historical trends into a predictive ordering model.',
        weights: { analytical: 0.95, structured: 0.45 },
      },
      {
        id: 'b',
        label: 'Create an inviting end-of-day mystery box campaign and menu redesign',
        detail: 'Using brand storytelling to turn leftover items into something exciting.',
        weights: { creative: 0.8, enterprise: 0.55 },
      },
      {
        id: 'c',
        label: 'Partner with a neighborhood shelter to redistribute fresh surplus safely',
        detail: 'Connecting community needs with compassionate, practical action.',
        weights: { people: 0.95, structured: 0.3 },
      },
      {
        id: 'd',
        label: 'Standardize kitchen prep checklists, portion labels, and storage logs',
        detail: 'Designing clean daily routines so waste drops every single shift.',
        weights: { structured: 1.0, practical: 0.25 },
      },
    ],
  },
  {
    id: 'q29',
    sectionId: 'scenarios',
    kind: 'scenario',
    prompt: 'You are awarded a $5,000 youth grant to address an issue in your city. Which project would you launch?',
    context: 'Scenario 5 of 6 · Personal Values',
    options: [
      {
        id: 'a',
        label: 'An open-source air quality sensor network across local parks',
        detail: 'Deploying real hardware sensors and publishing transparent public data.',
        weights: { analytical: 0.75, practical: 0.65 },
      },
      {
        id: 'b',
        label: 'A teen health & peer-support hub with free workshops and guides',
        detail: 'Direct care, listening spaces, and accessible mental/physical wellness.',
        weights: { people: 1.0, structured: 0.2 },
      },
      {
        id: 'c',
        label: 'A micro-incubator helping young founders launch sustainable goods',
        detail: 'Pitch coaching, local pop-up markets, and practical business mentoring.',
        weights: { enterprise: 1.0, people: 0.25 },
      },
      {
        id: 'd',
        label: 'A public documentary and mural trail amplifying local voices',
        detail: 'Visual art, interviews, and storytelling that reshape how people see their city.',
        weights: { creative: 1.0, people: 0.3 },
      },
    ],
  },
  {
    id: 'q30',
    sectionId: 'scenarios',
    kind: 'scenario',
    prompt: 'Fast-forward five years. Which sentence about your workday would make you smile the most?',
    context: 'Scenario 6 of 6 · Future Snapshot',
    options: [
      {
        id: 'a',
        label: '“I cracked a tricky technical puzzle nobody else could untangle.”',
        detail: 'Deep expertise, logic, science, software, or quantitative clarity.',
        weights: { analytical: 1.0 },
      },
      {
        id: 'b',
        label: '“People still remember the story, space, or product I brought to life.”',
        detail: 'Originality, craft, visual impact, and creative voice.',
        weights: { creative: 1.0 },
      },
      {
        id: 'c',
        label: '“I led a bold team call that turned an idea into real momentum.”',
        detail: 'Leadership, advocacy, negotiation, and strategic ownership.',
        weights: { enterprise: 1.0 },
      },
      {
        id: 'd',
        label: '“I helped someone feel capable, healthy, or genuinely understood today.”',
        detail: 'Human connection, trust, teaching, care, or community progress.',
        weights: { people: 1.0 },
      },
    ],
  },
];
