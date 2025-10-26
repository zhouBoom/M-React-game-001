// 统一的localStorage工具函数

// 存储键名常量
export const STORAGE_KEYS = {
  MEMORY_HIGH_SCORE: 'memory_high_score',
  TYPING_HIGH_SCORE: 'typing_high_score',
};

/**
 * 从localStorage获取数据
 * @param key 存储键名
 * @param defaultValue 默认值
 * @returns 存储的数据或默认值
 */
export const getFromLocalStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage for key ${key}:`, error);
    return defaultValue;
  }
};

/**
 * 向localStorage存储数据
 * @param key 存储键名
 * @param value 要存储的数据
 */
export const setToLocalStorage = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing to localStorage for key ${key}:`, error);
  }
};

/**
 * 获取翻牌游戏最高分
 * @returns 最高分
 */
export const getMemoryHighScore = (): number => {
  return getFromLocalStorage(STORAGE_KEYS.MEMORY_HIGH_SCORE, 0);
};

/**
 * 更新翻牌游戏最高分
 * @param score 当前得分
 * @returns 是否更新了最高分
 */
export const updateMemoryHighScore = (score: number): boolean => {
  const currentHigh = getMemoryHighScore();
  if (score > currentHigh) {
    setToLocalStorage(STORAGE_KEYS.MEMORY_HIGH_SCORE, score);
    return true;
  }
  return false;
};

/**
 * 获取打字游戏最高分
 * @returns 最高分(WPM)
 */
export const getTypingHighScore = (): number => {
  return getFromLocalStorage(STORAGE_KEYS.TYPING_HIGH_SCORE, 0);
};

/**
 * 更新打字游戏最高分
 * @param score 当前WPM得分
 * @returns 是否更新了最高分
 */
export const updateTypingHighScore = (score: number): boolean => {
  const currentHigh = getTypingHighScore();
  if (score > currentHigh) {
    setToLocalStorage(STORAGE_KEYS.TYPING_HIGH_SCORE, score);
    return true;
  }
  return false;
};