import React, { createContext, useContext, useEffect, useState } from 'react';
import { TOTAL_STORY_LEVELS } from '../data/levels';
import { LANGUAGES, LanguageCode } from '../data/translations';
import { soundEngine } from '../utils/sound';

export type TrophyTier = 'bronze' | 'silver' | 'gold' | 'royal';

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  tier: TrophyTier;
  rewardCoins: number;
  eligible: boolean;
  collected: boolean;
  progressCurrent: number;
  progressTarget: number;
}

export interface LastGameResult {
  levelId: number | 'daily';
  dailyDay?: number;
  word: string;
  stars: number;
  coinsEarned: number;
  score: number;
  newlyEligibleTrophies: string[];
}

export interface GameState {
  coins: number;
  totalCoinsCollected: number;
  score: number;
  unlockedMaxLevel: number;
  levelStars: Record<number, number>;
  completedLevels: number[];
  noHintWins: number;
  dailyCompleted: boolean;
  streakCount: number;
  streakDays: boolean[];
  collectedTrophies: string[];
  featuredTrophyId: string | null;
  claimedTrophyMilestones: number[];
  boosters: {
    revealLetter: number;
    autoSolvePiece: number;
  };
  settings: {
    sound: boolean;
    music: boolean;
    darkMode: boolean;
    language: LanguageCode;
  };
  hintsUsedTotal: number;
  lastResult: LastGameResult;
}

const STORAGE_KEY = 'puzzle_words_state_v4';

const DEFAULT_STATE: GameState = {
  coins: 50,
  totalCoinsCollected: 50,
  score: 0,
  unlockedMaxLevel: 1,
  levelStars: {},
  completedLevels: [],
  noHintWins: 0,
  dailyCompleted: false,
  streakCount: 0,
  streakDays: [false, false, false, false, false, false, false],
  collectedTrophies: [],
  featuredTrophyId: null,
  claimedTrophyMilestones: [],
  boosters: {
    revealLetter: 0,
    autoSolvePiece: 0,
  },
  settings: {
    sound: true,
    music: true,
    darkMode: false,
    language: 'English',
  },
  hintsUsedTotal: 0,
  lastResult: {
    levelId: 1,
    word: 'APPLE',
    stars: 0,
    coinsEarned: 0,
    score: 0,
    newlyEligibleTrophies: [],
  },
};

const FRESH_RESET_STATE: GameState = {
  ...DEFAULT_STATE,
  coins: 50,
  totalCoinsCollected: 50,
};

