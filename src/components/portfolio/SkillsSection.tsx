'use client';

import { Badge } from '@/registry/new-york-v4/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/registry/new-york-v4/ui/card';
import { Code, Database, Cloud, Brain, Layers, Wrench } from 'lucide-react';

export function SkillsSection() {
    // Icon mapping for each technology
    const techIcons: Record<string, string> = {
        'JavaScript': 'devicon-javascript-plain colored',
        'React': 'devicon-react-original colored',
        'Next.js': 'devicon-nextjs-plain',
        'TypeScript': 'devicon-typescript-plain colored',
        'HTML': 'devicon-html5-plain colored',
        'CSS': 'devicon-css3-plain colored',
        'Tailwind CSS': 'devicon-tailwindcss-plain colored',
        'Redux': 'devicon-redux-original colored',
        'Node.js': 'devicon-nodejs-plain colored',
        'Express': 'devicon-express-original',
        'Python': 'devicon-python-plain colored',
        'GraphQL': 'devicon-graphql-plain colored',
        'PostgreSQL': 'devicon-postgresql-plain colored',
        'MongoDB': 'devicon-mongodb-plain colored',
        'Redis': 'devicon-redis-plain colored',
        'Prisma': 'devicon-prisma-original colored',
        'SQL': 'devicon-azuresqldatabase-plain colored',
        'AWS': 'devicon-amazonwebservices-plain-wordmark colored',
        'GCP': 'devicon-googlecloud-plain colored',
        'Docker': 'devicon-docker-plain colored',
        'GitHub Actions': 'devicon-github-original',
        'Git': 'devicon-git-plain colored',
        'Webpack': 'devicon-webpack-plain colored',
        'Vite': 'devicon-vitejs-plain colored',
        'Jest': 'devicon-jest-plain colored',
        'Figma': 'devicon-figma-plain colored',
        'PyTorch': 'devicon-pytorch-original colored',
    };

    const skillCategories = [
        {
            title: 'Frontend',
            icon: Code,
            skills: ['JavaScript', 'React', 'Next.js', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'Redux', 'ShadCN'],
        },
        {
            title: 'Backend',
            icon: Layers,
            skills: ['Node.js', 'Express', 'Nest.js', 'Python', 'RESTful APIs', 'GraphQL', 'Microservices'],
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
        <section id="skills" className="section-container">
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
                                                className="text-xs flex items-center gap-1.5"
                                            >
                                                {techIcons[skill] && (
                                                    <i className={`${techIcons[skill]} text-sm`}></i>
                                                )}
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

