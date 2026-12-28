import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  FolderGit2,
  Info,
  Layers,
  Receipt,
  Users,
  X,
} from 'lucide-react';

export default function ProjectModal({ selection, onClose }) {
  useEffect(() => {
    if (!selection) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selection, onClose]);

  const isFlagship = selection?.type === 'flagship';
  const project = selection?.data;

  return (
    <AnimatePresence>
      {selection && project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="surface-glass-strong relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[var(--border-subtle)] shadow-2xl"
          >
            {/* Fixed Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-6 pb-4 pt-6 sm:px-8 sm:pt-7">
              <div className="min-w-0">
                <p className="font-mono text-[11px] tracking-[0.18em] text-sky-600 dark:text-sky-400 uppercase">
                  {project.category}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="mt-1 text-sm text-[var(--text-muted)]">{project.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition hover:border-sky-400/50 hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 pb-6 sm:px-8 sm:pb-8">

            {isFlagship ? (
              <div className="mt-6 space-y-6">
                <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-800 dark:text-amber-200">
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{project.disclaimer}</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    Project Overview
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.overview}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 font-display text-base font-semibold text-[var(--text-primary)]">
                    <Users className="h-4 w-4 text-sky-400" />
                    <h4>User Roles &amp; Responsibilities</h4>
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {project.roles.map((role) => (
                      <div
                        key={role.id}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-4"
                      >
                        <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                          {role.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-sky-600 dark:text-sky-400">
                          {role.tagline}
                        </p>
                        <ul className="mt-2.5 space-y-1.5">
                          {role.responsibilities.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 font-display text-base font-semibold text-[var(--text-primary)]">
                    <Receipt className="h-4 w-4 text-violet-400" />
                    <h4>{project.paymentModelNote.title}</h4>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.paymentModelNote.description}
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {project.paymentModelNote.flows.map((flow) => (
                      <div
                        key={flow.label}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-3.5"
                      >
                        <p className="font-display text-xs font-semibold text-[var(--text-primary)]">
                          {flow.label}
                        </p>
                        <p className="mt-1 font-mono text-[10px] text-violet-500 dark:text-violet-300">
                          {flow.parties}
                        </p>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
                          {flow.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/55 p-4">
                    <div className="flex items-center gap-2 font-display text-sm font-semibold text-[var(--text-primary)]">
                      <Layers className="h-4 w-4 text-sky-400" />
                      <h4>Main Functionalities</h4>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {project.functionalities.map((fn) => (
                        <li
                          key={fn}
                          className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                          <span>{fn}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-dashed border-violet-500/35 bg-violet-500/8 p-4">
                    <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                      My Contributions (Editable)
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {project.contributions.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/12 px-4 py-2 font-mono text-[11px] font-medium text-sky-600 transition hover:border-sky-400 hover:bg-sky-500/20 dark:text-sky-300"
                    >
                      <FolderGit2 className="h-3.5 w-3.5 text-sky-400" />
                      <span>{project.githubPlaceholderLabel}</span>
                    </a>
                  ) : (
                    <div className="inline-flex items-center gap-2 rounded-xl border border-dashed border-[var(--border-strong)] px-3.5 py-2 font-mono text-[11px] text-[var(--text-secondary)]">
                      <FolderGit2 className="h-3.5 w-3.5 text-sky-400" />
                      <span>{project.githubPlaceholderLabel}</span>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-5">
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.description}
                </p>
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/55 p-4">
                  <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    Highlights &amp; Structure
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {project.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/12 px-4 py-2.5 font-mono text-[11px] font-medium text-sky-600 transition hover:border-sky-400 hover:bg-sky-500/20 dark:text-sky-300"
                  >
                    <FolderGit2 className="h-3.5 w-3.5 text-sky-400" />
                    <span>{project.githubPlaceholderLabel}</span>
                  </a>
                ) : (
                  <div className="rounded-xl border border-dashed border-[var(--border-strong)] px-4 py-3 font-mono text-[11px] text-[var(--text-muted)]">
                    {project.githubPlaceholderLabel} — edit inside src/data/projects.js
                  </div>
                )}
              </div>
            )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
