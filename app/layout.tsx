import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { NavBar } from '@/components/navbar';
import { NeuralBackdrop } from '@/components/neural-backdrop';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ULABZ — Learn AI. Build Agents. Ship the Future.',
  description:
    'Premium cinematic AI learning portal with phase-based learning, tutorials, tests, and idea systems.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <NeuralBackdrop />
        <NavBar />
        <main className="relative z-10 pb-20">{children}</main>
      </body>
    </html>
  );
}
