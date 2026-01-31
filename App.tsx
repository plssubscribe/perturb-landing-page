import React, { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Integration } from './components/Integration';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  // Smooth scroll behavior
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="relative min-h-screen text-perturb-text selection:bg-perturb-accent selection:text-white font-sans">
      {/* Global Background Noise Overlay */}
      <div className="noise-bg" />

      {/* Ambient Background Gradients */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#1059a2]/20 rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-blob" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#292f36]/10 rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-32 left-1/3 w-[500px] h-[500px] bg-[#1059a2]/15 rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-blob animation-delay-4000" />
      </div>

      <Navbar />

      <main className="relative z-10 flex flex-col gap-24 md:gap-32 pb-20">
        <Hero />
        <Features />
        <Integration />
      </main>

      <Footer />
    </div>
  );
};

export default App;