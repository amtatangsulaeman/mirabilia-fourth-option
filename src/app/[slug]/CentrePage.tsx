import Link from "next/link";
import Image from "next/image";
import { AGES, EMAIL, HOURS, PHONE, PHONE_HREF, centreFaq, directionsUrl, pullQuoteFor, type Centre } from "@/lib/data";
import { Band, Button, Container, CtaStrip, PageHero, photoSrc, SectionHeading, Split, VideoSlot, type Crumb } from "@/components/ui";
import { ChildSafety, FaqSection, Gallery, PageNav, PullQuote, ReviewsSection, TourSection } from "@/components/sections";
import CentreMap from "@/components/CentreMap";
import { Icon } from "@/components/icons";
import { Highlight, toTone, Marked, type Tone } from "@/components/shapes";

// Each centre gets its own pastel hero so families notice when they switch centre.
const HERO: Record<string, [bg: string, tone: Tone]> = {
  caversham: ["bg-plum-100", "plum"],
  byford: ["bg-sky-100", "sky"],
  citiplace: ["bg-sun-100", "sun"],
  "champion-lakes": ["bg-rose-100", "rose"],
};

// Shown until the client sends each centre's real team.
const STAFF_PLACEHOLDER = ["Centre Director", "2IC", "Group Leader", "Group Leader"].map((role) => ({ name: "", role, photo: undefined as string | undefined }));

const BRING: [string, string][] = [
  ["bottle", "Breast milk or formula"],
  ["bottle", "A sterilised bottle from home"],
  ["hat", "A bucket hat"],
  ["shirt", "A bag of spare clothes"],
];

