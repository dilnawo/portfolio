
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";

function App() {
  return (
    <main className="min-h-screen bg-[#0b0714] text-white">
     <Navbar />
<Hero />
<About />
<Skills />
<Projects />
<Education />
<Contact />
    </main>
  );
}

export default App;
