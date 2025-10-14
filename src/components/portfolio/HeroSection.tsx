'use client';

import { Button } from '@/registry/new-york-v4/ui/button';
import { ArrowRight, Download } from 'lucide-react';
import { LightRays } from '@/components/ui/light-rays';
import { ShimmerButton } from '@/components/ui/shimmer-button';
import { MorphingText } from '@/components/ui/morphing-text';
import { useMobile } from '@/hooks/use-mobile';

export function HeroSection() {
    const isMobile = useMobile();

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
                {!isMobile && (
                    <LightRays
                        count={isMobile ? 3 : 10}
                        color="rgba(155, 114, 245, 0.25)"
                        blur={isMobile ? 20 : 40}
                        speed={isMobile ? 20 : 12}
                        length="80vh"
                    />
                )}
            </div>

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                {/* Main Heading with Morphing Effect */}
                <div className="mb-6">
                    {isMobile ? (
                        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold">
                            Abhay Gupta
                        </h1>
                    ) : (
                        <MorphingText
                            texts={["Abhay Gupta", "Hackyabhay"]}
                            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
                        />
                    )}
                </div>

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
                    {isMobile ? (
                        <>
                            <Button
                                onClick={scrollToProjects}
                                className="text-base font-semibold bg-[#9b72f5] hover:bg-[#8b62e5] text-white"
                            >
                                View Projects
                                <ArrowRight className="ml-2" size={18} />
                            </Button>
                            <Button
                                onClick={handleDownloadResume}
                                variant="outline"
                                className="text-base font-semibold border-[#9b72f5] text-[#9b72f5] hover:bg-[#9b72f5] hover:text-white"
                            >
                                Download Resume
                                <Download className="ml-2" size={18} />
                            </Button>
                        </>
                    ) : (
                        <>
                            <ShimmerButton shimmerColor="#9b72f5" className="text-base font-semibold" onClick={scrollToProjects}>
                                View Projects
                                <ArrowRight className="ml-2" size={18} />
                            </ShimmerButton>
                            <ShimmerButton onClick={handleDownloadResume} className="text-base font-semibold" shimmerColor="#9b72f5">
                                Download Resume
                                <Download className="ml-2" size={18} />
                            </ShimmerButton>
                        </>
                    )}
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

