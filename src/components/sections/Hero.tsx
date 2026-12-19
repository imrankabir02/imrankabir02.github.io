import { ArrowDown, ArrowUpRight, Github, Mail } from "lucide-react";
import Reveal from "../ui/Reveal";
import {
  ABOUT_TEXT,
  EDUCATIONS,
  EXPERIENCES,
  MY_DETAILS,
} from "@/data/portfolio";

// First paragraph of the bio doubles as the standfirst; About carries the rest.
const ABOUT_LEAD = ABOUT_TEXT.split(/\n\s*\n/)[0].trim();

const FIRST_YEAR = EXPERIENCES[EXPERIENCES.length - 1].year.match(/\d{4}/)?.[0];
const CONTRACT = EXPERIENCES.find((job) => job.company !== MY_DETAILS.company);

// The facts a recruiter scans for first, in one panel beside the name.
const GLANCE: { k: string; v: string; href?: string }[] = [
  {
    k: "Now",
    v: `${MY_DETAILS.role} ${MY_DETAILS.company}`,
    href: MY_DETAILS.companyLink,
  },
  ...(CONTRACT && /present/i.test(CONTRACT.year)
    ? [{ k: "Also", v: `${CONTRACT.role} · ${CONTRACT.company}` }]
    : []),
  {
    k: "Experience",
    v: `${EXPERIENCES.length} roles since ${FIRST_YEAR ?? "2024"}`,
  },
  { k: "Main stack", v: "Django · FastAPI · Laravel · PostgreSQL" },
  { k: "Also ships", v: "Kotlin · Flutter · React · Next.js" },
  { k: "Education", v: `B.Sc CSE · ${EDUCATIONS[0].name}` },
  { k: "Based in", v: MY_DETAILS.address },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div className="shell relative pb-16 pt-12 md:pb-20 md:pt-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <div>
            <Reveal>
              <p className="label inline-flex items-center gap-2 text-fg2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ok" />
                </span>
                {MY_DETAILS.availability}
              </p>
              <h1 className="mt-6 text-balance font-serif text-h1 font-medium text-fg">
                {MY_DETAILS.name}
              </h1>
              <p className="mt-5 max-w-2xl font-mono text-sm uppercase tracking-[0.12em] text-accent">
                {MY_DETAILS.headline}
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <p className="mt-8 max-w-2xl text-pretty font-serif text-deck italic text-fg2">
                {ABOUT_LEAD}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a href="#work" className="btn-primary">
                  See the work
                  <ArrowDown className="h-3.5 w-3.5" strokeWidth={2} />
                </a>
                <a href={`mailto:${MY_DETAILS.email}`} className="btn-ghost">
                  <Mail className="h-3.5 w-3.5" strokeWidth={1.6} />
                  Email me
                </a>
                <a
                  href={MY_DETAILS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  <Github className="h-3.5 w-3.5" strokeWidth={1.6} />
                  GitHub
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:pt-2">
            {MY_DETAILS.photo ? (
              <figure className="mb-6 border border-line bg-elev">
                <figcaption className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
                  <span aria-hidden className="h-2 w-2 rounded-full bg-line-strong" />
                  <span aria-hidden className="h-2 w-2 rounded-full bg-line-strong" />
                  <span aria-hidden className="h-2 w-2 rounded-full bg-line-strong" />
                  <span className="ml-2 font-mono text-[11px] text-fg3">~/kabir</span>
                </figcaption>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={MY_DETAILS.photo}
                  alt={MY_DETAILS.photoAlt}
                  width={704}
                  height={704}
                  className="block aspect-square w-full object-cover"
                />
              </figure>
            ) : null}
            <aside aria-label="At a glance" className="border border-line bg-elev">
              <p className="label border-b border-line px-5 py-3 text-fg3">
                At a glance
              </p>
              <dl>
                {GLANCE.map((row) => (
                  <div
                    key={row.k}
                    className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-line px-5 py-3 last:border-b-0"
                  >
                    <dt className="label pt-0.5 text-fg3">{row.k}</dt>
                    <dd className="text-sm text-fg">
                      {row.href ? (
                        <a
                          href={row.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1 transition-colors hover:text-accent"
                        >
                          {row.v}
                          <ArrowUpRight
                            className="h-3 w-3 text-fg3 group-hover:text-accent"
                            strokeWidth={2}
                          />
                        </a>
                      ) : (
                        row.v
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
