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

/**
 * The main portfolio page component for Abhay Gupta.
 *
 * @returns {JSX.Element} The rendered portfolio page.
 */
const Page = () => {
    return (
        <div className="min-h-screen">
            <SmoothCursor />
            <PortfolioNavbar />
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
    );
};

export default Page;
