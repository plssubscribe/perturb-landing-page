import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-white pt-24 pb-12 overflow-hidden">
      {/* Bottom CTA */}
      <div className="max-w-7xl mx-auto px-6 mb-24">
        <div className="relative rounded-[2.5rem] bg-gray-900 overflow-hidden px-6 py-20 text-center shadow-2xl">
          {/* Abstract mesh background */}
          <div className="absolute inset-0 opacity-40">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_#1059a2,_transparent_70%)] opacity-30"></div>
            <div className="noise-bg opacity-10 mix-blend-overlay"></div>
          </div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-semibold text-white mb-8 tracking-tight">
              Ready to upgrade your<br/>pricing infrastructure?
            </h2>
            <button className="px-10 py-4 bg-white text-gray-900 rounded-full font-semibold text-lg hover:scale-105 transition-transform shadow-lg hover:shadow-white/20">
              Start Optimizing Now
            </button>
            <p className="mt-6 text-gray-400 text-sm">14-day free trial. No credit card required.</p>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="max-w-7xl mx-auto px-6 border-t border-gray-100 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
              <defs>
                <linearGradient id="perturb-gradient-footer" x1="0" y1="100" x2="100" y2="0" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#1059a2" />
                  <stop offset="1" stopColor="#292f36" />
                </linearGradient>
                <mask id="perturb-mask-footer">
                   <rect width="100" height="100" fill="white" />
                   <circle cx="50" cy="50" r="18" fill="black" />
                </mask>
              </defs>
              <g mask="url(#perturb-mask-footer)">
                <rect x="34" y="0" width="32" height="100" rx="16" fill="url(#perturb-gradient-footer)" />
                <rect x="34" y="0" width="32" height="100" rx="16" fill="url(#perturb-gradient-footer)" transform="rotate(60 50 50)" />
                <rect x="34" y="0" width="32" height="100" rx="16" fill="url(#perturb-gradient-footer)" transform="rotate(120 50 50)" />
              </g>
            </svg>
            <span className="font-semibold text-gray-900">Perturb Inc.</span>
        </div>
        
        <div className="flex gap-8 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Twitter</a>
            <a href="#" className="hover:text-gray-900 transition-colors">LinkedIn</a>
        </div>
        
        <div className="text-sm text-gray-400">
            © 2024 Perturb Inc.
        </div>
      </div>
    </footer>
  );
};