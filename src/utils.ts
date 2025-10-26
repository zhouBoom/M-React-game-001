import type { Card } from './types';
import { STORAGE_KEY } from './types';

// 使用emoji作为卡片内容
const EMOJIS = ['🍎', '🍌', '🍇', '🐶', '🐱', '🦄', '🌸', '⭐'];

// 生成卡片数组
export const generateCards = (): Card[] => {
  const cards: Card[] = [];
  let id = 1;
  
  // 每个emoji生成两张卡片
  EMOJIS.forEach(emoji => {
    cards.push(
      { id: id++, value: emoji, flipped: false, matched: false },
      { id: id++, value: emoji, flipped: false, matched: false }
    );
  });
  
  return cards;
};

// 打乱卡片顺序 (Fisher-Yates shuffle)
export const shuffleCards = (cards: Card[]): Card[] => {
  const newCards = [...cards];
  for (let i = newCards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newCards[i], newCards[j]] = [newCards[j], newCards[i]];
  }
  return newCards;
};

// 从localStorage读取最高分
export const getHighScore = (): number => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? parseInt(stored, 10) : 0;
};

// 更新localStorage中的最高分
export const updateHighScore = (score: number): void => {
  const currentHigh = getHighScore();
  if (score > currentHigh) {
    localStorage.setItem(STORAGE_KEY, score.toString());
  }
};