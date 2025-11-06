import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function SoftSkillsSection() {
    const softSkills = [
        { name: "Comunicación Efectiva", description: "Capacidad para transmitir ideas claramente y escuchar activamente." },
        { name: "Trabajo en Equipo", description: "Colaboración con otros para alcanzar objetivos comunes." },
        { name: "Resolución de Problemas", description: "Habilidad para identificar problemas y encontrar soluciones creativas." },
        { name: "Adaptabilidad", description: "Capacidad para ajustarse a cambios y nuevas situaciones." },
        { name: "Gestión del Tiempo", description: "Organización y planificación para cumplir con plazos y objetivos." },
    ];
    return (
        <section id="soft-skills" className="py-16 lg:py-10">
            <div className="max-w-4xl">
                <div className="animate-fade-in-up">
                    <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-linear-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                        Habilidades Blandas
                    </h2>
                    <p className="text-muted-foreground mb-12 text-base lg:text-lg">
                        Competencias interpersonales que complementan mi perfil técnico
                    </p>
                </div>
                <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
                    {softSkills.map((skill, index) => (
                        <Card
                            key={skill.name}
                            className={`p-6 lg:p-7 bg-gradient-card border-border/50 hover:border-primary/50 transition-smooth shadow-lg hover:shadow-glow-hover group animate-fade-in-up animation-delay-${(index + 1) * 100}`}
                        >
                            <h3 className="font-bold text-xl lg:text-2xl mb-3 text-primary inline-block">
                                {skill.name}
                            </h3>
                            <p className="text-sm lg:text-base text-muted-foreground group-hover:text-foreground transition-smooth leading-relaxed">
                                {skill.description}
                            </p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}