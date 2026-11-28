import { Award, Briefcase, ExternalLink, GraduationCap, Trophy } from 'lucide-react';
import {
  achievements,
  certifications,
  education,
  experiences,
} from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function EducationExperience() {
  return (
    <section
      id="education"
      className="border-b border-zinc-200/70 py-20 dark:border-zinc-800/70 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Background"
          title="Education, experience & credentials."
          description="Academic foundation in Computer Science alongside industry internship training, certifications, and technical achievements."
        />

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Education Timeline */}
          <Reveal>
            <div className="mb-5 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                Education
              </h3>
            </div>

            <div className="relative space-y-6 border-l border-zinc-200 pl-6 dark:border-zinc-800">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="relative rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-indigo-500/40 dark:border-zinc-800 dark:bg-zinc-900/60"
                >
                  <span className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border-2 border-indigo-500 bg-white dark:bg-zinc-950" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      {edu.period}
                    </span>
                    <span className="rounded-md bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      {edu.grade}
                    </span>
                  </div>
                  <h4 className="mt-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {edu.degree}
                  </h4>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Experience */}
          <Reveal delay={0.08}>
            <div className="mb-5 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <Briefcase className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                Experience
              </h3>
            </div>

            <div className="relative space-y-6 border-l border-zinc-200 pl-6 dark:border-zinc-800">
              {experiences.map((exp) => (
                <div
                  key={exp.role}
                  className="relative rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-indigo-500/40 dark:border-zinc-800 dark:bg-zinc-900/60"
                >
                  <span className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border-2 border-indigo-500 bg-white dark:bg-zinc-950" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      {exp.period}
                    </span>
                    <span className="rounded-md bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      {exp.organization}
                    </span>
                  </div>
                  <h4 className="mt-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {exp.role}
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {exp.points.map((point, idx) => (
                      <li
                        key={idx}
                        className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                      >
                        • {point}
                      </li>
                    ))}
                  </ul>
                  {exp.projectLink && (
                    <a
                      href={exp.projectLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                    >
                      <span>{exp.projectLink.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Certifications & Achievements */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Certifications */}
          <Reveal className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                Certifications
              </h3>
            </div>
            <div className="space-y-3">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-2xl border border-zinc-200 bg-white p-4 transition-colors hover:border-indigo-500/40 dark:border-zinc-800 dark:bg-zinc-900/60"
                >
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {cert.title}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {cert.issuer}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Extracurricular Activities & Achievements */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <Trophy className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                Achievements &amp; Activities
              </h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {achievements.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-200 bg-white p-4 transition-colors hover:border-indigo-500/40 dark:border-zinc-800 dark:bg-zinc-900/60"
                >
                  <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
