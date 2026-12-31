import React from 'react';
import Link from 'next/link';
import { ProjectItem } from '@/utils/constants';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const num = String(index + 1).padStart(2, '0');
  const techSummary = project.techStack.slice(0, 3).join(' · ');

  return (
    <Link
      href={`/projects/${project.id}`}
      className="group relative flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-6 px-5 md:px-8 py-5 md:py-6 border-b border-white/[0.1] last:border-b-0 hover:bg-[#c6ff00]/[0.045] transition-colors"
    >
      {/* Active acid-lime hover bar */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#c6ff00] scale-y-0 group-hover:scale-y-100 transition-transform duration-200 origin-center"
      />

      <div className="flex items-baseline md:items-center gap-4 md:gap-7 min-w-0 flex-1">
        <span className="font-mono text-[13px] font-bold text-[#c6ff00] shrink-0">
          {num}
        </span>
        <h3 className="font-poster uppercase tracking-[0.02em] text-[clamp(22px,2.5vw,32px)] leading-[1.08] text-white group-hover:translate-x-1 transition-transform">
          {project.title}
        </h3>
      </div>

      <div className="flex items-center justify-between md:justify-end gap-4 md:gap-6 pl-8 md:pl-0 shrink-0">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] px-3 py-1 rounded-full border border-white/[0.18] text-white/80 group-hover:border-[#c6ff00]/65 group-hover:text-[#c6ff00] transition-colors whitespace-nowrap">
          {project.category}
        </span>

        <span className="hidden lg:inline font-mono text-[12px] text-white/60 min-w-[190px] text-right whitespace-nowrap">
          {techSummary}
        </span>

        <span className="text-lg text-white/60 group-hover:text-[#c6ff00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
          &#8599;
        </span>
      </div>
    </Link>
  );
};

export default ProjectCard;
