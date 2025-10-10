'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/registry/new-york-v4/ui/card';
import { GraduationCap } from 'lucide-react';

export function EducationSection() {
    const education = [
        {
            degree: 'Master of Computer Applications',
            institution: 'Graphic Era Deemed to be University, Dehradun',
            period: '2022 - 2024',
            gpa: '8.62/10',
        },
        {
            degree: 'Bachelor of Computer Applications',
            institution: 'Rabindranath Tagore University, Bhopal',
            period: '2019 - 2022',
            gpa: '79.08/100',
        },
    ];

    return (
        <section id="education" className="section-container bg-muted/10 rounded-3xl">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                    <span className="portfolio-accent">Education</span>
                </h2>

                <div className="space-y-6 max-w-3xl mx-auto">
                    {education.map((edu, index) => (
                        <Card key={index} className="border">
                            <CardHeader>
                                <div className="flex items-start gap-3">
                                    <div className="p-2 rounded-lg bg-[var(--portfolio-accent)]/10">
                                        <GraduationCap className="portfolio-accent" size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <CardTitle className="text-base mb-1">{edu.degree}</CardTitle>
                                        <p className="text-xs text-muted-foreground">{edu.institution}</p>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-muted-foreground">{edu.period}</span>
                                    <span className="text-xs font-medium portfolio-accent">GPA: {edu.gpa}</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
