"use client";

import React from "react";
import { Heart } from "lucide-react";

export default function Footer() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="relative bg-background transition-colors duration-300 border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Branding signature */}
        <div className="flex flex-col items-center md:items-start gap-1 group">
          <div className="flex items-center gap-2">
            <div className="relative w-6 h-6 rounded-md bg-gradient-to-tr from-blue-600 to-sky-400 p-[1px] flex items-center justify-center">
              <div className="absolute inset-0 bg-background rounded-[5px] m-[1px] flex items-center justify-center">
                <span className="font-bold text-[10px] text-blue-600 dark:text-sky-400">CO</span>
              </div>
            </div>
            <span className="text-xs text-primary-text font-bold font-mono uppercase tracking-wider">
              Faizan Shah
            </span>
          </div>
          <span className="text-[9px] text-muted-text font-medium font-mono block">
            Founder &amp; AI Engineer at CodeOrbit AI
          </span>
        </div>

        {/* Footer menu */}
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] font-mono text-muted-text">
          <a href="#about" onClick={(e) => handleScroll(e, "#about")} className="hover:text-primary transition-colors">About</a>
          <a href="#tech-stack" onClick={(e) => handleScroll(e, "#tech-stack")} className="hover:text-primary transition-colors">Tech Stack</a>
          <a href="#why-work-with-me" onClick={(e) => handleScroll(e, "#why-work-with-me")} className="hover:text-primary transition-colors">Advantages</a>
          <a href="#projects" onClick={(e) => handleScroll(e, "#projects")} className="hover:text-primary transition-colors">Case Studies</a>
          <a href="#services" onClick={(e) => handleScroll(e, "#services")} className="hover:text-primary transition-colors">Services</a>
          <a href="#contact" onClick={(e) => handleScroll(e, "#contact")} className="hover:text-primary transition-colors">Contact</a>
        </nav>

        {/* Dev signature */}
        <div className="flex flex-col items-center md:items-end gap-0.5 text-xs text-muted-text">
          <div className="flex items-center gap-1">
            <span>Designed &amp; Developed by</span>
            <a
              href="https://codeorbit.ai"
              className="font-bold text-primary-text hover:text-primary transition-colors"
            >
              Faizan Shah
            </a>
          </div>
          <span className="text-[9px] text-muted-text flex items-center gap-1 font-mono">
            &copy; {new Date().getFullYear()} All rights reserved. Made with <Heart className="w-2.5 h-2.5 text-red-500 fill-red-500" />
          </span>
        </div>
      </div>
    </footer>
  );
}
