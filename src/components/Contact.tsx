import {FileText, Download, Send } from 'lucide-react';

const Contact = () => {

    //GESTIONNAIRE DE SOUMISSION
    const handleSubmit = (e: React.FormEvent) => {
        //1.Stope la recharge de la page
        e.preventDefault();

        //2.Logique
        alert("Message intercepté !");
    };
    return (
        <section id="contact" className="py-24 bg-white dark:bg-[#0d0d0d] border-t border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
         <div className="container mx-auto px-6 maw-w-3xl">

             {/* EN-TÊTE */}
             <div className="text-center mb-16">
                 <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-6">
                     Prêt à collaborer ?
                 </h2>
                 <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-10">
                     Que ce soit pour une refonte complète ou une mission technique pointue en Java/React, je suis à l'écoute.
                 </p>

                 {/* BOUTON CV (Simulation de téléchargement) */}
                 <button className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white font-semibold rounded-full border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-all group ">
                    <FileText size={18} className="text-blue-600 group-hover:scale-110 transition-transform" />
                     Télécharger mon CV
                     <Download size={18} className="text-zinc-400"/>
                 </button>
             </div>

             {/* FORMULAIRE */}
             <form onSubmit={handleSubmit}
                   className="space-y-6 bg-zinc-50 dark:bg-[#151515] p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm transition-colors">
                 <div className="grid md:grid-cols-2 gap-6">
                     <div>
                         <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Nom complet</label>
                         <input
                             type="text"
                             required
                             className="w-full px-4 py-3 rounded-xl bg-white dark:bg-black  border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                             placeholder="John Doe"
                         />
                     </div>
                     <div>
                         <label className="block text-sm font-medium text-zinc-700 mb-2">Email pro</label>
                         <input
                             type="email"
                             required
                             className="w-full px-4 py-3 rounded-xl bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                             placeholder="john@company.com"
                         />
                     </div>
                 </div>
                 <div>
                     <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Votre message</label>
                     <textarea
                         rows={4}
                         required
                         className="w-full px-4 py-3 rounded-xl bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                         placeholder="Parlons de votre projet..."
                     ></textarea>
                 </div>

                 <button
                     type="submit"
                     className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2  shadow-lg shadow-blue-600/20"
                 >
                     Envoyer le message <Send size={18} />
                 </button>
             </form>
         </div>
        </section>
    );
};

export default Contact;