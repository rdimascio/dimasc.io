import type { CSSProperties, ReactElement } from "react";

import { ARTICLES_ROUTE, type Article, type CaseStudy, type FaqItem, type Plan, type ProcessStep } from "../content";
import { BRAND_LOGOS, logoSrc, opticalScale } from "../logos";
import { AI_TOOLS_COPY, DATE_NOT_SET_LINE, howHref, LIST_CTA, listHref, SERVICE_AREA_COPY, WORKSHOP_PRICE_LINE, WORKSHOP_ROUTE } from "../site";
import { homeGraph } from "../structured-data";
import { WORK_ROUTE } from "../work";
import { ArrowLink, Eyebrow, SectionHead, WIDTH } from "./layout";
import { ArticleList } from "./articles";
import { JsonLd } from "./json-ld";
import { ProcessRows } from "./workshop";
import { CaseStudyGrid, RequestNote } from "./work";

export const SINCE_YEAR = 2017;
export const HERO_LEAD = "a website is not software engineering.";
export const HERO_TURN = "you can run yours";
export const LEAVE_WITH = [
  "a live site, on accounts in your name.",
  `changes made by asking ${AI_TOOLS_COPY}.`,
  "no developer on retainer to change your hours.",
] as const;
export const NOT_SET_LINE = DATE_NOT_SET_LINE;
export const HOW_LINK_LABEL = "how the workshop works";
export const WORKSHOP_SECTION_ID = "workshop";

export const BARRIERS = [
  { title: "the words", body: "hosting, dns, deploy. each one is a small step w/ a big name." },
  { title: "the fear", body: "it feels like one wrong click breaks it all. once you've made a change w/ help next to you, it's just a task." },
  { title: "the bill", body: "a monthly retainer for edits an ai subscription can make for you." },
] as const;

const HOME_ARTICLE_COUNT = 3;

function sectionIndex(position: number): string {
  return `(${String(position).padStart(2, "0")})`;
}

function PlanPrice({ plan }: { plan: Plan }): ReactElement {
  if (plan.price === undefined) return <p className="mt-6 mb-0 font-mono text-[0.8rem] tracking-[0.04em] text-accent">{plan.label}</p>;
  return (
    <p className="mt-6 mb-0 flex items-baseline gap-2">
      <span className="text-[clamp(2.8rem,4.6vw,3.8rem)] leading-none tracking-[-0.055em] font-medium">{`$${plan.price}`}</span>
      <span className="text-muted">{plan.label}</span>
    </p>
  );
}

