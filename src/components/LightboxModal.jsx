import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, Bookmark, ArrowUpRight } from 'lucide-react';
import SafeImage from './SafeImage.jsx';
import { useStudio } from '../context/StudioContext.jsx';
import { EDITORIAL_EASE } from './MotionPrimitives.jsx';

export default function LightboxModal({ item, onClose, onPrev, onNext, hasPrev, hasNext }) {
  const { savedLooks, toggleSavedLook } = useStudio();
  const isSaved = item ? savedLooks.includes(item.id) : false;

  useEffect(() => {
    if (!item) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      if (e.key === 'ArrowRight' && hasNext) onNext();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [item, onClose, onPrev, onNext, hasPrev, hasNext]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] bg-[#2D141C]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 md:p-10"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[90vh] bg-[#FAF8F4] text-[#4A2530] grid grid-cols-1 md:grid-cols-12 overflow-y-auto md:overflow-hidden border border-[#F1DCE3]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-20 w-10 h-10 bg-white/95 text-[#4A2530] border border-[#F1DCE3] flex items-center justify-center hover:bg-[#E62E6B] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:col-span-7 relative bg-[#FBE9F0] flex items-center justify-center min-h-[300px] md:min-h-[540px] max-h-[58vh] md:max-h-[90vh]">
              <SafeImage
                src={item.image}
                alt={item.alt}
                fallbackTitle={item.monogramTitle || item.title}
                fallbackSubtitle={item.monogramSubtitle || item.summary}
                loading="eager"
                className={`w-full h-full object-cover ${item.imagePosition || 'object-top'}`}
              />
              {hasPrev && (
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous look"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 text-[#4A2530] flex items-center justify-center hover:bg-[#E62E6B] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}
              {hasNext && (
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next look"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 text-[#4A2530] flex items-center justify-center hover:bg-[#E62E6B] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 md:overflow-y-auto md:max-h-[90vh]">
              <div>
                <p className="text-xs text-[#5C4E52] tracking-wide">
                  {item.categoryLabel} · {item.finish} · {item.year}
                </p>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#4A2530] leading-tight">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#5C4E52]">
                  {item.summary}
                </p>

                <dl className="mt-6 pt-5 border-t border-[#F1DCE3] space-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-[#5C4E52]">Technique</dt>
                    <dd className="text-[#4A2530]">{item.technique}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5C4E52]">Hair Styling</dt>
                    <dd className="text-[#4A2530]">{item.hair}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5C4E52]">Lighting Environment</dt>
                    <dd className="text-[#4A2530]">{item.lighting}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5C4E52]">Location</dt>
                    <dd className="text-[#4A2530]">{item.location}</dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#F1DCE3]">
                <button
                  type="button"
                  onClick={() => toggleSavedLook(item.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSaved
                      ? 'bg-[#FBE9F0] border-[#E62E6B] text-[#C8215A]'
                      : 'bg-white border-[#F1DCE3] text-[#4A2530] hover:border-[#4A2530]'
                  }`}
                >
                  <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                  {isSaved ? 'Saved' : 'Save Look'}
                </button>
                <Link
                  to={`/portfolio/${item.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm bg-[#E62E6B] text-white hover:bg-[#D6245F] transition-colors whitespace-nowrap shrink-0"
                >
                  Full Breakdown
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
