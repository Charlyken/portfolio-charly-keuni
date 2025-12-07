 const About = () => {
   return(
       <section id="about" className="py-24 bg-white dark:bg-[#111111] transition-colors duration-300 border-t border-zinc-200 dark:border-zinc-800" >
           <div className="container mx-auto px-6">
               <div className="grid md:grid-cols-2 gap-16 items-center">

                   {/* IMAGE AVEC EFFET DE FLOU DERRIERE */}
                   <div className="relative group">
                       {/* Le halo coloré derrière l'image */}
                       <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
                       <img
                           src="../../public/charly.png"
                           alt="Portrait"
                           className="relative rounded-2xl shadow-2xl border border-zinc-100 dark:border-zinc-800 w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                       />
                   </div>

                   {/* TEXTE */}
                   <div>
                       <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-6">
                           Un pont entre le <span className="text-blue-600">Code</span> et la <span className="text-purple-600">Créativité</span>.
                       </h2>
                       <div className="space-y-6 text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed">
                           <p>
                               Passionné par la création d'expériences numériques complètes, j'ai perfectionné mes compétences en <strong className="text-zinc-900 dark:text-zinc-200">React, Tailwind CSS</strong> et <strong className="text-zinc-900 dark:text-zinc-200">Spring Boot</strong>.
                           </p>
                           <p>
                               Mon parcours en design de marque me permet d'assurer que chaque projet est non seulement fonctionnel, mais aussi visuellement cohérent.
                           </p>
                       </div>

                       {/* TAGS */}
                       <div className="mt-8 flex flex-wrap gap-3">
                           {['Design Épuré', 'Architecture Solide', 'Spring Boot Expert', 'React Artist'].map(skill => (
                               <span key={skill} className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-lg text-sm font-medium">
                  {skill}
                </span>
                           ))}
                       </div>
                   </div>

               </div>
           </div>
       </section>
   );
 };

export default About;