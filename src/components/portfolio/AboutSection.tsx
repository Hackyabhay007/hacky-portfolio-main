'use client';

import { Card, CardContent } from '@/registry/new-york-v4/ui/card';
import { User } from 'lucide-react';

export function AboutSection() {
    const skills = [
        { name: 'JavaScript', level: 95 },
        { name: 'React & Next.js', level: 90 },
        { name: 'Node.js & Nest.Js', level: 88 },
        { name: 'TypeScript', level: 85 },
        { name: 'Python', level: 82 },
        { name: 'AI/ML & LLMs', level: 80 },
    ];

    return (
        <section id="about" className="section-container">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                    About <span className="portfolio-accent">Me</span>
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Profile Card */}
                    <Card className="border h-full">
                        <CardContent className="p-6 h-full flex flex-col justify-center">
                            <div className="flex flex-col items-center text-center">
                                <div className="w-32 h-32 rounded-full bg-[var(--portfolio-accent)]/10 flex items-center justify-center mb-4">
                                    <User size={64} className="portfolio-accent" />
                                </div>
                                <h3 className="text-xl font-semibold mb-3">Abhay Gupta</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    A passionate Full Stack Developer and AI enthusiast with experience in building scalable web applications
                                    and intelligent systems. Dedicated to solving real-world problems through innovative technology solutions.
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Skills List */}
                    <Card className="border h-full">
                        <CardContent className="p-6 h-full flex flex-col">
                            <h3 className="text-lg font-semibold mb-4">Core Competencies</h3>
                            <div className="space-y-4 flex-1 flex flex-col justify-center">
                                {skills.map((skill) => (
                                    <div key={skill.name} className="space-y-1.5">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-medium">{skill.name}</span>
                                            <span className="text-xs text-muted-foreground">{skill.level}%</span>
                                        </div>
                                        <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                                            <div
                                                className="h-full portfolio-accent-bg transition-all duration-500"
                                                style={{ width: `${skill.level}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}

