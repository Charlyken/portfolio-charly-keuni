
import Header from "./components/Header";
import Hero from "./components/Hero.tsx";
import Projects from "./components/Projects.tsx";
import Footer from "./components/Footer.tsx";
import Expertise from "./components/Expertise.tsx";
import Contact from "./components/Contact.tsx";
import Career from "./components/Career.tsx";
import About from "./components/About.tsx";

function App() {

  return (
    <div className="bg-zinc-50 dark:bg-black min-h-screen flex flex-col ">
        <Header />
        <main className="flex-grow">
            {/*HERO*/}
            <Hero/>
            {/*A-PROPOS*/}
            <About />
            {/*EXPERTISE*/}
            <Expertise/>
            {/*PROJETS*/}
             <Projects/>
            {/*CAREER*/}
            <Career/>
            {/*CONTACT*/}
            <Contact/>
        </main>
        {/*FOOTER*/}
        <Footer/>

    </div>
  );
}

export default App
