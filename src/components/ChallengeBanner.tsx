import React, { useState } from 'react';
import { ArrowLeftRight, BookmarkCheck, MessageCircle, X } from 'lucide-react';
import type { LocaleData } from '../i18n/types';
import type { ChallengePayload, StyleAnalysis } from '../types/style';

interface ChallengeBannerProps {
  challenge: ChallengePayload;
  analysis: StyleAnalysis;
  locale: LocaleData;
  replyWhatsAppHref: string;
  onSaveChallenge: () => void;
  onDismiss: () => void;
}

export const ChallengeBanner: React.FC<ChallengeBannerProps> = ({
  challenge,
  analysis,
  locale,
  replyWhatsAppHref,
  onSaveChallenge,
  onDismiss,
}) => {
  const [showCompare, setShowCompare] = useState(true);
  const [savedRecord, setSavedRecord] = useState(false);

  const handleSave = () => {
    onSaveChallenge();
    setSavedRecord(true);
  };

  return (
    <section
      aria-label={locale.share.challengeBannerTitle}
      className="no-print rounded-xl border border-[#D97706] bg-[#FFFFFF] p-5"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#D97706]">
            <span>{locale.share.challengeBannerTitle}</span>
            {challenge.n && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#0F172A]">
                  {locale.share.challengeFrom}: {challenge.n}
                </span>
              </>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-[#0F172A] tabular-nums">
            <span>
              {locale.share.challengeTheirScore}:{' '}
              <strong className="text-[#D97706] font-bold">{challenge.sc}%</strong>
            </span>
            <span aria-hidden="true" className="text-slate-300">
              |
            </span>
            <span>
              {locale.share.challengeYourScore}:{' '}
              <strong className="text-[#059669] font-bold">
                {analysis.protocol.overallHarmony}%
              </strong>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowCompare((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {showCompare ? locale.share.hideComparison : locale.share.compareSideBySide}
            </span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={savedRecord}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#059669] hover:text-[#059669] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
          >
            <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{locale.share.saveChallengeRecord}</span>
          </button>

          <a
            href={replyWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#059669] px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{locale.share.respondWhatsApp}</span>
          </a>

          <button
            type="button"
            onClick={onDismiss}
            aria-label={locale.share.dismissChallenge}
            className="rounded-lg border border-[#E2E8F0] p-2 text-slate-500 hover:text-[#0F172A] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {showCompare && (
        <div className="mt-4 pt-4 border-t border-[#E2E8F0] overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8F0] text-slate-500">
                <th className="py-2 pr-4 font-semibold">{locale.share.profileColumn}</th>
                <th className="py-2 pr-4 font-semibold text-[#D97706]">
                  {locale.share.challengerColumn}
                </th>
                <th className="py-2 font-semibold text-[#059669]">{locale.share.youColumn}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-[#0F172A]">
              <tr>
                <td className="py-2 pr-4 text-slate-500">{locale.controls.faceShapeLabel}</td>
                <td className="py-2 pr-4 font-medium">{locale.faceShapes[challenge.f].label}</td>
                <td className="py-2 font-medium">
                  {locale.faceShapes[analysis.profile.faceShape].label}
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4 text-slate-500">{locale.controls.hairTypeLabel}</td>
                <td className="py-2 pr-4 font-medium">{locale.hairTypes[challenge.h]}</td>
                <td className="py-2 font-medium">{locale.hairTypes[analysis.profile.hairType]}</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 text-slate-500">{locale.sections.beardsTitle}</td>
                <td className="py-2 pr-4 font-medium">{locale.beards[challenge.b].name}</td>
                <td className="py-2 font-medium">
                  {locale.beards[analysis.selection.beardId].name}
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4 text-slate-500">{locale.sections.mustachesTitle}</td>
                <td className="py-2 pr-4 font-medium">{locale.mustaches[challenge.m].name}</td>
                <td className="py-2 font-medium">
                  {locale.mustaches[analysis.selection.mustacheId].name}
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4 text-slate-500">{locale.sections.hairstylesTitle}</td>
                <td className="py-2 pr-4 font-medium">{locale.hairstyles[challenge.s].name}</td>
                <td className="py-2 font-medium">
                  {locale.hairstyles[analysis.selection.hairstyleId].name}
                </td>
              </tr>
              <tr className="tabular-nums">
                <td className="py-2 pr-4 text-slate-500">{locale.metrics.harmonyIndex}</td>
                <td className="py-2 pr-4 font-bold text-[#D97706]">{challenge.sc}%</td>
                <td className="py-2 font-bold text-[#059669]">
                  {analysis.protocol.overallHarmony}%
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
