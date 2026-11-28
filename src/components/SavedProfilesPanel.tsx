import React, { useRef, useState } from 'react';
import { BookmarkPlus, Download, Trash2, Upload } from 'lucide-react';
import type { LocaleData } from '../i18n/types';
import type {
  ChallengeHistoryEntry,
  SavedProfileEntry,
  StyleProfile,
  StyleSelection,
} from '../types/style';

interface SavedProfilesPanelProps {
  locale: LocaleData;
  currentProfile: StyleProfile;
  currentSelection: StyleSelection;
  currentScore: number;
  savedProfiles: SavedProfileEntry[];
  challengeHistory: ChallengeHistoryEntry[];
  activeNotes: string;
  onChangeNotes: (notes: string) => void;
  onSaveProfile: (label: string) => void;
  onLoadProfile: (entry: SavedProfileEntry) => void;
  onDeleteProfile: (id: string) => void;
  onImportWorkspace: (
    profiles: SavedProfileEntry[],
    challenges: ChallengeHistoryEntry[],
    notes: string
  ) => void;
}

export const SavedProfilesPanel: React.FC<SavedProfilesPanelProps> = ({
  locale,
  savedProfiles,
  challengeHistory,
  activeNotes,
  onChangeNotes,
  onSaveProfile,
  onLoadProfile,
  onDeleteProfile,
  onImportWorkspace,
}) => {
  const [labelInput, setLabelInput] = useState('');
  const [importStatus, setImportStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(labelInput.trim());
    setLabelInput('');
  };

  const handleExport = () => {
    const payload = {
      app: 'BeardCue',
      version: 1,
      exportedAt: new Date().toISOString(),
      activeNotes,
      savedProfiles,
      challengeHistory,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `beardcue-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as {
        savedProfiles?: SavedProfileEntry[];
        challengeHistory?: ChallengeHistoryEntry[];
        activeNotes?: string;
      };
      if (!parsed || !Array.isArray(parsed.savedProfiles)) {
        throw new Error('invalid');
      }
      onImportWorkspace(
        parsed.savedProfiles,
        Array.isArray(parsed.challengeHistory) ? parsed.challengeHistory : [],
        typeof parsed.activeNotes === 'string' ? parsed.activeNotes : activeNotes
      );
      setImportStatus({ type: 'ok', text: locale.saved.importSuccess });
    } catch {
      setImportStatus({ type: 'err', text: locale.saved.importError });
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <section
      id="saved"
      aria-labelledby="saved-heading"
      className="no-print rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
        <div>
          <h2 id="saved-heading" className="text-lg font-bold text-[#0F172A]">
            {locale.saved.title}
          </h2>
          <p className="text-sm text-slate-600 mt-1">{locale.saved.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{locale.saved.exportJson}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{locale.saved.importJson}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>
      </div>

      {importStatus && (
        <div
          className={`mt-4 rounded-lg px-4 py-2.5 text-xs font-medium border ${
            importStatus.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-[#059669]'
              : 'bg-amber-50 border-amber-200 text-[#D97706]'
          }`}
        >
          {importStatus.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-5">
        {/* Form + Notes */}
        <form onSubmit={handleSave} className="lg:col-span-5 space-y-3">
          <input
            type="text"
            value={labelInput}
            onChange={(e) => setLabelInput(e.target.value)}
            placeholder={locale.saved.profileLabelPlaceholder}
            maxLength={48}
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#1E40AF] focus:bg-[#FFFFFF] focus:outline-none"
          />
          <textarea
            value={activeNotes}
            onChange={(e) => onChangeNotes(e.target.value)}
            placeholder={locale.saved.notesPlaceholder}
            rows={3}
            maxLength={500}
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#1E40AF] focus:bg-[#FFFFFF] focus:outline-none resize-y"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E40AF] px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-900 transition-colors whitespace-nowrap cursor-pointer"
          >
            <BookmarkPlus className="w-4 h-4" aria-hidden="true" />
            <span>{locale.saved.saveCurrent}</span>
          </button>
        </form>

        {/* Saved Profiles List + Challenge History */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <h3 className="text-xs font-semibold text-slate-500 mb-2.5">
              {locale.nav.saved} ({savedProfiles.length})
            </h3>
            {savedProfiles.length === 0 ? (
              <p className="text-xs text-slate-500 leading-relaxed">{locale.saved.emptySaved}</p>
            ) : (
              <ul className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {savedProfiles.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 flex flex-col gap-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0F172A] truncate">
                          {item.label}
                        </p>
                        <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                          {locale.faceShapes[item.profile.faceShape].label} ·{' '}
                          {item.harmonyScore}%
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onLoadProfile(item)}
                          className="rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1 text-xs font-semibold text-[#1E40AF] hover:border-[#1E40AF] cursor-pointer whitespace-nowrap"
                        >
                          {locale.saved.loadProfile}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteProfile(item.id)}
                          aria-label={locale.saved.deleteProfile}
                          className="rounded-md border border-[#E2E8F0] bg-[#FFFFFF] p-1 text-slate-500 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    {item.notes && (
                      <p className="text-xs text-slate-600 line-clamp-2">{item.notes}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-500 mb-2.5">
              {locale.saved.challengeHistoryTitle} ({challengeHistory.length})
            </h3>
            {challengeHistory.length === 0 ? (
              <p className="text-xs text-slate-500 leading-relaxed">
                {locale.saved.emptyChallenges}
              </p>
            ) : (
              <ul className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {challengeHistory.map((ch) => (
                  <li
                    key={ch.id}
                    className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3"
                  >
                    <p className="text-sm font-semibold text-[#0F172A] truncate">
                      {ch.challengerName}
                    </p>
                    <p className="text-xs text-slate-600 tabular-nums mt-0.5">
                      {locale.faceShapes[ch.profile.faceShape].label} ·{' '}
                      <span className="text-[#D97706] font-semibold">{ch.theirScore}%</span> vs{' '}
                      <span className="text-[#059669] font-semibold">{ch.myScore}%</span>
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
