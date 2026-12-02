import { readdir } from "node:fs/promises";
import path from "node:path";

import { z } from "zod";

export const SHOP_ROUTE_PREFIX = "/for";
export const SHOP_DATA_DIR = "content/for";
export const SHOP_ASSET_SOURCE_DIR = "assets/for";
export const SHOP_ASSET_DIR = "media/for";
export const SHOP_ROBOTS_HEADER = "X-Robots-Tag: noindex, nofollow";
export const SHOP_MIN_FINDINGS = 1;
export const SHOP_MAX_FINDINGS = 3;

const SLUG_WITH_SUFFIX = /^[a-z0-9]+(?:-[a-z0-9]+)*-[a-z0-9]{4}$/;
const SHOT_FILE = /^[a-z0-9-]+\.(?:jpg|webp)$/;

export const SHOP_OG_WIDTH = 1200;
export const SHOP_OG_HEIGHT = 630;

export const shopFindingSchema = z.object({
  outcome: z.string().min(1),
  title: z.string().min(1),
  what: z.string().min(1),
  why: z.string().min(1),
  fix: z.string().min(1),
  shot: z.string().regex(SHOT_FILE).optional(),
  shotAlt: z.string().min(1).optional(),
});

export const shopAuditSchema = z
  .object({
    slug: z.string().regex(SLUG_WITH_SUFFIX),
    business: z.string().min(1),
    headline: z.string().min(1),
    greeting: z.string().min(1).optional(),
    website: z.string().min(1),
    checkedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    findings: z.array(shopFindingSchema).min(SHOP_MIN_FINDINGS).max(SHOP_MAX_FINDINGS),
    plan: z.array(z.string().min(1)).min(1),
  })
  .refine((audit) => audit.findings.every((finding) => (finding.shot === undefined) === (finding.shotAlt === undefined)), {
    message: "a finding with a screenshot needs alt text, and alt text needs a screenshot",
  });

export type ShopFinding = z.infer<typeof shopFindingSchema>;
export type ShopAudit = z.infer<typeof shopAuditSchema>;

export function shopRoute(slug: string): string {
  return `${SHOP_ROUTE_PREFIX}/${slug}`;
}

export function shopShotSrc(fileName: string): string {
  return `/${SHOP_ASSET_DIR}/${fileName}`;
}

export function shopOgFileName(slug: string): string {
  return `${slug}-og.png`;
}

export function shopOgImage(audit: { slug: string; business: string; headline: string }) {
  const fileName = shopOgFileName(audit.slug);
  return {
    path: shopShotSrc(fileName),
    source: `${SHOP_ASSET_SOURCE_DIR}/${fileName}`,
    width: SHOP_OG_WIDTH,
    height: SHOP_OG_HEIGHT,
    alt: `${audit.business}: ${audit.headline}`,
  };
}

async function listJsonFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir).catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return [] as string[];
    throw error;
  });
  return entries.filter((fileName) => fileName.endsWith(".json"));
}

export async function loadShopAudits(dir: string = SHOP_DATA_DIR): Promise<ShopAudit[]> {
  const files = await listJsonFiles(dir);
  const audits = await Promise.all(
    files.map(async (fileName) => {
      const parsed = shopAuditSchema.safeParse(await Bun.file(path.join(dir, fileName)).json());
      if (!parsed.success) throw new Error(`${dir}/${fileName}: ${parsed.error.message}`);
      if (`${parsed.data.slug}.json` !== fileName) throw new Error(`${dir}/${fileName}: slug must match the file name`);
      return parsed.data;
    }),
  );
  return audits.toSorted((a, b) => a.slug.localeCompare(b.slug));
}
