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
    <div className="relative min-h-screen bg-[#08080a] text-[#ededf2]">
      <Ambient />
      <Header />
      <main className="relative z-[1] max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default PortfolioContainer;
