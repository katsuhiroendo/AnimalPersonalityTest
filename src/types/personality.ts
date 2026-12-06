export type AxisId = 'O' | 'C' | 'E' | 'A' | 'N';

export type RealmId = 'forest' | 'meadow' | 'sky' | 'waters' | 'alpine' | 'mystic';

export type AnimalId = string;

export type ArtKind = 'ai-watercolor' | 'illustrated-svg' | 'botanical-monograph';

export type BigFiveVector = Record<AxisId, number>;

export interface AxisMeta {
  id: AxisId;
  shortName: string;
  title: string;
  englishTitle: string;
  highLabel: string;
  lowLabel: string;
  highPoetic: string;
  lowPoetic: string;
  description: string;
}

export interface Question {
  id: number;
  chapter: number;
  chapterTitle: string;
  axis: AxisId;
  /** +1 means agreeing increases the axis score (high pole); -1 is reverse-scored */
  polarity: 1 | -1;
  weight: number;
  scene: string;
  prompt: string;
}

/** Likert scale values from +2 (Strongly Agree) to -2 (Strongly Disagree) */
export type AnswerValue = 2 | 1 | 0 | -1 | -2;

export type AnswerMap = Record<number, AnswerValue>;

export interface RealmInfo {
  id: RealmId;
  chapterLabel: string;
  name: string;
  englishName: string;
  tagline: string;
  accent: string;
  softTint: string;
}

export interface AnimalProfile {
  id: AnimalId;
  plateNumber: string;
  realm: RealmId;
  name: string;
  englishName: string;
  latinName: string;
  epithet: string;
  catchphrase: string;
  botanicalPair: string;
  habitat: string;
  accentColor: string;
  softTint: string;
  imagePath: string;
  artKind: ArtKind;
  keywords: [string, string, string];
  summary: string;
  strengths: [string, string, string];
  blindSpots: [string, string];
  loveStyle: string;
  workStyle: string;
  secretCharm: string;
  /** 5D Big Five ideal temperament vector (each 0..100) */
  vector: BigFiveVector;
  /** Short evocative botanical motif prompt for AI watercolor pipeline */
  artPromptSubject: string;
}

export interface AxisScore {
  axis: AxisId;
  /** Percentile from 1 to 99 */
  score: number;
  dominantLabel: string;
  dominantPoetic: string;
  isHigh: boolean;
}

export interface MatchedSpecimen {
  animal: AnimalProfile;
  matchPercent: number;
  distance: number;
}

/** How clearly the primary animal stands out from the runner-up */
export type Certainty = 'clear' | 'leaning' | 'close';

export interface DiagnosisResult {
  animal: AnimalProfile;
  matchPercent: number;
  closeMatches: [MatchedSpecimen, MatchedSpecimen];
  vector: BigFiveVector;
  axes: Record<AxisId, AxisScore>;
  certainty?: Certainty;
  completedAt?: string;
  /** Optional nickname entered before the quiz */
  nickname?: string;
}

export type CompatibilityRank =
  | '運命の双星'
  | '森の共鳴者'
  | '未知を拓く相棒'
  | '響き合う対比'
  | '磨かれ合う原石';

export interface AxisSynergy {
  axis: AxisId;
  axisTitle: string;
  scoreA: number;
  scoreB: number;
  relation: 'resonance' | 'complement';
  headline: string;
  detail: string;
}

export interface CompatibilityReport {
  animalA: AnimalProfile;
  animalB: AnimalProfile;
  score: number;
  rank: CompatibilityRank;
  pairTitle: string;
  summary: string;
  chemistryPoints: [string, string, string];
  harmonyTip: string;
  axisSynergies: AxisSynergy[];
}

export type AppView =
  | 'landing'
  | 'history'
  | 'profile'
  | 'breath'
  | 'quiz'
  | 'analyzing'
  | 'result'
  | 'compatibility'
  | 'encyclopedia';
