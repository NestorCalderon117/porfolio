import { Card } from "@/components/ui/card";

export default function AboutSection() {
    return (
    <section id="about" className="py-16 lg:py-10">
      <div className="w-full mx-auto">
        <div className="animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-linear-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Sobre Mi
          </h2>
          <p className="text-muted-foreground mb-12 text-base lg:text-lg">
            Desarrollador full-stack apasionado por crear soluciones elegantes y eficientes.
            Especializado en tecnologías web modernas y arquitecturas escalables.
          </p>
        </div>

        <Card className="p-8 lg:p-10 bg-gradient-card border-border/50 hover:border-primary/50 transition-smooth shadow-lg hover:shadow-glow-hover animate-fade-in-up animation-delay-100 group">
          <div className="space-y-5 text-foreground/90 leading-relaxed text-base lg:text-lg">
            <p className="transition-smooth group-hover:text-foreground">
              Mi enfoque se centra en la creación de aplicaciones web escalables y de alto rendimiento, utilizando las últimas tecnologías y mejores prácticas de la industria.
            </p>
            <p className="transition-smooth group-hover:text-foreground">
              Estoy en constante aprendizaje y me apasiona enfrentar nuevos desafíos que me permitan crecer profesionalmente.
            </p>
            <p className="transition-smooth group-hover:text-foreground">
              Mi objetivo es contribuir al éxito de los proyectos en los que participo, aportando soluciones innovadoras y eficientes.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}