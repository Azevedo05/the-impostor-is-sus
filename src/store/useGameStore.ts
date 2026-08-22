import { create } from 'zustand';
import { GameScreen, GameSettings, Language, Player, WordItem, Category, PlayerScore } from '../types/game';
import { CATEGORIES_DATA } from '../data/categories';
import { triggerVictoryHaptic, setHapticsEnabled } from '../utils/haptics';

interface GameState {
  // Navigation & Screen Flow
  currentScreen: GameScreen;
  activeModal: 'NONE' | 'HOW_TO_PLAY' | 'SETTINGS';
  isScoreboardOpen: boolean;
  isCreateThemeOpen: boolean;
  
  // Game Setup & Settings
  language: Language;
  players: Player[];
  settings: GameSettings;
  customCategories: Category[];
  
  // Scoreboard
  playerScores: { [name: string]: PlayerScore };
  totalGamesPlayed: number;

  // Active Match State
  selectedWordItem: WordItem | null;
  activeCategoryName: { pt: string; en: string } | null;
  currentRevealIndex: number;
  firstSpeakerId: string | null;
  discussionTimeLeft: number; // in seconds
  isTimerRunning: boolean;
  eliminatedPlayerId: string | null;
  currentRound: number;
  roundOutcome: 'GAME_OVER' | 'NEXT_ROUND' | null;
  winner: 'CIVILIANS' | 'IMPOSTER' | null;

  // Actions
  setLanguage: (lang: Language) => void;
  setScreen: (screen: GameScreen) => void;
  setActiveModal: (modal: 'NONE' | 'HOW_TO_PLAY' | 'SETTINGS') => void;
  setScoreboardOpen: (open: boolean) => void;
  setCreateThemeOpen: (open: boolean) => void;
  addPlayer: (name?: string) => string;
  updatePlayerName: (id: string, name: string) => void;
  removePlayer: (id: string) => void;
  movePlayer: (fromIndex: number, direction: 'up' | 'down') => void;
  reorderPlayers: (fromIndex: number, toIndex: number) => void;
  setPlayers: (players: Player[]) => void;
  
  // Settings Actions
  setManualImposters: (isManual: boolean) => void;
  setImposterCount: (count: number) => void;
  toggleClues: (val?: boolean) => void;
  toggleUndercover: (val?: boolean) => void;
  toggleHaptics: (val?: boolean) => void;
  setTimerDuration: (dur: GameSettings['timerDuration']) => void;
  toggleCategory: (categoryId: string) => void;
  selectAllCategories: () => void;
  
  // Custom Categories
  addCustomCategory: (cat: Category) => void;
  deleteCustomCategory: (id: string) => void;

  // Scoreboard Actions
  resetScoreboard: () => void;

  // Game Flow Actions
  startGameRoles: () => boolean;
  nextRevealPlayer: () => void;
  startDiscussion: () => void;
  tickTimer: () => void;
  toggleTimerRunning: () => void;
  votePlayer: (playerId: string) => void;
  startNextRound: () => void;
  imposterGuessAttempt: (guessedCorrect: boolean) => void;
  restartGame: (keepSettings?: boolean) => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  currentScreen: 'MAIN_MENU',
  activeModal: 'NONE',
  isScoreboardOpen: false,
  isCreateThemeOpen: false,
  
  // Defaults to Portuguese (pt-PT)
  language: 'pt-PT',
  
  players: [
    { id: '1', name: 'Jogador 1' },
    { id: '2', name: 'Jogador 2' },
    { id: '3', name: 'Jogador 3' },
  ],
  
  settings: {
    language: 'pt-PT',
    imposterCount: 1,
    isManualImposters: false,
    cluesEnabled: true,
    undercoverEnabled: false,
    hapticsEnabled: true,
    timerDuration: 'none',
    selectedCategories: [],
  },

  customCategories: [],
  playerScores: {},
  totalGamesPlayed: 0,

  selectedWordItem: null,
  activeCategoryName: null,
  currentRevealIndex: 0,
  firstSpeakerId: null,
  discussionTimeLeft: 180,
  isTimerRunning: false,
  eliminatedPlayerId: null,
  currentRound: 1,
  roundOutcome: null,
  winner: null,

  setLanguage: (lang) => {
    set((state) => ({
      language: lang,
      settings: { ...state.settings, language: lang }
    }));
  },

  setScreen: (screen) => set({ currentScreen: screen }),
  setActiveModal: (modal) => set({ activeModal: modal }),
  setScoreboardOpen: (open) => set({ isScoreboardOpen: open }),
  setCreateThemeOpen: (open) => set({ isCreateThemeOpen: open }),

