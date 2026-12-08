import type { ReactElement } from "react";

import { type ShopAudit, type ShopFinding, shopShotSrc } from "../shops";
import { listHref, PRICED_LIST_CTA, WORKSHOP_HOURS, WORKSHOP_PRICE_LINE } from "../site";
import { Eyebrow, FocusLayout, HEADING, LEDE, PAGE, WIDTH } from "./layout";

export const SHOP_SHOT_WIDTH = 390;
export const SHOP_SHOT_HEIGHT = 844;
export const SHOP_YES_LINE = "want to make these changes yourself?";
export const SHOP_YES_NEXT = `i teach owners to run their own site w/ chatgpt or claude. it's a live workshop, about ${WORKSHOP_HOURS} hours, ${WORKSHOP_PRICE_LINE}. you leave w/ a site you can update by asking.`;
export const SHOP_CTA_LABEL = PRICED_LIST_CTA;
export const SHOP_REPLY_LINE = "or just reply to my email w/ any question.";
export const SHOP_FIX_LABEL = "what you'd change yourself: ";
export const SHOP_PLAN_EYEBROW = "in the workshop";
export const SHOP_PLAN_TITLE = "what you'd do, in order";

export function shopTitle(audit: ShopAudit): string {
  return `${audit.business}: ${audit.headline}`;
}

export function shopDescription(audit: ShopAudit): string {
  return audit.findings.map((finding) => finding.outcome).join(" · ");
}

function Finding({ finding, index }: { finding: ShopFinding; index: number }): ReactElement {
  return (
    <li className="grid gap-8 md:grid-cols-12 border-t border-ink pt-8">
      <div className="md:col-span-7">
        <p className="m-0 font-mono text-[0.72rem] text-muted">{String(index + 1).padStart(2, "0")}</p>
        <h2 className="mt-4 mb-0 text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.05] tracking-[-0.03em] font-medium">{finding.outcome}</h2>
        <p className="mt-6 mb-0 font-medium text-[1.1rem] leading-relaxed">today: {finding.title}</p>
        <p className="mt-3 mb-0 text-[1.1rem] leading-relaxed">{finding.what}</p>
        <p className="mt-4 mb-0 text-muted text-[1.05rem] leading-relaxed">{finding.why}</p>
        <p className="mt-6 mb-0 text-[1.05rem] leading-relaxed">
          <span className="font-medium">{SHOP_FIX_LABEL}</span>
          {finding.fix}
        </p>
      </div>
      {finding.shot === undefined ? null : (
        <figure className="md:col-span-5 m-0">
          <img
            alt={finding.shotAlt}
            className="w-full max-w-[19.5rem] h-auto rounded-[1.4rem] border border-line"
            decoding="async"
            height={SHOP_SHOT_HEIGHT}
            loading={index === 0 ? "eager" : "lazy"}
            src={shopShotSrc(finding.shot)}
            width={SHOP_SHOT_WIDTH}
          />
        </figure>
      )}
    </li>
  );
}

function ShopPage({ audit }: { audit: ShopAudit }): ReactElement {
  const hello = audit.greeting === undefined ? "hey" : `hey ${audit.greeting}`;
  return (
    <main>
      <div className={PAGE}>
        <Eyebrow>made for {audit.business}</Eyebrow>
        <h1 className={`${HEADING} mt-8 max-w-[20ch]`}>{audit.business}</h1>
        <p className="mt-6 mb-0 text-[clamp(1.5rem,3vw,2.4rem)] leading-[1.1] tracking-[-0.03em] max-w-[26ch]">{audit.headline}</p>
        <p className={`${LEDE} mt-10`}>
          {hello}, i'm ryan, a software engineer here in orange county. on {audit.checkedOn} i looked you up the way a customer with an
          emergency would, on google and chatgpt, and wrote down what they'd see.
        </p>
      </div>
      <section aria-label="what i found" className={`${WIDTH} pt-20 pb-8`}>
        <ol className="m-0 p-0 list-none grid gap-16">
          {audit.findings.map((finding, index) => (
            <Finding finding={finding} index={index} key={finding.title} />
          ))}
        </ol>
      </section>
      <section aria-labelledby="plan-title" className={`${WIDTH} pt-20 pb-8`}>
        <div className="grid gap-10 md:grid-cols-12 border-t border-ink pt-8">
          <div className="md:col-span-5">
            <Eyebrow>{SHOP_PLAN_EYEBROW}</Eyebrow>
            <h2 className="mt-6 mb-0 text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.02] tracking-[-0.035em] font-medium" id="plan-title">
              {SHOP_PLAN_TITLE}
            </h2>
          </div>
          <ol className="md:col-span-7 m-0 pl-5 grid gap-5 text-[1.05rem] leading-relaxed">
            {audit.plan.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>
      <section aria-labelledby="yes-title" className={`${WIDTH} pt-20 pb-28`}>
        <div className="border-t border-ink pt-8 max-w-[40rem]">
          <h2 className="m-0 text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.05] tracking-[-0.03em] font-medium" id="yes-title">
            {SHOP_YES_LINE}
          </h2>
          <p className="mt-6 mb-0 text-muted text-[1.05rem] leading-relaxed">{SHOP_YES_NEXT}</p>
          <p className="mt-8 mb-0">
            <a className="inline-flex items-center rounded-full bg-accent text-on-accent px-7 py-4 font-medium hover:opacity-90" href={listHref()} rel="nofollow">
              {SHOP_CTA_LABEL}
            </a>
          </p>
          <p className="mt-5 mb-0 text-muted text-[1.05rem]">{SHOP_REPLY_LINE}</p>
        </div>
      </section>
    </main>
  );
}

export function makeShopPage(audit: ShopAudit): () => ReactElement {
  return function BoundShopPage(): ReactElement {
    return (
      <FocusLayout>
        <ShopPage audit={audit} />
      </FocusLayout>
    );
  };
}
