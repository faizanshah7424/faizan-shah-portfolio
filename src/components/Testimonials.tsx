"use client";

import React from "react";
import { Shield, Sparkles, FileText, CheckCircle2 } from "lucide-react";

export default function Testimonials() {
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
    <section id="testimonials" className="relative py-28 bg-background transition-colors duration-300 border-t border-border">
      {/* Background Glow */}
      <div className="absolute top-[30%] right-[-10%] w-[400px] h-[400px] rounded-full bg-blue-600/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400 font-mono">
            // Factual References
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-primary-text">
            Trust &amp; Confidentiality
          </h2>
          <p className="text-sm md:text-base text-muted-text max-w-xl mx-auto">
            I prioritize data safety, source code ownership, and direct communication channels.
          </p>
        </div>

        {/* NDA & References Card */}
        <div className="glass-card rounded-2xl p-6 md:p-10 max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-3xl rounded-full" />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left side: Icon badge */}
            <div className="md:col-span-4 flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-card border border-border flex items-center justify-center text-blue-600 dark:text-sky-400 shadow-sm">
                <Shield className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-primary-text">
                  NDA Compliant
                </h4>
                <p className="text-[10px] text-muted-text mt-1">
                  Strict client code secrecy
                </p>
              </div>
            </div>

            {/* Right side: Factual copy */}
            <div className="md:col-span-8 space-y-6">
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-primary-text flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                  Direct Professional References Available
                </h3>
                <p className="text-xs text-secondary-text leading-relaxed font-normal">
                  I respect nondisclosure agreements for the internal automation databases and client dashboards I maintain. Consequently, I do not display live names or public metrics of proprietary business systems.
                </p>
                <p className="text-xs text-secondary-text leading-relaxed font-normal">
                  However, I can provide direct contact references from founders, CTOs, and technical directors I work with in healthcare, fintech, and retail during our technical scoping calls.
                </p>
              </div>

              {/* Bullet checks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2 text-xs text-secondary-text">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Verified client profiles</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-secondary-text">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Clear project log handoffs</span>
                </div>
              </div>

              {/* Call to action */}
              <div className="pt-2">
                <button
                  onClick={handleScrollToContact}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 py-3 px-6 rounded-full transition-all duration-300 active:scale-98 shadow-sm"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Request References
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
