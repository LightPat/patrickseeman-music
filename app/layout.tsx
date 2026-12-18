import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Patrick Seeman | Cleveland / Akron Guitarist',
  description: 'Melodic metal, rock, and worship guitarist based in Cleveland / Akron. Originals, sessions, and performances with Bounce! and Civic Summer.',
  openGraph: {
    title: 'Patrick Seeman | Cleveland / Akron Guitarist',
    description: 'Melodic metal · rock · worship',
  },
  icons: {
    icon: '/favicon.svg',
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
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
