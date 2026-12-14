import Link from "next/link";
import type { Metadata } from "next";
import { Band, Button, PageHero, Panel, SectionHeading, type Crumb } from "@/components/ui";
import { Highlight, Marked } from "@/components/shapes";

export const metadata: Metadata = {
  title: "Careers in Early Childhood Education",
  description: "Inspire the next generation. Grow your career with Mirabilia, a supportive early learning team in Perth with ongoing training and room to grow.",
};

const CRUMBS: Crumb[] = [["Careers", "/careers"]];

/**
 * Link to the client's HR / recruitment platform (waiting on Pazia).
 * Every Apply button uses it unless a role sets its own `apply` link; until then Apply goes to /contact.
 */
const APPLY_URL = "";

type Role = { title: string; centre: string; type: string; summary: string; apply?: string };

// TEMPLATE ROLES: placeholders to show the layout. Replace with real vacancies before launch.
const ROLES: Role[] = [
  { title: "Centre Director", centre: "Caversham", type: "Full time", summary: "Lead a passionate team, build strong relationships with families and guide the day-to-day running of the centre." },
  { title: "Early Childhood Teacher", centre: "Byford", type: "Full time", summary: "Plan and deliver our kindergarten program in line with the EYLF, supporting children as they get ready for school." },
  { title: "Diploma Qualified Educator", centre: "All centres", type: "Full time / Part time", summary: "Create warm, play-based learning experiences and help every child feel safe, valued and inspired." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        crumbs={CRUMBS}
        photo={["table-play.jpg", "An educator playing with children at a small table"]}
        tone="sky"
        eyebrow="Careers"
        title={
          <>
            Inspire the next generation. Grow your career with <Highlight tone="sun">Mirabilia.</Highlight>
          </>
        }
        lead="At Mirabilia, our educators are at the heart of everything we do. We’re always looking for passionate, caring people who share our belief that every child deserves an extraordinary start in life. Join a team where your work is valued, your growth is supported and every day makes a difference."
        actions={<Button href="#roles">View open roles</Button>}
      />

      <Band>
        <SectionHeading eyebrow="Why work with us" title={<Marked text="A place to grow, with purpose" word="with purpose" tone="sun" />} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Panel tone="sky" title="A culture that cares">
            <p>We believe great care starts with a great team. Our supportive, positive workplace culture is built on respect, collaboration and genuine care for one another, so you’ll feel welcomed, valued and part of something special from day one.</p>
          </Panel>
          <Panel tone="sky" title="Grow with us">
            <p>Your development matters to us. Through ongoing training, mentoring and professional learning opportunities, we help you build your skills, reach your goals and take your career further.</p>
          </Panel>
          <Panel tone="sun" title="Purpose in every day">
            <p>Few careers are as rewarding as shaping a child’s earliest years. At Mirabilia, you’ll help children discover, play, learn and thrive, and watch the difference you make unfold every day.</p>
          </Panel>
        </div>
      </Band>

      <Band tint="cream" id="roles">
        <SectionHeading eyebrow="Open roles" title={<Marked text="Current opportunities" word="opportunities" tone="sun" />} />
        <ul className="mx-auto mt-12 max-w-4xl space-y-5">
          {ROLES.map((role) => {
            const apply = role.apply || APPLY_URL;
            return (
              <li key={role.title + role.centre} className="flex flex-col gap-6 rounded-[2.5rem] border-2 border-plum-100 bg-white p-7 md:flex-row md:items-center md:justify-between md:gap-20 md:p-8">
                <div>
                  <h3 className="text-xl md:text-2xl">{role.title}</h3>
                  <p className="mt-2 flex flex-wrap gap-2 text-sm font-semibold">
                    <span className="rounded-full bg-sky-100 px-3 py-1 text-sky">{role.centre}</span>
                    <span className="rounded-full bg-sun-100 px-3 py-1 text-sun">{role.type}</span>
                  </p>
                  <p className="mt-3 leading-relaxed">{role.summary}</p>
                </div>
                <a
                  href={apply || "/contact"}
                  {...(apply ? { target: "_blank", rel: "noopener" } : {})}
                  className="press inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-plum px-8 font-bold text-white transition-colors hover:bg-plum-700"
                >
                  Apply <span className="sr-only">for {role.title}, {role.centre}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <p className="mt-8 text-center">
          Can&apos;t see the right role?{" "}
          <Link href="/contact" className="font-bold text-plum underline">
            Contact us
          </Link>{" "}
          and tell us about yourself.
        </p>
      </Band>
    </>
  );
}
