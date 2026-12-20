import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStudio } from '../context/StudioContext.jsx';
import { EDITORIAL_EASE } from './MotionPrimitives.jsx';

export default function CookieModal() {
  const { cookieModalOpen, setCookieModalOpen, consent, setConsent, clearAllLocalData } = useStudio();

  return (
    <AnimatePresence>
      {cookieModalOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Cookie and local storage preferences"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] bg-[#2D141C]/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          onClick={() => setCookieModalOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white border border-[#F1DCE3] p-6 sm:p-8 text-[#4A2530]"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-serif text-2xl text-[#4A2530]">Storage Preferences</h2>
              <button
                type="button"
                onClick={() => setCookieModalOpen(false)}
                aria-label="Close storage preferences"
                className="w-9 h-9 border border-[#F1DCE3] flex items-center justify-center hover:bg-[#FBE9F0] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#5C4E52]">
              This static website stores your saved moodboard looks, bookmarked guides, search history, and demo enquiry submissions strictly in your browser localStorage. No tracking cookies or backend servers are active.
            </p>
            <p className="mt-2 text-xs text-[#5C4E52]">
              Current preference:{' '}
              <span className="font-medium text-[#4A2530]">
                {consent === 'granted' ? 'Preferences allowed' : consent === 'denied' ? 'Essential only' : 'Not yet selected'}
              </span>
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setConsent('granted');
                  setCookieModalOpen(false);
                }}
                className="px-5 py-2.5 text-sm bg-[#E62E6B] text-white hover:bg-[#D6245F] transition-colors cursor-pointer"
              >
                Allow Preferences
              </button>
              <button
                type="button"
                onClick={() => {
                  setConsent('denied');
                  setCookieModalOpen(false);
                }}
                className="px-5 py-2.5 text-sm bg-white border border-[#4A2530] text-[#4A2530] hover:bg-[#FBE9F0] transition-colors cursor-pointer"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => {
                  clearAllLocalData();
                  setCookieModalOpen(false);
                }}
                className="px-3 py-2.5 text-xs text-[#C8215A] hover:underline cursor-pointer"
              >
                Clear All Saved Data
              </button>
            </div>
            <div className="mt-5 pt-4 border-t border-[#F1DCE3] text-xs text-[#5C4E52]">
              Read our{' '}
              <Link
                to="/policies/cookies"
                onClick={() => setCookieModalOpen(false)}
                className="text-[#C8215A] underline"
              >
                Cookies &amp; Local Storage policy
              </Link>
              .
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