  addPlayer: (name) => {
    const defaultPrefix = get().language === 'pt-PT' ? 'Jogador' : 'Player';
    const trimmed = name?.trim() || `${defaultPrefix} ${get().players.length + 1}`;
    const newId = Date.now().toString();
    set((state) => {
      const newPlayers = [...state.players, { id: newId, name: trimmed }];
      const maxImposters = Math.max(1, Math.floor(newPlayers.length / 2));
      let impCount = state.settings.imposterCount;
      if (!state.settings.isManualImposters) {
        const autoCount = newPlayers.length >= 9 ? 3 : newPlayers.length >= 6 ? 2 : 1;
        impCount = Math.min(autoCount, maxImposters);
      } else {
        impCount = Math.min(impCount, maxImposters);
      }
      return {
        players: newPlayers,
        settings: { ...state.settings, imposterCount: impCount }
      };
    });
    return newId;
  },

  updatePlayerName: (id, name) => {
    set((state) => ({
      players: state.players.map((p) => (p.id === id ? { ...p, name } : p))
    }));
  },

  removePlayer: (id) => {
    set((state) => {
      if (state.players.length <= 3) return state;
      const newPlayers = state.players.filter((p) => p.id !== id);
      const maxImposters = Math.max(1, Math.floor(newPlayers.length / 2));
      let impCount = state.settings.imposterCount;
      if (!state.settings.isManualImposters) {
        const autoCount = newPlayers.length >= 9 ? 3 : newPlayers.length >= 6 ? 2 : 1;
        impCount = Math.min(autoCount, maxImposters);
      } else {
        impCount = Math.min(impCount, maxImposters);
      }
      return {
        players: newPlayers,
        settings: { ...state.settings, imposterCount: impCount }
      };
    });
  },

  movePlayer: (fromIndex, direction) => {
    set((state) => {
      const toIndex = direction === 'up' ? fromIndex - 1 : fromIndex + 1;
      if (toIndex < 0 || toIndex >= state.players.length) return state;

      const newPlayers = [...state.players];
      const [moved] = newPlayers.splice(fromIndex, 1);
      newPlayers.splice(toIndex, 0, moved);

      return { players: newPlayers };
    });
  },

  reorderPlayers: (fromIndex, toIndex) => {
    set((state) => {
      if (
        fromIndex < 0 ||
        fromIndex >= state.players.length ||
        toIndex < 0 ||
        toIndex >= state.players.length ||
        fromIndex === toIndex
      ) {
        return state;
      }

      const newPlayers = [...state.players];
      const [moved] = newPlayers.splice(fromIndex, 1);
      newPlayers.splice(toIndex, 0, moved);

      return { players: newPlayers };
    });
  },

  setPlayers: (players) => {
    set({ players });
  },

  setManualImposters: (isManual) => {
    set((state) => {
      const maxImposters = Math.max(1, Math.floor(state.players.length / 2));
      let impCount = state.settings.imposterCount;
      if (!isManual) {
        const autoCount = state.players.length >= 9 ? 3 : state.players.length >= 6 ? 2 : 1;
        impCount = Math.min(autoCount, maxImposters);
      }
      return {
        settings: { ...state.settings, isManualImposters: isManual, imposterCount: impCount }
      };
    });
  },

  setImposterCount: (count) => {
    set((state) => {
      const maxImposters = Math.max(1, Math.floor(state.players.length / 2));
      return {
        settings: {
          ...state.settings,
          imposterCount: Math.max(1, Math.min(count, maxImposters))
        }
      };
    });
  },

  toggleClues: (val) => {
    set((state) => ({
      settings: {
        ...state.settings,
        cluesEnabled: val !== undefined ? val : !state.settings.cluesEnabled
      }
    }));
  },

  toggleUndercover: (val) => {
    set((state) => ({
      settings: {
        ...state.settings,
        undercoverEnabled: val !== undefined ? val : !state.settings.undercoverEnabled
      }
    }));
  },

  toggleHaptics: (val) => {
    set((state) => {
      const nextVal = val !== undefined ? val : !state.settings.hapticsEnabled;
      setHapticsEnabled(nextVal);
      return {
        settings: {
          ...state.settings,
          hapticsEnabled: nextVal,
        },
      };
    });
  },

  setTimerDuration: (dur) => {
    set((state) => ({
      settings: { ...state.settings, timerDuration: dur }
    }));
  },

  toggleCategory: (categoryId) => {
    set((state) => {
      const selected = [...state.settings.selectedCategories];
      const index = selected.indexOf(categoryId);
      if (index >= 0) {
        selected.splice(index, 1);
      } else {
        selected.push(categoryId);
      }
      return {
        settings: { ...state.settings, selectedCategories: selected }
      };
    });
  },

