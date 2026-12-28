import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Mail,
  Sparkles,
  Terminal,
  Database,
  Layers,
  Shield,
} from 'lucide-react';
import { profile } from '../data/profile';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 + i * 0.08,
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const codeLines = [
  { num: '01', content: 'const developer = {', color: 'text-sky-400' },
  { num: '02', content: '  name: "Esubalew Shenkute",', color: 'text-slate-200' },
  { num: '03', content: '  alias: "Papi",', color: 'text-violet-300' },
  { num: '04', content: '  status: "4th-Year CS Student",', color: 'text-slate-200' },
  { num: '05', content: '  location: "Ethiopia",', color: 'text-emerald-300' },
  { num: '06', content: '  focus: [', color: 'text-sky-300' },
  { num: '07', content: '    "Full-Stack Web Dev",', color: 'text-indigo-200' },
  { num: '08', content: '    "Software Engineering",', color: 'text-indigo-200' },
  { num: '09', content: '    "Databases & Security"', color: 'text-indigo-200' },
  { num: '10', content: '  ],', color: 'text-sky-300' },
  { num: '11', content: '  mindset: "Learning by Building"', color: 'text-amber-300' },
  { num: '12', content: '};', color: 'text-sky-400' },
];

export default function Hero({ onOpenCV }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 8, y: px * 10 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-4 pb-16 pt-28 sm:px-6 lg:pb-20 lg:pt-32"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Left Column — Editorial Identity */}
        <div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-sky-500/10 px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-wider text-sky-600 dark:text-sky-300">
              {profile.statusLabel}
            </span>
          </motion.div>

          {/* Identity Lockup */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <p className="font-display text-sm font-semibold tracking-[0.22em] text-[var(--text-secondary)] uppercase sm:text-base">
              {profile.fullName}
            </p>
            <span className="inline-flex items-center gap-1 rounded-md border border-violet-500/30 bg-violet-500/12 px-2.5 py-0.5 font-mono text-xs font-semibold tracking-widest text-violet-600 dark:text-violet-300">
              <Sparkles className="h-3 w-3" />
              &ldquo;{profile.nickname}&rdquo;
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mt-4 font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl xl:text-[66px]"
          >
            {profile.heroHeadlineTop}
            <br />
            <span className="text-gradient">{profile.heroHeadlineAccent}</span>
          </motion.h1>

          {/* Role line */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-5 font-mono text-xs tracking-wide text-sky-600 dark:text-sky-400 sm:text-[13px]"
          >
            {profile.roleLine}
          </motion.p>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]"
          >
            {profile.heroDescription}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={5}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(59,130,246,0.75)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
            >
              Explore My Projects
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-sky-500 dark:hover:text-sky-400"
            >
              <Mail className="h-4 w-4" />
              Let&apos;s Connect
            </button>

            <button
              type="button"
              onClick={onOpenCV}
              className="inline-flex items-center gap-2 rounded-xl border border-violet-500/25 bg-violet-500/8 px-5 py-3.5 text-sm font-semibold text-violet-700 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-violet-500/14 dark:text-violet-300"
            >
              <Download className="h-4 w-4" />
              Download My CV
            </button>
          </motion.div>

          {/* Subtle honesty anchor strip */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={6}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-subtle)] pt-5 font-mono text-[11px] text-[var(--text-muted)]"
          >
            <span className="flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-sky-400" /> Full-Stack Interest
            </span>
            <span className="flex items-center gap-1.5">
              <Database className="h-3.5 w-3.5 text-violet-400" /> PostgreSQL &amp; SQL
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-indigo-400" /> Cryptography &amp; CS Core
            </span>
          </motion.div>
        </div>

        {/* Right Column — 3D-Inspired Interactive Developer Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
          style={{ perspective: 1200 }}
        >
          {/* Decorative orbital rings behind console */}
          <div
            className="pointer-events-none absolute -inset-8 flex items-center justify-center"
            aria-hidden="true"
          >
            <div className="h-[340px] w-[340px] rounded-full border border-dashed border-sky-400/20 animate-orbit sm:h-[400px] sm:w-[400px]" />
            <div className="absolute h-[260px] w-[260px] rounded-full border border-violet-500/20 animate-orbit-reverse sm:h-[310px] sm:w-[310px]" />
          </div>

          {/* Interactive 3D tilting code console */}
          <motion.div
            onMouseMove={handleCardMove}
            onMouseLeave={resetTilt}
            animate={{ rotateX: tilt.x, rotateY: tilt.y }}
            transition={{ type: 'spring', stiffness: 180, damping: 20 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="border-gradient relative rounded-2xl border border-slate-700/60 bg-[#070d1d]/95 p-1 shadow-[0_32px_80px_-24px_rgba(37,99,235,0.45)] backdrop-blur-xl"
          >
            {/* Window Titlebar */}
            <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <Terminal className="h-3 w-3 text-sky-400" />
                papi.profile.js
              </div>
              <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[9px] text-sky-300">
                ES2026
              </span>
            </div>

            {/* Code body */}
            <div className="overflow-x-auto px-4 py-5 font-mono text-[12px] leading-6 sm:px-5 sm:text-[12.5px]">
              {codeLines.map((line, i) => (
                <motion.div
                  key={line.num}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45 + i * 0.045, duration: 0.3 }}
                  className="flex gap-4 whitespace-pre"
                >
                  <span className="select-none text-slate-600">{line.num}</span>
                  <span className={line.color}>{line.content}</span>
                </motion.div>
              ))}
              <div className="mt-3 flex items-center gap-2 border-t border-slate-800/80 pt-3 text-[11px] text-emerald-400">
                <span>$</span>
                <span className="text-slate-300">status: ready to build</span>
                <span className="inline-block h-3.5 w-1.5 animate-pulse bg-sky-400" />
              </div>
            </div>

            {/* Floating glass stack badges */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-5 -top-5 hidden rounded-xl border border-sky-400/30 bg-[#0b1328]/95 px-3 py-2 shadow-xl backdrop-blur-md sm:flex sm:items-center sm:gap-2"
            >
              <span className="h-2 w-2 rounded-full bg-sky-400" />
              <span className="font-mono text-[11px] font-medium text-sky-200">React • Tailwind</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="absolute -bottom-5 -right-4 hidden rounded-xl border border-violet-400/30 bg-[#0b1328]/95 px-3.5 py-2 shadow-xl backdrop-blur-md sm:flex sm:items-center sm:gap-2"
            >
              <Database className="h-3.5 w-3.5 text-violet-400" />
              <span className="font-mono text-[11px] font-medium text-violet-200">
                PostgreSQL • Python
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          scrollTo('about');
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[var(--text-muted)] transition hover:text-sky-400 md:flex"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        <span className="relative h-8 w-[1px] overflow-hidden bg-[var(--border-subtle)]">
          <span className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-sky-400 to-violet-500 animate-bounce" />
        </span>
      </motion.a>
    </section>
  );
}
