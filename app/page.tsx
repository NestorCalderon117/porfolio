import ProfileSidebar from "@/components/ProfileSidebar";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import SoftSkillsSection from "@/components/SoftSkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsExperience from "@/components/ProjectsSection";
import ContactSection from '@/components/ContactSection';

export default function Home() {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full bg-background">
      <ProfileSidebar />
      <main className="w-full lg:ml-[30%] lg:w-[70%] overflow-y-auto scroll-smooth">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          <AboutSection />
          <SkillsSection />
          <SoftSkillsSection />
          <ExperienceSection />
          <ProjectsExperience />
          <ContactSection />
        </div>
      </main>
    </div>
  );
}
