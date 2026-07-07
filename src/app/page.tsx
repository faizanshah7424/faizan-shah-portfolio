import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import AIExpertise from "@/components/AIExpertise";
import Projects from "@/components/Projects";
import Github from "@/components/Github";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col justify-between selection:bg-sky-500/20 selection:text-sky-300">
      {/* Navigation bar */}
      <Navbar />

      {/* Main Page Layout */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About Me Section */}
        <About />

        {/* 3. Tech Stack Section */}
        <TechStack />

        {/* 4. AI Expertise Section */}
        <AIExpertise />

        {/* 5. Featured Projects Section */}
        <Projects />

        {/* 6. GitHub Contribution Section */}
        <Github />

        {/* 7. Services & Consultations */}
        <Services />

        {/* 8. Client Testimonials */}
        <Testimonials />

        {/* 9. Contact Coordination Form */}
        <Contact />
      </main>

      {/* 10. Footer Section */}
      <Footer />
    </div>
  );
}
