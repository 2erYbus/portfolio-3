'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        title: 'Fintech Payment Suite',
        description: 'A comprehensive payment processing solution processing $1M+ daily. Built with Node.js and Redis for high throughput.',
        tags: ['Node.js', 'Redis', 'React'],
        color: 'from-blue-600 to-cyan-500',
    },
    {
        title: 'Crypto Exchange API',
        description: 'High-frequency trading engine with sub-millisecond latency. Implemented using Go and gRPC.',
        tags: ['Go', 'gRPC', 'PostgreSQL'],
        color: 'from-purple-600 to-pink-500',
    },
    {
        title: 'Banking Dashboard',
        description: 'Real-time analytics dashboard for banking executives. Features data visualization and secure role-based access.',
        tags: ['Next.js', 'D3.js', 'OAuth'],
        color: 'from-emerald-500 to-teal-400',
    }
];

export function ProjectShowcase() {
    return (
        <section id="projects" className="py-20 bg-surface relative">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="text-4xl md:text-5xl font-bold mb-16 text-white text-right"
                >
                    Selected <span className="text-primary">Works</span>
                </motion.h2>

                <div className="grid grid-cols-1 gap-12">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="group relative h-[400px] w-full bg-background border border-white/5 rounded-2xl overflow-hidden hover:border-primary/50 transition-colors duration-500"
                        >
                            {/* Background Gradient Mesh */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />

                            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end z-10">
                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.tags.map((tag) => (
                                            <span key={tag} className="px-3 py-1 text-xs font-bold bg-white/10 rounded-full text-white backdrop-blur-sm">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{project.title}</h3>
                                    <p className="text-gray-400 max-w-xl mb-6">{project.description}</p>

                                    <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                        <button className="flex items-center gap-2 px-4 py-2 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors">
                                            <ExternalLink size={16} /> Live Demo
                                        </button>
                                        <button className="flex items-center gap-2 px-4 py-2 border border-white/20 text-white font-bold rounded-lg hover:bg-white/10 transition-colors">
                                            <Github size={16} /> Code
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
