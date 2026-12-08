import type { ReactElement, ReactNode } from "react";

import { PRIVACY_ROUTE, SITE_NAME_PROPER } from "../site";

export const PRIVACY_LINK_LABEL = "Privacy";

export function OctavoFrame({ aside, linkHome, children }: { aside: ReactNode; linkHome: boolean; children: ReactNode }): ReactElement {
  return (
    <div className="octavo">
      <header className="octavo-head">
        {linkHome ? <a href="/">{SITE_NAME_PROPER}</a> : <span>{SITE_NAME_PROPER}</span>}
        <span>{aside}</span>
      </header>
      {children}
      <footer className="octavo-foot">
        <a href={PRIVACY_ROUTE}>{PRIVACY_LINK_LABEL}</a>
      </footer>
    </div>
  );
}
