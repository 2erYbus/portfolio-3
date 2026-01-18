'use client';

import { motion } from 'framer-motion';

const experience = [
    {
        company: 'TechCorp Solutions',
        role: 'Senior Backend Engineer',
        period: '2023 - Present',
        description: 'Leading the payments team, optimizing transaction throughput by 300%. Architected the new microservices infrastructure.',
    },
    {
        company: 'InnovateX',
        role: 'Full Stack Developer',
        period: '2021 - 2023',
        description: 'Developed and launched 5+ SaaS products. Mentored junior developers and implemented CI/CD pipelines.',
    },
    {
        company: 'StartUp Inc',
        role: 'Junior Developer',
        period: '2019 - 2021',
        description: 'Built the core MVP for a fintech app using React and Node.js. Integrated Stripe and Plaid APIs.',
    }
];

export function Experience() {
    return (
        <section id="experience" className="py-20 bg-background">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="text-4xl md:text-5xl font-bold mb-16 text-white"
                >
                    Professional <span className="text-secondary">Journey</span>
                </motion.h2>

                <div className="relative border-l-2 border-white/10 ml-4 md:ml-10 space-y-12">
                    {experience.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.2 }}
                            className="relative pl-8 md:pl-12"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-background" />

                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                                <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                                <span className="text-sm font-mono text-primary bg-primary/10 px-3 py-1 rounded">{exp.period}</span>
                            </div>
                            <h4 className="text-lg text-gray-400 mb-4">{exp.company}</h4>
                            <p className="text-gray-400 leading-relaxed">
                                {exp.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
