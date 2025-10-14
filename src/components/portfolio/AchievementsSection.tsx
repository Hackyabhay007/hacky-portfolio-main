'use client';

import { Badge } from '@/registry/new-york-v4/ui/badge';
import { TextAnimate } from '@/components/ui/text-animate';
import { Trophy, Award, FileText, Medal, Star, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export function AchievementsSection() {
    const achievements = [
        {
            icon: Trophy,
            title: '1st Place - IdeaThonX 1.0 Hackathon',
            description:
                'Won first place for developing an innovative solution that addressed real-world challenges with creative technology implementation.',
            rank: '1st',
            place: 'WINNER',
            gradient: 'from-yellow-400 via-yellow-500 to-amber-500',
            bgGradient: 'from-yellow-500/20 via-amber-500/20 to-orange-500/20',
            shadowColor: 'shadow-yellow-500/20',
        },
        {
            icon: Medal,
            title: '2nd Place - Sunstone Hackathon TechSocho',
            description:
                'Secured second position in a competitive hackathon, showcasing innovative problem-solving skills and technical expertise.',
            rank: '2nd',
            place: 'RUNNER-UP',
            gradient: 'from-slate-300 via-gray-400 to-slate-500',
            bgGradient: 'from-slate-500/20 via-gray-500/20 to-zinc-500/20',
            shadowColor: 'shadow-slate-500/20',
        },
        {
            icon: Award,
            title: 'Patent Published - Kavach Women Safety System',
            description:
                'Published patent for the Kavach Women Safety System, demonstrating innovation in public safety technology and mobile application development.',
            rank: 'Patent',
            place: 'PUBLISHED',
            gradient: 'from-purple-400 via-violet-500 to-purple-600',
            bgGradient: 'from-purple-500/20 via-violet-500/20 to-fuchsia-500/20',
            shadowColor: 'shadow-purple-500/20',
        },
    ];

    return (
        <section id="achievements" className="section-container">
            <div className="max-w-6xl mx-auto">
                <TextAnimate
                    animation="blurInUp"
                    by="word"
                    className="text-3xl md:text-4xl font-bold text-center mb-2"
                >
                    Achievements & Recognition
                </TextAnimate>
                <p className="text-center text-sm text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Recognition for innovation, problem-solving & contributions to technology
                </p>

                <div className="grid md:grid-cols-3 gap-6">
                    {achievements.map((achievement, index) => {
                        const Icon = achievement.icon;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-50px' }}
                                transition={{ duration: 0.5, delay: index * 0.15 }}
                                whileHover={{ y: -10, scale: 1.02 }}
                                className="group relative"
                            >
                                {/* Glow Effect */}
                                <div
                                    className={`absolute inset-0 bg-gradient-to-br ${achievement.bgGradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl`}
                                />

                                {/* Card */}
                                <div className="relative bg-card border-2 border-border/50 rounded-2xl p-6 h-full flex flex-col items-center text-center transition-all duration-300 group-hover:border-[var(--portfolio-accent)]/40 group-hover:shadow-2xl">
                                    {/* Floating Badge */}
                                    <motion.div
                                        initial={{ scale: 0, rotate: -180 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        transition={{ delay: 0.3 + index * 0.1, type: 'spring', stiffness: 200 }}
                                        className={`absolute -top-4 -right-4 bg-gradient-to-br ${achievement.gradient} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1`}
                                    >
                                        <Sparkles size={10} />
                                        {achievement.place}
                                    </motion.div>

                                    {/* Trophy Icon */}
                                    <motion.div
                                        whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                                        transition={{ duration: 0.5 }}
                                        className="relative mb-4"
                                    >
                                        {/* Glow behind trophy */}
                                        <div
                                            className={`absolute inset-0 bg-gradient-to-br ${achievement.gradient} rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity`}
                                        />
                                        
                                        <div className={`relative w-20 h-20 rounded-full bg-gradient-to-br ${achievement.gradient} flex items-center justify-center shadow-lg ${achievement.shadowColor} group-hover:shadow-2xl transition-shadow`}>
                                            <Icon className="text-white" size={36} strokeWidth={2.5} />
                                        </div>

                                        {/* Rank Badge */}
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
                                            className="absolute -bottom-1 -right-1 w-8 h-8 bg-background border-2 border-[var(--portfolio-accent)] rounded-full flex items-center justify-center text-xs font-bold portfolio-accent shadow-lg"
                                        >
                                            {achievement.rank}
                                        </motion.div>
                                    </motion.div>

                                    {/* Title */}
                                    <h3 className="text-base font-bold mb-3 leading-tight group-hover:portfolio-accent transition-colors">
                                        {achievement.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">
                                        {achievement.description}
                                    </p>

                                    {/* Decorative Stars */}
                                    <div className="flex gap-1 opacity-50 group-hover:opacity-100 transition-opacity">
                                        {[...Array(3)].map((_, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, scale: 0 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: 0.7 + index * 0.1 + i * 0.1 }}
                                            >
                                                <Star size={12} className="portfolio-accent fill-current" />
                                            </motion.div>
                                        ))}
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

