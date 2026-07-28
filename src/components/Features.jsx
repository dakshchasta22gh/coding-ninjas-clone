import React from 'react';
import { Briefcase, Tv, Users, Code2, Award, ArrowUpRight } from 'lucide-react';

export default function Features() {
  const featureList = [
    {
      title: 'Placement Assistance',
      desc: 'Get mock interviews, resume critiques, and direct referrals to over 170+ hiring partners.',
      icon: Briefcase,
      color: 'from-orange-500/20 to-pink-500/5',
      iconColor: 'text-[#FF5C35]',
    },
    {
      title: 'Live Interactive Classes',
      desc: 'Clear your doubts in real-time with our subject-matter experts and live coding sessions.',
      icon: Tv,
      color: 'from-blue-500/20 to-indigo-500/5',
      iconColor: 'text-blue-400',
    },
    {
      title: '1-on-1 Industry Mentors',
      desc: 'Get personalized feedback and career guidance from engineers working at top tech firms.',
      icon: Users,
      color: 'from-purple-500/20 to-indigo-500/5',
      iconColor: 'text-purple-400',
    },
    {
      title: 'Industrial Projects',
      desc: 'Build real-world portfolios and production-grade applications integrated with AI toolsets.',
      icon: Code2,
      color: 'from-emerald-500/20 to-teal-500/5',
      iconColor: 'text-emerald-400',
    },
    {
      title: 'Verified Certificates',
      desc: 'Obtain recognized certifications from premier organizations and IIT partner centers.',
      icon: Award,
      color: 'from-amber-500/20 to-orange-500/5',
      iconColor: 'text-amber-400',
    },
  ];

  return (
    <section className="py-20 bg-[#020617] border-y border-slate-900 relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-blue-500/5 filter blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Why Choose Coding Ninjas?
          </h2>
          <p className="text-base text-slate-400 font-medium">
            We offer industry-tested curricula integrated with cutting-edge AI assistance, designed to secure top placement tracks for students and professionals.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureList.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <div 
                key={index} 
                className="group relative bg-slate-900/30 border border-slate-800 hover:border-slate-700 p-6 sm:p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden"
              >
                {/* Background soft glow on hover */}
                <div className={`absolute -right-12 -top-12 w-32 h-32 rounded-full bg-gradient-to-br ${feat.color} filter blur-2xl group-hover:scale-150 transition-transform duration-500`}></div>

                <div>
                  {/* Icon Circle */}
                  <div className={`w-12 h-12 rounded-xl bg-slate-950 border border-slate-850 flex items-center justify-center mb-6 shadow-inner`}>
                    <Icon className={`w-6 h-6 ${feat.iconColor}`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-white transition-colors">
                    {feat.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[14px] leading-relaxed text-slate-400 font-medium mb-6">
                    {feat.desc}
                  </p>
                </div>

                {/* Learn More link */}
                <div className="flex items-center gap-1 text-[13px] font-bold text-slate-400 group-hover:text-[#FF5C35] transition-colors cursor-pointer self-start">
                  <span>Explore detail</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}

          {/* Quick Stats Summary Card inside grid */}
          <div className="bg-gradient-to-tr from-slate-900 to-[#FF5C35]/10 border border-[#FF5C35]/20 p-8 rounded-2xl flex flex-col justify-between text-left">
            <div>
              <span className="text-[11px] uppercase tracking-widest font-extrabold text-[#FF5C35] block mb-2">Metrics that matter</span>
              <h3 className="text-xl sm:text-2xl font-black text-white mb-4 leading-tight">
                100,000+ Alumni Placed Globally
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-medium">
                Our learners work at FAANG, Fortune 500 multinationals, and high-growth unicorn startups across the globe.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-800 pt-4">
              <div>
                <p className="text-2xl font-black text-white">170+</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase">Hiring Partners</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">95%</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase">Placement Rate</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
