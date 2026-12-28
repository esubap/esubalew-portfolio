import { motion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  Database,
  Hammer,
  Layout,
  Quote,
  Server,
  Target,
} from 'lucide-react';
import { profile } from '../data/profile';
import SectionHeading from './SectionHeading';

const pillarIcons = [Brain, Hammer, Target];

const stackFlow = [
  {
    icon: Layout,
    layer: 'Frontend UI',
    tech: 'HTML • CSS • JS • React',
    detail: 'What users see & interact with',
    color: 'text-sky-400 border-sky-400/25 bg-sky-500/10',
  },
  {
    icon: Server,
    layer: 'Backend Logic',
    tech: 'Python • PHP • Node.js',
    detail: 'Rules, workflows & API handling',
    color: 'text-indigo-400 border-indigo-400/25 bg-indigo-500/10',
  },
  {
    icon: Database,
    layer: 'Database Layer',
    tech: 'PostgreSQL • SQL',
    detail: 'Structured, reliable data storage',
    color: 'text-violet-400 border-violet-400/25 bg-violet-500/10',
  },
];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="01 / About Me"
          title="Curious about how complete software systems work."
          subtitle="From interface pixels to database tables — building understanding one practical project at a time."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          {/* Biography + Brand Statement */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {profile.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[16px] leading-[1.78] text-[var(--text-secondary)] sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}

            {/* Signature Personal Brand Statement */}
            <div className="border-gradient surface-glass relative overflow-hidden rounded-2xl p-6 sm:p-7">
              <Quote className="absolute -right-2 -top-2 h-20 w-20 text-sky-500/8 dark:text-sky-400/8" />
              <p className="font-mono text-[10px] tracking-[0.22em] text-sky-600 dark:text-sky-400 uppercase">
                Personal Brand Statement
              </p>
              <blockquote className="relative mt-3 font-display text-lg font-medium leading-relaxed text-[var(--text-primary)] sm:text-[19px]">
                &ldquo;{profile.brandStatement}&rdquo;
              </blockquote>
              <p className="mt-4 font-mono text-xs text-[var(--text-muted)]">
                — {profile.fullName} ({profile.nickname})
              </p>
            </div>
          </motion.div>

          {/* How I Think — Interactive Full-Stack Mental Model */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="surface-glass rounded-2xl p-6 sm:p-7"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] text-sky-600 dark:text-sky-400 uppercase">
                  Systems Perspective
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-[var(--text-primary)]">
                  How I Explore Applications
                </h3>
              </div>
              <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-muted)]">
                End-to-End
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {stackFlow.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={item.layer}>
                    <div className="group flex items-center gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-4 transition duration-200 hover:border-sky-400/35">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${item.color}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                            {item.layer}
                          </h4>
                          <span className="font-mono text-[10px] text-[var(--text-muted)]">
                            0{idx + 1}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{item.detail}</p>
                        <p className="mt-1.5 font-mono text-[11px] text-sky-600 dark:text-sky-400">
                          {item.tech}
                        </p>
                      </div>
                    </div>

                    {idx < stackFlow.length - 1 && (
                      <div className="relative mx-auto my-1.5 flex h-5 w-1 items-center justify-center overflow-hidden rounded-full bg-[var(--border-subtle)]">
                        <span className="absolute h-2 w-1 rounded-full bg-gradient-brand animate-bounce" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl border border-violet-500/20 bg-violet-500/8 px-4 py-3 text-xs text-[var(--text-secondary)]">
              <span>Grounded in CS fundamentals, security &amp; teamwork</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-violet-400" />
            </div>
          </motion.div>
        </div>

        {/* 3 Clean Pillar Cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {profile.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx];
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="surface-glass group rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-400/35"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-500 transition-transform duration-300 group-hover:scale-105 dark:text-sky-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
