import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Award, Briefcase, GraduationCap, Code } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // 'pro' | 'student' | null
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleDropdownHover = (type) => {
    setActiveDropdown(type);
  };

  const handleDropdownLeave = () => {
    setActiveDropdown(null);
  };

  const isActive = (path) => location.pathname === path;

  // Dropdown links data
  const proLinks = [
    { name: 'Data Analytics', desc: 'IIT Madras & IIT Guwahati certified PG programs', path: '/courses?category=data-analytics' },
    { name: 'Generative AI', desc: 'Master LLMs, LangChain, and vector databases', path: '/courses?category=generative-ai' },
    { name: 'Software Development', desc: 'Full Stack, backend engineering with cloud integration', path: '/courses?category=software-development' },
    { name: 'Data Science', desc: 'Statistical modeling, machine learning & analytics', path: '/courses?category=data-science' },
  ];

  const studentLinks = [
    { name: 'Data Structures & Algorithms', desc: 'Standard DSA in C++, Java, Python for interviews', path: '/courses?category=dsa' },
    { name: 'Data Analytics', desc: 'Hands-on analytics and tool certifications', path: '/courses?category=data-analytics' },
    { name: 'Software Development', desc: 'Learn web development and build industrial projects', path: '/courses?category=software-development' },
    { name: 'Competitive Programming', desc: 'Advanced algorithms to crack coding contests', path: '/courses?category=competitive-programming' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#020617]/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo Section */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              {/* Custom SVG logo of codingninjas (ninja head in circle) */}
              <div className="relative w-9 h-9 bg-gradient-to-tr from-[#FF5C35] to-orange-400 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform duration-300">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 14a4 4 0 1 1 4-4 4 4 0 0 1-4 4z" />
                  <path d="M12 8v8M8 12h8" />
                </svg>
                {/* Ninja eyes effect */}
                <div className="absolute top-3 left-2 w-1 h-0.5 bg-[#020617] rounded-full"></div>
                <div className="absolute top-3 right-2 w-1 h-0.5 bg-[#020617] rounded-full"></div>
              </div>
              <span className="text-xl font-bold tracking-tight text-white flex items-center">
                coding<span className="text-[#FF5C35] font-extrabold">ninjas</span>
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-6">
              
              {/* For Working Professionals Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => handleDropdownHover('pro')}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="flex items-center gap-1 text-[15px] font-medium text-slate-300 hover:text-white py-2 focus:outline-none transition-colors">
                  For working professionals
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'pro' ? 'rotate-180' : ''}`} />
                </button>

                {activeDropdown === 'pro' && (
                  <div className="absolute left-0 mt-0 w-80 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-4 grid gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="text-xs uppercase font-semibold text-slate-500 tracking-wider mb-1 flex items-center gap-1.5 px-2">
                      <Briefcase className="w-3.5 h-3.5 text-[#FF5C35]" /> Career Advancement
                    </div>
                    {proLinks.map((link, idx) => (
                      <Link 
                        key={idx} 
                        to={link.path}
                        className="flex flex-col p-2.5 rounded-lg hover:bg-slate-850/80 hover:bg-slate-800/50 transition-colors"
                      >
                        <span className="text-[14px] font-semibold text-slate-100">{link.name}</span>
                        <span className="text-[12px] text-slate-400 mt-0.5">{link.desc}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* For College Students Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => handleDropdownHover('student')}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="flex items-center gap-1 text-[15px] font-medium text-slate-300 hover:text-white py-2 focus:outline-none transition-colors">
                  For College Students
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'student' ? 'rotate-180' : ''}`} />
                </button>

                {activeDropdown === 'student' && (
                  <div className="absolute left-0 mt-0 w-80 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-4 grid gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="text-xs uppercase font-semibold text-slate-500 tracking-wider mb-1 flex items-center gap-1.5 px-2">
                      <GraduationCap className="w-3.5 h-3.5 text-blue-400" /> Student Programs
                    </div>
                    {studentLinks.map((link, idx) => (
                      <Link 
                        key={idx} 
                        to={link.path}
                        className="flex flex-col p-2.5 rounded-lg hover:bg-slate-800/50 transition-colors"
                      >
                        <span className="text-[14px] font-semibold text-slate-100">{link.name}</span>
                        <span className="text-[12px] text-slate-400 mt-0.5">{link.desc}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Page Links */}
              <Link 
                to="/courses" 
                className={`text-[15px] font-medium transition-colors ${isActive('/courses') ? 'text-[#FF5C35]' : 'text-slate-300 hover:text-white'}`}
              >
                Explore Courses
              </Link>
              
              <Link 
                to="/about" 
                className={`text-[15px] font-medium transition-colors ${isActive('/about') ? 'text-[#FF5C35]' : 'text-slate-300 hover:text-white'}`}
              >
                About Us
              </Link>

            </div>
          </div>

          {/* Action Button & Hamburger */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:inline-flex items-center justify-center px-6 py-2 border border-transparent text-[15px] font-semibold rounded-lg text-white bg-[#FF5C35] hover:bg-[#e04a24] active:scale-95 transition-all shadow-md shadow-orange-500/10 hover:shadow-orange-500/20">
              Login
            </button>

            {/* Mobile Menu Button */}
            <button 
              onClick={toggleMenu} 
              className="lg:hidden text-slate-400 hover:text-white p-1 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" onClick={toggleMenu} />
      )}

      {/* Mobile Sidebar/Drawer */}
      <div className={`lg:hidden fixed top-0 right-0 z-50 w-80 h-full bg-[#0b0f19] border-l border-slate-800 p-6 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between mb-8">
          <span className="text-lg font-bold text-white">Navigation Menu</span>
          <button onClick={toggleMenu} className="text-slate-400 hover:text-white p-1">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex flex-col gap-6 overflow-y-auto max-h-[calc(100vh-120px)] pr-2">
          {/* Main Links */}
          <Link to="/" onClick={toggleMenu} className={`text-lg font-medium ${isActive('/') ? 'text-[#FF5C35]' : 'text-slate-300'}`}>
            Home
          </Link>
          <Link to="/courses" onClick={toggleMenu} className={`text-lg font-medium ${isActive('/courses') ? 'text-[#FF5C35]' : 'text-slate-300'}`}>
            Courses Directory
          </Link>
          <Link to="/about" onClick={toggleMenu} className={`text-lg font-medium ${isActive('/about') ? 'text-[#FF5C35]' : 'text-slate-300'}`}>
            About Us
          </Link>

          <hr className="border-slate-850 my-1" />

          {/* Working Professionals Domain */}
          <div>
            <span className="text-xs uppercase font-bold text-[#FF5C35] tracking-wider mb-2 block">For Working Professionals</span>
            <div className="flex flex-col gap-3 pl-2 border-l border-slate-800">
              {proLinks.map((link, idx) => (
                <Link key={idx} to={link.path} onClick={toggleMenu} className="text-[14px] text-slate-300 hover:text-white">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* College Students Domain */}
          <div>
            <span className="text-xs uppercase font-bold text-blue-400 tracking-wider mb-2 block">For College Students</span>
            <div className="flex flex-col gap-3 pl-2 border-l border-slate-800">
              {studentLinks.map((link, idx) => (
                <Link key={idx} to={link.path} onClick={toggleMenu} className="text-[14px] text-slate-300 hover:text-white">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Login CTA in Mobile */}
          <button className="w-full mt-4 py-3 bg-[#FF5C35] hover:bg-[#e04a24] text-white font-semibold rounded-lg transition-colors text-center">
            Login / Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
}
