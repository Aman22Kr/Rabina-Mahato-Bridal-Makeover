import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { EDITORIAL_EASE } from './MotionPrimitives.jsx';

export default function FaqAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-[#F1DCE3] border-y border-[#F1DCE3]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-start justify-between gap-6 text-left group cursor-pointer"
            >
              <span className="font-serif text-lg sm:text-xl text-[#4A2530] group-hover:text-[#C8215A] transition-colors leading-snug">
                {item.q}
              </span>
              <span
                className={`mt-1 shrink-0 text-[#C8215A] transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              >
                <ChevronDown className="w-5 h-5" strokeWidth={1.6} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
                  className="overflow-hidden"
                >
                  <p className="pt-3 pr-8 text-[15px] leading-relaxed text-[#5C4E52] max-w-[70ch]">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
