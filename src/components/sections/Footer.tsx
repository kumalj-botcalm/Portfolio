import React from 'react';
import { ArrowUp, Heart, Code, Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      href: 'https://github.com/kumaljaye',
      icon: Github,
      color: 'hover:text-gray-900 dark:hover:text-white'
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/kumal-jayawardena-8799b4277/',
      icon: Linkedin,
      color: 'hover:text-blue-500'
    },

    {
      name: 'Email',
      href: 'mailto:jayawardanekumal@gmail.com',
      icon: Mail,
      color: 'hover:text-red-500'
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gray-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black"></div>
      <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(0deg,#000,rgba(0,0,0,0.6))]"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-emerald-500/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-32 h-32 bg-teal-500/10 rounded-full blur-xl animate-pulse animation-delay-1000"></div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            
            {/* Brand Section */}
            <div className="lg:col-span-2 space-y-6 text-center md:text-left">
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-4">
                  Kumal Jayawardena
                </h3>
                <p className="text-gray-300 leading-relaxed max-w-md mx-auto md:mx-0">
                  Full-Stack Developer passionate about creating 
                  exceptional digital experiences. Let's build something amazing together.
                </p>
              </div>
              
              {/* Social Links */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Connect With Me</h4>
                <div className="flex space-x-4 justify-center md:justify-start">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group p-3 bg-gray-800 rounded-lg text-gray-400 ${social.color} transform hover:scale-110 transition-all duration-300 hover:shadow-lg`}
                      aria-label={social.name}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="text-center md:text-left">
              <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name} className="flex justify-center md:justify-start">
                    <button
                      onClick={() => scrollToSection(link.href.substring(1))}
                      className="text-gray-300 hover:text-white hover:translate-x-1 transform transition-all duration-300 flex items-center group"
                    >
                      <span className="w-1 h-1 bg-emerald-400 rounded-full mr-3 transform group-hover:scale-150 transition-transform duration-300"></span>
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Get In Touch</h4>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Mail className="w-5 h-5 text-emerald-400 mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">Email</p>
                    <a
                      href="mailto:jayawardanekumal@gmail.com"
                      className="text-white hover:text-emerald-400 transition-colors duration-300"
                    >
                      jayawardanekumal@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Code className="w-5 h-5 text-teal-400 mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">Available for</p>
                    <p className="text-white">Freelance & Full-time</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800"></div>

        {/* Bottom Footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            
            {/* Copyright */}
            <div className="flex items-center text-gray-400">
              <span>© {currentYear} Kumal Jayawardena. Made with</span>
              <Heart className="w-4 h-4 text-red-500 mx-2 animate-pulse" />
              <span>and</span>
              <Code className="w-4 h-4 text-emerald-400 mx-2" />
              <span>All rights reserved.</span>
            </div>

            {/* Back to Top Button */}
            <button
              onClick={scrollToTop}
              className="group flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full hover:from-emerald-700 hover:to-teal-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-gray-900"
              aria-label="Back to top"
            >
              <span className="text-sm font-medium">Back to Top</span>
              <ArrowUp className="w-4 h-4 transform group-hover:-translate-y-1 transition-transform duration-300" />
            </button>
          </div>
        </div>


      </div>
    </footer>
  );
};

export default Footer;