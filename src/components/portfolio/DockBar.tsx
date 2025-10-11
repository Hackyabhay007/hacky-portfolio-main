'use client';

import { Dock, DockIcon } from '@/components/ui/dock';
import { Home, User, Briefcase, FolderGit2, Award } from 'lucide-react';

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

    const handleClick = (href: string) => {
        if (href.startsWith('#')) {
            // Internal navigation
            const element = document.getElementById(href.substring(1));
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <div className="fixed bottom-4 md:bottom-6 left-0 right-0 z-50 flex justify-center px-2">
            <Dock
                iconSize={32}
                iconMagnification={48}
                iconDistance={120}
            >
                {navigationLinks.map((link) => {
                    const Icon = link.icon;

                    return (
                        <DockIcon
                            key={link.label}
                            onClick={() => handleClick(link.href)}
                            className="bg-background/50 hover:bg-accent"
                        >
                            <Icon className="w-4 h-4 md:w-5 md:h-5" />
                        </DockIcon>
                    );
                })}
            </Dock>
        </div>
    );
}

