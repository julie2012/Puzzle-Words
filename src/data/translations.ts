export type LanguageCode = 'English' | 'Tagalog' | 'Kinaray-a';

export const LANGUAGES: LanguageCode[] = ['English', 'Tagalog', 'Kinaray-a'];

export interface TranslationStrings {
  tagline: string;
  play: string;
  instructions: string;
  settings: string;
  daily: string;
  trophies: string;
  selectLevel: string;
  assembleFirst: string;
  puzzleSolved: string;
  findCorrectWord: string;
  shuffle: string;
  hint: string;
  submit: string;
  greatJob: string;
  youFoundWord: string;
  nextLevel: string;
  gameOver: string;
  yourScore: string;
  home: string;
  tryAgain: string;
  step1: string;
  step2: string;
  step3: string;
  hintTip: string;
  sound: string;
  music: string;
  darkMode: string;
  language: string;
  progress: string;
  reset: string;
  tapToConfirm: string;
  dailyPuzzle: string;
  playDailyPuzzle: string;
  dailyBonusNote: string;
  coinShop: string;
  boosters: string;
  coinPacks: string;
  backToHome: string;
  playLevels: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationStrings> = {
  English: {
    tagline: 'Piece the Picture & Find the Word!',
    play: 'Play',
    instructions: 'Instructions',
    settings: 'Settings',
    daily: 'Daily',
    trophies: 'Trophies',
    selectLevel: 'Select Level',
    assembleFirst: 'Assemble the puzzle first!',
    puzzleSolved: 'Puzzle solved! Find the word!',
    findCorrectWord: 'Find the correct word:',
    shuffle: 'Shuffle',
    hint: 'Hint',
    submit: 'Submit',
    greatJob: 'Great Job!',
    youFoundWord: 'You found the word!',
    nextLevel: 'Next Level',
    gameOver: 'Game Over',
    yourScore: 'Your Score',
    home: 'Home',
    tryAgain: 'Try Again',
    step1: 'First, assemble the puzzle.',
    step2: 'Then, swipe to link letters on the wheel (or tap them).',
    step3: 'Release your linked word or tap Submit to check.',
    hintTip: 'You can use Hint if you need help!',
    sound: 'Sound',
    music: 'Music',
    darkMode: 'Dark Mode',
    language: 'Language',
    progress: 'Progress',
    reset: 'Reset',
    tapToConfirm: 'Tap to Confirm',
    dailyPuzzle: 'Daily Puzzle',
    playDailyPuzzle: 'Play Daily Puzzle',
    dailyBonusNote: "Solve today's bonus word to claim +25 coins!",
    coinShop: 'Coin Shop',
    boosters: 'Boosters',
    coinPacks: 'Coin Packs',
    backToHome: 'Back to Home',
    playLevels: 'Play Levels',
  },
  Tagalog: {
    tagline: 'Buuin ang Larawan at Hanapin ang Salita!',
    play: 'Laruin',
    instructions: 'Panuto',
    settings: 'Mga Setting',
    daily: 'Araw-araw',
    trophies: 'Mga Tropeo',
    selectLevel: 'Pumili ng Antas',
    assembleFirst: 'Buuin muna ang larawan!',
    puzzleSolved: 'Nabuo na! Hanapin ang salita!',
    findCorrectWord: 'Hanapin ang tamang salita:',
    shuffle: 'Balasahin',
    hint: 'Pahiwatig',
    submit: 'Ipasa',
    greatJob: 'Ang Galing!',
    youFoundWord: 'Nahanap mo ang salita!',
    nextLevel: 'Susunod na Antas',
    gameOver: 'Tapos na ang Laro',
    yourScore: 'Iyong Puntos',
    home: 'Tahanan',
    tryAgain: 'Subukan Muli',
    step1: 'Una, buuin ang larawan.',
    step2: 'Pagkatapos, idugtong ang mga letra sa gulong (o pindutin).',
    step3: 'Bitawan ang nabuong salita o pindutin ang Ipasa.',
    hintTip: 'Maaari kang gumamit ng Pahiwatig kung kailangan ng tulong!',
    sound: 'Tunog',
    music: 'Musika',
    darkMode: 'Madilim na Tema',
    language: 'Wika',
    progress: 'Progreso',
    reset: 'I-reset',
    tapToConfirm: 'Pindutin Muli',
    dailyPuzzle: 'Araw-araw na Laro',
    playDailyPuzzle: 'Laruin Ngayon',
    dailyBonusNote: 'Lutasin ang salita ngayon para sa +25 barya!',
    coinShop: 'Tindahan',
    boosters: 'Mga Tulong',
    coinPacks: 'Mga Barya',
    backToHome: 'Bumalik sa Tahanan',
    playLevels: 'Maglaro ng Antas',
  },
  'Kinaray-a': {
    tagline: 'Ibug-os ang Litrato kag Pangitaon ang Tinaga!',
    play: 'Hampang',
    instructions: 'Mga Pahanumdom',
    settings: 'Pag-ayos',
    daily: 'Adlaw-adlaw',
    trophies: 'Mga Tropeo',
    selectLevel: 'Pili kang Lebel',
    assembleFirst: 'Ibug-os anay ang laragway!',
    puzzleSolved: 'Tapos run! Pangitaa ang tinaga!',
    findCorrectWord: 'Pangitaa ang husto nga tinaga:',
    shuffle: 'Ibalasa',
    hint: 'Giya',
    submit: 'Isumiter',
    greatJob: 'Maayo Gid!',
    youFoundWord: 'Nakita mo ang tinaga!',
    nextLevel: 'Sunod nga Lebel',
    gameOver: 'Tapos run ang Hampang',
    yourScore: 'Imo Iskor',
    home: 'Balay',
    tryAgain: 'Tilawan Liwan',
    step1: 'Una, ibug-os ang laragway.',
    step2: 'Dayon, isugpon ang mga letra sa rueda (ukon pinduta).',
    step3: 'Buy-an ang tinaga ukon pinduta ang Isumiter.',
    hintTip: 'Pwede kaw makagamit kang Giya kun kinahanglan mo kang bulig!',
    sound: 'Tunog',
    music: 'Musika',
    darkMode: 'Madulum nga Tema',
    language: 'Hambal',
    progress: 'Progreso',
    reset: 'Liwanon',
    tapToConfirm: 'Pinduta Liwan',
    dailyPuzzle: 'Adlaw-adlaw nga Hampang',
    playDailyPuzzle: 'Hampangun Kadya',
    dailyBonusNote: 'Sabta ang tinaga kadya para makabuul kang +25 ka barya!',
    coinShop: 'Baraklan',
    boosters: 'Mga Bulig',
    coinPacks: 'Mga Barya',
    backToHome: 'Balik sa Balay',
    playLevels: 'Maghampang kang Lebel',
  },
};
