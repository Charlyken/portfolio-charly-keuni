
import {ExternalLink} from "lucide-react";
import type {Project} from "../types";



const ProjectCard = ({project}: {project: Project}) => {
    return (

      <div className="group cursor-pointer flex flex-col gap-4">
          {/* image */}
          <div className="relative overflow-hidden rounded-2xl aspect-[4/3] border border-zinc-100 dark:border-zinc-800 ">
               <div className="absolute inset-0 bg-black/0 dark:bg-zinc-900/0 group-hover:bg-black/10  transition-colors z-10" />
               <img
                   src={project.image}
                   alt={project.title}
                   className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
               <div className="absolute top-4 left-4 z-20">
                   <span className="px-3 py-1 bg-white/90 dark:bg-black/80 backdrop-blur text-xs font-bold rounded-lg text-zinc-900 dark:text-white uppercase tracking-wider">
                       {project.category}
                   </span>
               </div>
          </div>

          {/* Contenu Textuel */}
          <div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2 flex items-center gap-2 group-hover:text-blue-600  transition-colors">
                  {project.title}
                  <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>

         {/* Liste des Tags (Encore un .map !) */}
          <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                  <span key={tag} className="text-xs font-medium text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-900 px-2 py-1 rounded">
                    {tag}
                  </span>
              ))}
          </div>
          </div>

      </div>
    );
};

export default ProjectCard;