  selectAllCategories: () => {
    set((state) => {
      const allAvailable = [...CATEGORIES_DATA, ...state.customCategories];
      const isAllSelected = state.settings.selectedCategories.length === allAvailable.length;
      return {
        settings: {
          ...state.settings,
          selectedCategories: isAllSelected ? [] : allAvailable.map((c) => c.id),
        },
      };
    });
  },

  addCustomCategory: (cat) => {
    set((state) => ({
      customCategories: [...state.customCategories, cat],
      settings: {
        ...state.settings,
        selectedCategories: [...state.settings.selectedCategories, cat.id]
      }
    }));
  },

  deleteCustomCategory: (id) => {
    set((state) => ({
      customCategories: state.customCategories.filter((c) => c.id !== id),
      settings: {
        ...state.settings,
        selectedCategories: state.settings.selectedCategories.filter((cId) => cId !== id)
      }
    }));
  },

  resetScoreboard: () => {
    set({
      playerScores: {},
      totalGamesPlayed: 0
    });
  },

  startGameRoles: () => {
    const { players, settings, customCategories } = get();
    if (players.length < 3) return false;

    const allCategories = [...CATEGORIES_DATA, ...customCategories];
    if (settings.selectedCategories.length === 0) return false;

    // Pick random category from selected list
    const activeCats = allCategories.filter((c) =>
      settings.selectedCategories.includes(c.id)
    );
    const chosenCat = activeCats.length > 0
      ? activeCats[Math.floor(Math.random() * activeCats.length)]
      : allCategories[0];

    // Pick random word
    const randomWord = chosenCat.words[Math.floor(Math.random() * chosenCat.words.length)];

    // Randomize imposters
    const playerIndices = Array.from({ length: players.length }, (_, i) => i);
    for (let i = playerIndices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [playerIndices[i], playerIndices[j]] = [playerIndices[j], playerIndices[i]];
    }

    const imposterIndices = new Set(playerIndices.slice(0, settings.imposterCount));
    
    const getChosenClue = (langObj: { clue?: string; clues?: string[] }): string | undefined => {
      if (langObj.clues && langObj.clues.length > 0) {
        return langObj.clues[Math.floor(Math.random() * langObj.clues.length)];
      }
      return langObj.clue;
    };

    const ptClue = getChosenClue(randomWord.pt);
    const enClue = getChosenClue(randomWord.en);
    const selectedClue = settings.language === 'pt-PT' ? ptClue : enClue;

    // Assign roles
    const assignedPlayers: Player[] = players.map((p, idx) => {
      const isImposter = imposterIndices.has(idx);
      if (isImposter) {
        if (settings.undercoverEnabled && randomWord.pt.undercover) {
          return {
            ...p,
            role: 'UNDERCOVER',
            secretWord: settings.language === 'pt-PT' ? randomWord.pt.undercover : randomWord.en.undercover,
            clue: selectedClue,
            isEliminated: false,
          };
        } else {
          return {
            ...p,
            role: 'IMPOSTER',
            secretWord: undefined,
            clue: settings.cluesEnabled ? selectedClue : undefined,
            isEliminated: false,
          };
        }
      } else {
        return {
          ...p,
          role: 'CIVILIAN',
          secretWord: settings.language === 'pt-PT' ? randomWord.pt.word : randomWord.en.word,
          clue: selectedClue,
          isEliminated: false,
        };
      }
    });

    // Randomize first speaker
    const randomSpeaker = assignedPlayers[Math.floor(Math.random() * assignedPlayers.length)].id;

    // Set duration in seconds
    let seconds = 180;
    if (settings.timerDuration === '1min') seconds = 60;
    else if (settings.timerDuration === '3min') seconds = 180;
    else if (settings.timerDuration === '5min') seconds = 300;
    else if (settings.timerDuration === 'none') seconds = 999999;

    set({
      players: assignedPlayers,
      selectedWordItem: randomWord,
      activeCategoryName: { pt: chosenCat.pt.name, en: chosenCat.en.name },
      currentRevealIndex: 0,
      firstSpeakerId: randomSpeaker,
      discussionTimeLeft: seconds,
      isTimerRunning: true,
      eliminatedPlayerId: null,
      currentRound: 1,
      roundOutcome: null,
      winner: null,
      currentScreen: 'PASS_AND_PLAY'
    });

    return true;
  },

  nextRevealPlayer: () => {
    const { currentRevealIndex, players } = get();
    if (currentRevealIndex + 1 < players.length) {
      set({ currentRevealIndex: currentRevealIndex + 1 });
    } else {
      set({ currentScreen: 'DISCUSSION_TIMER', isTimerRunning: true });
    }
  },