export function PlanCard({ plan }: { plan: Plan }): ReactElement {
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

export const LOGO_COPIES_PER_TRACK = 4;

function LogoStrip(): ReactElement {
  const copies = Array.from({ length: LOGO_COPIES_PER_TRACK }, (_, copy) => copy);
  const track = (hidden: boolean): ReactElement => (
    <ul className="marquee-track m-0 p-0 list-none" aria-hidden={hidden ? "true" : undefined}>
      {copies.flatMap((copy) =>
        BRAND_LOGOS.map((logo) => {
          const isRepeat = hidden || copy > 0;
          return (
            <li
              aria-hidden={!hidden && isRepeat ? "true" : undefined}
              className={`flex items-center px-5 sm:px-10${copy > 0 ? " marquee-repeat" : ""}`}
              key={`${copy}-${logo.slug}`}
            >
              <span
                aria-label={isRepeat ? undefined : logo.name}
                className="brand-logo"
                role={isRepeat ? undefined : "img"}
                style={{ "--logo": `url(${logoSrc(logo)})`, "--logo-scale": opticalScale(logo), aspectRatio: logo.ratio } as CSSProperties}
              />
            </li>
          );
        }),
      )}
    </ul>
  );
  return (
    <section aria-label="companies + clients i've built for" className="logo-strip border-t border-line overflow-hidden py-5 sm:py-6">
      <div className="marquee">
        {track(false)}
        {track(true)}
      </div>
    </section>
  );
}

function Hero(): ReactElement {
  return (
    <section className="hero flex flex-col">
      <div className={`${WIDTH} w-full flex-1 flex flex-col justify-center pt-8 sm:pt-12 pb-8 sm:pb-12`}>
        <Eyebrow>{`for small business owners in ${SERVICE_AREA_COPY}`}</Eyebrow>
        <h1 className="mt-6 sm:mt-8 mb-0 font-semibold leading-[0.98] tracking-[-0.055em] text-[clamp(2.6rem,7vw,7.4rem)] max-w-[14ch] md:max-w-[17ch] [text-wrap:balance]">
          <span className="hero-line">
            <span>
              {`${HERO_LEAD} `}
              <span className="serif font-normal tracking-[-0.02em] text-muted">{HERO_TURN}</span>
              <span className="text-accent-bright">.</span>
            </span>
          </span>
        </h1>
        <div className="mt-8 sm:mt-12 grid gap-7 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="m-0 mb-3 text-[0.98rem] sm:text-[1.08rem] text-ink">{`a live 2-hour workshop, ${WORKSHOP_PRICE_LINE}. you leave w/:`}</p>
            <ul className="m-0 p-0 list-none flex flex-col gap-1.5 text-[0.98rem] sm:text-[1.08rem] leading-snug text-muted">
              {LEAVE_WITH.map((line) => (
                <li className="flex gap-2.5" key={line}>
                  <span className="text-accent" aria-hidden="true">
                    ✓
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-5 flex flex-wrap items-center gap-x-5 gap-y-2 md:justify-end">
            <ArrowLink href={listHref()} tone="accent">
              {LIST_CTA}
            </ArrowLink>
            <a className="link-underline inline-block py-2 text-muted hover:text-ink" href={howHref()}>
              {HOW_LINK_LABEL}
            </a>
          </div>
        </div>
      </div>
      <LogoStrip />
    </section>
  );
}

function Barrier(): ReactElement {
  return (
    <section className={`${WIDTH} py-24 sm:py-32`}>
      <SectionHead
        index={sectionIndex(1)}
        label="the real problem"
        title={
          <>
            the barrier is jargon + fear. <span className="serif text-muted">not skill.</span>
          </>
        }
      />
      <ol className="m-0 p-0 list-none grid gap-x-10 md:grid-cols-3">
        {BARRIERS.map((barrier) => (
          <li className="reveal border-t border-line py-8" key={barrier.title}>
            <h3 className="m-0 text-[clamp(1.6rem,2.6vw,2.2rem)] leading-none tracking-[-0.045em] font-medium">{barrier.title}</h3>
            <p className="m-0 mt-3 text-muted">{barrier.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function HowItWorks({ steps }: { steps: readonly ProcessStep[] }): ReactElement {
  return (
    <section className={`${WIDTH} pb-24 sm:pb-32 scroll-mt-16`} id="how-it-works">
      <SectionHead
        aside={
          <a className="link-underline inline-block py-2 text-ink" href={WORKSHOP_ROUTE}>
            the full rundown
          </a>
        }
        index={sectionIndex(2)}
        label={HOW_LINK_LABEL}
        title={
          <>
            about 2 hours. <span className="serif">one live site.</span>
          </>
        }
      />
      <ProcessRows steps={steps} />
    </section>
  );
}

function Offer({ plans }: { plans: readonly Plan[] }): ReactElement {
  return (
    <section className={`${WIDTH} pb-24 sm:pb-32 scroll-mt-16`} id={WORKSHOP_SECTION_ID}>
      <SectionHead
        index={sectionIndex(3)}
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
      <p className="mt-10 mb-0 text-center text-ink">{NOT_SET_LINE}</p>
    </section>
  );
}

function Work({ studies }: { studies: readonly CaseStudy[] }): ReactElement | null {
  if (studies.length === 0) return null;
  return (
    <section className="night scroll-mt-16" id="work">
      <div className={`${WIDTH} py-24 sm:py-32`}>
        <SectionHead
          aside={
            <a className="link-underline inline-block py-2 text-ink" href={WORK_ROUTE}>
              all past work
            </a>
          }
          index={sectionIndex(4)}
          label="past work"
          title={
            <>
              sites i've <span className="serif text-accent">worked on.</span>
            </>
          }
        />
        <CaseStudyGrid compact studies={studies} />
        <RequestNote />
      </div>
    </section>
  );
}

function LatestArticles({ articles }: { articles: readonly Article[] }): ReactElement | null {
  if (articles.length === 0) return null;
  return (
    <section className={`${WIDTH} pb-24 sm:pb-32`}>
      <SectionHead
        aside={
          <a className="link-underline inline-block py-2 text-ink" href={ARTICLES_ROUTE}>
            all articles
          </a>
        }
        label="articles"
        title="free how-tos."
      />
      <ArticleList articles={articles.slice(0, HOME_ARTICLE_COUNT)} />
    </section>
  );
}

function Faq({ faq, index }: { faq: readonly FaqItem[]; index: string }): ReactElement {
  return (
    <section className={`${WIDTH} py-24 sm:py-32`}>
      <SectionHead index={index} label="questions" title="stuff people ask." />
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

export interface HomeContent {
  readonly studies: readonly CaseStudy[];
  readonly plans: readonly Plan[];
  readonly steps: readonly ProcessStep[];
  readonly faq: readonly FaqItem[];
  readonly articles: readonly Article[];
}

export function Home({ studies, plans, steps, faq, articles }: HomeContent): ReactElement {
  return (
    <main>
      <JsonLd data={homeGraph(plans, faq)} />
      <Hero />
      <Barrier />
      <HowItWorks steps={steps} />
      <Offer plans={plans} />
      <Work studies={studies} />
      <LatestArticles articles={articles} />
      <Faq faq={faq} index={sectionIndex(5)} />
    </main>
  );
}

export function makeHome(content: HomeContent): () => ReactElement {
  return function BoundHome(): ReactElement {
    return <Home {...content} />;
  };
}
