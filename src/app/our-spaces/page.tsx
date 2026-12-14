import type { Metadata } from "next";
import { Band, CtaStrip, PageHero, SectionHeading, Split, type Crumb } from "@/components/ui";
import { Highlight, toneSoft, toneText, type Tone, Marked } from "@/components/shapes";
import { Icon } from "@/components/icons";
import Slideshow from "@/components/Slideshow";

export const metadata: Metadata = {
  title: "Learning Spaces & Child Safety",
  description:
    "Indoor and outdoor spaces designed as the “third teacher”, and Mirabilia’s commitment to health and child safety under the NQS and the National Principles for Child Safe Organisations.",
};

const CRUMBS: Crumb[] = [["Curriculum & Programs", "/our-curriculum"], ["Learning Spaces & Child Safety", "/our-spaces"]];

// TODO: swap in photos of each room type once the client sends them; these are the closest matches we have.
const SLIDESHOWS: [label: string, photos: [string, string][]][] = [
  ["Nursery", [
    ["champion-4.jpg", "Reading nook and soft play corner"],
    ["music-babies.jpg", "Babies exploring musical instruments"],
    ["music-shaker.jpg", "A baby playing with a shaker"],
    ["home-corner-story.jpg", "An educator reading to children in the home corner"],
  ]],
  ["Toddlers", [
    ["byford-room.jpg", "Playroom with rugs and open shelves"],
    ["water-pouring.jpg", "Toddlers pouring water at the outdoor kitchen"],
    ["cooking-toddler.jpg", "A toddler mixing ingredients in a bowl"],
    ["byford-room-2.jpg", "Toddler room with low shelves and play areas"],
  ]],
  ["Kindergarten", [
    ["caversham-room-2.jpg", "Long sunny room with activity tables"],
    ["table-play.jpg", "An educator and children at a small table"],
    ["curriculum-drawing.jpg", "Children drawing together"],
    ["classroom.jpg", "Kindergarten classroom with learning materials"],
  ]],
  ["Outdoor & playground", [
    ["yard-sandpit.jpg", "Big sandpit with a red slide and timber fence"],
    ["yard-slide.jpg", "Outdoor play yard with a curly orange slide"],
    ["caversham-yard.jpg", "Outdoor play area with a shade sail and red slide"],
    ["byford-yard.jpg", "Byford outdoor yard"],
    ["centre-playground.jpg", "Grassy yard with a climbing tower and garden paths"],
  ]],
];

const HEALTH: [string, string][] = [
  ["Active supervision & safe design", "Open, unobstructed room layouts, rigorous daily safety checks, and attentive educator ratios ensure children are actively supervised across all play, rest, meal, and transition routines."],
  ["Vetted, child-safe educators", "Every team member undergoes comprehensive background screening (including current Working with Children Checks) and completes mandatory, ongoing child protection and child-safe training."],
  ["Strict digital & image privacy", "In line with national digital-safety reforms, personal mobile devices are strictly banned from all children’s learning spaces, and family consent controls govern every photo shared on secure platforms."],
  ["Empowering children’s voices & bodily autonomy", "From respectful nappy-change and toileting routines that protect dignity to teaching age-appropriate consent, boundaries, and protective behaviours, we empower children to know their voices matter and their bodies belong to them."],
  ["Transparent family partnership", "We maintain an open-door culture with clear, accessible feedback and complaints pathways so families always know how we keep children safe and how to raise any concern."],
];

const COMMITMENT_ICONS: [icon: string, tone: Tone][] = [
  ["flag", "plum"], ["heart", "rose"], ["people", "sky"], ["sprout", "leaf"], ["tick", "sun"], ["house", "sky"], ["chat", "plum"],
];
const COMMITMENT: [string, string][] = [
  ["Leadership & culture of integrity", "Child safety guides every decision made by our Approved Provider, Centre Directors, and Educational Leaders. We maintain an open, accountable culture where safeguarding always comes first."],
  ["Empowering children’s voices & bodily autonomy", "We listen deeply to children and respect their right to say “yes” or “no.” Through gentle, narrated care routines and age-appropriate protective behaviours, we help children recognise their feelings, understand personal boundaries, and know how to seek help from trusted adults."],
  ["Partnering with families & communities", "You know your child best. We welcome your voice, share clear information about our safety practices, and actively involve families in shaping a safe, transparent centre community."],
  ["Cultural safety & inclusion for every child", "We celebrate diversity and create culturally safe environments where Aboriginal and Torres Strait Islander children, children from culturally and linguistically diverse (CALD) backgrounds, and children of all abilities feel proud of who they are and genuinely belong."],
  ["Vetted, supported & continuously trained educators", "Every member of the Mirabilia team undergoes thorough recruitment screening (including verified Working with Children Checks and reference checks) and participates in ongoing child-protection, mandatory-reporting, and trauma-informed training."],
  ["Safe physical & online spaces", "Clear sightlines, active supervision, and daily safety checks. Personal mobile phones and personal smart devices are strictly banned in all children’s learning spaces. Only secure, centre-owned devices are used for documentation, and your explicit consent governs how and where your child’s image is shared."],
  ["Clear, child-focused feedback & reporting pathways", "We take every concern seriously. Families, children, and educators have clear, accessible, and confidential ways to raise questions or report concerns, with prompt action and full compliance with Western Australian reporting obligations."],
];
const TONES: Tone[] = ["leaf", "sun", "sky", "rose", "plum"];
const HEALTH_ICONS = ["magnifier", "tick", "camera", "heart", "people"];

