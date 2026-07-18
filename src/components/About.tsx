import React from 'react';
import Reveal from './Reveal';
import { ABOUT_CONTENT } from '@/utils/constants';

const About = () => {
  const { headline, description, techStackTitle, skills, stats } =
    ABOUT_CONTENT;

  return (
    <section id="about" className="py-24">
      <Reveal>
        <p className="font-mono text-[13px] text-primary tracking-[0.12em] mb-4">
          01 &mdash; ABOUT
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
              <p className="text-[16.5px] leading-[1.7] text-white/60 mb-4.5">
                {para}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Right */}
        <Reveal>
          <div className="font-mono text-[13px] text-white/50 mb-4.5">
            // {techStackTitle}
          </div>
          <div className="flex flex-wrap gap-2.5">
            {skills.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[13.5px] font-medium text-white/85 px-3.5 py-2.5 border border-white/10 rounded-[10px] bg-white/[0.02] hover:border-primary/50 hover:text-white hover:bg-primary/[0.08] transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="border border-white/[0.08] rounded-2xl p-[18px]"
              >
                <div className="font-display font-bold text-2xl text-white">
                  {stat.value}
                </div>
                <div className="text-[13px] text-white/55 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
