import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav 
        className={`
          relative flex items-center justify-between px-6 py-3 transition-all duration-300 ease-in-out
          rounded-full border border-white/20 shadow-xl shadow-black/5
          backdrop-blur-xl bg-white/30 w-full max-w-5xl
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer select-none">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
            <defs>
              <linearGradient id="perturb-gradient-nav" x1="0" y1="100" x2="100" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#1059a2" />
                <stop offset="1" stopColor="#292f36" />
              </linearGradient>
              <mask id="perturb-mask-nav">
                 <rect width="100" height="100" fill="white" />
                 <circle cx="50" cy="50" r="18" fill="black" />
              </mask>
            </defs>
            <g mask="url(#perturb-mask-nav)">
              <rect x="34" y="0" width="32" height="100" rx="16" fill="url(#perturb-gradient-nav)" />
              <rect x="34" y="0" width="32" height="100" rx="16" fill="url(#perturb-gradient-nav)" transform="rotate(60 50 50)" />
              <rect x="34" y="0" width="32" height="100" rx="16" fill="url(#perturb-gradient-nav)" transform="rotate(120 50 50)" />
            </g>
          </svg>
          <span className="text-lg font-semibold tracking-tight text-gray-900">Perturb</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#product" className="hover:text-indigo-600 transition-colors">Product</a>
          <a href="#solution" className="hover:text-indigo-600 transition-colors">Solution</a>
          <a href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</a>
          <a href="#docs" className="hover:text-indigo-600 transition-colors">Docs</a>
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
            Login
          </button>
          <button className="px-5 py-2 text-sm font-medium text-white bg-gray-900 rounded-full hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-gray-600"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-4 right-4 mt-2 p-4 glass-panel rounded-2xl shadow-xl flex flex-col gap-4 md:hidden animate-fade-in-up">
          <a href="#product" className="text-gray-700 font-medium p-2 hover:bg-white/50 rounded-lg">Product</a>
          <a href="#solution" className="text-gray-700 font-medium p-2 hover:bg-white/50 rounded-lg">Solution</a>
          <a href="#pricing" className="text-gray-700 font-medium p-2 hover:bg-white/50 rounded-lg">Pricing</a>
          <hr className="border-gray-200" />
          <div className="flex flex-col gap-3">
            <button className="w-full py-2 text-gray-700 font-medium text-center">Login</button>
            <button className="w-full py-2 bg-gray-900 text-white rounded-xl font-medium shadow-md">Get Started</button>
          </div>
        </div>
      )}
    </div>
  );
};