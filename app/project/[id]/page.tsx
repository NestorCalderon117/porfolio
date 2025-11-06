import { notFound } from "next/navigation";
import { getProjectById } from "@/lib/projects";
import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

type PageProps = {
    params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps) {
    const { id } = await params;
    const project = getProjectById(id);
    if (!project) return { title: "Proyecto no encontrado" };
    return {
        title: `${project.title}`,
        description: project.description,
    };
}

export default async function ProjectDetail({ params }: PageProps) {
    const { id } = await params;
    const project = getProjectById(id);

    if (!project) {
        notFound();
    }

    return (
        <section className="py-10">
            <div className="max-w-4xl">
                <div className="mb-6">
                    <Button asChild variant="ghost" size="sm" className="px-0 text-muted-foreground hover:text-foreground">
                        <Link href="/">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Volver a proyectos
                        </Link>
                    </Button>
                </div>

                <h1 className="text-4xl font-bold mb-2 text-foreground">{project.title}</h1>
                <p className="text-muted-foreground mb-6">{project.description}</p>

                <Card className="overflow-hidden bg-gradient-card border-border/50">
                    <div className="aspect-video relative">
                        <Image src={project.image} alt={project.title} fill className="object-cover" />
                    </div>

                    <div className="p-6">
                        <div className="flex flex-wrap gap-2 mb-6">
                            {project.tech.map((t) => (
                                <span key={t} className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground border border-border">
                                    {t}
                                </span>
                            ))}
                        </div>

                        <p className="text-foreground mb-6">{project.longDescription}</p>

                        {project.features && project.features.length > 0 && (
                            <ul className="list-disc list-inside space-y-1 text-muted-foreground mb-6">
                                {project.features.map((f) => (
                                    <li key={f}>{f}</li>
                                ))}
                            </ul>
                        )}

                        <div className="flex flex-wrap gap-2">
                            <Button asChild variant="outline" size="sm" className="hover:bg-primary hover:text-primary-foreground transition-smooth">
                                <Link href={project.github} target="_blank" rel="noopener noreferrer">
                                    <Github className="w-4 h-4 sm:mr-2" />
                                    <span className="hidden sm:inline">Código</span>
                                </Link>
                            </Button>
                            <Button asChild variant="outline" size="sm" className="hover:bg-primary hover:text-primary-foreground transition-smooth">
                                <Link href={project.demo} target="_blank" rel="noopener noreferrer">
                                    <ExternalLink className="w-4 h-4 sm:mr-2" />
                                    <span className="hidden sm:inline">Demo</span>
                                </Link>
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>
        </section>
    );
}