export default function AdPlaceholder({ variant = 'banner', className = '' }) {
  return (
    <aside
      aria-label="Advertisement placeholder"
      className={`max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 py-6 sm:py-8 ${className}`}
    >
      <div
        className={`w-full border border-[#F1DCE3] bg-[#FAF8F4] flex flex-col sm:flex-row items-center justify-between gap-3 px-6 py-4 ${
          variant === 'compact' ? 'min-h-[76px]' : 'min-h-[96px]'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 text-center sm:text-left">
          <span className="text-[11px] tracking-[0.16em] uppercase text-[#5C4E52]">
            Advertisement
          </span>
          <span className="hidden sm:inline text-[#F1DCE3]" aria-hidden="true">
            |
          </span>
          <span className="text-sm text-[#4A2530]/80">
            Reserved sponsor display slot · 728 × 90 responsive banner area
          </span>
        </div>
        <span className="text-xs text-[#5C4E52] whitespace-nowrap shrink-0">
          Ad placement placeholder
        </span>
      </div>
    </aside>
  );
}
