import React, { useState } from 'react';
import { Play, X, User, CheckCircle2 } from 'lucide-react';

export default function VideoTestimonials() {
  const [activeVideo, setActiveVideo] = useState(null); // { name: string, company: string } | null

  const videoReviews = [
    {
      name: 'Shivani',
      company: 'Google',
      role: 'Software Engineer',
      avatarBg: 'from-amber-600 to-red-500',
      tagline: 'Secured Google SDE in 6 months',
      duration: '1:45'
    },
    {
      name: 'Simran',
      company: 'Microsoft',
      role: 'SDE-2',
      avatarBg: 'from-blue-600 to-indigo-500',
      tagline: 'Switched from services to Microsoft',
      duration: '2:12'
    }
  ];

  return (
    <section className="py-20 bg-[#020617] border-b border-slate-900 relative">
      <div className="absolute right-0 top-1/4 w-80 h-80 bg-blue-500/5 filter blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Our students loved an AI first certification
          </h2>
        </div>

        {/* Vaibhav Dubey Spotlight Profile */}
        <div className="bg-slate-900/30 border border-slate-850 p-6 sm:p-8 rounded-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12 text-left">
          {/* Portrait mock */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 to-[#FF5C35]/15 opacity-80"></div>
              {/* Head profile mockup */}
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-tr from-[#FF5C35] to-orange-500 flex items-center justify-center text-3xl font-black text-white">
                VD
              </div>
            </div>
          </div>

          {/* Quote description */}
          <div className="lg:col-span-8 space-y-4">
            <p className="text-base sm:text-lg text-slate-200 font-semibold italic leading-relaxed">
              "I am immensely gratified by the GenAI program at Coding Ninjas, which elevated my understanding from fundamentals to advanced mastery. They don't merely teach technology; they instil a lasting passion and intellectual confidence."
            </p>
            <div className="pt-2">
              <h4 className="text-base font-bold text-white">Vaibhav Dubey</h4>
              <p className="text-xs text-slate-400 font-semibold">SMTS at Salesforce</p>
              
              {/* Salesforce Tag */}
              <div className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold rounded-lg select-none">
                Salesforce
              </div>
            </div>
          </div>
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {videoReviews.map((rev, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveVideo(rev)}
              className="group bg-slate-900/50 border border-slate-850 hover:border-slate-750 rounded-2xl overflow-hidden shadow-xl text-left cursor-pointer transition-all duration-300 hover:-translate-y-1"
            >
              {/* Video Thumbnail area */}
              <div className="relative aspect-[16/10] w-full bg-slate-950 flex items-center justify-center">
                <div className={`absolute inset-0 bg-gradient-to-tr ${rev.avatarBg} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>
                
                {/* Watch Video CTA overlay */}
                <div className="absolute top-4 left-4 flex items-center gap-2 text-white bg-slate-900/80 backdrop-blur-sm border border-slate-850 px-3 py-1 rounded-full text-xs font-bold shadow-md">
                  <Play className="w-3.5 h-3.5 fill-current text-[#FF5C35]" />
                  <span>Watch video</span>
                </div>

                {/* Speaker Initial mockup */}
                <div className={`w-14 h-14 rounded-full bg-gradient-to-tr ${rev.avatarBg} flex items-center justify-center text-lg font-black text-white shadow-lg`}>
                  {rev.name[0]}
                </div>
              </div>

              {/* Card Meta footer */}
              <div className="p-5 flex flex-col justify-between">
                <div>
                  <h4 className="text-base font-bold text-white mb-0.5">{rev.name}</h4>
                  <p className="text-xs text-slate-400 font-semibold mb-3">{rev.role} &bull; <span className="text-slate-300 font-bold">{rev.company}</span></p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800/80 pt-3 text-[11px] font-bold text-slate-500">
                  <span>{rev.tagline}</span>
                  <span>{rev.duration} mins</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View more testimonials */}
        <div className="text-center">
          <button className="py-2.5 px-6 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-bold rounded-xl transition-all shadow-md">
            View more testimonials
          </button>
        </div>

      </div>

      {/* Video Player Modal Popup */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative bg-slate-900 border border-slate-800 max-w-2xl w-full rounded-2xl shadow-2xl overflow-hidden text-left">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <div>
                <h4 className="text-sm font-bold text-white">Review by {activeVideo.name}</h4>
                <p className="text-[10px] text-slate-400">Placed SDE at {activeVideo.company}</p>
              </div>
              <button 
                onClick={() => setActiveVideo(null)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player Canvas Mock */}
            <div className="relative aspect-[16/9] w-full bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
              <div className={`absolute inset-0 bg-gradient-to-tr ${activeVideo.avatarBg} opacity-10 filter blur-3xl`}></div>
              
              <div className="relative z-10 space-y-4">
                {/* Pulsing play icon */}
                <div className="w-16 h-16 rounded-full bg-[#FF5C35] flex items-center justify-center text-white shadow-xl shadow-orange-500/20 mx-auto animate-pulse">
                  <Play className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-white mb-1">Simulated video stream for {activeVideo.name}</h5>
                  <p className="text-xs text-slate-500 font-semibold px-8 max-w-md mx-auto">
                    Video review loading: "Coding Ninjas doubt support system and standard assignments helped me switch careers seamlessly."
                  </p>
                </div>
              </div>

              {/* Progress timeline bar mock */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 text-slate-500 text-[10px] font-bold">
                <span>0:00</span>
                <div className="flex-1 h-1 bg-slate-850 rounded-full relative">
                  <div className="absolute left-0 top-0 w-1/4 h-full bg-[#FF5C35] rounded-full"></div>
                </div>
                <span>{activeVideo.duration}</span>
              </div>
            </div>

            {/* Modal Footer actions */}
            <div className="p-4 border-t border-slate-800 flex justify-end">
              <button 
                onClick={() => setActiveVideo(null)}
                className="py-2 px-4 bg-[#FF5C35] hover:bg-[#e04a24] text-white text-xs font-bold rounded-lg transition-colors"
              >
                Close player
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
