import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SITE_CONFIG } from '@/utils/constants';

const Footer = () => {
  const year = new Date().getFullYear();

  const socials = [
    { name: 'GITHUB', url: SITE_CONFIG.socials.github },
    { name: 'LINKEDIN', url: SITE_CONFIG.socials.linkedin },
    { name: 'X', url: SITE_CONFIG.socials.twitter },
  ].filter((s) => s.url);

  return (
    <footer className="relative z-10 border-t border-white/[0.12] bg-[#070709]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-14 py-8 flex justify-between items-center flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <Image
            src="/logo-light.png"
            alt="Mihir Zalavadiya"
            width={44}
            height={24}
            className="h-[22px] w-auto object-contain"
          />
          <span className="font-mono text-[12px] text-white/60">
            &copy; {year} Mihir Zalavadiya
          </span>
        </div>

        <div className="flex flex-wrap gap-6 font-mono text-[12px] font-semibold tracking-[0.08em]">
          <a
            href="mailto:mihirzalavadiya1@gmail.com"
            className="text-white/75 hover:text-[#c6ff00] transition-colors"
          >
            EMAIL
          </a>
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/75 hover:text-[#c6ff00] transition-colors"
            >
              {s.name}
            </a>
          ))}
          <Link
            href="#home"
            className="text-[#c6ff00] hover:text-white transition-colors"
          >
            TOP &#8593;
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
