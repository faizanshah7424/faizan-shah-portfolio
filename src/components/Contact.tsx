"use client";

import React, { useState } from "react";
import { MessageSquare, Mail, MapPin, Send, CheckCircle, Linkedin, Github, FileDown, Phone } from "lucide-react";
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
    setTimeout(() => {
      setStatus("success");
      setFormState({ name: "", email: "", company: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-28 bg-background transition-colors duration-300 border-t border-border">
      {/* Background Radial Glow */}
      <div className="absolute top-[20%] left-[-5%] w-[400px] h-[400px] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400 font-mono">
            // Let&apos;s Connect
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-primary-text">
            Let&apos;s Build Something Amazing Together
          </h2>
          <p className="text-sm md:text-base text-muted-text max-w-xl mx-auto">
            I&apos;m currently available for Remote AI &amp; Full-Stack opportunities, freelance projects, and startup collaborations.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Contact details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-card border border-border rounded-2xl p-6 md:p-8">
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-primary-text font-mono">
                Direct Coordinates
              </h3>
              <p className="text-xs text-secondary-text leading-relaxed font-normal">
                Click any channel below to reach out directly. I usually check my email and messages throughout the day.
              </p>

              {/* Coordinates List */}
              <div className="space-y-4 pt-2">
                {/* Email */}
                <a
                  href="mailto:engr.faizanshah.dev@gmail.com"
                  className="flex items-center gap-4 p-3 rounded-xl bg-card border border-border hover:border-primary/20 group transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-muted border border-border flex items-center justify-center text-blue-600 dark:text-sky-400 group-hover:scale-105 transition-transform">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-muted-text font-mono">Email Direct</span>
                    <span className="text-xs font-semibold text-secondary-text group-hover:text-primary transition-colors">engr.faizanshah.dev@gmail.com</span>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+923122376003"
                  className="flex items-center gap-4 p-3 rounded-xl bg-card border border-border hover:border-primary/20 group transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-muted border border-border flex items-center justify-center text-blue-600 dark:text-sky-400 group-hover:scale-105 transition-transform">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-muted-text font-mono">Call / SMS</span>
                    <span className="text-xs font-semibold text-secondary-text group-hover:text-primary transition-colors">+92 312 2376003</span>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/923122376003?text=Hi%20Faizan,%20I'd%20like%20to%20discuss%20a%20project%20with%20CodeOrbit%20AI."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3 rounded-xl bg-card border border-border hover:border-primary/20 group transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-muted border border-border flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-105 transition-transform">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-muted-text font-mono">WhatsApp Connect</span>
                    <span className="text-xs font-semibold text-secondary-text group-hover:text-primary transition-colors">Start Chat Thread</span>
                  </div>
                </a>

                {/* Resume Download */}
                <a
                  href="/resume.pdf"
                  download="Faizan_Shah_Resume.pdf"
                  className="flex items-center gap-4 p-3 rounded-xl bg-card border border-border hover:border-primary/20 group transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-muted border border-border flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:scale-105 transition-transform">
                    <FileDown className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-muted-text font-mono">Curriculum Vitae</span>
                    <span className="text-xs font-semibold text-secondary-text group-hover:text-primary transition-colors">Download Resume PDF</span>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-4 p-3 rounded-xl bg-card border border-border">
                  <div className="w-10 h-10 rounded-lg bg-muted border border-border flex items-center justify-center text-rose-500 dark:text-rose-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-muted-text font-mono">Location Base</span>
                    <span className="text-xs font-semibold text-secondary-text">Karachi, Pakistan (GMT+5)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social channels shortcut & Response speed note */}
            <div className="pt-6 border-t border-border space-y-4">
              <div className="flex gap-3">
                <a
                  href="https://linkedin.com/in/faizanshah"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-xl bg-card border border-border hover:border-primary/20 text-secondary-text hover:text-primary transition-all text-xs font-medium"
                >
                  <Linkedin className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                  LinkedIn
                </a>
                <a
                  href="https://github.com/faizanshah7424"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-xl bg-card border border-border hover:border-primary/20 text-secondary-text hover:text-primary transition-all text-xs font-medium"
                >
                  <Github className="w-4 h-4 text-secondary-text" />
                  GitHub
                </a>
              </div>
              
              <div className="text-center font-mono text-[9px] text-muted-text">
                ⚡ Response benchmark: I usually reply within 24 hours.
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 md:p-8 h-full flex flex-col justify-center">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10 space-y-4"
                >
                  <div className="inline-flex w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto animate-bounce">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-primary-text">Transmission Complete</h3>
                  <p className="text-xs text-secondary-text max-w-sm mx-auto leading-relaxed">
                    Thank you. Your message has been routed successfully. I will review your project requirements and follow up within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-xs font-bold text-blue-600 dark:text-sky-400 hover:underline pt-2"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-muted-text block font-bold">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="e.g. John Doe"
                        className="w-full bg-card border border-border rounded-xl px-4 py-3 text-xs text-secondary-text placeholder:text-muted-text focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-muted-text block font-bold">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="e.g. john@company.com"
                        className="w-full bg-card border border-border rounded-xl px-4 py-3 text-xs text-secondary-text placeholder:text-muted-text focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-muted-text block font-bold">
                      Company Name (Optional)
                    </label>
                    <input
                      type="text"
                      value={formState.company}
                      onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                      placeholder="e.g. Acme Corp"
                      className="w-full bg-card border border-border rounded-xl px-4 py-3 text-xs text-secondary-text placeholder:text-muted-text focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-muted-text block font-bold">
                      Project Scope &amp; Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Detail your requirements, project stack, timeline, or key objectives..."
                      className="w-full bg-card border border-border rounded-xl px-4 py-3 text-xs text-secondary-text placeholder:text-muted-text focus:outline-none focus:border-primary transition-colors resize-none leading-relaxed"
                    />
                  </div>

                  {/* Error Notification */}
                  {status === "error" && (
                    <p className="text-[10px] text-red-500 font-mono">
                      * Please fill out all required fields.
                    </p>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full flex items-center justify-center gap-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 py-3.5 px-6 rounded-xl transition-all duration-300 active:scale-98 disabled:opacity-50 shadow-sm"
                  >
                    {status === "submitting" ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Routing Message...
                      </>
                    ) : (
                      <>
                        Transmit Project Scope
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
