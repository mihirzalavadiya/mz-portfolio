import React from 'react';
import Reveal from './Reveal';
import ProjectCard from './ProjectCard';
import { PROJECTS_DATA } from '@/utils/constants';

const Projects = () => {
  return (
    <section id="projects" className="py-16 md:py-24">
      <Reveal>
        <div className="flex items-center justify-between flex-wrap gap-4 mb-5">
          <p className="font-mono text-[12.5px] font-semibold text-[#c6ff00] tracking-[0.14em] uppercase flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#c6ff00]" />
            03 &mdash; SELECTED WORK
          </p>
          <span className="font-mono text-[12px] tracking-[0.1em] uppercase text-white/60">
            {PROJECTS_DATA.length} SHIPPED PROJECTS
          </span>
        </div>
      </Reveal>

      <Reveal>
        <div className="border border-white/[0.12] bg-[#0b0b0e]/85 backdrop-blur-sm">
          {PROJECTS_DATA.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </Reveal>
    </section>
  );
};

export default Projects;
