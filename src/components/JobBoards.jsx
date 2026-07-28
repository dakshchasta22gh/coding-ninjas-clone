import React, { useState } from 'react';
import { Briefcase, FileCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export default function JobBoards() {
  const [activeTab, setActiveTab] = useState('job-board');

  const mockJobs = [
    {
      title: 'Front end developer job',
      company: 'Google',
      location: 'Bangalore, India',
      ctc: '35 LPA',
      deadline: '21 May, 9:30pm'
    },
    {
      title: 'Software Engineer - Backend',
      company: 'Amazon',
      location: 'Gurugram, India',
      ctc: '28 LPA',
      deadline: '29 May, 6:00pm'
    }
  ];

  const [currentJobIdx, setCurrentJobIdx] = useState(0);

  const handleNextJob = () => {
    setCurrentJobIdx((prev) => (prev + 1) % mockJobs.length);
  };

  return (
    <section className="py-20 bg-[#020617] border-b border-slate-900 relative">
      <div className="absolute top-10 left-10 w-72 h-72 bg-orange-500/5 filter blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text Features */}
          <div className="lg:col-span-6 text-left space-y-8">
            
            {/* Feature 1 */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#FF5C35]/15 text-[#FF5C35] flex items-center justify-center">
                  <Briefcase className="w-4 h-4" />
                </div>
                <h3 className="text-xl font-bold text-white">Curated Job boards</h3>
              </div>
              <p className="text-sm text-slate-400 font-semibold pl-10">
                400+ live jobs & new jobs added every month from startup unicorns to FAANG conglomerates.
              </p>
            </div>

            <hr className="border-slate-850" />

            {/* Feature 2 */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-500/15 text-blue-400 flex items-center justify-center">
                  <FileCheck className="w-4 h-4" />
                </div>
                <h3 className="text-xl font-bold text-white">Resume, LinkedIn and Github profile building</h3>
              </div>
              <p className="text-sm text-slate-400 font-semibold pl-10">
                Get tailored feedback and expert critiques on improving all your profiles to match recruiter filters.
              </p>
            </div>

          </div>

          {/* Right Column: Floating Job Card Preview */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-md bg-gradient-to-tr from-slate-950 to-slate-900 border border-slate-850 p-6 sm:p-8 rounded-2xl shadow-2xl overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#FF5C35]/5 rounded-bl-full pointer-events-none"></div>

              {/* Company Logo and Job Title Header */}
              <div className="text-left space-y-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-sm text-white select-none">
                    {mockJobs[currentJobIdx].company[0]}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white leading-tight">
                      {mockJobs[currentJobIdx].title}
                    </h4>
                    <p className="text-xs text-slate-400 font-semibold">
                      {mockJobs[currentJobIdx].company}, {mockJobs[currentJobIdx].location}
                    </p>
                  </div>
                </div>

                {/* Job Info Statistics */}
                <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-850 grid grid-cols-2 gap-4 text-xs font-semibold">
                  <div>
                    <span className="text-slate-500 block mb-0.5">ESTIMATED CTC</span>
                    <span className="text-white text-[13px] font-bold">{mockJobs[currentJobIdx].ctc}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block mb-0.5">APPLY BEFORE</span>
                    <span className="text-red-400 text-[13px] font-bold">{mockJobs[currentJobIdx].deadline}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 text-left">
                <button className="flex-1 py-2.5 bg-[#FF5C35] hover:bg-[#e04a24] text-white text-xs font-bold rounded-lg transition-colors text-center shadow-lg shadow-orange-500/10">
                  View this job
                </button>
                <button 
                  onClick={handleNextJob}
                  className="px-4 py-2.5 bg-slate-800 hover:bg-slate-750 text-slate-300 text-xs font-semibold rounded-lg transition-colors text-center"
                >
                  View next job
                </button>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-850 flex items-center justify-between text-[11px] font-bold text-slate-500">
                <span>Direct Referral Channel</span>
                <span className="flex items-center gap-1 text-[#FF5C35]">
                  Live <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Global CTA at the bottom center */}
        <div className="mt-16 text-center">
          <button className="inline-flex items-center gap-2 py-3 px-8 bg-[#FF5C35] hover:bg-[#e04a24] text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-orange-500/10 hover:shadow-orange-500/20 active:scale-98">
            Explore courses
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
