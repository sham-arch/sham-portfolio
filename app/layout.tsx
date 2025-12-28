import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sham Ganesh K | Software Engineer',
  description:
    'Software Engineer | AI & Data Science Graduate. Building scalable backend systems and clean software.',
  openGraph: {
    title: 'Sham Ganesh K | Software Engineer',
    description:
      'Software Engineer | AI & Data Science Graduate. Building scalable backend systems and clean software.',
    url: 'https://your-domain.vercel.app',
    siteName: 'Sham Ganesh Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Sham Ganesh K Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased relative bg-black text-white overflow-x-hidden">
        {/* Noise Overlay */}
        <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.035] mix-blend-soft-light noise-bg" />

        {children}
      </body>
    </html>
  );
}
