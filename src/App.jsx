import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { CTAFooter } from './components/CTAFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-[#05050a] text-slate-100 selection:bg-[#7C5CFC]/30 selection:text-[#00F0FF] font-sans relative overflow-hidden">
      {/* Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main>
        <Hero />
        <Services />
        <Projects />
        <Process />
        <Testimonials />
      </main>

      {/* Footer & CTA */}
      <CTAFooter />
    </div>
  );
}
