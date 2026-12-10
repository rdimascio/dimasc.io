import type { ReactElement } from "react";

import { ARTICLES_ROUTE, type Article } from "../content";
import { CONTACT_EMAIL } from "../site";
import { articleLd, breadcrumbLd, pageGraph } from "../structured-data";
import { GridFrame, LeadRow, Row } from "./grid";
import { JsonLd } from "./json-ld";

export const ARTICLES_TITLE = "Articles";
const ARTICLES_CRUMB = { name: ARTICLES_TITLE, route: ARTICLES_ROUTE } as const;
export const ARTICLES_PAGE_NAME = [`${ARTICLES_TITLE}.`] as const;
export const ARTICLES_NOTE = "Free lessons";
export const ARTICLES_LEDE = "Notes on websites, tools and running a small business online.";
export const ARTICLES_LIST_LABEL = "All articles";
export const ARTICLES_BACK_LABEL = "← Articles";
export const ARTICLE_BODY_LABEL = "The lesson";
export const ARTICLE_QUESTIONS_LABEL = "Questions";
export const ARTICLE_QUESTIONS_LINE = "Questions, or want help with this?";
export const ARTICLE_EMAIL_LABEL = "Email me";

export function formatArticleDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

function ArticleMeta({ article }: { article: Article }): ReactElement {
  return (
    <p className="sheet-note">
      <span className="sheet-nowrap">
        <time dateTime={article.published}>{formatArticleDate(article.published)}</time>
      </span>{" "}
      <span className="sheet-nowrap">
        · {article.minutes} min read
        {article.draft ? " · draft" : ""}
      </span>
    </p>
  );
}

export function ArticleList({ articles }: { articles: readonly Article[] }): ReactElement {
  return (
    <ol className="sheet-list">
      {articles.map((article) => (
        <li key={article.slug}>
          <ArticleMeta article={article} />
          <div>
            <a className="sheet-go" href={article.route}>
              {article.title}
            </a>
            <p className="sheet-soft">{article.summary}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function ArticlesIndex({ articles }: { articles: readonly Article[] }): ReactElement {
  return (
    <GridFrame current={null}>
      <JsonLd data={pageGraph(breadcrumbLd([ARTICLES_CRUMB]))} />
      <main>
        <LeadRow name={ARTICLES_PAGE_NAME} note={ARTICLES_NOTE}>
          <p className="sheet-lede">{ARTICLES_LEDE}</p>
        </LeadRow>
        <Row label={ARTICLES_LIST_LABEL}>
          <ArticleList articles={articles} />
        </Row>
      </main>
    </GridFrame>
  );
}

function ArticlePage({ article }: { article: Article }): ReactElement {
  return (
    <GridFrame current={null}>
      <JsonLd data={pageGraph(articleLd(article), breadcrumbLd([ARTICLES_CRUMB, { name: article.title, route: article.route }]))} />
      <main>
        <article>
          <header className="sheet-row sheet-row-lead">
            <div className="sheet-label sheet-label-meta">
              <a className="sheet-go" href={ARTICLES_ROUTE}>
                {ARTICLES_BACK_LABEL}
              </a>
              <ArticleMeta article={article} />
            </div>
            <div className="sheet-body">
              <h1 className="sheet-title">{article.title}</h1>
              <p className="sheet-lede">{article.summary}</p>
            </div>
          </header>
          <Row label={ARTICLE_BODY_LABEL}>
            <div className="sheet-prose sheet-article" dangerouslySetInnerHTML={{ __html: article.html }} />
          </Row>
          <Row label={ARTICLE_QUESTIONS_LABEL}>
            <p>
              {ARTICLE_QUESTIONS_LINE} <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(article.title)}`}>{ARTICLE_EMAIL_LABEL}</a>.
            </p>
          </Row>
        </article>
      </main>
    </GridFrame>
  );
}

export function makeArticlesIndex(articles: readonly Article[]): () => ReactElement {
  return function BoundArticlesIndex(): ReactElement {
    return <ArticlesIndex articles={articles} />;
  };
}

export function makeArticle(article: Article): () => ReactElement {
  return function BoundArticle(): ReactElement {
    return <ArticlePage article={article} />;
  };
}
