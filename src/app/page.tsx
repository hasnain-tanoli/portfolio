'use client';

import Scene from '@/components/canvas/Scene';
import NeuralCore from '@/components/canvas/NeuralCore';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="relative w-full h-screen">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Scene className="w-full h-full">
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00f3ff" />
          <NeuralCore />
        </Scene>
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-center"
        >
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
            HASNAIN TANOLI
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-neon-cyan font-mono tracking-widest">
            FULL STACK <span className="text-white/20">///</span> AI ENGINEER
          </p>
        </motion.div>
      </div>
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
    </div>
  );
}
