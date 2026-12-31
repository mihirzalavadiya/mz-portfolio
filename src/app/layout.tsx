import type { Metadata } from 'next';
import { Space_Grotesk, Manrope, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import MotionProvider from '@/components/MotionProvider';
import ScrollProgress from '@/components/ScrollProgress';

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
  title: 'Mihir Zalavadiya | Frontend Developer',
  description:
    'Portfolio of Mihir Zalavadiya, a Frontend Developer specializing in React, Next.js, and modern UI design based in Bangalore.',
  keywords: [
    'Mihir Zalavadiya',
    'Frontend Developer',
    'React Developer',
    'Next.js',
    'Portfolio',
    'Bangalore',
    'Web Designer',
  ],
  openGraph: {
    title: 'Mihir Zalavadiya | Frontend Developer',
    description:
      'Building pixel-perfect, engaging & accessible digital experiences with React and Next.js.',
    url: 'https://mihirzalavadiya.vercel.app',
    siteName: 'Mihir Zalavadiya',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mihir Zalavadiya | Frontend Developer',
    description:
      'Building pixel-perfect, engaging & accessible digital experiences with React and Next.js.',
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
        className={`${spaceGrotesk.variable} ${manrope.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <MotionProvider>
          <ScrollProgress />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
