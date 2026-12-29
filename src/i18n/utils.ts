import { en } from './en';
import { it } from './it';
import type { Language, TranslationSchema } from './types';
import type { Project } from '../data/projects';

export const SITE_URL = 'https://tiscollyproductions.it';

const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en,
  it,
};

export function getTranslations(lang: Language): TranslationSchema {
  return TRANSLATIONS[lang];
}

export function getLanguageFromPathname(pathname: string): Language {
  if (pathname === '/it' || pathname.startsWith('/it/')) {
    return 'it';
  }
  return 'en';
}

export function stripLanguagePrefix(pathname: string): string {
  if (pathname === '/it') return '/';
  if (pathname.startsWith('/it/')) {
    return pathname.slice(3) || '/';
  }
  return pathname || '/';
}

export function getLocalizedPath(path: string, lang: Language): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const clean = stripLanguagePrefix(normalized);
  if (lang === 'it') {
    return clean === '/' ? '/it' : `/it${clean}`;
  }
  return clean;
}

export function switchLanguageUrl(
  pathname: string,
  search: string,
  hash: string,
  targetLang: Language
): string {
  const targetPath = getLocalizedPath(pathname, targetLang);
  return `${targetPath}${search}${hash}`;
}

export function getDirectorLabelLocalized(
  project: Project,
  t: TranslationSchema
): string {
  if (project.title === 'THE CLOCK') return t.projectDetail.credits.directorAndMotion;
  if (project.category === 'GRAPHICS') return t.projectDetail.credits.graphicDesigner;
  if (project.category === 'PHOTO') return t.projectDetail.credits.photographer;
  return t.projectDetail.credits.director;
}
