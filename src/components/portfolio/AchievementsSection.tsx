'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/registry/new-york-v4/ui/card';
import { Badge } from '@/registry/new-york-v4/ui/badge';
import { Trophy, Award, FileText } from 'lucide-react';

export function AchievementsSection() {
    const achievements = [
        {
            icon: Trophy,
            title: '2nd Place - Sunstone Hackathon TechSocho',
            description:
                'Secured second position in a competitive hackathon, showcasing innovative problem-solving skills and technical expertise.',
            rank: '2nd',
            color: 'text-orange-500',
        },
        {
            icon: Award,
            title: '1st Place - IdeaThonX 1.0 Hackathon',
            description:
                'Won first place for developing an innovative solution that addressed real-world challenges with creative technology implementation.',
            rank: '1st',
            color: 'text-yellow-500',
        },
        {
            icon: FileText,
            title: 'Patent Published - Kavach Women Safety System',
            description:
                'Published patent for the Kavach Women Safety System, demonstrating innovation in public safety technology and mobile application development.',
            rank: 'Patent',
            color: 'portfolio-accent',
        },
    ];

    return (
        <section id="achievements" className="section-container bg-muted/10 rounded-3xl">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
                    Achievements & <span className="portfolio-accent">Recognition</span>
                </h2>
                <p className="text-center text-sm text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Recognition for innovation, problem-solving, and contributions to technology
                </p>

                <div className="grid md:grid-cols-3 gap-6">
                    {achievements.map((achievement, index) => {
                        const Icon = achievement.icon;

                        return (
                            <Card key={index} className="border">
                                <CardHeader>
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="w-10 h-10 rounded-lg bg-[var(--portfolio-accent)]/10 flex items-center justify-center">
                                            <Icon className={achievement.color} size={20} />
                                        </div>
                                        <Badge className="text-xs bg-[var(--portfolio-accent)] text-white hover:bg-[var(--portfolio-accent)]/90">
                                            {achievement.rank}
                                        </Badge>
                                    </div>
                                    <CardTitle className="text-base leading-tight">{achievement.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-xs text-muted-foreground">{achievement.description}</p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

