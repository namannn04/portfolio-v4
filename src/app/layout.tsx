import type { Metadata, Viewport } from 'next';
import { Space_Mono, VT323 } from 'next/font/google';

const spaceMono = Space_Mono({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-space-mono', display: 'swap' });
const vt323 = VT323({ weight: '400', subsets: ['latin'], variable: '--font-vt323', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://namandadhich.in'),
  title: 'Naman Dadhich · Full Stack Developer',
  description:
    'Naman Dadhich is a Full Stack Developer from New Delhi building with Next.js, TypeScript, Node and Python. Step into his room and use his computer.',
  icons: { icon: '/assets/nd-logo.png' },
  openGraph: {
    title: 'Naman Dadhich · Full Stack Developer',
    description: 'Step into my room and use my computer. An interactive 3D portfolio.',
    images: ['/assets/profile.jpg'],
    type: 'website',
  },
  twitter: { card: 'summary_large_image', creator: '@namannn04' },
};

export const viewport: Viewport = { themeColor: '#0b0b0e', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceMono.variable} ${vt323.variable}`}>
      <body>{children}</body>
    </html>
  );
}
