import React from 'react';
import { Sparkles, TrendingUp, BarChart3, LineChart } from 'lucide-react';

export default function MaangPlacements() {
  const logos = [
    { name: 'Google', color: 'hover:text-blue-500' },
    { name: 'Swiggy', color: 'hover:text-orange-500' },
    { name: 'Amazon', color: 'hover:text-orange-400' },
    { name: 'Netflix', color: 'hover:text-red-650' },
    { name: 'Microsoft', color: 'hover:text-sky-500' },
    { name: 'Zomato', color: 'hover:text-red-500' },
    { name: 'Goldman Sachs', color: 'hover:text-slate-100' },
    { name: 'Flipkart', color: 'hover:text-yellow-500' },
    { name: 'PayPal', color: 'hover:text-blue-600' }
  ];

  return (
    <section className="py-20 bg-[#020617] border-b border-slate-900 relative">
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#FF5C35]/5 filter blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ==================== 9+ YEARS OF TRANSFORMING CAREERS SECTION ==================== */}
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            9+ years of transforming careers
          </h2>
          
          {/* Companies logo row */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 mt-10 max-w-5xl mx-auto py-6 border-y border-slate-900">
            {logos.map((logo, idx) => (
              <div key={idx} className="flex items-center gap-2 group select-none">
                <span className={`text-[15px] sm:text-lg font-black tracking-tight text-slate-500 group-hover:scale-105 transition-all duration-200 cursor-default ${logo.color}`}>
                  {logo.name}
                </span>
                {idx < logos.length - 1 && <span className="text-slate-800 font-medium hidden sm:inline">|</span>}
              </div>
            ))}
          </div>
        </div>

        {/* ==================== PLACEMENTS METRICS AND QUOTE SECTION ==================== */}
        <div className="space-y-8 max-w-4xl mx-auto">
          
          {/* Card 1: 5000+ students placed in MAANG */}
          <div className="bg-slate-900/40 border border-slate-850 p-6 sm:p-8 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-left hover:border-slate-800 transition-colors shadow-2xl">
            
            {/* Left: Student mockup */}
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 to-orange-500/10 opacity-70"></div>
                {/* Portrait avatar representation */}
                <div className="relative w-20 h-20 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-2xl font-black text-white">
                  CN
                </div>
              </div>
            </div>

            {/* Right: Stats info */}
            <div className="md:col-span-7 space-y-5">
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 leading-snug">
                5000+ students placed in MAANG companies
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {/* Stat 1 */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-3">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500 uppercase">
                    <BarChart3 className="w-3.5 h-3.5 text-[#FF5C35]" /> HIGHEST CTC
                  </div>
                  <div>
                    <span className="text-white text-base sm:text-lg font-black">32 LPA</span>
                  </div>
                  {/* Mock mini bars chart */}
                  <div className="flex gap-1 items-end h-6 pt-1">
                    <div className="w-2.5 h-1/4 bg-slate-850 rounded-sm"></div>
                    <div className="w-2.5 h-2/5 bg-slate-850 rounded-sm"></div>
                    <div className="w-2.5 h-3/5 bg-slate-850 rounded-sm"></div>
                    <div className="w-2.5 h-full bg-[#FF5C35] rounded-sm"></div>
                  </div>
                </div>

                {/* Stat 2 */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-3">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500 uppercase">
                    <LineChart className="w-3.5 h-3.5 text-blue-400" /> AVERAGE CTC
                  </div>
                  <div>
                    <span className="text-white text-base sm:text-lg font-black">15 LPA</span>
                  </div>
                  {/* Mock line wave representation */}
                  <div className="h-6 flex items-center justify-center opacity-60">
                    <svg className="w-full h-full text-blue-400" viewBox="0 0 100 30" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M0 15 Q25 5 50 15 T100 15" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Card 2: Co-founder quote card */}
          <div className="bg-slate-900/40 border border-slate-850 p-6 sm:p-8 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-left hover:border-slate-800 transition-colors shadow-2xl">
            
            {/* Left: Founder profile photo mock */}
            <div className="md:col-span-4 flex justify-center">
              <div className="relative w-36 h-36 rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 to-blue-500/10 opacity-70"></div>
                {/* Portrait avatar representation */}
                <div className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center text-xl font-black text-white">
                  AS
                </div>
              </div>
            </div>

            {/* Right: Quote text */}
            <div className="md:col-span-8 space-y-4">
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-300 font-semibold italic">
                "The future belongs to those who combine ambition with action. With AI and new technologies creating exciting career opportunities, now is the best time to build a career. At Coding Ninjas, we help learners gain the right skills, stay focused, and achieve their career ambitions."
              </p>
              <div>
                <h4 className="text-sm font-bold text-white">Ankush Singla</h4>
                <p className="text-[10px] text-[#FF5C35] font-black uppercase tracking-wider mt-0.5">Co-Founder, Coding Ninjas</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
