import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Blog from './components/Blog';
import Contact from './components/Contact';
import { LanguageProvider } from './contexts/LanguageContext';

function App() {
  const [showMessage, setShowMessage] = useState(true);
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <Hero />
        <About />
        <button onClick={() => setShowMessage(!showMessage)} >
          Toggle Messages 
          </button> 
        {showMessage && <div> Hello from useState! </div>}
        <Contact />
      </div>
    </LanguageProvider>
  );
}

export default App;