import type { LangCode } from '../types/style';
import type { LocaleData } from './types';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { de } from './de';
import { pt } from './pt';
import { ar } from './ar';
import { hi } from './hi';
import { ru } from './ru';
import { zh } from './zh';
import { ja } from './ja';

export const LOCALES: Record<LangCode, LocaleData> = {
  en,
  es,
  fr,
  de,
  pt,
  ar,
  hi,
  ru,
  zh,
  ja,
};

export function getLocale(lang: LangCode): LocaleData {
  return LOCALES[lang] ?? en;
}
