import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { Language } from '../i18n/types';
import { getTranslations, switchLanguageUrl } from '../i18n/utils';

interface LanguageSwitcherProps {
  lang: Language;
  variant?: 'desktop' | 'mobile';
  onSelect?: () => void;
}

export default function LanguageSwitcher({
  lang,
  variant = 'desktop',
  onSelect,
}: LanguageSwitcherProps) {
  const location = useLocation();
  const t = getTranslations(lang);

  const itUrl = switchLanguageUrl(location.pathname, location.search, location.hash, 'it');
  const enUrl = switchLanguageUrl(location.pathname, location.search, location.hash, 'en');

  const isMobile = variant === 'mobile';
  const paddingClass = isMobile ? 'px-5 py-2.5' : 'px-3.5 py-1.5';

  return (
    <div
      role="group"
      aria-label={t.langSwitcher.groupAriaLabel}
      className={`inline-flex items-center gap-1 p-1 glass rounded-full ${
        isMobile ? 'mt-4' : ''
      }`}
    >
      <Link
        to={itUrl}
        onClick={onSelect}
        hrefLang="it"
        lang="it"
        aria-current={lang === 'it' ? 'true' : undefined}
        aria-label={t.langSwitcher.switchToItAria}
        className={`${paddingClass} rounded-full text-xs font-bold uppercase tracking-widest transition-colors ${
          lang === 'it' ? 'bg-white text-dark' : 'text-white/65 hover:text-white'
        }`}
      >
        {t.langSwitcher.itLabel}
      </Link>
      <Link
        to={enUrl}
        onClick={onSelect}
        hrefLang="en"
        lang="en"
        aria-current={lang === 'en' ? 'true' : undefined}
        aria-label={t.langSwitcher.switchToEnAria}
        className={`${paddingClass} rounded-full text-xs font-bold uppercase tracking-widest transition-colors ${
          lang === 'en' ? 'bg-white text-dark' : 'text-white/65 hover:text-white'
        }`}
      >
        {t.langSwitcher.enLabel}
      </Link>
    </div>
  );
}
