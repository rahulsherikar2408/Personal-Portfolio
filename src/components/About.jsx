import { Briefcase, GraduationCap, Layers } from 'lucide-react';
import { aboutHighlights, aboutParagraphs } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const highlightIcons = [Layers, GraduationCap, Briefcase];

export function About() {
  return (
    <section id="about" className="border-b border-zinc-200/70 py-20 dark:border-zinc-800/70 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering practical, full-stack web software."
          description="Focused on clean architecture, maintainable code, and end-to-end delivery from database schema to responsive UI."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Paragraphs */}
          <Reveal className="space-y-4 lg:col-span-7">
            {aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          {/* Highlight Cards */}
          <div className="grid gap-4 lg:col-span-5">
            {aboutHighlights.map((item, idx) => {
              const Icon = highlightIcons[idx] || Layers;
              return (
                <Reveal key={item.label} delay={idx * 0.08}>
                  <div className="flex items-start gap-4 rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-indigo-500/40 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-indigo-500/40">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        {item.label}
                      </p>
                      <h3 className="mt-0.5 text-base font-semibold text-zinc-900 dark:text-zinc-100">
                        {item.value}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
