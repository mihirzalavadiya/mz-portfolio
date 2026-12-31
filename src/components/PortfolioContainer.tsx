import React from 'react';
import Ambient from './Ambient';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Experience from './Experience';
import Projects from './Projects';
import Contact from './Contact';
import Footer from './Footer';

const PortfolioContainer = () => {
  return (
    <div className="relative min-h-screen bg-[#070709] text-[#f4f4f6]">
      <Ambient />
      <Header />
      <main className="relative z-[1]">
        {/* Full-bleed poster hero */}
        <Hero />

        {/* Structured content sections */}
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-14">
          <About />
          <Experience />
          <Projects />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PortfolioContainer;
