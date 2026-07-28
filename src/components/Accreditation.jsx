import React from 'react';
import { Award, ShieldCheck, Check } from 'lucide-react';

export default function Accreditation() {
  return (
    <section className="py-20 bg-[#020617] border-b border-slate-900 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-orange-500/5 filter blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            We are recognised, trusted, accredited!
          </h2>
        </div>

        {/* Certificate / Accreditation Card layout */}
        <div className="max-w-4xl mx-auto bg-slate-900/40 border border-slate-850 p-6 sm:p-8 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center hover:border-slate-800 transition-colors shadow-2xl">
          
          {/* Left Column: Certificate Mockup */}
          <div className="md:col-span-6 flex justify-center">
            <div className="relative w-full aspect-[4/3] max-w-sm rounded-xl bg-white text-[#0f172a] p-4 sm:p-6 shadow-2xl flex flex-col justify-between border-4 border-slate-300 relative select-none">
              
              {/* Inner thin border */}
              <div className="absolute inset-1.5 border border-slate-200 pointer-events-none"></div>
              
              {/* Top Row: Certificate Header */}
              <div className="flex justify-between items-start relative z-10 text-[9px] font-bold text-slate-400">
                <span>N.S.D.C</span>
                <span className="text-[#FF5C35]">Sunrise Mentors</span>
                <span>CN-NSDC-2024</span>
              </div>

              {/* Certificate Title */}
              <div className="text-center my-2 relative z-10">
                <h4 className="text-[14px] sm:text-base font-black tracking-tight text-slate-800 leading-none mb-1">
                  Certificate of Partnership
                </h4>
                <p className="text-[9px] font-bold text-slate-400 italic">This is to certify that</p>
              </div>

              {/* Recipient details */}
              <div className="text-center relative z-10 my-1">
                <h5 className="text-[11px] sm:text-xs font-black text-slate-900 border-b border-slate-200 pb-1 max-w-[200px] mx-auto">
                  Sunrise Mentors Private Limited
                </h5>
                <p className="text-[9px] font-semibold text-slate-500 mt-1 leading-normal">
                  is an <strong className="text-slate-700">Approved Training Partner</strong> of the National Skill Development Corporation (NSDC) network.
                </p>
              </div>

              {/* Signatures & Dates footer */}
              <div className="flex justify-between items-end pt-3 border-t border-slate-100 text-[8px] font-bold text-slate-400 relative z-10">
                <div className="text-left">
                  <p>Date: <span className="text-slate-600">10-Feb-2024</span></p>
                  <p>Valid Upto: <span className="text-slate-600">19-Feb-2027</span></p>
                </div>
                <div className="text-right">
                  <div className="w-10 h-0.5 bg-slate-400 mb-1 mx-auto"></div>
                  <p className="text-[7px] text-slate-600">Authorised Signatory</p>
                  <p>NSDC</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Descriptions & NSDC tags */}
          <div className="md:col-span-6 text-left space-y-6">
            
            {/* Accreditation details */}
            <div className="space-y-3">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                NSDC approved training partners
              </h3>
              <p className="text-sm text-slate-400 font-semibold leading-relaxed">
                Assurance of quality & industry relevance of our teaching material from National Skill Development Corporation. Our modules are structured according to standardized skills frameworks.
              </p>
            </div>

            {/* Approved tag */}
            <div className="inline-flex items-center gap-3 p-3 bg-slate-950 border border-slate-850 rounded-xl max-w-sm">
              {/* Mini NSDC Logo mock */}
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-[#FF5C35] to-orange-400 flex items-center justify-center text-white text-xs font-black shrink-0 shadow-md">
                NSDC
              </div>
              <div>
                <h4 className="text-[12px] font-bold text-white leading-tight">N.S.D.C Training Partner</h4>
                <p className="text-[10px] text-slate-500 font-semibold leading-normal">National Skill Development Corporation</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
