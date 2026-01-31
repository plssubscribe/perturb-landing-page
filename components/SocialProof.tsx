import React from 'react';

export const SocialProof: React.FC = () => {
  return (
    <section className="w-full border-y border-gray-100 bg-white/30 backdrop-blur-sm py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-sm font-medium text-gray-400 tracking-widest uppercase mb-10">
          Trusted by
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
          
          {/* Warp Logo */}
          <div className="h-8 w-auto grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all duration-300 cursor-pointer group">
             <svg viewBox="0 0 105 29" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
                <path fillRule="evenodd" clipRule="evenodd" d="M21.5769 0H27.994V7.81818H34.4111V15.6364H27.994V23.4545H21.5769V29H15.1598H8.74274H0V21.1818H6.41709H12.8342V13.3636H6.41709V5.54545H12.8342H15.1598H21.5769V0ZM52.411 7.81818H45.9939V0H39.5768V23.4545H45.9939V29H52.411H58.8281V23.4545H65.2451V29H71.6622V0H65.2451V7.81818H58.8281V15.6364H52.411V7.81818Z" fill="black" className="fill-gray-900"/>
                <path d="M79.3149 10.5455V18.3636H86.967V29H94.6192V18.3636H102.271V10.5455H94.6192V0H86.967V10.5455H79.3149Z" fill="black" className="fill-gray-900"/>
             </svg>
          </div>

          {/* Replit Logo */}
          <div className="h-8 w-auto grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all duration-300 cursor-pointer">
            <svg viewBox="0 0 162 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
              {/* Icon */}
              <rect x="0" y="10" width="16" height="16" rx="4" fill="#F26207"/>
              <rect x="16" y="20" width="16" height="16" rx="4" fill="#F26207"/>
              <rect x="16" y="0" width="16" height="16" rx="4" fill="#F26207"/>
              {/* Text */}
              <path d="M50.6 27V11H53.6V13.2C54.6 11.6 56.8 10.8 59 10.8C60.2 10.8 60.8 11 61.2 11.2V14.4C60.6 14.2 59.8 14 58.8 14C55.8 14 53.8 16.2 53.8 19.8V27H50.6ZM72.4 27.4C67.6 27.4 63.8 23.8 63.8 19C63.8 14.2 67.4 10.8 72 10.8C76.6 10.8 80.2 14.2 80.2 18.8C80.2 19.2 80.2 19.4 80.2 19.6H66.8C67 22.4 69.2 24.6 72.4 24.6C74.6 24.6 76 23.6 76.8 22.2L79.4 23.6C78 26 75.6 27.4 72.4 27.4ZM67 17.2H77.2C77 15 75.2 13.4 72.2 13.4C69.4 13.4 67.4 15 67 17.2ZM84.6 31V11H87.6V13C88.8 11.6 91 10.8 93.4 10.8C97.6 10.8 100.8 14.2 100.8 19C100.8 23.8 97.6 27.4 93.4 27.4C91 27.4 88.8 26.6 87.6 25V31H84.6ZM92.6 24.6C95.8 24.6 97.8 22.2 97.8 19C97.8 15.8 95.8 13.4 92.6 13.4C89.4 13.4 87.4 15.8 87.4 19C87.4 22.2 89.4 24.6 92.6 24.6ZM106.6 27V0.600006H109.6V27H106.6ZM115.6 27V11H118.6V27H115.6ZM117.2 7.4C116 7.4 115.2 6.6 115.2 5.4C115.2 4.2 116 3.4 117.2 3.4C118.4 3.4 119.2 4.2 119.2 5.4C119.2 6.6 118.4 7.4 117.2 7.4ZM128.6 27.4C125.8 27.4 123.6 25.6 123.6 22.6V13.6H121.6V11H123.6V6.60001H126.6V11H131V13.6H126.6V22.2C126.6 23.6 127.4 24.6 128.6 24.6C129.2 24.6 129.8 24.4 130.2 24.2L131 26.6C130.4 27 129.4 27.4 128.6 27.4Z" fill="black" className="fill-gray-900"/>
            </svg>
          </div>

          {/* Knot Logo (Approximated based on image) */}
          <div className="h-10 w-auto grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all duration-300 cursor-pointer">
             <svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
                {/* Red Loop */}
                <path d="M10 12 C 10 4, 25 4, 30 12 C 35 20, 50 20, 50 12" stroke="#E50914" strokeWidth="8" strokeLinecap="round" className="stroke-red-600"/>
                <path d="M10 28 C 10 36, 25 36, 30 28 C 35 20, 50 20, 50 28" stroke="#E50914" strokeWidth="8" strokeLinecap="round" className="stroke-red-600"/>
                <path d="M10 12 C 4 12, 4 28, 10 28" stroke="#E50914" strokeWidth="8" strokeLinecap="round" className="stroke-red-600"/>
                
                {/* Blue Loop interlacing */}
                <path d="M50 12 C 56 12, 56 28, 50 28" stroke="#0077B5" strokeWidth="8" strokeLinecap="round" className="stroke-blue-600"/>
                <path d="M50 28 C 45 36, 30 36, 25 28 C 20 20, 10 20, 10 28" stroke="#0077B5" strokeWidth="8" strokeLinecap="round" className="stroke-blue-600" strokeOpacity="0.8"/>
                <path d="M50 12 C 45 4, 30 4, 25 12 C 20 20, 10 20, 10 12" stroke="#0077B5" strokeWidth="8" strokeLinecap="round" className="stroke-blue-600"/>
             </svg>
          </div>

          {/* Lovable Logo */}
          <div className="h-8 w-auto grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all duration-300 cursor-pointer flex items-center gap-2">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-8 w-8">
               <defs>
                   <linearGradient id="lovable-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                       <stop offset="0%" stopColor="#FF5E0E"/>
                       <stop offset="50%" stopColor="#FF2A4D"/>
                       <stop offset="100%" stopColor="#8B5CF6"/>
                   </linearGradient>
               </defs>
               <path d="M16 28C16 28 3 20.5 3 11.5C3 7.5 6 4.5 10 4.5C12.5 4.5 14.5 5.5 16 7.5C17.5 5.5 19.5 4.5 22 4.5C26 4.5 29 7.5 29 11.5C29 20.5 16 28 16 28Z" fill="url(#lovable-gradient)"/>
            </svg>
            <span className="text-2xl font-semibold tracking-tight text-gray-900">Lovable</span>
          </div>

        </div>
      </div>
    </section>
  );
};