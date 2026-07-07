"use client";

import React from "react";
import { Award, Compass, Eye, Heart, Target, Zap } from "lucide-react";
import { motion } from "framer-motion";

const milestones = [
  {
    year: "2024 — Present",
    title: "Founder & Lead Engineer at CodeOrbit AI",
    desc: "Architecting bespoke AI integration layers, automating enterprise workflows, and delivering SaaS solutions to clients worldwide.",
  },
  {
    year: "2022 — 2024",
    title: "AI Integration & Full-Stack Developer",
    desc: "Pioneered RAG search architectures, automated operations using OpenAI APIs, and built high-performance Next.js systems.",
  },
  {
    year: "2020 — 2022",
    title: "Software Engineer",
    desc: "Developed modern user interfaces and responsive web applications using React, Node.js, and TypeScript, establishing solid engineering practices.",
  },
];

const values = [
  {
    icon: <Zap className="w-5 h-5 text-sky-400" />,
    title: "AI-First Engineering",
    desc: "Integrating state-of-the-art language models and automated agents to solve real-world efficiency challenges.",
  },
  {
    icon: <Award className="w-5 h-5 text-blue-400" />,
    title: "Technical Excellence",
    desc: "Writing type-safe, optimized, clean, and self-documenting code built to scale under production workloads.",
  },
  {
    icon: <Heart className="w-5 h-5 text-violet-400" />,
    title: "Absolute Integrity",
    desc: "Building long-term, transparent partnerships with clients by maintaining clear communication and strict deadline compliance.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-slate-950 overflow-hidden border-t border-white/5">
      {/* Background decoration */}
      <div className="absolute top-[30%] right-[-10%] w-[350px] md:w-[500px] h-[350px] md:h-[500px] rounded-full bg-sky-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center md:text-left max-w-2xl mb-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-3 font-mono">
            // Professional Background
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gradient-premium">
            Engineering the Future of the Intelligent Web
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Bio & Journey */}
          <div className="lg:col-span-7 space-y-8">
            <div className="prose prose-invert max-w-none text-slate-300 space-y-4">
              <p className="text-base leading-relaxed">
                I am Faizan Shah, an AI &amp; Full-Stack Developer dedicated to closing the gap between advanced artificial intelligence and scalable software systems. Operating under my brand, <span className="text-sky-400 font-medium">CodeOrbit AI</span>, I partner with startup founders, tech recruiters, and international brands to deploy premium digital products.
              </p>
              <p className="text-base leading-relaxed text-slate-400">
                My approach combines Apple-level aesthetic precision with the backend performance standards of companies like Stripe. I don&apos;t just build websites; I design responsive systems that automate manual human workflows, leverage advanced LLMs, and deliver immediate business metrics.
              </p>
            </div>

            {/* Stats Indicators */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="glass-panel rounded-xl p-4 border border-white/5 text-center">
                <span className="block text-2xl md:text-3xl font-black text-sky-400">25+</span>
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-mono">Completed Projects</span>
              </div>
              <div className="glass-panel rounded-xl p-4 border border-white/5 text-center">
                <span className="block text-2xl md:text-3xl font-black text-blue-400">99%</span>
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-mono">Client Retention</span>
              </div>
              <div className="glass-panel rounded-xl p-4 border border-white/5 text-center">
                <span className="block text-2xl md:text-3xl font-black text-violet-400">5+</span>
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-mono">Global Locations</span>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-6 pt-6">
              <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2 font-mono">
                <Compass className="w-4 h-4 text-sky-400" />
                Career Journey
              </h3>
              <div className="border-l border-white/5 ml-3 space-y-6">
                {milestones.map((item, idx) => (
                  <div key={idx} className="relative pl-6 group">
                    {/* Timeline dot */}
                    <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-slate-800 border border-white/10 group-hover:bg-sky-400 group-hover:border-sky-400/50 transition-colors duration-300" />
                    <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">
                      {item.year}
                    </span>
                    <h4 className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Mission, Vision, and Values */}
          <div className="lg:col-span-5 space-y-6">
            {/* Mission */}
            <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-3 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 blur-2xl rounded-full" />
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/20">
                  <Target className="w-5 h-5 text-sky-400" />
                </div>
                <h3 className="text-sm font-mono font-bold tracking-wider uppercase text-slate-200">
                  Our Mission
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-slate-400">
                To empower startups and growing businesses by building production-grade web systems that seamlessly embed AI, increasing operational capacity and client conversion rates.
              </p>
            </div>

            {/* Vision */}
            <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-3 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 blur-2xl rounded-full" />
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-violet-500/10 border border-violet-500/20">
                  <Eye className="w-5 h-5 text-violet-400" />
                </div>
                <h3 className="text-sm font-mono font-bold tracking-wider uppercase text-slate-200">
                  Our Vision
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-slate-400">
                To lead the software development paradigm transition, shifting from legacy web platforms into self-scaling, agent-driven architectures that operate autonomously.
              </p>
            </div>

            {/* Core Values Wrapper */}
            <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-5">
              <h3 className="text-sm font-mono font-bold tracking-wider uppercase text-slate-200 border-b border-white/5 pb-3">
                Core Operating Values
              </h3>
              <div className="space-y-4">
                {values.map((v, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <div className="mt-0.5">{v.icon}</div>
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-semibold text-slate-200">{v.title}</h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
