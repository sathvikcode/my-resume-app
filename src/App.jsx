import "./App.css";

import Header from "./components/Header";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Strengths from "./components/Strengths";

function App() {
  return (
    <div className="resume-container">
      <Header />

      <main>
        <About />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Strengths />
      </main>

      <footer>
        <p>© 2026 My Resume | Built with React.js</p>
      </footer>
    </div>
  );
}

export default App;