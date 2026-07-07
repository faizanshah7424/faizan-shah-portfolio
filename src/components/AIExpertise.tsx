"use client";

import React from "react";
import { Bot, Sparkles, Network, Terminal, GitFork, Layers, BrainCircuit, Puzzle } from "lucide-react";
import { motion } from "framer-motion";

const expertiseItems = [
  {
    icon: <Bot className="w-6 h-6 text-sky-400" />,
    title: "AI Agents",
    desc: "Architecting autonomous agents that execute multi-step workflows, manage state, and correct errors recursively.",
  },
  {
    icon: <Sparkles className="w-6 h-6 text-blue-400" />,
    title: "OpenAI API",
    desc: "Advanced integration of GPT-4o models, structured outputs, JSON mode, semantic search, and function calling.",
  },
  {
    icon: <Network className="w-6 h-6 text-violet-400" />,
    title: "Multi-Agent Systems",
    desc: "Orchestrating agent collaboration graphs where multiple specialized LLMs interact to complete complex actions.",
  },
  {
    icon: <Terminal className="w-6 h-6 text-emerald-400" />,
    title: "Prompt Engineering",
    desc: "Engineering structured system instructions, few-shot prompting, and guardrails to ensure stable model outputs.",
  },
  {
    icon: <GitFork className="w-6 h-6 text-sky-400" />,
    title: "Workflow Automation",
    desc: "Mapping operations to automated pipelines triggered by webhooks, schedule times, or conversational signals.",
  },
  {
    icon: <Layers className="w-6 h-6 text-blue-400" />,
    title: "RAG Pipelines",
    desc: "Implementing semantic document search using embeddings, vector stores (Pinecone, pgvector), and hybrid re-ranking.",
  },
  {
    icon: <BrainCircuit className="w-6 h-6 text-violet-400" />,
    title: "LLM Orchestration",
    desc: "Fine-tuning models, evaluating latency, optimizing context tokens, and utilizing LangChain or LlamaIndex frameworks.",
  },
  {
    icon: <Puzzle className="w-6 h-6 text-emerald-400" />,
    title: "AI Integrations",
    desc: "Splicing natural language processing capabilities into legacy web forms, internal databases, and SaaS interfaces.",
  },
];

export default function AIExpertise() {
  return (
    <section id="ai-expertise" className="relative py-28 bg-slate-950 border-t border-white/5">
      {/* Background visual element */}
      <div className="absolute bottom-[10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-blue-600/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-20 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 font-mono">
            // Core Focus
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-gradient-premium">
            AI Engineering Capabilities
          </h2>
          <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto">
            Beyond standard web features. Implementing intelligent reasoning, automated tasks, and cognitive workflows that drive measurable business outcomes.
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
              className="glass-card rounded-2xl p-6 border border-white/5 hover:border-sky-500/20 group relative"
            >
              {/* Top border line indicator */}
              <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:via-sky-400/40 transition-colors" />

              <div className="space-y-4">
                {/* Icon Wrapper */}
                <div className="w-12 h-12 rounded-xl bg-slate-900/80 border border-white/5 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  {item.icon}
                </div>
                {/* Title */}
                <h3 className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                {/* Description */}
                <p className="text-xs text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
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
