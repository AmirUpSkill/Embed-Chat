"use client";

import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  setCurrentSection: (section: string) => void;
  onBookDemoClick: () => void;
}

export function HeroSection({ setCurrentSection, onBookDemoClick }: HeroSectionProps) {
  return (
    <section id="hero" className="relative pt-40 pb-20 px-6 overflow-hidden animated-gradient">
      {/* --- Animated gradient background --- */}
      <div className="absolute inset-0 opacity-70"></div>
      <div className="absolute top-20 left-10 w-32 h-32 bg-purple-200/20 rounded-full blur-2xl float-animation"></div>
      <div className="absolute top-40 right-20 w-40 h-40 bg-blue-200/20 rounded-full blur-2xl float-animation" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-indigo-200/20 rounded-full blur-2xl float-animation" style={{ animationDelay: '4s' }}></div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* --- Main Headline --- */}
        <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-6">
          <span className="text-gray-900">Your Software Team's</span>
          <br />
          <span className="text-[#6C2FFF]">Living Knowledge Base</span>
        </h1>

        {/* --- Description --- */}
        <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl mx-auto">
          Stop losing knowledge. Stop wasting time searching. Sagebase automatically captures, filters, stores, and delivers the knowledge your team needs—effortlessly.
        </p>

        {/* --- CTA Buttons --- */}
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Button
            className="bg-gradient-sagebase-accent hover:bg-[#5A25E6] text-white rounded-full px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all pulse-animation"
            onClick={() => setCurrentSection("get-started")}
          >
            Get Started
          </Button>
          <Button
            variant="outline"
            className="bg-white/80 backdrop-blur-sm hover:bg-gray-50 text-gray-900 rounded-full px-8 py-6 text-lg font-semibold border-2 border-gray-200"
            onClick={onBookDemoClick}
          >
            Book Demo
          </Button>
        </div>
      </div>
    </section>
  );
}