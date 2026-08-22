export type Language = 'pt-PT' | 'en';

export type GameScreen = 
  | 'MAIN_MENU'
  | 'GAME_SETUP'
  | 'THEME_SELECTOR'
  | 'PASS_AND_PLAY'
  | 'DISCUSSION_TIMER'
  | 'VOTING'
  | 'RESULTS'
  | 'SETTINGS'
  | 'HOW_TO_PLAY'
  | 'REORDER_PLAYERS';

export type PlayerRole = 'CIVILIAN' | 'IMPOSTER' | 'UNDERCOVER';

export interface Player {
  id: string;
  name: string;
  role?: PlayerRole;
  secretWord?: string;
  clue?: string;
  isEliminated?: boolean;
}

export type TimerOption = '1min' | '3min' | '5min' | 'none';

export interface GameSettings {
  language: Language;
  imposterCount: number;
  isManualImposters: boolean;
  cluesEnabled: boolean;
  undercoverEnabled: boolean;
  hapticsEnabled: boolean;
  timerDuration: TimerOption;
  selectedCategories: string[]; // category IDs or 'all'
}

export interface PlayerScore {
  name: string;
  totalGames: number;
  imposterWins: number;
  civilianWins: number;
  totalWins: number;
}

export interface WordItem {
  id: string;
  pt: {
    word: string;
    undercover?: string;
    clue?: string;
    clues?: string[];
  };
  en: {
    word: string;
    undercover?: string;
    clue?: string;
    clues?: string[];
  };
}

export interface Category {
  id: string;
  color: string;
  iconName: string;
  isCustom?: boolean;
  pt: {
    name: string;
  };
  en: {
    name: string;
  };
  words: WordItem[];
}
