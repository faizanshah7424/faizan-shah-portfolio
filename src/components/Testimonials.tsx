"use client";

import React from "react";
import { Quote, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Faizan delivered our clinical intake and AI summary engine 2 weeks ahead of schedule. The system is saving our medical staff over 2 hours of documentation time every single day.",
    author: "Dr. Sarah Carter",
    role: "Clinical Director",
    company: "ApexHealth Clinics",
    metric: "2h Saved/Day",
    avatarColor: "from-emerald-500 to-teal-600"
  },
  {
    quote: "The automated forecasting algorithms and Pinecone search integrations Faizan built for our portal have transformed our client reports. Our dashboard load times dropped by 65%.",
    author: "Jameson Vance",
    role: "VP of Engineering",
    company: "FinFlow Advisors",
    metric: "65% Speed Up",
    avatarColor: "from-sky-400 to-blue-600"
  },
  {
    quote: "The custom size recommendations built by CodeOrbit AI has driven checkout conversions up by 18%. The UI details are flawless and Stripe payments run with 100% security.",
    author: "Amina Malik",
    role: "Founder",
    company: "Baby Baba Clothing",
    metric: "+18% Conversion",
    avatarColor: "from-violet-500 to-fuchsia-600"
  },
  {
    quote: "We commissioned CodeOrbit AI to build our IoT tank sensor monitoring agent. Defects were reduced to zero in our first month of operation thanks to real-time notification alerts.",
    author: "Robert Chen",
    role: "Operations Manager",
    company: "Metashield Plating",
    metric: "0 defects",
    avatarColor: "from-amber-400 to-orange-600"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-28 bg-slate-950 border-t border-white/5">
      {/* Background Glow */}
      <div className="absolute top-[30%] right-[-10%] w-[400px] h-[400px] rounded-full bg-blue-600/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 font-mono">
            // Client Testimonials
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-gradient-premium">
            Trusted by Leaders &amp; Startups
          </h2>
          <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto">
            Reviews from founders, medical professionals, and engineering managers detailing operational gains and project success.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((test, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={test.author}
              className="glass-card rounded-2xl p-6 md:p-8 border border-white/5 flex flex-col justify-between hover:border-sky-500/20 group relative overflow-hidden"
            >
              {/* Corner quote mark */}
              <Quote className="absolute top-6 right-6 w-16 h-16 text-white/[0.02] pointer-events-none group-hover:text-sky-500/[0.02] transition-colors" />

              <div className="space-y-6">
                {/* Metric Badge */}
                <div className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-sky-400 bg-sky-500/10 border border-sky-500/20 px-2.5 py-1 rounded-md">
                  <Sparkles className="w-3 h-3" />
                  {test.metric}
                </div>

                {/* Quote Text */}
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-normal italic">
                  &ldquo;{test.quote}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-8 border-t border-white/5 mt-6">
                {/* Gradient initial avatar */}
                <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${test.avatarColor} p-[1px] flex items-center justify-center`}>
                  <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">
                    <span className="text-xs font-bold text-slate-300">
                      {test.author.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-200">
                    {test.author}
                  </h4>
                  <p className="text-[10px] text-slate-500">
                    {test.role} at <span className="text-slate-400">{test.company}</span>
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
