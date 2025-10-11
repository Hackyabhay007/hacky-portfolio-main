'use client';

import { Button } from '@/registry/new-york-v4/ui/button';
import { ArrowRight, Download } from 'lucide-react';
import { LightRays } from '@/components/ui/light-rays';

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
        <section id="hero" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
            {/* Background with Light Rays */}
            <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-[var(--portfolio-accent)]/5 pointer-events-none">
                <LightRays
                    count={10}
                    color="rgba(155, 114, 245, 0.25)"
                    blur={40}
                    speed={12}
                    length="80vh"
                />
            </div>

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                {/* Main Heading */}
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
                    Abhay Gupta
                </h1>

                {/* Role & Experience */}
                <div className="mb-8">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-2">
                        <span className="portfolio-accent">Full Stack Developer</span>
                    </h2>
                    <p className="text-lg sm:text-xl text-muted-foreground">
                        <span className="portfolio-accent font-semibold">4+</span> Years of Experience
                    </p>
                </div>

                {/* Description */}
                <p className="text-base sm:text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                    Specialized in building <span className="text-foreground font-medium">scalable web applications</span> with expertise in React, Node.js, TypeScript, and modern cloud technologies.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-10">
                    <Button
                        onClick={scrollToProjects}
                        size="lg"
                        className="bg-[var(--portfolio-accent)] hover:bg-[var(--portfolio-accent)]/90 text-white"
                    >
                        View Projects
                        <ArrowRight className="ml-2" size={18} />
                    </Button>
                    <Button
                        onClick={handleDownloadResume}
                        size="lg"
                        variant="outline"
                    >
                        Download Resume
                        <Download className="ml-2" size={18} />
                    </Button>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
                    {['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'AI/ML'].map((tech) => (
                        <span
                            key={tech}
                            className="px-3 py-1.5 rounded-md bg-muted text-sm font-medium text-foreground"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}

