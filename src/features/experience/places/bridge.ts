import type { Art } from "@/components/art/types";

/** The way from the peninsula to Penang */
export const bridge: Art = {
  box: "0 0 640 260",
  pieces: [
    { d: "M0 236 L640 236 L640 258 L0 258 Z", fill: "#38b6d8" },
    { d: "M60 214 L60 250 L74 250 L74 214 Z M566 214 L566 250 L580 250 L580 214 Z M313 214 L313 250 L327 250 L327 214 Z", fill: "#b9c4e4" },
    { d: "M196 40 L176 252 L192 252 L200 120 L208 252 L224 252 L204 40 Z", fill: "#e9eefb" },
    { d: "M436 40 L416 252 L432 252 L440 120 L448 252 L464 252 L444 40 Z", fill: "#e9eefb" },
    { d: "M200 50 L30 200 M200 66 L74 200 M200 82 L118 200 M200 98 L156 200 M200 50 L310 200 M200 66 L282 200 M200 82 L252 200 M200 98 L228 200", air: true },
    { d: "M440 50 L330 200 M440 66 L358 200 M440 82 L388 200 M440 98 L412 200 M440 50 L610 200 M440 66 L566 200 M440 82 L522 200 M440 98 L484 200", air: true },
    { d: "M0 198 L640 198 L640 216 L0 216 Z", fill: "#ffd166" },
    { d: "M20 248 q12 -8 24 0 t24 0 t24 0", live: true },
    { d: "M250 248 q12 -8 24 0 t24 0 t24 0", live: true },
    { d: "M480 248 q12 -8 24 0 t24 0 t24 0", live: true },
  ],
};
