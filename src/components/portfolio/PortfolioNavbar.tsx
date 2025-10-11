'use client';

import { Mail, Github, Linkedin, Phone, Sparkles } from 'lucide-react';
import { ModeToggle } from '@/components/mode-toggle';
import { useState, useEffect } from 'react';

export function PortfolioNavbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const navItems = [
        { id: 'about', label: 'About' },
        { id: 'experience', label: 'Experience' },
        { id: 'projects', label: 'Projects' },
        { id: 'skills', label: 'Skills' },
        { id: 'contact', label: 'Contact' },
    ];

    return (
        <div className="fixed top-4 left-4 right-4 z-50 flex justify-center">
            <nav
                className={`relative w-full max-w-7xl transition-all duration-500 ${scrolled
                    ? 'bg-background/60 backdrop-blur-2xl border border-[var(--portfolio-accent)]/30 shadow-2xl shadow-[var(--portfolio-accent)]/20'
                    : 'bg-background/40 backdrop-blur-xl border border-border/30'
                    } rounded-full overflow-hidden`}
            >
                {/* Liquid shimmer effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--portfolio-accent)]/5 to-transparent animate-shimmer pointer-events-none"></div>

                {/* Animated border glow */}
                <div className={`absolute inset-0 rounded-full transition-opacity duration-500 ${scrolled ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--portfolio-accent)]/0 via-[var(--portfolio-accent)]/20 to-[var(--portfolio-accent)]/0 blur-sm"></div>
                </div>

                <div className="relative px-4 py-2">
                    <div className="flex items-center justify-between">
                        {/* Logo/Name with gradient and glow */}
                        <div className="flex-shrink-0">
                            <button
                                onClick={() => scrollToSection('hero')}
                                className="group relative text-base font-bold transition-all duration-300 flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-[var(--portfolio-accent)]/10"
                            >
                                <Sparkles className="w-4 h-4 portfolio-accent opacity-0 group-hover:opacity-100 transition-all group-hover:rotate-180 duration-500" />
                                <span className="bg-gradient-to-r from-foreground via-[var(--portfolio-accent)] to-foreground bg-clip-text text-transparent group-hover:animate-gradient">
                                    Abhay Gupta
                                </span>
                            </button>
                        </div>

                        {/* Navigation Links with liquid styling */}
                        <div className="hidden md:flex items-center gap-1">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => scrollToSection(item.id)}
                                    className="group relative px-3.5 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-300 rounded-full overflow-hidden"
                                >
                                    <span className="relative z-10">{item.label}</span>
                                    {/* Liquid background effect */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--portfolio-accent)]/0 via-[var(--portfolio-accent)]/5 to-[var(--portfolio-accent)]/10 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-90 group-hover:scale-100"></div>
                                    {/* Glow effect */}
                                    <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 blur-lg bg-[var(--portfolio-accent)]/30 transition-all duration-500 -z-10 scale-50 group-hover:scale-100"></div>
                                </button>
                            ))}
                        </div>

                        {/* Contact Icons & Theme Toggle with liquid glassmorphism */}
                        <div className="flex items-center gap-2">
                            <div className="hidden sm:flex items-center gap-0.5 px-2.5 py-1.5 rounded-full bg-gradient-to-r from-background/40 via-background/60 to-background/40 backdrop-blur-md border border-[var(--portfolio-accent)]/20 shadow-lg shadow-[var(--portfolio-accent)]/5">
                                <a
                                    href="mailto:hackyabhay@gmail.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1.5 rounded-full hover:text-[var(--portfolio-accent)] hover:bg-[var(--portfolio-accent)]/10 transition-all duration-300 hover:scale-110"
                                    aria-label="Email"
                                >
                                    <Mail size={16} />
                                </a>
                                <a
                                    href="https://github.com/Hackyabhay007"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1.5 rounded-full hover:text-[var(--portfolio-accent)] hover:bg-[var(--portfolio-accent)]/10 transition-all duration-300 hover:scale-110"
                                    aria-label="GitHub"
                                >
                                    <Github size={16} />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/hackyabhay/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1.5 rounded-full hover:text-[var(--portfolio-accent)] hover:bg-[var(--portfolio-accent)]/10 transition-all duration-300 hover:scale-110"
                                    aria-label="LinkedIn"
                                >
                                    <Linkedin size={16} />
                                </a>
                                <a
                                    href="tel:+917477066373"
                                    className="p-1.5 rounded-full hover:text-[var(--portfolio-accent)] hover:bg-[var(--portfolio-accent)]/10 transition-all duration-300 hover:scale-110"
                                    aria-label="Phone"
                                >
                                    <Phone size={16} />
                                </a>
                            </div>
                            <div className="p-1.5 rounded-full bg-gradient-to-br from-background/50 to-background/30 backdrop-blur-md border border-[var(--portfolio-accent)]/20 shadow-lg shadow-[var(--portfolio-accent)]/5">
                                <ModeToggle />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Liquid gradient line at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden rounded-full">
                    <div className={`h-full w-full bg-gradient-to-r from-transparent via-[var(--portfolio-accent)] to-transparent transition-opacity duration-500 ${scrolled ? 'opacity-50 animate-shimmer' : 'opacity-0'}`}></div>
                </div>
            </nav>
        </div>
    );
}

