import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, FileText, Info, X } from 'lucide-react';
import { profile } from '../data/profile';

export default function CVModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cv-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="CV preview and download"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.26 }}
            onClick={(e) => e.stopPropagation()}
            className="surface-glass-strong relative w-full max-w-lg rounded-3xl border border-[var(--border-subtle)] p-6 shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV dialog"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition hover:border-sky-400/50 hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/10 text-sky-400">
              <FileText className="h-6 w-6" />
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text-primary)]">
              CV Template &amp; Preview
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              To keep your portfolio honest and accurate, this includes a clean, print-ready HTML
              CV template containing only your verified details. Update your university name and
              contact info, then print or save as PDF.
            </p>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-violet-500/25 bg-violet-500/10 p-3.5 text-xs text-[var(--text-secondary)]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
              <span>{profile.cv.lastUpdatedNote}</span>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={profile.cv.fileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-brand px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
              >
                <ExternalLink className="h-4 w-4" />
                Open &amp; Print / PDF
              </a>
              <a
                href={profile.cv.fileUrl}
                download={profile.cv.downloadFilename}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-sky-400/40"
              >
                <Download className="h-4 w-4" />
                Download
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
