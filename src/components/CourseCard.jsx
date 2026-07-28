import React from 'react';
import { Calendar, Users, Cpu, Award, Lock, ArrowUpRight } from 'lucide-react';

export default function CourseCard({ course }) {
  const {
    title,
    category,
    image,
    partner,
    partnerLogo,
    duration,
    enrolledText,
    isClosed,
    toolsCount,
    hasCertification
  } = course;

  return (
    <div className="group bg-slate-900/40 hover:bg-slate-900 border border-slate-800 hover:border-slate-700/80 rounded-2xl shadow-xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-orange-500/5">
      <div>
        {/* Course Banner Image & Category Tag */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
          />
          {/* Category Badge */}
          <span className="absolute top-3 left-3 bg-blue-500/85 backdrop-blur-md text-white text-[11px] font-extrabold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5" />
            {category}
          </span>
        </div>

        {/* Card Body */}
        <div className="p-5 text-left">
          {/* Partner Institution Banner */}
          <div className="flex items-center gap-2 mb-3.5">
            {partnerLogo ? (
              <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center overflow-hidden border border-slate-700 text-[10px] font-extrabold text-slate-300">
                {partnerLogo}
              </div>
            ) : (
              <div className="w-6 h-6 rounded-full bg-[#FF5C35]/15 text-[#FF5C35] flex items-center justify-center font-bold text-[11px]">
                CN
              </div>
            )}
            <span className="text-[12px] font-semibold text-slate-400 truncate">{partner}</span>
          </div>

          {/* Course Title */}
          <h4 className="text-[15px] sm:text-base font-bold text-white leading-snug tracking-tight mb-4 min-h-[46px] group-hover:text-[#FF5C35] transition-colors">
            {title}
          </h4>

          {/* Stats / Duration row */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-4 mb-4 text-xs font-semibold text-slate-400">
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              <span>{duration}</span>
            </div>
            
            {isClosed ? (
              <div className="flex items-center gap-1 text-red-400 bg-red-500/10 px-2.5 py-0.5 rounded-full border border-red-500/20">
                <Lock className="w-3 h-3" />
                <span>Enrolment closed</span>
              </div>
            ) : (
              <div className="flex items-center gap-1 text-green-400 bg-green-500/10 px-2.5 py-0.5 rounded-full border border-green-500/20">
                <Users className="w-3 h-3 text-green-500" />
                <span>{enrolledText}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-5 pb-5 text-left">
        {/* Feature Tags (AI Tools, IIT Certification) */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-300 bg-slate-800/60 border border-slate-800 px-2.5 py-1 rounded-lg">
            <Cpu className="w-3 h-3 text-blue-400" />
            {toolsCount}+ AI Tools
          </span>
          {hasCertification && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-300 bg-slate-800/60 border border-slate-800 px-2.5 py-1 rounded-lg">
              <Award className="w-3 h-3 text-orange-400" />
              IIT Certification
            </span>
          )}
        </div>

        {/* CTA action */}
        {isClosed ? (
          <button 
            disabled 
            className="w-full py-2.5 bg-slate-800 border border-slate-700/50 text-slate-500 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-not-allowed"
          >
            Enrolment currently closed
          </button>
        ) : (
          <button className="w-full py-2.5 bg-slate-800 hover:bg-[#FF5C35] text-slate-300 hover:text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 border border-slate-750 hover:border-[#FF5C35] transition-all duration-200">
            Explore Program
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
