import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://music.patrickseeman.com'),
  title: 'Patrick Seeman Music',
  description: 'Melodic metal, rock, and worship guitarist based in Cleveland / Akron. Originals, sessions, and performances with Bounce! and Civic Summer.',
  alternates: {
    canonical: 'https://music.patrickseeman.com',
  },
  openGraph: {
    title: 'Patrick Seeman Music',
    description: 'Melodic metal · rock · worship',
    url: 'https://music.patrickseeman.com',
    type: 'website',
    siteName: 'Patrick Seeman Music',
    locale: 'en_US',
    images: [
      {
        url: '/patrick.jpg',
        width: 1200,
        height: 1200,
        alt: 'Patrick Seeman playing guitar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Patrick Seeman Music',
    description: 'Melodic metal · rock · worship',
    images: ['/patrick.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
