export interface CompassPath {
  id: string;
  fromLabel: string;
  toLabel: string;
  pillTitle: string;
  headline: string;
  summary: string;
  firstSessionFocus: string[];
  recommendedService: string;
  defaultAudience: string;
  tint: 'ice' | 'peach';
  iconName: 'compass' | 'help-circle' | 'rocket' | 'target';
}

export interface ServiceItem {
  id: string;
  title: string;
  audience: string;
  description: string;
  outcomes: string[];
  tint: 'peach' | 'ice';
  spanClass: string;
  side: -1 | 1;
  iconName: 'smile' | 'book-open' | 'graduation-cap' | 'heart-handshake' | 'plane' | 'users';
}

export const CENTER_INFO = {
  brand: 'Aarohan',
  tagline: 'Counselling, Growth & Well-being',
  phoneDisplay: '+91 93254 31992',
  phoneRaw: '9325431992',
  phoneHref: 'tel:+919325431992',
  whatsappHref: 'https://wa.me/919325431992',
  email: 'aarohan.me@gmail.com',
  address:
    'Uma Nilkanth Building, Ground floor shop 9, opposite Udupi Sadguru Hotel, Mahim Road, Palghar West.',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Uma+Nilkanth+Building+Mahim+Road+Palghar+West',
  hours: 'Monday to Saturday, 10:00 AM – 8:00 PM',
  quotePrefix: 'A distracted child is not a lost child. They are just waiting for ',
  quoteHighlight: 'the right direction.',
};

export const MARQUEE_ITEMS = [
  'Child Counselling',
  'Student Guidance',
  'Career Clarity',
  'Parents Counselling',
  'Overseas Education Support',
  'School & Institute Workshops',
  'Palghar West & Online',
];

