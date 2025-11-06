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
        <section id="skills" className="py-10">
            <div className="max-w-4xl">
                <h2 className="text-4xl font-bold mb-3 bg-gradient-primary bg-clip-text text-white">
                    Habilidades
                </h2>
                <p className="text-muted-foreground mb-10">
                    Desarrollador full-stack con experiencia en tecnologías web modernas.
                </p>

                <div className="space-y-6">
                    {Object.entries(skills).map(([category, items]) => (
                        <Card key={category} className="p-6 bg-gradient-card border-border/50 hover:border-primary/50 transition-smooth">
                            <h3 className="text-xl font-semibold mb-4 text-primary">
                                {category}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {items.map((skill) => (
                                    <Badge
                                        key={skill}
                                        variant="secondary"
                                        className="text-sm px-4 py-2 hover:bg-primary hover:text-primary-foreground transition-smooth cursor-default"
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
