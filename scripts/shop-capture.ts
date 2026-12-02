import { mkdir } from "node:fs/promises";
import path from "node:path";

import { chromium, devices } from "playwright-core";

import { SHOP_ASSET_SOURCE_DIR } from "../src/shops";

const PHONE = devices["iPhone 13"];
const JPEG_QUALITY = 70;
const LOAD_TIMEOUT_MS = 30_000;
const SETTLE_MS = 1_500;
const TEXT_BACK_CUE = /(text us|text now|send us a text|sms|text-back|we'll text)/i;
const BOOKING_CUE = /(book online|schedule (?:online|service|now)|request (?:service|a quote|an estimate)|get a (?:free )?(?:quote|estimate))/i;

const [rawUrl, slug] = process.argv.slice(2);
if (rawUrl === undefined || slug === undefined) {
  console.error("usage: bun scripts/shop-capture.ts <url> <slug>");
  process.exit(2);
}

const url = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
const outDir = path.resolve(import.meta.dir, "..", SHOP_ASSET_SOURCE_DIR);
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
try {
  const context = await browser.newContext({ ...PHONE });
  const page = await context.newPage();
  let bytes = 0;
  page.on("response", async (response) => {
    const length = Number(response.headers()["content-length"] ?? 0);
    bytes += Number.isFinite(length) ? length : 0;
  });
  const started = performance.now();
  const response = await page.goto(url, { waitUntil: "load", timeout: LOAD_TIMEOUT_MS });
  const loadMs = Math.round(performance.now() - started);
  await page.waitForTimeout(SETTLE_MS);

  const viewportHeight = PHONE.viewport.height;
  const facts = await page.evaluate((fold) => {
    const visible = (element: Element) => {
      const box = element.getBoundingClientRect();
      return box.width > 0 && box.height > 0 && box.top < fold;
    };
    const telLinks = [...document.querySelectorAll('a[href^="tel:"]')];
    const forms = [...document.querySelectorAll("form")].filter((form) => form.querySelector("input, textarea"));
    return {
      title: document.title,
      hasViewportMeta: document.querySelector('meta[name="viewport"]') !== null,
      tapToCallTotal: telLinks.length,
      tapToCallAboveFold: telLinks.filter(visible).length,
      formsTotal: forms.length,
      formAboveFold: forms.some(visible),
      bodyText: document.body.innerText.slice(0, 20000),
      horizontalScroll: document.documentElement.scrollWidth > window.innerWidth + 2,
    };
  }, viewportHeight);

  const widgetCtas: string[] = [];
  for (const frame of page.frames()) {
    const labels = await frame
      .locator("a, button, [role=button]")
      .filter({ hasText: /text us|chat|message us|book|schedule|quote|estimate|call/i })
      .allInnerTexts()
      .catch(() => [] as string[]);
    widgetCtas.push(...labels.map((label) => label.trim()).filter(Boolean));
  }

  const homeShot = `${slug}-home.jpg`;
  await page.screenshot({ path: path.join(outDir, homeShot), type: "jpeg", quality: JPEG_QUALITY });

  console.log(
    JSON.stringify(
      {
        url: page.url(),
        status: response?.status() ?? null,
        loadMs,
        transferKb: Math.round(bytes / 1024),
        title: facts.title,
        hasViewportMeta: facts.hasViewportMeta,
        horizontalScroll: facts.horizontalScroll,
        tapToCallTotal: facts.tapToCallTotal,
        tapToCallAboveFold: facts.tapToCallAboveFold,
        formsTotal: facts.formsTotal,
        formAboveFold: facts.formAboveFold,
        textBackCue: TEXT_BACK_CUE.test(facts.bodyText),
        bookingCue: (facts.bodyText.match(BOOKING_CUE) ?? [null])[0],
        ctasInAllFrames: [...new Set(widgetCtas)].slice(0, 20),
        shots: [homeShot],
      },
      null,
      1,
    ),
  );
} finally {
  await browser.close();
}
