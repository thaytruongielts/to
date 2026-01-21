
export enum SectionType {
  VERBS = 'VERBS',
  TRANSFORMATION = 'TRANSFORMATION',
  COMPARISON = 'COMPARISON',
  PHRASES = 'PHRASES',
  EXERCISES = 'EXERCISES',
  AI_TUTOR = 'AI_TUTOR'
}

export interface Phrase {
  key: string;
  meaning: string;
}

export interface GrammarRule {
  title: string;
  content: string[];
  examples?: string[];
}

export interface ExerciseItem {
  id: string;
  question: string;
  answer: string | string[]; // Support multiple valid strings (e.g. with/without periods)
  type: 'fill' | 'rewrite';
}

export interface ExerciseGroup {
  title: string;
  items: ExerciseItem[];
}
