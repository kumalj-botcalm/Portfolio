import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';

import MouseTail from './components/effects/MouseTail';
import { ScrollAnimatedSection } from './components/ScrollAnimatedSection';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 relative">

      
      {/* Main Content - Above the ballpit background */}
      <div className="relative z-10">
        <Navigation darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <main>
          <Hero />
          <ScrollAnimatedSection 
            animation="fadeInUp" 
            duration="slow" 
            delay="short"
          >
            <About />
          </ScrollAnimatedSection>
          
          <ScrollAnimatedSection 
            animation="fadeInUp" 
            duration="slow" 
            delay="short"
          >
            <Skills />
          </ScrollAnimatedSection>
          
          <ScrollAnimatedSection 
            animation="fadeInUp" 
            duration="slow" 
            delay="short"
          >
            <Projects />
          </ScrollAnimatedSection>
          
          <ScrollAnimatedSection 
            animation="fadeInUp" 
            duration="slow" 
            delay="short"
          >
            <Experience />
          </ScrollAnimatedSection>
          
          <ScrollAnimatedSection 
            animation="fadeInUp" 
            duration="slow" 
            delay="short"
          >
            <Contact />
          </ScrollAnimatedSection>
        </main>
        
        <ScrollAnimatedSection 
          animation="fadeInUp" 
          duration="slow" 
          delay="short"
        >
          <Footer />
        </ScrollAnimatedSection>
      </div>
      
      {/* Colorful Mouse Trail Effect */}
      <MouseTail />
    </div>
  );
}

export default App;
