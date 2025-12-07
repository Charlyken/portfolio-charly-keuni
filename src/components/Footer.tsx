import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
      <footer className="py-8 bg-zinc-50 dark:bg-black border-t border-zinc-200 dark:border-zinc-800 text-center transition-colors duration-300">
          <div className="container mx-auto px-6">
              <div className="flex justify-center gap-6 mb-4 transition-colors cursor-pointer">
                <Github className="hover:text-zinc-900 dark:text-zinc-300 transition-colors cursor-pointer" />
                <Linkedin className="hover:text-zinc-900 dark:text-zinc-300 transition-colors cursor-pointer" />
                <Mail className="hover:text-zinc-900 dark:text-zinc-300 transition-colors cursor-pointer" />
              </div>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                  © {new Date().getFullYear()} Charly Keuni. All rights reserved.
              </p>
          </div>

      </footer>
    );
};

export default Footer;