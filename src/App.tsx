import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Eye,
  EyeOff,
  Globe,
  MessageCircle,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { AdSlot } from './components/AdSlot';
import { AffiliateKit } from './components/AffiliateKit';
import { ChallengeBanner } from './components/ChallengeBanner';
import { EditorialSeoSection } from './components/EditorialSeoSection';
import { SavedProfilesPanel } from './components/SavedProfilesPanel';
import { RecommendationGroup } from './components/StyleRecommendations';
import { BeardCueSvg } from './components/BeardCueSvg';
import {
  CANONICAL_ORIGIN,
  detectInitialLanguage,
  SUPPORTED_LANGS,
  syncHeadSeo,
} from './config/seo';
import { analyzeStyleProfile } from './data/styleEngine';
import { getLocale } from './i18n';
import type {
  BeardStyleId,
  ChallengeHistoryEntry,
  ChallengePayload,
  FaceShapeId,
  FacialHairDensityId,
  HairstyleId,
  HairTypeId,
  LangCode,
  MustacheStyleId,
  SavedProfileEntry,
  StoredWorkspace,
  StyleFocusId,
  StyleProfile,
  StyleSelection,
} from './types/style';
import {
  buildCanonicalShareUrl,
  buildWhatsAppShareHref,
  decodeChallengeHash,
} from './utils/challengeLink';

const STORAGE_KEY = 'beardcue_workspace_v1';

const DEFAULT_PROFILE: StyleProfile = {
  faceShape: 'oval',
  hairType: 'wavy',
  density: 'stubble',
  focus: 'balanced_classic',
};

const FACE_SHAPES: FaceShapeId[] = ['oval', 'round', 'square', 'oblong', 'diamond', 'heart'];
const HAIR_TYPES: HairTypeId[] = ['straight', 'wavy', 'curly', 'fine'];
const DENSITIES: FacialHairDensityId[] = [
  'full_beard',
  'stubble',
  'mustache_goatee',
  'clean_shaven',
];
const FOCUSES: StyleFocusId[] = [
  'balanced_classic',
  'sharpen_jawline',
  'add_height',
  'low_maintenance',
];

function loadWorkspace(): StoredWorkspace {
  if (typeof window === 'undefined') {
    return { savedProfiles: [], challengeHistory: [], activeNotes: '' };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { savedProfiles: [], challengeHistory: [], activeNotes: '' };
    const parsed = JSON.parse(raw) as Partial<StoredWorkspace>;
    return {
      savedProfiles: Array.isArray(parsed.savedProfiles) ? parsed.savedProfiles : [],
      challengeHistory: Array.isArray(parsed.challengeHistory) ? parsed.challengeHistory : [],
      activeNotes: typeof parsed.activeNotes === 'string' ? parsed.activeNotes : '',
    };
  } catch {
    return { savedProfiles: [], challengeHistory: [], activeNotes: '' };
  }
}

