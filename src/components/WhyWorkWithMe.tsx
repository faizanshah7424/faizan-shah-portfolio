"use client";

import React from "react";
import { BrainCircuit, Binary, TrendingUp, MessageSquareCode, Maximize2, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const cards = [
  {
    icon: <BrainCircuit className="w-5 h-5 text-blue-600 dark:text-sky-400" />,
    title: "AI-First Thinking",
    desc: "I design software around cognitive automation, using agentic workflows, LLMs, and semantic search interfaces to streamline complex business logic and manual processes."
  },
  {
    icon: <Binary className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    title: "Modern Software Architecture",
    desc: "I build codebases following strict separation of concerns, complete type safety, and modular designs using React, Next.js, and serverless environments."
  },
  {
    icon: <Maximize2 className="w-5 h-5 text-blue-600 dark:text-sky-400" />,
    title: "Scalable Development",
    desc: "I optimize database queries, caching layers, serverless routes, and edge runtime configurations to ensure systems perform reliably under load surges."
  },
  {
    icon: <TrendingUp className="w-5 h-5 text-violet-600 dark:text-violet-450" />,
    title: "Business-Oriented Solutions",
    desc: "Every line of code I write is mapped to concrete operational targets, ensuring that engineering efforts translate directly to user growth, speed, and cost savings."
  },
  {
    icon: <MessageSquareCode className="w-5 h-5 text-emerald-650 dark:text-emerald-400" />,
    title: "Reliable Communication",
    desc: "I maintain transparent communication lines, delivering consistent updates via Slack, email, or GitHub issues, and responding to inquiries in less than 24 hours."
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    title: "Long-Term Technical Partnership",
    desc: "I serve as a dedicated partner, delivering modular setup scripts, thorough documentation, and technical support frameworks for post-launch scaling."
  }
];

export default function WhyWorkWithMe() {
  return (
    <section id="why-work-with-me" className="relative py-28 bg-background transition-colors duration-300 border-t border-border">
      {/* Background Radial Glow */}
      <div className="absolute top-[10%] right-[-5%] w-[450px] h-[450px] rounded-full bg-violet-600/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400 font-mono">
            // Collaboration Advantages
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-primary-text">
            Why Work With Me
          </h2>
          <p className="text-sm md:text-base text-muted-text max-w-xl mx-auto">
            I deliver software designed to improve business operations, built on modern code patterns, and maintained with clear support commitments.
          </p>
        </div>

        {/* Advantage Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              key={card.title}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:border-blue-600/20 dark:hover:border-sky-500/20 group relative"
            >
              <div className="space-y-4">
                {/* Icon Container */}
                <div className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center">
                  {card.icon}
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-primary-text group-hover:text-blue-600 dark:group-hover:text-white transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-secondary-text leading-relaxed font-normal">
                    {card.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
