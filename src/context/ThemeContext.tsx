import {createContext, useContext, useState, useEffect} from "react";
import * as React from "react";

//LE TYPE 'Theme'
type Theme = 'light' | 'dark';

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

//2. LE CONTEXTE
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);


//3. LE PROVIDER (IMPLEMENTATION DU SERVICE)
export const ThemeProvider = ({children}: { children: React.ReactNode }) => {
    const [theme, setTheme] = useState<Theme>('light');

    // Au démarrage, on vérifie si l'utilisateur préfère le mode sombre (les param par default de l'OS)
    useEffect(() => {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) setTheme('dark');
    }, []); //Cette operation s'effectue une fois


    //Quand le theme change, on modifie le DOM
    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    };

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};