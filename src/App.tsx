/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, MotionConfig, useScroll, useTransform, useSpring, useMotionValue } from 'motion/react';
import { Play, ArrowRight, Menu, X, Instagram, Youtube, Music2, Twitter, Facebook, ChevronLeft, ChevronRight, MapPin, Phone, Mail, Linkedin } from 'lucide-react';
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';

import { HelmetProvider } from 'react-helmet-async';
import TransferPage from './pages/TransferPage';
import DownloadPage from './pages/DownloadPage';
import PortfolioPage from './pages/PortfolioPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import SeoHead from './components/SeoHead';
import LanguageSwitcher from './components/LanguageSwitcher';
import { SOCIAL_LINKS, CONTACT_LINKS } from './constants/links';
import { PROJECTS } from './data/projects';
import {
  getLanguageFromPathname,
  getLocalizedPath,
  getTranslations,
  stripLanguagePrefix,
} from './i18n/utils';

function Behance({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      width={size}
      height={size}
    >
      <path d="M21 13c0-1.65-1.35-3-3-3s-3 1.35-3 3 1.35 3 3 3c1.1 0 2.03-.6 2.65-1.5" />
      <path d="M15 13h5.75" />
      <path d="M3 7h4.5a2.5 2.5 0 0 1 0 5H3.5h3.5a2.5 2.5 0 0 1 0 5H3V7z" />
      <path d="M16 6h4" />
    </svg>
  );
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  return isMobile;
}

