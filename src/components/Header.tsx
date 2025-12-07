import {useState} from "react";
import {Menu, X, Sun, Moon} from 'lucide-react';
import {useTheme} from "../context/ThemeContext.tsx";

const NAV_ITEMS = ["About", "Expertise", "Projets", "Career"];

const Header = () => {

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const {theme, toggleTheme} = useTheme();
    return (
        <header
            className="fixed top-0 w-full z-50 bg-white/80 dark:bg-zinc-900/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                {/*LOGO*/}
                <div className="text-xl font-bold flex items-center gap-2">
              <span className="w-8 h-8 bg-blue-600  flex items-center justify-center text-white font-mono">
               CK
              </span>
                    <span className=" text-zinc-900 dark:text-white">CharlyKeuni</span>
                </div>

                {/*NAV DESKTOP*/}
                <nav className="hidden md:flex gap-8 items-center ">
                    {NAV_ITEMS.map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                            {item}
                        </a>
                    ))}

                    {/* BOUTON THÈME */}
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                        aria-label="Changer de thème"
                    >
                        {theme === 'light' ? <Moon size={20}/> : <Sun size={20}/>}
                    </button>
                    <button
                        className="px-5 py-2 text-sm font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-colors">
                        <a href="#contact">Me contacter</a>
                    </button>
                </nav>

                <div className="flex items-center gap-4 md:hidden">
                    {/* BOUTON THÈME MOBILE */}
                    <button
                        onClick={toggleTheme}
                        className="p-2 text-zinc-600 dark:text-zinc-300"
                    >
                        {theme === 'light' ? <Moon size={20}/> : <Sun size={20}/>}
                    </button>

                    <button
                        className="text-zinc-900 dark:text-white"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X/> : <Menu/>}
                    </button>
                </div>

            </div>

            {/* --- MENU DÉROULANT MOBILE --- */}
            {mobileMenuOpen && (
                <div
                    className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 shadow-lg py-4 px-6 flex flex-col gap-4">
                    {NAV_ITEMS.map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-lg font-medium text-zinc-600 dark:text-zinc-300 hover:text-blue-600 py-2 border-b border-zinc-50 dark:border-zinc-800 last:border-0"
                            // Quand on clique sur un lien, on ferme le menu
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {item}
                        </a>
                    ))}
                    <button className="w-full py-3 mt-2 text-white bg-blue-600 rounded-xl font-bold">
                        Me contacter
                    </button>
                </div>
            )}
        </header>
    );
};

export default Header;