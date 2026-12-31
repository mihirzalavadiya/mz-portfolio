import React from 'react';
import Reveal from './Reveal';
import { ABOUT_CONTENT } from '@/utils/constants';

const About = () => {
  const { headline, description, techStackTitle, skillGroups, stats } =
    ABOUT_CONTENT;

  return (
    <section id="about" className="py-24">
      <Reveal>
        <p className="font-mono text-[13px] font-medium text-[#b4afff] tracking-[0.12em] mb-4">
          01 &mdash; ABOUT &amp; SKILLS
        </p>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Left */}
        <div>
          <Reveal>
            <h2 className="font-display font-bold text-[clamp(30px,3.4vw,44px)] leading-[1.1] tracking-[-0.02em] mb-6">
              {headline}
            </h2>
          </Reveal>
          {description.map((para, i) => (
            <Reveal key={i}>
              <p className="text-[16.5px] leading-[1.7] text-white/75 mb-4.5">
                {para}
              </p>
            </Reveal>
          ))}

          <Reveal>
            <div className="mt-8 grid grid-cols-2 gap-3.5">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-white/[0.11] rounded-2xl p-[18px] bg-white/[0.02]"
                >
                  <div className="font-display font-bold text-2xl text-white">
                    {stat.value}
                  </div>
                  <div className="text-[13px] text-white/70 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right — Grouped Skills for fast recruiter scanning */}
        <Reveal>
          <div className="border border-white/[0.11] rounded-[20px] p-6 bg-white/[0.02]">
            <div className="font-mono text-[13px] font-medium text-[#b4afff] mb-5">
              {'// '}
              {techStackTitle}
            </div>
            <div className="flex flex-col gap-5">
              {skillGroups.map((group) => (
                <div key={group.category}>
                  <div className="font-mono text-[11.5px] font-medium uppercase tracking-[0.08em] text-white/70 mb-2.5">
                    {group.category}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[13px] font-medium text-white/90 px-3 py-2 border border-white/[0.12] rounded-[10px] bg-white/[0.03] hover:border-[#9b95ff]/55 hover:text-white hover:bg-primary/[0.1] transition-colors"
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
      </div>
    </section>
  );
};

export default About;
