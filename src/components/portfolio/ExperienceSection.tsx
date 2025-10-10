'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/registry/new-york-v4/ui/card';
import { Badge } from '@/registry/new-york-v4/ui/badge';
import { Briefcase } from 'lucide-react';

export function ExperienceSection() {
    const experiences = [
        {
            title: 'Full Stack Developer',
            company: 'Oruphones',
            period: 'Recent',
            description:
                'Leading backend and frontend development initiatives, optimizing data scraping scripts, and creating internal dashboards to visualize KPIs and operational data.',
            contributions: [
                'Led full-stack development for core platform features',
                'Optimized data scraping scripts improving efficiency by 40%',
                'Built interactive dashboards for real-time KPI monitoring',
                'Implemented scalable backend architecture using Node.js and PostgreSQL',
                'Enhanced user experience with modern React components',
            ],
            technologies: ['Node.js', 'React', 'PostgreSQL', 'TypeScript', 'AWS'],
        },
        {
            title: 'Full Stack Developer',
            company: 'Molog',
            period: '2023',
            description:
                'Contributed to full-stack development of web applications, working on both client-facing features and backend services.',
            contributions: [
                'Developed and maintained full-stack web applications',
                'Collaborated with cross-functional teams on feature development',
                'Implemented RESTful APIs and database schemas',
                'Optimized application performance and user experience',
                'Participated in code reviews and agile development processes',
            ],
            technologies: ['JavaScript', 'Node.js', 'MongoDB', 'Express', 'React'],
        },
        {
            title: 'Full Stack Developer Intern',
            company: 'Molog',
            period: '2022',
            description:
                'Gained hands-on experience in full-stack development, contributing to real-world projects and learning industry best practices.',
            contributions: [
                'Assisted in development of web application features',
                'Learned and applied modern development frameworks',
                'Participated in daily standups and sprint planning',
                'Debugged and resolved technical issues',
                'Collaborated with senior developers on complex features',
            ],
            technologies: ['JavaScript', 'HTML', 'CSS', 'Node.js', 'Git'],
        },
    ];

    return (
        <section id="experience" className="section-container">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
                    Professional <span className="portfolio-accent">Experience</span>
                </h2>
                <p className="text-center text-sm text-muted-foreground mb-12">
                    4+ Years of Experience
                </p>

                <div className="space-y-6">
                    {experiences.map((exp, index) => (
                        <Card key={index} className="border">
                            <CardHeader>
                                <div className="flex items-start justify-between flex-wrap gap-4">
                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-[var(--portfolio-accent)]/10 flex items-center justify-center flex-shrink-0">
                                            <Briefcase className="portfolio-accent" size={20} />
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg mb-1">{exp.title}</CardTitle>
                                            <p className="text-sm portfolio-accent font-medium">{exp.company}</p>
                                        </div>
                                    </div>
                                    <Badge variant="outline" className="text-xs portfolio-accent">
                                        {exp.period}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground mb-4">{exp.description}</p>

                                <div className="mb-4">
                                    <h4 className="text-sm font-medium mb-2">Key Contributions:</h4>
                                    <ul className="list-disc list-inside space-y-1 text-xs text-muted-foreground">
                                        {exp.contributions.map((contribution, idx) => (
                                            <li key={idx}>{contribution}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex flex-wrap gap-1.5">
                                    {exp.technologies.map((tech, idx) => (
                                        <Badge key={idx} variant="secondary" className="text-xs">
                                            {tech}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}

