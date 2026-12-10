import type { ReactElement } from "react";

import { ARTICLES_ROUTE, type Article, type Plan } from "../content";
import { AI_TOOL_NAMES_COPY, CALL_BOOKING_URL, CALL_MINUTES, CALL_PLACE, CALL_PRICE, HOME_PLACE, WORKSHOP_HOURS, WORKSHOP_ROUTE } from "../site";
import { homeGraph } from "../structured-data";
import { Arrow, GridFrame, LeadRow, Row } from "./grid";
import { JsonLd } from "./json-ld";

export const HOME_NAME = ["Ryan", "DiMascio."] as const;
export const HOME_LEDE = "I help small business owners find what to improve and what to automate in their work. It starts with one free call.";
export const CALL_LINK_LABEL = "Book the free call";
export const HOME_CALL_STEPS = "You walk me through how your work gets done today. I tell you what I would improve and what I would automate.";
export const HOME_WHO = "One person, not a company. I am a senior software engineer by trade, and I speak plainly.";
export const HOME_WORKSHOP_LINE = `Make your own business website with the ${AI_TOOL_NAMES_COPY} plan you already pay for. One live session online, about ${WORKSHOP_HOURS} hours.`;
export const WORKSHOP_LINK_LABEL = "See the workshop";
export const HOME_ARTICLES_LINE = "Free lessons, to read at your own speed.";
export const LESSON_LINK_LABEL = "Read the articles";
export const HOME_START = `${CALL_LINK_LABEL}. It is ${CALL_MINUTES} minutes on ${CALL_PLACE}, and it costs nothing.`;

export const CALL_FACTS = [
  { term: "Where", detail: `On ${CALL_PLACE}` },
  { term: "How long", detail: `${CALL_MINUTES} minutes` },
  { term: "Price", detail: CALL_PRICE },
  { term: "Who", detail: "You and me, 1:1" },
] as const;

const SECTIONS = {
  call: "How the call goes",
  facts: "The facts",
  who: "Who I am",
  teach: "I also teach",
  start: "Where to start",
} as const;

function CallLink({ lead }: { lead: boolean }): ReactElement {
  return (
    <a className={lead ? "sheet-go sheet-go-lead" : "sheet-go"} href={CALL_BOOKING_URL}>
      {`${CALL_LINK_LABEL} `}
      <Arrow />
    </a>
  );
}

function Teaching({ hasLessons }: { hasLessons: boolean }): ReactElement {
  return (
    <ul className="sheet-list">
      <li>
        <h3>Workshop</h3>
        <div>
          <p className="sheet-soft">{HOME_WORKSHOP_LINE}</p>
          <a className="sheet-go" href={WORKSHOP_ROUTE}>
            {WORKSHOP_LINK_LABEL}
          </a>
        </div>
      </li>
      {hasLessons ? (
        <li>
          <h3>Articles</h3>
          <div>
            <p className="sheet-soft">{HOME_ARTICLES_LINE}</p>
            <a className="sheet-go" href={ARTICLES_ROUTE}>
              {LESSON_LINK_LABEL}
            </a>
          </div>
        </li>
      ) : null}
    </ul>
  );
}

export interface HomeContent {
  readonly plans: readonly Plan[];
  readonly articles: readonly Article[];
}

export function Home({ plans, articles }: HomeContent): ReactElement {
  return (
    <GridFrame current="/">
      <JsonLd data={homeGraph(plans)} />
      <main>
        <LeadRow name={HOME_NAME} note={HOME_PLACE}>
          <p className="sheet-lede">{HOME_LEDE}</p>
          <p className="sheet-lead-go">
            <CallLink lead />
          </p>
        </LeadRow>
        <Row label={SECTIONS.call}>
          <p>{HOME_CALL_STEPS}</p>
        </Row>
        <Row label={SECTIONS.facts}>
          <dl className="sheet-facts">
            {CALL_FACTS.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </Row>
        <Row label={SECTIONS.who}>
          <p>{HOME_WHO}</p>
        </Row>
        <Row label={SECTIONS.teach}>
          <Teaching hasLessons={articles.length > 0} />
        </Row>
        <Row label={SECTIONS.start}>
          <p>{HOME_START}</p>
          <p>
            <CallLink lead={false} />
          </p>
        </Row>
      </main>
    </GridFrame>
  );
}

export function makeHome(content: HomeContent): () => ReactElement {
  return function BoundHome(): ReactElement {
    return <Home {...content} />;
  };
}
