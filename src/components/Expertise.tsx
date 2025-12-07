import {Database, LayoutTemplate, Terminal } from "lucide-react";

const SKILLS_DATA = [
    {
        id: 1,
        icon: Database, // C'est une référence à un composant, pas une chaîne de caractères !
        title: "Back-End Architecture",
        desc: "Conception de systèmes robustes, scalables et sécurisés. Maîtrise de l'écosystème Java.",
        skills: ["Java 17+", "Spring Boot 3", "Microservices", "PostgreSQL", "Redis"]
    },
    {
        id: 2,
        icon: LayoutTemplate,
        title: "Front-End & UI",
        desc: "Développement d'interfaces réactives et pixel-perfect avec une expérience utilisateur fluide.",
        skills: ["React 18", "TypeScript", "Tailwind CSS", "Framer Motion", "Next.js"]
    },
    {
        id: 3,
        icon: Terminal,
        title: "DevOps & Tools",
        desc: "Industrialisation, automatisation des tests et déploiement continu pour un code de qualité.",
        skills: ["Docker", "Git / GitHub", "CI/CD Actions", "Maven", "Linux"]
    }
];

const Expertise = () => {
    return (
      <section id="expertise" className="py-24 bg-zinc-50 dark:bg-zinc-900/50 border-t border-zinc-200 dark:border-zinc-800">
        <div className="container mx-auto px-6">

            {/* EN-TÊTE DE SECTION */}
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">Domaines d'Expertise</h2>
                <p className="text-zinc-600 dark:text-zinc-400 text-lg max-w-2xl mx-auto">
                    Mon arsenal technique pour transformer des idées complexes en produits logiciels performants.
                </p>
            </div>

            {/* GRILLE DE CARTES */}
            <div className="grid md:grid-cols-3 gap-8">
                {SKILLS_DATA.map((item) => (
                    <div key={item.id}
                         className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-lg transition-all flex flex-col hover:border-blue-500/30 dark:hover:border-blue-500/30">

                        {/* ICÔNE */}
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                            <item.icon size={24} />
                        </div>

                        <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">
                            {item.title}
                        </h3>
                        <p className="text-zinc-600 dark:text-zinc-400 mb-6 text-sm leading-relaxed">
                            {item.desc}
                        </p>

                        {/* LISTE DES TAGS (Boucle imbriquée) */}
                        <div className="mt-auto flex flex-wrap gap-2">
                            {item.skills.map(skill => (
                                <span key={skill}
                                      className="px-2.5 py-1 bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 rounded-md text-xs font-semibold border border-zinc-100 dark:border-zinc-700">
                                   {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>
    );
};

export default Expertise;