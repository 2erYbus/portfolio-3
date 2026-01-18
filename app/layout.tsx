import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Aswinjith P. | Full Stack Developer',
  description: 'Portfolio of Aswinjith P. - Backend Developer & Fintech Expert',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
          {children}
        </main>
      </body>
    </html>
  );
}
