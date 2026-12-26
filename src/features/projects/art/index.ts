import { boat } from "./boat";
import { book } from "./book";
import { megaphone } from "./megaphone";
import { mic } from "./mic";
import { shoe } from "./shoe";

/** The "weapons" on the wheel, drawn in code. One file each. */
export const arts = { mic, megaphone, book, shoe, boat };
export type ArtId = keyof typeof arts;
