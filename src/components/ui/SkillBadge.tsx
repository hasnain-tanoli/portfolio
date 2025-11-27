'use client';

import { motion } from 'framer-motion';

interface SkillBadgeProps {
  name: string;
  level?: number; // 0-100
  index: number;
}

export default function SkillBadge({ name, index }: SkillBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="px-4 py-2 bg-surface border border-white/10 rounded-full hover:border-neon-green/50 hover:bg-neon-green/5 transition-all cursor-default"
    >
      <span className="text-sm font-mono text-foreground hover:text-neon-green transition-colors">
        {name}
      </span>
    </motion.div>
  );
}
