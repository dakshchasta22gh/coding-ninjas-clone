import React, { useState } from 'react';
import { Play, Sparkles, Cpu, Award, X, Users, ArrowRight } from 'lucide-react';

export default function AICurriculum() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section className="py-20 bg-[#020617] border-b border-slate-900 relative">
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-[#FF5C35]/5 filter blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Spotlight testimonial card: Abhishek from Optum */}
        <div 
          onClick={() => setShowVideo(true)}
          className="max-w-4xl mx-auto bg-slate-900/40 border border-slate-850 p-6 rounded-2xl flex flex-col md:flex-row items-center gap-8 mb-24 cursor-pointer hover:border-slate-800 transition-colors shadow-xl group text-left"
        >
          {/* Left: speaker thumbnail with video trigger */}
          <div className="relative aspect-[16/10] w-full md:w-80 rounded-xl bg-slate-950 flex items-center justify-center overflow-hidden border border-slate-850 shrink-0">
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-900 to-indigo-900 opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
            
            {/* Play Badge */}
            <div className="absolute top-3 left-3 bg-slate-900/95 backdrop-blur-sm border border-slate-850 px-3 py-1 rounded-full text-[11px] font-bold text-white flex items-center gap-1">
              <Play className="w-3 h-3 fill-current text-[#FF5C35]" />
              <span>Watch video</span>
            </div>

            {/* Mock Speaker Profile Initials */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-xl font-black text-white shadow-lg">
              AB
            </div>

            {/* Bottom Tag overlay */}
            <div className="absolute bottom-3 left-4 text-left">
              <p className="text-xs font-bold text-white leading-none">Abhishek</p>
              <p className="text-[10px] text-[#FF5C35] font-black tracking-wider uppercase mt-1">Optum</p>
            </div>
          </div>

          {/* Right: Speaker Quote text details */}
          <div className="space-y-4">
            <h4 className="text-lg sm:text-xl font-bold text-slate-100 leading-snug group-hover:text-[#FF5C35] transition-colors">
              Abhishek believes mastering fundamentals is key to becoming a good AI/ML Engineer
            </h4>
            <p className="text-xs text-slate-400 font-semibold leading-relaxed">
              "Working with real-world datasets and mastering standard DSA alongside modern LLM tool integrations helped me clear the interviews at Optum. Highly recommend the integrated path!"
            </p>
          </div>
        </div>

        {/* AI Infused Curriculum curated by experts block */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest font-extrabold text-[#FF5C35] block mb-2">Modern Syllabus</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            AI infused curriculum curated by experts
          </h2>
        </div>

        {/* Info Grid block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Info Bullets */}
          <div className="lg:col-span-5 text-left space-y-10">
            {/* Bullet 1 */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FF5C35]" />
                <h3 className="text-lg font-bold text-white">Master key AI tools in your domain</h3>
              </div>
              <p className="text-xs text-slate-400 font-semibold leading-relaxed">
                Learn the tools that matter (OpenAI API, Prompt Engineering, Claude Assistant, LangChain) and integrate them directly into your everyday developer workflow.
              </p>
            </div>

            <hr className="border-slate-850" />

            {/* Bullet 2 */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-400" />
                <h3 className="text-lg font-bold text-white">Expert faculty</h3>
              </div>
              <p className="text-xs text-slate-400 font-semibold leading-relaxed">
                Get trained by instructors and system architects who have engineered solutions at Stanford, IIT Delhi, Facebook, and Google.
              </p>
            </div>
          </div>

          {/* Right: AI Tools Logos reflective container mockup */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="relative aspect-[16/10] w-full max-w-md bg-gradient-to-b from-slate-950 to-slate-900 border border-slate-850 rounded-2xl overflow-hidden flex flex-col justify-center p-6 shadow-inner">
              <div className="absolute inset-0 bg-blue-500/5 mix-blend-color-dodge opacity-40"></div>
              
              {/* Shiny reflection logo grid container */}
              <div className="grid grid-cols-4 gap-6 items-center justify-center relative z-10 px-4">
                {['GPT-4', 'Midjourney', 'OpenAI', 'Claude', 'LangChain', 'Llama', 'FastAPI', 'Gemini'].map((tool, idx) => (
                  <div 
                    key={idx}
                    className="flex flex-col items-center justify-center p-3 bg-slate-900/60 border border-slate-800 rounded-xl hover:border-slate-700 transition-all select-none group"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-400 group-hover:bg-[#FF5C35] mb-2 transition-colors"></span>
                    <span className="text-[10px] font-extrabold text-slate-400 group-hover:text-white transition-colors tracking-tight">
                      {tool}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bottom reflection shadow */}
              <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none"></div>
            </div>
          </div>

        </div>

        {/* Explorer button */}
        <div className="mt-16 text-center">
          <button className="inline-flex items-center gap-1.5 py-3 px-8 bg-[#FF5C35] hover:bg-[#e04a24] text-white font-bold text-xs rounded-xl transition-all shadow-md">
            Explore courses <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* Video Modal trigger */}
      {showVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative bg-slate-900 border border-slate-800 max-w-xl w-full rounded-2xl shadow-2xl overflow-hidden text-left">
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <div>
                <h4 className="text-sm font-bold text-white">Review by Abhishek</h4>
                <p className="text-[10px] text-slate-400">Placed AI/ML SDE at Optum</p>
              </div>
              <button 
                onClick={() => setShowVideo(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Mock Player */}
            <div className="relative aspect-[16/9] w-full bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#FF5C35] flex items-center justify-center text-white shadow-xl mx-auto animate-pulse">
                <Play className="w-5 h-5 fill-current" />
              </div>
              <h5 className="text-sm font-bold text-white mt-4">Abhishek's learning feedback</h5>
              <p className="text-xs text-slate-500 font-semibold max-w-sm mt-1">
                "We covered core data structures along with hands-on prompt engineering and building custom LLM agent tools. That gave me a huge edge in my interviews."
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
