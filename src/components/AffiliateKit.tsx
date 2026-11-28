import React from 'react';
import { ExternalLink, ShoppingBag } from 'lucide-react';
import type { LocaleData } from '../i18n/types';
import type { FacialHairDensityId } from '../types/style';
import {
  AMAZON_AFFILIATE_TAG,
  buildAmazonEsSearchUrl,
  GROOMING_PRODUCTS,
} from '../utils/affiliate';

interface AffiliateKitProps {
  density: FacialHairDensityId;
  copy: LocaleData['affiliate'];
}

export const AffiliateKit: React.FC<AffiliateKitProps> = ({ density, copy }) => {
  const orderedProducts = [...GROOMING_PRODUCTS].sort((a, b) => {
    const aMatch = a.relevantDensities.includes(density) ? 0 : 1;
    const bMatch = b.relevantDensities.includes(density) ? 0 : 1;
    return aMatch - bMatch;
  });

  return (
    <section
      aria-labelledby="affiliate-kit-heading"
      className="no-print rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 pb-5 border-b border-[#E2E8F0]">
        <div>
          <h2
            id="affiliate-kit-heading"
            className="text-lg font-bold text-[#0F172A] flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4 text-[#1E40AF]" aria-hidden="true" />
            <span>{copy.title}</span>
          </h2>
          <p className="text-sm text-slate-600 mt-1">{copy.subtitle}</p>
        </div>
        <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
          amazon.es · tag={AMAZON_AFFILIATE_TAG}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-5">
        {orderedProducts.map((product) => {
          const itemCopy = copy.products[product.id];
          const href = buildAmazonEsSearchUrl(product.amazonEsQuery);
          return (
            <a
              key={product.id}
              href={href}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="group flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-colors hover:border-[#1E40AF] hover:bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-[#1E40AF]"
            >
              <div>
                <h3 className="text-sm font-semibold text-[#0F172A] group-hover:text-[#1E40AF] transition-colors">
                  {itemCopy.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {itemCopy.benefit}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-semibold text-[#1E40AF]">
                <span className="whitespace-nowrap">{itemCopy.cta}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </div>
            </a>
          );
        })}
      </div>

      <p className="mt-5 text-xs text-slate-500 leading-relaxed">{copy.disclosure}</p>
    </section>
  );
};
