import React from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { AsciiBackground } from './AsciiBackground';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-48 pb-20 px-6 w-full flex flex-col items-center overflow-hidden">
      
      {/* Background Interactive Layer */}
      {/* Constrained height to 85% to stop before the 'Trusted By' logos */}
      {/* Added mask-image to fade it out smoothly at the bottom */}
      <div className="absolute top-0 left-0 right-0 h-[85%] z-0 pointer-events-none [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)]">
        <AsciiBackground />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        
        {/* Centered Headline */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <div className="relative inline-block">
            {/* Glass Bubble Shield - Tighter Fit */}
            <div className="absolute -inset-x-4 -inset-y-2 md:-inset-x-8 md:-inset-y-4 bg-white/30 backdrop-blur-xl rounded-[2.5rem] border border-white/40 shadow-sm pointer-events-none z-[-1]" />
            
            <h1 className="relative text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-none text-gray-900">
              <span className="block">The intelligence behind</span>
              <span className="block text-indigo-500">your pricing.</span>
            </h1>
          </div>
        </motion.div>

        {/* Hybrid Content Container (2 Columns) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-2 gap-8 md:gap-12 items-center max-w-5xl mx-auto mb-32"
        >
          {/* Left Column: Description */}
          <div className="text-left">
            <div className="relative inline-block">
              {/* Description Glass Bubble Shield */}
              <div className="absolute -inset-x-4 -inset-y-3 bg-white/30 backdrop-blur-xl rounded-2xl border border-white/40 shadow-sm pointer-events-none z-[-1]" />
              <p className="relative text-base md:text-lg text-gray-900 font-bold tracking-tight leading-snug max-w-md">
                Simulate complex pricing models, autonomously route model providers and optimize value capture for your agentic products.
              </p>
            </div>
          </div>

          {/* Right Column: CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-start md:justify-end items-start md:items-center">
            <button className="group relative px-8 py-4 bg-gray-900 text-white rounded-full font-medium text-lg shadow-xl hover:shadow-2xl hover:bg-gray-800 transition-all hover:-translate-y-1 overflow-hidden whitespace-nowrap">
              <span className="relative z-10 flex items-center gap-2">
                Start Simulation <ArrowRight size={23} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-gray-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
            
            <button className="px-8 py-4 bg-white/50 text-gray-800 rounded-full font-medium text-lg border border-gray-200 hover:bg-white hover:border-gray-300 shadow-sm hover:shadow-md transition-all flex items-center gap-2 backdrop-blur-sm whitespace-nowrap">
              <PlayCircle size={25} className="text-gray-500" /> View Demo
            </button>
          </div>
        </motion.div>

        {/* Trusted By Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full text-center pt-16 relative z-10"
        >
          <p className="text-xs font-bold text-gray-400 tracking-[0.2em] uppercase mb-10">
            Trusted by teams building the future
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Warp Logo */}
            <div className="h-7 w-auto hover:opacity-100 transition-opacity duration-300">
               <svg viewBox="0 0 105 29" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
                  <path fillRule="evenodd" clipRule="evenodd" d="M21.5769 0H27.994V7.81818H34.4111V15.6364H27.994V23.4545H21.5769V29H15.1598H8.74274H0V21.1818H6.41709H12.8342V13.3636H6.41709V5.54545H12.8342H15.1598H21.5769V0ZM52.411 7.81818H45.9939V0H39.5768V23.4545H45.9939V29H52.411H58.8281V23.4545H65.2451V29H71.6622V0H65.2451V7.81818H58.8281V15.6364H52.411V7.81818Z" fill="black" className="fill-gray-900"/>
                  <path d="M79.3149 10.5455V18.3636H86.967V29H94.6192V18.3636H102.271V10.5455H94.6192V0H86.967V10.5455H79.3149Z" fill="black" className="fill-gray-900"/>
               </svg>
            </div>

            {/* Replit Logo */}
            <div className="h-6 w-auto hover:opacity-100 transition-opacity duration-300">
              <svg viewBox="0 0 162 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
                <rect x="0" y="10" width="16" height="16" rx="4" fill="currentColor" className="text-gray-800"/>
                <rect x="16" y="20" width="16" height="16" rx="4" fill="currentColor" className="text-gray-800"/>
                <rect x="16" y="0" width="16" height="16" rx="4" fill="currentColor" className="text-gray-800"/>
                <path d="M50.6 27V11H53.6V13.2C54.6 11.6 56.8 10.8 59 10.8C60.2 10.8 60.8 11 61.2 11.2V14.4C60.6 14.2 59.8 14 58.8 14C55.8 14 53.8 16.2 53.8 19.8V27H50.6ZM72.4 27.4C67.6 27.4 63.8 23.8 63.8 19C63.8 14.2 67.4 10.8 72 10.8C76.6 10.8 80.2 14.2 80.2 18.8C80.2 19.2 80.2 19.4 80.2 19.6H66.8C67 22.4 69.2 24.6 72.4 24.6C74.6 24.6 76 23.6 76.8 22.2L79.4 23.6C78 26 75.6 27.4 72.4 27.4ZM67 17.2H77.2C77 15 75.2 13.4 72.2 13.4C69.4 13.4 67.4 15 67 17.2ZM84.6 31V11H87.6V13C88.8 11.6 91 10.8 93.4 10.8C97.6 10.8 100.8 14.2 100.8 19C100.8 23.8 97.6 27.4 93.4 27.4C91 27.4 88.8 26.6 87.6 25V31H84.6ZM92.6 24.6C95.8 24.6 97.8 22.2 97.8 19C97.8 15.8 95.8 13.4 92.6 13.4C89.4 13.4 87.4 15.8 87.4 19C87.4 22.2 89.4 24.6 92.6 24.6ZM106.6 27V0.600006H109.6V27H106.6ZM115.6 27V11H118.6V27H115.6ZM117.2 7.4C116 7.4 115.2 6.6 115.2 5.4C115.2 4.2 116 3.4 117.2 3.4C118.4 3.4 119.2 4.2 119.2 5.4C119.2 6.6 118.4 7.4 117.2 7.4ZM128.6 27.4C125.8 27.4 123.6 25.6 123.6 22.6V13.6H121.6V11H123.6V6.60001H126.6V11H131V13.6H126.6V22.2C126.6 23.6 127.4 24.6 128.6 24.6C129.2 24.6 129.8 24.4 130.2 24.2L131 26.6C130.4 27 129.4 27.4 128.6 27.4Z" fill="black" className="fill-gray-900"/>
              </svg>
            </div>

            {/* Knot Logo */}
            <div className="h-9 w-auto hover:opacity-100 transition-opacity duration-300">
               <svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
                  <path d="M10 12 C 10 4, 25 4, 30 12 C 35 20, 50 20, 50 12" stroke="currentColor" strokeWidth="8" strokeLinecap="round" className="text-gray-900"/>
                  <path d="M10 28 C 10 36, 25 36, 30 28 C 35 20, 50 20, 50 28" stroke="currentColor" strokeWidth="8" strokeLinecap="round" className="text-gray-900"/>
                  <path d="M10 12 C 4 12, 4 28, 10 28" stroke="currentColor" strokeWidth="8" strokeLinecap="round" className="text-gray-900"/>
                  <path d="M50 12 C 56 12, 56 28, 50 28" stroke="currentColor" strokeWidth="8" strokeLinecap="round" className="text-gray-900"/>
                  <path d="M50 28 C 45 36, 30 36, 25 28 C 20 20, 10 20, 10 28" stroke="currentColor" strokeWidth="8" strokeLinecap="round" className="text-gray-900"/>
                  <path d="M50 12 C 45 4, 30 4, 25 12 C 20 20, 10 20, 10 12" stroke="currentColor" strokeWidth="8" strokeLinecap="round" className="text-gray-900"/>
               </svg>
            </div>

            {/* Lovable Logo */}
            <div className="h-7 w-auto hover:opacity-100 transition-opacity duration-300 flex items-center gap-2">
              <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-900">
                 <path d="M16 28C16 28 3 20.5 3 11.5C3 7.5 6 4.5 10 4.5C12.5 4.5 14.5 5.5 16 7.5C17.5 5.5 19.5 4.5 22 4.5C26 4.5 29 7.5 29 11.5C29 20.5 16 28 16 28Z" fill="currentColor"/>
              </svg>
              <span className="text-2xl font-semibold tracking-tight text-gray-900">Lovable</span>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};