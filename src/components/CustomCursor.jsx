import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mediaQuery.matches || reducedQuery.matches) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-enabled');

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);
    };

    const handleOver = (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;
      const interactive = target.closest('a, button, [role="button"], input, textarea, select');
      setHovered(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block" aria-hidden="true">
      {/* Precision center dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovered ? 0.5 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed left-0 top-0 h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
      />

      {/* Spring follower ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovered ? 1.75 : 1,
          borderColor: hovered ? 'rgba(139, 92, 246, 0.75)' : 'rgba(56, 189, 248, 0.42)',
          backgroundColor: hovered ? 'rgba(56, 189, 248, 0.08)' : 'rgba(56, 189, 248, 0)',
        }}
        transition={{ duration: 0.18 }}
        className="fixed left-0 top-0 h-8 w-8 rounded-full border"
      />
    </div>
  );
}
