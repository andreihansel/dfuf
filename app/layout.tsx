import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DFUF - Dork Faster You Fool',
  description: 'Generate Google dork searches instantly for security research and OSINT.',
  keywords: ['google dorks', 'security research', 'OSINT', 'dork generator'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
