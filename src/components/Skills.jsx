import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../data/skills';
import SectionHeading from './SectionHeading';

const iconMap = {
  Layout,
  Server,
  Code2,
  Database,
  Wrench,
  Cpu,
};

const accentStyles = {
  blue: 'border-blue-500/25 bg-blue-500/10 text-blue-600 dark:text-blue-400',
  purple: 'border-purple-500/25 bg-purple-500/10 text-purple-600 dark:text-purple-400',
  cyan: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
  violet: 'border-violet-500/25 bg-violet-500/10 text-violet-600 dark:text-violet-400',
  sky: 'border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-400',
  indigo: 'border-indigo-500/25 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
};

export default function Skills() {
  const [selectedId, setSelectedId] = useState('all');

  const visibleCategories =
    selectedId === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedId);

  return (
    <section id="skills" className="relative scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="02 / Technical Skills"
            title="Tools, languages & core computing foundations."
            subtitle="Organized honestly across coursework, hands-on practice, and ongoing learning — without inflated proficiency ratings."
          />

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === 'all'}
              onClick={() => setSelectedId('all')}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                selectedId === 'all'
                  ? 'bg-gradient-brand text-white shadow-[0_8px_22px_-8px_rgba(59,130,246,0.7)]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-sky-400/40 hover:text-[var(--text-primary)]'
              }`}
            >
              All ({skillCategories.length})
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedId === cat.id}
                onClick={() => setSelectedId(cat.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                  selectedId === cat.id
                    ? 'bg-gradient-brand text-white shadow-[0_8px_22px_-8px_rgba(59,130,246,0.7)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-sky-400/40 hover:text-[var(--text-primary)]'
                }`}
              >
                {cat.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Categorized Cards Grid */}
        <motion.div
          layout
          className={`mt-12 grid gap-6 ${
            visibleCategories.length === 1
              ? 'max-w-3xl grid-cols-1'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const Icon = iconMap[category.icon] || Code2;
              const isWide = category.id === 'fundamentals' && selectedId === 'all';
              return (
                <motion.article
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={`surface-glass group flex flex-col rounded-2xl p-6 transition duration-300 hover:border-sky-400/35 ${
                    isWide ? 'lg:col-span-3' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${accentStyles[category.accent]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {category.items.length} items
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-[var(--text-primary)]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {category.summary}
                  </p>

                  <div
                    className={`mt-5 grid gap-2.5 ${
                      isWide ? 'sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1'
                    }`}
                  >
                    {category.items.map((item) => (
                      <div
                        key={item.name}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/55 px-3.5 py-2.5 transition group-hover:border-[var(--border-strong)]/40"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-medium text-[var(--text-primary)]">
                            {item.name}
                          </span>
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-brand" />
                        </div>
                        <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                          {item.focus}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <p className="mt-6 font-mono text-[11px] text-[var(--text-muted)]">
          Note: Skills reflect academic coursework, lab practice, and ongoing self-directed learning. Content is editable in{' '}
          <span className="text-sky-600 dark:text-sky-400">src/data/skills.js</span>.
        </p>
      </div>
    </section>
  );
}
