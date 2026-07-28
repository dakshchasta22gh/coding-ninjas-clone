import React, { useState } from 'react';
import { Sparkles, Brain, CheckCircle2, ChevronRight, X, GraduationCap, Briefcase, Zap, Info } from 'lucide-react';

export default function Hero() {
  // Form states
  const [experience, setExperience] = useState('College Student - Final Year');
  const [interest, setInterest] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  
  // Feedback states
  const [showModal, setShowModal] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const topics = [
    'Data Analytics',
    'Generative AI',
    'Software Development & Full Stack',
    'Data Structures & Algorithms (DSA)',
    'Data Science & Machine Learning'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    if (!name.trim()) errors.name = 'Name is required';
    if (!phone.trim() || phone.length < 10) errors.phone = 'Valid phone number is required';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) errors.email = 'Valid email is required';
    if (!interest) errors.interest = 'Please select a topic of interest';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setShowModal(true);
  };

  const getRecommendedCourse = () => {
    if (interest.includes('AI') || interest.includes('Generative')) {
      return {
        title: 'PG Certification in Generative AI with GenAI',
        partner: 'E&ICT Academy, IIT Guwahati',
        duration: '6 months',
        features: ['8+ AI Tools', 'IIT Certification']
      };
    } else if (interest.includes('Analytics')) {
      return {
        title: 'Professional Certification in Data Analytics with GenAI',
        partner: 'IITM Pravartak, TIH IIT Madras',
        duration: '6 months',
        features: ['10+ AI Tools', 'IIT Certification']
      };
    } else if (interest.includes('Structures') || interest.includes('DSA')) {
      return {
        title: 'Advanced Certification in Data Structures and Algorithms',
        partner: 'iHub, IIT Mandi | Coding Ninjas',
        duration: '6 months',
        features: ['8+ AI Tools', 'IIT Certification']
      };
    } else {
      return {
        title: 'Advanced Certification in Software Development',
        partner: 'IITM Pravartak, TIH IIT Madras',
        duration: '9 months',
        features: ['9+ AI Tools', 'IIT Certification']
      };
    }
  };

  const recommended = getRecommendedCourse();

  return (
    <div className="relative overflow-hidden bg-[#020617] pt-12 pb-20 sm:pb-28">
      {/* Background glow elements */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full glow-blue pointer-events-none opacity-40 pulse-glow"></div>
      <div className="absolute bottom-10 right-1/4 w-[450px] h-[450px] rounded-full glow-orange-light pointer-events-none opacity-20 pulse-glow"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading and Illustration */}
          <div className="lg:col-span-7 flex flex-col text-left">
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 self-start bg-slate-900 border border-orange-500/30 px-4 py-1.5 rounded-full text-xs font-semibold text-slate-200 mb-6 shadow-md">
              <Zap className="w-4 h-4 text-[#FF5C35] fill-[#FF5C35]" />
              <span>Ready to 10X your career!</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
              Give your career an <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-orange-400">
                unfair AI advantage
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-400 max-w-xl font-medium mb-12">
              The right AI tools integrated into your curriculum. Master generative models, code assistance, and analysis workflows alongside engineering fundamentals.
            </p>

            {/* Graphic Illustration Placeholder with high aesthetics */}
            <div className="relative max-w-md w-full aspect-[4/3] rounded-2xl bg-gradient-to-tr from-slate-900 to-slate-950 border border-slate-800 flex items-center justify-center p-6 mb-12 shadow-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-blue-500/5 mix-blend-color-dodge opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              
              {/* Hand holding blue glowing sphere effect */}
              <div className="relative flex flex-col items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-blue-500/20 absolute filter blur-3xl pulse-glow"></div>
                <div className="w-24 h-24 rounded-full bg-blue-400/30 flex items-center justify-center relative border border-blue-400/50 shadow-[0_0_50px_rgba(59,130,246,0.8)]">
                  <Brain className="w-10 h-10 text-white animate-pulse" />
                </div>
                <span className="mt-6 text-sm font-semibold tracking-wider text-slate-300 uppercase">AI Integrated Learning</span>
              </div>

              {/* Float Python, GPT & AI badges around */}
              <div className="absolute top-6 left-6 p-2 bg-slate-900/90 rounded-lg border border-slate-800 text-xs font-semibold text-slate-300 flex items-center gap-1.5 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-[#FF5C35]"></span> GPT-4o
              </div>
              <div className="absolute bottom-8 left-10 p-2 bg-slate-900/90 rounded-lg border border-slate-800 text-xs font-semibold text-slate-300 flex items-center gap-1.5 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span> Python
              </div>
              <div className="absolute top-12 right-8 p-2 bg-slate-900/90 rounded-lg border border-slate-800 text-xs font-semibold text-slate-300 flex items-center gap-1.5 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-green-400"></span> LangChain
              </div>
            </div>

            {/* Bottom Tech Logos */}
            <div className="flex flex-wrap items-center gap-6 sm:gap-8 opacity-70">
              <div className="flex items-center gap-1.5 text-slate-400 font-bold text-sm tracking-wide">
                <span className="w-2 h-2 rounded-full bg-[#FF5C35]" /> Gemini
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 font-bold text-sm tracking-wide">
                <span className="w-2 h-2 rounded-full bg-blue-400" /> FastAPI
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 font-bold text-sm tracking-wide">
                <span className="w-2 h-2 rounded-full bg-purple-400" /> LLMs
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 font-bold text-sm tracking-wide">
                <span className="w-2 h-2 rounded-full bg-teal-400" /> LangChain
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Intake Form */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 p-6 sm:p-8 rounded-2xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-500/10 to-transparent rounded-bl-full pointer-events-none"></div>
              
              <h3 className="text-xl font-bold text-white text-left mb-6">
                Let's find the right course for you
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5 text-left">
                {/* Experience Radios */}
                <div className="space-y-2">
                  <label className="text-[13px] font-semibold text-slate-400 block mb-1">Select Experience Level</label>
                  {[
                    'Working Professional - Technical Roles',
                    'Working Professional - Non Technical',
                    'College Student - Final Year',
                    'College Student - 1st to Pre-final Year',
                    'Others'
                  ].map((option, idx) => (
                    <label key={idx} className="flex items-center gap-3 cursor-pointer p-2 rounded-lg hover:bg-slate-800/50 transition-colors">
                      <input 
                        type="radio" 
                        name="experience" 
                        value={option}
                        checked={experience === option}
                        onChange={(e) => setExperience(e.target.value)}
                        className="w-4.5 h-4.5 text-[#FF5C35] bg-slate-950 border-slate-800 focus:ring-[#FF5C35] focus:ring-offset-0 focus:ring-2 focus:outline-none"
                      />
                      <span className="text-[14px] text-slate-300 font-medium">{option}</span>
                    </label>
                  ))}
                </div>

                {/* Topic of Interest */}
                <div>
                  <label htmlFor="interest" className="text-[13px] font-semibold text-slate-400 block mb-1.5">Topic of Interest</label>
                  <select
                    id="interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-[14px] text-slate-200 focus:outline-none focus:border-[#FF5C35] focus:ring-1 focus:ring-[#FF5C35] transition-colors"
                  >
                    <option value="" disabled>Select your options/choices</option>
                    {topics.map((topic, index) => (
                      <option key={index} value={topic}>{topic}</option>
                    ))}
                  </select>
                  {formErrors.interest && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><Info className="w-3 h-3" /> {formErrors.interest}</p>}
                </div>

                {/* Name */}
                <div>
                  <label htmlFor="name" className="text-[13px] font-semibold text-slate-400 block mb-1.5">Name</label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter name"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-[14px] text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#FF5C35] focus:ring-1 focus:ring-[#FF5C35] transition-colors"
                  />
                  {formErrors.name && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><Info className="w-3 h-3" /> {formErrors.name}</p>}
                </div>

                {/* Phone & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="text-[13px] font-semibold text-slate-400 block mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter phone number"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-[14px] text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#FF5C35] focus:ring-1 focus:ring-[#FF5C35] transition-colors"
                    />
                    {formErrors.phone && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><Info className="w-3 h-3" /> {formErrors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="text-[13px] font-semibold text-slate-400 block mb-1.5">Email</label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter email"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-[14px] text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#FF5C35] focus:ring-1 focus:ring-[#FF5C35] transition-colors"
                    />
                    {formErrors.email && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><Info className="w-3 h-3" /> {formErrors.email}</p>}
                  </div>
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  className="w-full mt-2 py-3 bg-[#FF5C35] hover:bg-[#e04a24] text-white font-bold text-[15px] rounded-lg transition-colors shadow-md shadow-orange-500/10 hover:shadow-orange-500/20 active:scale-[0.98]"
                >
                  Find your course
                </button>

                {/* Legal T&C */}
                <p className="text-[11px] text-slate-500 text-center leading-relaxed">
                  I authorize Coding Ninjas to contact me with course updates & offers via Email/SMS/WhatsApp/Call. I have read and agree to the <a href="#" className="underline hover:text-slate-400">Privacy Policy</a> & <a href="#" className="underline hover:text-slate-400">Terms of Use</a>.
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>

      {/* Recommended Course Recommendation Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative bg-slate-900 border border-slate-800 max-w-md w-full p-6 sm:p-8 rounded-2xl shadow-2xl text-left">
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white">Match Found!</h4>
                <p className="text-xs text-slate-400">Recommended for {name}</p>
              </div>
            </div>

            <p className="text-[14px] text-slate-300 mb-6">
              Based on your status as a <span className="font-semibold text-white">{experience}</span> interested in <span className="font-semibold text-white">{interest}</span>, we suggest:
            </p>

            {/* Course Card */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 mb-6">
              <span className="text-[11px] uppercase tracking-wider font-extrabold text-blue-400 mb-1 block">{recommended.partner}</span>
              <h5 className="text-[15px] font-bold text-white mb-2 leading-snug">{recommended.title}</h5>
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                <span>Duration: <strong>{recommended.duration}</strong></span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {recommended.features.map((feat, i) => (
                  <span key={i} className="text-[10px] bg-slate-900 px-2 py-0.5 rounded text-slate-300 font-semibold border border-slate-800">{feat}</span>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setShowModal(false)}
                className="flex-1 py-2.5 bg-[#FF5C35] hover:bg-[#e04a24] text-white text-sm font-bold rounded-lg transition-colors text-center"
              >
                Enroll Now
              </button>
              <button 
                onClick={() => setShowModal(false)}
                className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-semibold rounded-lg transition-colors text-center"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
