import { motion } from 'framer-motion';
import {
  Atom,
  Database,
  GitBranch,
  Layers,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { journey } from '../data/journey';
import SectionHeading from './SectionHeading';

const iconMap = {
  Layers,
  Atom,
  Workflow,
  Database,
  ShieldCheck,
  GitBranch,
};

export default function Journey() {
  return (
    <section id="journey" className="relative scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="05 / Development Journey"
          title={journey.heading}
          subtitle={journey.subtitle}
          align="center"
        />

        {/* Focus Tracks Grid */}
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {journey.tracks.map((track, idx) => {
            const Icon = iconMap[track.icon] || Layers;
            return (
              <motion.article
                key={track.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="surface-glass group relative overflow-hidden rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-400/35"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br from-sky-500/12 to-violet-500/12 blur-2xl opacity-0 transition duration-300 group-hover:opacity-100" />

                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-500 transition-transform duration-300 group-hover:scale-105 dark:text-sky-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-2xl font-bold text-[var(--border-strong)] opacity-60">
                    {track.index}
                  </span>
                </div>

                <p className="mt-5 font-mono text-[10px] tracking-[0.2em] text-violet-600 dark:text-violet-400 uppercase">
                  {track.focus}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-[var(--text-primary)]">
                  {track.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {track.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Exploring Next Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="surface-glass mt-10 flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
        >
          <div className="flex items-center gap-2.5 text-sm font-medium text-[var(--text-primary)]">
            <Sparkles className="h-4 w-4 text-sky-400" />
            <span>Also Exploring</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {journey.exploringNext.map((topic) => (
              <span
                key={topic}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)]"
              >
                {topic}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
