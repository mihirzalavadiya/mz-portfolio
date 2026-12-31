'use client';

import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';

const TICKER_ITEMS = [
  'REACT',
  'NEXT.JS',
  'TYPESCRIPT',
  'SPRING BOOT',
  'FINTECH',
  'POSTGRESQL',
  'REDUX',
  'TAILWIND',
];

const Hero = () => {
  const repeatedTicker = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section
      id="home"
      className="relative w-full h-[100svh] min-h-[680px] max-h-[960px] flex flex-col justify-between overflow-hidden pt-20 md:pt-22"
    >
      {/* Poster center stage — tight unified poster lockup matching mockup */}
      <div className="relative flex-1 min-h-0 flex flex-col items-center justify-end max-w-[1440px] w-full mx-auto px-4 md:px-10 select-none overflow-hidden">
        {/* Subtle atmospheric aura behind head & shoulders */}
        <div
          aria-hidden="true"
          className="absolute bottom-[18%] left-1/2 -translate-x-1/2 w-[340px] sm:w-[480px] md:w-[660px] h-[340px] sm:h-[440px] md:h-[520px] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(closest-side, rgba(198,255,0,0.12), rgba(198,255,0,0.03) 55%, transparent)',
            filter: 'blur(30px)',
          }}
        />

        {/* Layer 1 (back): WIDER giant condensed "MIHIR" brought closer to FRONTEND */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
          className="absolute top-[15%] sm:top-[11%] md:top-[8.5%] left-0 right-0 z-10 flex justify-center pointer-events-none"
        >
          <span className="font-poster uppercase text-white leading-[0.82] tracking-[0.035em] text-[clamp(124px,30vw,375px)]">
            MIHIR
          </span>
        </motion.div>

        {/* Crisp flat rotating acid-lime sticker hugging the right edge of R */}
        <motion.a
          href="#contact"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.38, delay: 0.1 }}
          aria-label="Open to work 2026 — contact Mihir"
          className="hidden sm:flex absolute right-[8%] md:right-[13%] lg:right-[18.5%] top-[40%] md:top-[44%] z-30 w-[94px] h-[94px] md:w-[112px] md:h-[112px] rounded-full bg-[#c6ff00] text-[#070709] items-center justify-center hover:scale-105 transition-transform"
        >
          <svg
            viewBox="0 0 120 120"
            className="w-full h-full sticker-spin"
            aria-hidden="true"
          >
            <defs>
              <path
                id="openToWorkPath"
                d="M 60, 60 m -41, 0 a 41,41 0 1,1 82,0 a 41,41 0 1,1 -82,0"
              />
            </defs>
            <text
              fill="#070709"
              fontSize="11.2"
              fontWeight="800"
              letterSpacing="2.4"
              className="font-mono uppercase"
            >
              <textPath href="#openToWorkPath" startOffset="2%">
                OPEN TO WORK &bull; 2026 &bull;
              </textPath>
            </text>
          </svg>
          <span
            aria-hidden="true"
            className="absolute text-2xl font-bold text-[#070709] leading-none"
          >
            &#10035;
          </span>
        </motion.a>

        {/* Layer 2 (middle): Close-up monumental HD grey-suit cutout portrait */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.04, ease: [0.2, 0.7, 0.2, 1] }}
          className="absolute bottom-[-12%] sm:bottom-[-20%] md:bottom-[-28%] left-1/2 -translate-x-1/2 z-20 h-[96%] sm:h-[116%] md:h-[132%] aspect-[3/4] max-w-[120vw] pointer-events-none"
        >
          <Image
            src="/person-suit-final.png"
            alt="Mihir Zalavadiya — Full-Stack Engineer"
            fill
            priority
            quality={95}
            sizes="(max-width: 640px) 115vw, (max-width: 1024px) 680px, 840px"
            className="object-contain object-top"
          />
        </motion.div>

        {/* Layer 3 (front): NARROWER "FRONTEND" brought up tighter toward MIHIR */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: [0.2, 0.7, 0.2, 1] }}
          className="relative z-30 w-full flex justify-center pointer-events-none pb-3 sm:pb-12 md:pb-16"
        >
          <h1 className="font-poster uppercase text-white leading-[0.82] tracking-[0.005em] text-[clamp(56px,13.2vw,166px)] drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
            FULLSTACK
          </h1>
        </motion.div>

        {/* Bottom-left & bottom-right corner metadata aligned with lower poster edge */}
        <div className="relative z-30 w-full flex items-end justify-between gap-3 pb-3 sm:pb-0 px-1 md:px-2 sm:pointer-events-none sm:static">
          <div className="sm:absolute sm:left-6 md:left-10 sm:bottom-6 z-30 font-mono text-[10.5px] sm:text-[11.5px] md:text-[12.5px] tracking-[0.12em] uppercase text-white/75 leading-[1.55]">
            <div>BANGALORE &middot; 12.97&deg; N</div>
            <div className="text-white/95">4+ YRS @ KRISTAL.AI</div>
          </div>

          <div className="sm:absolute sm:right-6 md:right-10 sm:bottom-6 z-30 flex flex-col sm:flex-row items-end sm:items-center gap-2 pointer-events-auto">
            <a
              href="#contact"
              className="sm:hidden inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold tracking-[0.08em] uppercase bg-[#c6ff00] text-[#070709] px-3 py-1 rounded-full"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#070709] animate-[pulseDot_1.6s_ease-in-out_infinite]" />
              OPEN 2026
            </a>

            <div className="font-mono text-[10.5px] sm:text-[11.5px] md:text-[12.5px] font-semibold tracking-[0.1em] uppercase px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#c6ff00]/45 bg-[#0c0e06]/85 backdrop-blur-md text-white whitespace-nowrap">
              <span className="text-[#c6ff00]">END-TO-END</span> BUILDER
            </div>
          </div>
        </div>
      </div>

      {/* Full-bleed single-row acid-lime infinite marquee ticker */}
      <div className="relative z-30 shrink-0 w-full bg-[#c6ff00] text-[#070709] border-y border-[#c6ff00] py-2.5 md:py-3 overflow-hidden">
        <div className="marquee-track flex flex-nowrap items-center">
          {repeatedTicker.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex shrink-0 items-center gap-6 md:gap-8 pr-6 md:pr-8 font-mono text-[12px] md:text-[13.5px] font-extrabold tracking-[0.14em] uppercase whitespace-nowrap"
            >
              {item}
              <span aria-hidden="true" className="text-[11px]">
                &#10022;
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
