import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-left pt-16 pb-8 relative overflow-hidden">
      {/* Background soft lighting */}
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-blue-500/5 filter blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Row 1: Logo, Contact us, Offerings, and column Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          
          {/* Col 1: Contact Details & offerings */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-tr from-[#FF5C35] to-orange-400 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-extrabold text-sm">CN</span>
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                coding<span className="text-[#FF5C35]">ninjas</span>
              </span>
            </Link>

            <div className="space-y-4">
              <h4 className="text-xs uppercase font-extrabold text-white tracking-wider">Contact us</h4>
              <ul className="space-y-3 text-[13px] font-semibold text-slate-400">
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#FF5C35] shrink-0" />
                  <span>1800-123-3598</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#FF5C35] shrink-0" />
                  <span>contact@codingninjas.com</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FF5C35] shrink-0 mt-0.5" />
                  <span className="leading-snug">Tower-C Unitech Cyber Park, Sector 39, Gurugram, Haryana</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs uppercase font-extrabold text-white tracking-wider">Our offerings</h4>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 p-2 bg-slate-900/60 border border-slate-850 rounded-lg self-start text-[11px] font-extrabold text-slate-300">
                  <span className="text-[#FF5C35]">codingninjas</span>
                  <span className="text-slate-600">/</span>
                  <span className="text-slate-400">job-bootcamp</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-slate-900/60 border border-slate-850 rounded-lg self-start text-[11px] font-extrabold text-slate-300">
                  <span className="text-[#FF5C35]">code360</span>
                  <span className="text-slate-500 font-medium">by codingninjas</span>
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Coding Ninjas links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase font-extrabold text-white tracking-wider mb-5">Coding Ninjas</h4>
            <ul className="space-y-3 text-[13px] font-semibold text-slate-400">
              {['Careers', 'Privacy policy', 'Terms & conditions', 'Pricing & refund policy', 'Bug bounty', 'Review', 'Press release'].map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Products */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase font-extrabold text-white tracking-wider mb-5">Products</h4>
            <ul className="space-y-3 text-[13px] font-semibold text-slate-400">
              {['Job Bootcamp', 'Code 360', 'Professional Certifications', 'Student Certifications'].map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Community */}
          <div className="lg:col-span-2">
            <h4 className="text-xs uppercase font-extrabold text-white tracking-wider mb-5">Community</h4>
            <ul className="space-y-3 text-[13px] font-semibold text-slate-400">
              {['10X Club', 'Student Chapters', 'Hire from us'].map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <hr className="border-slate-900 my-8" />

        {/* Row 2: Important Links Sitemap (Directory of courses links) */}
        <div className="text-left space-y-6">
          <h4 className="text-sm font-bold text-white mb-2">Important Links</h4>

          {/* For working professionals sitemaps */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 text-xs leading-relaxed font-semibold">
            <span className="lg:col-span-3 text-slate-400">For working professionals</span>
            <div className="lg:col-span-9 text-slate-500 space-y-3">
              <div>
                <strong className="text-slate-400 block mb-1">IIT Certification - Data Analytics</strong>
                <span className="hover:text-slate-300 cursor-pointer">Professional Certification in Data Analytics with GenAI by Vishlesan i-hub, IIT Patna</span> &bull;{' '}
                <span className="hover:text-slate-300 cursor-pointer">PG Certification in Data Analytics with GenAI by E&ICT Academy, IIT Guwahati</span> &bull;{' '}
                <span className="hover:text-slate-300 cursor-pointer">Professional Certification in Data Analytics with GenAI by IITM Pravartak, TIH IIT Madras</span>
              </div>
              <div>
                <strong className="text-slate-400 block mb-1">Job bootcamp - Data Analytics</strong>
                <span className="hover:text-slate-300 cursor-pointer">Data Analytics with GenAI Program by Coding Ninjas Job Bootcamp by Coding Ninjas</span> &bull;{' '}
                <span className="hover:text-slate-300 cursor-pointer">Data Analytics with GenAI Program by Coding Ninjas Job Bootcamp by IBM and Microsoft PL-300 Certification</span>
              </div>
              <div>
                <strong className="text-slate-400 block mb-1">Certification - Generative AI</strong>
                <span className="hover:text-slate-300 cursor-pointer">Advanced Certification in GenAI & Multi Agent Systems by IBM Certification</span> &bull;{' '}
                <span className="hover:text-slate-300 cursor-pointer">Advanced Certification in GenAI and Multi-Agent Systems Program by Coding Ninjas</span>
              </div>
              <div>
                <strong className="text-slate-400 block mb-1">IIT Certification - Generative AI</strong>
                <span className="hover:text-slate-300 cursor-pointer">Advanced Certification in GenAI for Non-Tech Professionals by IITM Pravartak, TIH IIT Madras</span>
              </div>
              <div>
                <strong className="text-slate-400 block mb-1">Job bootcamp - Software Development</strong>
                <span className="hover:text-slate-300 cursor-pointer">Software Development with GenAI Program by Coding Ninjas Job Bootcamp by Coding Ninjas</span>
              </div>
              <div>
                <strong className="text-slate-400 block mb-1">Job bootcamp - Data Science</strong>
                <span className="hover:text-slate-300 cursor-pointer">Data Science with GenAI Program by Coding Ninjas Job Bootcamp by Coding Ninjas</span>
              </div>
            </div>
          </div>

          {/* For College Students sitemaps */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 text-xs leading-relaxed font-semibold pt-4 border-t border-slate-900/60">
            <span className="lg:col-span-3 text-slate-400">For College Students</span>
            <div className="lg:col-span-9 text-slate-500 space-y-3">
              <div>
                <strong className="text-slate-400 block mb-1">IIT Certification - Data Analytics</strong>
                <span className="hover:text-slate-300 cursor-pointer">Training and Internship Certification in Data Analytics with GenAI by Vishlesan i-hub, IIT Patna</span> &bull;{' '}
                <span className="hover:text-slate-300 cursor-pointer">Advanced Certification in Data Analytics with GenAI by iHub, IIT Mandi | Coding Ninjas</span>
              </div>
              <div>
                <strong className="text-slate-400 block mb-1">IIT Certification - Software Development</strong>
                <span className="hover:text-slate-300 cursor-pointer">Advanced Certification in Software Development with GenAI and DSA by IIT Pravartak, TIH IIT Madras</span>
              </div>
              <div>
                <strong className="text-slate-400 block mb-1">IIT Certification - Data Structures and Algorithms</strong>
                <span className="hover:text-slate-300 cursor-pointer">Advanced Certification in Data Structures and Algorithms by IIT Pravartak, TIH IIT Madras</span>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-slate-900 my-8" />

        {/* Row 3: Payments logos banner */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 py-4 bg-slate-900/10 border border-slate-900/50 p-6 rounded-2xl">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-400">We accept payments using:</span>
            <div className="flex gap-2">
              {['VISA', 'PayPal', 'UPI', 'No Cost EMI'].map((pay, i) => (
                <span key={i} className="text-[10px] font-black text-slate-400 bg-slate-900/80 px-3 py-1 rounded border border-slate-800 tracking-wider">
                  {pay}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 bg-blue-500/10 text-blue-400 px-3 py-1.5 rounded-lg border border-blue-500/20 text-xs font-bold">
              <ShieldCheck className="w-4 h-4 shrink-0 text-blue-400" />
              <span>100% safe & secure payment</span>
            </div>
            <span className="text-xs font-black text-slate-500 italic tracking-wider">
              Razorpay
            </span>
          </div>
        </div>

        {/* Row 4: Large Background Watermark Text */}
        <div className="text-center py-6 select-none opacity-5 pointer-events-none">
          <h2 className="text-[60px] sm:text-[90px] font-black text-white leading-none tracking-tighter uppercase">
            Coding Ninjas
          </h2>
        </div>

        {/* Row 5: Copyright & Social media */}
        <div className="border-t border-slate-900 pt-8 mt-2 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-semibold text-slate-500">
          <span>Copyright &copy; Sunrise Mentors Pvt. Ltd.</span>
          
          <div className="flex items-center gap-4">
            {/* Instagram */}
            <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-850 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors" aria-label="Instagram">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            {/* Facebook */}
            <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-850 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors" aria-label="Facebook">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-850 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors" aria-label="LinkedIn">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            {/* Twitter */}
            <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-850 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors" aria-label="Twitter">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </a>
            {/* YouTube */}
            <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-850 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors" aria-label="YouTube">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
