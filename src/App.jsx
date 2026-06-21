import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ScrollToHash from "./components/ScrollToHash";
import Reveal from "./components/Reveal";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Packs from "./components/Packs";
import Schedule from "./components/Schedule";
import Staff from "./components/Staff";
import Community from "./components/Community";
import Team from "./components/Team";
import WhyAlma from "./components/WhyAlma";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ServiceDetail from "./components/ServiceDetail";

function App() {
  return (
    <Router>
      <ScrollToHash />
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />

              <Reveal>
                <Services />
              </Reveal>

              <Reveal>
                <Packs />
              </Reveal>

              <Reveal>
                <Staff />
              </Reveal>

              <Reveal>
                <Community />
              </Reveal>

              <Reveal>
                <Team />
              </Reveal>

              <Reveal>
                <WhyAlma />
              </Reveal>

              <Reveal>
                <Contact />
              </Reveal>
            </>
          }
        />

        <Route
          path="/horarios"
          element={
            <Reveal>
              <Schedule />
            </Reveal>
          }
        />

        <Route
          path="/programas/:slug"
          element={
            <Reveal>
              <ServiceDetail />
            </Reveal>
          }
        />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
