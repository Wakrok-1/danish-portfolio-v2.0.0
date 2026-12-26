import type { Art, Piece } from "./types";
import "./sketchArt.css";

const INK = "#130b2b";

function Layer({ art, paint, className }: { art: Art; paint: (piece: Piece) => { fill: string; stroke: string; width: number }; className: string }) {
  const { pieces, turn = 0, box = "-6 -2 132 122" } = art;
  const draw = (piece: Piece) => {
    const { fill, stroke, width } = paint(piece);
    return <path key={piece.d} d={piece.d} fill={fill} stroke={stroke} strokeWidth={width} />;
  };
  return (
    <svg viewBox={box} overflow="visible" strokeLinecap="round" strokeLinejoin="round" className={`absolute inset-0 h-full w-full ${className}`}>
      <g transform={`rotate(${turn} 60 60)`}>{pieces.filter((p) => !p.live).map(draw)}</g>
      <g className="art-live">{pieces.filter((p) => p.live).map(draw)}</g>
    </svg>
  );
}

/**
 * A drawing that waits as a sketch. When it is on, an azure edge runs over it from the
 * bottom and leaves the colours behind, like the landing page and the cats.
 */
export default function SketchArt({ art, on, className = "" }: { art: Art; on: boolean; className?: string }) {
  return (
    <span aria-hidden="true" data-on={on} className={`art relative block ${className}`}>
      <Layer art={art} className="art-sketch" paint={(p) => ({ fill: p.fill ? "var(--art-paper)" : "none", stroke: "currentColor", width: 2.6 })} />
      <Layer art={art} className="art-edge" paint={() => ({ fill: "none", stroke: "#38c6ff", width: 7 })} />
      <Layer art={art} className="art-colour" paint={(p) => ({ fill: p.fill ?? "none", stroke: p.live ? "var(--art-live)" : p.air ? "var(--art-air)" : INK, width: p.live ? 4.4 : 3 })} />
    </span>
  );
}
