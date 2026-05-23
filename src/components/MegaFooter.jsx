import React from 'react';
import { Globe } from 'lucide-react';
import { dict } from './i18n';

export const MegaFooter = ({ lang = 'en' }) => {
  const t = dict[lang];

  const triggerDemoModal = () => {
    window.dispatchEvent(new CustomEvent('open-demo-modal'));
  };

  const prefix = lang === 'ar' ? '/ar' : '';
  const homePath = prefix || '/';
  const platformPath = `${prefix}/platform`;
  const companyPath = `${prefix}/company`;

  return (
    <footer className="bg-slate-950 text-slate-300 py-16 px-6 border-t border-slate-900 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
        
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-6 text-white animate-fade-in">
            <img src="/logo.svg" className="w-8 h-8" alt="Terra Link Logo" />
            <span className="font-semibold tracking-tight text-xl font-display">Terra Link</span>
          </div>
          <p className="text-sm text-slate-500 max-w-sm leading-relaxed mb-6">
            {t.footer.desc}
          </p>
          <button 
            onClick={triggerDemoModal} 
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium rounded-lg transition-all shadow-lg shadow-emerald-600/20 hover:shadow-emerald-500/40"
          >
            {t.nav.requestDemo}
          </button>
        </div>

        <div>
          <h4 className="text-white font-medium mb-4">{t.footer.f1}</h4>
          <ul className="space-y-3 text-sm text-slate-500">
            <li><a href={platformPath} className="hover:text-emerald-400 transition-colors">{t.footer.f1a}</a></li>
            <li><a href={platformPath} className="hover:text-emerald-400 transition-colors">{t.footer.f1b}</a></li>
            <li><a href={platformPath} className="hover:text-emerald-400 transition-colors">{t.footer.f1c}</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.f1d}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-medium mb-4">{t.footer.f2}</h4>
          <ul className="space-y-3 text-sm text-slate-500">
            <li><a href={homePath} className="hover:text-emerald-400 transition-colors">{t.footer.f2a}</a></li>
            <li><a href={companyPath} className="hover:text-emerald-400 transition-colors">{t.footer.f2b}</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.f2c}</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.f2d}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-medium mb-4">{t.footer.f3}</h4>
          <ul className="space-y-3 text-sm text-slate-500">
            <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.f3a}</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.f3b}</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.f3c}</a></li>
          </ul>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-slate-600 font-mono uppercase tracking-widest" dir="ltr">© 2026 Terra Link Inc. {t.footer.rights}</p>
        <div className="flex gap-4">
          <Globe className="w-4 h-4 text-slate-600 hover:text-slate-400 cursor-pointer transition-colors" />
        </div>
      </div>
    </footer>
  );
};

export default MegaFooter;
