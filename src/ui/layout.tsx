import type { ReactElement, ReactNode } from "react";

import { CONTACT_EMAIL, GITHUB_URL, PRIVACY_ROUTE, SITE_NAME, SITE_NAME_PROPER } from "../site";
import { PixelWordmark } from "./pixel-wordmark";
import { Signature } from "./signature";

export const WIDTH = "max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10";

export function Eyebrow({ children }: { children: ReactNode }): ReactElement {
  return (
    <p className="m-0 font-mono text-[0.72rem] tracking-[0.04em] text-muted flex items-center gap-2">
      <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent-bright" aria-hidden="true" />
      {children}
    </p>
  );
}

function FooterSignoff(): ReactElement {
  return (
    <>
      <div className="mt-14 sm:mt-20">
        <PixelWordmark label={SITE_NAME_PROPER} word="dimascio." />
      </div>
      <div className={`${WIDTH} pt-6 pb-8`}>
        <div className="flex flex-wrap justify-between gap-3 text-[0.82rem] text-muted font-mono tracking-[0.06em]">
          <span>© {SITE_NAME}</span>
          <span>dimasc.io</span>
        </div>
      </div>
    </>
  );
}

const FOCUS_FOOTER_LINKS = [
  { label: "github", href: GITHUB_URL },
  { label: "email", href: `mailto:${CONTACT_EMAIL}` },
  { label: "privacy", href: PRIVACY_ROUTE },
] as const;

function FocusFooter(): ReactElement {
  return (
    <footer className="night">
      <div className={`${WIDTH} pt-10`}>
        <ul className="m-0 p-0 border-t border-line pt-8 list-none flex flex-wrap gap-x-8 gap-y-1">
          {FOCUS_FOOTER_LINKS.map((link) => (
            <li key={link.label}>
              <a className="link-underline inline-block py-2 text-ink" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <FooterSignoff />
    </footer>
  );
}

export function FocusLayout({ children }: { children: ReactNode }): ReactElement {
  return (
    <>
      <a className="skip-link" href="#main">
        skip to content
      </a>
      <header className="border-b border-[color-mix(in_srgb,var(--line)_70%,transparent)]">
        <div className={`${WIDTH} flex items-center h-16`}>
          <a className="group -my-1 py-1 text-ink" href="/">
            <Signature className="w-[96px] sm:w-[118px] transition-transform duration-500 group-hover:-rotate-2" />
          </a>
        </div>
      </header>
      <div id="main">{children}</div>
      <FocusFooter />
    </>
  );
}

export const PAGE = `${WIDTH} pt-16 sm:pt-24`;
export const HEADING =
  "m-0 text-[clamp(2.8rem,8vw,7rem)] leading-[0.92] tracking-[-0.055em] font-medium max-w-[14ch] [text-wrap:balance]";
export const LEDE = "m-0 text-muted text-[clamp(1.1rem,1.6vw,1.3rem)] leading-relaxed max-w-[38rem]";
