import React from 'react';
import { dict } from '../components/i18n';

export const CompanyView = ({ lang = 'en' }) => {
  const t = dict[lang];

  const team = [
    { name: "Adjal Sebai", role: t.company.roles.ceo, desc: t.company.roles.ceoD },
    { name: "Trad Akram", role: t.company.roles.sales, desc: t.company.roles.salesD },
    { name: "MERATI Ali Ouala Eddine", role: t.company.roles.cto, desc: t.company.roles.ctoD },
    { name: "Yahiaoui Mohamed", role: t.company.roles.multi, desc: t.company.roles.multiD },
    { name: "Barkat Yamina", role: t.company.roles.sc, desc: t.company.roles.scD },
    { name: "Dehmani Abddenour", role: t.company.roles.bio, desc: t.company.roles.bioD },
    { name: "Benrokhrokh Mohamed", role: t.company.roles.field, desc: t.company.roles.fieldD }
  ];

  return (
    <div className="relative z-10 bg-white">
      
      {/* HERO */}
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto animate-in fade-in duration-700 border-b border-slate-100">
        <div className="max-w-4xl">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-600 mb-4 block">{t.company.origin}</span>
          <h1 className="text-5xl md:text-7xl font-medium tracking-tighter text-slate-900 mb-8 leading-[1.05]">
            {t.company.title}
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 leading-relaxed font-light">
            {t.company.desc}
          </p>
        </div>
      </div>

      {/* TEAM GRID */}
      <div className="py-24 px-6 max-w-7xl mx-auto">
        <div className="mb-16 flex flex-col md:flex-row justify-between items-baseline gap-4">
          <h2 className="text-3xl font-medium tracking-tight text-slate-900">{t.company.council}</h2>
          <p className="text-slate-500">{t.company.councilDesc}</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {team.map((mbr, i) => (
            <div key={i} className="group border-t border-slate-200 pt-6 hover:border-emerald-500 transition-colors">
              <h4 className="text-xl font-medium text-slate-900 mb-1">{mbr.name}</h4>
              <p className="text-xs font-mono text-emerald-600 tracking-widest uppercase mb-4">{mbr.role}</p>
              <p className="text-sm text-slate-600 leading-relaxed">{mbr.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* JOIN US CTA */}
      <div className="bg-slate-50 py-24 px-6 border-t border-slate-100 text-center">
        <h2 className="text-3xl font-medium text-slate-900 mb-4">{t.company.join}</h2>
        <p className="text-slate-500 mb-8 max-w-md mx-auto">{t.company.joinDesc}</p>
        <button className="px-6 py-3 bg-white border border-slate-200 hover:border-slate-300 text-slate-900 font-medium rounded-lg transition-all shadow-sm hover:shadow-md">
          {t.company.joinBtn}
        </button>
      </div>

    </div>
  );
};

export default CompanyView;
