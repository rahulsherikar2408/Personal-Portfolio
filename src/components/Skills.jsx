import { Code2, Database, Layers, Layout, Server, Wrench } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const iconMap = {
  Code2,
  Layout,
  Server,
  Database,
  Layers,
  Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="border-b border-zinc-200/70 py-20 dark:border-zinc-800/70 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technologies & core engineering stack."
          description="Languages, frameworks, databases, and developer tools I use to build full-stack web applications."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.iconName] || Code2;
            return (
              <Reveal key={category.id} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:shadow-lg hover:shadow-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-indigo-500/40 dark:hover:shadow-black/30">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                        {category.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mb-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {category.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                      >
                        <span className="rounded bg-indigo-500/10 px-1 py-0.5 font-mono text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">
                          {skill.badge}
                        </span>
                        <span>{skill.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
