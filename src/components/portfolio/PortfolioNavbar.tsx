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
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? 'bg-background/70 backdrop-blur-xl border-b border-[var(--portfolio-accent)]/20 shadow-lg shadow-[var(--portfolio-accent)]/5'
                    : 'bg-background/50 backdrop-blur-lg border-b border-border/50'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo/Name with gradient and glow */}
                    <div className="flex-shrink-0">
                        <button
                            onClick={() => scrollToSection('hero')}
                            className="group relative text-xl font-bold transition-all duration-300 flex items-center gap-2"
                        >
                            <Sparkles className="w-5 h-5 portfolio-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <span className="bg-gradient-to-r from-foreground via-[var(--portfolio-accent)] to-foreground bg-clip-text text-transparent group-hover:animate-gradient">
                                Abhay Gupta
                            </span>
                            <div className="absolute -bottom-1 left-0 w-0 h-0.5 portfolio-accent-bg group-hover:w-full transition-all duration-300"></div>
                        </button>
                    </div>

                    {/* Navigation Links with futuristic styling */}
                    <div className="hidden md:flex items-center space-x-1">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className="group relative px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-300"
                            >
                                <span className="relative z-10">{item.label}</span>
                                {/* Hover background effect */}
                                <div className="absolute inset-0 rounded-lg bg-[var(--portfolio-accent)]/0 group-hover:bg-[var(--portfolio-accent)]/10 transition-all duration-300"></div>
                                {/* Bottom border on hover */}
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 portfolio-accent-bg group-hover:w-3/4 transition-all duration-300"></div>
                                {/* Glow effect */}
                                <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 blur-xl bg-[var(--portfolio-accent)]/20 transition-opacity duration-300 -z-10"></div>
                            </button>
                        ))}
                    </div>

                    {/* Contact Icons & Theme Toggle with glassmorphism */}
                    <div className="flex items-center gap-2">
                        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/30 backdrop-blur-sm border border-foreground/10">
                            <a
                                href="mailto:hackyabhay@gmail.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 hover:text-[var(--portfolio-accent)] transition-all hover:scale-110 hover:rotate-6"
                                aria-label="Email"
                            >
                                <Mail size={18} />
                            </a>
                            <a
                                href="https://github.com/Hackyabhay007"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 hover:text-[var(--portfolio-accent)] transition-all hover:scale-110 hover:rotate-6"
                                aria-label="GitHub"
                            >
                                <Github size={18} />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/hackyabhay/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 hover:text-[var(--portfolio-accent)] transition-all hover:scale-110 hover:rotate-6"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={18} />
                            </a>
                            <a
                                href="tel:+917477066373"
                                className="p-1.5 hover:text-[var(--portfolio-accent)] transition-all hover:scale-110 hover:rotate-6"
                                aria-label="Phone"
                            >
                                <Phone size={18} />
                            </a>
                        </div>
                        <div className="p-1.5 rounded-full bg-background/30 backdrop-blur-sm border border-foreground/10">
                            <ModeToggle />
                        </div>
                    </div>
                </div>
            </div>

            {/* Animated gradient line at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-px overflow-hidden">
                <div className="h-full w-full bg-gradient-to-r from-transparent via-[var(--portfolio-accent)] to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
            </div>
        </nav>
    );
}

