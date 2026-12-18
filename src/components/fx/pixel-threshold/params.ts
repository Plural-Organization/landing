// Pixel threshold (https://design.how/vault/pixel-threshold), params.ts.
// VARIABLE: SEQUENCE, COLORWAYS, DEFAULTS.threshold, FINE, COARSE, HOLD_MS, COLLAPSE_MS, RESOLVE_MS, DEFAULTS.halo, DEFAULTS.keyline, DEFAULTS.keylineOffset, DEFAULTS.texture, FONT_CSS, FONT_WEIGHT. Change these freely. Everything else here is FIXED: it is the effect, so changing it makes a different visual.
export type Colorway = {
  name: string;
  ground: [number, number, number];
  ink: [number, number, number];
  paper: [number, number, number];
  fringe: [number, number, number];
};

export const COLORWAYS: Colorway[] = [
  { name: "Night", ground: [0.06, 0.09, 0.27], ink: [0.02, 0.024, 0.05], paper: [0.93, 0.95, 1], fringe: [0.2, 0.42, 0.95] },
  { name: "Blue", ground: [0.118, 0.318, 0.835], ink: [0.02, 0.03, 0.09], paper: [1, 1, 1], fringe: [0.6, 0.8, 1] },
  { name: "Ink", ground: [0.043, 0.047, 0.063], ink: [0.2, 0.42, 0.95], paper: [0.93, 0.95, 1], fringe: [0.2, 0.42, 0.95] },
  { name: "Deep", ground: [0.086, 0.145, 0.37], ink: [0.02, 0.024, 0.05], paper: [0.87, 0.91, 1], fringe: [0.49, 0.65, 1] },
];

export interface ThresholdParams {
  word: string;
  threshold: number;
  cols: number;
  halo: number;
  keyline: number;
  keylineOffset: [number, number];
  italic: boolean;
  texture: number;
  magnet: boolean;
  magnetReach: number;
  parallax: number;
  pull: number;
  swim: number;
  separation: number;
  colorway: number;
}

export const DEFAULTS: ThresholdParams = {
  word: "plural",
  threshold: 0.588,
  cols: 150,
  halo: 3,
  keyline: 3,
  keylineOffset: [1, 1],
  italic: true,
  texture: 0.25,
  magnet: true,
  magnetReach: 1,
  swim: 1,
  parallax: 0.009,
  pull: 0.016,
  separation: 1,
  colorway: 0,
};

export const TEXTURE_ANGLE = 80.5;

export const TEXTURE_PERIOD = 0.0065;

export const LEVELS_IN = [5 / 255, 230 / 255] as const;
export const VIBRANCE = 0.2;

export const FONT_CSS = "var(--visual-sans)";
export const FONT_WEIGHT = 600;