export default function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();
  const lang = getLanguageFromPathname(location.pathname);
  const t = getTranslations(lang);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent-v2');
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent-v2', 'true');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent-v2', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-12 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] md:w-[450px] z-[100]"
        >
          <div className="glass backdrop-blur-lg md:backdrop-blur-3xl p-8 rounded-[32px] border border-white/10 shadow-2xl relative overflow-hidden group">
            {/* Animated background glow */}
            <div className="absolute -right-20 -top-20 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors duration-700" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/65">{t.cookie.badge}</span>
              </div>
              
              <h4 className="text-xl font-display font-bold text-white uppercase tracking-tighter mb-4">
                {t.cookie.titlePrefix} <span className="italic font-light">{t.cookie.titleHighlight}</span>
              </h4>
              
              <p className="text-white/65 text-xs leading-relaxed mb-8">
                {t.cookie.body}
              </p>
              
              <div className="flex gap-4">
                <button
                  onClick={handleAccept}
                  className="flex-1 px-6 py-3 bg-white text-dark rounded-full text-xs font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all shadow-lg shadow-white/5"
                >
                  {t.cookie.accept}
                </button>
                <button
                  onClick={handleDecline}
                  className="px-6 py-3 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-white/65 hover:text-white hover:border-white/30 transition-all"
                >
                  {t.cookie.decline}
                </button>
              </div>
              
              <div className="mt-6 text-center">
                <Link to={getLocalizedPath('/cookies', lang)} className="text-xs uppercase tracking-widest text-white/65 hover:text-white transition-colors">
                  {t.cookie.policyLink}
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function AppContent() {
  const isMobile = useIsMobile();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isTransferRoute =
    location.pathname.startsWith('/transfer') || location.pathname.startsWith('/t/');
  const lang = getLanguageFromPathname(location.pathname);
  const t = getTranslations(lang);
  const basePath = stripLanguagePrefix(location.pathname);
  const isPortfolioActive = basePath === '/portfolio' || basePath.startsWith('/portfolio/');

  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (!isTransferRoute) {
      document.documentElement.lang = lang;
    }
  }, [lang, isTransferRoute]);

  const scrollToSection = (id: string) => {
    if (basePath !== '/') {
      navigate(getLocalizedPath('/', lang), { state: { scrollTo: id } });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  // Update active section on scroll (only on home page)
  useEffect(() => {
    if (basePath !== '/') {
      setActiveSection('');
      return;
    }

    const handleScroll = () => {
      const sections = ['home', 'portfolio-preview', 'about'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [basePath]);

  return (
    <div className="relative min-h-screen bg-dark text-white selection:bg-white selection:text-dark">
      <CookieConsent />
      
      {/* Navigation */}
      <nav 
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 bg-dark/50 backdrop-blur-md"
      >
        <Link 
          to={getLocalizedPath('/', lang)}
          onClick={(e) => {
            if (basePath === '/') {
              e.preventDefault();
              scrollToSection('home');
            }
            setIsMenuOpen(false);
          }}
          aria-label={t.nav.logoAria}
          className="flex items-center gap-3"
        >
          <motion.img 
            whileHover={isMobile ? {} : { scale: 1.1, rotate: [-1, 1, -1] }}
            transition={{ duration: 0.3 }}
            src="https://i.postimg.cc/438q5pxc/logo-trasparent-white.png" 
            alt={t.meta.siteName} 
            className="h-8 md:h-10 w-auto object-contain"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Center Nav - Glass Pills */}
        <div className="hidden lg:flex items-center gap-1 p-1 glass rounded-full relative">
          <Link 
            to={getLocalizedPath('/', lang)}
            onClick={(e) => {
              if (basePath === '/') {
                e.preventDefault();
                scrollToSection('home');
              }
            }}
            className={`relative px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all z-10 ${basePath === '/' && activeSection === 'home' ? 'text-dark' : 'text-white/65 hover:text-white'}`}
          >
            {basePath === '/' && activeSection === 'home' && (
              <motion.div 
                layoutId="navPill"
                className="absolute inset-0 bg-white rounded-full -z-10"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            {t.nav.home}
          </Link>
          
          <Link 
            to={getLocalizedPath('/portfolio', lang)}
            className={`relative px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all z-10 ${isPortfolioActive ? 'text-dark' : 'text-white/65 hover:text-white'}`}
          >
            {isPortfolioActive && (
              <motion.div 
                layoutId="navPill"
                className="absolute inset-0 bg-white rounded-full -z-10"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            {t.nav.portfolio}
          </Link>

          <Link 
            to={getLocalizedPath('/about', lang)}
            className={`relative px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all z-10 ${basePath === '/about' ? 'text-dark' : 'text-white/65 hover:text-white'}`}
          >
            {basePath === '/about' && (
              <motion.div 
                layoutId="navPill"
                className="absolute inset-0 bg-white rounded-full -z-10"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            {t.nav.about}
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {!isTransferRoute && (
            <div className="hidden lg:flex items-center">
              <LanguageSwitcher lang={lang} variant="desktop" />
            </div>
          )}
          <Link 
            to={getLocalizedPath('/contact', lang)}
            className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${basePath === '/contact' ? 'bg-white text-dark' : 'bg-white text-dark hover:bg-opacity-90'}`}
          >
            {t.nav.contacts}
          </Link>
          <button 
            className="lg:hidden p-2 glass rounded-full"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 glass backdrop-blur-lg md:backdrop-blur-3xl flex flex-col items-center justify-center gap-8 lg:hidden"
          >
            <div className="mb-8">
              <img 
                src="https://i.postimg.cc/438q5pxc/logo-trasparent-white.png" 
                alt={t.meta.siteName} 
                className="h-12 w-auto object-contain"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <Link
              to={getLocalizedPath('/', lang)}
              onClick={(e) => {
                if (basePath === '/') {
                  e.preventDefault();
                  scrollToSection('home');
                }
                setIsMenuOpen(false);
              }}
              className="text-4xl font-display font-bold uppercase tracking-tighter"
            >
              {t.nav.home}
            </Link>
            <Link to={getLocalizedPath('/portfolio', lang)} onClick={() => setIsMenuOpen(false)} className="text-4xl font-display font-bold uppercase tracking-tighter">{t.nav.portfolio}</Link>
            <Link to={getLocalizedPath('/about', lang)} onClick={() => setIsMenuOpen(false)} className="text-4xl font-display font-bold uppercase tracking-tighter">{t.nav.about}</Link>
            <Link to={getLocalizedPath('/contact', lang)} onClick={() => setIsMenuOpen(false)} className="text-4xl font-display font-bold uppercase tracking-tighter">{t.nav.contacts}</Link>
            {!isTransferRoute && (
              <LanguageSwitcher
                lang={lang}
                variant="mobile"
                onSelect={() => setIsMenuOpen(false)}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Routes with Page Transitions */}
      <AnimatePresence mode="wait">
        <motion.div key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={
              <PageWrapper>
                <Home scrollToSection={scrollToSection} />
              </PageWrapper>
            } />
            <Route path="/portfolio" element={
              <PageWrapper>
                <PortfolioPage />
              </PageWrapper>
            } />
            <Route path="/portfolio/:slug" element={
              <PageWrapper>
                <ProjectDetailPage notFoundElement={<NotFoundPage />} />
              </PageWrapper>
            } />
            <Route path="/about" element={
              <PageWrapper>
                <AboutPage />
              </PageWrapper>
            } />
            <Route path="/contact" element={
              <PageWrapper>
                <ContactPage />
              </PageWrapper>
            } />
            <Route path="/cookies" element={
              <PageWrapper>
                <CookiesPage />
              </PageWrapper>
            } />
            <Route path="/terms" element={
              <PageWrapper>
                <TermsPage />
              </PageWrapper>
            } />
            <Route path="/it" element={
              <PageWrapper>
                <Home scrollToSection={scrollToSection} />
              </PageWrapper>
            } />
            <Route path="/it/portfolio" element={
              <PageWrapper>
                <PortfolioPage />
              </PageWrapper>
            } />
            <Route path="/it/portfolio/:slug" element={
              <PageWrapper>
                <ProjectDetailPage notFoundElement={<NotFoundPage />} />
              </PageWrapper>
            } />
            <Route path="/it/about" element={
              <PageWrapper>
                <AboutPage />
              </PageWrapper>
            } />
            <Route path="/it/contact" element={
              <PageWrapper>
                <ContactPage />
              </PageWrapper>
            } />
            <Route path="/it/cookies" element={
              <PageWrapper>
                <CookiesPage />
              </PageWrapper>
            } />
            <Route path="/it/terms" element={
              <PageWrapper>
                <TermsPage />
              </PageWrapper>
            } />
            <Route path="/transfer" element={
              <PageWrapper>
                <TransferPage />
              </PageWrapper>
            } />
            <Route path="/t/:id" element={
              <PageWrapper>
                <DownloadPage />
              </PageWrapper>
            } />
            <Route path="*" element={
              <PageWrapper>
                <NotFoundPage />
              </PageWrapper>
            } />
          </Routes>
        </motion.div>
      </AnimatePresence>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-20 md:px-12 border-t border-white/10 bg-dark overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center"
              >
                <img 
                  src="https://i.postimg.cc/438q5pxc/logo-trasparent-white.png" 
                  alt="Tiscolly Productions" 
                  className="h-10 md:h-12 w-auto object-contain"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <p className="text-white/65 text-sm max-w-sm leading-relaxed">
                {t.footer.tagline}
              </p>
            </div>
            
            <div className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white/65">{t.footer.legalHeading}</h4>
              <ul className="space-y-4">
                <li>
                  <Link to={getLocalizedPath('/cookies', lang)} className="text-sm text-white/65 hover:text-white transition-colors">{t.footer.cookiePolicy}</Link>
                </li>
                <li>
                  <Link to={getLocalizedPath('/terms', lang)} className="text-sm text-white/65 hover:text-white transition-colors">{t.footer.terms}</Link>
                </li>
              </ul>
            </div>
            
            <div className="space-y-6 text-right md:text-left">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white/65">{t.footer.socialHeading}</h4>
              <div className="flex gap-6 justify-end md:justify-start">
                <motion.a 
                  whileHover={isMobile ? {} : { y: -5, scale: 1.1 }}
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.social.instagram}
                  className="text-white/65 hover:text-white transition-colors"
                >
                  <Instagram size={20} />
                </motion.a>
                <motion.a 
                  whileHover={isMobile ? {} : { y: -5, scale: 1.1 }}
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.social.youtube}
                  className="text-white/65 hover:text-white transition-colors"
                >
                  <Youtube size={20} />
                </motion.a>
                <motion.a 
                  whileHover={isMobile ? {} : { y: -5, scale: 1.1 }}
                  href={SOCIAL_LINKS.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.social.tiktok}
                  className="text-white/65 hover:text-white transition-colors"
                >
                  <Music2 size={20} />
                </motion.a>
                <motion.a 
                  whileHover={isMobile ? {} : { y: -5, scale: 1.1 }}
                  href={SOCIAL_LINKS.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.social.behance}
                  className="text-white/65 hover:text-white transition-colors"
                >
                  <Behance size={20} />
                </motion.a>
                <motion.a 
                  whileHover={isMobile ? {} : { y: -5, scale: 1.1 }}
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.social.linkedin}
                  className="text-white/65 hover:text-white transition-colors"
                >
                  <Linkedin size={20} />
                </motion.a>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
            <div className="text-white/65 text-xs uppercase tracking-widest font-bold">
              {t.footer.copyright}
            </div>
            <div className="text-white/65 text-xs uppercase tracking-widest font-bold">
              {t.footer.craftedIn}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Home({ scrollToSection }: { scrollToSection: (id: string) => void }) {
  const location = useLocation();
  const navigate = useNavigate();
  const hasScrolled = useRef(false);
  const lang = getLanguageFromPathname(location.pathname);
  const t = getTranslations(lang);

  useEffect(() => {
    if (location.state?.scrollTo && !hasScrolled.current) {
      const id = location.state.scrollTo;
      hasScrolled.current = true;
      
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
        // Clear state properly in React Router
        navigate(location.pathname, { replace: true, state: {} });
      }, 100);
    }
  }, [location, navigate]);

  return (
    <div className="flex flex-col">
      <SeoHead
        lang={lang}
        title={t.meta.home.title}
        description={t.meta.home.description}
        alternatePath="/"
      />
      <section id="home">
        <HeroSection scrollToSection={scrollToSection} />
      </section>

      <section id="about">
        <AboutSection />
      </section>

      <section id="showreel">
        <ShowreelSection />
      </section>

      <section id="portfolio-preview">
        <HomePortfolio />
      </section>
    </div>
  );
}

function AboutPage() {
  const location = useLocation();
  const lang = getLanguageFromPathname(location.pathname);
  const t = getTranslations(lang);
  const isMobile = useIsMobile();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth the mouse movement
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Parallax offsets for different layers
  const imageX = useTransform(springX, [-0.5, 0.5], [-20, 20]);
  const imageY = useTransform(springY, [-0.5, 0.5], [-20, 20]);
  
  const basedX = useTransform(springX, [-0.5, 0.5], [-40, 40]);
  const basedY = useTransform(springY, [-0.5, 0.5], [-40, 40]);

  const contactsX = useTransform(springX, [-0.5, 0.5], [50, -50]);
  const contactsY = useTransform(springY, [-0.5, 0.5], [50, -50]);

  const followX = useTransform(springX, [-0.5, 0.5], [-30, 30]);
  const followY = useTransform(springY, [-0.5, 0.5], [30, -30]);

  return (
    <div className="pt-32 pb-20 bg-dark min-h-screen relative overflow-hidden" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <SeoHead
        lang={lang}
        title={t.meta.about.title}
        description={t.meta.about.description}
        alternatePath="/about"
      />
      {/* Dot Grid Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px)', 
             backgroundSize: '30px 30px' 
           }} 
      />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-[1px] bg-white/20" />
              <div className="text-xs font-bold uppercase tracking-[0.4em] text-white/65">
                {t.aboutPage.eyebrow}
              </div>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter uppercase mb-12 leading-[0.9]">
              {t.aboutPage.headingLine1}<br />{t.aboutPage.headingPrefix} <span className="text-glow">{t.aboutPage.headingHighlight}</span>.
            </h1>

            <div className="space-y-6 text-white/70 text-lg leading-relaxed max-w-xl mb-12">
              <p>
                {t.aboutPage.paragraph1}
              </p>
              <p>
                {t.aboutPage.paragraph2}
              </p>
            </div>

            <div className="flex flex-wrap gap-6">
              <Link 
                to={getLocalizedPath('/contact', lang)}
                className="px-10 py-5 bg-white text-dark rounded-full font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform flex items-center gap-3"
              >
                {t.aboutPage.cta} <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>

          <div className="relative h-[700px] flex items-center justify-center">
            {/* Central Image Widget */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              style={isMobile ? {} : { x: imageX, y: imageY }}
              whileHover={isMobile ? {} : { scale: 1.02 }}
              className="relative w-full max-w-[420px] h-[550px] rounded-[50px] overflow-hidden shadow-2xl z-20 bg-zinc-900 border border-white/10 transition-shadow duration-500 hover:shadow-white/5"
            >
              <img 
                src="https://i.postimg.cc/nh5gy5nL/WALO-32.jpg" 
                alt={t.aboutPage.imageAlt} 
                className="w-full h-full object-cover opacity-80"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
            </motion.div>

            {/* Floating Widgets - Hidden on mobile for cleaner look */}
            <motion.div 
              animate={isMobile ? {} : { y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={isMobile ? {} : { x: basedX, y: basedY }}
              whileHover={isMobile ? {} : { scale: 1.1, zIndex: 40 }}
              className="absolute left-[-40px] top-[100px] w-[220px] p-8 bg-zinc-800/90 backdrop-blur-xl rounded-[32px] border border-white/10 shadow-2xl z-30 cursor-default hidden md:block"
            >
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs uppercase tracking-widest text-white/65 font-bold">{t.floatingCards.basedLabel}</span>
              </div>
              <div className="text-3xl font-display font-bold text-white leading-tight">
                {t.floatingCards.basedLine1}<br />{t.floatingCards.basedLine2}
              </div>
            </motion.div>

            <motion.a 
              href={CONTACT_LINKS.emailHref}
              aria-label={`${t.floatingCards.emailAriaPrefix} ${CONTACT_LINKS.email}`}
              animate={isMobile ? {} : { y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              style={isMobile ? {} : { x: contactsX, y: contactsY }}
              whileHover={isMobile ? {} : { scale: 1.05, zIndex: 40 }}
              className="absolute right-[-20px] bottom-[80px] w-[300px] p-8 bg-red-600 rounded-[32px] shadow-2xl z-30 cursor-pointer hidden md:block"
            >
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs uppercase tracking-widest text-white/80 font-bold">{t.floatingCards.contactsLabel}</span>
                <ArrowRight size={14} className="text-white/80" />
              </div>
              <div className="text-base font-bold text-white mb-2 whitespace-nowrap">
                {CONTACT_LINKS.email}
              </div>
            </motion.a>

            <motion.div 
              animate={isMobile ? {} : { x: [0, 15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              style={isMobile ? {} : { x: followX, y: followY }}
              whileHover={isMobile ? {} : { scale: 1.1, zIndex: 40 }}
              className="absolute right-[10px] top-[50px] w-[200px] p-8 bg-white rounded-[32px] shadow-2xl z-30 cursor-default hidden md:block"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-xs uppercase tracking-widest text-dark/70 font-bold">{t.floatingCards.followUsLabel}</span>
                <div className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full font-bold">{t.floatingCards.liveBadge}</div>
              </div>
              <div className="flex justify-between items-center gap-3">
                <motion.a 
                  whileHover={isMobile ? {} : { scale: 1.2 }} 
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.social.instagram}
                  className="text-dark/80 hover:text-red-600 transition-colors"
                >
                  <Instagram size={24} />
                </motion.a>
                <motion.a 
                  whileHover={isMobile ? {} : { scale: 1.2 }} 
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.social.youtube}
                  className="text-dark/80 hover:text-red-600 transition-colors"
                >
                  <Youtube size={24} />
                </motion.a>
                <motion.a 
                  whileHover={isMobile ? {} : { scale: 1.2 }} 
                  href={SOCIAL_LINKS.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.social.tiktok}
                  className="text-dark/80 hover:text-red-600 transition-colors"
                >
                  <Music2 size={24} />
                </motion.a>
                <motion.a 
                  whileHover={isMobile ? {} : { scale: 1.2 }} 
                  href={SOCIAL_LINKS.behance}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label={t.social.behance}
                  className="text-dark/80 hover:text-red-600 transition-colors"
                >
                  <Behance size={24} />
                </motion.a>
                <motion.a 
                  whileHover={isMobile ? {} : { scale: 1.2 }} 
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label={t.social.linkedin}
                  className="text-dark/80 hover:text-red-600 transition-colors"
                >
                  <Linkedin size={24} />
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Philosophy Section */}
        <div className="mt-32 pt-20 border-t border-white/10">
          <div className="grid md:grid-cols-3 gap-12">
            {t.aboutPage.philosophy.map((item, i) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={isMobile ? {} : { 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                transition={{ delay: i * 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true }}
                className="group p-8 glass rounded-[32px] border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all duration-500 relative overflow-hidden"
              >
                {/* Animated background glow on hover */}
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors duration-500" />
                
                <div className="relative z-10">
                  <motion.div 
                    animate={isMobile ? {} : { y: [0, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                    className="text-3xl mb-6 block"
                  >
                    {item.icon}
                  </motion.div>
                  <h3 className="text-2xl font-display font-bold uppercase mb-4 text-white group-hover:text-glow transition-all duration-500">
                    {item.title}
                  </h3>
                  <p className="text-white/65 text-sm leading-relaxed group-hover:text-white/85 transition-colors duration-500">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom line animation */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-white/20 transition-all duration-700 group-hover:w-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ShowreelSection() {
  const containerRef = useRef(null);
  const location = useLocation();
  const lang = getLanguageFromPathname(location.pathname);
  const t = getTranslations(lang);
  const isMobile = useIsMobile();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <div ref={containerRef} className="py-16 relative overflow-visible">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center mb-16"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-8 h-[1px] bg-white/20" />
          <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-white/65">
            {t.showreel.eyebrow}
          </h2>
          <div className="w-8 h-[1px] bg-white/20" />
        </div>
        <h3 className="text-4xl md:text-7xl font-display font-bold tracking-tighter uppercase text-center max-w-4xl leading-[0.9]">
          {t.showreel.headingPrefix} <span className="text-glow">{t.showreel.headingHighlight}</span>
        </h3>
      </motion.div>

      <div className="relative max-w-6xl mx-auto px-4 isolate">
        {/* Enhanced Floating Background Elements */}
        {!isMobile && (
          <>
            <motion.div 
              style={{ y: useTransform(scrollYProgress, [0, 1], [150, -150]) }}
              className="absolute -top-20 -left-20 w-[400px] h-[400px] bg-red-600/30 rounded-full blur-[100px] z-0"
            />
            <motion.div 
              style={{ y: useTransform(scrollYProgress, [0, 1], [-150, 150]) }}
              className="absolute -bottom-40 -right-20 w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[120px] z-0"
            />
            <motion.div 
              style={{ y: useTransform(scrollYProgress, [0, 1], [50, -50]) }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-purple-600/20 rounded-full blur-[150px] z-0"
            />
          </>
        )}

        {/* Floating Video Container */}
        <motion.div 
          style={isMobile ? {} : { y }}
          className="relative aspect-video w-full rounded-[40px] overflow-hidden shadow-[0_0_50px_rgba(255,255,255,0.05)] border border-white/10 bg-zinc-900 group z-10"
        >
          <iframe 
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/KK5qgl5COU0?si=bQaGOn01R3FIpcsH" 
            title={t.showreel.iframeTitle} 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerPolicy="strict-origin-when-cross-origin" 
            allowFullScreen
          ></iframe>
          
          {/* Decorative Corners */}
          <div className="absolute top-8 left-8 w-4 h-4 border-t-2 border-l-2 border-white/20 pointer-events-none" />
          <div className="absolute top-8 right-8 w-4 h-4 border-t-2 border-r-2 border-white/20 pointer-events-none" />
          <div className="absolute bottom-8 left-8 w-4 h-4 border-b-2 border-l-2 border-white/20 pointer-events-none" />
          <div className="absolute bottom-8 right-8 w-4 h-4 border-b-2 border-r-2 border-white/20 pointer-events-none" />
        </motion.div>
      </div>
    </div>
  );
}

function HomePortfolio() {
  const location = useLocation();
  const lang = getLanguageFromPathname(location.pathname);
  const t = getTranslations(lang);
  const isMobile = useIsMobile();
  
  // Helper to parse date for sorting
  const parseDate = (dateStr: string) => {
    // Standardize format: remove commas and handle common formats
    try {
      return new Date(dateStr.replace(',', '')).getTime();
    } catch (e) {
      return 0;
    }
  };

  // Get 3 most recent projects
  const recentProjects = [...PROJECTS]
    .sort((a, b) => parseDate(b.premiere) - parseDate(a.premiere))
    .slice(0, 3);

  return (
    <section className="py-16 px-6 md:px-12 bg-dark relative overflow-hidden">
      {/* Dot Grid Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px)', 
             backgroundSize: '30px 30px' 
           }} 
      />
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6 mb-16"
        >
          <div className="flex items-center gap-4">
            <div className="w-8 h-[1px] bg-white/20" />
            <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-white/65">
              {t.homePortfolio.eyebrow}
            </h2>
          </div>
          <h3 className="text-4xl md:text-6xl font-display font-bold tracking-tighter uppercase">
            {t.homePortfolio.heading}
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {recentProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Link to={getLocalizedPath(`/portfolio/${project.slug}`, lang)} className="group block">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden glass relative mb-6">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className={`w-full h-full object-cover opacity-60 transition-all duration-700 ${isMobile ? '' : 'group-hover:scale-110 group-hover:opacity-80'}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-60" />
                  
                  <div className="absolute bottom-8 left-8 right-8">
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/65 mb-2">{t.portfolioPage.categories[project.category]}</p>
                    <h4 className="text-xl font-display font-bold text-white leading-tight uppercase">{project.title}</h4>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <Link 
            to={getLocalizedPath('/portfolio', lang)}
            className="px-10 py-5 border border-white/20 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-dark transition-all flex items-center gap-3 group"
          >
            {t.homePortfolio.cta}
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ContactPage() {
  const location = useLocation();
  const lang = getLanguageFromPathname(location.pathname);
  const t = getTranslations(lang);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      <SeoHead
        lang={lang}
        title={t.meta.contact.title}
        description={t.meta.contact.description}
        alternatePath="/contact"
      />
      <ContactSection isPage={true} />
    </div>
  );
}

function ContactSection({ isPage = false }: { isPage?: boolean }) {
  const containerRef = useRef(null);
  const location = useLocation();
  const lang = getLanguageFromPathname(location.pathname);
  const t = getTranslations(lang);
  const isMobile = useIsMobile();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const dotsY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <div ref={containerRef} className="min-h-screen bg-dark relative overflow-hidden flex flex-col justify-center px-6 md:px-24 py-20">
      {/* Dot Grid Background with Parallax */}
      <motion.div 
        className="absolute inset-0 opacity-20 pointer-events-none z-0" 
        style={{ 
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px)', 
          backgroundSize: '30px 30px',
          y: isMobile ? "0%" : dotsY
        }} 
      />
      
      <div className="container mx-auto relative z-10">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-start gap-6 mb-20"
        >
          <div className="w-1 h-20 bg-white mt-2" />
          <div>
            {isPage ? (
              <h1 className="text-5xl sm:text-6xl md:text-8xl font-display font-bold tracking-tighter uppercase leading-none">
                {t.contact.heading}
              </h1>
            ) : (
              <h2 className="text-5xl sm:text-6xl md:text-8xl font-display font-bold tracking-tighter uppercase leading-none">
                {t.contact.heading}
              </h2>
            )}
          </div>
        </motion.div>

        {/* Info Grid - Justified 3 columns */}
        <div className="grid md:grid-cols-3 gap-12 mb-32 max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 text-white/65">
              <Phone size={14} className="text-white" />
              <span className="text-xs uppercase tracking-widest font-bold">{t.contact.phoneLabel}</span>
            </div>
            <a
              href={CONTACT_LINKS.phoneHref}
              className="text-sm text-white/75 hover:text-white transition-colors leading-relaxed font-bold inline-block"
            >
              {CONTACT_LINKS.phone}
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 text-white/65">
              <Mail size={14} className="text-white" />
              <span className="text-xs uppercase tracking-widest font-bold">{t.contact.emailLabel}</span>
            </div>
            <a
              href={CONTACT_LINKS.emailHref}
              className="text-sm text-white/75 hover:text-white transition-colors leading-relaxed font-bold inline-block"
            >
              {CONTACT_LINKS.email}
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 text-white/65">
              <Instagram size={14} className="text-white" />
              <span className="text-xs uppercase tracking-widest font-bold">{t.contact.socialLabel}</span>
            </div>
            <div className="flex gap-6">
              <a 
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.social.instagram}
                className="text-white/65 hover:text-white transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a 
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.social.youtube}
                className="text-white/65 hover:text-white transition-colors"
              >
                <Youtube size={18} />
              </a>
              <a 
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.social.tiktok}
                className="text-white/65 hover:text-white transition-colors"
              >
                <Music2 size={18} />
              </a>
              <a 
                href={SOCIAL_LINKS.behance}
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label={t.social.behance}
                className="text-white/65 hover:text-white transition-colors"
              >
                <Behance size={18} />
              </a>
              <a 
                href={SOCIAL_LINKS.linkedin}
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label={t.social.linkedin}
                className="text-white/65 hover:text-white transition-colors"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Simple Link Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-1 h-4 bg-white" />
            <span className="text-xs uppercase tracking-widest font-bold text-white/65">
              {t.contact.getInTouch}
            </span>
          </div>

          <a 
            href={CONTACT_LINKS.emailHref}
            className="group relative inline-block"
          >
            <h3 className="text-7xl md:text-9xl font-display font-bold uppercase tracking-tighter leading-none transition-all duration-500 group-hover:italic group-hover:tracking-normal">
              {t.contact.writeToUs}
            </h3>
            <div className="absolute -bottom-4 left-0 w-0 h-1 bg-white transition-all duration-500 group-hover:w-full" />
            <div className="absolute -right-12 top-1/2 -translate-y-1/2 opacity-0 -translate-x-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0">
              <ArrowRight size={48} className="md:w-16 md:h-16" />
            </div>
          </a>
        </motion.div>
      </div>
    </div>
  );
}

function HeroSection({ scrollToSection }: { scrollToSection: (id: string) => void }) {
  const containerRef = useRef(null);
  const location = useLocation();
  const lang = getLanguageFromPathname(location.pathname);
  const t = getTranslations(lang);
  const isMobile = useIsMobile();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="flex flex-col" ref={containerRef}>
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-screen flex items-center overflow-hidden"
      >
        {/* Background with Glow - Enhanced */}
        <motion.div style={{ y: isMobile ? "0%" : y }} className="absolute inset-0 z-0">
          {/* YouTube Background Video - Hidden on mobile for performance */}
          <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden opacity-40 hidden md:block">
            <iframe
              className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] -translate-x-1/2 -translate-y-1/2"
              src="https://www.youtube.com/embed/gYgkvB4Y7gA?si=IV9utfBDfhIEDzZP&autoplay=1&mute=1&controls=0&loop=1&playlist=gYgkvB4Y7gA&rel=0&enablejsapi=1"
              title={t.hero.videoTitle}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
          
          {/* Mobile Background Image Fallback */}
          <div 
            className="absolute inset-0 md:hidden bg-cover bg-center opacity-30"
            style={{ backgroundImage: 'url(https://i.ytimg.com/vi/L9pCMJG8LCg/maxresdefault.jpg)' }}
          />
          
          <div className="absolute inset-0 bg-dark/40" />
          
          {/* Ambient Gradients to fill the space */}
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/5 rounded-full blur-[150px]" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: isMobile ? 0.5 : 1 }}
          className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col items-center text-center pt-20"
        >
          <div className="max-w-5xl">
            <motion.h1 
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl md:text-[7vw] font-display font-bold leading-[0.85] tracking-tighter mb-8 text-glow uppercase select-none"
            >
              <div className="flex flex-wrap justify-center">
                {t.hero.line1.split("").map((char, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    whileHover={isMobile ? {} : { 
                      fontStyle: 'italic', 
                      fontWeight: '900',
                      scale: 1.1,
                      color: '#fff',
                      textShadow: '0 0 20px rgba(255,255,255,0.5)'
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 10 }}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
              <div className="flex flex-wrap justify-center">
                {t.hero.line2.split("").map((char, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    whileHover={isMobile ? {} : { 
                      fontStyle: 'italic', 
                      fontWeight: '900',
                      scale: 1.1,
                      color: '#fff',
                      textShadow: '0 0 20px rgba(255,255,255,0.5)'
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 10 }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </div>
              <div className="flex flex-wrap justify-center">
                {t.hero.line3.split("").map((char, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    whileHover={isMobile ? {} : { 
                      fontStyle: 'italic', 
                      fontWeight: '900',
                      scale: 1.1,
                      color: '#fff',
                      textShadow: '0 0 20px rgba(255,255,255,0.5)'
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 10 }}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto mb-10 leading-relaxed font-normal"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex justify-center gap-6"
            >
              <Link 
                to={getLocalizedPath('/portfolio', lang)}
                className="px-10 py-5 bg-white text-dark rounded-full font-bold flex items-center gap-3 hover:scale-105 transition-transform group"
              >
                {t.hero.cta} 
                <motion.span animate={isMobile ? {} : { x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                  <ArrowRight size={22} />
                </motion.span>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-dark to-transparent pointer-events-none" />
        
        {/* Animated Light Streaks */}
        {!isMobile && [1, 2, 3].map((i) => (
          <motion.div 
            key={i}
            animate={{ 
              opacity: [0.1, 0.3, 0.1],
              x: [-100, 100, -100],
              y: [-50, 50, -50]
            }}
            transition={{ 
              duration: 15 + i * 5, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: i * 2
            }}
            className={`absolute w-[1200px] h-[1px] bg-gradient-to-r from-transparent via-white/${10 + i * 5} to-transparent blur-md`}
            style={{ 
              top: `${20 + i * 20}%`, 
              left: '-10%',
              rotate: `${-25 + i * 10}deg` 
            }}
          />
        ))}
      </motion.section>
    </div>
  );
}

function AboutSection() {
  const location = useLocation();
  const lang = getLanguageFromPathname(location.pathname);
  const t = getTranslations(lang);
  const isMobile = useIsMobile();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth the mouse movement
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Parallax offsets for different layers
  const imageX = useTransform(springX, [-0.5, 0.5], [-15, 15]);
  const imageY = useTransform(springY, [-0.5, 0.5], [-15, 15]);
  
  const basedX = useTransform(springX, [-0.5, 0.5], [-35, 35]);
  const basedY = useTransform(springY, [-0.5, 0.5], [-35, 35]);

  const contactsX = useTransform(springX, [-0.5, 0.5], [45, -45]);
  const contactsY = useTransform(springY, [-0.5, 0.5], [45, -45]);

  const followX = useTransform(springX, [-0.5, 0.5], [-25, 25]);
  const followY = useTransform(springY, [-0.5, 0.5], [25, -25]);

  return (
    <section className="py-16 px-6 md:px-12 bg-dark relative overflow-hidden">
      {/* Dot Grid Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px)', 
             backgroundSize: '30px 30px' 
           }} 
      />
      
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 tracking-tighter uppercase">
              {t.aboutSection.headingLine1}<br />{t.aboutSection.headingLine2}
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-xl">
              {t.aboutSection.body}
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link 
                to={getLocalizedPath('/about', lang)}
                className="px-8 py-4 border border-white/20 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-dark transition-all"
              >
                {t.aboutSection.learnMore}
              </Link>
              <Link 
                to={getLocalizedPath('/contact', lang)}
                className="px-8 py-4 bg-white text-dark rounded-full text-sm font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all"
              >
                {t.aboutSection.workWithUs}
              </Link>
            </div>
          </motion.div>

          <div 
            className="relative h-[600px] flex items-center justify-center"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Central Image Widget */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              style={isMobile ? {} : { x: imageX, y: imageY }}
              whileHover={isMobile ? {} : { scale: 1.02 }}
              className="relative w-full max-w-[380px] h-[500px] rounded-[40px] overflow-hidden shadow-2xl z-20 bg-zinc-900 border border-white/10 transition-shadow duration-500 hover:shadow-white/5"
            >
              <img 
                src="https://i.postimg.cc/nh5gy5nL/WALO-32.jpg" 
                alt={t.aboutSection.imageAlt} 
                className="w-full h-full object-cover opacity-80"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
            </motion.div>

            {/* Floating Widgets - Hidden on mobile for cleaner look */}
            <motion.div 
              animate={isMobile ? {} : { y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={isMobile ? {} : { x: basedX, y: basedY }}
              whileHover={isMobile ? {} : { scale: 1.1, zIndex: 40 }}
              className="absolute left-[-20px] top-[150px] w-[200px] p-6 bg-zinc-800/90 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl z-30 cursor-default hidden md:block"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs uppercase tracking-widest text-white/65 font-bold">{t.floatingCards.basedLabel}</span>
              </div>
              <div className="text-2xl font-display font-bold text-white leading-tight">
                {t.floatingCards.basedLine1}<br />{t.floatingCards.basedLine2}
              </div>
            </motion.div>

            <motion.a 
              href={CONTACT_LINKS.emailHref}
              aria-label={`${t.floatingCards.emailAriaPrefix} ${CONTACT_LINKS.email}`}
              animate={isMobile ? {} : { y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              style={isMobile ? {} : { x: contactsX, y: contactsY }}
              whileHover={isMobile ? {} : { scale: 1.05, zIndex: 40 }}
              className="absolute right-[0px] bottom-[100px] w-[280px] p-6 bg-red-600 rounded-3xl shadow-2xl z-30 cursor-pointer hidden md:block"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs uppercase tracking-widest text-white/80 font-bold">{t.floatingCards.contactsLabel}</span>
                <ArrowRight size={12} className="text-white/80" />
              </div>
              <div className="text-sm font-bold text-white mb-2 whitespace-nowrap">
                {CONTACT_LINKS.email}
              </div>
            </motion.a>

            <motion.div 
              animate={isMobile ? {} : { x: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              style={isMobile ? {} : { x: followX, y: followY }}
              whileHover={isMobile ? {} : { scale: 1.1, zIndex: 40 }}
              className="absolute right-[20px] top-[80px] w-[180px] p-6 bg-white rounded-3xl shadow-2xl z-30 cursor-default hidden md:block"
            >
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs uppercase tracking-widest text-dark/70 font-bold">{t.floatingCards.followUsLabel}</span>
                <div className="bg-red-600 text-white text-xs px-1.5 py-0.5 rounded-full font-bold">{t.floatingCards.liveBadge}</div>
              </div>
              <div className="flex justify-between items-center gap-3">
                <motion.a 
                  whileHover={isMobile ? {} : { scale: 1.2 }} 
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.social.instagram}
                  className="text-dark/80 hover:text-red-600 transition-colors"
                >
                  <Instagram size={20} />
                </motion.a>
                <motion.a 
                  whileHover={isMobile ? {} : { scale: 1.2 }} 
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.social.youtube}
                  className="text-dark/80 hover:text-red-600 transition-colors"
                >
                  <Youtube size={20} />
                </motion.a>
                <motion.a 
                  whileHover={isMobile ? {} : { scale: 1.2 }} 
                  href={SOCIAL_LINKS.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.social.tiktok}
                  className="text-dark/80 hover:text-red-600 transition-colors"
                >
                  <Music2 size={20} />
                </motion.a>
                <motion.a 
                  whileHover={isMobile ? {} : { scale: 1.2 }} 
                  href={SOCIAL_LINKS.behance}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label={t.social.behance}
                  className="text-dark/80 hover:text-red-600 transition-colors"
                >
                  <Behance size={20} />
                </motion.a>
                <motion.a 
                  whileHover={isMobile ? {} : { scale: 1.2 }} 
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label={t.social.linkedin}
                  className="text-dark/80 hover:text-red-600 transition-colors"
                >
                  <Linkedin size={20} />
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CookiesPage() {
  const location = useLocation();
  const lang = getLanguageFromPathname(location.pathname);
  const t = getTranslations(lang);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-20 px-6 md:px-12">
      <SeoHead
        lang={lang}
        title={t.meta.cookies.title}
        description={t.meta.cookies.description}
        alternatePath="/cookies"
      />
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter mb-12">
            {t.cookiesPage.titlePrefix} <span className="italic font-light">{t.cookiesPage.titleHighlight}</span>
          </h1>
          
          <div className="space-y-12 text-white/60 leading-relaxed">
            {t.cookiesPage.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-xl font-display font-bold text-white uppercase tracking-widest">{section.heading}</h2>
                <p>{section.body}</p>
              </section>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function TermsPage() {
  const location = useLocation();
  const lang = getLanguageFromPathname(location.pathname);
  const t = getTranslations(lang);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-20 px-6 md:px-12">
      <SeoHead
        lang={lang}
        title={t.meta.terms.title}
        description={t.meta.terms.description}
        alternatePath="/terms"
      />
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter mb-12">
            {t.termsPage.titlePrefix} <span className="italic font-light">{t.termsPage.titleHighlight}</span>
          </h1>
          
          <div className="space-y-12 text-white/60 leading-relaxed">
            {t.termsPage.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-xl font-display font-bold text-white uppercase tracking-widest">{section.heading}</h2>
                <p>{section.body}</p>
              </section>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function NotFoundPage() {
  const location = useLocation();
  const lang = getLanguageFromPathname(location.pathname);
  const t = getTranslations(lang);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-dark relative overflow-hidden flex items-center justify-center px-6 py-32">
      <SeoHead
        lang={lang}
        title={t.meta.notFound.title}
        description={t.meta.notFound.description}
        noindex={true}
      />

      {/* Dot Grid Background */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 text-center max-w-2xl"
      >
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-8 h-[1px] bg-white/20" />
          <span className="text-xs font-bold uppercase tracking-[0.4em] text-white/65">
            {t.notFound.eyebrow}
          </span>
          <div className="w-8 h-[1px] bg-white/20" />
        </div>

        <h1 className="text-7xl md:text-9xl font-display font-bold tracking-tighter uppercase text-glow mb-6 leading-none">
          {t.notFound.code}
        </h1>

        <p className="text-lg md:text-xl text-white/85 leading-relaxed mb-10">
          {t.notFound.message}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to={getLocalizedPath('/', lang)}
            className="px-10 py-4 bg-white text-dark rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform inline-flex items-center gap-3"
          >
            {t.notFound.homeCta} <ArrowRight size={16} />
          </Link>
          <Link
            to={getLocalizedPath('/portfolio', lang)}
            className="px-10 py-4 border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-dark transition-all inline-flex items-center gap-3"
          >
            {t.notFound.portfolioCta} <ArrowRight size={16} />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

