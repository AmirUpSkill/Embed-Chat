"use client";

import { useState } from 'react';
import { X } from 'lucide-react';

export function VideoDemo() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const videoId = "-e0S5GOT6LY";

  return (
    <>
      <section id="demo" className="py-24 px-6 flex flex-col items-center text-center">
        {/* ---  Title --- */}
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Sagebase in <span className="text-[#6C2FFF]">Action</span>
        </h2>
        
        {/* --- New Description --- */}
        <p className="text-xl text-gray-600 leading-relaxed mb-16 max-w-2xl mx-auto">
          See how our platform automatically captures and organizes your team's knowledge, turning scattered information into a powerful, living resource.
        </p>
        
        {/* Enhanced 3D Floating Video Card */}
        <div 
          className="group w-full max-w-4xl mx-auto cursor-pointer" 
          style={{ perspective: '1500px' }}
          onClick={() => setIsVideoOpen(true)}
        >
          <div 
            className="
              relative aspect-video rounded-2xl overflow-hidden
              transition-all duration-500 transform-style-3d 
              group-hover:scale-[1.03] group-hover:shadow-2xl group-hover:shadow-purple-500/30
              float-animation-slow
              transform group-hover:-rotate-y-2 group-hover:rotate-x-2
            "
          >
            {/* --- High-quality Video Thumbnail --- */}
            <img 
              src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`} 
              alt="Sagebase Demo Video Thumbnail" 
              className="w-full h-full object-cover"
            />
            
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-black/10"></div>
            
            {/* Play Button Styled to Match Image */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div 
                className="
                  w-20 h-20 bg-white/25 backdrop-blur-md rounded-full 
                  flex items-center justify-center 
                  transform transition-all duration-300
                  group-hover:scale-110 group-hover:bg-white/40
                  shadow-xl
                "
              >
                <svg className="w-8 h-8 text-white ml-1 drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Video Modal with Enhanced Blur */}
      {isVideoOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-lg z-[100] flex items-center justify-center" onClick={() => setIsVideoOpen(false)}>
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-[101]"
            onClick={() => setIsVideoOpen(false)}
          >
            <X size={40} />
          </button>
          <div className="relative w-full max-w-6xl aspect-video shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <iframe
              className="w-full h-full rounded-lg"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
              title="Sagebase Demo Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </>
  );
}