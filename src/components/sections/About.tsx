import Section from "../ui/Section";
import Reveal from "../ui/Reveal";
import { ABOUT_TEXT, SKILLSETS } from "@/data/portfolio";

// The masthead already carries paragraph one; About picks up from paragraph two.
const BODY = ABOUT_TEXT.split(/\n\s*\n/)
  .slice(1)
  .map((p) => p.trim())
  .filter(Boolean);

export default function About() {
  return (
    <Section id="about" index="04" eyebrow="About" title="The 2am details">
      <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <Reveal>
          <div className="space-y-6">
            {BODY.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-pretty text-base text-fg2">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:self-start">
          <h3 className="label text-fg3">What I am good at</h3>
          <ol className="mt-4 border-t border-line">
            {SKILLSETS.map((skill, i) => (
              <li
                key={skill}
                className="flex items-baseline gap-4 border-b border-line py-3"
              >
                <span className="label tnum text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm text-fg2">{skill}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Section>
  );
}
