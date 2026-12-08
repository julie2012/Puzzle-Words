import { SceneTheme, WORDS_200 } from './words200';

export const DESIGN_IMAGES = {
  heroGirlBunny:
    'https://lh3.googleusercontent.com/aida/ALJJyrDHJDYyBfsT9-XrRJKuR7UyAvZJR0YhdmBKj8ykk1H7KTCNT6L3HloB1yo1EyLuwi3Zmmhi6JUJG9MUM3CtcvgZJ4OJQU_D_k-zQFBDXobvJVeE63jQOnj6i0i9TM3uqn6LSw7FtUFmjI_WqffPRXX-YbNENyYXMRSoZn5ORrBQ3yn9IqDtF_WFQWAsFaQ7fAeZe537kEYZBVajLAHQKwU7qVl0gGTmfXHlm_0XiKXacQJEmRnwxv7J',
  castleMeadow:
    'https://lh3.googleusercontent.com/aida/ALJJyrAcNynR_o5YchqWLHJVFBodZ91iI8Gy1fbOPsfnWYboHyVa5GYoBY31bhlDFlQbxUjrZxZdQLtQIg6xLPq1YPPdlbgUYXZaxSxE-fZaMXNwgXzyfEuOrMeruQWpVGTj2p6-RSMltszuzxeFz7PMCEcIqSwhwTUURIg9USXaXR7KWQeV8U6wpoh9JxthGi4CPQb5VRB9mAZi82w5jqByJj3pdD7PfBeKf95dEnhZaL1H9GWRxilReg',
  appleJigsaw: '/src/assets/images/puzzle_level1_apple_1796554826865.jpg',
  catJigsaw: '/src/assets/images/puzzle_level2_cat_1796554827250.jpg',
  dailyGiftBox:
    'https://lh3.googleusercontent.com/aida/ALJJyrA8IIa_xCEDmO5kY_-UcTVftLkXztivHnzXVWI6XOqhREo6xRkiVRmesZDa-K9Gv-RqV06SVEB1qXTUt6XA4M0-H2YuZuE7e_3wZQTPlHOzG_YQEeLggnfRyo90Ig-QV5jU-KxE-t9WQ46tkOPWBYAYebxeuxsYSF7wFKfpqbo5xncm8u-5koRAf2g4I66ONGAH_jDF6VnTTwhKntmHDfsPd6cfYum9VzaFqr3NoBblTDmoWbD0oRo',
  sadGirl:
    'https://lh3.googleusercontent.com/aida/ALJJyrAIRfl0x4ykR4bFQ3ElO71ErUTkLsVtYIHUWT8IHAFkUJUw8OT_YQdefiX7StS7gaKRHUesSVG9GOJ5SOE49vbiCYaXoeO1ck_XUoL3d3FH560FPfDn2jjfNwBaow7N958LiDzVbBH2TdhsZHtVdMoe6swtRGHu61FTb0C1KcfQlBi1ZHvqhFNs35zxMOMUSKyIwTEetFiJ5LedNwFduDLjUJuLoJskdvjWz89rszWofA',
  cheerGirlBunny:
    'https://lh3.googleusercontent.com/aida/ALJJyrCO15mJXre7zccspzxKBDZminalxDnnnM9otAOJtheRhiT3Z3FYNkBaPcHS1-yResyG0Cl_7DP7FRi7LHRwjNJcHQESRxNllbjn8gTWpw4-wlr8DVEusaHT1vJ1aymi9pgQQPwkCDtMeHjl90HVdj2AFluLLbp4fZnvVVIS2c1NiVunQcmOxozwpg7BKHLSGgWdJRQfYVoEEOiTYl6wBlQaBFuE34gPDpvi5hC8Ru1qloVJjA35jYJD7w',
  sunJigsaw: '/src/assets/images/puzzle_level3_sun_1796553002590.jpg',
  houseJigsaw: '/src/assets/images/puzzle_level4_house_1796553002174.jpg',
  flowerJigsaw: '/src/assets/images/puzzle_level5_flower_1796553002458.jpg',
  crownJigsaw: '/src/assets/images/puzzle_level6_crown_1796553002857.jpg',
  dailyCakeJigsaw: '/src/assets/images/puzzle_daily_cake_1796553003881.jpg',
};

export const TOTAL_STORY_LEVELS = 200;

export interface LevelConfig {
  id: number | 'daily';
  title: string;
  word: string;
  letters: string[];
  gridCols: number;
  gridRows: number;
  image?: string;
  imageAlt: string;
  fallbackEmoji: string;
  fallbackBg: string;
  sceneTheme: SceneTheme;
  sceneLabel: string;
  rewardCoins: number;
  zoomScale?: number;
}

