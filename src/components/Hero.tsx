"use client";

import React from "react";
import { ArrowDown, Code, Brain, Sparkles, FileText, Check } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const handleScroll = (id: string) => {
    const element = document.querySelector(id);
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
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-background transition-colors duration-300">
      {/* Background Radial Glow */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[20%] left-[10%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-blue-600/5 dark:bg-blue-600/10 blur-[100px] md:blur-[160px] animate-pulse-glow" />
        <div className="absolute bottom-[20%] right-[10%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-violet-600/5 dark:bg-violet-600/10 blur-[100px] md:blur-[160px] animate-pulse-glow" style={{ animationDelay: "-4s" }} />
      </div>

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(37,99,235,0.08),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.12),rgba(255,255,255,0))] pointer-events-none z-0" />
      <div 
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.03] pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h20v20H0V0zm20 20h20v20H20V20z' fill='%23888' fill-opacity='.1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
        {/* Left column: Text Content */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-600 dark:text-emerald-450 mb-6 shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>🟢 Available for Remote Full-Time Opportunities &amp; Freelance Projects</span>
          </motion.div>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400 mb-2 font-mono"
          >
            👋 Hi, I&apos;m
          </motion.p>

          {/* Large Name Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] mb-4 text-primary-text"
          >
            Faizan Shah
          </motion.h1>

          {/* Professional Titles */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl font-bold tracking-tight text-secondary-text mb-6 flex flex-wrap gap-y-1 items-center justify-center lg:justify-start"
          >
            <span className="text-primary-text font-black pr-2">
              Founder &amp; AI Engineer at{" "}
              <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
                CodeOrbit AI
              </span>
            </span>
            <span className="text-muted-text hidden md:inline pr-2">|</span>
            <span className="font-semibold text-secondary-text">
              AI &amp; Full-Stack Developer
            </span>
          </motion.h2>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm md:text-base text-secondary-text max-w-2xl font-normal leading-relaxed mb-10"
          >
            Building AI-powered software, scalable web applications, and intelligent automation systems for startups, businesses, and organizations worldwide.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <button
              onClick={() => handleScroll("#projects")}
              className="flex items-center justify-center gap-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 py-3.5 px-8 rounded-full transition-all duration-300 group shadow-[0_4px_20px_rgba(37,99,235,0.25)] active:scale-98"
            >
              View Projects
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </button>
            <a
              href="/resume.pdf"
              download="Faizan_Shah_Resume.pdf"
              className="flex items-center justify-center gap-2 text-sm font-semibold text-secondary-text hover:text-primary-text bg-muted hover:bg-muted/80 border border-border hover:border-border/80 py-3.5 px-8 rounded-full transition-all duration-300 shadow-sm active:scale-98"
            >
              <FileText className="w-4 h-4 text-blue-600 dark:text-sky-400" />
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Right column: Interactive Visual Dashboard */}
        <div className="lg:col-span-5 relative w-full h-[400px] md:h-[450px] flex items-center justify-center mt-8 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative w-full max-w-[420px] aspect-[4/5] glass-card rounded-2xl p-6 flex flex-col justify-between overflow-hidden group"
          >
            {/* Glossy overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-slate-950/5 dark:via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
            
            {/* Header: IDE mockup style */}
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <span className="text-[10px] tracking-wider text-muted-text font-mono">session_agent.json</span>
            </div>

            {/* Center: System Architecture simulation */}
            <div className="flex-1 py-6 flex flex-col justify-center gap-5 font-mono text-xs text-secondary-text">
              <div className="space-y-1.5">
                <span className="text-blue-600 dark:text-sky-400 font-semibold">$ node run-portfolio-agent.js</span>
                <p className="text-muted-text text-[10px]">Verifying environment checkups...</p>
              </div>

              <div className="glass-panel rounded-xl p-3.5 relative">
                <div className="flex items-start gap-3">
                  <Brain className="w-5 h-5 text-violet-500 dark:text-violet-405 shrink-0 animate-pulse" />
                  <div className="space-y-1">
                    <p className="font-bold text-primary-text text-[11px]">System Status: Ready</p>
                    <p className="text-[10px] text-muted-text leading-normal">
                      Full-Stack AI integration ready for deployment check.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[10px] text-muted-text font-medium">
                  <span>Code Architecture Quality</span>
                  <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
                    <Check className="w-3 h-3" /> Standard
                  </span>
                </div>
                <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[100%] rounded-full" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[10px] text-muted-text font-medium">
                  <span>AI Agent Automation Scope</span>
                  <span className="text-blue-600 dark:text-sky-400 flex items-center gap-0.5">
                    <Check className="w-3 h-3" /> Standard
                  </span>
                </div>
                <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden">
                  <div className="bg-blue-600 dark:bg-sky-400 h-full w-[100%] rounded-full" />
                </div>
              </div>
            </div>

            {/* Footer details */}
            <div className="border-t border-border pt-4 flex items-center justify-between text-[10px] text-muted-text font-mono">
              <div className="flex items-center gap-1">
                <Code className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" />
                <span>Next.js 15 + TS</span>
              </div>
              <span>UTF-8</span>
            </div>
          </motion.div>

          {/* Side Floating Tags */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-4 -left-6 md:-left-10 glass-panel rounded-xl px-4 py-2.5 flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-blue-600 dark:bg-sky-400 animate-ping" />
            <span className="text-[11px] font-mono font-bold text-secondary-text">RAG Pipelines</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-2 -right-4 md:-right-6 glass-panel rounded-xl px-4 py-2.5 flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-violet-600 dark:bg-violet-400 animate-ping" />
            <span className="text-[11px] font-mono font-bold text-secondary-text">AI Agents</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
