'use client';

import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes";
import { Sun, Moon, MapPin, Github, Linkedin, Mail } from "lucide-react";
import Img from "next/image";
import ProfileImage from "@/assets/profile.jpg";

export default function ProfileSidebar() {
    const { theme, setTheme } = useTheme();

    return (
        <aside className="relative lg:fixed lg:left-0 lg:top-0 w-full lg:w-[30%] lg:h-screen bg-card border-b lg:border-r lg:border-b-0 border-border p-6 lg:p-8 flex flex-col justify-center">
            <Button
                variant="outline"
                size="icon"
                className="absolute top-4 left-4 lg:top-6 lg:left-6 rounded-full hover:bg-primary hover:text-primary-foreground transition-smooth"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
                {theme === "light" ? 
                <Moon className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0"/> 
                : 
                <Sun className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100"/>}
            </Button>

            <div className="space-y-4 lg:space-y-6 mt-12 lg:mt-0">
                {/* Profile Image */}
                <div className="relative w-32 h-32 lg:w-40 lg:h-40 mx-auto">
                    <div className="absolute inset-0 bg-white rounded-full blur-xl opacity-75"></div>
                    <Img
                        src={ProfileImage}
                        width={160}
                        height={160}
                        alt="Profile Image"
                        className="relative rounded-full w-full h-full object-cover border-4 border-red-500 dark:border-red-400"
                    />
                </div>

                {/* Name & Title */}
                <div className="text-center space-y-2">
                    <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-violet-400">
                        Nestor
                    </h1>
                    <p className="text-lg text-primary font-medium">Software Engineer</p>
                    <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
                        <MapPin className="w-4 h-4" />
                        <span>Guatemala</span>
                    </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-center text-sm leading-relaxed">
                    Desarrollador full-stack apasionado por crear soluciones elegantes y eficientes.
                    Especializado en tecnologías web modernas y arquitecturas escalables.
                </p>

                {/* Social Links */}
                <div className="flex gap-3 justify-center pt-4">
                    <Button
                        variant="outline"
                        size="icon"
                        className="rounded-full hover:bg-primary hover:text-primary-foreground transition-smooth hover:shadow-glow"
                    >
                        <Github className="w-5 h-5" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="rounded-full hover:bg-primary hover:text-primary-foreground transition-smooth hover:shadow-glow"
                    >
                        <Linkedin className="w-5 h-5" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="rounded-full hover:bg-primary hover:text-primary-foreground transition-smooth hover:shadow-glow"
                    >
                        <Mail className="w-5 h-5" />
                    </Button>
                </div>

                {/* CTA Button */}
                <Button className="w-full bg-gradient-primary hover:opacity-90 transition-smooth shadow-glow font-semibold">
                    Descargar CV
                </Button>
            </div>
        </aside>
    );
}
