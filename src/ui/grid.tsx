import type { ReactElement, ReactNode } from "react";

import { ABOUT_ROUTE, HOME_PLACE, PRIVACY_ROUTE, SITE_HOST, SITE_NAME_PROPER, WORKSHOP_ROUTE } from "../site";

export const MAIN_ID = "main";
export const SKIP_LINK_LABEL = "Skip to content";
export const ABOUT_LINK_LABEL = "About";
export const PRIVACY_LINK_LABEL = "Privacy";

const FOOT_LINKS = [
  { label: ABOUT_LINK_LABEL, href: ABOUT_ROUTE },
  { label: PRIVACY_LINK_LABEL, href: PRIVACY_ROUTE },
] as const;
export const HOME_LINK_LABEL = "Home";
export const WORKSHOP_NAV_LABEL = "Workshop";

const NAV = [
  { label: HOME_LINK_LABEL, href: "/" },
  { label: WORKSHOP_NAV_LABEL, href: WORKSHOP_ROUTE },
] as const;

export type GridPage = (typeof NAV)[number]["href"] | null;

export function GridFrame({ current, children }: { current: GridPage; children: ReactNode }): ReactElement {
  return (
    <div className="sheet">
      <a className="skip-link" href={`#${MAIN_ID}`}>
        {SKIP_LINK_LABEL}
      </a>
      <header className="sheet-bar">
        <p className="sheet-note">{SITE_HOST}</p>
        <nav aria-label="Pages" className="sheet-nav">
          {NAV.map((item) => (
            <a aria-current={item.href === current ? "page" : undefined} href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>
      <div id={MAIN_ID}>{children}</div>
      <footer className="sheet-foot sheet-note">
        <p>{`${SITE_NAME_PROPER}, ${HOME_PLACE}`}</p>
        <nav aria-label="Site" className="sheet-foot-links">
          {FOOT_LINKS.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </footer>
    </div>
  );
}

export function LeadRow({ name, note, children }: { name: readonly string[]; note: string; children: ReactNode }): ReactElement {
  return (
    <section className="sheet-row sheet-row-lead">
      <div className="sheet-label">
        <h1 className="sheet-name">
          {name.map((line, index) => (
            <span key={line}>{index === 0 ? line : ` ${line}`}</span>
          ))}
        </h1>
        <p className="sheet-note">{note}</p>
      </div>
      <div className="sheet-body">{children}</div>
    </section>
  );
}

export function Row({ label, id, labelId, children }: { label: string; id?: string; labelId?: string; children: ReactNode }): ReactElement {
  return (
    <section aria-labelledby={labelId} className="sheet-row" id={id}>
      <h2 className="sheet-label sheet-note" id={labelId}>
        {label}
      </h2>
      <div className="sheet-body">{children}</div>
    </section>
  );
}

export function Arrow(): ReactElement {
  return <span aria-hidden="true">→</span>;
}
