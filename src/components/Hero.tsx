import{ArrowRight} from 'lucide-react';

const Hero = () =>{
    return (
        <section className="relative pt-24 md:pt-32 pb-16 md:pb-20 px-6 overflow-hidden">
            {/* 2. LA GRILLE MATHÉMATIQUE */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_2px,transparent_2px),linear-gradient(to_bottom,#80808012_2px,transparent_2px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_100%,transparent_0%)] pointer-events-none "></div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 md:w-[600px] md:h-[600px] bg-blue-500/10 dark:bg-blue-500/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto text-center relative">
                {/* Badge */}
                <span className="inline-block px-3 py-2 mb-6 text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/30 rounded-full border border-blue-200 dark:border-blue-800">
                    ✨ Disponible pour de nouveaux projets
                </span>

                {/* Titre Principal */}
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-zinc-900 dark:text-white tracking-tight mb-6">
                    Développeur Full-Stack & <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
                     Designer de Marque
                    </span>
                </h1>

                {/* Description */}
                <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-10">
                    Je fusionne la rigueur technique de <strong>Java/Spring Boot</strong> avec la créativité de <strong>react.</strong>
                </p>

                {/* Boutons d'action */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto px-4 sm:px-0">
                    <button className=" w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-full font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                        Voir mes Travaux <ArrowRight size={18} />

                    </button>
                    <button className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700 rounded-full font-bold hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-all">
                        Me contacter
                    </button>

                </div>
            </div>
        </section>
    );
};

export default Hero;