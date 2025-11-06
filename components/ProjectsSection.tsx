'use client'

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import Img from "next/image"
import Link from "next/link";
import { getProjects } from "@/lib/projects";

export default function ProjectsSection() {
    const projects = getProjects();

    return (
        <section id="projects" className="py-16 lg:py-10">
            <div className="max-w-4xl">
                <div className="animate-fade-in-up">
                    <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-linear-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                        Proyectos
                    </h2>
                    <p className="text-muted-foreground mb-12 text-base lg:text-lg">
                        Algunos de mis proyectos más destacados
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    {projects.map((project, index) => (
                        <Card
                            key={index}
                            padding="none"
                            className={`overflow-hidden bg-gradient-card border-border/50 hover:border-primary/50 transition-smooth group shadow-lg hover:shadow-glow-hover animate-fade-in-up animation-delay-${(index + 1) * 100}`}
                        >
                            <div className="aspect-video overflow-hidden relative">
                                <div className="absolute inset-0 bg-linear-to-r from-card/80 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-smooth"></div>
                                <Img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-slow"
                                />
                            </div>

                            <div className="p-6 lg:p-8">
                                <h3 className="text-2xl lg:text-3xl font-bold mb-3 text-foreground group-hover:text-primary transition-smooth">
                                    {project.title}
                                </h3>
                                <p className="text-muted-foreground mb-5 text-base lg:text-lg leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech.map((tech) => (
                                        <span
                                            key={tech}
                                            className="text-xs lg:text-sm px-3 py-1 rounded-full bg-secondary text-secondary-foreground border border-border hover:border-primary hover:scale-105 transition-smooth"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex flex-wrap gap-2.5">
                                    <Button
                                        asChild
                                        variant="default"
                                        size="sm"
                                        className="transition-smooth flex-1 min-w-[120px] bg-gradient-primary hover:opacity-90 hover:shadow-glow-hover hover:scale-105"
                                    >
                                        <Link href={`/project/${project.id}`}>
                                            <span className="hidden sm:inline">Saber más</span>
                                            <span className="sm:hidden">Ver más</span>
                                            <ArrowRight className="w-4 h-4 ml-2" />
                                        </Link>
                                    </Button>
                                    <Button
                                        asChild
                                        variant="outline"
                                        size="sm"
                                        className="hover:bg-primary hover:text-primary-foreground transition-smooth hover:scale-110 shadow-sm hover:shadow-glow"
                                    >
                                        <Link href={project.github} target="_blank" rel="noopener noreferrer">
                                            <Github className="w-4 h-4 sm:mr-2" />
                                            <span className="hidden sm:inline">Código</span>
                                        </Link>
                                    </Button>
                                    <Button
                                        asChild
                                        variant="outline"
                                        size="sm"
                                        className="hover:bg-primary hover:text-primary-foreground transition-smooth hover:scale-110 shadow-sm hover:shadow-glow"
                                    >
                                        <Link href={project.demo} target="_blank" rel="noopener noreferrer">
                                            <ExternalLink className="w-4 h-4 sm:mr-2" />
                                            <span className="hidden sm:inline">Demo</span>
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}