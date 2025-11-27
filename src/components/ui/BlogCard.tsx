'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar } from 'lucide-react';

interface BlogCardProps {
  title: string;
  excerpt: string;
  slug: string;
  date: string;
  tags: string[];
  index: number;
}

export default function BlogCard({ title, excerpt, slug, date, tags, index }: BlogCardProps) {
  return (
    <Link href={`/blog/${slug}`}>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="group relative p-6 border-l-2 border-white/10 hover:border-neon-purple transition-colors duration-300 bg-gradient-to-r from-transparent to-transparent hover:from-white/5"
      >
        <div className="flex items-center gap-2 text-xs font-mono text-muted mb-2">
          <Calendar size={12} />
          <span>{new Date(date).toLocaleDateString()}</span>
        </div>
        
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-purple transition-colors">
          {title}
        </h3>
        
        <p className="text-muted text-sm mb-4 line-clamp-2">
          {excerpt}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="text-xs text-white/50 group-hover:text-white/80 transition-colors">
              #{tag}
            </span>
          ))}
        </div>
      </motion.div>
    </Link>
  );
}
