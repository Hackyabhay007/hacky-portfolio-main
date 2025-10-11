'use client';

import { AnimatedList } from '@/components/ui/animated-list';
import { ShineBorder } from '@/components/ui/shine-border';
import { GraduationCap, Calendar, Award } from 'lucide-react';

export function EducationSection() {
    const education = [
        {
            degree: 'Master of Computer Applications',
            institution: 'Graphic Era Deemed to be University, Dehradun',
            period: '2022 - 2024',
            gpa: '8.62/10',
        },
        {
            degree: 'Bachelor of Computer Applications',
            institution: 'Rabindranath Tagore University, Bhopal',
            period: '2019 - 2022',
            gpa: '79.08/100',
        },
    ];

    return (
        <section id="education" className="section-container bg-muted/10 rounded-3xl">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                    <span className="portfolio-accent">Education</span>
                </h2>

                <div className="max-w-3xl mx-auto">
                    <AnimatedList delay={800} className="gap-4">
                        {education.map((edu, index) => (
                            <div
                                key={index}
                                className="w-full group relative bg-background border rounded-xl p-5 hover:shadow-lg hover:shadow-[var(--portfolio-accent)]/20 transition-all duration-300 hover:scale-[1.02] overflow-hidden"
                            >
                                <ShineBorder
                                    borderWidth={2}
                                    duration={10}
                                    shineColor={['rgba(var(--portfolio-accent-rgb), 0.1)', 'rgba(var(--portfolio-accent-rgb), 0.6)', 'rgba(var(--portfolio-accent-rgb), 0.1)']}
                                />
                                <div className="flex gap-4 relative z-10">
                                    <div className="flex-shrink-0">
                                        <div className="p-3 rounded-lg bg-[var(--portfolio-accent)]/10 group-hover:bg-[var(--portfolio-accent)]/20 transition-colors">
                                            <GraduationCap className="portfolio-accent" size={24} />
                                        </div>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-base font-semibold mb-1 group-hover:portfolio-accent transition-colors">
                                            {edu.degree}
                                        </h3>
                                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                                            {edu.institution}
                                        </p>
                                        <div className="flex flex-wrap gap-3 text-xs">
                                            <div className="flex items-center gap-1.5 text-muted-foreground">
                                                <Calendar size={14} />
                                                <span>{edu.period}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 font-medium portfolio-accent">
                                                <Award size={14} />
                                                <span>GPA: {edu.gpa}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </AnimatedList>
                </div>
            </div>
        </section>
    );
}
