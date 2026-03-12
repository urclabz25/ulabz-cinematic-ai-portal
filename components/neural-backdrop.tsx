'use client';

import { motion } from 'framer-motion';

const nodes = Array.from({ length: 16 }).map((_, index) => ({
  id: index,
  top: 10 + ((index * 23) % 78),
  left: 8 + ((index * 17) % 84),
  size: 6 + (index % 4) * 4,
  delay: index * 0.15
}));

const links = [
  [0, 4], [1, 3], [2, 8], [3, 7], [4, 9], [5, 11], [6, 10], [7, 12], [8, 13], [9, 14], [10, 15], [11, 14]
];

export function NeuralBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-aurora opacity-90" />

      <svg className="absolute inset-0 h-full w-full opacity-30" preserveAspectRatio="none" viewBox="0 0 100 100">
        {links.map(([from, to], index) => (
          <motion.line
            key={index}
            x1={nodes[from].left}
            y1={nodes[from].top}
            x2={nodes[to].left}
            y2={nodes[to].top}
            stroke="url(#linkGradient)"
            strokeWidth="0.15"
            initial={{ pathLength: 0, opacity: 0.2 }}
            animate={{ pathLength: 1, opacity: [0.2, 0.9, 0.25] }}
            transition={{ duration: 4.8, repeat: Infinity, delay: index * 0.2 }}
          />
        ))}
        <defs>
          <linearGradient id="linkGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(103,232,249,1)" />
            <stop offset="100%" stopColor="rgba(139,92,246,1)" />
          </linearGradient>
        </defs>
      </svg>

      {nodes.map((node) => (
        <motion.div
          key={node.id}
          className="absolute rounded-full bg-cyan-300/90 shadow-glow"
          style={{
            top: `${node.top}%`,
            left: `${node.left}%`,
            width: node.size,
            height: node.size
          }}
          animate={{ scale: [1, 1.8, 1], opacity: [0.3, 1, 0.4] }}
          transition={{ duration: 3.8, repeat: Infinity, delay: node.delay }}
        />
      ))}

      <motion.div
        className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl"
        animate={{ x: [0, 40, -20], y: [0, -40, 20] }}
        transition={{ duration: 12, repeat: Infinity, repeatType: 'mirror' }}
      />
      <motion.div
        className="absolute right-0 top-16 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl"
        animate={{ x: [0, -50, 10], y: [0, 20, -40] }}
        transition={{ duration: 14, repeat: Infinity, repeatType: 'mirror' }}
      />
    </div>
  );
}
