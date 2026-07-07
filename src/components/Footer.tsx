"use client";

import React from "react";
import { Heart } from "lucide-react";

export default function Footer() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-slate-950 border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Branding signature */}
        <div className="flex items-center gap-2 group">
          <div className="relative w-6 h-6 rounded-md bg-gradient-to-tr from-blue-600 to-sky-400 p-[1px] flex items-center justify-center">
            <div className="absolute inset-0 bg-slate-950 rounded-[5px] m-[1px] flex items-center justify-center">
              <span className="font-bold text-[10px] text-sky-400">CO</span>
            </div>
          </div>
          <span className="text-xs text-slate-500 font-medium">
            &copy; {new Date().getFullYear()} CodeOrbit AI. All rights reserved.
          </span>
        </div>

        {/* Custom footer menu */}
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] font-mono text-slate-500">
          <a href="#about" onClick={(e) => handleScroll(e, "#about")} className="hover:text-slate-300 transition-colors">About</a>
          <a href="#tech-stack" onClick={(e) => handleScroll(e, "#tech-stack")} className="hover:text-slate-300 transition-colors">Tech Stack</a>
          <a href="#ai-expertise" onClick={(e) => handleScroll(e, "#ai-expertise")} className="hover:text-slate-300 transition-colors">AI Focus</a>
          <a href="#projects" onClick={(e) => handleScroll(e, "#projects")} className="hover:text-slate-300 transition-colors">Projects</a>
          <a href="#services" onClick={(e) => handleScroll(e, "#services")} className="hover:text-slate-300 transition-colors">Services</a>
          <a href="#contact" onClick={(e) => handleScroll(e, "#contact")} className="hover:text-slate-300 transition-colors">Contact</a>
        </nav>

        {/* Dev signature */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <span>Built with</span>
          <Heart className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" />
          <span>by</span>
          <a
            href="https://codeorbit.ai"
            className="font-semibold text-slate-400 hover:text-white transition-colors"
          >
            CodeOrbit AI
          </a>
        </div>
      </div>
    </footer>
  );
}
