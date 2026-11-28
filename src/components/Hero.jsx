import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Terminal,
  Database,
  Cpu,
  Layers,
} from 'lucide-react';
import { getGmailComposeUrl, personalInfo } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Hero() {
  const scrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-zinc-200/70 dark:border-zinc-800/70"
    >
      {/* Subtle grid + radial highlight */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-75" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/12" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-28">
        {/* Left Column: Identity & CTAs */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300"
          >
            <MapPin className="h-3.5 w-3.5 text-indigo-500" />
            <span>{personalInfo.location}</span>
            <span className="text-zinc-300 dark:text-zinc-700">•</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">
              MERN &amp; MEAN
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="font-mono text-sm font-medium text-indigo-600 dark:text-indigo-400"
          >
            {personalInfo.heroGreeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mt-2 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl lg:text-6xl"
          >
            {personalInfo.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-3 text-xl font-semibold text-zinc-700 dark:text-zinc-300 sm:text-2xl"
          >
            {personalInfo.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg"
          >
            {personalInfo.heroTagline}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              onClick={scrollToProjects}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            >
              <span>View My Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-zinc-400/40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.36 }}
            className="mt-8 flex items-center gap-3"
          >
            <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
              Connect
            </span>
            <span className="h-px w-6 bg-zinc-300 dark:bg-zinc-800" />
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-500/50 dark:hover:text-indigo-400"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-500/50 dark:hover:text-indigo-400"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={getGmailComposeUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Send Email via Gmail"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-500/50 dark:hover:text-indigo-400"
            >
              <Mail className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        {/* Right Column: Developer Architecture Visual */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl border border-zinc-200 bg-white p-1 shadow-xl shadow-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-900/90 dark:shadow-black/40">
            {/* Window Header */}
            <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              </div>
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                architecture.config.ts
              </span>
              <Terminal className="h-3.5 w-3.5 text-indigo-500" />
            </div>

            {/* Code Snippet + Stack Architecture */}
            <div className="space-y-4 p-5">
              <pre className="overflow-x-auto font-mono text-xs leading-6 text-zinc-700 dark:text-zinc-300">
                <code>
                  <span className="text-indigo-600 dark:text-indigo-400">const</span>{' '}
                  <span className="text-zinc-900 dark:text-zinc-100">developer</span> = {'{\n'}
                  {'  '}name:{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">
                    &apos;Rahul Sherikar&apos;
                  </span>
                  {',\n'}
                  {'  '}role:{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">
                    &apos;Full-Stack Developer&apos;
                  </span>
                  {',\n'}
                  {'  '}stacks: [
                  <span className="text-amber-600 dark:text-amber-300">&apos;MERN&apos;</span>,{' '}
                  <span className="text-amber-600 dark:text-amber-300">&apos;MEAN&apos;</span>
                  ],{'\n'}
                  {'  '}focus: [
                  <span className="text-amber-600 dark:text-amber-300">&apos;REST APIs&apos;</span>,{' '}
                  <span className="text-amber-600 dark:text-amber-300">&apos;Auth&apos;</span>,{' '}
                  <span className="text-amber-600 dark:text-amber-300">&apos;RAG / AI&apos;</span>
                  ],{'\n'}
                  {'}'};
                </code>
              </pre>

              {/* System Layers */}
              <div className="grid gap-2.5 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                <div className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/70">
                  <div className="flex items-center gap-2.5">
                    <Layers className="h-4 w-4 text-indigo-500" />
                    <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                      Frontend UI
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    React.js · Angular · Tailwind
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/70">
                  <div className="flex items-center gap-2.5">
                    <Cpu className="h-4 w-4 text-sky-500" />
                    <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                      Backend &amp; AI
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    Node.js · Express · Gemini RAG
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/70">
                  <div className="flex items-center gap-2.5">
                    <Database className="h-4 w-4 text-emerald-500" />
                    <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                      Data &amp; Auth
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    MongoDB · MySQL · JWT · Clerk
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
