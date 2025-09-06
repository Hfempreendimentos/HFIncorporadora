import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import ProjectAnalysis from './components/ProjectAnalysis';
import OngoingWorksSection from './components/OngoingWorksSection';
import Loteamentos from './components/Loteamentos';
import VidaUrbana from './components/VidaUrbana';
import Segmentos from './components/Segmentos';
import Blog from './components/Blog';
import Newsletter from './components/Newsletter';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import OngoingProjects from './components/OngoingProjects';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={
            <>
              <Header />
              <Hero />
              <About />
              <Services />
              <ProjectAnalysis />
              <OngoingWorksSection />
              <ContactForm />
              <Footer />
            </>
          } />
          <Route path="/obras-em-andamento" element={<OngoingProjects />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;