function loadInitialState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<GameState>;
    const mergedSettings = { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) };
    const safeLanguage = LANGUAGES.includes(mergedSettings.language)
      ? mergedSettings.language
      : 'English';

    return {
      ...DEFAULT_STATE,
      ...parsed,
      boosters: { ...DEFAULT_STATE.boosters, ...(parsed.boosters || {}) },
      settings: { ...mergedSettings, language: safeLanguage },
      lastResult: { ...DEFAULT_STATE.lastResult, ...(parsed.lastResult || {}) },
      collectedTrophies: Array.isArray(parsed.collectedTrophies)
        ? parsed.collectedTrophies
        : DEFAULT_STATE.collectedTrophies,
      featuredTrophyId:
        typeof parsed.featuredTrophyId === 'string' ? parsed.featuredTrophyId : null,
      claimedTrophyMilestones: Array.isArray(parsed.claimedTrophyMilestones)
        ? parsed.claimedTrophyMilestones
        : DEFAULT_STATE.claimedTrophyMilestones,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export interface TrophyMilestoneReward {
  threshold: number;
  label: string;
  coins: number;
  hints: number;
  autos: number;
}

export const TROPHY_MILESTONES: TrophyMilestoneReward[] = [
  { threshold: 4, label: 'Bronze Chest', coins: 25, hints: 1, autos: 0 },
  { threshold: 8, label: 'Silver Chest', coins: 50, hints: 1, autos: 1 },
  { threshold: 12, label: 'Royal Chest', coins: 100, hints: 2, autos: 2 },
];

function buildAchievements(state: GameState): AchievementItem[] {
  const threeStarCount = Object.values(state.levelStars).filter((s) => s >= 3).length;
  const completedCount = state.completedLevels.length;
  const anyPuzzleSolved = completedCount >= 1 || state.dailyCompleted;

  return [
    {
      id: 'first-word',
      title: 'First Word!',
      description: 'Solve your very first puzzle',
      icon: 'emoji_events',
      tier: 'bronze',
      rewardCoins: 10,
      eligible: anyPuzzleSolved,
      collected: state.collectedTrophies.includes('first-word'),
      progressCurrent: anyPuzzleSolved ? 1 : 0,
      progressTarget: 1,
    },
    {
      id: 'quick-thinker',
      title: 'Quick Thinker',
      description: 'Finish a level without hints',
      icon: 'bolt',
      tier: 'bronze',
      rewardCoins: 15,
      eligible: state.noHintWins >= 1,
      collected: state.collectedTrophies.includes('quick-thinker'),
      progressCurrent: Math.min(1, state.noHintWins),
      progressTarget: 1,
    },
    {
      id: 'three-star-master',
      title: '3-Star Master',
      description: 'Earn 3 stars on 2 levels',
      icon: 'star',
      tier: 'silver',
      rewardCoins: 15,
      eligible: threeStarCount >= 2,
      collected: state.collectedTrophies.includes('three-star-master'),
      progressCurrent: Math.min(2, threeStarCount),
      progressTarget: 2,
    },
    {
      id: 'word-wizard',
      title: 'Word Wizard',
      description: 'Complete 10 levels',
      icon: 'auto_awesome',
      tier: 'silver',
      rewardCoins: 40,
      eligible: completedCount >= 10,
      collected: state.collectedTrophies.includes('word-wizard'),
      progressCurrent: Math.min(10, completedCount),
      progressTarget: 10,
    },
    {
      id: 'coin-collector',
      title: 'Treasure Hunter',
      description: 'Collect 100 or more coins',
      icon: 'monetization_on',
      tier: 'silver',
      rewardCoins: 25,
      eligible: state.totalCoinsCollected >= 100,
      collected: state.collectedTrophies.includes('coin-collector'),
      progressCurrent: Math.min(100, state.totalCoinsCollected),
      progressTarget: 100,
    },
    {
      id: 'sharp-mind',
      title: 'Sharp Mind',
      description: 'Win 10 levels without hints',
      icon: 'psychology',
      tier: 'gold',
      rewardCoins: 35,
      eligible: state.noHintWins >= 10,
      collected: state.collectedTrophies.includes('sharp-mind'),
      progressCurrent: Math.min(10, state.noHintWins),
      progressTarget: 10,
    },
    {
      id: 'chapter-champ',
      title: 'Kingdom Explorer',
      description: 'Complete 25 levels',
      icon: 'castle',
      tier: 'gold',
      rewardCoins: 50,
      eligible: completedCount >= 25,
      collected: state.collectedTrophies.includes('chapter-champ'),
      progressCurrent: Math.min(25, completedCount),
      progressTarget: 25,
    },
    {
      id: 'seven-day-streak',
      title: '7-Day Streak',
      description: 'Complete all 7 daily puzzles',
      icon: 'local_fire_department',
      tier: 'gold',
      rewardCoins: 30,
      eligible: state.streakCount >= 7,
      collected: state.collectedTrophies.includes('seven-day-streak'),
      progressCurrent: Math.min(7, state.streakCount),
      progressTarget: 7,
    },
    {
      id: 'star-collector',
      title: 'Star Collector',
      description: 'Earn 3 stars on 25 levels',
      icon: 'workspace_premium',
      tier: 'gold',
      rewardCoins: 60,
      eligible: threeStarCount >= 25,
      collected: state.collectedTrophies.includes('star-collector'),
      progressCurrent: Math.min(25, threeStarCount),
      progressTarget: 25,
    },
    {
      id: 'halfway-hero',
      title: 'Halfway Hero',
      description: 'Complete 100 levels',
      icon: 'explore',
      tier: 'royal',
      rewardCoins: 100,
      eligible: completedCount >= 100,
      collected: state.collectedTrophies.includes('halfway-hero'),
      progressCurrent: Math.min(100, completedCount),
      progressTarget: 100,
    },
    {
      id: 'royal-scholar',
      title: 'Royal Scholar',
      description: 'Win 50 levels without hints',
      icon: 'school',
      tier: 'royal',
      rewardCoins: 80,
      eligible: state.noHintWins >= 50,
      collected: state.collectedTrophies.includes('royal-scholar'),
      progressCurrent: Math.min(50, state.noHintWins),
      progressTarget: 50,
    },
    {
      id: 'grand-champion',
      title: 'Castle Legend',
      description: 'Complete all 200 levels',
      icon: 'crown',
      tier: 'royal',
      rewardCoins: 200,
      eligible: completedCount >= TOTAL_STORY_LEVELS,
      collected: state.collectedTrophies.includes('grand-champion'),
      progressCurrent: Math.min(TOTAL_STORY_LEVELS, completedCount),
      progressTarget: TOTAL_STORY_LEVELS,
    },
  ];
}

interface GameContextValue {
  state: GameState;
  achievements: AchievementItem[];
  readyTrophyCount: number;
  toggleSound: () => void;
  toggleMusic: () => void;
  toggleDarkMode: () => void;
  setLanguage: (lang: LanguageCode) => void;
  buyBooster: (type: 'revealLetter' | 'autoSolvePiece', cost: number) => boolean;
  consumeBooster: (type: 'revealLetter' | 'autoSolvePiece') => boolean;
  spendCoins: (amount: number) => boolean;
  addCoins: (amount: number) => void;
  collectTrophy: (trophyId: string) => number;
  collectAllTrophies: () => number;
  setFeaturedTrophy: (trophyId: string) => void;
  claimTrophyMilestone: (threshold: number) => TrophyMilestoneReward | null;
  completeLevel: (
    levelId: number | 'daily',
    word: string,
    stars: number,
    coinsEarned: number,
    usedHint: boolean,
    dailyDay?: number
  ) => AchievementItem[];
  recordGameOver: (levelId: number | 'daily', word: string, dailyDay?: number) => void;
  resetProgress: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<GameState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    soundEngine.setMusicEnabled(state.settings.music);
    return () => {
      soundEngine.setMusicEnabled(false);
    };
  }, [state.settings.music]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', Boolean(state.settings.darkMode));
    }
  }, [state.settings.darkMode]);

  const achievements = buildAchievements(state);
  const readyTrophyCount = achievements.filter((a) => a.eligible && !a.collected).length;

  const toggleSound = () => {
    setState((prev) => {
      const nextSound = !prev.settings.sound;
      if (nextSound) soundEngine.playTap(true);
      return {
        ...prev,
        settings: { ...prev.settings, sound: nextSound },
      };
    });
  };

  const toggleMusic = () => {
    setState((prev) => {
      soundEngine.playTap(prev.settings.sound);
      return {
        ...prev,
        settings: { ...prev.settings, music: !prev.settings.music },
      };
    });
  };

  const toggleDarkMode = () => {
    setState((prev) => {
      soundEngine.playTap(prev.settings.sound);
      return {
        ...prev,
        settings: { ...prev.settings, darkMode: !prev.settings.darkMode },
      };
    });
  };

  const setLanguage = (language: LanguageCode) => {
    soundEngine.playTap(state.settings.sound);
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, language },
    }));
  };

  const spendCoins = (amount: number): boolean => {
    if (state.coins < amount) {
      soundEngine.playError(state.settings.sound);
      return false;
    }
    soundEngine.playCoin(state.settings.sound);
    setState((prev) => ({
      ...prev,
      coins: Math.max(0, prev.coins - amount),
    }));
    return true;
  };

  const addCoins = (amount: number) => {
    soundEngine.playCoin(state.settings.sound);
    setState((prev) => ({
      ...prev,
      coins: prev.coins + amount,
      totalCoinsCollected: prev.totalCoinsCollected + amount,
    }));
  };

  const collectTrophy = (trophyId: string): number => {
    const target = achievements.find((a) => a.id === trophyId);
    if (!target || !target.eligible || target.collected) return 0;

    soundEngine.playWin(state.settings.sound);
    setState((prev) => {
      if (prev.collectedTrophies.includes(trophyId)) return prev;
      return {
        ...prev,
        coins: prev.coins + target.rewardCoins,
        totalCoinsCollected: prev.totalCoinsCollected + target.rewardCoins,
        score: prev.score + 25,
        collectedTrophies: [...prev.collectedTrophies, trophyId],
      };
    });
    return target.rewardCoins;
  };

  const collectAllTrophies = (): number => {
    const ready = achievements.filter((a) => a.eligible && !a.collected);
    if (ready.length === 0) return 0;

    const totalReward = ready.reduce((sum, item) => sum + item.rewardCoins, 0);
    soundEngine.playWin(state.settings.sound);

    setState((prev) => {
      const nextIds = new Set(prev.collectedTrophies);
      ready.forEach((item) => nextIds.add(item.id));
      return {
        ...prev,
        coins: prev.coins + totalReward,
        totalCoinsCollected: prev.totalCoinsCollected + totalReward,
        score: prev.score + ready.length * 25,
        collectedTrophies: Array.from(nextIds),
      };
    });

    return totalReward;
  };

  const setFeaturedTrophy = (trophyId: string) => {
    soundEngine.playTap(state.settings.sound);
    setState((prev) => {
      if (!prev.collectedTrophies.includes(trophyId)) return prev;
      return {
        ...prev,
        featuredTrophyId: prev.featuredTrophyId === trophyId ? null : trophyId,
      };
    });
  };

  const claimTrophyMilestone = (threshold: number): TrophyMilestoneReward | null => {
    const milestone = TROPHY_MILESTONES.find((m) => m.threshold === threshold);
    if (!milestone) return null;
    if (state.collectedTrophies.length < threshold) return null;
    if (state.claimedTrophyMilestones.includes(threshold)) return null;

    soundEngine.playWin(state.settings.sound);
    setState((prev) => {
      if (prev.claimedTrophyMilestones.includes(threshold)) return prev;
      return {
        ...prev,
        coins: prev.coins + milestone.coins,
        totalCoinsCollected: prev.totalCoinsCollected + milestone.coins,
        score: prev.score + 50,
        boosters: {
          revealLetter: prev.boosters.revealLetter + milestone.hints,
          autoSolvePiece: prev.boosters.autoSolvePiece + milestone.autos,
        },
        claimedTrophyMilestones: [...prev.claimedTrophyMilestones, threshold],
      };
    });
    return milestone;
  };

  const buyBooster = (type: 'revealLetter' | 'autoSolvePiece', cost: number): boolean => {
    if (state.coins < cost) {
      soundEngine.playError(state.settings.sound);
      return false;
    }
    soundEngine.playCoin(state.settings.sound);
    setState((prev) => ({
      ...prev,
      coins: prev.coins - cost,
      boosters: {
        ...prev.boosters,
        [type]: prev.boosters[type] + 1,
      },
    }));
    return true;
  };

  const consumeBooster = (type: 'revealLetter' | 'autoSolvePiece'): boolean => {
    if (state.boosters[type] <= 0) return false;
    setState((prev) => ({
      ...prev,
      boosters: {
        ...prev.boosters,
        [type]: Math.max(0, prev.boosters[type] - 1),
      },
    }));
    return true;
  };

  const applyLevelCompletion = (
    prev: GameState,
    levelId: number | 'daily',
    word: string,
    stars: number,
    coinsEarned: number,
    usedHint: boolean,
    dailyDay?: number
  ): { nextState: GameState; newlyEarned: AchievementItem[] } => {
    const prevReadyIds = new Set(
      buildAchievements(prev)
        .filter((a) => a.eligible)
        .map((a) => a.id)
    );

    const nextScore = prev.score + stars * 10 + coinsEarned;
    const nextNoHintWins = prev.noHintWins + (usedHint ? 0 : 1);
    const nextTotalCoins = prev.totalCoinsCollected + coinsEarned;

    let nextState: GameState;

    if (levelId === 'daily') {
      const nextStreakDays = [...prev.streakDays];
      const targetIdx =
        typeof dailyDay === 'number' && dailyDay >= 0 && dailyDay < 7
          ? dailyDay
          : nextStreakDays.findIndex((done) => !done);
      if (targetIdx !== -1) {
        nextStreakDays[targetIdx] = true;
      }
      const nextStreakCount = nextStreakDays.filter(Boolean).length;

      nextState = {
        ...prev,
        coins: prev.coins + coinsEarned,
        totalCoinsCollected: nextTotalCoins,
        score: nextScore,
        noHintWins: nextNoHintWins,
        dailyCompleted: true,
        streakCount: nextStreakCount,
        streakDays: nextStreakDays,
        hintsUsedTotal: prev.hintsUsedTotal + (usedHint ? 1 : 0),
        lastResult: {
          levelId,
          dailyDay,
          word,
          stars,
          coinsEarned,
          score: nextScore,
          newlyEligibleTrophies: [],
        },
      };
    } else {
      const prevBest = prev.levelStars[levelId] || 0;
      const nextCompleted = prev.completedLevels.includes(levelId)
        ? prev.completedLevels
        : [...prev.completedLevels, levelId];
      const nextUnlocked = Math.min(
        TOTAL_STORY_LEVELS,
        Math.max(prev.unlockedMaxLevel, levelId + 1)
      );

      nextState = {
        ...prev,
        coins: prev.coins + coinsEarned,
        totalCoinsCollected: nextTotalCoins,
        score: nextScore,
        noHintWins: nextNoHintWins,
        unlockedMaxLevel: nextUnlocked,
        levelStars: {
          ...prev.levelStars,
          [levelId]: Math.max(prevBest, stars),
        },
        completedLevels: nextCompleted,
        hintsUsedTotal: prev.hintsUsedTotal + (usedHint ? 1 : 0),
        lastResult: {
          levelId,
          word,
          stars,
          coinsEarned,
          score: nextScore,
          newlyEligibleTrophies: [],
        },
      };
    }

    const newlyEarned = buildAchievements(nextState).filter(
      (a) => a.eligible && !a.collected && !prevReadyIds.has(a.id)
    );

    nextState.lastResult.newlyEligibleTrophies = newlyEarned.map((a) => a.title);
    return { nextState, newlyEarned };
  };

  const completeLevel = (
    levelId: number | 'daily',
    word: string,
    stars: number,
    coinsEarned: number,
    usedHint: boolean,
    dailyDay?: number
  ): AchievementItem[] => {
    const { newlyEarned } = applyLevelCompletion(
      state,
      levelId,
      word,
      stars,
      coinsEarned,
      usedHint,
      dailyDay
    );
    setState((prev) =>
      applyLevelCompletion(prev, levelId, word, stars, coinsEarned, usedHint, dailyDay).nextState
    );
    return newlyEarned;
  };

  const recordGameOver = (levelId: number | 'daily', word: string, dailyDay?: number) => {
    soundEngine.playError(state.settings.sound);
    setState((prev) => ({
      ...prev,
      lastResult: {
        levelId,
        dailyDay,
        word,
        stars: 0,
        coinsEarned: 0,
        score: prev.score,
        newlyEligibleTrophies: [],
      },
    }));
  };

  const resetProgress = () => {
    soundEngine.playTap(state.settings.sound);
    setState((prev) => ({
      ...FRESH_RESET_STATE,
      settings: prev.settings,
    }));
  };

  return (
    <GameContext.Provider
      value={{
        state,
        achievements,
        readyTrophyCount,
        toggleSound,
        toggleMusic,
        toggleDarkMode,
        setLanguage,
        buyBooster,
        consumeBooster,
        spendCoins,
        addCoins,
        collectTrophy,
        collectAllTrophies,
        setFeaturedTrophy,
        claimTrophyMilestone,
        completeLevel,
        recordGameOver,
        resetProgress,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}
