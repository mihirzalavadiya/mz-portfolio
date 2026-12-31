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
    <div className="relative min-h-screen bg-[#08080a] text-[#ededf2]">
      <Ambient />

      {/* NAV */}
      <nav className="sticky top-0 z-50 backdrop-blur-lg bg-[rgba(8,8,10,0.55)] border-b border-white/[0.06]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-14 py-4 flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/75 hover:text-white transition-colors"
          >
            <span className="text-[17px]">&#8592;</span> All Projects
          </Link>
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="Mihir Zalavadiya"
              width={60}
              height={20}
            />
          </Link>
        </div>
      </nav>

      <div className="relative z-[1] max-w-[1200px] mx-auto px-6 md:px-10 lg:px-14">
        {/* HERO */}
        <section className="pt-16 pb-11">
          <Reveal>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.1em] uppercase text-[#c4bfff] px-3 py-1.5 border border-[#9b95ff]/40 bg-primary/[0.1] rounded-full mb-6">
              {project.category}
            </span>
          </Reveal>
          <Reveal delay={30}>
            <h1 className="font-display font-bold text-[clamp(40px,5.5vw,68px)] leading-[1.03] tracking-[-0.03em] mb-5 max-w-[900px]">
              {project.title}
            </h1>
          </Reveal>
          <Reveal delay={60}>
            <p className="text-lg leading-[1.6] text-white/75 max-w-[660px] mb-8">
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
                  className="inline-flex items-center gap-2.5 bg-white text-[#0a0a0f] font-bold text-[15px] px-5.5 py-3.5 rounded-xl hover:bg-[#ded9ff] hover:-translate-y-0.5 transition-all"
                >
                  {project.liveLabel ?? 'Visit Live Site'} <span>&#8599;</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white font-semibold text-[15px] px-5.5 py-3.5 border border-white/[0.15] rounded-xl hover:border-white/[0.35] hover:-translate-y-0.5 transition-all"
                >
                  View Source Code
                </a>
              )}
            </div>
          </Reveal>
        </section>

        {/* HERO IMAGE */}
        <Reveal>
          <div className="rounded-[22px] overflow-hidden border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.5)] mb-16 bg-white/[0.02]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={project.title}
              className="block w-full h-auto"
            />
          </div>
        </Reveal>

        {/* OVERVIEW + SIDEBAR */}
        <section className="grid lg:grid-cols-[1fr_320px] gap-14 items-start pb-16">
          <div>
            <Reveal>
              <div className="font-mono text-[13px] text-[#b4afff] tracking-[0.1em] mb-3.5">
                {'// OVERVIEW'}
              </div>
              <h2 className="font-display font-semibold text-[26px] mb-4">
                Project Overview
              </h2>
              <p className="text-[16.5px] leading-[1.75] text-white/75 whitespace-pre-line">
                {project.overview}
              </p>
            </Reveal>
            {project.caseStudy && (
              <Reveal>
                <div className="mt-11">
                  <div className="font-mono text-[13px] text-[#b4afff] tracking-[0.1em] mb-3.5">
                    {'// CASE STUDY'}
                  </div>
                  <h2 className="font-display font-semibold text-[26px] mb-5.5">
                    Problem to Result
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {[
                      { label: '01 · Problem', text: project.caseStudy.problem },
                      { label: '02 · What I Built', text: project.caseStudy.built },
                      {
                        label: '03 · Challenge & Fix',
                        text: project.caseStudy.challenge,
                      },
                      { label: '04 · Result', text: project.caseStudy.result },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="p-5 border border-white/[0.09] rounded-[14px] bg-white/[0.02]"
                      >
                        <div className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#b4afff] mb-2">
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
              <div className="mt-11">
                <div className="font-mono text-[13px] text-[#b4afff] tracking-[0.1em] mb-3.5">
                  {'// FEATURES'}
                </div>
                <h2 className="font-display font-semibold text-[26px] mb-5.5">
                  Key Features
                </h2>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {project.keyFeatures.map((f, i) => (
                    <div
                      key={i}
                      className="flex gap-3 items-start p-4 border border-white/[0.08] rounded-[13px] bg-white/[0.02]"
                    >
                      <span className="shrink-0 w-[22px] h-[22px] rounded-[7px] bg-primary/15 text-[#b7b3ff] grid place-items-center text-xs font-bold">
                        &#10003;
                      </span>
                      <span className="text-[14.5px] leading-[1.45] text-white/80">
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
            <aside className="lg:sticky lg:top-24 border border-white/[0.11] rounded-[20px] p-6.5 bg-white/[0.025]">
              <div className="font-mono text-xs font-medium text-white/70 mb-3.5">
                TECH STACK
              </div>
              <div className="flex flex-wrap gap-2.5 mb-6.5">
                {project.techStack.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[12.5px] font-medium text-white/90 px-3 py-1.5 border border-white/[0.12] rounded-[9px] bg-white/[0.03]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="h-px bg-white/[0.1] my-5.5" />
              <div className="flex flex-col gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-sm font-semibold text-white px-4 py-3 rounded-[11px] bg-primary/[0.16] border border-[#9b95ff]/40 hover:bg-primary/25 transition-colors"
                  >
                    {project.liveLabel ?? 'Live Site'} <span>&#8599;</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-sm font-semibold text-white/85 px-4 py-3 rounded-[11px] border border-white/[0.12] hover:border-white/30 hover:text-white transition-colors"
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
              <div className="font-mono text-[13px] text-[#b4afff] tracking-[0.1em] mb-3.5">
                {'// GALLERY'}
              </div>
              <h2 className="font-display font-semibold text-[26px] mb-6.5">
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
            className="group flex items-center justify-between p-8 border border-white/[0.11] rounded-[20px] bg-white/[0.025] hover:border-[#9b95ff]/50 hover:bg-primary/[0.06] transition-all"
          >
            <div>
              <div className="font-mono text-xs text-white/65 mb-1.5">
                NEXT PROJECT
              </div>
              <div className="font-display font-semibold text-2xl text-white">
                {next.title}
              </div>
            </div>
            <span className="text-[26px] text-[#b7b3ff] group-hover:translate-x-1 transition-transform">
              &#8594;
            </span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectDetailsView;
