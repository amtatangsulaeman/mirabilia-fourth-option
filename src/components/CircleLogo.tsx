/**
 * CIRCLE values emblem: six coloured ring segments, one per value, around the wordmark.
 * TODO: replace with the official CIRCLE values logo file once the client sends it.
 */
export const CIRCLE_VALUES: [letter: string, word: string, color: string][] = [
  ["C", "Caring", "#acd03b"],
  ["I", "Integrity", "#f2a516"],
  ["R", "Respect", "#2484c5"],
  ["C", "Collaboration", "#c8225c"],
  ["L", "Learn", "#812990"],
  ["E", "Empower", "#ed5e26"],
];

const C = 100; // centre
const R_OUT = 96;
const R_IN = 62;
const GAP = 3; // degrees between segments

const point = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(C + r * Math.cos(a)).toFixed(2)} ${(C + r * Math.sin(a)).toFixed(2)}`;
};

function segment(i: number) {
  const start = i * 60 + GAP / 2;
  const end = (i + 1) * 60 - GAP / 2;
  return `M${point(R_OUT, start)} A${R_OUT} ${R_OUT} 0 0 1 ${point(R_OUT, end)} L${point(R_IN, end)} A${R_IN} ${R_IN} 0 0 0 ${point(R_IN, start)}Z`;
}

export default function CircleLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={`CIRCLE values: ${CIRCLE_VALUES.map((v) => v[1]).join(", ")}`}>
      {CIRCLE_VALUES.map(([letter, word, color], i) => {
        const [x, y] = point((R_OUT + R_IN) / 2, i * 60 + 30).split(" ");
        return (
          <g key={word}>
            <path d={segment(i)} fill={color} />
            <text x={x} y={y} dy="0.35em" textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff">
              {letter}
            </text>
          </g>
        );
      })}
      <circle cx={C} cy={C} r={R_IN - 6} fill="#fff" />
      <text x={C} y={C - 4} textAnchor="middle" fontSize="21" fontWeight="800" fill="#3d1a4a" letterSpacing="1">
        CIRCLE
      </text>
      <text x={C} y={C + 16} textAnchor="middle" fontSize="11" fontWeight="700" fill="#812990">
        our values
      </text>
    </svg>
  );
}
