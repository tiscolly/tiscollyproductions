import React, { useEffect } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  PORTFOLIO_FILTERS,
  PROJECTS,
  getProjectPlainTitle,
  getProjectYear,
} from '../data/projects';
import {
  getLanguageFromPathname,
  getLocalizedPath,
  getTranslations,
} from '../i18n/utils';
import SeoHead from '../components/SeoHead';

export default function PortfolioPage() {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const lang = getLanguageFromPathname(location.pathname);
  const t = getTranslations(lang);

  const rawCategory = (searchParams.get('category') || 'all').toLowerCase();
  const activeFilter =
    PORTFOLIO_FILTERS.find((f) => f.key === rawCategory) ?? PORTFOLIO_FILTERS[0];
  const activeFilterLabel = t.portfolioPage.filters[activeFilter.key];

  const filteredProjects = activeFilter.category
    ? PROJECTS.filter((p) => p.category === activeFilter.category)
    : PROJECTS;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const pageTitle =
    activeFilter.key === 'all'
      ? t.meta.portfolio.allTitle
      : t.meta.portfolio.categoryTitle.replace('{category}', activeFilterLabel);

  const pageDescription =
    activeFilter.key === 'all'
      ? t.meta.portfolio.allDescription
      : t.meta.portfolio.categoryDescription.replace(
          '{category}',
          activeFilterLabel.toLowerCase()
        );

  const portfolioBasePath = getLocalizedPath('/portfolio', lang);

  return (
    <div className="pt-20">
      <SeoHead
        lang={lang}
        title={pageTitle}
        description={pageDescription}
        alternatePath="/portfolio"
      />

      <div className="bg-dark min-h-screen flex flex-col pt-24 md:pt-32 pb-24 relative overflow-hidden">
        {/* Dot Grid Background */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          {/* Header & Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6 mb-12 md:mb-16"
          >
            <div className="flex items-center gap-4">
              <div className="w-8 h-[1px] bg-white/20" />
              <span className="text-xs font-bold uppercase tracking-[0.4em] text-white/65">
                {t.portfolioPage.eyebrow}
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter uppercase text-glow">
              {t.portfolioPage.heading}
            </h1>

            <nav aria-label={t.portfolioPage.filterNavAria} className="w-full md:w-fit">
              <div className="flex flex-wrap items-center gap-2 p-2 glass rounded-3xl md:rounded-full w-full md:w-fit">
                {PORTFOLIO_FILTERS.map((filter) => {
                  const isActive = activeFilter.key === filter.key;
                  const to =
                    filter.key === 'all'
                      ? portfolioBasePath
                      : `${portfolioBasePath}?category=${filter.key}`;

                  return (
                    <Link
                      key={filter.key}
                      to={to}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-colors whitespace-nowrap z-10 ${
                        isActive ? 'text-dark' : 'text-white/65 hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="portfolioActiveFilter"
                          className="absolute inset-0 bg-white rounded-full -z-10"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}
                      {t.portfolioPage.filters[filter.key]}
                    </Link>
                  );
                })}
              </div>
            </nav>
          </motion.div>

          {/* Projects Grid: 1 col mobile, 2 cols desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {filteredProjects.map((project, index) => {
              const plainTitle = getProjectPlainTitle(project.title);
              const year = getProjectYear(project.premiere);
              const categoryLabel = t.portfolioPage.categories[project.category];

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(index * 0.05, 0.35),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    to={getLocalizedPath(`/portfolio/${project.slug}`, lang)}
                    aria-label={`${plainTitle} — ${categoryLabel}${year ? `, ${year}` : ''}`}
                    className="group block h-full glass-dark rounded-[28px] overflow-hidden border border-white/10 hover:border-white/25 transition-colors"
                  >
                    <div className="aspect-video w-full overflow-hidden relative bg-zinc-900">
                      <img
                        src={project.image}
                        alt={plainTitle}
                        className="w-full h-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div className="p-6 md:p-8 flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-4 text-xs font-bold uppercase tracking-[0.25em] text-white/65">
                        <span>{categoryLabel}</span>
                        {year && <span className="tracking-[0.2em]">{year}</span>}
                      </div>

                      <div className="flex items-end justify-between gap-4">
                        <h2 className="text-xl md:text-2xl font-display font-bold uppercase tracking-tight text-white leading-tight whitespace-pre-line group-hover:text-glow transition-all">
                          {project.title}
                        </h2>
                        <ArrowRight
                          size={20}
                          className="shrink-0 text-white/65 group-hover:text-white group-hover:translate-x-1 transition-all"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