export const COMPASS_PATHS: CompassPath[] = [
  {
    id: 'distraction',
    fromLabel: 'Distraction',
    toLabel: 'Direction',
    pillTitle: 'Distraction to Direction',
    headline: 'Reclaim calm daily focus without constant conflict.',
    summary:
      'When phones, reels, or scattered routines pull attention away from studies and goals, we help build practical daily structure that actually sticks.',
    firstSessionFocus: [
      'Spot the triggers behind evening screen drift and procrastination',
      'Design a realistic study-and-rest rhythm tailored to the student',
      'Align parents and students without nagging or tension at home',
    ],
    recommendedService: 'Student Counselling',
    defaultAudience: 'Student',
    tint: 'ice',
    iconName: 'compass',
  },
  {
    id: 'confusion',
    fromLabel: 'Confusion',
    toLabel: 'Clarity',
    pillTitle: 'Confusion to Clarity',
    headline: 'Make stream, career, and overseas choices with confidence.',
    summary:
      'Unclear whether to choose Science, Commerce, Arts, or apply abroad? We map natural strengths, genuine interest, and practical academic pathways.',
    firstSessionFocus: [
      'Separate peer pressure from real strengths and curiosity',
      'Compare subject streams, degree tracks, or international options clearly',
      'Leave with a clear, structured roadmap for the months ahead',
    ],
    recommendedService: 'Career Counselling',
    defaultAudience: 'Student',
    tint: 'peach',
    iconName: 'help-circle',
  },
  {
    id: 'addiction',
    fromLabel: 'Addiction',
    toLabel: 'Achievement',
    pillTitle: 'Addiction to Achievement',
    headline: 'Replace draining habit loops with tangible momentum.',
    summary:
      'Whether it is compulsive gaming, late-night scrolling, or slipping self-discipline, guided behavioural counselling turns energy back into growth.',
    firstSessionFocus: [
      'Understand what emotional fatigue or boredom the habit is masking',
      'Set calm digital boundaries with achievable daily milestones',
      'Coach parents on steady encouragement while habits reset',
    ],
    recommendedService: 'Child Counselling',
    defaultAudience: 'Child',
    tint: 'ice',
    iconName: 'rocket',
  },
  {
    id: 'fear',
    fromLabel: 'Fear',
    toLabel: 'Focus',
    pillTitle: 'Fear to Focus',
    headline: 'Quiet exam anxiety, hesitation, and fear of falling behind.',
    summary:
      'Bright students often freeze under test pressure or fear disappointing family. We build grounded self-trust, composure, and preparation clarity.',
    firstSessionFocus: [
      'Identify thought spirals before board exams, entrance tests, or interviews',
      'Practice calm recall techniques and balanced preparation pacing',
      'Create supportive parent-child check-ins that lower pressure at home',
    ],
    recommendedService: 'Parents Counselling',
    defaultAudience: 'Parent / Family',
    tint: 'peach',
    iconName: 'target',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'child-counselling',
    title: 'Child Counselling',
    audience: 'Ages 6–13, Primary & Middle School',
    description:
      'Gentle one-on-one guidance for emotional sensitivity, attention habits, school reluctance, and screen balance in a warm, calm space.',
    outcomes: ['Healthy attention & sleep habits', 'Calm emotional expression'],
    tint: 'peach',
    spanClass: 'lg:col-span-5',
    side: -1,
    iconName: 'smile',
  },
  {
    id: 'student-counselling',
    title: 'Student Counselling',
    audience: 'High School, Junior College & Undergraduates',
    description:
      'Practical support for distraction, academic overwhelm, board-exam stress, motivation dips, and rebuilding daily study consistency.',
    outcomes: ['Structured study focus', 'Exam stress relief & composure'],
    tint: 'ice',
    spanClass: 'lg:col-span-7',
    side: 1,
    iconName: 'book-open',
  },
  {
    id: 'career-counselling',
    title: 'Career Counselling',
    audience: 'Class 9–12, Graduates & Career Switchers',
    description:
      'Clear guidance for stream choice, entrance direction, skill alignment, and long-term career decisions grounded in aptitude rather than guesswork.',
    outcomes: ['Aptitude & interest alignment', 'Actionable academic roadmap'],
    tint: 'ice',
    spanClass: 'lg:col-span-7',
    side: -1,
    iconName: 'graduation-cap',
  },
  {
    id: 'parents-counselling',
    title: 'Parents Counselling',
    audience: 'Mothers, Fathers & Caregivers',
    description:
      'Navigate teenage mood shifts, digital boundaries, and academic expectations together — turning daily friction into mutual trust.',
    outcomes: ['Conflict-free home communication', 'Balanced screen & study rules'],
    tint: 'peach',
    spanClass: 'lg:col-span-5',
    side: 1,
    iconName: 'heart-handshake',
  },
  {
    id: 'overseas-education',
    title: 'Support in Overseas Education',
    audience: 'Students & Families Planning Study Abroad',
    description:
      'Honest mentoring on choosing the right country, course fit, emotional readiness for living abroad, and smooth family transition planning.',
    outcomes: ['Country & program clarity', 'Student readiness & confidence'],
    tint: 'ice',
    spanClass: 'lg:col-span-6',
    side: -1,
    iconName: 'plane',
  },
  {
    id: 'group-counselling',
    title: 'Group Counselling in Schools & Institutes',
    audience: 'Schools, Coaching Classes & Colleges',
    description:
      'Interactive classroom and seminar workshops on digital mindfulness, exam temperament, peer resilience, and purposeful goal setting.',
    outcomes: ['Engaging student workshops', 'Faculty & parent orientation'],
    tint: 'peach',
    spanClass: 'lg:col-span-6',
    side: 1,
    iconName: 'users',
  },
];

export const SESSION_MODES = [
  'In-Person (Palghar West)',
  'Online Video Session',
  'School / Institute Visit',
];

export const TIME_SLOTS = [
  'Morning (10 AM – 1 PM)',
  'Afternoon (2 PM – 5 PM)',
  'Evening (5 PM – 8 PM)',
  'Flexible',
];

export const SEEKING_FOR_OPTIONS = [
  'Child',
  'Student',
  'Parent / Family',
  'Overseas Applicant',
  'School / Institute',
];
