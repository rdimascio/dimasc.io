import type { ReactElement } from "react";

import type { FaqItem, Plan, ProcessStep } from "../content";
import {
  AI_TOOL_NAMES_COPY,
  DATE_NOT_SET_LINE,
  FIRST_AUDIENCE,
  HOW_ANCHOR,
  listHref,
  SERVICE_AREA,
  WORKSHOP_HOURS,
  WORKSHOP_NAME,
  WORKSHOP_PRICE_COPY,
  WORKSHOP_PRICE_LINE,
  WORKSHOP_ROUTE,
} from "../site";
import { breadcrumbLd, faqLd, pageGraph } from "../structured-data";
import { ListForm } from "./check";
import { JsonLd } from "./json-ld";
import { OctavoFrame } from "./octavo";

export const WORKSHOP_TITLE = "Build and run your own website with AI";
export const WORKSHOP_HEADLINE = "Build your own website. Change it by asking.";
export const WORKSHOP_DESCRIPTION = `A live ${WORKSHOP_HOURS}-hour workshop for small business owners. You leave with a live site you can change by asking ${AI_TOOL_NAMES_COPY}.`;
export const WORKSHOP_LEDE = `A live online class for a small group of owners, about ${WORKSHOP_HOURS} hours, ${WORKSHOP_PRICE_LINE}. You leave with a live site and the skill to change it with ${AI_TOOL_NAMES_COPY}. First up: ${FIRST_AUDIENCE} in ${SERVICE_AREA.county}.`;
export const WORKSHOP_LIST_LINK = "Get on the list";

export const WORKSHOP_IS_NOT = [
  "A course you watch alone and never finish.",
  "A promise of a Google rank or a mention by ChatGPT.",
  `A monthly retainer. You pay ${WORKSHOP_PRICE_COPY} once and keep the skill.`,
] as const;

export const OFFER_ANCHOR = "offer";
export const FAQ_ANCHOR = "questions";

const SECTIONS = {
  how: { label: "How the workshop works", line: "Four steps. You do each one yourself." },
  offer: { label: "What's on offer", line: "One workshop. Plus free stuff." },
  not: { label: "What it's not", line: "No fine print." },
  faq: { label: "Questions", line: "Stuff people ask." },
} as const;

function SectionHead({ section }: { section: keyof typeof SECTIONS }): ReactElement {
  return (
    <>
      <h2>{SECTIONS[section].label}</h2>
      <p className="octavo-line">{SECTIONS[section].line}</p>
    </>
  );
}

function Steps({ steps }: { steps: readonly ProcessStep[] }): ReactElement {
  return (
    <ol className="octavo-steps">
      {steps.map((step) => (
        <li id={step.slug} key={step.slug}>
          <span className="octavo-num">{step.step}</span>
          <div>
            <h3>{step.title}</h3>
            <div dangerouslySetInnerHTML={{ __html: step.html }} />
          </div>
        </li>
      ))}
    </ol>
  );
}

function PlanPrice({ plan }: { plan: Plan }): ReactElement {
  if (plan.price === undefined) return <span className="octavo-caps">{plan.label}</span>;
  return (
    <span>
      {`$${plan.price}`} <span className="octavo-soft">{plan.label}</span>
    </span>
  );
}

function Offer({ plans }: { plans: readonly Plan[] }): ReactElement {
  return (
    <section id={OFFER_ANCHOR}>
      <SectionHead section="offer" />
      {plans.map((plan) => (
        <div className="octavo-plan" key={plan.slug}>
          <div className="octavo-plan-head">
            <h3>{plan.name}</h3>
            <PlanPrice plan={plan} />
          </div>
          <p>{plan.summary}</p>
          <ul className="octavo-lines">
            {plan.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <p>
            <a href={listHref()}>{plan.cta}</a>
          </p>
        </div>
      ))}
      <p className="octavo-soft">{DATE_NOT_SET_LINE}</p>
    </section>
  );
}

function Faq({ faq }: { faq: readonly FaqItem[] }): ReactElement {
  return (
    <section className="octavo-faq" id={FAQ_ANCHOR}>
      <SectionHead section="faq" />
      {faq.map((item) => (
        <details key={item.slug}>
          <summary>{item.question}</summary>
          <div className="octavo-answer" dangerouslySetInnerHTML={{ __html: item.html }} />
        </details>
      ))}
    </section>
  );
}

export interface WorkshopContent {
  readonly steps: readonly ProcessStep[];
  readonly plans: readonly Plan[];
  readonly faq: readonly FaqItem[];
}

function WorkshopPage({ steps, plans, faq }: WorkshopContent): ReactElement {
  return (
    <OctavoFrame aside={WORKSHOP_NAME} linkHome>
      <JsonLd data={pageGraph(breadcrumbLd([{ name: WORKSHOP_NAME, route: WORKSHOP_ROUTE }]), faqLd(faq))} />
      <main className="octavo-doc">
        <h1>{WORKSHOP_HEADLINE}</h1>
        <p className="octavo-lede">
          {WORKSHOP_LEDE} <a href={listHref()}>{WORKSHOP_LIST_LINK}</a>.
        </p>
        <section id={HOW_ANCHOR}>
          <SectionHead section="how" />
          <Steps steps={steps} />
        </section>
        <Offer plans={plans} />
        <section>
          <SectionHead section="not" />
          <ul className="octavo-lines">
            {WORKSHOP_IS_NOT.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
        <Faq faq={faq} />
        <ListForm />
      </main>
    </OctavoFrame>
  );
}

export function makeWorkshop(content: WorkshopContent): () => ReactElement {
  return function BoundWorkshop(): ReactElement {
    return <WorkshopPage {...content} />;
  };
}
