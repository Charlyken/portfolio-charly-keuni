import type {Project} from "../types";
import ProjectCard from './ProjectCard';

const PROJECTS_DATA: Project[] = [
    {
        id: 1,
        title: "E-Commerce Microservices",
        category: "Spring Boot",
        tags: ["Java 17", "Spring Cloud", "Docker", "Kafka"],
        image: "https://gducampus.com/images/posts/image-168-673c402518b31375088763.png"
    },
    {
        id: 2,
        title: "Task Manager SaaS",
        category: "Full Stack",
        tags: ["React", "TypeScript", "Firebase", "Tailwind"],
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800&h=600"
    },
    {
        id: 3,
        title: "Banking API Secure",
        category: "Backend",
        tags: ["Spring Security", "PostgreSQL", "JWT", "Swagger"],
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800&h=600"
    }
];

const Projects = () => {
    return (
        <section id="projets" className="py-24 bg-white dark:bg-black border-t border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
            <div className="container mx-auto px-6">
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                        Projets Sélectionnés
                    </h2>
                    <p className="text-zinc-500 dark:text-zinc-400  max-w-xl">
                        Une collection de solutions techniques robustes, allant de l'architecture backend complexe aux interfaces utilisateur fluides.
                    </p>
                </div>

                {/* LA GRILLE (Grid) */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PROJECTS_DATA.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;