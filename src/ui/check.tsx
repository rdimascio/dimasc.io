import type { ReactElement } from "react";

import {
  CHECK_FIELD,
  CHECK_INPUT_CLASS,
  CHECK_LABEL_CLASS,
  CHECK_LIMIT,
  CHECK_PRIVACY_LINE,
  CHECK_PRIVACY_LINK,
  CHECK_ROUTE,
  CLICK_ID_PARAMS,
  TURNSTILE_ACTION,
  TURNSTILE_APPEARANCE,
  TURNSTILE_SCRIPT_SRC,
  TURNSTILE_SITEKEY,
} from "../check";
import { CONTACT_EMAIL, DATE_NOT_SET_LINE, LIST_ANCHOR, LIST_CTA, PRIVACY_ROUTE, WORKSHOP_PRICE_LINE } from "../site";
import { ArrowLink, Eyebrow, HEADING, LEDE, PAGE } from "./layout";

export const LIST_FORM_TITLE = "get on the list";
export const LIST_FORM_LEDE = `the workshop is ${WORKSHOP_PRICE_LINE}. ${DATE_NOT_SET_LINE} being on the list costs nothing, and you can still say no.`;
export const LIST_SUBMIT_LABEL = "put me on the list";
export const LIST_WEBSITE_LABEL = "your website now, if you have one";
export const LIST_NOTE_LABEL = "your trade + what you want your site to do";
export const LIST_SENT_HEADLINE = "you're on the list. i'll email you when the first workshop has a date.";
export const LIST_NEXT_STEPS = [
  "you're on the list for the first workshop",
  "i email you the date before i post it anywhere",
  `you decide then: ${WORKSHOP_PRICE_LINE}. being on the list costs nothing`,
  "want off the list? reply to any email + say so",
] as const;
export const CHECK_EMAIL_FALLBACK = "rather email? write me at";

const HINT = "font-normal text-muted";

function EmailFallback(): ReactElement {
  return (
    <p className="m-0 text-muted">
      {CHECK_EMAIL_FALLBACK}{" "}
      <a className="link-underline text-ink" href={`mailto:${CONTACT_EMAIL}`}>
        {CONTACT_EMAIL}
      </a>
    </p>
  );
}

export function ListForm(): ReactElement {
  return (
    <section className="mt-16 sm:mt-20 max-w-[40rem] scroll-mt-24" id={LIST_ANCHOR} aria-labelledby="list-title">
      <Eyebrow>{LIST_CTA}</Eyebrow>
      <h2 className="mt-6 mb-0 text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.02] tracking-[-0.035em] font-medium" id="list-title">
        {LIST_FORM_TITLE}
      </h2>
      <p className="mt-4 mb-0 text-muted text-[1.05rem]">{LIST_FORM_LEDE}</p>
      <form className="mt-8 grid gap-5" action={CHECK_ROUTE} method="post">
        <label className={CHECK_LABEL_CLASS}>
          your name
          <input className={CHECK_INPUT_CLASS} autoComplete="name" maxLength={CHECK_LIMIT.name} name={CHECK_FIELD.name} required type="text" />
        </label>
        <label className={CHECK_LABEL_CLASS}>
          your email
          <input className={CHECK_INPUT_CLASS} autoComplete="email" maxLength={CHECK_LIMIT.email} name={CHECK_FIELD.email} required type="email" />
        </label>
        <label className={CHECK_LABEL_CLASS}>
          <span>
            {LIST_WEBSITE_LABEL} <span className={HINT}>(optional)</span>
          </span>
          <input
            className={CHECK_INPUT_CLASS}
            autoComplete="url"
            inputMode="url"
            maxLength={CHECK_LIMIT.website}
            name={CHECK_FIELD.website}
            placeholder="yourbusiness.com"
            type="text"
          />
        </label>
        <label className={CHECK_LABEL_CLASS}>
          <span>
            {LIST_NOTE_LABEL} <span className={HINT}>(optional)</span>
          </span>
          <textarea
            className={`${CHECK_INPUT_CLASS} min-h-[7rem]`}
            maxLength={CHECK_LIMIT.message}
            name={CHECK_FIELD.message}
            placeholder="hvac in tustin. i want to change my hours + photos myself."
            rows={4}
          />
        </label>
        <input defaultValue="" name={CHECK_FIELD.source} type="hidden" />
        {CLICK_ID_PARAMS.map((name) => (
          <input defaultValue="" key={name} name={CHECK_FIELD[name]} type="hidden" />
        ))}
        <input defaultValue="" name={CHECK_FIELD.clickedAt} type="hidden" />
        <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
          <label>
            leave this empty
            <input autoComplete="off" name={CHECK_FIELD.trap} tabIndex={-1} type="text" />
          </label>
        </div>
        <script async defer src={TURNSTILE_SCRIPT_SRC} />
        <div className="cf-turnstile" data-action={TURNSTILE_ACTION} data-appearance={TURNSTILE_APPEARANCE} data-sitekey={TURNSTILE_SITEKEY} />
        <div className="flex flex-wrap items-center gap-4">
          <button className="rounded-full bg-accent px-7 py-3 font-medium text-on-accent hover:opacity-90" type="submit">
            {LIST_SUBMIT_LABEL}
          </button>
        </div>
        <EmailFallback />
        <p className="m-0 text-muted text-[0.92rem]">
          {CHECK_PRIVACY_LINE}{" "}
          <a className="link-underline text-ink" href={PRIVACY_ROUTE}>
            {CHECK_PRIVACY_LINK}
          </a>
        </p>
      </form>
    </section>
  );
}

function CheckSent(): ReactElement {
  return (
    <main className={`${PAGE} pb-28`}>
      <Eyebrow>{LIST_CTA}</Eyebrow>
      <h1 className={`${HEADING} mt-8`}>you're on the list.</h1>
      <p className={`${LEDE} mt-8`}>{LIST_SENT_HEADLINE}</p>
      <section className="mt-16 max-w-[44rem]" aria-labelledby="next-title">
        <h2 className="m-0 text-[1.3rem] font-medium" id="next-title">
          what happens next
        </h2>
        <ol className="mt-6 m-0 p-0 list-none border-b border-line">
          {LIST_NEXT_STEPS.map((step, index) => (
            <li className="grid grid-cols-[3rem_minmax(0,1fr)] gap-3 border-t border-line py-4 text-[1.1rem] leading-snug" key={step}>
              <span className="font-mono text-[0.85rem] text-accent pt-1">{String(index + 1).padStart(2, "0")}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>
      <div className="mt-10 grid gap-4">
        <p className="m-0 text-muted">
          questions before then? email me at{" "}
          <a className="link-underline text-ink" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
        <div>
          <ArrowLink href="/" tone="ghost">
            back to the home page
          </ArrowLink>
        </div>
      </div>
    </main>
  );
}

export function makeCheckSent(): () => ReactElement {
  return CheckSent;
}
