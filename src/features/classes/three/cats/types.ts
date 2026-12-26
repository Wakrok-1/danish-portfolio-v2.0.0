import type { Kit } from "../material";
import type { BaseCat } from "./baseCat";

export interface Cat extends BaseCat {
  /**
   * Called on every frame.
   * time: seconds, always running. since: seconds since this cat was picked, Infinity when it is not picked.
   */
  tick: (time: number, since: number) => void;
}

export type CatBuilder = (kit: Kit, accent: string) => Cat;