  startDiscussion: () => {
    set({ currentScreen: 'DISCUSSION_TIMER', isTimerRunning: true });
  },

  tickTimer: () => {
    const { discussionTimeLeft, isTimerRunning } = get();
    if (isTimerRunning && discussionTimeLeft > 0) {
      set({ discussionTimeLeft: discussionTimeLeft - 1 });
    }
  },

  toggleTimerRunning: () => {
    set((state) => ({ isTimerRunning: !state.isTimerRunning }));
  },

  votePlayer: (playerId) => {
    const { players, playerScores, totalGamesPlayed } = get();
    
    // Mark the voted player as eliminated
    const updatedPlayers = players.map((p) =>
      p.id === playerId ? { ...p, isEliminated: true } : p
    );

    // Compute remaining alive players
    const alivePlayers = updatedPlayers.filter((p) => !p.isEliminated);
    const aliveImposters = alivePlayers.filter(
      (p) => p.role === 'IMPOSTER' || p.role === 'UNDERCOVER'
    );
    const aliveCivilians = alivePlayers.filter((p) => p.role === 'CIVILIAN');

    let winner: 'CIVILIANS' | 'IMPOSTER' | null = null;
    let roundOutcome: 'GAME_OVER' | 'NEXT_ROUND' = 'NEXT_ROUND';

    if (aliveImposters.length === 0) {
      // All imposters eliminated -> Civilians Win!
      winner = 'CIVILIANS';
      roundOutcome = 'GAME_OVER';
      triggerVictoryHaptic();
    } else if (aliveImposters.length >= aliveCivilians.length) {
      // Imposters have equaled or outnumbered civilians -> Imposters Win!
      winner = 'IMPOSTER';
      roundOutcome = 'GAME_OVER';
      triggerVictoryHaptic();
    } else {
      // Game continues to next round
      winner = null;
      roundOutcome = 'NEXT_ROUND';
    }

    // Update scoreboard if game is over
    let updatedScores = { ...playerScores };
    let newTotalGames = totalGamesPlayed;

    if (roundOutcome === 'GAME_OVER' && winner) {
      newTotalGames += 1;
      updatedPlayers.forEach((p) => {
        const key = p.name.trim();
        const prev = updatedScores[key] || {
          name: key,
          totalGames: 0,
          imposterWins: 0,
          civilianWins: 0,
          totalWins: 0,
        };

        const isImposterTeam = p.role === 'IMPOSTER' || p.role === 'UNDERCOVER';
        const wonGame = (winner === 'IMPOSTER' && isImposterTeam) || (winner === 'CIVILIANS' && !isImposterTeam);

        updatedScores[key] = {
          name: key,
          totalGames: prev.totalGames + 1,
          imposterWins: isImposterTeam && wonGame ? prev.imposterWins + 1 : prev.imposterWins,
          civilianWins: !isImposterTeam && wonGame ? prev.civilianWins + 1 : prev.civilianWins,
          totalWins: wonGame ? prev.totalWins + 1 : prev.totalWins,
        };
      });
    }

    set({
      players: updatedPlayers,
      eliminatedPlayerId: playerId,
      winner,
      roundOutcome,
      playerScores: updatedScores,
      totalGamesPlayed: newTotalGames,
      currentScreen: 'RESULTS',
    });
  },

  startNextRound: () => {
    const { players, settings, currentRound } = get();
    const alivePlayers = players.filter((p) => !p.isEliminated);

    // Pick new random speaker among living players
    const randomSpeaker = alivePlayers.length > 0
      ? alivePlayers[Math.floor(Math.random() * alivePlayers.length)].id
      : players[0].id;

    let seconds = 180;
    if (settings.timerDuration === '1min') seconds = 60;
    else if (settings.timerDuration === '3min') seconds = 180;
    else if (settings.timerDuration === '5min') seconds = 300;
    else if (settings.timerDuration === 'none') seconds = 999999;

    set({
      currentRound: currentRound + 1,
      firstSpeakerId: randomSpeaker,
      discussionTimeLeft: seconds,
      isTimerRunning: true,
      eliminatedPlayerId: null,
      roundOutcome: null,
      currentScreen: 'DISCUSSION_TIMER'
    });
  },

  imposterGuessAttempt: (guessedCorrect) => {
    set({
      winner: guessedCorrect ? 'IMPOSTER' : 'CIVILIANS'
    });
  },

  restartGame: (keepSettings = true) => {
    if (keepSettings) {
      get().startGameRoles();
    } else {
      set({
        currentScreen: 'MAIN_MENU',
        selectedWordItem: null,
        currentRevealIndex: 0,
        eliminatedPlayerId: null,
        currentRound: 1,
        roundOutcome: null,
        winner: null,
      });
    }
  }
}));
