'use client';

import Link from 'next/link';
import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';
import { HERO_CONTENT, ABOUT_CONTENT, SITE_CONFIG } from '@/utils/constants';

const Hero = () => {
  const { badge, headline, subtitle, stats } = HERO_CONTENT;
  const { devCard } = ABOUT_CONTENT;

  return (
    <section
      id="home"
      className="grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center py-[72px] lg:py-[92px] min-h-[82vh]"
    >
      {/* LEFT */}
      <div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-[#9b95ff]/45 rounded-full bg-primary/[0.12] text-[13px] font-semibold text-[#dcd9ff] mb-7"
        >
          <span className="w-[7px] h-[7px] rounded-full bg-[#7cf5b0] animate-[pulseDot_1.8s_ease-in-out_infinite]" />
          {badge}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.04, ease: [0.2, 0.7, 0.2, 1] }}
          className="font-display font-bold text-[clamp(46px,6vw,78px)] leading-[1.02] tracking-[-0.03em] mb-6"
        >
          {headline.pre}
          <span
            style={{
              background:
                'linear-gradient(110deg,#b7b3ff,#7c74ff 40%,#5ac8fa)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            {headline.highlight}
          </span>
          {headline.post}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.08, ease: [0.2, 0.7, 0.2, 1] }}
          className="text-lg leading-[1.6] text-white/75 max-w-[490px] mb-9"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.12, ease: [0.2, 0.7, 0.2, 1] }}
          className="flex gap-3.5 flex-wrap"
        >
          <Link
            href="#projects"
            className="inline-flex items-center gap-2.5 bg-white text-[#0a0a0f] font-bold text-[15px] px-6 py-3.5 rounded-xl hover:bg-[#ded9ff] hover:-translate-y-0.5 transition-all"
          >
            View My Work <span className="text-base">&#8594;</span>
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center gap-2.5 text-white font-semibold text-[15px] px-6 py-3.5 border border-white/[0.15] rounded-xl hover:border-white/[0.35] hover:-translate-y-0.5 transition-all"
          >
            Get in Touch
          </Link>
          {SITE_CONFIG.socials.linkedin && (
            <a
              href={SITE_CONFIG.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 text-white/85 font-semibold text-[15px] px-5 py-3.5 border border-white/[0.15] rounded-xl hover:border-[#9b95ff]/55 hover:text-white hover:bg-primary/[0.08] hover:-translate-y-0.5 transition-all"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
              </svg>
              LinkedIn
            </a>
          )}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.16, ease: [0.2, 0.7, 0.2, 1] }}
          className="flex gap-10 mt-14 flex-wrap"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display font-bold text-[30px] text-white">
                {stat.value}
                {stat.accent && (
                  <span className="text-[#a59fff]">{stat.accent}</span>
                )}
              </div>
              <div className="text-[13px] text-white/70 mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* RIGHT — image + code card */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, delay: 0.08, ease: [0.2, 0.7, 0.2, 1] }}
        className="relative w-full max-w-[460px] mx-auto lg:max-w-none lg:mx-0"
      >
        <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
          <div className="relative aspect-[4/5]">
            <Image
              src="/person2.png"
              alt="Mihir Zalavadiya"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              priority
            />
          </div>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(to top, rgba(8,8,10,0.55), transparent 45%)',
            }}
          />
        </div>

        {/* Floating code card */}
        <div className="absolute -bottom-6 -left-6 bg-[rgba(14,14,18,0.9)] backdrop-blur-md border border-white/10 rounded-2xl px-[18px] py-4 font-mono text-[12.5px] leading-[1.7] shadow-[0_20px_40px_rgba(0,0,0,0.5)] animate-[floaty_6s_ease-in-out_infinite] hidden sm:block">
          <div className="text-[#6f6fa0]">
            <span className="text-[#c586ff]">const</span>{' '}
            <span className="text-[#7cc5ff]">developer</span> = {'{'}
          </div>
          <div className="text-[#9a9ac0] pl-3.5">
            role: <span className="text-[#a3e8b0]">&quot;{devCard.role}&quot;</span>,
          </div>
          <div className="text-[#9a9ac0] pl-3.5">
            location:{' '}
            <span className="text-[#a3e8b0]">&quot;{devCard.location}&quot;</span>,
          </div>
          <div className="text-[#9a9ac0] pl-3.5">
            status:{' '}
            <span className="text-[#a3e8b0]">&quot;{devCard.status}&quot;</span>
          </div>
          <div className="text-[#6f6fa0]">{'}'};</div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
