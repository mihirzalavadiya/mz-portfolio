import React from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/utils/constants';

const Footer = () => {
  const year = new Date().getFullYear();

  const socials = [
    { name: 'GitHub', url: SITE_CONFIG.socials.github },
    { name: 'LinkedIn', url: SITE_CONFIG.socials.linkedin },
    { name: 'X', url: SITE_CONFIG.socials.twitter },
  ].filter((s) => s.url);

  return (
    <footer className="relative z-10 border-t border-white/[0.06] mt-10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 py-8 flex justify-between items-center flex-wrap gap-4">
        <span className="text-sm text-white/65">
          &copy; {year} Mihir Zalavadiya &middot; Built with Next.js &amp;
          Tailwind CSS.
        </span>
        <div className="flex gap-6 text-sm font-medium">
          <a
            href="mailto:mihirzalavadiya1@gmail.com"
            className="text-white/75 hover:text-white transition-colors"
          >
            Email
          </a>
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/75 hover:text-white transition-colors"
            >
              {s.name}
            </a>
          ))}
          <Link
            href="#home"
            className="text-white/75 hover:text-white transition-colors"
          >
            Back to top &#8593;
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
