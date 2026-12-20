import { motion, useReducedMotion } from 'framer-motion';

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

export function Reveal({ children, delay = 0, y = 24, className = '' }) {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.52, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({ children, className = '' }) {
  return <div className={className}>{children}</div>;
}

export function StaggerItem({ children, className = '', delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MarqueeDivider({ text = 'Bridal · Engagement · Party · Editorial · Self-Grooming · Academy' }) {
  const items = Array.from({ length: 6 });
  return (
    <div
      className="w-full overflow-hidden border-y border-[#F1DCE3] bg-[#FBE9F0]/60 py-3.5 select-none"
      aria-hidden="true"
    >
      <div className="marquee-track flex items-center gap-10 text-xs tracking-[0.2em] text-[#4A2530]/80 uppercase">
        {items.map((_, idx) => (
          <span key={idx} className="whitespace-nowrap font-normal">
            {text}
            <span className="ml-10 text-[#C8215A]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
