'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Circle, LockKeyhole } from 'lucide-react';

type Topic = { title: string; duration: string; completed: boolean };

export function ProgressList({ title, progress, topics }: { title: string; progress: number; topics: Topic[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65 }}
      className="glass rounded-[28px] p-6"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-sm text-white/58">Structured phase</div>
          <div className="mt-1 text-2xl font-semibold">{title}</div>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-cyan-200">{progress}% complete</div>
      </div>
      <div className="mb-5 h-2 overflow-hidden rounded-full bg-white/8">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-violet-400 to-rose-400"
          initial={{ width: 0 }}
          whileInView={{ width: `${progress}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        />
      </div>
      <div className="space-y-3">
        {topics.map((topic, index) => (
          <div key={topic.title} className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
            <div className="flex items-center gap-3">
              {topic.completed ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              ) : index === 0 ? (
                <Circle className="h-5 w-5 text-cyan-200" />
              ) : (
                <LockKeyhole className="h-5 w-5 text-white/40" />
              )}
              <div>
                <div className="font-medium">{topic.title}</div>
                <div className="mt-1 text-xs text-white/50">Required video completion to unlock next topic</div>
              </div>
            </div>
            <div className="text-sm text-white/56">{topic.duration}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