const FEATURED_LEVEL_IMAGES: Record<number, string> = {
  1: DESIGN_IMAGES.appleJigsaw,
  2: DESIGN_IMAGES.catJigsaw,
  3: DESIGN_IMAGES.sunJigsaw,
  4: DESIGN_IMAGES.houseJigsaw,
  5: DESIGN_IMAGES.flowerJigsaw,
  6: DESIGN_IMAGES.crownJigsaw,
};

const THEME_FALLBACK_BG: Record<SceneTheme, string> = {
  meadow: 'from-emerald-100 to-lime-100',
  sky: 'from-sky-100 to-cyan-100',
  sunset: 'from-amber-100 to-orange-100',
  ocean: 'from-cyan-100 to-blue-100',
  night: 'from-indigo-100 to-purple-100',
  candy: 'from-pink-100 to-rose-100',
  royal: 'from-purple-100 to-amber-100',
  forest: 'from-emerald-100 to-teal-100',
};

function getGridSizeForLevel(levelNum: number): { gridCols: number; gridRows: number } {
  if (levelNum <= 15) return { gridCols: 3, gridRows: 2 }; // 6 pieces
  if (levelNum <= 50) return { gridCols: 3, gridRows: 3 }; // 9 pieces
  if (levelNum <= 110) return { gridCols: 4, gridRows: 3 }; // 12 pieces
  if (levelNum <= 160) return { gridCols: 4, gridRows: 4 }; // 16 pieces
  return { gridCols: 5, gridRows: 4 }; // 20 pieces
}

function buildWheelLetters(word: string, levelIndex: number): string[] {
  const chars = word.split('');
  const decoyPool = 'STRNLMDPBCHKWGFVY';

  // Scale decoy letters upward as level progresses
  let decoyTarget = 0;
  let maxWheelLetters = 9;
  if (levelIndex <= 25) {
    decoyTarget = chars.length <= 4 ? 1 : 0;
  } else if (levelIndex <= 70) {
    decoyTarget = 1;
    maxWheelLetters = 10;
  } else if (levelIndex <= 135) {
    decoyTarget = 2;
    maxWheelLetters = 10;
  } else {
    decoyTarget = 3;
    maxWheelLetters = 11;
  }

  let added = 0;
  for (let i = 0; i < decoyPool.length && added < decoyTarget && chars.length < maxWheelLetters; i++) {
    const candidate = decoyPool[(levelIndex * 3 + i) % decoyPool.length];
    if (!chars.includes(candidate)) {
      chars.push(candidate);
      added += 1;
    }
  }

  // Deterministically scramble wheel order so letters aren't in spelling order
  return chars
    .map((ch, idx) => ({ ch, order: (idx * 7 + levelIndex * 5) % 23 }))
    .sort((a, b) => a.order - b.order)
    .map((x) => x.ch);
}

export const STORY_LEVELS: LevelConfig[] = WORDS_200.slice(0, TOTAL_STORY_LEVELS).map((entry, idx) => {
  const levelNum = idx + 1;
  let letters: string[];
  if (levelNum === 1) letters = ['A', 'P', 'L', 'E', 'P'];
  else if (levelNum === 2) letters = ['C', 'A', 'T', 'S'];
  else if (levelNum === 3) letters = ['S', 'U', 'N', 'R'];
  else if (levelNum === 4) letters = ['H', 'O', 'U', 'S', 'E'];
  else if (levelNum === 5) letters = ['F', 'L', 'O', 'W', 'E', 'R'];
  else if (levelNum === 6) letters = ['C', 'R', 'O', 'W', 'N'];
  else letters = buildWheelLetters(entry.word, levelNum);

  const { gridCols, gridRows } = getGridSizeForLevel(levelNum);
  const rewardCoins = levelNum <= 20 ? 10 : levelNum <= 80 ? 15 : levelNum <= 150 ? 20 : 25;

  return {
    id: levelNum,
    title: `Level ${levelNum}`,
    word: entry.word,
    letters,
    gridCols,
    gridRows,
    image: FEATURED_LEVEL_IMAGES[levelNum],
    imageAlt: `${entry.label} jigsaw puzzle`,
    fallbackEmoji: entry.emoji,
    fallbackBg: THEME_FALLBACK_BG[entry.theme],
    sceneTheme: entry.theme,
    sceneLabel: entry.label,
    rewardCoins,
    zoomScale: 1.0,
  };
});

export function getStoryLevel(levelId: number): LevelConfig {
  const idx = Math.max(0, Math.min(STORY_LEVELS.length - 1, levelId - 1));
  return STORY_LEVELS[idx];
}

export const DAILY_DAY_NAMES = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

