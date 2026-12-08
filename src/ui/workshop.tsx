import type { ReactElement } from "react";

import type { ProcessStep } from "../content";
import { AI_TOOLS_COPY, FIRST_AUDIENCE, HOW_ANCHOR, SERVICE_AREA_COPY, WORKSHOP_HOURS, WORKSHOP_NAME, WORKSHOP_PRICE_COPY, WORKSHOP_PRICE_LINE, WORKSHOP_ROUTE } from "../site";
import { breadcrumbLd, pageGraph } from "../structured-data";
import { ListForm } from "./check";
import { JsonLd } from "./json-ld";
import { Eyebrow, HEADING, LEDE, PAGE, SectionHead, WIDTH } from "./layout";

export const WORKSHOP_TITLE = "build + run your own website w/ ai";
export const WORKSHOP_DESCRIPTION = `a live ${WORKSHOP_HOURS}-hour workshop for small business owners. you leave w/ a live site you can update by asking ${AI_TOOLS_COPY}.`;
export const WORKSHOP_LEDE = `a live online class for a small group of owners, about ${WORKSHOP_HOURS} hours, ${WORKSHOP_PRICE_LINE}. you leave w/ a live site + the skill to update it w/ ${AI_TOOLS_COPY}. first up: ${FIRST_AUDIENCE} in ${SERVICE_AREA_COPY}.`;

export const WORKSHOP_IS_NOT = [
  "a course you watch alone + never finish",
  "a promise of a google rank or a mention by chatgpt",
  `a monthly retainer. you pay ${WORKSHOP_PRICE_COPY} once + keep the skill`,
] as const;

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

function WorkshopPage({ steps }: { steps: readonly ProcessStep[] }): ReactElement {
  return (
    <main>
      <JsonLd data={pageGraph(breadcrumbLd([{ name: WORKSHOP_NAME, route: WORKSHOP_ROUTE }]))} />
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
      <div className={`${WIDTH} pb-28`}>
        <ListForm />
      </div>
    </main>
  );
}

export function makeWorkshop(steps: readonly ProcessStep[]): () => ReactElement {
  return function BoundWorkshop(): ReactElement {
    return <WorkshopPage steps={steps} />;
  };
}
