import About from "./components/About";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import "./App.css";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen font-sans text-brand-black">
      <Header />
      <main>
        <Hero />
        <Skills />
        <About />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}

export default App;
