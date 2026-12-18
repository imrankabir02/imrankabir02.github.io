import { ArrowDown } from "lucide-react";
import Reveal from "../ui/Reveal";
import CategoryIcon from "../ui/CategoryIcon";
import { CATEGORIES, projectsIn } from "@/data/portfolio";

/**
 * The ten-second view: the four kinds of work, how much of each, and the
 * strongest example, with a jump straight to that group.
 */
export default function Overview() {
  return (
    <section aria-labelledby="overview-title" className="border-y border-line bg-elev/60">
      <div className="shell py-12 md:py-14">
        <Reveal>
          <h2 id="overview-title" className="label text-fg3">
            What I build
          </h2>
        </Reveal>
        <ul className="mt-6 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category, i) => {
            const projects = projectsIn(category.id);
            const lead = projects.slice(0, 2).map((p) => p.title.split(" — ")[0]);
            return (
              <li key={category.id} className="bg-bg">
                <Reveal delay={i * 0.04} className="h-full">
                  <a
                    href={`#work-${category.id}`}
                    className="group flex h-full flex-col p-6 transition-colors hover:bg-elev"
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid h-9 w-9 place-items-center bg-accent-soft text-accent">
                        <CategoryIcon id={category.id} />
                      </span>
                      <span className="label tnum text-fg3">
                        {projects.length} projects
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-medium text-fg">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-sm text-fg2">{category.summary}</p>
                    <p className="dataline mt-4">
                      {category.stack.slice(0, 4).join(" · ")}
                    </p>
                    <p className="mt-4 text-xs text-fg3">
                      <span className="text-fg2">Includes:</span> {lead.join(", ")}
                    </p>
                    <span className="label mt-auto inline-flex items-center gap-1.5 pt-6 text-fg transition-colors group-hover:text-accent">
                      See {category.name} work
                      <ArrowDown
                        className="h-3 w-3 transition-transform group-hover:translate-y-0.5"
                        strokeWidth={2}
                      />
                    </span>
                  </a>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
