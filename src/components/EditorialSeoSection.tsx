import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { LocaleData } from '../i18n/types';

interface EditorialSeoSectionProps {
  editorial: LocaleData['editorial'];
  faqs: LocaleData['seo']['faqs'];
}

export const EditorialSeoSection: React.FC<EditorialSeoSectionProps> = ({
  editorial,
  faqs,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section
      id="guide"
      aria-labelledby="editorial-heading"
      className="no-print rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8 space-y-8"
    >
      <div className="max-w-3xl">
        <h2
          id="editorial-heading"
          className="text-2xl font-bold tracking-tight text-[#0F172A] text-balance"
        >
          {editorial.title}
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{editorial.intro}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 pt-2 border-t border-[#E2E8F0]">
        {editorial.sections.map((section) => (
          <article key={section.heading} className="max-w-[68ch]">
            <h3 className="text-base font-bold text-[#0F172A]">{section.heading}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{section.body}</p>
          </article>
        ))}
      </div>

      {/* Interactive FAQ Accordion */}
      <div className="pt-6 border-t border-[#E2E8F0]">
        <h3 className="text-lg font-bold text-[#0F172A] mb-4">{editorial.faqTitle}</h3>
        <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-lg">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-4 py-3.5 text-start text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-sm leading-relaxed text-slate-600">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Transparent Client-Side Notice */}
      <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3.5 text-xs leading-relaxed text-slate-600">
        {editorial.transparencyNotice}
      </div>
    </section>
  );
};
