import path from "node:path";
import { fileURLToPath } from "node:url";

import { runPipeline } from "@lesto/content-core/build";

import config, {
  type ArticleFrontmatter,
  type DemoFrontmatter,
  type ExperienceFrontmatter,
  type FaqFrontmatter,
  type RoleFrontmatter,
  type PlanFrontmatter,
  type ProcessStepFrontmatter,
} from "../lesto.content";
import { ARTICLES_ROUTE } from "./site";

const SITE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

interface RawBase {
  readonly collection: string;
  readonly file: { readonly pathSegments: readonly string[] };
  readonly rendered?: { readonly html: string };
}

type RawProcessStep = RawBase & ProcessStepFrontmatter;
type RawPlan = RawBase & PlanFrontmatter;
type RawFaq = RawBase & FaqFrontmatter;
type RawExperience = RawBase & ExperienceFrontmatter;
type RawArticle = RawBase & ArticleFrontmatter;

export interface Plan {
  readonly slug: string;
  readonly name: string;
  readonly price: number | undefined;
  readonly label: string;
  readonly summary: string;
  readonly features: readonly string[];
  readonly cta: string;
  readonly featured: boolean;
  readonly order: number;
}

export interface FaqItem {
  readonly slug: string;
  readonly question: string;
  readonly order: number;
  readonly html: string;
}

export interface ProcessStep {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly step: number;
  readonly html: string;
}

async function loadEntries(): Promise<RawBase[]> {
  const result = await runPipeline({ cwd: SITE_ROOT, config, skipWrite: true });
  return result.entries as unknown as RawBase[];
}

function slugOf(entry: RawBase): string {
  return entry.file.pathSegments.join("/");
}

export async function loadProcess(): Promise<ProcessStep[]> {
  const entries = await loadEntries();
  return entries
    .filter((entry): entry is RawProcessStep => entry.collection === "process")
    .map((entry) => ({
      slug: slugOf(entry),
      title: entry.title,
      summary: entry.summary,
      step: entry.step,
      html: entry.rendered?.html ?? "",
    }))
    .toSorted((a, b) => a.step - b.step);
}

export async function loadPlans(): Promise<Plan[]> {
  const entries = await loadEntries();
  return entries
    .filter((entry): entry is RawPlan => entry.collection === "plans")
    .map((entry) => ({
      slug: slugOf(entry),
      name: entry.name,
      price: entry.price,
      label: entry.label,
      summary: entry.summary,
      features: entry.features,
      cta: entry.cta,
      featured: entry.featured,
      order: entry.order,
    }))
    .toSorted((a, b) => a.order - b.order);
}

export type Demo = DemoFrontmatter;
export type Role = RoleFrontmatter;

export interface Experience {
  readonly slug: string;
  readonly company: string;
  readonly url: string | undefined;
  readonly description: string;
  readonly role: string | undefined;
  readonly period: string | undefined;
  readonly current: boolean;
  readonly compact: boolean;
  readonly order: number;
  readonly roles: readonly Role[];
  readonly demos: readonly Demo[];
  readonly html: string;
}

export async function loadExperience(): Promise<Experience[]> {
  const entries = await loadEntries();
  return entries
    .filter((entry): entry is RawExperience => entry.collection === "experience")
    .map((entry) => ({
      slug: slugOf(entry),
      company: entry.company,
      url: entry.url,
      description: entry.description,
      role: entry.role,
      period: entry.period,
      current: entry.current,
      compact: entry.compact,
      order: entry.order,
      roles: entry.roles,
      demos: entry.demos,
      html: entry.rendered?.html ?? "",
    }))
    .toSorted((a, b) => a.order - b.order);
}

const WORDS_PER_MINUTE = 220;
export { ARTICLES_ROUTE };

export interface Article {
  readonly route: string;
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly published: string;
  readonly updated: string | undefined;
  readonly tags: readonly string[];
  readonly draft: boolean;
  readonly minutes: number;
  readonly html: string;
}

function readingMinutes(html: string): number {
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

function isoDay(value: Date | string): string {
  return new Date(value).toISOString().slice(0, 10);
}

function isTemplate(entry: RawBase): boolean {
  return entry.file.pathSegments.at(-1)?.startsWith("_") === true;
}

export async function loadAllArticles(): Promise<Article[]> {
  const entries = await loadEntries();
  return entries
    .filter((entry): entry is RawArticle => entry.collection === "articles")
    .filter((entry) => !isTemplate(entry))
    .map((entry) => {
      const slug = slugOf(entry);
      const html = entry.rendered?.html ?? "";
      return {
        route: `${ARTICLES_ROUTE}/${slug}`,
        slug,
        title: entry.title,
        summary: entry.summary,
        published: isoDay(entry.published),
        updated: entry.updated === undefined ? undefined : isoDay(entry.updated),
        tags: entry.tags,
        draft: entry.draft,
        minutes: readingMinutes(html),
        html,
      };
    })
    .toSorted((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title));
}

export async function loadArticles(includeDrafts: boolean): Promise<Article[]> {
  return (await loadAllArticles()).filter((article) => includeDrafts || !article.draft);
}

export async function loadFaq(): Promise<FaqItem[]> {
  const entries = await loadEntries();
  return entries
    .filter((entry): entry is RawFaq => entry.collection === "faq")
    .map((entry) => ({ slug: slugOf(entry), question: entry.question, order: entry.order, html: entry.rendered?.html ?? "" }))
    .toSorted((a, b) => a.order - b.order);
}
