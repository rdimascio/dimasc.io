import type { ReactElement, ReactNode } from "react";

import { CALL_BOOKING_HOST, CONTACT_EMAIL, PRIVACY_ROUTE, SITE_HOST } from "../site";
import { breadcrumbLd, pageGraph } from "../structured-data";
import { GridFrame, LeadRow, Row } from "./grid";
import { JsonLd } from "./json-ld";

export const PRIVACY_TITLE = "Privacy";
export const PRIVACY_PAGE_NAME = [`${PRIVACY_TITLE}.`] as const;
export const PRIVACY_LEDE = "Short version: I keep what you send me through the workshop list form, and not much else.";
export const PRIVACY_DESCRIPTION = "What the workshop list form collects, where it goes, how Google ad clicks are measured and how to get your info deleted.";

export const NO_SCRIPTS_LINE = "No analytics scripts, no ad tracking scripts and no ad cookies. The site doesn't set any cookies of its own.";
export const SERVER_COUNTING_LINE = "I count page views, form use and clicks on the booking link on the server, with no cookies and no personal data.";

interface PrivacySection {
  readonly title: string;
  readonly body: ReactNode;
}

const EMAIL_LINK = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

export const PRIVACY_SECTIONS: readonly PrivacySection[] = [
  {
    title: "What the form collects",
    body: (
      <>
        Your name, your email, your website if you add it and your note. I also keep which page you sent it from, any utm tags in the link you came in on, and the
        time you sent it.
      </>
    ),
  },
  {
    title: "Where it goes",
    body: <>It's stored on Cloudflare, which runs this site, and emailed to me. I use it to email you about the workshop and reply to you. I don't sell it.</>,
  },
  {
    title: "Booking a call",
    body: (
      <>
        The free call is booked on {CALL_BOOKING_HOST}, a calendar tool I use, not on this site. What you type there (your name, your email and your answers) goes
        to that tool and onto my Google calendar, so I can send you the invite.
      </>
    ),
  },
  {
    title: "Google Ads",
    body: (
      <>
        If you got here by clicking one of my Google ads, Google adds a click id to the link. I keep that id and roughly when you clicked. I may report it back to
        Google Ads so I can see which ads lead to real requests. I don't send your name, email or note to Google.
      </>
    ),
  },
  {
    title: "No tracking scripts",
    body: (
      <>
        {NO_SCRIPTS_LINE} {SERVER_COUNTING_LINE}
      </>
    ),
  },
  {
    title: "Bot checks",
    body: (
      <>
        The form uses Cloudflare Turnstile to check you're a person and not a bot. It's the only script on the site, and it only loads on the form page (the
        workshop).
      </>
    ),
  },
  {
    title: "Getting it deleted",
    body: <>Want to see what I have, or want it deleted? Email me at {EMAIL_LINK} and I'll take care of it.</>,
  },
];

function PrivacyPage(): ReactElement {
  return (
    <GridFrame current={null}>
      <JsonLd data={pageGraph(breadcrumbLd([{ name: PRIVACY_TITLE, route: PRIVACY_ROUTE }]))} />
      <main>
        <LeadRow name={PRIVACY_PAGE_NAME} note={SITE_HOST}>
          <p className="sheet-lede">{PRIVACY_LEDE}</p>
        </LeadRow>
        {PRIVACY_SECTIONS.map((section) => (
          <Row key={section.title} label={section.title}>
            <p>{section.body}</p>
          </Row>
        ))}
      </main>
    </GridFrame>
  );
}

export function makePrivacy(): () => ReactElement {
  return PrivacyPage;
}
