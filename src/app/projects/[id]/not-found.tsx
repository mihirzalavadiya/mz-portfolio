import Link from 'next/link';

const ProjectNotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#08080a] text-[#ededf2] px-6 text-center">
      <h2 className="font-display text-4xl font-bold mb-4">
        Project not found
      </h2>
      <p className="text-white/60 mb-8">
        The project you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/#projects"
        className="bg-white text-[#0a0a0f] font-bold px-6 py-3 rounded-xl hover:bg-[#ded9ff] transition-colors"
      >
        Back to all projects
      </Link>
    </div>
  );
};

export default ProjectNotFound;
