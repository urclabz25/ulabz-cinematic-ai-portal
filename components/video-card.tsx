'use client';

import { motion } from 'framer-motion';
import { PlayCircle, Timer } from 'lucide-react';

export function VideoCard({ title, category, level, duration, description }: { title: string; category: string; level: string; duration: string; description: string }) {
  return (
    <motion.div
      whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
      className="glass rounded-[28px] p-5"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="relative mb-5 overflow-hidden rounded-[24px] border border-white/10 bg-[radial-gradient(circle_at_20%_20%,rgba(103,232,249,.25),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(139,92,246,.24),transparent_30%),linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.02))] p-5">
        <div className="absolute inset-0 bg-[linear-gradient(130deg,transparent_15%,rgba(255,255,255,.08)_50%,transparent_85%)] opacity-40" />
        <div className="relative z-10 flex h-44 items-end justify-between rounded-[22px] border border-white/10 bg-slate-950/45 p-5">
          <div>
            <div className="badge mb-3">{category}</div>
            <div className="max-w-[14rem] text-2xl font-semibold leading-tight">{title}</div>
          </div>
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
            <PlayCircle className="h-7 w-7 text-cyan-200" />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/68">{level}</div>
        <div className="flex items-center gap-2 text-sm text-white/62"><Timer className="h-4 w-4" /> {duration}</div>
      </div>
      <p className="mt-4 text-sm leading-7 text-white/64">{description}</p>
    </motion.div>
  );
}
