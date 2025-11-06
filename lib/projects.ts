import ProfileImage from "@/assets/tipos-de-software.jpg";

export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  github: string;
  demo: string;
  image: any; // next/image static import type
  features?: string[];
};

const PROJECTS: Project[] = [
  {
    id: "ecommerce",
    title: "E-Commerce Platform",
    description:
      "Plataforma de comercio electrónico completa con carrito de compras, pagos integrados y panel de administración.",
    longDescription:
      "Aplicación full‑stack con autenticación, gestión de productos, pasarela de pagos y panel de administración para órdenes y usuarios.",
    tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
    github: "#",
    demo: "#",
    image: ProfileImage,
    features: [
      "Carrito de compras persistente",
      "Integración con Stripe",
      "Panel de administración",
      "Autenticación de usuarios",
    ],
  },
  {
    id: "task-management",
    title: "Task Management App",
    description:
      "Aplicación de gestión de tareas con funcionalidades en tiempo real, colaboración en equipo y notificaciones.",
    longDescription:
      "Organiza proyectos y tareas con colaboración en tiempo real, comentarios, archivos adjuntos y tableros tipo Kanban.",
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind"],
    github: "#",
    demo: "#",
    image: ProfileImage,
    features: [
      "Colaboración en tiempo real",
      "Notificaciones push",
      "Gestión de equipos",
      "Reportes de productividad",
    ],
  },
  {
    id: "analytics-dashboard",
    title: "Analytics Dashboard",
    description:
      "Dashboard interactivo para visualización de datos con gráficos dinámicos y reportes personalizables.",
    longDescription:
      "Visualiza métricas clave con gráficos interactivos, filtros avanzados y exportación de reportes.",
    tech: ["React", "D3.js", "Express", "MongoDB"],
    github: "#",
    demo: "#",
    image: ProfileImage,
    features: [
      "Gráficos interactivos",
      "Reportes personalizables",
      "Exportación de datos",
      "Filtros avanzados",
    ],
  },
];

export function getProjects(): Project[] {
  return PROJECTS;
}

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}
