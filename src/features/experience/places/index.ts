import { campus } from "./campus";
import { factory } from "./factory";
import { office } from "./office";
import { signpost } from "./signpost";

/** The places on the way, drawn in code. One file each. */
export const places = { campus, factory, office, signpost };
export type PlaceId = keyof typeof places;
