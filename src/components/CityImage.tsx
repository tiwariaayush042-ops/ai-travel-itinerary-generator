import { useState } from 'react';
import { Compass } from 'lucide-react';

interface CityImageProps {
  src: string;
  alt: string;
  city: string;
  caption: string;
}

export function CityImage({ src, alt, city, caption }: CityImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="flex flex-col h-full">
      <div className="relative w-full h-full min-h-[260px] lg:min-h-[340px] overflow-hidden rounded-lg border border-stone-200 bg-stone-100">
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-stone-100 via-stone-200/70 to-stone-100 text-stone-700">
            <Compass className="w-8 h-8 text-stone-400 mb-3" strokeWidth={1.5} />
            <p className="font-serif text-2xl font-semibold text-stone-800">{city}</p>
            <p className="text-xs text-stone-500 mt-1">Three-Day City Field Guide</p>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 text-xs font-serif italic text-stone-500">
        {caption}
      </figcaption>
    </figure>
  );
}
