import type { ReactElement } from "react";

import type { Experience } from "../content";
import { ABOUT_ROUTE, CALL_BOOKING_URL, GITHUB_URL, HOME_PLACE, PERSONA_TITLE, SERVICE_AREA_LABEL, WORKSHOP_ROUTE } from "../site";
import { breadcrumbLd, pageGraph } from "../structured-data";
import { ExperienceTimeline, SkillsRow } from "./experience";
import { Arrow, GridFrame, LeadRow, Row } from "./grid";
import { CALL_LINK_LABEL, HOME_CALL_STEPS, HOME_START, WORKSHOP_LINK_LABEL } from "./home";
import { JsonLd } from "./json-ld";

export const ABOUT_TITLE = "About";
export const ABOUT_PAGE_NAME = [`${ABOUT_TITLE}.`] as const;
export const ABOUT_DESCRIPTION = "Senior software engineer since 2017. Now I help small business owners improve and automate their work, and I teach them to run their own websites with AI.";
export const ABOUT_LEDE = `I'm Ryan, a senior software engineer in ${SERVICE_AREA_LABEL}. I've been building websites and software since 2017, at agencies and software companies. Now I ship with AI agents every day.`;
export const ABOUT_PARAGRAPHS = [
  `My title here is ${PERSONA_TITLE}. In plain words: I tell AI agents what to build, then I check their work. That's most of my day now.`,
  "The work an owner needs on a website (new hours, a new photo, a new page) is not engineering anymore. An AI can do it, if you know what to ask and how to check the result. That part takes about 2 hours to learn.",
  "So I teach it. You keep the site, the accounts and the skill. No retainer.",
  "At Luxury Presence I worked on its website platform, its developer tools and its MLS home search. Before that, at 10up, I was tech lead on Holt International's site. I was also a front-end engineer on Blackstone and Stanford.",
] as const;
export const GITHUB_LINK_LABEL = "GitHub";

const SECTIONS = {
  call: "The free call",
  experience: "Where I've worked",
  skills: "Skills",
  elsewhere: "Elsewhere",
} as const;

function AboutPage({ experience }: { experience: readonly Experience[] }): ReactElement {
  return (
    <GridFrame current={null}>
      <JsonLd data={pageGraph(breadcrumbLd([{ name: ABOUT_TITLE, route: ABOUT_ROUTE }]))} />
      <main>
        <LeadRow name={ABOUT_PAGE_NAME} note={HOME_PLACE}>
          <p className="sheet-lede">{ABOUT_LEDE}</p>
          {ABOUT_PARAGRAPHS.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </LeadRow>
        <Row label={SECTIONS.call}>
          <p>{HOME_CALL_STEPS}</p>
          <p>{HOME_START}</p>
          <p>
            <a className="sheet-go" href={CALL_BOOKING_URL}>
              {`${CALL_LINK_LABEL} `}
              <Arrow />
            </a>
          </p>
        </Row>
        <Row label={SECTIONS.experience}>
          <ExperienceTimeline items={experience} />
        </Row>
        <Row label={SECTIONS.skills}>
          <SkillsRow />
        </Row>
        <Row label={SECTIONS.elsewhere}>
          <p>
            <a className="sheet-go" href={WORKSHOP_ROUTE}>
              {WORKSHOP_LINK_LABEL}
            </a>
          </p>
          <p>
            <a className="sheet-go" href={GITHUB_URL}>
              {GITHUB_LINK_LABEL}
            </a>
          </p>
        </Row>
      </main>
    </GridFrame>
  );
}

export function makeAbout(experience: readonly Experience[]): () => ReactElement {
  return function BoundAbout(): ReactElement {
    return <AboutPage experience={experience} />;
  };
}
