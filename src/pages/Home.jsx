import React, { useState, useRef } from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import CompanyHiring from '../components/CompanyHiring';
import CourseCard from '../components/CourseCard';
import WeeklyChats from '../components/WeeklyChats';
import InTheNews from '../components/InTheNews';
import JobBoards from '../components/JobBoards';
import VideoTestimonials from '../components/VideoTestimonials';
import Accreditation from '../components/Accreditation';
import AICurriculum from '../components/AICurriculum';
import NextGenLearning from '../components/NextGenLearning';
import MaangPlacements from '../components/MaangPlacements';
import { ChevronLeft, ChevronRight, TrendingUp, Cpu, Award } from 'lucide-react';

export default function Home() {
  // Course Mock Data
  const initialCourses = [
    // Working Professionals
    {
      id: 'pro-1',
      title: 'Professional Certification in Data Analytics with GenAI',
      category: 'data-analytics',
      audience: 'pro',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80',
      partner: 'IITM Pravartak, TIH IIT Madras',
      partnerLogo: 'IITM',
      duration: '6 months',
      enrolledText: '20K+ Enrolled',
      isClosed: false,
      toolsCount: 10,
      hasCertification: true
    },
    {
      id: 'pro-2',
      title: 'PG Certification in Data Analytics with GenAI',
      category: 'data-analytics',
      audience: 'pro',
      image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80',
      partner: 'E&ICT Academy, IIT Guwahati',
      partnerLogo: 'IITG',
      duration: '6 months',
      enrolledText: 'Enrolment closed',
      isClosed: true,
      toolsCount: 8,
      hasCertification: true
    },
    {
      id: 'pro-3',
      title: 'Professional Certification in Data Analytics with GenAI',
      category: 'data-analytics',
      audience: 'pro',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80',
      partner: 'Vishlesan i-hub, IIT Patna',
      partnerLogo: 'IITP',
      duration: '6 months',
      enrolledText: 'Enrolment closed',
      isClosed: true,
      toolsCount: 10,
      hasCertification: true
    },
    {
      id: 'pro-4',
      title: 'Executive Program in Generative AI and Large Language Models',
      category: 'generative-ai',
      audience: 'pro',
      image: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=600&q=80',
      partner: 'E&ICT Academy, IIT Guwahati',
      partnerLogo: 'IITG',
      duration: '6 months',
      enrolledText: '12K+ Enrolled',
      isClosed: false,
      toolsCount: 12,
      hasCertification: true
    },
    {
      id: 'pro-5',
      title: 'Professional Certification in Full Stack Software Development',
      category: 'software-development',
      audience: 'pro',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
      partner: 'IITM Pravartak, TIH IIT Madras',
      partnerLogo: 'IITM',
      duration: '9 months',
      enrolledText: '15K+ Enrolled',
      isClosed: false,
      toolsCount: 15,
      hasCertification: true
    },
    {
      id: 'pro-6',
      title: 'PG Program in Advanced Data Science & Machine Learning',
      category: 'data-science',
      audience: 'pro',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
      partner: 'Vishlesan i-hub, IIT Patna',
      partnerLogo: 'IITP',
      duration: '8 months',
      enrolledText: '8K+ Enrolled',
      isClosed: false,
      toolsCount: 11,
      hasCertification: true
    },

    // College Students
    {
      id: 'stu-1',
      title: 'Advanced Certification in Data Analytics with GenAI',
      category: 'data-analytics',
      audience: 'student',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80',
      partner: 'iHub, IIT Mandi | Coding Ninjas',
      partnerLogo: 'IITM',
      duration: '6 months',
      enrolledText: '10K+ Enrolled',
      isClosed: false,
      toolsCount: 8,
      hasCertification: true
    },
    {
      id: 'stu-2',
      title: 'Training and Internship Certification in Data Analytics with GenAI',
      category: 'data-analytics',
      audience: 'student',
      image: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=600&q=80',
      partner: 'Vishlesan i-hub, IIT Patna',
      partnerLogo: 'IITP',
      duration: '6 months',
      enrolledText: 'Enrolment closed',
      isClosed: true,
      toolsCount: 8,
      hasCertification: true
    },
    {
      id: 'stu-3',
      title: 'Advanced Certification in Software Development with Cloud Analytics',
      category: 'software-development',
      audience: 'student',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80',
      partner: 'IITM Pravartak, TIH IIT Madras',
      partnerLogo: 'IITM',
      duration: '9 months',
      enrolledText: '9K+ Enrolled',
      isClosed: false,
      toolsCount: 9,
      hasCertification: true
    },
    {
      id: 'stu-4',
      title: 'Master Course in Data Structures and Algorithms (DSA)',
      category: 'dsa',
      audience: 'student',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
      partner: 'Coding Ninjas Premium Center',
      partnerLogo: 'CN',
      duration: '4 months',
      enrolledText: '40K+ Enrolled',
      isClosed: false,
      toolsCount: 5,
      hasCertification: false
    },
    {
      id: 'stu-5',
      title: 'Elite Competitive Programming Masterclass',
      category: 'competitive-programming',
      audience: 'student',
      image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80',
      partner: 'Coding Ninjas Premium Center',
      partnerLogo: 'CN',
      duration: '5 months',
      enrolledText: '18K+ Enrolled',
      isClosed: false,
      toolsCount: 6,
      hasCertification: false
    }
  ];

  // Tab Filtering states
  const [proTab, setProTab] = useState('popular');
  const [studentTab, setStudentTab] = useState('popular');

  // Slider Refs for horizontal scrolling
  const proSliderRef = useRef(null);
  const studentSliderRef = useRef(null);

  // Tabs definitions
  const proTabs = [
    { id: 'popular', label: '🔥 Popular' },
    { id: 'data-analytics', label: '📈 Data Analytics' },
    { id: 'generative-ai', label: '✨ Generative AI' },
    { id: 'software-development', label: '💻 Software Development' },
    { id: 'data-science', label: '📊 Data Science' }
  ];

  const studentTabs = [
    { id: 'popular', label: '🔥 Popular' },
    { id: 'data-analytics', label: '📈 Data Analytics' },
    { id: 'software-development', label: '💻 Software Development' },
    { id: 'dsa', label: '🔗 DSA & Algorithms' }
  ];

  // Filter courses logic
  const getFilteredCourses = (audience, activeTab) => {
    const list = initialCourses.filter(c => c.audience === audience);
    if (activeTab === 'popular') return list;
    return list.filter(c => c.category === activeTab);
  };

  const filteredProCourses = getFilteredCourses('pro', proTab);
  const filteredStudentCourses = getFilteredCourses('student', studentTab);

  // Smooth scroll handler
  const handleScroll = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = 340; // Card width + gap
      ref.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-[#020617] text-white">
      {/* Hero Section */}
      <Hero />

      {/* Course Showcase Container */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-left mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Explore all our courses
          </h2>
          <p className="text-sm text-slate-400 font-semibold mt-2">
            Curated tracks designed to match career goals for both professionals and students.
          </p>
        </div>

        {/* ==================== FOR WORKING PROFESSIONALS SECTION ==================== */}
        <div className="mb-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 text-left">
            <div>
              <span className="text-xs uppercase font-extrabold text-[#FF5C35] tracking-wider block mb-1">Accelerate Career</span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">For working professionals</h3>
            </div>

            {/* Slider Arrow Controls */}
            <div className="flex gap-2 self-end sm:self-auto">
              <button 
                onClick={() => handleScroll(proSliderRef, 'left')}
                className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 hover:border-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => handleScroll(proSliderRef, 'right')}
                className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 hover:border-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Filtering Tabs */}
          <div className="flex gap-2.5 overflow-x-auto pb-4 mb-6 no-scrollbar">
            {proTabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setProTab(tab.id)}
                className={`py-2 px-4 rounded-full text-xs font-bold whitespace-nowrap border transition-all ${
                  proTab === tab.id 
                  ? 'bg-slate-900 border-[#FF5C35] text-[#FF5C35]' 
                  : 'bg-slate-900/60 border-slate-850 text-slate-400 hover:text-white hover:border-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Cards slider row */}
          <div 
            ref={proSliderRef}
            className="flex gap-6 overflow-x-auto pb-6 scroll-smooth snap-x snap-mandatory no-scrollbar"
          >
            {filteredProCourses.length > 0 ? (
              filteredProCourses.map(course => (
                <div key={course.id} className="w-[290px] sm:w-[320px] shrink-0 snap-start">
                  <CourseCard course={course} />
                </div>
              ))
            ) : (
              <div className="w-full py-16 text-center text-slate-500 border border-dashed border-slate-850 rounded-2xl">
                No courses available for this category under Working Professionals.
              </div>
            )}
          </div>
        </div>

        {/* ==================== FOR COLLEGE STUDENTS SECTION ==================== */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 text-left">
            <div>
              <span className="text-xs uppercase font-extrabold text-blue-400 tracking-wider block mb-1">Campus to Corporate</span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">For College Students</h3>
            </div>

            {/* Slider Arrow Controls */}
            <div className="flex gap-2 self-end sm:self-auto">
              <button 
                onClick={() => handleScroll(studentSliderRef, 'left')}
                className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 hover:border-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => handleScroll(studentSliderRef, 'right')}
                className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 hover:border-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Filtering Tabs */}
          <div className="flex gap-2.5 overflow-x-auto pb-4 mb-6 no-scrollbar">
            {studentTabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setStudentTab(tab.id)}
                className={`py-2 px-4 rounded-full text-xs font-bold whitespace-nowrap border transition-all ${
                  studentTab === tab.id 
                  ? 'bg-slate-900 border-[#FF5C35] text-[#FF5C35]' 
                  : 'bg-slate-900/60 border-slate-850 text-slate-400 hover:text-white hover:border-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Cards slider row */}
          <div 
            ref={studentSliderRef}
            className="flex gap-6 overflow-x-auto pb-6 scroll-smooth snap-x snap-mandatory no-scrollbar"
          >
            {filteredStudentCourses.length > 0 ? (
              filteredStudentCourses.map(course => (
                <div key={course.id} className="w-[290px] sm:w-[320px] shrink-0 snap-start">
                  <CourseCard course={course} />
                </div>
              ))
            ) : (
              <div className="w-full py-16 text-center text-slate-500 border border-dashed border-slate-850 rounded-2xl">
                No courses available for this category under College Students.
              </div>
            )}
          </div>
        </div>

      </section>

      {/* AI Curriculum details */}
      <AICurriculum />

      {/* Next Generation Learning Sandbox */}
      <NextGenLearning />

      {/* Curated Job Boards & Referrals */}
      <JobBoards />

      {/* Student Spotlight & Video Reviews */}
      <VideoTestimonials />

      {/* Features Showcase */}
      <Features />

      {/* MAANG Placements Statistics */}
      <MaangPlacements />

      {/* NSDC Partner Accreditation */}
      <Accreditation />

      {/* Success Stories Testimonials */}
      <Testimonials />

      {/* Weekly Chats Community Exclusive */}
      <WeeklyChats />

      {/* Press Coverage */}
      <InTheNews />

      {/* Hiring Companies */}
      <CompanyHiring />
    </div>
  );
}