export default function App() {
  const [lang, setLang] = useState<LangCode>(() => detectInitialLanguage());
  const [profile, setProfile] = useState<StyleProfile>(DEFAULT_PROFILE);
  const [selectionOverride, setSelectionOverride] = useState<Partial<StyleSelection>>({});
  const [showGuides, setShowGuides] = useState(true);
  const [challengerName, setChallengerName] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [incomingChallenge, setIncomingChallenge] = useState<ChallengePayload | null>(() => {
    if (typeof window === 'undefined') return null;
    return decodeChallengeHash(window.location.hash);
  });
  const [workspace, setWorkspace] = useState<StoredWorkspace>(() => loadWorkspace());

  const locale = useMemo(() => getLocale(lang), [lang]);

  // Keep <html lang>, <html dir>, canonical, hreflang, OG, Twitter, and JSON-LD in sync
  useEffect(() => {
    syncHeadSeo(lang, locale.seo);
  }, [lang, locale]);

  // Listen to hash changes (e.g. if user opens a #c= challenge link)
  useEffect(() => {
    const handleHashChange = () => {
      const decoded = decodeChallengeHash(window.location.hash);
      if (decoded) {
        setIncomingChallenge(decoded);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Persist workspace changes to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [workspace]);

  const analysis = useMemo(
    () => analyzeStyleProfile(profile, selectionOverride),
    [profile, selectionOverride]
  );

  const handleLanguageChange = (nextLang: LangCode) => {
    setLang(nextLang);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (nextLang === 'en') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', nextLang);
      }
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    }
  };

  const updateProfileField = <K extends keyof StyleProfile>(key: K, value: StyleProfile[K]) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
    // Clear manual overrides so top recommendations recalibrate naturally
    setSelectionOverride({});
  };

  const handleReset = () => {
    setProfile(DEFAULT_PROFILE);
    setSelectionOverride({});
  };

  const canonicalShareUrl = useMemo(
    () =>
      buildCanonicalShareUrl(
        lang,
        analysis.profile,
        analysis.selection,
        analysis.protocol.overallHarmony,
        challengerName
      ),
    [lang, analysis, challengerName]
  );

  const formatShareTemplate = (template: string, extra?: { theirScore?: number }) => {
    return template
      .replace('{face}', locale.faceShapes[analysis.profile.faceShape].label)
      .replace('{harmony}', String(analysis.protocol.overallHarmony))
      .replace('{beard}', locale.beards[analysis.selection.beardId].name)
      .replace('{mustache}', locale.mustaches[analysis.selection.mustacheId].name)
      .replace('{haircut}', locale.hairstyles[analysis.selection.hairstyleId].name)
      .replace('{theirScore}', String(extra?.theirScore ?? ''))
      .replace('{url}', canonicalShareUrl);
  };

  const whatsAppHref = useMemo(
    () => buildWhatsAppShareHref(formatShareTemplate(locale.share.whatsAppTemplate)),
    [locale, canonicalShareUrl, analysis]
  );

  const replyWhatsAppHref = useMemo(
    () =>
      buildWhatsAppShareHref(
        formatShareTemplate(locale.share.respondTemplate, {
          theirScore: incomingChallenge?.sc ?? 0,
        })
      ),
    [locale, canonicalShareUrl, analysis, incomingChallenge]
  );

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(canonicalShareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Fallback: update URL hash directly without alert()
      window.location.hash = canonicalShareUrl.split('#')[1] ?? '';
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const handleSaveProfile = (customLabel: string) => {
    const faceLabel = locale.faceShapes[analysis.profile.faceShape].label;
    const hairLabel = locale.hairstyles[analysis.selection.hairstyleId].name;
    const entry: SavedProfileEntry = {
      id: `sc-${Date.now()}`,
      label: customLabel || `${faceLabel} · ${hairLabel}`,
      profile: { ...analysis.profile },
      selection: { ...analysis.selection },
      harmonyScore: analysis.protocol.overallHarmony,
      notes: workspace.activeNotes,
      createdAt: new Date().toISOString(),
    };
    setWorkspace((prev) => ({
      ...prev,
      savedProfiles: [entry, ...prev.savedProfiles].slice(0, 30),
    }));
  };

  const handleLoadProfile = (entry: SavedProfileEntry) => {
    setProfile(entry.profile);
    setSelectionOverride(entry.selection);
    setWorkspace((prev) => ({ ...prev, activeNotes: entry.notes }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteProfile = (id: string) => {
    setWorkspace((prev) => ({
      ...prev,
      savedProfiles: prev.savedProfiles.filter((item) => item.id !== id),
    }));
  };

  const handleSaveChallengeRecord = () => {
    if (!incomingChallenge) return;
    const record: ChallengeHistoryEntry = {
      id: `ch-${Date.now()}`,
      challengerName: incomingChallenge.n || locale.share.challengerColumn,
      profile: {
        faceShape: incomingChallenge.f,
        hairType: incomingChallenge.h,
        density: incomingChallenge.d,
        focus: incomingChallenge.o,
      },
      selection: {
        beardId: incomingChallenge.b,
        mustacheId: incomingChallenge.m,
        hairstyleId: incomingChallenge.s,
      },
      theirScore: incomingChallenge.sc,
      myScore: analysis.protocol.overallHarmony,
      createdAt: new Date().toISOString(),
    };
    setWorkspace((prev) => ({
      ...prev,
      challengeHistory: [record, ...prev.challengeHistory].slice(0, 20),
    }));
  };

  const handleImportWorkspace = (
    profiles: SavedProfileEntry[],
    challenges: ChallengeHistoryEntry[],
    notes: string
  ) => {
    setWorkspace({
      savedProfiles: profiles,
      challengeHistory: challenges,
      activeNotes: notes,
    });
  };

  const activeFaceMeta = locale.faceShapes[analysis.profile.faceShape];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Top Bar Contract: 3 clean zones (wordmark, 4 nav links, 1 control) */}
      <header className="no-print sticky top-0 z-30 border-b border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-sm">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#studio"
            className="text-lg font-extrabold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0"
          >
            BeardCue
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#studio"
              className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
            >
              {locale.nav.studio}
            </a>
            <a
              href="#grooming"
              className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
            >
              {locale.nav.grooming}
            </a>
            <a
              href="#saved"
              className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
            >
              {locale.nav.saved}
            </a>
            <a
              href="#guide"
              className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
            >
              {locale.nav.guide}
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="beardcue-lang-select" className="sr-only">
              Language
            </label>
            <div className="relative flex items-center">
              <Globe
                className="w-4 h-4 text-slate-500 pointer-events-none absolute start-2.5"
                aria-hidden="true"
              />
              <select
                id="beardcue-lang-select"
                value={lang}
                onChange={(e) => handleLanguageChange(e.target.value as LangCode)}
                className="appearance-none rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] ps-8 pe-7 py-1.5 text-xs font-semibold text-[#0F172A] hover:border-[#1E40AF] focus:border-[#1E40AF] focus:outline-none cursor-pointer whitespace-nowrap"
              >
                {SUPPORTED_LANGS.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.nativeName}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-[1200px] px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {/* Hero Intro */}
        <section className="max-w-3xl space-y-2.5">
          <p className="text-xs font-semibold text-[#1E40AF]">{locale.hero.kicker}</p>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] text-balance">
            {locale.hero.title}
          </h1>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 no-print">
            {locale.hero.subtitle}
          </p>
          <p className="text-xs text-slate-500 no-print">{locale.hero.clientSideBadge}</p>
        </section>

        {/* Incoming #c= Challenge Banner */}
        {incomingChallenge && (
          <ChallengeBanner
            challenge={incomingChallenge}
            analysis={analysis}
            locale={locale}
            replyWhatsAppHref={replyWhatsAppHref}
            onSaveChallenge={handleSaveChallengeRecord}
            onDismiss={() => setIncomingChallenge(null)}
          />
        )}

        {/* Primary Diagnostic Studio: Controls + Metrics + Static SVG Schematic */}
        <section
          id="studio"
          aria-label={locale.nav.studio}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left Panel: Controls, KPIs, WhatsApp Share */}
          <div className="lg:col-span-7 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-6 flex flex-col justify-between gap-6 print-clean-card">
            <div className="space-y-5">
              {/* Face Shape Selector */}
              <div className="no-print">
                <div className="flex items-center justify-between gap-4 mb-2.5">
                  <span className="text-xs font-semibold text-slate-600">
                    {locale.controls.faceShapeLabel}
                  </span>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>{locale.controls.resetDefaults}</span>
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {FACE_SHAPES.map((shape) => {
                    const active = profile.faceShape === shape;
                    return (
                      <button
                        key={shape}
                        type="button"
                        onClick={() => updateProfileField('faceShape', shape)}
                        className={`rounded-lg border px-3 py-2 text-start transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1E40AF] bg-[#1E40AF] text-white'
                            : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#1E40AF]'
                        }`}
                      >
                        <span className="block text-xs font-bold whitespace-nowrap truncate">
                          {locale.faceShapes[shape].label}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-slate-500">{activeFaceMeta.trait}</p>
              </div>

              {/* Hair Type & Density Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 no-print">
                <div>
                  <span className="block text-xs font-semibold text-slate-600 mb-2">
                    {locale.controls.hairTypeLabel}
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {HAIR_TYPES.map((ht) => {
                      const active = profile.hairType === ht;
                      return (
                        <button
                          key={ht}
                          type="button"
                          onClick={() => updateProfileField('hairType', ht)}
                          className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap truncate ${
                            active
                              ? 'border-[#1E40AF] bg-blue-50 text-[#1E40AF]'
                              : 'border-[#E2E8F0] bg-[#F8FAFC] text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {locale.hairTypes[ht]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-600 mb-2">
                    {locale.controls.densityLabel}
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {DENSITIES.map((dn) => {
                      const active = profile.density === dn;
                      return (
                        <button
                          key={dn}
                          type="button"
                          onClick={() => updateProfileField('density', dn)}
                          className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap truncate ${
                            active
                              ? 'border-[#1E40AF] bg-blue-50 text-[#1E40AF]'
                              : 'border-[#E2E8F0] bg-[#F8FAFC] text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {locale.densities[dn]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Style Focus */}
              <div className="no-print">
                <span className="block text-xs font-semibold text-slate-600 mb-2">
                  {locale.controls.focusLabel}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {FOCUSES.map((fc) => {
                    const active = profile.focus === fc;
                    return (
                      <button
                        key={fc}
                        type="button"
                        onClick={() => updateProfileField('focus', fc)}
                        className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap truncate ${
                          active
                            ? 'border-[#1E40AF] bg-blue-50 text-[#1E40AF]'
                            : 'border-[#E2E8F0] bg-[#F8FAFC] text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {locale.focuses[fc]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4-Column Tabular Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#E2E8F0]">
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    {locale.metrics.harmonyIndex}
                  </p>
                  <p className="text-xl font-extrabold text-[#059669] tabular-nums mt-0.5">
                    {analysis.protocol.overallHarmony}%
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    {locale.metrics.proportionBalance}
                  </p>
                  <p className="text-xl font-extrabold text-[#1E40AF] tabular-nums mt-0.5">
                    {analysis.protocol.proportionScore}%
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    {locale.metrics.dailyRoutine}
                  </p>
                  <p className="text-xl font-extrabold text-[#0F172A] tabular-nums mt-0.5">
                    {analysis.protocol.dailyMinutes} {locale.metrics.minutesUnit}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    {locale.metrics.trimCadence}
                  </p>
                  <p className="text-xl font-extrabold text-[#0F172A] tabular-nums mt-0.5">
                    {analysis.protocol.trimEveryDays} {locale.metrics.daysUnit}
                  </p>
                </div>
              </div>
            </div>

            {/* Share & Challenge Toolbar */}
            <div className="no-print pt-4 border-t border-[#E2E8F0] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#0F172A]">{locale.share.cardTitle}</span>
                <input
                  type="text"
                  value={challengerName}
                  onChange={(e) => setChallengerName(e.target.value)}
                  placeholder={locale.share.yourNamePlaceholder}
                  maxLength={28}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs text-[#0F172A] placeholder:text-slate-400 focus:border-[#1E40AF] focus:bg-[#FFFFFF] focus:outline-none sm:w-52"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#059669] px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{locale.share.shareWhatsApp}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-xs font-semibold text-[#0F172A] hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedLink ? (
                    <Check className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{copiedLink ? locale.share.copied : locale.share.copyLink}</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-xs font-semibold text-[#0F172A] hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>{locale.share.printSheet}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel: Static SVG Facial Schematic */}
          <div className="lg:col-span-5 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 flex flex-col justify-between print-clean-card">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="text-sm font-bold text-[#0F172A]">{locale.svg.title}</h2>
              <button
                type="button"
                onClick={() => setShowGuides((g) => !g)}
                className="no-print inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {showGuides ? (
                  <Eye className="w-3.5 h-3.5 text-[#1E40AF]" aria-hidden="true" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{showGuides ? locale.controls.gridOn : locale.controls.gridOff}</span>
              </button>
            </div>

            <BeardCueSvg
              faceShape={analysis.profile.faceShape}
              hairType={analysis.profile.hairType}
              beardId={analysis.selection.beardId}
              mustacheId={analysis.selection.mustacheId}
              hairstyleId={analysis.selection.hairstyleId}
              showGuides={showGuides}
              labels={locale.svg}
            />

            <div className="mt-3 pt-3 border-t border-[#E2E8F0] text-xs text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-semibold text-[#0F172A]">
                {locale.faceShapes[analysis.profile.faceShape].label}
              </span>
              <span aria-hidden="true">·</span>
              <span>{locale.beards[analysis.selection.beardId].name}</span>
              <span aria-hidden="true">·</span>
              <span>{locale.mustaches[analysis.selection.mustacheId].name}</span>
              <span aria-hidden="true">·</span>
              <span>{locale.hairstyles[analysis.selection.hairstyleId].name}</span>
            </div>
          </div>
        </section>

        {/* Recommendations: Beard, Mustache & Hairstyle */}
        <section className="space-y-8" aria-label="Style recommendations">
          <RecommendationGroup<BeardStyleId>
            title={locale.sections.beardsTitle}
            items={analysis.beards}
            selectedId={analysis.selection.beardId}
            copyMap={locale.beards}
            locale={locale}
            onSelect={(id) => setSelectionOverride((prev) => ({ ...prev, beardId: id }))}
          />

          <RecommendationGroup<MustacheStyleId>
            title={locale.sections.mustachesTitle}
            items={analysis.mustaches}
            selectedId={analysis.selection.mustacheId}
            copyMap={locale.mustaches}
            locale={locale}
            onSelect={(id) => setSelectionOverride((prev) => ({ ...prev, mustacheId: id }))}
          />

          <RecommendationGroup<HairstyleId>
            title={locale.sections.hairstylesTitle}
            items={analysis.hairstyles}
            selectedId={analysis.selection.hairstyleId}
            copyMap={locale.hairstyles}
            locale={locale}
            onSelect={(id) => setSelectionOverride((prev) => ({ ...prev, hairstyleId: id }))}
          />
        </section>

        {/* Linked Men's Grooming Protocol */}
        <section
          id="grooming"
          aria-labelledby="grooming-heading"
          className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 print-clean-card print-break-inside-avoid"
        >
          <div className="pb-5 border-b border-[#E2E8F0]">
            <h2 id="grooming-heading" className="text-lg font-bold text-[#0F172A]">
              {locale.sections.groomingTitle}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{locale.sections.groomingSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-5">
            <div>
              <h3 className="text-sm font-bold text-[#059669]">{locale.sections.necklineTitle}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {locale.protocolRules.neckline[analysis.protocol.necklineRuleKey]}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#059669]">
                {locale.sections.cheeklineTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {locale.protocolRules.cheekline[analysis.protocol.cheeklineRuleKey]}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#1E40AF]">
                {locale.sections.sideburnsTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {locale.protocolRules.sideburns[analysis.protocol.sideburnsRuleKey]}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#0F172A]">
                {locale.sections.eyebrowsTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {locale.protocolRules.eyebrows[analysis.protocol.eyebrowsRuleKey]}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#059669]">
                {locale.sections.skinBeardTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {locale.protocolRules.skinCare[analysis.protocol.skinCareRuleKey]}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#D97706]">
                {locale.sections.avoidProfileTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {locale.faceShapes[analysis.protocol.avoidKey].avoidTip}
              </p>
            </div>
          </div>

          {workspace.activeNotes && (
            <div className="mt-5 pt-4 border-t border-[#E2E8F0] text-xs text-slate-600">
              <strong className="text-[#0F172A]">{locale.nav.saved}:</strong>{' '}
              {workspace.activeNotes}
            </div>
          )}
        </section>

        {/* Contextual Amazon.es Grooming Kit (tag=bastelar-21) */}
        <AffiliateKit density={analysis.profile.density} copy={locale.affiliate} />

        {/* Media.net Mid-Page Ad Container (CLS-reserved, hidden in print) */}
        <AdSlot slotId="beardcue-mid-leaderboard" variant="leaderboard" label={locale.ads.label} />

        {/* Saved Profiles, Notes & JSON Backup */}
        <SavedProfilesPanel
          locale={locale}
          currentProfile={analysis.profile}
          currentSelection={analysis.selection}
          currentScore={analysis.protocol.overallHarmony}
          savedProfiles={workspace.savedProfiles}
          challengeHistory={workspace.challengeHistory}
          activeNotes={workspace.activeNotes}
          onChangeNotes={(notes) => setWorkspace((prev) => ({ ...prev, activeNotes: notes }))}
          onSaveProfile={handleSaveProfile}
          onLoadProfile={handleLoadProfile}
          onDeleteProfile={handleDeleteProfile}
          onImportWorkspace={handleImportWorkspace}
        />

        {/* Editorial SEO Guide & FAQ */}
        <EditorialSeoSection editorial={locale.editorial} faqs={locale.seo.faqs} />

        {/* Media.net Bottom Ad Container (CLS-reserved, hidden in print) */}
        <AdSlot slotId="beardcue-bottom-rectangle" variant="rectangle" label={locale.ads.label} />
      </main>

      <footer className="no-print border-t border-[#E2E8F0] bg-[#FFFFFF] py-6 mt-4">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>{locale.editorial.footerCopy}</span>
          <div className="flex items-center gap-4">
            <a
              href={CANONICAL_ORIGIN}
              className="hover:text-[#1E40AF] transition-colors"
            >
              beardcue.bastelar.com
            </a>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => window.print()}
              className="hover:text-[#1E40AF] transition-colors cursor-pointer"
            >
              {locale.nav.printCard}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
