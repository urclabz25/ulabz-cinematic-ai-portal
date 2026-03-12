'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Lock, Sparkles, Video } from 'lucide-react';

export function FeatureGrid() {
  const items = [
    {
      title: 'Phase-based progression',
      description: 'Guide learners from fundamentals to AI agents with locked and unlocked progress flow.',
      icon: Sparkles
    },
    {
      title: 'Useful tutorials',
      description: 'Practical lessons built around real outputs: workflows, prompts, agents, content systems, and products.',
      icon: Video
    },
    {
      title: 'Completion logic',
      description: 'Green ticks appear only when required video watch-threshold and checks are completed.',
      icon: CheckCircle2
    },
    {
      title: 'Premium control layer',
      description: 'Dashboard, tests, ideas, and learning recommendations feel like a modern AI SaaS product.',
      icon: Lock
    }
  ];

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
            whileHover={{ y: -6, scale: 1.01 }}
            className="glass rounded-[28px] p-6"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300/20 to-violet-400/20 text-cyan-200">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-white/62">{item.description}</p>
          </motion.div>
        );
      })}
    </div>
  );
}

export function LearningStrip() {
  const items = [
    'Prompt engineering that actually improves outputs',
    'Tool selection for writing, research, design and coding',
    'Workflow architecture for creators, teams and freelancers',
    'Agent system thinking with memory, retrieval and guardrails'
  ];

  return (
    <div className="glass overflow-hidden rounded-[30px] p-5">
      <motion.div
        className="flex min-w-max gap-4"
        animate={{ x: ['0%', '-40%'] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      >
        {[...items, ...items].map((item, index) => (
          <div key={`${item}-${index}`} className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/75">
            {item}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
