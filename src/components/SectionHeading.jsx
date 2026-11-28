import { Reveal } from './Reveal';

export function SectionHeading({ eyebrow, title, description }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-xs font-medium tracking-wide text-indigo-600 dark:text-indigo-300">
        <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
        <span className="font-mono uppercase">{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      )}
    </Reveal>
  );
}
