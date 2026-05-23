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

  // Overview -> / (EN) or /ar (AR)
  // Platform -> /platform (EN) or /ar/platform (AR)
  // Council -> /company (EN) or /ar/company (AR)
  const prefix = lang === 'ar' ? '/ar' : '';
  const homePath = prefix || '/';
  const platformPath = `${prefix}/platform`;
  const companyPath = `${prefix}/company`;

  const isDarkNav = route === 'home';
  // Use light text/transparent background ONLY when on home route, not scrolled, and mobile menu is closed
  const isTransparentTheme = isDarkNav && !isScrolled && !mobileMenu;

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
          <button onClick={handleLanguageToggle} className="text-xs font-bold uppercase tracking-widest">
            {lang === 'en' ? 'عربي' : 'EN'}
          </button>
          <button className="outline-none" onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenu && (
        <div className="absolute top-20 left-0 right-0 bg-white border-b border-slate-100 p-6 flex flex-col gap-6 text-slate-900 shadow-2xl md:hidden animate-in slide-in-from-top-5 duration-200">
          <a href={homePath} className="text-start text-lg font-medium outline-none border-b border-slate-50 pb-2">{t.nav.overview}</a>
          <a href={platformPath} className="text-start text-lg font-medium outline-none border-b border-slate-50 pb-2">{t.nav.platform}</a>
          <a href={companyPath} className="text-start text-lg font-medium outline-none border-b border-slate-50 pb-2">{t.nav.council}</a>
          <button 
            onClick={() => { triggerDemoModal(); setMobileMenu(false); }} 
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white rounded-xl font-semibold shadow-lg shadow-emerald-600/10"
          >
            {t.nav.requestDemo}
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
