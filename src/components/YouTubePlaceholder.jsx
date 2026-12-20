import { Film, Play } from 'lucide-react';

export default function YouTubePlaceholder({
  title = 'Behind-the-Scenes Video',
  subtitle = 'Video preview',
  aspect = 'aspect-video',
  note = 'Video area reserved — YouTube preview',
  thumbnail = null,
  className = '',
}) {
  return (
    <div className={`flex flex-col ${className}`}>
      <div
        className={`group relative w-full ${aspect} bg-[#FAF8F4] border border-[#F1DCE3] overflow-hidden flex flex-col items-center justify-center p-6 text-center`}
        role="img"
        aria-label={`${title} — video preview`}
      >
        {thumbnail ? (
          <>
            <img
              src={thumbnail}
              alt={title}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4A2530]/85 via-[#4A2530]/35 to-[#4A2530]/15" />
            <div className="relative z-10 flex flex-col items-center justify-between h-full w-full py-2">
              <div />
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white/90 text-[#C8215A] shadow-sm transition-transform duration-300 group-hover:scale-110">
                <Play className="w-5 h-5 ml-0.5 fill-current" strokeWidth={1.6} />
              </div>
              <div className="w-full text-left">
                <p className="font-serif text-base sm:text-lg text-white leading-snug">
                  {title}
                </p>
                <p className="mt-1 text-[11px] text-white/80 leading-relaxed">
                  {note}
                </p>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="w-12 h-12 flex items-center justify-center border border-[#E62E6B]/30 bg-white text-[#C8215A] mb-3">
              <Film className="w-5 h-5" strokeWidth={1.6} />
            </div>
            <p className="font-serif text-base sm:text-lg text-[#4A2530] leading-snug max-w-[26ch]">
              {title}
            </p>
            <p className="mt-1.5 text-xs text-[#5C4E52] max-w-[30ch] leading-relaxed">
              {note}
            </p>
          </>
        )}
      </div>
      {subtitle && (
        <p className="mt-2.5 text-xs text-[#5C4E52]">{subtitle}</p>
      )}
    </div>
  );
}
