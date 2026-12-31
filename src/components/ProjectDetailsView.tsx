'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Ambient from './Ambient';
import Reveal from './Reveal';
import GalleryCarousel from './GalleryCarousel';
import { PROJECTS_DATA, ProjectItem } from '@/utils/constants';

interface Props {
  project: ProjectItem;
}

const ProjectDetailsView = ({ project }: Props) => {
  const idx = PROJECTS_DATA.findIndex((p) => p.id === project.id);
  const next = PROJECTS_DATA[(idx + 1) % PROJECTS_DATA.length];

  return (
    <div className="relative min-h-screen bg-[#070709] text-[#f4f4f6]">
      <Ambient />

      {/* Floating pill nav */}
      <header className="sticky top-0 z-50 pt-4 px-4 md:px-8 pointer-events-none">
        <nav className="pointer-events-auto max-w-[1200px] mx-auto px-4 md:px-6 py-2.5 flex items-center justify-between rounded-full border border-white/[0.14] bg-[#0a0a0d]/85 backdrop-blur-xl">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold tracking-[0.08em] uppercase text-white/80 hover:text-[#c6ff00] transition-colors"
          >
            <span className="text-[15px]">&#8592;</span> All Projects
          </Link>
          <Link href="/" className="flex items-center">
            <Image
              src="/logo-light.png"
              alt="Mihir Zalavadiya"
              width={52}
              height={28}
              className="h-[24px] w-auto object-contain"
            />
          </Link>
        </nav>
      </header>

      <div className="relative z-[1] max-w-[1200px] mx-auto px-6 md:px-10 lg:px-14">
        {/* HERO */}
        <section className="pt-14 pb-11">
          <Reveal>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.12em] uppercase text-[#070709] bg-[#c6ff00] px-3 py-1 rounded-full mb-6">
              {String(idx + 1).padStart(2, '0')} &middot; {project.category}
            </span>
          </Reveal>
          <Reveal delay={30}>
            <h1 className="font-poster uppercase text-[clamp(44px,7vw,86px)] leading-[0.95] tracking-[0.01em] mb-5 max-w-[960px] text-white">
              {project.title}
            </h1>
          </Reveal>
          <Reveal delay={60}>
            <p className="text-lg leading-[1.6] text-white/75 max-w-[680px] mb-8">
              {project.description}
            </p>
          </Reveal>
          <Reveal delay={90}>
            <div className="flex gap-3 flex-wrap">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#c6ff00] text-[#070709] font-mono font-bold text-[12.5px] tracking-[0.08em] uppercase px-6 py-3.5 rounded-full hover:bg-white transition-colors"
                >
                  {project.liveLabel ?? 'Visit Live Site'} <span>&#8599;</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white font-mono font-semibold text-[12.5px] tracking-[0.08em] uppercase px-6 py-3.5 border border-white/[0.22] rounded-full hover:border-[#c6ff00] hover:text-[#c6ff00] transition-colors"
                >
                  View Source Code
                </a>
              )}
            </div>
          </Reveal>
        </section>

        {/* HERO IMAGE */}
        <Reveal>
          <div className="overflow-hidden border border-white/[0.14] bg-[#0b0b0e] mb-14 shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={project.title}
              className="block w-full h-auto"
            />
          </div>
        </Reveal>

        {/* OVERVIEW + CASE STUDY + SIDEBAR */}
        <section className="grid lg:grid-cols-[1fr_310px] gap-12 items-start pb-16">
          <div>
            <Reveal>
              <div className="font-mono text-[12px] font-semibold text-[#c6ff00] tracking-[0.14em] uppercase mb-3">
                {'// OVERVIEW'}
              </div>
              <h2 className="font-poster uppercase text-[32px] tracking-[0.02em] mb-4 text-white">
                Project Overview
              </h2>
              <p className="text-[16px] leading-[1.75] text-white/75 whitespace-pre-line">
                {project.overview}
              </p>
            </Reveal>

            {project.caseStudy && (
              <Reveal>
                <div className="mt-12">
                  <div className="font-mono text-[12px] font-semibold text-[#c6ff00] tracking-[0.14em] uppercase mb-3">
                    {'// CASE STUDY'}
                  </div>
                  <h2 className="font-poster uppercase text-[32px] tracking-[0.02em] mb-5 text-white">
                    Problem to Result
                  </h2>
                  <div className="grid sm:grid-cols-2 border border-white/[0.12] bg-[#0b0b0e]/85 divide-y sm:divide-y-0">
                    {[
                      { label: '01 · PROBLEM', text: project.caseStudy.problem },
                      { label: '02 · BUILT', text: project.caseStudy.built },
                      {
                        label: '03 · CHALLENGE & FIX',
                        text: project.caseStudy.challenge,
                      },
                      { label: '04 · RESULT', text: project.caseStudy.result },
                    ].map((item, i) => (
                      <div
                        key={item.label}
                        className={`p-5 border-white/[0.12] ${
                          i < 2 ? 'sm:border-b' : ''
                        } ${i % 2 === 0 ? 'sm:border-r' : ''}`}
                      >
                        <div className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#c6ff00] mb-2">
                          {item.label}
                        </div>
                        <p className="text-[14.5px] leading-[1.6] text-white/80">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            <Reveal>
              <div className="mt-12">
                <div className="font-mono text-[12px] font-semibold text-[#c6ff00] tracking-[0.14em] uppercase mb-3">
                  {'// FEATURES'}
                </div>
                <h2 className="font-poster uppercase text-[32px] tracking-[0.02em] mb-5 text-white">
                  Key Features
                </h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.keyFeatures.map((f, i) => (
                    <div
                      key={i}
                      className="flex gap-3 items-start p-4 border border-white/[0.12] bg-[#0b0b0e]/80"
                    >
                      <span className="shrink-0 w-5 h-5 bg-[#c6ff00] text-[#070709] grid place-items-center text-[11px] font-extrabold mt-0.5">
                        &#10003;
                      </span>
                      <span className="text-[14px] leading-[1.5] text-white/85">
                        {f}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Sidebar */}
          <Reveal delay={60}>
            <aside className="lg:sticky lg:top-24 border border-white/[0.12] bg-[#0b0b0e]/90 p-6">
              <div className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#c6ff00] mb-3.5">
                TECH STACK
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[12px] font-medium text-white/90 px-2.5 py-1 rounded-full border border-white/[0.14] bg-white/[0.03]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="h-px bg-white/[0.12] my-5" />
              <div className="flex flex-col gap-2.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[#070709] bg-[#c6ff00] px-4 py-3 hover:bg-white transition-colors"
                  >
                    {project.liveLabel ?? 'Live Site'} <span>&#8599;</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-white/85 px-4 py-3 border border-white/[0.18] hover:border-[#c6ff00] hover:text-[#c6ff00] transition-colors"
                  >
                    Source Code <span>&#8599;</span>
                  </a>
                )}
              </div>
            </aside>
          </Reveal>
        </section>

        {/* GALLERY */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="pb-14">
            <Reveal>
              <div className="font-mono text-[12px] font-semibold text-[#c6ff00] tracking-[0.14em] uppercase mb-3">
                {'// GALLERY'}
              </div>
              <h2 className="font-poster uppercase text-[32px] tracking-[0.02em] mb-6 text-white">
                Project Gallery
              </h2>
            </Reveal>
            <Reveal>
              <GalleryCarousel images={project.gallery} title={project.title} />
            </Reveal>
          </section>
        )}

        {/* NEXT PROJECT */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
          className="py-5 pb-18"
        >
          <Link
            href={`/projects/${next.id}`}
            className="group relative flex items-center justify-between p-7 md:p-9 border border-white/[0.12] bg-[#0b0b0e] hover:bg-[#c6ff00]/[0.05] hover:border-[#c6ff00]/55 transition-all"
          >
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#c6ff00] scale-y-0 group-hover:scale-y-100 transition-transform origin-center"
            />
            <div>
              <div className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#c6ff00] mb-1.5">
                NEXT PROJECT
              </div>
              <div className="font-poster uppercase text-[clamp(26px,3.5vw,40px)] leading-none text-white">
                {next.title}
              </div>
            </div>
            <span className="text-[28px] text-[#c6ff00] group-hover:translate-x-1 transition-transform">
              &#8594;
            </span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectDetailsView;
