import type { Art } from "@/components/art/types";

const TILE = "#35bccb", TILE_DARK = "#1f8fa3", WALL = "#f1e2ca", SHADE = "#d9c3a1", STONE = "#cfd6e2", GLASS = "#6f5f86", LEAF = "#43b581";

const arch = (x: number, w = 26, top = 184) => `M${x} 258 L${x} ${top + 26} C${x} ${top + 10} ${x + w * 0.32} ${top + 6} ${x + w / 2} ${top} C${x + w * 0.68} ${top + 6} ${x + w} ${top + 10} ${x + w} ${top + 26} L${x + w} 258 Z`;
const slot = (x: number) => `M${x} 134 L${x} 126 Q${x + 4} 119 ${x + 8} 126 L${x + 8} 134 Z`;

/** IIUM Gombak: the Sultan Haji Ahmad Shah Mosque, seen from the square */
export const campus: Art = {
  box: "0 0 360 260",
  pieces: [
    // minaret
    { d: "M112 200 L115 78 L135 78 L138 200 Z", fill: STONE },
    { d: "M104 78 L109 64 L141 64 L146 78 Z", fill: STONE },
    { d: "M116 64 L116 26 L134 26 L134 64 Z", fill: STONE },
    { d: "M121 58 L121 42 Q125 34 129 42 L129 58 Z M121 104 L121 92 Q125 84 129 92 L129 104 Z M121 134 L121 122 Q125 114 129 122 L129 134 Z", fill: GLASS },
    { d: "M112 27 C111 13 120 8 125 -2 C130 8 139 13 138 27 Z", fill: TILE },
    { d: "M125 -2 L125 -14", air: true },
    // great dome
    { d: "M182 140 L182 114 L302 114 L302 140 Z", fill: WALL },
    { d: [192, 208, 224, 240, 256, 272, 286].map(slot).join(" "), fill: GLASS },
    { d: "M176 116 C166 74 196 42 242 34 C288 42 318 74 308 116 Z", fill: TILE },
    { d: "M242 34 C214 54 202 84 204 116 M242 34 C228 58 224 88 226 116 M242 34 C256 58 260 88 258 116 M242 34 C270 54 282 84 280 116" },
    { d: "M242 34 L242 12", air: true },
    { d: "M242 4 A6 6 0 1 1 241.9 4 Z", fill: "#ffd166" },
    // hall
    { d: "M96 164 L128 138 L330 138 L360 164 Z", fill: TILE_DARK },
    { d: "M150 138 L132 164 M190 138 L180 164 M230 138 L228 164 M270 138 L276 164 M306 138 L322 164" },
    { d: "M104 164 L352 164 L352 258 L104 258 Z", fill: WALL },
    { d: "M104 164 L352 164 L352 176 L104 176 Z", fill: SHADE },
    { d: [116, 150, 184, 254, 288, 322].map((x) => arch(x, x === 322 ? 24 : 26)).join(" "), fill: GLASS },
    { d: "M210 258 L210 174 L252 174 L252 258 Z", fill: SHADE },
    { d: arch(217, 28, 184), fill: "#ffd166" },
    // the round pavilion in front
    { d: "M22 258 L22 216 L32 216 L32 258 Z M86 258 L86 216 L96 216 L96 258 Z", fill: WALL },
    { d: "M32 258 L32 236 L86 236 L86 258 Z", fill: SHADE },
    { d: "M6 218 L26 198 L92 198 L112 218 Z", fill: TILE },
    { d: "M34 198 L34 188 L84 188 L84 198 Z", fill: WALL },
    { d: "M32 190 C28 166 44 156 59 150 C74 156 90 166 86 190 Z", fill: TILE },
    { d: "M59 150 C48 162 46 176 47 190 M59 150 C70 162 72 176 71 190" },
    // palm and flowers
    { d: "M344 258 C340 232 346 214 342 196", air: true },
    { d: "M342 198 C326 184 312 190 306 204 C320 198 330 200 340 204 C334 212 332 220 334 228 C342 222 346 212 346 204 C356 200 366 202 376 210 C374 194 360 184 342 198 Z", fill: LEAF },
    { d: "M286 258 C280 244 294 236 302 242 C308 232 324 236 324 246 C334 246 336 254 332 258 Z", fill: LEAF },
    { d: "M298 250 h.1 M310 244 h.1 M320 252 h.1", air: true },
  ],
};
