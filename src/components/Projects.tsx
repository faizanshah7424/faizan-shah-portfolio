"use client";

import React, { useState } from "react";
import { Github, ExternalLink, Activity, DollarSign, ShoppingBag, Globe, Cpu, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    id: "healthcare",
    title: "AI Healthcare Management System",
    desc: "A secure, HIPAA-compliant patient intake and diagnosis assistant platform designed for modern medical clinics.",
    features: [
      "AI-driven clinical summary extraction",
      "Semantic patient record lookup (RAG)",
      "Interactive doctor scheduling optimizer"
    ],
    tech: ["Next.js", "FastAPI", "Pinecone", "OpenAI API", "PostgreSQL"],
    live: "https://healthcare.codeorbit.ai",
    github: "https://github.com/Faizan-shah-portfolio/ai-healthcare-system",
    icon: <Activity className="w-5 h-5 text-emerald-400" />,
    color: "from-emerald-500/20 to-teal-500/10",
    mockType: "medical"
  },
  {
    id: "finance",
    title: "AI Finance Platform",
    desc: "An intelligent wealth management portal offering real-time portfolio forecasting and automated risk analysis.",
    features: [
      "Real-time market sentiment analysis",
      "Interactive transaction forecasting charts",
      "Auto-generated PDF financial reports"
    ],
    tech: ["React 19", "Node.js", "TypeScript", "Tailwind CSS", "Recharts"],
    live: "https://finance.codeorbit.ai",
    github: "https://github.com/Faizan-shah-portfolio/ai-finance-platform",
    icon: <DollarSign className="w-5 h-5 text-sky-400" />,
    color: "from-sky-500/20 to-blue-500/10",
    mockType: "finance"
  },
  {
    id: "clothing",
    title: "Baby Baba Clothing",
    desc: "A high-performance e-commerce store with AI sizing recommendations and a seamless Stripe checkout.",
    features: [
      "AI sizing advisor based on children stats",
      "Instant checkout via Stripe Elements",
      "Real-time dashboard for inventory management"
    ],
    tech: ["Next.js 15", "Supabase", "Stripe API", "Zustand", "Tailwind CSS"],
    live: "https://babybaba.codeorbit.ai",
    github: "https://github.com/Faizan-shah-portfolio/baby-baba-clothing",
    icon: <ShoppingBag className="w-5 h-5 text-violet-400" />,
    color: "from-violet-500/20 to-fuchsia-500/10",
    mockType: "clothing"
  },
  {
    id: "ngo",
    title: "Global NGO Donation Hub",
    desc: "A public-facing advocacy website for global humanitarian work featuring real-time program tracking and map views.",
    features: [
      "Interactive project map dashboard",
      "Transparent donation fund allocator metrics",
      "Automated PDF donor receipt generation"
    ],
    tech: ["TypeScript", "Next.js", "Tailwind CSS", "Express.js", "MongoDB"],
    live: "https://ngo.codeorbit.ai",
    github: "https://github.com/Faizan-shah-portfolio/ngo-website",
    icon: <Globe className="w-5 h-5 text-blue-400" />,
    color: "from-blue-500/20 to-indigo-500/10",
    mockType: "ngo"
  },
  {
    id: "electroplating",
    title: "Electroplating AI Employee System",
    desc: "An industrial IoT agent monitoring system that tracks tank quality and alerts engineers before defects occur.",
    features: [
      "Computer vision defect detector logs",
      "Real-time sensor threshold alert system",
      "Automated shift handoff logs generator"
    ],
    tech: ["Python", "FastAPI", "React", "Docker", "Tailwind CSS"],
    live: "https://electroplating.codeorbit.ai",
    github: "https://github.com/Faizan-shah-portfolio/electroplating-system",
    icon: <Cpu className="w-5 h-5 text-amber-400" />,
    color: "from-amber-500/20 to-orange-500/10",
    mockType: "industrial"
  }
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState(projects[0].id);

  const selectedProj = projects.find((p) => p.id === activeProject) || projects[0];

  // Renders the CSS mock representation of each project's UI
  const renderMockup = (type: string) => {
    switch (type) {
      case "medical":
        return (
          <div className="w-full h-full bg-slate-900/90 rounded-lg p-4 font-mono text-[10px] flex flex-col justify-between border border-emerald-500/20">
            <div className="flex items-center justify-between border-b border-white/5 pb-2 text-[8px] text-slate-500">
              <span>patient_intake_flow.exe</span>
              <span className="text-emerald-400">SECURE CONNECTED</span>
            </div>
            <div className="flex-1 py-4 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-slate-300 font-bold">Vitals Checkup: Patient #8902</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-slate-400 text-[9px]">
                <div className="bg-slate-950/50 p-2 rounded border border-white/5">
                  <p className="text-[8px] text-slate-500">Pulse Status</p>
                  <p className="text-slate-300">72 bpm (Normal)</p>
                </div>
                <div className="bg-slate-950/50 p-2 rounded border border-white/5">
                  <p className="text-[8px] text-slate-500">Diagnosis Confidence</p>
                  <p className="text-emerald-400">94.2% Match</p>
                </div>
              </div>
              <div className="bg-slate-950/60 p-2 rounded text-[8px] text-slate-500 leading-normal border border-white/5">
                <span className="text-sky-400">AI Medical Note:</span> Patient reports mild fatigue. Check thyroid and metabolic panel. Recommended referral to cardiology as precautionary measure.
              </div>
            </div>
            <div className="flex items-center justify-between text-[8px] text-slate-500 pt-2 border-t border-white/5">
              <span>Tokens: 1,489</span>
              <span>Latency: 420ms</span>
            </div>
          </div>
        );
      case "finance":
        return (
          <div className="w-full h-full bg-slate-900/90 rounded-lg p-4 font-mono text-[10px] flex flex-col justify-between border border-sky-500/20">
            <div className="flex items-center justify-between border-b border-white/5 pb-2 text-[8px] text-slate-500">
              <span>real_time_forecaster.py</span>
              <span className="text-sky-400">MODEL CONNECTED</span>
            </div>
            <div className="flex-1 py-4 flex flex-col justify-end gap-2">
              <div className="text-slate-300 font-bold">Growth Outlook 2026</div>
              <div className="flex items-end gap-1.5 h-16 pt-2">
                <div className="w-full bg-sky-500/20 h-[30%] rounded-t" />
                <div className="w-full bg-sky-500/40 h-[45%] rounded-t" />
                <div className="w-full bg-sky-500/60 h-[60%] rounded-t" />
                <div className="w-full bg-sky-500/80 h-[80%] rounded-t" />
                <div className="w-full bg-gradient-to-t from-blue-600 to-sky-400 h-full rounded-t relative">
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[7px] text-sky-400 font-black">+14.2%</span>
                </div>
              </div>
              <div className="flex justify-between text-[7px] text-slate-500">
                <span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span><span>Q5 (Est)</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[8px] text-slate-500 pt-2 border-t border-white/5">
              <span>Risk Metric: Low (0.12)</span>
              <span>Predictor: GPT-4o</span>
            </div>
          </div>
        );
      case "clothing":
        return (
          <div className="w-full h-full bg-slate-900/90 rounded-lg p-4 font-mono text-[10px] flex flex-col justify-between border border-violet-500/20">
            <div className="flex items-center justify-between border-b border-white/5 pb-2 text-[8px] text-slate-500">
              <span>checkout_gateway_stripe</span>
              <span className="text-violet-400">READY</span>
            </div>
            <div className="flex-1 py-3 space-y-2">
              <div className="bg-slate-950/60 p-2.5 rounded border border-white/5 flex items-center justify-between">
                <div>
                  <p className="text-[9px] text-slate-300 font-bold">Kids Smart Blazer</p>
                  <p className="text-[8px] text-slate-500">Size: 4-5 Years (AI Advised)</p>
                </div>
                <span className="text-slate-300 font-bold">$49.00</span>
              </div>
              <div className="bg-slate-950/60 p-2 rounded text-[8px] text-slate-500 border border-white/5 flex justify-between items-center">
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-violet-400" />Stripe Checkout</span>
                <span className="text-violet-400">Success</span>
              </div>
            </div>
            <div className="bg-gradient-to-r from-violet-600 to-fuchsia-500 text-center py-1.5 rounded text-[8px] font-bold text-white uppercase tracking-wider">
              Secure Stripe Payment Completed
            </div>
          </div>
        );
      case "ngo":
        return (
          <div className="w-full h-full bg-slate-900/90 rounded-lg p-4 font-mono text-[10px] flex flex-col justify-between border border-blue-500/20">
            <div className="flex items-center justify-between border-b border-white/5 pb-2 text-[8px] text-slate-500">
              <span>ngo_allocation_map.ts</span>
              <span className="text-blue-400">MAP STABLE</span>
            </div>
            <div className="flex-1 py-3 flex flex-col justify-between">
              <div className="space-y-1">
                <p className="text-slate-300 font-bold">Active Deliveries Grid</p>
                <p className="text-[8px] text-slate-500">Tracking water filtration systems</p>
              </div>
              <div className="bg-slate-950/50 p-2 rounded border border-white/5 text-[8px] space-y-1 text-slate-400">
                <div className="flex justify-between"><span>Location: Kenya #1</span><span className="text-blue-400">Delivered</span></div>
                <div className="flex justify-between"><span>Location: Pakistan #3</span><span className="text-yellow-400">In Transit</span></div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[8px] text-slate-500 pt-2 border-t border-white/5">
              <span>Total Donated: $148K</span>
              <span>Efficiency: 92%</span>
            </div>
          </div>
        );
      case "industrial":
        return (
          <div className="w-full h-full bg-slate-900/90 rounded-lg p-4 font-mono text-[10px] flex flex-col justify-between border border-amber-500/20">
            <div className="flex items-center justify-between border-b border-white/5 pb-2 text-[8px] text-slate-500">
              <span>sensor_tank_watcher.py</span>
              <span className="text-amber-400">MONITORING</span>
            </div>
            <div className="flex-1 py-3 space-y-2">
              <div className="bg-slate-950/60 p-2 rounded border border-white/5 flex items-center justify-between">
                <span className="text-slate-300">Tank 1 Temp</span>
                <span className="text-slate-300">54.2°C</span>
              </div>
              <div className="bg-slate-950/60 p-2 rounded border border-white/5 flex items-center justify-between">
                <span className="text-slate-300">Defect Detection Feed</span>
                <span className="text-emerald-400 font-bold">0 DEFECTS</span>
              </div>
              <div className="bg-amber-500/10 border border-amber-500/20 p-1.5 rounded text-[8px] text-amber-300 leading-normal flex items-start gap-1">
                <span className="font-bold">AGENT ALERT:</span> Tank 3 pH level dropping. Schedule automatic chemical counter-balance in 5 mins.
              </div>
            </div>
            <div className="flex items-center justify-between text-[8px] text-slate-500 pt-2 border-t border-white/5">
              <span>CPU Temp: 42°C</span>
              <span>Uptime: 284h</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="relative py-28 bg-slate-950 border-t border-white/5">
      {/* Background Radial Glow */}
      <div className="absolute top-[20%] right-[-5%] w-[450px] h-[450px] rounded-full bg-sky-600/5 blur-[125px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 font-mono">
            // Featured Work
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-gradient-premium">
            Production-Grade Case Studies
          </h2>
          <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto">
            A review of complex systems designed, built, and optimized. From AI diagnosis tools to automated e-commerce.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Project List (Left Sidebar selector) */}
          <div className="lg:col-span-4 space-y-3">
            {projects.map((proj) => (
              <button
                key={proj.id}
                onClick={() => setActiveProject(proj.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 ${
                  activeProject === proj.id
                    ? "bg-slate-900/80 border-sky-500/30 text-white shadow-lg"
                    : "bg-transparent border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/30"
                }`}
              >
                <div className={`p-2.5 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center ${
                  activeProject === proj.id ? "text-sky-400" : "text-slate-500"
                }`}>
                  {proj.icon}
                </div>
                <div>
                  <h4 className="text-xs font-bold font-mono uppercase tracking-wider">
                    {proj.title}
                  </h4>
                  <p className="text-[10px] text-slate-500 mt-0.5 truncate max-w-[200px]">
                    {proj.desc}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Active Project Card Details */}
          <div className="lg:col-span-8">
            <motion.div
              key={selectedProj.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="glass-card rounded-2xl p-6 md:p-8 border border-white/5 grid grid-cols-1 md:grid-cols-12 gap-8 relative overflow-hidden"
            >
              {/* Subtle back gradient */}
              <div className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br ${selectedProj.color} blur-[100px] rounded-full pointer-events-none`} />

              {/* Left Side: Tech details */}
              <div className="md:col-span-7 flex flex-col justify-between space-y-6 relative z-10">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-sky-400">
                    {selectedProj.icon}
                    <span>CASE STUDY</span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-black text-slate-100">
                    {selectedProj.title}
                  </h3>

                  <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                    {selectedProj.desc}
                  </p>

                  {/* Bullet features */}
                  <div className="space-y-2 pt-2">
                    {selectedProj.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-300 leading-normal">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Badges & Action Buttons */}
                <div className="space-y-4">
                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProj.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[9px] font-mono font-medium text-slate-400 bg-slate-900 border border-white/5 px-2.5 py-1 rounded-md"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={selectedProj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-bold text-slate-950 bg-white hover:bg-slate-200 px-4 py-2.5 rounded-full transition-colors active:scale-98"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live Demo
                    </a>
                    <a
                      href={selectedProj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-bold text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 border border-white/10 px-4 py-2.5 rounded-full transition-colors active:scale-98"
                    >
                      <Github className="w-3.5 h-3.5" />
                      Source Code
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Side: Interactive Mock Screen */}
              <div className="md:col-span-5 relative flex items-center justify-center min-h-[220px] md:min-h-auto z-10 bg-slate-950/40 rounded-xl border border-white/5 p-3">
                {renderMockup(selectedProj.mockType)}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
