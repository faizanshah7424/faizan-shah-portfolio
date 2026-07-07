"use client";

import React from "react";
import { Bot, Sparkles, Network, Terminal, GitFork, Layers, BrainCircuit, Puzzle } from "lucide-react";
import { motion } from "framer-motion";

const expertiseItems = [
  {
    icon: <Bot className="w-6 h-6 text-blue-600 dark:text-sky-400" />,
    title: "AI Agents",
    desc: "I architect autonomous agents that execute multi-step workflows, manage state, and correct errors recursively.",
  },
  {
    icon: <Sparkles className="w-6 h-6 text-blue-650 dark:text-blue-400" />,
    title: "OpenAI API",
    desc: "I specialize in structured outputs, JSON mode, semantic search, embeddings generation, and prompt optimization.",
  },
  {
    icon: <Network className="w-6 h-6 text-violet-600 dark:text-violet-400" />,
    title: "Multi-Agent Systems",
    desc: "I orchestrate agent collaboration graphs where multiple specialized LLM nodes interact to complete complex actions.",
  },
  {
    icon: <Terminal className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
    title: "Prompt Engineering",
    desc: "I construct structured system instructions, few-shot prompting, and guardrails to ensure stable model outputs.",
  },
  {
    icon: <GitFork className="w-6 h-6 text-blue-600 dark:text-sky-400" />,
    title: "Workflow Automation",
    desc: "I map operations to automated pipelines triggered by webhooks, schedule times, or conversational signals.",
  },
  {
    icon: <Layers className="w-6 h-6 text-blue-650 dark:text-blue-400" />,
    title: "RAG Pipelines",
    desc: "I implement semantic document search using embeddings, vector stores (Pinecone, pgvector), and hybrid re-ranking.",
  },
  {
    icon: <BrainCircuit className="w-6 h-6 text-violet-600 dark:text-violet-400" />,
    title: "LLM Orchestration",
    desc: "I evaluate latency, optimize context tokens, and build pipelines utilizing LangChain or LlamaIndex frameworks.",
  },
  {
    icon: <Puzzle className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
    title: "AI Integrations",
    desc: "I splice natural language processing capabilities into legacy web forms, internal databases, and SaaS interfaces.",
  },
];

export default function AIExpertise() {
  return (
    <section id="ai-expertise" className="relative py-28 bg-background transition-colors duration-300 border-t border-border">
      {/* Background visual element */}
      <div className="absolute bottom-[10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-blue-600/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-20 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400 font-mono">
            // Core Focus
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-primary-text">
            My AI Engineering Capabilities
          </h2>
          <p className="text-sm md:text-base text-muted-text max-w-xl mx-auto">
            I don&apos;t just call APIs. I build intelligent reasoning engines, automated workflows, and cognitive pipelines that deliver immediate operational outcomes.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertiseItems.map((item, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              key={item.title}
              className="glass-card rounded-2xl p-6 hover:border-blue-600/20 dark:hover:border-sky-500/20 group relative"
            >
              {/* Top border line indicator */}
              <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-border to-transparent group-hover:via-blue-600 dark:group-hover:via-sky-400/40 transition-colors" />

              <div className="space-y-4">
                {/* Icon Wrapper */}
                <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  {item.icon}
                </div>
                {/* Title */}
                <h3 className="text-sm font-bold text-primary-text group-hover:text-blue-600 dark:group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                {/* Description */}
                <p className="text-xs text-secondary-text leading-relaxed group-hover:text-primary-text dark:group-hover:text-slate-350 transition-colors">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
