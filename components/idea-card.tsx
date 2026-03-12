'use client';

import { motion } from 'framer-motion';

export function IdeaCard({ title, difficulty, monetization, summary }: { title: string; difficulty: string; monetization: string; summary: string }) {
  return (
    <motion.div whileHover={{ y: -8 }} className="glass rounded-[28px] p-6">
      <div className="flex flex-wrap gap-3">
        <div className="badge">{difficulty}</div>
        <div className="badge">{monetization}</div>
      </div>
      <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-white/64">{summary}</p>
    </motion.div>
  );
}
