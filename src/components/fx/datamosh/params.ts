// Datamosh (https://design.how/vault/datamosh), params.ts.
// VARIABLE: PALETTE, COLS, POWER, TILES, CYCLE, STRETCH, SPRING_K, COL_PHASE. Change these freely. Everything else here is FIXED: it is the effect, so changing it makes a different visual.
export const PALETTE = [
  '#dfe7ff',
  '#346bf1',
  '#1e3a8a',
  '#1e51d5',
  '#0f1a45',
  '#11142b',
  '#5b86ff',
  '#16255e',
  '#0b0c10',
  '#27408f',
  '#7ea5ff',
] as const;

export const WHITE = 0;
export const DARKS = [8, 5];
export const HUES = [1, 2, 3, 4, 6, 7, 9, 10];
export const WHITE_SHARE = 0.08;
export const DARK_SHARE = 0.34;

export const GROUND = '#0b0c10';

export const COLS = 11;
export const POWER = 1.65;

export const TILES = 15;

export const CYCLE = 0.34;

export const STAGGER = 0.006;

export const STRETCH = 8.5;

export const EARLY = 1.0;

export const SPRING_K = 1.6;

export const BLEED = 0.012;

export const COL_PHASE = -0.4;

export const STRIP_LENGTH = 61;
