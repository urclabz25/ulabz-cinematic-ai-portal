'use client';

import { motion } from 'framer-motion';

export function PageHero({ label, title, description }: { label: string; title: string; description: string }) {
  return (
    <section className="container-width pt-14 md:pt-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75 }}
        className="glass rounded-[34px] p-8 md:p-10"
      >
        <div className="badge mb-5">{label}</div>
        <h1 className="section-title text-gradient">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/68">{description}</p>
      </motion.div>
    </section>
  );
}
