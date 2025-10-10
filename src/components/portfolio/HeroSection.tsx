'use client';

import { Button } from '@/registry/new-york-v4/ui/button';
import { ArrowRight, Download, Sparkles } from 'lucide-react';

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

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <div className="max-w-4xl mx-auto">
                    {/* Floating sparkles decoration */}


                    {/* Main Heading */}
                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6 tracking-tight leading-none">
                        <span className="bg-gradient-to-r from-foreground via-[var(--portfolio-accent)] to-foreground bg-clip-text text-transparent animate-gradient">
                            Abhay Gupta
                        </span>
                    </h1>

                    {/* Role & Experience */}
                    <div className="mb-8">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
                            <span className="portfolio-accent">Full Stack Developer</span>
                        </h2>
                        <p className="text-lg sm:text-xl text-muted-foreground font-medium">
                            <span className="portfolio-accent font-bold text-xl sm:text-2xl">4+</span> Years of Experience
                        </p>
                    </div>

                    {/* Description */}
                    <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
                        Specialized in building <span className="text-foreground font-semibold">scalable web applications</span> with expertise in React, Node.js, TypeScript, and modern cloud technologies.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                        <Button
                            onClick={scrollToProjects}
                            size="lg"
                            className="bg-[var(--portfolio-accent)] hover:bg-[var(--portfolio-accent)]/90 text-white h-12 px-8 text-base font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
                        >
                            View Projects
                            <ArrowRight className="ml-2" size={18} />
                        </Button>
                        <Button
                            onClick={handleDownloadResume}
                            size="lg"
                            variant="outline"
                            className="h-12 px-8 text-base font-semibold hover:scale-105 transition-transform border-2"
                        >
                            Download Resume
                            <Download className="ml-2" size={18} />
                        </Button>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
                        {['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'AI/ML'].map((tech, index) => (
                            <span
                                key={tech}
                                className="px-4 py-2 rounded-full bg-muted border text-sm font-semibold text-foreground hover:bg-[var(--portfolio-accent)]/10 hover:border-[var(--portfolio-accent)] transition-all cursor-default"
                                style={{
                                    animationDelay: `${index * 0.1}s`,
                                }}
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes float {
                    0%, 100% {
                        transform: translateY(0px) rotate(0deg);
                    }
                    25% {
                        transform: translateY(-20px) rotate(1deg);
                    }
                    50% {
                        transform: translateY(-10px) rotate(-1deg);
                    }
                    75% {
                        transform: translateY(-15px) rotate(0.5deg);
                    }
                }

                @keyframes float-slow {
                    0%, 100% {
                        transform: translateY(0px) translateX(0px);
                    }
                    25% {
                        transform: translateY(-15px) translateX(5px);
                    }
                    50% {
                        transform: translateY(-25px) translateX(-5px);
                    }
                    75% {
                        transform: translateY(-10px) translateX(5px);
                    }
                }

                @keyframes gradient {
                    0%, 100% {
                        background-size: 200% 200%;
                        background-position: left center;
                    }
                    50% {
                        background-size: 200% 200%;
                        background-position: right center;
                    }
                }

                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }

                .animate-float-slow {
                    animation: float-slow 8s ease-in-out infinite;
                }

                .animate-gradient {
                    animation: gradient 8s ease infinite;
                }
            `}</style>
        </section>
    );
}

