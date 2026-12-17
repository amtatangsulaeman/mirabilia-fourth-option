import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Button, Container, SectionHeading, photoSrc } from "@/components/ui";
import { ReviewsSection } from "@/components/sections";
import instagramData from "@/lib/instagram.json";
import { Highlight, toneBg, toneSoft, toneText, type Tone, Marked } from "@/components/shapes";

// Filled by `npm run instagram -- <username>` (see scripts/fetch-instagram.mjs).
const instagram = instagramData as { posts: { src: string; href: string; alt: string }[] };

export const metadata: Metadata = {
  title: { absolute: "Mirabilia | Early Learning Centre & Kindergarten in Perth" },
  description:
    "Explore Mirabilia, Perth’s trusted early learning centre and kindergarten, where innovative education meets a caring, homelike environment. Book a tour!",
};

/**
 * Hero video loop. The client's team is still filming it: drop the file in /public
 * (e.g. /video/hero.mp4) and set it here. Until then the poster photo shows with a label.
 */
// 16s, 720p, no audio (~2 MB) cut from byford-2.mp4 so the homepage loads fast on phones.
const HERO_VIDEO = "/videos/hero-loop.mp4";
const HERO_POSTER = "/photos/outdoor-discover.jpg";

// Sampled from the pillar logo SVGs; Nurture/Play/Learn darkened slightly for legibility on white.
const PILLAR_COLORS = ["#2080c0", "#8cb82c", "#e8b010", "#f08c14"];

const PILLARS: [word: string, prefix: string, tone: Tone, text: string][] = [
  ["Explore", "A Place to", "sun", "Opening up to new thoughts, knowledge and skills, as children learn alongside their peers and through intentional teaching. As they discover, investigate, imagine and create, children build a deeper understanding of the world around them."],
  ["Nurture", "A Place of", "leaf", "We help children grow into caring, responsible citizens by building trust, patience, responsibility, empathy and resilience from an early age. When their needs are met and their positive behaviours and talents are recognised, children flourish into confident, nurturing individuals."],
  ["Play", "A Place to", "sky", "We believe play is one of the most powerful ways children learn, and their right to play and to have a voice in their own lives is recognised by the United Nations Convention on the Rights of the Child. Through play, children bring their creativity to life, share their thoughts and build on what they know as they grow in every area of their development."],
  ["Learn and Share Learning", "A Place to", "rose", "Every day brings something new to discover, and at Mirabilia we encourage children to seek out fresh challenges as they gain new knowledge and skills. Each child also brings their own learning with them, which they share with their peers and educators as part of our centre community."],
];

const SPACES: [string, string, string][] = [
  ["caversham-room.jpg", "Light-filled playroom with low timber shelves", "Classrooms"],
  ["home-corner-story.jpg", "An educator reading to children in the home corner", "Homelike environments"],
  ["centre-playground.jpg", "Grassy yard with a climbing tower and garden paths", "Outdoor & playground"],
  ["educator-puzzle.jpg", "An educator doing a puzzle with a toddler", "Child safety"],
];

const JOURNEYS: [age: string, name: string, photo: string, alt: string, text: string, tone: Tone][] = [
  ["0–2 years", "Nursery", "music-shaker.jpg", "A baby playing with a shaker", "A calm, homelike sanctuary where babies feel safe, cherished and unhurried, with warm bonds that form the foundation for early brain development.", "sun"],
  ["2–3 years", "Toddlers", "water-pouring.jpg", "Toddlers pouring water at the outdoor kitchen", "Channelling a growing sense of “I can do it myself!” into purposeful, hands-on play, language and friendship.", "leaf"],
  ["3–5 years", "Kindergarten", "table-play.jpg", "An educator and children at a small table", "Led by degree-qualified teachers: child-led inquiry, early literacy, numeracy and STEM, and a confident transition to school.", "sky"],
];

const WHY: [string, string][] = [
  ["One fee, everything included", "Meals, nappies, sunscreen, incursions and excursions are all part of your daily fee."],
  ["Degree-qualified kindy teachers", "Our Kindergarten program is led by Early Childhood Teachers."],
  ["SQUAD enrichment every week", "Specialist sessions like Happy Feet, Planet Soccer and Yoganastics, at no extra cost."],
  ["Child safety, every day", "Vetted educators, active supervision and no personal phones in learning spaces."],
  ["Stay connected with Storypark", "Information on the daily routine is provided, including feeding, toileting and sleep times."],
  ["Four centres across Perth", "Caversham, Byford, Citiplace and Champion Lakes, each with its own warm community."],
];
const WHY_TONES: Tone[] = ["plum", "sky", "leaf", "sun", "rose", "sky"];

