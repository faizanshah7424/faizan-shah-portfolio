"use client";

import React from "react";
import { MessageSquare, Cpu, Laptop, RefreshCw, Activity, Globe, Layout, Check } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: <MessageSquare className="w-5 h-5 text-blue-650 dark:text-sky-400" />,
    title: "AI Chatbots",
    timeline: "2 — 3 Weeks",
    desc: "I build RAG-powered chat assistants that handle user support, resolve customer inquiries, and reduce ticket volume by 40%.",
    deliverables: [
      "Dynamic prompt orchestration & safety guardrails",
      "Vector index embeddings setup (Pinecone / pgvector)",
      "Multi-turn conversation history storage",
      "Secure UI chat component integrations"
    ]
  },
  {
    icon: <Cpu className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    title: "AI Automation",
    timeline: "2 — 4 Weeks",
    desc: "I engineer background operational pipelines that extract document data, auto-categorize tickets, and cut processing times.",
    deliverables: [
      "Document ingestion parsing models (PDFs, images)",
      "Webhook-driven worker triggers and schedulers",
      "Automated operational alerts (Slack, SMS, email)",
      "Pipeline latency audits and performance tuning"
    ]
  },
  {
    icon: <Laptop className="w-5 h-5 text-violet-600 dark:text-violet-400" />,
    title: "SaaS Development",
    timeline: "4 — 8 Weeks",
    desc: "I develop complete multi-tenant cloud platforms featuring user registration, database routing, and subscription checks.",
    deliverables: [
      "Next.js 15 frontends & scalable API paths",
      "Stripe Billing checkout and webhook routers",
      "Supabase PostgreSQL security rule integrations",
      "Role-Based Access Control (RBAC) structures"
    ]
  },
  {
    icon: <RefreshCw className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
    title: "API Integration",
    timeline: "1 — 2 Weeks",
    desc: "I connect your main application to CRM systems, payment gateways, and data warehouses, unifying your data sync loops.",
    deliverables: [
      "Stripe, Twilio, Resend, or HubSpot endpoint links",
      "JWT and OAuth 2.0 security token managers",
      "Graceful error fallbacks and payload log checks",
      "Real-time event sync queue loops"
    ]
  },
  {
    icon: <Activity className="w-5 h-5 text-blue-650 dark:text-sky-400" />,
    title: "Healthcare AI",
    timeline: "4 — 6 Weeks",
    desc: "I code HIPAA-compliant medical record workflows, clinical diagnosis assistants, and automated scheduling platforms.",
    deliverables: [
      "Structured health record extractors (JSON Output)",
      "Secure hosting compliance setups on AWS/Vercel",
      "Clinic appointment scheduling optimization logic",
      "Strict data encryption at rest and in transit"
    ]
  },
  {
    icon: <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    title: "Business Websites",
    timeline: "2 Weeks",
    desc: "I design premium, fast, search-optimized landing pages with subtle animations that showcase your services and capture leads.",
    deliverables: [
      "Responsive CSS styling with custom theme variables",
      "Framer Motion micro-animations for user feedback",
      "Lighthouse metrics targeting 100/100 scoring",
      "Semantic SEO headings and schema JSON-LD mappings"
    ]
  },
  {
    icon: <Layout className="w-5 h-5 text-violet-650 dark:text-violet-400" />,
    title: "Custom Dashboards",
    timeline: "2 — 4 Weeks",
    desc: "I build responsive, analytical panels that aggregate databases, monitor sensor alerts, and show live telemetries.",
    deliverables: [
      "Visual charting interfaces built with Recharts/D3",
      "Real-time data updates using web sockets",
      "Secure client access logs & setting views",
      "Fully responsive multi-breakpoint screen grids"
    ]
  }
];

export default function Services() {
  const handleScrollToContact = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const contactSec = document.querySelector("#contact");
    if (contactSec) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSec.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="services" className="relative py-28 bg-background transition-colors duration-300 border-t border-border">
      {/* Background Radial Glow */}
      <div className="absolute top-[10%] left-[-5%] w-[450px] h-[450px] rounded-full bg-blue-600/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400 font-mono">
            // My Service Offerings
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-primary-text">
            Professional Engineering &amp; Delivery
          </h2>
          <p className="text-sm md:text-base text-muted-text max-w-xl mx-auto">
            I deliver clean code, document architectures transparently, and follow strict project timelines.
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
              className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:border-blue-600/25 dark:hover:border-sky-500/25 group relative"
            >
              <div className="space-y-5">
                {/* Header: Icon & Timeline */}
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center">
                    {service.icon}
                  </div>
                  <span className="text-[9px] font-mono font-bold tracking-wider text-blue-600 dark:text-sky-400 bg-blue-600/10 dark:bg-sky-500/10 border border-blue-500/20 dark:border-sky-500/20 px-2.5 py-1 rounded-md">
                    {service.timeline}
                  </span>
                </div>

                {/* Info */}
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-primary-text group-hover:text-blue-600 dark:group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-secondary-text leading-relaxed font-normal">
                    {service.desc}
                  </p>
                </div>

                {/* Deliverables List */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-[10px] font-mono uppercase tracking-widest text-muted-text font-bold">
                    What I Deliver:
                  </h4>
                  <ul className="space-y-1.5">
                    {service.deliverables.map((deliv, index) => (
                      <li key={index} className="flex items-start gap-2 text-[10px] text-secondary-text leading-normal">
                        <Check className="w-3.5 h-3.5 text-blue-650 dark:text-sky-500 shrink-0 mt-0.5" />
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
                  className="w-full text-center py-2 px-4 rounded-xl text-xs font-semibold text-secondary-text group-hover:text-primary bg-card border border-border group-hover:border-blue-600/20 dark:group-hover:border-sky-500/20 transition-all duration-300 group-hover:bg-blue-600/5 dark:group-hover:bg-sky-500/5 active:scale-98"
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
