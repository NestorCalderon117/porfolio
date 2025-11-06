import { Card } from "@/components/ui/card";
import { Briefcase, Calendar } from "lucide-react";


export default function ExperienceSection() {
    const experiences = [
    {
      title: "Senior Software Developer",
      company: "Tech Company",
      period: "2022 - Presente",
      description:
        "Liderazgo de proyectos full-stack, implementación de arquitecturas escalables y mentoría del equipo de desarrollo.",
      achievements: [
        "Reduje el tiempo de carga en un 40%",
        "Implementé CI/CD con GitHub Actions",
        "Mentoricé a 3 desarrolladores junior",
      ],
    },
    {
      title: "Full Stack Developer",
      company: "Startup Innovadora",
      period: "2020 - 2022",
      description:
        "Desarrollo de aplicaciones web desde cero utilizando React, Node.js y PostgreSQL.",
      achievements: [
        "Desarrollé MVP en 3 meses",
        "Integré servicios de terceros",
        "Optimicé base de datos",
      ],
    },
    {
      title: "Frontend Developer",
      company: "Agencia Digital",
      period: "2018 - 2020",
      description:
        "Creación de interfaces responsive y accesibles para diversos clientes.",
      achievements: [
        "Entregué 15+ proyectos exitosos",
        "Mejoré accesibilidad web",
        "Implementé animaciones avanzadas",
      ],
    },
  ];

  return (
    <section id="experience" className="py-16 lg:py-10">
      <div className="max-w-4xl">
        <div className="animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-linear-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Experiencia
          </h2>
          <p className="text-muted-foreground mb-12 text-base lg:text-lg">
            Mi trayectoria profesional en el desarrollo de software
          </p>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card
              key={index}
              className={`p-6 lg:p-8 bg-gradient-card border-border/50 hover:border-primary/50 transition-smooth group shadow-lg hover:shadow-glow-hover animate-fade-in-up animation-delay-${(index + 1) * 100}`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 gap-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-smooth group-hover:scale-110 shadow-sm">
                    <Briefcase className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl lg:text-2xl font-semibold text-foreground group-hover:text-primary transition-smooth">
                      {exp.title}
                    </h3>
                    <p className="text-primary font-semibold text-base lg:text-lg">{exp.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground text-sm lg:text-base ml-16 sm:ml-0">
                  <Calendar className="w-4 h-4" />
                  <span>{exp.period}</span>
                </div>
              </div>

              <p className="text-muted-foreground mb-5 leading-relaxed text-base lg:text-lg">{exp.description}</p>

              <div className="space-y-2.5">
                {exp.achievements.map((achievement, idx) => (
                  <div key={idx} className="flex items-start gap-3 group/item">
                    <div className="w-2 h-2 rounded-full bg-primary mt-1.5 group-hover/item:scale-150 transition-smooth"></div>
                    <span className="text-sm lg:text-base text-foreground/80 group-hover/item:text-foreground transition-smooth">
                      {achievement}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
} 