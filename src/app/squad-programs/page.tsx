import type { Metadata } from "next";
import { SQUAD_TOPICS } from "@/lib/squad";
import { Band, CtaStrip, PageHero, Panel, SectionHeading, Split, type Crumb } from "@/components/ui";
import { ProgramCards } from "@/components/sections";
import { Icon } from "@/components/icons";
import { Highlight, toneSoft, toneText, type Tone, Marked } from "@/components/shapes";

export const metadata: Metadata = {
  title: "Squad Programs: All-Inclusive Enrichment",
  description:
    "Happy Feet Fitness, Planet Soccer, Yoganastics, Performing Arts, language classes and cooking lessons, plus weekly Program Officers. 100% included in your daily fees.",
};

const CRUMBS: Crumb[] = [["Curriculum & Programs", "/our-curriculum"], ["Squad Programs", "/squad-programs"]];

const SESSIONS: [string, string][] = [
  ["Happy Feet Fitness", "Energetic, imaginative movement and dance sessions that build coordination, rhythm, balance, and a joyful love of active play."],
  ["Planet Soccer", "Fun, non-competitive ball skills and teamwork games designed to develop gross-motor confidence, spatial awareness, and sportsmanship."],
  ["Yoganastics", "Mindful movement, stretching, breathing techniques, and emotional regulation skills that help children find calm, focus, and body awareness."],
  ["Performing Arts (Music, Drama & Visual Art)", "Led by our dedicated Performing Arts Teacher, children explore expressive storytelling, rhythm, instruments, dramatic play, and creative visual arts."],
  ["Language Classes", "Playful, interactive introductions to new languages and songs that spark cognitive flexibility, cultural curiosity, and respect for our diverse world."],
  ["Internal Cooking Lessons", "Hands-on culinary adventures where children measure, mix, taste, and learn practical nutrition and garden-to-plate skills alongside our educators."],
];
// Symbol icon per session, in SESSIONS order.
const SESSION_ICONS = ["feet", "ball", "yoga", "music", "globe", "chef"];
// Partner logos replace the icon once the client sends them, e.g. "Happy Feet Fitness": "/images/squad/happy-feet.svg".
const SESSION_LOGOS: Record<string, string> = {};
const TONES: Tone[] = ["rose", "sky", "plum", "sun", "sky", "sun"];
const PANEL_TONES = ["leaf", "sun", "sky", "rose"] as const;

export default function SquadPage() {
  return (
    <>
      <PageHero
        crumbs={CRUMBS}
        photo={["squad-dance.jpg", "Kindergarten children dancing with maracas"]}
        photo2={["squad-board.jpg", "A wall display of Squad program photos"]}
        tone="sky"
        eyebrow="Squad Programs"
        title={
          <>
            All-inclusive <Highlight tone="sky">enrichment</Highlight> <span className="lg:block">every week</span>
          </>
        }
        lead="Every child deserves access to rich, inspiring specialist experiences, which is why our signature SQUAD Enrichment Program is 100% included in your daily fees, with no hidden extras or add-on costs."
      />

      <Band>
        <Split photo={["happyfeet-3.jpg", "Children holding the edge of a colourful parachute"]} eyebrow="The Mirabilia SQUAD Program" title={<Marked text="Specialist partners & educator-led studios" word="educator-led studios" tone="sun" />} tone="rose">
          <p>Working alongside our emergent curriculum and CIRCLE core values, our SQUAD sessions nurture physical confidence, creativity, cultural awareness, and lifelong curiosity through a weekly rotation of specialist partners and educator-led studios.</p>
        </Split>
        <ul className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SESSIONS.map(([t, d], i) => (
            <li key={t} className="rounded-[2.5rem] bg-white p-7 shadow-soft">
              {SESSION_LOGOS[t] ? (
                <img src={SESSION_LOGOS[t]} alt={`${t} logo`} className="h-16 w-auto max-w-[160px] object-contain" />
              ) : (
                <span className={`flex h-16 w-16 items-center justify-center rounded-[2rem] ${toneSoft[TONES[i]]} ${toneText[TONES[i]]}`} aria-hidden>
                  <Icon name={SESSION_ICONS[i]} className="h-8 w-8" />
                </span>
              )}
              <h3 className="mt-4 text-xl">{t}</h3>
              <p className="mt-2 leading-relaxed">{d}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band tint="cream">
        <SectionHeading
          eyebrow="Our weekly Program Officers"
          title={<Marked text="Championing every area of growth" word="growth" tone="sun" />}
          body="We go beyond a “one-size-fits-all” approach by empowering passionate educators to serve as dedicated Program Officers. Every week, our officers weave specialised, purposeful experiences into each room’s program."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SQUAD_TOPICS.map((t, i) => (
            <Panel key={t.slug} href={`/squad-programs/${t.slug}`} tone={PANEL_TONES[i % 4]} meta={t.officer} title={t.name}>
              <p>{t.summary}</p>
            </Panel>
          ))}
        </div>
      </Band>

      <Band>
        <SectionHeading title={<Marked text="Moments from our Squad Programs" word="Squad Programs" tone="sun" />} />
        <div className="mt-12">
          <ProgramCards />
        </div>
        <div className="mt-14">
          <CtaStrip text="Squad Programs are part of every day at all four Mirabilia centres, with no extra cost." cta={["/book-a-tour", "Book a Tour"]} />
        </div>
      </Band>
    </>
  );
}
