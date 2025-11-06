import { Card } from "@/components/ui/card";

export default function AboutSection() {
    return (
    <section id="about" className="py-10">
      <div className="w-full mx-auto">
        <h2 className="text-4xl font-bold mb-3 bg-gradient-primary bg-clip-text text-white">
          Sobre Mi
        </h2>
        <p className="text-muted-foreground mb-10">
          Desarrollador full-stack apasionado por crear soluciones elegantes y eficientes.
          Especializado en tecnologías web modernas y arquitecturas escalables.
        </p>

        <Card className="p-8 bg-gradient-card border-border/50 hover:border-primary/50 transition-smooth">
          <div className="space-y-4 text-foreground/90 leading-relaxed">
            <p>Mi enfoque se centra en la creación de aplicaciones web escalables y de alto rendimiento, utilizando las últimas tecnologías y mejores prácticas de la industria.</p>
            <p>Estoy en constante aprendizaje y me apasiona enfrentar nuevos desafíos que me permitan crecer profesionalmente.</p>
            <p>Mi objetivo es contribuir al éxito de los proyectos en los que participo, aportando soluciones innovadoras y eficientes.</p>
          </div>
        </Card>
      </div>
    </section>
  );
}