import React from 'react';
import Link from 'next/link';
import { ProjectItem } from '@/utils/constants';

interface ProjectCardProps {
  project: ProjectItem;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="group flex flex-col p-6 border border-white/[0.09] rounded-[18px] bg-white/[0.02] min-h-[220px] h-full hover:-translate-y-1.5 hover:border-primary/45 hover:bg-primary/[0.05] transition-all duration-300"
    >
      <div className="flex justify-between items-center mb-auto">
        <span className="font-mono text-[11.5px] tracking-[0.08em] uppercase text-[#a7a1ff] px-2.5 py-1.5 border border-primary/30 rounded-full">
          {project.category}
        </span>
        <span className="text-white/60 text-lg group-hover:text-white transition-colors">
          &#8599;
        </span>
      </div>
      <h3 className="font-display font-semibold text-[21px] text-white mt-6 mb-2.5">
        {project.title}
      </h3>
      <p className="text-sm leading-[1.55] text-white/70 line-clamp-3">
        {project.description}
      </p>
    </Link>
  );
};

export default ProjectCard;
