import Image from "next/image";
import Link from "next/link";
import { CENTRES, EMAIL, HOURS, PHONE, PHONE_HREF } from "@/lib/data";
import { Container } from "./ui";
import { Leaf, Star, Wave } from "./shapes";

const PROGRAM_LINKS: [string, string][] = [
  ["/our-philosophy", "Philosophy"],
  ["/our-curriculum", "Learning Journeys"],
  ["/squad-programs", "Squad Programs"],
  ["/a-day-at-mirabilia", "A Day at Mirabilia"],
  ["/our-spaces", "Learning Spaces & Child Safety"],
];

/* Western Australian earth palette for the Acknowledgement of Country.
   The artwork is abstract (aerial land bands, the river, dot rings and trails) and tells no
   specific cultural story. TODO: replace with artwork commissioned from a Whadjuk Noongar artist. */
const EARTH = {
  deep: "#4a1d12",
  red: "#9c3d22",
  ochre: "#d0812f",
  sand: "#ecc98f",
  pale: "#f7e6c8",
  river: "#5fa8d3",
};

/* Bright desert palette: yellow, orange, red, black and white over a sky-to-red-earth fade. */
const VIVID = { yellow: "#f7c51e", orange: "#f08519", red: "#d4321c", black: "#1c1210", white: "#fff6e6", earth: "#7a2e14" };

/** Large concentric circle of coloured dot rings with black rings between them. */
function DotCircle({ cx, cy, rings }: { cx: number; cy: number; rings: string[] }) {
  const gap = 15;
  const outer = rings.length * gap + 10;
  return (
    <g>
      <circle cx={cx} cy={cy} r={outer} fill={VIVID.black} />
      <circle cx={cx} cy={cy} r={outer - 3} fill="none" stroke={VIVID.white} strokeWidth="2" opacity=".7" />
      <circle cx={cx} cy={cy} r={10} fill={rings[0]} />
      {rings.slice(1).map((c, i) => {
        const r = (i + 1) * gap + 4;
        const n = Math.round((2 * Math.PI * r) / 11);
        return Array.from({ length: n }, (_, k) => {
          const ang = (k / n) * Math.PI * 2 + i * 0.3;
          return <circle key={`${i}-${k}`} cx={+(cx + r * Math.cos(ang)).toFixed(1)} cy={+(cy + r * Math.sin(ang)).toFixed(1)} r="4" fill={c} />;
        });
      })}
    </g>
  );
}

/** Arc of dots sweeping across the band. */
function DotArc({ d, color, gap = 14, width = 7 }: { d: string; color: string; gap?: number; width?: number }) {
  return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={`0.1 ${gap}`} />;
}

function CountryArtwork({ className = "" }: { className?: string }) {
  const { yellow: Y, orange: O, red: R, white: Wh } = VIVID;
  return (
    <svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="ack-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f7fd0" />
          <stop offset="0.38" stopColor="#7fb2dc" />
          <stop offset="0.52" stopColor="#e0a35a" />
          <stop offset="0.75" stopColor="#c0612a" />
          <stop offset="1" stopColor={VIVID.earth} />
        </linearGradient>
      </defs>
      <rect width="1440" height="600" fill="url(#ack-sky)" />
      {/* Sweeping dot arcs linking the circles */}
      <DotArc d="M-20 420C200 300 380 300 560 380S900 470 1100 360 1380 280 1470 330" color={Y} />
      <DotArc d="M-20 448C200 328 380 328 560 408S900 498 1100 388 1380 308 1470 358" color={R} gap={13} width={6} />
      <DotArc d="M-20 476C200 356 380 356 560 436S900 526 1100 416 1380 336 1470 386" color={Wh} gap={12} width={5} />
      {/* Circles, kept clear of the text card on the right */}
      <DotCircle cx={110} cy={420} rings={[Y, R, Wh, O, Y, R]} />
      <DotCircle cx={420} cy={300} rings={[R, Y, O, Wh]} />
      <DotCircle cx={600} cy={500} rings={[Wh, O, R, Y, Wh]} />
      <DotCircle cx={300} cy={575} rings={[O, Y, Wh]} />
      <DotCircle cx={1375} cy={170} rings={[Y, O, R, Wh, Y]} />
      <DotCircle cx={1380} cy={540} rings={[R, Wh, O, Y]} />
    </svg>
  );
}

