import type { Metadata } from "next";
import { Band, CtaStrip, PageHero, SectionHeading, Split, type Crumb } from "@/components/ui";
import { Highlight, toneSoft, toneText, type Tone, Marked } from "@/components/shapes";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Inclusive Care: One Fee, Everything Included",
  description: "Mirabilia’s all-inclusive daily fee covers meals, nappies, sunscreen, incursions, excursions and every learning experience. No hidden extras.",
};

const CRUMBS: Crumb[] = [["Families", "/childcare-subsidy"], ["Inclusive Care", "/inclusive-care"]];

const INCLUDES: [icon: string, tone: Tone, text: string][] = [
  ["chef", "sun", "Freshly prepared, nutritious meals and snacks"],
  ["nappy", "sky", "Nappies"],
  ["sun", "leaf", "Sunscreen"],
  ["house", "rose", "Engaging incursions that bring new experiences into the centre"],
  ["pin", "plum", "Excursions that extend learning into the wider community"],
  ["book", "sky", "Every learning resource and experience in our program"],
];

export default function InclusiveCarePage() {
  return (
    <>
      <PageHero
        crumbs={CRUMBS}
        photo={["outdoor-sandpit.jpg", "Educators and toddlers playing in the outdoor sandpit"]}
        tone="sky"
        eyebrow="Inclusive Care"
        title={
          <>
            One fee. <Highlight tone="leaf">Everything</Highlight> included.
          </>
        }
        lead="We believe exceptional care should come without hidden extras. Our all-inclusive fee covers everything your child needs for a full, enriching day, so there are no surprise costs and no lists to pack."
      />

      <Band>
        <SectionHeading eyebrow="Your fee includes" title={<Marked text="Nothing extra to pay, nothing extra to pack" word="to pack" tone="leaf" />} />
        <div className="mx-auto mt-12 max-w-4xl">
          <ul className="grid gap-3 md:grid-cols-2">
            {INCLUDES.map(([icon, tone, text]) => (
              <li key={text} className="flex items-center gap-4 rounded-[2rem] bg-white p-5 text-ink shadow-soft">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${toneSoft[tone]} ${toneText[tone]}`} aria-hidden>
                  <Icon name={icon} className="h-6 w-6" />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <Band tint="cream">
        <Split photo={["outdoor-discover.jpg", "Three children in sun hats exploring a discovery tray on the grass"]} eyebrow="Care that fits your life" title={<Marked text="Flexible care options" word="Flexible" tone="sun" />} tone="sun">
          <p>Family life doesn’t always run to a set timetable. That’s why we offer flexible care options designed around your family’s needs, giving you confidence and peace of mind as your routine changes.</p>
        </Split>
      </Band>

      <Band>
        <SectionHeading
          eyebrow="Storypark"
          title={<Marked text="Stay connected with Storypark" word="Storypark" tone="sky" />}
          body="Information on the daily routine is provided, including feeding, toileting and sleep times."
        />
        <div className="mt-12">
          <CtaStrip text={<em>Speak with our team to find out how our family benefits can support you.</em>} />
        </div>
      </Band>
    </>
  );
}
