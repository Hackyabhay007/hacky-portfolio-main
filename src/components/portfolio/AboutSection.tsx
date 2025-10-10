'use client';

import { Card, CardContent } from '@/registry/new-york-v4/ui/card';
import { Badge } from '@/registry/new-york-v4/ui/badge';
import { User, Code, Rocket, Heart, Target, Lightbulb } from 'lucide-react';

export function AboutSection() {
    const skills = [
        { name: 'JavaScript', level: 95 },
        { name: 'React & Next.js', level: 90 },
        { name: 'Node.js & NestJS', level: 88 },
        { name: 'TypeScript', level: 85 },
        { name: 'Python & AI/ML', level: 82 },
        { name: 'Cloud & DevOps', level: 80 },
    ];

    const highlights = [
        { icon: Code, label: 'Clean Code', description: 'Writing maintainable and scalable solutions' },
        { icon: Rocket, label: 'Fast Learner', description: 'Quick to adapt to new technologies' },
        { icon: Heart, label: 'Passionate', description: 'Love building products that matter' },
        { icon: Target, label: 'Goal-Oriented', description: 'Focused on delivering results' },
    ];

    const interests = ['Open Source', 'AI/ML', 'Web3', 'Cloud Architecture', 'UI/UX Design', 'Tech Blogs'];

    return (
        <section id="about" className="section-container">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
                    About <span className="portfolio-accent">Me</span>
                </h2>
                <p className="text-center text-sm text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Passionate developer building innovative solutions with modern technologies
                </p>

                <div className="grid lg:grid-cols-3 gap-6 mb-6">
                    {/* Profile Card */}
                    <Card className="border lg:col-span-1 hover:shadow-lg transition-all duration-300">
                        <CardContent className="p-6 h-full flex flex-col">
                            <div className="flex flex-col items-center text-center mb-6">
                                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[var(--portfolio-accent)]/20 to-purple-500/20 flex items-center justify-center mb-4 ring-4 ring-[var(--portfolio-accent)]/10">
                                    <User size={64} className="portfolio-accent" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">Abhay Gupta</h3>
                                <p className="text-xs text-muted-foreground mb-4">Full Stack Developer & AI Enthusiast</p>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                                Passionate about building scalable web applications and intelligent systems. I love solving real-world problems through innovative technology solutions and contributing to open-source projects.
                            </p>
                            <div className="mt-auto">
                                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Interests</h4>
                                <div className="flex flex-wrap gap-1.5">
                                    {interests.map((interest, idx) => (
                                        <Badge key={idx} variant="secondary" className="text-xs">
                                            {interest}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Skills & Highlights */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Skills Card */}
                        <Card className="border hover:shadow-lg transition-all duration-300">
                            <CardContent className="p-6">
                                <div className="flex items-center gap-2 mb-6">
                                    <Lightbulb className="portfolio-accent" size={20} />
                                    <h3 className="text-lg font-semibold">Core Competencies</h3>
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    {skills.map((skill) => (
                                        <div key={skill.name} className="space-y-2">
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm font-medium">{skill.name}</span>
                                                <span className="text-xs text-muted-foreground font-medium">{skill.level}%</span>
                                            </div>
                                            <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                                <div
                                                    className="h-full portfolio-accent-bg transition-all duration-1000 ease-out"
                                                    style={{ width: `${skill.level}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Highlights Grid */}
                        <div className="grid md:grid-cols-2 gap-4">
                            {highlights.map((highlight, index) => {
                                const Icon = highlight.icon;

                                return (
                                    <Card key={index} className="border hover:shadow-lg transition-all duration-300 hover:border-[var(--portfolio-accent)]/50">
                                        <CardContent className="p-4">
                                            <div className="flex items-start gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-[var(--portfolio-accent)]/10 flex items-center justify-center flex-shrink-0">
                                                    <Icon className="portfolio-accent" size={20} />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-semibold mb-1">{highlight.label}</h4>
                                                    <p className="text-xs text-muted-foreground">{highlight.description}</p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

