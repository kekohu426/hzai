
export interface Word {
  id: string;
  text: string;
  type: 'noun' | 'verb' | 'adjective' | 'custom';
  pinyin?: string; // New field for phonetic spelling
}

export interface EvaluationResult {
  score: number;
  comment: string;
  exampleSentence: string;
  missingWords: string[];
  polishedSentence?: string; // New: AI improved version of user's sentence
  followUpQuestion?: string; // New: A question to spark further conversation
}

export enum GameState {
  IDLE = 'IDLE',
  RECORDING = 'RECORDING',
  PROCESSING = 'PROCESSING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}

export type LevelId = '1' | '2' | '3' | 'custom' | 'mistakes';

export interface WordBase {
  text: string;
  pinyin: string;
}

export interface LevelConfig {
  id: LevelId;
  name: string;
  description: string;
  words: {
    nouns: WordBase[];
    verbs: WordBase[];
    adjectives: WordBase[];
  };
}

export type ViewMode = 'LANDING' | 'HOME' | 'GAME';

export interface GameHistory {
  id: string;
  timestamp: number;
  words: string[];
  userSentence: string;
  result: EvaluationResult;
}

export interface ErrorWord {
  text: string;
  count: number;
  lastMissed: number;
}

// Web Speech API Types
export interface IWindow extends Window {
  webkitSpeechRecognition: any;
  SpeechRecognition: any;
}
