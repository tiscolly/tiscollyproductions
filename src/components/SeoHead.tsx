import React from 'react';
import { Helmet } from 'react-helmet-async';
import type { Language } from '../i18n/types';
import { SITE_URL, getLocalizedPath } from '../i18n/utils';

interface SeoHeadProps {
  lang: Language;
  title: string;
  description: string;
  alternatePath?: string;
  ogImage?: string;
  noindex?: boolean;
}

export default function SeoHead({
  lang,
  title,
  description,
  alternatePath,
  ogImage,
  noindex = false,
}: SeoHeadProps) {
  const enUrl = alternatePath ? `${SITE_URL}${getLocalizedPath(alternatePath, 'en')}` : null;
  const itUrl = alternatePath ? `${SITE_URL}${getLocalizedPath(alternatePath, 'it')}` : null;
  const canonicalUrl = lang === 'it' ? itUrl : enUrl;

  return (
    <Helmet htmlAttributes={{ lang }}>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:locale" content={lang === 'it' ? 'it_IT' : 'en_US'} />
      <meta property="og:locale:alternate" content={lang === 'it' ? 'en_US' : 'it_IT'} />
      {ogImage && <meta property="og:image" content={ogImage} />}
      {noindex && <meta name="robots" content="noindex" />}
      {!noindex && canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      {!noindex && enUrl && <link rel="alternate" hrefLang="en" href={enUrl} />}
      {!noindex && itUrl && <link rel="alternate" hrefLang="it" href={itUrl} />}
      {!noindex && enUrl && <link rel="alternate" hrefLang="x-default" href={enUrl} />}
    </Helmet>
  );
}