// Official profiles (also linked from linktr.ee/mirabilia.com.au).
const SOCIAL: [name: string, href: string, icon: string][] = [
  ["Instagram", "https://www.instagram.com/mirabiliaeducation/", "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4ZM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM12 2c-2.7 0-3 0-4.1.1-1 .1-1.8.2-2.4.5a5 5 0 0 0-1.8 1.2A5 5 0 0 0 2.6 5.5C2.3 6.1 2.2 6.9 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.1 1 .2 1.8.5 2.4a5 5 0 0 0 1.2 1.8 5 5 0 0 0 1.8 1.2c.6.3 1.4.4 2.4.5 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c1-.1 1.8-.2 2.4-.5a5.2 5.2 0 0 0 3-3c.3-.6.4-1.4.5-2.4.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.1-1-.2-1.8-.5-2.4a5 5 0 0 0-1.2-1.8 5 5 0 0 0-1.8-1.2c-.6-.3-1.4-.4-2.4-.5C15 2 14.7 2 12 2Zm0 1.8c2.7 0 3 0 4 .1.9 0 1.5.2 1.8.3.5.2.8.4 1.1.7.3.3.6.7.7 1.1.1.3.3.9.3 1.8.1 1 .1 1.4.1 4s0 3-.1 4c0 .9-.2 1.5-.3 1.8a3.4 3.4 0 0 1-1.8 1.8c-.3.1-.9.3-1.8.3-1 .1-1.4.1-4 .1s-3 0-4-.1c-.9 0-1.5-.2-1.8-.3a3 3 0 0 1-1.1-.7 3 3 0 0 1-.7-1.1c-.1-.3-.3-.9-.3-1.8-.1-1-.1-1.4-.1-4s0-3 .1-4c0-.9.2-1.5.3-1.8.2-.5.4-.8.7-1.1.3-.3.7-.6 1.1-.7.3-.1.9-.3 1.8-.3 1-.1 1.4-.1 4-.1Z"],
  ["Facebook", "https://www.facebook.com/mirabiliacaversham/", "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.2-1.4 1.5-1.4h1.6V4.5c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.2H8v3h2.5V21h3Z"],
];

// Pastel card backgrounds, one per pillar logo colour (the "pastel" variant).
const PILLAR_PASTELS = ["#e3eff9", "#eef6d6", "#fdf4d3", "#feead6"];

