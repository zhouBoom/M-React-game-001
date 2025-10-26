// 游戏相关类型定义

// 翻牌游戏卡片类型
export type Card = { 
  id: number; 
  value: string; 
  flipped: boolean; 
  matched: boolean 
};

// 翻牌游戏常量
export const MEMORY_GAME_CONFIG = {
  PREVIEW_DURATION: 3000,
  MISMATCH_DELAY: 800,
  MATCH_SCORE: 10,
  EMOJIS: ['🍎', '🍌', '🍇', '🐶', '🐱', '🦄', '🌸', '⭐']
};

// 打字游戏类型
export type TypingGameStats = {
  correctChars: number;
  totalChars: number;
  wpm: number;
  timeLeft: number;
};

// 打字游戏常量
export const TYPING_GAME_CONFIG = {
  GAME_DURATION: 60,
  SAMPLE_SENTENCES: [
    'The quick brown fox jumps over the lazy dog.',
    'Programming is fun and challenging.',
    'React is a popular JavaScript library.',
    'TypeScript adds types to JavaScript.',
    'Practice makes perfect.',
    'Coding requires patience and creativity.',
    'Learning new technologies is exciting.',
    'Debugging is part of the development process.',
    'Good code is clean and maintainable.',
    'JavaScript powers the web.',
    'Frontend development creates user interfaces.',
    'Responsive design works on all devices.',
    'CSS styles make websites beautiful.',
    'HTML provides structure to web pages.',
    'Mobile-first design is important.',
    'Performance matters for user experience.',
    'Accessibility ensures everyone can use your site.',
    'Testing helps catch bugs early.',
    'Version control with Git is essential.',
    'Documentation makes code easier to understand.'
  ]
};