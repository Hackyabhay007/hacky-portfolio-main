'use client';

import { Code, Rocket, Heart, Target } from 'lucide-react';
import { TextAnimate } from '@/components/ui/text-animate';

export function AboutSection() {
    const highlights = [
        { icon: Code, label: 'Clean Code' },
        { icon: Rocket, label: 'Fast Learner' },
        { icon: Heart, label: 'Passionate' },
        { icon: Target, label: 'Goal-Oriented' },
    ];

    return (
        <section id="about" className="py-16 px-6">
            <div className="max-w-4xl mx-auto">
                <TextAnimate
                    animation="blurInUp"
                    by="word"
                    as="h2"
                    className="text-3xl md:text-4xl font-bold text-center mb-3"
                    delay={0.1}
                    duration={0.5}
                >
                    About Me
                </TextAnimate>

                <TextAnimate
                    animation="blurInUp"
                    by="word"
                    as="p"
                    className="text-center text-base text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed"
                    delay={0.3}
                    duration={1}
                >
                    Passionate full stack developer with 4+ years of experience building scalable web applications and intelligent systems. I love solving real-world problems through innovative technology solutions and contributing to open-source projects.
                </TextAnimate>

                {/* Compact Highlights */}
                <div className="flex flex-wrap justify-center gap-4 max-w-2xl mx-auto">
                    {highlights.map((highlight, index) => {
                        const Icon = highlight.icon;

                        return (
                            <div
                                key={index}
                                className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 hover:bg-[var(--portfolio-accent)]/10 border border-border hover:border-[var(--portfolio-accent)]/30 transition-all duration-300"
                            >
                                <Icon className="portfolio-accent" size={18} />
                                <span className="text-sm font-medium">{highlight.label}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

