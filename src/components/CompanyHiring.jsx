import React from 'react';

export default function CompanyHiring() {
  const companies = [
    { name: 'Google', color: 'hover:text-blue-500' },
    { name: 'Amazon', color: 'hover:text-orange-400' },
    { name: 'Microsoft', color: 'hover:text-sky-500' },
    { name: 'Adobe', color: 'hover:text-red-500' },
    { name: 'Meta', color: 'hover:text-blue-600' },
    { name: 'Walmart', color: 'hover:text-amber-500' },
    { name: 'Uber', color: 'hover:text-slate-100' },
    { name: 'Netflix', color: 'hover:text-red-600' }
  ];

  return (
    <section className="py-16 bg-[#020617] border-b border-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <h4 className="text-xs uppercase font-extrabold text-slate-500 tracking-widest mb-8">
          Our graduates are working at
        </h4>

        {/* Company Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-8 items-center justify-center">
          {companies.map((company, index) => (
            <div 
              key={index}
              className="flex items-center justify-center py-4 px-6 rounded-xl bg-slate-900/20 border border-slate-900/60 hover:bg-slate-900/50 hover:border-slate-800 transition-all duration-300 group cursor-default"
            >
              <span className={`text-[17px] font-black tracking-tight text-slate-500 group-hover:scale-105 transition-all duration-200 select-none ${company.color}`}>
                {company.name}
              </span>
            </div>
          ))}
        </div>

        {/* Placement statistics banner */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-6 sm:gap-12 text-slate-400 text-xs font-semibold">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
            <span>1200+ Offers in the last 6 months</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></span>
            <span>Average Salary Hike: 42%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-pulse"></span>
            <span>Highest CTC: 1.2 Crore/annum</span>
          </div>
        </div>

      </div>
    </section>
  );
}
