import React, { useState, useEffect } from 'react';
import { X, Check, ArrowRight, ArrowLeft } from 'lucide-react';
import { dict } from './i18n';

export const DemoModal = ({ lang = 'en' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isRtl = lang === 'ar';
  const t = dict[lang];

  useEffect(() => {
    const handleOpen = () => {
      setSubmitted(false);
      setIsOpen(true);
    };
    window.addEventListener('open-demo-modal', handleOpen);
    return () => window.removeEventListener('open-demo-modal', handleOpen);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200" dir={isRtl ? 'rtl' : 'ltr'}>
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm cursor-pointer" 
        onClick={() => setIsOpen(false)}
      />
      <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        
        <button 
          onClick={() => setIsOpen(false)}
          className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} p-2 text-slate-400 hover:text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-full transition-colors z-10`}
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="p-10 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-center mb-6">
              <Check className="w-8 h-8 text-emerald-500" />
            </div>
            <h3 className="text-2xl font-medium tracking-tight text-slate-900 mb-2">{t.modal.success}</h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-8">{t.modal.successD}</p>
            <button 
              onClick={() => setIsOpen(false)}
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-lg transition-colors shadow-lg hover:shadow-slate-900/20"
            >
              {t.modal.close}
            </button>
          </div>
        ) : (
          <div className="p-8">
            <div className="mb-8">
              <h3 className="text-2xl font-medium tracking-tight text-slate-900 mb-2">{t.modal.title}</h3>
              <p className="text-slate-500 text-sm">{t.modal.desc}</p>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700">{t.modal.name}</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Jane Doe"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all text-sm"
                />
              </div>
              
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700">{t.modal.email}</label>
                <input 
                  type="email" 
                  required
                  placeholder="jane@farm.com"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700">{t.modal.acres}</label>
                <select className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all text-sm bg-white text-slate-700">
                  <option value="">...</option>
                  <option value="0-50">{t.modal.a1}</option>
                  <option value="50-200">{t.modal.a2}</option>
                  <option value="200-1000">{t.modal.a3}</option>
                  <option value="1000+">{t.modal.a4}</option>
                </select>
              </div>

              <button 
                type="submit"
                className="w-full py-3 mt-4 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg transition-all shadow-lg shadow-emerald-600/20 hover:shadow-emerald-500/40 hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                {t.modal.submit} {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
            <p className="text-center text-[10px] text-slate-400 mt-4">{t.modal.secure}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DemoModal;
