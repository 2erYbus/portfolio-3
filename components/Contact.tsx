'use client';

import { motion } from 'framer-motion';
import { Send, Mail, MapPin } from 'lucide-react';

export function Contact() {
    return (
        <section id="contact" className="py-20 bg-surface border-t border-white/5">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-4"
                    >
                        Let's Build Something <span className="text-primary">Extraordinary</span>
                    </motion.h2>
                    <p className="text-gray-400">Have an idea? I'm ready to bring it to life.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary">
                                <Mail />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Mail me at</p>
                                <p className="text-white font-medium">hello@aswinjith.dev</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-secondary">
                                <MapPin />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Based in</p>
                                <p className="text-white font-medium">San Francisco, CA</p>
                            </div>
                        </div>
                    </div>

                    <form className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <input
                                type="text"
                                placeholder="Name"
                                className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                            />
                        </div>
                        <textarea
                            placeholder="Project Details"
                            rows={4}
                            className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none"
                        />
                        <button className="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
                            <Send size={18} /> Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
