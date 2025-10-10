'use client';

import { Badge } from '@/registry/new-york-v4/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/registry/new-york-v4/ui/card';
import { Code, Database, Cloud, Brain, Layers, Wrench } from 'lucide-react';

export function SkillsSection() {
    const skillCategories = [
        {
            title: 'Frontend',
            icon: Code,
            skills: ['JavaScript', 'React', 'Next.js', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'Redux', 'ShadCN'],
        },
        {
            title: 'Backend',
            icon: Layers,
            skills: ['Node.js', 'Express', 'Python', 'RESTful APIs', 'GraphQL', 'Microservices'],
        },
        {
            title: 'AI & LLMs',
            icon: Brain,
            skills: ['OpenAI API', 'LangChain', 'PyTorch', 'Machine Learning', 'Natural Language Processing'],
        },
        {
            title: 'Databases & ORMs',
            icon: Database,
            skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'TypeORM', 'SQL'],
        },
        {
            title: 'Cloud & DevOps',
            icon: Cloud,
            skills: ['AWS', 'GCP', 'Docker', 'GitHub Actions', 'DigitalOcean', 'CI/CD'],
        },
        {
            title: 'Tools & Others',
            icon: Wrench,
            skills: ['Git', 'Webpack', 'Vite', 'Jest', 'Postman', 'Figma', 'Agile/Scrum'],
        },
    ];

    return (
        <section id="skills" className="section-container bg-muted/30">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
                    Technical <span className="portfolio-accent">Skills</span>
                </h2>
                <p className="text-center text-sm text-muted-foreground mb-12 max-w-2xl mx-auto">
                    A comprehensive toolkit spanning frontend, backend, AI/ML, cloud infrastructure, and modern development practices
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((category, index) => {
                        const IconComponent = category.icon;
                        return (
                            <Card key={index} className="border">
                                <CardHeader className="pb-3">
                                    <div className="flex items-center gap-2.5">
                                        <div className="w-8 h-8 rounded-lg bg-[var(--portfolio-accent)]/10 flex items-center justify-center">
                                            <IconComponent className="portfolio-accent" size={16} />
                                        </div>
                                        <CardTitle className="text-base">{category.title}</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex flex-wrap gap-1.5">
                                        {category.skills.map((skill, idx) => (
                                            <Badge
                                                key={idx}
                                                variant="secondary"
                                                className="text-xs"
                                            >
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

