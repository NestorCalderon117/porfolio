import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function SkillsSection() {
    const skills = {
        Frontend: [
            "React",
            "TypeScript",
            "Next.js",
            "Tailwind CSS",
            "HTML/CSS",
            "JavaScript",
        ],
        Backend: ["Node.js", "Python", "Express", "PostgreSQL", "MongoDB", "REST APIs"],
        Tools: ["Git", "Docker", "AWS", "VS Code", "Figma", "Linux"],
    };

    return (
        <section id="skills" className="py-16 lg:py-10">
            <div className="max-w-4xl">
                <div className="animate-fade-in-up">
                    <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-linear-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                        Habilidades
                    </h2>
                    <p className="text-muted-foreground mb-12 text-base lg:text-lg">
                        Desarrollador full-stack con experiencia en tecnologías web modernas.
                    </p>
                </div>

                <div className="space-y-6">
                    {Object.entries(skills).map(([category, items], categoryIndex) => (
                        <Card
                            key={category}
                            className={`p-6 lg:p-8 bg-gradient-card border-border/50 hover:border-primary/50 transition-smooth shadow-lg hover:shadow-glow-hover group animate-fade-in-up animation-delay-${(categoryIndex + 1) * 100}`}
                        >
                            <h3 className="text-xl lg:text-2xl font-semibold mb-5 text-primary inline-block">
                                {category}
                            </h3>
                            <div className="flex flex-wrap gap-2.5">
                                {items.map((skill) => (
                                    <Badge
                                        key={skill}
                                        variant="secondary"
                                        className="text-sm lg:text-base px-4 py-2 hover:bg-primary hover:text-primary-foreground transition-smooth cursor-default hover:scale-110 hover:-translate-y-1 shadow-sm hover:shadow-glow"
                                    >
                                        {skill}
                                    </Badge>
                                ))}
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
