import React, { useState, useEffect } from 'react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';


const Hero: React.FC = () => {
  const [typewriterText, setTypewriterText] = useState('');
  const fullText = 'Full-Stack Developer';
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      let index = 0;
      const typewriterInterval = setInterval(() => {
        if (index <= fullText.length) {
          setTypewriterText(fullText.slice(0, index));
          index++;
        } else {
          clearInterval(typewriterInterval);
        }
      }, 100);
      
      return () => clearInterval(typewriterInterval);
    }, 1800);
    
    return () => clearTimeout(timer);
  }, []);

  const name = "Kumal Jayawardena";

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 dark:from-slate-950 dark:via-gray-950 dark:to-slate-900"
    >
      {/* Layered Animated Backgrounds */}
      <div className="absolute inset-0 subtle-gradient-bg opacity-50 dark:opacity-30" />
      
      {/* Simplified Background Patterns - Reduced for Performance */}
      <div className="absolute inset-0 overflow-hidden hidden sm:block">
        <div className="absolute inset-0 wave-pattern-1 opacity-15 dark:opacity-8" />
      </div>
      
      {/* Essential Grid Pattern - Desktop Only */}
      <div className="absolute inset-0 bg-grid-slate-200/15 dark:bg-grid-slate-800/8 [mask-image:radial-gradient(ellipse_at_center,white,transparent)] hidden md:block" />
      
      {/* Optimized Floating Background Elements - Reduced for Performance */}
      <div className="absolute inset-0 hidden sm:block">
        {/* Essential Large Orbs Only */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gray-200/8 dark:bg-gray-700/4 rounded-full blur-3xl gentle-float-1" />
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-slate-200/6 dark:bg-slate-700/3 rounded-full blur-3xl gentle-float-2" />
        <div className="absolute top-1/2 right-10 w-24 h-24 bg-gray-300/8 dark:bg-gray-600/4 rounded-full blur-2xl gentle-float-3" />
        
        {/* Key Accent Dots */}
        <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-emerald-400/25 dark:bg-emerald-300/15 rounded-full soft-pulse-1" />
        <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-emerald-400/25 dark:bg-emerald-300/15 rounded-full soft-pulse-2" />
        <div className="absolute top-2/3 left-1/2 w-2 h-2 bg-emerald-400/25 dark:bg-emerald-300/15 rounded-full soft-pulse-3" />
      </div>
      
      {/* Mobile-optimized minimal background */}
      <div className="absolute inset-0 sm:hidden">
        {/* Minimal elements for mobile */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-gray-200/6 dark:bg-gray-700/3 rounded-full blur-2xl gentle-float-1" />
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-slate-200/5 dark:bg-slate-700/2 rounded-full blur-2xl gentle-float-2" />
      </div>
      
      {/* Simplified Atmospheric Effects - Desktop Only */}
      <div className="absolute inset-0 overflow-hidden hidden md:block">
        {/* Essential Light Beam */}
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-emerald-300/8 to-transparent gentle-beam transform -translate-x-1/2" />
        
        {/* Minimal Atmospheric Fog */}
        <div className="absolute top-1/4 left-1/4 w-80 h-24 fog-effect-1 bg-slate-200/2 dark:bg-slate-700/1 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-20 fog-effect-2 bg-gray-200/3 dark:bg-gray-700/1.5 rounded-full blur-3xl" />
      </div>
      


      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Main Content */}
        <div className="space-y-8">
          {/* Greeting */}
          <div className="hero-fade-in-up hero-delay-200">
            <p className="text-lg sm:text-xl text-emerald-600 dark:text-emerald-400 font-medium mb-4 text-glow">
              Hello, I'm
            </p>
            
            {/* Animated Name with Optimized Animation */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-emerald-400 leading-tight will-change-transform glow-pulse">
              {name}
            </h1>
          </div>

          {/* Animated Title with Typewriter Effect */}
          <div className="hero-fade-in-up hero-delay-1200">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-gray-600 dark:text-gray-300 font-light max-w-4xl mx-auto leading-relaxed md:hover:scale-105 transition-transform duration-300 will-change-transform">
              <div className="relative inline-block">
                <span className="inline-block will-change-contents">
                  {typewriterText}
                </span>
                <span className="inline-block w-0.5 h-8 bg-emerald-500 ml-1 typewriter-cursor will-change-opacity" />
              </div>
            </h2>
          </div>

          {/* Description with Fade In */}
          <div className="hero-fade-in-up hero-delay-2000">
            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors duration-300">
              I create exceptional digital experiences through clean code and intuitive design. 
              Passionate about building scalable applications that make a difference.
            </p>
          </div>

          {/* Animated CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 hero-fade-in-up hero-delay-2400">
            <button
              onClick={() => scrollToSection('projects')}
              className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full hover:from-emerald-700 hover:to-teal-700 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 button-pulse md:hover:scale-110 transition-all duration-300 will-change-transform active:scale-95"
            >
              View My Work
              <div className="ml-2 group-hover:translate-x-1 transition-transform duration-300 will-change-transform">
                →
              </div>
            </button>
            
            <button
              onClick={() => scrollToSection('contact')}
              className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-gray-900 dark:text-white bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-full hover:border-emerald-500 dark:hover:border-emerald-400 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 md:hover:scale-105 transition-all duration-300 will-change-transform active:scale-95"
            >
              Get In Touch
              <div className="group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 will-change-transform">
                <Mail className="ml-2 w-5 h-5" />
              </div>
            </button>
          </div>

          {/* Animated Social Links */}
          <div className="flex justify-center space-x-6 pt-8 hero-fade-in-up hero-delay-2800">
            {[
              { icon: Github, href: "https://github.com/kumaljaye", label: "GitHub Profile" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/kumal-jayawardena-8799b4277/", label: "LinkedIn Profile" },
              { icon: Mail, href: "mailto:jayawardane@gmail.com", label: "Email Contact" }
            ].map(({ icon: Icon, href, label }, index) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : "_blank"}
                rel={href.startsWith('mailto:') ? undefined : "noopener noreferrer"}
                className={`p-3 text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl will-change-transform social-icon-float md:hover:scale-110 md:hover:rotate-12 transition-all duration-300 hero-slide-in-up active:scale-90 ${
                  index === 0 ? 'hero-delay-3000' : 
                  index === 1 ? 'hero-delay-3100' : 
                  'hero-delay-3200'
                }`}
                aria-label={label}
              >
                <Icon className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>

        {/* Animated Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 scroll-bounce hero-fade-in-up hero-delay-3000">
          <button
            onClick={() => scrollToSection('about')}
            className="p-2 text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 rounded-full hover:scale-110 active:scale-90"
            aria-label="Scroll to About section"
          >
            <ChevronDown className="w-6 h-6 group-hover:animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;