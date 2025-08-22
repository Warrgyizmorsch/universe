import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import AITool from './components/AITool';
import Testimonials from './components/Testimonials';
import Quote from './components/Quote';
import Contact from './components/Contact';
import Blog from './components/Blog';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <AITool />
        <Testimonials />
        <Quote />
        <Contact />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}

export default App;