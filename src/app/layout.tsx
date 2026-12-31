import type { Metadata } from 'next';
import {
  Anton,
  Space_Grotesk,
  Manrope,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';
import MotionProvider from '@/components/MotionProvider';
import ScrollProgress from '@/components/ScrollProgress';

const anton = Anton({
  variable: '--font-anton',
  subsets: ['latin'],
  weight: ['400'],
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://mihirzalavadiya.vercel.app'),
  title: 'Mihir Zalavadiya | Full-Stack Engineer',
  description:
    'Portfolio of Mihir Zalavadiya, a Full-Stack Engineer specializing in React, Next.js, TypeScript, Spring Boot, and PostgreSQL based in Bangalore.',
  keywords: [
    'Mihir Zalavadiya',
    'Full-Stack Engineer',
    'Frontend Developer',
    'React Developer',
    'Next.js',
    'Spring Boot',
    'Portfolio',
    'Bangalore',
  ],
  openGraph: {
    title: 'Mihir Zalavadiya | Full-Stack Engineer',
    description:
      'Building fast, scalable web applications end-to-end with React, Next.js, Spring Boot, and PostgreSQL.',
    url: 'https://mihirzalavadiya.vercel.app',
    siteName: 'Mihir Zalavadiya',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mihir Zalavadiya | Full-Stack Engineer',
    description:
      'Building fast, scalable web applications end-to-end with React, Next.js, Spring Boot, and PostgreSQL.',
  },
  icons: {
    icon: '/favicon-mz.ico',
  },
  verification: {
    google: 'GtXbmx2LjHZEAwvZIzxdx7s7JxFwFG-RIId-VTV8BSQ',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${anton.variable} ${spaceGrotesk.variable} ${manrope.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <MotionProvider>
          <ScrollProgress />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
