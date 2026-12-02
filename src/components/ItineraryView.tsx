import { Check, Clock, MapPin, RotateCcw } from 'lucide-react';
import type { CityItinerary, ItineraryDay } from '../data/itineraries';
import { CityImage } from './CityImage';

interface ItineraryViewProps {
  itinerary: CityItinerary;
  selectedDay: 'all' | 1 | 2 | 3;
  onSelectDay: (day: 'all' | 1 | 2 | 3) => void;
  completedIds: Record<string, boolean>;
  onToggleComplete: (activityId: string) => void;
  onResetCompleted: () => void;
}

export function ItineraryView({
  itinerary,
  selectedDay,
  onSelectDay,
  completedIds,
  onToggleComplete,
  onResetCompleted,
}: ItineraryViewProps) {
  const totalStops = itinerary.days.reduce((sum, day) => sum + day.activities.length, 0);
  const completedCount = itinerary.days.reduce(
    (sum, day) =>
      sum + day.activities.filter((activity) => Boolean(completedIds[activity.id])).length,
    0
  );

  const visibleDays: ItineraryDay[] =
    selectedDay === 'all'
      ? itinerary.days
      : itinerary.days.filter((day) => day.dayNumber === selectedDay);

  return (
    <section aria-label={`${itinerary.city} 3-day travel itinerary`} className="space-y-10">
      {/* City Header 2-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pb-10 border-b border-stone-200">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 tracking-wide">
              <span>{itinerary.country}</span>
              <span aria-hidden="true">·</span>
              <span>{itinerary.region}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">3 Days</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{totalStops} Scheduled Stops</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-stone-900 text-balance">
              {itinerary.city}
            </h2>

            <p className="text-lg font-medium text-stone-700 max-w-2xl leading-snug">
              {itinerary.tagline}
            </p>

            <p className="text-base text-stone-600 leading-relaxed max-w-2xl">
              {itinerary.summary}
            </p>
          </div>

          {/* Operational Practical Notes Grid */}
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-stone-200">
            <div>
              <dt className="text-xs font-medium text-stone-500">Walking Pace</dt>
              <dd className="mt-1 text-sm text-stone-800">{itinerary.walkingFocus}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-stone-500">Getting Around</dt>
              <dd className="mt-1 text-sm text-stone-800">{itinerary.transitNote}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-stone-500">Field Note</dt>
              <dd className="mt-1 text-sm text-stone-800">{itinerary.localNote}</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5">
          <CityImage
            key={itinerary.id}
            src={itinerary.imageUrl}
            alt={itinerary.imageAlt}
            city={itinerary.city}
            caption={itinerary.imageCaption}
          />
        </div>
      </div>

      {/* Day Filter & Progress Toolbar */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div
          role="tablist"
          aria-label="Filter itinerary by day"
          className="inline-flex items-center gap-1 p-1 bg-stone-200/70 rounded-lg self-start overflow-x-auto max-w-full"
        >
          {(
            [
              { value: 'all', label: 'All 3 Days' },
              { value: 1, label: 'Day 1' },
              { value: 2, label: 'Day 2' },
              { value: 3, label: 'Day 3' },
            ] as const
          ).map((tab) => {
            const isActive = selectedDay === tab.value;
            return (
              <button
                key={String(tab.value)}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectDay(tab.value)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                  isActive
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 text-xs text-stone-600">
          <span className="tabular-nums">
            <strong className="font-semibold text-stone-900">{completedCount}</strong> of{' '}
            {totalStops} stops checked
          </span>
          {completedCount > 0 && (
            <>
              <span aria-hidden="true" className="text-stone-300">
                ·
              </span>
              <button
                type="button"
                onClick={onResetCompleted}
                className="inline-flex items-center gap-1.5 text-stone-600 hover:text-stone-900 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1.5 px-2 rounded-md hover:bg-stone-200/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset checklist
              </button>
            </>
          )}
        </div>
      </div>

      {/* Structured Daily Schedules */}
      <div className="space-y-12">
        {visibleDays.map((day) => (
          <article
            key={day.dayNumber}
            className="bg-white border border-stone-200 rounded-xl overflow-hidden print-break-avoid"
          >
            {/* Day Header */}
            <header className="px-6 py-6 sm:px-8 border-b border-stone-200 bg-stone-50/70">
              <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm font-medium text-[#1E3A8A] tabular-nums">
                    Day 0{day.dayNumber}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
                    {day.title}
                  </h3>
                </div>
                <p className="text-xs text-stone-500 font-medium">{day.neighborhoodFocus}</p>
              </div>
              <p className="mt-2 text-sm text-stone-600 max-w-3xl leading-relaxed">
                {day.summary}
              </p>
            </header>

            {/* Activity Timeline Rows */}
            <ul className="divide-y divide-stone-200">
              {day.activities.map((activity) => {
                const isDone = Boolean(completedIds[activity.id]);

                return (
                  <li
                    key={activity.id}
                    className={`px-6 py-5 sm:px-8 transition-colors duration-150 ${
                      isDone ? 'bg-stone-50/80' : 'hover:bg-stone-50/50'
                    }`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
                      {/* Time Column */}
                      <div className="md:col-span-2 flex md:flex-col items-baseline md:items-start gap-2.5 md:gap-0.5 pt-0.5">
                        <time
                          dateTime={activity.time}
                          className="font-mono text-base font-medium text-stone-900 tabular-nums"
                        >
                          {activity.time}
                        </time>
                        <span className="text-xs text-stone-500">{activity.period}</span>
                      </div>

                      {/* Activity Content Column */}
                      <div className="md:col-span-9 space-y-2">
                        <div className="space-y-1">
                          <h4
                            className={`text-base sm:text-lg font-semibold leading-snug transition-colors ${
                              isDone ? 'line-through text-stone-500' : 'text-stone-900'
                            }`}
                          >
                            {activity.title}
                          </h4>

                          {/* Unboxed Metadata Line */}
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500">
                            <span className="inline-flex items-center gap-1 text-stone-600">
                              <MapPin className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
                              {activity.location}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{activity.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 tabular-nums">
                              <Clock className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
                              {activity.duration}
                            </span>
                          </div>
                        </div>

                        <p className="text-sm sm:text-[15px] text-stone-700 leading-relaxed max-w-3xl">
                          {activity.description}
                        </p>

                        <p className="text-xs text-stone-600 bg-stone-50 border border-stone-200/80 rounded-lg px-3.5 py-2.5 max-w-3xl leading-relaxed">
                          <span className="font-semibold text-stone-800">Note: </span>
                          {activity.tip}
                        </p>
                      </div>

                      {/* Interactive Checklist Toggle */}
                      <div className="no-print md:col-span-1 flex md:justify-end">
                        <button
                          type="button"
                          onClick={() => onToggleComplete(activity.id)}
                          aria-pressed={isDone}
                          aria-label={
                            isDone
                              ? `Unmark ${activity.title} as visited`
                              : `Mark ${activity.title} as visited`
                          }
                          className={`min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                            isDone
                              ? 'bg-[#1E3A8A] border-[#1E3A8A] text-white'
                              : 'bg-white border-stone-300 text-stone-400 hover:border-stone-400 hover:text-stone-700'
                          }`}
                        >
                          <Check className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
