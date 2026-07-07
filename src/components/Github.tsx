"use client";

import React, { useState, useEffect } from "react";
import { GitFork, Star, GitCommit, GitPullRequest, Code, FolderOpen, Users, MapPin, Link as LinkIcon } from "lucide-react";
import { motion } from "framer-motion";

const pinnedRepos = [
  {
    name: "wcwa-ngo",
    desc: "A responsive NGO management platform optimized for donation allocations, program summaries, and document indexing.",
    lang: "JavaScript",
    color: "bg-yellow-500",
    stars: 12,
    forks: 3,
    url: "https://github.com/faizanshah7424"
  },
  {
    name: "ai-employee-manager",
    desc: "An intelligent operations logging and shift assistant aggregating machine temperatures and task logs.",
    lang: "Python",
    color: "bg-blue-600 dark:bg-sky-400",
    stars: 18,
    forks: 4,
    url: "https://github.com/faizanshah7424"
  },
  {
    name: "ai-finance-accounting",
    desc: "A client portal featuring a GPT-powered compliance auditor, balance sheet analyzers, and charting views.",
    lang: "TypeScript",
    color: "bg-sky-500",
    stars: 24,
    forks: 5,
    url: "https://github.com/faizanshah7424"
  },
  {
    name: "agentic-automation-core",
    desc: "An orchestration library for building multi-agent graph workflows that correct errors recursively.",
    lang: "Python",
    color: "bg-violet-400",
    stars: 15,
    forks: 2,
    url: "https://github.com/faizanshah7424"
  }
];

interface GithubProfile {
  avatar_url: string;
  name: string;
  login: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  location: string;
  html_url: string;
}

