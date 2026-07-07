"use client";

import React, { useState } from "react";
import { MessageSquare, Mail, MapPin, Send, CheckCircle, ArrowRight, Linkedin, Github } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", company: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    // Simulate API request
    setTimeout(() => {
      setStatus("success");
      setFormState({ name: "", email: "", company: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-28 bg-slate-950 border-t border-white/5">
      {/* Background Radial Glow */}
      <div className="absolute top-[20%] left-[-5%] w-[400px] h-[400px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 font-mono">
            // Get In Touch
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-gradient-premium">
            Initiate a Collaboration
          </h2>
          <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto">
            Ready to integrate advanced AI agents or build a custom SaaS platform? Send a message and let&apos;s schedule a scoping call.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Contact details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-slate-900/40 border border-white/5 rounded-2xl p-6 md:p-8">
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-slate-200 font-mono">
                Contact Coordinates
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">
                Have an RFP or a detailed specification document? Send it directly to my inbox or click below to connect on WhatsApp/social channels.
              </p>

              {/* Coordinates List */}
              <div className="space-y-4 pt-2">
                {/* Email */}
                <a
                  href="mailto:contact@codeorbit.ai"
                  className="flex items-center gap-4 p-3 rounded-xl bg-slate-950/60 border border-white/5 hover:border-sky-500/20 group transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center text-sky-400 group-hover:scale-105 transition-transform">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-slate-500 font-mono">Mail Direct</span>
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-white transition-colors">contact@codeorbit.ai</span>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/923000000000?text=Hi%20Faizan,%20I'd%20like%20to%20discuss%20a%20project%20with%20CodeOrbit%20AI." // Placeholder WhatsApp link
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3 rounded-xl bg-slate-950/60 border border-white/5 hover:border-sky-500/20 group transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-slate-500 font-mono">WhatsApp Call</span>
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-white transition-colors">+92 300 0000000</span>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-950/60 border border-white/5">
                  <div className="w-10 h-10 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center text-rose-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-slate-500 font-mono">Location Base</span>
                    <span className="text-xs font-semibold text-slate-200">Karachi, Pakistan (GMT+5)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social channels shortcut */}
            <div className="pt-6 border-t border-white/5 flex gap-3">
              <a
                href="https://linkedin.com/in/faizanshah"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-xl bg-slate-950 border border-white/5 hover:border-sky-500/20 text-slate-400 hover:text-white transition-all text-xs font-medium"
              >
                <Linkedin className="w-4 h-4 text-sky-400" />
                LinkedIn
              </a>
              <a
                href="https://github.com/Faizan-shah-portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-xl bg-slate-950 border border-white/5 hover:border-sky-500/20 text-slate-400 hover:text-white transition-all text-xs font-medium"
              >
                <Github className="w-4 h-4 text-slate-200" />
                GitHub
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 md:p-8 border border-white/5 h-full flex flex-col justify-center">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10 space-y-4"
                >
                  <div className="inline-flex w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 items-center justify-center text-emerald-400 mx-auto">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-200">Transmission Complete</h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                    Thank you. Your message has been routed successfully. Faizan will review your project requirements and follow up within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-xs font-bold text-sky-400 hover:underline pt-2"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block font-bold">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="e.g. John Doe"
                        className="w-full bg-slate-950/60 border border-white/5 rounded-xl px-4 py-3 text-xs text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-sky-500/40 transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block font-bold">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="e.g. john@company.com"
                        className="w-full bg-slate-950/60 border border-white/5 rounded-xl px-4 py-3 text-xs text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-sky-500/40 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block font-bold">
                      Company Name (Optional)
                    </label>
                    <input
                      type="text"
                      value={formState.company}
                      onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                      placeholder="e.g. Acme Corp"
                      className="w-full bg-slate-950/60 border border-white/5 rounded-xl px-4 py-3 text-xs text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-sky-500/40 transition-colors"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block font-bold">
                      Project Scope &amp; Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Detail your requirements, project stack, timeline, or key objectives..."
                      className="w-full bg-slate-950/60 border border-white/5 rounded-xl px-4 py-3 text-xs text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-sky-500/40 transition-colors resize-none leading-relaxed"
                    />
                  </div>

                  {/* Error Notification */}
                  {status === "error" && (
                    <p className="text-[10px] text-red-400 font-mono">
                      * Please fill out all required fields.
                    </p>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full flex items-center justify-center gap-2 text-xs font-bold text-slate-950 bg-white hover:bg-slate-200 py-3.5 px-6 rounded-xl transition-all duration-300 active:scale-98 disabled:opacity-50"
                  >
                    {status === "submitting" ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                        Routing Message...
                      </>
                    ) : (
                      <>
                        Transmit Scope
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
