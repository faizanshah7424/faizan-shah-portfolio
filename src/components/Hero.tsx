"use client";

import React from "react";
import { ArrowDown, Code, Brain, Sparkles, FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const handleScroll = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-slate-950">
      {/* Background Radial Glow */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[20%] left-[10%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-blue-600/10 blur-[100px] md:blur-[160px] animate-pulse-glow" />
        <div className="absolute bottom-[20%] right-[10%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-violet-600/10 blur-[100px] md:blur-[160px] animate-pulse-glow" style={{ animationDelay: "-4s" }} />
      </div>

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.12),rgba(255,255,255,0))] pointer-events-none z-0" />
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h20v20H0V0zm20 20h20v20H20V20z' fill='%23fff' fill-opacity='.1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
        {/* Left column: Text Content */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Tag / Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-sky-400 mb-6 shadow-[0_0_20px_rgba(56,189,248,0.05)]"
          >
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "8s" }} />
            <span>CodeOrbit AI</span>
          </motion.div>

          {/* Large Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 text-gradient-premium"
          >
            Hi, I&apos;m <span className="text-gradient-blue font-black">Faizan Shah</span>
            <br />
            <span className="text-slate-300 font-semibold text-2xl sm:text-3xl md:text-4xl block mt-3">
              AI &amp; Full-Stack Developer
            </span>
          </motion.h1>

          {/* Tagline & Short Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg md:text-xl text-slate-300 max-w-2xl font-light leading-relaxed mb-4"
          >
            Building Intelligent Web Applications with AI.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-sm md:text-base text-slate-400 max-w-xl font-normal leading-relaxed mb-10"
          >
            I engineer production-grade AI-powered applications, scalable web platforms, automation workflows, and modern SaaS products using Next.js, React, TypeScript, Python, Node.js, and OpenAI APIs.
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
              className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-950 bg-slate-50 hover:bg-slate-200 py-3.5 px-8 rounded-full transition-all duration-300 group shadow-[0_4px_30px_rgba(255,255,255,0.05)] hover:shadow-[0_4px_30px_rgba(255,255,255,0.15)] active:scale-98"
            >
              View Projects
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </button>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleScroll("#contact");
              }}
              className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-white/20 py-3.5 px-8 rounded-full transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_4px_30px_rgba(0,0,0,0.5)] active:scale-98"
            >
              <FileText className="w-4 h-4 text-sky-400" />
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Right column: Premium Visual Dashboard */}
        <div className="lg:col-span-5 relative w-full h-[400px] md:h-[450px] flex items-center justify-center mt-8 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative w-full max-w-[420px] aspect-[4/5] glass-card rounded-2xl p-6 shadow-2xl flex flex-col justify-between overflow-hidden group"
          >
            {/* Glossy overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
            
            {/* Header: IDE mockup style */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <span className="text-[10px] tracking-wider text-slate-500 font-mono">agent_session.json</span>
            </div>

            {/* Center: System Architecture simulation */}
            <div className="flex-1 py-6 flex flex-col justify-center gap-6 font-mono text-xs text-slate-400">
              <div className="space-y-2">
                <span className="text-sky-400">$ node codeorbit-agent.js</span>
                <p className="text-slate-500">Initializing advanced intelligence loop...</p>
              </div>

              <div className="glass-panel rounded-xl p-4 border border-white/5 bg-slate-950/40 relative">
                <div className="flex items-start gap-3">
                  <Brain className="w-5 h-5 text-violet-400 shrink-0 animate-pulse" />
                  <div className="space-y-1">
                    <p className="font-semibold text-slate-200 text-[11px]">System Status: Online</p>
                    <p className="text-[10px] text-slate-400">OpenAI GPT-4o Agent listening for active workflow triggers.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[10px]">
                  <span>TypeScript Router</span>
                  <span className="text-emerald-400">99.8%</span>
                </div>
                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full w-[99.8%] rounded-full" />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[10px]">
                  <span>Automation Agents</span>
                  <span className="text-sky-400">98.5%</span>
                </div>
                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                  <div className="bg-sky-400 h-full w-[98.5%] rounded-full" />
                </div>
              </div>
            </div>

            {/* Footer details */}
            <div className="border-t border-white/5 pt-4 flex items-center justify-between text-[10px] text-slate-500 font-mono">
              <div className="flex items-center gap-1">
                <Code className="w-3.5 h-3.5 text-sky-400" />
                <span>Next.js 15 + TS</span>
              </div>
              <span>UTF-8</span>
            </div>
          </motion.div>

          {/* Side Floating Tags */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-4 -left-6 md:-left-12 glass-panel border border-white/10 rounded-xl px-4 py-2.5 flex items-center gap-2 shadow-xl"
          >
            <div className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
            <span className="text-[11px] font-mono font-medium text-slate-300">RAG Pipelines</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-2 -right-4 md:-right-8 glass-panel border border-white/10 rounded-xl px-4 py-2.5 flex items-center gap-2 shadow-xl"
          >
            <div className="w-2 h-2 rounded-full bg-violet-400 animate-ping" />
            <span className="text-[11px] font-mono font-medium text-slate-300">LLM Orchestration</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
