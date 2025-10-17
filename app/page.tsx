"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen animated-gradient">
      {/* Navigation */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-7xl px-6 transition-all duration-300">
        <div 
          className={`bg-white/80 backdrop-blur-md rounded-full shadow-sm border border-gray-100 px-6 transition-all duration-300 ${
            scrolled ? "py-3 shadow-md" : "py-4"
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Image
                src="/sagebase-logo.svg"
                alt="Sagebase"
                width={32}
                height={32}
                className="w-8 h-8"
              />
              <span className="text-xl font-bold text-[#6C2FFF]">Sagebase</span>
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-8 text-[15px] font-medium text-gray-600">
              <a href="#features" className="hover:text-[#6C2FFF] transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="hover:text-[#6C2FFF] transition-colors">
                How It Works
              </a>
              <a href="#blog" className="hover:text-[#6C2FFF] transition-colors">
                Blog
              </a>
              <a href="#team" className="hover:text-[#6C2FFF] transition-colors">
                Team
              </a>
              <a href="#security" className="hover:text-[#6C2FFF] transition-colors">
                Security & Deployment
              </a>
              <a href="#faq" className="hover:text-[#6C2FFF] transition-colors">
                FAQ
              </a>
              <a href="#contact" className="hover:text-[#6C2FFF] transition-colors">
                Contact Us
              </a>
            </div>

            {/* CTA Button */}
            <Button className="hidden md:flex bg-[#6C2FFF] hover:bg-[#5A25E6] text-white rounded-full px-6 py-2.5 font-semibold shadow-sm">
              Book Demo
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section with Enhanced Background */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Additional background elements for depth */}
        <div className="absolute inset-0 bg-gradient-sagebase-hero opacity-70"></div>
        
        {/* Subtle floating elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-200/20 rounded-full blur-2xl float-animation"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-blue-200/20 rounded-full blur-2xl float-animation" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-indigo-200/20 rounded-full blur-2xl float-animation" style={{animationDelay: '4s'}}></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Main Headline */}
          <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-6">
            <span className="text-gray-900">Your Software Team's</span>
            <br />
            <span className="text-[#6C2FFF]">Living Knowledge Base</span>
          </h1>

          {/* Description - Single unified paragraph */}
          <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl mx-auto">
            For software development teams. Stop losing knowledge. Stop wasting time searching. Sagebase automatically captures, filters, stores, and delivers the knowledge your team needs—effortlessly. Build a centralized knowledge ecosystem that preserves your team's expertise and evolves with your projects.
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Button className="bg-gradient-sagebase-accent hover:bg-[#5A25E6] text-white rounded-full px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all pulse-animation">
              Get Started
            </Button>
            <Button variant="outline" className="bg-white/80 backdrop-blur-sm hover:bg-gray-50 text-gray-900 rounded-full px-8 py-6 text-lg font-semibold border-2 border-gray-200">
              Book Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Enhanced Gradient Section with Bokeh Effect */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl bg-gradient-sagebase-dark p-20 overflow-hidden min-h-[400px]">
            {/* Enhanced Bokeh Effects with animations */}
            <div className="absolute top-10 left-10 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl float-animation"></div>
            <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/30 rounded-full blur-3xl float-animation" style={{animationDelay: '1s'}}></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-magenta-500/20 rounded-full blur-3xl float-animation" style={{animationDelay: '3s'}}></div>
            
            {/* Additional gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            
            {/* Content Placeholder */}
            <div className="relative z-10 text-center">
              <h2 className="text-4xl font-bold text-white mb-4">
                Ready to Transform Your Team's Knowledge Management?
              </h2>
              <p className="text-xl text-white/80 mb-8">
                Join hundreds of development teams already using Sagebase
              </p>
              <Button className="bg-white hover:bg-gray-100 text-[#6C2FFF] rounded-full px-8 py-6 text-lg font-semibold shadow-lg">
                Start Free Trial
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}