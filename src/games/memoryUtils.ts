import type { Card } from './types';
import { MEMORY_GAME_CONFIG } from './types';

/**
 * 生成卡片数组
 * @returns 生成的卡片数组
 */
export const generateCards = (): Card[] => {
  const cards: Card[] = [];
  let id = 1;
  
  // 每个emoji生成两张卡片
  MEMORY_GAME_CONFIG.EMOJIS.forEach(emoji => {
    cards.push(
      { id: id++, value: emoji, flipped: false, matched: false },
      { id: id++, value: emoji, flipped: false, matched: false }
    );
  });
  
  return cards;
};

/**
 * 打乱卡片顺序 (Fisher-Yates shuffle)
 * @param cards 卡片数组
 * @returns 打乱后的卡片数组
 */
export const shuffleCards = (cards: Card[]): Card[] => {
  const newCards = [...cards];
  for (let i = newCards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newCards[i], newCards[j]] = [newCards[j], newCards[i]];
  }
  return newCards;
};

/**
 * 检查两张卡片是否匹配
 * @param card1 第一张卡片
 * @param card2 第二张卡片
 * @returns 是否匹配
 */
export const checkMatch = (card1: Card, card2: Card): boolean => {
  return card1.value === card2.value;
};

/**
 * 检查游戏是否完成
 * @param cards 卡片数组
 * @returns 是否所有卡片都已匹配
 */
export const checkGameComplete = (cards: Card[]): boolean => {
  return cards.every(card => card.matched);
};