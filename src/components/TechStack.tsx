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
  { name: "Next.js 15", category: "frontend", proficiency: "Expert" },
  { name: "React 19", category: "frontend", proficiency: "Expert" },
  { name: "TypeScript", category: "frontend", proficiency: "Expert" },
  { name: "Tailwind CSS v4", category: "frontend", proficiency: "Expert" },
  { name: "Framer Motion", category: "frontend", proficiency: "Advanced" },
  
  // Backend
  { name: "Node.js", category: "backend", proficiency: "Expert" },
  { name: "Python", category: "backend", proficiency: "Expert" },
  { name: "Express.js", category: "backend", proficiency: "Advanced" },
  { name: "FastAPI", category: "backend", proficiency: "Comfortable" },
  { name: "GraphQL", category: "backend", proficiency: "Comfortable" },

  // Databases
  { name: "Supabase", category: "database", proficiency: "Expert" },
  { name: "Prisma ORM", category: "database", proficiency: "Advanced" },
  { name: "PostgreSQL", category: "database", proficiency: "Advanced" },
  { name: "MongoDB", category: "database", proficiency: "Advanced" },
  { name: "Redis", category: "database", proficiency: "Comfortable" },

  // AI Stack
  { name: "OpenAI API", category: "ai", proficiency: "Expert" },
  { name: "LangChain", category: "ai", proficiency: "Advanced" },
  { name: "Pinecone / Vector DBs", category: "ai", proficiency: "Advanced" },
  { name: "LlamaIndex", category: "ai", proficiency: "Comfortable" },
  { name: "Hugging Face", category: "ai", proficiency: "Comfortable" },

  // Cloud & DevOps
  { name: "Vercel", category: "cloud", proficiency: "Expert" },
  { name: "GitHub Actions", category: "cloud", proficiency: "Advanced" },
  { name: "Docker", category: "cloud", proficiency: "Comfortable" },
  { name: "AWS", category: "cloud", proficiency: "Comfortable" },

  // Tools
  { name: "Cursor / VS Code", category: "tools", proficiency: "Expert" },
  { name: "Git", category: "tools", proficiency: "Expert" },
  { name: "Postman", category: "tools", proficiency: "Advanced" },
  { name: "Figma", category: "tools", proficiency: "Comfortable" },
];

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = activeCategory === "all"
    ? skills
    : skills.filter((skill) => skill.category === activeCategory);

  const getProficiencyColor = (level: string) => {
    switch (level) {
      case "Expert":
        return "text-emerald-650 bg-emerald-500/10 border border-emerald-500/20 dark:text-emerald-400 dark:bg-emerald-500/10 dark:border-emerald-500/15";
      case "Advanced":
        return "text-blue-600 bg-blue-500/10 border border-blue-500/20 dark:text-sky-400 dark:bg-sky-500/10 dark:border-sky-500/15";
      default:
        return "text-secondary-text bg-muted border border-border";
    }
  };

  return (
    <section id="tech-stack" className="relative py-28 bg-background transition-colors duration-300 border-t border-border">
      {/* Background Radial Glow */}
      <div className="absolute top-[20%] left-[-5%] w-[400px] h-[400px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400 font-mono">
            // Technical Stack
          </p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-primary-text">
            My Engineering Ecosystem
          </h2>
          <p className="text-sm md:text-base text-muted-text max-w-xl mx-auto">
            A curated set of technologies, frameworks, and APIs I configure to deliver maximum performance, modularity, and operational capacity.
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
                  ? "bg-blue-600/10 border-blue-600 text-blue-600 dark:bg-sky-500/10 dark:border-sky-400 dark:text-sky-300 shadow-sm"
                  : "bg-muted border-border text-secondary-text hover:text-primary-text hover:bg-muted/80"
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
                className="glass-card rounded-xl p-5 flex flex-col justify-between h-28 relative group overflow-hidden"
              >
                {/* Micro corner highlight */}
                <div className="absolute top-0 right-0 w-12 h-12 bg-sky-500/5 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Tech Info */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-muted-text uppercase tracking-wider">
                      {skill.category}
                    </span>
                    {/* Proficiency level tag */}
                    <span className={`text-[9px] font-mono font-bold tracking-wider px-2 py-0.5 rounded-md border ${getProficiencyColor(skill.proficiency)}`}>
                      {skill.proficiency}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-primary-text group-hover:text-blue-600 dark:group-hover:text-white transition-colors">
                    {skill.name}
                  </h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
