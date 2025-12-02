import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Remedies } from './components/Remedies';
import { Testimonials } from './components/Testimonials';
import { AIConsultant } from './components/AIConsultant';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Remedies />
        <Testimonials />
        <AIConsultant />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;