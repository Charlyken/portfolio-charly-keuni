import {Briefcase, GraduationCap }from 'lucide-react';

// 1. LES DONNÉES
const CAREER_DATA = [
    {
        id: 1,
        year: "2025 - Aujourd'hui",
        role: "Software Engineer",
        company: "CharlyKen",
        description: "Realisation des identités visuelles de marque et d'éléments de communication visuelle",
        type: "work"
    },
    {
        id: 2,
        year: "2023 - 2025",
        role: "Graphic Designer",
        company: "CharlyKen",
        description: "Realisation des identités visuelles de marque et d'éléments de communication visuelle",
        type: "work"
    },
    {
        id: 3,
        year: "2023",
        role: "IT Support",
        company: "Camtel - Cameroon",
        description: "Gestion complète des parcs informatiques de services ciblés au sein de la compagnie",
        type: "work"
    },
    {
        id: 4,
        year: "2021",
        role: "PHP Developer Junior",
        company: "MVENGINEERING",
        description: "Conception et réalisation d'un système de gestion des annonces dans un etablissement",
        type: "work"
    }
];

const Career = () => {
    return (
        <section id="career" className="py-24 bg-zinc-50 dark:bg-zinc-900/50 border-t border-zinc-200 dark:border-zinc-800">
          <div className="container mx-auto px-6">

              {/* TITRE */}
              <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
                      Mon Parcours
                  </h2>
                  <p className="text-zinc-600 dark:text-zinc-400 text-lg max-w-2xl mx-auto">
                      Les etapes clés qui ont forgé mon expertise technique et ma vision produit.
                  </p>
              </div>

              {/* TIMELINE CONTAINER */}
              <div className="max-w-3xl mx-auto">
                  {CAREER_DATA.map((item) =>(
                      // CONTAINER DE L'ITEM
                      <div key={item.id} className="relative pl-8 pb-12 last:pb-0 border-l border-zinc-300 dark:border-zinc-700">

                          {/* LE ROND BLEU */}
                          <div className="absolute left-[-13px] top-0 w-6 h-6 rounded-full bg-zinc-50 dark:bg-zinc-800 border-2 border-blue-600 dark:border-blue-700 flex items-center justify-center">
                              <div className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-700" />
                          </div>

                          {/* CONTENU */}
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                              <h3 className="text-xl font-bold text-zinc-900 dark:text-white  flex items-center gap-2">
                                  {item.role}
                                  {item.type === 'education' ? (
                                      <GraduationCap size={18} className="text-zinc-400 dark:text-zinc-300" />
                                  ) : (
                                      <Briefcase size={18} className="text-zinc-400 dark:text-zinc-300" />
                                  )}
                              </h3>
                              <span className="text-sm font-mono font-medium text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 px-2 py-1 rounded w-fit mt-2 sm:mt-0">
                                     {item.year}
                               </span>
                          </div>
                          <div className="text-lg font-medium text-zinc-700 dark:text-zinc-400 mb-3">
                              {item.company}
                          </div>

                          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                              {item.description}
                          </p>

                      </div>
                  ))}
              </div>
          </div>
        </section>
    );
};

export default Career;