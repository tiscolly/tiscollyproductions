import React, { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ExternalLink, Play } from 'lucide-react';
import {
  PROJECTS,
  getMetaDescription,
  getProjectPlainTitle,
  getYouTubeVideoId,
  isBehanceUrl,
} from '../data/projects';
import {
  getDirectorLabelLocalized,
  getLanguageFromPathname,
  getLocalizedPath,
  getTranslations,
} from '../i18n/utils';
import SeoHead from '../components/SeoHead';

interface ProjectDetailPageProps {
  notFoundElement: React.ReactNode;
}

export default function ProjectDetailPage({ notFoundElement }: ProjectDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const lang = getLanguageFromPathname(location.pathname);
  const t = getTranslations(lang);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? PROJECTS[currentIndex] : undefined;

  useEffect(() => {
    setIsVideoPlaying(false);
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return <>{notFoundElement}</>;
  }

  const pt = t.projects[project.slug];
  const description = pt?.description ?? project.description;
  const premiere = pt?.premiere ?? project.premiere;
  const genre = pt?.genre ?? project.genre;
  const actors = pt?.actors ?? project.actors;

  const plainTitle = getProjectPlainTitle(project.title);
  const metaDescription = getMetaDescription(description);
  const youtubeId = getYouTubeVideoId(project.videoUrl);
  const isBehance = isBehanceUrl(project.videoUrl);
  const stills = project.stills?.filter(Boolean) ?? [];
  const categoryLabel = t.portfolioPage.categories[project.category];

  const prevProject =
    PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  const credits = [
    { label: t.projectDetail.credits.premiere, value: premiere },
    { label: getDirectorLabelLocalized(project, t), value: project.director },
    { label: t.projectDetail.credits.productionBy, value: project.music },
    { label: t.projectDetail.credits.genre, value: genre },
    ...(actors.length > 0
      ? [{ label: t.projectDetail.credits.cast, value: actors.join('\n') }]
      : []),
  ];

  return (
    <div className="pt-20">
      <SeoHead
        lang={lang}
        title={`${plainTitle} | ${t.meta.projectTitleSuffix}`}
        description={metaDescription}
        alternatePath={`/portfolio/${project.slug}`}
        ogImage={project.image}
      />

      <div className="bg-dark min-h-screen pt-20 md:pt-28 pb-24 relative overflow-hidden">
        {/* Dot Grid Background */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />

        <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl">
          {/* Back link */}
          <div className="mb-8">
            <Link
              to={getLocalizedPath('/portfolio', lang)}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/65 hover:text-white transition-colors"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>{t.projectDetail.backToPortfolio}</span>
            </Link>
          </div>

          {/* Hero Media */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12"
          >
            <div className="aspect-video w-full rounded-[28px] md:rounded-[40px] overflow-hidden glass border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.6)] relative bg-zinc-900">
              {youtubeId && isVideoPlaying ? (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
                  title={plainTitle}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : youtubeId ? (
                <button
                  type="button"
                  onClick={() => setIsVideoPlaying(true)}
                  aria-label={`${t.projectDetail.playVideoAriaPrefix} ${plainTitle}`}
                  className="w-full h-full relative group block text-left"
                >
                  <img
                    src={project.image}
                    alt={plainTitle}
                    className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-95"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-dark/25 group-hover:bg-dark/10 transition-colors flex items-center justify-center">
                    <span className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-white group-hover:text-dark transition-all duration-300 shadow-2xl">
                      <Play size={30} fill="currentColor" aria-hidden="true" className="ml-1" />
                    </span>
                  </div>
                </button>
              ) : (
                <img
                  src={project.image}
                  alt={plainTitle}
                  className="w-full h-full object-cover opacity-90"
                  referrerPolicy="no-referrer"
                />
              )}
            </div>

            {isBehance && project.videoUrl && (
              <div className="mt-6 flex justify-start">
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-white text-dark rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform"
                >
                  <span>{t.projectDetail.viewProject}</span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              </div>
            )}
          </motion.div>

          {/* Title, Description & Credits */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 pb-16 border-b border-white/10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-[1px] bg-white/20" />
                <span className="text-xs font-bold uppercase tracking-[0.4em] text-white/65">
                  {categoryLabel}
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter text-glow whitespace-pre-line leading-[0.95]">
                {project.title}
              </h1>

              <p className="text-base md:text-lg text-white/85 leading-relaxed whitespace-pre-line max-w-2xl">
                {description}
              </p>
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              aria-label={t.projectDetail.creditsAria}
              className="glass-dark rounded-[28px] border border-white/10 p-8 space-y-8 h-fit"
            >
              {credits.map((item) => (
                <div key={item.label}>
                  <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-white/65 mb-2">
                    {item.label}
                  </h2>
                  <p className="text-xs font-bold uppercase whitespace-pre-line leading-relaxed text-white/90">
                    {item.value}
                  </p>
                </div>
              ))}
            </motion.aside>
          </div>

          {/* Stills Gallery (hidden when empty) */}
          {stills.length > 0 && (
            <section className="py-16 border-b border-white/10" aria-label={t.projectDetail.stillsAria}>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-8 h-[1px] bg-white/20" />
                <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-white/65">
                  {t.projectDetail.stillsHeading}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {stills.map((src, i) => (
                  <div
                    key={src}
                    className="aspect-video rounded-2xl overflow-hidden glass border border-white/10"
                  >
                    <img
                      src={src}
                      alt={`${plainTitle} — ${t.projectDetail.stillAltSuffix} ${i + 1}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Previous / Next Project Navigation */}
          <nav
            aria-label={t.projectDetail.adjacentNavAria}
            className="pt-12 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <Link
              to={getLocalizedPath(`/portfolio/${prevProject.slug}`, lang)}
              className="group glass-dark rounded-3xl border border-white/10 hover:border-white/25 p-6 md:p-8 transition-colors flex flex-col gap-3"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/65 group-hover:text-white transition-colors">
                <ArrowLeft
                  size={14}
                  aria-hidden="true"
                  className="group-hover:-translate-x-1 transition-transform"
                />
                <span>{t.projectDetail.previousProject}</span>
              </span>
              <span className="text-lg md:text-xl font-display font-bold uppercase tracking-tight text-white">
                {getProjectPlainTitle(prevProject.title)}
              </span>
            </Link>

            <Link
              to={getLocalizedPath(`/portfolio/${nextProject.slug}`, lang)}
              className="group glass-dark rounded-3xl border border-white/10 hover:border-white/25 p-6 md:p-8 transition-colors flex flex-col gap-3 sm:items-end sm:text-right"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/65 group-hover:text-white transition-colors">
                <span>{t.projectDetail.nextProject}</span>
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="group-hover:translate-x-1 transition-transform"
                />
              </span>
              <span className="text-lg md:text-xl font-display font-bold uppercase tracking-tight text-white">
                {getProjectPlainTitle(nextProject.title)}
              </span>
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
