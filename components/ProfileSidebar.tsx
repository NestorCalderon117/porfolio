'use client';

import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes";
import { Sun, Moon, MapPin, Github, Linkedin, Mail } from "lucide-react";
import Img from "next/image";
import ProfileImage from "@/assets/profile.jpg";

export default function ProfileSidebar() {
    const { theme, setTheme } = useTheme();

    return (
        <aside className="relative lg:fixed lg:left-0 lg:top-0 w-full lg:w-[30%] lg:h-screen bg-gradient-card border-b lg:border-r lg:border-b-0 border-border p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            <Button
                variant="outline"
                size="icon"
                className="absolute top-4 right-4 lg:top-6 lg:left-6 rounded-full hover:bg-primary hover:text-white transition-smooth hover:scale-110 shadow-glow-hover animate-fade-in z-10"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
                {theme === "light" ?
                    <Moon className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 " />
                    :
                    <Sun className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 " />}
            </Button>

            <div className="space-y-5 sm:space-y-6 mt-16 sm:mt-12 lg:mt-0">
                {/* Profile Image */}
                <div className="relative w-36 h-36 sm:w-40 sm:h-40 lg:w-44 lg:h-44 mx-auto animate-scale-in">
                    <div className="absolute inset-0 bg-linear-to-br from-primary via-accent to-primary rounded-full blur-2xl opacity-60 animate-pulse"></div>
                    <Img
                        src={ProfileImage}
                        width={176}
                        height={176}
                        alt="Profile Image"
                        className="relative rounded-full w-full h-full object-cover border-4 border-primary shadow-glow hover:scale-105 transition-slow"
                    />
                </div>

                {/* Name & Title */}
                <div className="text-center space-y-2 animate-fade-in-up animation-delay-100">
                    <h1 className="text-3xl lg:text-4xl font-bold bg-linear-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                        Néstor Javier Calderón Tema
                    </h1>
                    <p className="text-lg lg:text-xl text-primary font-semibold">Software Engineer</p>
                    <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
                        <MapPin className="w-4 h-4" />
                        <span>Guatemala</span>
                    </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-center text-sm lg:text-base leading-relaxed animate-fade-in-up animation-delay-200">
                    Desarrollador full-stack apasionado por crear soluciones elegantes y eficientes.
                    Especializado en tecnologías web modernas y arquitecturas escalables.
                </p>

                {/* Social Links */}
                <div className="flex gap-3 justify-center pt-4 animate-fade-in-up animation-delay-300">
                    <Button
                        variant="outline"
                        size="icon"
                        className="rounded-full hover:bg-primary hover:text-primary-foreground transition-smooth shadow-glow-hover hover:scale-110 hover:-translate-y-1"
                    >
                        <Github className="w-5 h-5" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="rounded-full hover:bg-primary hover:text-primary-foreground transition-smooth shadow-glow-hover hover:scale-110 hover:-translate-y-1"
                        >
                            <Linkedin className="w-5 h-5" />
                        </Button>
                        <Button
                            variant="outline"
                            size="icon"
                            className="rounded-full hover:bg-primary hover:text-primary-foreground transition-smooth shadow-glow-hover hover:scale-110 hover:-translate-y-1"
                        >
                            <Mail className="w-5 h-5" />
                        </Button>
                    </div>

                    <div className="flex justify-center">
                        {/* CTA Button */}
                        <Button className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-glow-hover font-bold text-primary-foreground hover:scale-105">
                            Descargar CV
                        </Button>
                    </div>
            </div>
        </aside>
    );
}
