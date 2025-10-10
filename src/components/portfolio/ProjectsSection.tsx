'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/registry/new-york-v4/ui/card';
import { Badge } from '@/registry/new-york-v4/ui/badge';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Github, ExternalLink } from 'lucide-react';

export function ProjectsSection() {
    const projects = [
        {
            title: 'TexaFlow CRM',
            description:
                'A comprehensive CRM platform designed specifically for textile businesses, featuring inventory management, customer tracking, and sales analytics.',
            technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
            github: 'https://github.com/Hackyabhay007/Texaflow-crm',
            live: null,
        },
        {
            title: 'SpringFi Presale Platform',
            description:
                'A decentralized presale system with wallet integration, enabling secure token sales and transactions on the blockchain.',
            technologies: ['React', 'Web3.js', 'Smart Contracts', 'Ethereum', 'TypeScript'],
            github: null,
            live: null,
        },
        {
            title: 'Kavach - Women Safety App',
            description:
                'A comprehensive women safety mobile and web application featuring SOS alerts, real-time location tracking, and police dashboard for emergency response.',
            technologies: ['React Native', 'Node.js', 'MongoDB', 'Firebase', 'Google Maps API'],
            github: 'https://github.com/Hackyabhay007/Kavach---WomenSafetyApp',
            live: 'https://github.com/Hackyabhay007/KAVACH-REMASTERED',
        },
        {
            title: 'E-Commerce Platform',
            description:
                'Full-stack e-commerce solution with customer-facing storefront and comprehensive admin dashboard for inventory and order management.',
            technologies: ['Next.js', 'React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
            github: 'https://github.com/Hackyabhay007/ecommerce-next-js',
            live: null,
        },
    ];

    return (
        <section id="projects" className="section-container bg-muted/10 rounded-3xl">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
                    Featured <span className="portfolio-accent">Projects</span>
                </h2>
                <p className="text-center text-sm text-muted-foreground mb-12 max-w-2xl mx-auto">
                    A showcase of innovative solutions and real-world applications built with modern technologies
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                    {projects.map((project, index) => (
                        <Card key={index} className="border flex flex-col">
                            <CardHeader>
                                <CardTitle className="text-lg">{project.title}</CardTitle>
                                <CardDescription className="text-sm">{project.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1 flex flex-col justify-between">
                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {project.technologies.map((tech, idx) => (
                                        <Badge key={idx} variant="secondary" className="text-xs">
                                            {tech}
                                        </Badge>
                                    ))}
                                </div>

                                <div className="flex gap-2">
                                    {project.github && (
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            asChild
                                            className="h-8 text-xs"
                                        >
                                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                                                <Github size={14} className="mr-1.5" />
                                                Code
                                            </a>
                                        </Button>
                                    )}
                                    {project.live && (
                                        <Button
                                            size="sm"
                                            asChild
                                            className="h-8 text-xs bg-[var(--portfolio-accent)] hover:bg-[var(--portfolio-accent)]/90 text-white"
                                        >
                                            <a href={project.live} target="_blank" rel="noopener noreferrer">
                                                <ExternalLink size={14} className="mr-1.5" />
                                                Demo
                                            </a>
                                        </Button>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}

