import { PortfolioNavbar } from '@/components/portfolio/PortfolioNavbar';
import { HeroSection } from '@/components/portfolio/HeroSection';
import { AboutSection } from '@/components/portfolio/AboutSection';
import { EducationSection } from '@/components/portfolio/EducationSection';
import { ExperienceSection } from '@/components/portfolio/ExperienceSection';
import { ProjectsSection } from '@/components/portfolio/ProjectsSection';
import { SkillsSection } from '@/components/portfolio/SkillsSection';
import { AchievementsSection } from '@/components/portfolio/AchievementsSection';
import { ContactSection } from '@/components/portfolio/ContactSection';
import { SmoothCursor } from '@/components/ui/smooth-cursor';
import { DockBar } from '@/components/portfolio/DockBar';
// import { ScrollArrowGuide } from '@/components/ui/scroll-arrow-guide';

/**
 * The main portfolio page component for Abhay Gupta.
 *
 * @returns {JSX.Element} The rendered portfolio page.
 */
const Page = () => {
    // Structured data for SEO
    const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Abhay Gupta',
        url: 'https://hackyabhay.vercel.app',
        image: 'https://hackyabhay.vercel.app/og-image.png',
        jobTitle: 'Full Stack Developer',
        description: 'Full Stack Developer with 4+ years of experience in React, Node.js, TypeScript, and modern cloud technologies.',
        email: 'hackyabhay@gmail.com',
        alumniOf: [
            {
                '@type': 'EducationalOrganization',
                name: 'Graphic Era Deemed to be University',
                location: 'Dehradun, India'
            },
            {
                '@type': 'EducationalOrganization',
                name: 'Rabindranath Tagore University',
                location: 'Bhopal, India'
            }
        ],
        worksFor: {
            '@type': 'Organization',
            name: 'Oruphones'
        },
        sameAs: [
            'https://github.com/Hackyabhay007',
            'https://www.linkedin.com/in/hackyabhay/',
        ],
        knowsAbout: [
            'JavaScript',
            'TypeScript',
            'React',
            'Next.js',
            'Node.js',
            'Python',
            'PostgreSQL',
            'MongoDB',
            'AWS',
            'Cloud Computing',
            'Full Stack Development',
            'Web Development',
            'AI/ML'
        ],
        award: [
            'LeetCode 150+ Problems Solved',
            'HackerRank 5-star in Problem Solving'
        ]
    };

    return (
        <>
            {/* Structured Data for SEO */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />

            <div className="min-h-screen">
                {/* Hide smooth cursor on mobile and tablet, show only on desktop */}
                <div className="hidden lg:block">
                    <SmoothCursor />
                </div>
                {/* <ScrollArrowGuide /> */}
                <PortfolioNavbar />
                <DockBar />
                <main>
                    <HeroSection />
                    <AboutSection />
                    <EducationSection />
                    <ExperienceSection />
                    <ProjectsSection />
                    <SkillsSection />
                    <AchievementsSection />
                    <ContactSection />
                </main>
                <footer className="bg-muted/30 py-8 text-center text-muted-foreground border-t">
                    <p>&copy; {new Date().getFullYear()} Abhay Gupta. All rights reserved.</p>
                </footer>
            </div>
        </>
    );
};

export default Page;
