import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectDetails from "./components/ProjectDetails";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Main Portfolio */}
        <Route
          path="/"
          element={
            <main>
              <Navbar />
              <Hero />
              <About />
              <Experience />
              <Projects />
              <Skills />
              <Contact />
              <Footer />
            </main>
          }
        />

        {/* Project Details */}
        <Route
          path="/projects/:slug"
          element={<ProjectDetails />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;