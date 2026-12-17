/**
 * The Mirabilia logo with its six CIRCLE animals brought to life: each head is a separate
 * layer (public/images/logo-anim) that tilts in a little wave, and the eyes blink.
 * Built from public/logo-mirabilia.png; regenerate the layers if the logo changes.
 */

type Lid = [cx: number, cy: number, rx: number, ry: number, color: string];

const HEADS: { name: string; x: number; y: number; w: number; h: number; origin: string; lids: Lid[] }[] = [
  { name: "koala", x: 1.0, y: 49.5, w: 178.5, h: 135.0, origin: "52.7% 99.6%", lids: [[96.5, 137.0, 13.2, 14.5, "#b2a6b5"], [147.5, 123.0, 11.6, 14.5, "#b4a9b6"]] },
  { name: "iguana", x: 172.5, y: 65.0, w: 125.5, h: 124.5, origin: "49.8% 99.6%", lids: [[240.0, 119.0, 12.4, 14.5, "#bfe10a"]] },
  { name: "kangaroo", x: 260.0, y: 0.0, w: 145.0, h: 184.5, origin: "58.6% 99.7%", lids: [[334.5, 115.0, 12.4, 14.5, "#f09644"], [379.0, 107.0, 9.3, 13.0, "#f39b47"]] },
  { name: "cockatoo", x: 408.0, y: 7.0, w: 118.5, h: 172.5, origin: "48.1% 99.7%", lids: [[468.0, 112.5, 13.2, 14.5, "#f3f3f3"]] },
  { name: "lorikeet", x: 517.0, y: 90.0, w: 90.5, h: 91.5, origin: "50.3% 99.5%", lids: [[530.5, 120.5, 6.2, 8.7, "#2e9fe2"], [569.5, 133.5, 10.8, 12.3, "#76c205"]] },
  { name: "emu", x: 600.0, y: 46.5, w: 135.0, h: 143.0, origin: "44.4% 99.7%", lids: [[636.0, 95.0, 12.4, 13.8, "#c18664"], [680.5, 109.0, 12.4, 13.8, "#c98355"]] },
];

export default function AnimatedLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 742.5 388.0" className={`logo-anim ${className}`} role="img" aria-label="Mirabilia">
      <image href="/images/logo-anim/base.png" width={742.5} height={388.0} />
      {HEADS.map((h, i) => (
        <g key={h.name} className="logo-head" style={{ transformBox: "fill-box", transformOrigin: h.origin, animationDelay: `${i * 0.18}s` }}>
          <image href={`/images/logo-anim/${h.name}.png`} x={h.x} y={h.y} width={h.w} height={h.h} />
          {h.lids.map(([cx, cy, rx, ry, color]) => (
            <g key={`${cx}-${cy}`} className="logo-lid" style={{ transformBox: "fill-box", transformOrigin: "50% 0%", animationDelay: `${1.2 + i * 0.9}s` }}>
              <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={color} />
              <path d={`M${cx - rx * 0.8} ${cy + ry * 0.4} Q${cx} ${cy + ry * 0.8} ${cx + rx * 0.8} ${cy + ry * 0.4}`} stroke="#2a1a14" strokeWidth={3} strokeLinecap="round" fill="none" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
