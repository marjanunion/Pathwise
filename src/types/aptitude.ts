export type DimensionId =
  | 'analytical'
  | 'creative'
  | 'practical'
  | 'people'
  | 'enterprise'
  | 'structured';

export type CareerField =
  | 'Technology'
  | 'Design & Media'
  | 'Healthcare & Life Sciences'
  | 'Engineering & Robotics'
  | 'Skilled Trades & Craft'
  | 'Business & Strategy'
  | 'Finance & Analytics'
  | 'Education & Social Impact'
  | 'Law & Public Policy'
  | 'Architecture & Environment';

export type PathwayType =
  | 'University Degree'
  | 'Vocational / Apprenticeship'
  | 'Self-Taught / Portfolio'
  | 'Flexible Pathway';

export type LifeStage =
  | 'Middle School'
  | 'High School'
  | 'University / College'
  | 'Gap Year / Exploring'
  | 'Early Career';

export interface UserProfile {
  name: string;
  stage: LifeStage;
  curiosity: CareerField | 'Open to Anything';
}

export interface AptitudeDimension {
  id: DimensionId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  strengths: string[];
  workEnvironments: string[];
  growthTips: string[];
  color: string;
  tint: string;
}

export interface LikertQuestion {
  id: string;
  sectionId: QuizSectionId;
  kind: 'likert';
  prompt: string;
  helper?: string;
  weights: Partial<Record<DimensionId, number>>;
}

export interface ScenarioOption {
  id: string;
  label: string;
  detail: string;
  weights: Partial<Record<DimensionId, number>>;
}

export interface ScenarioQuestion {
  id: string;
  sectionId: QuizSectionId;
  kind: 'scenario';
  prompt: string;
  context: string;
  options: ScenarioOption[];
}

export type QuizQuestion = LikertQuestion | ScenarioQuestion;

export type QuizSectionId =
  | 'thinking'
  | 'making'
  | 'people'
  | 'environment'
  | 'scenarios';

export interface QuizSection {
  id: QuizSectionId;
  number: string;
  title: string;
  description: string;
}

export type AnswerMap = Record<string, number | string>;

export interface Career {
  id: string;
  title: string;
  field: CareerField;
  pathway: PathwayType;
  pathwayDetail: string;
  summary: string;
  dayToDay: string;
  coreSkills: string[];
  starterStep: string;
  outlook: string;
  profile: Record<DimensionId, number>;
  relatedIds: string[];
}

export interface DimensionScore {
  id: DimensionId;
  score: number; // 0 to 100
  raw: number;
  maxPossible: number;
  rank: number;
}

export interface CareerMatch {
  career: Career;
  matchPercent: number;
  reason: string;
  alignedDimensions: DimensionId[];
}

export interface AssessmentResult {
  id: string;
  completedAt: string;
  profile: UserProfile;
  answers: AnswerMap;
  scores: Record<DimensionId, number>;
  rankedDimensions: DimensionScore[];
  archetypeTitle: string;
  archetypeSummary: string;
  topMatches: CareerMatch[];
}

export type AppView = 'overview' | 'quiz' | 'results' | 'careers' | 'saved';
