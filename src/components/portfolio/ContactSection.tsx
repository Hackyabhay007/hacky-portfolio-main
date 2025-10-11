'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/registry/new-york-v4/ui/card';
import { Input } from '@/registry/new-york-v4/ui/input';
import { Textarea } from '@/registry/new-york-v4/ui/textarea';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Label } from '@/registry/new-york-v4/ui/label';
import { Mail, Github, Linkedin, Send } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from 'next-themes';
import { ShineBorder } from '@/components/ui/shine-border';

export function ContactSection() {
    const { theme } = useTheme();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Create mailto link with form data
        const subject = encodeURIComponent(`Message from ${formData.name}`);
        const body = encodeURIComponent(
            `Name: ${formData.name}\n` +
            `Email: ${formData.email}\n\n` +
            `Message:\n${formData.message}`
        );

        const mailtoLink = `mailto:hackyabhay@gmail.com?subject=${subject}&body=${body}`;

        // Open default mail client
        window.location.href = mailtoLink;

        // Clear form
        setFormData({ name: '', email: '', message: '' });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const socialLinks = [
        {
            icon: Mail,
            label: 'Email',
            value: 'hackyabhay@gmail.com',
            href: 'mailto:hackyabhay@gmail.com',
        },
        {
            icon: Github,
            label: 'GitHub',
            value: '@Hackyabhay007',
            href: 'https://github.com/Hackyabhay007',
        },
        {
            icon: Linkedin,
            label: 'LinkedIn',
            value: 'hackyabhay',
            href: 'https://www.linkedin.com/in/hackyabhay/',
        },
    ];

    return (
        <section id="contact" className="section-container">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
                    Get In <span className="portfolio-accent">Touch</span>
                </h2>
                <p className="text-center text-sm text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Have a project in mind or want to collaborate? Feel free to reach out!
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Contact Form with ShineBorder */}
                    <Card className="relative overflow-hidden border">
                        <ShineBorder
                            shineColor={theme === "dark" ? "#9b72f5" : "#9b72f5"}
                            borderWidth={2}
                            duration={10}
                        />
                        <CardHeader>
                            <CardTitle className="text-lg">Send a Message</CardTitle>
                            <CardDescription className="text-xs">
                                Fill out the form below and I'll get back to you soon
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit}>
                                <div className="grid gap-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="name">Name</Label>
                                        <Input
                                            id="name"
                                            name="name"
                                            placeholder="Your name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="your.email@example.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="message">Message</Label>
                                        <Textarea
                                            id="message"
                                            name="message"
                                            placeholder="Your message here..."
                                            rows={4}
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>
                            </form>
                        </CardContent>
                        <CardFooter>
                            <Button
                                type="submit"
                                onClick={handleSubmit}
                                className="w-full bg-[var(--portfolio-accent)] hover:bg-[var(--portfolio-accent)]/90 text-white"
                            >
                                <Send size={16} className="mr-2" />
                                Send Message
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Contact Information */}
                    <div className="space-y-4">
                        <Card className="border">
                            <CardHeader>
                                <CardTitle className="text-lg">Contact Information</CardTitle>
                                <CardDescription className="text-xs">Connect with me through these channels</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                {socialLinks.map((link, index) => {
                                    const Icon = link.icon;

                                    return (
                                        <a
                                            key={index}
                                            href={link.href}
                                            target={link.label !== 'Phone' && link.label !== 'Email' ? '_blank' : undefined}
                                            rel={link.label !== 'Phone' && link.label !== 'Email' ? 'noopener noreferrer' : undefined}
                                            className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-muted transition-colors group"
                                        >
                                            <div className="w-8 h-8 rounded-lg bg-[var(--portfolio-accent)]/10 flex items-center justify-center">
                                                <Icon className="portfolio-accent" size={16} />
                                            </div>
                                            <div>
                                                <p className="text-xs text-muted-foreground">{link.label}</p>
                                                <p className="text-sm font-medium">{link.value}</p>
                                            </div>
                                        </a>
                                    );
                                })}
                            </CardContent>
                        </Card>

                        <Card className="border bg-[var(--portfolio-accent)]/5">
                            <CardContent className="p-4">
                                <p className="text-center text-xs text-muted-foreground">
                                    Open to exciting opportunities and collaborations. Let's build something amazing together!
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
}

