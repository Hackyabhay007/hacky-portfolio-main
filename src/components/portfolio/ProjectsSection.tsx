'use client';

import { Badge } from '@/registry/new-york-v4/ui/badge';
import { Button } from '@/registry/new-york-v4/ui/button';
import { TextAnimate } from '@/components/ui/text-animate';
import { Github, ExternalLink, Sparkles, Layers, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export function ProjectsSection() {
    const projects = [
        {
            title: 'TexaFlow CRM',
            description:
                'Comprehensive CRM platform for textile businesses with inventory management, customer tracking & sales analytics.',
            technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind'],
            github: 'https://github.com/Hackyabhay007/Texaflow-crm',
            live: null,
            featured: true,
            gradient: 'from-violet-500/10 via-purple-500/10 to-fuchsia-500/10',
        },
        {
            title: 'SpringFi Presale Platform',
            description:
                'Decentralized presale system with wallet integration for secure token sales on blockchain with admin panel.',
            technologies: ['Next.js', 'Web3.js', 'Smart Contracts', 'Ethereum', 'TypeScript'],
            github: null,
            live: 'https://springfi.vercel.app/presale',
            featured: true,
            gradient: 'from-blue-500/10 via-cyan-500/10 to-teal-500/10',
        },
        {
            title: 'Kavach - Women Safety App',
            description:
                'Women safety mobile & web app with SOS alerts, real-time tracking & police dashboard for emergency response.',
            technologies: ['React Native', 'Node.js', 'MongoDB', 'Firebase', 'Maps API'],
            github: 'https://github.com/Hackyabhay007/Kavach---WomenSafetyApp',
            live: 'https://github.com/Hackyabhay007/KAVACH-REMASTERED',
            featured: false,
            gradient: 'from-rose-500/10 via-pink-500/10 to-red-500/10',
        },
        {
            title: 'E-Commerce Platform',
            description:
                'Full-stack e-commerce with storefront & admin dashboard for inventory and order management.',
            technologies: ['Next.js', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
            github: 'https://github.com/Hackyabhay007/ecommerce-next-js',
            live: null,
            featured: false,
            gradient: 'from-amber-500/10 via-orange-500/10 to-yellow-500/10',
        },
        {
            title: 'HodlFox Bot (HodlSwap)',
            description:
                'Telegram bot for crypto trading with tap-to-earn, referral system, task management & real-time trading.',
            technologies: ['React', 'Firebase', 'Redux', 'Telegram API', 'TypeScript'],
            github: null,
            live: 'https://t.me/hodlfox_bot',
            featured: true,
            gradient: 'from-emerald-500/10 via-green-500/10 to-lime-500/10',
        },
        {
            title: 'Rai\'s Spices E-Commerce',
            description:
                'Modern spices e-commerce with zero delivery on bulk orders, no MOQ & 100% pure products.',
            technologies: ['Next.js', 'Node.js', 'TypeScript', 'Tailwind', 'Admin Panel'],
            github: null,
            live: 'https://raisspices.com/',
            featured: false,
            gradient: 'from-indigo-500/10 via-blue-500/10 to-sky-500/10',
        },
        {
            title: 'Sanurri Rugs E-Commerce',
            description:
                'Premium rugs & home decor platform with modern design & integrated admin panel.',
            technologies: ['Next.js', 'Appwrite', 'TypeScript', 'Tailwind', 'Admin Panel'],
            github: null,
            live: 'https://sanurrirugs.com/',
            featured: false,
            gradient: 'from-slate-500/10 via-gray-500/10 to-zinc-500/10',
        },
    ];

    return (
        <section id="projects" className="section-container bg-muted/30">
            <div className="max-w-6xl mx-auto">
                <TextAnimate
                    animation="slideUp"
                    by="word"
                    className="text-3xl md:text-4xl font-bold text-center mb-2"
                >
                    Featured Projects
                </TextAnimate>
                <p className="text-center text-sm text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Innovative solutions & real-world applications built with modern tech
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            whileHover={{ y: -8 }}
                            className="group relative"
                        >
                            {/* Gradient Background */}
                            <div
                                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`}
                            />

                            <div className="relative bg-card border border-border/50 rounded-2xl p-4 h-full flex flex-col backdrop-blur-sm transition-all duration-300 group-hover:border-[var(--portfolio-accent)]/30 group-hover:shadow-xl">
                                {/* Featured Badge */}
                                {project.featured && (
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="absolute -top-2 -right-2 bg-gradient-to-r from-[var(--portfolio-accent)] to-purple-600 text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1 shadow-lg"
                                    >
                                        <Sparkles size={10} />
                                        Featured
                                    </motion.div>
                                )}

                                {/* Icon */}
                                <div className="mb-3">
                                    <motion.div
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.6 }}
                                        className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--portfolio-accent)]/20 to-[var(--portfolio-accent)]/5 flex items-center justify-center border border-[var(--portfolio-accent)]/20"
                                    >
                                        <Layers className="portfolio-accent" size={20} />
                                    </motion.div>
                                </div>

                                {/* Title */}
                                <h3 className="text-base font-bold mb-2 group-hover:portfolio-accent transition-colors">
                                    {project.title}
                                </h3>

                                {/* Description */}
                                <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                                    {project.description}
                                </p>

                                {/* Technologies */}
                                <div className="flex flex-wrap gap-1 mb-4 mt-auto">
                                    {project.technologies.slice(0, 3).map((tech, idx) => (
                                        <Badge
                                            key={idx}
                                            variant="outline"
                                            className="text-[10px] px-2 py-0 h-5 border-[var(--portfolio-accent)]/20 bg-[var(--portfolio-accent)]/5"
                                        >
                                            {tech}
                                        </Badge>
                                    ))}
                                    {project.technologies.length > 3 && (
                                        <Badge
                                            variant="outline"
                                            className="text-[10px] px-2 py-0 h-5 border-[var(--portfolio-accent)]/20 bg-[var(--portfolio-accent)]/5"
                                        >
                                            +{project.technologies.length - 3}
                                        </Badge>
                                    )}
                                </div>

                                {/* Action Links */}
                                <div className="flex items-center gap-2 pt-3 border-t border-border/50">
                                    {project.github && (
                                        <motion.a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-[var(--portfolio-accent)] transition-colors"
                                        >
                                            <Github size={14} />
                                            <span>Code</span>
                                        </motion.a>
                                    )}
                                    {project.live && (
                                        <motion.a
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="flex items-center gap-1 text-xs font-medium portfolio-accent hover:underline ml-auto"
                                        >
                                            <span>{project.live.includes('t.me') ? 'Open Bot' : 'Live Demo'}</span>
                                            <ArrowUpRight size={14} />
                                        </motion.a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

