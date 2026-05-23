import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import TerraLogo from './TerraLogo';
import { dict } from './i18n';

export const Navbar = ({ route = 'home', lang = 'en' }) => {
  const [mobileMenu, setMobileMenu] = useState(false);

  const isRtl = lang === 'ar';
  const t = dict[lang];

  // Overview -> / (EN) or /ar (AR)
  // Platform -> /platform (EN) or /ar/platform (AR)
  // Council -> /company (EN) or /ar/company (AR)
  const prefix = lang === 'ar' ? '/ar' : '';
  const homePath = prefix || '/';
  const platformPath = `${prefix}/platform`;
  const companyPath = `${prefix}/company`;

  const isDarkNav = route === 'home';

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
        // e.g. /platform -> /ar/platform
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
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${isDarkNav && !mobileMenu ? 'bg-transparent text-white' : 'bg-white/90 backdrop-blur-md border-b border-slate-100 text-slate-900'}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href={homePath} className="flex items-center gap-2.5 group outline-none">
          <TerraLogo className="w-8 h-8 transition-transform group-hover:scale-105" />
          <span className="font-semibold tracking-tight text-lg">Terra Link</span>
        </a>
        
        <div className="hidden md:flex gap-10 text-sm font-medium">
          <a href={homePath} className={`outline-none transition-colors ${route === 'home' ? 'opacity-100 font-semibold' : 'opacity-60 hover:opacity-100'}`}>{t.nav.overview}</a>
          <a href={platformPath} className={`outline-none transition-colors ${route === 'platform' ? 'opacity-100 font-semibold' : 'opacity-60 hover:opacity-100'}`}>{t.nav.platform}</a>
          <a href={companyPath} className={`outline-none transition-colors ${route === 'company' ? 'opacity-100 font-semibold' : 'opacity-60 hover:opacity-100'}`}>{t.nav.council}</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={handleLanguageToggle}
            className={`text-xs font-bold uppercase tracking-widest transition-colors ${isDarkNav && !mobileMenu ? 'text-white/60 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}
          >
            {lang === 'en' ? 'عربي' : 'EN'}
          </button>
          <button 
            onClick={triggerDemoModal} 
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${isDarkNav && !mobileMenu ? 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/10 hover:shadow-lg hover:shadow-white/10 hover:-translate-y-0.5' : 'bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/10 hover:shadow-slate-900/20 hover:-translate-y-0.5'}`}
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
        <div className="absolute top-20 left-0 right-0 bg-white border-b border-slate-100 p-6 flex flex-col gap-6 text-slate-900 shadow-2xl md:hidden">
          <a href={homePath} className="text-start text-lg font-medium outline-none">{t.nav.overview}</a>
          <a href={platformPath} className="text-start text-lg font-medium outline-none">{t.nav.platform}</a>
          <a href={companyPath} className="text-start text-lg font-medium outline-none">{t.nav.council}</a>
          <hr className="border-slate-100" />
          <button 
            onClick={() => { triggerDemoModal(); setMobileMenu(false); }} 
            className="w-full py-3 bg-emerald-600 text-white rounded-lg font-medium"
          >
            {t.nav.requestDemo}
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
