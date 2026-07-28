import React from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Aditya Vardhan',
      role: 'SDE-1',
      company: 'Amazon',
      rating: 5,
      avatar: 'AV',
      avatarBg: 'from-orange-500 to-red-600',
      quote: 'The DSA course by Coding Ninjas was structured amazingly well. The mock interviews conducted by my mentor closely resembled the actual interviews at Amazon. Having AI-assisted code checks also saved me hours when trying to spot logical bugs in my algorithms.'
    },
    {
      name: 'Pooja Hegde',
      role: 'Data Analyst',
      company: 'Google',
      rating: 5,
      avatar: 'PH',
      avatarBg: 'from-blue-500 to-indigo-600',
      quote: 'Transitioning from a non-technical background to Data Analytics felt daunting, but the IIT Madras partner program simplified everything. From Python fundamentals to building predictive models and learning GPT-4 integration, it gave me standard confidence.'
    },
    {
      name: 'Rohan Sharma',
      role: 'Full Stack Engineer',
      company: 'Adobe',
      rating: 5,
      avatar: 'RS',
      avatarBg: 'from-purple-500 to-pink-600',
      quote: 'The live doubt support is easily the best feature of Coding Ninjas. Whenever I got stuck on a React state management project or database schema design, a TA resolved my queries within minutes. I was able to build 3 production-grade apps for my CV.'
    }
  ];

  return (
    <section className="py-20 bg-[#020617] border-b border-slate-900 relative">
      {/* Glow highlight */}
      <div className="absolute right-10 bottom-10 w-96 h-96 bg-orange-500/5 filter blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-extrabold text-[#FF5C35] block mb-2">Success Stories</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Hear from our Alumni
          </h2>
          <p className="text-sm text-slate-400 font-medium leading-relaxed">
            Discover how our alumni secured jobs at top tier companies and transformed their professional trajectories.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <div 
              key={index} 
              className="bg-slate-900/50 border border-slate-800 p-6 sm:p-8 rounded-2xl flex flex-col justify-between hover:border-slate-750 transition-colors shadow-lg relative group"
            >
              {/* Quotes Icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-slate-800 group-hover:text-[#FF5C35]/10 transition-colors pointer-events-none" />

              <div>
                {/* Stars Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-[14px] leading-relaxed text-slate-300 font-medium italic mb-6 text-left">
                  "{test.quote}"
                </p>
              </div>

              {/* Student Metadata */}
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-800/80">
                {/* Avatar Initials with background gradient */}
                <div className={`w-11 h-11 rounded-full bg-gradient-to-tr ${test.avatarBg} flex items-center justify-center font-bold text-white text-sm shadow-md`}>
                  {test.avatar}
                </div>
                
                <div className="text-left">
                  <h4 className="text-[14px] font-bold text-white">{test.name}</h4>
                  <p className="text-xs text-slate-400 font-medium">
                    {test.role} &bull; <span className="text-white font-semibold">{test.company}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mini stats overlay */}
        <div className="mt-16 bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h4 className="text-lg font-bold text-white mb-1">Are you ready to write your success story?</h4>
            <p className="text-xs text-slate-400 font-medium">Join over 150,000+ students and professionals scaling their engineering skills.</p>
          </div>
          <button className="py-2.5 px-6 bg-slate-900 hover:bg-[#FF5C35] text-slate-200 hover:text-white border border-slate-850 hover:border-[#FF5C35] text-sm font-bold rounded-xl transition-all duration-200 shadow-md">
            Start Learning Now
          </button>
        </div>

      </div>
    </section>
  );
}
