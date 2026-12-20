import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Bookmark, Eye } from 'lucide-react';
import SafeImage from './SafeImage.jsx';
import { useStudio } from '../context/StudioContext.jsx';
import { EDITORIAL_EASE } from './MotionPrimitives.jsx';

export default function PortfolioCard({ item, onOpenLightbox }) {
  const { savedLooks, toggleSavedLook } = useStudio();
  const isSaved = savedLooks.includes(item.id);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
      className="group h-full flex flex-col bg-white border border-[#F1DCE3] overflow-hidden"
    >
      <div className="relative overflow-hidden bg-[#FBE9F0] shrink-0">
        <Link
          to={`/portfolio/${item.slug}`}
          className="block w-full aspect-square overflow-hidden"
        >
          <SafeImage
            src={item.image}
            alt={item.alt}
            fallbackTitle={item.monogramTitle || item.title}
            fallbackSubtitle={item.monogramSubtitle}
            className={`w-full h-full object-cover ${item.imagePosition || 'object-top'} transition-transform duration-700 ease-out group-hover:scale-105`}
          />
        </Link>

        <div className="absolute top-3 right-3 flex items-center gap-2">
          {onOpenLightbox && (
            <button
              type="button"
              onClick={() => onOpenLightbox(item)}
              aria-label={`Quick preview ${item.title}`}
              className="w-9 h-9 bg-white/95 text-[#4A2530] border border-[#F1DCE3] flex items-center justify-center hover:bg-[#E62E6B] hover:text-white transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4" strokeWidth={1.6} />
            </button>
          )}
          <button
            type="button"
            onClick={() => toggleSavedLook(item.id)}
            aria-label={isSaved ? `Remove ${item.title} from saved looks` : `Save ${item.title}`}
            aria-pressed={isSaved}
            className={`w-9 h-9 border flex items-center justify-center transition-colors cursor-pointer ${
              isSaved
                ? 'bg-[#E62E6B] border-[#E62E6B] text-white'
                : 'bg-white/95 border-[#F1DCE3] text-[#4A2530] hover:bg-[#FBE9F0] hover:text-[#C8215A]'
            }`}
          >
            <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} strokeWidth={1.6} />
          </button>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <p className="text-xs text-[#5C4E52] tracking-wide">
            {item.categoryLabel} · {item.finish}
          </p>
          <h3 className="mt-1.5 font-serif text-xl text-[#4A2530] leading-snug group-hover:text-[#C8215A] transition-colors">
            <Link to={`/portfolio/${item.slug}`}>{item.title}</Link>
          </h3>
          <p className="mt-2 text-sm text-[#5C4E52] leading-relaxed line-clamp-2">
            {item.summary}
          </p>
        </div>
        <div className="mt-4 pt-3 border-t border-[#F1DCE3] flex items-center justify-between text-xs text-[#5C4E52]">
          <span>{item.duration}</span>
          <Link
            to={`/portfolio/${item.slug}`}
            className="text-[#C8215A] font-medium hover:underline whitespace-nowrap shrink-0"
          >
            View look →
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
