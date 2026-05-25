/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import ProjectsGrid from './components/ProjectsGrid';
import Timeline from './components/Timeline';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  // Helper to scroll to section from home CTAs with navbar offsets
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-deep-dark text-white font-sans overflow-x-hidden selection:bg-emerald-500/20 selection:text-white">
      {/* Sticky Top-level Navigation bar */}
      <Navbar />

      {/* Main layout contents */}
      <main>
        {/* Hero Banner Showcase */}
        <Hero 
          onViewWorkClick={() => scrollTo('projects')}
          onContactClick={() => scrollTo('contact')}
        />

        {/* Tech Stack Capabilities Segment */}
        <TechStack />

        {/* Bento Grid layout of Web3, AI, IoT, & Mobile Applications */}
        <ProjectsGrid />

        {/* Professional & Academic Timeline Integration */}
        <Timeline />

        {/* Dynamic Contact Submissions Desk */}
        <ContactSection />
      </main>

      {/* Elegant Bottom Footer */}
      <Footer />
    </div>
  );
}
