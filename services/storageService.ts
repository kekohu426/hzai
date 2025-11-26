import { ErrorWord, GameHistory } from '../types';

const KEYS = {
  HISTORY: 'word_app_history',
  ERRORS: 'word_app_errors'
};

export const storageService = {
  // --- History ---
  saveHistory: (item: GameHistory) => {
    try {
      const history = storageService.getHistory();
      // Keep last 50 games
      const newHistory = [item, ...history].slice(0, 50);
      localStorage.setItem(KEYS.HISTORY, JSON.stringify(newHistory));
    } catch (e) {
      console.error('Failed to save history', e);
    }
  },

  getHistory: (): GameHistory[] => {
    try {
      const stored = localStorage.getItem(KEYS.HISTORY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  },

  // --- Error Bank ---
  getErrors: (): ErrorWord[] => {
    try {
      const stored = localStorage.getItem(KEYS.ERRORS);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  },

  addErrors: (words: string[]) => {
    try {
      const errors = storageService.getErrors();
      const now = Date.now();
      let updated = false;

      words.forEach(w => {
        const existing = errors.find(e => e.text === w);
        if (existing) {
          existing.count += 1;
          existing.lastMissed = now;
        } else {
          errors.push({ text: w, count: 1, lastMissed: now });
        }
        updated = true;
      });

      if (updated) {
        localStorage.setItem(KEYS.ERRORS, JSON.stringify(errors));
      }
    } catch (e) {
      console.error('Failed to add errors', e);
    }
  },

  removeErrors: (wordsToRemove: string[]) => {
    try {
      const errors = storageService.getErrors();
      const filtered = errors.filter(e => !wordsToRemove.includes(e.text));
      localStorage.setItem(KEYS.ERRORS, JSON.stringify(filtered));
    } catch (e) {
      console.error('Failed to remove errors', e);
    }
  },
  
  getErrorCount: (): number => {
      return storageService.getErrors().length;
  }
};