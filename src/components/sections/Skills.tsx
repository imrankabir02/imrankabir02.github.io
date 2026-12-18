import Section from "../ui/Section";
import Reveal from "../ui/Reveal";
import { SKILL_GROUPS } from "@/data/portfolio";

export default function Skills() {
  return (
    <Section
      id="skills"
      index="03"
      eyebrow="Skills"
      title="The toolbox, by area"
      lede="Grouped the same way as the work above, so each tool can be matched to the projects that used it."
    >
      <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, i) => (
          <Reveal key={group.heading} delay={(i % 3) * 0.04} className="h-full">
            <div className="h-full bg-bg p-6">
              <h3 className="label text-accent">{group.heading}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border border-line px-2.5 py-1 font-mono text-xs text-fg2"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
