import type { ReactElement } from "react";

import type { Experience } from "../content";
import { ABOUT_ROUTE, GITHUB_URL, LIST_CTA, listHref, PERSONA_TITLE, SERVICE_AREA_COPY } from "../site";
import { breadcrumbLd, pageGraph } from "../structured-data";
import { JsonLd } from "./json-ld";
import { ExperienceTimeline, SkillsRow } from "./experience";
import { Signature } from "./signature";
import { ArrowLink, Eyebrow, HEADING, PAGE, SectionHead, WIDTH } from "./layout";

export const ABOUT_PARAGRAPHS = [
  `my title here is ${PERSONA_TITLE}. in plain words: i tell ai agents what to build, then i check their work. that's most of my day now.`,
  "the work an owner needs on a website (new hours, a new photo, a new page) is not engineering anymore. an ai can do it, if you know what to ask + how to check the result. that part takes about 2 hours to learn.",
  "so i teach it. you keep the site, the accounts + the skill. no retainer.",
  "at luxury presence i worked on its website platform, its developer tools and its mls home search. before that, at 10up, i was tech lead on holt international's site. i was also a front-end engineer on blackstone + stanford ecorner.",
] as const;

function AboutPage({ experience }: { experience: readonly Experience[] }): ReactElement {
  return (
    <main>
      <JsonLd data={pageGraph(breadcrumbLd([{ name: "about", route: ABOUT_ROUTE }]))} />
      <div className={PAGE}>
        <Eyebrow>about</Eyebrow>
        <h1 className={`${HEADING} mt-8`}>
          i'm a software engineer. <span className="serif text-accent">i teach owners</span> to run their own websites.
        </h1>
        <div className="mt-16 sm:mt-24 grid gap-10 md:grid-cols-12 items-start">
          <div className="md:col-span-4 text-ink">
            <Signature className="w-[min(100%,300px)] -rotate-3" weight={1.1} />
          </div>
          <div className="md:col-span-8 max-w-[42rem]">
            <p className="m-0 text-[clamp(1.35rem,2.4vw,1.9rem)] leading-[1.3] tracking-[-0.025em] [text-wrap:pretty]">
              {`i'm ryan, a senior software engineer in ${SERVICE_AREA_COPY}. i've been building websites + software since 2017, at agencies and software companies. now i ship w/ ai agents every day.`}
            </p>
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <p className="mt-6 mb-0 text-muted text-[1.1rem] leading-relaxed" key={paragraph}>
                {paragraph}
              </p>
            ))}
            <div className="mt-10 flex flex-wrap gap-3">
              <ArrowLink href={listHref()} tone="accent">
                {LIST_CTA}
              </ArrowLink>
              <a className="inline-flex items-center rounded-full border border-line px-6 py-3 font-medium hover:border-ink transition-colors" href={GITHUB_URL}>
                github
              </a>
            </div>
          </div>
        </div>
      </div>
      <section className={`${WIDTH} pt-28 sm:pt-36 pb-28`}>
        <SectionHead label="experience" title="where i've worked." />
        <ExperienceTimeline items={experience} />
        <div className="mt-20">
          <SkillsRow />
        </div>
      </section>
    </main>
  );
}

export function makeAbout(experience: readonly Experience[]): () => ReactElement {
  return function BoundAbout(): ReactElement {
    return <AboutPage experience={experience} />;
  };
}
