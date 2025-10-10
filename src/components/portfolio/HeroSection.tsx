'use client';

import { Button } from '@/registry/new-york-v4/ui/button';
import { ArrowRight, Download } from 'lucide-react';

export function HeroSection() {
    const scrollToProjects = () => {
        const element = document.getElementById('projects');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleDownloadResume = () => {
        window.open('https://drive.google.com/file/d/1MFbgIB_pjpDvmYkgO7tLa0HNUM8v_ZgP/view?usp=drive_link', '_blank');
    };

    return (
        <section id="hero" className="min-h-screen flex items-center justify-center relative pt-16 overflow-hidden">
            {/* Subtle background glows */}
            <div className="absolute top-1/4 -right-32 w-96 h-96 bg-[var(--portfolio-accent)] rounded-full blur-[100px] opacity-20 dark:opacity-10 pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-purple-500 rounded-full blur-[100px] opacity-20 dark:opacity-10 pointer-events-none" />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                        Abhay Gupta
                    </h1>

                    <div className="text-xl sm:text-2xl md:text-3xl mb-6 font-medium">
                        <span className="portfolio-accent">Full Stack Developer</span>
                    </div>

                    <p className="text-base sm:text-lg text-muted-foreground mb-3 max-w-2xl mx-auto">
                        Specialized in building scalable web applications
                    </p>

                    <p className="text-sm text-muted-foreground mb-10 max-w-2xl mx-auto">
                        Expertise in React, Node.js, TypeScript, and modern cloud technologies.
                        Transforming complex requirements into elegant, production-ready solutions.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-10">
                        <Button
                            onClick={scrollToProjects}
                            size="default"
                            className="bg-[var(--portfolio-accent)] hover:bg-[var(--portfolio-accent)]/90 text-white h-10 px-6 text-sm"
                        >
                            View Projects
                            <ArrowRight className="ml-2" size={16} />
                        </Button>
                        <Button
                            onClick={handleDownloadResume}
                            size="default"
                            variant="outline"
                            className="h-10 px-6 text-sm"
                        >
                            Download Resume
                            <Download className="ml-2" size={16} />
                        </Button>
                    </div>

                    <div className="flex flex-wrap justify-center gap-2 max-w-xl mx-auto">
                        {['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'AI/ML'].map((tech) => (
                            <span
                                key={tech}
                                className="px-3 py-1.5 rounded-full bg-muted border text-xs font-medium text-muted-foreground"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

