import type { ReactElement } from "react";

import type { FaqItem, Plan, ProcessStep } from "../content";
import {
  AI_TOOL_NAMES_COPY,
  DATE_NOT_SET_LINE,
  FIRST_AUDIENCE,
  HOW_ANCHOR,
  listHref,
  SERVICE_AREA,
  SITE_NAME_PROPER,
  WORKSHOP_HOURS,
  WORKSHOP_NAME,
  WORKSHOP_PRICE_COPY,
  WORKSHOP_PRICE_LINE,
  WORKSHOP_ROUTE,
} from "../site";
import { breadcrumbLd, faqLd, pageGraph } from "../structured-data";
import { ListForm } from "./check";
import { Arrow, GridFrame, LeadRow, Row } from "./grid";
import { JsonLd } from "./json-ld";

export const WORKSHOP_TITLE = "Build and run your own website with AI";
export const WORKSHOP_HEADLINE = "Build your own website. Change it by asking.";
export const WORKSHOP_DESCRIPTION = `A live ${WORKSHOP_HOURS}-hour workshop for small business owners. You leave with a live site you can change by asking ${AI_TOOL_NAMES_COPY}.`;
export const WORKSHOP_LEDE = `A live online class for a small group of owners, about ${WORKSHOP_HOURS} hours, ${WORKSHOP_PRICE_LINE}. You leave with a live site and the skill to change it with ${AI_TOOL_NAMES_COPY}. First up: ${FIRST_AUDIENCE} in ${SERVICE_AREA.county}.`;
export const WORKSHOP_LIST_LINK = "Get on the list";
export const WORKSHOP_PAGE_NAME = ["The", "workshop."] as const;
export const WORKSHOP_TAUGHT_BY = `Taught by ${SITE_NAME_PROPER}`;

export const WORKSHOP_FACTS = [
  { term: "Where", detail: "Live, online" },
  { term: "How long", detail: `About ${WORKSHOP_HOURS} hours` },
  { term: "Price", detail: WORKSHOP_PRICE_LINE },
  { term: "First date", detail: "Not set yet" },
] as const;

export const WORKSHOP_SAYS_INTRO = "Plain sentences, to the AI you already use. Like these.";
export const WORKSHOP_SAYS = [
  { term: "To build", sentence: "Make a one-page website for my plumbing business in Anaheim." },
  { term: "To change", sentence: "Change my Saturday hours to 9 to 2." },
  { term: "To undo", sentence: "Undo that last change." },
] as const;

export const WORKSHOP_IS_NOT = [
  "A course you watch alone and never finish.",
  "A promise of a Google rank or a mention by ChatGPT.",
  `A monthly retainer. You pay ${WORKSHOP_PRICE_COPY} once and keep the skill.`,
] as const;

export const OFFER_ANCHOR = "offer";
export const FAQ_ANCHOR = "questions";

const SECTIONS = {
  facts: { label: "The facts" },
  how: { label: "How the workshop works", line: "Four steps. You do each one yourself." },
  says: { label: "What you type" },
  offer: { label: "What's on offer", line: "One workshop. Plus free stuff." },
  not: { label: "What it's not", line: "No fine print." },
  faq: { label: "Questions", line: "Stuff people ask." },
} as const;

function Steps({ steps }: { steps: readonly ProcessStep[] }): ReactElement {
  return (
    <ol className="sheet-list">
      {steps.map((step) => (
        <li id={step.slug} key={step.slug}>
          <h3>
            <span className="sheet-num">{step.step}</span> {step.title}
          </h3>
          <div className="sheet-prose" dangerouslySetInnerHTML={{ __html: step.html }} />
        </li>
      ))}
    </ol>
  );
}

function PlanPrice({ plan }: { plan: Plan }): ReactElement {
  if (plan.price === undefined) return <p className="sheet-price">{plan.label}</p>;
  return (
    <p className="sheet-price">
      {`$${plan.price}`} <span className="sheet-soft">{plan.label}</span>
    </p>
  );
}

function Offer({ plans }: { plans: readonly Plan[] }): ReactElement {
  return (
    <Row id={OFFER_ANCHOR} label={SECTIONS.offer.label}>
      <p>{SECTIONS.offer.line}</p>
      <ul className="sheet-list">
        {plans.map((plan) => (
          <li key={plan.slug}>
            <h3>{plan.name}</h3>
            <div className="sheet-prose">
              <PlanPrice plan={plan} />
              <p>{plan.summary}</p>
              <ul className="sheet-lines">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a className="sheet-go" href={listHref()}>
                {plan.cta}
              </a>
            </div>
          </li>
        ))}
      </ul>
      <p className="sheet-soft">{DATE_NOT_SET_LINE}</p>
    </Row>
  );
}

function Faq({ faq }: { faq: readonly FaqItem[] }): ReactElement {
  return (
    <Row id={FAQ_ANCHOR} label={SECTIONS.faq.label}>
      <p>{SECTIONS.faq.line}</p>
      <div className="sheet-faq">
        {faq.map((item) => (
          <details key={item.slug}>
            <summary>{item.question}</summary>
            <div className="sheet-prose" dangerouslySetInnerHTML={{ __html: item.html }} />
          </details>
        ))}
      </div>
    </Row>
  );
}

export interface WorkshopContent {
  readonly steps: readonly ProcessStep[];
  readonly plans: readonly Plan[];
  readonly faq: readonly FaqItem[];
}

function WorkshopPage({ steps, plans, faq }: WorkshopContent): ReactElement {
  return (
    <GridFrame current={WORKSHOP_ROUTE}>
      <JsonLd data={pageGraph(breadcrumbLd([{ name: WORKSHOP_NAME, route: WORKSHOP_ROUTE }]), faqLd(faq))} />
      <main>
        <LeadRow name={WORKSHOP_PAGE_NAME} note={WORKSHOP_TAUGHT_BY}>
          <p className="sheet-lede">{WORKSHOP_HEADLINE}</p>
          <p className="sheet-lead-text">{WORKSHOP_LEDE}</p>
          <p className="sheet-lead-go">
            <a className="sheet-go sheet-go-lead" href={listHref()}>
              {`${WORKSHOP_LIST_LINK} `}
              <Arrow />
            </a>
          </p>
        </LeadRow>
        <Row label={SECTIONS.facts.label}>
          <dl className="sheet-facts">
            {WORKSHOP_FACTS.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </Row>
        <Row id={HOW_ANCHOR} label={SECTIONS.how.label}>
          <p>{SECTIONS.how.line}</p>
          <Steps steps={steps} />
        </Row>
        <Row label={SECTIONS.says.label}>
          <p>{WORKSHOP_SAYS_INTRO}</p>
          <dl className="sheet-says">
            {WORKSHOP_SAYS.map((say) => (
              <div key={say.term}>
                <dt>{say.term}</dt>
                <dd>{say.sentence}</dd>
              </div>
            ))}
          </dl>
        </Row>
        <Offer plans={plans} />
        <Row label={SECTIONS.not.label}>
          <p>{SECTIONS.not.line}</p>
          <ul className="sheet-lines">
            {WORKSHOP_IS_NOT.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </Row>
        <Faq faq={faq} />
        <ListForm />
      </main>
    </GridFrame>
  );
}

export function makeWorkshop(content: WorkshopContent): () => ReactElement {
  return function BoundWorkshop(): ReactElement {
    return <WorkshopPage {...content} />;
  };
}
