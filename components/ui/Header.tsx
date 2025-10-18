"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  setCurrentSection: (section: string) => void;
}

export function Header({ setCurrentSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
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

          {/* --- Navigation Links  ---  */}
          <div className="hidden md:flex items-center gap-8 text-[15px] font-medium text-gray-600">
            <a href="#features" className="hover:text-[#6C2FFF] transition-colors" onClick={() => setCurrentSection("features")}>Features</a>
            <a href="#demo" className="hover:text-[#6C2FFF] transition-colors" onClick={() => setCurrentSection("demo")}>Demo</a>
            <a href="#pricing" className="hover:text-[#6C2FFF] transition-colors" onClick={() => setCurrentSection("pricing")}>Pricing</a>
          </div>

          {/* --- CTA Button --- */}
          <Button 
            className="hidden md:flex bg-[#6C2FFF] hover:bg-[#5A25E6] text-white rounded-full px-6 py-2.5 font-semibold shadow-sm"
            onClick={() => setCurrentSection("book-demo")}
          >
            Book Demo
          </Button>
        </div>
      </div>
    </nav>
  );
}