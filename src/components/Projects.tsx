import React from 'react';
import Reveal from './Reveal';
import ProjectCard from './ProjectCard';
import { PROJECTS_DATA } from '@/utils/constants';

const Projects = () => {
  return (
    <section id="projects" className="py-24">
      <Reveal>
        <p className="font-mono text-[13px] font-medium text-[#b4afff] tracking-[0.12em] mb-4">
          03 &mdash; SELECTED WORK
        </p>
      </Reveal>

      <Reveal>
        <div className="flex justify-between items-end flex-wrap gap-4 mb-11">
          <h2 className="font-display font-bold text-[clamp(30px,3.4vw,44px)] tracking-[-0.02em]">
            Selected projects
          </h2>
          <p className="text-[15px] text-white/70 max-w-[340px]">
            A showcase of technical projects, tools, and experiments.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PROJECTS_DATA.map((project, i) => (
          <Reveal key={project.id} delay={(i % 3) * 35} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Projects;
