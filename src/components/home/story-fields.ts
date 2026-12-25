import type { Slug } from "@/content/pages/types";

/** The size of the field, and the middle and half size of the drawing the visitor touches, in pixels. */
export type Place = { w: number; h: number; x: number; y: number; halfW: number; halfH: number };

type Field = {
  /** Pixels from one mark to the next. */
  cell: number;
  mark: "dot" | "square" | "dash" | "plus";
  /** How strong the mark at x, y is at t seconds, from 0 to 1; i and j are its column and row. */
  tone: (x: number, y: number, t: number, p: Place, i: number, j: number) => number;
};

const TAU = Math.PI * 2;
const fract = (v: number) => v - Math.floor(v);
const rand = (a: number, b = 0) => fract(Math.sin(a * 127.1 + b * 311.7) * 43758.5453);
/** 1 on a line, 0 at `width` from it. */
const line = (d: number, width: number) => Math.max(0, 1 - Math.abs(d) / width);

export const FIELDS: Record<Slug, Field> = {
  // Work under way: every lane carries something to the right, to its end.
  tasks: {
    cell: 16, mark: "dash",
    tone: (x, _y, t, _p, _i, j) => {
      if (rand(j, 3) < 0.3) return 0;
      const along = fract(x / (520 + 420 * rand(j, 1)) - t * (0.05 + 0.07 * rand(j, 2)) + rand(j, 4));
      return along ** 5;
    },
  },
  // Two computers and what goes from one to the other: the lines of a magnet, each an arc through both.
  handoff: {
    cell: 13, mark: "dot",
    tone: (x, y, t, p) => {
      const apart = p.halfW > 340 ? p.halfW * 0.52 : 0, over = apart ? 0 : p.halfH * 0.5;
      const ax = x - p.x + apart, ay = y - p.y + over, bx = x - p.x - apart, by = y - p.y - over;
      const near = Math.hypot(ax, ay) + 1, far = Math.hypot(bx, by) + 1;
      const turn = Math.atan2(ay, ax) - Math.atan2(by, bx);
      const angle = Math.atan2(Math.sin(turn), Math.cos(turn));
      const step = Math.PI / 13, k = Math.round(angle / step);
      // From an angle back to pixels: how fast it changes here.
      const off = (angle - k * step) * near * far / (2 * (apart || over));
      const along = 0.5 + 0.5 * Math.tanh(Math.log(near / far) * 0.8);
      return line(off, 15) * (0.42 + 0.58 * fract(along * 2 - t * 0.16 + rand(k, 5)) ** 3);
    },
  },
  // Said once, heard by everyone: rings go out from the page.
  context: {
    cell: 15, mark: "plus",
    tone: (x, y, t, p) => {
      const d = Math.hypot(x - p.x, y - p.y);
      return Math.max(0, Math.sin(d / 34 - t * 1.1)) ** 3 * Math.max(0.12, 1 - d / 1100);
    },
  },
  // A house at night: windows light up where somebody works.
  rooms: {
    cell: 12, mark: "square",
    tone: (_x, _y, t, _p, i, j) => {
      const across = 11, down = 8;
      const col = Math.floor(i / across), row = Math.floor(j / down);
      const x = i % across, y = j % down;
      if (x === 0 || y === 0) return 0;
      const lit = (0.5 + 0.5 * Math.sin(t * (0.25 + 0.3 * rand(col, row)) + TAU * rand(row, col + 9))) ** 3;
      const edge = x === 1 || y === 1 || x === across - 1 || y === down - 1;
      return edge ? 0.12 + 0.5 * lit : 0.55 * lit * (0.6 + 0.4 * rand(i, j));
    },
  },
  // A board of wires: calls run along the traces, and the joints are where a tool is plugged in.
  connectors: {
    cell: 11, mark: "square",
    tone: (_x, _y, t, _p, i, j) => {
      const step = 9;
      const col = Math.floor(i / step), row = Math.floor(j / step);
      const onRow = j % step === 4 && rand(col, row) > 0.36;
      const onCol = i % step === 4 && rand(row + 31, col) > 0.5;
      if (i % step === 4 && j % step === 4) return 0.55 + 0.45 * Math.sin(t * 0.8 + TAU * rand(col, row + 7));
      if (onRow) return 0.32 + 0.68 * fract(i / 46 - t * 0.2 + rand(row, 2)) ** 9;
      if (onCol) return 0.32 + 0.68 * fract(j / 46 - t * 0.2 + rand(col, 6)) ** 9;
      return 0;
    },
  },
  // A lock around the question: rings with gaps turn against each other, and nothing gets by.
  approvals: {
    cell: 12, mark: "dot",
    tone: (x, y, t, p) => {
      const d = Math.hypot(Math.max(0, Math.abs(x - p.x) - p.halfW + 40), Math.max(0, Math.abs(y - p.y) - p.halfH + 40)) - 40;
      const k = Math.round(d / 44);
      if (k < 1) return 0;
      const turn = Math.atan2(y - p.y, x - p.x) * (2 + (k % 3)) + (k % 2 ? 1 : -1) * t * 0.32 + k * 1.7;
      const open = Math.min(1, Math.max(0, Math.sin(turn) * 2.2 + 0.7));
      return line(d - k * 44, 11) * (0.12 + 0.88 * open) * Math.max(0.1, 1 - k / 17);
    },
  },
  // One session on every screen: the same waves run on from edge to edge.
  apps: {
    cell: 12, mark: "dot",
    tone: (x, y, t) => {
      const bend = Math.sin(x / 210 + t * 0.35) * 34 + Math.sin(x / 95 - t * 0.22 + y / 260) * 12;
      const q = (y + bend) / 46, k = Math.round(q);
      return line((q - k) * 46, 12) * (0.22 + 0.78 * (0.5 + 0.5 * Math.sin(x / 260 - t * 0.6 + k * 0.7)) ** 2);
    },
  },
};