// Two pillar-card variants for the client to compare: /  (white) and /?pillars=pastel
export default async function Home({ searchParams }: { searchParams: Promise<{ pillars?: string }> }) {
  const pastel = (await searchParams).pillars === "pastel";
  return (
    <>
      {/* Hero: full-bleed video, text in a bar along the bottom over a dark fade */}
      <section className="relative flex h-[calc(100svh-80px)] min-h-[540px] items-end overflow-hidden bg-plum-950 text-white md:min-h-[560px]">
        <div className="absolute inset-0 after:absolute after:inset-0 after:bg-[linear-gradient(180deg,rgba(20,14,30,0)_40%,rgba(20,14,30,0.85)_100%)]">
          {HERO_VIDEO ? (
            <video src={HERO_VIDEO} poster={HERO_POSTER} autoPlay muted loop playsInline aria-hidden className="h-full w-full object-cover" />
          ) : (
            <Image src={HERO_POSTER} alt="" fill priority sizes="100vw" className="object-cover" />
          )}
        </div>
        {!HERO_VIDEO && (
          <span className="absolute right-4 top-4 z-10 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-plum">
            Placeholder: hero video loop coming from the Mirabilia team
          </span>
        )}
        <Container className="relative z-[1] grid items-end gap-x-16 gap-y-4 pb-[clamp(32px,5vh,56px)] pt-7 md:grid-cols-[1.3fr_1fr]">
          <h1 className="max-w-[16ch] text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.05] !text-white">
            Growing tomorrow&apos;s <Highlight tone="sun">leaders</Highlight> together
          </h1>
          <div>
            <p className="max-w-[44ch] text-lg leading-relaxed text-white/90">
              A wonderful journey of discovery, friendship and growing confidence, from their very first day to their first day of school.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/book-a-tour">Book a Tour</Button>
              <Button href="/centres" variant="white">
                Find Your Centre
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Why we are different: structure and sizing follow the reference project
          (centred 680px head, four cards in one row widening past the container up to 1440px). */}
      <section className="py-[clamp(64px,8vw,104px)]">
        <Container>
          <div className="mx-auto mb-[clamp(40px,6vw,64px)] max-w-[680px] text-center">
            <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.15]">
              A place of <span className="whitespace-nowrap"><Highlight tone="sun">wonder</Highlight>,</span> discovery and limitless potential
            </h2>
            <p className="mt-4 text-xl leading-relaxed">
              At Mirabilia, we believe early childhood is a time of wonder, discovery and limitless potential. Our approach brings together exceptional educators, thoughtfully designed spaces and a genuine partnership with families, so every child feels known, valued and inspired to thrive.
            </p>
          </div>
          <div className="grid gap-[clamp(20px,2.5vw,32px)] sm:grid-cols-2 lg:ml-[50%] lg:w-[min(1440px,calc(100vw-48px))] lg:-translate-x-1/2 lg:grid-cols-4">
            {PILLARS.map(([word, prefix, , text], i) => (
              <article
                key={word}
                className={`rounded-[2.5rem] border-2 p-7 ${pastel ? "" : "border-plum-100 bg-white"}`}
                style={pastel ? { background: PILLAR_PASTELS[i], borderColor: `${PILLAR_COLORS[i]}55` } : undefined}
              >
                <img src={`/images/pillars/${i + 1}.svg`} alt="" width={72} height={72} className="mb-5 h-[72px] w-[72px] object-contain" />
                <h3 className="mb-2 mt-1 text-xl leading-[1.25]">
                  {prefix} <span style={{ color: PILLAR_COLORS[i] }}>{word}</span>
                </h3>
                <p className="leading-relaxed">{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Physical learning spaces: structure from the reference project
          (photo 1fr / text 1.05fr split, then four tall 3:4 tiles with captions on the photo). */}
      <section className="bg-cream py-[clamp(64px,8vw,104px)]">
        <Container>
          <div className="grid items-center gap-[clamp(40px,6vw,88px)] lg:grid-cols-[1fr_1.05fr]">
            <div className="relative aspect-[4/3.2] overflow-hidden rounded-[2.5rem]">
              <Image src={photoSrc("citiplace-room.jpg")} alt="Citiplace room with teal shelves and small wooden tables" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
            </div>
            <div className="space-y-4 text-lg leading-relaxed">
              <h2 className="text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.15]">
                Spaces designed to spark <Highlight tone="sky">curiosity</Highlight>
              </h2>
              <p>
                Our learning environments are carefully created to inspire exploration, creativity and connection. From light-filled indoor rooms to natural outdoor
                play spaces, every area invites children to discover, imagine and learn through play, all within a safe, secure and nurturing setting.
              </p>
              <div className="pt-4">
                <Button href="/our-spaces" variant="leaf">
                  Explore Our Spaces
                </Button>
              </div>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {SPACES.map(([src, alt, label]) => (
              <figure key={src} className="group relative aspect-[3/4] overflow-hidden rounded-[2rem]">
                <Image src={photoSrc(src)} alt={alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="transform-gpu object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-b from-transparent to-[rgba(20,14,30,0.75)] px-4 pb-4 pt-12 font-semibold text-white">{label}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* Learning journeys */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Learning Programs & Experiences"
            title={
              <>
                Growing with your child, every <Highlight tone="sky">step</Highlight> of the way
              </>
            }
            body="From their very first days with us to the exciting transition to school, every child’s learning journey at Mirabilia is unique. Our educators nurture each stage of development with programs tailored to every age group, building confidence, independence and a lifelong love of learning along the way."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {JOURNEYS.map(([age, name, src, alt, text, tone]) => (
              <Link key={name} href={`/our-curriculum#${name.toLowerCase()}`} className="group flex flex-col overflow-hidden rounded-[2.5rem] bg-white shadow-soft transition-shadow hover:shadow-[0_24px_48px_-24px_rgba(61,26,74,0.4)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={photoSrc(src)} alt={alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transform-gpu transition-transform duration-700 ease-out-soft will-change-transform group-hover:scale-[1.04]" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <span className={`self-start rounded-full px-3 py-1 text-xs font-bold ${toneBg[tone]}`}>{age}</span>
                  <h3 className="mt-4 text-2xl">{name}</h3>
                  <p className="mt-2 leading-relaxed">{text}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Link href="/squad-programs" className="rounded-[2.5rem] bg-sky-100 p-8 transition-shadow hover:shadow-[0_24px_48px_-28px_rgba(61,26,74,0.5)]">
              <p className="text-sm font-bold text-plum">Squad Programs</p>
              <h3 className="mt-2 text-2xl">All-inclusive enrichment every week</h3>
              <p className="mt-3 leading-relaxed text-ink">Happy Feet Fitness, Planet Soccer, Yoganastics, Performing Arts and cooking lessons, 100% included in your daily fees.</p>
            </Link>
            <Link href="/a-day-at-mirabilia" className="press relative z-10 block rounded-[2.5rem] bg-sun-100 p-8 transition-shadow hover:shadow-[0_24px_48px_-28px_rgba(61,26,74,0.5)]">
              <p className="text-sm font-bold text-plum">A Day at Mirabilia</p>
              <h3 className="mt-2 text-2xl">A gentle, responsive rhythm</h3>
              <p className="mt-3 leading-relaxed text-ink">A predictable yet flexible day, from warm welcomes and morning gatherings to family-style lunches, rest and calm farewells.</p>
              <span className="mt-4 inline-block font-bold text-plum">See a day at Mirabilia →</span>
            </Link>
          </div>
          <div className="mt-10 text-center">
            <Button href="/our-curriculum">View Our Curriculum &amp; Programs</Button>
          </div>
        </Container>
      </section>

      {/* Why families choose Mirabilia (layout from the reference project): sticky intro left, numbered list right */}
      <section className="py-16 md:py-24">
        <Container className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24">
          <div className="lg:sticky lg:top-32">
            <h2 className="text-3xl md:text-[2.6rem]">
              Why families choose <Highlight tone="sun">Mirabilia</Highlight>
            </h2>
            <p className="mt-5 text-lg leading-relaxed">Exceptional care, without the extras. Here is what every family gets, at every one of our centres.</p>
            <div className="relative my-8 aspect-[4/3] overflow-hidden rounded-[2.5rem]">
              <Image src={photoSrc("home-corner-story.jpg")} alt="An educator reading a picture book to children in the home corner" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
            </div>
            <Button href="/book-a-tour">Book a Tour</Button>
          </div>
          <ol>
            {WHY.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[64px_minmax(0,1fr)] gap-6 border-b-2 border-dashed border-plum-100 py-7 first:pt-0 last:border-b-0">
                <span className={`grid h-16 w-16 place-items-center rounded-full text-lg font-extrabold ${toneSoft[WHY_TONES[i]]} ${toneText[WHY_TONES[i]]}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl">{t}</h3>
                  <p className="mt-1.5 leading-relaxed">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <ReviewsSection heading="Loved by our families" lead="Hear from the parents and carers who have made Mirabilia part of their child’s story." />

      {/* Social links (no embedded feed) */}
      <section id="social" className="py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Instagram & Facebook"
            title={<Marked text="Follow along with us" word="with us" tone="rose" />}
            body="Take a peek into daily life at Mirabilia, from creative projects and outdoor adventures to special celebrations. Follow us for moments of joy, learning and community."
          />
          {instagram.posts.length > 0 && (
            <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-6">
              {instagram.posts.map((p) => (
                <li key={p.href}>
                  <a href={p.href} target="_blank" rel="noopener" className="group block overflow-hidden rounded-[2rem]">
                    <span className="relative block aspect-square overflow-hidden">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 16vw, 50vw" className="object-cover transform-gpu transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {SOCIAL.map(([name, href, path]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener"
                className="press inline-flex min-h-12 items-center gap-2.5 rounded-full border-2 border-plum px-6 font-bold text-plum transition-colors hover:bg-plum hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                  <path d={path} />
                </svg>
                {name}
              </a>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
