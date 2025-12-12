import AboutProject from "./components/AboutProject/AboutProject";
import ChartsAnalytics from "./components/ChartsAnalytics/ChartsAnalytics";
import Education from "./components/Education/Education";
import Features from "./components/Features/Features";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import HowItWorks from "./components/HowItWorks/HowItWorks";
import Starfield from "./components/Starfield";
import TrySimulation from "./components/TrySimulation/TrySimulation";
import Footer from "./components/Footer/Footer";
import "./style/main.scss";

function App() {
    return (
        <>
            <Header />
            <Starfield />
            <Hero />
            <HowItWorks />
            <Features />
            <ChartsAnalytics />
            <Education />
            <TrySimulation />
            <AboutProject />
            <Footer />
        </>
    );
}

export default App;
