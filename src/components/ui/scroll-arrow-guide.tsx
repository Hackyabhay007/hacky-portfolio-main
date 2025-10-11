'use client';

import { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';

interface Target {
    element: Element;
    y: number;
    type: 'section' | 'item';
}

export function ScrollArrowGuide() {
    const [activeTarget, setActiveTarget] = useState<Target | null>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [trails, setTrails] = useState<Array<{ x: number; y: number; opacity: number }>>([]);

    useEffect(() => {
        // Find all section headings and internal items
        const findTargets = (): Target[] => {
            const targets: Target[] = [];

            // Get all sections
            const sections = document.querySelectorAll('section[id]');
            sections.forEach(section => {
                // Add section heading
                const heading = section.querySelector('h2');
                if (heading) {
                    const rect = heading.getBoundingClientRect();
                    targets.push({
                        element: heading,
                        y: rect.top + window.scrollY,
                        type: 'section'
                    });
                }

                // Add internal items - look for cards and significant content blocks
                // Target various card patterns used in the portfolio
                const cardSelectors = [
                    'section > div > div > div[class*="border"]', // Cards in grids
                    'section div[class*="Card"][class*="border"]', // Direct card references
                    'section > div > div[class*="space-y"] > div[class*="border"]', // Stacked cards
                    'section div[class*="grid"] > div[class*="border"]', // Grid items
                ].join(', ');

                const items = section.querySelectorAll(cardSelectors);
                items.forEach(item => {
                    // Skip if it's too small or not visible
                    const rect = item.getBoundingClientRect();
                    if (rect.height > 80 && rect.width > 150) {
                        targets.push({
                            element: item,
                            y: rect.top + window.scrollY,
                            type: 'item'
                        });
                    }
                });
            });

            return targets.sort((a, b) => a.y - b.y);
        };

        const updateArrowPosition = () => {
            const targets = findTargets();
            const scrollPosition = window.scrollY + window.innerHeight / 2;

            // Find the closest target to the center of the viewport
            let closestTarget: Target | null = null;
            let minDistance = Infinity;

            targets.forEach(target => {
                const distance = Math.abs(target.y - scrollPosition);
                if (distance < minDistance && distance < 500) {
                    minDistance = distance;
                    closestTarget = target;
                }
            });

            if (closestTarget) {
                setActiveTarget(closestTarget);
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        // Initial update
        setTimeout(() => {
            updateArrowPosition();
        }, 500);

        // Update on scroll with throttle
        let scrollTimeout: NodeJS.Timeout;
        const handleScroll = () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                updateArrowPosition();
            }, 50);
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', updateArrowPosition);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', updateArrowPosition);
            clearTimeout(scrollTimeout);
        };
    }, []);

    // Create trail effect
    useEffect(() => {
        if (!activeTarget) {
            return;
        }

        const rect = activeTarget.element.getBoundingClientRect();
        const targetX = rect.left - 60;
        const targetY = rect.top + rect.height / 2;

        // Add new trail position
        setTrails(prev => {
            const newTrails = [...prev, { x: targetX, y: targetY, opacity: 1 }];
            // Keep only last 8 trail positions

            return newTrails.slice(-8).map((trail, index, arr) => ({
                ...trail,
                opacity: (index + 1) / arr.length * 0.6
            }));
        });

        // Fade out old trails
        const fadeTimeout = setTimeout(() => {
            setTrails(prev => prev.slice(1));
        }, 100);

        return () => clearTimeout(fadeTimeout);
    }, [activeTarget]);

    if (!isVisible || !activeTarget) return null;

    const rect = activeTarget.element.getBoundingClientRect();
    const arrowX = rect.left - 60;
    const arrowY = rect.top + rect.height / 2;
    const isSection = activeTarget.type === 'section';

    return (
        <>
            {/* Trail elements */}
            {trails.map((trail, index) => (
                <div
                    key={index}
                    className="fixed pointer-events-none z-[9998] transition-all duration-300"
                    style={{
                        left: `${trail.x}px`,
                        top: `${trail.y}px`,
                        opacity: trail.opacity,
                        transform: 'translate(-50%, -50%)'
                    }}
                >
                    <div
                        className="relative"
                        style={{
                            animation: 'pulse 1s ease-in-out infinite'
                        }}
                    >
                        <ChevronRight
                            size={isSection ? 32 : 24}
                            className="portfolio-accent"
                            style={{
                                filter: `drop-shadow(0 0 ${8 * trail.opacity}px rgba(155, 114, 245, ${0.8 * trail.opacity}))`,
                            }}
                        />
                    </div>
                </div>
            ))}

            {/* Main arrow */}
            <div
                className="fixed pointer-events-none z-[9999] transition-all duration-500 ease-out"
                style={{
                    left: `${arrowX}px`,
                    top: `${arrowY}px`,
                    transform: 'translate(-50%, -50%)'
                }}
            >
                <div className="relative animate-pulse">
                    {/* Glow effect */}
                    <div
                        className="absolute inset-0 rounded-full"
                        style={{
                            background: 'radial-gradient(circle, rgba(155, 114, 245, 0.4) 0%, transparent 70%)',
                            width: isSection ? '80px' : '60px',
                            height: isSection ? '80px' : '60px',
                            transform: 'translate(-50%, -50%)',
                            left: '50%',
                            top: '50%',
                            animation: 'purpleGlow 2s ease-in-out infinite'
                        }}
                    />

                    {/* Arrow icon */}
                    <ChevronRight
                        size={isSection ? 40 : 28}
                        className="portfolio-accent relative z-10"
                        style={{
                            filter: 'drop-shadow(0 0 12px rgba(155, 114, 245, 0.9))',
                            strokeWidth: isSection ? 3 : 2.5
                        }}
                    />

                    {/* Animated rings */}
                    <div
                        className="absolute inset-0"
                        style={{
                            transform: 'translate(-50%, -50%)',
                            left: '50%',
                            top: '50%'
                        }}
                    >
                        {[0, 1, 2].map((i) => (
                            <div
                                key={i}
                                className="absolute rounded-full border-2 border-[var(--portfolio-accent)]"
                                style={{
                                    width: `${(isSection ? 50 : 40) + i * 15}px`,
                                    height: `${(isSection ? 50 : 40) + i * 15}px`,
                                    left: '50%',
                                    top: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    animation: `rippleOut ${2 + i * 0.5}s ease-out infinite`,
                                    animationDelay: `${i * 0.3}s`,
                                    opacity: 0
                                }}
                            />
                        ))}
                    </div>
                </div>

                {/* Label */}
                {isSection && (
                    <div
                        className="absolute left-full ml-4 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap"
                        style={{
                            backgroundColor: 'rgba(155, 114, 245, 0.15)',
                            color: 'var(--portfolio-accent)',
                            border: '1px solid rgba(155, 114, 245, 0.3)',
                            backdropFilter: 'blur(10px)',
                            boxShadow: '0 0 20px rgba(155, 114, 245, 0.2)'
                        }}
                    >
                        Section
                    </div>
                )}
            </div>

            <style jsx>{`
                @keyframes rippleOut {
                    0% {
                        opacity: 0.6;
                        transform: translate(-50%, -50%) scale(0.5);
                    }
                    100% {
                        opacity: 0;
                        transform: translate(-50%, -50%) scale(1.5);
                    }
                }

                @keyframes pulse {
                    0%, 100% {
                        transform: translate(-50%, -50%) scale(1);
                    }
                    50% {
                        transform: translate(-50%, -50%) scale(1.1);
                    }
                }
            `}</style>
        </>
    );
}

