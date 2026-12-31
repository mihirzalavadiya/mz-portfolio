import React from 'react';
import Image from 'next/image';
import Reveal from './Reveal';
import { ABOUT_CONTENT, PROJECTS_DATA } from '@/utils/constants';

const About = () => {
  const { skillGroups } = ABOUT_CONTENT;

  return (
    <section id="about" className="py-20 md:py-24">
      <Reveal>
        <p className="font-mono text-[12.5px] font-semibold text-[#c6ff00] tracking-[0.14em] uppercase mb-5">
          01 &mdash; ABOUT &amp; SKILLS
        </p>
      </Reveal>

      <Reveal>
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] border border-white/[0.12] bg-[#0b0b0e]/85 backdrop-blur-sm">
          {/* Left: mini suit cutout portrait + intro + lime stat pills */}
          <div className="p-6 md:p-9 flex flex-col sm:flex-row gap-6 md:gap-8 items-start border-b lg:border-b-0 lg:border-r border-white/[0.12]">
            <div className="relative w-[152px] h-[152px] sm:w-[176px] sm:h-[176px] shrink-0 overflow-hidden border border-white/[0.14] bg-gradient-to-b from-[#171913] to-[#0a0a0c]">
              <Image
                src="/person-suit-about-final.png"
                alt="Mihir Zalavadiya"
                fill
                quality={95}
                sizes="176px"
                className="object-contain object-bottom"
              />
            </div>

            <div className="flex flex-col justify-between min-w-0">
              <div>
                <h2 className="font-display font-bold text-[clamp(24px,2.8vw,34px)] leading-[1.12] tracking-[-0.02em] text-white mb-3">
                  Mihir Zalavadiya &mdash;{' '}
                  <span className="whitespace-nowrap">Full-Stack</span> Engineer
                </h2>
                <p className="text-[15px] leading-[1.65] text-white/75 mb-5 max-w-[420px]">
                  4+ years building data-dense fintech products at{' '}
                  <span className="text-white font-semibold">Kristal.AI</span>,
                  Bangalore. Focused on fast, accessible interfaces with React,
                  Next.js, TypeScript, and Spring Boot.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="font-mono text-[11.5px] font-bold tracking-[0.06em] uppercase px-3 py-1.5 rounded-full bg-[#c6ff00] text-[#070709]">
                  4+ YRS
                </span>
                <span className="font-mono text-[11.5px] font-bold tracking-[0.06em] uppercase px-3 py-1.5 rounded-full bg-[#c6ff00] text-[#070709]">
                  UI + BACKEND
                </span>
                <span className="font-mono text-[11.5px] font-bold tracking-[0.06em] uppercase px-3 py-1.5 rounded-full bg-[#c6ff00] text-[#070709]">
                  {PROJECTS_DATA.length} PROJECTS
                </span>
              </div>
            </div>
          </div>

          {/* Right: Grouped monospace skill pills */}
          <div className="p-6 md:p-9 flex flex-col justify-center gap-5">
            {skillGroups.map((group) => (
              <div key={group.category}>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white/60 mb-2.5">
                  {group.category}
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[12.5px] font-medium text-white/90 px-3 py-1.5 rounded-full border border-[#c6ff00]/30 bg-[#0e100a] hover:border-[#c6ff00] hover:text-[#c6ff00] transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default About;
