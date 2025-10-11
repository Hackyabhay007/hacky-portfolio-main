'use client';

import { Dock, DockIcon } from '@/components/ui/dock';
import { Mail, Github, Linkedin, Download, Home, User, Briefcase, FolderGit2, Award } from 'lucide-react';

export function DockBar() {
    const navigationLinks = [
        {
            icon: Home,
            label: 'Home',
            href: '#hero',
        },
        {
            icon: User,
            label: 'About',
            href: '#about',
        },
        {
            icon: Briefcase,
            label: 'Experience',
            href: '#experience',
        },
        {
            icon: FolderGit2,
            label: 'Projects',
            href: '#projects',
        },
        {
            icon: Award,
            label: 'Achievements',
            href: '#achievements',
        },
    ];

    const socialLinks = [
        {
            icon: Github,
            label: 'GitHub',
            href: 'https://github.com/Hackyabhay007',
        },
        {
            icon: Linkedin,
            label: 'LinkedIn',
            href: 'https://www.linkedin.com/in/hackyabhay/',
        },
        {
            icon: Mail,
            label: 'Email',
            href: 'mailto:hackyabhay@gmail.com',
        },
        {
            icon: Download,
            label: 'Resume',
            href: 'https://drive.google.com/file/d/1MFbgIB_pjpDvmYkgO7tLa0HNUM8v_ZgP/view?usp=drive_link',
        },
    ];

    const handleClick = (href: string) => {
        if (href.startsWith('#')) {
            // Internal navigation
            const element = document.getElementById(href.substring(1));
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            // External link
            window.open(href, '_blank', 'noopener,noreferrer');
        }
    };

    return (
        <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4">
            <Dock>
                {navigationLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                        <DockIcon
                            key={link.label}
                            onClick={() => handleClick(link.href)}
                            className="bg-background/50 hover:bg-accent"
                        >
                            <Icon className="w-5 h-5" />
                        </DockIcon>
                    );
                })}

                {/* Separator */}
                <div className="w-px h-8 bg-border mx-1" />

                {socialLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                        <DockIcon
                            key={link.label}
                            onClick={() => handleClick(link.href)}
                            className="bg-background/50 hover:bg-accent"
                        >
                            <Icon className="w-5 h-5" />
                        </DockIcon>
                    );
                })}
            </Dock>
        </div>
    );
}

