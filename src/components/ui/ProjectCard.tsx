'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Github } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  demoUrl?: string;
  repoUrl?: string;
  index: number;
}

export default function ProjectCard({ title, description, tags, demoUrl, repoUrl, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative p-6 rounded-xl glass border border-white/10 hover:border-neon-cyan/50 transition-colors duration-300"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold text-white group-hover:text-neon-cyan transition-colors">
            {title}
          </h3>
          <div className="flex gap-2">
            {repoUrl && (
              <Link href={repoUrl} target="_blank" className="text-muted hover:text-white transition-colors">
                <Github size={20} />
              </Link>
            )}
            {demoUrl && (
              <Link href={demoUrl} target="_blank" className="text-muted hover:text-white transition-colors">
                <ArrowUpRight size={20} />
              </Link>
            )}
          </div>
        </div>
        
        <p className="text-muted mb-6 line-clamp-3">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs font-mono text-neon-cyan bg-neon-cyan/10 rounded border border-neon-cyan/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
