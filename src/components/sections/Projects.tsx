import { ArrowUpRight, ChevronDown, Github, Lock } from "lucide-react";
import Section from "../ui/Section";
import Reveal from "../ui/Reveal";
import CategoryIcon from "../ui/CategoryIcon";
import { Metric, OwnershipBadge, StatusBadge } from "../ui/Badge";
import { CATEGORIES, projectsIn, type Project } from "@/data/portfolio";

function ProjectLinks({ project }: { project: Project }) {
  if (!project.appLink && !project.repoLink && !project.note) return null;
  const external = project.appLink?.startsWith("http");
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
      {project.appLink ? (
        <a
          href={project.appLink}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent"
        >
          {project.appLinkLabel ?? "Live site"}
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            strokeWidth={2}
          />
        </a>
      ) : null}
      {project.repoLink ? (
        <a
          href={project.repoLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent"
        >
          <Github className="h-3.5 w-3.5" strokeWidth={1.8} />
          Source code
        </a>
      ) : null}
      {project.note ? (
        <p className="inline-flex items-start gap-2 font-mono text-label text-fg3">
          <Lock className="mt-0.5 h-3 w-3 shrink-0" strokeWidth={1.8} />
          {project.note}
        </p>
      ) : null}
    </div>
  );
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((highlight) => (
        <li key={highlight} className="flex gap-3 text-sm text-fg2">
          <span
            aria-hidden
            className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent"
          />
          <span>{highlight}</span>
        </li>
      ))}
    </ul>
  );
}

/** Featured: the whole case, open, across the full width. */
function FeaturedCard({ project }: { project: Project }) {
  return (
    <article className="grid gap-6 border border-line bg-elev p-6 md:grid-cols-[13rem_1fr] md:gap-10 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4 md:flex-col md:justify-start">
        <div className="flex flex-col items-start gap-3">
          <span className="label text-accent">Featured</span>
          <OwnershipBadge ownership={project.ownership} />
          <StatusBadge status={project.status} />
        </div>
        {project.metric && project.metricLabel ? (
          <Metric value={project.metric} label={project.metricLabel} />
        ) : null}
        <p className="dataline w-full md:mt-2">
          {project.org ? (
            <>
              {project.org}
              <br />
            </>
          ) : null}
          {project.context}
        </p>
      </div>

      <div className="min-w-0">
        <h4 className="font-serif text-h3 font-medium text-fg">{project.title}</h4>
        <p className="pull mt-4 text-lg">{project.outcome}</p>

        <div className="mt-6 gap-x-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,21rem)]">
          <p className="text-pretty text-sm text-fg2">{project.description}</p>
          {project.highlights?.length ? (
            <div className="mt-5 lg:mt-0 lg:border-l lg:border-line lg:pl-8">
              <Highlights items={project.highlights} />
            </div>
          ) : null}
        </div>

        <p className="dataline mt-6">{project.technologies.join(" · ")}</p>
        <div className="mt-4">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

/** The rest: the claim and the stack up front, the case one click away. */
function CompactCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col border border-line bg-bg p-6 transition-colors hover:border-line-strong">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <OwnershipBadge ownership={project.ownership} />
        <StatusBadge status={project.status} />
      </div>
      <h4 className="mt-5 font-serif text-xl font-medium text-fg">{project.title}</h4>
      {project.org ? <p className="dataline mt-1.5">{project.org}</p> : null}
      <p className="mt-3 text-pretty text-sm text-fg">{project.outcome}</p>
      <p className="dataline mt-4">{project.technologies.join(" · ")}</p>

      <details className="group mt-5 border-t border-line pt-4">
        <summary className="label flex cursor-pointer list-none items-center gap-1.5 text-fg2 transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
          <ChevronDown
            className="h-3.5 w-3.5 transition-transform group-open:rotate-180"
            strokeWidth={2}
          />
          <span className="group-open:hidden">More detail</span>
          <span className="hidden group-open:inline">Less detail</span>
        </summary>
        <p className="mt-4 text-pretty text-sm text-fg2">{project.description}</p>
        {project.highlights?.length ? (
          <div className="mt-4">
            <Highlights items={project.highlights} />
          </div>
        ) : null}
      </details>

      <div className="mt-auto pt-5">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section
      id="work"
      index="01"
      eyebrow="Work"
      title="Selected work, by area"
      lede="Grouped by the kind of engineering it took. Each group opens with its strongest projects; the rest show the result first, with the details one click away. Employer and client work is described at the engineering level only."
    >
      {/* Jump bar: stays under the header while reading the work. */}
      <nav
        aria-label="Work areas"
        data-print-hide
        className="sticky top-16 z-40 -mx-5 mb-12 border-y border-line bg-bg/90 px-5 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
      >
        <ul className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map((category) => (
            <li key={category.id} className="shrink-0">
              <a
                href={`#work-${category.id}`}
                className="label inline-flex items-center gap-2 border border-line px-3 py-2 text-fg2 transition-colors hover:border-accent hover:text-accent"
              >
                <CategoryIcon id={category.id} className="h-3.5 w-3.5" />
                {category.name}
                <span className="tnum text-fg3">{projectsIn(category.id).length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-20">
        {CATEGORIES.map((category, ci) => {
          const projects = projectsIn(category.id);
          const featured = projects.filter((p) => p.featured);
          const rest = projects.filter((p) => !p.featured);
          return (
            <section
              key={category.id}
              id={`work-${category.id}`}
              aria-labelledby={`work-${category.id}-title`}
              className="scroll-mt-36"
            >
              <Reveal>
                <div className="grid gap-4 border-b border-line pb-6 md:grid-cols-[1fr_auto] md:items-end">
                  <div>
                    <p className="label flex items-center gap-2 text-accent">
                      <CategoryIcon id={category.id} className="h-3.5 w-3.5" />
                      {String.fromCharCode(65 + ci)} · {projects.length} projects
                    </p>
                    <h3
                      id={`work-${category.id}-title`}
                      className="mt-3 font-serif text-h2 font-medium text-fg"
                    >
                      {category.title}
                    </h3>
                    <p className="mt-3 max-w-prose2 text-pretty text-base text-fg2">
                      {category.summary}
                    </p>
                  </div>
                  <p className="dataline md:max-w-xs md:text-right">
                    {category.stack.join(" · ")}
                  </p>
                </div>
              </Reveal>

              <div className="mt-8 space-y-6">
                {featured.map((project) => (
                  <Reveal key={project.title}>
                    <FeaturedCard project={project} />
                  </Reveal>
                ))}
              </div>

              {rest.length ? (
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {rest.map((project, i) => (
                    <Reveal key={project.title} delay={(i % 2) * 0.04} className="h-full">
                      <CompactCard project={project} />
                    </Reveal>
                  ))}
                </div>
              ) : null}
            </section>
          );
        })}
      </div>
    </Section>
  );
}
