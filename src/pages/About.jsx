import React from 'react';
import { Target, Award, Users, BookOpen, Heart, ArrowUpRight } from 'lucide-react';

export default function About() {
  const metrics = [
    { value: '150K+', label: 'Total Learners', icon: Users, color: 'text-orange-400' },
    { value: '170+', label: 'Hiring Partners', icon: Target, color: 'text-blue-400' },
    { value: '50+', label: 'University Partners', icon: BookOpen, color: 'text-purple-400' },
    { value: '4.8★', label: 'Average Review Rating', icon: Award, color: 'text-amber-400' }
  ];

  const mentors = [
    { name: 'Ankush Singla', role: 'Co-Founder', background: 'IIT Delhi, Stanford Alum, Ex-Amazon, Ex-Facebook' },
    { name: 'Kannu Mittal', role: 'Co-Founder', background: 'Ex-Google SDE, Coding Specialist' },
    { name: 'Nidhi Agarwal', role: 'Head of Curriculum', background: 'Ex-Microsoft SDE, System Architect' }
  ];

  return (
    <div className="bg-[#020617] text-white min-h-screen pt-12 pb-24 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-blue-500/5 filter blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-500/5 filter blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-extrabold text-[#FF5C35] block mb-2">Our Vision</span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
            Bridging the gap between Campus & Corporate
          </h2>
          <p className="text-base text-slate-400 font-medium leading-relaxed">
            Coding Ninjas was founded with a singular focus: to build robust, industry-grade software engineers by integrating high-quality course curricula with actual professional coding workflows.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <div key={idx} className="bg-slate-900/40 border border-slate-800 p-6 sm:p-8 rounded-2xl text-center hover:border-slate-700 transition-colors shadow-lg">
                <div className="w-10 h-10 rounded-lg bg-slate-950 flex items-center justify-center mx-auto mb-4 border border-slate-850">
                  <Icon className={`w-5 h-5 ${metric.color}`} />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white mb-1">{metric.value}</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wide">{metric.label}</p>
              </div>
            );
          })}
        </div>

        {/* Main Content Info Block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="text-left space-y-6">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Learning built on rigorous practice.
            </h3>
            <p className="text-[14px] leading-relaxed text-slate-300 font-medium">
              We believe coding isn't just about reading documentation or watching hours of video files. It's about getting your hands dirty writing code, fixing logic errors, and compiling test suites.
            </p>
            <p className="text-[14px] leading-relaxed text-slate-300 font-medium">
              Our custom sandbox platform compiles and validates code in real-time, providing immediate error diagnostics and automated suggestion check-lists so you learn from every bug you encounter.
            </p>
            <div className="flex gap-4 pt-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400 bg-slate-900 border border-slate-850 px-4 py-2.5 rounded-xl">
                <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                <span>100% Student-first Support</span>
              </div>
            </div>
          </div>
          
          {/* Aesthetic mockup side */}
          <div className="bg-slate-900/30 border border-slate-800 p-8 rounded-2xl text-left relative overflow-hidden group shadow-2xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-bl-full pointer-events-none"></div>
            <h4 className="text-xs uppercase font-extrabold text-[#FF5C35] mb-4 tracking-wider">Our Core Pillars</h4>
            <ul className="space-y-4 text-xs font-semibold text-slate-300">
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#FF5C35]/15 text-[#FF5C35] flex items-center justify-center text-[10px] shrink-0 font-black">1</span>
                <span>Structured curriculums co-developed with university academic centers and tech leads.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-blue-500/15 text-blue-400 flex items-center justify-center text-[10px] shrink-0 font-black">2</span>
                <span>Real-time doubt resolution queues with average response rates under 15 minutes.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-purple-500/15 text-purple-400 flex items-center justify-center text-[10px] shrink-0 font-black">3</span>
                <span>Pre-vetted interview pipelines pushing candidates directly to hiring managers.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Mentors / Founders Profile Grid */}
        <div className="border-t border-slate-900 pt-16">
          <div className="text-left mb-12">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Led by Tech Experts</h3>
            <p className="text-xs text-slate-400 mt-2 font-semibold">Our leaders have engineered systems at scale and built technologies at global firms.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mentors.map((mentor, index) => (
              <div 
                key={index}
                className="bg-slate-900/50 border border-slate-800 p-6 sm:p-8 rounded-2xl text-left hover:border-slate-700/80 transition-colors shadow-lg flex flex-col justify-between"
              >
                <div>
                  {/* Avatar Initials Placeholder */}
                  <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-850 flex items-center justify-center font-black text-lg text-slate-300 mb-6 shadow-inner">
                    {mentor.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h4 className="text-base font-bold text-white mb-1">{mentor.name}</h4>
                  <span className="text-xs font-bold text-[#FF5C35] block mb-4">{mentor.role}</span>
                  <p className="text-[13px] text-slate-400 font-semibold leading-relaxed mb-6">{mentor.background}</p>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-white cursor-pointer transition-colors pt-4 border-t border-slate-850/80">
                  <span>View LinkedIn Profile</span>
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
