import path from "node:path";

import { chromium } from "playwright-core";

import { loadShopAudits, SHOP_OG_HEIGHT, SHOP_OG_WIDTH, shopOgImage } from "../src/shops";

const ROOT = path.resolve(import.meta.dir, "..");
const SCALE = 1;
const MAX_BYTES = 300_000;

function escapeHtml(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function cardHtml(business: string, headline: string): string {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    html,body{margin:0;width:${SHOP_OG_WIDTH}px;height:${SHOP_OG_HEIGHT}px;background:#141311;color:#f3f0ea;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif}
    .wrap{box-sizing:border-box;height:100%;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between}
    .tag{font:500 26px ui-monospace,Menlo,monospace;color:#b9b2a6;letter-spacing:.02em}
    .tag b{display:inline-block;width:14px;height:14px;border-radius:50%;background:#ff6a3d;margin-right:14px;vertical-align:middle}
    h1{margin:0;font-size:96px;line-height:1;letter-spacing:-.04em;font-weight:700}
    p{margin:28px 0 0;font-size:46px;line-height:1.15;letter-spacing:-.02em;color:#e8e2d8;max-width:980px}
    .foot{font-size:26px;color:#b9b2a6}
  </style></head><body><div class="wrap">
    <div class="tag"><b></b>made for ${escapeHtml(business)}</div>
    <div><h1>${escapeHtml(business)}</h1><p>${escapeHtml(headline)}</p></div>
    <div class="foot">ryan dimascio · dimasc.io</div>
  </div></body></html>`;
}

const audits = await loadShopAudits(path.join(ROOT, "content/for"));
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: SHOP_OG_WIDTH, height: SHOP_OG_HEIGHT }, deviceScaleFactor: SCALE });
  for (const audit of audits) {
    const image = shopOgImage(audit);
    const output = path.join(ROOT, image.source);
    await page.setContent(cardHtml(audit.business, audit.headline));
    await page.screenshot({ path: output, type: "png" });
    const bytes = Bun.file(output).size;
    if (bytes > MAX_BYTES) throw new Error(`${image.source} is ${bytes} bytes, over ${MAX_BYTES}`);
    console.log(`wrote ${image.source} (${bytes} bytes)`);
  }
} finally {
  await browser.close();
}
