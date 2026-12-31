import React from 'react';
import Reveal from './Reveal';
import { EXPERIENCE_DATA } from '@/utils/constants';

const Experience = () => {
  return (
    <section id="experience" className="py-16 md:py-24">
      <Reveal>
        <p className="font-mono text-[12.5px] font-semibold text-[#c6ff00] tracking-[0.14em] uppercase mb-5">
          02 &mdash; EXPERIENCE
        </p>
      </Reveal>

      <div className="border border-white/[0.12] bg-[#0b0b0e]/85 backdrop-blur-sm divide-y divide-white/[0.12]">
        {EXPERIENCE_DATA.map((job, i) => (
          <Reveal key={i} delay={i * 40}>
            <div className="p-6 md:p-9 grid md:grid-cols-[84px_1fr] gap-4 md:gap-6 items-start">
              {/* Index marker */}
              <div className="font-mono text-[18px] md:text-[20px] font-bold text-[#c6ff00]">
                [{String(i + 1).padStart(2, '0')}]
              </div>

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <h3 className="font-poster uppercase tracking-[0.02em] text-[clamp(24px,3vw,34px)] leading-none text-white">
                    {job.company} &middot; {job.role}
                  </h3>
                  <span className="font-mono text-[12px] tracking-[0.08em] uppercase text-white/65">
                    {job.period} &middot; {job.location}
                  </span>
                </div>

                <ul className="grid gap-2.5">
                  {job.description.map((point, j) => {
                    const [lead, ...rest] = point.split(' — ');
                    const hasTitle = rest.length > 0;
                    return (
                      <li
                        key={j}
                        className="flex gap-3 text-[14.5px] leading-[1.6] text-white/75"
                      >
                        <span className="text-[#c6ff00] font-bold shrink-0 mt-0.5">
                          &bull;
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
