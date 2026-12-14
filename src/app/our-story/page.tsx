import type { Metadata } from "next";
import Image from "next/image";
import { LEADERSHIP } from "@/lib/data";
import { Band, CtaStrip, PageHero, photoSrc, type Crumb } from "@/components/ui";
import { Highlight, Marked } from "@/components/shapes";

export const metadata: Metadata = {
  title: "Our Story: Leadership Team",
  description: "Meet the people behind Mirabilia: our directors, Centre Managers and Shared Services team.",
};

const CRUMBS: Crumb[] = [["Our Story", "/our-story"]];
// One mixed team list (no hierarchy); centre managers get their centre in the role.
const PEOPLE = LEADERSHIP.flatMap((g) => g.people.map((p) => (g.key === "centre" ? { ...p, role: `Centre Manager, ${p.role}` } : p)));
// Set to ["file.jpg", "alt text"] once the client sends the group photo.
const GROUP_PHOTO: [string, string] | null = null;

export default function OurStoryPage() {
  return (
    <>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Our Story · Leadership Team"
        title={
          <>
            The people behind our <Highlight tone="sun">purpose</Highlight>
          </>
        }
        lead="Behind every Mirabilia centre is a dedicated leadership team who bring experience, vision and heart to everything we do. Together, they guide our philosophy, support our educators and make sure every family receives the exceptional care and education we’re known for."
      />

      <Band>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl">
            <Marked text="One team, one shared purpose" word="shared purpose" tone="sun" />
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed">
            <p>
              Mirabilia is led by people who care deeply about children, families and the educators who support them every day. Our directors set the vision and keep every decision focused on quality, so children and families always come first.
            </p>
            <p>
              Our Centre Managers bring that vision to life in each centre, leading their teams with warmth and building strong, trusting relationships with families. Behind the scenes, our Shared Services team looks after enquiries, enrolments, fees and CCS, so families feel supported from the very first conversation and educators can focus on what matters most: the children in their care.
            </p>
          </div>
        </div>

        {/* Team / group photo: the client is sending one; placeholder until then. */}
        {GROUP_PHOTO ? (
          <div className="relative mx-auto mt-14 aspect-[16/7] max-w-5xl overflow-hidden rounded-[2.5rem]">
            <Image src={photoSrc(GROUP_PHOTO[0])} alt={GROUP_PHOTO[1]} fill sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" />
          </div>
        ) : (
          <div className="mx-auto mt-14 flex aspect-[16/7] max-w-5xl items-center justify-center rounded-[2.5rem] border-2 border-dashed border-plum-100 bg-plum-50 text-sm font-semibold text-plum/60" aria-hidden>
            Team photo coming soon
          </div>
        )}

        <ul className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {PEOPLE.map((p) => (
            <li key={p.name} className="text-center">
              {p.photo ? (
                <div className="relative mx-auto aspect-square w-full max-w-[150px] overflow-hidden rounded-full">
                  <Image src={photoSrc(p.photo)} alt={p.name} fill sizes="150px" className="object-cover" />
                </div>
              ) : (
                // New staff photos are being taken; placeholder until then.
                <div className="mx-auto flex aspect-square w-full max-w-[150px] items-center justify-center rounded-full border-2 border-dashed border-plum-100 bg-plum-50 px-3 text-xs font-semibold text-plum/60" aria-hidden>
                  Photo coming soon
                </div>
              )}
              <h3 className="mt-3 text-base">{p.name}</h3>
              <p className="text-sm text-plum">{p.role}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band tint="cream">
        <CtaStrip text="Want to be part of the team behind Mirabilia?" cta={["/careers", "View Careers"]} />
      </Band>
    </>
  );
}
