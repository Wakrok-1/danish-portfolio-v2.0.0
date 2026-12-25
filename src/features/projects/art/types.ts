/** One drawn piece. No fill means it is only a line. */
export interface Piece {
  d: string;
  fill?: string;
  /** Moves while the project is equipped: sound waves, water, speed lines */
  live?: boolean;
}

/** Drawn in a 120 x 120 box, back to front */
export interface Art {
  pieces: Piece[];
  /** Turns everything except the live pieces */
  turn?: number;
}
