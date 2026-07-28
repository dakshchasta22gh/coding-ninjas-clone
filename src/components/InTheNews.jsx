import React from 'react';
import { Newspaper, ChevronRight } from 'lucide-react';

export default function InTheNews() {
  const newsList = [
    {
      publisher: 'CXOtoday.com',
      title: 'Coding Ninjas Unconventional Approach Upskills 1L Students, Yields 2.2x Salary Increase',
      date: 'Latest Coverage'
    },
    {
      publisher: 'THE TIMES OF INDIA',
      title: 'Young professionals must embrace continuous upskilling in the age of AI',
      date: 'Spotlight'
    },
    {
      publisher: 'The Economic Times',
      title: "Tech grads sign up for 'bootcamps' to be more employable",
      date: 'Trending Story'
    }
  ];

  return (
    <section className="py-20 bg-[#020617] border-b border-slate-900 relative">
      {/* Background glow highlights */}
      <div className="absolute right-0 top-1/2 w-80 h-80 bg-[#FF5C35]/5 filter blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-left mb-12">
          <span className="text-xs uppercase tracking-widest font-extrabold text-[#FF5C35] block mb-2 flex items-center gap-1.5">
            <Newspaper className="w-3.5 h-3.5" /> Media Coverage
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            In The News
          </h2>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Big Acquisition Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full bg-slate-900/40 border border-slate-800 hover:border-slate-750 p-6 sm:p-8 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/5 group text-left">
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug mb-3">
                  InfoEdge x Coding Ninjas
                </h3>
                <p className="text-[13px] leading-relaxed text-slate-400 font-semibold mb-6">
                  Coding Ninjas has become a subsidiary under the InfoEdge group. Exciting collaboration with Naukri.com is in full works to provide seamless interview pipelines.
                </p>
              </div>

              {/* Styled Mock visual representation */}
              <div className="relative aspect-[16/9] w-full bg-gradient-to-tr from-slate-950 to-blue-950/20 rounded-xl border border-slate-850 overflow-hidden flex items-center justify-center p-4 mb-6 shadow-inner">
                <div className="absolute inset-0 bg-[#FF5C35]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="flex items-center gap-3 relative z-10">
                  <span className="text-xs font-bold text-white tracking-tight bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg flex items-center gap-1">
                    codingninjas
                  </span>
                  <span className="text-xs text-slate-500 font-black">✕</span>
                  <span className="text-xs font-extrabold text-blue-400 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg flex items-center gap-1">
                    naukri
                  </span>
                </div>
              </div>

              <a href="#" className="inline-flex items-center gap-1 text-[13px] font-bold text-[#FF5C35] hover:text-[#e04a24] transition-colors self-start">
                Read full press release <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: News stack list */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            {newsList.map((news, index) => (
              <div 
                key={index}
                className="bg-slate-900/30 border border-slate-800/80 hover:border-slate-700 p-5 rounded-2xl flex items-center justify-between gap-6 hover:bg-slate-900/50 transition-all duration-200 group text-left cursor-pointer"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-black tracking-tight text-[#FF5C35] uppercase">
                      {news.publisher}
                    </span>
                    <span className="text-[10px] bg-slate-950 border border-slate-850 px-2 py-0.5 rounded text-slate-500 font-bold">
                      {news.date}
                    </span>
                  </div>
                  <h4 className="text-[14px] sm:text-base font-bold text-slate-200 group-hover:text-white leading-snug transition-colors">
                    {news.title}
                  </h4>
                </div>

                <div className="w-9 h-9 rounded-full bg-slate-950 border border-slate-850 flex items-center justify-center text-slate-500 group-hover:text-white group-hover:border-slate-700 shrink-0 transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
