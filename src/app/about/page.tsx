'use client';

import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import SkillBadge from '@/components/ui/SkillBadge';
import Scene from '@/components/canvas/Scene';
import DNAHelix from '@/components/canvas/DNAHelix';
import { Brain, Code2, Cpu, Terminal, Globe } from 'lucide-react';

const skills = [
  { category: "AI & ML", items: ["TensorFlow", "PyTorch", "OpenAI API", "LangChain", "Computer Vision", "NLP"] },
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Three.js", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend", items: ["Node.js", "Python", "FastAPI", "MongoDB", "PostgreSQL", "Docker"] },
];

const timeline = [
  {
    year: "2020",
    title: "Full Stack Beginnings",
    description: "Started journey with MERN stack, building robust web applications and mastering the fundamentals of software engineering.",
    icon: Code2
  },
  {
    year: "2022",
    title: "Creative Development",
    description: "Explored WebGL and 3D web experiences, merging technical precision with artistic expression.",
    icon: Globe
  },
  {
    year: "2024",
    title: "AI Engineering",
    description: "Transitioning to Artificial Intelligence, focusing on LLMs, neural networks, and intelligent systems.",
    icon: Brain
  }
];

export default function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 3D Background Layer */}
      <div className="fixed inset-0 z-0 opacity-30 pointer-events-none">
        <Scene className="w-full h-full">
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#bd00ff" />
          <DNAHelix />
        </Scene>
      </div>

      <div className="container mx-auto px-6 py-24 relative z-10">
        <SectionHeader 
          title="ABOUT ME" 
          subtitle="THE EVOLUTION OF A DEVELOPER" 
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8 text-lg md:text-xl font-light leading-relaxed"
          >
            <p>
              I am <span className="text-white font-bold font-display">Hasnain Tanoli</span>, a developer bridging the gap between traditional software engineering and the frontier of Artificial Intelligence.
            </p>
            <p>
              My journey began with lines of code on a black screen, building full-stack applications that solved real-world problems. But as technology evolved, so did my curiosity.
            </p>
            <p>
              Today, I am focused on <span className="text-neon-cyan font-bold">AI Engineering</span>—creating intelligent systems that can see, understand, and generate. I combine my background in creative development with deep learning to build immersive, intelligent web experiences.
            </p>
          </motion.div>

          {/* Timeline Section */}
          <div className="relative border-l-2 border-white/10 ml-4 space-y-12">
            {timeline.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="relative pl-12 group"
                >
                  <div className="absolute -left-[17px] top-0 bg-background border-2 border-white/20 p-2 rounded-full group-hover:border-neon-cyan transition-colors duration-300">
                    <Icon size={16} className="text-white group-hover:text-neon-cyan transition-colors duration-300" />
                  </div>
                  <div className="text-neon-cyan font-mono text-sm mb-1 tracking-widest">{item.year}</div>
                  <h4 className="text-2xl font-bold text-white mb-2 font-display uppercase">{item.title}</h4>
                  <p className="text-muted max-w-md">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Skills Section */}
        <div>
          <h3 className="text-3xl font-bold text-white mb-12 flex items-center gap-4 font-display">
            <Cpu className="text-neon-purple" size={32} />
            <span className="tracking-widest">NEURAL_CAPABILITIES</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skills.map((skillGroup, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-8 rounded-2xl border border-white/5 hover:border-neon-cyan/30 transition-all duration-500 bg-gradient-to-br from-white/5 to-transparent"
              >
                <h4 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4 font-display tracking-wider">
                  {skillGroup.category}
                </h4>
                <div className="flex flex-wrap gap-3">
                  {skillGroup.items.map((skill, i) => (
                    <SkillBadge key={skill} name={skill} index={i} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