export function Acknowledgement() {
  return (
    <section aria-labelledby="ack-title" className="relative overflow-hidden" style={{ background: VIVID.earth }}>
      <CountryArtwork className="absolute inset-0 h-full w-full" />
      {/* Wavy top edge: page-coloured wave laid over the artwork */}
      <Wave fill="#ffffff" flip className="absolute inset-x-0 -top-px z-[1]" />
      {/* Bottom wave into the footer sits over the artwork too, so the pattern runs right into it */}
      <Wave fill="#f3e6f5" className="absolute inset-x-0 -bottom-px z-[1]" />
      <Container className="relative z-[2] flex justify-center pb-24 pt-24 md:pb-36 md:pt-36 lg:justify-end">
        <div className="w-full max-w-xl rounded-[2.5rem] p-8 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] md:p-10" style={{ background: `${VIVID.black}eb` }}>
          <p className="flex flex-wrap gap-x-3 text-sm font-bold tracking-wide" style={{ color: VIVID.yellow }}>
            <span>Kaya</span>
            <span>Noongar Boodja</span>
          </p>
          <h2 id="ack-title" className="mt-3 text-3xl md:text-4xl" style={{ color: EARTH.pale }}>
            Acknowledgement of Country
          </h2>
          <p className="mt-5 text-lg leading-relaxed" style={{ color: EARTH.pale }}>
            Mirabilia acknowledges the traditional owners of all lands across Australia. We recognise and celebrate the contributions of Aboriginal and Torres
            Strait Islander people as the First Australians, including their role in the education and care of children.
          </p>
          <p className="mt-4 leading-relaxed" style={{ color: `${EARTH.pale}cc` }}>
            We acknowledge and pay our respects to the Elders of the past, present and emerging. We thank you for sharing and caring for the land we learn and
            play on. We endeavour to continue to respect, share and care for this beautiful land.
          </p>
        </div>
      </Container>
    </section>
  );
}

export default function Footer() {
  return (
    <footer className="mt-10">
      <Acknowledgement />
      <div className="relative overflow-hidden bg-plum-100 pb-20 text-body sm:pb-0">
        <Star tone="sun" className="absolute right-[10%] top-8 w-8 opacity-80" />
        <Leaf className="absolute -bottom-4 left-4 w-20 opacity-30" />
        <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="max-w-[300px] rounded-[1.25rem] bg-white p-4">
              <Image src="/logo-mirabilia-full.png" alt="Mirabilia Early Learning Education Centre & Kindergarten" width={1400} height={593} className="h-auto w-full" />
            </div>
            <p className="mt-5 max-w-xs leading-relaxed">
              A caring, homelike place for Perth&apos;s little wonders.
            </p>
          </div>

          <FooterList title="Curriculum & Programs" links={PROGRAM_LINKS} />

          <div>
            <h3 className="text-lg">Centres</h3>
            <ul className="mt-4 space-y-2.5">
              {CENTRES.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}`} className="hover:text-sun">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm">Open {HOURS}</p>
          </div>

          <div>
            <h3 className="text-lg">Get in touch</h3>
            <ul className="mt-4 space-y-2.5">
              <li><a href={PHONE_HREF} className="font-semibold text-plum hover:text-sun">{PHONE}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="font-semibold text-plum hover:text-sun">{EMAIL}</a></li>
              {(
                [
                  ["/childcare-subsidy", "Child Care Subsidy"],
                  ["/inclusive-care", "Inclusive Care"],
                  ["/family-benefits", "Family Benefits"],
                  ["/our-story", "Our Story"],
                  ["/careers", "Careers"],
                  ["/blog", "Blog"],
                  ["/contact", "Contact"],
                ] as [string, string][]
              ).map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-sun">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>

        <Container className="flex flex-col items-start justify-between gap-3 border-t border-plum/15 py-6 text-sm sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Cherub and Co | Mirabilia</p>
          {/* TODO: privacy policy page */}
          <a href="#" className="hover:text-sun">Privacy Policy</a>
        </Container>
      </div>
    </footer>
  );
}

function FooterList({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h3 className="text-lg">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {links.map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="hover:text-sun">{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
