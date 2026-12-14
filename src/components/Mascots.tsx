/**
 * Mirabilia CIRCLE mascots, cut out of the client's own animals artwork
 * (public/images/mascots/*.png, transparent background) so they look exactly like
 * the original. Each animal sits in a coloured circle and breaks out of its top
 * edge; the lower body stays inside the circle. Eyelids in the matching fur or
 * feather colour are drawn over the original eyes so they can blink.
 * Swap the PNGs for separate HD cut-outs when the illustrator sends them.
 */

type Lid = [cx: number, cy: number, rx: number, ry: number, color: string];

// Cut-out size in px and eye positions in that space.
const ART: Record<string, { w: number; h: number; lids: Lid[] }> = {
  koala: { w: 369, h: 314, lids: [[182, 168, 22, 26, "#a7a4b3"], [290, 143, 19, 24, "#a7a4b3"]] },
  lizard: { w: 245, h: 276, lids: [[130, 99, 21, 25, "#b3d93c"], [201, 69, 11, 15, "#b3d93c"]] },
  kangaroo: { w: 289, h: 415, lids: [[148, 225, 22, 26, "#df9a5c"], [236, 206, 17, 22, "#df9a5c"]] },
  cockatoo: { w: 246, h: 399, lids: [[131, 208, 19, 22, "#f1efec"]] },
  lorikeet: { w: 202, h: 228, lids: [[37, 51, 10, 13, "#2f8fda"], [116, 71, 16, 19, "#62b93c"]] },
  platypus: { w: 266, h: 320, lids: [[70, 95, 15, 19, "#b07a52"], [160, 117, 20, 23, "#b07a52"]] },
};

// Circle geometry in the 200×230 view: the animal may rise above the circle, never below or beside it.
const CX = 100;
const CY = 130;
const R = 92;

export default function Mascot({ name, bg, move = "", className = "", title }: { name: string; bg: string; move?: string; className?: string; title?: string }) {
  const art = ART[name];
  if (!art) return null;
  const s = Math.min(225 / art.w, 212 / art.h);
  const w = art.w * s;
  const h = art.h * s;
  const x = CX - w / 2;
  const y = CY + R - h;
  const clip = `mascot-clip-${name}`;

  return (
    <svg viewBox="0 0 200 230" className={`mascot overflow-visible ${className}`} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        {/* Everything above the circle's centre line, plus the circle itself. */}
        <clipPath id={clip}>
          <rect x={-40} y={-60} width={280} height={CY + 60} />
          <circle cx={CX} cy={CY} r={R} />
        </clipPath>
      </defs>
      <circle cx={CX} cy={CY} r={R} fill={bg} />
      <g clipPath={`url(#${clip})`}>
        <g className={move} style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>
          <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})`}>
            <image href={`/images/mascots/${name}.png`} width={art.w} height={art.h} />
            {art.lids.map(([cx, cy, rx, ry, color]) => (
              <g key={`${cx}-${cy}`} className="m-lid" style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}>
                <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={color} />
                <path d={`M${cx - rx * 0.85} ${cy + ry * 0.45} Q${cx} ${cy + ry * 0.85} ${cx + rx * 0.85} ${cy + ry * 0.45}`} stroke="#3a2018" strokeWidth={3.5} strokeLinecap="round" fill="none" />
              </g>
            ))}
          </g>
        </g>
      </g>
    </svg>
  );
}
