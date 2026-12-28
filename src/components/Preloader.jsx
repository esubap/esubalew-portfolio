import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Preloader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisible(false);
      onFinish?.();
      return;
    }

    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + 8);
      });
    }, 55);

    const timer = window.setTimeout(() => {
      setVisible(false);
      onFinish?.();
    }, 1050);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timer);
    };
  }, [onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05070d] text-white"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center gap-6 px-6">
            <motion.div
              initial={{ scale: 0.86, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-sky-400/30 bg-[#0b1224] shadow-[0_0_50px_-10px_rgba(56,189,248,0.4)]"
            >
              <span className="font-display text-3xl font-bold tracking-tight text-gradient">
                P.
              </span>
              <span className="absolute -inset-2 rounded-[20px] border border-violet-500/20 animate-orbit" />
            </motion.div>

            <div className="text-center">
              <p className="font-mono text-xs tracking-[0.28em] text-sky-400/90 uppercase">
                Esubalew Shenkute
              </p>
              <p className="mt-1 font-display text-sm text-slate-400">
                Initializing digital workspace
              </p>
            </div>

            <div className="w-52 overflow-hidden rounded-full bg-slate-800/80 h-[3px]">
              <motion.div
                className="h-full bg-gradient-brand"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.12 }}
              />
            </div>

            <span className="font-mono text-[11px] tabular-nums text-slate-500">
              {String(progress).padStart(3, '0')}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
