/** One drawn piece. No fill means it is only a line. */
export interface Piece {
  d: string;
  fill?: string;
  /** Moves while the drawing is on: sound waves, water, speed lines */
  live?: boolean;
  /** A thin part with only the sky behind it. Gets a light line in dark mode. */
  air?: boolean;
}

/** Drawn back to front, in a 120 x 120 box unless it brings its own */
export interface Art {
  pieces: Piece[];
  /** Turns everything except the live pieces */
  turn?: number;
  /** View box, for bigger drawings */
  box?: string;
}