export const DAILY_PUZZLES_BY_DAY: LevelConfig[] = [
  {
    id: 'daily',
    title: 'Monday Bonus',
    word: 'CAKE',
    letters: ['C', 'A', 'K', 'E', 'S'],
    gridCols: 3,
    gridRows: 2,
    image: DESIGN_IMAGES.dailyCakeJigsaw,
    imageAlt: 'Festive pink strawberry birthday cake puzzle',
    fallbackEmoji: '🎂',
    fallbackBg: 'from-pink-100 to-yellow-100',
    sceneTheme: 'candy',
    sceneLabel: 'Birthday Cake',
    rewardCoins: 25,
    zoomScale: 1.0,
  },
  {
    id: 'daily',
    title: 'Tuesday Bonus',
    word: 'APPLE',
    letters: ['A', 'P', 'L', 'E', 'P'],
    gridCols: 3,
    gridRows: 2,
    image: DESIGN_IMAGES.appleJigsaw,
    imageAlt: 'Red apple storybook puzzle',
    fallbackEmoji: '🍎',
    fallbackBg: 'from-rose-100 to-amber-100',
    sceneTheme: 'meadow',
    sceneLabel: 'Red Apple',
    rewardCoins: 25,
    zoomScale: 1.0,
  },
  {
    id: 'daily',
    title: 'Wednesday Bonus',
    word: 'CAT',
    letters: ['C', 'A', 'T', 'S'],
    gridCols: 3,
    gridRows: 2,
    image: DESIGN_IMAGES.catJigsaw,
    imageAlt: 'Cute orange tabby cat storybook puzzle',
    fallbackEmoji: '🐱',
    fallbackBg: 'from-amber-100 to-orange-100',
    sceneTheme: 'sunset',
    sceneLabel: 'Tabby Cat',
    rewardCoins: 25,
    zoomScale: 1.0,
  },
  {
    id: 'daily',
    title: 'Thursday Bonus',
    word: 'SUN',
    letters: ['S', 'U', 'N', 'R'],
    gridCols: 3,
    gridRows: 2,
    image: DESIGN_IMAGES.sunJigsaw,
    imageAlt: 'Smiling golden sun storybook puzzle',
    fallbackEmoji: '☀️',
    fallbackBg: 'from-sky-100 to-yellow-100',
    sceneTheme: 'sky',
    sceneLabel: 'Sunny Day',
    rewardCoins: 25,
    zoomScale: 1.0,
  },
  {
    id: 'daily',
    title: 'Friday Bonus',
    word: 'HOUSE',
    letters: ['H', 'O', 'U', 'S', 'E'],
    gridCols: 3,
    gridRows: 2,
    image: DESIGN_IMAGES.houseJigsaw,
    imageAlt: 'Cozy cottage house storybook puzzle',
    fallbackEmoji: '🏡',
    fallbackBg: 'from-emerald-100 to-sky-100',
    sceneTheme: 'meadow',
    sceneLabel: 'Cozy House',
    rewardCoins: 25,
    zoomScale: 1.0,
  },
  {
    id: 'daily',
    title: 'Saturday Bonus',
    word: 'FLOWER',
    letters: ['F', 'L', 'O', 'W', 'E', 'R'],
    gridCols: 3,
    gridRows: 3,
    image: DESIGN_IMAGES.flowerJigsaw,
    imageAlt: 'Blooming pink daisy flower storybook puzzle',
    fallbackEmoji: '🌸',
    fallbackBg: 'from-pink-100 to-lime-100',
    sceneTheme: 'meadow',
    sceneLabel: 'Pink Flower',
    rewardCoins: 25,
    zoomScale: 1.0,
  },
  {
    id: 'daily',
    title: 'Sunday Bonus',
    word: 'CROWN',
    letters: ['C', 'R', 'O', 'W', 'N', 'S'],
    gridCols: 3,
    gridRows: 3,
    image: DESIGN_IMAGES.crownJigsaw,
    imageAlt: 'Golden royal crown storybook puzzle',
    fallbackEmoji: '👑',
    fallbackBg: 'from-purple-100 to-amber-100',
    sceneTheme: 'royal',
    sceneLabel: 'Royal Crown',
    rewardCoins: 25,
    zoomScale: 1.0,
  },
];

export function getTodayWeekdayIndex(): number {
  return (new Date().getDay() + 6) % 7;
}

export function getDailyLevelForDay(dayIdx: number): LevelConfig {
  const safeIdx = ((dayIdx % 7) + 7) % 7;
  return DAILY_PUZZLES_BY_DAY[safeIdx];
}

export const DAILY_LEVEL: LevelConfig = getDailyLevelForDay(getTodayWeekdayIndex());
