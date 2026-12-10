import type { ReactElement } from "react";

import {
  CHECK_FIELD,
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
import { CONTACT_EMAIL, DATE_NOT_SET_LINE, LIST_ANCHOR, PRIVACY_ROUTE, WORKSHOP_NAME, WORKSHOP_PRICE_LINE } from "../site";
import { Arrow, GridFrame, LeadRow, Row } from "./grid";

export const TURNSTILE_THEME = "light";
export const LIST_FORM_TITLE = "Get on the list";
export const LIST_FORM_LEDE = `The workshop is ${WORKSHOP_PRICE_LINE}. ${DATE_NOT_SET_LINE} Being on the list costs nothing, and you can still say no.`;
export const LIST_SUBMIT_LABEL = "Put me on the list";
export const LIST_NAME_LABEL = "Your name";
export const LIST_EMAIL_LABEL = "Your email";
export const LIST_WEBSITE_LABEL = "Your website now, if you have one";
export const LIST_NOTE_LABEL = "Your trade and what you want your site to do";
export const LIST_OPTIONAL = "optional";
export const LIST_SENT_TITLE = "You're on the list";
export const LIST_SENT_HEADLINE = "I'll email you when the first workshop has a date.";
export const LIST_NEXT_TITLE = "What happens next";
export const LIST_NEXT_STEPS = [
  "You're on the list for the first workshop.",
  "I email you the date before I post it anywhere.",
  `You decide then: ${WORKSHOP_PRICE_LINE}. Being on the list costs nothing.`,
  "Want off the list? Reply to any email and say so.",
] as const;
export const CHECK_EMAIL_FALLBACK = "Rather email? Write me at";
export const LIST_SENT_QUESTIONS = "Questions before then? Email me at";
export const LIST_SENT_BACK = "Back to the home page";
export const LIST_SENT_QUESTIONS_LABEL = "Questions";

const MAILTO = `mailto:${CONTACT_EMAIL}`;

function Optional(): ReactElement {
  return <span className="sheet-optional">{` (${LIST_OPTIONAL})`}</span>;
}

export function ListForm(): ReactElement {
  return (
    <Row id={LIST_ANCHOR} label={LIST_FORM_TITLE} labelId="list-title">
      <p>{LIST_FORM_LEDE}</p>
      <form action={CHECK_ROUTE} className="sheet-form" method="post">
        <label>
          {LIST_NAME_LABEL}
          <input autoComplete="name" maxLength={CHECK_LIMIT.name} name={CHECK_FIELD.name} required type="text" />
        </label>
        <label>
          {LIST_EMAIL_LABEL}
          <input autoComplete="email" maxLength={CHECK_LIMIT.email} name={CHECK_FIELD.email} required type="email" />
        </label>
        <label>
          <span>
            {LIST_WEBSITE_LABEL}
            <Optional />
          </span>
          <input autoComplete="url" inputMode="url" maxLength={CHECK_LIMIT.website} name={CHECK_FIELD.website} placeholder="yourbusiness.com" type="text" />
        </label>
        <label>
          <span>
            {LIST_NOTE_LABEL}
            <Optional />
          </span>
          <textarea
            maxLength={CHECK_LIMIT.message}
            name={CHECK_FIELD.message}
            placeholder="HVAC in Tustin. I want to change my hours and photos myself."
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
        <div
          className="cf-turnstile"
          data-action={TURNSTILE_ACTION}
          data-appearance={TURNSTILE_APPEARANCE}
          data-sitekey={TURNSTILE_SITEKEY}
          data-theme={TURNSTILE_THEME}
        />
        <button className="sheet-submit" type="submit">
          <span>{LIST_SUBMIT_LABEL}</span>
          <Arrow />
        </button>
        <p className="sheet-small">
          {CHECK_EMAIL_FALLBACK} <a href={MAILTO}>{CONTACT_EMAIL}</a>. {CHECK_PRIVACY_LINE} <a href={PRIVACY_ROUTE}>{CHECK_PRIVACY_LINK}</a>.
        </p>
      </form>
    </Row>
  );
}

function CheckSent(): ReactElement {
  return (
    <GridFrame current={null}>
      <main>
        <LeadRow name={[`${LIST_SENT_TITLE}.`]} note={WORKSHOP_NAME}>
          <p className="sheet-lede">{LIST_SENT_HEADLINE}</p>
        </LeadRow>
        <Row label={LIST_NEXT_TITLE} labelId="next-title">
          <ol className="sheet-lines">
            {LIST_NEXT_STEPS.map((step, index) => (
              <li key={step}>
                <span className="sheet-num">{index + 1}</span> {step}
              </li>
            ))}
          </ol>
        </Row>
        <Row label={LIST_SENT_QUESTIONS_LABEL}>
          <p>
            {LIST_SENT_QUESTIONS} <a href={MAILTO}>{CONTACT_EMAIL}</a>.
          </p>
          <p>
            <a className="sheet-go" href="/">
              {LIST_SENT_BACK}
            </a>
          </p>
        </Row>
      </main>
    </GridFrame>
  );
}

export function makeCheckSent(): () => ReactElement {
  return CheckSent;
}
