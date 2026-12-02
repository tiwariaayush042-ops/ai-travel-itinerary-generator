import { Compass } from 'lucide-react';
import { BUILT_IN_ITINERARIES, type CityItinerary } from '../data/itineraries';

interface UnsupportedCityNoticeProps {
  searchedCity: string;
  onSelectCity: (city: CityItinerary) => void;
  onClearSearch: () => void;
}

export function UnsupportedCityNotice({
  searchedCity,
  onSelectCity,
  onClearSearch,
}: UnsupportedCityNoticeProps) {
  return (
    <section
      aria-live="polite"
      className="bg-white border border-stone-200 rounded-xl px-6 py-12 sm:px-12 sm:py-16 text-center max-w-3xl mx-auto"
    >
      <div className="mx-auto w-12 h-12 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-600 mb-5">
        <Compass className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
      </div>

      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 text-balance">
        We don’t have a 3-day guide for “{searchedCity}” yet
      </h2>

      <p className="mt-3 text-base text-stone-600 max-w-xl mx-auto leading-relaxed">
        Wayfarer runs completely offline with no API keys or external connections. Right now, our
        built-in library includes complete 3-day itineraries for four cities. Pick one below to
        explore a structured schedule:
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {BUILT_IN_ITINERARIES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectCity(item)}
            className="px-5 py-2.5 rounded-lg border border-stone-300 bg-white text-sm font-medium text-stone-900 hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            {item.city}, {item.country}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <button
          type="button"
          onClick={onClearSearch}
          className="text-xs font-medium text-stone-500 hover:text-stone-900 underline underline-offset-4 transition-colors cursor-pointer py-2 px-3"
        >
          Return to default itinerary
        </button>
      </div>
    </section>
  );
}
