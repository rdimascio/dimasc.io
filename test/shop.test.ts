import { describe, expect, it } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { type ShopAudit, shopAuditSchema } from "../src/shops";
import { SIGNATURE } from "../src/signature";
import { listHref, PRICED_LIST_CTA, WORKSHOP_PRICE_LINE } from "../src/site";
import { makeShopPage, SHOP_CTA_LABEL, SHOP_FIX_LABEL, SHOP_PLAN_TITLE, SHOP_REPLY_LINE, SHOP_YES_NEXT } from "../src/ui/shop";

const FIXTURE: ShopAudit = shopAuditSchema.parse({
  slug: "fixture-shop-ab12",
  business: "Fixture Heating",
  headline: "two changes you can make this week",
  greeting: "sam",
  website: "fixture.example",
  checkedOn: "2026-12-07",
  findings: [{ outcome: "customers see your hours", title: "no hours", what: "w", why: "y", fix: "ask chatgpt to add your hours" }],
  plan: ["build the site", "add your hours"],
});

function render(): string {
  return renderToStaticMarkup(createElement(makeShopPage(FIXTURE))).replaceAll("&#x27;", "'").replaceAll("&quot;", '"');
}

describe("shop audit page", () => {
  it("frames each fix as a change the owner makes + the plan as workshop steps", () => {
    const html = render();
    expect(html).toContain(SHOP_FIX_LABEL);
    expect(html).toContain(SHOP_PLAN_TITLE);
    for (const gone of ["how i'd fix it", "what you get, in order", "book 15 min", "quick call", "no contract"]) expect(html).not.toContain(gone);
  });

  it("keeps the studio frame on the private pages: a skip link, the signature mark + the pixel wordmark", () => {
    const html = render();
    expect(html).toContain('class="skip-link"');
    expect(html).toContain(`d="${SIGNATURE.d.slice(0, 40)}`);
    expect(html).toMatch(/<svg aria-label="Ryan DiMascio" class="pixel-wordmark[^"]*" role="img" viewBox="0 0 \d+ 7"/);
  });

  it("sends the cta to the workshop list at $97, w/ a reply-to-my-email fallback", () => {
    const html = render();
    expect(SHOP_CTA_LABEL).toBe(PRICED_LIST_CTA);
    expect(html).toContain(`href="${listHref()}"`);
    expect(html).toContain(PRICED_LIST_CTA);
    expect(SHOP_YES_NEXT).toContain(WORKSHOP_PRICE_LINE);
    expect(html).toContain(SHOP_REPLY_LINE);
  });
});
