import React from 'react';
import { 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  Cpu, 
  Radio, 
  Database, 
  Activity 
} from 'lucide-react';
import { dict } from '../components/i18n';

export const HomeView = ({ lang = 'en' }) => {
  const isRtl = lang === 'ar';
  const t = dict[lang];

  const triggerDemoModal = () => {
    window.dispatchEvent(new CustomEvent('open-demo-modal'));
  };

  const platformPath = lang === 'ar' ? '/ar/platform' : '/platform';

  return (
    <div className="animate-in fade-in duration-700 relative z-10">
      
      {/* HERO SECTION */}
      <section className="relative w-full min-h-[90vh] bg-[#022c22] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?q=80&w=2864&auto=format&fit=crop" 
            alt="Agriculture Fields" 
            className="w-full h-full object-cover opacity-20 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#022c22] via-[#022c22]/95 to-[#022c22]/10" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-400/20 text-emerald-300 text-[11px] font-mono uppercase tracking-widest rounded-full mb-8 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> 
              {t.hero.tag}
            </div>
            <h1 className="text-6xl md:text-8xl font-medium tracking-tighter text-white leading-[1.05] mb-6">
              {t.hero.title1}<br />
              <span className="text-emerald-400">{t.hero.title2}</span>
            </h1>
            <p className="text-lg md:text-xl text-emerald-50/70 font-light leading-relaxed mb-10 max-w-xl">
              {t.hero.desc}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={triggerDemoModal} 
                className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold rounded-full transition-all flex items-center justify-center gap-2 text-sm tracking-wide shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:-translate-y-0.5"
              >
                {t.hero.btnDemo} {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
              <a 
                href={platformPath} 
                className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-medium rounded-full transition-all flex items-center justify-center text-sm tracking-wide backdrop-blur-md border border-white/10 hover:border-white/20"
              >
                {t.hero.btnExplore}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* DATA BAR */}
      <section className="bg-slate-900 border-b border-slate-800 py-8 relative z-20">
        <div className={`max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 ${isRtl ? 'divide-x-reverse divide-slate-800 divide-x' : 'divide-x divide-slate-800'}`}>
          <div className="text-center">
            <div className="text-3xl font-medium text-white mb-1">99.4%</div>
            <div className="text-xs font-mono text-emerald-500 uppercase tracking-widest">{t.stats.acc}</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-medium text-white mb-1">10M+</div>
            <div className="text-xs font-mono text-emerald-500 uppercase tracking-widest">{t.stats.calc}</div>
          </div>
          <div className="text-center hidden md:block">
            <div className="text-3xl font-medium text-white mb-1">12</div>
            <div className="text-xs font-mono text-emerald-500 uppercase tracking-widest">{t.stats.matrices}</div>
          </div>
          <div className="text-center hidden md:block">
            <div className="text-3xl font-medium text-white mb-1">IP69K</div>
            <div className="text-xs font-mono text-emerald-500 uppercase tracking-widest">{t.stats.hardware}</div>
          </div>
        </div>
      </section>

      {/* ENGINEERING BEYOND LIMITS */}
      <section className="py-32 px-6 bg-slate-50 relative z-20">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-20 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-slate-900">{t.pitfalls.title}</h2>
            <p className="text-slate-500 mt-4 text-lg leading-relaxed">{t.pitfalls.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            <div className="group">
              <div className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-slate-900 mb-6 group-hover:bg-emerald-50 transition-colors shadow-sm">
                <ShieldCheck className="w-5 h-5 group-hover:text-emerald-600 transition-colors" />
              </div>
              <h3 className="text-xl font-medium text-slate-900 tracking-tight mb-3">{t.pitfalls.p1Title}</h3>
              <div className="text-slate-500 text-sm leading-relaxed mb-4">
                <strong className="text-rose-500/80 font-medium block mb-1">⚠️ {t.pitfalls.p1Prob}</strong>
                {t.pitfalls.p1Desc}
              </div>
            </div>
            
            <div className="group">
              <div className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-slate-900 mb-6 group-hover:bg-sky-50 transition-colors shadow-sm">
                <Cpu className="w-5 h-5 group-hover:text-sky-600 transition-colors" />
              </div>
              <h3 className="text-xl font-medium text-slate-900 tracking-tight mb-3">{t.pitfalls.p2Title}</h3>
              <div className="text-slate-500 text-sm leading-relaxed mb-4">
                <strong className="text-rose-500/80 font-medium block mb-1">⚠️ {t.pitfalls.p2Prob}</strong>
                {t.pitfalls.p2Desc}
              </div>
            </div>

            <div className="group">
              <div className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-slate-900 mb-6 group-hover:bg-indigo-50 transition-colors shadow-sm">
                <Radio className="w-5 h-5 group-hover:text-indigo-600 transition-colors" />
              </div>
              <h3 className="text-xl font-medium text-slate-900 tracking-tight mb-3">{t.pitfalls.p3Title}</h3>
              <div className="text-slate-500 text-sm leading-relaxed mb-4">
                <strong className="text-rose-500/80 font-medium block mb-1">⚠️ {t.pitfalls.p3Prob}</strong>
                {t.pitfalls.p3Desc}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS / ARCHITECTURE */}
      <section className="py-24 px-6 bg-white border-y border-slate-100 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-600 mb-4 block">{t.architecture.tag}</span>
              <h2 className="text-4xl font-medium tracking-tight text-slate-900 mb-6">{t.architecture.title}</h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-8">{t.architecture.desc}</p>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-sm font-medium text-slate-700 shrink-0">1</div>
                  <div>
                    <h4 className="font-medium text-slate-900">{t.architecture.s1}</h4>
                    <p className="text-sm text-slate-500 mt-1">{t.architecture.s1d}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-sm font-medium text-slate-700 shrink-0">2</div>
                  <div>
                    <h4 className="font-medium text-slate-900">{t.architecture.s2}</h4>
                    <p className="text-sm text-slate-500 mt-1">{t.architecture.s2d}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-sm font-medium text-slate-700 shrink-0">3</div>
                  <div>
                    <h4 className="font-medium text-slate-900">{t.architecture.s3}</h4>
                    <p className="text-sm text-slate-500 mt-1">{t.architecture.s3d}</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="relative h-[500px] bg-slate-900 rounded-[2rem] overflow-hidden shadow-2xl p-8 flex flex-col justify-between border border-slate-800">
               <div className="flex justify-between items-center text-slate-400 text-sm font-mono border-b border-slate-800 pb-4">
                  <span>TERRA_LINK_OS_V2.1</span>
                  <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"/> ONLINE</div>
               </div>
               
               {/* Abstract UI representation */}
               <div className="flex-1 mt-8 space-y-6" dir="ltr">
                  <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50 flex justify-between items-center">
                    <div>
                      <div className="text-xs text-slate-400 mb-1">FIELD 04: CLAY LOAM</div>
                      <div className="text-2xl text-white font-medium">Optimize Hydration</div>
                    </div>
                    <div className="w-12 h-12 rounded-full border-[3px] border-emerald-500 flex items-center justify-center text-emerald-500 font-bold text-xs">
                      94%
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                      <Database className="w-4 h-4 text-sky-400 mb-2" />
                      <div className="text-2xl text-white font-medium">1.2<span className="text-sm text-slate-400 ml-1">GB</span></div>
                      <div className="text-[10px] text-slate-400 font-mono mt-1">DATA PROCESSED</div>
                    </div>
                    <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                      <Activity className="w-4 h-4 text-emerald-400 mb-2" />
                      <div className="text-2xl text-white font-medium">4.2<span className="text-sm text-slate-400 ml-1">mS</span></div>
                      <div className="text-[10px] text-slate-400 font-mono mt-1">ION CONDUCTIVITY</div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-32 px-6 bg-slate-50 text-center relative z-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-slate-900 mb-6">{t.cta.title}</h2>
          <p className="text-lg text-slate-500 mb-10">{t.cta.desc}</p>
          <button 
            onClick={triggerDemoModal} 
            className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold rounded-full transition-all mx-auto flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:-translate-y-0.5"
          >
            {t.cta.btn} {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomeView;
