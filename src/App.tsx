import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Printer, Search, X } from 'lucide-react';
import {
  BUILT_IN_ITINERARIES,
  findItineraryByCity,
  type CityItinerary,
} from './data/itineraries';
import { ItineraryView } from './components/ItineraryView';
import { PackingListSection } from './components/PackingListSection';
import { UnsupportedCityNotice } from './components/UnsupportedCityNotice';

const STORAGE_KEY = 'wayfarer_checked_stops_v1';
const PACKING_STORAGE_KEY = 'wayfarer_packed_items_v1';

export default function App() {
  const [query, setQuery] = useState('');
  const [activeItinerary, setActiveItinerary] = useState<CityItinerary>(BUILT_IN_ITINERARIES[0]);
  const [unsupportedCity, setUnsupportedCity] = useState<string | null>(null);
  const [emptyError, setEmptyError] = useState(false);
  const [selectedDay, setSelectedDay] = useState<'all' | 1 | 2 | 3>('all');
  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [packedIds, setPackedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(PACKING_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PACKING_STORAGE_KEY, JSON.stringify(packedIds));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }, [packedIds]);

  function handleSelectCity(city: CityItinerary) {
    setActiveItinerary(city);
    setUnsupportedCity(null);
    setEmptyError(false);
    setSelectedDay('all');
    setQuery(city.city);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();

    if (!trimmed) {
      setEmptyError(true);
      inputRef.current?.focus();
      return;
    }

    setEmptyError(false);
    const matched = findItineraryByCity(trimmed);

    if (matched) {
      setActiveItinerary(matched);
      setUnsupportedCity(null);
      setSelectedDay('all');
    } else {
      setUnsupportedCity(trimmed);
    }
  }

  function handleClearInput() {
    setQuery('');
    setEmptyError(false);
    inputRef.current?.focus();
  }

  function handleReturnToDefault() {
    setUnsupportedCity(null);
    setEmptyError(false);
    setQuery('');
    setSelectedDay('all');
    setActiveItinerary(BUILT_IN_ITINERARIES[0]);
  }

  function handleToggleComplete(activityId: string) {
    setCompletedIds((prev) => ({
      ...prev,
      [activityId]: !prev[activityId],
    }));
  }

  function handleResetCompletedForCity() {
    const cityActivityIds = new Set(
      activeItinerary.days.flatMap((day) => day.activities.map((a) => a.id))
    );
    setCompletedIds((prev) => {
      const next: Record<string, boolean> = {};
      for (const [id, checked] of Object.entries(prev)) {
        if (!cityActivityIds.has(id) && checked) {
          next[id] = true;
        }
      }
      return next;
    });
  }

  function handleTogglePacked(itemId: string) {
    setPackedIds((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  }

  function handleResetPackedForCity() {
    const cityPackingIds = new Set(activeItinerary.packingList.map((item) => item.id));
    setPackedIds((prev) => {
      const next: Record<string, boolean> = {};
      for (const [id, checked] of Object.entries(prev)) {
        if (!cityPackingIds.has(id) && checked) {
          next[id] = true;
        }
      }
      return next;
    });
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#1C1917]">
      {/* Top Bar: 3-Zone Editorial Header */}
      <header className="no-print border-b border-stone-200 bg-[#F8F7F4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleReturnToDefault();
            }}
            className="font-serif text-2xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            Wayfarer
          </a>

          {/* Zone 2: Built-in City Links */}
          <nav
            aria-label="Built-in city guides"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600"
          >
            {BUILT_IN_ITINERARIES.map((item) => {
              const isCurrent = !unsupportedCity && activeItinerary.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectCity(item)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] ${
                    isCurrent
                      ? 'text-[#1E3A8A] border-[#1E3A8A]'
                      : 'border-transparent hover:text-stone-900 hover:border-stone-300'
                  }`}
                >
                  {item.city}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              disabled={Boolean(unsupportedCity)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-stone-300 bg-white text-stone-800 hover:border-stone-400 hover:bg-stone-50 disabled:opacity-45 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Print Plan
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-12">
        {/* City Search & Generator Controls */}
        <section aria-label="Choose a city itinerary" className="no-print pb-10 border-b border-stone-200">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-stone-900 text-balance">
              Three-Day City Itineraries
            </h1>
            <p className="text-base text-stone-600 leading-relaxed max-w-2xl">
              Enter a city to load a timed three-day schedule organized by neighborhood, pace, and
              local openings—ready offline without an API key.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-2xl"
          >
            <div className="relative flex-1">
              <label htmlFor="city-search" className="sr-only">
                City name
              </label>
              <Search
                className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                id="city-search"
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (emptyError) setEmptyError(false);
                }}
                placeholder="Enter a city name (Rome, Paris, Tokyo, New York)..."
                autoComplete="off"
                aria-invalid={emptyError}
                aria-describedby={emptyError ? 'city-search-error' : undefined}
                className={`w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-lg bg-white border text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 transition-colors ${
                  emptyError
                    ? 'border-red-600 focus:border-red-600'
                    : 'border-stone-300 focus:border-[#1E3A8A]'
                }`}
              />
              {query && (
                <button
                  type="button"
                  onClick={handleClearInput}
                  aria-label="Clear city input"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-md text-stone-400 hover:text-stone-700 hover:bg-stone-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E3A8A]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="submit"
              className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1E3A8A] text-white text-sm font-medium hover:bg-[#172E6E] active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              Generate Itinerary
            </button>
          </form>

          {emptyError && (
            <p id="city-search-error" role="alert" className="mt-2 text-xs font-medium text-red-700">
              Please enter a city name such as Rome, Paris, Tokyo, or New York.
            </p>
          )}

          {/* Quick-Select Cities */}
          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-stone-500">
            <span>Built-in guides:</span>
            {BUILT_IN_ITINERARIES.map((item, idx) => {
              const isSelected = !unsupportedCity && activeItinerary.id === item.id;
              return (
                <span key={item.id} className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectCity(item)}
                    className={`font-medium transition-colors cursor-pointer py-1 px-0.5 underline-offset-4 focus-visible:outline-2 focus-visible:outline-[#1E3A8A] ${
                      isSelected
                        ? 'text-[#1E3A8A] underline'
                        : 'text-stone-700 hover:text-stone-900 hover:underline'
                    }`}
                  >
                    {item.city}
                  </button>
                  {idx < BUILT_IN_ITINERARIES.length - 1 && (
                    <span aria-hidden="true" className="text-stone-300">
                      ·
                    </span>
                  )}
                </span>
              );
            })}
          </div>
        </section>

        {/* Active Content: Either Structured 3-Day Itinerary or Friendly Notice */}
        {unsupportedCity ? (
          <UnsupportedCityNotice
            searchedCity={unsupportedCity}
            onSelectCity={handleSelectCity}
            onClearSearch={handleReturnToDefault}
          />
        ) : (
          <div className="space-y-12">
            <ItineraryView
              itinerary={activeItinerary}
              selectedDay={selectedDay}
              onSelectDay={setSelectedDay}
              completedIds={completedIds}
              onToggleComplete={handleToggleComplete}
              onResetCompleted={handleResetCompletedForCity}
            />
            <PackingListSection
              city={activeItinerary.city}
              items={activeItinerary.packingList}
              packedIds={packedIds}
              onTogglePacked={handleTogglePacked}
              onResetPacked={handleResetPackedForCity}
            />
          </div>
        )}
      </main>

      {/* Clean Editorial Footer */}
      <footer className="no-print border-t border-stone-200 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>Wayfarer · Built-in offline 3-day guides for Rome, Paris, Tokyo, and New York.</p>
          <div className="flex items-center gap-4">
            {BUILT_IN_ITINERARIES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  handleSelectCity(item);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-stone-900 transition-colors cursor-pointer"
              >
                {item.city}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
