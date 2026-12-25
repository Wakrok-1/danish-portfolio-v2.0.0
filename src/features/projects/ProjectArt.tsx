import { arts, type ArtId } from "./art";
import type { Piece } from "./art/types";

const INK = "#130b2b";

function Layer({ id, paint, className }: { id: ArtId; paint: (piece: Piece) => { fill: string; stroke: string; width: number }; className: string }) {
  const { pieces, turn = 0 } = arts[id];
  const draw = (piece: Piece) => {
    const { fill, stroke, width } = paint(piece);
    return <path key={piece.d} d={piece.d} fill={fill} stroke={stroke} strokeWidth={width} />;
  };
  return (
    <svg viewBox="-6 -2 132 122" overflow="visible" strokeLinecap="round" strokeLinejoin="round" className={`absolute inset-0 h-full w-full ${className}`}>
      <g transform={`rotate(${turn} 60 60)`}>{pieces.filter((p) => !p.live).map(draw)}</g>
      <g className="art-live">{pieces.filter((p) => p.live).map(draw)}</g>
    </svg>
  );
}

/**
 * A project's "weapon". It waits as a line drawing. When it is on, an azure edge runs
 * over it from the bottom and leaves the colours behind, like the landing page and the cats.
 */
export default function ProjectArt({ id, on, className = "" }: { id: ArtId; on: boolean; className?: string }) {
  return (
    <span aria-hidden="true" data-on={on} className={`art relative block ${className}`}>
      <Layer id={id} className="art-sketch" paint={(p) => ({ fill: p.fill ? "var(--art-paper)" : "none", stroke: "currentColor", width: 2.6 })} />
      <Layer id={id} className="art-edge" paint={() => ({ fill: "none", stroke: "#38c6ff", width: 7 })} />
      <Layer id={id} className="art-colour" paint={(p) => ({ fill: p.fill ?? "none", stroke: p.live ? "var(--art-live)" : INK, width: p.live ? 4.4 : 3 })} />
    </span>
  );
}
