import React from 'react';
import { Download, User, Coffee, Clock } from 'lucide-react';
import cv from '/src/assets/Kumal Jayawardena .pdf';

const About: React.FC = () => {
    const stats = [
        { icon: Coffee, label: 'Projects Completed', value: '10+' },
        { icon: Clock, label: 'Years Experience', value: '1+' },
        { icon: User, label: 'Happy Clients', value: '5+' },
    ];

    return (
        <section
            id="about"
            className="py-20 lg:py-32 bg-white dark:bg-gray-900 transition-colors duration-300 overflow-hidden"
        >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Header */}
                <div className="mb-16 opacity-0 animate-slide-in-up animate-delay-200">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 opacity-0 animate-fade-in-scale animate-delay-300">
                        About Me
                        <span className="block w-20 h-1 bg-gradient-to-r from-emerald-600 to-teal-600 mx-auto mt-4 opacity-0 animate-slide-in-left animate-delay-500 shimmer"></span>
                    </h2>
                </div>

                {/* Content */}
                <div className="mb-16 space-y-8 opacity-0 animate-slide-in-up animate-delay-400">
                    <div className="space-y-6 text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
                        <p className="opacity-0 animate-slide-in-up animate-delay-600 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors duration-300">
                            I'm a junior full-stack developer with 1 year of experience
                            building digital solutions that bring together clean design and solid functionality.
                            I work with modern web technologies and enjoy focusing on user-friendly experiences.
                        </p>
                        <p className="opacity-0 animate-slide-in-up animate-delay-700 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors duration-300">
                            My journey in technology began with a curiosity about how things work,
                            which encouraged me to dive into programming and design.
                            I believe good software is not just about writing code, but about creating
                            solutions that genuinely help people.
                        </p>
                        <p className="opacity-0 animate-slide-in-up animate-delay-800 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors duration-300">
                            Outside of coding, I enjoy learning new technologies,
                            contributing to small projects, and improving my skills through continuous practice.
                            I'm eager to take on challenges and grow by collaborating on meaningful projects.
                        </p>
                    </div>

                    {/* CTA Button */}
                    <div className="pt-4 opacity-0 animate-fade-in-scale animate-delay-900">
                        <a
                            href={cv}
                            download="Kumal_Jayawardena_CV.pdf"
                            className="group inline-flex items-center px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full hover:from-emerald-700 hover:to-teal-700 transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl hover-glow focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 animate-pulse-border"
                        >
                            <Download className="w-5 h-5 mr-2 transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300" />
                            Download Resume
                        </a>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 justify-center items-center max-w-3xl mx-auto">
                    {stats.map((stat, index) => {
                        const delays = ['animate-delay-1000', 'animate-delay-1100', 'animate-delay-1200'];
                        const numberDelays = ['animate-delay-1200', 'animate-delay-1300', 'animate-delay-1400'];
                        return (
                            <div
                                key={stat.label}
                                className={`stat-card text-center p-8 bg-gray-50 dark:bg-gray-800 rounded-xl hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 hover-glow opacity-0 animate-slide-in-up cursor-pointer group border border-transparent hover:border-emerald-500/30 ${delays[index]}`}
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-full mb-6 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 animate-pulse-glow animate-icon-bounce">
                                    <stat.icon className="w-8 h-8 text-white group-hover:scale-125 transition-transform duration-300" />
                                </div>
                                <div className={`text-3xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-300 opacity-0 animate-number-count ${numberDelays[index]}`}>
                                    {stat.value}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-emerald-500 transition-colors duration-300 font-medium">
                                    {stat.label}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default About;