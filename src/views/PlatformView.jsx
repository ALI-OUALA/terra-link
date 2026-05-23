import React, { useState } from 'react';
import { 
  Droplets, 
  Layers, 
  Flame, 
  BarChart, 
  Code,
  Smartphone,
  Database,
  Lock
} from 'lucide-react';
import { dict } from '../components/i18n';

export const PlatformView = ({ lang = 'en' }) => {
  const [soil, setSoil] = useState('clay_loam');
  const [moisture, setMoisture] = useState(48);
  const [nitrogen, setNitrogen] = useState(65);
  const [temp, setTemp] = useState(22);

  const isRtl = lang === 'ar';
  const t = dict[lang];

  const profiles = {
    clay_loam: { name: t.profiles.clay, m: [35, 55], n: [50, 75], desc: t.profiles.clayD },
    sandy_silt: { name: t.profiles.sand, m: [20, 38], n: [30, 55], desc: t.profiles.sandD },
    arid_sand: { name: t.profiles.arid, m: [12, 28], n: [25, 48], desc: t.profiles.aridD },
  };

  const calcScore = () => {
    const p = profiles[soil];
    const v = (val, [min, max]) => Math.max(0, 100 - (Math.abs(val - (min + max)/2) / (max - min)) * 100);
    return Math.round((v(moisture, p.m) * 0.45) + (v(nitrogen, p.n) * 0.35) + ((temp >= 18 && temp <= 26 ? 100 : Math.max(0, 100 - Math.abs(temp - 22) * 5)) * 0.2));
  };
  const score = calcScore();

  return (
    <div className="animate-in fade-in duration-700 relative z-10 bg-slate-50">
      
      {/* HEADER */}
      <div className="pt-32 pb-16 px-6 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-slate-900 mb-4">{t.platform.title}</h1>
        <p className="text-lg text-slate-500 max-w-2xl">{t.platform.desc}</p>
      </div>

      {/* SANDBOX */}
      <div className="px-6 max-w-7xl mx-auto pb-24">
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Controls */}
          <div className="lg:col-span-5 space-y-12 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            
            <div className="space-y-4">
              <label className="text-xs font-mono uppercase tracking-widest text-slate-400">{t.platform.target}</label>
              <div className="flex flex-wrap gap-2">
                {Object.keys(profiles).map(k => (
                  <button 
                    key={k} onClick={() => setSoil(k)}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${soil === k ? 'bg-slate-900 text-white' : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'}`}
                  >
                    {profiles[k].name}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500 italic pt-2">{profiles[soil].desc}</p>
            </div>

            <div className="space-y-8 pt-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-slate-900 flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-sky-500" /> {t.platform.m}
                  </span>
                  <span className="text-slate-500 font-mono bg-slate-50 border border-slate-100 px-2 py-1 rounded">{moisture}%</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="90" 
                  value={moisture} 
                  onChange={(e) => setMoisture(Number(e.target.value))} 
                  className="w-full h-1 bg-slate-200 rounded-full appearance-none accent-slate-900 cursor-pointer" 
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-slate-900 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-emerald-500" /> {t.platform.n}
                  </span>
                  <span className="text-slate-500 font-mono bg-slate-50 border border-slate-100 px-2 py-1 rounded">{nitrogen}mg/kg</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="100" 
                  value={nitrogen} 
                  onChange={(e) => setNitrogen(Number(e.target.value))} 
                  className="w-full h-1 bg-slate-200 rounded-full appearance-none accent-slate-900 cursor-pointer" 
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-slate-900 flex items-center gap-2">
                    <Flame className="w-4 h-4 text-rose-500" /> {t.platform.t}
                  </span>
                  <span className="text-slate-500 font-mono bg-slate-50 border border-slate-100 px-2 py-1 rounded">{temp}°C</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="40" 
                  value={temp} 
                  onChange={(e) => setTemp(Number(e.target.value))} 
                  className="w-full h-1 bg-slate-200 rounded-full appearance-none accent-slate-900 cursor-pointer" 
                />
              </div>
            </div>
          </div>

          {/* Output Dashboard */}
          <div className="lg:col-span-7 bg-white rounded-[2rem] p-8 md:p-12 flex flex-col justify-between border border-slate-200 shadow-xl shadow-slate-200/50">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 border border-slate-200 text-slate-600 text-[10px] font-mono uppercase tracking-widest rounded-full mb-8">
                <span className={`w-1.5 h-1.5 rounded-full ${score > 80 ? 'bg-emerald-500' : score > 50 ? 'bg-amber-500' : 'bg-rose-500'}`} /> 
                {t.platform.outputTag}
              </span>
              <div className="text-slate-500 text-sm mb-2 font-medium">{t.platform.outputDesc}</div>
              <div className="text-7xl md:text-9xl font-medium tracking-tighter text-slate-900" dir="ltr">
                {score}<span className="text-4xl text-slate-400">%</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12">
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex items-start gap-4 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                  <BarChart className="w-5 h-5"/>
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono mb-1 uppercase">{t.platform.baseline}</div>
                  <div className="font-medium text-slate-900">{profiles[soil].name}</div>
                </div>
              </div>
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex items-start gap-4 shadow-sm" dir="ltr">
                <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center text-sky-600 shrink-0">
                  <Code className="w-5 h-5"/>
                </div>
                <div className={isRtl ? 'text-right w-full' : ''}>
                  <div className="text-xs text-slate-400 font-mono mb-1 uppercase">{t.platform.dielectric}</div>
                  <div className="font-medium text-slate-900">{Math.round((moisture * 0.8) * 10) / 10} mS/cm</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ADDITIONAL PLATFORM FEATURES */}
      <div className="bg-slate-900 text-white py-24 px-6 border-y border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-medium mb-4">{t.stack.title}</h2>
            <p className="text-slate-400">{t.stack.desc}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700/50 backdrop-blur-md">
              <Smartphone className="w-6 h-6 text-emerald-400 mb-4" />
              <h3 className="text-lg font-medium mb-2">{t.stack.s1}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{t.stack.s1d}</p>
            </div>
            <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700/50 backdrop-blur-md">
              <Database className="w-6 h-6 text-sky-400 mb-4" />
              <h3 className="text-lg font-medium mb-2">{t.stack.s2}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{t.stack.s2d}</p>
            </div>
            <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700/50 backdrop-blur-md">
              <Lock className="w-6 h-6 text-indigo-400 mb-4" />
              <h3 className="text-lg font-medium mb-2">{t.stack.s3}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{t.stack.s3d}</p>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default PlatformView;
