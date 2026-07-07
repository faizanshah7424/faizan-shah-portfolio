"use client";

import React, { useState } from "react";
import { Layout, Server, Database, Brain, Cloud, Settings, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  { id: "all", name: "All Technologies", icon: <Terminal className="w-4 h-4" /> },
  { id: "frontend", name: "Frontend", icon: <Layout className="w-4 h-4" /> },
  { id: "backend", name: "Backend", icon: <Server className="w-4 h-4" /> },
  { id: "database", name: "Databases", icon: <Database className="w-4 h-4" /> },
  { id: "ai", name: "AI Stack", icon: <Brain className="w-4 h-4" /> },
  { id: "cloud", name: "Cloud & DevOps", icon: <Cloud className="w-4 h-4" /> },
  { id: "tools", name: "Tools", icon: <Settings className="w-4 h-4" /> },
];

const skills = [
  // Frontend
  { name: "Next.js 15", category: "frontend", level: 98, icon: "next" },
  { name: "React 19", category: "frontend", level: 97, icon: "react" },
  { name: "TypeScript", category: "frontend", level: 95, icon: "ts" },
  { name: "Tailwind CSS v4", category: "frontend", level: 96, icon: "tailwind" },
  { name: "Framer Motion", category: "frontend", level: 90, icon: "motion" },
  
  // Backend
  { name: "Node.js", category: "backend", level: 95, icon: "node" },
  { name: "Python", category: "backend", level: 92, icon: "python" },
  { name: "FastAPI", category: "backend", level: 88, icon: "fastapi" },
  { name: "Express.js", category: "backend", level: 90, icon: "express" },
  { name: "GraphQL", category: "backend", level: 85, icon: "graphql" },

  // Databases
  { name: "PostgreSQL", category: "database", level: 90, icon: "postgres" },
  { name: "MongoDB", category: "database", level: 92, icon: "mongodb" },
  { name: "Redis", category: "database", level: 85, icon: "redis" },
  { name: "Supabase", category: "database", level: 94, icon: "supabase" },
  { name: "Prisma ORM", category: "database", level: 92, icon: "prisma" },

  // AI Stack
  { name: "OpenAI API", category: "ai", level: 98, icon: "openai" },
  { name: "LangChain", category: "ai", level: 90, icon: "langchain" },
  { name: "Pinecone / Vector DBs", category: "ai", level: 88, icon: "vector" },
  { name: "LlamaIndex", category: "ai", level: 86, icon: "llama" },
  { name: "Hugging Face", category: "ai", level: 82, icon: "hf" },

  // Cloud & DevOps
  { name: "Vercel", category: "cloud", level: 98, icon: "vercel" },
  { name: "AWS", category: "cloud", level: 85, icon: "aws" },
  { name: "Docker", category: "cloud", level: 88, icon: "docker" },
  { name: "GitHub Actions", category: "cloud", level: 90, icon: "github" },

  // Tools
  { name: "Git", category: "tools", level: 95, icon: "git" },
  { name: "Cursor / VS Code", category: "tools", level: 98, icon: "vscode" },
  { name: "Figma", category: "tools", level: 80, icon: "figma" },
  { name: "Postman", category: "tools", level: 92, icon: "postman" },
];

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = activeCategory === "all"
    ? skills
    : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="tech-stack" className="relative py-28 bg-slate-950 border-t border-white/5">
      {/* Background Radial Glow */}
      <div className="absolute top-[20%] left-[-5%] w-[400px] h-[400px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 font-mono">
            // Technical Stack
          </p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-gradient-premium">
            The Engine Behind My Products
          </h2>
          <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto">
            A curated set of technologies, frameworks, and APIs engineered to deliver maximum speed, modularity, and scalability.
          </p>
        </div>

        {/* Category Filters (SaaS tab style) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 text-xs font-medium px-4 py-2.5 rounded-full border transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-sky-500/10 border-sky-400 text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.15)]"
                  : "bg-slate-900/60 border-white/5 text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
              }`}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={skill.name}
                className="glass-card rounded-xl p-5 border border-white/5 flex flex-col justify-between h-32 relative group overflow-hidden"
              >
                {/* Micro corner highlight */}
                <div className="absolute top-0 right-0 w-12 h-12 bg-sky-500/5 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Tech Info */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
                      {skill.category}
                    </span>
                    <span className="text-xs font-mono font-semibold text-sky-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      {skill.level}%
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors">
                    {skill.name}
                  </h4>
                </div>

                {/* Level Meter (Linear inspired indicator) */}
                <div className="space-y-1">
                  <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="bg-gradient-to-r from-blue-600 to-sky-400 h-full rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
