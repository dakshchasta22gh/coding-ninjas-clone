import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import CourseCard from '../components/CourseCard';
import { Search, SlidersHorizontal, Info, BookOpen, Trash2 } from 'lucide-react';

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Get active category from URL query parameters
  const activeCategory = searchParams.get('category') || 'all';

  const coursesData = [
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

  const categories = [
    { id: 'all', label: 'All Courses' },
    { id: 'data-analytics', label: 'Data Analytics' },
    { id: 'generative-ai', label: 'Generative AI' },
    { id: 'software-development', label: 'Software Development' },
    { id: 'data-science', label: 'Data Science' },
    { id: 'dsa', label: 'DSA' },
    { id: 'competitive-programming', label: 'Competitive Programming' }
  ];

  const handleCategorySelect = (categoryId) => {
    setSearchParams(categoryId === 'all' ? {} : { category: categoryId });
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSearchParams({});
  };

  // Memoized course filter/search computations
  const filteredCourses = useMemo(() => {
    return coursesData.filter(course => {
      const matchesCategory = activeCategory === 'all' || course.category === activeCategory;
      const matchesQuery = 
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.partner.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="bg-[#020617] min-h-screen text-white pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-left mb-12">
          <span className="text-xs uppercase tracking-widest font-extrabold text-[#FF5C35] block mb-2">Curriculum Directory</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Explore Coding Programs</h2>
          <p className="text-sm text-slate-400 mt-2 font-semibold">Select domains, query technologies, and enroll in certified university paths.</p>
        </div>

        {/* Filter Toolbar controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          
          {/* Search bar & active filters */}
          <div className="lg:col-span-4 flex flex-col gap-4 text-left">
            <div className="relative">
              <Search className="absolute left-3 top-3.5 w-4.5 h-4.5 text-slate-500" />
              <input
                type="text"
                placeholder="Search name, university..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-[14px] text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#FF5C35] focus:ring-1 focus:ring-[#FF5C35] transition-colors"
              />
            </div>

            {/* Clear filters badge */}
            {(activeCategory !== 'all' || searchQuery) && (
              <button 
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-1.5 rounded-lg hover:bg-red-500/20 transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear active filters
              </button>
            )}
          </div>

          {/* Categories Tab selectors */}
          <div className="lg:col-span-8 flex flex-wrap gap-2.5 items-start">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategorySelect(category.id)}
                className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all border ${
                  activeCategory === category.id
                    ? 'bg-slate-900 border-[#FF5C35] text-[#FF5C35]'
                    : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

        </div>

        {/* Results Info */}
        <div className="flex items-center gap-2 mb-8 text-xs font-semibold text-slate-500">
          <BookOpen className="w-4 h-4 text-slate-600" />
          <span>Showing {filteredCourses.length} programs matching filters</span>
        </div>

        {/* Courses Cards Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-900/20 border border-dashed border-slate-850 rounded-2xl max-w-lg mx-auto">
            <Info className="w-10 h-10 text-slate-600 mx-auto mb-4" />
            <h4 className="text-base font-bold text-white mb-1">No courses found</h4>
            <p className="text-xs text-slate-400 font-medium px-4">Try refining your keyword query or switching to a different category selection filter.</p>
          </div>
        )}

      </div>
    </div>
  );
}
