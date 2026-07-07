"use client";

import React from "react";
import { 
  Compass, 
  Eye, 
  Target, 
  BookOpen, 
  Layers, 
  Sparkles, 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  CheckCircle2 
} from "lucide-react";
import { motion } from "framer-motion";

const milestones = [
  {
    year: "2024 — Present",
    title: "Lead Engineer & Founder at CodeOrbit AI",
    desc: "I architect custom AI integration layers, automate backend business workflows, and deliver end-to-end SaaS applications for startup founders and tech leaders.",
  },
  {
    year: "2022 — 2024",
    title: "AI Integration & Full-Stack Developer",
    desc: "I built RAG-based search indices, automated manual operations using OpenAI / Anthropic APIs, and engineered high-performance frontend interfaces in Next.js.",
  },
  {
    year: "2020 — 2022",
    title: "Software Engineer",
    desc: "I developed responsive user interfaces, integrated third-party REST APIs, and established solid typescript patterns in full-stack applications.",
  },
];

const values = [
  {
    icon: <BookOpen className="w-5 h-5 text-blue-600 dark:text-sky-400" />,
    title: "Continuous Learning",
    desc: "Staying at the forefront of emerging AI research, LLMs, agentic workflows, and modern software engineering patterns.",
  },
  {
    icon: <Layers className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    title: "Clean Architecture",
    desc: "Structuring codebases to be modular, typed, and well-documented so that systems scale smoothly without accruing technical debt.",
  },
  {
    icon: <Compass className="w-5 h-5 text-violet-600 dark:text-violet-400" />,
    title: "Problem Solving",
    desc: "Deconstructing complex workflow bottlenecks and translating them into direct technological solutions.",
  },
  {
    icon: <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-450" />,
    title: "Innovation",
    desc: "Leveraging cognitive agent systems, vector indexing, and generative models to upgrade legacy business logic.",
  },
  {
    icon: <TrendingUp className="w-5 h-5 text-rose-500 dark:text-rose-400" />,
    title: "Business Impact",
    desc: "Aligning technical sprints directly with operational growth, user conversions, and bottom-line efficiency.",
  },
  {
    icon: <Users className="w-5 h-5 text-blue-600 dark:text-sky-400" />,
    title: "Long-Term Relationships",
    desc: "Serving as a trusted technical partner from initial discovery call through post-launch scaling and maintenance.",
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    title: "Quality First",
    desc: "Executing rigorous type safety, error boundaries, performance budgets, and interface audits on every release.",
  },
  {
    icon: <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
    title: "Client Success",
    desc: "Empowering founders and managers with clear, responsive communication, transparent progress, and fully documented handoffs.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-background transition-colors duration-300 border-t border-border">
      {/* Background decoration */}
      <div className="absolute top-[30%] right-[-10%] w-[350px] md:w-[500px] h-[350px] md:h-[500px] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center md:text-left max-w-2xl mb-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400 mb-3 font-mono">
            // Professional Biography
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary-text">
            Intelligent Software Designed to Solve Business Problems
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Bio & Journey */}
          <div className="lg:col-span-7 space-y-8">
            <div className="max-w-none text-secondary-text space-y-6">
              <p className="text-base leading-relaxed font-semibold text-primary-text">
                I help startups, businesses, hospitals, and organizations transform ideas into intelligent digital products using Artificial Intelligence, Full-Stack Development, and Automation.
              </p>
              <p className="text-sm leading-relaxed font-normal">
                My name is Faizan Shah. I am the Founder &amp; AI Engineer at <span className="text-blue-600 dark:text-sky-400 font-semibold">CodeOrbit AI</span>. I specialize in building custom Artificial Intelligence layers, full-stack applications, and backend automation pipelines designed to address complex operational challenges.
              </p>
              <p className="text-sm leading-relaxed text-muted-text font-normal">
                I focus on clean architecture, scalable systems, and exceptional user experiences. By continuously adopting emerging AI models and modern software engineering practices, I deliver secure, reliable digital solutions that turn business requirements into production-ready platforms.
              </p>
            </div>

            {/* Factual Stats Indicators */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="glass-panel rounded-xl p-4 text-center">
                <span className="block text-2xl md:text-3xl font-black text-blue-600 dark:text-sky-400">4+</span>
                <span className="text-[10px] uppercase tracking-wider text-muted-text font-mono">Years Experience</span>
              </div>
              <div className="glass-panel rounded-xl p-4 text-center">
                <span className="block text-2xl md:text-3xl font-black text-blue-600 dark:text-blue-400">15+</span>
                <span className="text-[10px] uppercase tracking-wider text-muted-text font-mono">Projects Shipped</span>
              </div>
              <div className="glass-panel rounded-xl p-4 text-center">
                <span className="block text-2xl md:text-3xl font-black text-violet-600 dark:text-violet-400">5+</span>
                <span className="text-[10px] uppercase tracking-wider text-muted-text font-mono">AI Integrations</span>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-6 pt-6">
              <h3 className="text-lg font-bold text-primary-text flex items-center gap-2 font-mono">
                <Compass className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                My Career Journey
              </h3>
              <div className="border-l border-border ml-3 space-y-6">
                {milestones.map((item, idx) => (
                  <div key={idx} className="relative pl-6 group">
                    {/* Timeline dot */}
                    <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-muted border border-border group-hover:bg-blue-600 dark:group-hover:bg-sky-400 group-hover:border-blue-500 dark:group-hover:border-sky-400/50 transition-colors duration-300" />
                    <span className="block text-[10px] font-mono text-muted-text uppercase tracking-widest mb-1">
                      {item.year}
                    </span>
                    <h4 className="text-sm font-semibold text-primary-text group-hover:text-blue-600 dark:group-hover:text-white transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-muted-text mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Mission, Vision, and Values */}
          <div className="lg:col-span-5 space-y-6">
            {/* Mission */}
            <div className="glass-card rounded-2xl p-6 space-y-3 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-2xl rounded-full" />
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <Target className="w-5 h-5 text-blue-600 dark:text-sky-400" />
                </div>
                <h3 className="text-sm font-mono font-bold tracking-wider uppercase text-secondary-text">
                  My Mission
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-secondary-text">
                My mission is to build intelligent software that empowers businesses through Artificial Intelligence, automation, and modern web technologies while delivering scalable, reliable, and user-focused digital solutions.
              </p>
            </div>

            {/* Vision */}
            <div className="glass-card rounded-2xl p-6 space-y-3 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 blur-2xl rounded-full" />
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-violet-500/10 border border-violet-500/20">
                  <Eye className="w-5 h-5 text-violet-650 dark:text-violet-400" />
                </div>
                <h3 className="text-sm font-mono font-bold tracking-wider uppercase text-secondary-text">
                  My Vision
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-secondary-text">
                I strive to lead the shift toward cognitive agent systems, upgrading static web forms into predictive pipelines that complete complex manual backend operations autonomously.
              </p>
            </div>

            {/* Core Values Wrapper */}
            <div className="glass-panel rounded-2xl p-6 space-y-5">
              <h3 className="text-sm font-mono font-bold tracking-wider uppercase text-secondary-text border-b border-border pb-3">
                Professional Values
              </h3>
              <div className="space-y-4">
                {values.map((v, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <div className="mt-0.5">{v.icon}</div>
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-semibold text-primary-text">{v.title}</h4>
                      <p className="text-[11px] text-secondary-text leading-relaxed">{v.desc}</p>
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
