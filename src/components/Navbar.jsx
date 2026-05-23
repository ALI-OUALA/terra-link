import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { dict } from './i18n';

export const Navbar = ({ route = 'home', lang = 'en' }) => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isRtl = lang === 'ar';
  const t = dict[lang];

  // Dynamic Scroll Listener
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenu(false);
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (mobileMenu) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      if (typeof document !== 'undefined') {
        document.body.style.overflow = '';
      }
    };
  }, [mobileMenu]);

  // Overview -> / (EN) or /ar (AR)
  // Platform -> /platform (EN) or /ar/platform (AR)
  // Council -> /company (EN) or /ar/company (AR)
  const prefix = lang === 'ar' ? '/ar' : '';
  const homePath = prefix || '/';
  const platformPath = `${prefix}/platform`;
  const companyPath = `${prefix}/company`;

  const isDarkNav = route === 'home';
  const isTransparentTheme = isDarkNav && !isScrolled;

  const triggerDemoModal = () => {
    window.dispatchEvent(new CustomEvent('open-demo-modal'));
  };

  const handleLanguageToggle = (e) => {
    e.preventDefault();
    if (typeof window === 'undefined') return;
    const path = window.location.pathname;
    
    if (lang === 'en') {
      // Go to Arabic
      if (path === '/' || path === '') {
        window.location.href = '/ar';
      } else {
        const cleanPath = path.startsWith('/') ? path : `/${path}`;
        window.location.href = `/ar${cleanPath}`;
      }
    } else {
      // Go to English
      if (path === '/ar' || path === '/ar/') {
        window.location.href = '/';
      } else if (path.startsWith('/ar/')) {
        window.location.href = path.replace('/ar/', '/');
      } else {
        window.location.href = '/';
      }
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isTransparentTheme ? 'bg-transparent text-white' : 'bg-white/90 backdrop-blur-md border-b border-slate-100/80 text-slate-900 shadow-sm'}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href={homePath} className="flex items-center gap-3 group outline-none">
            <img 
              src="/logo.svg" 
              className={`w-8 h-8 transition-transform duration-300 group-hover:scale-105 ${isTransparentTheme ? 'filter brightness-0 invert' : ''}`} 
              alt="Terra Link Logo"
            />
            <span className="font-semibold tracking-tight text-lg font-display">Terra Link</span>
          </a>
          
          <div className="hidden md:flex gap-10 text-sm font-medium">
            <a href={homePath} className={`relative py-2 outline-none transition-colors ${route === 'home' ? 'opacity-100 font-semibold' : 'opacity-60 hover:opacity-100'} after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-emerald-500 after:scale-x-0 after:transition-transform ${route === 'home' ? 'after:scale-x-100' : 'hover:after:scale-x-100'}`}>{t.nav.overview}</a>
            <a href={platformPath} className={`relative py-2 outline-none transition-colors ${route === 'platform' ? 'opacity-100 font-semibold' : 'opacity-60 hover:opacity-100'} after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-emerald-500 after:scale-x-0 after:transition-transform ${route === 'platform' ? 'after:scale-x-100' : 'hover:after:scale-x-100'}`}>{t.nav.platform}</a>
            <a href={companyPath} className={`relative py-2 outline-none transition-colors ${route === 'company' ? 'opacity-100 font-semibold' : 'opacity-60 hover:opacity-100'} after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-emerald-500 after:scale-x-0 after:transition-transform ${route === 'company' ? 'after:scale-x-100' : 'hover:after:scale-x-100'}`}>{t.nav.council}</a>
          </div>

          <div className="hidden md:flex items-center gap-5">
            <button 
              onClick={handleLanguageToggle}
              className={`text-xs font-bold uppercase tracking-widest transition-colors ${isTransparentTheme ? 'text-white/60 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}
            >
              {lang === 'en' ? 'عربي' : 'EN'}
            </button>
            <button 
              onClick={triggerDemoModal} 
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${isTransparentTheme ? 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/10 hover:shadow-lg hover:shadow-white/10 hover:-translate-y-0.5' : 'bg-slate-900 hover:bg-slate-800 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5'}`}
            >
              {t.nav.requestDemo}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button className="outline-none" onClick={() => setMobileMenu(true)}>
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Premium Full-Screen Mobile Drawer */}
      {mobileMenu && (
        <div className="fixed inset-0 z-50 bg-slate-950/98 backdrop-blur-2xl flex flex-col justify-between p-8 md:hidden animate-in fade-in duration-300" dir={isRtl ? 'rtl' : 'ltr'}>
          {/* Header row */}
          <div className="flex items-center justify-between h-20 border-b border-white/10 w-full shrink-0">
            <a href={homePath} className="flex items-center gap-3" onClick={() => setMobileMenu(false)}>
              <img src="/logo.svg" className="w-8 h-8 filter brightness-0 invert" alt="Terra Link Logo" />
              <span className="font-semibold tracking-tight text-lg text-white font-display">Terra Link</span>
            </a>
            <button 
              className="text-white hover:text-emerald-400 outline-none transition-colors" 
              onClick={() => setMobileMenu(false)}
            >
              <X className="w-8 h-8" />
            </button>
          </div>

          {/* Center Links List */}
          <div className="flex flex-col gap-8 my-auto w-full text-start">
            <a 
              href={homePath} 
              onClick={() => setMobileMenu(false)}
              className={`font-display text-4xl font-medium tracking-tight animate-slide-in-right delay-100 outline-none ${route === 'home' ? 'text-emerald-400' : 'text-slate-100 hover:text-emerald-400 transition-colors'}`}
            >
              <span className="text-xs font-mono text-emerald-500 mr-2">01.</span> {t.nav.overview}
            </a>
            <a 
              href={platformPath} 
              onClick={() => setMobileMenu(false)}
              className={`font-display text-4xl font-medium tracking-tight animate-slide-in-right delay-200 outline-none ${route === 'platform' ? 'text-emerald-400' : 'text-slate-100 hover:text-emerald-400 transition-colors'}`}
            >
              <span className="text-xs font-mono text-emerald-500 mr-2">02.</span> {t.nav.platform}
            </a>
            <a 
              href={companyPath} 
              onClick={() => setMobileMenu(false)}
              className={`font-display text-4xl font-medium tracking-tight animate-slide-in-right delay-300 outline-none ${route === 'company' ? 'text-emerald-400' : 'text-slate-100 hover:text-emerald-400 transition-colors'}`}
            >
              <span className="text-xs font-mono text-emerald-500 mr-2">03.</span> {t.nav.council}
            </a>
          </div>

          {/* Footer Actions */}
          <div className="flex flex-col gap-6 w-full border-t border-white/10 pt-8 shrink-0">
            <button 
              onClick={() => { triggerDemoModal(); setMobileMenu(false); }} 
              className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-semibold rounded-2xl shadow-lg shadow-emerald-500/10 animate-slide-in-right delay-400"
            >
              {t.nav.requestDemo}
            </button>
            
            <div className="flex items-center justify-between w-full animate-slide-in-right delay-400">
              <span className="text-xs text-slate-500 font-mono tracking-widest uppercase">Language / اللغة</span>
              <button 
                onClick={(e) => { handleLanguageToggle(e); setMobileMenu(false); }} 
                className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-white/5 border border-white/10 px-4 py-2.5 rounded-full hover:bg-white/10 transition-colors"
              >
                {lang === 'en' ? 'عربي' : 'EN'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
