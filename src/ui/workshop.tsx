import type { ReactElement } from "react";

import type { FaqItem, Plan, ProcessStep } from "../content";
import {
  AI_TOOLS_COPY,
  DATE_NOT_SET_LINE,
  FIRST_AUDIENCE,
  HOW_ANCHOR,
  listHref,
  SERVICE_AREA_COPY,
  WORKSHOP_HOURS,
  WORKSHOP_NAME,
  WORKSHOP_PRICE_COPY,
  WORKSHOP_PRICE_LINE,
  WORKSHOP_ROUTE,
} from "../site";
import { breadcrumbLd, faqLd, pageGraph } from "../structured-data";
import { ListForm } from "./check";
import { JsonLd } from "./json-ld";
import { ArrowLink, Eyebrow, HEADING, LEDE, PAGE, SectionHead, WIDTH } from "./layout";

export const WORKSHOP_TITLE = "build + run your own website w/ ai";
export const WORKSHOP_DESCRIPTION = `a live ${WORKSHOP_HOURS}-hour workshop for small business owners. you leave w/ a live site you can update by asking ${AI_TOOLS_COPY}.`;
export const WORKSHOP_LEDE = `a live online class for a small group of owners, about ${WORKSHOP_HOURS} hours, ${WORKSHOP_PRICE_LINE}. you leave w/ a live site + the skill to update it w/ ${AI_TOOLS_COPY}. first up: ${FIRST_AUDIENCE} in ${SERVICE_AREA_COPY}.`;

export const WORKSHOP_IS_NOT = [
  "a course you watch alone + never finish",
  "a promise of a google rank or a mention by chatgpt",
  `a monthly retainer. you pay ${WORKSHOP_PRICE_COPY} once + keep the skill`,
] as const;

export const OFFER_ANCHOR = "offer";
export const FAQ_ANCHOR = "questions";

function PlanPrice({ plan }: { plan: Plan }): ReactElement {
  if (plan.price === undefined) return <p className="mt-6 mb-0 font-mono text-[0.8rem] tracking-[0.04em] text-accent">{plan.label}</p>;
  return (
    <p className="mt-6 mb-0 flex items-baseline gap-2">
      <span className="text-[clamp(2.8rem,4.6vw,3.8rem)] leading-none tracking-[-0.055em] font-medium">{`$${plan.price}`}</span>
      <span className="text-muted">{plan.label}</span>
    </p>
  );
}

