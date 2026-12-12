import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import IntroStage from './components/IntroStage';
import Hero from './components/Hero';
import About from './components/About';
import Publications from './components/Publications';
import Experience from './components/Experience';
import Footer from './components/Footer';
import './App.css';
import "./css/Typography.css";
import News from "./components/News.jsx";
import Projects from "./components/Projects.jsx";
import AcademicBackground from "./components/AcademicBackground.jsx";
import LanguageProvider from "./i18n/LanguageProvider.jsx";

function App() {
    const [inIntro, setInIntro] = useState(true);

    useEffect(() => {
        const updateIntroState = () => {
            const threshold = Math.max(220, window.innerHeight * 0.58);
            setInIntro(window.scrollY < threshold);
        };
        updateIntroState();
        window.addEventListener("scroll", updateIntroState, { passive: true });
        window.addEventListener("resize", updateIntroState);
        return () => {
            window.removeEventListener("scroll", updateIntroState);
            window.removeEventListener("resize", updateIntroState);
        };
    }, []);

    const handleEnterPortfolio = useCallback(() => {
        const target = document.getElementById("portfolio-main");
        if (!target) return;
        const top = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top, behavior: "smooth" });
    }, []);

    return (
        <LanguageProvider>
            <div className={`App${inIntro ? " is-in-intro" : ""}`}>
                <Header />
                <IntroStage onEnterPortfolio={handleEnterPortfolio} />
                <div className="main-layout" id="portfolio-main">
                    <div className="left-hero">
                        <Hero />
                    </div>
                    <div className="right-content">
                        <div className="content-shell">
                            <About />
                            <News />
                            <Publications />
                            <Projects />
                            <Experience />
                            <AcademicBackground />
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        </LanguageProvider>
    );
}

export default App;
