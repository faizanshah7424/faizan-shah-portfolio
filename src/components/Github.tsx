"use client";

import React, { useState } from "react";
import { GitFork, Star, GitCommit, GitPullRequest, Code, FolderOpen } from "lucide-react";
import { motion } from "framer-motion";

const pinnedRepos = [
  {
    name: "ai-agent-sandbox",
    desc: "An orchestration sandbox to build and test autonomous web scraper agents and browser loops.",
    lang: "TypeScript",
    color: "bg-sky-400",
    stars: 184,
    forks: 34,
    url: "https://github.com/Faizan-shah-portfolio/ai-agent-sandbox"
  },
  {
    name: "next-saas-template",
    desc: "A production-grade Next.js boilerplate equipped with Stripe Billing, Supabase DB, and OpenAI Assistants.",
    lang: "TypeScript",
    color: "bg-sky-400",
    stars: 128,
    forks: 21,
    url: "https://github.com/Faizan-shah-portfolio/next-saas-template"
  },
  {
    name: "multi-agent-workflow",
    desc: "A LangGraph orchestration model facilitating communication between planner and coder agent nodes.",
    lang: "Python",
    color: "bg-violet-400",
    stars: 94,
    forks: 18,
    url: "https://github.com/Faizan-shah-portfolio/multi-agent-workflow"
  },
  {
    name: "semantic-vector-search",
    desc: "RAG file search pipeline leveraging embeddings API and Pinecone for millisecond text queries.",
    lang: "Python",
    color: "bg-violet-400",
    stars: 76,
    forks: 9,
    url: "https://github.com/Faizan-shah-portfolio/semantic-vector-search"
  }
];

const stats = [
  { label: "Total Commits", value: "2,492", icon: <GitCommit className="w-4 h-4 text-sky-400" /> },
  { label: "Pull Requests", value: "154", icon: <GitPullRequest className="w-4 h-4 text-violet-400" /> },
  { label: "Stars Earned", value: "482", icon: <Star className="w-4 h-4 text-amber-400" /> },
  { label: "Repositories", value: "32", icon: <FolderOpen className="w-4 h-4 text-emerald-400" /> }
];

export default function Github() {
  const [hoveredCell, setHoveredCell] = useState<{ day: number; week: number; commits: number } | null>(null);

  // Generate 53 weeks * 7 days of contributions
  const contributionsGrid: number[][] = [];
  const seed = 1294812; // stable hash helper
  for (let w = 0; w < 40; w++) {
    const week: number[] = [];
    for (let d = 0; d < 7; d++) {
      // Create pseudorandom commit count
      const pseudoVal = Math.sin(w * 0.12 + d * 0.44 + seed) * 10;
      let commits = 0;
      if (pseudoVal > 8) commits = 4;
      else if (pseudoVal > 5) commits = 3;
      else if (pseudoVal > 1) commits = 2;
      else if (pseudoVal > -3) commits = 1;
      week.push(commits);
    }
    contributionsGrid.push(week);
  }

  const getCellBg = (commits: number) => {
    switch (commits) {
      case 4: return "bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.4)]";
      case 3: return "bg-sky-500/80";
      case 2: return "bg-sky-600/50";
      case 1: return "bg-sky-800/30";
      default: return "bg-slate-900/60 border border-white/5";
    }
  };

  return (
    <section id="github" className="relative py-28 bg-slate-950 border-t border-white/5">
      {/* Background Glow */}
      <div className="absolute top-[30%] left-[-10%] w-[350px] md:w-[500px] h-[350px] md:h-[500px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 font-mono">
            // Open Source Metrics
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-gradient-premium">
            GitHub Contributions &amp; Code
          </h2>
          <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto">
            Reviewing live activities, open-source repositories, and developer stats tracking clean architecture implementations.
          </p>
        </div>

        {/* Contribution Graph Panel */}
        <div className="glass-card rounded-2xl p-6 border border-white/5 mb-10 overflow-hidden relative">
          <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <h3 className="text-xs font-bold font-mono text-slate-300 uppercase tracking-widest">
                Activity Heatmap
              </h3>
            </div>
            <span className="text-[10px] text-slate-500 font-mono">2,492 commits in the last year</span>
          </div>

          {/* Heatmap Grid Wrapper */}
          <div className="overflow-x-auto no-scrollbar pb-2">
            <div className="min-w-[650px] flex gap-1 justify-center">
              {contributionsGrid.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1">
                  {week.map((commits, dIdx) => (
                    <div
                      key={dIdx}
                      className={`w-[10px] h-[10px] rounded-sm transition-all duration-200 cursor-pointer ${getCellBg(commits)}`}
                      onMouseEnter={() => setHoveredCell({ day: dIdx, week: wIdx, commits })}
                      onMouseLeave={() => setHoveredCell(null)}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Hover Status Display */}
          <div className="h-6 flex items-center justify-center mt-3 text-[10px] font-mono text-slate-500">
            {hoveredCell ? (
              <span className="text-sky-400">
                Week {hoveredCell.week + 1}, Day {hoveredCell.day + 1}: {hoveredCell.commits === 0 ? "No" : hoveredCell.commits} contributions
              </span>
            ) : (
              <span>Hover over cells to view contributions details</span>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-panel rounded-xl p-4 border border-white/5 flex items-center justify-between">
              <div>
                <span className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-0.5">
                  {stat.label}
                </span>
                <span className="text-xl md:text-2xl font-black text-slate-200">
                  {stat.value}
                </span>
              </div>
              <div className="w-9 h-9 rounded-lg bg-slate-900/60 border border-white/5 flex items-center justify-center">
                {stat.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Pinned Repositories Grid */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Code className="w-4 h-4 text-sky-400" />
            Pinned Repositories
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pinnedRepos.map((repo) => (
              <a
                href={repo.url}
                key={repo.name}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-xl p-5 border border-white/5 flex flex-col justify-between hover:border-sky-500/20 group relative overflow-hidden"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-200 group-hover:text-sky-400 transition-colors font-mono">
                      {repo.name}
                    </h4>
                    <span className="text-[10px] text-slate-500 font-mono">Public</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    {repo.desc}
                  </p>
                </div>

                <div className="flex items-center gap-6 pt-4 text-[10px] font-mono text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${repo.color}`} />
                    {repo.lang}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5" />
                    {repo.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5" />
                    {repo.forks}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
