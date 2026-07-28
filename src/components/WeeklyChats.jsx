import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, MessageSquare, ShieldAlert } from 'lucide-react';

export default function WeeklyChats() {
  const scrollRef = useRef(null);

  const chats = [
    {
      name: 'Dhiraj Naik',
      title: 'Head of Analytics',
      company: 'Razorpay',
      companyColor: 'text-blue-400',
      avatarBg: 'from-blue-600 to-cyan-500',
      logo: 'Razorpay'
    },
    {
      name: 'Deepak Chandani',
      title: 'Chief Data & Analytics Officer',
      company: 'AngelOne',
      companyColor: 'text-green-400',
      avatarBg: 'from-emerald-600 to-teal-500',
      logo: 'AngelOne'
    },
    {
      name: 'Arjun Malhotra',
      title: 'Co-Founder',
      company: 'HCL',
      companyColor: 'text-sky-400',
      avatarBg: 'from-sky-600 to-indigo-500',
      logo: 'HCL'
    },
    {
      name: 'Shivram Lakshminarayanan',
      title: 'Head of Analytics',
      company: 'Swiggy',
      companyColor: 'text-orange-400',
      avatarBg: 'from-orange-600 to-amber-500',
      logo: 'Swiggy'
    },
    {
      name: 'Shalini Sharma',
      title: 'Executive Director',
      company: 'Ex-Morgan Stanley',
      companyColor: 'text-purple-400',
      avatarBg: 'from-purple-600 to-pink-500',
      logo: 'Morgan Stanley'
    }
  ];

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const amount = 280;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -amount : amount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-20 bg-[#020617] border-b border-slate-900 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-500/5 filter blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 text-left">
          <div>
            <span className="text-xs uppercase tracking-widest font-extrabold text-[#FF5C35] block mb-2 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 fill-[#FF5C35]/10" /> Community Exclusive
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Weekly chats with top industry talent
            </h2>
          </div>
          
          {/* Scroll Buttons */}
          <div className="flex gap-2 self-end sm:self-auto">
            <button 
              onClick={() => handleScroll('left')}
              className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 hover:border-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => handleScroll('right')}
              className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 hover:border-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory no-scrollbar"
        >
          {chats.map((chat, idx) => (
            <div 
              key={idx}
              className="w-[240px] sm:w-[260px] shrink-0 snap-start bg-slate-900/40 border border-slate-850 hover:border-slate-750 p-5 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 group"
            >
              {/* Speaker Card Cover / Avatar */}
              <div className="relative aspect-[4/3] w-full rounded-xl bg-slate-950 mb-5 overflow-hidden flex items-center justify-center border border-slate-850">
                <div className={`absolute inset-0 bg-gradient-to-tr ${chat.avatarBg} opacity-15 filter blur-xl group-hover:scale-125 transition-transform duration-500`}></div>
                
                {/* Speaker Initial Portrait mockup */}
                <div className={`w-16 h-16 rounded-full bg-gradient-to-tr ${chat.avatarBg} flex items-center justify-center text-xl font-bold shadow-md shadow-slate-950/40`}>
                  {chat.name.split(' ').map(n => n[0]).join('')}
                </div>
              </div>

              {/* Speaker Description details */}
              <div className="text-left">
                <h4 className="text-sm font-bold text-white mb-1 group-hover:text-[#FF5C35] transition-colors">{chat.name}</h4>
                <p className="text-[11px] text-slate-400 font-semibold mb-6 min-h-[32px]">{chat.title}</p>
                
                {/* Placement Employer logo footer inside card */}
                <div className="border-t border-slate-800 pt-3 flex items-center justify-between">
                  <span className={`text-[11px] font-black tracking-tight ${chat.companyColor}`}>
                    {chat.logo}
                  </span>
                  <span className="text-[9px] bg-slate-900 px-2 py-0.5 rounded text-slate-500 font-bold uppercase">TALK</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
