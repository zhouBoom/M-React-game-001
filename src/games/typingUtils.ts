import { TYPING_GAME_CONFIG } from './types';

/**
 * 获取随机句子
 * @returns 随机选择的句子
 */
export const getRandomSentence = (): string => {
  const sentences = TYPING_GAME_CONFIG.SAMPLE_SENTENCES;
  const randomIndex = Math.floor(Math.random() * sentences.length);
  return sentences[randomIndex];
};

/**
 * 计算正确率
 * @param correctChars 正确字符数
 * @param totalChars 总字符数
 * @returns 正确率百分比
 */
export const calculateAccuracy = (correctChars: number, totalChars: number): number => {
  if (totalChars === 0) return 0;
  return Math.round((correctChars / totalChars) * 100);
};

/**
 * 计算每分钟打字数(WPM)
 * @param correctChars 正确字符数
 * @param elapsedSeconds 已用时间(秒)
 * @returns WPM值
 */
export const calculateWPM = (correctChars: number, elapsedSeconds: number): number => {
  if (elapsedSeconds === 0) return 0;
  // 假设平均每个单词5个字符
  const words = correctChars / 5;
  const minutes = elapsedSeconds / 60;
  return Math.round(words / minutes);
};

/**
 * 比较输入文本与目标文本
 * @param input 输入的文本
 * @param target 目标文本
 * @returns 正确的字符数
 */
export const countCorrectChars = (input: string, target: string): number => {
  let correctCount = 0;
  const minLength = Math.min(input.length, target.length);
  
  for (let i = 0; i < minLength; i++) {
    if (input[i] === target[i]) {
      correctCount++;
    }
  }
  
  return correctCount;
};

/**
 * 格式化时间显示
 * @param seconds 秒数
 * @returns 格式化的时间字符串 (MM:SS)
 */
export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};