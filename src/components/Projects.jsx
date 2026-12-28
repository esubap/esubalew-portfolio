import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  FolderGit2,
  Github,
  Layers,
  Sparkles,
  Users,
} from 'lucide-react';
import { flagshipProject, secondaryProjects } from '../data/projects';
import SectionHeading from './SectionHeading';
import RentalMockup from './RentalMockup';

export default function Projects({ onSelectProject }) {
  return (
    <section id="projects" className="relative scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="03 / Featured Projects"
          title="Flagship work & editable project showcase."
          subtitle="Highlighting my university Software Engineering project alongside this portfolio and honest slots ready for upcoming builds."
        />

        {/* FLAGSHIP CASE STUDY — HOUSE RENTAL MANAGEMENT SYSTEM */}
        <motion.article
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="border-gradient surface-glass-strong relative mt-12 overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10"
        >
          {/* Ambient glow inside flagship card */}
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky-500/12 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-violet-500/14 blur-[110px]" />

          {/* Header Bar */}
          <div className="relative flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/12 px-3 py-1 font-mono text-[11px] font-medium text-sky-600 dark:text-sky-300">
                <Sparkles className="h-3 w-3" />
                {flagshipProject.category}
              </span>
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-[11px] text-amber-700 dark:text-amber-300">
                {flagshipProject.previewBadge}
              </span>
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)]">FLAGSHIP / 01</span>
          </div>

          <div className="relative mt-6">
            <h3 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {flagshipProject.title}
            </h3>
            <p className="mt-1.5 font-mono text-xs tracking-wide text-sky-600 dark:text-sky-400 sm:text-sm">
              {flagshipProject.subtitle}
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
              {flagshipProject.overview}
            </p>
          </div>

          {/* Interactive Multi-Tab UI Mockup */}
          <div className="relative mt-8">
            <RentalMockup />
          </div>

          {/* Objectives + Roles Summary */}
          <div className="relative mt-8 grid gap-6 lg:grid-cols-2">
            {/* Main Objectives */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/55 p-5 sm:p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                <Compass className="h-4 w-4 text-sky-500 dark:text-sky-400" />
                <h4 className="font-display text-lg">Main Objectives</h4>
              </div>
              <ul className="mt-4 space-y-2.5">
                {flagshipProject.objectives.map((obj) => (
                  <li
                    key={obj}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-sky-500 dark:text-sky-400" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4 User Roles Overview */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/55 p-5 sm:p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                <Users className="h-4 w-4 text-violet-500 dark:text-violet-400" />
                <h4 className="font-display text-lg">Four Core User Roles</h4>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {flagshipProject.roles.map((role) => (
                  <div
                    key={role.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5"
                  >
                    <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                      {role.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">{role.tagline}</p>
                    <p className="mt-2 font-mono text-[10px] text-sky-600 dark:text-sky-400">
                      {role.responsibilities.length} key workflows
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tech Stack + Actions Footer */}
          <div className="relative mt-7 flex flex-col gap-5 border-t border-[var(--border-subtle)] pt-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {flagshipProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectProject({ type: 'flagship', data: flagshipProject })}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-5 py-2.5 text-xs font-semibold text-white shadow-[0_10px_26px_-10px_rgba(59,130,246,0.75)] transition hover:brightness-110"
              >
                Inspect Full Case Study
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>

              {flagshipProject.githubUrl ? (
                <a
                  href={flagshipProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-sky-400/40"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub Repo
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectProject({ type: 'flagship', data: flagshipProject })}
                  className="inline-flex items-center gap-2 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                >
                  <FolderGit2 className="h-3.5 w-3.5 text-sky-400" />
                  GitHub Link (Placeholder)
                </button>
              )}
            </div>
          </div>
        </motion.article>

        {/* SECONDARY & EDITABLE PROJECT CARDS */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {secondaryProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="surface-glass group flex flex-col justify-between overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-sky-400/35"
            >
              <div>
                {/* Stylized Preview Header */}
                <div
                  className={`relative flex h-36 flex-col justify-between bg-gradient-to-br ${project.accent} p-5`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-white/15 bg-slate-950/60 px-2.5 py-1 font-mono text-[10px] text-sky-200 backdrop-blur">
                      {project.status}
                    </span>
                    {project.isPlaceholder ? (
                      <Layers className="h-4 w-4 text-violet-300" />
                    ) : (
                      <Code2 className="h-4 w-4 text-sky-300" />
                    )}
                  </div>
                  <p className="font-mono text-[10px] tracking-wider text-white/75 uppercase">
                    {project.previewLabel}
                  </p>
                </div>

                <div className="p-6">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-sky-600 dark:text-sky-400 uppercase">
                    {project.category}
                  </p>
                  <h4 className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)]">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-2 py-1 font-mono text-[10px] text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-6 py-4">
                <button
                  type="button"
                  onClick={() => onSelectProject({ type: 'secondary', data: project })}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 transition hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300"
                >
                  View Details
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  {project.isPlaceholder ? 'Editable Slot' : 'Active Build'}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
