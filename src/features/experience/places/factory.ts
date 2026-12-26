import type { Art } from "@/components/art/types";

const PANEL = "#f4f7fd", PANEL_SHADE = "#d8e0f0", BLUE = "#2457b8", GLASS = "#8fd3ff", ROOF = "#9aa8c8", LEAF = "#43b581", LEAF_DARK = "#2f9467";

const tree = (x: number, s: number) => `M${x} ${258 - 74 * s} C${x + 22 * s} ${258 - 76 * s} ${x + 30 * s} ${258 - 56 * s} ${x + 24 * s} ${258 - 46 * s} C${x + 38 * s} ${258 - 38 * s} ${x + 30 * s} ${258 - 16 * s} ${x + 14 * s} ${258 - 18 * s} L${x - 14 * s} ${258 - 18 * s} C${x - 30 * s} ${258 - 16 * s} ${x - 38 * s} ${258 - 38 * s} ${x - 24 * s} ${258 - 46 * s} C${x - 30 * s} ${258 - 56 * s} ${x - 22 * s} ${258 - 76 * s} ${x} ${258 - 74 * s} Z`;
const wheels = (x: number) => `M${x} 244 A8 8 0 1 1 ${x - 0.1} 244 Z`;

/** Jabil Plant 1 in Bayan Lepas: long white halls, a big blue wall with the sign, trees and the staff bus */
export const factory: Art = {
  box: "0 0 360 260",
  pieces: [
    // hills behind the free trade zone
    { d: "M-20 150 C20 104 60 118 92 96 C130 72 170 104 204 92 C250 74 300 96 380 150 Z", fill: "#6fae9a" },
    // halls
    { d: "M96 112 L330 112 L330 140 L96 140 Z", fill: PANEL_SHADE },
    { d: "M120 112 L120 98 L142 98 L142 112 Z M154 112 L154 98 L176 98 L176 112 Z M240 112 L240 96 L276 96 L276 112 Z", fill: ROOF },
    { d: "M2 146 L104 130 L104 258 L2 258 Z", fill: PANEL },
    { d: "M-4 142 L108 124 L108 134 L-4 152 Z", fill: ROOF },
    { d: "M104 134 L300 134 L300 258 L104 258 Z", fill: BLUE },
    { d: "M100 128 L304 128 L304 138 L100 138 Z", fill: ROOF },
    { d: "M136 138 L136 258 M168 138 L168 258 M200 138 L200 160 M232 138 L232 160 M264 138 L264 160 M104 170 L186 170 M104 204 L300 204" },
    { d: "M300 122 L352 134 L352 258 L300 258 Z", fill: PANEL },
    { d: "M296 114 L358 128 L358 138 L296 124 Z", fill: ROOF },
    { d: "M317 128 L317 258 M335 132 L335 258 M300 166 L352 170 M300 204 L352 206" },
    // the sign
    { d: "M186 152 L290 152 L290 196 L186 196 Z", fill: "#ffffff" },
    { d: "M216 188 L216 160 L228 160 Q238 161 238 168 Q238 175 228 176 L216 176 M250 167 L259 160 L259 188 M250 188 L268 188" },
    // entrance
    { d: "M20 174 L42 171 L42 188 L20 190 Z M52 169 L74 166 L74 185 L52 187 Z", fill: GLASS },
    { d: "M8 206 L92 200 L100 212 L0 218 Z", fill: "#3a8f86" },
    { d: "M30 258 L30 218 L70 216 L70 258 Z", fill: GLASS },
    { d: "M50 217 L50 258" },
    // trees
    { d: "M116 246 L116 258 M282 246 L282 258 M334 246 L334 258", air: true },
    { d: `${tree(116, 0.86)} ${tree(334, 0.8)}`, fill: LEAF_DARK },
    { d: tree(286, 0.96), fill: LEAF },
    // the staff bus
    { d: "M132 206 Q132 198 140 198 L236 198 Q248 198 252 210 L256 224 L256 246 L132 246 Z", fill: "#ff9f1c" },
    { d: "M142 206 L162 206 L162 222 L142 222 Z M168 206 L188 206 L188 222 L168 222 Z M194 206 L214 206 L214 222 L194 222 Z M221 206 L236 206 Q241 206 243 212 L246 222 L221 222 Z", fill: "#e6faff" },
    { d: "M132 231 L256 231" },
    { d: `${wheels(158)} ${wheels(230)}`, fill: "#130b2b" },
    { d: "M126 90 C120 82 128 76 134 80", live: true },
    { d: "M162 88 C156 78 166 72 172 77", live: true },
    { d: "M254 86 C248 76 258 70 264 75", live: true },
  ],
};
