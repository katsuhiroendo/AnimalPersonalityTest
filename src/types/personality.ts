export type AxisId = 'EI' | 'NS' | 'FT' | 'JP';

export type HouseId = 'nocturne' | 'poets' | 'guardians' | 'breeze';

export type MbtiCode =
  | 'INTJ'
  | 'INTP'
  | 'ENTJ'
  | 'ENTP'
  | 'INFJ'
  | 'INFP'
  | 'ENFJ'
  | 'ENFP'
  | 'ISTJ'
  | 'ISFJ'
  | 'ESTJ'
  | 'ESFJ'
  | 'ISTP'
  | 'ISFP'
  | 'ESTP'
  | 'ESFP';

export type AnimalId =
  | 'white-owl'
  | 'red-fox'
  | 'golden-eagle'
  | 'raven'
  | 'white-deer'
  | 'snow-rabbit'
  | 'golden-retriever'
  | 'otter'
  | 'brown-bear'
  | 'hedgehog'
  | 'lion'
  | 'dolphin'
  | 'black-panther'
  | 'red-panda'
  | 'cheetah'
  | 'cockatoo';

export interface AxisMeta {
  id: AxisId;
  title: string;
  leftCode: 'E' | 'N' | 'F' | 'J';
  rightCode: 'I' | 'S' | 'T' | 'P';
  leftLabel: string;
  rightLabel: string;
  leftPoetic: string;
  rightPoetic: string;
  description: string;
}

export interface Question {
  id: number;
  chapter: number;
  chapterTitle: string;
  axis: AxisId;
  /** +1 means agreeing leans toward left pole (E, N, F, J); -1 leans toward right pole (I, S, T, P) */
  polarity: 1 | -1;
  weight: number;
  scene: string;
  prompt: string;
}

/** Likert scale values from +2 (Strongly Agree) to -2 (Strongly Disagree) */
export type AnswerValue = 2 | 1 | 0 | -1 | -2;

export type AnswerMap = Record<number, AnswerValue>;

export interface HouseInfo {
  id: HouseId;
  chapterLabel: string;
  name: string;
  englishName: string;
  tagline: string;
  accent: string;
}

export interface AnimalProfile {
  id: AnimalId;
  plateNumber: string;
  code: MbtiCode;
  house: HouseId;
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
  keywords: [string, string, string];
  summary: string;
  strengths: [string, string, string];
  blindSpots: [string, string];
  loveStyle: string;
  workStyle: string;
  secretCharm: string;
  bestMatches: [AnimalId, AnimalId];
  intriguingMatch: AnimalId;
  /** Default representative percentages (left pole E, N, F, J) when viewed directly from encyclopedia */
  archetypeSpectrum: Record<AxisId, number>;
}

export interface AxisScore {
  axis: AxisId;
  /** Percentage toward left pole (E, N, F, J), clamped to 5..95 */
  leftPercent: number;
  /** Percentage toward right pole (I, S, T, P), equal to 100 - leftPercent */
  rightPercent: number;
  dominantCode: string;
  dominantLabel: string;
  strengthPercent: number;
}

export interface DiagnosisResult {
  animal: AnimalProfile;
  code: MbtiCode;
  axes: Record<AxisId, AxisScore>;
  completedAt?: string;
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
  animalACode: string;
  animalBCode: string;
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
  | 'quiz'
  | 'analyzing'
  | 'result'
  | 'compatibility'
  | 'encyclopedia';
