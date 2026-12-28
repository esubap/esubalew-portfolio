import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const isCenter = align === 'center';
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.22em] text-sky-600 dark:text-sky-400 uppercase ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="h-[1px] w-7 bg-gradient-brand" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3.5 text-base leading-relaxed text-[var(--text-secondary)]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
