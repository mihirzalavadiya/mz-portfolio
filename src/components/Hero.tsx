'use client';

import Link from 'next/link';
import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';
import { HERO_CONTENT, ABOUT_CONTENT } from '@/utils/constants';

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
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.2, 0.7, 0.2, 1] }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-primary/35 rounded-full bg-primary/[0.08] text-[13px] font-semibold text-[#c9c5ff] mb-7"
        >
          <span className="w-[7px] h-[7px] rounded-full bg-[#7cf5b0] animate-[pulseDot_1.8s_ease-in-out_infinite]" />
          {badge}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.2, 0.7, 0.2, 1] }}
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
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: [0.2, 0.7, 0.2, 1] }}
          className="text-lg leading-[1.6] text-white/60 max-w-[490px] mb-9"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24, ease: [0.2, 0.7, 0.2, 1] }}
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
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.32, ease: [0.2, 0.7, 0.2, 1] }}
          className="flex gap-10 mt-14 flex-wrap"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display font-bold text-[30px] text-white">
                {stat.value}
                <span className="text-primary">{stat.accent}</span>
              </div>
              <div className="text-[13px] text-white/50 mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* RIGHT — image + code card */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
        className="relative"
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
