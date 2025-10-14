'use client';

import { Badge } from '@/registry/new-york-v4/ui/badge';
import { ShineBorder } from '@/components/ui/shine-border';
import { TextAnimate } from '@/components/ui/text-animate';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export function ExperienceSection() {
    const experiences = [
        {
            title: 'Full Stack Developer',
            company: 'Oruphones',
            website: 'www.oruphones.com',
            period: 'Sep 2022 - Present',
            duration: '3 years',
            highlights: [
                'Led development & maintenance of backend and frontend systems for marketplace',
                'Engineered & optimized scraping scripts for crucial marketplace data insights',
                'Developed internal dashboards visualizing KPIs & operational data for business strategy',
                'Full-stack feature development using Node.js, Next.js & modern stack',
            ],
            technologies: ['Node.js', 'Next.js', 'TypeScript', 'PostgreSQL', 'AWS'],
        },
        {
            title: 'Full Stack Developer',
            company: 'Molog',
            period: 'Sep 2021 - Aug 2022',
            duration: '1 year',
            highlights: [
                'Developed & maintained full-stack applications with server-side logic & user interfaces',
                'Collaborated with team to design & implement new features for cohesive UX',
            ],
            technologies: ['Node.js', 'React', 'MongoDB', 'Express', 'JavaScript'],
        },
        {
            title: 'Full Stack Intern',
            company: 'Molog',
            period: 'Mar 2021 - Aug 2021',
            duration: '6 months',
            highlights: [
                'Gained hands-on experience in full-stack development',
                'Assisted team with various projects & learned core technologies',
            ],
            technologies: ['JavaScript', 'Node.js', 'React', 'Git'],
        },
    ];

    return (
        <section id="experience" className="section-container">
            <div className="max-w-5xl mx-auto">
                <TextAnimate
                    animation="blurInUp"
                    by="word"
                    className="text-3xl md:text-4xl font-bold text-center mb-2"
                >
                    Professional Experience
                </TextAnimate>
                <p className="text-center text-sm text-muted-foreground mb-10">
                    4+ Years Building Full-Stack Solutions
                </p>

                <div className="space-y-4">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative"
                        >
                            <div className="relative overflow-hidden rounded-xl border bg-card p-5 transition-all duration-300 hover:shadow-lg hover:shadow-[var(--portfolio-accent)]/10">
                                <ShineBorder
                                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                    shineColor="var(--portfolio-accent)"
                                    duration={8}
                                    borderWidth={2}
                                />

                                {/* Header */}
                                <div className="flex items-start justify-between gap-4 mb-3">
                                    <div className="flex items-start gap-3 flex-1">
                                        <motion.div
                                            whileHover={{ scale: 1.1, rotate: 5 }}
                                            className="w-10 h-10 rounded-lg bg-[var(--portfolio-accent)]/10 flex items-center justify-center flex-shrink-0 border border-[var(--portfolio-accent)]/20"
                                        >
                                            <Briefcase className="portfolio-accent" size={18} />
                                        </motion.div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-base font-semibold mb-0.5">{exp.title}</h3>
                                            <div className="flex flex-wrap items-center gap-2 text-sm">
                                                <span className="font-medium portfolio-accent">{exp.company}</span>
                                                {exp.website && (
                                                    <>
                                                        <span className="text-muted-foreground">•</span>
                                                        <span className="text-xs text-muted-foreground">
                                                            {exp.website}
                                                        </span>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-1 text-xs text-muted-foreground">
                                        <div className="flex items-center gap-1">
                                            <Calendar size={12} />
                                            <span>{exp.period}</span>
                                        </div>
                                        <Badge
                                            variant="secondary"
                                            className="text-xs font-normal bg-[var(--portfolio-accent)]/10 portfolio-accent border-[var(--portfolio-accent)]/20"
                                        >
                                            {exp.duration}
                                        </Badge>
                                    </div>
                                </div>

                                {/* Highlights */}
                                <ul className="space-y-1.5 mb-3 text-sm text-muted-foreground">
                                    {exp.highlights.map((highlight, idx) => (
                                        <motion.li
                                            key={idx}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.3, delay: idx * 0.05 }}
                                            className="flex items-start gap-2 leading-relaxed"
                                        >
                                            <span className="portfolio-accent mt-1.5 flex-shrink-0">•</span>
                                            <span className="text-xs">{highlight}</span>
                                        </motion.li>
                                    ))}
                                </ul>

                                {/* Technologies */}
                                <div className="flex flex-wrap gap-1.5">
                                    {exp.technologies.map((tech, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.2, delay: idx * 0.03 }}
                                            whileHover={{ scale: 1.05 }}
                                        >
                                            <Badge
                                                variant="outline"
                                                className="text-xs font-normal bg-background/50 hover:bg-[var(--portfolio-accent)]/10 hover:border-[var(--portfolio-accent)]/30 transition-colors"
                                            >
                                                {tech}
                                            </Badge>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

