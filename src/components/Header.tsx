'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { NAV_LINKS, SITE_CONFIG } from '@/utils/constants';

const NAV = NAV_LINKS.filter((link) => link.href !== '#home');

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
  }, [isOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-20% 0px -35% 0px', threshold: 0.1 }
    );

    NAV.forEach((link) => {
      const el = document.getElementById(link.href.replace('#', ''));
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const menuVariants: Variants = {
    closed: {
      opacity: 0,
      y: '-100%',
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
    open: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <>
      <nav className="sticky top-0 z-50 backdrop-blur-lg bg-[rgba(8,8,10,0.55)] border-b border-white/[0.06]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="#home" className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="Mihir Zalavadiya"
              width={64}
              height={20}
              priority
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-9">
            <div className="flex gap-8 text-sm font-medium">
              {NAV.map((link) => {
                const id = link.href.replace('#', '');
                const active = activeSection === id;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`transition-colors ${
                      active ? 'text-white' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
            <div className="flex items-center gap-3">
              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13.5px] font-semibold text-white/85 px-4 py-2 border border-white/[0.12] rounded-[10px] hover:border-white/[0.28] hover:text-white transition-colors"
              >
                Resume
              </a>
              <Link
                href="#contact"
                className="text-[13.5px] font-semibold text-[#0a0a0f] bg-white px-4 py-2 rounded-[10px] hover:bg-[#ded9ff] transition-colors"
              >
                Hire Me
              </Link>
            </div>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            className="relative z-50 h-10 w-10 flex items-center justify-center rounded-full bg-white/[0.06] border border-white/10 md:hidden"
          >
            <div className="relative w-5 h-4 flex flex-col justify-between">
              <motion.span
                animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="block h-0.5 w-full bg-white rounded-full origin-center"
              />
              <motion.span
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block h-0.5 w-full bg-white rounded-full"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="block h-0.5 w-full bg-white rounded-full origin-center"
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#08080a] md:hidden"
          >
            <nav className="flex flex-col items-center gap-8">
              {NAV.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-display text-3xl font-bold text-white hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center gap-3 mt-4">
                <a
                  href={SITE_CONFIG.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-semibold text-white/85 px-6 py-3 border border-white/[0.15] rounded-xl"
                >
                  Resume
                </a>
                <Link
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-semibold text-[#0a0a0f] bg-white px-6 py-3 rounded-xl"
                >
                  Hire Me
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
