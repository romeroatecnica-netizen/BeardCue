import React from 'react';
import { Check } from 'lucide-react';
import type { LocaleData, StyleItemCopy } from '../i18n/types';
import type { RecommendationItem } from '../types/style';

interface RecommendationGroupProps<T extends string> {
  title: string;
  items: RecommendationItem<T>[];
  selectedId: T;
  copyMap: Record<T, StyleItemCopy>;
  locale: LocaleData;
  onSelect: (id: T) => void;
}

export function RecommendationGroup<T extends string>({
  title,
  items,
  selectedId,
  copyMap,
  locale,
  onSelect,
}: RecommendationGroupProps<T>) {
  // Show top 3 strongest recommendations (plus active selection if lower)
  const visibleItems = items.slice(0, 3);
  if (!visibleItems.some((item) => item.id === selectedId)) {
    const active = items.find((item) => item.id === selectedId);
    if (active) visibleItems[2] = active;
  }

  return (
    <div className="space-y-3 print-break-inside-avoid">
      <h3 className="text-base font-bold text-[#0F172A]">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {visibleItems.map((item) => {
          const itemCopy = copyMap[item.id];
          const isSelected = item.id === selectedId;
          return (
            <article
              key={item.id}
              className={`rounded-xl border p-4 flex flex-col justify-between transition-colors print-clean-card ${
                isSelected
                  ? 'border-[#1E40AF] bg-[#FFFFFF]'
                  : 'border-[#E2E8F0] bg-[#FFFFFF] hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-bold text-[#0F172A] leading-snug">
                    {itemCopy.name}
                  </h4>
                  <span
                    className={`text-sm font-bold tabular-nums shrink-0 ${
                      item.harmonyScore >= 92 ? 'text-[#059669]' : 'text-[#1E40AF]'
                    }`}
                  >
                    {item.harmonyScore}%
                  </span>
                </div>

                {/* Unboxed clean metadata row */}
                <p className="mt-1.5 text-xs text-slate-500 tabular-nums">
                  {item.isTopPick ? (
                    <span className="font-semibold text-[#059669]">{locale.metrics.topPick}</span>
                  ) : (
                    <span>{locale.metrics.proportionBalance}</span>
                  )}
                  <span aria-hidden="true"> · </span>
                  <span>
                    {locale.metrics.guardLabel}: {item.guardMm}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span>
                    {item.maintenanceMinutes} {locale.metrics.minutesUnit}
                  </span>
                </p>

                <dl className="mt-3.5 space-y-2 text-xs leading-relaxed border-t border-[#E2E8F0] pt-3">
                  <div>
                    <dt className="font-semibold text-[#0F172A]">
                      {locale.sections.highlightsLabel}
                    </dt>
                    <dd className="text-slate-600 mt-0.5">{itemCopy.highlights}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#0F172A]">
                      {locale.sections.balancesLabel}
                    </dt>
                    <dd className="text-slate-600 mt-0.5">{itemCopy.balances}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#D97706]">{locale.sections.avoidLabel}</dt>
                    <dd className="text-slate-600 mt-0.5">{itemCopy.avoid}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E2E8F0] no-print">
                <button
                  type="button"
                  onClick={() => onSelect(item.id)}
                  className={`w-full inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#1E40AF] text-white'
                      : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#1E40AF] hover:text-[#1E40AF]'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>
                    {isSelected ? locale.metrics.selected : locale.metrics.selectStyle}
                  </span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
