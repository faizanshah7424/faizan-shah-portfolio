import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import WhyWorkWithMe from "@/components/WhyWorkWithMe";
import AIExpertise from "@/components/AIExpertise";
import Projects from "@/components/Projects";
import Github from "@/components/Github";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-primary-text flex flex-col justify-between selection:bg-sky-500/20 selection:text-sky-600 dark:selection:text-sky-300 transition-colors duration-300">
      {/* Navigation bar & Scroll progress indicator */}
      <Navbar />

      {/* Main Page Layout */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About Me Section */}
        <About />

        {/* 3. Tech Stack Section */}
        <TechStack />

        {/* 4. Why Work With Me Section */}
        <WhyWorkWithMe />

        {/* 5. AI Expertise Section */}
        <AIExpertise />

        {/* 6. Featured Case Studies Section */}
        <Projects />

        {/* 7. GitHub Contribution Section */}
        <Github />

        {/* 8. Services & Consultations */}
        <Services />

        {/* 9. Client References & Trust */}
        <Testimonials />

        {/* 10. Contact Coordination Form */}
        <Contact />
      </main>

      {/* 11. Footer Section */}
      <Footer />
    </div>
  );
}
