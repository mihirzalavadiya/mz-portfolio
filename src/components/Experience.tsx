import React from 'react';
import Reveal from './Reveal';
import { EXPERIENCE_DATA } from '@/utils/constants';

const Experience = () => {
  return (
    <section id="experience" className="py-24">
      <Reveal>
        <p className="font-mono text-[13px] text-primary tracking-[0.12em] mb-4">
          02 &mdash; CAREER PATH
        </p>
      </Reveal>
      <Reveal>
        <h2 className="font-display font-bold text-[clamp(30px,3.4vw,44px)] tracking-[-0.02em] mb-13">
          Professional experience
        </h2>
      </Reveal>

      <div className="relative">
        {EXPERIENCE_DATA.map((job, i) => (
          <Reveal key={i}>
            <div className="grid md:grid-cols-[220px_1fr] gap-10 pb-11 border-l border-white/[0.08] pl-9 ml-1.5 relative">
              <span className="absolute -left-[6px] top-1 w-[11px] h-[11px] rounded-full bg-primary shadow-[0_0_0_4px_rgba(124,116,255,0.15)]" />
              <div>
                <div className="font-mono text-[13px] text-white/50 mb-2">
                  {job.period}
                </div>
                <div className="text-sm font-semibold text-[#c9c5ff]">
                  {job.company}
                </div>
                <div className="text-[13px] text-white/45 mt-0.5">
                  {job.location}
                </div>
              </div>
              <div>
                <h3 className="font-display font-semibold text-[22px] text-white mb-4">
                  {job.role}
                </h3>
                <ul className="flex flex-col gap-3">
                  {job.description.map((point, j) => {
                    const [lead, ...rest] = point.split(' — ');
                    const hasTitle = rest.length > 0;
                    return (
                      <li
                        key={j}
                        className="flex gap-3 text-[15px] leading-[1.55] text-white/70"
                      >
                        <span className="text-primary shrink-0 mt-0.5">
                          &#9656;
                        </span>
                        <span>
                          {hasTitle ? (
                            <>
                              <span className="font-semibold text-white">
                                {lead}
                              </span>
                              {` — ${rest.join(' — ')}`}
                            </>
                          ) : (
                            point
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Experience;
