"use client";

import Mascot from "./Mascots";
import { useEffect, useRef, useState } from "react";

// The CIRCLE Friends: animal and name per value as confirmed by the client. Colours follow the
// official C.I.R.C.L.E wordmark. Descriptions are drafts.
const VALUES = [
  { letter: "C", word: "Caring", mascot: "koala", friend: "Cleo the Caring Koala", move: "bob", color: "#812990", text: "We look after one another, showing kindness and empathy to our friends, families, educators and the world around us." },
  { letter: "I", word: "Integrity", mascot: "iguana", friend: "Iggy the Honest Iguana", move: "wiggle", color: "#2484c5", text: "We are honest and fair, and we do the right thing even when no one is watching." },
  { letter: "R", word: "Respect", mascot: "kangaroo", friend: "Rory the Respectful Roo", move: "hop", color: "#5fae3a", text: "We value every person, our differences and our environment, and treat each other the way we would like to be treated." },
  { letter: "C", word: "Collaboration", mascot: "cockatoo", friend: "Coco the Collaborative Cockatoo", move: "sway", color: "#acd03b", text: "We play, share and solve problems together, knowing that we can achieve more as a team." },
  { letter: "L", word: "Learn", mascot: "lorikeet", friend: "Lulu the Learning Lorikeet", move: "hop", color: "#f2a516", text: "We stay curious, ask questions and try new things, discovering something new every day." },
  { letter: "E", word: "Empowered", mascot: "emu", friend: "Ellie the Empowering Emu", move: "wiggle", color: "#c8225c", text: "We believe in ourselves, make choices and have a voice, growing the confidence to take on new challenges." },
];

const MOVES: Record<string, string> = {
  bob: "animate-[mascot-bob_2.6s_ease-in-out_infinite]",
  wiggle: "animate-[mascot-wiggle_2.2s_ease-in-out_infinite]",
  hop: "animate-[mascot-hop_1.8s_ease-in-out_infinite]",
  sway: "animate-[mascot-sway_3s_ease-in-out_infinite]",
};

const C = 100;
const R_OUT = 96;
const R_IN = 58;
const GAP = 3;

const pt = (r: number, deg: number): [number, number] => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)];
};
const f = (p: [number, number]) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`;

function segment(i: number) {
  const s = i * 60 + GAP / 2;
  const e = (i + 1) * 60 - GAP / 2;
  return `M${f(pt(R_OUT, s))} A${R_OUT} ${R_OUT} 0 0 1 ${f(pt(R_OUT, e))} L${f(pt(R_IN, e))} A${R_IN} ${R_IN} 0 0 0 ${f(pt(R_IN, s))}Z`;
}

/**
 * Interactive CIRCLE wheel with the official logo in the middle. Clicking a segment
 * (or a button) shows its description and mascot. While on screen it steps through
 * the values on its own until the visitor picks one.
 */
export default function CircleValues() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % VALUES.length), 4000);
    return () => clearInterval(t);
  }, [inView, touched]);

  const pick = (i: number) => {
    setTouched(true);
    setActive(i);
  };
  const v = VALUES[active];

  return (
    <div ref={ref} className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <svg viewBox="-12 -12 224 224" className="mx-auto w-full max-w-[460px]" role="group" aria-label="CIRCLE values wheel">
        <defs>
          <clipPath id="circle-logo-clip">
            <circle cx={C} cy={C} r={R_IN - 3} />
          </clipPath>
        </defs>
        <circle cx={C} cy={C} r={R_OUT + 8} fill="#fff" />
        {VALUES.map((val, i) => {
          const on = i === active;
          const [ox, oy] = pt(7, i * 60 + 30);
          const [lx, ly] = pt((R_OUT + R_IN) / 2, i * 60 + 30);
          return (
            <g
              key={val.word}
              role="button"
              tabIndex={0}
              aria-pressed={on}
              aria-label={val.word}
              onClick={() => pick(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  pick(i);
                }
              }}
              className="cursor-pointer outline-none transition-[transform,opacity] duration-500 ease-out-soft focus-visible:opacity-80"
              style={{ transform: on ? `translate(${(ox - C).toFixed(2)}px, ${(oy - C).toFixed(2)}px)` : "none", opacity: on ? 1 : 0.5 }}
            >
              <path d={segment(i)} fill={val.color} />
              <text x={lx.toFixed(2)} y={ly.toFixed(2)} dy="0.35em" textAnchor="middle" fontSize="24" fontWeight="800" fill="#fff" pointerEvents="none">
                {val.letter}
              </text>
            </g>
          );
        })}
        {/* Official "Our Value C.I.R.C.L.E" logo (HD, transparent) in the middle. */}
        <image
          href="/images/circle-values.png"
          x={C - (R_IN - 3)}
          y={C - (R_IN - 3)}
          width={(R_IN - 3) * 2}
          height={(R_IN - 3) * 2}
          clipPath="url(#circle-logo-clip)"
          preserveAspectRatio="xMidYMid slice"
        >
          <title>Our Value C.I.R.C.L.E</title>
        </image>
      </svg>

      <div className="min-w-0">
        <div key={active} className="animate-[value-in_500ms_cubic-bezier(0.22,1,0.36,1)] rounded-[2.5rem] bg-white p-6 sm:p-7 md:p-9" aria-live="polite">
          <div className="flex items-center gap-4 sm:gap-5">
            {/* Animated mascot: pops in when its value is picked, then keeps moving in its own way. */}
            <span className="block h-28 w-24 shrink-0 sm:h-36 sm:w-32 animate-[mascot-pop_600ms_cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:animate-none">
              <Mascot name={v.mascot} bg={`${v.color}2e`} move={`motion-reduce:animate-none ${MOVES[v.move]}`} title={v.friend} className="h-full w-full" />
            </span>
            {/* The word's first letter is its CIRCLE letter, set large in the value colour. */}
            <div className="min-w-0">
            <h3 className="break-words text-2xl leading-none sm:text-3xl md:text-4xl">
              <span className="text-5xl font-extrabold sm:text-6xl md:text-7xl" style={{ color: v.color }}>
                {v.word[0]}
              </span>
              {v.word.slice(1)}
            </h3>
            <p className="mt-2 text-sm font-bold text-plum">Meet {v.friend}</p>
            </div>
          </div>
          <p className="mt-5 text-base leading-relaxed text-body sm:text-lg">{v.text}</p>
        </div>

        <ul className="mt-6 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
          {VALUES.map((val, i) => (
            <li key={val.word}>
              <button
                type="button"
                onClick={() => pick(i)}
                aria-pressed={i === active}
                className="press w-full whitespace-nowrap rounded-full border-2 bg-white px-1 py-2 text-center text-xs font-bold text-ink transition-colors"
                style={i === active ? { background: val.color, borderColor: "#fff", color: "#fff" } : { borderColor: "transparent" }}
              >
                {val.word}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
