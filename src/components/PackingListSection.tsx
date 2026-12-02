import { Briefcase, Check, RotateCcw } from 'lucide-react';
import type { PackingItem } from '../data/itineraries';

interface PackingListSectionProps {
  city: string;
  items: PackingItem[];
  packedIds: Record<string, boolean>;
  onTogglePacked: (itemId: string) => void;
  onResetPacked: () => void;
}

export function PackingListSection({
  city,
  items,
  packedIds,
  onTogglePacked,
  onResetPacked,
}: PackingListSectionProps) {
  const packedCount = items.filter((item) => Boolean(packedIds[item.id])).length;

  return (
    <section
      aria-label={`Packing list for ${city}`}
      className="pt-4 print-break-avoid"
    >
      <article className="bg-white border border-stone-200 rounded-xl overflow-hidden">
        {/* Section Header */}
        <header className="px-6 py-6 sm:px-8 border-b border-stone-200 bg-stone-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <Briefcase className="w-4 h-4 text-[#1E3A8A]" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
                Packing List for {city}
              </h3>
            </div>
            <p className="text-sm text-stone-600">
              Five built-in essentials matched to {city}’s walking terrain, transit, and local stops.
            </p>
          </div>

          <div className="no-print flex items-center gap-4 text-xs text-stone-600 shrink-0">
            <span className="tabular-nums">
              <strong className="font-semibold text-stone-900">{packedCount}</strong> of{' '}
              {items.length} packed
            </span>
            {packedCount > 0 && (
              <>
                <span aria-hidden="true" className="text-stone-300">
                  ·
                </span>
                <button
                  type="button"
                  onClick={onResetPacked}
                  className="inline-flex items-center gap-1.5 text-stone-600 hover:text-stone-900 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1.5 px-2 rounded-md hover:bg-stone-200/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Reset
                </button>
              </>
            )}
          </div>
        </header>

        {/* Packing Items List */}
        <ul className="divide-y divide-stone-200">
          {items.map((item, index) => {
            const isPacked = Boolean(packedIds[item.id]);

            return (
              <li
                key={item.id}
                className={`px-6 py-4 sm:px-8 transition-colors duration-150 ${
                  isPacked ? 'bg-stone-50/80' : 'hover:bg-stone-50/50'
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center">
                  {/* Index & Category */}
                  <div className="md:col-span-2 flex md:flex-col items-baseline md:items-start gap-2.5 md:gap-0.5">
                    <span className="font-mono text-sm font-medium text-[#1E3A8A] tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="text-xs text-stone-500">{item.category}</span>
                  </div>

                  {/* Item Name & Reason */}
                  <div className="md:col-span-9 space-y-0.5">
                    <h4
                      className={`text-base font-semibold leading-snug transition-colors ${
                        isPacked ? 'line-through text-stone-500' : 'text-stone-900'
                      }`}
                    >
                      {item.name}
                    </h4>
                    <p className="text-sm text-stone-600 leading-relaxed">{item.reason}</p>
                  </div>

                  {/* Check Toggle */}
                  <div className="no-print md:col-span-1 flex md:justify-end">
                    <button
                      type="button"
                      onClick={() => onTogglePacked(item.id)}
                      aria-pressed={isPacked}
                      aria-label={
                        isPacked
                          ? `Unmark ${item.name} as packed`
                          : `Mark ${item.name} as packed`
                      }
                      className={`min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                        isPacked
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
    </section>
  );
}
