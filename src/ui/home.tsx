import type { ReactElement } from "react";

import { ARTICLES_ROUTE, type Article, type Plan } from "../content";
import { AI_TOOL_NAMES_COPY, CONTACT_EMAIL, PRIVACY_ROUTE, SITE_NAME_PROPER, WORKSHOP_ROUTE } from "../site";
import { homeGraph } from "../structured-data";
import { JsonLd } from "./json-ld";

export const HOME_TOWN = "Anaheim Hills";
export const HOME_STATE = "California";
export const HOME_ROLE = "Senior software engineer";
export const HOME_LEAD = "I teach small business owners";
export const HOME_HEADLINE = `${HOME_LEAD} to build, launch and change their own website.`;
export const HOME_HOW = `You do it in plain English, with the ${AI_TOOL_NAMES_COPY} you already pay for.`;
export const HOME_AGENCY_LINE = "Most of what an agency bills you for each month, you can now do yourself.";
export const LESSON_LINK_LABEL = "a free lesson";
export const WORKSHOP_LINK_LABEL = "the next live workshop";
export const EMAIL_LINK_LABEL = "write to me";
export const PRIVACY_LINK_LABEL = "Privacy";

const HEADLINE_REST = HOME_HEADLINE.slice(HOME_LEAD.length);
const MAILTO = `mailto:${CONTACT_EMAIL}`;

function NextSteps({ hasLessons }: { hasLessons: boolean }): ReactElement {
  const workshop = (
    <a className="octavo-nowrap" href={WORKSHOP_ROUTE}>
      {WORKSHOP_LINK_LABEL}
    </a>
  );
  const email = (
    <a className="octavo-nowrap" href={MAILTO}>
      {EMAIL_LINK_LABEL}
    </a>
  );
  if (!hasLessons) {
    return (
      <p>
        Join {workshop}, or {email}.
      </p>
    );
  }
  return (
    <p>
      Start with{" "}
      <a className="octavo-nowrap" href={ARTICLES_ROUTE}>
        {LESSON_LINK_LABEL}
      </a>
      , join {workshop}, or {email}.
    </p>
  );
}

export interface HomeContent {
  readonly plans: readonly Plan[];
  readonly articles: readonly Article[];
}

export function Home({ plans, articles }: HomeContent): ReactElement {
  return (
    <div className="octavo">
      <JsonLd data={homeGraph(plans)} />
      <header className="octavo-head">
        <span>{SITE_NAME_PROPER}</span>
        <span>
          {HOME_TOWN}
          <span className="octavo-wide">{`, ${HOME_STATE}`}</span>
        </span>
      </header>
      <main className="octavo-main">
        <div className="octavo-page">
          <div>
            <h1>
              <span className="octavo-lead">{HOME_LEAD}</span>
              {HEADLINE_REST}
            </h1>{" "}
            {HOME_HOW}
          </div>
          <p>{HOME_AGENCY_LINE}</p>
          <NextSteps hasLessons={articles.length > 0} />
          <div className="octavo-sign">
            <a href={MAILTO}>{CONTACT_EMAIL}</a>
            <span className="octavo-caps">{HOME_ROLE}</span>
          </div>
        </div>
      </main>
      <footer className="octavo-foot">
        <a href={PRIVACY_ROUTE}>{PRIVACY_LINK_LABEL}</a>
      </footer>
    </div>
  );
}

export function makeHome(content: HomeContent): () => ReactElement {
  return function BoundHome(): ReactElement {
    return <Home {...content} />;
  };
}
