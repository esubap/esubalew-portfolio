import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { profile } from '../data/profile';
import SectionHeading from './SectionHeading';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [validatedDraft, setValidatedDraft] = useState(null);
  const [copiedKey, setCopiedKey] = useState('');

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(''), 1800);
    } catch {
      // Fallback ignored silently if clipboard blocked
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      next.message = 'Please write a message of at least 15 characters.';
    }
    return next;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (validatedDraft) setValidatedDraft(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const draftText = `From: ${form.name.trim()} <${form.email.trim()}>\nSubject: ${form.subject.trim()}\n\n${form.message.trim()}`;
    setValidatedDraft(draftText);
  };

  const contactItems = [
    {
      key: 'email',
      label: 'Email',
      value: profile.contact.email,
      href: `mailto:${profile.contact.email}`,
      icon: Mail,
      placeholder: profile.contact.isEmailPlaceholder,
    },
    {
      key: 'github',
      label: 'GitHub',
      value: profile.contact.githubHandle,
      href: profile.contact.githubUrl,
      icon: Github,
      placeholder: profile.contact.isGithubPlaceholder,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: profile.contact.linkedinHandle,
      href: profile.contact.linkedinUrl,
      icon: Linkedin,
      placeholder: profile.contact.isLinkedinPlaceholder,
    },
  ];

  const mailtoDraftUrl = validatedDraft
    ? `mailto:${profile.contact.email}?subject=${encodeURIComponent(form.subject.trim())}&body=${encodeURIComponent(
        `Hi Esubalew,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`,
      )}`
    : '#';

  return (
    <section id="contact" className="relative scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="06 / Contact"
          title="Let's connect and build something meaningful."
          subtitle="Whether it's a software project idea, internship opportunity, collaboration, or feedback on my work — feel free to reach out."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          {/* Left Column — Direct Contact Placeholders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="surface-glass rounded-2xl p-6">
              <p className="font-mono text-[11px] tracking-[0.18em] text-sky-600 dark:text-sky-400 uppercase">
                Contact Channels
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {profile.availabilityNote}. Replace the placeholder links below directly inside{' '}
                <span className="font-mono text-sky-600 dark:text-sky-400">
                  src/data/profile.js
                </span>
                .
              </p>

              <div className="mt-5 space-y-3">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-3.5 transition hover:border-sky-400/35"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-500 dark:text-sky-400">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-display text-xs font-semibold text-[var(--text-primary)]">
                              {item.label}
                            </span>
                            {item.placeholder && (
                              <span className="rounded bg-amber-500/12 px-1.5 py-0.5 font-mono text-[9px] text-amber-700 dark:text-amber-300">
                                Placeholder
                              </span>
                            )}
                          </div>
                          <p className="truncate font-mono text-xs text-[var(--text-muted)]">
                            {item.value}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(item.key, item.value)}
                        aria-label={`Copy ${item.label}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition hover:border-sky-400/40 hover:text-sky-500 dark:hover:text-sky-400"
                      >
                        {copiedKey === item.key ? (
                          <Check className="h-4 w-4 text-emerald-400" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Honest Technical Note */}
            <div className="flex items-start gap-3 rounded-2xl border border-violet-500/25 bg-violet-500/8 p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet-500 dark:text-violet-400" />
              <p>
                <strong className="text-[var(--text-primary)]">No fake sending:</strong> This form
                validates your message on the client side, then helps you copy it or open a
                pre-filled email draft until a real backend or email service (like Formspree or
                EmailJS) is configured.
              </p>
            </div>
          </motion.div>

          {/* Right Column — Validated Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="surface-glass-strong rounded-3xl p-6 sm:p-8"
          >
            <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              Send a Message
            </h3>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              All fields are validated before preparing your message draft.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] text-[var(--text-secondary)] uppercase"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="e.g. Abebe Bekele"
                  className={`w-full rounded-xl border bg-[var(--bg-primary)]/70 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 transition focus:outline-none ${
                    errors.name
                      ? 'border-rose-500/70 focus:border-rose-400'
                      : 'border-[var(--border-subtle)] focus:border-sky-400/60'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500 dark:text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] text-[var(--text-secondary)] uppercase"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="you@example.com"
                  className={`w-full rounded-xl border bg-[var(--bg-primary)]/70 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 transition focus:outline-none ${
                    errors.email
                      ? 'border-rose-500/70 focus:border-rose-400'
                      : 'border-[var(--border-subtle)] focus:border-sky-400/60'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500 dark:text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-[11px] text-[var(--text-secondary)] uppercase"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={handleChange('subject')}
                placeholder="Project collaboration, feedback, or question"
                className={`w-full rounded-xl border bg-[var(--bg-primary)]/70 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 transition focus:outline-none ${
                  errors.subject
                    ? 'border-rose-500/70 focus:border-rose-400'
                    : 'border-[var(--border-subtle)] focus:border-sky-400/60'
                }`}
              />
              {errors.subject && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500 dark:text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-[11px] text-[var(--text-secondary)] uppercase"
                >
                  Message
                </label>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  {form.message.length} chars
                </span>
              </div>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={handleChange('message')}
                placeholder="Write your message here..."
                className={`w-full resize-none rounded-xl border bg-[var(--bg-primary)]/70 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 transition focus:outline-none ${
                  errors.message
                    ? 'border-rose-500/70 focus:border-rose-400'
                    : 'border-[var(--border-subtle)] focus:border-sky-400/60'
                }`}
              />
              {errors.message && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500 dark:text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-brand px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(59,130,246,0.75)] transition hover:brightness-110"
            >
              <Send className="h-4 w-4" />
              Validate &amp; Prepare Message
            </button>

            {validatedDraft && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs"
              >
                <p className="font-semibold text-emerald-700 dark:text-emerald-300">
                  Message validated — not sent automatically.
                </p>
                <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                  No backend email service is connected yet. Copy your validated draft or open it in
                  your email client once your real email is added to{' '}
                  <span className="font-mono">src/data/profile.js</span>.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy('draft', validatedDraft)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-[var(--bg-primary)]/80 px-3 py-2 font-medium text-[var(--text-primary)] transition hover:border-emerald-400"
                  >
                    {copiedKey === 'draft' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copiedKey === 'draft' ? 'Copied!' : 'Copy Message Draft'}
                  </button>
                  <a
                    href={mailtoDraftUrl}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 font-medium text-white transition hover:bg-emerald-500"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Open Email Draft
                  </a>
                </div>
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
