'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { motion } from 'framer-motion';

const links = [
  { href: '/', label: 'Home' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/learn', label: 'Learn' },
  { href: '/tutorial', label: 'Tutorial' },
  { href: '/test', label: 'Test' },
  { href: '/ideas', label: 'Ideas' }
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/50 backdrop-blur-2xl">
      <div className="container-width flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-glow">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(103,232,249,.9),transparent_30%),radial-gradient(circle_at_70%_70%,rgba(139,92,246,.9),transparent_38%)]" />
          </div>
          <div>
            <div className="text-sm font-semibold tracking-[0.28em] text-cyan-200/80">ULABZ</div>
            <div className="text-xs text-white/55">AI learning portal</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2 py-2 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-2 text-sm transition ${active ? 'text-slate-950' : 'text-white/70 hover:text-white'}`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-300 to-violet-400"
                    transition={{ type: 'spring', stiffness: 240, damping: 26 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <button className="glass flex h-11 w-11 items-center justify-center rounded-2xl md:hidden">
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
