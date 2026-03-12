'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { stats } from '@/data/site';

export function Hero() {
  return (
    <section className="container-width pt-14 md:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="badge mb-6"
          >
            Cinematic AI learning for builders, creators and future founders
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="section-title max-w-4xl"
          >
            Learn AI. <span className="text-gradient">Build agents.</span> Turn ideas into real systems.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-white/72"
          >
            ULABZ is designed like a premium product, not a boring course website. Learn from guided phases,
            follow useful tutorials, track progress, and move toward shipping AI workflows, copilots, and agent products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Link href="/learn" className="button-primary">
              Start learning <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/tutorial" className="button-secondary">
              Explore tutorials <PlayCircle className="h-4 w-4" />
            </Link>
          </motion.div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 + index * 0.1 }}
                className="glass rounded-3xl p-5"
              >
                <div className="text-3xl font-semibold">{item.value}</div>
                <div className="mt-2 text-sm text-white/56">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotateX: 12, rotateY: -8 }}
          animate={{ opacity: 1, scale: 1, rotateX: 8, rotateY: -12 }}
          transition={{ duration: 1.1 }}
          className="card-3d"
        >
          <div className="card-3d-inner glass relative overflow-hidden rounded-[34px] border border-white/12 p-6 shadow-glow">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(103,232,249,.18),transparent_25%),radial-gradient(circle_at_80%_25%,rgba(139,92,246,.22),transparent_28%),radial-gradient(circle_at_60%_80%,rgba(251,113,133,.16),transparent_24%)]" />
            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">ULABZ cinematic core</div>
                  <div className="mt-2 text-2xl font-semibold">Neural learning cockpit</div>
                </div>
                <div className="badge">Live motion UI</div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="glass rounded-3xl p-5">
                  <div className="text-sm text-white/60">Current focus</div>
                  <div className="mt-2 text-xl font-medium">AI Agent Blueprint</div>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-violet-400 to-rose-400" initial={{ width: 0 }} animate={{ width: '72%' }} transition={{ duration: 1.8, delay: 0.5 }} />
                  </div>
                </div>
                <div className="glass rounded-3xl p-5">
                  <div className="text-sm text-white/60">Watch gate</div>
                  <div className="mt-2 text-xl font-medium">95% video completion</div>
                  <div className="mt-3 text-sm text-white/58">Unlock next topic when lesson and mini-check are completed.</div>
                </div>
              </div>

              <div className="glass rounded-[28px] p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm text-white/60">Cinematic tutorial board</div>
                    <div className="mt-1 text-xl font-semibold">Useful, phased, builder-first</div>
                  </div>
                  <div className="flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-cyan-300" />
                    <span className="h-3 w-3 rounded-full bg-violet-400" />
                    <span className="h-3 w-3 rounded-full bg-rose-400" />
                  </div>
                </div>
                <div className="space-y-3">
                  {['Prompt systems', 'Workflow automation', 'AI agent design', 'Monetization paths'].map((line, index) => (
                    <motion.div
                      key={line}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.12 }}
                    >
                      <span>{line}</span>
                      <span className="text-sm text-cyan-200/80">Ready</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
