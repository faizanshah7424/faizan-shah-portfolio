"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Tech Stack", href: "#tech-stack" },
  { name: "Why Work With Me", href: "#why-work-with-me" },
  { name: "Case Studies", href: "#projects" },
  { name: "GitHub", href: "#github" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    // Check initial theme from document class
    const isLight = !document.documentElement.classList.contains("dark");
    setTheme(isLight ? "light" : "dark");

    const handleScroll = () => {
      // Background toggle on scroll
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Scroll Progress Indicator calculation
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercentage = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      const progressEl = document.getElementById("scroll-progress");
      if (progressEl) {
        progressEl.style.width = `${scrollPercentage}%`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of fixed navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 bg-background/80 backdrop-blur-md border-b border-border/50 shadow-lg"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => handleNavClick(e, "#")}
          className="flex items-center gap-2.5 group"
        >
          <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-sky-400 p-[1px] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-background rounded-[7px] m-[1px] flex items-center justify-center">
              <span className="font-bold text-sm text-blue-600 dark:text-sky-400 group-hover:scale-110 transition-transform duration-300">
                CO
              </span>
            </div>
            {/* Glowing orbit dot */}
            <div className="absolute w-2 h-2 bg-violet-500 rounded-full top-0 right-0 animate-ping" />
          </div>
          <div className="flex flex-col items-start leading-none">
            <span className="font-black text-sm text-primary-text tracking-tight">
              Faizan Shah
            </span>
            <span className="text-[8px] font-mono font-bold tracking-wider text-muted-text uppercase mt-0.5">
              Founder @ CodeOrbit AI
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1.5 px-2 py-1.5 rounded-full border border-border bg-muted/60 backdrop-blur-sm">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-xs font-medium text-secondary-text px-4 py-2 rounded-full hover:text-primary-text transition-colors duration-205 relative group"
            >
              {item.name}
              <span className="absolute bottom-1.5 left-4 right-4 h-[1px] bg-blue-600 dark:bg-sky-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
        </nav>

        {/* Action Button & Theme Selector */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-border hover:bg-muted transition-colors text-secondary-text"
            aria-label="Toggle theme mode"
          >
            {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-violet-650" />}
          </button>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="flex items-center gap-1 text-xs font-medium text-white px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 transition-all duration-300 shadow-[0_4px_20px_rgba(37,99,235,0.15)] border border-white/10 group active:scale-95"
          >
            Hire Me
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Mobile Menu Toggle & Theme */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-border hover:bg-muted transition-colors text-secondary-text"
            aria-label="Toggle theme mode"
          >
            {theme === "dark" ? <Sun className="w-4.5 h-4.5 text-amber-400" /> : <Moon className="w-4.5 h-4.5 text-violet-650" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-secondary-text hover:text-primary-text transition-colors bg-muted border border-border"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-background border-b border-border py-6 px-6 flex flex-col gap-4 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-sm font-medium text-secondary-text hover:text-primary-text py-3 border-b border-border transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </div>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="flex items-center justify-center gap-1.5 text-sm font-medium text-white px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 transition-colors w-full text-center"
            >
              Hire Me
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
