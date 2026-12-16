/**
 * Mirabilia CIRCLE Friends, built from the client's HD character art
 * (Downloads/relogorequest). Each character is split into layers in
 * public/images/mascots: `{name}.png` is the body, `{name}-1.png`, `{name}-2.png`
 * are limbs (wings, arms, tails, the sign) that swing around their joint.
 * Eyelids in the matching fur or feather colour sit over the eyes so they blink.
 * Each animal stands in a coloured circle and may reach past its edge.
 */

type Lid = [cx: number, cy: number, rx: number, ry: number, color: string];
type Part = { x: number; y: number; w: number; h: number; origin: string; move: string };

// Layer sizes in px and eye positions in that space (art trimmed and scaled to 600px).
const ART: Record<string, { w: number; h: number; lids: Lid[]; parts: Part[] }> = {
  koala: { w: 600, h: 575, lids: [[225, 212, 33, 34, "#b7adbb"], [370, 191, 28, 34, "#b7adbb"]], parts: [{ x: 501, y: 381, w: 99, h: 165, origin: "14.1% 85.5%", move: "flap-tail" }] },
  cockatoo: { w: 463, h: 600, lids: [[228, 236, 21, 25, "#f3f1ee"], [294, 219, 14, 21, "#f3f1ee"]], parts: [{ x: 288, y: 236, w: 175, h: 150, origin: "6.9% 66.0%", move: "flap-r" }] },
  emu: { w: 428, h: 600, lids: [[190, 93, 18, 21, "#c98b5e"], [254, 74, 15, 18, "#c98b5e"]], parts: [{ x: 0, y: 75, w: 179, h: 261, origin: "93.9% 71.6%", move: "flap-l" }, { x: 269, y: 136, w: 159, h: 179, origin: "4.4% 74.9%", move: "flap-r" }] },
  iguana: { w: 600, h: 577, lids: [[240, 96, 34, 36, "#bede1e"], [135, 72, 21, 25, "#bfde24"]], parts: [{ x: 0, y: 162, w: 113, h: 179, origin: "88.5% 79.9%", move: "flap-l" }, { x: 478, y: 252, w: 122, h: 271, origin: "8.2% 93.4%", move: "flap-tail" }] },
  lorikeet: { w: 583, h: 600, lids: [[371, 209, 34, 40, "#1aa0da"], [468, 228, 15, 22, "#1a98d0"]], parts: [{ x: 0, y: 0, w: 293, h: 600, origin: "90.4% 65.0%", move: "flap-l" }] },
  kangaroo: { w: 575, h: 600, lids: [[193, 225, 26, 31, "#f7a250"], [276, 198, 26, 30, "#f09e4f"]], parts: [{ x: 340, y: 153, w: 235, h: 265, origin: "34.0% 97.0%", move: "flap-r" }] },
};

// Circle geometry in the 200×230 view.
const CX = 100;
const CY = 130;
const R = 92;

export default function Mascot({ name, bg, move = "", className = "", title }: { name: string; bg: string; move?: string; className?: string; title?: string }) {
  const art = ART[name];
  if (!art) return null;
  const s = Math.min(205 / art.w, 214 / art.h);
  const w = art.w * s;
  const h = art.h * s;
  const x = CX - w / 2;
  const y = CY + R - 4 - h;

  return (
    <svg viewBox="0 0 200 230" className={`mascot overflow-visible ${className}`} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <circle cx={CX} cy={CY} r={R} fill={bg} />
      <g>
        <g className={move} style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>
          <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})`}>
            <image href={`/images/mascots/${name}.png`} width={art.w} height={art.h} />
            {art.parts.map((p, i) => (
              <image
                key={p.move + i}
                href={`/images/mascots/${name}-${i + 1}.png`}
                x={p.x}
                y={p.y}
                width={p.w}
                height={p.h}
                className={`m-part ${p.move}`}
                style={{ transformBox: "fill-box", transformOrigin: p.origin }}
              />
            ))}
            {art.lids.map(([cx, cy, rx, ry, color]) => (
              <g key={`${cx}-${cy}`} className="m-lid" style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}>
                <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={color} />
                <path d={`M${cx - rx * 0.85} ${cy + ry * 0.45} Q${cx} ${cy + ry * 0.85} ${cx + rx * 0.85} ${cy + ry * 0.45}`} stroke="#2a1a14" strokeWidth={5} strokeLinecap="round" fill="none" />
              </g>
            ))}
          </g>
        </g>
      </g>
    </svg>
  );
}
