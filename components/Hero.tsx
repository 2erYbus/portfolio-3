'use client';

import { motion } from 'framer-motion';
import { CanvasWrapper } from '@/components/CanvasWrapper';
import { ArrowDown } from 'lucide-react';

export function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* 3D Background */}
            <CanvasWrapper />

            {/* Content */}
            <div className="relative z-10 text-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-sm md:text-base font-bold tracking-[0.2em] text-cyan-400 mb-4 uppercase">
                        Full Stack Developer
                    </h2>
                    <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight text-white mb-6">
                        ASWINJITH <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">P.</span>
                    </h1>
                    <p className="max-w-xl mx-auto text-gray-400 text-lg md:text-xl leading-relaxed mb-10">
                        Crafting high-performance digital experiences with cutting-edge technology and precision design.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                        <button className="px-8 py-3.5 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                            VIEW PROJECTS
                        </button>
                        <button className="px-8 py-3.5 border border-white/20 text-white font-bold rounded-full hover:bg-white/5 transition-all">
                            DOWNLOAD CV
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 2, duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500"
            >
                <div className="flex flex-col items-center gap-2">
                    <span className="text-xs uppercase tracking-widest">Scroll</span>
                    <ArrowDown size={20} />
                </div>
            </motion.div>
        </section>
    );
}