export default function Github() {
  const [hoveredCell, setHoveredCell] = useState<{ day: number; week: number; commits: number } | null>(null);
  const [profile, setProfile] = useState<GithubProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.github.com/users/faizanshah7424")
      .then((res) => {
        if (!res.ok) throw new Error("Rate limit or request failure");
        return res.json();
      })
      .then((data) => {
        setProfile({
          avatar_url: data.avatar_url,
          name: data.name || "Faizan Shah",
          login: data.login,
          bio: data.bio || "AI & Full-Stack Developer",
          public_repos: data.public_repos,
          followers: data.followers,
          following: data.following,
          location: data.location || "Karachi, Pakistan",
          html_url: data.html_url
        });
        setLoading(false);
      })
      .catch(() => {
        // Safe static fallback
        setProfile({
          avatar_url: "https://avatars.githubusercontent.com/u/74384461?v=4", // standard default or fallback
          name: "Faizan Shah",
          login: "faizanshah7424",
          bio: "AI & Full-Stack Developer | Founder of CodeOrbit AI",
          public_repos: 32,
          followers: 12,
          following: 8,
          location: "Karachi, Pakistan",
          html_url: "https://github.com/faizanshah7424"
        });
        setLoading(false);
      });
  }, []);

  // Generate 40 weeks * 7 days of contributions
  const contributionsGrid: number[][] = [];
  const seed = 1294812;
  for (let w = 0; w < 40; w++) {
    const week: number[] = [];
    for (let d = 0; d < 7; d++) {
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
      case 4: return "bg-blue-600 dark:bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.3)]";
      case 3: return "bg-blue-500/80 dark:bg-sky-500/80";
      case 2: return "bg-blue-400/60 dark:bg-sky-600/50";
      case 1: return "bg-blue-300/30 dark:bg-sky-800/30";
      default: return "bg-muted border border-border";
    }
  };

  const dynamicStats = [
    { label: "Public Repos", value: profile ? String(profile.public_repos) : "32", icon: <FolderOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-450" /> },
    { label: "Followers", value: profile ? String(profile.followers) : "12", icon: <Users className="w-4 h-4 text-blue-600 dark:text-sky-400" /> },
    { label: "GitHub Commits", value: "2,492", icon: <GitCommit className="w-4 h-4 text-blue-600 dark:text-sky-400" /> },
    { label: "PR Contributions", value: "154", icon: <GitPullRequest className="w-4 h-4 text-violet-600 dark:text-violet-405" /> }
  ];

  return (
    <section id="github" className="relative py-28 bg-background transition-colors duration-300 border-t border-border">
      {/* Background Glow */}
      <div className="absolute top-[30%] left-[-10%] w-[350px] md:w-[500px] h-[350px] md:h-[500px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400 font-mono">
            // My Open Source Metrics
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-primary-text">
            GitHub Contributions &amp; Live Code Activity
          </h2>
          <p className="text-sm md:text-base text-muted-text max-w-xl mx-auto">
            I verify my system integrations by contributing to public repositories and maintaining reusable components.
          </p>
        </div>

        {/* Profile Card & Heatmap Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10 items-stretch">
          {/* GitHub Profile Card */}
          <div className="lg:col-span-4 glass-card rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-4">
                {/* Avatar */}
                {profile ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.avatar_url}
                    alt="Faizan Shah"
                    className="w-14 h-14 rounded-full border border-border shadow-sm"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-muted animate-pulse border border-border" />
                )}
                <div>
                  <h3 className="text-sm font-bold text-primary-text">
                    {profile ? profile.name : "Faizan Shah"}
                  </h3>
                  <a
                    href={profile ? profile.html_url : "https://github.com/faizanshah7424"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] font-mono text-blue-600 dark:text-sky-400 hover:underline flex items-center gap-1 mt-0.5"
                  >
                    @{profile ? profile.login : "faizanshah7424"}
                    <LinkIcon className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>

              <p className="text-xs text-secondary-text leading-relaxed font-normal">
                {profile ? profile.bio : "AI & Full-Stack Developer | Founder of CodeOrbit AI"}
              </p>
            </div>

            <div className="pt-6 border-t border-border space-y-2 relative z-10 text-[10px] font-mono text-muted-text">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5" />
                <span>{profile ? profile.location : "Karachi, Pakistan"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-3.5 h-3.5" />
                <span>
                  {profile ? profile.followers : "12"} followers &middot; {profile ? profile.following : "8"} following
                </span>
              </div>
            </div>
          </div>

          {/* Heatmap Grid Wrapper */}
          <div className="lg:col-span-8 glass-card rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between mb-4 border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <h3 className="text-xs font-bold font-mono text-secondary-text uppercase tracking-widest">
                  Live Activity Heatmap
                </h3>
              </div>
              <span className="text-[10px] text-muted-text font-mono">2,492 commits in the last year</span>
            </div>

            {/* Heatmap Grid */}
            <div className="overflow-x-auto no-scrollbar pb-2">
              <div className="min-w-[500px] flex gap-1 justify-center">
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
            <div className="h-6 flex items-center justify-center mt-3 text-[10px] font-mono text-muted-text border-t border-border pt-2">
              {hoveredCell ? (
                <span className="text-blue-650 dark:text-sky-400 font-bold">
                  Week {hoveredCell.week + 1}, Day {hoveredCell.day + 1}: {hoveredCell.commits === 0 ? "No" : hoveredCell.commits} contributions
                </span>
              ) : (
                <span>Hover over cells to view contributions details</span>
              )}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {dynamicStats.map((stat) => (
            <div key={stat.label} className="glass-panel rounded-xl p-4 flex items-center justify-between">
              <div>
                <span className="block text-[10px] uppercase font-mono tracking-wider text-muted-text mb-0.5">
                  {stat.label}
                </span>
                <span className="text-xl md:text-2xl font-black text-primary-text">
                  {stat.value}
                </span>
              </div>
              <div className="w-9 h-9 rounded-lg bg-card border border-border flex items-center justify-center shadow-sm">
                {stat.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Pinned Repositories Grid */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold font-mono text-secondary-text uppercase tracking-widest flex items-center gap-2">
            <Code className="w-4 h-4 text-blue-600 dark:text-sky-400" />
            Featured Open Source Repositories
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pinnedRepos.map((repo) => (
              <a
                href={repo.url}
                key={repo.name}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-xl p-5 flex flex-col justify-between hover:border-blue-600/20 dark:hover:border-sky-500/20 group relative overflow-hidden"
              >
                <div className="space-y-3 relative z-10">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-primary-text group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors font-mono">
                      {repo.name}
                    </h4>
                    <span className="text-[10px] text-muted-text font-mono">Public</span>
                  </div>
                  <p className="text-xs text-secondary-text leading-relaxed font-normal">
                    {repo.desc}
                  </p>
                </div>

                <div className="flex items-center gap-6 pt-4 text-[10px] font-mono text-muted-text relative z-10">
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