export default function SpacesPage() {
  return (
    <>
      <PageHero
        crumbs={CRUMBS}
        photo={["caversham-yard.jpg", "Outdoor play area with a shade sail and red slide"]}
        photo2={["champion-4.jpg", "Reading nook and soft play corner"]}
        eyebrow="Physical Learning Spaces"
        title={
          <>
            Designed as the <Highlight tone="sun">“third teacher”</Highlight>
          </>
        }
        lead="Our indoor and outdoor environments are thoughtfully designed to spark wonder, support independence, and invite safe exploration."
      />

      <Band>
        <Split photo={["centre-playground.jpg", "Grassy yard with a climbing tower and garden paths"]} eyebrow="Indoor & outdoor" title={<Marked text="Warm, homelike spaces that invite discovery" word="discovery" tone="sun" />} tone="sky">
          <p>Viewing the environment as the “third teacher,” we create warm, homelike spaces filled with natural materials, open-ended resources, and inviting nature-play areas that adapt to children’s evolving interests.</p>
          <p>Every room is intentionally laid out with clear sightlines and accessible learning zones, empowering children to take healthy, age-appropriate risks, build physical confidence, and connect deeply with the natural world.</p>
        </Split>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {SLIDESHOWS.map(([label, photos]) => (
            <Slideshow key={label} label={label} photos={photos} />
          ))}
        </div>
      </Band>

      <Band tint="cream" id="health-safety">
        <SectionHeading
          eyebrow="Commitment to Health & Safety"
          title={<Marked text="Our unwavering commitment to health & child safety" word="child safety" tone="sun" />}
          body="Your child’s physical, emotional, and digital safety is the foundation of everything we do. Aligned with the National Quality Standard (Quality Area 2) and Australia’s strengthened National Principles for Child Safe Organisations, child safety at Mirabilia is never a tick-box exercise. It is embedded into our daily culture and CIRCLE values."
        />
        <ul className="mt-12 flex flex-wrap justify-center gap-5">
          {HEALTH.map(([t, d], i) => (
            <li key={t} className="w-full rounded-[2.5rem] border-2 border-plum-100 bg-white p-7 md:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]">
              <span className={`flex h-16 w-16 items-center justify-center rounded-[2rem] ${toneSoft[TONES[i]]} ${toneText[TONES[i]]}`} aria-hidden>
                <Icon name={HEALTH_ICONS[i]} className="h-8 w-8" />
              </span>
              <h3 className="mt-4 text-xl">{t}</h3>
              <p className="mt-2 leading-relaxed">{d}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band id="child-safe">
        <SectionHeading
          eyebrow="Our Child Safe Commitment"
          title={<Marked text="A living promise we keep together" word="together" tone="rose" />}
          body="At Mirabilia, every child has the right to feel safe, respected, heard, and valued, every single day. We uphold a zero-tolerance stance toward child abuse, harm, or neglect, and we actively embed the 10 National Principles for Child Safe Organisations and the National Quality Framework (NQF) into our daily culture, leadership, and CIRCLE values."
        />
        <div className="mx-auto mt-12 max-w-4xl rounded-[2.5rem] bg-plum-50 px-6 py-4 md:px-10">
          {COMMITMENT.map(([t, d], i) => (
            <div key={t} className="grid gap-2 py-6 md:grid-cols-[1fr_1.6fr] md:gap-8">
              <div className="flex items-start gap-4">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white ${toneText[COMMITMENT_ICONS[i][1]]}`} aria-hidden>
                  <Icon name={COMMITMENT_ICONS[i][0]} className="h-6 w-6" />
                </span>
                <h3 className="pt-2.5 text-lg">{t}</h3>
              </div>
              <p className="leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <CtaStrip
            text={
              <>
                <strong>Have a question or want to speak with us?</strong> Your Centre Director and Nominated Supervisor are always available for a confidential chat, or
                you can reach out directly to our Approved Provider and leadership team at any time.
              </>
            }
            cta={["/contact", "Contact Us"]}
          />
        </div>
      </Band>
    </>
  );
}
