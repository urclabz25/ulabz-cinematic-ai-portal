'use client';

import { motion } from 'framer-motion';

export function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7 }}
      className="max-w-3xl"
    >
      <div className="badge mb-5">{eyebrow}</div>
      <h2 className="section-title text-gradient">{title}</h2>
      <p className="mt-5 text-lg leading-8 text-white/68">{description}</p>
    </motion.div>
  );
}
