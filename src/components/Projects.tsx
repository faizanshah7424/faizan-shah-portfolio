"use client";

import React, { useState } from "react";
import { Github, ExternalLink, Activity, DollarSign, Globe, CheckCircle, Info, Database, BarChart3, AlertTriangle, Target } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    id: "ngo",
    title: "NGO Management Website",
    category: "web",
    desc: "Designed and developed a responsive NGO management website featuring a modern UI, optimized performance, and deployment on Vercel.",
    problem: "Non-profit organizations struggle to display program allocations and donor transparency efficiently, leading to drop-offs in donor conversion rates.",
    solution: "I built a responsive, high-performance website with dynamic program allocation tracking and custom visual reporting sections.",
    architecture: "CSR structure routed via Next.js App Router, caching static resources at edge nodes to speed up load cycles.",
    challenges: "I resolved cross-device layout shift and image rendering speeds for low-end mobile devices in remote regions by introducing advanced image compression pipelines.",
    businessValue: "Lifted direct landing page engagement rates and improved donation reporting transparency.",
    features: [
      "Modern visual reporting metrics",
      "Highly responsive mobile layout",
      "Vercel CDN deployment for fast loading speed"
    ],
    tech: ["React", "Next.js", "Tailwind CSS", "Vercel"],
    live: "https://wcwa-ngo-519o.vercel.app",
    github: "https://github.com/faizanshah7424", // main profile as fallback
    icon: <Globe className="w-5 h-5 text-blue-500" />,
    color: "from-blue-500/20 to-indigo-500/10",
    mockType: "ngo",
    githubLabel: "View Repository"
  },
  {
    id: "employee",
    title: "AI Employee Management Platform",
    category: "ai",
    desc: "Built an AI-powered employee management platform with workflow automation, responsive dashboards, and intelligent business features.",
    problem: "Operations managers experience difficulty coordinating shifts and monitoring logs in real time, creating defect backlogs in chemical tank operations.",
    solution: "I engineered a centralized manager portal equipped with LLM anomaly flag triggers, task logs, and alert panels.",
    architecture: "Next.js frontend connecting to a FastAPI server with WebSocket logging streams and vector warning flags.",
    challenges: "I resolved sensor data synchronization issues and logging delays by establishing a robust WebSocket pooling middleware at the gateway layer.",
    businessValue: "Reduced schedule coordination time by 80% and minimized manufacturing defect alert delays.",
    features: [
      "AI shift scheduling assistant",
      "Intelligent operations logs visualizer",
      "Real-time task tracking automation"
    ],
    tech: ["Next.js", "FastAPI", "TypeScript", "Python", "OpenAI API"],
    live: "https://electroplating-ai-employee.vercel.app",
    github: null, // proprietary client code
    icon: <Activity className="w-5 h-5 text-emerald-500" />,
    color: "from-emerald-500/20 to-teal-500/10",
    mockType: "industrial",
    githubLabel: "Client Codebase (NDA)"
  },
  {
    id: "finance",
    title: "AI Finance & Accounting Application",
    category: "ai",
    desc: "Developed an AI-powered accounting application with intelligent finance dashboards, AI assistance, and modern user experience.",
    problem: "Business owners and accountants spend hours manually checking tax compliance rules and plotting financial forecasting arrays.",
    solution: "I designed a complete accounting hub equipped with a GPT-powered compliance auditor and real-time forecast graphs.",
    architecture: "SPA structure calling Next.js Server Actions to audit financial statements and stream charting vectors.",
    challenges: "I resolved sub-second chart rendering state changes and race conditions during high-volume array changes by introducing state debounces.",
    businessValue: "Automated up to 85% of standard compliance checkups and minimized manual spreadsheet errors.",
    features: [
      "AI-powered general ledger auditor",
      "Predictive financial charts via Recharts",
      "Real-time balance sheet projections"
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "OpenAI API", "Recharts"],
    live: "https://ai-finance-accounting-app.vercel.app",
    github: null, // proprietary client code
    icon: <DollarSign className="w-5 h-5 text-sky-500" />,
    color: "from-sky-500/20 to-blue-500/10",
    mockType: "finance",
    githubLabel: "Client Codebase (NDA)"
  }
];

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "ai" | "web">("all");
  const [activeProject, setActiveProject] = useState(projects[0].id);
  const [activeTab, setActiveTab] = useState<"overview" | "casestudy" | "architecture">("overview");

  const filteredProjects = projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  const displayedProject = filteredProjects.find((p) => p.id === activeProject) || filteredProjects[0] || projects[0];

  const renderMockup = (type: string) => {
    switch (type) {
      case "ngo":
        return (
          <div className="w-full h-full bg-slate-900/90 rounded-lg p-4 font-mono text-[10px] flex flex-col justify-between border border-blue-500/20 shadow-inner">
            <div className="flex items-center justify-between border-b border-white/5 pb-2 text-[8px] text-slate-500">
              <span>ngo_transparency_tracker.ts</span>
              <span className="text-blue-455 font-bold">STABLE</span>
            </div>
            <div className="flex-1 py-3 flex flex-col justify-between">
              <div className="space-y-1">
                <p className="text-slate-300 font-bold">Fund Allocation Grid</p>
                <p className="text-[8px] text-slate-500">Real-time donation usage</p>
              </div>
              <div className="bg-slate-950/50 p-2 rounded border border-white/5 text-[8px] space-y-1 text-slate-400">
                <div className="flex justify-between"><span>Education Program</span><span className="text-blue-400 font-semibold">45%</span></div>
                <div className="flex justify-between"><span>Water Projects</span><span className="text-emerald-400 font-semibold">35%</span></div>
                <div className="flex justify-between"><span>Admin Expenses</span><span className="text-slate-550 font-semibold">20%</span></div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[8px] text-slate-500 pt-2 border-t border-white/5">
              <span>Lighthouse Score: 100</span>
              <span>Host: Vercel Edge</span>
            </div>
          </div>
        );
      case "industrial":
        return (
          <div className="w-full h-full bg-slate-900/90 rounded-lg p-4 font-mono text-[10px] flex flex-col justify-between border border-emerald-500/20 shadow-inner">
            <div className="flex items-center justify-between border-b border-white/5 pb-2 text-[8px] text-slate-500">
              <span>operations_anomaly_detector.py</span>
              <span className="text-emerald-450 font-bold">MONITORING</span>
            </div>
            <div className="flex-1 py-3 space-y-2">
              <div className="bg-slate-950/60 p-2 rounded border border-white/5 flex items-center justify-between">
                <span className="text-slate-300">Shift Coverage</span>
                <span className="text-emerald-400 font-bold">100% Scheduled</span>
              </div>
              <div className="bg-slate-950/60 p-2 rounded border border-white/5 flex items-center justify-between">
                <span className="text-slate-300">Defect Anomaly Feeds</span>
                <span className="text-emerald-450 font-bold">0 ALERTS</span>
              </div>
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-1.5 rounded text-[8px] text-emerald-300 leading-normal flex items-start gap-1">
                <span className="font-bold">AI ASSISTANT:</span> Sensor logs processed. Defect flags remaining silent. Shift transition safe.
              </div>
            </div>
            <div className="flex items-center justify-between text-[8px] text-slate-500 pt-2 border-t border-white/5">
              <span>Uptime: 482h</span>
              <span>Orchestrator: FastAPI</span>
            </div>
          </div>
        );
      case "finance":
        return (
          <div className="w-full h-full bg-slate-900/90 rounded-lg p-4 font-mono text-[10px] flex flex-col justify-between border border-sky-500/20 shadow-inner">
            <div className="flex items-center justify-between border-b border-white/5 pb-2 text-[8px] text-slate-500">
              <span>compliance_auditor.py</span>
              <span className="text-sky-450 font-bold">STABLE</span>
            </div>
            <div className="flex-1 py-4 flex flex-col justify-end gap-2">
              <div className="text-slate-350 font-bold">Forecasting Models</div>
              <div className="flex items-end gap-1.5 h-16 pt-2">
                <div className="w-full bg-sky-500/20 h-[30%] rounded-t" />
                <div className="w-full bg-sky-500/40 h-[45%] rounded-t" />
                <div className="w-full bg-sky-500/60 h-[60%] rounded-t" />
                <div className="w-full bg-gradient-to-t from-blue-600 to-sky-400 h-full rounded-t relative">
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[7px] text-sky-450 font-black">+14.2%</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[8px] text-slate-500 pt-2 border-t border-white/5">
              <span>Audit Check: Pass</span>
              <span>Predictor: GPT-4o</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="relative py-28 bg-background transition-colors duration-300 border-t border-border">
      {/* Background Radial Glow */}
      <div className="absolute top-[20%] right-[-5%] w-[450px] h-[450px] rounded-full bg-blue-600/5 blur-[125px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400 font-mono">
            // My Case Studies
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-primary-text">
            Case Studies &amp; Architectures
          </h2>
          <p className="text-sm md:text-base text-muted-text max-w-xl mx-auto">
            Deep dives into complex digital products I built, showing code structure, challenges solved, and tangible business metrics.
          </p>
        </div>

        {/* Project Filters */}
        <div className="flex items-center justify-center gap-2 mb-12">
          <button
            onClick={() => { setFilter("all"); setActiveProject(projects[0].id); }}
            className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${
              filter === "all"
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-muted text-secondary-text border-border hover:text-primary-text"
            }`}
          >
            All Work
          </button>
          <button
            onClick={() => { setFilter("ai"); const first = projects.find(p=>p.category==='ai'); if(first) setActiveProject(first.id); }}
            className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${
              filter === "ai"
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-muted text-secondary-text border-border hover:text-primary-text"
            }`}
          >
            AI &amp; Automation
          </button>
          <button
            onClick={() => { setFilter("web"); const first = projects.find(p=>p.category==='web'); if(first) setActiveProject(first.id); }}
            className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${
              filter === "web"
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-muted text-secondary-text border-border hover:text-primary-text"
            }`}
          >
            Full-Stack Web
          </button>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Project List (Left Sidebar selector) */}
          <div className="lg:col-span-4 space-y-3">
            {filteredProjects.map((proj) => (
              <button
                key={proj.id}
                onClick={() => { setActiveProject(proj.id); setActiveTab("overview"); }}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 ${
                  activeProject === proj.id
                    ? "bg-muted border-primary/20 text-primary-text shadow-sm"
                    : "bg-transparent border-transparent text-secondary-text hover:text-primary-text hover:bg-muted/30"
                }`}
              >
                <div className={`p-2.5 rounded-lg bg-card border border-border flex items-center justify-center ${
                  activeProject === proj.id ? "text-blue-600 dark:text-sky-400" : "text-muted-text"
                }`}>
                  {proj.icon}
                </div>
                <div className="truncate">
                  <h4 className="text-xs font-bold font-mono uppercase tracking-wider">
                    {proj.title}
                  </h4>
                  <p className="text-[10px] text-muted-text mt-0.5 truncate max-w-[200px]">
                    {proj.desc}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Active Project Card Details */}
          <div className="lg:col-span-8">
            <motion.div
              key={displayedProject.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="glass-card rounded-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 relative overflow-hidden"
            >
              {/* Subtle back gradient */}
              <div className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br ${displayedProject.color} blur-[100px] rounded-full pointer-events-none`} />

              {/* Left Side: Tech details */}
              <div className="md:col-span-7 flex flex-col justify-between space-y-6 relative z-10">
                <div className="space-y-4">
                  {/* Category breadcrumb */}
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-blue-600 dark:text-sky-400">
                    {displayedProject.icon}
                    <span className="uppercase">CASE STUDY — {displayedProject.category}</span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-black text-primary-text">
                    {displayedProject.title}
                  </h3>

                  {/* Tabs Selector for Case Study details */}
                  <div className="flex border-b border-border text-[10px] font-mono mb-4">
                    <button
                      onClick={() => setActiveTab("overview")}
                      className={`pb-2 pr-4 font-bold border-b-2 transition-colors ${activeTab === "overview" ? "border-primary text-primary dark:border-sky-400 dark:text-sky-400" : "border-transparent text-secondary-text hover:text-primary-text"}`}
                    >
                      Overview
                    </button>
                    <button
                      onClick={() => setActiveTab("casestudy")}
                      className={`pb-2 px-4 font-bold border-b-2 transition-colors ${activeTab === "casestudy" ? "border-primary text-primary dark:border-sky-400 dark:text-sky-400" : "border-transparent text-secondary-text hover:text-primary-text"}`}
                    >
                      Case Study
                    </button>
                    <button
                      onClick={() => setActiveTab("architecture")}
                      className={`pb-2 px-4 font-bold border-b-2 transition-colors ${activeTab === "architecture" ? "border-primary text-primary dark:border-sky-400 dark:text-sky-400" : "border-transparent text-secondary-text hover:text-primary-text"}`}
                    >
                      Architecture
                    </button>
                  </div>

                  {/* Tabs Content */}
                  <div className="min-h-[170px]">
                    {activeTab === "overview" && (
                      <div className="space-y-4">
                        <p className="text-xs md:text-sm text-secondary-text leading-relaxed font-normal">
                          {displayedProject.desc}
                        </p>
                        <div className="space-y-2">
                          <h4 className="text-[10px] font-mono uppercase tracking-widest text-muted-text font-bold flex items-center gap-1">
                            <Info className="w-3.5 h-3.5" /> Key Features
                          </h4>
                          <div className="space-y-1">
                            {displayedProject.features.map((feat, idx) => (
                              <div key={idx} className="flex items-start gap-2">
                                <CheckCircle className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400 shrink-0 mt-0.5" />
                                <span className="text-xs text-secondary-text leading-normal">{feat}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === "casestudy" && (
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <h4 className="text-[10px] font-mono uppercase tracking-widest text-red-500 font-bold flex items-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5" /> The Problem
                          </h4>
                          <p className="text-xs text-secondary-text leading-relaxed">
                            {displayedProject.problem}
                          </p>
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-[10px] font-mono uppercase tracking-widest text-emerald-500 font-bold flex items-center gap-1">
                            <Target className="w-3.5 h-3.5" /> My Solution
                          </h4>
                          <p className="text-xs text-secondary-text leading-relaxed">
                            {displayedProject.solution}
                            <br />
                            <span className="block mt-1.5 text-muted-text font-mono text-[9px] leading-normal">
                              Challenge Solved: {displayedProject.challenges}
                            </span>
                          </p>
                        </div>
                      </div>
                    )}

                    {activeTab === "architecture" && (
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <h4 className="text-[10px] font-mono uppercase tracking-widest text-blue-600 dark:text-sky-400 font-bold flex items-center gap-1">
                            <Database className="w-3.5 h-3.5" /> Architecture
                          </h4>
                          <p className="text-xs text-secondary-text leading-relaxed">
                            {displayedProject.architecture}
                          </p>
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-[10px] font-mono uppercase tracking-widest text-violet-650 dark:text-violet-400 font-bold flex items-center gap-1">
                            <BarChart3 className="w-3.5 h-3.5" /> Factual Business Value
                          </h4>
                          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold leading-relaxed">
                            {displayedProject.businessValue}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Tech Badges & Action Buttons */}
                <div className="space-y-4 pt-2">
                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {displayedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[9px] font-mono font-medium text-secondary-text bg-muted border border-border px-2.5 py-1 rounded-md"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={displayedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 px-4 py-2.5 rounded-full transition-colors active:scale-98 shadow-sm"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live Demo
                    </a>
                    
                    {displayedProject.github ? (
                      <a
                        href={displayedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-bold text-secondary-text hover:text-primary-text bg-muted hover:bg-muted/80 border border-border px-4 py-2.5 rounded-full transition-colors active:scale-98"
                      >
                        <Github className="w-3.5 h-3.5" />
                        {displayedProject.githubLabel}
                      </a>
                    ) : (
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-text bg-muted/30 border border-border px-4 py-2.5 rounded-full select-none cursor-not-allowed">
                        <Github className="w-3.5 h-3.5 opacity-40" />
                        {displayedProject.githubLabel}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Side: Interactive Mock Screen */}
              <div className="md:col-span-5 relative flex items-center justify-center min-h-[220px] md:min-h-auto z-10 bg-slate-950 rounded-xl border border-border p-3">
                {renderMockup(displayedProject.mockType)}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
