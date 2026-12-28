import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative border-t border-[var(--border-subtle)] px-4 pb-10 pt-12 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-500/10 font-display text-xs font-bold text-gradient">
                ES
              </span>
              <span className="font-display text-lg font-bold text-[var(--text-primary)]">
                {profile.fullName}{' '}
                <span className="font-mono text-xs font-normal text-[var(--text-muted)]">
                  ({profile.nickname})
                </span>
              </span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[var(--text-muted)]">
              {profile.roleLine} • {profile.location}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[var(--text-secondary)]">
            {profile.navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.id);
                }}
                className="transition hover:text-sky-500 dark:hover:text-sky-400"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-[var(--text-muted)]">
            © {new Date().getFullYear()} {profile.fullName}. Built with React, Vite, Tailwind CSS
            &amp; Framer Motion.
          </p>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${profile.contact.email}`}
              aria-label="Email placeholder"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition hover:border-sky-400/40 hover:text-sky-500 dark:hover:text-sky-400"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
            <a
              href={profile.contact.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub placeholder"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition hover:border-sky-400/40 hover:text-sky-500 dark:hover:text-sky-400"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
            <a
              href={profile.contact.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn placeholder"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition hover:border-sky-400/40 hover:text-sky-500 dark:hover:text-sky-400"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
