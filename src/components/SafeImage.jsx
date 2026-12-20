import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Rabina Mahato',
  fallbackSubtitle = 'Editorial Study',
  loading = 'lazy',
}) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#FBE9F0] text-[#4A2530] p-6 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 text-[#C8215A] mb-3" strokeWidth={1.5} />
        <p className="font-serif text-xl sm:text-2xl leading-snug">{fallbackTitle}</p>
        {fallbackSubtitle && (
          <p className="mt-2 text-xs text-[#5C4E52] max-w-[22ch] leading-relaxed">
            {fallbackSubtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}
