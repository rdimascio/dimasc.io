import type { ReactElement } from "react";

import type { Demo, Experience, Role } from "../content";
import { demoSrc } from "../media";

export const PERIOD_NOW = "Now";
export const PERIOD_BEFORE = "Before";
export const DEMOS_LABEL = "Experiments, built solo";
export const DEMO_FULL_LABEL = "Watch the full demo, with sound";

function DemoVideo({ demo }: { demo: Demo }): ReactElement {
  return (
    <video
      aria-label={`${demo.title}, ${demo.event.toLowerCase()}`}
      className="sheet-video"
      controls
      height={demo.height}
      muted
      playsInline
      poster={demoSrc(demo.poster)}
      preload="none"
      width={demo.width}
    >
      <source src={demoSrc(demo.clip)} type="video/mp4" />
    </video>
  );
}

function DemoTile({ demo }: { demo: Demo }): ReactElement {
  return (
    <figure className="sheet-prose" id={demo.slug}>
      <DemoVideo demo={demo} />
      <figcaption className="sheet-prose">
        <p className="sheet-note">{demo.event}</p>
        <h4>{demo.title}</h4>
        <p className="sheet-soft">{demo.summary}</p>
        {demo.points.length === 0 ? null : (
          <ul className="sheet-lines">
            {demo.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        {demo.full === undefined ? null : <a href={demoSrc(demo.full)}>{DEMO_FULL_LABEL}</a>}
      </figcaption>
    </figure>
  );
}

function RoleBlock({ role, showTitle }: { role: Role; showTitle: boolean }): ReactElement {
  return (
    <div className="sheet-prose sheet-role">
      {showTitle ? <h4>{role.title}</h4> : null}
      {role.points.length === 0 ? null : (
        <ul className="sheet-lines">
          {role.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function CompanyName({ item }: { item: Experience }): ReactElement {
  return (
    <h3>
      {item.url === undefined ? (
        item.company
      ) : (
        <a href={item.url} rel="noopener">
          {item.company}
        </a>
      )}
    </h3>
  );
}

function periodLabel(item: Experience): string {
  return item.period ?? (item.current ? PERIOD_NOW : PERIOD_BEFORE);
}

function ExperienceRow({ item }: { item: Experience }): ReactElement {
  const multipleRoles = item.roles.length > 1;
  return (
    <li>
      <div className="sheet-job">
        <CompanyName item={item} />
        <p className="sheet-note">{periodLabel(item)}</p>
        {item.role === undefined ? null : <p className="sheet-soft">{item.role}</p>}
      </div>
      <div className="sheet-prose">
        <p>{item.description}</p>
        {item.roles.map((role) => (
          <RoleBlock key={role.title} role={role} showTitle={multipleRoles} />
        ))}
        {item.html.trim() === "" ? null : <div className="sheet-prose" dangerouslySetInnerHTML={{ __html: item.html }} />}
        {item.demos.length === 0 ? null : (
          <>
            <p className="sheet-note">{DEMOS_LABEL}</p>
            {item.demos.map((demo) => (
              <DemoTile demo={demo} key={demo.slug} />
            ))}
          </>
        )}
      </div>
    </li>
  );
}

export const SKILLS = [
  { group: "Frontend", items: ["React", "TypeScript", "Next.js", "CSS Modules", "Tailwind", "shadcn/ui", "Radix", "Vite", "Storybook"] },
  { group: "Backend", items: ["Node.js", "Postgres", "Express", "GraphQL", "Apollo", "Nest.js", "Prisma", "Drizzle"] },
  { group: "Infrastructure", items: ["Docker", "Kubernetes", "AWS", "Terraform", "CI/CD", "Vercel", "Argo CD"] },
  { group: "Tools", items: ["Git", "Nx and monorepos", "Playwright", "Artillery", "Postman"] },
] as const;

export function SkillsRow(): ReactElement {
  return (
    <dl className="sheet-facts">
      {SKILLS.map((skill) => (
        <div key={skill.group}>
          <dt>{skill.group}</dt>
          <dd>{skill.items.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ExperienceTimeline({ items }: { items: readonly Experience[] }): ReactElement {
  return (
    <ol className="sheet-list">
      {items.map((item) => (
        <ExperienceRow item={item} key={item.slug} />
      ))}
    </ol>
  );
}
