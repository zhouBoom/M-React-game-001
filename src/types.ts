export type Card = { id: number; value: string; flipped: boolean; matched: boolean };

export const PREVIEW_DURATION = 3000;
export const MISMATCH_DELAY = 800;
export const MATCH_SCORE = 10;
export const STORAGE_KEY = 'memory_game_high_score';