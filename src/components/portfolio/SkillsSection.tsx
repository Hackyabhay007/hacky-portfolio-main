'use client';

import { Badge } from '@/registry/new-york-v4/ui/badge';
import { TextAnimate } from '@/components/ui/text-animate';
import { Code, Database, Cloud, Brain, Layers, Wrench } from 'lucide-react';
import { motion } from 'motion/react';

export function SkillsSection() {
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
                <TextAnimate
                    animation="fadeIn"
                    by="word"
                    className="text-3xl md:text-4xl font-bold text-center mb-2"
                >
                    Technical Skills
                </TextAnimate>
                <p className="text-center text-sm text-muted-foreground mb-10">
                    A comprehensive toolkit for modern development
                </p>

                <div className="space-y-4">
                    {skillCategories.map((category, index) => {
                        const IconComponent = category.icon;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                            >
                                <div className="flex items-start gap-4 p-4 rounded-lg border border-border/50 bg-card/50 hover:border-[var(--portfolio-accent)]/30 transition-colors">
                                    {/* Icon */}
                                    <div className="w-9 h-9 rounded-lg bg-[var(--portfolio-accent)]/10 flex items-center justify-center flex-shrink-0">
                                        <IconComponent className="portfolio-accent" size={16} />
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-sm font-semibold mb-3">{category.title}</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {category.skills.map((skill, idx) => (
                                                <Badge
                                                    key={idx}
                                                    variant="secondary"
                                                    className="text-xs font-normal flex items-center gap-1.5 px-2.5 py-1"
                                                >
                                                    {techIcons[skill] && (
                                                        <i className={`${techIcons[skill]} text-sm`}></i>
                                                    )}
                                                    {skill}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