export default function CentrePage({ centre: c }: { centre: Centre }) {
  const faq = centreFaq(c);
  const pull = pullQuoteFor("educators", c.slug);
  const [g1, ...rest] = c.gallery;
  const crumbs: Crumb[] = [["Centres", "/centres"], [`Mirabilia ${c.name}`, `/${c.slug}`]];
  const [heroBg, heroTone] = HERO[c.slug] ?? ["bg-plum-50", toTone(c.color)];
  const [welcome, ...nameWords] = c.welcome.split(" Mirabilia ");

  return (
    <>
      <PageHero
        crumbs={crumbs}
        title={
          <>
            {welcome}{" "}
            <span className="lg:block">
              Mirabilia <Highlight tone={heroTone}>{nameWords.join(" ") || c.name}</Highlight>
            </span>
          </>
        }
        lead={c.intro}
        tone={heroTone}
        bg={heroBg}
        photo={c.hero}
        photo2={g1}
        actions={
          <>
            {c.isNew && <span className="rounded-full bg-sun px-4 py-1.5 text-sm font-bold text-white">New centre</span>}
            <Button href="#tour">Book a Tour</Button>
            <Button href="#video-tour" variant="outline">
              Video Tour
            </Button>
            <a href={directionsUrl(c)} target="_blank" rel="noopener" className="font-bold text-plum hover:underline">
              Get directions →
            </a>
          </>
        }
      />

      <PageNav items={[["video-tour", "Video Tour"], ["overview", "Overview"], ["child-safety", "Safety"], ["location", "Location"], ["reviews", "Reviews"], ["faq", "FAQ"]]} />

      <section id="video-tour" className="scroll-mt-36 pt-12">
        <Container className="max-w-5xl">
          <VideoSlot src={c.videoTour} title={`Video tour of Mirabilia ${c.name}`} />
        </Container>
      </section>

      <section id="overview" className="scroll-mt-36 py-12">
        <Container>
          <ul className="grid gap-4 rounded-[2.5rem] bg-plum-50 p-6 sm:grid-cols-2 lg:grid-cols-4">
            <li className="flex gap-3">
              <Icon name="pin" className="h-7 w-7 shrink-0 text-plum" />
              <span><strong className="block text-ink">{c.street}</strong>{c.suburb}</span>
            </li>
            <li className="flex gap-3">
              <Icon name="clock" className="h-7 w-7 shrink-0 text-sun" />
              <span><strong className="block text-ink">{HOURS}</strong>Monday to Friday</span>
            </li>
            <li className="flex gap-3">
              <Icon name="sprout" className="h-7 w-7 shrink-0 text-leaf-700" />
              <span>
                <strong className="block text-ink">{AGES}</strong>
                {c.rating ? (
                  <a href={c.rating.url} target="_blank" rel="noopener">{c.rating.score.toFixed(1)} stars on Google ({c.rating.count})</a>
                ) : (
                  "Long Day Care & kindy"
                )}
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="people" className="h-7 w-7 shrink-0 text-rose" />
              <span>
                <a href={PHONE_HREF} className="block font-bold text-ink hover:text-plum">{PHONE}</a>
                <a href={`mailto:${EMAIL}`} className="break-all hover:text-plum">{EMAIL}</a>
              </span>
            </li>
          </ul>
        </Container>
      </section>

      <Band>
        <Split photo={rest[0] ?? c.hero} title={`Our ${c.name} educators`} tone={heroTone}>
          <p>Our team of educators are committed and passionate about making sure your child is safe, nurtured and cared for every day.</p>
          <p>
            Children are encouraged to engage in interest-led play that creates learning and meaningful experiences. Our educators seek out diverse learning
            opportunities and implement the curriculum as framed by the Early Years Learning Framework.
          </p>
          <PullQuote review={pull} />
          <p>
            <Link href="/our-curriculum" className="font-bold text-plum hover:underline">
              How our curriculum works →
            </Link>
          </p>
        </Split>

        <div className="mt-16">
          <h3 className="text-center text-2xl md:text-3xl">
            <Marked text={`Meet the ${c.name} team`} word="team" tone={heroTone} />
          </h3>
          <ul className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4">
            {(c.staff ?? STAFF_PLACEHOLDER).map((s, i) => (
              <li key={s.name + s.role + i} className="text-center">
                {s.photo ? (
                  <div className="relative mx-auto aspect-square w-full max-w-[160px] overflow-hidden rounded-full">
                    <Image src={photoSrc(s.photo)} alt={s.name} fill sizes="160px" className="object-cover" />
                  </div>
                ) : (
                  <div className="mx-auto flex aspect-square w-full max-w-[160px] items-center justify-center rounded-full border-2 border-dashed border-plum-100 bg-plum-50 px-3 text-xs font-semibold text-plum/60" aria-hidden>
                    Photo coming soon
                  </div>
                )}
                <p className="mt-3 font-bold text-ink">{s.name || "Name coming soon"}</p>
                <p className="text-sm text-plum">{s.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <Band tint="cream">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-[2.5rem] bg-white p-8 md:p-10">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sky text-white" aria-hidden>
              <Icon name="camera" className="h-7 w-7" />
            </span>
            <h2 className="mt-5 text-2xl md:text-3xl">
              You and <Highlight tone="sun">your child</Highlight>
            </h2>
            <p className="mt-4 text-lg leading-relaxed">
              We use <strong>Storypark</strong>. Information on the daily routine is provided, including feeding, toileting and sleep times.
            </p>
            <p className="mt-3 text-lg leading-relaxed">Every family gets a secure login to use on a computer, mobile or the app.</p>
          </article>
          <article className="rounded-[2.5rem] bg-white p-8 md:p-10">
            <h2 className="text-2xl md:text-3xl">
              What to <Highlight tone="sun">bring</Highlight>
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {BRING.map(([ic, label], i) => (
                <li key={label} className={`flex items-center gap-3 rounded-[2rem] p-4 font-semibold text-ink ${["bg-rose-100", "bg-sky-100", "bg-sun-100", "bg-leaf-100"][i]}`}>
                  <Icon name={ic} className="h-7 w-7 shrink-0" />
                  {label}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Band>

      {rest.length > 2 && (
        <Band>
          <SectionHeading title={<Marked text="A peek inside" word="inside" tone="sun" />} />
          <div className="mt-12 pb-6">
            <Gallery photos={c.gallery} />
          </div>
        </Band>
      )}

      <Container className={rest.length > 2 ? "pb-4" : "py-12"}>
        <CtaStrip
          text={`Squad Programs, meals, nappies and sunscreen are all included in your daily fee at Mirabilia ${c.name}.`}
          cta={["/inclusive-care", "One fee, everything included"]}
        />
      </Container>

      <ChildSafety centre={c.name} />

      <Band id="location" tint="cream">
        <SectionHeading title={`Finding Mirabilia ${c.name}`} body={`${c.street}, ${c.suburb}. Not the closest centre to you? Find your nearest one on the map.`} />
        <CentreMap focus={c.slug} />
      </Band>

      <ReviewsSection centre={c} exclude={pull} />
      <FaqSection items={faq} heading={`${c.name} questions`} />
      <TourSection
        heading={`Book a tour at Mirabilia ${c.name}`}
        text={`Discover the nurturing environment at Mirabilia ${c.name}. Explore our facilities, meet our educators, and see how we inspire your child’s growth and development.`}
        centre={c.name}
      />
    </>
  );
}
