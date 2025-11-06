import ProfileSidebar from "@/components/ProfileSidebar";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";

export default function Home() {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full">
      <ProfileSidebar />
      <main className="w-full lg:ml-[30%] lg:w-[70%] overflow-y-auto">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-20">
          <AboutSection />
          <SkillsSection />
        </div>
      </main>
    </div>
  );
}
