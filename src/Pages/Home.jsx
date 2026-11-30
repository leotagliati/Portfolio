import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Footer from "../components/Footer";
import SiteNav from "../components/SiteNav";
import Hero from "../components/home/Hero";
import AboutSection from "../components/home/AboutSection";
import SkillsSection from "../components/home/SkillsSection";
import ProjectsSection from "../components/home/ProjectsSection";
import ContactSection from "../components/home/ContactSection";
import scrollToSection from "../components/home/scrollToSection";

function Home() {
    const location = useLocation();

    useEffect(() => {
        const target = location.state?.scrollTo;
        if (!target) {
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
            return;
        }
        const timer = setTimeout(() => scrollToSection(target), 300);
        return () => clearTimeout(timer);
    }, [location]);

    return (
        <div className="bg-night text-ink font-inter leading-relaxed">
            <SiteNav />
            <Hero />
            <main>
                <AboutSection />
                <SkillsSection />
                <ProjectsSection />
                <ContactSection />
            </main>
            <Footer />
        </div>
    );
}
export default Home;
