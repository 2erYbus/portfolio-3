'use client';

import { motion } from 'framer-motion';
import { Database, Server, Smartphone, Cloud, Code, Globe } from 'lucide-react';

const technologies = [
    { name: 'Next.js', icon: Globe, category: 'Frontend', level: 'Expert' },
    { name: 'Node.js', icon: Server, category: 'Backend', level: 'Expert' },
    { name: 'PostgreSQL', icon: Database, category: 'Database', level: 'Advanced' },
    { name: 'React Native', icon: Smartphone, category: 'Mobile', level: 'Advanced' },
    { name: 'AWS', icon: Cloud, category: 'DevOps', level: 'Intermediate' },
    { name: 'TypeScript', icon: Code, category: 'Language', level: 'Expert' },
];

export function TechStack() {
    return (
        <section id="stack" className="py-20 bg-background relative overflow-hidden">
            <div className="container mx-auto px-6 z-10 relative">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="text-4xl md:text-5xl font-bold mb-12 text-white"
                >
                    Technical <span className="text-secondary">Arsenal</span>
                </motion.h2>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {technologies.map((tech, index) => (
                        <motion.div
                            key={tech.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.05, borderColor: '#3B82F6' }}
                            className="p-6 bg-surface border border-white/10 rounded-xl flex flex-col items-center justify-center gap-4 group cursor-pointer hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300"
                        >
                            <tech.icon className="w-10 h-10 text-muted group-hover:text-primary transition-colors" />
                            <div className="text-center">
                                <h3 className="font-bold text-white group-hover:text-primary transition-colors">{tech.name}</h3>
                                <span className="text-xs text-xs text-muted mt-1 block uppercase tracking-wider">{tech.level}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
