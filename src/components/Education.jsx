import { motion } from 'framer-motion';
import { BookOpen, Building2, GraduationCap, MapPin, PencilLine } from 'lucide-react';
import { education } from '../data/education';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section id="education" className="relative scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="04 / Education"
          title="Academic foundation in Computer Science."
          subtitle="Studying the theoretical backbone of modern computing while translating coursework into practical software skills."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          {/* Main Degree Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55 }}
            className="border-gradient surface-glass-strong relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 sm:p-8"
          >
            <div className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-sky-500/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-14 h-44 w-44 rounded-full bg-violet-500/15 blur-3xl" />

            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/30 bg-gradient-to-br from-sky-500/20 to-violet-500/20 text-sky-500 dark:text-sky-400">
                <GraduationCap className="h-7 w-7" />
              </div>

              <p className="mt-6 font-mono text-[11px] tracking-[0.2em] text-sky-600 dark:text-sky-400 uppercase">
                Undergraduate Study
              </p>

              <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                {education.degree}
              </h3>

              <p className="mt-2 text-base font-medium text-[var(--text-secondary)]">
                {education.level}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3 py-1.5">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" />
                  {education.location}
                </span>
              </div>

              {education.isUniversityPlaceholder ? (
                <div className="mt-5 rounded-xl border border-dashed border-violet-500/35 bg-violet-500/8 p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-violet-600 dark:text-violet-300">
                    <PencilLine className="h-3.5 w-3.5" />
                    <span>{education.universityName}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    Intentionally left editable — update <span className="font-mono">src/data/education.js</span> with your institution name before publishing.
                  </p>
                </div>
              ) : (
                <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[var(--text-primary)]">
                  <span className="inline-flex items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-500/10 px-3.5 py-2 font-mono text-xs font-semibold text-sky-600 dark:text-sky-300">
                    <Building2 className="h-3.5 w-3.5" />
                    {education.universityName}
                  </span>
                </div>
              )}

              <p className="mt-6 text-sm leading-relaxed text-[var(--text-secondary)]">
                {education.summary}
              </p>
            </div>
          </motion.div>

          {/* Relevant Coursework Grid */}
          <div className="surface-glass rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-sky-500 dark:text-sky-400" />
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  Relevant Coursework &amp; Areas
                </h3>
              </div>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {education.coursework.length} Modules
              </span>
            </div>

            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              {education.coursework.map((course, idx) => (
                <motion.div
                  key={course.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/55 p-4 transition duration-200 hover:border-sky-400/35"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-wider text-sky-600 dark:text-sky-400 uppercase">
                      {course.area}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h4 className="mt-1.5 font-display text-[15px] font-semibold text-[var(--text-primary)]">
                    {course.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {course.note}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
