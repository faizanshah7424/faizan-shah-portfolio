"use client";

import React from "react";
import { Sparkles, Monitor, Cpu, Terminal, ShieldAlert, BadgeInfo, Check } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: <Sparkles className="w-5 h-5 text-sky-400" />,
    title: "AI Development",
    timeline: "2 — 4 Weeks",
    desc: "Custom agentic workflows, LLM fine-tuning, RAG vector searches, and specialized system prompting systems.",
    deliverables: [
      "Bespoke system instructions & safety guardrails",
      "Vector store setup (Pinecone or pgvector)",
      "OpenAI GPT-4o / Claude 3.5 API connections",
      "Robust regression testing for LLM stability"
    ]
  },
  {
    icon: <Cpu className="w-5 h-5 text-blue-400" />,
    title: "SaaS Development",
    timeline: "4 — 8 Weeks",
    desc: "End-to-end full-stack architectures engineered for scale, featuring high-speed API routers and databases.",
    deliverables: [
      "Responsive React 19 / Next.js 15 frontends",
      "Secure database schemas (Supabase, PostgreSQL)",
      "Multi-tenant RBAC access levels",
      "Subscription checkout pipelines via Stripe"
    ]
  },
  {
    icon: <Monitor className="w-5 h-5 text-violet-400" />,
    title: "Premium Web App Dev",
    timeline: "2 — 3 Weeks",
    desc: "High-conversion product landing pages and complex frontends utilizing animations to drive user interaction.",
    deliverables: [
      "Curated visual aesthetics with glassmorphic styles",
      "Subtle micro-animations with Framer Motion",
      "Lighthouse optimization aiming for 100/100 scores",
      "Strict semantic HTML structures for layout and SEO"
    ]
  },
  {
    icon: <Terminal className="w-5 h-5 text-emerald-400" />,
    title: "Operations Automation",
    timeline: "1 — 2 Weeks",
    desc: "Automating repetitive backend workflows, folder sync schedules, and custom scrapers to reduce manual overhead.",
    deliverables: [
      "Custom node/python background task triggers",
      "Visual scraper pipelines with browser loops",
      "Database schema synchronization scripts",
      "Webhook connections to Slack or email alerts"
    ]
  },
  {
    icon: <ShieldAlert className="w-5 h-5 text-sky-400" />,
    title: "Third-Party API Integration",
    timeline: "1 Week",
    desc: "Consolidating external software platforms, CRMs, authentication loops, or messaging APIs into your main stack.",
    deliverables: [
      "OAuth 2.0 and JWT security schemas",
      "SMS alerts (Twilio) and mail campaigns (Resend)",
      "CRM sync pipelines (HubSpot, Salesforce)",
      "Robust error handling and API fallback logic"
    ]
  },
  {
    icon: <BadgeInfo className="w-5 h-5 text-blue-400" />,
    title: "Technical Consulting",
    timeline: "Flexible",
    desc: "Providing technical path consultations, database audits, security assessments, and AI implementation planning.",
    deliverables: [
      "Detailed architectural design PDF reports",
      "Database performance & cost audit reviews",
      "Custom AI feasibility scoping sessions",
      "Dedicated developer sprint training support"
    ]
  }
];

export default function Services() {
  const handleScrollToContact = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const contactSec = document.querySelector("#contact");
    if (contactSec) {
      contactSec.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="relative py-28 bg-slate-950 border-t border-white/5">
      {/* Background Radial Glow */}
      <div className="absolute top-[10%] left-[-5%] w-[450px] h-[450px] rounded-full bg-sky-600/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 font-mono">
            // Service Offerings
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-gradient-premium">
            Engineered Consulting &amp; Delivery
          </h2>
          <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto">
            Providing clear, transparent scoping, professional code deliverables, and strict adherence to project timelines.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              key={service.title}
              className="glass-card rounded-2xl p-6 border border-white/5 flex flex-col justify-between hover:border-sky-500/25 group relative"
            >
              <div className="space-y-5">
                {/* Header: Icon & Timeline */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-900/80 border border-white/5 flex items-center justify-center">
                    {service.icon}
                  </div>
                  <span className="text-[9px] font-mono font-bold tracking-wider text-sky-400 bg-sky-500/10 border border-sky-500/20 px-2.5 py-1 rounded-md">
                    {service.timeline}
                  </span>
                </div>

                {/* Info */}
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    {service.desc}
                  </p>
                </div>

                {/* Deliverables List */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold">
                    What You Get:
                  </h4>
                  <ul className="space-y-1.5">
                    {service.deliverables.map((deliv, index) => (
                      <li key={index} className="flex items-start gap-2 text-[10px] text-slate-300 leading-normal">
                        <Check className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="pt-6">
                <button
                  onClick={handleScrollToContact}
                  className="w-full text-center py-2 px-4 rounded-xl text-xs font-semibold text-slate-300 group-hover:text-slate-100 bg-slate-900 border border-white/5 group-hover:border-sky-500/20 transition-all duration-300 group-hover:bg-sky-500/5 active:scale-98"
                >
                  Request Consultation
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
