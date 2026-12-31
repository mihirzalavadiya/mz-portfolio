'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { NAV_LINKS, SITE_CONFIG } from '@/utils/constants';

const DESKTOP_NAV = [
  { label: 'WORK', href: '#projects' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'ABOUT', href: '#about' },
];

const MOBILE_NAV = NAV_LINKS.filter((link) => link.href !== '#home');

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: 0.05 }
    );

    MOBILE_NAV.forEach((link) => {
      const el = document.getElementById(link.href.replace('#', ''));
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const menuVariants: Variants = {
    closed: {
      opacity: 0,
      y: '-100%',
      transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
    },
    open: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <>
      <header className="fixed top-4 md:top-5 left-0 right-0 z-50 px-4 md:px-8 pointer-events-none">
        <nav className="pointer-events-auto max-w-[1200px] mx-auto flex items-center justify-between px-4 md:px-6 py-2.5 rounded-full border border-white/[0.14] bg-[#0a0a0d]/80 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
          {/* Exact user logo, recolored white + lime */}
          <Link
            href="#home"
            className="flex items-center shrink-0 hover:opacity-85 transition-opacity"
            aria-label="Mihir Zalavadiya Home"
          >
            <Image
              src="/logo-light.png"
              alt="Mihir Zalavadiya"
              width={56}
              height={30}
              className="h-[26px] md:h-[28px] w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop center links */}
          <div className="hidden md:flex items-center gap-3 font-mono text-[12px] font-medium tracking-[0.12em]">
            {DESKTOP_NAV.map((link, idx) => {
              const id = link.href.replace('#', '');
              const active = activeSection === id;
              return (
                <React.Fragment key={link.label}>
                  {idx > 0 && <span className="text-white/25">/</span>}
                  <Link
                    href={link.href}
                    className={`relative px-1.5 py-1 transition-colors ${
                      active
                        ? 'text-white'
                        : 'text-white/70 hover:text-[#c6ff00]'
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute left-1/2 -bottom-0.5 -translate-x-1/2 w-1 h-1 rounded-full bg-[#c6ff00]" />
                    )}
                  </Link>
                </React.Fragment>
              );
            })}
            <span className="text-white/25">/</span>
            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-1.5 py-1 text-white/70 hover:text-[#c6ff00] transition-colors"
            >
              RESUME
            </a>
          </div>

          {/* Right CTA */}
          <div className="hidden md:flex items-center">
            <Link
              href="#contact"
              className="inline-flex items-center gap-1.5 font-mono text-[12px] font-bold tracking-[0.08em] uppercase bg-[#c6ff00] text-[#070709] px-4 py-2 rounded-full hover:bg-white transition-colors"
            >
              HIRE ME <span className="text-[13px] leading-none">&#8599;</span>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            className="relative z-50 h-9 w-9 flex items-center justify-center rounded-full bg-white/[0.06] border border-white/15 md:hidden"
          >
            <div className="relative w-4 h-3.5 flex flex-col justify-between">
              <motion.span
                animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block h-[1.5px] w-full bg-white rounded-full origin-center"
              />
              <motion.span
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block h-[1.5px] w-full bg-[#c6ff00] rounded-full"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block h-[1.5px] w-full bg-white rounded-full origin-center"
              />
            </div>
          </button>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#070709] md:hidden"
          >
            <nav className="flex flex-col items-center gap-6">
              {MOBILE_NAV.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-poster text-5xl tracking-[0.02em] uppercase text-white hover:text-[#c6ff00] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center gap-3 mt-6">
                <a
                  href={SITE_CONFIG.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-white/90 px-6 py-3 border border-white/20 rounded-full"
                >
                  Resume &#8599;
                </a>
                <Link
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#070709] bg-[#c6ff00] px-6 py-3 rounded-full"
                >
                  Hire Me &#8599;
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