function PlanCard({ plan }: { plan: Plan }): ReactElement {
  const tone = plan.featured ? "night border-line" : "bg-card border-line";
  return (
    <div className={`reveal flex flex-col rounded-[28px] border p-8 sm:p-10 ${tone}`}>
      <h3 className="m-0 text-[clamp(1.8rem,3vw,2.4rem)] leading-none tracking-[-0.045em] font-medium">{plan.name}</h3>
      <p className="mt-4 mb-0 text-muted">{plan.summary}</p>
      <PlanPrice plan={plan} />
      <ul className="mt-6 mb-10 p-0 list-none flex flex-col border-t border-line">
        {plan.features.map((feature) => (
          <li className="flex gap-3 border-b border-line py-3.5" key={feature}>
            <span className="text-accent" aria-hidden="true">
              ✓
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto">
        <ArrowLink href={listHref()} tone={plan.featured ? "accent" : "ink"}>
          {plan.cta}
        </ArrowLink>
      </div>
    </div>
  );
}

function Offer({ plans }: { plans: readonly Plan[] }): ReactElement {
  return (
    <section className={`${WIDTH} pt-24 sm:pt-32 scroll-mt-16`} id={OFFER_ANCHOR}>
      <SectionHead
        label="what's on offer"
        title={
          <>
            one workshop. <span className="serif text-muted">plus free stuff.</span>
          </>
        }
      />
      <div className="grid gap-6 lg:grid-cols-2 items-stretch">
        {plans.map((plan) => (
          <PlanCard key={plan.slug} plan={plan} />
        ))}
      </div>
      <p className="mt-10 mb-0 text-center text-ink">{DATE_NOT_SET_LINE}</p>
    </section>
  );
}

function Faq({ faq }: { faq: readonly FaqItem[] }): ReactElement {
  return (
    <section className={`${WIDTH} pt-24 sm:pt-32 scroll-mt-16`} id={FAQ_ANCHOR}>
      <SectionHead label="questions" title="stuff people ask." />
      <div className="md:ml-[calc(33.333%+0.5rem)] border-b border-line">
        {faq.map((item) => (
          <details className="group border-t border-line py-6" key={item.slug}>
            <summary className="flex justify-between gap-6 cursor-pointer list-none text-[clamp(1.1rem,1.6vw,1.3rem)] tracking-[-0.015em] font-medium rounded-md [&::-webkit-details-marker]:hidden">
              {item.question}
              <span
                className="grid place-items-center shrink-0 w-8 h-8 rounded-full border border-line text-muted transition-transform duration-300 group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <div className="prose mt-4 max-w-[40rem]" dangerouslySetInnerHTML={{ __html: item.html }} />
          </details>
        ))}
      </div>
    </section>
  );
}

function stepNumber(step: number): string {
  return String(step).padStart(2, "0");
}

export function ProcessRows({ steps }: { steps: readonly ProcessStep[] }): ReactElement {
  return (
    <ol className="m-0 p-0 list-none border-b border-line">
      {steps.map((step) => (
        <li
          className="grid gap-3 md:gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] border-t border-line py-7"
          key={step.slug}
        >
          <span className="font-mono text-[0.85rem] text-accent">{stepNumber(step.step)}</span>
          <h3 className="m-0 text-[1.35rem] leading-tight tracking-[-0.025em] font-medium">{step.title}</h3>
          <p className="m-0 text-muted">{step.summary}</p>
        </li>
      ))}
    </ol>
  );
}

function StepDetails({ steps }: { steps: readonly ProcessStep[] }): ReactElement {
  return (
    <ol className="m-0 p-0 list-none">
      {steps.map((step) => (
        <li className="grid gap-4 md:gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] border-t border-line py-10" id={step.slug} key={step.slug}>
          <div>
            <span className="font-mono text-[0.85rem] text-accent">{stepNumber(step.step)}</span>
            <h3 className="mt-3 mb-0 text-[clamp(1.6rem,3vw,2.2rem)] leading-tight tracking-[-0.035em] font-medium">{step.title}</h3>
          </div>
          <div className="prose max-w-[38rem]" dangerouslySetInnerHTML={{ __html: step.html }} />
        </li>
      ))}
    </ol>
  );
}

export interface WorkshopContent {
  readonly steps: readonly ProcessStep[];
  readonly plans: readonly Plan[];
  readonly faq: readonly FaqItem[];
}

function WorkshopPage({ steps, plans, faq }: WorkshopContent): ReactElement {
  return (
    <main>
      <JsonLd data={pageGraph(breadcrumbLd([{ name: WORKSHOP_NAME, route: WORKSHOP_ROUTE }]), faqLd(faq))} />
      <div className={PAGE}>
        <Eyebrow>{WORKSHOP_NAME}</Eyebrow>
        <h1 className={`${HEADING} mt-8`}>
          build your own website. <span className="serif text-accent">change it by asking.</span>
        </h1>
        <p className={`${LEDE} mt-8`}>{WORKSHOP_LEDE}</p>
      </div>
      <section className={`${WIDTH} pt-24 sm:pt-32 scroll-mt-16`} id={HOW_ANCHOR}>
        <SectionHead label="how the workshop works" title="four steps. you do each one yourself." />
        <StepDetails steps={steps} />
      </section>
      <Offer plans={plans} />
      <section className={`${WIDTH} pt-24 sm:pt-32`}>
        <SectionHead label="what it's not" title="no fine print." />
        <ul className="m-0 p-0 list-none border-b border-line md:ml-[calc(33.333%+0.5rem)]">
          {WORKSHOP_IS_NOT.map((line) => (
            <li className="flex gap-3 border-t border-line py-4 text-[1.1rem]" key={line}>
              <span className="text-muted" aria-hidden="true">
                ×
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </section>
      <Faq faq={faq} />
      <div className={`${WIDTH} pt-24 sm:pt-32 pb-28`}>
        <ListForm />
      </div>
    </main>
  );
}

export function makeWorkshop(content: WorkshopContent): () => ReactElement {
  return function BoundWorkshop(): ReactElement {
    return <WorkshopPage {...content} />;
  };
}
