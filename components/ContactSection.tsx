import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactSection() {
    return (
    <section id="contact" className="py-16 lg:py-10 pb-10 lg:pb-10">
      <div className="max-w-4xl">
        <div className="animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-linear-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Contáctame
          </h2>
          <p className="text-muted-foreground mb-12 text-base lg:text-lg">
            ¿Tienes un proyecto en mente? Hablemos sobre cómo puedo ayudarte
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {/* Contact Info */}
          <div className="space-y-5 lg:space-y-6">
            <Card className="p-6 lg:p-7 bg-gradient-card border-border/50 hover:border-primary/50 transition-smooth shadow-lg hover:shadow-glow-hover group animate-fade-in-up animation-delay-100">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-smooth group-hover:scale-110 shadow-sm">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg lg:text-xl mb-1 text-foreground group-hover:text-primary transition-smooth">Email</h3>
                  <p className="text-muted-foreground text-sm lg:text-base">
                    contact@nestorjdev.com
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 lg:p-7 bg-gradient-card border-border/50 hover:border-primary/50 transition-smooth shadow-lg hover:shadow-glow-hover group animate-fade-in-up animation-delay-200">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-smooth group-hover:scale-110 shadow-sm">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg lg:text-xl mb-1 text-foreground group-hover:text-primary transition-smooth">Teléfono</h3>
                  <p className="text-muted-foreground text-sm lg:text-base">
                    +502 3062-1816
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 lg:p-7 bg-gradient-card border-border/50 hover:border-primary/50 transition-smooth shadow-lg hover:shadow-glow-hover group animate-fade-in-up animation-delay-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-smooth group-hover:scale-110 shadow-sm">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg lg:text-xl mb-1 text-foreground group-hover:text-primary transition-smooth">Ubicación</h3>
                  <p className="text-muted-foreground text-sm lg:text-base">
                    Guatemala
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="p-6 lg:p-8 bg-gradient-card border-border/50 hover:border-primary/50 transition-smooth shadow-lg hover:shadow-glow-hover animate-fade-in-up animation-delay-100">
            <form className="space-y-5">
              <div>
                <Input
                  placeholder="Tu nombre"
                  className="bg-background border-border focus:border-primary transition-smooth h-12 text-base"
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Tu correo electrónico"
                  className="bg-background border-border focus:border-primary transition-smooth h-12 text-base"
                />
              </div>
              <div>
                <Textarea
                  placeholder="Cuéntame sobre tu proyecto..."
                  rows={6}
                  className="bg-background border-border focus:border-primary resize-none transition-smooth text-base"
                />
              </div>
              <Button className="w-full bg-gradient-primary hover:opacity-90 font-semibold text-primary-foreground hover:scale-105 hover:shadow-glow-hover h-12 text-base">
                Enviar Mensaje
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}